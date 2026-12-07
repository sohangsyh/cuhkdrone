(()=>{var Fu=0,Ec=1,Ou=2;var Kr=1,Io=2,Xs=3,$n=0,tn=1,Se=2,is=0,qs=1,wc=2,Tc=3,Ac=4,Bu=5;var ss=100,zu=101,Hu=102,ku=103,Gu=104,Vu=200,Wu=201,Xu=202,qu=203,Rc=204,Cc=205,Yu=206,$u=207,Zu=208,Ju=209,Ku=210,Qu=211,ju=212,td=213,ed=214,Qa=0,ja=1,to=2,Ds=3,eo=4,no=5,io=6,so=7,Ic=0,nd=1,id=2,Zn=0,Pc=1,Lc=2,Nc=3,Qr=4,Dc=5,Uc=6,Fc=7;var Oc=300,rs=301,Ys=302,Po=303,Lo=304,Yi=1e3,Sn=1001,ro=1002,Ye=1003,sd=1004;var jr=1005;var Qe=1006,No=1007;var Hn=1008;var _n=1009,Bc=1010,zc=1011,$s=1012,Do=1013,kn=1014,Pn=1015,Gn=1016,Uo=1017,Fo=1018,as=1020,Hc=35902,kc=35899,Gc=1021,Vc=1022,wn=1023,ci=1026,di=1027,Oo=1028,Bo=1029,Li=1030,zo=1031;var Ho=1033,ta=33776,ea=33777,na=33778,ia=33779,ko=35840,Go=35841,Vo=35842,Wo=35843,Xo=36196,qo=37492,Yo=37496,$o=37488,Zo=37489,sa=37490,Jo=37491,Ko=37808,Qo=37809,jo=37810,tl=37811,el=37812,nl=37813,il=37814,sl=37815,rl=37816,al=37817,ol=37818,ll=37819,cl=37820,hl=37821,ul=36492,dl=36494,fl=36495,pl=36283,ml=36284,ra=36285,gl=36286;var Sr=2300,ao=2301,Ja=2302,pc=2303,mc=2400,gc=2401,xc=2402;var rd=3200,Wc=3201;var xl=0,ad=1,fi="",He="srgb",br="srgb-linear",Er="linear",_e="srgb";var Ka=7680;var od=519,ld=512,cd=513,hd=514,Xc=515,ud=516,dd=517,qc=518,Yc=519,$c=35044,os=35048;var Zc="300 es",Cn=2e3,Us=2001;function Dp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Up(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function wr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fd(){let n=wr("canvas");return n.style.display="block",n}var nu={},Fs=null;function Tr(...n){let t="THREE."+n.shift();Fs?Fs("log",t,...n):console.log(t,...n)}function pd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xt(...n){n=pd(n);let t="THREE."+n.shift();if(Fs)Fs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=pd(n);let t="THREE."+n.shift();if(Fs)Fs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function yr(...n){let t=n.join(" ");t in nu||(nu[t]=!0,Xt(...n))}function md(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var gd={[Qa]:Qa,[to]:io,[eo]:eo,[Ds]:no,[ja]:ja,[io]:to,[so]:so,[no]:Ds},Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},rn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],iu=1234567,vr=Math.PI/180,Os=180/Math.PI;function Ni(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(rn[n&255]+rn[n>>8&255]+rn[n>>16&255]+rn[n>>24&255]+"-"+rn[t&255]+rn[t>>8&255]+"-"+rn[t>>16&15|64]+rn[t>>24&255]+"-"+rn[e&63|128]+rn[e>>8&255]+"-"+rn[e>>16&255]+rn[e>>24&255]+rn[i&255]+rn[i>>8&255]+rn[i>>16&255]+rn[i>>24&255]).toLowerCase()}function se(n,t,e){return Math.max(t,Math.min(e,n))}function Jc(n,t){return(n%t+t)%t}function Fp(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Op(n,t,e){return n!==t?(e-n)/(t-n):0}function Mr(n,t,e){return(1-e)*n+e*t}function Bp(n,t,e,i){return Mr(n,t,1-Math.exp(-e*i))}function zp(n,t=1){return t-Math.abs(Jc(n,t*2)-t)}function Hp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function kp(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Gp(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Vp(n,t){return n+Math.random()*(t-n)}function Wp(n){return n*(.5-Math.random())}function Xp(n){n!==void 0&&(iu=n);let t=iu+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function qp(n){return n*vr}function Yp(n){return n*Os}function $p(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function Zp(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Jp(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),f=a((t+i)/2),h=r((t-i)/2),u=a((t-i)/2),d=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*f,l*h,l*u,o*c);break;case"YZY":n.set(l*u,o*f,l*h,o*c);break;case"ZXZ":n.set(l*h,l*u,o*f,o*c);break;case"XZX":n.set(o*f,l*g,l*d,o*c);break;case"YXY":n.set(l*d,o*f,l*g,o*c);break;case"ZYZ":n.set(l*g,l*d,o*f,o*c);break;default:Xt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function _l(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Qc(n,t){if(t.constructor===Float32Array)return n;let e=_l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function jc(n,t){if(t.constructor===Float32Array)return n;let e=_l(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var yl={DEG2RAD:vr,RAD2DEG:Os,generateUUID:Ni,clamp:se,euclideanModulo:Jc,mapLinear:Fp,inverseLerp:Op,lerp:Mr,damp:Bp,pingpong:zp,smoothstep:Hp,smootherstep:kp,randInt:Gp,randFloat:Vp,randFloatSpread:Wp,seededRandom:Xp,degToRad:qp,radToDeg:Yp,isPowerOfTwo:$p,ceilPowerOfTwo:Zp,floorPowerOfTwo:Kc,setQuaternionFromProperEuler:Jp,normalize:jc,denormalize:Qc},rh=class rh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};rh.prototype.isVector2=!0;var Vt=rh,De=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],f=i[s+2],h=i[s+3],u=r[a+0],d=r[a+1],g=r[a+2],_=r[a+3];if(h!==_||l!==u||c!==d||f!==g){let p=l*u+c*d+f*g+h*_;p<0&&(u=-u,d=-d,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let M=Math.acos(p),S=Math.sin(M);m=Math.sin(m*M)/S,o=Math.sin(o*M)/S,l=l*m+u*o,c=c*m+d*o,f=f*m+g*o,h=h*m+_*o}else{l=l*m+u*o,c=c*m+d*o,f=f*m+g*o,h=h*m+_*o;let M=1/Math.sqrt(l*l+c*c+f*f+h*h);l*=M,c*=M,f*=M,h*=M}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],f=i[s+3],h=r[a],u=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+f*h+l*d-c*u,t[e+1]=l*g+f*u+c*h-o*d,t[e+2]=c*g+f*d+o*u-l*h,t[e+3]=f*g-o*h-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),f=o(s/2),h=o(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=u*f*h+c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h-u*d*g;break;case"YXZ":this._x=u*f*h+c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h+u*d*g;break;case"ZXY":this._x=u*f*h-c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h-u*d*g;break;case"ZYX":this._x=u*f*h-c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h+u*d*g;break;case"YZX":this._x=u*f*h+c*d*g,this._y=c*d*h+u*f*g,this._z=c*f*g-u*d*h,this._w=c*f*h-u*d*g;break;case"XZY":this._x=u*f*h-c*d*g,this._y=c*d*h-u*f*g,this._z=c*f*g+u*d*h,this._w=c*f*h+u*d*g;break;default:Xt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],h=e[10],u=i+o+h;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(f-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>h){let d=2*Math.sqrt(1+i-o-h);this._w=(f-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>h){let d=2*Math.sqrt(1+o-i-h);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+f)/d}else{let d=2*Math.sqrt(1+h-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+f)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(se(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=i*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-i*c,this._z=r*f+a*c+i*l-s*o,this._w=a*f-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ah=class ah{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(su.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(su.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),f=2*(o*e-r*s),h=2*(r*i-a*e);return this.x=e+l*c+a*h-o*f,this.y=i+l*f+o*c-r*h,this.z=s+l*h+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(se(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ah.prototype.isVector3=!0;var U=ah,Wl=new U,su=new De,oh=class oh{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],f=i[4],h=i[7],u=i[2],d=i[5],g=i[8],_=s[0],p=s[3],m=s[6],M=s[1],S=s[4],v=s[7],R=s[2],E=s[5],y=s[8];return r[0]=a*_+o*M+l*R,r[3]=a*p+o*S+l*E,r[6]=a*m+o*v+l*y,r[1]=c*_+f*M+h*R,r[4]=c*p+f*S+h*E,r[7]=c*m+f*v+h*y,r[2]=u*_+d*M+g*R,r[5]=u*p+d*S+g*E,r[8]=u*m+d*v+g*y,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-i*r*f+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=f*a-o*c,u=o*l-f*r,d=c*r-a*l,g=e*h+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=h*_,t[1]=(s*c-f*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(f*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=d*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return yr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return yr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return yr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};oh.prototype.isMatrix3=!0;var Yt=oh,Xl=new Yt,ru=new Yt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),au=new Yt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Kp(){let n={enabled:!0,workingColorSpace:br,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_e&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_e&&(s.r=Ns(s.r),s.g=Ns(s.g),s.b=Ns(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===fi?Er:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[br]:{primaries:t,whitePoint:i,transfer:Er,toXYZ:ru,fromXYZ:au,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:He},outputColorSpaceConfig:{drawingBufferColorSpace:He}},[He]:{primaries:t,whitePoint:i,transfer:_e,toXYZ:ru,fromXYZ:au,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:He}}}),n}var le=Kp();function li(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ns(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ms,oo=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ms===void 0&&(ms=wr("canvas")),ms.width=t.width,ms.height=t.height;let s=ms.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ms}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=wr("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(li(e[i]/255)*255):e[i]=li(e[i]);return{data:e,width:t.width,height:t.height}}else return Xt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qp=0,Bs=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=Ni(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ql(s[a].image)):r.push(ql(s[a]))}else r=ql(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?oo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xt("Texture: Unable to serialize Texture."),{})}var jp=0,Yl=new U,fn=class n extends Xn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Sn,s=Sn,r=Qe,a=Hn,o=wn,l=_n,c=n.DEFAULT_ANISOTROPY,f=fi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=Ni(),this.name="",this.source=new Bs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Xt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Oc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Yi:t.x=t.x-Math.floor(t.x);break;case Sn:t.x=t.x<0?0:1;break;case ro:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Yi:t.y=t.y-Math.floor(t.y);break;case Sn:t.y=t.y<0?0:1;break;case ro:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=Oc;fn.DEFAULT_ANISOTROPY=1;var lh=class lh{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],f=l[4],h=l[8],u=l[1],d=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(f-u)<.01&&Math.abs(h-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(f+u)<.1&&Math.abs(h+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(d+1)/2,R=(m+1)/2,E=(f+u)/4,y=(h+_)/4,x=(g+p)/4;return S>v&&S>R?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=E/i,r=y/i):v>R?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=E/s,r=x/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=y/r,s=x/r),this.set(i,s,r,e),this}let M=Math.sqrt((p-g)*(p-g)+(h-_)*(h-_)+(u-f)*(u-f));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(h-_)/M,this.z=(u-f)/M,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=se(this.x,t.x,e.x),this.y=se(this.y,t.y,e.y),this.z=se(this.z,t.z,e.z),this.w=se(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=se(this.x,t,e),this.y=se(this.y,t,e),this.z=se(this.z,t,e),this.w=se(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(se(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lh.prototype.isVector4=!0;var Ie=lh,lo=class extends Xn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Ie(0,0,t,e),this.scissorTest=!1,this.viewport=new Ie(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new fn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Bs(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends lo{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$i=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var co=class extends fn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=Sn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Co=class Co{constructor(t,e,i,s,r,a,o,l,c,f,h,u,d,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,f,h,u,d,g,_,p)}set(t,e,i,s,r,a,o,l,c,f,h,u,d,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=h,m[14]=u,m[3]=d,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Co().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/gs.setFromMatrixColumn(t,0).length(),r=1/gs.setFromMatrixColumn(t,1).length(),a=1/gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){let u=a*f,d=a*h,g=o*f,_=o*h;e[0]=l*f,e[4]=-l*h,e[8]=c,e[1]=d+g*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*f,d=l*h,g=c*f,_=c*h;e[0]=u+_*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*h,e[5]=a*f,e[9]=-o,e[2]=d*o-g,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*f,d=l*h,g=c*f,_=c*h;e[0]=u-_*o,e[4]=-a*h,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*f,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*f,d=a*h,g=o*f,_=o*h;e[0]=l*f,e[4]=g*c-d,e[8]=u*c+_,e[1]=l*h,e[5]=_*c+u,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*f,e[4]=_-u*h,e[8]=g*h+d,e[1]=h,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=d*h+g,e[10]=u-_*h}else if(t.order==="XZY"){let u=a*l,d=a*c,g=o*l,_=o*c;e[0]=l*f,e[4]=-h,e[8]=c*f,e[1]=u*h+_,e[5]=a*f,e[9]=d*h-g,e[2]=g*h-d,e[6]=o*f,e[10]=_*h+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tm,t,em)}lookAt(t,e,i){let s=this.elements;return vn.subVectors(t,e),vn.lengthSq()===0&&(vn.z=1),vn.normalize(),Mi.crossVectors(i,vn),Mi.lengthSq()===0&&(Math.abs(i.z)===1?vn.x+=1e-4:vn.z+=1e-4,vn.normalize(),Mi.crossVectors(i,vn)),Mi.normalize(),Ea.crossVectors(vn,Mi),s[0]=Mi.x,s[4]=Ea.x,s[8]=vn.x,s[1]=Mi.y,s[5]=Ea.y,s[9]=vn.y,s[2]=Mi.z,s[6]=Ea.z,s[10]=vn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],f=i[1],h=i[5],u=i[9],d=i[13],g=i[2],_=i[6],p=i[10],m=i[14],M=i[3],S=i[7],v=i[11],R=i[15],E=s[0],y=s[4],x=s[8],N=s[12],b=s[1],T=s[5],I=s[9],P=s[13],C=s[2],L=s[6],O=s[10],F=s[14],W=s[3],G=s[7],k=s[11],z=s[15];return r[0]=a*E+o*b+l*C+c*W,r[4]=a*y+o*T+l*L+c*G,r[8]=a*x+o*I+l*O+c*k,r[12]=a*N+o*P+l*F+c*z,r[1]=f*E+h*b+u*C+d*W,r[5]=f*y+h*T+u*L+d*G,r[9]=f*x+h*I+u*O+d*k,r[13]=f*N+h*P+u*F+d*z,r[2]=g*E+_*b+p*C+m*W,r[6]=g*y+_*T+p*L+m*G,r[10]=g*x+_*I+p*O+m*k,r[14]=g*N+_*P+p*F+m*z,r[3]=M*E+S*b+v*C+R*W,r[7]=M*y+S*T+v*L+R*G,r[11]=M*x+S*I+v*O+R*k,r[15]=M*N+S*P+v*F+R*z,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],h=t[6],u=t[10],d=t[14],g=t[3],_=t[7],p=t[11],m=t[15],M=l*d-c*u,S=o*d-c*h,v=o*u-l*h,R=a*d-c*f,E=a*u-l*f,y=a*h-o*f;return e*(_*M-p*S+m*v)-i*(g*M-p*R+m*E)+s*(g*S-_*R+m*y)-r*(g*v-_*E+p*y)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-i*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],h=t[9],u=t[10],d=t[11],g=t[12],_=t[13],p=t[14],m=t[15],M=e*o-i*a,S=e*l-s*a,v=e*c-r*a,R=i*l-s*o,E=i*c-r*o,y=s*c-r*l,x=f*_-h*g,N=f*p-u*g,b=f*m-d*g,T=h*p-u*_,I=h*m-d*_,P=u*m-d*p,C=M*P-S*I+v*T+R*b-E*N+y*x;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/C;return t[0]=(o*P-l*I+c*T)*L,t[1]=(s*I-i*P-r*T)*L,t[2]=(_*y-p*E+m*R)*L,t[3]=(u*E-h*y-d*R)*L,t[4]=(l*b-a*P-c*N)*L,t[5]=(e*P-s*b+r*N)*L,t[6]=(p*v-g*y-m*S)*L,t[7]=(f*y-u*v+d*S)*L,t[8]=(a*I-o*b+c*x)*L,t[9]=(i*b-e*I-r*x)*L,t[10]=(g*E-_*v+m*M)*L,t[11]=(h*v-f*E-d*M)*L,t[12]=(o*N-a*T-l*x)*L,t[13]=(e*T-i*N+s*x)*L,t[14]=(_*S-g*R-p*M)*L,t[15]=(f*R-h*S+u*M)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+i,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,h=o+o,u=r*c,d=r*f,g=r*h,_=a*f,p=a*h,m=o*h,M=l*c,S=l*f,v=l*h,R=i.x,E=i.y,y=i.z;return s[0]=(1-(_+m))*R,s[1]=(d+v)*R,s[2]=(g-S)*R,s[3]=0,s[4]=(d-v)*E,s[5]=(1-(u+m))*E,s[6]=(p+M)*E,s[7]=0,s[8]=(g+S)*y,s[9]=(p-M)*y,s[10]=(1-(u+_))*y,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=gs.set(s[0],s[1],s[2]).length(),o=gs.set(s[4],s[5],s[6]).length(),l=gs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Un.copy(this);let c=1/a,f=1/o,h=1/l;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=f,Un.elements[5]*=f,Un.elements[6]*=f,Un.elements[8]*=h,Un.elements[9]*=h,Un.elements[10]*=h,e.setFromRotationMatrix(Un),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Cn,l=!1){let c=this.elements,f=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Cn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Us)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Cn,l=!1){let c=this.elements,f=2/(e-t),h=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Cn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Us)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=h,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Co.prototype.isMatrix4=!0;var ee=Co,gs=new U,Un=new ee,tm=new U(0,0,0),em=new U(1,1,1),Mi=new U,Ea=new U,vn=new U,ou=new ee,lu=new De,zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],h=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(se(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-se(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(se(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(se(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-se(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,d),this._y=0);break;default:Xt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(ou,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return lu.setFromEuler(this),this.setFromQuaternion(lu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};zn.DEFAULT_ORDER="XYZ";var Ar=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nm=0,cu=new U,xs=new De,ni=new ee,wa=new U,cr=new U,im=new U,sm=new De,hu=new U(1,0,0),uu=new U(0,1,0),du=new U(0,0,1),fu={type:"added"},rm={type:"removed"},_s={type:"childadded",child:null},$l={type:"childremoved",child:null},je=class n extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Ni(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new zn,i=new De,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ee},normalMatrix:{value:new Yt}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ar,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.multiply(xs),this}rotateOnWorldAxis(t,e){return xs.setFromAxisAngle(t,e),this.quaternion.premultiply(xs),this}rotateX(t){return this.rotateOnAxis(hu,t)}rotateY(t){return this.rotateOnAxis(uu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return cu.copy(t).applyQuaternion(this.quaternion),this.position.add(cu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(hu,t)}translateY(t){return this.translateOnAxis(uu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?wa.copy(t):wa.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(cr,wa,this.up):ni.lookAt(wa,cr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),xs.setFromRotationMatrix(ni),this.quaternion.premultiply(xs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(fu),_s.child=t,this.dispatchEvent(_s),_s.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rm),$l.child=t,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(fu),_s.child=t,this.dispatchEvent(_s),_s.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,im),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,sm,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),h=a(t.shapes),u=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),f.length>0&&(i.images=f),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};je.DEFAULT_UP=new U(0,1,0);je.DEFAULT_MATRIX_AUTO_UPDATE=!0;je.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ae=class extends je{constructor(){super(),this.isGroup=!0,this.type="Group"}},am={type:"move"},zs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let f=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],u=f.position.distanceTo(h.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(am)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Si={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function Zl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var zt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=He){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Jc(t,1),e=se(e,0,1),i=se(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Zl(a,r,t+1/3),this.g=Zl(a,r,t),this.b=Zl(a,r,t-1/3)}return le.colorSpaceToWorking(this,s),this}setStyle(t,e=He){function i(r){r!==void 0&&parseFloat(r)<1&&Xt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Xt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Xt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=He){let i=xd[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Xt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ns(t.r),this.g=Ns(t.g),this.b=Ns(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=He){return le.workingToColorSpace(an.copy(this),t),Math.round(se(an.r*255,0,255))*65536+Math.round(se(an.g*255,0,255))*256+Math.round(se(an.b*255,0,255))}getHexString(t=He){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.workingToColorSpace(an.copy(this),e);let i=an.r,s=an.g,r=an.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let h=a-o;switch(c=f<=.5?h/(a+o):h/(2-a-o),a){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=le.workingColorSpace){return le.workingToColorSpace(an.copy(this),e),t.r=an.r,t.g=an.g,t.b=an.b,t}getStyle(t=He){le.workingToColorSpace(an.copy(this),t);let e=an.r,i=an.g,s=an.b;return t!==He?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Si),this.setHSL(Si.h+t,Si.s+e,Si.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Si),t.getHSL(Ta);let i=Mr(Si.h,Ta.h,e),s=Mr(Si.s,Ta.s,e),r=Mr(Si.l,Ta.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},an=new zt;zt.NAMES=xd;var Rr=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new zt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Cr=class extends je{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Fn=new U,ii=new U,Jl=new U,si=new U,ys=new U,vs=new U,pu=new U,Kl=new U,Ql=new U,jl=new U,tc=new Ie,ec=new Ie,nc=new Ie,oi=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Fn.subVectors(t,e),s.cross(Fn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Fn.subVectors(s,e),ii.subVectors(i,e),Jl.subVectors(t,e);let a=Fn.dot(Fn),o=Fn.dot(ii),l=Fn.dot(Jl),c=ii.dot(ii),f=ii.dot(Jl),h=a*c-o*o;if(h===0)return r.set(0,0,0),null;let u=1/h,d=(c*l-o*f)*u,g=(a*f-o*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return tc.setScalar(0),ec.setScalar(0),nc.setScalar(0),tc.fromBufferAttribute(t,e),ec.fromBufferAttribute(t,i),nc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(tc,r.x),a.addScaledVector(ec,r.y),a.addScaledVector(nc,r.z),a}static isFrontFacing(t,e,i,s){return Fn.subVectors(i,e),ii.subVectors(t,e),Fn.cross(ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Fn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Fn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ys.subVectors(s,i),vs.subVectors(r,i),Kl.subVectors(t,i);let l=ys.dot(Kl),c=vs.dot(Kl);if(l<=0&&c<=0)return e.copy(i);Ql.subVectors(t,s);let f=ys.dot(Ql),h=vs.dot(Ql);if(f>=0&&h<=f)return e.copy(s);let u=l*h-f*c;if(u<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(i).addScaledVector(ys,a);jl.subVectors(t,r);let d=ys.dot(jl),g=vs.dot(jl);if(g>=0&&d<=g)return e.copy(r);let _=d*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(vs,o);let p=f*g-d*h;if(p<=0&&h-f>=0&&d-g>=0)return pu.subVectors(r,s),o=(h-f)/(h-f+(d-g)),e.copy(s).addScaledVector(pu,o);let m=1/(p+_+u);return a=_*m,o=u*m,e.copy(i).addScaledVector(ys,a).addScaledVector(vs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},qn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(On.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(On.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=On.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,On):On.fromBufferAttribute(r,a),On.applyMatrix4(t.matrixWorld),this.expandByPoint(On);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Aa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Aa.copy(i.boundingBox)),Aa.applyMatrix4(t.matrixWorld),this.union(Aa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,On),On.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(hr),Ra.subVectors(this.max,hr),Ms.subVectors(t.a,hr),Ss.subVectors(t.b,hr),bs.subVectors(t.c,hr),bi.subVectors(Ss,Ms),Ei.subVectors(bs,Ss),Vi.subVectors(Ms,bs);let e=[0,-bi.z,bi.y,0,-Ei.z,Ei.y,0,-Vi.z,Vi.y,bi.z,0,-bi.x,Ei.z,0,-Ei.x,Vi.z,0,-Vi.x,-bi.y,bi.x,0,-Ei.y,Ei.x,0,-Vi.y,Vi.x,0];return!ic(e,Ms,Ss,bs,Ra)||(e=[1,0,0,0,1,0,0,0,1],!ic(e,Ms,Ss,bs,Ra))?!1:(Ca.crossVectors(bi,Ei),e=[Ca.x,Ca.y,Ca.z],ic(e,Ms,Ss,bs,Ra))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,On).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(On).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new U,new U,new U,new U,new U,new U,new U,new U],On=new U,Aa=new qn,Ms=new U,Ss=new U,bs=new U,bi=new U,Ei=new U,Vi=new U,hr=new U,Ra=new U,Ca=new U,Wi=new U;function ic(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Wi.fromArray(n,r);let o=s.x*Math.abs(Wi.x)+s.y*Math.abs(Wi.y)+s.z*Math.abs(Wi.z),l=t.dot(Wi),c=e.dot(Wi),f=i.dot(Wi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var ze=new U,Ia=new Vt,om=0,ve=class extends Xn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:om++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=$c,this.updateRanges=[],this.gpuType=Pn,this.version=0,this._normalizationScale=t!==void 0?_l(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ia.fromBufferAttribute(this,e),Ia.applyMatrix3(t),this.setXY(e,Ia.x,Ia.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix3(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyMatrix4(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.applyNormalMatrix(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)ze.fromBufferAttribute(this,e),ze.transformDirection(t),this.setXYZ(e,ze.x,ze.y,ze.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qc(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jc(t,this.array)}};var Zi=class extends ve{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ji=class extends ve{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bt=class extends ve{constructor(t,e,i){super(new Float32Array(t),e,i)}},lm=new qn,ur=new U,sc=new U,Ti=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):lm.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ur,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(sc)),this.expandByPoint(ur.copy(t.center).sub(sc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cm=0,Rn=new ee,rc=new je,Es=new U,Mn=new qn,dr=new qn,qe=new U,ce=class n extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cm++}),this.uuid=Ni(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dp(t)?Ji:Zi)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Rn.makeRotationFromQuaternion(t),this.applyMatrix4(Rn),this}rotateX(t){return Rn.makeRotationX(t),this.applyMatrix4(Rn),this}rotateY(t){return Rn.makeRotationY(t),this.applyMatrix4(Rn),this}rotateZ(t){return Rn.makeRotationZ(t),this.applyMatrix4(Rn),this}translate(t,e,i){return Rn.makeTranslation(t,e,i),this.applyMatrix4(Rn),this}scale(t,e,i){return Rn.makeScale(t,e,i),this.applyMatrix4(Rn),this}lookAt(t){return rc.lookAt(t),rc.updateMatrix(),this.applyMatrix4(rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Es).negate(),this.translate(Es.x,Es.y,Es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Xt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Mn.setFromBufferAttribute(r),this.morphTargetsRelative?(qe.addVectors(this.boundingBox.min,Mn.min),this.boundingBox.expandByPoint(qe),qe.addVectors(this.boundingBox.max,Mn.max),this.boundingBox.expandByPoint(qe)):(this.boundingBox.expandByPoint(Mn.min),this.boundingBox.expandByPoint(Mn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Mn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];dr.setFromBufferAttribute(o),this.morphTargetsRelative?(qe.addVectors(Mn.min,dr.min),Mn.expandByPoint(qe),qe.addVectors(Mn.max,dr.max),Mn.expandByPoint(qe)):(Mn.expandByPoint(dr.min),Mn.expandByPoint(dr.max))}Mn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)qe.fromBufferAttribute(o,c),l&&(Es.fromBufferAttribute(t,c),qe.add(Es)),s=Math.max(s,i.distanceToSquared(qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ve(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new U,l[N]=new U;let f=new U,h=new U,u=new U,d=new Vt,g=new Vt,_=new Vt,p=new U,m=new U;function M(N,b,T){c[N]=c[b]=c[T]=1,f.fromBufferAttribute(i,N),h.fromBufferAttribute(i,b),u.fromBufferAttribute(i,T),d.fromBufferAttribute(r,N),g.fromBufferAttribute(r,b),_.fromBufferAttribute(r,T),h.sub(f),u.sub(f),g.sub(d),_.sub(d);let I=1/(g.x*_.y-_.x*g.y);isFinite(I)&&(p.copy(h).multiplyScalar(_.y).addScaledVector(u,-g.y).multiplyScalar(I),m.copy(u).multiplyScalar(g.x).addScaledVector(h,-_.x).multiplyScalar(I),o[N].add(p),o[b].add(p),o[T].add(p),l[N].add(m),l[b].add(m),l[T].add(m))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let N=0,b=S.length;N<b;++N){let T=S[N],I=T.start,P=T.count;for(let C=I,L=I+P;C<L;C+=3)M(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let v=new U,R=new U,E=new U,y=new U;function x(N){E.fromBufferAttribute(s,N),y.copy(E);let b=o[N];v.copy(b),v.sub(E.multiplyScalar(E.dot(b))).normalize(),R.crossVectors(y,b);let I=R.dot(l[N])<0?-1:1;a.setXYZW(N,v.x,v.y,v.z,I)}for(let N=0,b=i.count;N<b;++N)c[N]&&x(N);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ve(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,f=new U,h=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),_=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(f),l.add(f),c.add(f),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),f.subVectors(a,r),h.subVectors(s,r),f.cross(h),i.setXYZ(u+0,f.x,f.y,f.z),i.setXYZ(u+1,f.x,f.y,f.z),i.setXYZ(u+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)qe.fromBufferAttribute(t,e),qe.normalize(),t.setXYZ(e,qe.x,qe.y,qe.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,h=o.normalized,u=new c.constructor(l.length*f),d=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?d=l[_]*o.data.stride+o.offset:d=l[_]*f;for(let m=0;m<f;m++)u[g++]=c[d++]}return new ve(u,f,h)}if(this.index===null)return Xt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,h=c.length;f<h;f++){let u=c[f],d=t(u,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let h=0,u=c.length;h<u;h++){let d=c[h];f.push(d.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],h=r[c];for(let u=0,d=h.length;u<d;u++)f.push(h[u].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let h=a[c];this.addGroup(h.start,h.count,h.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ho=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=$c,this.updateRanges=[],this.version=0,this.uuid=Ni()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=mu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function mu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Ni()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var un=new U,Ir=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?_l(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyMatrix4(t),this.setXYZ(e,un.x,un.y,un.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.applyNormalMatrix(t),this.setXYZ(e,un.x,un.y,un.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)un.fromBufferAttribute(this,e),un.transformDirection(t),this.setXYZ(e,un.x,un.y,un.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Tr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Tr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Qc(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):jc(t,this.data.array)}},ac=new U,hm=new U,um=new Yt,Bn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ac.subVectors(i,e).cross(hm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ac),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||um.getNormalMatrix(t),s=this.coplanarPoint(ac).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},dm=0,hi=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Ni(),this.name="",this.type="Material",this.blending=qs,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Rc,this.blendDst=Cc,this.blendEquation=ss,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=Ds,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=od,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ka,this.stencilZFail=Ka,this.stencilZPass=Ka,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Xt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Xt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new zt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Bn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Vt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Vt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Hs=class extends hi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ws,fr=new U,Ts=new U,As=new U,Rs=new Vt,pr=new Vt,_d=new ee,Pa=new U,mr=new U,La=new U,gu=new Vt,oc=new Vt,xu=new Vt,Pr=class extends je{constructor(t=new Hs){if(super(),this.isSprite=!0,this.type="Sprite",ws===void 0){ws=new ce;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ho(e,5);ws.setIndex([0,1,2,0,2,3]),ws.setAttribute("position",new Ir(i,3,0,!1)),ws.setAttribute("uv",new Ir(i,2,3,!1))}this.geometry=ws,this.material=t,this.center=new Vt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&qt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ts.setFromMatrixScale(this.matrixWorld),_d.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),As.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ts.multiplyScalar(-As.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Na(Pa.set(-.5,-.5,0),As,a,Ts,s,r),Na(mr.set(.5,-.5,0),As,a,Ts,s,r),Na(La.set(.5,.5,0),As,a,Ts,s,r),gu.set(0,0),oc.set(1,0),xu.set(1,1);let o=t.ray.intersectTriangle(Pa,mr,La,!1,fr);if(o===null&&(Na(mr.set(-.5,.5,0),As,a,Ts,s,r),oc.set(0,1),o=t.ray.intersectTriangle(Pa,La,mr,!1,fr),o===null))return;let l=t.ray.origin.distanceTo(fr);l<t.near||l>t.far||e.push({distance:l,point:fr.clone(),uv:oi.getInterpolation(fr,Pa,mr,La,gu,oc,xu,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Na(n,t,e,i,s,r){Rs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(pr.x=r*Rs.x-s*Rs.y,pr.y=s*Rs.x+r*Rs.y):pr.copy(Rs),n.copy(t),n.x+=pr.x,n.y+=pr.y,n.applyMatrix4(_d)}var ai=new U,lc=new U,Da=new U,Ua=new U,uo=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){lc.copy(t).add(e).multiplyScalar(.5),Da.copy(e).sub(t).normalize(),Ua.copy(this.origin).sub(lc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Da),o=Ua.dot(this.direction),l=-Ua.dot(Da),c=Ua.lengthSq(),f=Math.abs(1-a*a),h,u,d,g;if(f>0)if(h=a*l-o,u=a*o-l,g=r*f,h>=0)if(u>=-g)if(u<=g){let _=1/f;h*=_,u*=_,d=h*(h+a*u+2*o)+u*(a*h+u+2*l)+c}else u=r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u=-r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;else u<=-g?(h=Math.max(0,-(-a*r+o)),u=h>0?-r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c):u<=g?(h=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(h=Math.max(0,-(a*r+o)),u=h>0?r:Math.min(Math.max(-r,-l),r),d=-h*h+u*(u+2*l)+c);else u=a>0?-r:r,h=Math.max(0,-(a*u+o)),d=-h*h+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(lc).addScaledVector(Da,u),d}intersectSphere(t,e){if(t.radius<0)return null;ai.subVectors(t.center,this.origin);let i=ai.dot(this.direction),s=ai.dot(ai)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,h=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),f>=0?(r=(t.min.y-u.y)*f,a=(t.max.y-u.y)*f):(r=(t.max.y-u.y)*f,a=(t.min.y-u.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),h>=0?(o=(t.min.z-u.z)*h,l=(t.max.z-u.z)*h):(o=(t.max.z-u.z)*h,l=(t.min.z-u.z)*h),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,h=t.x-a.x,u=t.y-a.y,d=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=i.x-a.x,M=i.y-a.y,S=i.z-a.z,v=Math.abs(l),R=Math.abs(c),E=Math.abs(f),y,x,N,b,T,I,P,C,L,O,F,W;if(v>=R&&v>=E?(N=l,I=h,L=g,W=m,l>=0?(y=c,x=f,b=u,T=d,P=_,C=p,O=M,F=S):(y=f,x=c,b=d,T=u,P=p,C=_,O=S,F=M)):R>=E?(N=c,I=u,L=_,W=M,c>=0?(y=f,x=l,b=d,T=h,P=p,C=g,O=S,F=m):(y=l,x=f,b=h,T=d,P=g,C=p,O=m,F=S)):(N=f,I=d,L=p,W=S,f>=0?(y=l,x=c,b=h,T=u,P=g,C=_,O=m,F=M):(y=c,x=l,b=u,T=h,P=_,C=g,O=M,F=m)),N===0)return null;let G=y/N,k=x/N,z=1/N,K=b-G*I,ot=T-k*I,q=P-G*L,et=C-k*L,lt=O-G*W,dt=F-k*W,ct=lt*et-dt*q,It=K*dt-ot*lt,Zt=q*ot-et*K;if(s){if(ct<0||It<0||Zt<0)return null}else if((ct<0||It<0||Zt<0)&&(ct>0||It>0||Zt>0))return null;let X=ct+It+Zt;if(X===0)return null;let rt=z*(ct*I+It*L+Zt*W);return(X>0?rt<0:rt>0)?null:this.at(rt/X,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ai=class extends hi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_u=new ee,Xi=new uo,Fa=new Ti,yu=new U,Oa=new U,Ba=new U,za=new U,cc=new U,Ha=new U,vu=new U,ka=new U,Ht=class extends je{constructor(t=new ce,e=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ha.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let f=o[l],h=r[l];f!==0&&(cc.fromBufferAttribute(h,t),a?Ha.addScaledVector(cc,f):Ha.addScaledVector(cc.sub(e),f))}e.add(Ha)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(r),Xi.copy(t.ray).recast(t.near),!(Fa.containsPoint(Xi.origin)===!1&&(Xi.intersectSphere(Fa,yu)===null||Xi.origin.distanceToSquared(yu)>(t.far-t.near)**2))&&(_u.copy(r).invert(),Xi.copy(t.ray).applyMatrix4(_u),!(i.boundingBox!==null&&Xi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,h=r.attributes.normal,u=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),S=Math.min(o.count,Math.min(p.start+p.count,d.start+d.count));for(let v=M,R=S;v<R;v+=3){let E=o.getX(v),y=o.getX(v+1),x=o.getX(v+2);s=Ga(this,m,t,i,c,f,h,E,y,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(o.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let M=o.getX(p),S=o.getX(p+1),v=o.getX(p+2);s=Ga(this,a,t,i,c,f,h,M,S,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=u.length;g<_;g++){let p=u[g],m=a[p.materialIndex],M=Math.max(p.start,d.start),S=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let v=M,R=S;v<R;v+=3){let E=v,y=v+1,x=v+2;s=Ga(this,m,t,i,c,f,h,E,y,x),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),_=Math.min(l.count,d.start+d.count);for(let p=g,m=_;p<m;p+=3){let M=p,S=p+1,v=p+2;s=Ga(this,a,t,i,c,f,h,M,S,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function fm(n,t,e,i,s,r,a,o){let l;if(t.side===tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===$n,o),l===null)return null;ka.copy(o),ka.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ka);return c<e.near||c>e.far?null:{distance:c,point:ka.clone(),object:n}}function Ga(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Oa),n.getVertexPosition(l,Ba),n.getVertexPosition(c,za);let f=fm(n,t,e,i,Oa,Ba,za,vu);if(f){let h=new U;oi.getBarycoord(vu,Oa,Ba,za,h),s&&(f.uv=oi.getInterpolatedAttribute(s,o,l,c,h,new Vt)),r&&(f.uv1=oi.getInterpolatedAttribute(r,o,l,c,h,new Vt)),a&&(f.normal=oi.getInterpolatedAttribute(a,o,l,c,h,new U),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};oi.getNormal(Oa,Ba,za,u.normal),f.face=u,f.barycoord=h}return f}var Lr=class extends fn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Ye,f=Ye,h,u){super(null,a,o,l,c,f,s,r,h,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ki=class extends ve{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cs=new ee,Mu=new ee,Va=[],Su=new qn,pm=new ee,gr=new Ht,xr=new Ti,ke=class extends Ht{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ki(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,pm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),Su.copy(t.boundingBox).applyMatrix4(Cs),this.boundingBox.union(Su)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ti),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cs),xr.copy(t.boundingSphere).applyMatrix4(Cs),this.boundingSphere.union(xr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(gr.geometry=this.geometry,gr.material=this.material,gr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xr.copy(this.boundingSphere),xr.applyMatrix4(i),t.ray.intersectsSphere(xr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cs),Mu.multiplyMatrices(i,Cs),gr.matrixWorld=Mu,gr.raycast(t,Va);for(let a=0,o=Va.length;a<o;a++){let l=Va[a];l.instanceId=r,l.object=this,e.push(l)}Va.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ki(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Lr(new Float32Array(s*this.count),s,this.count,Oo,Pn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qi=new Ti,mm=new Vt(.5,.5),Wa=new U,Ri=class{constructor(t=new Bn,e=new Bn,i=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Cn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],h=r[5],u=r[6],d=r[7],g=r[8],_=r[9],p=r[10],m=r[11],M=r[12],S=r[13],v=r[14],R=r[15];if(s[0].setComponents(c-a,d-f,m-g,R-M).normalize(),s[1].setComponents(c+a,d+f,m+g,R+M).normalize(),s[2].setComponents(c+o,d+h,m+_,R+S).normalize(),s[3].setComponents(c-o,d-h,m-_,R-S).normalize(),i)s[4].setComponents(l,u,p,v).normalize(),s[5].setComponents(c-l,d-u,m-p,R-v).normalize();else if(s[4].setComponents(c-l,d-u,m-p,R-v).normalize(),e===Cn)s[5].setComponents(c+l,d+u,m+p,R+v).normalize();else if(e===Us)s[5].setComponents(l,u,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qi)}intersectsSprite(t){qi.center.set(0,0,0);let e=mm.distanceTo(t.center);return qi.radius=.7071067811865476+e,qi.applyMatrix4(t.matrixWorld),this.intersectsSphere(qi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Wa.x=s.normal.x>0?t.max.x:t.min.x,Wa.y=s.normal.y>0?t.max.y:t.min.y,Wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new ee,fo=class n{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ri),i[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ri),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Nr=class extends fn{constructor(t=[],e=rs,i,s,r,a,o,l,c,f){super(t,e,i,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qi=class extends fn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ui=class extends fn{constructor(t,e,i=kn,s,r,a,o=Ye,l=Ye,c,f=ci,h=1){if(f!==ci&&f!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:h};super(u,s,r,a,o,l,f,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Bs(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Dr=class extends ui{constructor(t,e=kn,i=rs,s,r,a=Ye,o=Ye,l,c=ci){let f={width:t,height:t,depth:1},h=[f,f,f,f,f,f];super(t,t,e,i,s,r,a,o,l,c),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ur=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},$t=class n extends ce{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],h=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(h,2));function g(_,p,m,M,S,v,R,E,y,x,N){let b=v/y,T=R/x,I=v/2,P=R/2,C=E/2,L=y+1,O=x+1,F=0,W=0,G=new U;for(let k=0;k<O;k++){let z=k*T-P;for(let K=0;K<L;K++){let ot=K*b-I;G[_]=ot*M,G[p]=z*S,G[m]=C,c.push(G.x,G.y,G.z),G[_]=0,G[p]=0,G[m]=E>0?1:-1,f.push(G.x,G.y,G.z),h.push(K/y),h.push(1-k/x),F+=1}}for(let k=0;k<x;k++)for(let z=0;z<y;z++){let K=u+z+L*k,ot=u+z+L*(k+1),q=u+(z+1)+L*(k+1),et=u+(z+1)+L*k;l.push(K,ot,et),l.push(ot,q,et),W+=6}o.addGroup(d,W,N),d+=W,u+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ji=class n extends ce{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new U,f=new Vt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let h=0,u=3;h<=e;h++,u+=3){let d=i+h/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),f.x=(a[u]/t+1)/2,f.y=(a[u+1]/t+1)/2,l.push(f.x,f.y)}for(let h=1;h<=e;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Bt(a,3)),this.setAttribute("normal",new Bt(o,3)),this.setAttribute("uv",new Bt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},he=class n extends ce{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],h=[],u=[],d=[],g=0,_=[],p=i/2,m=0;M(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(f),this.setAttribute("position",new Bt(h,3)),this.setAttribute("normal",new Bt(u,3)),this.setAttribute("uv",new Bt(d,2));function M(){let v=new U,R=new U,E=0,y=(e-t)/i;for(let x=0;x<=r;x++){let N=[],b=x/r,T=b*(e-t)+t;for(let I=0;I<=s;I++){let P=I/s,C=P*l+o,L=Math.sin(C),O=Math.cos(C);R.x=T*L,R.y=-b*i+p,R.z=T*O,h.push(R.x,R.y,R.z),v.set(L,y,O).normalize(),u.push(v.x,v.y,v.z),d.push(P,1-b),N.push(g++)}_.push(N)}for(let x=0;x<s;x++)for(let N=0;N<r;N++){let b=_[N][x],T=_[N+1][x],I=_[N+1][x+1],P=_[N][x+1];(t>0||N!==0)&&(f.push(b,T,P),E+=3),(e>0||N!==r-1)&&(f.push(T,I,P),E+=3)}c.addGroup(m,E,0),m+=E}function S(v){let R=g,E=new Vt,y=new U,x=0,N=v===!0?t:e,b=v===!0?1:-1;for(let I=1;I<=s;I++)h.push(0,p*b,0),u.push(0,b,0),d.push(.5,.5),g++;let T=g;for(let I=0;I<=s;I++){let C=I/s*l+o,L=Math.cos(C),O=Math.sin(C);y.x=N*O,y.y=p*b,y.z=N*L,h.push(y.x,y.y,y.z),u.push(0,b,0),E.x=L*.5+.5,E.y=O*.5*b+.5,d.push(E.x,E.y),g++}for(let I=0;I<s;I++){let P=R+I,C=T+I;v===!0?f.push(C,C+1,P):f.push(C+1,C,P),x+=3}c.addGroup(m,x,v===!0?1:2),m+=x}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Yn=class n extends he{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Fr=class n extends ce{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];o(s),c(i),f(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let S=new U,v=new U,R=new U;for(let E=0;E<e.length;E+=3)d(e[E+0],S),d(e[E+1],v),d(e[E+2],R),l(S,v,R,M)}function l(M,S,v,R){let E=R+1,y=[];for(let x=0;x<=E;x++){y[x]=[];let N=M.clone().lerp(v,x/E),b=S.clone().lerp(v,x/E),T=E-x;for(let I=0;I<=T;I++)I===0&&x===E?y[x][I]=N:y[x][I]=N.clone().lerp(b,I/T)}for(let x=0;x<E;x++)for(let N=0;N<2*(E-x)-1;N++){let b=Math.floor(N/2);N%2===0?(u(y[x][b+1]),u(y[x+1][b]),u(y[x][b])):(u(y[x][b+1]),u(y[x+1][b+1]),u(y[x+1][b]))}}function c(M){let S=new U;for(let v=0;v<r.length;v+=3)S.x=r[v+0],S.y=r[v+1],S.z=r[v+2],S.normalize().multiplyScalar(M),r[v+0]=S.x,r[v+1]=S.y,r[v+2]=S.z}function f(){let M=new U;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];let v=p(M)/2/Math.PI+.5,R=m(M)/Math.PI+.5;a.push(v,1-R)}g(),h()}function h(){for(let M=0;M<a.length;M+=6){let S=a[M+0],v=a[M+2],R=a[M+4],E=Math.max(S,v,R),y=Math.min(S,v,R);E>.9&&y<.1&&(S<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),R<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function d(M,S){let v=M*3;S.x=t[v+0],S.y=t[v+1],S.z=t[v+2]}function g(){let M=new U,S=new U,v=new U,R=new U,E=new Vt,y=new Vt,x=new Vt;for(let N=0,b=0;N<r.length;N+=9,b+=6){M.set(r[N+0],r[N+1],r[N+2]),S.set(r[N+3],r[N+4],r[N+5]),v.set(r[N+6],r[N+7],r[N+8]),E.set(a[b+0],a[b+1]),y.set(a[b+2],a[b+3]),x.set(a[b+4],a[b+5]),R.copy(M).add(S).add(v).divideScalar(3);let T=p(R);_(E,b+0,M,T),_(y,b+2,S,T),_(x,b+4,v,T)}}function _(M,S,v,R){R<0&&M.x===1&&(a[S]=M.x-1),v.x===0&&v.z===0&&(a[S]=R/2/Math.PI+.5)}function p(M){return Math.atan2(M.z,-M.x)}function m(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var po=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Xt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let f=i[s],u=i[s+1]-f,d=(a-f)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Vt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,s=[],r=[],a=[],o=new U,l=new ee;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,f=Math.abs(s[0].x),h=Math.abs(s[0].y),u=Math.abs(s[0].z);f<=c&&(c=f,i.set(1,0,0)),h<=c&&(c=h,i.set(0,1,0)),u<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(se(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(se(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}};function th(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,f,h){let u=(a-r)/c-(o-r)/(c+f)+(o-a)/f,d=(o-a)/f-(l-a)/(f+h)+(l-o)/h;u*=f,d*=f,s(a,o,u,d)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Eu=new U,wu=new U,hc=new th,uc=new th,dc=new th,Or=class extends po{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,f;this.closed||o>0?c=s[(o-1)%r]:(wu.subVectors(s[0],s[1]).add(s[0]),c=wu);let h=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?f=s[(o+2)%r]:(Eu.subVectors(s[r-1],s[r-2]).add(s[r-1]),f=Eu),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),d),_=Math.pow(h.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(f),d);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),hc.initNonuniformCatmullRom(c.x,h.x,u.x,f.x,g,_,p),uc.initNonuniformCatmullRom(c.y,h.y,u.y,f.y,g,_,p),dc.initNonuniformCatmullRom(c.z,h.z,u.z,f.z,g,_,p)}else this.curveType==="catmullrom"&&(hc.initCatmullRom(c.x,h.x,u.x,f.x,this.tension),uc.initCatmullRom(c.y,h.y,u.y,f.y,this.tension),dc.initCatmullRom(c.z,h.z,u.z,f.z,this.tension));return i.set(hc.calc(l),uc.calc(l),dc.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gm(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=yd(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Mm(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let f=o,h=l;for(let u=e;u<s;u+=e){let d=n[u],g=n[u+1];d<o&&(o=d),g<l&&(l=g),d>f&&(f=d),g>h&&(h=g)}c=Math.max(f-o,h-l),c=c!==0?32767/c:0}return Br(r,a,e,o,l,c,0),a}function yd(n,t,e,i,s){let r;if(s===Lm(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Tu(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Tu(a/i|0,n[a],n[a+1],r);return r&&ks(r,r.next)&&(Hr(r),r=r.next),r}function ts(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(ks(e,e.next)||Ne(e.prev,e,e.next)===0)){if(Hr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Br(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Tm(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?_m(n,i,s,r):xm(n)){t.push(l.i,n.i,c.i),Hr(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=ym(ts(n),t),Br(n,t,e,i,s,r,2)):a===2&&vm(n,t,e,i,s,r):Br(ts(n),t,e,i,s,r,1);break}}}function xm(n){let t=n.prev,e=n,i=n.next;if(Ne(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,f=Math.min(s,r,a),h=Math.min(o,l,c),u=Math.max(s,r,a),d=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=f&&g.x<=u&&g.y>=h&&g.y<=d&&_r(s,o,r,l,a,c,g.x,g.y)&&Ne(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function _m(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ne(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,f=s.y,h=r.y,u=a.y,d=Math.min(o,l,c),g=Math.min(f,h,u),_=Math.max(o,l,c),p=Math.max(f,h,u),m=_c(d,g,t,e,i),M=_c(_,p,t,e,i),S=n.prevZ,v=n.nextZ;for(;S&&S.z>=m&&v&&v.z<=M;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&_r(o,f,l,h,c,u,S.x,S.y)&&Ne(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&_r(o,f,l,h,c,u,v.x,v.y)&&Ne(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=m;){if(S.x>=d&&S.x<=_&&S.y>=g&&S.y<=p&&S!==s&&S!==a&&_r(o,f,l,h,c,u,S.x,S.y)&&Ne(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=M;){if(v.x>=d&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&_r(o,f,l,h,c,u,v.x,v.y)&&Ne(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function ym(n,t){let e=n;do{let i=e.prev,s=e.next.next;!ks(i,s)&&Md(i,e,e.next,s)&&zr(i,s)&&zr(s,i)&&(t.push(i.i,e.i,s.i),Hr(e),Hr(e.next),e=n=s),e=e.next}while(e!==n);return ts(e)}function vm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cm(a,o)){let l=Sd(a,o);a=ts(a,a.next),l=ts(l,l.next),Br(a,t,e,i,s,r,0),Br(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Mm(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=yd(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Rm(c))}s.sort(Sm);for(let r=0;r<s.length;r++)e=bm(s[r],e);return e}function Sm(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function bm(n,t){let e=Em(n,t);if(!e)return t;let i=Sd(e,n);return ts(i,i.next),ts(e,e.next)}function Em(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(ks(n,e))return e;do{if(ks(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let h=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=i&&h>r&&(r=h,a=e.x<e.next.x?e:e.next,h===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,f=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&vd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let h=Math.abs(s-e.y)/(i-e.x);zr(e,n)&&(h<f||h===f&&(e.x>a.x||e.x===a.x&&wm(a,e)))&&(a=e,f=h)}e=e.next}while(e!==o);return a}function wm(n,t){return Ne(n.prev,n,t.prev)<0&&Ne(t.next,n,n.next)<0}function Tm(n,t,e,i){let s=n;do s.z===0&&(s.z=_c(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Am(s)}function Am(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function _c(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Rm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function vd(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function _r(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&vd(n,t,e,i,s,r,a,o)}function Cm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Im(n,t)&&(zr(n,t)&&zr(t,n)&&Pm(n,t)&&(Ne(n.prev,n,t.prev)||Ne(n,t.prev,t))||ks(n,t)&&Ne(n.prev,n,n.next)>0&&Ne(t.prev,t,t.next)>0)}function Ne(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function ks(n,t){return n.x===t.x&&n.y===t.y}function Md(n,t,e,i){let s=qa(Ne(n,t,e)),r=qa(Ne(n,t,i)),a=qa(Ne(e,i,n)),o=qa(Ne(e,i,t));return!!(s!==r&&a!==o||s===0&&Xa(n,e,t)||r===0&&Xa(n,i,t)||a===0&&Xa(e,n,i)||o===0&&Xa(e,t,i))}function Xa(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function qa(n){return n>0?1:n<0?-1:0}function Im(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Md(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function zr(n,t){return Ne(n.prev,n,n.next)<0?Ne(n,t,n.next)>=0&&Ne(n,n.prev,t)>=0:Ne(n,t,n.prev)<0||Ne(n,n.next,t)<0}function Pm(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Sd(n,t){let e=yc(n.i,n.x,n.y),i=yc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Tu(n,t,e,i){let s=yc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Hr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yc(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Lm(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var vc=class{static triangulate(t,e,i=2){return gm(t,e,i)}},kr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Au(t),Ru(i,t);let a=t.length;e.forEach(Au);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Ru(i,e[l]);let o=vc.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Au(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ru(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var es=class n extends Fr{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}};var Gr=class n extends Fr{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},gn=class n extends ce{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,f=l+1,h=t/o,u=e/l,d=[],g=[],_=[],p=[];for(let m=0;m<f;m++){let M=m*u-a;for(let S=0;S<c;S++){let v=S*h-r;g.push(v,-M,0),_.push(0,0,1),p.push(S/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let M=0;M<o;M++){let S=M+c*m,v=M+c*(m+1),R=M+1+c*(m+1),E=M+1+c*m;d.push(S,v,E),d.push(v,R,E)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var xn=class n extends ce{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,f=[],h=new U,u=new U,d=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let M=[],S=m/i,v=a+S*o,R=t*Math.cos(v),E=Math.sqrt(t*t-R*R),y=0;m===0&&a===0?y=.5/e:m===i&&l===Math.PI&&(y=-.5/e);for(let x=0;x<=e;x++){let N=x/e,b=s+N*r;h.x=-E*Math.cos(b),h.y=R,h.z=E*Math.sin(b),g.push(h.x,h.y,h.z),u.copy(h).normalize(),_.push(u.x,u.y,u.z),p.push(N+y,1-S),M.push(c++)}f.push(M)}for(let m=0;m<i;m++)for(let M=0;M<e;M++){let S=f[m][M+1],v=f[m][M],R=f[m+1][M],E=f[m+1][M+1];(m!==0||a>0)&&d.push(S,v,E),(m!==i-1||l<Math.PI)&&d.push(v,R,E)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(_,3)),this.setAttribute("uv",new Bt(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ns=class n extends ce{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],f=[],h=[],u=new U,d=new U,g=new U;for(let _=0;_<=i;_++){let p=a+_/i*o;for(let m=0;m<=s;m++){let M=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(M),d.y=(t+e*Math.cos(p))*Math.sin(M),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(M),u.y=t*Math.sin(M),g.subVectors(d,u).normalize(),f.push(g.x,g.y,g.z),h.push(m/s),h.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,M=(s+1)*(_-1)+p-1,S=(s+1)*(_-1)+p,v=(s+1)*_+p;l.push(m,M,v),l.push(M,S,v)}this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Gs=class n extends ce{constructor(t=1,e=.4,i=64,s=8,r=2,a=3){super(),this.type="TorusKnotGeometry",this.parameters={radius:t,tube:e,tubularSegments:i,radialSegments:s,p:r,q:a},i=Math.floor(i),s=Math.floor(s);let o=[],l=[],c=[],f=[],h=new U,u=new U,d=new U,g=new U,_=new U,p=new U,m=new U;for(let S=0;S<=i;++S){let v=S/i*r*Math.PI*2;M(v,r,a,t,d),M(v+.01,r,a,t,g),p.subVectors(g,d),m.addVectors(g,d),_.crossVectors(p,m),m.crossVectors(_,p),_.normalize(),m.normalize();for(let R=0;R<=s;++R){let E=R/s*Math.PI*2,y=-e*Math.cos(E),x=e*Math.sin(E);h.x=d.x+(y*m.x+x*_.x),h.y=d.y+(y*m.y+x*_.y),h.z=d.z+(y*m.z+x*_.z),l.push(h.x,h.y,h.z),u.subVectors(h,d).normalize(),c.push(u.x,u.y,u.z),f.push(S/i),f.push(R/s)}}for(let S=1;S<=i;S++)for(let v=1;v<=s;v++){let R=(s+1)*(S-1)+(v-1),E=(s+1)*S+(v-1),y=(s+1)*S+v,x=(s+1)*(S-1)+v;o.push(R,E,x),o.push(E,y,x)}this.setIndex(o),this.setAttribute("position",new Bt(l,3)),this.setAttribute("normal",new Bt(c,3)),this.setAttribute("uv",new Bt(f,2));function M(S,v,R,E,y){let x=Math.cos(S),N=Math.sin(S),b=R/v*S,T=Math.cos(b);y.x=E*(2+T)*.5*x,y.y=E*(2+T)*N*.5,y.z=E*Math.sin(b)*.5}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.tubularSegments,t.radialSegments,t.p,t.q)}};function ls(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Cu(s))s.isRenderTargetTexture?(Xt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Cu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function on(n){let t={};for(let e=0;e<n.length;e++){let i=ls(n[e]);for(let s in i)t[s]=i[s]}return t}function Cu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Nm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function eh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var bd={clone:ls,merge:on},Dm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Um=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,In=class extends hi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Dm,this.fragmentShader=Um,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ls(t.uniforms),this.uniformsGroups=Nm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new zt().setHex(s.value);break;case"v2":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Ie().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Yt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ee().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},mo=class extends In{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Rt=class extends hi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=xl,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Vs=class extends hi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},go=class extends hi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Is(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ya(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ci=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},xo=class extends Ci{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mc,endingEnd:mc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case gc:r=t,o=2*e-i;break;case xc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case gc:a=t,l=2*i-e;break;case xc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,h=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),_=g*g,p=_*g,m=-u*p+2*u*_-u*g,M=(1+u)*p+(-1.5-2*u)*_+(-.5+u)*g+1,S=(-1-d)*p+(1.5+d)*_+.5*g,v=d*p-d*_;for(let R=0;R!==o;++R)r[R]=m*a[f+R]+M*a[c+R]+S*a[l+R]+v*a[h+R];return r}},_o=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(i-e)/(s-e),h=1-f;for(let u=0;u!==o;++u)r[u]=a[c+u]*h+a[l+u]*f;return r}},yo=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},vo=class extends Ci{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,h=this.outTangents;if(!f||!h){let g=(i-e)/(s-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let u=o*2,d=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=d*u+g*2,M=h[m],S=h[m+1],v=t*u+g*2,R=f[v],E=f[v+1],y=Om(i,e,M,R,s);r[g]=Ed(y,_,S,E,p)}return r}};function Ed(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Fm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Om(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Ed(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Fm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var En=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Is(e,this.TimeBufferType),this.values=Is(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Is(t.times,Array),values:Is(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Ya(t.settings)&&(i.settings={inTangents:Is(t.settings.inTangents,Array),outTangents:Is(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _o(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new vo(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Sr:e=this.InterpolantFactoryMethodDiscrete;break;case ao:e=this.InterpolantFactoryMethodLinear;break;case Ja:e=this.InterpolantFactoryMethodSmooth;break;case pc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Sr;case this.InterpolantFactoryMethodLinear:return ao;case this.InterpolantFactoryMethodSmooth:return Ja;case this.InterpolantFactoryMethodBezier:return pc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Ya(this.settings)&&(Iu(this.settings.inTangents,t),Iu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Ya(this.settings)&&(Pu(this.settings.inTangents,t),Pu(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Up(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ja,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let h=o*i,u=h-i,d=h+i;for(let g=0;g!==i;++g){let _=e[h+g];if(_!==e[u+g]||_!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let h=o*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[h+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Ya(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Iu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Pu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=ao;var Ii=class extends En{constructor(t,e,i){super(t,e,i)}};Ii.prototype.ValueTypeName="bool";Ii.prototype.ValueBufferType=Array;Ii.prototype.DefaultInterpolation=Sr;Ii.prototype.InterpolantFactoryMethodLinear=void 0;Ii.prototype.InterpolantFactoryMethodSmooth=void 0;var Mo=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};Mo.prototype.ValueTypeName="color";var So=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};So.prototype.ValueTypeName="number";var bo=class extends Ci{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)De.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends En{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new bo(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends En{constructor(t,e,i){super(t,e,i)}};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Sr;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};Eo.prototype.ValueTypeName="vector";var wo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,h){return c.push(f,h),this},this.removeHandler=function(f){let h=c.indexOf(f);return h!==-1&&c.splice(h,2),this},this.getHandler=function(f){for(let h=0,u=c.length;h<u;h+=2){let d=c[h],g=c[h+1];if(d.global&&(d.lastIndex=0),d.test(f))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},wd=new wo,To=class{constructor(t){this.manager=t!==void 0?t:wd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};To.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wr=class extends je{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Xr=class extends Wr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fc=new ee,Lu=new U,Nu=new U,Ao=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.mapType=_n,this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ri,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new Ie(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Lu.setFromMatrixPosition(t.matrixWorld),e.position.copy(Lu),Nu.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nu),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){fc.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(fc,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Us||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(fc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},$a=new U,Za=new De,Wn=new U,qr=class extends je{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose($a,Za,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Za,Wn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose($a,Za,Wn),Wn.x===1&&Wn.y===1&&Wn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose($a,Za,Wn.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},wi=new U,Du=new Vt,Uu=new Vt,dn=class extends qr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Os*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Os*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){wi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(wi.x,wi.y).multiplyScalar(-t/wi.z),wi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wi.x,wi.y).multiplyScalar(-t/wi.z)}getViewSize(t,e){return this.getViewBounds(t,Du,Uu),e.subVectors(Uu,Du)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(vr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Yr=class extends qr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mc=class extends Ao{constructor(){super(new Yr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$r=class extends Wr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(je.DEFAULT_UP),this.updateMatrix(),this.target=new je,this.shadow=new Mc}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Zr=class extends ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Ps=-90,Ls=1,Ws=class extends je{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new dn(Ps,Ls,t,e);s.layers=this.layers,this.add(s);let r=new dn(Ps,Ls,t,e);r.layers=this.layers,this.add(r);let a=new dn(Ps,Ls,t,e);a.layers=this.layers,this.add(a);let o=new dn(Ps,Ls,t,e);o.layers=this.layers,this.add(o);let l=new dn(Ps,Ls,t,e);l.layers=this.layers,this.add(l);let c=new dn(Ps,Ls,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Cn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Us)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,h=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(h,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Ro=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nh="\\[\\]\\.:\\/",Bm=new RegExp("["+nh+"]","g"),ih="[^"+nh+"]",zm="[^"+nh.replace("\\.","")+"]",Hm=/((?:WC+[\/:])*)/.source.replace("WC",ih),km=/(WCOD+)?/.source.replace("WCOD",zm),Gm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ih),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ih),Wm=new RegExp("^"+Hm+km+Gm+Vm+"$"),Xm=["material","materials","bones","map"],Sc=class{constructor(t,e,i){let s=i||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Te=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bm,"")}static parseTrackName(t){let e=Wm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Xm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Xt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=Sc;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var sM=new Float32Array(1);var Jr=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,Xt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=performance.now();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};var ch=class ch{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};ch.prototype.isMatrix2=!0;var bc=ch;function sh(n,t,e,i){let s=qm(i);switch(e){case Gc:return n*t;case Oo:return n*t/s.components*s.byteLength;case Bo:return n*t/s.components*s.byteLength;case Li:return n*t*2/s.components*s.byteLength;case zo:return n*t*2/s.components*s.byteLength;case Vc:return n*t*3/s.components*s.byteLength;case wn:return n*t*4/s.components*s.byteLength;case Ho:return n*t*4/s.components*s.byteLength;case ta:case ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Go:case Wo:return Math.max(n,16)*Math.max(t,8)/4;case ko:case Vo:return Math.max(n,8)*Math.max(t,8)/2;case Xo:case qo:case $o:case Zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Yo:case sa:case Jo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ko:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case jo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case tl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case el:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case nl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case il:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case sl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case rl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case al:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ol:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ll:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case cl:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case hl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ul:case dl:case fl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case pl:case ml:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ra:case gl:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function qm(n){switch(n){case _n:case Bc:return{byteLength:1,components:1};case $s:case zc:case Gn:return{byteLength:2,components:1};case Uo:case Fo:return{byteLength:2,components:4};case kn:case Do:case Pn:return{byteLength:4,components:1};case Hc:case kc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Xt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Yd(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function $m(n){let t=new WeakMap;function e(o,l){let c=o.array,f=o.usage,h=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,f),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,l,c){let f=l.array,h=l.updateRanges;if(n.bindBuffer(c,o),h.length===0)n.bufferSubData(c,0,f);else{h.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<h.length;d++){let g=h[u],_=h[d];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++u,h[u]=_)}h.length=u+1;for(let d=0,g=h.length;d<g;d++){let _=h[d];n.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Zm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Jm=`#ifdef USE_ALPHAHASH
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
#endif`,Km=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Qm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,jm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,t0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,e0=`#ifdef USE_AOMAP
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
#endif`,n0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,i0=`#ifdef USE_BATCHING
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
#endif`,s0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,r0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,a0=`vec3 objectNormal = vec3( normal );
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
} // validated`,l0=`#ifdef USE_IRIDESCENCE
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
#endif`,h0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,u0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,d0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,f0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,p0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,m0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,g0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,x0=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_0=`#define PI 3.141592653589793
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
} // validated`,y0=`vec3 transformedNormal = objectNormal;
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
#endif`,v0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,M0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,S0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,b0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,E0="gl_FragColor = linearToOutputTexel( gl_FragColor );",w0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,T0=`#ifdef USE_ENVMAP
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
#endif`,A0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,R0=`#ifdef USE_ENVMAP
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
#endif`,C0=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,P0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,L0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,N0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,D0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,U0=`#ifdef USE_GRADIENTMAP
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
#endif`,O0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,B0=`varying vec3 vViewPosition;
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
#include <lightprobes_pars_fragment>`,H0=`#ifdef USE_ENVMAP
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
#endif`,k0=`ToonMaterial material;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,V0=`BlinnPhongMaterial material;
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
#endif`,q0=`uniform sampler2D dfgLUT;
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
#endif`,$0=`#if defined( RE_IndirectDiffuse )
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
#endif`,Z0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,J0=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,K0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Q0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,eg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ng=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ig=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sg=`#if defined( USE_POINTS_UV )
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
#endif`,rg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,og=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lg=`#if defined( USE_MORPHCOLORS )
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
#endif`,cg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`#ifdef USE_MORPHTARGETS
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
#endif`,ug=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,pg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,xg=`#ifdef USE_NORMALMAP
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
#endif`,_g=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yg=`#ifdef USE_CLEARCOAT_NORMALMAP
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
#endif`,Mg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sg=`#ifdef OPAQUE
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
}`,Eg=`#ifdef PREMULTIPLIED_ALPHA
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
#endif`,Rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ig=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ng=`float getShadowMask() {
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
}`,Dg=`#ifdef USE_SKINNING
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
#endif`,Fg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Og=`#ifdef USE_SKINNING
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
#endif`,zg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hg=`#if defined( TONE_MAPPING )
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gg=`#ifdef USE_TRANSMISSION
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
#endif`,Vg=`#ifdef USE_TRANSMISSION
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
#endif`,Wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,$g=`varying vec2 vUv;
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
}`,Jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kg=`uniform float backgroundBlurriness;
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
}`,Qg=`varying vec3 vWorldDirection;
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
}`,tx=`#include <common>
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
}`,ex=`#if DEPTH_PACKING == 3200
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
}`,nx=`#define DISTANCE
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
}`,ix=`#define DISTANCE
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
}`,sx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ax=`uniform float scale;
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
}`,lx=`#include <common>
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
}`,hx=`#define LAMBERT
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
}`,ux=`#define LAMBERT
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
}`,dx=`#define MATCAP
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
}`,px=`#define NORMAL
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
}`,mx=`#define NORMAL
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
}`,gx=`#define PHONG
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
}`,xx=`#define PHONG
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
}`,_x=`#define STANDARD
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
}`,yx=`#define STANDARD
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
}`,Mx=`#define TOON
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
}`,Sx=`uniform float size;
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
}`,Ex=`#include <common>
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
}`,te={alphahash_fragment:Zm,alphahash_pars_fragment:Jm,alphamap_fragment:Km,alphamap_pars_fragment:Qm,alphatest_fragment:jm,alphatest_pars_fragment:t0,aomap_fragment:e0,aomap_pars_fragment:n0,batching_pars_vertex:i0,batching_vertex:s0,begin_vertex:r0,beginnormal_vertex:a0,bsdfs:o0,iridescence_fragment:l0,bumpmap_pars_fragment:c0,clipping_planes_fragment:h0,clipping_planes_pars_fragment:u0,clipping_planes_pars_vertex:d0,clipping_planes_vertex:f0,color_fragment:p0,color_pars_fragment:m0,color_pars_vertex:g0,color_vertex:x0,common:_0,defaultnormal_vertex:y0,displacementmap_pars_vertex:v0,displacementmap_vertex:M0,emissivemap_fragment:S0,emissivemap_pars_fragment:b0,colorspace_fragment:E0,colorspace_pars_fragment:w0,envmap_fragment:T0,envmap_common_pars_fragment:A0,envmap_pars_fragment:R0,envmap_pars_vertex:C0,envmap_physical_pars_fragment:H0,envmap_vertex:I0,fog_vertex:P0,fog_pars_vertex:L0,fog_fragment:N0,fog_pars_fragment:D0,gradientmap_pars_fragment:U0,lightmap_pars_fragment:F0,lights_lambert_fragment:O0,lights_lambert_pars_fragment:B0,lights_pars_begin:z0,lights_toon_fragment:k0,lights_toon_pars_fragment:G0,lights_phong_fragment:V0,lights_phong_pars_fragment:W0,lights_physical_fragment:X0,lights_physical_pars_fragment:q0,lights_fragment_begin:Y0,lights_fragment_maps:$0,lights_fragment_end:Z0,lightprobes_pars_fragment:J0,logdepthbuf_fragment:K0,logdepthbuf_pars_fragment:Q0,logdepthbuf_pars_vertex:j0,logdepthbuf_vertex:tg,map_fragment:eg,map_pars_fragment:ng,map_particle_fragment:ig,map_particle_pars_fragment:sg,metalnessmap_fragment:rg,metalnessmap_pars_fragment:ag,morphinstance_vertex:og,morphcolor_vertex:lg,morphnormal_vertex:cg,morphtarget_pars_vertex:hg,morphtarget_vertex:ug,normal_fragment_begin:dg,normal_fragment_maps:fg,normal_pars_fragment:pg,normal_pars_vertex:mg,normal_vertex:gg,normalmap_pars_fragment:xg,clearcoat_normal_fragment_begin:_g,clearcoat_normal_fragment_maps:yg,clearcoat_pars_fragment:vg,iridescence_pars_fragment:Mg,opaque_fragment:Sg,packing:bg,premultiplied_alpha_fragment:Eg,project_vertex:wg,dithering_fragment:Tg,dithering_pars_fragment:Ag,roughnessmap_fragment:Rg,roughnessmap_pars_fragment:Cg,shadowmap_pars_fragment:Ig,shadowmap_pars_vertex:Pg,shadowmap_vertex:Lg,shadowmask_pars_fragment:Ng,skinbase_vertex:Dg,skinning_pars_vertex:Ug,skinning_vertex:Fg,skinnormal_vertex:Og,specularmap_fragment:Bg,specularmap_pars_fragment:zg,tonemapping_fragment:Hg,tonemapping_pars_fragment:kg,transmission_fragment:Gg,transmission_pars_fragment:Vg,uv_pars_fragment:Wg,uv_pars_vertex:Xg,uv_vertex:qg,worldpos_vertex:Yg,background_vert:$g,background_frag:Zg,backgroundCube_vert:Jg,backgroundCube_frag:Kg,cube_vert:Qg,cube_frag:jg,depth_vert:tx,depth_frag:ex,distance_vert:nx,distance_frag:ix,equirect_vert:sx,equirect_frag:rx,linedashed_vert:ax,linedashed_frag:ox,meshbasic_vert:lx,meshbasic_frag:cx,meshlambert_vert:hx,meshlambert_frag:ux,meshmatcap_vert:dx,meshmatcap_frag:fx,meshnormal_vert:px,meshnormal_frag:mx,meshphong_vert:gx,meshphong_frag:xx,meshphysical_vert:_x,meshphysical_frag:yx,meshtoon_vert:vx,meshtoon_frag:Mx,points_vert:Sx,points_frag:bx,shadow_vert:Ex,shadow_frag:wx,sprite_vert:Tx,sprite_frag:Ax},Tt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Kn={basic:{uniforms:on([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:on([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},envMapIntensity:{value:1}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:on([Tt.common,Tt.specularmap,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:on([Tt.common,Tt.envmap,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.roughnessmap,Tt.metalnessmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:on([Tt.common,Tt.aomap,Tt.lightmap,Tt.emissivemap,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.gradientmap,Tt.fog,Tt.lights,{emissive:{value:new zt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:on([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,Tt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:on([Tt.points,Tt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:on([Tt.common,Tt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:on([Tt.common,Tt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:on([Tt.common,Tt.bumpmap,Tt.normalmap,Tt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:on([Tt.sprite,Tt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distance:{uniforms:on([Tt.common,Tt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distance_vert,fragmentShader:te.distance_frag},shadow:{uniforms:on([Tt.lights,Tt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Kn.physical={uniforms:on([Kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Yt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var vl={r:0,b:0,g:0},Rx=new ee,$d=new Yt;$d.set(-1,0,0,0,1,0,0,0,1);function Cx(n,t,e,i,s,r){let a=new zt(0),o=s===!0?0:1,l,c,f=null,h=0,u=null;function d(M){let S=M.isScene===!0?M.background:null;if(S&&S.isTexture){let v=M.backgroundBlurriness>0;S=t.get(S,v)}return S}function g(M){let S=!1,v=d(M);v===null?p(a,o):v&&v.isColor&&(p(v,1),S=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?e.buffers.color.setClear(0,0,0,1,r):R==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(M,S){let v=d(S);v&&v.isCubeTexture?(c===void 0&&(c=new Ht(new $t(1,1,1),new In({name:"BackgroundCubeMaterial",uniforms:ls(Kn.backgroundCube.uniforms),vertexShader:Kn.backgroundCube.vertexShader,fragmentShader:Kn.backgroundCube.fragmentShader,side:tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,E,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Rx.makeRotationFromEuler(S.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($d),c.material.toneMapped=le.getTransfer(v.colorSpace)!==_e,(f!==v||h!==v.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,f=v,h=v.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Ht(new gn(2,2),new In({name:"BackgroundMaterial",uniforms:ls(Kn.background.uniforms),vertexShader:Kn.background.vertexShader,fragmentShader:Kn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=le.getTransfer(v.colorSpace)!==_e,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||h!==v.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,h=v.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null))}function p(M,S){M.getRGB(vl,eh(n)),e.buffers.color.setClear(vl.r,vl.g,vl.b,S,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,S=1){a.set(M),o=S,p(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(a,o)},render:g,addToRenderList:_,dispose:m}}function Ix(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function o(T,I,P,C,L){let O=!1,F=h(T,C,P,I);r!==F&&(r=F,c(r.object)),O=d(T,C,P,L),O&&g(T,C,P,L),L!==null&&t.update(L,n.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,v(T,I,P,C),L!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(L).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function f(T){return n.deleteVertexArray(T)}function h(T,I,P,C){let L=C.wireframe===!0,O=i[I.id];O===void 0&&(O={},i[I.id]=O);let F=T.isInstancedMesh===!0?T.id:0,W=O[F];W===void 0&&(W={},O[F]=W);let G=W[P.id];G===void 0&&(G={},W[P.id]=G);let k=G[L];return k===void 0&&(k=u(l()),G[L]=k),k}function u(T){let I=[],P=[],C=[];for(let L=0;L<e;L++)I[L]=0,P[L]=0,C[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:P,attributeDivisors:C,object:T,attributes:{},index:null}}function d(T,I,P,C){let L=r.attributes,O=I.attributes,F=0,W=P.getAttributes();for(let G in W)if(W[G].location>=0){let z=L[G],K=O[G];if(K===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(K=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(K=T.instanceColor)),z===void 0||z.attribute!==K||K&&z.data!==K.data)return!0;F++}return r.attributesNum!==F||r.index!==C}function g(T,I,P,C){let L={},O=I.attributes,F=0,W=P.getAttributes();for(let G in W)if(W[G].location>=0){let z=O[G];z===void 0&&(G==="instanceMatrix"&&T.instanceMatrix&&(z=T.instanceMatrix),G==="instanceColor"&&T.instanceColor&&(z=T.instanceColor));let K={};K.attribute=z,z&&z.data&&(K.data=z.data),L[G]=K,F++}r.attributes=L,r.attributesNum=F,r.index=C}function _(){let T=r.newAttributes;for(let I=0,P=T.length;I<P;I++)T[I]=0}function p(T){m(T,0)}function m(T,I){let P=r.newAttributes,C=r.enabledAttributes,L=r.attributeDivisors;P[T]=1,C[T]===0&&(n.enableVertexAttribArray(T),C[T]=1),L[T]!==I&&(n.vertexAttribDivisor(T,I),L[T]=I)}function M(){let T=r.newAttributes,I=r.enabledAttributes;for(let P=0,C=I.length;P<C;P++)I[P]!==T[P]&&(n.disableVertexAttribArray(P),I[P]=0)}function S(T,I,P,C,L,O,F){F===!0?n.vertexAttribIPointer(T,I,P,L,O):n.vertexAttribPointer(T,I,P,C,L,O)}function v(T,I,P,C){_();let L=C.attributes,O=P.getAttributes(),F=I.defaultAttributeValues;for(let W in O){let G=O[W];if(G.location>=0){let k=L[W];if(k===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(k=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(k=T.instanceColor)),k!==void 0){let z=k.normalized,K=k.itemSize,ot=t.get(k);if(ot===void 0)continue;let q=ot.buffer,et=ot.type,lt=ot.bytesPerElement,dt=et===n.INT||et===n.UNSIGNED_INT||k.gpuType===Do;if(k.isInterleavedBufferAttribute){let ct=k.data,It=ct.isInterleavedBuffer===!0?ct.stride:ct.itemSize,Zt=k.offset;if(ct.isInstancedInterleavedBuffer||ct.isInstancedBufferAttribute){for(let X=0;X<G.locationSize;X++)m(G.location+X,ct.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let X=0;X<G.locationSize;X++)p(G.location+X);n.bindBuffer(n.ARRAY_BUFFER,q);for(let X=0;X<G.locationSize;X++)S(G.location+X,K/G.locationSize,et,z,It*lt,(Zt+K/G.locationSize*X)*lt,dt)}else{if(k.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)m(G.location+ct,k.meshPerAttribute);T.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let ct=0;ct<G.locationSize;ct++)p(G.location+ct);n.bindBuffer(n.ARRAY_BUFFER,q);for(let ct=0;ct<G.locationSize;ct++)S(G.location+ct,K/G.locationSize,et,z,K*lt,K/G.locationSize*ct*lt,dt)}}else if(F!==void 0){let z=F[W];if(z!==void 0)switch(z.length){case 2:n.vertexAttrib2fv(G.location,z);break;case 3:n.vertexAttrib3fv(G.location,z);break;case 4:n.vertexAttrib4fv(G.location,z);break;default:n.vertexAttrib1fv(G.location,z)}}}}M()}function R(){N();for(let T in i){let I=i[T];for(let P in I){let C=I[P];for(let L in C){let O=C[L];for(let F in O)f(O[F].object),delete O[F];delete C[L]}}delete i[T]}}function E(T){if(i[T.id]===void 0)return;let I=i[T.id];for(let P in I){let C=I[P];for(let L in C){let O=C[L];for(let F in O)f(O[F].object),delete O[F];delete C[L]}}delete i[T.id]}function y(T){for(let I in i){let P=i[I];for(let C in P){let L=P[C];if(L[T.id]===void 0)continue;let O=L[T.id];for(let F in O)f(O[F].object),delete O[F];delete L[T.id]}}}function x(T){for(let I in i){let P=i[I],C=T.isInstancedMesh===!0?T.id:0,L=P[C];if(L!==void 0){for(let O in L){let F=L[O];for(let W in F)f(F[W].object),delete F[W];delete L[O]}delete P[C],Object.keys(P).length===0&&delete i[I]}}}function N(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:b,dispose:R,releaseStatesOfGeometry:E,releaseStatesOfObject:x,releaseStatesOfProgram:y,initAttributes:_,enableAttribute:p,disableUnusedAttributes:M}}function Px(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,f){f!==0&&(n.drawArraysInstanced(i,l,c,f),e.update(c,i,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,f);let u=0;for(let d=0;d<f;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Lx(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let y=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==wn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){let x=y===Gn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(y!==_n&&y!==Pn&&!x&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(Xt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let h=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&h===!1;e.reversedDepthBuffer===!0&&h===!1&&Xt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&h===!0&&Xt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),R=n.getParameter(n.MAX_SAMPLES),E=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:d,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:v,maxSamples:R,samples:E}}function Nx(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Bn,o=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){let d=h.length!==0||u||i!==0||s;return s=u,i=h.length,d},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,u){e=f(h,u,0)},this.setState=function(h,u,d){let g=h.clippingPlanes,_=h.clipIntersection,p=h.clipShadows,m=n.get(h);if(!s||g===null||g.length===0||r&&!p)r?f(null):c();else{let M=r?0:i,S=M*4,v=m.clippingState||null;l.value=v,v=f(g,u,S,d);for(let R=0;R!==S;++R)v[R]=e[R];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(h,u,d,g){let _=h!==null?h.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=d+_*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let S=0,v=d;S!==_;++S,v+=4)a.copy(h[S]).applyMatrix4(M,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var la=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Nr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new $t(5,5,5),r=new In({name:"CubemapFromEquirect",uniforms:ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:tn,blending:is});r.uniforms.tEquirect.value=e;let a=new Ht(s,r),o=e.minFilter;return e.minFilter===Hn&&(e.minFilter=Qe),new Ws(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Td=256,Dx=3,Ux=20,Zd=256,Jd=16,Fx=3,Ox=new U,Bx=new zt,Sl=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Ws(1,10,null),this._boxMesh=new Ht(new $t(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=Ox}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let h=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(Bx));let p=new Ws(i,s,f);return p.position.copy(o),p.update(l,t),l.autoClear=h,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=_,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Td,Kc(t))}_fromTexture(t,e){t.mapping===rs||t.mapping===Ys?this._setSize(t.image.length===0?Td:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Ad(t,!1,!1),i=Math.log2(t)-Dx;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Ad(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===rs||t.mapping===Ys?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=zx(),this._integrationMaterial=Hx());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Jd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-Fx)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Zd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=kx());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Ad(n,t,e){return new la(n,{minFilter:Hn,generateMipmaps:t,type:Gn,colorSpace:br,depthBuffer:e})}function ca(n,t,e){return new In({name:n,uniforms:t,vertexShader:te.cube_vert,fragmentShader:e,side:tn,blending:is,depthTest:!1,depthWrite:!1})}function zx(){return ca("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Zd}u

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
	`)}function Hx(){return ca("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Jd}},`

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
	`)}function kx(){return ca("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ux}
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
	`)}function Rd(){return ca("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cd(){return ca("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Gx(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Po||d===Lo)if(t.has(u)){let g=t.get(u).texture;return o(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let _=new la(g.height);return _.fromEquirectangularTexture(n,u),t.set(u,_),u.addEventListener("dispose",c),o(_.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Po||d===Lo,_=d===rs||d===Ys;if(g||_){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Sl(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let M=u.image;return g&&M&&M.height>0||_&&M&&l(M)?(i===null&&(i=new Sl(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",f),p.texture):null}}}return u}function o(u,d){return d===Po?u.mapping=rs:d===Lo&&(u.mapping=Ys),u}function l(u){let d=0,g=6;for(let _=0;_<g;_++)u[_]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function f(u){let d=u.target;d.removeEventListener("dispose",f);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function h(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:h}}function Vx(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&yr("WebGLRenderer: "+i+" extension not supported."),s}}}function Wx(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function f(g){let _=g.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function h(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let M=_!==null?_.array.length:p.array.length/3-1,S=p.count>=65535?Ji:Zi,v=new S(Math.ceil(M/3)*6,1),R=v.array;if(_!==null){let y=_.array;m=_.version;for(let x=0,N=0;x<M;x+=3){let b=y[x+0],T=y[x+1],I=y[x+2];R[N++]=b,R[N++]=T,R[N++]=T,R[N++]=I,R[N++]=I,R[N++]=b}}else{m=p.version;for(let y=0,x=0;y<M;y+=3){let N=y+0,b=y+1,T=y+2;R[x++]=N,R[x++]=b,R[x++]=b,R[x++]=T,R[x++]=T,R[x++]=N}}v.version=m;let E=r.get(g);E&&t.remove(E),r.set(g,v)}function u(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&h(g)}else h(g);return r.get(g)}function d(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:f,getWireframeAttribute:u,dispose:d}}function Xx(n,t,e){let i;function s(h){i=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function l(h,u){n.drawElements(i,u,r,h*a),e.update(u,i,1)}function c(h,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,h*a,d),e.update(u,i,d))}function f(h,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,h,0,d);let _=0;for(let p=0;p<d;p++)_+=u[p];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function qx(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Yx(n,t,e){let i=new WeakMap,s=new Ie;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=f!==void 0?f.length:0,u=i.get(o);if(u===void 0||u.count!==h){let N=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",N)};u!==void 0&&u.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],S=0;d===!0&&(S=1),g===!0&&(S=2),_===!0&&(S=3);let v=o.attributes.position.count*S,R=1;v>t.maxTextureSize&&(R=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*R*4*h),y=new $i(E,v,R,h);y.type=Pn,y.needsUpdate=!0;let x=S*4;for(let b=0;b<h;b++){let T=p[b],I=m[b],P=M[b],C=v*R*4*b;for(let L=0;L<T.count;L++){let O=L*x;d===!0&&(s.fromBufferAttribute(T,L),E[C+O+0]=s.x,E[C+O+1]=s.y,E[C+O+2]=s.z,E[C+O+3]=0),g===!0&&(s.fromBufferAttribute(I,L),E[C+O+4]=s.x,E[C+O+5]=s.y,E[C+O+6]=s.z,E[C+O+7]=0),_===!0&&(s.fromBufferAttribute(P,L),E[C+O+8]=s.x,E[C+O+9]=s.y,E[C+O+10]=s.z,E[C+O+11]=P.itemSize===4?s.w:1)}}u={count:h,texture:y,size:new Vt(v,R)},i.set(o,u),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let _=0;_<c.length;_++)d+=c[_];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function $x(n,t,e,i,s){let r=new WeakMap;function a(c){let f=s.render.frame,h=c.geometry,u=t.get(c,h);if(r.get(u)!==f&&(t.update(u),r.set(u,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==f&&(d.update(),r.set(d,f))}return u}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var Zx={[Pc]:"LINEAR_TONE_MAPPING",[Lc]:"REINHARD_TONE_MAPPING",[Nc]:"CINEON_TONE_MAPPING",[Qr]:"ACES_FILMIC_TONE_MAPPING",[Uc]:"AGX_TONE_MAPPING",[Fc]:"NEUTRAL_TONE_MAPPING",[Dc]:"CUSTOM_TONE_MAPPING"};function Jx(n,t,e,i,s,r){let a=new bn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new ce;f.setAttribute("position",new Bt([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Bt([0,2,0,0,2,0],2));let h=new mo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ht(f,h),d=new Yr(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,M=null,S=[],v=!1;this.setSize=function(R,E){a.setSize(R,E),o!==null&&o.setSize(R,E),l!==null&&l.setSize(R,E);for(let y=0;y<S.length;y++){let x=S[y];x.setSize&&x.setSize(R,E)}},this.setEffects=function(R){S=R,v=S.length>0&&S[0].isRenderPass===!0;let E=a.width,y=a.height;S.length>0&&o===null&&(o=new bn(E,y,{type:Gn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(E,y,{type:Gn,depthBuffer:!1,stencilBuffer:!1}));let x=s===!0&&S.some(N=>N.needsDepthTexture===!0);x!==(a.depthTexture!==null)&&(x===!0&&c===null&&(c=new ui(E,y),r===!0&&(c.format=di,c.type=as)),a.dispose(),a.depthTexture=x?c:null,a.resolveDepthBuffer=x,a.storeMultisampledDepthBuffer=x);for(let N=0;N<S.length;N++){let b=S[N];b.setSize&&b.setSize(E,y),x&&b.needsDepthTexture===!0&&b.setDepthTexture&&b.setDepthTexture(c)}},this.begin=function(R,E){if(p||R.toneMapping===Zn&&S.length===0)return!1;if(M=E,E!==null){let y=E.width,x=E.height;(a.width!==y||a.height!==x)&&this.setSize(y,x)}return v===!1&&R.setRenderTarget(a),m=R.toneMapping,R.toneMapping=Zn,!0},this.hasRenderPass=function(){return v},this.end=function(R,E){R.toneMapping=m,p=!0;let y=a,x=o;for(let N=0;N<S.length;N++){let b=S[N];b.enabled!==!1&&(b.render(R,x,y,E),b.needsSwap!==!1&&(y=x,x=x===o?l:o))}if(g!==R.outputColorSpace||_!==R.toneMapping){g=R.outputColorSpace,_=R.toneMapping,h.defines={},le.getTransfer(g)===_e&&(h.defines.SRGB_TRANSFER="");let N=Zx[_];N&&(h.defines[N]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=y.texture,R.setRenderTarget(M),R.render(u,d),M=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),f.dispose(),h.dispose()}}var Kd=new fn,Qd=new ui(1,1),jd=new Dr(1),tf=new $i,ef=new co,nf=new Nr,Id=[],Pd=[],Ld=new Float32Array(16),Nd=new Float32Array(9),Dd=new Float32Array(4);function Js(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Id[s];if(r===void 0&&(r=new Float32Array(s),Id[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ge(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function El(n,t){let e=Pd[t];e===void 0&&(e=new Int32Array(t),Pd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Kx(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Qx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2fv(this.addr,t),Ve(e,t)}}function jx(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;n.uniform3fv(this.addr,t),Ve(e,t)}}function t_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4fv(this.addr,t),Ve(e,t)}}function e_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;Dd.set(i),n.uniformMatrix2fv(this.addr,!1,Dd),Ve(e,i)}}function n_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;Nd.set(i),n.uniformMatrix3fv(this.addr,!1,Nd),Ve(e,i)}}function i_(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ge(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,i))return;Ld.set(i),n.uniformMatrix4fv(this.addr,!1,Ld),Ve(e,i)}}function s_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function r_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2iv(this.addr,t),Ve(e,t)}}function a_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3iv(this.addr,t),Ve(e,t)}}function o_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4iv(this.addr,t),Ve(e,t)}}function l_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function c_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;n.uniform2uiv(this.addr,t),Ve(e,t)}}function h_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;n.uniform3uiv(this.addr,t),Ve(e,t)}}function u_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;n.uniform4uiv(this.addr,t),Ve(e,t)}}function wl(n){return n.version===0&&(n.compareFunction=Yc,n.needsUpdate=!0),n}function d_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=wl(Qd):r=Kd,e.setTexture2D(t||r,s)}function f_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ef,s)}function p_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=wl(jd):r=nf,e.setTextureCube(t||r,s)}function m_(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||tf,s)}function g_(n){switch(n){case 5126:return Kx;case 35664:return Qx;case 35665:return jx;case 35666:return t_;case 35674:return e_;case 35675:return n_;case 35676:return i_;case 5124:case 35670:return s_;case 35667:case 35671:return r_;case 35668:case 35672:return a_;case 35669:case 35673:return o_;case 5125:return l_;case 36294:return c_;case 36295:return h_;case 36296:return u_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return f_;case 35680:case 36300:case 36308:case 36293:return p_;case 36289:case 36303:case 36311:case 36292:return m_}}function x_(n,t){n.uniform1fv(this.addr,t)}function __(n,t){let e=Js(t,this.size,2);n.uniform2fv(this.addr,e)}function y_(n,t){let e=Js(t,this.size,3);n.uniform3fv(this.addr,e)}function v_(n,t){let e=Js(t,this.size,4);n.uniform4fv(this.addr,e)}function M_(n,t){let e=Js(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function S_(n,t){let e=Js(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function b_(n,t){let e=Js(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function E_(n,t){n.uniform1iv(this.addr,t)}function w_(n,t){n.uniform2iv(this.addr,t)}function T_(n,t){n.uniform3iv(this.addr,t)}function A_(n,t){n.uniform4iv(this.addr,t)}function R_(n,t){n.uniform1uiv(this.addr,t)}function C_(n,t){n.uniform2uiv(this.addr,t)}function I_(n,t){n.uniform3uiv(this.addr,t)}function P_(n,t){n.uniform4uiv(this.addr,t)}function L_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=wl(Qd):a=Kd;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function N_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ef,r[a])}function D_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=wl(jd):a=nf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function U_(n,t,e){let i=this.cache,s=t.length,r=El(e,s);Ge(i,r)||(n.uniform1iv(this.addr,r),Ve(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||tf,r[a])}function F_(n){switch(n){case 5126:return x_;case 35664:return __;case 35665:return y_;case 35666:return v_;case 35674:return M_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return E_;case 35667:case 35671:return w_;case 35668:case 35672:return T_;case 35669:case 35673:return A_;case 5125:return R_;case 36294:return C_;case 36295:return I_;case 36296:return P_;case 35678:case 36198:case 36298:case 36306:case 35682:return L_;case 35679:case 36299:case 36307:return N_;case 35680:case 36300:case 36308:case 36293:return D_;case 36289:case 36303:case 36311:case 36292:return U_}}var dh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=g_(e.type)}},fh=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=F_(e.type)}},ph=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},hh=/(\w+)(\])?(\[|\.)?/g;function Ud(n,t){n.seq.push(t),n.map[t.id]=t}function O_(n,t,e){let i=n.name,s=i.length;for(hh.lastIndex=0;;){let r=hh.exec(i),a=hh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Ud(e,c===void 0?new dh(o,n,t):new fh(o,n,t));break}else{let h=e.map[o];h===void 0&&(h=new ph(o),Ud(e,h)),e=h}}}var Zs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);O_(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Fd(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var B_=37297,z_=0;function H_(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Od=new Yt;function k_(n){le._getMatrix(Od,le.workingColorSpace,n);let t=`mat3( ${Od.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case Er:return[t,"LinearTransferOETF"];case _e:return[t,"sRGBTransferOETF"];default:return Xt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Bd(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+H_(n.getShaderSource(t),o)}else return r}function G_(n,t){let e=k_(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var V_={[Pc]:"Linear",[Lc]:"Reinhard",[Nc]:"Cineon",[Qr]:"ACESFilmic",[Uc]:"AgX",[Fc]:"Neutral",[Dc]:"Custom"};function W_(n,t){let e=V_[t];return e===void 0?(Xt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ml=new U;function X_(){le.getLuminanceCoefficients(Ml);let n=Ml.x.toFixed(4),t=Ml.y.toFixed(4),e=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function q_(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(oa).join(`
`)}function Y_(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $_(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function oa(n){return n!==""}function zd(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hd(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Z_=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(n){return n.replace(Z_,J_)}function J_(n,t){let e=te[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mh(e)}var K_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kd(n){return n.replace(K_,Q_)}function Q_(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gd(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var j_={[Kr]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function ty(n){return j_[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ey={[Ys]:"ENVMAP_MODE_REFRACTION"};function ny(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ey[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iy={[Ic]:"ENVMAP_BLENDING_MULTIPLY",[nd]:"ENVMAP_BLENDING_MIX",[id]:"ENVMAP_BLENDING_ADD"};function sy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iy[n.combine]||"ENVMAP_BLENDING_NONE"}function ry(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ty(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=ny(e),h=sy(e),u=q_(e),d=Y_(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oa).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(oa).join(`
`),p.length>0&&(p+=`
`)):(_=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(oa).join(`
`),p=[Gd(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+h:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Zn?"#define TONE_MAPPING":"",e.toneMapping!==Zn?te.tonemapping_pars_fragment:"",e.toneMapping!==Zn?W_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,G_("linearToOutputTexel",e.outputColorSpace),X_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(oa).join(`
`)),a=mh(a),a=zd(a,e),a=Hd(a,e),o=mh(o),o=zd(o,e),o=Hd(o,e),a=kd(a),o=kd(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Zc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let M=m+_+a,S=m+p+o,v=Fd(s,s.VERTEX_SHADER,M),R=Fd(s,s.FRAGMENT_SHADER,S);s.attachShader(g,v),s.attachShader(g,R),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function E(b){if(n.debug.checkShaderErrors){let T=s.getProgramInfoLog(g)||"",I=s.getShaderInfoLog(v)||"",P=s.getShaderInfoLog(R)||"",C=T.trim(),L=I.trim(),O=P.trim(),F=!0,W=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(F=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,R);else{let G=Bd(s,v,"vertex"),k=Bd(s,R,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+C+`
`+G+`
`+k)}else C!==""?Xt("WebGLProgram: Program Info Log:",C):(L===""||O==="")&&(W=!1);W&&(b.diagnostics={runnable:F,programLog:C,vertexShader:{log:L,prefix:_},fragmentShader:{log:O,prefix:p}})}s.deleteShader(v),s.deleteShader(R),y=new Zs(s,g),x=$_(s,g)}let y;this.getUniforms=function(){return y===void 0&&E(this),y};let x;this.getAttributes=function(){return x===void 0&&E(this),x};let N=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(g,B_)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=z_++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=R,this}var ay=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xh(t),e.set(t,i)),i}},xh=class{constructor(t){this.id=ay++,this.code=t,this.usedTimes=0}};function oy(n){return n===Li||n===sa||n===ra}function ly(n,t,e,i,s,r){let a=new Ar,o=new gh,l=new Set,c=[],f=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return l.add(y),y===0?"uv":`uv${y}`}function g(y,x,N,b,T,I){let P=b.fog,C=T.geometry,L=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?b.environment:null,O=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,F=t.get(y.envMap||L,O),W=u[y.type],G=i.precision;y.precision!==null&&(G=i.getMaxPrecision(y.precision),G!==y.precision&&Xt("WebGLProgram.getParameters:",y.precision,"not supported, using",G,"instead."));let k=C.morphAttributes.position||C.morphAttributes.normal||C.morphAttributes.color,z=k!==void 0?k.length:0,K=0;C.morphAttributes.position!==void 0&&(K=1),C.morphAttributes.normal!==void 0&&(K=2),C.morphAttributes.color!==void 0&&(K=3);let ot,q,et,lt;if(W){let wt=Kn[W];ot=wt.vertexShader,q=wt.fragmentShader}else{ot=y.vertexShader,q=y.fragmentShader;let wt=o.getVertexShaderStage(y),ye=o.getFragmentShaderStage(y);o.update(y,wt,ye),et=wt.id,lt=ye.id}let dt=n.getRenderTarget(),ct=n.state.buffers.depth.getReversed(),It=T.isInstancedMesh===!0,Zt=T.isBatchedMesh===!0,X=!!y.map,rt=!!y.matcap,ht=!!F,pt=ht&&F.isPMREMTexture===!0,Ct=!!y.aoMap,Mt=!!y.lightMap,nt=!!y.bumpMap&&y.wireframe===!1,Wt=!!y.normalMap,ne=!!y.displacementMap,ie=!!y.emissiveMap,re=!!y.metalnessMap,Pe=!!y.roughnessMap,we=y.anisotropy>0,V=y.clearcoat>0,Ce=y.diffuseRoughness>0,fe=y.dispersion>0,pe=y.retroreflectivity>0,_t=y.iridescence>0,be=y.sheen>0,Ft=y.transmission>0,kt=we&&!!y.anisotropyMap,D=V&&!!y.clearcoatMap,w=V&&!!y.clearcoatNormalMap,Y=V&&!!y.clearcoatRoughnessMap,ut=Ce&&!!y.diffuseRoughnessMap,at=_t&&!!y.iridescenceMap,gt=_t&&!!y.iridescenceThicknessMap,bt=be&&!!y.sheenColorMap,tt=be&&!!y.sheenRoughnessMap,it=!!y.specularMap,yt=!!y.specularColorMap,B=!!y.specularIntensityMap,st=Ft&&!!y.transmissionMap,j=Ft&&!!y.thicknessMap,vt=!!y.gradientMap,mt=!!y.alphaMap,xt=y.alphaTest>0,Ot=!!y.alphaHash,jt=!!y.extensions,ft=Zn;y.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(ft=n.toneMapping);let Gt=pt?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,Kt={shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:ot,fragmentShader:q,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:lt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:G,batching:Zt,batchingColor:Zt&&T._colorsTexture!==null,instancing:It,instancingColor:It&&T.instanceColor!==null,instancingMorph:It&&T.morphTexture!==null,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:le.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:X,matcap:rt,envMap:ht,envMapMode:ht&&F.mapping,envMapPMREM:pt,envMapMaxLod:pt?Gt.length-1:null,envMapSize:pt?Gt[0].width:null,aoMap:Ct,lightMap:Mt,bumpMap:nt,normalMap:Wt,displacementMap:ne,emissiveMap:ie,normalMapObjectSpace:Wt&&y.normalMapType===ad,normalMapTangentSpace:Wt&&y.normalMapType===xl,packedNormalMap:Wt&&y.normalMapType===xl&&oy(y.normalMap.format),metalnessMap:re,roughnessMap:Pe,anisotropy:we,anisotropyMap:kt,clearcoat:V,clearcoatMap:D,clearcoatNormalMap:w,clearcoatRoughnessMap:Y,diffuseRoughness:Ce,diffuseRoughnessMap:ut,dispersion:fe,retroreflection:pe,iridescence:_t,iridescenceMap:at,iridescenceThicknessMap:gt,sheen:be,sheenColorMap:bt,sheenRoughnessMap:tt,specularMap:it,specularColorMap:yt,specularIntensityMap:B,transmission:Ft,transmissionMap:st,thicknessMap:j,gradientMap:vt,opaque:y.transparent===!1&&y.blending===qs&&y.alphaToCoverage===!1,alphaMap:mt,alphaTest:xt,alphaHash:Ot,combine:y.combine,mapUv:X&&d(y.map.channel),aoMapUv:Ct&&d(y.aoMap.channel),lightMapUv:Mt&&d(y.lightMap.channel),bumpMapUv:nt&&d(y.bumpMap.channel),normalMapUv:Wt&&d(y.normalMap.channel),displacementMapUv:ne&&d(y.displacementMap.channel),emissiveMapUv:ie&&d(y.emissiveMap.channel),metalnessMapUv:re&&d(y.metalnessMap.channel),roughnessMapUv:Pe&&d(y.roughnessMap.channel),anisotropyMapUv:kt&&d(y.anisotropyMap.channel),clearcoatMapUv:D&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:w&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ut&&d(y.diffuseRoughnessMap.channel),iridescenceMapUv:at&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:gt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(y.sheenRoughnessMap.channel),specularMapUv:it&&d(y.specularMap.channel),specularColorMapUv:yt&&d(y.specularColorMap.channel),specularIntensityMapUv:B&&d(y.specularIntensityMap.channel),transmissionMapUv:st&&d(y.transmissionMap.channel),thicknessMapUv:j&&d(y.thicknessMap.channel),alphaMapUv:mt&&d(y.alphaMap.channel),vertexTangents:!!C.attributes.tangent&&(Wt||we),vertexNormals:!!C.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!C.attributes.color&&C.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!C.attributes.uv&&(X||mt),fog:!!P,useFog:y.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||C.attributes.normal===void 0&&Wt===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:ct,skinning:T.isSkinnedMesh===!0,hasPositionAttribute:C.attributes.position!==void 0,morphTargets:C.morphAttributes.position!==void 0,morphNormals:C.morphAttributes.normal!==void 0,morphColors:C.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:K,numSunLights:x.sun.length,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numSunLightShadows:x.sunShadowMap.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numLightProbeGrids:I.filter(wt=>wt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:X&&y.map.isVideoTexture===!0&&le.getTransfer(y.map.colorSpace)===_e,decodeVideoTextureEmissive:ie&&y.emissiveMap.isVideoTexture===!0&&le.getTransfer(y.emissiveMap.colorSpace)===_e,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Se,flipSided:y.side===tn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:jt&&y.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&y.extensions.multiDraw===!0||Zt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Kt.vertexUv1s=l.has(1),Kt.vertexUv2s=l.has(2),Kt.vertexUv3s=l.has(3),l.clear(),Kt}function _(y){let x=[];if(y.shaderID?x.push(y.shaderID):(x.push(y.customVertexShaderID),x.push(y.customFragmentShaderID)),y.defines!==void 0)for(let N in y.defines)x.push(N),x.push(y.defines[N]);return y.isRawShaderMaterial===!1&&(p(x,y),m(x,y),x.push(n.outputColorSpace)),x.push(y.customProgramCacheKey),x.join()}function p(y,x){y.push(x.precision),y.push(x.outputColorSpace),y.push(x.envMapMode),y.push(x.envMapPMREM),y.push(x.envMapMaxLod),y.push(x.envMapSize),y.push(x.mapUv),y.push(x.alphaMapUv),y.push(x.lightMapUv),y.push(x.aoMapUv),y.push(x.bumpMapUv),y.push(x.normalMapUv),y.push(x.displacementMapUv),y.push(x.emissiveMapUv),y.push(x.metalnessMapUv),y.push(x.roughnessMapUv),y.push(x.anisotropyMapUv),y.push(x.clearcoatMapUv),y.push(x.clearcoatNormalMapUv),y.push(x.clearcoatRoughnessMapUv),y.push(x.diffuseRoughnessMapUv),y.push(x.iridescenceMapUv),y.push(x.iridescenceThicknessMapUv),y.push(x.sheenColorMapUv),y.push(x.sheenRoughnessMapUv),y.push(x.specularMapUv),y.push(x.specularColorMapUv),y.push(x.specularIntensityMapUv),y.push(x.transmissionMapUv),y.push(x.thicknessMapUv),y.push(x.combine),y.push(x.fogExp2),y.push(x.sizeAttenuation),y.push(x.morphTargetsCount),y.push(x.numSunLights),y.push(x.numDirLights),y.push(x.numPointLights),y.push(x.numSpotLights),y.push(x.numSpotLightMaps),y.push(x.numHemiLights),y.push(x.numRectAreaLights),y.push(x.numSunLightShadows),y.push(x.numDirLightShadows),y.push(x.numPointLightShadows),y.push(x.numSpotLightShadows),y.push(x.numSpotLightShadowsWithMaps),y.push(x.numLightProbes),y.push(x.numLightProbeGrids),y.push(x.shadowMapType),y.push(x.toneMapping),y.push(x.numClippingPlanes),y.push(x.numClipIntersection),y.push(x.depthPacking)}function m(y,x){a.disableAll(),x.instancing&&a.enable(0),x.instancingColor&&a.enable(1),x.instancingMorph&&a.enable(2),x.matcap&&a.enable(3),x.envMap&&a.enable(4),x.normalMapObjectSpace&&a.enable(5),x.normalMapTangentSpace&&a.enable(6),x.clearcoat&&a.enable(7),x.iridescence&&a.enable(8),x.alphaTest&&a.enable(9),x.vertexColors&&a.enable(10),x.vertexAlphas&&a.enable(11),x.vertexUv1s&&a.enable(12),x.vertexUv2s&&a.enable(13),x.vertexUv3s&&a.enable(14),x.vertexTangents&&a.enable(15),x.anisotropy&&a.enable(16),x.alphaHash&&a.enable(17),x.batching&&a.enable(18),x.dispersion&&a.enable(19),x.retroreflection&&a.enable(24),x.diffuseRoughness&&a.enable(25),x.batchingColor&&a.enable(20),x.gradientMap&&a.enable(21),x.packedNormalMap&&a.enable(22),x.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reversedDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),x.numLightProbeGrids>0&&a.enable(22),x.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){let x=u[y.type],N;if(x){let b=Kn[x];N=bd.clone(b.uniforms)}else N=y.uniforms;return N}function S(y,x){let N=f.get(x);return N!==void 0?++N.usedTimes:(N=new ry(n,x,y,s),c.push(N),f.set(x,N)),N}function v(y){if(--y.usedTimes===0){let x=c.indexOf(y);c[x]=c[c.length-1],c.pop(),f.delete(y.cacheKey),y.destroy()}}function R(y){o.remove(y)}function E(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:M,acquireProgram:S,releaseProgram:v,releaseShaderCache:R,programs:c,dispose:E}}function cy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function hy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Vd(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wd(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function o(u,d,g,_,p,m){let M=n[t];return M===void 0?(M={id:u.id,object:u,geometry:d,material:g,materialVariant:a(u),groupOrder:_,renderOrder:u.renderOrder,z:p,group:m},n[t]=M):(M.id=u.id,M.object=u,M.geometry=d,M.material=g,M.materialVariant=a(u),M.groupOrder=_,M.renderOrder=u.renderOrder,M.z=p,M.group=m),t++,M}function l(u,d,g,_,p,m,M){M.reversedDepth===!0&&(p=-p);let S=o(u,d,g,_,p,m);g.transmission>0?i.push(S):g.transparent===!0?s.push(S):e.push(S)}function c(u,d,g,_,p,m){let M=o(u,d,g,_,p,m);g.transmission>0?i.unshift(M):g.transparent===!0?s.unshift(M):e.unshift(M)}function f(u,d){e.length>1&&e.sort(u||hy),i.length>1&&i.sort(d||Vd),s.length>1&&s.sort(d||Vd)}function h(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:h,sort:f}}function uy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Wd,n.set(i,[a])):s>=r.length?(a=new Wd,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function dy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new zt};break;case"SpotLight":e={position:new U,direction:new U,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function fy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var py=0;function my(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function gy(n){let t=new dy,e=fy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new ee,a=new ee;function o(c){let f=0,h=0,u=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let d=0,g=0,_=0,p=0,m=0,M=0,S=0,v=0,R=0,E=0,y=0,x=0,N=0,b=0;c.sort(my);for(let I=0,P=c.length;I<P;I++){let C=c[I],L=C.color,O=C.intensity,F=C.distance,W=null;if(C.shadow&&C.shadow.map&&(C.shadow.map.texture.format===Li?W=C.shadow.map.texture:W=C.shadow.map.depthTexture||C.shadow.map.texture),C.isAmbientLight)f+=L.r*O,h+=L.g*O,u+=L.b*O;else if(C.isLightProbe){for(let G=0;G<9;G++)i.probe[G].addScaledVector(C.sh.coefficients[G],O);b++}else if(C.isSunLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,z=e.get(C);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[g]=z,i.sunShadowMap[g]=W;let K=k.getViewportCount();for(let ot=0;ot<K;ot++)i.sunShadowMatrix[_+ot]=k.getMatrix(ot),i.sunShadowCascade[_+ot]=k._cascadeData[ot];_+=K,g++}i.sun[d]=G,d++}else if(C.isDirectionalLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let k=C.shadow,z=e.get(C);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,i.directionalShadow[p]=z,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=C.shadow.matrix,R++}i.directional[p]=G,p++}else if(C.isSpotLight){let G=t.get(C);G.position.setFromMatrixPosition(C.matrixWorld),G.color.copy(L).multiplyScalar(O),G.distance=F,G.coneCos=Math.cos(C.angle),G.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),G.decay=C.decay,i.spot[M]=G;let k=C.shadow;if(C.map&&(i.spotLightMap[x]=C.map,x++,k.updateMatrices(C),C.castShadow&&N++),i.spotLightMatrix[M]=k.matrix,C.castShadow){let z=e.get(C);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,i.spotShadow[M]=z,i.spotShadowMap[M]=W,y++}M++}else if(C.isRectAreaLight){let G=t.get(C);G.color.copy(L).multiplyScalar(O),G.halfWidth.set(C.width*.5,0,0),G.halfHeight.set(0,C.height*.5,0),i.rectArea[S]=G,S++}else if(C.isPointLight){let G=t.get(C);if(G.color.copy(C.color).multiplyScalar(C.intensity),G.distance=C.distance,G.decay=C.decay,C.castShadow){let k=C.shadow,z=e.get(C);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,i.pointShadow[m]=z,i.pointShadowMap[m]=W,i.pointShadowMatrix[m]=C.shadow.matrix,E++}i.point[m]=G,m++}else if(C.isHemisphereLight){let G=t.get(C);G.skyColor.copy(C.color).multiplyScalar(O),G.groundColor.copy(C.groundColor).multiplyScalar(O),i.hemi[v]=G,v++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Tt.LTC_FLOAT_1,i.rectAreaLTC2=Tt.LTC_FLOAT_2):(i.rectAreaLTC1=Tt.LTC_HALF_1,i.rectAreaLTC2=Tt.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=h,i.ambient[2]=u;let T=i.hash;(T.sunLength!==d||T.directionalLength!==p||T.pointLength!==m||T.spotLength!==M||T.rectAreaLength!==S||T.hemiLength!==v||T.numSunShadows!==g||T.numDirectionalShadows!==R||T.numPointShadows!==E||T.numSpotShadows!==y||T.numSpotMaps!==x||T.numLightProbes!==b)&&(i.sun.length=d,i.directional.length=p,i.spot.length=M,i.rectArea.length=S,i.point.length=m,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=R,i.directionalShadowMap.length=R,i.directionalShadowMatrix.length=R,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+x-N,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=N,i.numLightProbes=b,T.sunLength=d,T.directionalLength=p,T.pointLength=m,T.spotLength=M,T.rectAreaLength=S,T.hemiLength=v,T.numSunShadows=g,T.numDirectionalShadows=R,T.numPointShadows=E,T.numSpotShadows=y,T.numSpotMaps=x,T.numLightProbes=b,i.version=py++)}function l(c,f){let h=0,u=0,d=0,g=0,_=0,p=0,m=f.matrixWorldInverse;for(let M=0,S=c.length;M<S;M++){let v=c[M];if(v.isSunLight){let R=i.sun[h];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),h++}else if(v.isDirectionalLight){let R=i.directional[u];R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),u++}else if(v.isSpotLight){let R=i.spot[g];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),R.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),R.direction.sub(s),R.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let R=i.rectArea[_];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),R.halfWidth.set(v.width*.5,0,0),R.halfHeight.set(0,v.height*.5,0),R.halfWidth.applyMatrix4(a),R.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let R=i.point[d];R.position.setFromMatrixPosition(v.matrixWorld),R.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let R=i.hemi[p];R.direction.setFromMatrixPosition(v.matrixWorld),R.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Xd(n){let t=new gy(n),e=[],i=[],s=[];function r(h){f.camera=h,e.length=0,i.length=0,s.length=0}function a(h){h.isLightProbeGrid?s.push(h):e.push(h)}function o(h){i.push(h)}function l(){t.setup(e),s.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function c(h){t.setupView(e,h)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Xd(n),t.set(s,[o])):r>=a.length?(o=new Xd(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var _y=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yy=`uniform sampler2D shadow_pass;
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
}`,vy=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],My=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],qd=new ee,aa=new U,uh=new U;function Sy(n,t,e){let i=new Ri,s=new Vt,r=new Vt,a=new Ie,o=new Vs,l=new go,c={},f=e.maxTextureSize,h={[$n]:tn,[tn]:$n,[Se]:Se},u=new In({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:_y,fragmentShader:yy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new ce;g.setAttribute("position",new ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ht(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let m=this.type;this.render=function(E,y,x){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Io&&(Xt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let N=n.getRenderTarget(),b=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),I=n.state;I.setBlending(is),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let P=m!==this.type;P&&y.traverse(function(C){C.material&&(Array.isArray(C.material)?C.material.forEach(L=>L.needsUpdate=!0):C.material.needsUpdate=!0)});for(let C=0,L=E.length;C<L;C++){let O=E[C],F=O.shadow;if(F===void 0){Xt("WebGLShadowMap:",O,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;s.copy(F.mapSize);let W=F.getFrameExtents();s.multiply(W),r.copy(F.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/W.x),s.x=r.x*W.x,F.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/W.y),s.y=r.y*W.y,F.mapSize.y=r.y));let G=n.state.buffers.depth.getReversed();if(F.camera._reversedDepth=G,F.map===null||P===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Xs){if(O.isPointLight){Xt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new bn(s.x,s.y,{format:Li,type:Gn,minFilter:Qe,magFilter:Qe,generateMipmaps:!1}),F.map.texture.name=O.name+".shadowMap",F.map.depthTexture=new ui(s.x,s.y,Pn),F.map.depthTexture.name=O.name+".shadowMapDepth",F.map.depthTexture.format=ci,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ye,F.map.depthTexture.magFilter=Ye}else O.isPointLight?(F.map=new la(s.x),F.map.depthTexture=new Dr(s.x,kn)):(F.map=new bn(s.x,s.y),F.map.depthTexture=new ui(s.x,s.y,kn)),F.map.depthTexture.name=O.name+".shadowMap",F.map.depthTexture.format=ci,this.type===Kr?(F.map.depthTexture.compareFunction=G?qc:Xc,F.map.depthTexture.minFilter=Qe,F.map.depthTexture.magFilter=Qe):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ye,F.map.depthTexture.magFilter=Ye);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==s.x||F.map.height!==s.y)&&F.map.setSize(s.x,s.y);let k=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();O.isPointLight!==!0&&F.updateMatrices(O,x);let z=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:x.layers;for(let K=0;K<k;K++){let ot=F.getCamera(K);if(O.isPointLight){let q=F.camera,et=F.matrix,lt=O.distance||q.far;lt!==q.far&&(q.far=lt,q.updateProjectionMatrix()),aa.setFromMatrixPosition(O.matrixWorld),q.position.copy(aa),uh.copy(q.position),uh.add(vy[K]),q.up.copy(My[K]),q.lookAt(uh),q.updateMatrixWorld(),et.makeTranslation(-aa.x,-aa.y,-aa.z),qd.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),F._frustum.setFromProjectionMatrix(qd,q.coordinateSystem,q.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)n.setRenderTarget(F.map,K),n.clear();else{K===0&&(n.setRenderTarget(F.map),n.clear());let q=F.getViewport(K);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),I.viewport(a)}i=F.getFrustum(K),v(y,x,ot,O,z,this.type)}F.isPointLightShadow!==!0&&this.type===Xs&&M(F,x),F.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(N,b,T)};function M(E,y){let x=t.update(_);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,d.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),E.mapPass===null?E.mapPass=new bn(s.x,s.y,{format:Li,type:Gn}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,n.setRenderTarget(E.mapPass),n.clear(),n.renderBufferDirect(y,null,x,u,_,null),d.uniforms.shadow_pass.value=E.mapPass.texture,d.uniforms.resolution.value.set(E.map.width,E.map.height),d.uniforms.radius.value=E.radius,n.setRenderTarget(E.map),n.clear(),n.renderBufferDirect(y,null,x,d,_,null)}function S(E,y,x,N){let b=null,T=x.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)b=T;else if(b=x.isPointLight===!0?l:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){let I=b.uuid,P=y.uuid,C=c[I];C===void 0&&(C={},c[I]=C);let L=C[P];L===void 0&&(L=b.clone(),C[P]=L,y.addEventListener("dispose",R)),b=L}if(b.visible=y.visible,b.wireframe=y.wireframe,N===Xs?b.side=y.shadowSide!==null?y.shadowSide:y.side:b.side=y.shadowSide!==null?y.shadowSide:h[y.side],b.alphaMap=y.alphaMap,b.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,b.map=y.map,b.clipShadows=y.clipShadows,b.clippingPlanes=y.clippingPlanes,b.clipIntersection=y.clipIntersection,b.displacementMap=y.displacementMap,b.displacementScale=y.displacementScale,b.displacementBias=y.displacementBias,b.wireframeLinewidth=y.wireframeLinewidth,b.linewidth=y.linewidth,x.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let I=n.properties.get(b);I.light=x}return b}function v(E,y,x,N,b,T){if(E.visible===!1)return;if(E.layers.test(b)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===Xs)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,E.matrixWorld);let C=t.update(E),L=E.material;if(Array.isArray(L)){let O=C.groups;for(let F=0,W=O.length;F<W;F++){let G=O[F],k=L[G.materialIndex];if(k&&k.visible){let z=S(E,k,N,T);E.onBeforeShadow(n,E,y,x,C,z,G),n.renderBufferDirect(x,null,C,z,E,G),E.onAfterShadow(n,E,y,x,C,z,G)}}}else if(L.visible){let O=S(E,L,N,T);E.onBeforeShadow(n,E,y,x,C,O,null),n.renderBufferDirect(x,null,C,O,E,null),E.onAfterShadow(n,E,y,x,C,O,null)}}let P=E.children;for(let C=0,L=P.length;C<L;C++)v(P[C],y,x,N,b,T)}function R(E){E.target.removeEventListener("dispose",R);for(let x in c){let N=c[x],b=E.target.uuid;b in N&&(N[b].dispose(),delete N[b])}}}function by(n,t){function e(){let B=!1,st=new Ie,j=null,vt=new Ie(0,0,0,0);return{setMask:function(mt){j!==mt&&!B&&(n.colorMask(mt,mt,mt,mt),j=mt)},setLocked:function(mt){B=mt},setClear:function(mt,xt,Ot,jt,ft){ft===!0&&(mt*=jt,xt*=jt,Ot*=jt),st.set(mt,xt,Ot,jt),vt.equals(st)===!1&&(n.clearColor(mt,xt,Ot,jt),vt.copy(st))},reset:function(){B=!1,j=null,vt.set(-1,0,0,0)}}}function i(){let B=!1,st=!1,j=null,vt=null,mt=null;return{setReversed:function(xt){if(st!==xt){let Ot=t.get("EXT_clip_control");xt?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT),st=xt;let jt=mt;mt=null,this.setClear(jt)}},getReversed:function(){return st},setTest:function(xt){xt?ct(n.DEPTH_TEST):It(n.DEPTH_TEST)},setMask:function(xt){j!==xt&&!B&&(n.depthMask(xt),j=xt)},setFunc:function(xt){if(st&&(xt=gd[xt]),vt!==xt){switch(xt){case Qa:n.depthFunc(n.NEVER);break;case ja:n.depthFunc(n.ALWAYS);break;case to:n.depthFunc(n.LESS);break;case Ds:n.depthFunc(n.LEQUAL);break;case eo:n.depthFunc(n.EQUAL);break;case no:n.depthFunc(n.GEQUAL);break;case io:n.depthFunc(n.GREATER);break;case so:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}vt=xt}},setLocked:function(xt){B=xt},setClear:function(xt){mt!==xt&&(mt=xt,st&&(xt=1-xt),n.clearDepth(xt))},reset:function(){B=!1,j=null,vt=null,mt=null,st=!1}}}function s(){let B=!1,st=null,j=null,vt=null,mt=null,xt=null,Ot=null,jt=null,ft=null;return{setTest:function(Gt){B||(Gt?ct(n.STENCIL_TEST):It(n.STENCIL_TEST))},setMask:function(Gt){st!==Gt&&!B&&(n.stencilMask(Gt),st=Gt)},setFunc:function(Gt,Kt,wt){(j!==Gt||vt!==Kt||mt!==wt)&&(n.stencilFunc(Gt,Kt,wt),j=Gt,vt=Kt,mt=wt)},setOp:function(Gt,Kt,wt){(xt!==Gt||Ot!==Kt||jt!==wt)&&(n.stencilOp(Gt,Kt,wt),xt=Gt,Ot=Kt,jt=wt)},setLocked:function(Gt){B=Gt},setClear:function(Gt){ft!==Gt&&(n.clearStencil(Gt),ft=Gt)},reset:function(){B=!1,st=null,j=null,vt=null,mt=null,xt=null,Ot=null,jt=null,ft=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,f={},h={},u={},d=new WeakMap,g=[],_=null,p=!1,m=null,M=null,S=null,v=null,R=null,E=null,y=null,x=new zt(0,0,0),N=0,b=!1,T=null,I=null,P=null,C=null,L=null,O=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(G)[1]),F=W>=1):G.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),F=W>=2);let k=null,z={},K=n.getParameter(n.SCISSOR_BOX),ot=n.getParameter(n.VIEWPORT),q=new Ie().fromArray(K),et=new Ie().fromArray(ot);function lt(B,st,j,vt){let mt=new Uint8Array(4),xt=n.createTexture();n.bindTexture(B,xt),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<j;Ot++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,vt,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(st+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return xt}let dt={};dt[n.TEXTURE_2D]=lt(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),dt[n.TEXTURE_2D_ARRAY]=lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(n.DEPTH_TEST),a.setFunc(Ds),nt(!1),Wt(Ec),ct(n.CULL_FACE),Ct(is);function ct(B){f[B]!==!0&&(n.enable(B),f[B]=!0)}function It(B){f[B]!==!1&&(n.disable(B),f[B]=!1)}function Zt(B,st){return u[B]!==st?(n.bindFramebuffer(B,st),u[B]=st,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=st),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=st),!0):!1}function X(B,st){let j=g,vt=!1;if(B){j=d.get(st),j===void 0&&(j=[],d.set(st,j));let mt=B.textures;if(j.length!==mt.length||j[0]!==n.COLOR_ATTACHMENT0){for(let xt=0,Ot=mt.length;xt<Ot;xt++)j[xt]=n.COLOR_ATTACHMENT0+xt;j.length=mt.length,vt=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,vt=!0);vt&&n.drawBuffers(j)}function rt(B){return _!==B?(n.useProgram(B),_=B,!0):!1}let ht={[ss]:n.FUNC_ADD,[zu]:n.FUNC_SUBTRACT,[Hu]:n.FUNC_REVERSE_SUBTRACT};ht[ku]=n.MIN,ht[Gu]=n.MAX;let pt={[Vu]:n.ZERO,[Wu]:n.ONE,[Xu]:n.SRC_COLOR,[Rc]:n.SRC_ALPHA,[Ku]:n.SRC_ALPHA_SATURATE,[Zu]:n.DST_COLOR,[Yu]:n.DST_ALPHA,[qu]:n.ONE_MINUS_SRC_COLOR,[Cc]:n.ONE_MINUS_SRC_ALPHA,[Ju]:n.ONE_MINUS_DST_COLOR,[$u]:n.ONE_MINUS_DST_ALPHA,[Qu]:n.CONSTANT_COLOR,[ju]:n.ONE_MINUS_CONSTANT_COLOR,[td]:n.CONSTANT_ALPHA,[ed]:n.ONE_MINUS_CONSTANT_ALPHA};function Ct(B,st,j,vt,mt,xt,Ot,jt,ft,Gt){if(B===is){p===!0&&(It(n.BLEND),p=!1);return}if(p===!1&&(ct(n.BLEND),p=!0),B!==Bu){if(B!==m||Gt!==b){if((M!==ss||R!==ss)&&(n.blendEquation(n.FUNC_ADD),M=ss,R=ss),Gt)switch(B){case qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wc:n.blendFunc(n.ONE,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ac:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",B);break}else switch(B){case qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Tc:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ac:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",B);break}S=null,v=null,E=null,y=null,x.set(0,0,0),N=0,m=B,b=Gt}return}mt=mt||st,xt=xt||j,Ot=Ot||vt,(st!==M||mt!==R)&&(n.blendEquationSeparate(ht[st],ht[mt]),M=st,R=mt),(j!==S||vt!==v||xt!==E||Ot!==y)&&(n.blendFuncSeparate(pt[j],pt[vt],pt[xt],pt[Ot]),S=j,v=vt,E=xt,y=Ot),(jt.equals(x)===!1||ft!==N)&&(n.blendColor(jt.r,jt.g,jt.b,ft),x.copy(jt),N=ft),m=B,b=!1}function Mt(B,st){B.side===Se?It(n.CULL_FACE):ct(n.CULL_FACE);let j=B.side===tn;st&&(j=!j),nt(j),B.blending===qs&&B.transparent===!1?Ct(is):Ct(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);let vt=B.stencilWrite;o.setTest(vt),vt&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),ie(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):It(n.SAMPLE_ALPHA_TO_COVERAGE)}function nt(B){T!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),T=B)}function Wt(B){B!==Fu?(ct(n.CULL_FACE),B!==I&&(B===Ec?n.cullFace(n.BACK):B===Ou?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):It(n.CULL_FACE),I=B}function ne(B){B!==P&&(F&&n.lineWidth(B),P=B)}function ie(B,st,j){B?(ct(n.POLYGON_OFFSET_FILL),(C!==st||L!==j)&&(C=st,L=j,a.getReversed()&&(st=-st,j=-j),n.polygonOffset(st,j))):It(n.POLYGON_OFFSET_FILL)}function re(B){B?ct(n.SCISSOR_TEST):It(n.SCISSOR_TEST)}function Pe(B){B===void 0&&(B=n.TEXTURE0+O-1),k!==B&&(n.activeTexture(B),k=B)}function we(B,st,j){j===void 0&&(k===null?j=n.TEXTURE0+O-1:j=k);let vt=z[j];vt===void 0&&(vt={type:void 0,texture:void 0},z[j]=vt),(vt.type!==B||vt.texture!==st)&&(k!==j&&(n.activeTexture(j),k=j),n.bindTexture(B,st||dt[B]),vt.type=B,vt.texture=st)}function V(){let B=z[k];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Ce(){try{n.compressedTexImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function fe(){try{n.compressedTexImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function pe(){try{n.texSubImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function _t(){try{n.texSubImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function be(){try{n.compressedTexSubImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function Ft(){try{n.compressedTexSubImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function kt(){try{n.texStorage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function D(){try{n.texStorage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function w(){try{n.texImage2D(...arguments)}catch(B){qt("WebGLState:",B)}}function Y(){try{n.texImage3D(...arguments)}catch(B){qt("WebGLState:",B)}}function ut(B){return h[B]!==void 0?h[B]:n.getParameter(B)}function at(B,st){h[B]!==st&&(n.pixelStorei(B,st),h[B]=st)}function gt(B){q.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),q.copy(B))}function bt(B){et.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),et.copy(B))}function tt(B,st){let j=c.get(st);j===void 0&&(j=new WeakMap,c.set(st,j));let vt=j.get(B);vt===void 0&&(vt=n.getUniformBlockIndex(st,B.name),n.uniformBlockBinding(st,vt,vt),j.set(B,vt))}function it(B,st,j){let mt=c.get(st).get(B);l[mt]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,mt,j),l[mt]=j)}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},h={},k=null,z={},u={},l={},d=new WeakMap,g=[],_=null,p=!1,m=null,M=null,S=null,v=null,R=null,E=null,y=null,x=new zt(0,0,0),N=0,b=!1,T=null,I=null,P=null,C=null,L=null,q.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:It,bindFramebuffer:Zt,drawBuffers:X,useProgram:rt,setBlending:Ct,setMaterial:Mt,setFlipSided:nt,setCullFace:Wt,setLineWidth:ne,setPolygonOffset:ie,setScissorTest:re,activeTexture:Pe,bindTexture:we,unbindTexture:V,compressedTexImage2D:Ce,compressedTexImage3D:fe,texImage2D:w,texImage3D:Y,pixelStorei:at,getParameter:ut,updateUBOMapping:tt,uniformBlockBinding:it,texStorage2D:kt,texStorage3D:D,texSubImage2D:pe,texSubImage3D:_t,compressedTexSubImage2D:be,compressedTexSubImage3D:Ft,scissor:gt,viewport:bt,reset:yt}}function Ey(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,f=new WeakMap,h=new Set,u,d=new WeakMap,g=new Set,_=new FinalizationRegistry(D=>g.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(D,w){return p?new OffscreenCanvas(D,w):wr("canvas")}function M(D,w,Y){let ut=1,at=kt(D);if((at.width>Y||at.height>Y)&&(ut=Y/Math.max(at.width,at.height)),ut<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let gt=Math.floor(ut*at.width),bt=Math.floor(ut*at.height);u===void 0&&(u=m(gt,bt));let tt=w?m(gt,bt):u;return tt.width=gt,tt.height=bt,tt.getContext("2d").drawImage(D,0,0,gt,bt),Xt("WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+gt+"x"+bt+")."),tt}else return"data"in D&&Xt("WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),D;return D}function S(D){return D.generateMipmaps}function v(D){n.generateMipmap(D)}function R(D){return D.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?n.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function E(D,w,Y,ut,at,gt=!1){if(D!==null){if(n[D]!==void 0)return n[D];Xt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let bt;ut&&(bt=t.get("EXT_texture_norm16"),bt||Xt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=w;if(w===n.RED&&(Y===n.FLOAT&&(tt=n.R32F),Y===n.HALF_FLOAT&&(tt=n.R16F),Y===n.UNSIGNED_BYTE&&(tt=n.R8),Y===n.UNSIGNED_SHORT&&bt&&(tt=bt.R16_EXT),Y===n.SHORT&&bt&&(tt=bt.R16_SNORM_EXT)),w===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(tt=n.R8UI),Y===n.UNSIGNED_SHORT&&(tt=n.R16UI),Y===n.UNSIGNED_INT&&(tt=n.R32UI),Y===n.BYTE&&(tt=n.R8I),Y===n.SHORT&&(tt=n.R16I),Y===n.INT&&(tt=n.R32I)),w===n.RG&&(Y===n.FLOAT&&(tt=n.RG32F),Y===n.HALF_FLOAT&&(tt=n.RG16F),Y===n.UNSIGNED_BYTE&&(tt=n.RG8),Y===n.UNSIGNED_SHORT&&bt&&(tt=bt.RG16_EXT),Y===n.SHORT&&bt&&(tt=bt.RG16_SNORM_EXT)),w===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(tt=n.RG8UI),Y===n.UNSIGNED_SHORT&&(tt=n.RG16UI),Y===n.UNSIGNED_INT&&(tt=n.RG32UI),Y===n.BYTE&&(tt=n.RG8I),Y===n.SHORT&&(tt=n.RG16I),Y===n.INT&&(tt=n.RG32I)),w===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),Y===n.UNSIGNED_INT&&(tt=n.RGB32UI),Y===n.BYTE&&(tt=n.RGB8I),Y===n.SHORT&&(tt=n.RGB16I),Y===n.INT&&(tt=n.RGB32I)),w===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),Y===n.UNSIGNED_INT&&(tt=n.RGBA32UI),Y===n.BYTE&&(tt=n.RGBA8I),Y===n.SHORT&&(tt=n.RGBA16I),Y===n.INT&&(tt=n.RGBA32I)),w===n.RGB&&(Y===n.UNSIGNED_SHORT&&bt&&(tt=bt.RGB16_EXT),Y===n.SHORT&&bt&&(tt=bt.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),w===n.RGBA){let it=gt?Er:le.getTransfer(at);Y===n.FLOAT&&(tt=n.RGBA32F),Y===n.HALF_FLOAT&&(tt=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(tt=it===_e?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&bt&&(tt=bt.RGBA16_EXT),Y===n.SHORT&&bt&&(tt=bt.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function y(D,w){let Y;return D?w===null||w===kn||w===as?Y=n.DEPTH24_STENCIL8:w===Pn?Y=n.DEPTH32F_STENCIL8:w===$s&&(Y=n.DEPTH24_STENCIL8,Xt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===kn||w===as?Y=n.DEPTH_COMPONENT24:w===Pn?Y=n.DEPTH_COMPONENT32F:w===$s&&(Y=n.DEPTH_COMPONENT16),Y}function x(D,w){return S(D)===!0||D.isFramebufferTexture&&D.minFilter!==Ye&&D.minFilter!==Qe?Math.log2(Math.max(w.width,w.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?w.mipmaps.length:1}function N(D){let w=new WeakRef(D);i.get(D).__ref=w,g.add(w),_.register(D,w,w)}function b(D){let w=i.get(D).__ref;w!==void 0&&(g.delete(w),_.unregister(w))}function T(D){P(D.target)}function I(D){C(D.target)}function P(D){D.removeEventListener("dispose",T),b(D),O(D),D.isVideoTexture&&f.delete(D),D.isHTMLTexture&&h.delete(D)}function C(D){D.removeEventListener("dispose",I),b(D),W(D)}function L(){for(let D of g){let w=D.deref();w!==void 0&&(w.isRenderTarget===!0?C(w):P(w))}g.clear(),h.clear()}function O(D){let w=i.get(D);if(w.__webglInit===void 0)return;let Y=D.source,ut=d.get(Y);if(ut){let at=ut[w.__cacheKey];at.usedTimes--,at.usedTimes===0&&F(D),Object.keys(ut).length===0&&d.delete(Y)}i.remove(D)}function F(D){let w=i.get(D);n.deleteTexture(w.__webglTexture);let Y=D.source,ut=d.get(Y);delete ut[w.__cacheKey],a.memory.textures--}function W(D){let w=i.get(D);w.__depthDisposeCallback&&w.__depthDisposeCallback();let Y=D.depthTexture;if(Y&&Y.renderTarget===D&&P(Y),D.isWebGLCubeRenderTarget)for(let at=0;at<6;at++){if(Array.isArray(w.__webglFramebuffer[at]))for(let gt=0;gt<w.__webglFramebuffer[at].length;gt++)n.deleteFramebuffer(w.__webglFramebuffer[at][gt]);else n.deleteFramebuffer(w.__webglFramebuffer[at]);w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer[at])}else{if(Array.isArray(w.__webglFramebuffer))for(let at=0;at<w.__webglFramebuffer.length;at++)n.deleteFramebuffer(w.__webglFramebuffer[at]);else n.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&n.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&n.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let at=0;at<w.__webglColorRenderbuffer.length;at++)w.__webglColorRenderbuffer[at]&&n.deleteRenderbuffer(w.__webglColorRenderbuffer[at]);w.__webglDepthRenderbuffer&&n.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let ut=D.textures;for(let at=0,gt=ut.length;at<gt;at++){let bt=i.get(ut[at]);bt.__webglTexture&&(n.deleteTexture(bt.__webglTexture),a.memory.textures--),i.remove(ut[at])}i.remove(D)}let G=0;function k(){G=0}function z(){return G}function K(D){G=D}function ot(){let D=G;return D>=s.maxTextures&&Xt("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,D}function q(D){let w=[];return w.push(D.wrapS),w.push(D.wrapT),w.push(D.wrapR||0),w.push(D.magFilter),w.push(D.minFilter),w.push(D.anisotropy),w.push(D.internalFormat),w.push(D.format),w.push(D.type),w.push(D.generateMipmaps),w.push(D.mipmapsAutoUpdate),w.push(D.premultiplyAlpha),w.push(D.flipY),w.push(D.unpackAlignment),w.push(D.colorSpace),w.join()}function et(D,w){let Y=i.get(D);if(D.isVideoTexture&&be(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&Y.__version!==D.version){let ut=D.image;if(ut===null)Xt("WebGLRenderer: Texture marked for update but no image data found.");else if(ut.complete===!1)Xt("WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(Y,D,w);return}}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+w)}function lt(D,w){let Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){Mt(Y,D,w);return}else D.isExternalTexture&&(Y.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+w)}function dt(D,w){let Y=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&Y.__version!==D.version){Mt(Y,D,w);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+w)}function ct(D,w){let Y=i.get(D);if(D.version>0&&Y.__version!==D.version){nt(Y,D,w);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+w)}let It={[Yi]:n.REPEAT,[Sn]:n.CLAMP_TO_EDGE,[ro]:n.MIRRORED_REPEAT},Zt={[Ye]:n.NEAREST,[sd]:n.NEAREST_MIPMAP_NEAREST,[jr]:n.NEAREST_MIPMAP_LINEAR,[Qe]:n.LINEAR,[No]:n.LINEAR_MIPMAP_NEAREST,[Hn]:n.LINEAR_MIPMAP_LINEAR},X={[ld]:n.NEVER,[Yc]:n.ALWAYS,[cd]:n.LESS,[Xc]:n.LEQUAL,[hd]:n.EQUAL,[qc]:n.GEQUAL,[ud]:n.GREATER,[dd]:n.NOTEQUAL};function rt(D,w){if(w.type===Pn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Qe||w.magFilter===No||w.magFilter===jr||w.magFilter===Hn||w.minFilter===Qe||w.minFilter===No||w.minFilter===jr||w.minFilter===Hn)&&Xt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(D,n.TEXTURE_WRAP_S,It[w.wrapS]),n.texParameteri(D,n.TEXTURE_WRAP_T,It[w.wrapT]),(D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY)&&n.texParameteri(D,n.TEXTURE_WRAP_R,It[w.wrapR]),n.texParameteri(D,n.TEXTURE_MAG_FILTER,Zt[w.magFilter]),n.texParameteri(D,n.TEXTURE_MIN_FILTER,Zt[w.minFilter]),w.compareFunction&&(n.texParameteri(D,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(D,n.TEXTURE_COMPARE_FUNC,X[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ye||w.minFilter!==jr&&w.minFilter!==Hn||w.type===Pn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||i.get(w).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");n.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),i.get(w).__currentAnisotropy=w.anisotropy}}}function ht(D,w){let Y=!1;D.__webglInit===void 0&&(D.__webglInit=!0,w.addEventListener("dispose",T),N(w));let ut=w.source,at=d.get(ut);at===void 0&&(at={},d.set(ut,at));let gt=q(w);if(gt!==D.__cacheKey){at[gt]===void 0&&(at[gt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),at[gt].usedTimes++;let bt=at[D.__cacheKey];bt!==void 0&&(at[D.__cacheKey].usedTimes--,bt.usedTimes===0&&F(w)),D.__cacheKey=gt,D.__webglTexture=at[gt].texture}return Y}function pt(D,w,Y){return Math.floor(Math.floor(D/Y)/w)}function Ct(D,w,Y,ut){let gt=D.updateRanges;if(gt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,w.width,w.height,Y,ut,w.data);else{gt.sort((B,st)=>B.start-st.start);let bt=0;for(let B=1;B<gt.length;B++){let st=gt[bt],j=gt[B],vt=st.start+st.count,mt=pt(j.start,w.width,4),xt=pt(st.start,w.width,4);j.start<=vt+1&&mt===xt&&pt(j.start+j.count-1,w.width,4)===mt?st.count=Math.max(st.count,j.start+j.count-st.start):(++bt,gt[bt]=j)}gt.length=bt+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),it=e.getParameter(n.UNPACK_SKIP_PIXELS),yt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,w.width);for(let B=0,st=gt.length;B<st;B++){let j=gt[B],vt=Math.floor(j.start/4),mt=Math.ceil(j.count/4),xt=vt%w.width,Ot=Math.floor(vt/w.width),jt=mt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,xt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Ot),e.texSubImage2D(n.TEXTURE_2D,0,xt,Ot,jt,ft,Y,ut,w.data)}D.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,it),e.pixelStorei(n.UNPACK_SKIP_ROWS,yt)}}function Mt(D,w,Y){let ut=n.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(ut=n.TEXTURE_2D_ARRAY),w.isData3DTexture&&(ut=n.TEXTURE_3D);let at=ht(D,w),gt=w.source;e.bindTexture(ut,D.__webglTexture,n.TEXTURE0+Y);let bt=i.get(gt);if(gt.version!==bt.__version||at===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&w.image instanceof ImageBitmap)===!1){let ft=le.getPrimaries(le.workingColorSpace),Gt=w.colorSpace===fi?null:le.getPrimaries(w.colorSpace),Kt=w.colorSpace===fi||ft===Gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt)}e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment);let it=M(w.image,!1,s.maxTextureSize);it=Ft(w,it);let yt=r.convert(w.format,w.colorSpace),B=r.convert(w.type),st=E(w.internalFormat,yt,B,w.normalized,w.colorSpace,w.isVideoTexture);rt(ut,w);let j,vt=w.mipmaps,mt=w.isVideoTexture!==!0,xt=bt.__version===void 0||at===!0,Ot=gt.dataReady,jt=x(w,it);if(w.isDepthTexture)st=y(w.format===di,w.type),xt&&(mt?e.texStorage2D(n.TEXTURE_2D,1,st,it.width,it.height):e.texImage2D(n.TEXTURE_2D,0,st,it.width,it.height,0,yt,B,null));else if(w.isDataTexture)if(vt.length>0){mt&&xt&&e.texStorage2D(n.TEXTURE_2D,jt,st,vt[0].width,vt[0].height);for(let ft=0,Gt=vt.length;ft<Gt;ft++)j=vt[ft],mt?Ot&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,j.width,j.height,yt,B,j.data):e.texImage2D(n.TEXTURE_2D,ft,st,j.width,j.height,0,yt,B,j.data);w.generateMipmaps=!1}else mt?(xt&&e.texStorage2D(n.TEXTURE_2D,jt,st,it.width,it.height),Ot&&Ct(w,it,yt,B)):e.texImage2D(n.TEXTURE_2D,0,st,it.width,it.height,0,yt,B,it.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){mt&&xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,st,vt[0].width,vt[0].height,it.depth);for(let ft=0,Gt=vt.length;ft<Gt;ft++)if(j=vt[ft],w.format!==wn)if(yt!==null)if(mt){if(Ot)if(w.layerUpdates.size>0){let Kt=sh(j.width,j.height,w.format,w.type);for(let wt of w.layerUpdates){let ye=j.data.subarray(wt*Kt/j.data.BYTES_PER_ELEMENT,(wt+1)*Kt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,wt,j.width,j.height,1,yt,ye)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,j.width,j.height,it.depth,yt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,st,j.width,j.height,it.depth,0,j.data,0,0);else Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else mt?Ot&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,j.width,j.height,it.depth,yt,B,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,st,j.width,j.height,it.depth,0,yt,B,j.data);w.layerUpdates.size>0&&w.clearLayerUpdates()}else{mt&&xt&&e.texStorage2D(n.TEXTURE_2D,jt,st,vt[0].width,vt[0].height);for(let ft=0,Gt=vt.length;ft<Gt;ft++)j=vt[ft],w.format!==wn?yt!==null?mt?Ot&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,j.width,j.height,yt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,st,j.width,j.height,0,j.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):mt?Ot&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,j.width,j.height,yt,B,j.data):e.texImage2D(n.TEXTURE_2D,ft,st,j.width,j.height,0,yt,B,j.data)}else if(w.isDataArrayTexture)if(mt){if(xt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,jt,st,it.width,it.height,it.depth),Ot)if(w.layerUpdates.size>0){let ft=sh(it.width,it.height,w.format,w.type);for(let Gt of w.layerUpdates){let Kt=it.data.subarray(Gt*ft/it.data.BYTES_PER_ELEMENT,(Gt+1)*ft/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Gt,it.width,it.height,1,yt,B,Kt)}w.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,yt,B,it.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,st,it.width,it.height,it.depth,0,yt,B,it.data);else if(w.isData3DTexture)mt?(xt&&e.texStorage3D(n.TEXTURE_3D,jt,st,it.width,it.height,it.depth),Ot&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,yt,B,it.data)):e.texImage3D(n.TEXTURE_3D,0,st,it.width,it.height,it.depth,0,yt,B,it.data);else if(w.isFramebufferTexture){if(xt)if(mt)e.texStorage2D(n.TEXTURE_2D,jt,st,it.width,it.height);else{let ft=it.width,Gt=it.height;for(let Kt=0;Kt<jt;Kt++)e.texImage2D(n.TEXTURE_2D,Kt,st,ft,Gt,0,yt,B,null),ft>>=1,Gt>>=1}}else if(w.isHTMLTexture){if("texElementImage2D"in n){let ft=n.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),it.parentNode!==ft){ft.appendChild(it),h.add(w),ft.onpaint=Gt=>{let Kt=Gt.changedElements;for(let wt of h)Kt.includes(wt.image)&&(wt.needsUpdate=!0)},ft.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,it);else{let Kt=n.RGBA,wt=n.RGBA,ye=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,Kt,wt,ye,it)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(vt.length>0){if(mt&&xt){let ft=kt(vt[0]);e.texStorage2D(n.TEXTURE_2D,jt,st,ft.width,ft.height)}for(let ft=0,Gt=vt.length;ft<Gt;ft++)j=vt[ft],mt?Ot&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,yt,B,j):e.texImage2D(n.TEXTURE_2D,ft,st,yt,B,j);w.generateMipmaps=!1}else if(mt){if(xt){let ft=kt(it);e.texStorage2D(n.TEXTURE_2D,jt,st,ft.width,ft.height)}Ot&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,yt,B,it)}else e.texImage2D(n.TEXTURE_2D,0,st,yt,B,it);S(w)&&w.mipmapsAutoUpdate===!0&&v(ut),bt.__version=gt.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function nt(D,w,Y){if(w.image.length!==6)return;let ut=ht(D,w),at=w.source;e.bindTexture(n.TEXTURE_CUBE_MAP,D.__webglTexture,n.TEXTURE0+Y);let gt=i.get(at);if(at.version!==gt.__version||ut===!0){e.activeTexture(n.TEXTURE0+Y);let bt=le.getPrimaries(le.workingColorSpace),tt=w.colorSpace===fi?null:le.getPrimaries(w.colorSpace),it=w.colorSpace===fi||bt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,w.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,w.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,it);let yt=w.isCompressedTexture||w.image[0].isCompressedTexture,B=w.image[0]&&w.image[0].isDataTexture,st=[];for(let wt=0;wt<6;wt++)!yt&&!B?st[wt]=M(w.image[wt],!0,s.maxCubemapSize):st[wt]=B?w.image[wt].image:w.image[wt],st[wt]=Ft(w,st[wt]);let j=st[0],vt=r.convert(w.format,w.colorSpace),mt=r.convert(w.type),xt=E(w.internalFormat,vt,mt,w.normalized,w.colorSpace),Ot=w.isVideoTexture!==!0,jt=gt.__version===void 0||ut===!0,ft=at.dataReady,Gt=x(w,j);rt(n.TEXTURE_CUBE_MAP,w);let Kt;if(w.isDepthTexture){if(xt=y(w.format===di,w.type),jt)if(Ot)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,xt,j.width,j.height);else for(let wt=0;wt<6;wt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,xt,j.width,j.height,0,vt,mt,null)}else if(yt){Ot&&jt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,xt,j.width,j.height);for(let wt=0;wt<6;wt++){Kt=st[wt].mipmaps;for(let ye=0;ye<Kt.length;ye++){let We=Kt[ye];w.format!==wn?vt!==null?Ot?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye,0,0,We.width,We.height,vt,We.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye,xt,We.width,We.height,0,We.data):Xt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ot?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye,0,0,We.width,We.height,vt,mt,We.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye,xt,We.width,We.height,0,vt,mt,We.data)}}}else{if(Kt=w.mipmaps,Ot&&jt){Kt.length>0&&Gt++;let wt=kt(st[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Gt,xt,wt.width,wt.height)}for(let wt=0;wt<6;wt++)if(B){Ot?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,st[wt].width,st[wt].height,vt,mt,st[wt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,xt,st[wt].width,st[wt].height,0,vt,mt,st[wt].data);for(let ye=0;ye<Kt.length;ye++){let yi=Kt[ye].image[wt].image;Ot?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye+1,0,0,yi.width,yi.height,vt,mt,yi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye+1,xt,yi.width,yi.height,0,vt,mt,yi.data)}}else{Ot?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,0,0,vt,mt,st[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,0,xt,vt,mt,st[wt]);for(let ye=0;ye<Kt.length;ye++){let We=Kt[ye];Ot?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye+1,0,0,vt,mt,We.image[wt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+wt,ye+1,xt,vt,mt,We.image[wt])}}}S(w)&&w.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),gt.__version=at.version,w.onUpdate&&w.onUpdate(w)}D.__version=w.version}function Wt(D,w,Y,ut,at,gt){let bt=r.convert(Y.format,Y.colorSpace),tt=r.convert(Y.type),it=E(Y.internalFormat,bt,tt,Y.normalized,Y.colorSpace),yt=i.get(w),B=i.get(Y);if(B.__renderTarget=w,!yt.__hasExternalTextures){let st=Math.max(1,w.width>>gt),j=Math.max(1,w.height>>gt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,gt,it,st,j,w.depth,0,bt,tt,null):e.texImage2D(at,gt,it,st,j,0,bt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,D),_t(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,at,B.__webglTexture,0,pe(w)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ut,at,B.__webglTexture,gt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ne(D,w,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,D),w.depthBuffer){let ut=w.depthTexture,at=ut&&ut.isDepthTexture?ut.type:null,gt=y(w.stencilBuffer,at),bt=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;_t(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe(w),gt,w.width,w.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe(w),gt,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,gt,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,bt,n.RENDERBUFFER,D)}else{let ut=w.textures;for(let at=0;at<ut.length;at++){let gt=ut[at],bt=r.convert(gt.format,gt.colorSpace),tt=r.convert(gt.type),it=E(gt.internalFormat,bt,tt,gt.normalized,gt.colorSpace);_t(w)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe(w),it,w.width,w.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe(w),it,w.width,w.height):n.renderbufferStorage(n.RENDERBUFFER,it,w.width,w.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ie(D,w,Y){let ut=w.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,D),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let at=i.get(w.depthTexture);at.__renderTarget=w;let gt=ut?w.depthTexture.image[0]:w.depthTexture.image;(!at.__webglTexture||gt.width!==w.width||gt.height!==w.height)&&(gt.width=w.width,gt.height=w.height,w.depthTexture.needsUpdate=!0),ut?ct(w.depthTexture,0):et(w.depthTexture,0);let bt=at.__webglTexture,tt=pe(w),it=ut?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,yt=w.depthTexture.format===di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(w.depthTexture.format===ci)_t(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,it,bt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,it,bt,0);else if(w.depthTexture.format===di)_t(w)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,yt,it,bt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,yt,it,bt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function re(D){let w=i.get(D),Y=D.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==D.depthTexture){let ut=D.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),ut){let at=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,ut.removeEventListener("dispose",at)};ut.addEventListener("dispose",at),w.__depthDisposeCallback=at}w.__boundDepthTexture=ut}if(D.depthTexture&&!w.__autoAllocateDepthBuffer)if(Y)for(let ut=0;ut<6;ut++)ie(w.__webglFramebuffer[ut],D,ut);else D.texture.mipmaps.length>0?ie(w.__webglFramebuffer[0],D,0):ie(w.__webglFramebuffer,D,0);else if(Y){w.__webglDepthbuffer=[];for(let ut=0;ut<6;ut++)if(e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[ut]),w.__webglDepthbuffer[ut]===void 0)w.__webglDepthbuffer[ut]=n.createRenderbuffer(),ne(w.__webglDepthbuffer[ut],D,!1);else{let at=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=w.__webglDepthbuffer[ut];n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,gt)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=n.createRenderbuffer(),ne(w.__webglDepthbuffer,D,!1);else{let at=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=w.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,gt),n.framebufferRenderbuffer(n.FRAMEBUFFER,at,n.RENDERBUFFER,gt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Pe(D,w,Y){let ut=i.get(D);w!==void 0&&Wt(ut.__webglFramebuffer,D,D.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&re(D)}function we(D){let w=D.texture,Y=i.get(D),ut=i.get(w);D.addEventListener("dispose",I),N(D);let at=D.textures,gt=D.isWebGLCubeRenderTarget===!0,bt=at.length>1;if(bt||(ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture()),ut.__version=w.version,a.memory.textures++),gt){Y.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0){Y.__webglFramebuffer[tt]=[];for(let it=0;it<w.mipmaps.length;it++)Y.__webglFramebuffer[tt][it]=n.createFramebuffer()}else Y.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(w.mipmaps.length>0){Y.__webglFramebuffer=[];for(let tt=0;tt<w.mipmaps.length;tt++)Y.__webglFramebuffer[tt]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(bt)for(let tt=0,it=at.length;tt<it;tt++){let yt=i.get(at[tt]);yt.__webglTexture===void 0&&(yt.__webglTexture=n.createTexture(),a.memory.textures++)}if(D.samples>0&&_t(D)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let tt=0;tt<at.length;tt++){let it=at[tt];Y.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[tt]);let yt=r.convert(it.format,it.colorSpace),B=r.convert(it.type),st=E(it.internalFormat,yt,B,it.normalized,it.colorSpace,D.isXRRenderTarget===!0),j=pe(D);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,st,D.width,D.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,Y.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),D.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ne(Y.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(gt){e.bindTexture(n.TEXTURE_CUBE_MAP,ut.__webglTexture),rt(n.TEXTURE_CUBE_MAP,w);for(let tt=0;tt<6;tt++)if(w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)Wt(Y.__webglFramebuffer[tt][it],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,it);else Wt(Y.__webglFramebuffer[tt],D,w,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);S(w)?v(n.TEXTURE_CUBE_MAP):w.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}else if(bt){for(let tt=0,it=at.length;tt<it;tt++){let yt=at[tt],B=i.get(yt),st=n.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(st=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(st,B.__webglTexture),rt(st,yt),Wt(Y.__webglFramebuffer,D,yt,n.COLOR_ATTACHMENT0+tt,st,0),S(yt)&&v(st)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(tt=D.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,ut.__webglTexture),rt(tt,w),w.mipmaps.length>0)for(let it=0;it<w.mipmaps.length;it++)Wt(Y.__webglFramebuffer[it],D,w,n.COLOR_ATTACHMENT0,tt,it);else Wt(Y.__webglFramebuffer,D,w,n.COLOR_ATTACHMENT0,tt,0);S(w)?v(tt):w.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,w.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&re(D)}function V(D){let w=D.textures;for(let Y=0,ut=w.length;Y<ut;Y++){let at=w[Y];if(S(at)&&at.mipmapsAutoUpdate===!0){let gt=R(D),bt=i.get(at).__webglTexture;e.bindTexture(gt,bt),v(gt),e.unbindTexture()}}}let Ce=[];function fe(D){if(D.samples>0){if(_t(D)===!1){let w=D.textures,Y=D.width,ut=D.height,at=n.COLOR_BUFFER_BIT,gt=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=i.get(D),tt=w.length>1;if(tt)for(let yt=0;yt<w.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let yt=0;yt<w.length;yt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let B=i.get(w[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,Y,ut,0,0,Y,ut,at,n.NEAREST),l===!0&&(Ce.length=0,Ce.push(n.COLOR_ATTACHMENT0+yt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ce.push(gt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ce))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let yt=0;yt<w.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,bt.__webglColorRenderbuffer[yt]);let B=i.get(w[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,B,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let w=D.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[w])}}}function pe(D){return Math.min(s.maxSamples,D.samples)}function _t(D){let w=i.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function be(D){let w=a.render.frame;f.get(D)!==w&&(f.set(D,w),D.update())}function Ft(D,w){let Y=D.colorSpace,ut=D.format,at=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Y!==br&&Y!==fi&&(le.getTransfer(Y)===_e?(ut!==wn||at!==_n)&&Xt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",Y)),w}function kt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=ot,this.resetTextureUnits=k,this.getTextureUnits=z,this.setTextureUnits=K,this.setTexture2D=et,this.setTexture2DArray=lt,this.setTexture3D=dt,this.setTextureCube=ct,this.rebindTextures=Pe,this.setupRenderTarget=we,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=fe,this.setupDepthRenderbuffer=re,this.setupFrameBufferTexture=Wt,this.useMultisampledRTT=_t,this.dispose=L}function wy(n,t){function e(i,s=fi){let r,a=le.getTransfer(s);if(i===_n)return n.UNSIGNED_BYTE;if(i===Uo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Fo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===kc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bc)return n.BYTE;if(i===zc)return n.SHORT;if(i===$s)return n.UNSIGNED_SHORT;if(i===Do)return n.INT;if(i===kn)return n.UNSIGNED_INT;if(i===Pn)return n.FLOAT;if(i===Gn)return n.HALF_FLOAT;if(i===Gc)return n.ALPHA;if(i===Vc)return n.RGB;if(i===wn)return n.RGBA;if(i===ci)return n.DEPTH_COMPONENT;if(i===di)return n.DEPTH_STENCIL;if(i===Oo)return n.RED;if(i===Bo)return n.RED_INTEGER;if(i===Li)return n.RG;if(i===zo)return n.RG_INTEGER;if(i===Ho)return n.RGBA_INTEGER;if(i===ta||i===ea||i===na||i===ia)if(a===_e)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ta)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ta)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ea)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ko||i===Go||i===Vo||i===Wo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ko)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Go)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Vo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Wo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Xo||i===qo||i===Yo||i===$o||i===Zo||i===sa||i===Jo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Xo||i===qo)return a===_e?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Yo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===$o)return r.COMPRESSED_R11_EAC;if(i===Zo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sa)return r.COMPRESSED_RG11_EAC;if(i===Jo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Ko||i===Qo||i===jo||i===tl||i===el||i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===hl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ko)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===jo)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===tl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===el)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===il)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===sl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===rl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===al)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ol)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ll)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===hl)return a===_e?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ul||i===dl||i===fl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ul)return a===_e?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pl||i===ml||i===ra||i===gl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===pl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ml)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===as?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ay=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ur(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new In({vertexShader:Ty,fragmentShader:Ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ht(new gn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends Xn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,h=null,u=null,d=null,g=null,_=typeof XRWebGLBinding<"u",p=new _h,m={},M=e.getContextAttributes(),S=null,v=null,R=[],E=[],y=new Vt,x=null,N=null,b=new dn;b.viewport=new Ie;let T=new dn;T.viewport=new Ie;let I=[b,T],P=new Ro,C=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let et=R[q];return et===void 0&&(et=new zs,R[q]=et),et.getTargetRaySpace()},this.getControllerGrip=function(q){let et=R[q];return et===void 0&&(et=new zs,R[q]=et),et.getGripSpace()},this.getHand=function(q){let et=R[q];return et===void 0&&(et=new zs,R[q]=et),et.getHandSpace()};function O(q){let et=E.indexOf(q.inputSource);if(et===-1)return;let lt=R[et];lt!==void 0&&(lt.update(q.inputSource,q.frame,c||a),lt.dispatchEvent({type:q.type,data:q.inputSource}))}function F(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",F),s.removeEventListener("inputsourceschange",W);for(let q=0;q<R.length;q++){let et=E[q];et!==null&&(E[q]=null,R[q].disconnect(et))}C=null,L=null,p.reset();for(let q in m)delete m[q];if(t.setRenderTarget(S),d=null,u=null,h=null,s=null,v=null,ot.stop(),i.isPresenting=!1,t.setPixelRatio(x),t.setSize(y.width,y.height,!1),N!==null){let q=N.camera;q.fov=N.fov,q.zoom=N.zoom,q.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,i.isPresenting===!0&&Xt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Xt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(s,e)),h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",F),s.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await e.makeXRCompatible(),x=t.getPixelRatio(),t.getSize(y),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let lt=null,dt=null,ct=null;M.depth&&(ct=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,lt=M.stencil?di:ci,dt=M.stencil?as:kn);let It={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};h=this.getBinding(),u=h.createProjectionLayer(It),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),v=new bn(u.textureWidth,u.textureHeight,{format:wn,type:_n,depthTexture:new ui(u.textureWidth,u.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,lt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let lt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,lt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),v=new bn(d.framebufferWidth,d.framebufferHeight,{format:wn,type:_n,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ot.setContext(s),ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function W(q){for(let et=0;et<q.removed.length;et++){let lt=q.removed[et],dt=E.indexOf(lt);dt>=0&&(E[dt]=null,R[dt].disconnect(lt))}for(let et=0;et<q.added.length;et++){let lt=q.added[et],dt=E.indexOf(lt);if(dt===-1){for(let It=0;It<R.length;It++)if(It>=E.length){E.push(lt),dt=It;break}else if(E[It]===null){E[It]=lt,dt=It;break}if(dt===-1)break}let ct=R[dt];ct&&ct.connect(lt)}}function G(q,et){et===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(et.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let et=q.near,lt=q.far;p.texture!==null&&(p.depthNear>0&&(et=p.depthNear),p.depthFar>0&&(lt=p.depthFar)),P.near=T.near=b.near=et,P.far=T.far=b.far=lt,(C!==P.near||L!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),C=P.near,L=P.far),P.layers.mask=q.layers.mask|6,b.layers.mask=P.layers.mask&-5,T.layers.mask=P.layers.mask&-3;let dt=q.parent,ct=P.cameras;G(P,dt);for(let It=0;It<ct.length;It++)G(ct[It],dt);P.projectionMatrix.copy(b.projectionMatrix),P.projectionMatrixInverse.copy(b.projectionMatrixInverse),N===null&&q.isPerspectiveCamera&&(N={camera:q,fov:q.fov,zoom:q.zoom}),k(q,P,dt)};function k(q,et,lt){lt===null?q.matrix.copy(et.matrixWorld):(q.matrix.copy(lt.matrixWorld),q.matrix.invert(),q.matrix.multiply(et.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(et.projectionMatrix),q.projectionMatrixInverse.copy(et.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Os*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(q){return m[q]};let z=null;function K(q,et){if(f=et.getViewerPose(c||a),g=et,f!==null){let lt=f.views;d!==null&&(t.setRenderTargetFramebuffer(v,d.framebuffer),t.setRenderTarget(v));let dt=!1;lt.length!==P.cameras.length&&(P.cameras.length=0,dt=!0);for(let X=0;X<lt.length;X++){let rt=lt[X],ht=null;if(d!==null)ht=d.getViewport(rt);else{let Ct=h.getViewSubImage(u,rt);ht=Ct.viewport,X===0&&(t.setRenderTargetTextures(v,Ct.colorTexture,Ct.depthStencilTexture),t.setRenderTarget(v))}let pt=I[X];pt===void 0&&(pt=new dn,pt.layers.enable(X),pt.viewport=new Ie,I[X]=pt),pt.matrix.fromArray(rt.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(rt.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(ht.x,ht.y,ht.width,ht.height),X===0&&(P.matrix.copy(pt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),dt===!0&&P.cameras.push(pt)}let ct=s.enabledFeatures;if(ct&&ct.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){h=i.getBinding();let X=h.getDepthInformation(lt[0]);X&&X.isValid&&X.texture&&p.init(X,s.renderState)}if(ct&&ct.includes("camera-access")&&_){t.state.unbindTexture(),h=i.getBinding();for(let X=0;X<lt.length;X++){let rt=lt[X].camera;if(rt){let ht=m[rt];ht||(ht=new Ur,m[rt]=ht);let pt=h.getCameraImage(rt);ht.sourceTexture=pt}}}}for(let lt=0;lt<R.length;lt++){let dt=E[lt],ct=R[lt];dt!==null&&ct!==void 0&&ct.update(dt,et,c||a)}z&&z(q,et),et.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:et}),g=null}let ot=new Yd;ot.setAnimationLoop(K),this.setAnimationLoop=function(q){z=q},this.dispose=function(){}}},Ry=new ee,sf=new Yt;sf.set(-1,0,0,0,1,0,0,0,1);function Cy(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,eh(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,M,S,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),h(p,m)):m.isMeshPhongMaterial?(r(p,m),f(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,M,S):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let M=t.get(m),S=M.envMap,v=M.envMapRotation;S&&(p.envMap.value=S,p.envMapRotation.value.setFromMatrix4(Ry.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(sf),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,M,S){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=S*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function f(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function h(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,M){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let M=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iy(n,t,e,i){let s={},r={};function a(M,S){let v=S.program;i.uniformBlockBinding(M,v,s[M.id])}function o(M,S){let v=s[M.id];v===void 0&&(g(M),v=l(M),s[M.id]=v,M.addEventListener("dispose",p));let R=S.program;i.updateUBOMapping(M,R);let E=t.render.frame;r[M.id]!==E&&(c(M),r[M.id]=E)}function l(M){let S=n.createBuffer(),v=M.__size,R=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,R),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(M){let S=s[M.id],v=M.uniforms,R=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let E=0,y=v.length;E<y;E++){let x=v[E];if(Array.isArray(x))for(let N=0,b=x.length;N<b;N++)f(x[N],E,N,R);else f(x,E,0,R)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,S,v,R){if(u(M,S,v,R)===!0){let E=M.__offset,y=M.value;if(Array.isArray(y)){let x=0;for(let N=0;N<y.length;N++){let b=y[N],T=_(b,!0);h(b,M.__data,x),x+=T.storage/Float32Array.BYTES_PER_ELEMENT}}else h(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,E,M.__data)}}function h(M,S,v){typeof M=="number"||typeof M=="boolean"?S[v]=M:M.isMatrix3?(S[v]=M.elements[0],S[v+1]=M.elements[1],S[v+2]=M.elements[2],S[v+3]=0,S[v+4]=M.elements[3],S[v+5]=M.elements[4],S[v+6]=M.elements[5],S[v+7]=0,S[v+8]=M.elements[6],S[v+9]=M.elements[7],S[v+10]=M.elements[8],S[v+11]=0):ArrayBuffer.isView(M)?S.set(M.subarray(0,S.length-v),v):M.toArray(S,v)}function u(M,S,v,R){let E=M.value,y=S+"_"+v;if(Array.isArray(E)){R[y]===void 0&&(R[y]=[]);let x=R[y],N=!1;for(let b=0;b<E.length;b++)d(E[b],x,b)===!0&&(N=!0);return N}return d(E,R,y)}function d(M,S,v){if(S[v]===void 0)return typeof M=="number"||typeof M=="boolean"?S[v]=M:ArrayBuffer.isView(M)?S[v]=M.slice():S[v]=M.clone(),!0;{let R=S[v];if(typeof M=="number"||typeof M=="boolean"){if(R!==M)return S[v]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(R.equals(M)===!1)return R.copy(M),!0}}return!1}function g(M){let S=M.uniforms,v=0,R=16;for(let y=0,x=S.length;y<x;y++){let N=Array.isArray(S[y])?S[y]:[S[y]];for(let b=0,T=N.length;b<T;b++){let I=N[b],P=Array.isArray(I.value)?I.value:[I.value],C=Array.isArray(S[y])||Array.isArray(I.value),L=v;for(let F=0,W=P.length;F<W;F++){let G=P[F],k=_(G,C),z=v%R,K=z%k.boundary,ot=z+K;v+=K,ot!==0&&R-ot<k.storage&&(v+=R-ot),F===0&&(L=v),v+=k.storage}let O=I.type==="int"?Int32Array:I.type==="uint"?Uint32Array:Float32Array;I.__data=new O((v-L)/Float32Array.BYTES_PER_ELEMENT),I.__offset=L}}let E=v%R;return E>0&&(v+=R-E),M.__size=v,M.__cache={},this}function _(M,S){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=16,v.storage=48):M.isMatrix4?(v.boundary=16,v.storage=64):M.isTexture?Xt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(v.boundary=16,v.storage=M.byteLength):Xt("WebGLRenderer: Unsupported uniform value type.",M),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(M){let S=M.target;S.removeEventListener("dispose",p),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(let M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:m}}var Py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Jn=null;function Ly(){return Jn===null&&(Jn=new Lr(Py,16,16,Li,Gn),Jn.name="DFG_LUT",Jn.minFilter=Qe,Jn.magFilter=Qe,Jn.wrapS=Sn,Jn.wrapT=Sn,Jn.generateMipmaps=!1,Jn.needsUpdate=!0),Jn}var bl=class{constructor(t={}){let{canvas:e=fd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:d=_n}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=d,p=new Set([Ho,zo,Bo]),m=new Set([_n,kn,$s,as,Uo,Fo]),M=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[]},R=null,E=null,y=[],x=[],N=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Zn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,T=!1,I=null,P=null,C=null,L=null;this._outputColorSpace=He;let O=0,F=0,W=null,G=-1,k=null,z=new Ie,K=new Ie,ot=null,q=new zt(0),et=0,lt=e.width,dt=e.height,ct=1,It=null,Zt=null,X=new Ie(0,0,lt,dt),rt=new Ie(0,0,lt,dt),ht=!1,pt=new Ri,Ct=new fo,Mt=!1,nt=!1,Wt=new ee,ne=new U,ie=new Ie,re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function we(){return W===null?ct:1}let V=i;function Ce(A,H){return e.getContext(A,H)}let fe,pe,_t,be,Ft,kt,D,w,Y,ut,at,gt,bt,tt,it,yt,B,st,j,vt,mt,xt,Ot;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",wt,!1),V===null){let H="webgl2";if(V=Ce(H,A),V===null)throw Ce(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}jt()}catch(A){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),qt("WebGLRenderer: "+A.message),A}function jt(){fe=new Vx(V),fe.init(),mt=new wy(V,fe),pe=new Lx(V,fe,t,mt),_t=new by(V,fe),pe.reversedDepthBuffer&&u&&_t.buffers.depth.setReversed(!0),P=V.createFramebuffer(),C=V.createFramebuffer(),L=V.createFramebuffer(),be=new qx(V),Ft=new cy,kt=new Ey(V,fe,_t,Ft,pe,mt,be),D=new Gx(b),w=new $m(V),xt=new Ix(V,w),Y=new Wx(V,w,be,xt),ut=new $x(V,Y,w,xt,be),st=new Yx(V,pe,kt),it=new Nx(Ft),at=new ly(b,D,fe,pe,xt,it),gt=new Cy(b,Ft),bt=new uy,tt=new xy(fe),B=new Cx(b,D,_t,ut,g,l),yt=new Sy(b,ut,pe),Ot=new Iy(V,be,pe,_t),j=new Px(V,fe,be),vt=new Xx(V,fe,be),be.programs=at.programs,b.capabilities=pe,b.extensions=fe,b.properties=Ft,b.renderLists=bt,b.shadowMap=yt,b.state=_t,b.info=be}_!==_n&&(N=new Jx(_,e.width,e.height,o,s,r));let ft=new yh(b,V);this.xr=ft,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=fe.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=fe.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ct},this.setPixelRatio=function(A){A!==void 0&&(ct=A,this.setSize(lt,dt,!1))},this.getSize=function(A){return A.set(lt,dt)},this.setSize=function(A,H,J=!0){if(ft.isPresenting){Xt("WebGLRenderer: Can't change size while VR device is presenting.");return}lt=A,dt=H,e.width=Math.floor(A*ct),e.height=Math.floor(H*ct),J===!0&&(e.style.width=A+"px",e.style.height=H+"px"),N!==null&&N.setSize(e.width,e.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(lt*ct,dt*ct).floor()},this.setDrawingBufferSize=function(A,H,J){lt=A,dt=H,ct=J,e.width=Math.floor(A*J),e.height=Math.floor(H*J),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(_===_n){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){Xt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(z)},this.getViewport=function(A){return A.copy(X)},this.setViewport=function(A,H,J,$){A.isVector4?X.set(A.x,A.y,A.z,A.w):X.set(A,H,J,$),_t.viewport(z.copy(X).multiplyScalar(we()).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,H,J,$){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,H,J,$),_t.scissor(K.copy(rt).multiplyScalar(we()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(A){_t.setScissorTest(ht=A)},this.setOpaqueSort=function(A){It=A},this.setTransparentSort=function(A){Zt=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,J=!0){let $=0;if(A){let Z=!1;if(W!==null){let Et=W.texture.format;Z=p.has(Et)}if(Z){let Et=W.texture.type,Pt=m.has(Et),St=B.getClearColor(),At=B.getClearAlpha(),Dt=St.r,Jt=St.g,ae=St.b;Pt?(M[0]=Dt,M[1]=Jt,M[2]=ae,M[3]=At,V.clearBufferuiv(V.COLOR,0,M)):(S[0]=Dt,S[1]=Jt,S[2]=ae,S[3]=At,V.clearBufferiv(V.COLOR,0,S))}else $|=V.COLOR_BUFFER_BIT}H&&($|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),J&&($|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),$!==0&&V.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),I=A},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",wt,!1),B.dispose(),bt.dispose(),tt.dispose(),kt.dispose(),Ft.dispose(),D.dispose(),ut.dispose(),Y.dispose(),xt.dispose(),Ot.dispose(),at.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",qh),ft.removeEventListener("sessionend",Yh),Hi.stop()};function Gt(A){A.preventDefault(),Tr("WebGLRenderer: Context Lost."),T=!0}function Kt(){Tr("WebGLRenderer: Context Restored."),T=!1;let A=be.autoReset,H=yt.enabled,J=yt.autoUpdate,$=yt.needsUpdate,Z=yt.type;jt(),be.autoReset=A,yt.enabled=H,yt.autoUpdate=J,yt.needsUpdate=$,yt.type=Z}function wt(A){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ye(A){let H=A.target;H.removeEventListener("dispose",ye),We(H)}function We(A){yi(A),Ft.remove(A)}function yi(A){let H=Ft.get(A).programs;H!==void 0&&(H.forEach(function(J){at.releaseProgram(J)}),A.isShaderMaterial&&at.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,J,$,Z,Et){H===null&&(H=re);let Pt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,St=Pp(A,H,J,$,Z);_t.setMaterial($,Pt);let At=J.index,Dt=1;if($.wireframe===!0){if(At=Y.getWireframeAttribute(J),At===void 0)return;Dt=2}let Jt=J.drawRange,ae=J.attributes.position,Lt=Jt.start*Dt,oe=(Jt.start+Jt.count)*Dt;Et!==null&&(Lt=Math.max(Lt,Et.start*Dt),oe=Math.min(oe,(Et.start+Et.count)*Dt)),At!==null?(Lt=Math.max(Lt,0),oe=Math.min(oe,At.count)):ae!=null&&(Lt=Math.max(Lt,0),oe=Math.min(oe,ae.count));let Be=oe-Lt;if(Be<0||Be===1/0)return;xt.setup(Z,$,St,J,At);let Ee,Me=j;if(At!==null&&(Ee=w.get(At),Me=vt,Me.setIndex(Ee)),Z.isMesh)$.wireframe===!0?(_t.setLineWidth($.wireframeLinewidth*we()),Me.setMode(V.LINES)):Me.setMode(V.TRIANGLES);else if(Z.isLine){let nn=$.linewidth;nn===void 0&&(nn=1),_t.setLineWidth(nn*we()),Z.isLineSegments?Me.setMode(V.LINES):Z.isLineLoop?Me.setMode(V.LINE_LOOP):Me.setMode(V.LINE_STRIP)}else Z.isPoints?Me.setMode(V.POINTS):Z.isSprite&&Me.setMode(V.TRIANGLES);if(Z.isBatchedMesh)if(fe.get("WEBGL_multi_draw"))Me.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let nn=Z._multiDrawStarts,Nt=Z._multiDrawCounts,hn=Z._multiDrawCount,me=At?w.get(At).bytesPerElement:1,ki=Ft.get($).currentProgram.getUniforms();for(let sn=0;sn<hn;sn++)ki.setValue(V,"_gl_DrawID",sn),Me.render(nn[sn]/me,Nt[sn])}else if(Z.isInstancedMesh)Me.renderInstances(Lt,Be,Z.count);else if(J.isInstancedBufferGeometry){let nn=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Nt=Math.min(J.instanceCount,nn);Me.renderInstances(Lt,Be,Nt)}else Me.render(Lt,Be)};function Xh(A,H,J,$){I!==null&&A.isNodeMaterial&&I.setObject($,A),Mt===!0&&it.setState(A,J,!1),A.transparent===!0&&A.side===Se&&A.forceSinglePass===!1?(A.side=tn,A.needsUpdate=!0,lr(A,H,$),A.side=$n,A.needsUpdate=!0,lr(A,H,$),A.side=Se):lr(A,H,$)}this.compile=function(A,H,J=null){J===null&&(J=A),I!==null&&I.renderStart(A,H,J),E=tt.get(J),E.init(H),x.push(E),J.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),A!==J&&A.traverseVisible(function(Z){Z.isLight&&Z.layers.test(H.layers)&&(E.pushLight(Z),Z.castShadow&&E.pushShadow(Z))}),E.setupLights(),I!==null&&I.updateLights(E.state.lightsArray),nt=this.localClippingEnabled,Mt=it.init(this.clippingPlanes,nt),Mt===!0&&it.setGlobalState(this.clippingPlanes,H),I!==null&&yt.render(E.state.shadowsArray,J,H);let $=new Set;return A.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Et=Z.material;if(Et)if(Array.isArray(Et))for(let Pt=0;Pt<Et.length;Pt++){let St=Et[Pt];Xh(St,J,H,Z),$.add(St)}else Xh(Et,J,H,Z),$.add(Et)}),E=x.pop(),I!==null&&I.renderEnd(),$},this.compileAsync=function(A,H,J=null){let $=this.compile(A,H,J);return new Promise(Z=>{function Et(){if($.forEach(function(Pt){let At=Ft.get(Pt).currentProgram;(At===void 0||At.isReady())&&$.delete(Pt)}),$.size===0){Z(A);return}setTimeout(Et,10)}fe.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Gl=null;function Cp(A){Gl&&Gl(A)}function qh(){Hi.stop()}function Yh(){Hi.start()}let Hi=new Yd;Hi.setAnimationLoop(Cp),typeof self<"u"&&Hi.setContext(self),this.setAnimationLoop=function(A){Gl=A,ft.setAnimationLoop(A),A===null?Hi.stop():Hi.start()},ft.addEventListener("sessionstart",qh),ft.addEventListener("sessionend",Yh),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;I!==null&&I.renderStart(A,H);let J=ft.enabled===!0&&ft.isPresenting===!0,$=N!==null&&(W===null||J)&&N.begin(b,W);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(H),H=ft.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,H,W),E=tt.get(A,x.length),E.init(H),E.state.textureUnits=kt.getTextureUnits(),x.push(E),Wt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Ct.setFromArrayCamera(H):pt.setFromProjectionMatrix(Wt,Cn,H.reversedDepth),nt=this.localClippingEnabled,Mt=it.init(this.clippingPlanes,nt),R=bt.get(A,y.length),R.init(),y.push(R),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Pt=b.xr.getDepthSensingMesh();Pt!==null&&Vl(Pt,H,-1/0,b.sortObjects)}Vl(A,H,0,b.sortObjects),R.finish(),I!==null&&I.updateLights(E.state.lightsArray),b.sortObjects===!0&&R.sort(It,Zt),Pe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Pe&&B.addToRenderList(R,A),this.info.autoReset===!0&&this.info.reset(),Mt===!0&&it.beginShadows();let Z=E.state.shadowsArray;if(yt.render(Z,A,H),Mt===!0&&it.endShadows(),($&&N.hasRenderPass())===!1){let Pt=R.opaque,St=R.transmissive;if(E.setupLights(),H.isArrayCamera){let At=H.cameras;if(St.length>0)for(let Dt=0,Jt=At.length;Dt<Jt;Dt++){let ae=At[Dt];Zh(Pt,St,A,ae)}Pe&&B.render(A);for(let Dt=0,Jt=At.length;Dt<Jt;Dt++){let ae=At[Dt];$h(R,A,ae,ae.viewport)}}else St.length>0&&Zh(Pt,St,A,H),Pe&&B.render(A),$h(R,A,H)}W!==null&&F===0&&(kt.updateMultisampleRenderTarget(W),kt.updateRenderTargetMipmap(W)),$&&N.end(b),A.isScene===!0&&A.onAfterRender(b,A,H),xt.resetDefaultState(),G=-1,k=null,x.pop(),x.length>0?(E=x[x.length-1],kt.setTextureUnits(E.state.textureUnits),Mt===!0&&it.setGlobalState(b.clippingPlanes,E.state.camera)):E=null,y.pop(),y.length>0?R=y[y.length-1]:R=null,I!==null&&I.renderEnd()};function Vl(A,H,J,$){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)J=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){let Pt=H.isArrayCamera?Ct:pt;if(!A.frustumCulled||A.intersectsFrustum(Pt)){$&&ie.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Wt);let St=ut.update(A),At=A.material;At.visible&&R.push(A,St,At,J,ie.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){let Pt=H.isArrayCamera?Ct:pt;if(!A.frustumCulled||A.intersectsFrustum(Pt)){let St=ut.update(A),At=A.material;if($&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ie.copy(A.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ie.copy(St.boundingSphere.center)),ie.applyMatrix4(A.matrixWorld).applyMatrix4(Wt)),Array.isArray(At)){let Dt=St.groups;for(let Jt=0,ae=Dt.length;Jt<ae;Jt++){let Lt=Dt[Jt],oe=At[Lt.materialIndex];oe&&oe.visible&&R.push(A,St,oe,J,ie.z,Lt,H)}}else At.visible&&R.push(A,St,At,J,ie.z,null,H)}}}let Et=A.children;for(let Pt=0,St=Et.length;Pt<St;Pt++)Vl(Et[Pt],H,J,$)}function $h(A,H,J,$){let{opaque:Z,transmissive:Et,transparent:Pt}=A;E.setupLightsView(J),Mt===!0&&it.setGlobalState(b.clippingPlanes,J),$&&_t.viewport(z.copy($)),Z.length>0&&Sa(Z,H,J),Et.length>0&&Sa(Et,H,J),Pt.length>0&&Sa(Pt,H,J),_t.buffers.depth.setTest(!0),_t.buffers.depth.setMask(!0),_t.buffers.color.setMask(!0),_t.setPolygonOffset(!1)}function Zh(A,H,J,$){if((J.isScene===!0?J.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[$.id]===void 0){let Lt=fe.has("EXT_color_buffer_half_float")||fe.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[$.id]=new bn(1,1,{generateMipmaps:!0,type:Lt?Gn:_n,minFilter:Hn,samples:Math.max(4,pe.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:le.workingColorSpace})}let Et=E.state.transmissionRenderTarget[$.id],Pt=$.viewport||z;Et.setSize(Pt.z*b.transmissionResolutionScale,Pt.w*b.transmissionResolutionScale);let St=b.getRenderTarget(),At=b.getActiveCubeFace(),Dt=b.getActiveMipmapLevel();b.setRenderTarget(Et),b.getClearColor(q),et=b.getClearAlpha(),et<1&&b.setClearColor(16777215,.5),b.clear(),Pe&&B.render(J);let Jt=b.toneMapping;b.toneMapping=Zn;let ae=$.viewport;if($.viewport!==void 0&&($.viewport=void 0),E.setupLightsView($),Mt===!0&&it.setGlobalState(b.clippingPlanes,$),Sa(A,J,$),kt.updateMultisampleRenderTarget(Et),kt.updateRenderTargetMipmap(Et),fe.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let oe=0,Be=H.length;oe<Be;oe++){let Ee=H[oe],{object:Me,geometry:nn,material:Nt,group:hn}=Ee;if(Nt.side===Se&&Me.layers.test($.layers)){let me=Nt.side;Nt.side=tn,Nt.needsUpdate=!0,Jh(Me,J,$,nn,Nt,hn),Nt.side=me,Nt.needsUpdate=!0,Lt=!0}}Lt===!0&&(kt.updateMultisampleRenderTarget(Et),kt.updateRenderTargetMipmap(Et))}b.setRenderTarget(St,At,Dt),b.setClearColor(q,et),ae!==void 0&&($.viewport=ae),b.toneMapping=Jt}function Sa(A,H,J){let $=H.isScene===!0?H.overrideMaterial:null;for(let Z=0,Et=A.length;Z<Et;Z++){let Pt=A[Z],{object:St,geometry:At,group:Dt}=Pt,Jt=Pt.material;Jt.allowOverride===!0&&$!==null&&(Jt=$),St.layers.test(J.layers)&&Jh(St,H,J,At,Jt,Dt)}}function Jh(A,H,J,$,Z,Et){I!==null&&Z.isNodeMaterial&&I.setObject(A,Z),A.onBeforeRender(b,H,J,$,Z,Et),A.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),Z.onBeforeRender(b,H,J,$,A,Et),Z.transparent===!0&&Z.side===Se&&Z.forceSinglePass===!1?(Z.side=tn,Z.needsUpdate=!0,b.renderBufferDirect(J,H,$,Z,A,Et),Z.side=$n,Z.needsUpdate=!0,b.renderBufferDirect(J,H,$,Z,A,Et),Z.side=Se):b.renderBufferDirect(J,H,$,Z,A,Et),A.onAfterRender(b,H,J,$,Z,Et)}function Kh(A){let H=0;for(let J of A)J.texture!==null&&H++;return H}function lr(A,H,J){H.isScene!==!0&&(H=re);let $=Ft.get(A),Z=E.state.lights,Et=E.state.shadowsArray,Pt=Z.state.version,St=at.getParameters(A,Z.state,Et,H,J,E.state.lightProbeGridArray),At=at.getProgramCacheKey(St),Dt=$.programs;$.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,$.fog=H.fog;let Jt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;$.envMap=D.get(A.envMap||$.environment,Jt),$.envMapRotation=$.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,Dt===void 0&&(A.addEventListener("dispose",ye),Dt=new Map,$.programs=Dt,$.programVariants=new Map);let ae=Dt.get(At);if(ae!==void 0){if($.currentProgram===ae&&$.lightsStateVersion===Pt)return jh(A,St),ae}else St.uniforms=at.getUniforms(A),I!==null&&A.isNodeMaterial&&I.build(A,J,St),A.onBeforeCompile(St,b),ae=at.acquireProgram(St,At),Dt.set(At,ae),$.uniforms=St.uniforms;let Lt=$.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Lt.clippingPlanes=it.uniform),jh(A,St),$.needsLights=Np(A),$.lightsStateVersion=Pt,$.needsLights&&(Lt.ambientLightColor.value=Z.state.ambient,Lt.lightProbe.value=Z.state.probe,Lt.sunLights.value=Z.state.sun,Lt.sunLightShadows.value=Z.state.sunShadow,Lt.directionalLights.value=Z.state.directional,Lt.directionalLightShadows.value=Z.state.directionalShadow,Lt.spotLights.value=Z.state.spot,Lt.spotLightShadows.value=Z.state.spotShadow,Lt.rectAreaLights.value=Z.state.rectArea,Lt.ltc_1.value=Z.state.rectAreaLTC1,Lt.ltc_2.value=Z.state.rectAreaLTC2,Lt.pointLights.value=Z.state.point,Lt.pointLightShadows.value=Z.state.pointShadow,Lt.hemisphereLights.value=Z.state.hemi,Lt.sunShadowMatrix.value=Z.state.sunShadowMatrix,Lt.sunShadowCascade.value=Z.state.sunShadowCascade,Lt.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Lt.spotLightMatrix.value=Z.state.spotLightMatrix,Lt.spotLightMap.value=Z.state.spotLightMap,Lt.pointShadowMatrix.value=Z.state.pointShadowMatrix),$.numLightProbeGrids=Kh(E.state.lightProbeGridArray),$.currentProgram=ae,$.uniformsList=null,ae}function Ip(A,H,J,$,Z){let Et=Ft.get(A),Pt=Et.currentProgram.id+","+$+","+Z,St=Et.programVariants.get(Pt);return St===void 0?(St=lr(A,H,J),Et.programVariants.set(Pt,St)):(Et.currentProgram=St,Et.uniformsList=null,Et.outputColorSpace=$,Et.toneMapping=Z),St}function Qh(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=Zs.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function jh(A,H){let J=Ft.get(A);J.outputColorSpace=H.outputColorSpace,J.batching=H.batching,J.batchingColor=H.batchingColor,J.instancing=H.instancing,J.instancingColor=H.instancingColor,J.instancingMorph=H.instancingMorph,J.skinning=H.skinning,J.morphTargets=H.morphTargets,J.morphNormals=H.morphNormals,J.morphColors=H.morphColors,J.morphTargetsCount=H.morphTargetsCount,J.numClippingPlanes=H.numClippingPlanes,J.numIntersection=H.numClipIntersection,J.vertexAlphas=H.vertexAlphas,J.vertexTangents=H.vertexTangents,J.toneMapping=H.toneMapping}function Pp(A,H,J,$,Z){H.isScene!==!0&&(H=re),kt.resetTextureUnits();let Et=H.fog,Pt=$.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial?H.environment:null,St=W===null?b.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:le.workingColorSpace,At=$.isMeshStandardMaterial||$.isMeshLambertMaterial&&!$.envMap||$.isMeshPhongMaterial&&!$.envMap,Dt=D.get($.envMap||Pt,At),Jt=$.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,ae=!!J.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Lt=!!J.morphAttributes.position,oe=!!J.morphAttributes.normal,Be=!!J.morphAttributes.color,Ee=Zn;$.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ee=b.toneMapping);let Me=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,nn=Me!==void 0?Me.length:0,Nt=Ft.get($),hn=E.state.lights;if(Mt===!0&&(nt===!0||A!==k)){let Le=A===k&&$.id===G;it.setState($,A,Le)}let me=!1,ki=!1;$.version===Nt.__version?Nt.needsLights&&Nt.lightsStateVersion!==hn.state.version||Z.isBatchedMesh&&Nt.batching===!1||!Z.isBatchedMesh&&Nt.batching===!0||Z.isBatchedMesh&&Nt.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Nt.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Nt.instancing===!1||!Z.isInstancedMesh&&Nt.instancing===!0||Z.isSkinnedMesh&&Nt.skinning===!1||!Z.isSkinnedMesh&&Nt.skinning===!0||Z.isInstancedMesh&&Nt.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Nt.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Nt.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Nt.instancingMorph===!1&&Z.morphTexture!==null||Nt.envMap!==Dt||$.fog===!0&&Nt.fog!==Et||Nt.numClippingPlanes!==void 0&&(Nt.numClippingPlanes!==it.numPlanes||Nt.numIntersection!==it.numIntersection)||Nt.vertexAlphas!==Jt||Nt.vertexTangents!==ae||Nt.morphTargets!==Lt||Nt.morphNormals!==oe||Nt.morphColors!==Be||Nt.morphTargetsCount!==nn||Nt.numLightProbeGrids!==Kh(E.state.lightProbeGridArray)?me=!0:(Nt.outputColorSpace!==St||Nt.toneMapping!==Ee)&&(ki=!0):(me=!0,Nt.__version=$.version);let sn=Nt.currentProgram;(me===!0||ki===!0)&&(sn=ki===!0?Ip($,H,Z,St,Ee):lr($,H,Z),I&&$.isNodeMaterial&&I.onUpdateProgram($,sn,Nt));let ba=!1,vi=!1,Gi=!1,ue=sn.getUniforms(),Ke=Nt.uniforms;if(_t.useProgram(sn.program)&&(ba=!0,vi=!0,Gi=!0),$.id!==G&&(G=$.id,vi=!0),ba||k!==A){_t.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),ue.setValue(V,"projectionMatrix",A.projectionMatrix),ue.setValue(V,"viewMatrix",A.matrixWorldInverse);let Xe=ue.map.cameraPosition;Xe!==void 0&&Xe.setValue(V,ne.setFromMatrixPosition(A.matrixWorld)),pe.logarithmicDepthBuffer&&ue.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ue.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),k!==A&&(k=A,vi=!0,Gi=!0)}if(Nt.needsLights&&(hn.state.sunShadowMap.length>0&&ue.setValue(V,"sunShadowMap",hn.state.sunShadowMap,kt),hn.state.directionalShadowMap.length>0&&ue.setValue(V,"directionalShadowMap",hn.state.directionalShadowMap,kt),hn.state.spotShadowMap.length>0&&ue.setValue(V,"spotShadowMap",hn.state.spotShadowMap,kt),hn.state.pointShadowMap.length>0&&ue.setValue(V,"pointShadowMap",hn.state.pointShadowMap,kt)),Z.isSkinnedMesh){ue.setOptional(V,Z,"bindMatrix"),ue.setOptional(V,Z,"bindMatrixInverse");let Le=Z.skeleton;Le&&(Le.boneTexture===null&&Le.computeBoneTexture(),ue.setValue(V,"boneTexture",Le.boneTexture,kt))}Z.isBatchedMesh&&(ue.setOptional(V,Z,"batchingTexture"),ue.setValue(V,"batchingTexture",Z._matricesTexture,kt),ue.setOptional(V,Z,"batchingIdTexture"),ue.setValue(V,"batchingIdTexture",Z._indirectTexture,kt),ue.setOptional(V,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ue.setValue(V,"batchingColorTexture",Z._colorsTexture,kt));let Dn=J.morphAttributes;if((Dn.position!==void 0||Dn.normal!==void 0||Dn.color!==void 0)&&st.update(Z,J,sn),(vi||Nt.receiveShadow!==Z.receiveShadow)&&(Nt.receiveShadow=Z.receiveShadow,ue.setValue(V,"receiveShadow",Z.receiveShadow)),($.isMeshStandardMaterial||$.isMeshLambertMaterial||$.isMeshPhongMaterial)&&$.envMap===null&&H.environment!==null&&(Ke.envMapIntensity.value=H.environmentIntensity),Ke.dfgLUT!==void 0&&(Ke.dfgLUT.value=Ly()),vi){if(ue.setValue(V,"toneMappingExposure",b.toneMappingExposure),Nt.needsLights&&Lp(Ke,Gi),Et&&$.fog===!0&&gt.refreshFogUniforms(Ke,Et),gt.refreshMaterialUniforms(Ke,$,ct,dt,E.state.transmissionRenderTarget[A.id]),Nt.needsLights&&Nt.numLightProbeGrids>0){let Le=v,Xe=0;for(let ei of E.state.lightProbeGridArray)ei.texture!==null&&(Le.textures[Xe]=ei.texture,Le.min[Xe]=ei.boundingBox.min,Le.max[Xe]=ei.boundingBox.max,Le.resolution[Xe]=ei.resolution,Xe++);for(let ei in Le)Le[ei].length=Xe;Ke.probesSH.value=Le.textures,Ke.probesMin.value=Le.min,Ke.probesMax.value=Le.max,Ke.probesResolution.value=Le.resolution}Zs.upload(V,Qh(Nt),Ke,kt)}if($.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(Zs.upload(V,Qh(Nt),Ke,kt),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ue.setValue(V,"center",Z.center),ue.setValue(V,"modelViewMatrix",Z.modelViewMatrix),ue.setValue(V,"normalMatrix",Z.normalMatrix),ue.setValue(V,"modelMatrix",Z.matrixWorld),$.uniformsGroups!==void 0){let Le=$.uniformsGroups;for(let Xe=0,ei=Le.length;Xe<ei;Xe++){let eu=Le[Xe];Ot.update(eu,sn),Ot.bind(eu,sn)}}return sn}function Lp(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Np(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(A,H,J){let $=Ft.get(A);$.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,$.__autoAllocateDepthBuffer===!1&&($.__useRenderToTexture=!1),Ft.get(A.texture).__webglTexture=H,Ft.get(A.depthTexture).__webglTexture=$.__autoAllocateDepthBuffer?void 0:J,$.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){let J=Ft.get(A);J.__webglFramebuffer=H,J.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,J=0){W=A,O=H,F=J;let $=null,Z=!1,Et=!1;if(A){let St=Ft.get(A);if(St.__useDefaultFramebuffer!==void 0){_t.bindFramebuffer(V.FRAMEBUFFER,St.__webglFramebuffer),z.copy(A.viewport),K.copy(A.scissor),ot=A.scissorTest,_t.viewport(z),_t.scissor(K),_t.setScissorTest(ot),G=-1;return}else if(St.__webglFramebuffer===void 0)kt.setupRenderTarget(A);else if(St.__hasExternalTextures)kt.rebindTextures(A,Ft.get(A.texture).__webglTexture,Ft.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Jt=A.depthTexture;if(St.__boundDepthTexture!==Jt){if(Jt!==null&&Ft.has(Jt)&&(A.width!==Jt.image.width||A.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(A)}}let At=A.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(Et=!0);let Dt=Ft.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Dt[H])?$=Dt[H][J]:$=Dt[H],Z=!0):A.samples>0&&kt.useMultisampledRTT(A)===!1?$=Ft.get(A).__webglMultisampledFramebuffer:Array.isArray(Dt)?$=Dt[J]:$=Dt,z.copy(A.viewport),K.copy(A.scissor),ot=A.scissorTest}else z.copy(X).multiplyScalar(ct).floor(),K.copy(rt).multiplyScalar(ct).floor(),ot=ht;if(J!==0&&($=P),_t.bindFramebuffer(V.FRAMEBUFFER,$)&&_t.drawBuffers(A,$),_t.viewport(z),_t.scissor(K),_t.setScissorTest(ot),Z){let St=Ft.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,St.__webglTexture,J)}else if(Et){let St=H;for(let At=0;At<A.textures.length;At++){let Dt=Ft.get(A.textures[At]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+At,Dt.__webglTexture,J,St)}}else if(A!==null&&J!==0){let St=Ft.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,St.__webglTexture,J)}G=-1};function tu(A){let H=Ft.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=pe.textureFormatReadable(A.format),H.__typeReadable=pe.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,J,$,Z,Et,Pt,St=0){if(!(A&&A.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pt!==void 0&&(At=At[Pt],Array.isArray(At)&&(At=At[0])),At){_t.bindFramebuffer(V.FRAMEBUFFER,At);try{let Dt=A.textures[St],Jt=Dt.format,ae=Dt.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+St);let Lt=tu(Dt);if(Lt.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Lt.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-$&&J>=0&&J<=A.height-Z&&V.readPixels(H,J,$,Z,mt.convert(Jt),mt.convert(ae),Et)}finally{let Dt=W!==null?Ft.get(W).__webglFramebuffer:null;_t.bindFramebuffer(V.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(A,H,J,$,Z,Et,Pt,St=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Ft.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Pt!==void 0&&(At=At[Pt],Array.isArray(At)&&(At=At[0])),At)if(H>=0&&H<=A.width-$&&J>=0&&J<=A.height-Z){_t.bindFramebuffer(V.FRAMEBUFFER,At);let Dt=A.textures[St],Jt=Dt.format,ae=Dt.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+St);let Lt=tu(Dt);if(Lt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Lt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let oe=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,oe),V.bufferData(V.PIXEL_PACK_BUFFER,Et.byteLength,V.STREAM_READ),V.readPixels(H,J,$,Z,mt.convert(Jt),mt.convert(ae),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let Be=W!==null?Ft.get(W).__webglFramebuffer:null;_t.bindFramebuffer(V.FRAMEBUFFER,Be);let Ee=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await md(V,Ee,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,oe),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Et),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(oe),V.deleteSync(Ee),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,J=0){let $=Math.pow(2,-J),Z=Math.floor(A.image.width*$),Et=Math.floor(A.image.height*$),Pt=H!==null?H.x:0,St=H!==null?H.y:0;kt.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,J,0,0,Pt,St,Z,Et),_t.unbindTexture()},this.copyTextureToTexture=function(A,H,J=null,$=null,Z=0,Et=0){let Pt,St,At,Dt,Jt,ae,Lt,oe,Be,Ee=A.isCompressedTexture?A.mipmaps[Et]:A.image;if(J!==null)Pt=J.max.x-J.min.x,St=J.max.y-J.min.y,At=J.isBox3?J.max.z-J.min.z:1,Dt=J.min.x,Jt=J.min.y,ae=J.isBox3?J.min.z:0;else{let ue=Math.pow(2,-Z);Pt=Math.floor(Ee.width*ue),St=Math.floor(Ee.height*ue),A.isDataArrayTexture?At=Ee.depth:A.isData3DTexture?At=Math.floor(Ee.depth*ue):At=1,Dt=0,Jt=0,ae=0}$!==null?(Lt=$.x,oe=$.y,Be=$.z):(Lt=0,oe=0,Be=0);let Me=mt.convert(H.format),nn=mt.convert(H.type),Nt;H.isData3DTexture?(kt.setTexture3D(H,0),Nt=V.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(kt.setTexture2DArray(H,0),Nt=V.TEXTURE_2D_ARRAY):(kt.setTexture2D(H,0),Nt=V.TEXTURE_2D),_t.activeTexture(V.TEXTURE0),_t.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,H.flipY),_t.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),_t.pixelStorei(V.UNPACK_ALIGNMENT,H.unpackAlignment);let hn=_t.getParameter(V.UNPACK_ROW_LENGTH),me=_t.getParameter(V.UNPACK_IMAGE_HEIGHT),ki=_t.getParameter(V.UNPACK_SKIP_PIXELS),sn=_t.getParameter(V.UNPACK_SKIP_ROWS),ba=_t.getParameter(V.UNPACK_SKIP_IMAGES);_t.pixelStorei(V.UNPACK_ROW_LENGTH,Ee.width),_t.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ee.height),_t.pixelStorei(V.UNPACK_SKIP_PIXELS,Dt),_t.pixelStorei(V.UNPACK_SKIP_ROWS,Jt),_t.pixelStorei(V.UNPACK_SKIP_IMAGES,ae);let vi=A.isDataArrayTexture||A.isData3DTexture,Gi=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){let ue=Ft.get(A),Ke=Ft.get(H),Dn=Ft.get(ue.__renderTarget),Le=Ft.get(Ke.__renderTarget);_t.bindFramebuffer(V.READ_FRAMEBUFFER,Dn.__webglFramebuffer),_t.bindFramebuffer(V.DRAW_FRAMEBUFFER,Le.__webglFramebuffer);for(let Xe=0;Xe<At;Xe++)vi&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ft.get(A).__webglTexture,Z,ae+Xe),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ft.get(H).__webglTexture,Et,Be+Xe)),V.blitFramebuffer(Dt,Jt,Dt+Pt,Jt+St,Lt,oe,Lt+Pt,oe+St,V.DEPTH_BUFFER_BIT,V.NEAREST);_t.bindFramebuffer(V.READ_FRAMEBUFFER,null),_t.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(Z!==0||A.isRenderTargetTexture||Ft.has(A)){let ue=Ft.get(A),Ke=Ft.get(H);_t.bindFramebuffer(V.READ_FRAMEBUFFER,C),_t.bindFramebuffer(V.DRAW_FRAMEBUFFER,L);for(let Dn=0;Dn<At;Dn++)vi?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,ue.__webglTexture,Z,ae+Dn):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,ue.__webglTexture,Z),Gi?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ke.__webglTexture,Et,Be+Dn):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ke.__webglTexture,Et),Z!==0?V.blitFramebuffer(Dt,Jt,Dt+Pt,Jt+St,Lt,oe,Lt+Pt,oe+St,V.COLOR_BUFFER_BIT,V.NEAREST):Gi?V.copyTexSubImage3D(Nt,Et,Lt,oe,Be+Dn,Dt,Jt,Pt,St):V.copyTexSubImage2D(Nt,Et,Lt,oe,Dt,Jt,Pt,St);_t.bindFramebuffer(V.READ_FRAMEBUFFER,null),_t.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Gi?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Nt,Et,Lt,oe,Be,Pt,St,At,Me,nn,Ee.data):H.isCompressedArrayTexture?V.compressedTexSubImage3D(Nt,Et,Lt,oe,Be,Pt,St,At,Me,Ee.data):V.texSubImage3D(Nt,Et,Lt,oe,Be,Pt,St,At,Me,nn,Ee):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Et,Lt,oe,Pt,St,Me,nn,Ee.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Et,Lt,oe,Ee.width,Ee.height,Me,Ee.data):V.texSubImage2D(V.TEXTURE_2D,Et,Lt,oe,Pt,St,Me,nn,Ee);_t.pixelStorei(V.UNPACK_ROW_LENGTH,hn),_t.pixelStorei(V.UNPACK_IMAGE_HEIGHT,me),_t.pixelStorei(V.UNPACK_SKIP_PIXELS,ki),_t.pixelStorei(V.UNPACK_SKIP_ROWS,sn),_t.pixelStorei(V.UNPACK_SKIP_IMAGES,ba),Et===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&V.generateMipmap(Nt),_t.unbindTexture()},this.initRenderTarget=function(A){Ft.get(A).__webglFramebuffer===void 0&&kt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?kt.setTextureCube(A,0):A.isData3DTexture?kt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?kt.setTexture2DArray(A,0):kt.setTexture2D(A,0),_t.unbindTexture()},this.resetState=function(){O=0,F=0,W=null,_t.reset(),xt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};function ge(n,t=n){let e=document.createElement("canvas");return e.width=n,e.height=t,[e,e.getContext("2d")]}function Ue(n,{srgb:t=!0,repeat:e=!0,aniso:i=8}={}){let s=new Qi(n);return e&&(s.wrapS=s.wrapT=Yi),t&&(s.colorSpace=He),s.anisotropy=i,s}function $e(n=1){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function pi(n,t,e,i,s,r,a,o,l){for(let c=0;c<i;c++)n.globalAlpha=o*(.4+l()*.6),n.fillStyle=s[l()*s.length|0],n.beginPath(),n.arc(l()*t,l()*e,r+l()*(a-r),0,Math.PI*2),n.fill();n.globalAlpha=1}var ha={names:["white_strip","white_fins","concrete","glass","dark_grid","brick_grid","white_grid","stone","house"],floorH:[4,4.2,4,4,3.4,3.2,3,4.6,2.9],bayW:[3.6,3.6,3.6,1.8,2.6,2.6,2.8,3.2,2.6],roof:[[.78,.78,.76],[.8,.8,.78],[.62,.62,.6],[.45,.47,.5],[.42,.43,.45],[.55,.52,.5],[.74,.73,.7],[.7,.68,.64],[.66,.64,.6]]};function Di(n,t,e,i,s,r,a){let o=n.createLinearGradient(t,e,t,e+s);o.addColorStop(0,r),o.addColorStop(1,a),n.fillStyle=o,n.fillRect(t,e,i,s)}function Ny(n,t,e,i){let a=(c,f,h,u,d="#ffffff")=>{t.fillStyle=d,t.fillRect(c,f,h,u),e.fillStyle="#fff",e.fillRect(c,f,h,u)},o=(c,f,h,u)=>{e.fillStyle="#000",e.fillRect(c,f,h,u)};a(0,0,256,256);let l=(c,f)=>{t.globalAlpha=f;for(let h=0;h<c;h++)t.fillStyle=i()<.5?"#000":"#fff",t.fillRect(i()*256,i()*256,2,2);t.globalAlpha=1};for(let c=0;c<2;c++)for(let f=0;f<2;f++){let h=f*128,u=c*128;switch(n){case 0:{Di(t,h,u+44,128,50,"#3c5450","#5f7a72"),o(h,u+44,128,50),t.fillStyle="#d9dcd6";for(let d=0;d<4;d++)t.fillRect(h+d*32,u+44,3,50);a(h,u+94,128,5,"#e6e4dc");break}case 1:{Di(t,h,u+14,128,100,"#27323b","#3e4c58"),o(h,u+14,128,100);for(let d=0;d<6;d++)a(h+d*21.3,u,9,128,"#ffffff");a(h,u+112,128,16,"#f0efea");break}case 2:{Di(t,h+14,u+26,100,72,"#1f272d","#38444c"),o(h+14,u+26,100,72),t.fillStyle="rgba(0,0,0,.25)",t.fillRect(h+14,u+26,100,8),a(h+128/2-4,u+26,8,72,"#e8e8e4"),a(h,u+108,128,20,"#f4f4f0");break}case 3:{Di(t,h,u,128,128,"#7fa4c4","#3e5f7d"),o(h,u,128,128),t.fillStyle="rgba(255,255,255,.16)",t.beginPath(),t.moveTo(h,u+128),t.lineTo(h+128*.6,u),t.lineTo(h+128*.8,u),t.lineTo(h+128*.2,u+128),t.fill(),a(h,u,128,5,"#d4d8dc"),a(h,u,4,128,"#d4d8dc");break}case 4:case 5:{if(n===5){t.fillStyle="#f2efe9";for(let d=0;d<16;d++)t.fillRect(h,u+d*8,128,1);for(let d=0;d<16;d++)for(let g=0;g<6;g++)t.fillRect(h+(g*24+d%2*12)%128,u+d*8,1,8)}Di(t,h+22,u+30,84,70,"#9cb2c2","#5e7486"),o(h+22,u+30,84,70),t.fillStyle=n===5?"#efeae0":"#c9ced3",t.fillRect(h+20,u+28,88,3),t.fillRect(h+20,u+99,88,3),t.fillRect(h+128/2-1,u+30,3,70);break}case 6:{Di(t,h+18,u+28,54,62,"#4f6677","#7d94a4"),o(h+18,u+28,54,62),t.fillStyle="#d9dde0",t.fillRect(h+44,u+28,3,62),t.fillStyle="#c8cbc9",t.fillRect(h+82,u+64,30,22),o(h+82,u+64,30,22),t.fillStyle="#9da19f";for(let d=0;d<5;d++)t.fillRect(h+84,u+67+d*4,26,1);a(h,u+108,128,4,"#ebe8e0");break}case 7:{t.fillStyle="#e4e1da",t.fillRect(h,u+128-2,128,2),t.fillRect(h+128-2,u,2,128),f===1&&c===0&&(Di(t,h+54,u+20,20,90,"#2b333a","#47525b"),o(h+54,u+20,20,90));break}case 8:{Di(t,h+30,u+34,60,52,"#5c6f7c","#8aa0ae"),o(h+30,u+34,60,52),t.fillStyle="rgba(230,230,230,.8)";for(let d=1;d<5;d++)t.fillRect(h+30+d*12,u+34,2,52);a(h+26,u+86,68,5,"#f4f2ee");break}}}l(900,.05)}function rf(){let t=ha.names.length,e=new Uint8Array(256*256*4*t),i=$e(42);for(let r=0;r<t;r++){let[a,o]=ge(256),[l,c]=ge(256);Ny(r,o,c,i);let f=o.getImageData(0,0,256,256).data,h=c.getImageData(0,0,256,256).data,u=r*256*256*4;for(let d=0;d<256*256*4;d+=4)e[u+d]=f[d],e[u+d+1]=f[d+1],e[u+d+2]=f[d+2],e[u+d+3]=h[d]}let s=new $i(e,256,256,t);return s.format=wn,s.wrapS=s.wrapT=Yi,s.magFilter=Qe,s.minFilter=Hn,s.generateMipmaps=!0,s.colorSpace=He,s.anisotropy=8,s.needsUpdate=!0,s}function Tl(){let[t,e]=ge(256),i=$e(7);return e.fillStyle="#808080",e.fillRect(0,0,256,256),pi(e,256,256,2600,["#6a6a6a","#9a9a9a","#5a5a5a","#b0b0b0"],.6,2.6,.5,i),pi(e,256,256,160,["#707070","#949494"],6,18,.25,i),Ue(t,{srgb:!1})}function af(){let n={},t=$e(11),e=(s,r,a,o="#4e5257")=>{s.fillStyle=o,s.fillRect(0,0,r,a),pi(s,r,a,r*a/60,["#3c3e42","#5d6066","#45474b","#6a6c70"],.4,1.3,.6,t)},i=(s,r,a)=>{s.fillStyle="#e6b52e",s.fillRect(r,0,3,a),s.fillRect(r+6,0,3,a)};{let[s,r]=ge(128,256);e(r,128,256),i(r,4,256),i(r,115,256),r.fillStyle="#eeeeea",r.fillRect(62,0,4,128),n.main=Ue(s)}{let[s,r]=ge(128,256);e(r,128,256),i(r,4,256),i(r,115,256),n.oneway=Ue(s)}{let[s,r]=ge(128,256);e(r,128,256,"#55575b"),r.fillStyle="rgba(230,181,46,.85)",r.fillRect(3,0,3,256),r.fillRect(122,0,3,256),n.service=Ue(s)}{let[s,r]=ge(128,256);e(r,128,256,"#45474c"),r.fillStyle="#f0f0ec",r.fillRect(4,0,3,256),r.fillRect(121,0,3,256);for(let a of[42,84])r.fillRect(a,0,3,110);n.motorway=Ue(s)}{let[s,r]=ge(128,256);e(r,128,256),r.fillStyle="#f2f2ee";for(let a=6;a<122;a+=18)r.fillRect(a,0,10,256);n.crossing=Ue(s)}{let[s,r]=ge(128);r.fillStyle="#8a6a5e",r.fillRect(0,0,128,128);for(let a=0;a<128;a+=8)for(let o=a/8%2?-8:0;o<128;o+=16){let l=t();r.fillStyle=l<.15?"#8c8984":l<.6?"#a0705e":"#ab7c68",r.fillRect(o+1,a+1,14,6)}n.paving=Ue(s)}{let[s,r]=ge(128);r.fillStyle="#a39e92",r.fillRect(0,0,128,128);for(let a=0;a<128;a+=32)for(let o=0;o<128;o+=32)r.fillStyle=["#b6b1a5","#a8a397","#b0ab9f","#a29d91"][t()*4|0],r.fillRect(o+1,a+1,30,30);pi(r,128,128,500,["#8f8a82","#dcd6cc"],.4,1,.5,t),n.plaza=Ue(s)}{let[s,r]=ge(64);r.fillStyle="#7c4a40",r.fillRect(0,0,64,64),pi(r,64,64,300,["#6a3c34","#8e584c"],.4,1.2,.6,t),n.cycle=Ue(s)}{let[s,r]=ge(64);r.fillStyle="#94806a",r.fillRect(0,0,64,64),pi(r,64,64,400,["#7f6c58","#a89480","#6f7a50"],.5,2,.6,t),n.path=Ue(s)}{let[s,r]=ge(64);for(let a=0;a<3;a++)r.fillStyle="#b9b6ae",r.fillRect(0,a*21.3,64,16),r.fillStyle="#77746e",r.fillRect(0,a*21.3+16,64,5.3);n.steps=Ue(s)}{let[s,r]=ge(64);r.fillStyle="#c4c1b9",r.fillRect(0,0,64,64),pi(r,64,64,300,["#b0ada5","#d4d1ca"],.5,1.5,.5,t),n.concrete=Ue(s)}return n}function of(){let[t,e]=ge(128),i=e.createImageData(128,128),s=(r,a)=>Math.sin(r*.29)*.5+Math.sin(a*.23+r*.11)*.5+Math.sin((r-a)*.41)*.3+Math.cos(a*.57)*.2;for(let r=0;r<128;r++)for(let a=0;a<128;a++){let o=2*Math.PI*a/128*8,l=2*Math.PI*r/128*8,c=s(o+.5,l)-s(o-.5,l),f=s(o,l+.5)-s(o,l-.5),h=(r*128+a)*4;i.data[h]=128-c*60,i.data[h+1]=128-f*60,i.data[h+2]=255,i.data[h+3]=255}return e.putImageData(i,0,0),Ue(t,{srgb:!1})}function Al(n="broad"){let[e,i]=ge(256),s=$e(n==="broad"?3:n==="needle"?5:9);if(i.clearRect(0,0,256,256),n==="frond"){i.strokeStyle="#e8eee0",i.lineWidth=5,i.beginPath(),i.moveTo(256/2,256),i.quadraticCurveTo(256/2+10,256/2,256/2,0),i.stroke();for(let a=0;a<46;a++){let o=a/46,l=256*(1-o),c=Math.sin(o*Math.PI)*110+10;i.fillStyle=`hsl(90, 20%, ${70+s()*25}%)`;for(let f of[-1,1])i.beginPath(),i.moveTo(256/2,l),i.lineTo(256/2+f*c,l+18),i.lineTo(256/2+f*c*.9,l+24),i.closePath(),i.fill()}}else{let a=n==="needle"?1400:900;for(let o=0;o<a;o++){let l=s()*Math.PI*2,c=Math.sqrt(s())*(256*.47),f=256/2+Math.cos(l)*c,h=256/2+Math.sin(l)*c,u=55+s()*40-c/256*30;i.fillStyle=`hsl(${85+s()*20}, ${15+s()*15}%, ${u}%)`,i.save(),i.translate(f,h),i.rotate(s()*Math.PI),i.beginPath(),n==="needle"?i.ellipse(0,0,9,1.6,0,0,Math.PI*2):i.ellipse(0,0,7+s()*4,3.5+s()*2,0,0,Math.PI*2),i.fill(),i.restore()}}let r=Ue(e,{repeat:!1});return r.premultiplyAlpha=!1,r}var lf=rf(),Dy=Tl();function cf(n,t){lf.anisotropy=t;let e={uFacade:{value:lf},uNoise:{value:Dy},uNight:n,uFloorH:{value:ha.floorH},uBayW:{value:ha.bayW},uRoof:{value:ha.roof.map(s=>new zt(...s).convertSRGBToLinear())}},i=new Rt({roughness:.78,flatShading:!0,side:Se});return i.onBeforeCompile=s=>{Object.assign(s.uniforms,e),s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
        attribute float aStyle; attribute vec3 aTint; attribute float aBase; attribute float aTop; attribute vec2 aOrg;
        varying vec3 vWP; varying vec2 vLP; flat varying float vStyle; flat varying vec3 vTint; flat varying float vBase; flat varying float vTop;`).replace("#include <fog_vertex>",`#include <fog_vertex>
        vWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vLP = vWP.xz - aOrg;
        vStyle = aStyle; vTint = aTint; vBase = aBase; vTop = aTop;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
        precision highp sampler2DArray;
        uniform sampler2DArray uFacade; uniform sampler2D uNoise; uniform float uNight;
        uniform float uFloorH[9]; uniform float uBayW[9]; uniform vec3 uRoof[9];
        varying vec3 vWP; varying vec2 vLP; flat varying float vStyle; flat varying vec3 vTint; flat varying float vBase; flat varying float vTop;
        float bWin; float bRoof; vec2 bCell;
        float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }`).replace("#include <map_fragment>",`
        // building-local coordinates keep the facade UVs precise (world x/z are ~1000 m)
        vec3 lp = vec3(vLP.x, vWP.y - vBase, vLP.y);
        vec3 gn = normalize(cross(dFdx(lp), dFdy(lp)));
        bRoof = smoothstep(0.55, 0.8, abs(gn.y));
        int st = int(vStyle + 0.5);
        vec2 tg = normalize(vec2(-gn.z, gn.x) + 1e-5);
        float fh = uFloorH[st], bw = uBayW[st];
        vec2 fuv = vec2(dot(vLP, tg) / (2.0 * bw), lp.y / (2.0 * fh));
        vec4 f = texture(uFacade, vec3(fuv, float(st)));
        vec3 tintL = pow(vTint, vec3(2.2));
        vec3 wall = mix(f.rgb, f.rgb * tintL, f.a);
        // darker, glassier ground floor (shopfronts / lobbies) and a weathering band near the ground
        float gf = 1.0 - smoothstep(0.0, 0.25, fuv.y);
        wall *= 1.0 - 0.18 * gf * f.a;
        float stain = texture2D(uNoise, vec2(dot(vLP, tg) / 9.0, vWP.y / 23.0)).r;
        wall *= 0.9 + 0.2 * stain;
        // concrete parapet along the roof line, with a shadow line under its drip edge
        float pd = vTop - vWP.y;
        float coping = (1.0 - bRoof) * (1.0 - step(0.95, pd));
        float drip = (1.0 - bRoof) * step(0.95, pd) * (1.0 - step(1.15, pd));
        wall = mix(wall, mix(vec3(0.74, 0.73, 0.7), tintL, 0.35) * (0.92 + 0.16 * stain), coping);
        wall *= 1.0 - 0.5 * drip;
        float rn = texture2D(uNoise, vWP.xz / 11.0).r;
        vec3 roof = uRoof[st] * mix(vec3(1.0), tintL, 0.3) * (0.82 + 0.36 * rn);
        vec2 rg = abs(fract(vWP.xz / 6.0) - 0.5);
        roof *= 1.0 - 0.08 * step(0.47, max(rg.x, rg.y));
        diffuseColor.rgb *= mix(wall, roof, bRoof);
        bWin = (1.0 - f.a) * (1.0 - bRoof) * (1.0 - coping);
        bCell = floor(fuv * 2.0) + vec2(vBase * 3.1, vTint.r * 17.0);`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.18, bWin);`).replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor, 0.35, bWin);`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float lit = step(0.55, hash12(bCell)) * (0.6 + 0.4 * hash12(bCell + 3.0));
        vec3 warm = mix(vec3(1.0, 0.78, 0.48), vec3(0.85, 0.92, 1.0), step(0.75, hash12(bCell + 7.0)));
        totalEmissiveRadiance += warm * uNight * bWin * lit * 1.1;
        // glass reflects the sky, more strongly at grazing angles
        vec3 vdir = normalize(vViewPosition);
        vec3 fn = dot(normal, vdir) < 0.0 ? -normal : normal;
        vec3 rv = inverseTransformDirection(reflect(-vdir, fn), viewMatrix);
        float fres = 0.12 + 0.88 * pow(1.0 - clamp(dot(fn, vdir), 0.0, 1.0), 4.0);
        vec3 skyR = rv.y > 0.0 ? mix(vec3(0.8, 0.86, 0.92), vec3(0.36, 0.56, 0.84), clamp(rv.y * 2.2, 0.0, 1.0)) : vec3(0.16, 0.2, 0.16);
        totalEmissiveRadiance += skyR * fres * bWin * (1.0 - 0.9 * uNight) * 0.6;`)},i}function hf(n,t,e){let i=t.length/3,s=new Float32Array(t.length);for(let g=0;g<t.length;g+=3)s[g]=t[g]*.02+n.cx,s[g+1]=t[g+1]*.02+300,s[g+2]=t[g+2]*.02+n.cz;let r=new Float32Array(i),a=new Float32Array(i),o=new Float32Array(i),l=new Float32Array(i*2),c=new Uint8Array(i*3),f=n.bld.runs,h=[],u=0;for(let g=0;g<f.length;g+=6){let[_,p,m,M,S,v]=f.slice(g,g+6),R=-1/0,E=0,y=0;for(let x=u;x<u+_;x++)R=Math.max(R,s[x*3+1]),E+=s[x*3],y+=s[x*3+2];E=Math.round(E/_),y=Math.round(y/_);for(let x=u;x<u+_;x++)l.set([E,y],x*2);r.fill(p,u,u+_),a.fill(v/10,u,u+_),o.fill(R,u,u+_);for(let x=u;x<u+_;x++)c.set([m,M,S],x*3);h.push({v:u,n:_,st:p,base:v/10,top:R,tint:[m,M,S]}),u+=_}let d=new ce;return d.setAttribute("position",new ve(s,3)),d.setAttribute("aStyle",new ve(r,1)),d.setAttribute("aBase",new ve(a,1)),d.setAttribute("aTop",new ve(o,1)),d.setAttribute("aOrg",new ve(l,2)),d.setAttribute("aTint",new ve(c,3,!0)),d.setIndex(new ve(e,1)),d.computeVertexNormals(),d.computeBoundingSphere(),d.userData.blds=h,d}function uf(n,t,e){let i=$e(77),s=[],r=[],a=[],o=new ee,l=new De,c=new U(0,1,0);for(let d of t){let g=d.attributes.position.array;for(let _ of d.userData.blds){if(_.top-_.base<9||_.st===8)continue;let p=0,m=0,M=0;for(let z=_.v;z<_.v+_.n;z++)g[z*3+1]>_.top-.4&&(m+=g[z*3],M+=g[z*3+2],p++);if(p<3)continue;m/=p,M/=p;let S=0,v=0,R=0;for(let z=_.v;z<_.v+_.n;z++)if(g[z*3+1]>_.top-.4){let K=g[z*3]-m,ot=g[z*3+2]-M;S+=K*K,v+=ot*ot,R+=K*ot}let E=.5*Math.atan2(2*R,S-v),y=Math.cos(E),x=Math.sin(E),N=1/0,b=-1/0,T=1/0,I=-1/0;for(let z=_.v;z<_.v+_.n;z++)if(g[z*3+1]>_.top-.4){let K=g[z*3]-m,ot=g[z*3+2]-M,q=K*y+ot*x,et=-K*x+ot*y;N=Math.min(N,q),b=Math.max(b,q),T=Math.min(T,et),I=Math.max(I,et)}let P=b-N,C=I-T;if(P<9||C<7)continue;let L=(z,K)=>Math.abs(e(z,K)-_.top)<.8,O=(z,K)=>[m+z*y-K*x,M+z*x+K*y],F=(z,K,ot,q)=>{for(let et=0;et<6;et++){let lt=N+K/2+1.2+i()*Math.max(0,P-K-2.4),dt=T+q/2+1.2+i()*Math.max(0,C-q-2.4);if(![[lt,dt],[lt-K/2,dt-q/2],[lt+K/2,dt-q/2],[lt-K/2,dt+q/2],[lt+K/2,dt+q/2]].every(([X,rt])=>L(...O(X,rt))))continue;let[It,Zt]=O(lt,dt);return o.compose(new U(It,_.top,Zt),l.setFromAxisAngle(c,-E),new U(K,ot,q)),z.push(o.clone()),!0}return!1},W=P*C,G=Math.min(3,1+Math.floor(W/900));for(let z=0;z<G;z++)F(s,3+i()*3,2.6+i()*.8,3+i()*2.5);i()<.75&&F(r,2.6+i(),2+i()*.6,2.6+i());let k=Math.min(8,Math.floor(W/160));for(let z=0;z<k;z++)F(a,1.6+i()*.8,1.1,1.1+i()*.5)}}let f=new $t(1,1,1).translate(0,.5,0),h=new he(.5,.5,1,14).translate(0,.5,0),u=(d,g,_)=>{let p=new ke(d,g,Math.max(1,_.length));_.forEach((m,M)=>p.setMatrixAt(M,m)),p.count=_.length,p.castShadow=p.receiveShadow=!0,n.add(p)};return u(f,new Rt({color:13486786,roughness:.9}),s),u(h,new Rt({color:15265007,roughness:.5,metalness:.2}),r),u(f,new Rt({color:9080467,roughness:.6,metalness:.4}),a),s.length+r.length+a.length}var Uy=1.6,Fy={urban:"#aaa69b",wood:"#4a5a2f",scrub:"#6a7543",rock:"#8b867b",sand:"#d2c39c",dirt:"#94795a",cemetery:"#8a9474",lawn:"#6c9441",flowerbed:"#5f7f38",stadium:"#669a43",parking:"#6a6563",plaza:"#ada89c",playground:"#b0553f",track:"#c8504a","pitch:soccer":"#5a9a3c","pitch:athletics":"#c8504a","pitch:basketball":"#bf5443","pitch:tennis":"#3d7a6a","pitch:volleyball":"#a8553f","pitch:badminton":"#3f6f8f","pitch:netball":"#a8553f","pitch:handball":"#3f6f8f","pitch:other":"#669a4c",water:"#2f5a60",pool:"#46b2c8"},df={main:"#4e5257",oneway:"#4e5257",motorway:"#46484c",service:"#55575b",crossing:"#4e5257",paving:"#a0705e",plaza:"#ada89c",cycle:"#7c4a40",path:"#8a7660",steps:"#a9a59c"},Oy={path:.12,plaza:.13,paving:.16,cycle:.17,steps:.18,service:.2,main:.24,oneway:.24,motorway:.26,crossing:.28},ff={paving:1.6,plaza:4,cycle:2,path:2,steps:1,concrete:3};function pf(n){let t=[];for(let e=0;e<n.length;e+=2)t.push([n[e]/10,n[e+1]/10]);return t}function ua(n){let t=1/0,e=1/0,i=-1/0,s=-1/0;for(let[r,a]of n)t=Math.min(t,r),i=Math.max(i,r),e=Math.min(e,a),s=Math.max(s,a);return[t,e,i,s]}function Mh(n,t){let e=[n[0]];for(let i=1;i<n.length;i++){let[s,r]=n[i-1],[a,o]=n[i],l=Math.max(1,Math.ceil(Math.hypot(a-s,o-r)/t));for(let c=1;c<=l;c++)e.push([s+(a-s)*c/l,r+(o-r)*c/l])}return e}function Sh(n,t,e){let i=n.map(([a,o])=>e.terrainAt(a,o));if(!t)return i;let s=n.map(([a,o],l)=>{let c=e.deckAt(a,o);return c>i[l]+1.2?c:NaN});s[0]=isNaN(s[0])?i[0]:s[0],s[s.length-1]=isNaN(s.at(-1))?i.at(-1):s.at(-1);for(let a=1;a<s.length-1;a++){if(!isNaN(s[a]))continue;let o=a;for(;isNaN(s[o]);)o++;for(let l=a;l<o;l++)s[l]=s[a-1]+(s[o]-s[a-1])*(l-a+1)/(o-a+1);a=o}let r=s.slice();for(let a=1;a<s.length-1;a++)r[a]=(s[a-1]+2*s[a]+s[a+1])/4;return r}var Ui=class{constructor(){this.pos=[],this.uv=[],this.idx=[]}get n(){return this.pos.length/3}quad(t,e,i,s){this.idx.push(t,i,e,e,i,s)}box(t,e,i,s,r,a,o=0){let l=Math.cos(o),c=Math.sin(o),f=(u,d,g)=>[t+u*l+g*c,e+d,i-u*c+g*l],h=[[[-1,-1,1],[1,-1,1],[-1,1,1],[1,1,1]],[[1,-1,-1],[-1,-1,-1],[1,1,-1],[-1,1,-1]],[[-1,-1,-1],[-1,-1,1],[-1,1,-1],[-1,1,1]],[[1,-1,1],[1,-1,-1],[1,1,1],[1,1,-1]],[[-1,1,1],[1,1,1],[-1,1,-1],[1,1,-1]]];for(let u of h){let d=this.n;for(let[g,_,p]of u)this.pos.push(...f(g*s/2,_>0?r:0,p*a/2)),this.uv.push((g+1)/2,(_+1)/2*r/3);this.quad(d,d+1,d+2,d+3)}}mesh(t,{shadow:e=!0}={}){if(!this.idx.length)return null;let i=new ce;i.setAttribute("position",new Bt(this.pos,3)),i.setAttribute("uv",new Bt(this.uv,2)),i.setIndex(this.n>65535?new Ji(this.idx,1):new Zi(this.idx,1)),i.computeVertexNormals();let s=new Ht(i,t);return s.receiveShadow=!0,s.castShadow=e,s}};function By(n){return n.map((t,e)=>{let i=n[Math.max(0,e-1)],s=n[Math.min(n.length-1,e+1)],r=s[0]-i[0],a=s[1]-i[1],o=Math.hypot(r,a)||1;return[-a/o,r/o]})}function Rl(n,t,e,i,s,r,a,{cols:o=1,uMeters:l=!1,tile:c=1,vTile:f=12,world:h,follow:u=!0}={}){let d=n.n,g=0;for(let p=0;p<t.length;p++){p&&(g+=Math.hypot(t[p][0]-t[p-1][0],t[p][1]-t[p-1][1]));for(let m=0;m<=o;m++){let M=s+(r-s)*m/o,S=t[p][0]+e[p][0]*M,v=t[p][1]+e[p][1]*M,R=(u?Math.max(h.terrainAt(S,v),i[p]-.6):i[p])+a;n.pos.push(S,R,v),n.uv.push(l?M/c:m/o,g/(l?c:f))}}let _=o+1;for(let p=0;p<t.length-1;p++)for(let m=0;m<o;m++){let M=d+p*_+m;n.quad(M,M+_,M+1,M+_+1)}}function mf(n,t,e,i,s,r,a){let o=n.n,l=0;for(let c=0;c<t.length;c++){c&&(l+=Math.hypot(t[c][0]-t[c-1][0],t[c][1]-t[c-1][1]));let f=t[c][0]+e[c][0]*s,h=t[c][1]+e[c][1]*s;n.pos.push(f,i[c]+r,h,f,i[c]+a,h),n.uv.push(l/3,0,l/3,(a-r)/3)}for(let c=0;c<t.length-1;c++){let f=o+c*2;n.quad(f,f+2,f+1,f+3)}}function Fi(n){let t=0,e=0;for(let f=1;f<n.length;f++){let h=n[f][0]-n[f-1][0],u=n[f][1]-n[f-1][1],d=Math.hypot(h,u);d>t&&(t=d,e=Math.atan2(u,h))}let i=Math.cos(-e),s=Math.sin(-e),r=n.map(([f,h])=>[f*i-h*s,f*s+h*i]),[a,o,l,c]=ua(r);return{ang:e,x0:a,z0:o,x1:l,z1:c}}function vh(n,t,e,i,s,r){let a=()=>{n.beginPath(),e.forEach(([d,g],_)=>{let[p,m]=s(d,g);_?n.lineTo(p,m):n.moveTo(p,m)}),n.closePath()};if(a(),n.fillStyle=Fy[t],n.fill(),!(t.startsWith("pitch")||t==="track"||t==="parking"||t==="lawn"||t==="plaza"||t==="pool")){if(t==="flowerbed"){n.save(),a(),n.clip();let[d,g,_,p]=ua(e.map(([m,M])=>s(m,M)));for(let m=0;m<(_-d)*(p-g)/12;m++)n.fillStyle=["#d9475b","#f2c14e","#e88bbd","#ffffff"][r()*4|0],n.fillRect(d+r()*(_-d),g+r()*(p-g),2,2);n.restore()}return}let l=Fi(e);n.save(),a(),n.clip();let[c,f]=s(0,0);n.translate(c,f),n.rotate(l.ang),n.scale(i,i);let h=l.x1-l.x0,u=l.z1-l.z0;if(n.lineWidth=.24,n.strokeStyle="rgba(255,255,255,.9)",t==="pitch:soccer"||t==="pitch:other"&&h*u>900)for(let d=0,g=l.x0;g<l.x1;g+=5.5,d++)n.fillStyle=d%2?"rgba(255,255,230,.1)":"rgba(0,30,0,.07)",n.fillRect(g,l.z0,5.5,u);if(t==="pitch:other"&&h*u<=900&&(n.fillStyle="#bf5443",n.fillRect(l.x0,l.z0,h,u),n.fillStyle="#3f8a68",n.fillRect(l.x0+1.2,l.z0+1.2,h-2*1.2,u-2*1.2)),t==="pitch:basketball"){let d=Math.min(1.5,Math.min(h,u)*.06);n.fillStyle="#3b6fb6",n.fillRect(l.x0+d,l.z0+d,h-2*d,u-2*d),n.fillStyle="rgba(255,255,255,.08)";let g=(l.x0+l.x1)/2,_=(l.z0+l.z1)/2;for(let p of[1,-1]){let m=p>0?l.x0+d:l.x1-d;n.fillRect(p>0?m:m-5.8,_-2.45,5.8,4.9)}}if(t==="lawn"){n.fillStyle="rgba(255,255,255,.06)";for(let d=l.x0;d<l.x1;d+=6)n.fillRect(d,l.z0,3,u)}else if(t==="plaza"){n.strokeStyle="rgba(90,85,78,.35)",n.lineWidth=.06;for(let d=Math.floor(l.x0);d<l.x1;d+=2)n.beginPath(),n.moveTo(d,l.z0),n.lineTo(d,l.z1),n.stroke();for(let d=Math.floor(l.z0);d<l.z1;d+=2)n.beginPath(),n.moveTo(l.x0,d),n.lineTo(l.x1,d),n.stroke()}else if(t==="parking"){n.strokeStyle="rgba(240,240,236,.85)";for(let d=l.x0+1;d<l.x1;d+=2.5)n.beginPath(),n.moveTo(d,l.z0+.5),n.lineTo(d,l.z0+5.5),n.moveTo(d,l.z1-.5),n.lineTo(d,l.z1-5.5),n.stroke()}else if(t==="pool"){n.strokeStyle="#f4f4f0",n.lineWidth=.8,n.strokeRect(l.x0,l.z0,h,u),n.strokeStyle="rgba(20,60,120,.5)",n.lineWidth=.2;for(let d=l.z0+2.5;d<l.z1-1;d+=2.5)n.beginPath(),n.moveTo(l.x0+1,d),n.lineTo(l.x1-1,d),n.stroke()}else if(t==="track"||t==="pitch:athletics"){let d=(l.x0+l.x1)/2,g=(l.z0+l.z1)/2;n.strokeStyle="rgba(255,255,255,.55)";for(let p=0;p<7;p++){let m=.6+p*1.22,M=Math.max(1,u/2-m);n.beginPath(),n.moveTo(l.x0+u/2,g-M),n.lineTo(l.x1-u/2,g-M),n.arc(l.x1-u/2,g,M,-Math.PI/2,Math.PI/2),n.lineTo(l.x0+u/2,g+M),n.arc(l.x0+u/2,g,M,Math.PI/2,Math.PI*1.5),n.stroke()}n.fillStyle="#5c9a40";let _=u/2-9.2;_>5&&n.fillRect(l.x0+u/2,g-_,h-u,_*2)}else{let d=Math.min(1.5,Math.min(h,u)*.06);n.strokeRect(l.x0+d,l.z0+d,h-2*d,u-2*d);let g=(l.x0+l.x1)/2,_=(l.z0+l.z1)/2;if(n.beginPath(),n.moveTo(g,l.z0+d),n.lineTo(g,l.z1-d),n.stroke(),t==="pitch:soccer"){n.beginPath(),n.arc(g,_,Math.min(9.15,u/5),0,Math.PI*2),n.stroke();for(let p of[1,-1]){let m=p>0?l.x0+d:l.x1-d;n.strokeRect(p>0?m:m-16.5,_-20,16.5,40)}}else if(t==="pitch:basketball"){n.beginPath(),n.arc(g,_,1.8,0,Math.PI*2),n.stroke();for(let p of[1,-1]){let m=p>0?l.x0+d:l.x1-d;n.beginPath(),n.arc(m,_,6.75,-Math.PI/2,Math.PI/2,p<0),n.stroke(),n.strokeRect(p>0?m:m-5.8,_-2.45,5.8,4.9)}}else t==="pitch:tennis"&&(n.beginPath(),n.moveTo(l.x0+d,_),n.lineTo(l.x1-d,_),n.stroke())}n.restore()}function gf(n,t,e,i){let s=Uy,r=Math.round(750*s),a=Math.round(600*s),[o,l]=ge(r,a),c=$e(n.name.length*977+n.x0),f=(_,p)=>[(_-n.x0)*s,(p-n.z0)*s];l.fillStyle="#55653a",l.fillRect(0,0,r,a),pi(l,r,a,900,["#4b5b31","#61723e","#596a37","#6b7a45","#485629","#73784a"],4,34,.35,c);let h=[n.x0-5,n.z0-5,n.x0+755,n.z0+605],u=_=>_[0]<h[2]&&_[2]>h[0]&&_[1]<h[3]&&_[3]>h[1],d=[];for(let _ of e.areas)u(_.bb)&&((_.k==="water"||_.k==="pool")&&d.push(_),vh(l,_.k,_.pts,s,f,c));{let _=i,p=Math.floor((n.x0-_.x0)/_.cell),m=Math.floor((n.z0-_.z0)/_.cell),M=Math.ceil(750/_.cell),S=Math.ceil(600/_.cell),[v,R]=ge(M,S),E=R.createImageData(M,S);for(let N=0;N<S;N++)for(let b=0;b<M;b++){let T=p+b,I=m+N;T>=0&&I>=0&&T<_.nx&&I<_.nz&&_.h[I*_.nx+T]>0&&(E.data[(N*M+b)*4+3]=255)}R.putImageData(E,0,0);let[y,x]=ge(M,S);for(let[N,b]of[[0,0],[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1],[2,0],[-2,0],[0,2],[0,-2]])x.drawImage(v,N,b);x.globalCompositeOperation="source-in",x.fillStyle="#b9b4a9",x.fillRect(0,0,M,S),l.imageSmoothingEnabled=!0,l.drawImage(y,0,0,M*_.cell*s,S*_.cell*s)}l.lineCap="round",l.lineJoin="round";for(let _ of[0,1])for(let p of e.roads)p.bridge||!u(p.bb)||_===0&&!p.sidewalk||(l.strokeStyle=_===0?df.paving:df[p.mat]||"#666",l.lineWidth=(p.w+(_===0?4.4:.8))*s,l.beginPath(),p.pts.forEach(([m,M],S)=>{let[v,R]=f(m,M);S?l.lineTo(v,R):l.moveTo(v,R)}),l.stroke());for(let _ of d)vh(l,_.k,_.pts,s,f,c);let g=Ue(o,{repeat:!1,aniso:e.maxAniso});return g.wrapS=g.wrapT=Sn,{tex:g,canvas:o}}var zy=["track","pitch:other","pitch:soccer","pitch:athletics","pitch:basketball","pitch:tennis","pitch:volleyball","pitch:badminton","pitch:netball","pitch:handball"];function xf(n,t,e){let i=0;for(let s of n.areas){let r=zy.indexOf(s.k);if(r<0||e&&!s.pts.some(([P,C])=>Ks(P,C,e)))continue;let a=Fi(s.pts),o=Math.cos(-a.ang),l=Math.sin(-a.ang),c=s.pts.map(([P,C])=>[P*o-C*l,P*l+C*o]),[f,h,u,d]=ua(c).map((P,C)=>P+(C<2?-1:1)),g=u-f,_=d-h;if(g*_<60||g*_>4e4)continue;let p=Math.min(10,Math.sqrt(16e5/(g*_))),[m,M]=ge(Math.ceil(g*p),Math.ceil(_*p));vh(M,s.k,c,p,(P,C)=>[(P-f)*p,(C-h)*p],$e(i+3));let S=Ue(m,{repeat:!1,aniso:n.maxAniso});S.wrapS=S.wrapT=Sn;let v=Math.max(1,Math.ceil(g/3)),R=Math.max(1,Math.ceil(_/3)),E=[],y=[],x=[],N=Math.cos(a.ang),b=Math.sin(a.ang);for(let P=0;P<=R;P++)for(let C=0;C<=v;C++){let L=f+g*C/v,O=h+_*P/R,F=L*N-O*b,W=L*b+O*N;E.push(F,n.terrainAt(F,W)+.05+r*.012,W),y.push(C/v,1-P/R)}for(let P=0;P<R;P++)for(let C=0;C<v;C++){let L=P*(v+1)+C;x.push(L,L+v+1,L+1,L+1,L+v+1,L+v+2)}let T=new ce;T.setAttribute("position",new Bt(E,3)),T.setAttribute("uv",new Bt(y,2)),T.setIndex(x),T.computeVertexNormals();let I=new Ht(T,new Rt({map:S,roughness:.9,alphaTest:.5,polygonOffset:!0,polygonOffsetFactor:-1-r,polygonOffsetUnits:-1}));I.receiveShadow=!0,t.add(I),i++}return i}var Hy=Tl();function _f(n){let t=new Rt({map:n,roughness:.95});return t.onBeforeCompile=e=>{e.uniforms.uDetail={value:Hy},e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vWP = (modelMatrix * vec4(transformed, 1.0)).xyz; vWN = normalize(mat3(modelMatrix) * objectNormal);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWP; varying vec3 vWN; uniform sampler2D uDetail;`).replace("#include <map_fragment>",`#include <map_fragment>
        float d1 = texture2D(uDetail, vWP.xz / 7.0).r;
        float d2 = texture2D(uDetail, vWP.xz / 43.0 + 0.37).r;
        diffuseColor.rgb *= (0.8 + 0.4 * d1) * (0.88 + 0.24 * d2);
        float slope = 1.0 - normalize(vWN).y;
        float patchy = texture2D(uDetail, vWP.xz / 260.0).r;
        float chunam = smoothstep(0.45, 0.55, slope) * smoothstep(0.58, 0.63, patchy);
        vec2 gp = fract(vec2(vWP.x + vWP.z, vWP.y) / 1.7) - 0.5;
        float hole = 1.0 - smoothstep(0.05, 0.08, length(gp));
        vec3 cc = vec3(0.5, 0.49, 0.44) * (0.85 + 0.25 * d1) * (1.0 - 0.6 * hole);
        diffuseColor.rgb = mix(diffuseColor.rgb, cc, chunam);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.43, 0.39, 0.3) * (0.8 + 0.4 * d1), smoothstep(0.5, 0.75, slope) * (1.0 - chunam) * 0.65);`)},t}var bh=of();bh.repeat.set(.05,.05);function Cl(n,{opacity:t=1}={}){return new Rt({color:n,roughness:.12,metalness:.05,normalMap:bh,normalScale:new Vt(.35,.35),transparent:t<1,opacity:t,side:Se})}function yf(n){bh.offset.set(n*.004,n*.0027)}function ky(n,t){let e=Cl(3497822),i=Cl(4175052);for(let s of n.areas){if(s.k!=="water"&&s.k!=="pool")continue;let r=s.pts.map(([_,p])=>new Vt(_,p));if(r.length<3)continue;let a=kr.triangulateShape(r,[]),o=s.pts.map(([_,p])=>n.terrainAt(_,p)),[l,c]=[(s.bb[0]+s.bb[2])/2,(s.bb[1]+s.bb[3])/2],f=s.k==="pool"?Math.max(...o)+.12:Math.min(...o)+.25,h=n.roofAt(l,c);if(s.k==="pool"&&h>n.terrainAt(l,c)+2&&(f=h+.1),f<.4)continue;let u=new Float32Array(r.length*3);r.forEach((_,p)=>u.set([_.x,f,_.y],p*3));let d=new ce;d.setAttribute("position",new ve(u,3)),d.setAttribute("uv",new ve(new Float32Array(r.flatMap(_=>[_.x,_.y])),2)),d.setIndex(a.flat()),d.computeVertexNormals();let g=new Ht(d,s.k==="pool"?i:e);g.receiveShadow=!0,t.add(g)}}function vf(n,t){let e=af();for(let[E,y]of Object.entries(e))y.anisotropy=n.maxAniso;let i={},s=(E,y={})=>i[E]=new Rt({map:e[E],roughness:.92,...y});["main","oneway","service","motorway","crossing","paving","plaza","cycle","path","steps"].forEach(E=>s(E)),s("concrete",{side:Se,roughness:.85});let r=Object.fromEntries(Object.keys(i).map(E=>[E,new Ui])),a=new Ui,o=[],l=0;for(let E of n.roads){let y=E.w>5?2.5:2,x=Mh(E.pts,y);if(x.length<2)continue;let N=By(x),b=Sh(x,E.bridge,n),T=E.bridge?.06:Oy[E.mat]??.2,I=!E.bridge,P=ff[E.mat]!==void 0,C=Math.max(1,Math.ceil(E.w/3));Rl(r[E.mat]||r.service,x,N,b,-E.w/2,E.w/2,T,{cols:C,uMeters:P,tile:ff[E.mat],world:n,follow:I});let L=2;for(let[O,F]of[[4,-1],[8,1]]){if(!(E.flags&O))continue;let W=F*(E.w/2),G=F*(E.w/2+L);Rl(r.paving,x,N,b,Math.min(W,G),Math.max(W,G),T+.14,{cols:1,uMeters:!0,tile:1.6,world:n,follow:I}),mf(r.concrete,x,N,b.map((k,z)=>I?Math.max(n.terrainAt(x[z][0]+N[z][0]*W,x[z][1]+N[z][1]*W),k-.6):k),W,T-.05,T+.15)}if(E.bridge){l+=x.length*y;let O=E.w/2+(E.flags&12?L:0);Rl(r.concrete,x,N,b,-O-.3,O+.3,-.9,{cols:1,uMeters:!0,tile:3,world:n,follow:!1});for(let F of[-O-.3,O+.3])mf(r.concrete,x,N,b,F,-.9,1.1);for(let F=0;F<x.length;F+=Math.round(22/y)){let W=n.terrainAt(x[F][0],x[F][1]),G=b[F]-.9-W;G>2.5&&r.concrete.box(x[F][0],W,x[F][1],Math.min(E.w,2.2),G,1.4,Math.atan2(N[F][0],N[F][1]))}}if(E.flags&2){let F=E.w/2+.5;Rl(a,x,N,b,-F,F,2.9,{cols:1,uMeters:!0,tile:3,world:n,follow:!1});for(let W=0;W<x.length;W+=3)for(let G of[-F+.2,F-.2]){let k=x[W][0]+N[W][0]*G,z=x[W][1]+N[W][1]*G;a.box(k,b[W],z,.16,2.9,.16)}}if((E.mat==="main"||E.mat==="oneway"||E.mat==="motorway")&&!E.bridge){let O=(E.pts[0][0]*7+E.pts[0][1]*3)%30;for(let F=1;F<x.length;F++){if(O+=Math.hypot(x[F][0]-x[F-1][0],x[F][1]-x[F-1][1]),O<32)continue;O=0;let W=o.length%2?1:-1,G=W*(E.w/2+(E.flags&12?1.6:.6)),k=x[F][0]+N[F][0]*G,z=x[F][1]+N[F][1]*G;o.push([k,n.terrainAt(k,z),z,Math.atan2(-N[F][0]*W,-N[F][1]*W)])}}}for(let[E,y]of Object.entries(r)){let x=y.mesh(i[E],{shadow:E==="concrete"});x&&t.add(x)}let c=a.mesh(new Rt({color:14211798,roughness:.6,metalness:.2,side:Se}));c&&t.add(c),ky(n,t);let f=new he(.07,.11,8,6).translate(0,4,0),h=new $t(.08,.08,1.6).translate(0,7.9,.75),u=new $t(.35,.14,.6).translate(0,7.85,1.5),d=new Rt({color:7041141,metalness:.6,roughness:.4}),g=new Rt({color:14540253,emissive:16767392,emissiveIntensity:0}),_=new ke(f,d,o.length),p=new ke(h,d,o.length),m=new ke(u,g,o.length),M=new ee,S=new De,v=new U(1,1,1),R=new U(0,1,0);return o.forEach(([E,y,x,N],b)=>{M.compose(new U(E,y,x),S.setFromAxisAngle(R,N),v),_.setMatrixAt(b,M),p.setMatrixAt(b,M),m.setMatrixAt(b,M)}),_.castShadow=!0,t.add(_,p,m),{lamps:o.length,bridgeLen:l,setNight(E){g.emissiveIntensity=E?3:0}}}function Ks(n,t,e){let i=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[a,o]=e[s],[l,c]=e[r];o>t!=c>t&&n<(l-a)*(t-o)/(c-o)+a&&(i=!i)}return i}function Mf(n){let t=n.roadMats,e=n.roads.map(([s,r,a,o,l,c])=>{let f=pf(c),h=t[s]||"service",u=r/10;return h==="oneway"&&n.campus&&f.some(([d,g])=>Ks(d,g,n.campus))&&(h="main",u=Math.max(u,6.5)),{mat:h,w:u,flags:a,lanes:o,layer:l,bridge:!!(a&1),sidewalk:!!(a&12),pts:f,bb:ua(f).map((d,g)=>d+(g<2?-10:10))}}),i=n.areas.map(([s,r])=>{let a=pf(r);return{k:s,pts:a,bb:ua(a)}});return{roads:e,areas:i}}var cs=200,Il=[1100,900,700,220,400],Sf=[[.42,.62,.26],[.36,.56,.26],[.28,.45,.27],[.52,.66,.3],[.42,.6,.28]],bf=[[.86,.5,.7],[.9,.42,.28],[.92,.78,.34]],Gy=[5982780,6969930,5127730,9075302,5982780];function Ef({pos:n,nrm:t,uv:e,col:i,bloom:s,idx:r}){let a=new ce;return a.setAttribute("position",new Bt(n,3)),a.setAttribute("normal",new Bt(t,3)),a.setAttribute("uv",new Bt(e,2)),a.setAttribute("color",new Bt(i,3)),a.setAttribute("aBloom",new Bt(s,1)),a.setIndex(r),a.computeBoundingSphere(),a}var wf=()=>({pos:[],nrm:[],uv:[],col:[],bloom:[],idx:[]});function Pl(n,t,e,i,s,r,a,o=[0,0,1,1]){let l=n.pos.length/3,c=[[-1,-1],[1,-1],[-1,1],[1,1]];for(let[f,h]of c)n.pos.push(t[0]+e[0]*f+i[0]*h,t[1]+e[1]*f+i[1]*h,t[2]+e[2]*f+i[2]*h),n.nrm.push(...s),n.uv.push(f<0?o[0]:o[2],h<0?o[1]:o[3]),n.col.push(r,r,r),n.bloom.push(a);n.idx.push(l,l+1,l+2,l+1,l+3,l+2)}function Eh(n,t,{n:e,c:i,r:s,size:r,bloomFrac:a=0,flat:o=0}){for(let l=0;l<e;l++){let c=t()*2-1,f=t()*Math.PI*2,h=.55+.45*Math.cbrt(t()),u=Math.sqrt(1-c*c),d=[u*Math.cos(f),c*(1-o),u*Math.sin(f)],g=[i[0]+d[0]*s[0]*h,i[1]+d[1]*s[1]*h,i[2]+d[2]*s[2]*h],_=new De().setFromEuler(new zn(t()*Math.PI,t()*Math.PI,t()*Math.PI)),p=r*(.75+t()*.5),m=new U(p,0,0).applyQuaternion(_),M=new U(0,p,0).applyQuaternion(_),S=new U(d[0]/s[0],d[1]/s[1]+.35,d[2]/s[2]).normalize(),v=.55+.25*h+.2*(d[1]*.5+.5);Pl(n,g,m.toArray(),M.toArray(),S.toArray(),v,!a||t()<a?1:0)}}function da(n,t,{h:e,r0:i,r1:s,branches:r=0,bh:a=.6,lean:o=0}){let c=(h,u,d,g)=>{let _=new U().subVectors(u,h),p=_.length(),m=new De().setFromUnitVectors(new U(0,1,0),_.normalize()),M=n.pos.length/3;for(let S=0;S<2;S++)for(let v=0;v<=6;v++){let R=v/6*Math.PI*2,E=S?g:d,y=new U(Math.cos(R),0,Math.sin(R)).applyQuaternion(m),x=new U(Math.cos(R)*E,S*p,Math.sin(R)*E).applyQuaternion(m).add(h);n.pos.push(x.x,x.y,x.z),n.nrm.push(y.x,y.y,y.z),n.uv.push(v/6,S*p),n.col.push(1,1,1),n.bloom.push(1)}for(let S=0;S<6;S++){let v=M+S,R=M+6+1+S;n.idx.push(v,R,v+1,v+1,R,R+1)}},f=new U(o,e,o*.3);c(new U(0,-.3,0),f,i,s);for(let h=0;h<r;h++){let u=h/r*Math.PI*2+t(),d=new U(o*a,e*a,o*.3*a),g=d.clone().add(new U(Math.cos(u)*e*.45,e*.45,Math.sin(u)*e*.45));c(d,g,s*.8,s*.3)}}function Vy(n){let t=$e(100+n),e=wf(),i=wf();switch(n){case 0:da(i,t,{h:3.4,r0:.28,r1:.18,branches:3}),Eh(e,t,{n:34,c:[0,5.6,0],r:[3.5,2.6,3.5],size:1.45});break;case 1:da(i,t,{h:5,r0:.26,r1:.15,branches:3,bh:.7}),Eh(e,t,{n:34,c:[0,7.6,0],r:[2.5,3.8,2.5],size:1.35});break;case 2:{da(i,t,{h:9,r0:.25,r1:.06});for(let s=0;s<6;s++){let r=2.4+s*1.25,a=3*(1-s/6.6);for(let o=0;o<7;o++){let l=o/7*Math.PI*2+s*.6,c=[Math.cos(l),0,Math.sin(l)],f=[c[0]*a*.55,r,c[2]*a*.55],h=[c[0]*a*.6,-.45,c[2]*a*.6],u=[-c[2]*.9,0,c[0]*.9];Pl(e,f,h,u,[c[0]*.6,.8,c[2]*.6],.6+.4*(s/6),1)}}break}case 3:{da(i,t,{h:7.5,r0:.22,r1:.17,lean:.4});let r=[.4,7.5,.12];for(let a=0;a<10;a++){let o=a/10*Math.PI*2+t()*.3,l=3.4+t()*.8,c=[Math.cos(o),0,Math.sin(o)],f=[-c[2]*.9,0,c[0]*.9],h=[r[0]+c[0]*l*.5,r[1]+.8,r[2]+c[2]*l*.5],u=[r[0]+c[0]*l,r[1]-.9-t()*.6,r[2]+c[2]*l],d=(p,m)=>[(p[0]+m[0])/2,(p[1]+m[1])/2,(p[2]+m[2])/2],g=(p,m)=>[(m[0]-p[0])/2,(m[1]-p[1])/2,(m[2]-p[2])/2],_=[c[0]*.3,.95,c[2]*.3];Pl(e,d(r,h),f,g(r,h),_,.85,1,[0,0,1,.5]),Pl(e,d(h,u),f,g(h,u),_,1,1,[0,.5,1,1])}break}case 4:da(i,t,{h:3,r0:.25,r1:.16,branches:4,bh:.75}),Eh(e,t,{n:38,c:[0,5,0],r:[4,2.2,4],size:1.4,bloomFrac:.55,flat:.15});break}return{leaves:Ef(e),trunk:Ef(i)}}function Wy(n){let t;n===2?t=new Yn(2.8,9,5,1,!0).translate(0,4.8,0):n===3?t=new Gr(3,0).scale(1,.4,1).translate(0,7.5,0):n===1?t=new es(1,0).scale(2.6,4.4,2.6).translate(0,6.8,0):n===4?t=new es(1,0).scale(4,2.8,4).translate(0,4.6,0):t=new es(1,0).scale(3.5,3.2,3.5).translate(0,5,0),t=t.index?t.toNonIndexed():t;let e=t.attributes.position.count,i=new Float32Array(e*3);for(let s=0;s<e;s++){let r=t.attributes.position.getY(s),a=.7+.3*Math.min(1,Math.max(0,(r-2)/7));i.set([a,a,a],s*3)}return t.setAttribute("color",new ve(i,3)),t.deleteAttribute("uv"),t.computeVertexNormals(),t}var Tf={uTime:{value:0}};function Xy(n,t){let e=new Rt({map:n,alphaTest:.45,side:Se,vertexColors:!0,roughness:.85});return e.onBeforeCompile=i=>{i.uniforms.uTime=Tf.uTime,i.uniforms.uGreen={value:new zt(...t)},i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform vec3 uGreen; attribute float aBloom;`).replace("#include <color_vertex>",`#include <color_vertex>
vColor.rgb = mix(uGreen * color.rgb, vColor.rgb, aBloom);`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vec3 ip = vec3(instanceMatrix[3]);
        float ph = ip.x * 0.37 + ip.z * 0.23;
        float sway = sin(uTime * 1.6 + ph) * 0.06 + sin(uTime * 3.7 + ph * 2.1 + position.x) * 0.025;
        transformed.x += sway * position.y * 0.18;
        transformed.z += sway * position.y * 0.12;`)},e}function qy(n){let t=new Rt({vertexColors:!0,roughness:1,flatShading:!0});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
uniform vec3 uCenter; uniform float uNear;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        if (distance(vec3(instanceMatrix[3]), uCenter) < uNear) transformed *= 0.0;`)},t}async function Af(n,t,e){let i=new DataView(t.buffer,t.byteOffset,t.byteLength),s=new Float32Array(e),r=new Float32Array(e),a=new Float32Array(e),o=new Float32Array(e),l=new Float32Array(e),c=new Uint8Array(e),f=new Float32Array(e*3),h=$e(5);for(let L=0;L<e;L++){let O=L*10;s[L]=i.getInt16(O,!0)/10,a[L]=i.getInt16(O+2,!0)/10,r[L]=i.getUint16(O+4,!0)/100,o[L]=t[O+6]/100*1.1;let F=t[O+7]/255;c[L]=Math.min(4,t[O+8]),l[L]=h()*Math.PI*2;let W=c[L],G;if(W===4&&h()<.45)G=bf[h()*bf.length|0];else{let k=Sf[W],z=.82+F*.3+h()*.12;G=[k[0]*z*(.9+h()*.2),k[1]*z,k[2]*z*(.9+h()*.2)]}f.set(G,L*3)}let u=50,d=1/0,g=1/0,_=-1/0,p=-1/0;for(let L=0;L<e;L++)d=Math.min(d,s[L]),g=Math.min(g,a[L]),_=Math.max(_,s[L]),p=Math.max(p,a[L]);let m=Math.ceil((_-d)/u)+1,M=Math.ceil((p-g)/u)+1,S=new Uint32Array(m*M+1),v=L=>Math.floor((a[L]-g)/u)*m+Math.floor((s[L]-d)/u);for(let L=0;L<e;L++)S[v(L)+1]++;for(let L=1;L<S.length;L++)S[L]+=S[L-1];let R=new Uint32Array(e),E=S.slice();for(let L=0;L<e;L++)R[E[v(L)]++]=L;let y=(L,O,F)=>{let W=Math.cos(l[F])*o[F],G=Math.sin(l[F])*o[F],k=O*16;L[k]=W,L[k+1]=0,L[k+2]=-G,L[k+3]=0,L[k+4]=0,L[k+5]=o[F],L[k+6]=0,L[k+7]=0,L[k+8]=G,L[k+9]=0,L[k+10]=W,L[k+11]=0,L[k+12]=s[F],L[k+13]=r[F],L[k+14]=a[F],L[k+15]=1},x=Al("broad"),N=Al("needle"),b=Al("frond"),T=[];for(let L=0;L<5;L++){let O=[];for(let q=0;q<e;q++)c[q]===L&&O.push(q);let F={uCenter:{value:new U(1e9,0,0)},uNear:{value:0}},W=new ke(Wy(L),qy(F),Math.max(1,O.length));O.forEach((q,et)=>{y(W.instanceMatrix.array,et,q),W.setColorAt(et,new zt(f[q*3],f[q*3+1],f[q*3+2]))}),W.count=O.length,W.frustumCulled=!1,W.receiveShadow=!0,n.add(W);let G=Vy(L),k=L===2?N:L===3?b:x,z=Xy(k,Sf[L]),K=new ke(G.leaves,z,Il[L]);K.customDepthMaterial=new Vs({depthPacking:Wc,map:k,alphaTest:.45}),K.castShadow=!0,K.receiveShadow=!0,K.frustumCulled=!1,K.count=0,K.instanceMatrix.setUsage(os),K.setColorAt(0,new zt(1,1,1));let ot=new ke(G.trunk,new Rt({color:Gy[L],roughness:.95}),Il[L]);ot.castShadow=!0,ot.frustumCulled=!1,ot.count=0,ot.instanceMatrix.setUsage(os),n.add(K,ot),T.push({farMesh:W,leaves:K,trunk:ot,uniforms:F,cand:[]})}let I=0,P=new U;function C(L){P.copy(L);for(let z of T)z.cand.length=0;let O=Math.max(0,Math.floor((L.x-cs-d)/u)),F=Math.min(m-1,Math.floor((L.x+cs-d)/u)),W=Math.max(0,Math.floor((L.z-cs-g)/u)),G=Math.min(M-1,Math.floor((L.z+cs-g)/u)),k=cs*cs;for(let z=W;z<=G;z++)for(let K=O;K<=F;K++){let ot=z*m+K;for(let q=S[ot];q<S[ot+1];q++){let et=R[q],lt=s[et]-L.x,dt=r[et]+5-L.y,ct=a[et]-L.z,It=lt*lt+dt*dt+ct*ct;It<k&&T[c[et]].cand.push(It,et)}}T.forEach((z,K)=>{let ot=[];for(let dt=0;dt<z.cand.length;dt+=2)ot.push([z.cand[dt],z.cand[dt+1]]);let q=cs;ot.length>Il[K]&&(ot.sort((dt,ct)=>dt[0]-ct[0]),ot=ot.slice(0,Il[K]),q=Math.sqrt(ot.at(-1)[0]));let et=z.leaves.instanceMatrix.array,lt=z.trunk.instanceMatrix.array;ot.forEach(([,dt],ct)=>{y(et,ct,dt),z.leaves.instanceColor.array.set([f[dt*3],f[dt*3+1],f[dt*3+2]],ct*3)}),lt.set(et.subarray(0,ot.length*16)),z.leaves.count=z.trunk.count=ot.length,z.leaves.instanceMatrix.needsUpdate=z.trunk.instanceMatrix.needsUpdate=!0,z.leaves.instanceColor.needsUpdate=!0,z.uniforms.uCenter.value.set(L.x,L.y-5,L.z),z.uniforms.uNear.value=ot.length?q+.01:0})}return{n:e,counts:T.map(L=>L.farMesh.count),update(L,O,F){Tf.uTime.value=F,I-=L,!(I>0&&P.distanceToSquared(O)<400)&&(I=.3,C(O))}}}var Rf=["#f4f4f2","#f4f4f2","#1d1f24","#26324d","#7a7f87","#d8cdb6","#6b2d82","#5b2a86","#b8332f","#8fb4d9","#59653d","#e6a9b8","#f2d24b","#3d6d8f"],Cf=["#2f4466","#3a5378","#1c1d21","#1c1d21","#d1c2a2","#6d7075","#2a2a2e","#8a6f50"],If=["#141110","#1d1612","#2b1f17","#4a3424"],Pf=["#e8c4a2","#dcb38f","#cfa27c","#f0d0b4"],Lf=["#1b1c20","#2a3346","#5a2a2a","#3e4a33","#6b6f78"];function Yy(){let n=[],t=[],e=[],i=[],s=[],r=(o,l,c,f,h,u,d,g)=>{let _=new $t(f,h,u).translate(o,l+h/2,c),p=n.length/3;n.push(..._.attributes.position.array),t.push(..._.attributes.normal.array);for(let m=0;m<_.attributes.position.count;m++)e.push(d),i.push(g);s.push(...Array.from(_.index.array,m=>m+p))};for(let[o,l]of[[-1,1],[1,2]])r(o*.1,0,.03,.13,.08,.24,l,4),r(o*.1,.08,0,.14,.8,.16,l,1);r(0,.86,0,.36,.14,.21,0,1),r(0,1,0,.38,.46,.22,0,0);for(let[o,l]of[[-1,3],[1,4]])r(o*.245,1.17,0,.11,.27,.13,l,0),r(o*.245,.82,0,.09,.36,.1,l,2);r(0,1.46,0,.09,.06,.09,0,2),r(0,1.5,0,.2,.23,.22,0,2),r(0,1.66,-.015,.22,.09,.24,0,3),r(0,1.52,-.1,.22,.14,.05,0,3),r(0,.98,-.18,.3,.4,.14,0,5);let a=new ce;return a.setAttribute("position",new Bt(n,3)),a.setAttribute("normal",new Bt(t,3)),a.setAttribute("aPart",new Bt(e,1)),a.setAttribute("aMat",new Bt(i,1)),a.setIndex(s),a}function $y(n){let t=new Rt({roughness:.8});return t.onBeforeCompile=e=>{Object.assign(e.uniforms,n),e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
        attribute float aPart; attribute float aMat;
        attribute vec3 iShirt; attribute vec3 iPants; attribute vec3 iSkin; attribute vec3 iHair; attribute vec3 iBag;
        attribute vec2 iWalk; // phase (radians), stride amplitude
        varying vec3 vCol;
        mat3 rotX(float a) { float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float sw = sin(iWalk.x) * iWalk.y;
        if (aPart > 0.5 && aPart < 2.5) {
          float a = aPart < 1.5 ? sw : -sw;
          transformed = rotX(a * 0.55) * (transformed - vec3(0.0, 0.88, 0.0)) + vec3(0.0, 0.88, 0.0);
        } else if (aPart > 2.5) {
          float a = aPart < 3.5 ? -sw : sw;
          transformed = rotX(a * 0.5) * (transformed - vec3(0.0, 1.42, 0.0)) + vec3(0.0, 1.42, 0.0);
        }
        transformed.y += abs(cos(iWalk.x)) * 0.035 * iWalk.y;
        if (aMat > 4.5 && iBag.r < 0.0) transformed = vec3(0.0, 1.0, 0.0);
        vCol = aMat < 0.5 ? iShirt : aMat < 1.5 ? iPants : aMat < 2.5 ? iSkin : aMat < 3.5 ? iHair : aMat < 4.5 ? vec3(0.08) : abs(iBag);`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vCol;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb *= vCol;`)},t}var hs=n=>new zt(n).convertSRGBToLinear();function Nf(n,t,e,{count:i=1400,athletes:s=[],stops:r=null}={}){let a=t.walk.n,o=t.walk.e,l=[];for(let X=0;X<a.length;X+=2)l.push([a[X]/10,a[X+1]/10]);let c=l.map(()=>[]),f=[];for(let X=0;X<o.length;X+=3){let[rt,ht,pt]=[o[X],o[X+1],o[X+2]],Ct=Math.hypot(l[rt][0]-l[ht][0],l[rt][1]-l[ht][1]);if(Ct<.05)continue;let Mt=f.length;f.push({a:rt,b:ht,f:pt,len:Ct}),c[rt].push(Mt),c[ht].push(Mt)}let h=$e(2024),u=f.reduce((X,rt)=>X+rt.len,0),d=[];f.reduce((X,rt,ht)=>d[ht]=X+rt.len,0);let g=()=>{let X=h()*u,rt=0,ht=d.length-1;for(;rt<ht;){let pt=rt+ht>>1;d[pt]<X?rt=pt+1:ht=pt}return rt},_=[];for(let X of t.bus.routes)for(let rt=2;rt<X.pts.length;rt+=2)_.push([X.pts[rt-2]/10,X.pts[rt-1]/10,X.pts[rt]/10,X.pts[rt+1]/10]);let p=(X,rt)=>{let ht=null,pt=1/0;for(let[Ct,Mt,nt,Wt]of _){let ne=nt-Ct,ie=Wt-Mt,re=ne*ne+ie*ie||1,Pe=Math.max(0,Math.min(1,((X-Ct)*ne+(rt-Mt)*ie)/re)),we=Ct+ne*Pe,V=Mt+ie*Pe,Ce=Math.hypot(X-we,rt-V);Ce<pt&&(pt=Ce,ht=[we,V,Ce])}return ht},m=[];if(r)for(let X of r){let rt=2+Math.floor(h()*(X.n>=2?6:3));for(let ht=0;ht<rt;ht++){let pt=(h()-.5)*X.len*.85,Ct=.5+h()*1.4;m.push([X.x+X.tx*pt+X.nx*Ct,X.z+X.tz*pt+X.nz*Ct,Math.atan2(-X.nx,-X.nz)+(h()-.5)*.8])}}if(!r)for(let X of t.bus.stops){let rt=3+Math.floor(h()*5);for(let ht=0;ht<rt;ht++){let pt=X.x+(h()-.5)*5,Ct=X.z+(h()-.5)*3,Mt=p(pt,Ct),nt=5.2+h()*1.5;if(Mt&&Mt[2]<nt){let Wt=(pt-Mt[0])/(Mt[2]||1),ne=(Ct-Mt[1])/(Mt[2]||1),ie=Mt[2]>.01?Wt:(X.x-Mt[0])/(Math.hypot(X.x-Mt[0],X.z-Mt[1])||1),re=Mt[2]>.01?ne:(X.z-Mt[1])/(Math.hypot(X.x-Mt[0],X.z-Mt[1])||1);pt=Mt[0]+ie*nt,Ct=Mt[1]+re*nt}m.push([pt,Ct])}}let M=i+m.length+s.length,S=Yy(),v=new Zr().copy(S);v.instanceCount=M;let R=(X,rt)=>{let ht=new Ki(new Float32Array(M*rt),rt);return v.setAttribute(X,ht),ht},E=R("iShirt",3),y=R("iPants",3),x=R("iSkin",3),N=R("iHair",3),b=R("iBag",3),T=R("iWalk",2);T.setUsage(os);for(let X=0;X<M;X++){E.setXYZ(X,...hs(Rf[h()*Rf.length|0]).toArray()),y.setXYZ(X,...hs(Cf[h()*Cf.length|0]).toArray()),x.setXYZ(X,...hs(Pf[h()*Pf.length|0]).toArray()),N.setXYZ(X,...hs(If[h()*If.length|0]).toArray());let rt=hs(Lf[h()*Lf.length|0]);b.setXYZ(X,rt.r*(h()<.65?1:-1),rt.g,rt.b)}s.forEach((X,rt)=>{let ht=i+m.length+rt;E.setXYZ(ht,...hs(X.shirt).toArray()),y.setXYZ(ht,...hs(X.pants).toArray()),b.setXYZ(ht,-.1,0,0)});let I=new ke(v,$y({}),M);I.instanceMatrix.setUsage(os),I.frustumCulled=!1,n.add(I);let P=[];for(let X=0;X<i;X++){let rt=g();P.push({e:rt,dir:h()<.5?1:-1,t:h()*f[rt].len,speed:1.05+h()*.5,side:(h()-.5)*1.4,roadSide:h()<.5?-1:1,off:0,yaw:0,phase:h()*6.28,h:.92+h()*.16,pause:0,x:0,y:0,z:0,dodgeX:0,dodgeZ:0})}m.forEach(([X,rt,ht])=>P.push({idle:!0,x:X,z:rt,y:e.terrainAt(X,rt),yaw:ht??h()*6.28,h:.92+h()*.16,phase:0,sway:h()*6})),s.forEach(X=>P.push({pl:X,idle:!0,x:X.x,z:X.z,y:X.y,yaw:0,h:.94+h()*.14}));let C=(X,rt,ht,pt)=>{let Ct=e.terrainAt(rt,ht);if(!(X.f&1))return Ct;let Mt=e.deckAt(rt,ht);if(Mt>Ct+1.2)return Mt;let nt=e.terrainAt(...l[X.a]),Wt=e.terrainAt(...l[X.b]);return Math.max(Ct,nt+(Wt-nt)*pt)},L=[];function O(X,rt){let ht=0;for(let pt of L){let Ct=X-pt.pos.x,Mt=rt-pt.pos.z,nt=Ct*pt.fwd[0]+Mt*pt.fwd[1],Wt=Math.abs(Ct*pt.fwd[1]-Mt*pt.fwd[0]);if(Math.abs(nt)<6.2&&Wt<1.8)return 2;(pt.v>.4||pt.blocked)&&nt>0&&nt<Math.max(22,8+pt.v*3)&&Wt<2.8&&(ht=1)}return ht}function F(X,rt,ht,pt){let[Ct,Mt]=l[pt>0?rt.a:rt.b],[nt,Wt]=l[pt>0?rt.b:rt.a],ne=ht/rt.len,ie=(nt-Ct)/rt.len,re=(Wt-Mt)/rt.len;return[Ct+(nt-Ct)*ne-re*X.off+X.dodgeX,Mt+(Wt-Mt)*ne+ie*X.off+X.dodgeZ,ie,re,ne]}let W=10,G=new Map,k=(X,rt)=>X*100003+rt;function z(){G.clear();for(let X=0;X<P.length;X++){let rt=P[X],ht=k(Math.floor(rt.x/W),Math.floor(rt.z/W)),pt=G.get(ht);pt||G.set(ht,pt=[]),pt.push(X)}}function K(X,rt,ht,pt,Ct,Mt){let nt=X+ht*Mt,Wt=rt+pt*Mt,ne=Math.floor((Math.min(X,nt)-Ct)/W),ie=Math.floor((Math.max(X,nt)+Ct)/W),re=Math.floor((Math.min(rt,Wt)-Ct)/W),Pe=Math.floor((Math.max(rt,Wt)+Ct)/W),we=1/0;for(let V=ne;V<=ie;V++)for(let Ce=re;Ce<=Pe;Ce++){let fe=G.get(k(V,Ce));if(fe)for(let pe of fe){let _t=P[pe];if(_t.idle)continue;let be=_t.x-X,Ft=_t.z-rt,kt=be*ht+Ft*pt;kt<=0||kt>Mt||kt>=we||Math.abs(be*pt-Ft*ht)<Ct&&(we=kt)}}return we}function ot(X,rt,ht){let pt=Math.floor((X-ht)/W),Ct=Math.floor((X+ht)/W),Mt=Math.floor((rt-ht)/W),nt=Math.floor((rt+ht)/W);for(let Wt=pt;Wt<=Ct;Wt++)for(let ne=Mt;ne<=nt;ne++){let ie=G.get(k(Wt,ne));if(ie)for(let re of ie){let Pe=P[re];if(!Pe.idle&&(Pe.x-X)**2+(Pe.z-rt)**2<ht*ht)return!0}}return!1}let q=new ee,et=new De,lt=new U(0,1,0),dt=new U,ct=new U,It=0;function Zt(X,rt,ht=!1,pt=[]){It++;let Ct=T.array;for(let Mt=0;Mt<P.length;Mt++){let nt=P[Mt],Wt=!ht&&!nt.pl&&(nt.x-rt.x)**2+(nt.z-rt.z)**2>500*500;if(Wt&&(It+Mt)%6)continue;let ne=Wt?X*6:X;if(L=pt.filter(ie=>Math.abs(ie.pos.x-nt.x)<40&&Math.abs(ie.pos.z-nt.z)<40),nt.pl)nt.x=nt.pl.x,nt.y=nt.pl.y,nt.z=nt.pl.z,Ct[Mt*2]=nt.pl.phase,Ct[Mt*2+1]=nt.pl.amp,et.setFromAxisAngle(lt,nt.pl.yaw);else if(nt.idle)Ct[Mt*2]=0,Ct[Mt*2+1]=0,nt.sway+=ne,et.setFromAxisAngle(lt,nt.yaw+Math.sin(nt.sway*.3)*.3);else{let ie=[nt.e,nt.t,nt.dir];nt.pause>0?nt.pause-=ne:nt.t+=nt.speed*ne;let re=f[nt.e];for(;nt.t>=re.len;){nt.t-=re.len;let kt=nt.dir>0?re.b:re.a,D=c[kt].filter(Y=>Y!==nt.e),w=D.length?D[h()*D.length|0]:nt.e;h()<.04&&(nt.pause=2+h()*6),nt.e=w,re=f[w],nt.dir=re.a===kt?1:-1}let Pe=re.f&2?nt.roadSide*4.2:nt.side;nt.off+=(Pe-nt.off)*Math.min(1,ne*1.5),nt.dodgeX*=Math.pow(.6,ne),nt.dodgeZ*=Math.pow(.6,ne);let[we,V,Ce,fe,pe]=F(nt,re,nt.t,nt.dir);if(nt.waiting=!1,L.length)if(O(nt.x,nt.z)){for(let D of L){let w=nt.x-D.pos.x,Y=nt.z-D.pos.z,ut=w*D.fwd[1]-Y*D.fwd[0]>=0?1:-1;nt.dodgeX+=D.fwd[1]*ut*3.5*ne,nt.dodgeZ+=-D.fwd[0]*ut*3.5*ne}[we,V,Ce,fe,pe]=F(nt,re,nt.t,nt.dir)}else O(we,V)&&([nt.e,nt.t,nt.dir]=ie,re=f[nt.e],[we,V,Ce,fe,pe]=F(nt,re,nt.t,nt.dir),nt.waiting=!0);let be=Math.atan2(Ce,fe)-nt.yaw;be-=Math.round(be/(Math.PI*2))*Math.PI*2,nt.yaw+=be*Math.min(1,ne*6),nt.x=we,nt.z=V,nt.y=C(re,we,V,nt.dir>0?pe:1-pe);let Ft=nt.pause>0||nt.waiting?0:1;nt.phase+=Ft*nt.speed*ne*4.4,Ct[Mt*2]=nt.phase,Ct[Mt*2+1]=Ft,et.setFromAxisAngle(lt,nt.yaw)}dt.set(nt.x,nt.y+.02,nt.z),ct.setScalar(nt.h),q.compose(dt,et,ct),I.setMatrixAt(Mt,q)}z(),I.instanceMatrix.needsUpdate=!0,T.needsUpdate=!0}return Zt(.016,new U,!0),{count:M,update:Zt,mesh:I,nearestAhead:K,anyNear:ot,waitingCount:()=>P.filter(X=>X.waiting).length}}var Zy=2,Jy=9.5,Ky=1.4,Ll=1.8,Qy=9,js=3.6,fa=11,Nl=1.7,jy=4;function wh(n){let t=[],e=[],i=[];for(let[r,a]of n){let o=r.index?r.toNonIndexed():r;t.push(...o.attributes.position.array),e.push(...o.attributes.normal.array);let l=new zt(a).convertSRGBToLinear();for(let c=0;c<o.attributes.position.count;c++)i.push(l.r,l.g,l.b)}let s=new ce;return s.setAttribute("position",new Bt(t,3)),s.setAttribute("normal",new Bt(e,3)),s.setAttribute("color",new Bt(i,3)),s}var en=(n,t,e,i,s,r)=>new $t(n,t,e).translate(i,s+t/2,r);function tv(){let e=[];for(let a of[-1,1])for(let o of[-1,1])e.push([new he(.5,.5,.32,14).rotateZ(Math.PI/2).translate(a*1.08,.5,o*js),"#1a1a1a"]),e.push([new he(.28,.28,.34,10).rotateZ(Math.PI/2).translate(a*1.08,.5,o*js),"#b9bcc0"]);let i=wh([[en(2.5,1.15,11,0,.32,0),"#f2f2ee"],[en(2.5+.02,.34,11+.02,0,.5,0),"#c2187a"],[en(2.5+.02,.08,11+.02,0,1,0),"#c2187a"],[en(2.5,1.58,11,0,1.52,0),"#f2f2ee"],[en(2.5-.3,.26,11*.55,0,3.1,-.8),"#e6e6e2"],[en(2.5+.04,.22,11+.04,0,.2,0),"#2a2a2e"],[en(.06,.06,.5,-1.3,2.4,11/2-.3),"#222"],[en(.06,.06,.5,1.3,2.4,11/2-.3),"#222"],...e]),s=wh([[en(2.5+.03,.98,11-2.2,0,1.82,-.5),"#22303a"],[en(2.5-.25,1.4,.06,0,1.45,11/2+.005),"#2a3842"],[en(2.5-.5,.75,.06,0,1.95,-11/2-.005),"#2a3842"],[en(.04,2,1,2.5/2+.01,.4,11/2-1.3),"#2a3842"],[en(.04,2,1,2.5/2+.01,.4,.2),"#2a3842"]]),r=wh([[en(.42,.16,.05,-.85,.72,11/2+.01),"#fff6dc"],[en(.42,.16,.05,.85,.72,11/2+.01),"#fff6dc"],[en(.36,.2,.05,-.9,.8,-11/2-.01),"#d0202a"],[en(.36,.2,.05,.9,.8,-11/2-.01),"#d0202a"]]);return{body:i,glass:s,lights:r,L:11}}function ev(n){let[t,e]=ge(512,96);return e.fillStyle="#0b0b0c",e.fillRect(0,0,512,96),e.fillStyle=n.colour,e.fillRect(0,0,120,96),e.fillStyle=nv(n.colour)>.6?"#111":"#fff",e.font="bold 72px 'Segoe UI', sans-serif",e.textAlign="center",e.fillText(n.ref,60,74),e.fillStyle="#ffb43a",e.font="bold 40px 'PingFang HK','Microsoft JhengHei',sans-serif",e.textAlign="left",e.fillText("\u4E2D\u5927\u6821\u5DF4",138,44),e.font="600 30px 'Segoe UI', sans-serif",e.fillText(n.short,138,82,365),Ue(t,{repeat:!1})}function nv(n){let t=new zt(n);return .3*t.r+.59*t.g+.11*t.b}function iv(){let[n,t]=ge(256,256);return t.fillStyle="#6b2c7a",t.fillRect(0,0,256,256),t.fillStyle="#ffffff",t.beginPath(),t.arc(128,128,104,0,Math.PI*2),t.fill(),t.fillStyle="#6b2c7a",t.textAlign="center",t.font="bold 64px 'PingFang HK','Microsoft JhengHei',sans-serif",t.fillText("\u6821\u5DF4",128,122),t.font="bold 34px 'Segoe UI', sans-serif",t.fillText("CUHK BUS",128,172),Ue(n,{repeat:!1})}function sv(n,t,e){let i=[];for(let p=0;p<n.pts.length;p+=2)i.push([n.pts[p]/10,n.pts[p+1]/10]);let s=[i[0]],r=[n.br[0]];for(let p=1;p<i.length;p++){let m=Mh([i[p-1],i[p]],Zy).slice(1),M=n.br[p-1]&&n.br[p]?1:0;for(let S of m)s.push(S),r.push(M)}let a=s.map(([p,m])=>t.terrainAt(p,m));for(let p=0;p<s.length;){if(!r[p]){p++;continue}let m=p;for(;m<s.length&&r[m];)m++;let M=Sh(s.slice(Math.max(0,p-1),Math.min(s.length,m+1)),!0,t);for(let S=p;S<m;S++)a[S]=M[S-Math.max(0,p-1)];p=m}let o=a.map((p,m)=>{let M=0,S=0;for(let v=-4;v<=4;v++){let R=a[Math.min(a.length-1,Math.max(0,m+v))],E=5-Math.abs(v);M+=R*E,S+=E}return M/S}),l=[0];for(let p=1;p<s.length;p++)l.push(l[p-1]+Math.hypot(s[p][0]-s[p-1][0],s[p][1]-s[p-1][1]));let c=s.map((p,m)=>{let M=s[Math.max(0,m-1)],S=s[Math.min(s.length-1,m+1)];return Math.atan2(S[0]-M[0],S[1]-M[1])}),f=s.map((p,m)=>{let M=0;for(let S=Math.max(0,m-2);S<Math.min(s.length-1,m+10);S++){let v=c[S+1]-c[S];v-=Math.round(v/(Math.PI*2))*Math.PI*2,M+=Math.abs(v)}return M}),h=f.map(p=>Jy*Math.max(.32,Math.min(1,1.15-p/1.4))),u=l.at(-1),d=Math.hypot(s[0][0]-s.at(-1)[0],s[0][1]-s.at(-1)[1])<80,g=n.stops.map(p=>({...p,name:p.zh||p.en?{zh:p.zh,en:p.en}:e(p.x,p.z)})).filter(p=>p.s>5&&p.s<u-5),_=n.en.match(/\((.*)\)/);return{ref:n.ref,colour:n.colour,en:n.en,short:_?_[1]:n.en,P:s,Y:o,S:l,vCurve:h,turn:f,len:u,loop:d,stops:g}}function Qs(n,t){let{S:e,P:i,Y:s}=n;t=Math.max(0,Math.min(n.len,t));let r=0,a=e.length-1;for(;a-r>1;){let l=r+a>>1;e[l]<=t?r=l:a=l}let o=(t-e[r])/(e[a]-e[r]||1);return[i[r][0]+(i[a][0]-i[r][0])*o,s[r]+(s[a]-s[r])*o,i[r][1]+(i[a][1]-i[r][1])*o,r]}function Uf(n,t,e,i=t.places){let s=(T,I)=>{let P=null,C=160;for(let L of i){let O=Math.hypot(L.x-T,L.z-I);O<C&&(C=O,P=L)}return P?{zh:P.zh,en:P.en}:{zh:"\u4E2D\u5927\u6821\u5712",en:"CUHK Campus"}},r=t.bus.routes.map(T=>sv(T,e,s)).filter(T=>T.len>200),{body:a,glass:o,lights:l,L:c}=tv(),f=new Rt({vertexColors:!0,roughness:.45,metalness:.15}),h=new Rt({vertexColors:!0,roughness:.1,metalness:.5,emissive:16771e3,emissiveIntensity:0}),u=new Rt({vertexColors:!0,emissive:16777215,emissiveIntensity:.2}),d=new gn(2,.38),g=[];for(let T of r){let I=new Ai({map:ev(T),toneMapped:!1}),P=Math.max(1,Math.min(4,Math.round(T.len/2200)));for(let C=0;C<P;C++){let L=new Ae,O=new Ht(a,f);O.castShadow=!0,O.receiveShadow=!0;let F=new Ht(o,h),W=new Ht(l,u),G=new Ht(d,I);G.position.set(0,2.78,c/2+.04);let k=G.clone();k.position.set(0,2.55,-c/2-.04),k.rotation.y=Math.PI;let z=G.clone();z.position.set(1.27,2.95,2.5),z.rotation.y=Math.PI/2,L.add(O,F,W,G,k,z),n.add(L);let K=T.len*(C+.15)/P,ot=T.stops.findIndex(q=>q.s>K);g.push({id:g.length,route:T,group:L,s:K,dir:1,v:0,dwell:0,nextStop:ot<0?T.stops.length:ot,pos:new U,fwd:[0,1],yaw:0,status:""})}}let _=Th(t);rv(n,t,e,_);let p=new U,m=new U;function M(T){let I=T.route,P=T.s+T.dir*js,C=T.s-T.dir*js,L=dt=>I.loop?(dt%I.len+I.len)%I.len:dt,[O,F,W]=Qs(I,L(P)),[G,k,z]=Qs(I,L(C)),K=Math.hypot(O-G,W-z)||1,ot=(O-G)/K,q=(W-z)/K,et=q*Nl,lt=-ot*Nl;O+=et,G+=et,W+=lt,z+=lt,p.set(O,F,W),m.set(G,k,z),T.group.position.copy(p).add(m).multiplyScalar(.5),T.group.position.y+=.05,T.group.lookAt(p.x,p.y+.05,p.z),T.pos.copy(T.group.position),T.yaw=Math.atan2(ot,q),T.fwd[0]=ot,T.fwd[1]=q}function S(T,I,P,C,L){let O=I-T.pos.x,F=P-T.pos.z,W=O*T.fwd[0]+F*T.fwd[1];return W<=0||W>L?1/0:Math.abs(O*T.fwd[1]-F*T.fwd[0])<C?W:1/0}function v(T,I){let P=1/0;for(let C of g){if(C===T)continue;let L=S(T,C.pos.x,C.pos.z,2.6,40);L===1/0||!(T.fwd[0]*C.fwd[0]+T.fwd[1]*C.fwd[1]>.5)&&S(C,T.pos.x,T.pos.z,2.6,40)!==1/0&&!(T.turning&&!C.turning||!(C.turning&&!T.turning)&&T.id>C.id)||(P=Math.min(P,L-fa-jy))}if(I){let C=I.nearestAhead(T.pos.x,T.pos.z,T.fwd[0],T.fwd[1],1.8,fa/2+16);C!==1/0&&(P=Math.min(P,C-fa/2-1.5))}return P===1/0?1/0:Math.sqrt(2*Ll*1.5*Math.max(0,P))}let R=.6,E=(T,I)=>T.loop?(I%T.len+T.len)%T.len:Math.max(0,Math.min(T.len,I)),y=(T,I)=>Qs(T,E(T,I))[3];function x(T,I){let P=T.route,[C,,L]=Qs(P,E(P,I)),[O,,F]=Qs(P,E(P,I+T.dir)),W=Math.hypot(O-C,F-L)||1,G=(O-C)/W,k=(F-L)/W;return[C+k*Nl,L-G*Nl]}function N(T,I,P,C){let L=[];for(let O=I;O<=P;O+=2)L.push(x(T,T.s+T.dir*O));for(let O of g){if(O===T||Math.abs(O.pos.x-T.pos.x)>80||Math.abs(O.pos.z-T.pos.z)>80||T.fwd[0]*O.fwd[0]+T.fwd[1]*O.fwd[1]>.8&&O.route===T.route&&O.dir===T.dir||O.holdingTurn&&T.id<O.id)continue;let W=O.dwell>0?0:O.v;for(let G of[0,1,2,3]){let k=O.pos.x+O.fwd[0]*W*G,z=O.pos.z+O.fwd[1]*W*G;for(let[K,ot]of L){let q=K-k,et=ot-z,lt=Math.max(-fa/2,Math.min(fa/2,q*O.fwd[0]+et*O.fwd[1]));if(Math.hypot(q-O.fwd[0]*lt,et-O.fwd[1]*lt)<2.7)return{bus:O,t:G,stopped:!W}}if(!W)break}}if(C&&C.anyNear){for(let[O,F]of L)if(C.anyNear(O,F,2.2))return{people:!0}}return null}function b(T,I){for(let P of g)P.turning=P.dwell<=0&&P.route.turn[y(P.route,P.s)]>R;for(let P of g){let C=P.route;if(P.dwell>0){P.dwell-=T,P.dwell<=0&&(P.atEnd?(P.atEnd=!1,C.loop?(P.s=0,P.nextStop=0):(P.dir=-P.dir,P.nextStop=P.dir>0?0:C.stops.length-1)):P.nextStop+=P.dir),M(P);continue}let L=C.stops[P.nextStop],O=L?L.s:P.dir>0?C.len-js-1:js+1,F=Math.max(0,(O-P.s)*P.dir),[,,,W]=Qs(C,P.s),G=v(P,I);if(P.holdingTurn=!1,P.committed>0&&(P.committed-=P.v*T),!(P.committed>0)){let z=-1;for(let K=2;K<=28;K+=2)if(C.turn[y(C,P.s+P.dir*K)]>R){z=K;break}if(P.turning&&(z=0),z>=0){let K=Math.max(0,z-4),ot=N(P,z,z+30,I);ot&&(P.turnWait||0)<25?(P.holdingTurn=!0,P.holdBy=ot,P.turnWait=(P.turnWait||0)+T,G=Math.min(G,K<.8?0:Math.sqrt(2*Ll*K))):z<=4&&(P.committed=z+30,P.turnWait=0)}}P.blocked=G<.5;let k=Math.min(C.vCurve[W],Math.sqrt(2*Ll*F)+.3,G);P.v=P.v<k?Math.min(k,P.v+Ky*T):Math.max(k,P.v-Ll*4*T),P.s+=P.dir*P.v*T,F<.6&&(P.s=O,P.v=0,P.dwell=L?Qy:20,P.atEnd=!L,P.lastStop=L?L.name:P.dir>0?C.stops.at(-1)?.name??null:C.stops[0]?.name??null),M(P)}}return g.forEach(M),{buses:g,routes:r,stops:_,update:b,setNight(T){h.emissiveIntensity=T?.9:0,u.emissiveIntensity=T?4:.2},status(T){let I=T.route.stops[T.nextStop],P=Math.round(T.v*3.6),C=I?`${I.name.zh||I.name.en} ${I.name.en||""}`.trim():"Terminus \u7E3D\u7AD9";return T.dwell>0&&!T.atEnd?`\u{1F68F} At stop \xB7 boarding (${Math.ceil(T.dwell)}s) \xB7 ${C}`:T.holdingTurn&&T.v<.5?`\u21AA Waiting to turn \xB7 road not clear \xB7 next: ${C}`:`${T.blocked?"\u270B Waiting for traffic \xB7 ":`${P} km/h \xB7 `}next: ${C}`}}}function Ff(n){let t=[];for(let e of n.bus.routes)for(let i=2;i<e.pts.length;i+=2)t.push([e.pts[i-2]/10,e.pts[i-1]/10,e.pts[i]/10,e.pts[i+1]/10]);return t}function Of(n,t,e){let i=null,s=1/0;for(let[r,a,o,l]of n){let c=o-r,f=l-a,h=c*c+f*f||1,u=Math.max(0,Math.min(1,((t-r)*c+(e-a)*f)/h)),d=r+c*u,g=a+f*u,_=Math.hypot(t-d,e-g);if(_<s){s=_;let p=Math.sqrt(h);i={px:d,pz:g,d:_,tx:c/p,tz:f/p}}}return i}var Df=3.9;function Th(n){let t=Ff(n),e={},i=(r,a)=>{let o=`${Math.round(r.x/6)},${Math.round(r.z/6)}`,l=e[o]=e[o]||{x:r.x,z:r.z,refs:new Set,zh:r.zh,en:r.en};a&&l.refs.add(a)};for(let r of n.bus.routes)for(let a of r.stops)i(a,r.ref);for(let r of n.bus.stops)i(r,null);let s=[];for(let r of Object.values(e)){let a=Of(t,r.x,r.z);if(!a||a.d>25)continue;let o=a.tz,l=-a.tx,c=a.d<1.5?1:Math.sign((r.x-a.px)*o+(r.z-a.pz)*l)||1,f=o*c,h=l*c,u=r.refs.size>=2;s.push({x:a.px+f*Df,z:a.pz+h*Df,tx:a.tx,tz:a.tz,nx:f,nz:h,n:r.refs.size,len:u?12:8,zh:r.zh,en:r.en})}return s}var us=2.8,pa=2.75;function rv(n,t,e,i){let s=new Ui,r=new Ui,a=new Ui,o=new Rt({color:11909821,roughness:.5,metalness:.35,side:Se}),l=new Rt({color:9080464,roughness:.45,metalness:.55}),c=new Rt({color:7023738,roughness:.45,metalness:.3}),f=new Rt({color:11124940,transparent:!0,opacity:.35,roughness:.08,metalness:.1,side:Se,depthWrite:!1}),h=new Rt({map:iv(),roughness:.6,side:Se}),u=new ji(.36,32).translate(0,2.55,.05),d=[],g=[],_=Ff(t),p=e.roads||[],m=(x,N,b,T,I,P,C,L,O=.12)=>{let F=I-N,W=P-b,G=Math.hypot(F,W)||1,k=-W/G*(L/2),z=F/G*(L/2);for(let K of[O,0]){let ot=x.n;x.pos.push(N-k,T+K,b-z,N+k,T+K,b+z,I-k,C+K,P-z,I+k,C+K,P+z),x.uv.push(0,0,1,0,0,G/3,1,G/3),K?x.quad(ot,ot+2,ot+1,ot+3):x.quad(ot,ot+1,ot+2,ot+3)}for(let K of[-1,1]){let ot=x.n,q=K*k,et=K*z;x.pos.push(N+q,T-.18,b+et,N+q,T+O,b+et,I+q,C-.18,P+et,I+q,C+O,P+et),x.uv.push(0,0,0,.1,G/3,0,G/3,.1),x.quad(ot,ot+2,ot+1,ot+3)}},M=(x,N)=>{let b=Of(_,x,N);if(b&&b.d<4.6)return!1;for(let T of p)if(!(T.mat!=="main"&&T.mat!=="service"&&T.mat!=="oneway"&&T.mat!=="motorway")&&!(x<T.bb[0]||x>T.bb[2]||N<T.bb[1]||N>T.bb[3]))for(let I=1;I<T.pts.length;I++){let[P,C]=T.pts[I-1],[L,O]=T.pts[I],F=L-P,W=O-C,G=F*F+W*W||1,k=Math.max(0,Math.min(1,((x-P)*F+(N-C)*W)/G));if(Math.hypot(x-P-F*k,N-C-W*k)<T.w/2+.6)return!1}return!0},S=[];for(let x=0;x<t.walk.n.length;x+=2)S.push([t.walk.n[x]/10,t.walk.n[x+1]/10]);let v=0;for(let x of i){let N=e.terrainAt(x.x+x.nx*1.4,x.z+x.nz*1.4),b=(lt,dt)=>[x.x+x.tx*lt+x.nx*dt,x.z+x.tz*lt+x.nz*dt],T=Math.atan2(x.tx,x.tz),[I,P]=b(0,-.6),[C,L]=b(0,us+.2);m(s,I,P,N+pa-.28,C,L,N+pa+.04,x.len);for(let lt=-x.len/2+.4;lt<=x.len/2-.39;lt+=(x.len-.8)/Math.round((x.len-.8)/3)){let[dt,ct]=b(lt,us-.25);d.push([dt,N-.2,ct,pa+.2,.065])}let[O,F]=b(0,us-.15);a.box(O,N+.25,F,.04,2.1,x.len*.6,T);let[W,G]=b(0,us-.65);r.box(W,N+.42,G,.42,.06,Math.min(4,x.len*.35),T);for(let lt of[-1,1]){let[dt,ct]=b(lt*Math.min(1.8,x.len*.16),us-.65);r.box(dt,N,ct,.36,.42,.06,T)}let[k,z]=b(x.len/2+.6,.35),K=new Ht(u,h);K.position.set(k,e.terrainAt(k,z),z),K.rotation.y=Math.atan2(-x.nx,-x.nz),K.castShadow=!0,g.push([k,K.position.y-.2,z,3.1,.045]),n.add(K);let ot=x.x+x.nx*us,q=x.z+x.nz*us,et=null;for(let lt=-70;lt<=70;lt+=10){let dt=lt*Math.PI/180,ct=Math.cos(dt),It=Math.sin(dt),Zt=x.nx*ct-x.nz*It,X=x.nx*It+x.nz*ct,rt=e.terrainAt(ot,q);for(let ht=1;ht<=45;ht++){let pt=ot+Zt*ht,Ct=q+X*ht,Mt=e.terrainAt(pt,Ct);if(Math.abs(Mt-rt)>1.2||!M(pt,Ct))break;if(rt=Mt,e.roofAt(pt,Ct)>Mt+2.5){ht>2&&(!et||ht<et.d)&&(et={d:ht-.5,dx:Zt,dz:X});break}}}if(!et){let lt=1/0;for(let[dt,ct]of S){let It=dt-ot,Zt=ct-q,X=Math.hypot(It,Zt);if(X<5||X>35||X>=lt||(It*x.nx+Zt*x.nz)/X<.3)continue;let rt=!0;for(let ht=1;ht<X;ht+=1)if(!M(ot+It/X*ht,q+Zt/X*ht)){rt=!1;break}rt&&(lt=X,et={d:X,dx:It/X,dz:Zt/X})}}if(et){v++;let lt=Math.max(1,Math.ceil(et.d/2)),dt=ot-et.dx*.6,ct=q-et.dz*.6,It=N+pa+.02;for(let Zt=1;Zt<=lt;Zt++){let X=ot+et.dx*et.d*Zt/lt,rt=q+et.dz*et.d*Zt/lt,ht=Math.min(It+.6,Math.max(It-.6,e.terrainAt(X,rt)+pa));if(m(s,dt,ct,It,X,rt,ht,2.8),Zt%2===0||Zt===lt)for(let pt of[-1,1]){let Ct=X+et.dz*pt*1.25,Mt=rt-et.dx*pt*1.25;d.push([Ct,e.terrainAt(Ct,Mt)-.2,Mt,ht-e.terrainAt(Ct,Mt)+.2,.06])}dt=X,ct=rt,It=ht}}}for(let[x,N,b]of[[s,o,!0],[r,l,!0],[a,f,!1]]){let T=x.mesh(N,{shadow:b});T&&n.add(T)}let R=new he(1,1,1,10).translate(0,.5,0),E=new ee,y=new De;for(let[x,N]of[[d,l],[g,c]]){if(!x.length)continue;let b=new ke(R,N,x.length);x.forEach(([T,I,P,C,L],O)=>b.setMatrixAt(O,E.compose(new U(T,I,P),y,new U(L,C,L)))),b.castShadow=b.receiveShadow=!0,n.add(b)}return{shelters:i.length,walkways:v}}var Rh=new Rt({color:13223096,roughness:.85}),ds=new Rt({color:9209728,roughness:.7}),ma=new Rt({color:4865840,metalness:.7,roughness:.4}),Ah=new Rt({color:3814962,metalness:.6,roughness:.45}),av=new Rt({color:11054515,metalness:.8,roughness:.3}),ov=new Rt({color:9080986,metalness:.5,roughness:.4}),lv=new Rt({color:10760747,roughness:.6}),Bf=new Rt({color:13815751,roughness:.9}),cv=new Rt({color:14210508,roughness:.8}),hv=new Rt({color:11842480,roughness:.8}),zf=new Rt({color:14865858,roughness:.85}),Hf=new Rt({color:15267583,transparent:!0,opacity:.55,roughness:.1,depthWrite:!1}),kf=new Rt({color:5218232,roughness:.1,metalness:.1}),Qt=(n,t,e=0,i=0,s=0)=>{let r=new Ht(n,t);return r.position.set(e,i,s),r.castShadow=r.receiveShadow=!0,r};function uv(){let[n,t]=ge(128);t.fillStyle="#f4f1e8",t.beginPath(),t.arc(64,64,60,0,Math.PI*2),t.fill(),t.strokeStyle="#222",t.lineWidth=5,t.stroke();for(let e=0;e<12;e++){let i=e/12*Math.PI*2;t.fillStyle="#222",t.fillRect(64+Math.cos(i)*48-3,64+Math.sin(i)*48-3,6,6)}return t.lineWidth=6,t.beginPath(),t.moveTo(64,64),t.lineTo(64,26),t.moveTo(64,64),t.lineTo(92,70),t.stroke(),Ue(n,{repeat:!1})}function dv(){let n=new Ae;return n.add(Qt(new $t(1.6,1.6,1.6).translate(0,.8,0),ds)),n.add(Qt(new he(.45,.62,1.7,10).translate(0,2.45,0),ma)),n.add(Qt(new he(.32,.42,.6,10).translate(0,3.55,0),ma)),n.add(Qt(new xn(.27,12,10).translate(0,4.1,0),ma)),n}function fv(n){let t=new Ae;if(/Four Pillars/.test(n))return t.add(Qt(new $t(1.1,8.92,1.1).translate(0,4.46,0),cv)),t;if(/Clock Tower/.test(n)){t.add(Qt(new $t(2.4,9,2.4).translate(0,4.5,0),hv)),t.add(Qt(new Yn(2,1.6,4).rotateY(Math.PI/4).translate(0,9.8,0),lv));let e=new Rt({map:uv(),roughness:.5});for(let i=0;i<4;i++){let s=new Ht(new ji(.85,24),e),r=i*Math.PI/2;s.position.set(Math.sin(r)*1.22,7.8,Math.cos(r)*1.22),s.rotation.y=r,t.add(s)}return t}return/The Gate|仲門/.test(n)?(t.add(Qt(new $t(.5,6,3).translate(-2,3,0),Ah)),t.add(Qt(new $t(.5,6,3).translate(2,3,0),Ah)),t.add(Qt(new $t(4.5,.5,3).translate(0,6.2,0),Ah)),t):/Dragon/.test(n)?(t.add(Qt(new he(3,3.2,.6,24).translate(0,.3,0),ds)),t.add(Qt(new he(2.7,2.7,.1,24).translate(0,.6,0),kf)),t.add(Qt(new Gs(.8,.22,64,8,2,3).translate(0,2.2,0),ma)),t):(t.add(Qt(new $t(1.4,.6,1.4).translate(0,.3,0),ds)),t.add(Qt(new Gs(.7,.2,64,8,2,3).translate(0,1.9,0),/College Sign|女人腳/.test(n)?ov:/家/.test(n)?ma:av)),t)}function pv(){let n=new Ae;n.add(Qt(new $t(16,.6,4).translate(0,.3,0),Rh));for(let[t,e]of[[-5.5,9],[0,11],[5.5,9]])n.add(Qt(new $t(1.2,e,3.2).translate(t,e/2+.6,0),zf));return n.add(Qt(new $t(13,.8,3.4).translate(0,8.4,0),zf)),n}function mv(){let n=new Ae;for(let[t,e]of[[-2,-2],[2,-2],[-2,2],[2,2]])n.add(Qt(new $t(.5,12,.5).translate(t,6,e),Bf));return n.add(Qt(new he(3.6,3.2,5,16).translate(0,14.5,0),Bf)),n.add(Qt(new Yn(3.8,1.2,16).translate(0,17.6,0),ds)),n}var Gf=[];function gv(n){let t=new Ae;n||(t.add(Qt(new he(2.6,2.8,.55,24).translate(0,.27,0),ds)),t.add(Qt(new he(2.35,2.35,.1,24).translate(0,.5,0),kf)));let e=n?14:3,i=new Ht(new he(n?.25:.06,n?1.4:.5,e,12,1,!0).translate(0,e/2,0),Hf);i.position.y=n?0:.5;let s=new Ht(new xn(n?2.2:.5,12,8),Hf);return s.position.y=i.position.y+e,t.add(i,s),Gf.push({jet:i,crown:s,h:e,base:i.position.y,phase:Math.random()*6}),t}function xv(n,t,e,i,s){let r=n/2+i,a=t/2+i,o=Math.max(0,(n-t)/2)*.6,l=[],c=[],f=10,h=6,u=[[[-r,a],[r,a],[-o,0],[o,0]],[[r,a],[r,-a],[o,0],[o,0]],[[r,-a],[-r,-a],[o,0],[-o,0]],[[-r,-a],[-r,a],[-o,0],[-o,0]]];for(let[g,_,p,m]of u){let M=l.length/3;for(let S=0;S<=h;S++){let v=S/h;for(let R=0;R<=f;R++){let E=R/f,y=E*2-1,x=g[0]+(_[0]-g[0])*E,N=g[1]+(_[1]-g[1])*E,b=p[0]+(m[0]-p[0])*E,T=p[1]+(m[1]-p[1])*E,I=e*v-Math.sin(Math.PI*v)*e*.16+.55*Math.pow(Math.abs(y),5)*(1-v)**2;l.push(x+(b-x)*v,I,N+(T-N)*v)}}for(let S=0;S<h;S++)for(let v=0;v<f;v++){let R=M+S*(f+1)+v;c.push(R,R+1,R+f+1,R+1,R+f+2,R+f+1)}}let d=new ce;return d.setAttribute("position",new Bt(l,3)),d.setIndex(c),d.computeVertexNormals(),Qt(d,s)}function _v(n,t,e){let i=[],s=[];for(let l=0;l<8;l++){let c=(l+.5)*Math.PI/4,f=(l+1.5)*Math.PI/4,h=[Math.cos(c)*n,Math.sin(c)*n],u=[Math.cos(f)*n,Math.sin(f)*n],d=i.length/3;for(let g=0;g<=6;g++){let _=g/6;for(let p=0;p<=8;p++){let m=p/8,M=m*2-1,S=h[0]+(u[0]-h[0])*m,v=h[1]+(u[1]-h[1])*m,R=t*_-Math.sin(Math.PI*_)*t*.2+.45*Math.pow(Math.abs(M),4)*(1-_)**2;i.push(S*(1-_),R,v*(1-_))}}for(let g=0;g<6;g++)for(let _=0;_<8;_++){let p=d+g*9+_;s.push(p,p+8+1,p+1,p+1,p+8+1,p+8+2)}}let o=new ce;return o.setAttribute("position",new Bt(i,3)),o.setIndex(s),o.computeVertexNormals(),Qt(o,e)}var yv=new Rt({color:12589103,roughness:.5}),vv=new Rt({color:8001328,roughness:.55}),Mv=new Rt({color:7246968,roughness:.45,metalness:.1,side:Se}),Sv=new Rt({color:6064744,roughness:.35,metalness:.15}),bv=new Rt({color:11909821,roughness:.5,metalness:.35,side:Se}),Ev=new Rt({color:9080464,roughness:.45,metalness:.55}),Tn={pillar:yv,beam:vv,tile:Mv,finial:Sv};function wv(n,t){let e=new Ae,i=3,s=Math.max(1.8,Math.min(2.2,Math.min(n,t)/2-.4)),r=(h,u,d,g)=>Qt(new he(h,h,u,8).rotateY(Math.PI/8).translate(0,d+u/2,0),g);e.add(r(s+.7,.45,0,ds)),e.add(r(s+.45,.06,.45,Rh));let a=new he(.15,.17,i,12).translate(0,i/2+.45,0),o=[];for(let h=0;h<8;h++){let u=(h+.5)*Math.PI/4;o.push([Math.cos(u)*s,Math.sin(u)*s]),e.add(Qt(a,Tn.pillar,o[h][0],0,o[h][1]))}for(let h=0;h<8;h++){let[u,d]=o[h],[g,_]=o[(h+1)%8],p=Math.hypot(g-u,_-d);for(let[m,M,S]of[[.3,i+.45-.3,.22],[.22,i+.45-.62,.12]]){let v=Qt(new $t(p,m,S),Tn.beam,(u+g)/2,M+m/2,(d+_)/2);v.rotation.y=-Math.atan2(_-d,g-u),e.add(v)}}let l=2.1,c=_v(s+1,l,Tn.tile);c.position.y=i+.42,e.add(c);let f=i+.42+l;return e.add(Qt(new he(.12,.2,.2,10).translate(0,f+.1,0),Tn.finial)),e.add(Qt(new xn(.22,12,10).translate(0,f+.38,0),Tn.finial)),e.add(Qt(new xn(.14,12,10).translate(0,f+.7,0),Tn.finial)),e.add(Qt(new Yn(.05,.25,8).translate(0,f+.95,0),Tn.finial)),e}function Tv(n,t){if(Math.max(n,t)/Math.min(n,t)<1.3)return wv(n,t);let e=new Ae,i=3.1;e.add(Qt(new $t(n+.8,.45,t+.8).translate(0,.225,0),ds)),e.add(Qt(new $t(n+.2,.06,t+.2).translate(0,.45,0),Rh));let s=n>5.5?3:2,r=t>5.5?3:2,a=new he(.15,.17,i,12).translate(0,i/2+.45,0);for(let c=0;c<s;c++)for(let f=0;f<r;f++)c>0&&c<s-1&&f>0&&f<r-1||e.add(Qt(a,Tn.pillar,-n/2+.3+(n-.6)*c/(s-1),0,-t/2+.3+(t-.6)*f/(r-1)));for(let[c,f,h,u]of[[n-.3,.22,0,t/2-.3],[n-.3,.22,0,-t/2+.3],[.22,t-.3,n/2-.3,0],[.22,t-.3,-n/2+.3,0]])e.add(Qt(new $t(c,.38,f).translate(h,i+.45-.38,u),Tn.beam)),e.add(Qt(new $t(c,.08,f*1.6).translate(h,.95,u),Tn.pillar));let o=xv(n,t,Math.max(2,Math.min(n,t)*.42),1,Tn.tile);o.position.y=i+.42,e.add(o);let l=i+.42+Math.max(2,Math.min(n,t)*.42);return e.add(Qt(new xn(.22,12,10).translate(0,l+.15,0),Tn.finial)),e.add(Qt(new Yn(.1,.5,8).translate(0,l+.5,0),Tn.finial)),e}function Av(n,t){let e=new Ae,i=Math.atan2(.3,t+.4);e.add(Qt(new $t(n+.4,.12,t+.4).rotateX(-i).translate(0,3.05,0),bv));let s=new he(.07,.07,1,10);for(let r of[-1,1])for(let a of[-1,1]){let o=3+a*(t/2-.2)*Math.tan(i);e.add(Qt(s.clone().scale(1,o,1).translate(r*(n/2-.2),o/2,a*(t/2-.2)),Ev))}return e}function Vf(n,t,e){let i=0;for(let s of t.pavilions||[]){let r=[];for(let p=0;p<s.pts.length;p+=2)r.push([s.pts[p]/10,s.pts[p+1]/10]);let a=Fi(r),o=Math.max(2,a.x1-a.x0),l=Math.max(2,a.z1-a.z0),c=(a.x0+a.x1)/2,f=(a.z0+a.z1)/2,h=Math.cos(a.ang),u=Math.sin(a.ang),d=c*h-f*u,g=c*u+f*h,_=s.k==="chinese"?Tv(o,l):Av(o,l);_.position.set(d,Math.min(s.y,e.terrainAt(d,g))-.05,g),_.rotation.y=-a.ang,n.add(_),i++}return i}function Wf(n,t,e,i){let s=0;for(let r of t.props){let a,o=`${r.en} ${r.zh}`;if(r.k==="statue")a=dv();else if(r.k==="sculpture")a=fv(o);else if(r.k==="gate")a=pv();else if(r.k==="watertower")a=mv();else if(r.k==="fountain"){let l=i(r.x,r.z);if(a=gv(l!==null),l!==null){a.position.set(r.x,l,r.z),n.add(a),s++;continue}}a&&(a.position.set(r.x,e.terrainAt(r.x,r.z)-.05,r.z),a.rotation.y=r.rot||0,n.add(a),s++)}return{count:s,update(r){for(let a of Gf){let o=.85+.15*Math.sin(r*2.3+a.phase);a.jet.scale.y=o,a.crown.position.y=a.base+a.h*o,a.crown.scale.setScalar(.9+.2*Math.sin(r*5+a.phase))}}}}var fs=[["#5b2a86","#f4f4f2"],["#f4f4f2","#1c1d21"],["#c8312e","#1c1d21"],["#2b4c8c","#f4f4f2"],["#f2d24b","#2b4c8c"]],Dl=["#f4f4f2","#1d1f24","#c8312e","#2b4c8c","#5b2a86","#e8743b","#3d9a5a","#8fb4d9","#f2d24b"],Ul=["#1c1d21","#2a2a2e","#2f4466","#f4f4f2","#6d7075"];function Ch(n){let t=Fi(n),e=Math.cos(t.ang),i=Math.sin(t.ang);return t.toWorld=(s,r)=>[s*e-r*i,s*i+r*e],t.yaw=(s,r)=>{let[a,o]=t.toWorld(s,r);return Math.atan2(a,o)},t.W=t.x1-t.x0,t.H=t.z1-t.z0,t.cu=(t.x0+t.x1)/2,t.cv=(t.z0+t.z1)/2,t}var Xf=new Rt({color:15921904,roughness:.5,metalness:.2}),ga=new Rt({color:16777215,transparent:!0,opacity:.28,roughness:.9,side:Se,depthWrite:!1}),qf=new Rt({color:3883078,roughness:.5,metalness:.5}),Rv=new Rt({color:16777215,transparent:!0,opacity:.75,roughness:.2}),Cv=new Rt({color:14702107,roughness:.5,metalness:.4});function Iv(n,t,e){let i=new Ae,s=.06,r=new he(s,s,t,8).translate(0,t/2,0);for(let c of[-1,1]){let f=new Ht(r,Xf);f.position.x=c*n/2,i.add(f)}let a=new Ht(new he(s,s,n,8).rotateZ(Math.PI/2).translate(0,t,0),Xf);i.add(a);let o=new Ht(new gn(n,t).translate(0,t/2,-e),ga),l=new Ht(new gn(n,e).rotateX(Math.PI/2).translate(0,t,-e/2),ga);i.add(o,l);for(let c of[-1,1]){let f=new Ht(new gn(e,t).rotateY(Math.PI/2).translate(c*n/2,t/2,-e/2),ga);i.add(f)}return i.traverse(c=>{c.isMesh&&c.material!==ga&&(c.castShadow=!0)}),i}function Pv(){let n=new Ae,t=new Ht(new he(.09,.11,3.4,10).translate(0,1.7,-1.1),qf),e=new Ht(new $t(.1,.1,1.1).translate(0,3.35,-.55),qf),i=new Ht(new $t(1.8,1.05,.05).translate(0,3.42,0),Rv),s=new Ht(new ns(.23,.02,6,20).rotateX(Math.PI/2).translate(0,3.05,.38),Cv),r=new Ht(new he(.23,.15,.42,12,1,!0).translate(0,2.84,.38),ga);return t.castShadow=i.castShadow=!0,n.add(t,e,i,s,r),n}function Yf(n,t,e,i,s,r){e.position.set(i,t.terrainAt(i,s)+.1,s),e.rotation.y=r,n.add(e)}function $f(n,t,{campus:e}={}){let i=$e(4242),s=p=>!e||p.some(([m,M])=>Ks(m,M,e)),r=[],a=[],o=new xn(.12,10,8),l=new Rt({color:16053488,roughness:.5}),c=new Rt({color:14181404,roughness:.7}),f=(p,m)=>{let M={x:0,y:0,z:0,yaw:0,phase:i()*6,amp:0,shirt:p,pants:m,vx:0,vz:0};return r.push(M),M},h=(p,m,M,S,v)=>{let R=m-p.x,E=M-p.z,y=Math.hypot(R,E),x=y>.3?Math.min(S,y*1.6):0,N=y>0?R/y*x:0,b=y>0?E/y*x:0,T=Math.min(1,v*3);p.vx+=(N-p.vx)*T,p.vz+=(b-p.vz)*T,p.x+=p.vx*v,p.z+=p.vz*v;let I=Math.hypot(p.vx,p.vz);if(I>.4){let P=Math.atan2(p.vx,p.vz)-p.yaw;P-=Math.round(P/(Math.PI*2))*Math.PI*2,p.yaw+=P*Math.min(1,v*8)}return p.phase+=v*(I<.2?0:I>2.2?7+I*1.6:I*4.4),p.amp=I<.2?0:Math.min(1.7,.7+I*.22),p.y=t.terrainAt(p.x,p.z)+.02,y},u=(p,m,M,S)=>{let v=Math.atan2(m-p.x,M-p.z)-p.yaw;v-=Math.round(v/(Math.PI*2))*Math.PI*2,p.yaw+=v*Math.min(1,S*4)},d=t.areas.filter(p=>p.k==="pitch:soccer"&&s(p.pts)),g=t.areas.filter(p=>p.k==="pitch:basketball"&&s(p.pts)),_=t.areas.filter(p=>p.k==="track"&&s(p.pts));for(let p of d){let m=Ch(p.pts);if(m.W<30||m.H<18)continue;let M=m.W>70,[S,v]=M?[7.32,2.44]:[5,2];for(let T of[-1,1]){let I=T<0?m.x0+1.5:m.x1-1.5,[P,C]=m.toWorld(I,m.cv);Yf(n,t,Iv(S,v,1.6),P,C,m.yaw(-T,0))}let R=M?6:4,E=fs[i()*fs.length|0],y=fs[i()*fs.length|0];y===E&&(y=fs[(fs.indexOf(E)+1)%fs.length]);let x=[];for(let T=0;T<2;T++)for(let I=0;I<R;I++){let P=I===0,C=T?y:E,L=f(P?"#3ec46d":C[0],C[1]),O=T?1:-1,F=P?.47:I<=R/2?.27:.08,W=P?0:(I%3-1)*.3;L.home=[m.cu+O*F*m.W,m.cv+W*m.H],L.team=T,L.gk=P,[L.x,L.z]=m.toWorld(...L.home),L.u=L.home[0],L.v=L.home[1],x.push(L)}let N=new Ht(o,l);N.castShadow=!0,n.add(N);let b={f:m,players:x,ball:N,bu:m.cu,bv:m.cv,bvu:0,bvv:0,by:.12,bvy:0,cool:0};b.update=T=>{b.bu+=b.bvu*T,b.bv+=b.bvv*T;let I=Math.exp(-(b.by>.15?.15:.9)*T);b.bvu*=I,b.bvv*=I,b.bvy-=9.8*T,b.by+=b.bvy*T,b.by<.12&&(b.by=.12,b.bvy=Math.abs(b.bvy)>1.5?-b.bvy*.45:0);let P=b.bu>m.x0+1.5&&b.bu<m.x1-1.5,C=b.bv>m.z0+1.5&&b.bv<m.z1-1.5;(!P||!C)&&(!P&&Math.abs(b.bv-m.cv)<S/2&&(b.goals=(b.goals||0)+1),b.bu=m.cu,b.bv=m.cv,b.bvu=b.bvv=0,b.by=.12,b.cool=1.5),b.cool-=T;for(let F=0;F<2;F++){let W=null,G=1/0;for(let k of x)if(k.team===F&&!k.gk){let z=Math.hypot(k.u-b.bu,k.v-b.bv);z<G&&(G=z,W=k)}for(let k of x){if(k.team!==F)continue;let z,K,ot;if(k.gk){let ct=k.home[0];z=ct+(b.bu-ct)*.06,K=m.cv+Math.max(-S/2,Math.min(S/2,(b.bv-m.cv)*.3)),ot=3}else k===W?(z=b.bu,K=b.bv,ot=5.6):(z=k.home[0]+(b.bu-m.cu)*.55,K=k.home[1]+(b.bv-m.cv)*.35,ot=3.4);let[q,et]=m.toWorld(z,K);h(k,q,et,ot,T);let lt=Math.cos(-m.ang),dt=Math.sin(-m.ang);if(k.u=k.x*lt-k.z*dt,k.v=k.x*dt+k.z*lt,Math.hypot(k.vx,k.vz)<.4&&u(k,...m.toWorld(b.bu,b.bv),T),b.cool<=0&&b.by<.4&&Math.hypot(k.u-b.bu,k.v-b.bv)<.9&&Math.hypot(b.bvu,b.bvv)<3.5){let ct=F?-1:1,It=x.filter(nt=>nt.team===F&&nt!==k&&!nt.gk&&(nt.u-k.u)*ct>-4),Zt,X,rt,ht=0;if(It.length&&i()<.65){let nt=It[i()*It.length|0];Zt=nt.u+ct*2,X=nt.v;let Wt=Math.hypot(Zt-b.bu,X-b.bv);rt=Math.min(17,3+Wt*.9),Wt>22&&(ht=5)}else{let nt=ct>0?m.x1-1.5:m.x0+1.5,Wt=Math.abs(nt-b.bu);Zt=Wt<25?nt:b.bu+ct*8,X=Wt<25?m.cv+(i()-.5)*S*1.3:b.bv+(i()-.5)*6,rt=Wt<25?16:6}let pt=Zt-b.bu,Ct=X-b.bv,Mt=Math.hypot(pt,Ct)||1;b.bvu=pt/Mt*rt,b.bvv=Ct/Mt*rt,b.bvy=ht,b.cool=.5}}}let[L,O]=m.toWorld(b.bu,b.bv);N.position.set(L,t.terrainAt(L,O)+b.by,O),N.rotation.x+=Math.hypot(b.bvu,b.bvv)*T*3},a.push(b)}for(let p of g){let m=Ch(p.pts);if(m.W<12||m.H<8)continue;let M=Math.min(1.5,Math.min(m.W,m.H)*.06),S=[-1,1].map(N=>{let b=N<0?m.x0+M+1.2:m.x1-M-1.2,[T,I]=m.toWorld(b,m.cv);return Yf(n,t,Pv(),T,I,m.yaw(-N,0)),{u:b-N*.38,s:N}});if(i()<.25)continue;let v=S[i()*2|0],R=3+(i()*3|0),E=[];for(let N=0;N<R;N++){let b=f(Dl[i()*Dl.length|0],Ul[i()*Ul.length|0]);b.tu=v.u-v.s*(2+i()*6),b.tv=m.cv+(i()-.5)*8,[b.x,b.z]=m.toWorld(b.tu,b.tv),b.wait=i()*3,E.push(b)}let y=new Ht(o,c);y.scale.setScalar(1),y.castShadow=!0,n.add(y);let x={f:m,players:E,ball:y,holder:E[0],t:0,shot:null,hold:2+i()*2};x.update=N=>{x.t+=N;for(let I of E){I.wait-=N,I.wait<=0&&(I.tu=v.u-v.s*(1.5+i()*6.5),I.tv=m.cv+(i()-.5)*9,I.wait=1.5+i()*3);let P=I.tu,C=I.tv,L=2.6;!x.holder&&!x.shot&&I===x.chaser&&(P=x.loose[0],C=x.loose[1],L=4),h(I,...m.toWorld(P,C),L,N),Math.hypot(I.vx,I.vz)<.3&&u(I,...m.toWorld(v.u,m.cv),N)}let b=m.toWorld(v.u,m.cv),T=t.terrainAt(...b)+3.05;if(x.holder){let I=x.holder;x.hold-=N;let P=I.x+Math.sin(I.yaw+.6)*.4,C=I.z+Math.cos(I.yaw+.6)*.4;y.position.set(P,I.y+.15+Math.abs(Math.sin(x.t*7))*.8,C),x.hold<=0&&(u(I,...b,1),x.shot={from:[P,I.y+2.2,C],t:0,dur:1+i()*.3,make:i()<.45},x.holder=null)}else if(x.shot){let I=x.shot;I.t+=N;let P=Math.min(1,I.t/I.dur),C=b[0]+(I.make?0:(i()-.5)*.3),L=b[1];if(y.position.set(I.from[0]+(C-I.from[0])*P,I.from[1]+(T+.1-I.from[1])*P+Math.sin(P*Math.PI)*2.2,I.from[2]+(L-I.from[2])*P),P>=1){let O=v.u-v.s*(1+i()*3),F=m.cv+(i()-.5)*4;x.loose=[O,F],x.shot=null;let W=1/0;for(let G of E){let[k,z]=m.toWorld(O,F),K=Math.hypot(G.x-k,G.z-z);K<W&&(W=K,x.chaser=G)}x.fall=.6}}else{let[I,P]=m.toWorld(...x.loose);x.fall=Math.max(0,x.fall-N),y.position.set(I,t.terrainAt(I,P)+.12+Math.abs(Math.sin(x.t*6))*x.fall*2,P),Math.hypot(x.chaser.x-I,x.chaser.z-P)<.7&&(x.holder=x.chaser,x.hold=1.5+i()*3)}},a.push(x)}for(let p of _){let m=Ch(p.pts);if(m.W<100||m.H<40)continue;let M=m.H/2,S=m.W-m.H,v=10+(i()*6|0),R=[];for(let x=0;x<v;x++){let N=f(Dl[i()*Dl.length|0],Ul[i()*Ul.length|0]),b=i()<.25;R.push({a:N,s:i(),lane:.9+(i()*4|0)*1.22,speed:b?1.3+i()*.3:2.7+i()*1.8})}let E=(x,N)=>{let b=M-N,T=2*S+2*Math.PI*b,I=(x%1+1)%1*T,P=m.cu,C=m.cv,L=S/2;if(I<S)return[P-L+I,C+b];if(I-=S,I<Math.PI*b){let F=I/b;return[P+L+Math.sin(F)*b,C+Math.cos(F)*b]}if(I-=Math.PI*b,I<S)return[P+L-I,C-b];I-=S;let O=I/b;return[P-L-Math.sin(O)*b,C-Math.cos(O)*b]},y={update(x){for(let N of R){let b=M-N.lane,T=2*S+2*Math.PI*b;N.s+=N.speed*x/T;let[I,P]=m.toWorld(...E(N.s,N.lane)),C=N.a,L=I-C.x,O=P-C.z;Math.abs(L)+Math.abs(O)>1e-4&&(C.yaw=Math.atan2(L,O)),C.x=I,C.z=P,C.y=t.terrainAt(I,P)+.02,C.phase+=x*(N.speed>2?7+N.speed*1.6:N.speed*4.4),C.amp=N.speed>2?Math.min(1.7,.7+N.speed*.22):1}}};y.update(.01),a.push(y)}return{athletes:r,update(p){let m=Math.min(p,.05);for(let M of a)M.update(m)}}}var Ih=[["#f0f0f0",32],["#b8bcc0",20],["#4a4c50",14],["#151618",14],["#1f2f52",4],["#a3191f",4],["#2f62a8",3],["#cdbb98",3],["#2f5a3f",2],["#e2c23a",1],["#d06a2a",1],["#7a2f5a",1]];function Lv(){let n=[],t=(a,o,l,c,f,h,u)=>n.push([new $t(a,o,l).translate(c,f+o/2,h),u]);t(1.78,.62,4.5,0,.32,0,"#ffffff"),t(1.6,.5,2.3,0,.94,-.25,"#ffffff"),t(1.62,.42,2,0,.98,-.25,"#1c242b"),t(1.5,.4,.05,0,1,.92,"#1c242b"),t(1.5,.36,.05,0,1,-1.42,"#1c242b"),t(1.8,.16,4.54,0,.3,0,"#2a2c30");for(let a of[-1,1])t(.34,.12,.05,a*.62,.72,2.26,"#f2f0e6"),t(.34,.12,.05,a*.62,.74,-2.26,"#b0181e");for(let a of[-1,1])for(let o of[-1,1])n.push([new he(.33,.33,.24,12).rotateZ(Math.PI/2).translate(a*.8,.33,o*1.45),"#111111"]);let e=[],i=[],s=[];for(let[a,o]of n){let l=a.index?a.toNonIndexed():a;e.push(...l.attributes.position.array),i.push(...l.attributes.normal.array);let c=new zt(o).convertSRGBToLinear();for(let f=0;f<l.attributes.position.count;f++)s.push(c.r,c.g,c.b)}let r=new ce;return r.setAttribute("position",new Bt(e,3)),r.setAttribute("normal",new Bt(i,3)),r.setAttribute("color",new Bt(s,3)),r}function Zf(n,t){let e=$e(9191),i=Ih.reduce((u,d)=>u+d[1],0),s=()=>{let u=e()*i;for(let[d,g]of Ih)if((u-=g)<0)return d;return Ih[0][0]},r=[];for(let u of t.areas){if(u.k!=="parking")continue;let d=Fi(u.pts),g=d.x1-d.x0,_=d.z1-d.z0;if(_<5.5||g<5)continue;let p=Math.cos(d.ang),m=Math.sin(d.ang),M=(v,R)=>[v*p-R*m,v*m+R*p],S=_>=11?[[d.z0+3,1],[d.z1-3,-1]]:[[d.z0+3,1]];for(let[v,R]of S)for(let E=d.x0+2.25;E<d.x1-1;E+=2.5){let y=[[E-1,v-2.3],[E+1,v-2.3],[E-1,v+2.3],[E+1,v+2.3]].map(([I,P])=>M(I,P));if(!y.every(([I,P])=>Ks(I,P,u.pts)))continue;let[x,N]=M(E,v),b=t.terrainAt(x,N);if(t.roofAt(x,N)>b+1||y.some(([I,P])=>t.roofAt(I,P)>b+1)||e()>.72)continue;let T=e()<.8?R:-R;r.push({x,z:N,y:b,yaw:-d.ang+(T>0?0:Math.PI)+(e()-.5)*.06,col:s(),mpv:e()<.16})}}if(!r.length)return{count:0};let a=new Rt({vertexColors:!0,roughness:.32,metalness:.45}),o=new ke(Lv(),a,r.length),l=new ee,c=new De,f=new U(0,1,0),h=new zt;return r.forEach((u,d)=>{l.compose(new U(u.x,u.y+.12,u.z),c.setFromAxisAngle(f,u.yaw),new U(1,u.mpv?1.28:1,u.mpv?1.06:1)),o.setMatrixAt(d,l),o.setColorAt(d,h.set(u.col))}),o.castShadow=o.receiveShadow=!0,n.add(o),{count:r.length}}var Ut=n=>document.getElementById(n),ti=Ut("world"),Nv=Ut("loader"),np=Ut("loader-text"),xe=window.CUHK_GEO,Dv=()=>new Promise(n=>setTimeout(n,0));async function ir(n){let t=Uint8Array.from(atob(n),i=>i.charCodeAt(0)),e=new Blob([t]).stream().pipeThrough(new DecompressionStream("gzip"));return new Uint8Array(await new Response(e).arrayBuffer())}var ya=(n,t)=>new t(n.buffer,n.byteOffset,n.byteLength/t.BYTES_PER_ELEMENT),Vn=new bl({canvas:ti,antialias:!0,reversedDepthBuffer:!0,logarithmicDepthBuffer:!0});Vn.setPixelRatio(Math.min(devicePixelRatio,1.5));Vn.outputColorSpace=He;Vn.toneMapping=Qr;Vn.shadowMap.enabled=!0;Vn.shadowMap.type=Io;var ip=Vn.capabilities.getMaxAnisotropy(),Re=new Cr;Re.fog=new Rr(13622760,900,3800);var mn=new dn(60,1,.3,9e3),sp=new Xr(14412031,5922888,1.1);Re.add(sp);var Ln=new $r(16773596,2.2);Ln.castShadow=!0;Ln.shadow.mapSize.set(2048,2048);Object.assign(Ln.shadow.camera,{left:-200,right:200,top:200,bottom:-200,near:10,far:1600});Ln.shadow.bias=-4e-4;Ln.shadow.normalBias=.5;Re.add(Ln,Ln.target);var Uv=new U(-300,520,260),Fh={top:{value:new zt(6200278)},bottom:{value:new zt(13622760)}};Re.add(new Ht(new xn(8e3,32,16),new In({uniforms:Fh,side:tn,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:"uniform vec3 top; uniform vec3 bottom; varying vec3 vP; void main(){ float h = clamp(normalize(vP).y * 2.5, 0.0, 1.0); gl_FragColor = vec4(mix(bottom, top, h), 1.0); }"})));var rp={value:0},ps=[],ap=new Map,[gi,xi,Oh,Bh]=xe.area,pn=null,op=null;function Fv(n,t){let e=ap.get(`${Math.floor((n-gi)/750)},${Math.floor((t-xi)/600)}`);if(e)return e;for(let i of ps)if(n>=i.x0&&t>=i.z0&&n<=i.x0+750&&t<=i.z0+600)return i;return null}function _i(n,t){let e=Fv(n,t);if(!e)return 0;let i=Math.min(Math.max((n-e.x0)/e.step,0),e.nx-1.0001),s=Math.min(Math.max((t-e.z0)/e.step,0),e.nz-1.0001),r=Math.floor(i),a=Math.floor(s),o=i-r,l=s-a,c=e.heights,f=e.nx,h=c[a*f+r],u=c[a*f+r+1],d=c[(a+1)*f+r],g=c[(a+1)*f+r+1];return o+l<=1?h+(u-h)*o+(d-h)*l:g+(d-g)*(1-o)+(u-g)*(1-l)}function lp(n,t,e){if(!n)return 0;let i=Math.floor((t-n.x0)/n.cell),s=Math.floor((e-n.z0)/n.cell);return i<0||s<0||i>=n.nx||s>=n.nz?0:n.h[s*n.nx+i]/10}var ar=(n,t)=>lp(pn,n,t),cp=(n,t)=>lp(op,n,t),An={terrainAt:_i,roofAt:ar,deckAt:cp,maxAniso:ip,roads:[],areas:[]};async function Ov(n){let{nx:t,nz:e,step:i}=n.terrain,s=ya(await ir(n.terrain.h),Uint16Array),r=new Float32Array(t*e);for(let o=0;o<s.length;o++)r[o]=s[o]/50-20;let a={name:n.name,src:n,x0:n.cx-375,z0:n.cz-300,nx:t,nz:e,step:i,heights:r};return ps.push(a),ap.set(`${Math.round((a.x0-gi)/750)},${Math.round((a.z0-xi)/600)}`,a),a}var Jf=null,hp=[];async function Bv(n){let{nx:t,nz:e,step:i,heights:s,x0:r,z0:a}=n,o=new Float32Array(t*e*3),l=new Float32Array(t*e*2);for(let p=0;p<e;p++)for(let m=0;m<t;m++){let M=p*t+m;o.set([r+m*i,s[M],a+p*i],M*3),l.set([m*i/750,1-p*i/600],M*2)}let c=new Uint32Array((t-1)*(e-1)*6),f=0;for(let p=0;p<e-1;p++)for(let m=0;m<t-1;m++){let M=p*t+m,S=M+1,v=M+t,R=v+1;c.set([M,v,S,S,v,R],f),f+=6}let h=new ce;h.setAttribute("position",new ve(o,3)),h.setAttribute("uv",new ve(l,2)),h.setIndex(new ve(c,1)),h.computeVertexNormals();let{tex:u,canvas:d}=gf(n,xe,An,pn);n.groundCanvas=d;let g=new Ht(h,_f(u));g.receiveShadow=!0,Re.add(g);let _=n.src;if(_.bld){let p=ya(await ir(_.bld.pos),Int16Array),m=ya(await ir(_.bld.idx),Uint32Array),M=hf(_,p,m);hp.push(M);let S=new Ht(M,Jf||(Jf=cf(rp,ip)));S.castShadow=S.receiveShadow=!0,Re.add(S)}}(()=>{let n=new gn(2e4,2e4),t=n.attributes.position,e=n.attributes.uv;for(let s=0;s<t.count;s++)e.setXY(s,t.getX(s),-t.getY(s));let i=new Ht(n,Cl(4157318));i.material.side=$n,i.rotation.x=-Math.PI/2,i.position.y=.3,i.receiveShadow=!0,Re.add(i)})();(()=>{let n=(gi+Oh)/2,t=(xi+Bh)/2,e=new gn(14e3,14e3,160,160);e.rotateX(-Math.PI/2);let i=e.attributes.position,s=(r,a)=>Math.sin(r*.0021)*Math.cos(a*.0017)+.5*Math.sin(r*.0053+a*.0041)+.25*Math.cos(r*.011-a*.009);for(let r=0;r<i.count;r++){let a=i.getX(r)+n,o=i.getZ(r)+t,l=Math.max(gi-a,0,a-Oh),c=Math.max(xi-o,0,o-Bh),f=Math.hypot(l,c),h=Math.atan2(-(o-t),a-n),u=Math.max(0,Math.cos(h-.35)),d=Math.min(1,f/600)*(1-Math.pow(u,3)*.95),g=f<30?-30:d*(140+260*(.6+.4*s(a,o)))-6;i.setXYZ(r,a,g,o)}e.computeVertexNormals(),Re.add(new Ht(e,new Rt({color:6257228,roughness:1,flatShading:!0})))})();var Nn={landmark:{color:"#ffb547",zh:"\u5730\u6A19",en:"Landmarks"},college:{color:"#ff7ad9",zh:"\u66F8\u9662",en:"Colleges"},library:{color:"#7fe9ff",zh:"\u5716\u66F8\u9928",en:"Libraries"},academic:{color:"#9fc8ff",zh:"\u6559\u5B78\u6A13",en:"Academic"},hostel:{color:"#b8f27a",zh:"\u5BBF\u820D",en:"Hostels"},sports:{color:"#3dffa2",zh:"\u904B\u52D5",en:"Sports"},food:{color:"#ffd36b",zh:"\u98EF\u5802",en:"Food"},transport:{color:"#ff9f6b",zh:"\u4EA4\u901A",en:"Transport"},bus:{color:"#f5c518",zh:"\u6821\u5DF4\u7AD9",en:"Bus stop"}},up=15,dp=4.1,tr=[];for(let n=0;n<24;n++){let[t,e]=ge(512,140),i=new Qi(t);i.colorSpace=He;let s=new Pr(new Hs({map:i,depthTest:!1,transparent:!0}));s.scale.set(up,dp,1),s.renderOrder=10,s.visible=!1,s.userData={c:t,g:e,tex:i,key:null},Re.add(s),tr.push(s)}function zv(n,t){let{c:e,g:i,tex:s}=n.userData,r=(Nn[t.c]||Nn.landmark).color;i.clearRect(0,0,e.width,e.height),i.textAlign="center",i.shadowColor="rgba(0,0,0,.85)",i.shadowBlur=10,i.font="bold 27px 'PingFang HK','Microsoft JhengHei',sans-serif",i.fillStyle="#fff",i.fillText(t.zh||t.en,256,82,500),i.font="600 24px 'Segoe UI',sans-serif",i.fillStyle=r,t.zh&&t.en&&i.fillText(t.en,256,112,500),s.needsUpdate=!0,n.userData.key=t}var Hv=(xe.stations||[]).map(n=>({...n,c:"transport",station:!0})),_a=0;function kv(n,t){if(_a-=n,_a>0)return;_a=.3;let e=Q.mode!=="attract",i=e?340:900,s=[];for(let o of _p){if(!(o.zh||o.en))continue;let l=Math.hypot(o.x-t.x,o.z-t.z);o.c==="bus"&&(!e||l>110)||l<i&&(e||o.a>1500&&o.campus)&&s.push([l/Math.sqrt(Math.max(o.a,100)),o])}for(let o of Hv)s.push([0,o]);s.sort((o,l)=>o[0]-l[0]);let r=[];for(let[,o]of s){if(r.length>=tr.length)break;r.some(l=>l.zh===o.zh&&l.en===o.en&&Math.hypot(l.x-o.x,l.z-o.z)<250)||r.push(o)}for(let o of tr)o.userData.key&&!r.includes(o.userData.key)&&(o.visible=!1,o.userData.key=null);for(let o of r){if(tr.some(c=>c.userData.key===o))continue;let l=tr.find(c=>!c.userData.key);if(!l)break;zv(l,o),l.position.set(o.x,o.top+(o.station?14:o.c==="bus"?3:8),o.z),l.visible=!0}let a=e?1:2.4;for(let o of tr){let l=o.userData.key?.c==="bus"?.45:1;o.scale.set(up*a*l,dp*a*l,1)}}var Fe=null;function Gv(){if(!xe.rails?.length)return;let n=xe.rails.map(f=>f.slice()),t=(f,h)=>Math.hypot(f[0]-h[0],f[2]-h[2])<2,e=[],i=new Set;for(let f=0;f<n.length;f++){if(i.has(f))continue;i.add(f);let h=n[f].slice();for(let d=!0;d;){d=!1;for(let g=0;g<n.length;g++){if(i.has(g))continue;let _=n[g];if(t(h.at(-1),_[0]))h=h.concat(_.slice(1));else if(t(h.at(-1),_.at(-1)))h=h.concat(_.slice(0,-1).reverse());else if(t(h[0],_.at(-1)))h=_.slice(0,-1).concat(h);else if(t(h[0],_[0]))h=_.slice(1).reverse().concat(h);else continue;i.add(g),d=!0}}let u=h.reduce((d,g,_)=>_?d+Math.hypot(g[0]-h[_-1][0],g[2]-h[_-1][2]):0,0);u>(e.len||0)&&(e=h,e.len=u)}if(e.len<200)return;let s=new Or(e.map(([f,h,u])=>new U(f,Math.max(h,1)+.5,u)),!1,"centripetal"),r=new Ae,a=new Rt({color:15330543,metalness:.4,roughness:.35}),o=new Rt({color:2056110}),l=new Rt({color:1779248,metalness:.6,roughness:.15,emissive:16773840,emissiveIntensity:0}),c=[];for(let f=0;f<6;f++){let h=new Ae,u=new Ht(new $t(3.1,3.6,23.5),a);u.position.y=2.4,u.castShadow=!0;let d=new Ht(new $t(3.15,.4,23.55),o);d.position.y=1.5;let g=new Ht(new $t(3.15,1.1,21),l);g.position.y=2.9,h.add(u,d,g),r.add(h),c.push(h)}Re.add(r),Fe={curve:s,len:s.getLength(),s:30,dir:1,cars:c,glass:l}}function Vv(n){Fe&&(Fe.s+=Fe.dir*22*n,Fe.s>Fe.len-30&&(Fe.s=Fe.len-30,Fe.dir=-1),Fe.s<150&&(Fe.s=150,Fe.dir=1),Fe.cars.forEach((t,e)=>{let i=yl.clamp(Fe.s-Fe.dir*e*24,1,Fe.len-2),s=Fe.curve.getPointAt(i/Fe.len),r=Fe.curve.getPointAt((i+1)/Fe.len);t.position.copy(s),t.lookAt(r.x,s.y,r.z)}))}var Wv=new ns(9,.7,10,40),mi=xe.checkpoints.map((n,t,e)=>{let i=new Rt({color:4063138,emissive:4063138,emissiveIntensity:.8,transparent:!0,opacity:.35});t===e.length-1&&(i.color.set(16727435),i.emissive.set(16727435));let s=new Ht(Wv,i);s.position.set(...n);let r=e[Math.min(t+1,e.length-1)],a=e[Math.max(t-1,0)];return s.rotation.y=Math.atan2(r[0]-a[0],r[2]-a[2]),Re.add(s),s}),yn=new Ae,fp=new Ht(new $t(.5,.18,.7),new Rt({color:1778227,metalness:.4,roughness:.4})),pp=new Ht(new $t(.18,.14,.12),new Rt({color:657930}));pp.position.set(0,-.05,-.4);yn.add(fp,pp);var mp=[],gp=[];for(let[n,t,e]of[[-.55,-.55,58879],[.55,-.55,58879],[-.55,.55,16727435],[.55,.55,16727435]]){let i=new Ht(new $t(.08,.06,.8),fp.material);i.position.set(n/2,0,t/2),i.rotation.y=Math.atan2(n,t);let s=new Ht(new he(.07,.07,.12,10),new Rt({color:4475733,metalness:.7}));s.position.set(n,.05,t);let r=new Ht(new $t(.62,.01,.06),new Rt({color:14540253,transparent:!0,opacity:.7}));r.position.set(n,.12,t);let a=new Ai({color:e}),o=new Ht(new xn(.04,8,8),a);o.position.set(n,-.02,t),gp.push(a),yn.add(i,s,r,o),mp.push(r)}yn.traverse(n=>{n.isMesh&&(n.castShadow=!0)});yn.scale.setScalar(1.6);Re.add(yn);var Xv=new Set(["University Station","University Station Piazza","University"]),Ph=(xe.stations||[]).find(n=>n.en==="University"),qv=n=>Ph&&Math.hypot(n.x-Ph.x,n.z-Ph.z)<60,xp=n=>Xv.has(n.en)||(xe.campus?Bl(n.x,n.z,xe.campus):!0)&&(n.c==="bus"||!qv(n)),_p=xe.labels.filter(xp),Je=xe.places.filter(xp);{let n=Je.findIndex(t=>t.en==="University Station Piazza");n>0&&Je.unshift(...Je.splice(n,1))}var Oi=Je.find(n=>n.en==="University Station Piazza"),cn=(()=>{let n=Je.find(t=>t.en==="University Library")||Je[0];return new Vt(n?n.x:0,n?n.z:0)})(),Q={mode:"attract",pos:new U,vel:new U,yaw:0,camPitch:.25,fpv:!1,night:!1,race:null,attractT:0,follow:null},yp=null,Kf=null,xa=null,Oe=null,Qf=null,Fl=null,sr={},Bi={lx:0,ly:0,rx:0,ry:0};addEventListener("keydown",n=>{if(Q.mode==="attract")return;if(n.target.tagName==="INPUT"){n.key==="Escape"&&rr();return}if(n.key==="Escape"&&!Ut("picker").hidden){rr();return}[" ","ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Tab"].includes(n.key)&&n.preventDefault();let t=n.key.length===1?n.key.toLowerCase():n.key;sr[t]||(t==="c"&&Tp(),t==="n"&&Ap(),t==="r"&&Ep(),t==="b"&&Sp(),t==="t"&&Vh("spot"),t==="Escape"&&wp(),Q.mode==="follow"&&"wasd ".includes(t)&&t.length===1&&Ma()),sr[t]=!0});addEventListener("keyup",n=>{sr[n.key.length===1?n.key.toLowerCase():n.key]=!1});addEventListener("blur",()=>{for(let n in sr)sr[n]=!1});var er=null;ti.addEventListener("pointerdown",n=>{Q.mode==="attract"||n.pointerType==="touch"||(er={x:n.clientX,y:n.clientY},ti.setPointerCapture(n.pointerId))});ti.addEventListener("pointermove",n=>{er&&(Q.yaw-=(n.clientX-er.x)*.004,Q.camPitch=yl.clamp(Q.camPitch+(n.clientY-er.y)*.003,-.3,1.2),er={x:n.clientX,y:n.clientY})});ti.addEventListener("pointerup",()=>{er=null});function vp(n,t){let e=n.querySelector("i"),i=null,s=0,r=0,a=l=>{if(l.pointerId!==i)return;let c=(l.clientX-s)/50,f=(l.clientY-r)/50,h=Math.hypot(c,f);h>1&&(c/=h,f/=h),e.style.transform=`translate(${c*40}px, ${f*40}px)`,t(c,f)};n.addEventListener("pointerdown",l=>{i=l.pointerId;let c=n.getBoundingClientRect();s=c.left+c.width/2,r=c.top+c.height/2,n.setPointerCapture(i),a(l)}),n.addEventListener("pointermove",a);let o=l=>{l.pointerId===i&&(i=null,e.style.transform="",t(0,0))};n.addEventListener("pointerup",o),n.addEventListener("pointercancel",o)}vp(Ut("joy-left"),(n,t)=>{Bi.lx=n,Bi.ly=t,Q.mode==="follow"&&Math.hypot(n,t)>.3&&Ma()});vp(Ut("joy-right"),(n,t)=>{Bi.rx=n,Bi.ry=t});function Ol(n){let t=Math.max(_i(n.x,n.z),cp(n.x,n.z),.3);if(n.y<t+.6)return{ground:t};let e=ar(n.x,n.z);return e>t+1&&n.y<e+.6?{building:e}:null}var Lh=0;function Yv(n){let t=sr,e=(t.w?1:0)-(t.s?1:0)-Bi.ly,i=(t.d?1:0)-(t.a?1:0)+Bi.lx,s=(t[" "]||t.ArrowUp?1:0)-(t.Shift||t.ArrowDown?1:0)-Bi.ry,r=(t.ArrowLeft||t.q?1:0)-(t.ArrowRight||t.e?1:0)-Bi.rx,a=t.f?1.8:1;Q.yaw+=r*1.9*n;let o=new U(-Math.sin(Q.yaw),0,-Math.cos(Q.yaw)),l=new U(Math.cos(Q.yaw),0,-Math.sin(Q.yaw)),c=new U().addScaledVector(o,e*30*a).addScaledVector(l,i*22*a);c.y=s*20,Q.vel.addScaledVector(c,n),Q.vel.multiplyScalar(Math.pow(.35,n));let f=26*a,h=Math.hypot(Q.vel.x,Q.vel.z);h>f&&(Q.vel.x*=f/h,Q.vel.z*=f/h);let u=Q.pos.clone().addScaledVector(Q.vel,n);u.y=Math.min(u.y,650);let d=Ol(u);d?.ground!==void 0?(u.y=d.ground+.6,Q.vel.y=Math.max(0,Q.vel.y),Ol(u)||Q.pos.copy(u)):d?(Q.vel.multiplyScalar(-.35),Lh<=0&&(zi("\u{1F4A5} Bumped into a building"),Lh=1.2,Q.race&&(Q.race.penalty+=2))):Q.pos.copy(u),Lh-=n;let g=new U(Q.vel.dot(l),0,Q.vel.dot(o));yn.rotation.set(0,Q.yaw,0),yn.rotateX(-g.z*.012),yn.rotateZ(-g.x*.012),Q.race&&Jv()}function jf(n){Q.attractT+=n*.045;let t=520,e=Q.attractT;Q.pos.set(cn.x+Math.cos(e)*t,270+Math.sin(e*2)*25,cn.y+Math.sin(e)*t),Q.yaw=Math.PI-e,yn.rotation.set(0,Q.yaw,0),yn.rotateZ(.12)}function Mp(n){n&&(Q.mode==="attract"&&or(),Q.race=null,Ut("race").hidden=!0,Q.follow=n,Q.mode="follow",Ut("bus-info").hidden=!1,zi(`\u{1F68C} Following route ${n.route.ref} \xB7 press B or move to fly again`,2500))}function Ma(){Q.mode==="follow"&&(Q.mode="pilot",Q.follow=null,Q.vel.set(0,0,0),Ut("bus-info").hidden=!0)}function Sp(){Q.mode==="follow"?Ma():Vh("bus")}function $v(n){let t=Q.follow,e=new U(Math.sin(t.yaw),0,Math.cos(t.yaw)),i=t.pos.clone().addScaledVector(e,-3).add(new U(0,7,0));Q.pos.lerp(i,1-Math.pow(.02,n));let s=Math.atan2(-e.x,-e.z)-Q.yaw;s-=Math.round(s/(Math.PI*2))*Math.PI*2,Q.yaw+=s*Math.min(1,n*3),yn.rotation.set(0,Q.yaw,0),yn.rotateX(-t.v*.012)}var nr=new U;function Zv(n){let t=new U(-Math.sin(Q.yaw),0,-Math.cos(Q.yaw));if(Q.mode==="attract"){let r=new U(Q.pos.x-cn.x,0,Q.pos.z-cn.y).normalize(),a=Q.pos.clone().addScaledVector(t,-18).addScaledVector(r,14).add(new U(0,6,0));mn.position.lerp(a,1-Math.pow(.02,n)),nr.lerp(Q.pos.clone().lerp(new U(cn.x,60,cn.y),.3),1-Math.pow(.02,n)),mn.lookAt(nr);return}if(Q.fpv){mn.position.copy(Q.pos).add(new U(0,.1,0)).addScaledVector(t,.6),mn.lookAt(mn.position.clone().addScaledVector(t,10).add(new U(0,-Q.camPitch*4+.8,0)));return}let e=Q.mode==="follow"?15:9,i=Q.pos.clone().addScaledVector(t,-Math.cos(Q.camPitch)*e).add(new U(0,Math.sin(Q.camPitch)*e+1.2,0));i.y=Math.max(i.y,_i(i.x,i.z)+1,ar(i.x,i.z)+1),mn.position.lerp(i,1-Math.pow(5e-4,n));let s=Q.mode==="follow"?Q.follow.pos.clone().addScaledVector(t,6):Q.pos.clone().addScaledVector(t,4);nr.lerp(s,1-Math.pow(1e-4,n)),mn.lookAt(nr)}function bp(n,t){let e=0;for(let i=.3;i<=1.35;i+=.05){let s=n.x+(t.x-n.x)*i,r=n.z+(t.z-n.z)*i;e=Math.max(e,_i(s,r)+15,ar(s,r)+12)}return e}function Ep(){Ma();let n=mi[0].position,t=mi[1]?.position||n,e=new U().subVectors(n,t).setY(0).normalize();Q.pos.copy(n).addScaledVector(e,70),Q.pos.y=Math.max(n.y,bp(n,Q.pos)),Q.vel.set(0,0,0),Q.yaw=Math.atan2(Q.pos.x-n.x,Q.pos.z-n.z),Q.race={idx:0,start:performance.now(),penalty:0},Ut("race").hidden=!1,zi("\u{1F3C1} Race started! Fly uphill through the campus rings."),va()}function va(){mi.forEach((n,t)=>{let e=Q.race&&t===Q.race.idx,i=Q.race&&t===Q.race.idx+1;n.material.opacity=e?.95:i?.55:Q.race?.12:.35,n.material.emissiveIntensity=e?2.2:.8,n.scale.setScalar(e?1.15:1)})}var Nh=n=>{let t=n/1e3;return`${String(Math.floor(t/60)).padStart(2,"0")}:${(t%60).toFixed(1).padStart(4,"0")}`};function Jv(){let n=Q.race;if(mi[n.idx].position.distanceTo(Q.pos)<10){if(n.idx++,n.idx>=mi.length){let e=performance.now()-n.start+n.penalty*1e3,i=+localStorage.getItem("cuhk-race-best")||1/0;e<i&&localStorage.setItem("cuhk-race-best",e),zi(`\u{1F3C6} Finished in ${Nh(e)}${e<i?" \u2014 new record!":""}`,5e3),Q.race=null,Ut("race").hidden=!0,va();return}zi(`\u2705 Checkpoint ${n.idx}/${mi.length}`,1200),va()}let t=+localStorage.getItem("cuhk-race-best");Ut("race").innerHTML=`CP <b>${n.idx+1}/${mi.length}</b> \xB7 <b>${Nh(performance.now()-n.start+n.penalty*1e3)}</b>${t?` \xB7 Best ${Nh(t)}`:""}`}var tp;function zi(n,t=2e3){let e=Ut("toast");e.textContent=n,e.classList.add("show"),clearTimeout(tp),tp=setTimeout(()=>e.classList.remove("show"),t)}function Bl(n,t,e){let i=!1;for(let s=0,r=e.length-1;s<e.length;r=s++){let[a,o]=e[s],[l,c]=e[r];o>t!=c>t&&n<(l-a)*(t-o)/(c-o)+a&&(i=!i)}return i}function Kv(n){let t=Oi&&Math.hypot(n.x-Oi.x,n.z-Oi.z)<120;if(xe.campus&&!t&&!Bl(n.x,n.z,xe.campus))return"\u6C99\u7530 Sha Tin";let e=null,i=60;for(let s of _p){if(!(s.zh||s.en)||s.c==="bus")continue;let r=Math.hypot(s.x-n.x,s.z-n.z)-s.r*.5;r<i&&(i=r,e=s)}return e?`${i<5?"Above":"Near"} ${e.zh} ${e.en}`.trim():xe.campus&&Bl(n.x,n.z,xe.campus)?"\u9999\u6E2F\u4E2D\u6587\u5927\u5B78 CUHK campus":"\u6C99\u7530 Sha Tin"}var Ze=.5,[zh,ln]=ge(Math.ceil((Oh-gi)*Ze),Math.ceil((Bh-xi)*Ze));function Qv(){ln.fillStyle="#24485c",ln.fillRect(0,0,zh.width,zh.height);for(let r of ps){let[a,o]=ge(r.nx,r.nz),l=o.createImageData(r.nx,r.nz);for(let c=0;c<r.heights.length;c++){let f=r.heights[c],h=f<.6,u=Math.min(1,f/300);l.data.set(h?[36,72,92,255]:[48+u*60,72+u*50,46+u*30,255],c*4)}o.putImageData(l,0,0),ln.drawImage(a,(r.x0-gi)*Ze,(r.z0-xi)*Ze,750*Ze,600*Ze)}let n=(r,a)=>[(r-gi)*Ze,(a-xi)*Ze],t={water:"#2d6f8a",pool:"#4fc3dd",lawn:"#5f8f45",stadium:"#5f8f45",track:"#b0473a",plaza:"#9c968c",parking:"#6b6d72",urban:"#6f6d66"};for(let r of An.areas){let a=t[r.k]||(r.k.startsWith("pitch")?"#4f9a4a":null);a&&(ln.fillStyle=a,ln.beginPath(),r.pts.forEach(([o,l],c)=>c?ln.lineTo(...n(o,l)):ln.moveTo(...n(o,l))),ln.fill())}ln.lineCap="round";for(let r of An.roads){let a=["main","oneway","motorway"].includes(r.mat);ln.strokeStyle=a?"#e8e2d0":r.mat==="service"?"#c9c4b6":"rgba(220,170,150,.7)",ln.lineWidth=Math.max(.8,r.w*Ze),ln.beginPath(),r.pts.forEach(([o,l],c)=>c?ln.lineTo(...n(o,l)):ln.moveTo(...n(o,l))),ln.stroke()}let[e,i]=ge(pn.nx,pn.nz),s=i.createImageData(pn.nx,pn.nz);for(let r=0;r<pn.h.length;r++)pn.h[r]>0&&s.data.set([226,222,212,255],r*4);i.putImageData(s,0,0),ln.drawImage(e,(pn.x0-gi)*Ze,(pn.z0-xi)*Ze,pn.nx*pn.cell*Ze,pn.nz*pn.cell*Ze)}var de=Ut("minimap").getContext("2d");function jv(){let n=de.canvas.width,t=420*Ze;de.clearRect(0,0,n,n),de.save(),de.beginPath(),de.arc(n/2,n/2,n/2,0,Math.PI*2),de.clip(),de.fillStyle="#24485c",de.fillRect(0,0,n,n);let e=(Q.pos.x-gi)*Ze,i=(Q.pos.z-xi)*Ze;de.drawImage(zh,e-t/2,i-t/2,t,t,0,0,n,n);let s=n/t,r=(a,o)=>[n/2+(a-Q.pos.x)*Ze*s,n/2+(o-Q.pos.z)*Ze*s];if(Oe)for(let a of Oe.buses){let[o,l]=r(a.pos.x,a.pos.z);o<-10||l<-10||o>n+10||l>n+10||(de.fillStyle=a.route.colour,de.strokeStyle="#000",de.lineWidth=1.5,de.beginPath(),de.arc(o,l,a===Q.follow?6:4,0,Math.PI*2),de.fill(),de.stroke())}if(Q.race){let a=mi[Q.race.idx].position;de.fillStyle="#3dffa2",de.beginPath(),de.arc(...r(a.x,a.z),5,0,Math.PI*2),de.fill()}de.translate(n/2,n/2),de.rotate(-Q.yaw),de.fillStyle="#fff",de.strokeStyle="#000",de.beginPath(),de.moveTo(0,-9),de.lineTo(6,7),de.lineTo(0,3),de.lineTo(-6,7),de.closePath(),de.fill(),de.stroke(),de.restore()}var Dh=0;function tM(n){if(Dh-=n,Dh>0)return;Dh=.1;let t=Math.max(_i(Q.pos.x,Q.pos.z),0),e=Q.mode==="follow"?Q.follow.v:Q.vel.length();if(Ut("hud-alt").textContent=`${(Q.pos.y-t).toFixed(0)} m AGL \xB7 ${Q.pos.y.toFixed(0)} mPD`,Ut("hud-spd").textContent=(e*3.6).toFixed(0),Ut("hud-loc").textContent=Kv(Q.pos),Q.mode==="follow"){let i=Q.follow;Ut("bus-info").innerHTML=`<span class="bus-ref" style="background:${i.route.colour};display:inline-grid;width:30px;height:30px;font-size:1rem;margin-right:8px;vertical-align:middle">${i.route.ref}</span><b>${i.route.short}</b><br>${Oe.status(i)}`}jv(),jn.kind==="bus"&&!Ut("picker").hidden&&(ep=(ep+1)%15)===0&&zl()}var ep=0;function Gh(n){let t=Math.atan2(n.z-cn.y,n.x-cn.x)||Math.PI/2,e=Math.max(55,n.r+45),i=new U(n.x+Math.cos(t)*e,0,n.z+Math.sin(t)*e);for(i.y=Math.max(n.top+22,bp(n,i));Ol(i);)i.y+=6;return{pos:i,yaw:Math.atan2(i.x-n.x,i.z-n.z)}}function eM(){if(!Oi)return Gh(Je[0]);let n=new Vt(cn.x-Oi.x,cn.y-Oi.z).normalize(),t=new U(Oi.x-n.x*30,0,Oi.z-n.y*30),e=_i(t.x,t.z)+14;for(let i=0;i<=60;i+=4){let s=t.x+n.x*i,r=t.z+n.y*i;i<=20&&(e=Math.max(e,ar(s,r)+6))}for(t.y=e;Ol(t);)t.y+=3;return{pos:t,yaw:Math.atan2(-n.x,-n.y)}}function or(n){Q.mode="pilot",Q.follow=null,Ut("bus-info").hidden=!0,document.body.classList.add("piloting"),Ut("hud").hidden=!1;let t=n||eM();Q.pos.copy(t.pos),Q.yaw=t.yaw,Q.vel.set(0,0,0),mn.position.copy(Q.pos).add(new U(Math.sin(Q.yaw)*9,4,Math.cos(Q.yaw)*9)),nr.copy(Q.pos),_a=0,va(),ti.focus(),kl()}function wp(){Q.mode="attract",Q.race=null,Q.follow=null,Ut("race").hidden=!0,Ut("bus-info").hidden=!0,Ut("hud").hidden=!0,document.body.classList.remove("piloting"),va(),_a=0,kl()}function Tp(){Q.fpv=!Q.fpv,yn.visible=!Q.fpv,zi(Q.fpv?"\u{1F3A5} FPV camera":"\u{1F3A5} Chase camera",1e3)}function Ap(){Q.night=!Q.night;let n=Q.night;Fh.top.value.set(n?330268:6200278),Fh.bottom.value.set(n?1909570:13622760),Re.fog.color.set(n?1317427:13622760),sp.intensity=n?.22:1.1,Ln.intensity=n?.3:2.2,Ln.color.set(n?9414911:16773596),rp.value=n?1:0,Fe&&(Fe.glass.emissiveIntensity=n?.9:0),yp?.setNight(n),Oe?.setNight(n),Vn.toneMappingExposure=n?1.3:1,Ut("btn-night").textContent=n?"\u2600\uFE0F Day":"\u{1F319} Night"}Ut("fly-btn").addEventListener("click",()=>or());Ut("btn-exit").addEventListener("click",wp);Ut("btn-race").addEventListener("click",Ep);Ut("btn-cam").addEventListener("click",Tp);Ut("btn-night").addEventListener("click",Ap);Ut("btn-bus").addEventListener("click",()=>Oe&&Sp());Ut("btn-teleport").addEventListener("click",()=>Vh("spot"));var jn={kind:null,cat:"all"},Uh=(n,t)=>{let e=Math.hypot(n-Q.pos.x,t-Q.pos.z);return e<1e3?`${Math.round(e)} m`:`${(e/1e3).toFixed(1)} km`};function Vh(n){if(Oe){if(!Ut("picker").hidden&&jn.kind===n)return rr();Q.mode==="attract"&&or(),jn.kind=n,jn.cat="all",Ut("picker-title").textContent=n==="spot"?"\u{1F4CD} Teleport to a spot \u50B3\u9001":"\u{1F68C} Choose a bus to ride \u63C0\u5DF4\u58EB",Ut("picker-search").value="",Ut("picker-search").placeholder=n==="spot"?"Search spots \u641C\u5C0B\u5730\u9EDE\u2026 e.g. Library, \u65B0\u4E9E":"Search route or stop \u641C\u5C0B\u8DEF\u7DDA / \u7AD9\u2026",Ut("picker-chips").innerHTML=n==="spot"?['<button class="chip active" data-c="all">All \u5168\u90E8</button>',...Object.keys(Nn).filter(t=>kh[t]).map(t=>`<button class="chip" data-c="${t}">${Nn[t].zh} ${Nn[t].en}</button>`)].join(""):"",Ut("picker").hidden=!1,zl(),Ut("picker-search").focus()}}function rr(){Ut("picker").hidden=!0,jn.kind=null,ti.focus()}function zl(){let n=Ut("picker-search").value.trim().toLowerCase(),t=Ut("picker-list"),e=t.scrollTop;if(jn.kind==="spot")t.innerHTML=Je.map((i,s)=>[i,s]).filter(([i])=>(jn.cat==="all"||i.c===jn.cat)&&(!n||`${i.zh} ${i.en}`.toLowerCase().includes(n))).slice(0,200).map(([i,s])=>{let r=Nn[i.c]||Nn.landmark;return`<button class="pick" data-i="${s}"><span class="dot" style="background:${r.color}"></span>
          <span>${i.zh||i.en}<small>${i.zh?i.en:""}${i.zh&&i.en?" \xB7 ":""}${r.en} \xB7 ${Uh(i.x,i.z)}</small></span></button>`}).join("")||'<small class="pick">No spots match \u627E\u4E0D\u5230</small>';else if(jn.kind==="bus"){let i=Oe.buses.slice().sort((r,a)=>r.pos.distanceToSquared(Q.pos)-a.pos.distanceToSquared(Q.pos)),s=i.filter(r=>!n||`${r.route.ref} ${r.route.short} ${r.route.en} ${Oe.status(r)}`.toLowerCase().includes(n));t.innerHTML=(n?"":`<button class="pick" data-b="${i[0].id}"><span class="bus-ref" style="background:#00e5ff">\u2316</span><span>Nearest bus \u6700\u8FD1\u7684\u5DF4\u58EB<small>Route ${i[0].route.ref} \xB7 ${Uh(i[0].pos.x,i[0].pos.z)}</small></span></button>`)+s.map(r=>`<button class="pick" data-b="${r.id}"><span class="bus-ref" style="background:${r.route.colour}">${r.route.ref}</span>
          <span>${r.route.short}<small>${Oe.status(r)} \xB7 ${Uh(r.pos.x,r.pos.z)}</small></span></button>`).join("")}t.scrollTop=e}Ut("picker-search").addEventListener("input",zl);Ut("picker-close").addEventListener("click",rr);Ut("picker-chips").addEventListener("click",n=>{let t=n.target.closest(".chip");t&&(jn.cat=t.dataset.c,Ut("picker-chips").querySelectorAll(".chip").forEach(e=>e.classList.toggle("active",e===t)),zl())});Ut("picker-list").addEventListener("click",n=>{let t=n.target.closest(".pick");if(t){if(t.dataset.i!==void 0){let e=Je[+t.dataset.i];rr(),Ma(),or(Gh(e)),zi(`\u{1F4CD} ${e.zh} ${e.en}`)}else if(t.dataset.b!==void 0){let e=Oe.buses.find(i=>i.id===+t.dataset.b);rr(),Mp(e)}}});var Hl=Ut("places");Hl.innerHTML=Je.map((n,t)=>{let e=Nn[n.c]||Nn.landmark;return`<button class="place" data-i="${t}" data-c="${n.c}">
    <span class="place-tag" style="background:${e.color}">${e.zh} ${e.en}</span>
    <span class="place-zh">${n.zh||n.en}</span>
    <span class="place-en">${n.zh?n.en:""}</span>
    <span class="place-meta">\u2026</span>
  </button>`}).join("");var Hh="all",kh=Je.reduce((n,t)=>(n[t.c]=(n[t.c]||0)+1,n),{});Ut("place-filters").innerHTML=[`<button class="chip active" data-c="all">All \u5168\u90E8<i>${Je.length}</i></button>`,...Object.keys(Nn).filter(n=>kh[n]).map(n=>`<button class="chip" data-c="${n}">${Nn[n].en} ${Nn[n].zh}<i>${kh[n]}</i></button>`)].join("");function Wh(){let n=Ut("place-search").value.trim().toLowerCase();Hl.querySelectorAll(".place").forEach(t=>{let e=Je[+t.dataset.i],i=Hh==="all"||e.c===Hh,s=!n||`${e.zh} ${e.en}`.toLowerCase().includes(n);t.hidden=!(i&&s)})}Ut("place-filters").addEventListener("click",n=>{let t=n.target.closest(".chip");t&&(Hh=t.dataset.c,Ut("place-filters").querySelectorAll(".chip").forEach(e=>e.classList.toggle("active",e===t)),Wh())});Ut("place-search").addEventListener("input",Wh);Wh();Hl.addEventListener("click",n=>{let t=n.target.closest(".place");if(!t)return;let e=Je[+t.dataset.i];window.scrollTo({top:0}),or(Gh(e)),zi(`\u{1F4CD} ${e.zh} ${e.en}`)});function nM(){let n=Ut("bus-routes");n.innerHTML=Oe.routes.map((t,e)=>`
    <button class="bus-route" data-i="${e}">
      <span class="bus-ref" style="background:${t.colour}">${t.ref}</span>
      <span><b>${t.short}</b><span>${(t.len/1e3).toFixed(1)} km \xB7 ${t.stops.length} stops \xB7 ${Oe.buses.filter(i=>i.route===t).length} bus${Oe.buses.filter(i=>i.route===t).length>1?"es":""}</span></span>
    </button>`).join(""),n.addEventListener("click",t=>{let e=t.target.closest(".bus-route");if(!e)return;let i=Oe.routes[+e.dataset.i],s=Oe.buses.find(r=>r.route===i);window.scrollTo({top:0}),or({pos:s.pos.clone().add(new U(0,12,0)),yaw:s.yaw+Math.PI}),Mp(s)})}function kl(){let n=ti.clientWidth,t=ti.clientHeight;Vn.setSize(n,t,!1),mn.aspect=n/t,mn.updateProjectionMatrix()}addEventListener("resize",kl);kl();var Rp=!0;new IntersectionObserver(([n])=>{Rp=n.isIntersecting}).observe(ti);async function iM(){let n=async r=>{np.textContent=r,await Dv()};pn={...xe.roof,h:ya(await ir(xe.roof.h),Uint16Array)},op={...xe.roof,h:ya(await ir(xe.deck.h),Uint16Array)},await n("Reading terrain\u2026");for(let r of xe.tiles)await Ov(r);Object.assign(An,Mf(xe));for(let r=0;r<ps.length;r++)await n(`Painting ground & buildings\u2026 ${r+1}/${ps.length}`),await Bv(ps[r]);await n("Laying roads, paths and bridges\u2026"),yp=vf(An,Re),uf(Re,hp,ar),xf(An,Re,xe.campus),Vf(Re,xe,An),Zf(Re,An),await n("Planting trees\u2026"),Kf=await Af(Re,await ir(xe.trees.data),xe.trees.n),await n("Students heading to class\u2026"),Fl=$f(Re,An,{campus:xe.campus}),xa=Nf(Re,xe,An,{athletes:Fl.athletes,stops:Th(xe)}),await n("Starting the shuttle buses\u2026"),Oe=Uf(Re,xe,An,Je),Qf=Wf(Re,xe,An,(r,a)=>{for(let o of An.areas)if(!(o.k!=="water"||r<o.bb[0]||r>o.bb[2]||a<o.bb[1]||a>o.bb[3]||!Bl(r,a,o.pts)))return Math.min(...o.pts.map(([l,c])=>_i(l,c)))+.25;return null}),Gv(),Qv(),nM(),window.__cuhk={state:Q,camera:mn,scene:Re,renderer:Vn,buses:Oe,students:xa,sports:Fl,terrainAt:_i};let e=Math.max(...ps.map(r=>r.heights.reduce((a,o)=>Math.max(a,o),0)));Ut("stat-peak").textContent=`${e.toFixed(0)} m`,Ut("stat-spots").textContent=Je.length,Ut("stat-trees").textContent=xe.trees.n.toLocaleString(),Ut("stat-students").textContent=xa.count.toLocaleString(),Ut("stat-buses").textContent=`${Oe.buses.length} \xB7 ${Oe.routes.length} routes`,Hl.querySelectorAll(".place-meta").forEach((r,a)=>{r.textContent=`ground ${_i(Je[a].x,Je[a].z).toFixed(0)} mPD`});let i=new Jr;jf(0),mn.position.set(cn.x+900,420,cn.y+700),nr.set(cn.x,60,cn.y);let s=0;Vn.setAnimationLoop(()=>{let r=Math.min(i.getDelta(),.05);if(!Rp&&Q.mode==="attract")return;s+=r,Oe.update(r,xa),Q.mode==="pilot"?Yv(r):Q.mode==="follow"?$v(r):jf(r),yn.position.copy(Q.pos);for(let l of mp)l.rotation.y+=r*60;let a=Math.sin(performance.now()/120)>.3;gp.forEach((l,c)=>l.visible=c<2||a),mi.forEach(l=>l.rotation.z+=r*.6),Vv(r),Zv(r),Kf.update(r,mn.position,s),Fl.update(r),xa.update(r,mn.position,!1,Oe.buses),Qf.update(s),yf(s);let o=Q.mode==="attract"?new U(cn.x,0,cn.y):Q.pos;kv(r,o),Ln.target.position.copy(o),Ln.position.copy(Ln.target.position).add(Uv),Q.mode!=="attract"&&tM(r),Vn.render(Re,mn)}),Nv.classList.add("done")}iM().catch(n=>{np.textContent="3D failed to load: "+n.message,console.error(n)});})();
/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */
