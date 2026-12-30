var sd=0,eu=1,rd=2;var sr=1,od=2,Jr=3,Si=0,kn=1,Mt=2,gs=0,Fs=1,ei=2,tu=3,nu=4,ad=5;var rr=100,cd=101,ld=102,hd=103,ud=104,fd=200,dd=201,pd=202,md=203,iu=204,su=205,gd=206,_d=207,xd=208,yd=209,wd=210,vd=211,Md=212,Sd=213,bd=214,wc=0,vc=1,Mc=2,Nr=3,Sc=4,bc=5,Ec=6,Tc=7,ru=0,Ed=1,Td=2,bi=0,ou=1,au=2,cu=3,lu=4,hu=5,uu=6,fu=7;var du=300,_s=301,ks=302,ia=303,sa=304,Wi=1e3,Gi=1001,Ac=1002,dn=1003,tl=1004;var pu=1005;var Nn=1006,Ad=1007;var xs=1008;var oi=1009,mu=1010,gu=1011,jr=1012,nl=1013,Ni=1014,ti=1015,Rn=1016,il=1017,sl=1018,or=1020,_u=35902,xu=35899,yu=1021,wu=1022,gi=1023,Xi=1026,Qi=1027,eo=1028,rl=1029,Vs=1030,ol=1031;var al=1033,ra=33776,oa=33777,aa=33778,ca=33779,cl=35840,ll=35841,hl=35842,ul=35843,fl=36196,dl=37492,pl=37496,ml=37488,gl=37489,la=37490,_l=37491,xl=37808,yl=37809,wl=37810,vl=37811,Ml=37812,Sl=37813,bl=37814,El=37815,Tl=37816,Al=37817,Cl=37818,Rl=37819,Il=37820,Dl=37821,Pl=36492,Ol=36494,Ul=36495,Nl=36283,Bl=36284,ha=36285,Fl=36286;var Uo=2300,Cc=2301,_c=2302,Gh=2303,Wh=2400,Xh=2401,Hh=2402;var Cd=3200,kl=3201;var Vl=0,Rd=1,ys="",gn="srgb",Ks="srgb-linear",No="linear",en="srgb";var xc=7680;var Id=519,Dd=512,Pd=513,Od=514,vu=515,Ud=516,Nd=517,Mu=518,Su=519,bu=35044;var Eu="300 es",wi=2e3,Br=2001;function $1(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var J1={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(J1.Float16Array=Float16Array);function j1(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Fr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bd(){let i=Fr("canvas");return i.style.display="block",i}var pf={},kr=null;function Bo(...i){let e="THREE."+i.shift();kr?kr("log",e,...i):console.log(e,...i)}function Fd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Rt(...i){i=Fd(i);let e="THREE."+i.shift();if(kr)kr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function Ct(...i){i=Fd(i);let e="THREE."+i.shift();if(kr)kr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function vi(...i){let e=i.join(" ");e in pf||(pf[e]=!0,Rt(...i))}function kd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Vd={[wc]:wc,[Mc]:Ec,[Sc]:Sc,[Nr]:bc,[vc]:vc,[Ec]:Mc,[Tc]:Tc,[bc]:Nr},Hi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var dh=Math.PI/180,Rc=180/Math.PI;function Ls(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Gn[i&255]+Gn[i>>8&255]+Gn[i>>16&255]+Gn[i>>24&255]+"-"+Gn[e&255]+Gn[e>>8&255]+"-"+Gn[e>>16&15|64]+Gn[e>>24&255]+"-"+Gn[t&63|128]+Gn[t>>8&255]+"-"+Gn[t>>16&255]+Gn[t>>24&255]+Gn[n&255]+Gn[n>>8&255]+Gn[n>>16&255]+Gn[n>>24&255]).toLowerCase()}function Vt(i,e,t){return Math.max(e,Math.min(t,i))}function ep(i,e){return(i%e+e)%e}function ph(i,e,t){return(1-t)*i+t*e}function Ll(i){return Math.pow(2,Math.floor(Math.log2(i)))}function zl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Ld(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function zd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=zl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var Ae=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],h=n[s+1],d=n[s+2],g=n[s+3],c=r[o+0],u=r[o+1],f=r[o+2],m=r[o+3];if(g!==m||l!==c||h!==u||d!==f){let p=l*c+h*u+d*f+g*m;p<0&&(c=-c,u=-u,f=-f,m=-m,p=-p);let _=1-a;if(p<.9995){let y=Math.acos(p),M=Math.sin(y);_=Math.sin(_*y)/M,a=Math.sin(a*y)/M,l=l*_+c*a,h=h*_+u*a,d=d*_+f*a,g=g*_+m*a}else{l=l*_+c*a,h=h*_+u*a,d=d*_+f*a,g=g*_+m*a;let y=1/Math.sqrt(l*l+h*h+d*d+g*g);l*=y,h*=y,d*=y,g*=y}}e[t]=l,e[t+1]=h,e[t+2]=d,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],d=n[s+3],g=r[o],c=r[o+1],u=r[o+2],f=r[o+3];return e[t]=a*f+d*g+l*u-h*c,e[t+1]=l*f+d*c+h*g-a*u,e[t+2]=h*f+d*u+a*c-l*g,e[t+3]=d*f-a*g-l*c-h*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(n/2),d=a(s/2),g=a(r/2),c=l(n/2),u=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=c*d*g+h*u*f,this._y=h*u*g-c*d*f,this._z=h*d*f+c*u*g,this._w=h*d*g-c*u*f;break;case"YXZ":this._x=c*d*g+h*u*f,this._y=h*u*g-c*d*f,this._z=h*d*f-c*u*g,this._w=h*d*g+c*u*f;break;case"ZXY":this._x=c*d*g-h*u*f,this._y=h*u*g+c*d*f,this._z=h*d*f+c*u*g,this._w=h*d*g-c*u*f;break;case"ZYX":this._x=c*d*g-h*u*f,this._y=h*u*g+c*d*f,this._z=h*d*f-c*u*g,this._w=h*d*g+c*u*f;break;case"YZX":this._x=c*d*g+h*u*f,this._y=h*u*g+c*d*f,this._z=h*d*f-c*u*g,this._w=h*d*g-c*u*f;break;case"XZY":this._x=c*d*g-h*u*f,this._y=h*u*g-c*d*f,this._z=h*d*f+c*u*g,this._w=h*d*g+c*u*f;break;default:Rt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],d=t[6],g=t[10],c=n+a+g;if(c>0){let u=.5/Math.sqrt(c+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-h)*u,this._z=(o-s)*u}else if(n>a&&n>g){let u=2*Math.sqrt(1+n-a-g);this._w=(d-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+h)/u}else if(a>g){let u=2*Math.sqrt(1+a-n-g);this._w=(r-h)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+d)/u}else{let u=2*Math.sqrt(1+g-n-a);this._w=(o-s)/u,this._x=(r+h)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,d=t._w;return this._x=n*d+o*a+s*h-r*l,this._y=s*d+o*l+r*a-n*h,this._z=r*d+o*h+n*l-s*a,this._w=o*d-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let h=Math.acos(a),d=Math.sin(h);l=Math.sin(l*h)/d,t=Math.sin(t*h)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(mf.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(mf.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*n),d=2*(a*t-r*s),g=2*(r*n-o*t);return this.x=t+l*h+o*g-a*d,this.y=n+l*d+a*h-r*g,this.z=s+l*g+r*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mh.copy(this).projectOnVector(e),this.sub(mh)}reflect(e){return this.sub(mh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},mh=new O,mf=new Kt,Ot=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h)}set(e,t,n,s,r,o,a,l,h){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],d=n[4],g=n[7],c=n[2],u=n[5],f=n[8],m=s[0],p=s[3],_=s[6],y=s[1],M=s[4],v=s[7],E=s[2],w=s[5],x=s[8];return r[0]=o*m+a*y+l*E,r[3]=o*p+a*M+l*w,r[6]=o*_+a*v+l*x,r[1]=h*m+d*y+g*E,r[4]=h*p+d*M+g*w,r[7]=h*_+d*v+g*x,r[2]=c*m+u*y+f*E,r[5]=c*p+u*M+f*w,r[8]=c*_+u*v+f*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],d=e[8];return t*o*d-t*a*h-n*r*d+n*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],d=e[8],g=d*o-a*h,c=a*l-d*r,u=h*r-o*l,f=t*g+n*c+s*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return e[0]=g*m,e[1]=(s*h-d*n)*m,e[2]=(a*n-s*o)*m,e[3]=c*m,e[4]=(d*t-s*l)*m,e[5]=(s*r-a*t)*m,e[6]=u*m,e[7]=(n*l-h*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return vi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gh.makeScale(e,t)),this}rotate(e){return vi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gh.makeRotation(-e)),this}translate(e,t){return vi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},gh=new Ot,gf=new Ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),_f=new Ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function tp(){let i={enabled:!0,workingColorSpace:Ks,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===en&&(s.r=fs(s.r),s.g=fs(s.g),s.b=fs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===en&&(s.r=Ur(s.r),s.g=Ur(s.g),s.b=Ur(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ys?No:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Ks]:{primaries:e,whitePoint:n,transfer:No,toXYZ:gf,fromXYZ:_f,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:e,whitePoint:n,transfer:en,toXYZ:gf,fromXYZ:_f,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),i}var Gt=tp();function fs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ur(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var mr,Ic=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=Fr("canvas")),mr.width=e.width,mr.height=e.height;let s=mr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=fs(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(fs(t[n]/255)*255):t[n]=fs(t[n]);return{data:t,width:e.width,height:e.height}}else return Rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},np=0,Vr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:np++}),this.uuid=Ls(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(_h(s[o].image)):r.push(_h(s[o]))}else r=_h(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function _h(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ic.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Rt("Texture: Unable to serialize Texture."),{})}var ip=0,xh=new O,Hn=class i extends Hi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gi,s=Gi,r=Nn,o=xs,a=gi,l=oi,h=i.DEFAULT_ANISOTROPY,d=ys){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ip++}),this.uuid=Ls(),this.name="",this.source=new Vr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ae(0,0),this.repeat=new Ae(1,1),this.center=new Ae(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xh).x}get height(){return this.source.getSize(xh).y}get depth(){return this.source.getSize(xh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==du)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Wi:e.x=e.x-Math.floor(e.x);break;case Gi:e.x=e.x<0?0:1;break;case Ac:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Wi:e.y=e.y-Math.floor(e.y);break;case Gi:e.y=e.y<0?0:1;break;case Ac:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Hn.DEFAULT_IMAGE=null;Hn.DEFAULT_MAPPING=du;Hn.DEFAULT_ANISOTROPY=1;var cn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Vt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],d=l[4],g=l[8],c=l[1],u=l[5],f=l[9],m=l[2],p=l[6],_=l[10];if(Math.abs(d-c)<.01&&Math.abs(g-m)<.01&&Math.abs(f-p)<.01){if(Math.abs(d+c)<.1&&Math.abs(g+m)<.1&&Math.abs(f+p)<.1&&Math.abs(h+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(h+1)/2,v=(u+1)/2,E=(_+1)/2,w=(d+c)/4,x=(g+m)/4,S=(f+p)/4;return M>v&&M>E?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=w/n,r=x/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=w/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-f)*(p-f)+(g-m)*(g-m)+(c-d)*(c-d));return Math.abs(y)<.001&&(y=1),this.x=(p-f)/y,this.y=(g-m)/y,this.z=(c-d)/y,this.w=Math.acos((h+u+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Vt(this.x,e.x,t.x),this.y=Vt(this.y,e.y,t.y),this.z=Vt(this.z,e.z,t.z),this.w=Vt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Vt(this.x,e,t),this.y=Vt(this.y,e,t),this.z=Vt(this.z,e,t),this.w=Vt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Vt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Dc=class extends Hi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new cn(0,0,e,t),this.scissorTest=!1,this.viewport=new cn(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Hn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Nn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vr(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends Dc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Fo=class extends Hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Pc=class extends Hn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=dn,this.minFilter=dn,this.wrapR=Gi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var _t=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,h,d,g,c,u,f,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h,d,g,c,u,f,m,p)}set(e,t,n,s,r,o,a,l,h,d,g,c,u,f,m,p){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=h,_[6]=d,_[10]=g,_[14]=c,_[3]=u,_[7]=f,_[11]=m,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/gr.setFromMatrixColumn(e,0).length(),r=1/gr.setFromMatrixColumn(e,1).length(),o=1/gr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),d=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let c=o*d,u=o*g,f=a*d,m=a*g;t[0]=l*d,t[4]=-l*g,t[8]=h,t[1]=u+f*h,t[5]=c-m*h,t[9]=-a*l,t[2]=m-c*h,t[6]=f+u*h,t[10]=o*l}else if(e.order==="YXZ"){let c=l*d,u=l*g,f=h*d,m=h*g;t[0]=c+m*a,t[4]=f*a-u,t[8]=o*h,t[1]=o*g,t[5]=o*d,t[9]=-a,t[2]=u*a-f,t[6]=m+c*a,t[10]=o*l}else if(e.order==="ZXY"){let c=l*d,u=l*g,f=h*d,m=h*g;t[0]=c-m*a,t[4]=-o*g,t[8]=f+u*a,t[1]=u+f*a,t[5]=o*d,t[9]=m-c*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let c=o*d,u=o*g,f=a*d,m=a*g;t[0]=l*d,t[4]=f*h-u,t[8]=c*h+m,t[1]=l*g,t[5]=m*h+c,t[9]=u*h-f,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let c=o*l,u=o*h,f=a*l,m=a*h;t[0]=l*d,t[4]=m-c*g,t[8]=f*g+u,t[1]=g,t[5]=o*d,t[9]=-a*d,t[2]=-h*d,t[6]=u*g+f,t[10]=c-m*g}else if(e.order==="XZY"){let c=o*l,u=o*h,f=a*l,m=a*h;t[0]=l*d,t[4]=-g,t[8]=h*d,t[1]=c*g+m,t[5]=o*d,t[9]=u*g-f,t[2]=f*g-u,t[6]=a*d,t[10]=m*g+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sp,e,rp)}lookAt(e,t,n){let s=this.elements;return ui.subVectors(e,t),ui.lengthSq()===0&&(ui.z=1),ui.normalize(),bs.crossVectors(n,ui),bs.lengthSq()===0&&(Math.abs(n.z)===1?ui.x+=1e-4:ui.z+=1e-4,ui.normalize(),bs.crossVectors(n,ui)),bs.normalize(),Ba.crossVectors(ui,bs),s[0]=bs.x,s[4]=Ba.x,s[8]=ui.x,s[1]=bs.y,s[5]=Ba.y,s[9]=ui.y,s[2]=bs.z,s[6]=Ba.z,s[10]=ui.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],d=n[1],g=n[5],c=n[9],u=n[13],f=n[2],m=n[6],p=n[10],_=n[14],y=n[3],M=n[7],v=n[11],E=n[15],w=s[0],x=s[4],S=s[8],P=s[12],I=s[1],N=s[5],W=s[9],F=s[13],$=s[2],ee=s[6],de=s[10],L=s[14],Z=s[3],G=s[7],B=s[11],z=s[15];return r[0]=o*w+a*I+l*$+h*Z,r[4]=o*x+a*N+l*ee+h*G,r[8]=o*S+a*W+l*de+h*B,r[12]=o*P+a*F+l*L+h*z,r[1]=d*w+g*I+c*$+u*Z,r[5]=d*x+g*N+c*ee+u*G,r[9]=d*S+g*W+c*de+u*B,r[13]=d*P+g*F+c*L+u*z,r[2]=f*w+m*I+p*$+_*Z,r[6]=f*x+m*N+p*ee+_*G,r[10]=f*S+m*W+p*de+_*B,r[14]=f*P+m*F+p*L+_*z,r[3]=y*w+M*I+v*$+E*Z,r[7]=y*x+M*N+v*ee+E*G,r[11]=y*S+M*W+v*de+E*B,r[15]=y*P+M*F+v*L+E*z,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],d=e[2],g=e[6],c=e[10],u=e[14],f=e[3],m=e[7],p=e[11],_=e[15],y=l*u-h*c,M=a*u-h*g,v=a*c-l*g,E=o*u-h*d,w=o*c-l*d,x=o*g-a*d;return t*(m*y-p*M+_*v)-n*(f*y-p*E+_*w)+s*(f*M-m*E+_*x)-r*(f*v-m*w+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],h=e[6],d=e[10];return t*(o*d-a*h)-n*(r*d-a*l)+s*(r*h-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],d=e[8],g=e[9],c=e[10],u=e[11],f=e[12],m=e[13],p=e[14],_=e[15],y=t*a-n*o,M=t*l-s*o,v=t*h-r*o,E=n*l-s*a,w=n*h-r*a,x=s*h-r*l,S=d*m-g*f,P=d*p-c*f,I=d*_-u*f,N=g*p-c*m,W=g*_-u*m,F=c*_-u*p,$=y*F-M*W+v*N+E*I-w*P+x*S;if($===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let ee=1/$;return e[0]=(a*F-l*W+h*N)*ee,e[1]=(s*W-n*F-r*N)*ee,e[2]=(m*x-p*w+_*E)*ee,e[3]=(c*w-g*x-u*E)*ee,e[4]=(l*I-o*F-h*P)*ee,e[5]=(t*F-s*I+r*P)*ee,e[6]=(p*v-f*x-_*M)*ee,e[7]=(d*x-c*v+u*M)*ee,e[8]=(o*W-a*I+h*S)*ee,e[9]=(n*I-t*W-r*S)*ee,e[10]=(f*w-m*v+_*y)*ee,e[11]=(g*v-d*w-u*y)*ee,e[12]=(a*P-o*N-l*S)*ee,e[13]=(t*N-n*P+s*S)*ee,e[14]=(m*M-f*E-p*y)*ee,e[15]=(d*E-g*M+c*y)*ee,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,h=r*o,d=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,d*a+n,d*l-s*o,0,h*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,d=o+o,g=a+a,c=r*h,u=r*d,f=r*g,m=o*d,p=o*g,_=a*g,y=l*h,M=l*d,v=l*g,E=n.x,w=n.y,x=n.z;return s[0]=(1-(m+_))*E,s[1]=(u+v)*E,s[2]=(f-M)*E,s[3]=0,s[4]=(u-v)*w,s[5]=(1-(c+_))*w,s[6]=(p+y)*w,s[7]=0,s[8]=(f+M)*x,s[9]=(p-y)*x,s[10]=(1-(c+m))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=gr.set(s[0],s[1],s[2]).length(),a=gr.set(s[4],s[5],s[6]).length(),l=gr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ri.copy(this);let h=1/o,d=1/a,g=1/l;return Ri.elements[0]*=h,Ri.elements[1]*=h,Ri.elements[2]*=h,Ri.elements[4]*=d,Ri.elements[5]*=d,Ri.elements[6]*=d,Ri.elements[8]*=g,Ri.elements[9]*=g,Ri.elements[10]*=g,t.setFromRotationMatrix(Ri),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=wi,l=!1){let h=this.elements,d=2*r/(t-e),g=2*r/(n-s),c=(t+e)/(t-e),u=(n+s)/(n-s),f,m;if(l)f=r/(o-r),m=o*r/(o-r);else if(a===wi)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Br)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=d,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=g,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=wi,l=!1){let h=this.elements,d=2/(t-e),g=2/(n-s),c=-(t+e)/(t-e),u=-(n+s)/(n-s),f,m;if(l)f=1/(o-r),m=o/(o-r);else if(a===wi)f=-2/(o-r),m=-(o+r)/(o-r);else if(a===Br)f=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=d,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=g,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=f,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},gr=new O,Ri=new _t,sp=new O(0,0,0),rp=new O(1,1,1),bs=new O,Ba=new O,ui=new O,xf=new _t,yf=new Kt,xn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],d=s[9],g=s[2],c=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-g,u),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(c,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return yf.setFromEuler(this),this.setFromQuaternion(yf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var ko=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},op=0,wf=new O,_r=new Kt,as=new _t,Fa=new O,vo=new O,ap=new O,cp=new Kt,vf=new O(1,0,0),Mf=new O(0,1,0),Sf=new O(0,0,1),bf={type:"added"},lp={type:"removed"},xr={type:"childadded",child:null},yh={type:"childremoved",child:null},wh=!0,vh=!0,Bn=class i extends Hi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:op++}),this.uuid=Ls(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new O,t=new xn,n=new Kt,s=new O(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new _t},normalMatrix:{value:new Ot}}),this.matrix=new _t,this.matrixWorld=new _t,this.matrixAutoUpdate=wh,this.matrixWorldAutoUpdate=vh,this.matrixWorldNeedsUpdate=!1,this.layers=new ko,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.multiply(_r),this}rotateOnWorldAxis(e,t){return _r.setFromAxisAngle(e,t),this.quaternion.premultiply(_r),this}rotateX(e){return this.rotateOnAxis(vf,e)}rotateY(e){return this.rotateOnAxis(Mf,e)}rotateZ(e){return this.rotateOnAxis(Sf,e)}translateOnAxis(e,t){return wf.copy(e).applyQuaternion(this.quaternion),this.position.add(wf.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(vf,e)}translateY(e){return this.translateOnAxis(Mf,e)}translateZ(e){return this.translateOnAxis(Sf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(as.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Fa.copy(e):Fa.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?as.lookAt(vo,Fa,this.up):as.lookAt(Fa,vo,this.up),this.quaternion.setFromRotationMatrix(as),s&&(as.extractRotation(s.matrixWorld),_r.setFromRotationMatrix(as),this.quaternion.premultiply(_r.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Ct("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(bf),xr.child=e,this.dispatchEvent(xr),xr.child=null):Ct("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(lp),yh.child=e,this.dispatchEvent(yh),yh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),as.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),as.multiply(e.parent.matrixWorld)),e.applyMatrix4(as),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(bf),xr.child=e,this.dispatchEvent(xr),xr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,e,ap),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vo,cp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){let g=l[h];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),d=o(e.images),g=o(e.shapes),c=o(e.skeletons),u=o(e.animations),f=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),g.length>0&&(n.shapes=g),c.length>0&&(n.skeletons=c),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let l=[];for(let h in a){let d=a[h];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),wh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),vh=e}};Bn.DEFAULT_UP=new O(0,1,0);var It=class extends Bn{constructor(){super(),this.isGroup=!0,this.type="Group"}},hp={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let m of e.hand.values()){let p=t.getJointPose(m,n),_=this._getHandJoint(h,m);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let d=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],c=d.position.distanceTo(g.position),u=.02,f=.005;h.inputState.pinching&&c>u+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&c<=u-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(hp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ii={h:0,s:0,l:0},Ws={h:0,s:0,l:0};function Mh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var ze=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=gn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=Gt.workingColorSpace){if(e=ep(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Mh(o,r,e+1/3),this.g=Mh(o,r,e),this.b=Mh(o,r,e-1/3)}return Gt.colorSpaceToWorking(this,s),this}setStyle(e,t=gn){function n(r){r!==void 0&&parseFloat(r)<1&&Rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);Rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=gn){let n=Gd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fs(e.r),this.g=fs(e.g),this.b=fs(e.b),this}copyLinearToSRGB(e){return this.r=Ur(e.r),this.g=Ur(e.g),this.b=Ur(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=gn){return Gt.workingToColorSpace(Wn.copy(this),e),Math.round(Vt(Wn.r*255,0,255))*65536+Math.round(Vt(Wn.g*255,0,255))*256+Math.round(Vt(Wn.b*255,0,255))}getHexString(e=gn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.workingToColorSpace(Wn.copy(this),t);let n=Wn.r,s=Wn.g,r=Wn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,d=(a+o)/2;if(a===o)l=0,h=0;else{let g=o-a;switch(h=d<=.5?g/(o+a):g/(2-o-a),o){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=h,e.l=d,e}getRGB(e,t=Gt.workingColorSpace){return Gt.workingToColorSpace(Wn.copy(this),t),e.r=Wn.r,e.g=Wn.g,e.b=Wn.b,e}getStyle(e=gn){Gt.workingToColorSpace(Wn.copy(this),e);let t=Wn.r,n=Wn.g,s=Wn.b;return e!==gn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ii),this.setHSL(Ii.h+e,Ii.s+t,Ii.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ii),e.getHSL(Ws),Ii.s===0&&(Ii.h=Ws.h),Ws.s===0&&(Ws.h=Ii.h);let n=ph(Ii.h,Ws.h,t),s=ph(Ii.s,Ws.s,t),r=ph(Ii.l,Ws.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Wn=new ze;ze.NAMES=Gd;var Vo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ze(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Cs=class extends Bn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Di=new O,cs=new O,Sh=new O,ls=new O,yr=new O,wr=new O,Ef=new O,bh=new O,Eh=new O,Th=new O,Ah=new cn,Ch=new cn,Rh=new cn,zr=class i{constructor(e=new O,t=new O,n=new O){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Di.subVectors(e,t),s.cross(Di);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Di.subVectors(s,t),cs.subVectors(n,t),Sh.subVectors(e,t);let o=Di.dot(Di),a=Di.dot(cs),l=Di.dot(Sh),h=cs.dot(cs),d=cs.dot(Sh),g=o*h-a*a;if(g===0)return r.set(0,0,0),null;let c=1/g,u=(h*l-a*d)*c,f=(o*d-a*l)*c;return r.set(1-u-f,f,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,ls)===null?!1:ls.x>=0&&ls.y>=0&&ls.x+ls.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,ls)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ls.x),l.addScaledVector(o,ls.y),l.addScaledVector(a,ls.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Ah.setScalar(0),Ch.setScalar(0),Rh.setScalar(0),Ah.fromBufferAttribute(e,t),Ch.fromBufferAttribute(e,n),Rh.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Ah,r.x),o.addScaledVector(Ch,r.y),o.addScaledVector(Rh,r.z),o}static isFrontFacing(e,t,n,s){return Di.subVectors(n,t),cs.subVectors(e,t),Di.cross(cs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Di.subVectors(this.c,this.b),cs.subVectors(this.a,this.b),Di.cross(cs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;yr.subVectors(s,n),wr.subVectors(r,n),bh.subVectors(e,n);let l=yr.dot(bh),h=wr.dot(bh);if(l<=0&&h<=0)return t.copy(n);Eh.subVectors(e,s);let d=yr.dot(Eh),g=wr.dot(Eh);if(d>=0&&g<=d)return t.copy(s);let c=l*g-d*h;if(c<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),t.copy(n).addScaledVector(yr,o);Th.subVectors(e,r);let u=yr.dot(Th),f=wr.dot(Th);if(f>=0&&u<=f)return t.copy(r);let m=u*h-l*f;if(m<=0&&h>=0&&f<=0)return a=h/(h-f),t.copy(n).addScaledVector(wr,a);let p=d*f-u*g;if(p<=0&&g-d>=0&&u-f>=0)return Ef.subVectors(r,s),a=(g-d)/(g-d+(u-f)),t.copy(s).addScaledVector(Ef,a);let _=1/(p+m+c);return o=m*_,a=c*_,t.copy(n).addScaledVector(yr,o).addScaledVector(wr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yi=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Pi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Pi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Pi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Pi):Pi.fromBufferAttribute(r,o),Pi.applyMatrix4(e.matrixWorld),this.expandByPoint(Pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ka.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ka.copy(n.boundingBox)),ka.applyMatrix4(e.matrixWorld),this.union(ka)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Pi),Pi.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Mo),Va.subVectors(this.max,Mo),vr.subVectors(e.a,Mo),Mr.subVectors(e.b,Mo),Sr.subVectors(e.c,Mo),!Ih(up,vr,Mr,Sr,Va)))return!1;Es.subVectors(Mr,vr),Ts.subVectors(Sr,Mr),Xs.subVectors(vr,Sr);let t=[0,-Es.z,Es.y,0,-Ts.z,Ts.y,0,-Xs.z,Xs.y,Es.z,0,-Es.x,Ts.z,0,-Ts.x,Xs.z,0,-Xs.x,-Es.y,Es.x,0,-Ts.y,Ts.x,0,-Xs.y,Xs.x,0];return Ih(t,vr,Mr,Sr,Va)?(La.crossVectors(Es,Ts),t=[La.x,La.y,La.z],Ih(t,vr,Mr,Sr,Va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hs),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hs=[new O,new O,new O,new O,new O,new O,new O,new O],Pi=new O,ka=new Yi,vr=new O,Mr=new O,Sr=new O,Es=new O,Ts=new O,Xs=new O,Mo=new O,Va=new O,La=new O,Hs=new O,up=[1,0,0,0,1,0,0,0,1];function Ih(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Hs.fromArray(i,r);let a=s.x*Math.abs(Hs.x)+s.y*Math.abs(Hs.y)+s.z*Math.abs(Hs.z),l=e.dot(Hs),h=t.dot(Hs),d=n.dot(Hs);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>a)return!1}return!0}var En=new O,za=new Ae,fp=0,fn=class extends Hi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=bu,this.updateRanges=[],this.gpuType=ti,this.version=0,this._normalizationScale=e!==void 0?zl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)za.fromBufferAttribute(this,t),za.applyMatrix3(e),this.setXY(t,za.x,za.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix3(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyMatrix4(e),this.setXYZ(t,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.applyNormalMatrix(e),this.setXYZ(t,En.x,En.y,En.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)En.fromBufferAttribute(this,t),En.transformDirection(e),this.setXYZ(t,En.x,En.y,En.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ld(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zd(e,this.array)}};var Gr=class extends fn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Wr=class extends fn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends fn{constructor(e,t,n){super(new Float32Array(e),t,n)}},dp=new Yi,So=new O,Dh=new O,qi=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):dp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;So.subVectors(e,this.center);let t=So.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(So,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Dh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(So.copy(e.center).add(Dh)),this.expandByPoint(So.copy(e.center).sub(Dh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},pp=0,yi=new _t,Ph=new Bn,br=new O,fi=new Yi,bo=new Yi,Li=new O,Ga=new O,Wa=new O,Et=class i extends Hi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=Ls(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new($1(e)?Wr:Gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ot().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,n){return yi.makeTranslation(e,t,n),this.applyMatrix4(yi),this}scale(e,t,n){return yi.makeScale(e,t,n),this.applyMatrix4(yi),this}lookAt(e){return Ph.lookAt(e),Ph.updateMatrix(),this.applyMatrix4(Ph.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(br).negate(),this.translate(br.x,br.y,br.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];fi.setFromBufferAttribute(r),this.morphTargetsRelative?(Ga.addVectors(this.boundingBox.min,fi.min),Wa.addVectors(this.boundingBox.max,fi.max),this.boundingBox.expandByPoint(Ga),this.boundingBox.expandByPoint(Wa)):(this.boundingBox.expandByPoint(fi.min),this.boundingBox.expandByPoint(fi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ct('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Ct("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let n=this.boundingSphere.center;if(fi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];bo.setFromBufferAttribute(a),this.morphTargetsRelative?(Ga.addVectors(fi.min,bo.min),Wa.addVectors(fi.max,bo.max),fi.expandByPoint(Ga),fi.expandByPoint(Wa)):(fi.expandByPoint(bo.min),fi.expandByPoint(bo.max))}fi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)Li.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(Li));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)Li.fromBufferAttribute(a,h),l&&(br.fromBufferAttribute(e,h),Li.add(br)),s=Math.max(s,n.distanceToSquared(Li))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ct('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Ct("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new fn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let P=0;P<n.count;P++)a[P]=new O,l[P]=new O;let d=new O,g=new O,c=new O,u=new Ae,f=new Ae,m=new Ae,p=new O,_=new O;function y(P,I,N){h[P]=h[I]=h[N]=1,d.fromBufferAttribute(n,P),g.fromBufferAttribute(n,I),c.fromBufferAttribute(n,N),u.fromBufferAttribute(r,P),f.fromBufferAttribute(r,I),m.fromBufferAttribute(r,N),g.sub(d),c.sub(d),f.sub(u),m.sub(u);let W=1/(f.x*m.y-m.x*f.y);isFinite(W)&&(p.copy(g).multiplyScalar(m.y).addScaledVector(c,-f.y).multiplyScalar(W),_.copy(c).multiplyScalar(f.x).addScaledVector(g,-m.x).multiplyScalar(W),a[P].add(p),a[I].add(p),a[N].add(p),l[P].add(_),l[I].add(_),l[N].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,I=M.length;P<I;++P){let N=M[P],W=N.start,F=N.count;for(let $=W,ee=Math.min(e.count,W+F);$<ee;$+=3)y(e.getX($+0),e.getX($+1),e.getX($+2))}let v=new O,E=new O,w=new O,x=new O;function S(P){w.fromBufferAttribute(s,P),x.copy(w);let I=a[P];v.copy(I),v.sub(w.multiplyScalar(w.dot(I))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),E.crossVectors(x,I);let W=E.dot(l[P])<0?-1:1;o.setXYZW(P,v.x,v.y,v.z,W)}for(let P=0,I=n.count;P<I;++P)h[P]&&S(P);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new fn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,u=n.count;c<u;c++)n.setXYZ(c,0,0,0);let s=new O,r=new O,o=new O,a=new O,l=new O,h=new O,d=new O,g=new O;if(e)for(let c=0,u=e.count;c<u;c+=3){let f=e.getX(c+0),m=e.getX(c+1),p=e.getX(c+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,p),d.subVectors(o,r),g.subVectors(s,r),d.cross(g),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,m),h.fromBufferAttribute(n,p),a.add(d),l.add(d),h.add(d),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let c=0,u=t.count;c<u;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),o.fromBufferAttribute(t,c+2),d.subVectors(o,r),g.subVectors(s,r),d.cross(g),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Li.fromBufferAttribute(e,t),Li.normalize(),e.setXYZ(t,Li.x,Li.y,Li.z)}toNonIndexed(){function e(a,l){let h=a.array,d=a.itemSize,g=a.normalized,c=new h.constructor(l.length*d),u=0,f=0;for(let m=0,p=l.length;m<p;m++){a.isInterleavedBufferAttribute?u=l[m]*a.data.stride+a.offset:u=l[m]*d;for(let _=0;_<d;_++)c[f++]=h[u++]}return new fn(c,d,g)}if(this.index===null)return Rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let d=0,g=h.length;d<g;d++){let c=h[d],u=e(c,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],d=[];for(let g=0,c=h.length;g<c;g++){let u=h[g];d.push(u.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(t))}let r=e.morphAttributes;for(let h in r){let d=[],g=r[h];for(let c=0,u=g.length;c<u;c++)d.push(g[c].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,d=o.length;h<d;h++){let g=o[h];this.addGroup(g.start,g.count,g.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Lo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=bu,this.updateRanges=[],this.version=0,this.uuid=Ls()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Tf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Tf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Ls()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Jn=new O,Xr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?zl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyMatrix4(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.applyNormalMatrix(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Jn.fromBufferAttribute(this,t),Jn.transformDirection(e),this.setXYZ(t,Jn.x,Jn.y,Jn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Bo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new fn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Bo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Ld(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):zd(e,this.data.array)}},Oh=new O,mp=new O,gp=new Ot,Oi=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Oh.subVectors(n,t).cross(mp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Oh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gp.getNormalMatrix(e),s=this.coplanarPoint(Oh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},_p=0,Ui=class extends Hi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_p++}),this.uuid=Ls(),this.name="",this.type="Material",this.blending=Fs,this.side=Si,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=iu,this.blendDst=su,this.blendEquation=rr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=Nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Id,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xc,this.stencilZFail=xc,this.stencilZPass=xc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Rt(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Oi().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new Ae().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ae().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},ri=class extends Ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Er,Eo=new O,Tr=new O,Ar=new O,Cr=new Ae,To=new Ae,Wd=new _t,Xa=new O,Ao=new O,Ha=new O,Af=new Ae,Uh=new Ae,Cf=new Ae,di=class extends Bn{constructor(e=new ri){if(super(),this.isSprite=!0,this.type="Sprite",Er===void 0){Er=new Et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Lo(t,5);Er.setIndex([0,1,2,0,2,3]),Er.setAttribute("position",new Xr(n,3,0,!1)),Er.setAttribute("uv",new Xr(n,2,3,!1))}this.geometry=Er,this.material=e,this.center=new Ae(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&Ct('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Tr.setFromMatrixScale(this.matrixWorld),Wd.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ar.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Tr.multiplyScalar(-Ar.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ya(Xa.set(-.5,-.5,0),Ar,o,Tr,s,r),Ya(Ao.set(.5,-.5,0),Ar,o,Tr,s,r),Ya(Ha.set(.5,.5,0),Ar,o,Tr,s,r),Af.set(0,0),Uh.set(1,0),Cf.set(1,1);let a=e.ray.intersectTriangle(Xa,Ao,Ha,!1,Eo);if(a===null&&(Ya(Ao.set(-.5,.5,0),Ar,o,Tr,s,r),Uh.set(0,1),a=e.ray.intersectTriangle(Xa,Ha,Ao,!1,Eo),a===null))return;let l=e.ray.origin.distanceTo(Eo);l<e.near||l>e.far||t.push({distance:l,point:Eo.clone(),uv:zr.getInterpolation(Eo,Xa,Ao,Ha,Af,Uh,Cf,new Ae),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ya(i,e,t,n,s,r){Cr.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(To.x=r*Cr.x-s*Cr.y,To.y=s*Cr.x+r*Cr.y):To.copy(Cr),i.copy(e),i.x+=To.x,i.y+=To.y,i.applyMatrix4(Wd)}var us=new O,Nh=new O,qa=new O,Ka=new O,Hr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,us)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=us.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(us.copy(this.origin).addScaledVector(this.direction,t),us.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nh.copy(e).add(t).multiplyScalar(.5),qa.copy(t).sub(e).normalize(),Ka.copy(this.origin).sub(Nh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(qa),a=Ka.dot(this.direction),l=-Ka.dot(qa),h=Ka.lengthSq(),d=Math.abs(1-o*o),g,c,u,f;if(d>0)if(g=o*l-a,c=o*a-l,f=r*d,g>=0)if(c>=-f)if(c<=f){let m=1/d;g*=m,c*=m,u=g*(g+o*c+2*a)+c*(o*g+c+2*l)+h}else c=r,g=Math.max(0,-(o*c+a)),u=-g*g+c*(c+2*l)+h;else c=-r,g=Math.max(0,-(o*c+a)),u=-g*g+c*(c+2*l)+h;else c<=-f?(g=Math.max(0,-(-o*r+a)),c=g>0?-r:Math.min(Math.max(-r,-l),r),u=-g*g+c*(c+2*l)+h):c<=f?(g=0,c=Math.min(Math.max(-r,-l),r),u=c*(c+2*l)+h):(g=Math.max(0,-(o*r+a)),c=g>0?r:Math.min(Math.max(-r,-l),r),u=-g*g+c*(c+2*l)+h);else c=o>0?-r:r,g=Math.max(0,-(o*c+a)),u=-g*g+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Nh).addScaledVector(qa,c),u}intersectSphere(e,t){if(e.radius<0)return null;us.subVectors(e.center,this.origin);let n=us.dot(this.direction),s=us.dot(us)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,h=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,c=this.origin;return h>=0?(n=(e.min.x-c.x)*h,s=(e.max.x-c.x)*h):(n=(e.max.x-c.x)*h,s=(e.min.x-c.x)*h),d>=0?(r=(e.min.y-c.y)*d,o=(e.max.y-c.y)*d):(r=(e.max.y-c.y)*d,o=(e.min.y-c.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),g>=0?(a=(e.min.z-c.z)*g,l=(e.max.z-c.z)*g):(a=(e.max.z-c.z)*g,l=(e.min.z-c.z)*g),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,us)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,d=a.z,g=e.x-o.x,c=e.y-o.y,u=e.z-o.z,f=t.x-o.x,m=t.y-o.y,p=t.z-o.z,_=n.x-o.x,y=n.y-o.y,M=n.z-o.z,v=Math.abs(l),E=Math.abs(h),w=Math.abs(d),x,S,P,I,N,W,F,$,ee,de,L,Z;if(v>=E&&v>=w?(P=l,W=g,ee=f,Z=_,l>=0?(x=h,S=d,I=c,N=u,F=m,$=p,de=y,L=M):(x=d,S=h,I=u,N=c,F=p,$=m,de=M,L=y)):E>=w?(P=h,W=c,ee=m,Z=y,h>=0?(x=d,S=l,I=u,N=g,F=p,$=f,de=M,L=_):(x=l,S=d,I=g,N=u,F=f,$=p,de=_,L=M)):(P=d,W=u,ee=p,Z=M,d>=0?(x=l,S=h,I=g,N=c,F=f,$=m,de=_,L=y):(x=h,S=l,I=c,N=g,F=m,$=f,de=y,L=_)),P===0)return null;let G=x/P,B=S/P,z=1/P,j=I-G*W,ue=N-B*W,V=F-G*ee,fe=$-B*ee,Ee=de-G*Z,Ue=L-B*Z,De=Ee*fe-Ue*V,Le=j*Ue-ue*Ee,Ie=V*ue-fe*j;if(s){if(De<0||Le<0||Ie<0)return null}else if((De<0||Le<0||Ie<0)&&(De>0||Le>0||Ie>0))return null;let qe=De+Le+Ie;if(qe===0)return null;let dt=z*(De*W+Le*ee+Ie*Z);return(qe>0?dt<0:dt>0)?null:this.at(dt/qe,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},nn=class extends Ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=ru,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Rf=new _t,Ys=new Hr,Za=new qi,If=new O,Qa=new O,$a=new O,Ja=new O,Df=new O,Pf=new O,Of=new O,ja=new Ae,ec=new Ae,tc=new Ae,Bh=new cn,nc=new cn,Uf=new O,ic=new O,Ye=class extends Bn{constructor(e=new Et,t=new nn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){nc.setScalar(0);for(let h=0,d=o.length;h<d;h++){let g=l[h];g!==0&&(Bh.fromBufferAttribute(o[h],t),a?nc.addScaledVector(Bh,g):nc.addScaledVector(Bh.sub(n),g))}n.add(nc)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Za.copy(n.boundingSphere),Za.applyMatrix4(r),Ys.copy(e.ray).recast(e.near),!(Za.containsPoint(Ys.origin)===!1&&(Ys.intersectSphere(Za,If)===null||Ys.origin.distanceToSquared(If)>(e.far-e.near)**2))&&(Rf.copy(r).invert(),Ys.copy(e.ray).applyMatrix4(Rf),!(n.boundingBox!==null&&Ys.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Ys)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,g=r.attributes.normal,c=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,m=c.length;f<m;f++){let p=c[f],_=o[p.materialIndex],y=Math.max(p.start,u.start),M=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let v=y,E=M;v<E;v+=3){let w=a.getX(v),x=a.getX(v+1),S=a.getX(v+2);s=sc(this,_,e,n,h,d,g,w,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let f=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let p=f,_=m;p<_;p+=3){let y=a.getX(p),M=a.getX(p+1),v=a.getX(p+2);s=sc(this,o,e,n,h,d,g,y,M,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,m=c.length;f<m;f++){let p=c[f],_=o[p.materialIndex],y=Math.max(p.start,u.start),M=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let v=y,E=M;v<E;v+=3){let w=v,x=v+1,S=v+2;s=sc(this,_,e,n,h,d,g,w,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let f=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let p=f,_=m;p<_;p+=3){let y=p,M=p+1,v=p+2;s=sc(this,o,e,n,h,d,g,y,M,v),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function xp(i,e,t,n,s,r,o,a){let l;if(e.side===kn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Si,a),l===null)return null;ic.copy(a),ic.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(ic);return h<t.near||h>t.far?null:{distance:h,point:ic.clone(),object:i}}function sc(i,e,t,n,s,r,o,a,l,h){i.getVertexAttribute("position",a,Qa),i.getVertexAttribute("position",l,$a),i.getVertexAttribute("position",h,Ja);let d=xp(i,e,t,n,Qa,$a,Ja,Uf);if(d){let g=new O;zr.getBarycoord(Uf,Qa,$a,Ja,g),s&&(i.getVertexAttribute("uv",a,ja),i.getVertexAttribute("uv",l,ec),i.getVertexAttribute("uv",h,tc),d.uv=new Ae().addScaledVector(ja,g.x).addScaledVector(ec,g.y).addScaledVector(tc,g.z)),r&&(i.getVertexAttribute("uv1",a,ja),i.getVertexAttribute("uv1",l,ec),i.getVertexAttribute("uv1",h,tc),d.uv1=new Ae().addScaledVector(ja,g.x).addScaledVector(ec,g.y).addScaledVector(tc,g.z)),o&&(i.getVertexAttribute("normal",a,Df),i.getVertexAttribute("normal",l,Pf),i.getVertexAttribute("normal",h,Of),d.normal=new O().addScaledVector(Df,g.x).addScaledVector(Pf,g.y).addScaledVector(Of,g.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let c={a,b:l,c:h,normal:new O,materialIndex:0};zr.getNormal(Qa,$a,Ja,c.normal),d.face=c,d.barycoord=g}return d}var ds=class extends Hn{constructor(e=null,t=1,n=1,s,r,o,a,l,h=dn,d=dn,g,c){super(null,o,a,l,h,d,s,r,g,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Yr=class extends fn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Rr=new _t,Nf=new _t,rc=[],Bf=new Yi,yp=new _t,Co=new Ye,Ro=new qi,Zt=class extends Ye{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,yp)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Bf.copy(e.boundingBox).applyMatrix4(Rr),this.boundingBox.union(Bf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Rr),Ro.copy(e.boundingSphere).applyMatrix4(Rr),this.boundingSphere.union(Ro)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(Co.geometry=this.geometry,Co.material=this.material,Co.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ro.copy(this.boundingSphere),Ro.applyMatrix4(n),e.ray.intersectsSphere(Ro)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Rr),Nf.multiplyMatrices(n,Rr),Co.matrixWorld=Nf,Co.raycast(e,rc);for(let o=0,a=rc.length;o<a;o++){let l=rc[o];l.instanceId=r,l.object=this,t.push(l)}rc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Yr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ds(new Float32Array(s*this.count),s,this.count,eo,ti));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},qs=new qi,wp=new Ae(.5,.5),oc=new O,Rs=class{constructor(e=new Oi,t=new Oi,n=new Oi,s=new Oi,r=new Oi,o=new Oi){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],h=r[3],d=r[4],g=r[5],c=r[6],u=r[7],f=r[8],m=r[9],p=r[10],_=r[11],y=r[12],M=r[13],v=r[14],E=r[15];if(s[0].setComponents(h-o,u-d,_-f,E-y).normalize(),s[1].setComponents(h+o,u+d,_+f,E+y).normalize(),s[2].setComponents(h+a,u+g,_+m,E+M).normalize(),s[3].setComponents(h-a,u-g,_-m,E-M).normalize(),n)s[4].setComponents(l,c,p,v).normalize(),s[5].setComponents(h-l,u-c,_-p,E-v).normalize();else if(s[4].setComponents(h-l,u-c,_-p,E-v).normalize(),t===wi)s[5].setComponents(h+l,u+c,_+p,E+v).normalize();else if(t===Br)s[5].setComponents(l,c,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),qs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),qs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(qs)}intersectsSprite(e){qs.center.set(0,0,0);let t=wp.distanceTo(e.center);return qs.radius=.7071067811865476+t,qs.applyMatrix4(e.matrixWorld),this.intersectsSphere(qs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(oc.x=s.normal.x>0?e.max.x:e.min.x,oc.y=s.normal.y>0?e.max.y:e.min.y,oc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ff=new _t,Oc=class i{constructor(){this.coordinateSystem=wi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Ff.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Rs),n[s].setFromProjectionMatrix(Ff,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Rs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Is=class extends Ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ze(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Uc=new O,Nc=new O,kf=new _t,Io=new Hr,ac=new qi,Fh=new O,Vf=new O,Bc=class extends Bn{constructor(e=new Et,t=new Is){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Uc.fromBufferAttribute(t,s-1),Nc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Uc.distanceTo(Nc);e.setAttribute("lineDistance",new et(n,1))}else Rt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;kf.copy(s).invert(),Io.copy(e.ray).applyMatrix4(kf);let a=r/s.getMaxScaleOnAxis(),l=a*a,h=this.isLineSegments?2:1,d=n.index,c=n.attributes.position;if(d!==null){let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,p=f-1;m<p;m+=h){let _=d.getX(m),y=d.getX(m+1),M=cc(this,e,Io,l,_,y,m);M&&t.push(M)}if(this.isLineLoop){let m=d.getX(f-1),p=d.getX(u),_=cc(this,e,Io,l,m,p,f-1);_&&t.push(_)}}else{let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,p=f-1;m<p;m+=h){let _=cc(this,e,Io,l,m,m+1,m);_&&t.push(_)}if(this.isLineLoop){let m=cc(this,e,Io,l,f-1,u,f-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function cc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Uc.fromBufferAttribute(a,s),Nc.fromBufferAttribute(a,r),t.distanceSqToSegment(Uc,Nc,Fh,Vf)>n)return;Fh.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Fh);if(!(h<e.near||h>e.far))return{distance:h,point:Vf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Lf=new O,zf=new O,Zs=class extends Bc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Lf.fromBufferAttribute(t,s),zf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Lf.distanceTo(zf);e.setAttribute("lineDistance",new et(n,1))}else Rt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Fc=class extends Ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Gf=new _t,Yh=new Hr,lc=new qi,hc=new O,Ds=class extends Bn{constructor(e=new Et,t=new Fc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),lc.copy(n.boundingSphere),lc.applyMatrix4(s),lc.radius+=r,e.ray.intersectsSphere(lc)===!1)return;Gf.copy(s).invert(),Yh.copy(e.ray).applyMatrix4(Gf);let a=r/s.getMaxScaleOnAxis(),l=a*a,h=n.index,g=n.attributes.position;if(h!==null){let c=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let f=c,m=u;f<m;f++){let p=h.getX(f);hc.fromBufferAttribute(g,p),Wf(hc,p,l,s,e,t,this)}}else{let c=Math.max(0,o.start),u=Math.min(g.count,o.start+o.count);for(let f=c,m=u;f<m;f++)hc.fromBufferAttribute(g,f),Wf(hc,f,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Wf(i,e,t,n,s,r,o){let a=Yh.distanceSqToPoint(i);if(a<t){let l=new O;Yh.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var zo=class extends Hn{constructor(e=[],t=_s,n,s,r,o,a,l,h,d){super(e,t,n,s,r,o,a,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Go=class extends Hn{constructor(e,t,n,s,r,o,a,l,h){super(e,t,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ps=class extends Hn{constructor(e,t,n=Ni,s,r,o,a=dn,l=dn,h,d=Xi,g=1){if(d!==Xi&&d!==Qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:g};super(c,s,r,o,a,l,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Wo=class extends ps{constructor(e,t=Ni,n=_s,s,r,o=dn,a=dn,l,h=Xi){let d={width:e,height:e,depth:1},g=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,a,l,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Xo=class extends Hn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},sn=class i extends Et{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],d=[],g=[],c=0,u=0;f("z","y","x",-1,-1,n,t,e,o,r,0),f("z","y","x",1,-1,n,t,-e,o,r,1),f("x","z","y",1,1,e,n,t,s,o,2),f("x","z","y",1,-1,e,n,-t,s,o,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(g,2));function f(m,p,_,y,M,v,E,w,x,S,P){let I=v/x,N=E/S,W=v/2,F=E/2,$=w/2,ee=x+1,de=S+1,L=0,Z=0,G=new O;for(let B=0;B<de;B++){let z=B*N-F;for(let j=0;j<ee;j++){let ue=j*I-W;G[m]=ue*y,G[p]=z*M,G[_]=$,h.push(G.x,G.y,G.z),G[m]=0,G[p]=0,G[_]=w>0?1:-1,d.push(G.x,G.y,G.z),g.push(j/x),g.push(1-B/S),L+=1}}for(let B=0;B<S;B++)for(let z=0;z<x;z++){let j=c+z+ee*B,ue=c+z+ee*(B+1),V=c+(z+1)+ee*(B+1),fe=c+(z+1)+ee*B;l.push(j,ue,fe),l.push(ue,V,fe),Z+=6}a.addGroup(u,Z,P),u+=Z,c+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Ki=class i extends Et{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],h=new O,d=new Ae;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let g=0,c=3;g<=t;g++,c+=3){let u=n+g/t*s;h.x=e*Math.cos(u),h.y=e*Math.sin(u),o.push(h.x,h.y,h.z),a.push(0,0,1),d.x=(o[c]/e+1)/2,d.y=(o[c+1]/e+1)/2,l.push(d.x,d.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("normal",new et(a,3)),this.setAttribute("uv",new et(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},at=class i extends Et{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],g=[],c=[],u=[],f=0,m=[],p=n/2,_=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(u,2));function y(){let v=new O,E=new O,w=0,x=(t-e)/n;for(let S=0;S<=r;S++){let P=[],I=S/r,N=I*(t-e)+e;for(let W=0;W<=s;W++){let F=W/s,$=F*l+a,ee=Math.sin($),de=Math.cos($);E.x=N*ee,E.y=-I*n+p,E.z=N*de,g.push(E.x,E.y,E.z),v.set(ee,x,de).normalize(),c.push(v.x,v.y,v.z),u.push(F,1-I),P.push(f++)}m.push(P)}for(let S=0;S<s;S++)for(let P=0;P<r;P++){let I=m[P][S],N=m[P+1][S],W=m[P+1][S+1],F=m[P][S+1];(e>0||P!==0)&&(d.push(I,N,F),w+=3),(t>0||P!==r-1)&&(d.push(N,W,F),w+=3)}h.addGroup(_,w,0),_+=w}function M(v){let E=f,w=new Ae,x=new O,S=0,P=v===!0?e:t,I=v===!0?1:-1;for(let W=1;W<=s;W++)g.push(0,p*I,0),c.push(0,I,0),u.push(.5,.5),f++;let N=f;for(let W=0;W<=s;W++){let $=W/s*l+a,ee=Math.cos($),de=Math.sin($);x.x=P*de,x.y=p*I,x.z=P*ee,g.push(x.x,x.y,x.z),c.push(0,I,0),w.x=ee*.5+.5,w.y=de*.5*I+.5,u.push(w.x,w.y),f++}for(let W=0;W<s;W++){let F=E+W,$=N+W;v===!0?d.push($,$+1,F):d.push($+1,$,F),S+=3}h.addGroup(_,S,v===!0?1:2),_+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Mi=class i extends at{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let d=n[s],c=n[s+1]-d,u=(o-d)/c;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new Ae:new O);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new O,s=[],r=[],o=[],a=new O,l=new _t;for(let u=0;u<=e;u++){let f=u/e;s[u]=this.getTangentAt(f,new O)}r[0]=new O,o[0]=new O;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),g=Math.abs(s[0].y),c=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),g<=h&&(h=g,n.set(0,1,0)),c<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Vt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,f))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(Vt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],u*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},qr=class extends pi{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ae){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),g=Math.sin(this.aRotation),c=l-this.aX,u=h-this.aY;l=c*d-u*g+this.aX,h=c*g+u*d+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},kc=class extends qr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Tu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,d,g){let c=(o-r)/h-(a-r)/(h+d)+(a-o)/d,u=(a-o)/d-(l-o)/(d+g)+(l-a)/g;c*=d,u*=d,s(o,a,c,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var Xf=new O,Hf=new O,kh=new Tu,Vh=new Tu,Lh=new Tu,rn=class extends pi{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new O){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,d;this.closed||a>0?h=s[(a-1)%r]:(Hf.subVectors(s[0],s[1]).add(s[0]),h=Hf);let g=s[a%r],c=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Xf.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Xf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(h.distanceToSquared(g),u),m=Math.pow(g.distanceToSquared(c),u),p=Math.pow(c.distanceToSquared(d),u);m<1e-4&&(m=1),f<1e-4&&(f=m),p<1e-4&&(p=m),kh.initNonuniformCatmullRom(h.x,g.x,c.x,d.x,f,m,p),Vh.initNonuniformCatmullRom(h.y,g.y,c.y,d.y,f,m,p),Lh.initNonuniformCatmullRom(h.z,g.z,c.z,d.z,f,m,p)}else this.curveType==="catmullrom"&&(kh.initCatmullRom(h.x,g.x,c.x,d.x,this.tension),Vh.initCatmullRom(h.y,g.y,c.y,d.y,this.tension),Lh.initCatmullRom(h.z,g.z,c.z,d.z,this.tension));return n.set(kh.calc(l),Vh.calc(l),Lh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new O().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function vp(i,e){let t=1-i;return t*t*e}function Mp(i,e){return 2*(1-i)*i*e}function Sp(i,e){return i*i*e}function Po(i,e,t,n){return vp(i,e)+Mp(i,t)+Sp(i,n)}function bp(i,e){let t=1-i;return t*t*t*e}function Ep(i,e){let t=1-i;return 3*t*t*i*e}function Tp(i,e){return 3*(1-i)*i*i*e}function Ap(i,e){return i*i*i*e}function Oo(i,e,t,n,s){return bp(i,e)+Ep(i,t)+Tp(i,n)+Ap(i,s)}var Ho=class extends pi{constructor(e=new Ae,t=new Ae,n=new Ae,s=new Ae){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Oo(e,s.x,r.x,o.x,a.x),Oo(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Vc=class extends pi{constructor(e=new O,t=new O,n=new O,s=new O){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Oo(e,s.x,r.x,o.x,a.x),Oo(e,s.y,r.y,o.y,a.y),Oo(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yo=class extends pi{constructor(e=new Ae,t=new Ae){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ae){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ae){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qs=class extends pi{constructor(e=new O,t=new O){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new O){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new O){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends pi{constructor(e=new Ae,t=new Ae,n=new Ae){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ae){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(e,s.x,r.x,o.x),Po(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends pi{constructor(e=new O,t=new O,n=new O){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new O){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Po(e,s.x,r.x,o.x),Po(e,s.y,r.y,o.y),Po(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zo=class extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ae){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],d=s[o>s.length-2?s.length-1:o+1],g=s[o>s.length-3?s.length-1:o+2];return n.set(Yf(a,l.x,h.x,d.x,g.x),Yf(a,l.y,h.y,d.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new Ae().fromArray(s))}return this}},Lc=Object.freeze({__proto__:null,ArcCurve:kc,CatmullRomCurve3:rn,CubicBezierCurve:Ho,CubicBezierCurve3:Vc,EllipseCurve:qr,LineCurve:Yo,LineCurve3:Qs,QuadraticBezierCurve:qo,QuadraticBezierCurve3:Ko,SplineCurve:Zo}),zc=class extends pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Lc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let h=0;h<l.length;h++){let d=l[h];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new Lc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Ps=class extends zc{constructor(e){super(),this.type="Path",this.currentPoint=new Ae,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Yo(this.currentPoint.clone(),new Ae(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new qo(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Ho(this.currentPoint.clone(),new Ae(e,t),new Ae(n,s),new Ae(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Zo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+h,t+d,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let h=new qr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let g=h.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(h);let d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},yn=class extends Ps{constructor(e){super(e),this.uuid=Ls(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Ps().fromJSON(s))}return this}};function Cp(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=Xd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=Op(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let d=a,g=l;for(let c=t;c<s;c+=t){let u=i[c],f=i[c+1];u<a&&(a=u),f<l&&(l=f),u>d&&(d=u),f>g&&(g=f)}h=Math.max(d-a,g-l),h=h!==0?32767/h:0}return Qo(r,o,t,a,l,h,0),o}function Xd(i,e,t,n,s){let r;if(s===Xp(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=qf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=qf(o/n|0,i[o],i[o+1],r);return r&&Kr(r,r.next)&&(Jo(r),r=r.next),r}function $s(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Kr(t,t.next)||_n(t.prev,t,t.next)===0)){if(Jo(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Qo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&kp(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?Ip(i,n,s,r):Rp(i)){e.push(l.i,i.i,h.i),Jo(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=Dp($s(i),e),Qo(i,e,t,n,s,r,2)):o===2&&Pp(i,e,t,n,s,r):Qo($s(i),e,t,n,s,r,1);break}}}function Rp(i){let e=i.prev,t=i,n=i.next;if(_n(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,h=n.y,d=Math.min(s,r,o),g=Math.min(a,l,h),c=Math.max(s,r,o),u=Math.max(a,l,h),f=n.next;for(;f!==e;){if(f.x>=d&&f.x<=c&&f.y>=g&&f.y<=u&&Do(s,a,r,l,o,h,f.x,f.y)&&_n(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function Ip(i,e,t,n){let s=i.prev,r=i,o=i.next;if(_n(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,d=s.y,g=r.y,c=o.y,u=Math.min(a,l,h),f=Math.min(d,g,c),m=Math.max(a,l,h),p=Math.max(d,g,c),_=qh(u,f,e,t,n),y=qh(m,p,e,t,n),M=i.prevZ,v=i.nextZ;for(;M&&M.z>=_&&v&&v.z<=y;){if(M.x>=u&&M.x<=m&&M.y>=f&&M.y<=p&&M!==s&&M!==o&&Do(a,d,l,g,h,c,M.x,M.y)&&_n(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=u&&v.x<=m&&v.y>=f&&v.y<=p&&v!==s&&v!==o&&Do(a,d,l,g,h,c,v.x,v.y)&&_n(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=_;){if(M.x>=u&&M.x<=m&&M.y>=f&&M.y<=p&&M!==s&&M!==o&&Do(a,d,l,g,h,c,M.x,M.y)&&_n(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=m&&v.y>=f&&v.y<=p&&v!==s&&v!==o&&Do(a,d,l,g,h,c,v.x,v.y)&&_n(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Dp(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Kr(n,s)&&Yd(n,t,t.next,s)&&$o(n,s)&&$o(s,n)&&(e.push(n.i,t.i,s.i),Jo(t),Jo(t.next),t=i=s),t=t.next}while(t!==i);return $s(t)}function Pp(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&zp(o,a)){let l=qd(o,a);o=$s(o,o.next),l=$s(l,l.next),Qo(o,e,t,n,s,r,0),Qo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function Op(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,h=Xd(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(Lp(h))}s.sort(Up);for(let r=0;r<s.length;r++)t=Np(s[r],t);return t}function Up(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function Np(i,e){let t=Bp(i,e);if(!t)return e;let n=qd(t,i);return $s(n,n.next),$s(t,t.next)}function Bp(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Kr(i,t))return t;do{if(Kr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let g=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>r&&(r=g,o=t.x<t.next.x?t:t.next,g===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,h=o.y,d=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Hd(s<h?n:r,s,l,h,s<h?r:n,s,t.x,t.y)){let g=Math.abs(s-t.y)/(n-t.x);$o(t,i)&&(g<d||g===d&&(t.x>o.x||t.x===o.x&&Fp(o,t)))&&(o=t,d=g)}t=t.next}while(t!==a);return o}function Fp(i,e){return _n(i.prev,i,e.prev)<0&&_n(e.next,i,i.next)<0}function kp(i,e,t,n){let s=i;do s.z===0&&(s.z=qh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Vp(s)}function Vp(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let h=0;h<t&&(a++,o=o.nextZ,!!o);h++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function qh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function Lp(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Hd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Do(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Hd(i,e,t,n,s,r,o,a)}function zp(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!Gp(i,e)&&($o(i,e)&&$o(e,i)&&Wp(i,e)&&(_n(i.prev,i,e.prev)||_n(i,e.prev,e))||Kr(i,e)&&_n(i.prev,i,i.next)>0&&_n(e.prev,e,e.next)>0)}function _n(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Kr(i,e){return i.x===e.x&&i.y===e.y}function Yd(i,e,t,n){let s=fc(_n(i,e,t)),r=fc(_n(i,e,n)),o=fc(_n(t,n,i)),a=fc(_n(t,n,e));return!!(s!==r&&o!==a||s===0&&uc(i,t,e)||r===0&&uc(i,n,e)||o===0&&uc(t,i,n)||a===0&&uc(t,e,n))}function uc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function fc(i){return i>0?1:i<0?-1:0}function Gp(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Yd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function $o(i,e){return _n(i.prev,i,i.next)<0?_n(i,e,i.next)>=0&&_n(i,i.prev,e)>=0:_n(i,e,i.prev)<0||_n(i,i.next,e)<0}function Wp(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function qd(i,e){let t=Kh(i.i,i.x,i.y),n=Kh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function qf(i,e,t,n){let s=Kh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function Jo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Kh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xp(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Zh=class{static triangulate(e,t,n=2){return Cp(e,t,n)}},si=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Kf(e),Zf(n,e);let o=e.length;t.forEach(Kf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Zf(n,t[l]);let a=Zh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Kf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Zf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Fn=class i extends Et{constructor(e=new yn([new Ae(.5,.5),new Ae(-.5,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let h=e[a];o(h)}this.setAttribute("position",new et(s,3)),this.setAttribute("uv",new et(r,2)),this.computeVertexNormals();function o(a){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,c=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:u-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Hp,M,v=!1,E,w,x,S;if(_){M=_.getSpacedPoints(d),v=!0,c=!1;let Se=_.isCatmullRomCurve3?_.closed:!1;E=_.computeFrenetFrames(d,Se),w=new O,x=new O,S=new O}c||(p=0,u=0,f=0,m=0);let P=a.extractPoints(h),I=P.shape,N=P.holes;!si.isClockWise(I)&&(I=I.reverse());for(let Se=0,Ge=N.length;Se<Ge;Se++){let We=N[Se];si.isClockWise(We)&&(N[Se]=We.reverse())}function F(Se){let We=10000000000000001e-36,$e=Se[0];for(let Pe=1;Pe<=Se.length;Pe++){let gt=Pe%Se.length,ht=Se[gt],Y=ht.x-$e.x,Ne=ht.y-$e.y,He=Y*Y+Ne*Ne,D=Math.max(Math.abs(ht.x),Math.abs(ht.y),Math.abs($e.x),Math.abs($e.y)),Ce=We*D*D;if(He<=Ce){Se.splice(gt,1),Pe--;continue}$e=ht}}F(I),N.forEach(F);let $=N.length,ee=I;for(let Se=0;Se<$;Se++){let Ge=N[Se];I=I.concat(Ge)}function de(Se,Ge,We){return Ge||Ct("ExtrudeGeometry: vec does not exist"),Se.clone().addScaledVector(Ge,We)}let L=I.length;function Z(Se,Ge,We){let $e,Pe,gt,ht=Se.x-Ge.x,Y=Se.y-Ge.y,Ne=We.x-Se.x,He=We.y-Se.y,D=ht*ht+Y*Y,Ce=ht*He-Y*Ne;if(Math.abs(Ce)>Number.EPSILON){let Oe=Math.sqrt(D),Ze=Math.sqrt(Ne*Ne+He*He),ye=Ge.x-Y/Oe,Be=Ge.y+ht/Oe,Re=We.x-He/Ze,Ve=We.y+Ne/Ze,R=((Re-ye)*He-(Ve-Be)*Ne)/(ht*He-Y*Ne);$e=ye+ht*R-Se.x,Pe=Be+Y*R-Se.y;let b=$e*$e+Pe*Pe;if(b<=2)return new Ae($e,Pe);gt=Math.sqrt(b/2)}else{let Oe=!1;ht>Number.EPSILON?Ne>Number.EPSILON&&(Oe=!0):ht<-Number.EPSILON?Ne<-Number.EPSILON&&(Oe=!0):Math.sign(Y)===Math.sign(He)&&(Oe=!0),Oe?($e=-Y,Pe=ht,gt=Math.sqrt(D)):($e=ht,Pe=Y,gt=Math.sqrt(D/2))}return new Ae($e/gt,Pe/gt)}let G=[];for(let Se=0,Ge=ee.length,We=Ge-1,$e=Se+1;Se<Ge;Se++,We++,$e++)We===Ge&&(We=0),$e===Ge&&($e=0),G[Se]=Z(ee[Se],ee[We],ee[$e]);let B=[],z,j=G.concat();for(let Se=0,Ge=$;Se<Ge;Se++){let We=N[Se];z=[];for(let $e=0,Pe=We.length,gt=Pe-1,ht=$e+1;$e<Pe;$e++,gt++,ht++)gt===Pe&&(gt=0),ht===Pe&&(ht=0),z[$e]=Z(We[$e],We[gt],We[ht]);B.push(z),j=j.concat(z)}let ue;if(p===0)ue=si.triangulateShape(ee,N);else{let Se=[],Ge=[];for(let We=0;We<p;We++){let $e=We/p,Pe=u*Math.cos($e*Math.PI/2),gt=f*Math.sin($e*Math.PI/2)+m;for(let ht=0,Y=ee.length;ht<Y;ht++){let Ne=de(ee[ht],G[ht],gt);Le(Ne.x,Ne.y,-Pe),$e===0&&Se.push(Ne)}for(let ht=0,Y=$;ht<Y;ht++){let Ne=N[ht];z=B[ht];let He=[];for(let D=0,Ce=Ne.length;D<Ce;D++){let Oe=de(Ne[D],z[D],gt);Le(Oe.x,Oe.y,-Pe),$e===0&&He.push(Oe)}$e===0&&Ge.push(He)}}ue=si.triangulateShape(Se,Ge)}let V=ue.length,fe=f+m;for(let Se=0;Se<L;Se++){let Ge=c?de(I[Se],j[Se],fe):I[Se];v?(x.copy(E.normals[0]).multiplyScalar(Ge.x),w.copy(E.binormals[0]).multiplyScalar(Ge.y),S.copy(M[0]).add(x).add(w),Le(S.x,S.y,S.z)):Le(Ge.x,Ge.y,0)}for(let Se=1;Se<=d;Se++)for(let Ge=0;Ge<L;Ge++){let We=c?de(I[Ge],j[Ge],fe):I[Ge];v?(x.copy(E.normals[Se]).multiplyScalar(We.x),w.copy(E.binormals[Se]).multiplyScalar(We.y),S.copy(M[Se]).add(x).add(w),Le(S.x,S.y,S.z)):Le(We.x,We.y,g/d*Se)}for(let Se=p-1;Se>=0;Se--){let Ge=Se/p,We=u*Math.cos(Ge*Math.PI/2),$e=f*Math.sin(Ge*Math.PI/2)+m;for(let Pe=0,gt=ee.length;Pe<gt;Pe++){let ht=de(ee[Pe],G[Pe],$e);Le(ht.x,ht.y,g+We)}for(let Pe=0,gt=N.length;Pe<gt;Pe++){let ht=N[Pe];z=B[Pe];for(let Y=0,Ne=ht.length;Y<Ne;Y++){let He=de(ht[Y],z[Y],$e);v?Le(He.x,He.y+M[d-1].y,M[d-1].x+We):Le(He.x,He.y,g+We)}}}Ee(),Ue();function Ee(){let Se=s.length/3;if(c){let Ge=0,We=L*Ge;for(let $e=0;$e<V;$e++){let Pe=ue[$e];Ie(Pe[2]+We,Pe[1]+We,Pe[0]+We)}Ge=d+p*2,We=L*Ge;for(let $e=0;$e<V;$e++){let Pe=ue[$e];Ie(Pe[0]+We,Pe[1]+We,Pe[2]+We)}}else{for(let Ge=0;Ge<V;Ge++){let We=ue[Ge];Ie(We[2],We[1],We[0])}for(let Ge=0;Ge<V;Ge++){let We=ue[Ge];Ie(We[0]+L*d,We[1]+L*d,We[2]+L*d)}}n.addGroup(Se,s.length/3-Se,0)}function Ue(){let Se=s.length/3,Ge=0;De(ee,Ge),Ge+=ee.length;for(let We=0,$e=N.length;We<$e;We++){let Pe=N[We];De(Pe,Ge),Ge+=Pe.length}n.addGroup(Se,s.length/3-Se,1)}function De(Se,Ge){let We=Se.length;for(;--We>=0;){let $e=We,Pe=We-1;Pe<0&&(Pe=Se.length-1);for(let gt=0,ht=d+p*2;gt<ht;gt++){let Y=L*gt,Ne=L*(gt+1),He=Ge+$e+Y,D=Ge+Pe+Y,Ce=Ge+Pe+Ne,Oe=Ge+$e+Ne;qe(He,D,Ce,Oe)}}}function Le(Se,Ge,We){l.push(Se),l.push(Ge),l.push(We)}function Ie(Se,Ge,We){dt(Se),dt(Ge),dt(We);let $e=s.length/3,Pe=y.generateTopUV(n,s,$e-3,$e-2,$e-1);mt(Pe[0]),mt(Pe[1]),mt(Pe[2])}function qe(Se,Ge,We,$e){dt(Se),dt(Ge),dt($e),dt(Ge),dt(We),dt($e);let Pe=s.length/3,gt=y.generateSideWallUV(n,s,Pe-6,Pe-3,Pe-2,Pe-1);mt(gt[0]),mt(gt[1]),mt(gt[3]),mt(gt[1]),mt(gt[2]),mt(gt[3])}function dt(Se){s.push(l[Se*3+0]),s.push(l[Se*3+1]),s.push(l[Se*3+2])}function mt(Se){r.push(Se.x),r.push(Se.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Yp(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Lc[s.type]().fromJSON(s)),new i(n,e.options)}},Hp={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],h=e[s*3],d=e[s*3+1];return[new Ae(r,o),new Ae(a,l),new Ae(h,d)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],h=e[n*3],d=e[n*3+1],g=e[n*3+2],c=e[s*3],u=e[s*3+1],f=e[s*3+2],m=e[r*3],p=e[r*3+1],_=e[r*3+2];return Math.abs(a-d)<Math.abs(o-h)?[new Ae(o,1-l),new Ae(h,1-g),new Ae(c,1-f),new Ae(m,1-_)]:[new Ae(a,1-l),new Ae(d,1-g),new Ae(u,1-f),new Ae(p,1-_)]}};function Yp(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Js=class i extends Et{constructor(e=[new Ae(0,-.5),new Ae(.5,0),new Ae(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Vt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],d=1/t,g=new O,c=new Ae,u=new O,f=new O,m=new O,p=0,_=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,u.x=_*1,u.y=-p,u.z=_*0,m.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:p=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,u.x=_*1,u.y=-p,u.z=_*0,f.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),l.push(u.x,u.y,u.z),m.copy(f)}for(let y=0;y<=t;y++){let M=n+y*d*s,v=Math.sin(M),E=Math.cos(M);for(let w=0;w<=e.length-1;w++){g.x=e[w].x*v,g.y=e[w].y,g.z=e[w].x*E,o.push(g.x,g.y,g.z),c.x=y/t,c.y=w/(e.length-1),a.push(c.x,c.y);let x=l[3*w+0]*v,S=l[3*w+1],P=l[3*w+0]*E;h.push(x,S,P)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let v=M+y*e.length,E=v,w=v+e.length,x=v+e.length+1,S=v+1;r.push(E,w,S),r.push(x,S,w)}this.setIndex(r),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Bt=class i extends Et{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),h=a+1,d=l+1,g=e/a,c=t/l,u=[],f=[],m=[],p=[];for(let _=0;_<d;_++){let y=_*c-o;for(let M=0;M<h;M++){let v=M*g-r;f.push(v,-y,0),m.push(0,0,1),p.push(M/a),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<a;y++){let M=y+h*_,v=y+h*(_+1),E=y+1+h*(_+1),w=y+1+h*_;u.push(M,v,w),u.push(v,E,w)}this.setIndex(u),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(m,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Zi=class i extends Et{constructor(e=new yn([new Ae(0,.5),new Ae(-.5,-.5),new Ae(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let d=0;d<e.length;d++)h(e[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new et(s,3)),this.setAttribute("normal",new et(r,3)),this.setAttribute("uv",new et(o,2));function h(d){let g=s.length/3,c=d.extractPoints(t),u=c.shape,f=c.holes;si.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,_=f.length;p<_;p++){let y=f[p];si.isClockWise(y)===!0&&(f[p]=y.reverse())}let m=si.triangulateShape(u,f);for(let p=0,_=f.length;p<_;p++){let y=f[p];u=u.concat(y)}for(let p=0,_=u.length;p<_;p++){let y=u[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,_=m.length;p<_;p++){let y=m[p],M=y[0]+g,v=y[1]+g,E=y[2]+g;n.push(M,v,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return qp(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function qp(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var Mn=class i extends Et{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,d=[],g=new O,c=new O,u=[],f=[],m=[],p=[];for(let _=0;_<=n;_++){let y=[],M=_/n,v=o+M*a,E=e*Math.cos(v),w=Math.sqrt(e*e-E*E),x=0;_===0&&o===0?x=.5/t:_===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let P=S/t,I=s+P*r;g.x=-w*Math.cos(I),g.y=E,g.z=w*Math.sin(I),f.push(g.x,g.y,g.z),c.copy(g).normalize(),m.push(c.x,c.y,c.z),p.push(P+x,1-M),y.push(h++)}d.push(y)}for(let _=0;_<n;_++)for(let y=0;y<t;y++){let M=d[_][y+1],v=d[_][y],E=d[_+1][y],w=d[_+1][y+1];(_!==0||o>0)&&u.push(M,v,w),(_!==n-1||l<Math.PI)&&u.push(v,E,w)}this.setIndex(u),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(m,3)),this.setAttribute("uv",new et(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ms=class i extends Et{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],d=[],g=[],c=new O,u=new O,f=new O;for(let m=0;m<=n;m++){let p=o+m/n*a;for(let _=0;_<=s;_++){let y=_/s*r;u.x=(e+t*Math.cos(p))*Math.cos(y),u.y=(e+t*Math.cos(p))*Math.sin(y),u.z=t*Math.sin(p),h.push(u.x,u.y,u.z),c.x=e*Math.cos(y),c.y=e*Math.sin(y),f.subVectors(u,c).normalize(),d.push(f.x,f.y,f.z),g.push(_/s),g.push(m/n)}}for(let m=1;m<=n;m++)for(let p=1;p<=s;p++){let _=(s+1)*m+p-1,y=(s+1)*(m-1)+p-1,M=(s+1)*(m-1)+p,v=(s+1)*m+p;l.push(_,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new et(h,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ln=class i extends Et{constructor(e=new Ko(new O(-1,-1,0),new O(-1,1,0),new O(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new O,l=new O,h=new Ae,d=new O,g=[],c=[],u=[],f=[];m(),this.setIndex(f),this.setAttribute("position",new et(g,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(u,2));function m(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),y(),_()}function p(M){d=e.getPointAt(M/t,d);let v=o.normals[M],E=o.binormals[M];for(let w=0;w<=s;w++){let x=w/s*Math.PI*2,S=Math.sin(x),P=-Math.cos(x);l.x=P*v.x+S*E.x,l.y=P*v.y+S*E.y,l.z=P*v.z+S*E.z,l.normalize(),c.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,g.push(a.x,a.y,a.z)}}function _(){for(let M=1;M<=t;M++)for(let v=1;v<=s;v++){let E=(s+1)*(M-1)+(v-1),w=(s+1)*M+(v-1),x=(s+1)*M+v,S=(s+1)*(M-1)+v;f.push(E,w,S),f.push(w,x,S)}}function y(){for(let M=0;M<=t;M++)for(let v=0;v<=s;v++)h.x=M/t,h.y=v/s,u.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Lc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function ar(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(Qf(s))s.isRenderTargetTexture?(Rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(Qf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Yn(i){let e={};for(let t=0;t<i.length;t++){let n=ar(i[t]);for(let s in n)e[s]=n[s]}return e}function Qf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Kp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Au(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Gt.workingColorSpace}var cr={clone:ar,merge:Yn},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jt=class extends Ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new ze().setHex(s.value);break;case"v2":this.uniforms[n].value=new Ae().fromArray(s.value);break;case"v3":this.uniforms[n].value=new O().fromArray(s.value);break;case"v4":this.uniforms[n].value=new cn().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Ot().fromArray(s.value);break;case"m4":this.uniforms[n].value=new _t().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Gc=class extends Jt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},it=class extends Ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ze(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ze(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Vl,this.normalScale=new Ae(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},js=class extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Ae(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ze(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ze(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ze(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){vi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var er=class extends Ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Wc=class extends Ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ir(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function dc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Os=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Xc=class extends Os{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wh,endingEnd:Wh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xh:r=e,a=2*t-n;break;case Hh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xh:o=e,l=2*n-t;break;case Hh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let h=(n-t)*.5,d=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,d=this._offsetPrev,g=this._offsetNext,c=this._weightPrev,u=this._weightNext,f=(n-t)/(s-t),m=f*f,p=m*f,_=-c*p+2*c*m-c*f,y=(1+c)*p+(-1.5-2*c)*m+(-.5+c)*f+1,M=(-1-u)*p+(1.5+u)*m+.5*f,v=u*p-u*m;for(let E=0;E!==a;++E)r[E]=_*o[d+E]+y*o[h+E]+M*o[l+E]+v*o[g+E];return r}},Hc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,d=(n-t)/(s-t),g=1-d;for(let c=0;c!==a;++c)r[c]=o[h+c]*g+o[l+c]*d;return r}},Yc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},qc=class extends Os{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,d=this.inTangents,g=this.outTangents;if(!d||!g){let f=(n-t)/(s-t),m=1-f;for(let p=0;p!==a;++p)r[p]=o[h+p]*m+o[l+p]*f;return r}let c=a*2,u=e-1;for(let f=0;f!==a;++f){let m=o[h+f],p=o[l+f],_=u*c+f*2,y=g[_],M=g[_+1],v=e*c+f*2,E=d[v],w=d[v+1],x=Jp(n,t,y,E,s);r[f]=Kd(x,m,M,w,p)}return r}};function Kd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function $p(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function Jp(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Kd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=$p(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var mi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ir(t,this.TimeBufferType),this.values=Ir(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ir(e.times,Array),values:Ir(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),dc(e.settings)&&(n.settings={inTangents:Ir(e.settings.inTangents,Array),outTangents:Ir(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new qc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Uo:t=this.InterpolantFactoryMethodDiscrete;break;case Cc:t=this.InterpolantFactoryMethodLinear;break;case _c:t=this.InterpolantFactoryMethodSmooth;break;case Gh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Rt("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Uo;case this.InterpolantFactoryMethodLinear:return Cc;case this.InterpolantFactoryMethodSmooth:return _c;case this.InterpolantFactoryMethodBezier:return Gh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;dc(this.settings)&&($f(this.settings.inTangents,e),$f(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;dc(this.settings)&&(Jf(this.settings.inTangents,e),Jf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Ct("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ct("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){Ct("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){Ct("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&j1(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){Ct("KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===_c,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],d=e[a+1];if(h!==d&&(a!==1||h!==e[0]))if(s)l=!0;else{let g=a*n,c=g-n,u=g+n;for(let f=0;f!==n;++f){let m=t[g+f];if(m!==t[c+f]||m!==t[u+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let g=a*n,c=o*n;for(let u=0;u!==n;++u)t[c+u]=t[g+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,dc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function $f(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Jf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}mi.prototype.ValueTypeName="";mi.prototype.TimeBufferType=Float32Array;mi.prototype.ValueBufferType=Float32Array;mi.prototype.DefaultInterpolation=Cc;var Us=class extends mi{constructor(e,t,n){super(e,t,n)}};Us.prototype.ValueTypeName="bool";Us.prototype.ValueBufferType=Array;Us.prototype.DefaultInterpolation=Uo;Us.prototype.InterpolantFactoryMethodLinear=void 0;Us.prototype.InterpolantFactoryMethodSmooth=void 0;var Kc=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};Kc.prototype.ValueTypeName="color";var Zc=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};Zc.prototype.ValueTypeName="number";var Qc=class extends Os{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),h=e*a;for(let d=h+a;h!==d;h+=4)Kt.slerpFlat(r,0,o,h-a,o,h,l);return r}},jo=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Qc(this.times,this.values,this.getValueSize(),e)}};jo.prototype.ValueTypeName="quaternion";jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends mi{constructor(e,t,n){super(e,t,n)}};Ns.prototype.ValueTypeName="string";Ns.prototype.ValueBufferType=Array;Ns.prototype.DefaultInterpolation=Uo;Ns.prototype.InterpolantFactoryMethodLinear=void 0;Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var $c=class extends mi{constructor(e,t,n,s){super(e,t,n,s)}};$c.prototype.ValueTypeName="vector";var yc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(jf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!jf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function jf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Jc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,g){return h.push(d,g),this},this.removeHandler=function(d){let g=h.indexOf(d);return g!==-1&&h.splice(g,2),this},this.getHandler=function(d){for(let g=0,c=h.length;g<c;g+=2){let u=h[g],f=h[g+1];if(u.global&&(u.lastIndex=0),u.test(d))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Zd=new Jc,Zr=class{constructor(e){this.manager=e!==void 0?e:Zd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Zr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Dr=new WeakMap,jc=class extends Zr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=yc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let g=Dr.get(o);g===void 0&&(g=[],Dr.set(o,g)),g.push({onLoad:t,onError:s})}return o}let a=Fr("img");function l(){d(),t&&t(this);let g=Dr.get(this)||[];for(let c=0;c<g.length;c++){let u=g[c];u.onLoad&&u.onLoad(this)}Dr.delete(this),r.manager.itemEnd(e)}function h(g){d(),s&&s(g),yc.remove(`image:${e}`);let c=Dr.get(this)||[];for(let u=0;u<c.length;u++){let f=c[u];f.onError&&f.onError(g)}Dr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),yc.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var tr=class extends Zr{constructor(e){super(e)}load(e,t,n,s){let r=new Hn,o=new jc(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Qr=class extends Bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ze(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},nr=class extends Qr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ze(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},zh=new _t,ed=new O,td=new O,ea=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ae(512,512),this.mapType=oi,this.map=null,this.mapPass=null,this.matrix=new _t,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Rs,this._frameExtents=new Ae(1,1),this._viewportCount=1,this._viewports=[new cn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;ed.setFromMatrixPosition(e.matrixWorld),t.position.copy(ed),td.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(td),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){zh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(zh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Br||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),t.multiply(zh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},pc=new O,mc=new Kt,zi=new O,ta=class extends Bn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new _t,this.projectionMatrix=new _t,this.projectionMatrixInverse=new _t,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(pc,mc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,zi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(pc,mc,zi),zi.x===1&&zi.y===1&&zi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(pc,mc,zi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},As=new O,nd=new Ae,id=new Ae,Xn=class extends ta{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Rc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(dh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Rc*2*Math.atan(Math.tan(dh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){As.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(As.x,As.y).multiplyScalar(-e/As.z),As.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(As.x,As.y).multiplyScalar(-e/As.z)}getViewSize(e,t){return this.getViewBounds(e,nd,id),t.subVectors(id,nd)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(dh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Qh=class extends ea{constructor(){super(new Xn(90,1,.5,500)),this.isPointLightShadow=!0}},jn=class extends Qr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Qh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},ir=class extends ta{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$h=class extends ea{constructor(){super(new ir(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Bs=class extends Qr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Bn.DEFAULT_UP),this.updateMatrix(),this.target=new Bn,this.shadow=new $h}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Pr=-90,Or=1,$r=class extends Bn{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Xn(Pr,Or,e,t);s.layers=this.layers,this.add(s);let r=new Xn(Pr,Or,e,t);r.layers=this.layers,this.add(r);let o=new Xn(Pr,Or,e,t);o.layers=this.layers,this.add(o);let a=new Xn(Pr,Or,e,t);a.layers=this.layers,this.add(a);let l=new Xn(Pr,Or,e,t);l.layers=this.layers,this.add(l);let h=new Xn(Pr,Or,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,d]=this.children,g=e.getRenderTarget(),c=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(g,c,u),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},el=class extends Xn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},na=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=jp.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function jp(){this._document.hidden===!1&&this.reset()}var Cu="\\[\\]\\.:\\/",em=new RegExp("["+Cu+"]","g"),Ru="[^"+Cu+"]",tm="[^"+Cu.replace("\\.","")+"]",nm=/((?:WC+[\/:])*)/.source.replace("WC",Ru),im=/(WCOD+)?/.source.replace("WCOD",tm),sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ru),rm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ru),om=new RegExp("^"+nm+im+sm+rm+"$"),am=["material","materials","bones","map"],gc=["__proto__","constructor","prototype"],Jh=class{constructor(e,t,n){let s=n||un.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},un=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(em,"")}static parseTrackName(e){let t=om.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Rt("PropertyBinding: No target node found for track: "+this.path+".");return}if(gc.includes(n)||gc.includes(t.objectIndex)||gc.includes(s)||gc.includes(r)){Ct("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){Ct("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){Ct("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){Ct("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){Ct("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){Ct("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){Ct("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;Ct("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){Ct("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){Ct("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};un.Composite=Jh;un.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};un.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};un.prototype.GetterByBindingType=[un.prototype._getValue_direct,un.prototype._getValue_array,un.prototype._getValue_arrayElement,un.prototype._getValue_toArray];un.prototype.SetterByBindingTypeAndVersioning=[[un.prototype._setValue_direct,un.prototype._setValue_direct_setNeedsUpdate,un.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[un.prototype._setValue_array,un.prototype._setValue_array_setNeedsUpdate,un.prototype._setValue_array_setMatrixWorldNeedsUpdate],[un.prototype._setValue_arrayElement,un.prototype._setValue_arrayElement_setNeedsUpdate,un.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[un.prototype._setValue_fromArray,un.prototype._setValue_fromArray_setNeedsUpdate,un.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Sy=new Float32Array(1);var jh=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Iu(i,e,t,n){let s=cm(n);switch(t){case yu:return i*e;case eo:return i*e/s.components*s.byteLength;case rl:return i*e/s.components*s.byteLength;case Vs:return i*e*2/s.components*s.byteLength;case ol:return i*e*2/s.components*s.byteLength;case wu:return i*e*3/s.components*s.byteLength;case gi:return i*e*4/s.components*s.byteLength;case al:return i*e*4/s.components*s.byteLength;case ra:case oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case aa:case ca:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ll:case ul:return Math.max(i,16)*Math.max(e,8)/4;case cl:case hl:return Math.max(i,8)*Math.max(e,8)/2;case fl:case dl:case ml:case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case pl:case la:case _l:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case wl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case bl:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case El:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Cl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Dl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Pl:case Ol:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Nl:case Bl:return Math.ceil(i/4)*Math.ceil(e/4)*8;case ha:case Fl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function cm(i){switch(i){case oi:case mu:return{byteLength:1,components:1};case jr:case gu:case Rn:return{byteLength:2,components:1};case il:case sl:return{byteLength:2,components:4};case Ni:case nl:case ti:return{byteLength:4,components:1};case _u:case xu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function _0(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function pm(i){let e=new WeakMap;function t(l,h){let d=l.array,g=l.usage,c=d.byteLength,u=i.createBuffer();i.bindBuffer(h,u),i.bufferData(h,d,g),l.onUploadCallback();let f;if(d instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=i.HALF_FLOAT;else if(d instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=i.SHORT;else if(d instanceof Uint32Array)f=i.UNSIGNED_INT;else if(d instanceof Int32Array)f=i.INT;else if(d instanceof Int8Array)f=i.BYTE;else if(d instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:c}}function n(l,h,d){let g=h.array,c=h.updateRanges;if(i.bindBuffer(d,l),c.length===0)i.bufferSubData(d,0,g);else{c.sort(s);let u=0;for(let f=1;f<c.length;f++){let m=c[u],p=c[f];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++u,c[u]=p)}c.length=u+1;for(let f=0,m=c.length;f<m;f++){let p=c[f];i.bufferSubData(d,p.start*g.BYTES_PER_ELEMENT,g,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,h),d.version=l.version}}return{get:r,remove:o,update:a}}var mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,gm=`#ifdef USE_ALPHAHASH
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
#endif`,_m=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vm=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,Mm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sm=`#ifdef USE_BATCHING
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
#endif`,bm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Tm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Am=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cm=`#ifdef USE_IRIDESCENCE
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
#endif`,Rm=`#ifdef USE_BUMPMAP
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
#endif`,Im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Um=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Nm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Bm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
} // validated`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,zm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Gm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Xm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Hm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ym=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
#endif`,Zm=`#ifdef USE_ENVMAP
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
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,$m=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,e2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,t2=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,n2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,i2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,s2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,r2=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,o2=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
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
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,a2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,c2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,l2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,h2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,u2=`PhysicalMaterial material;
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
#endif`,f2=`uniform sampler2D dfgLUT;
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,d2=`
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,p2=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
#endif`,m2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,g2=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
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
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
#endif`,_2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,x2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,y2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,w2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,v2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,M2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,S2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,b2=`#if defined( USE_POINTS_UV )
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
#endif`,E2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,T2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,A2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,C2=`#if defined( USE_MORPHCOLORS )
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
#endif`,R2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,I2=`#ifdef USE_MORPHTARGETS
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
#endif`,D2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,P2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,O2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,U2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,N2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,F2=`#ifdef USE_NORMALMAP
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
#endif`,k2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,L2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,z2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,G2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,W2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,X2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,H2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Y2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,q2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,K2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Z2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Q2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,$2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,J2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,j2=`float getShadowMask() {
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
}`,eg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tg=`#ifdef USE_SKINNING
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
#endif`,ng=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ig=`#ifdef USE_SKINNING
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
#endif`,sg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,og=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cg=`#ifdef USE_TRANSMISSION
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
#endif`,lg=`#ifdef USE_TRANSMISSION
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
#endif`,hg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mg=`uniform sampler2D t2D;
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
}`,gg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_g=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wg=`#include <common>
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
}`,vg=`#if DEPTH_PACKING == 3200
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
}`,Mg=`#define DISTANCE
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
}`,Sg=`#define DISTANCE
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
}`,bg=`varying vec3 vWorldDirection;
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
}`,Tg=`uniform float scale;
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
}`,Ag=`uniform vec3 diffuse;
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
}`,Cg=`#include <common>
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
}`,Rg=`uniform vec3 diffuse;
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
}`,Ig=`#define LAMBERT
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
}`,Dg=`#define LAMBERT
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
}`,Pg=`#define MATCAP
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
}`,Og=`#define MATCAP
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
}`,Ug=`#define NORMAL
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
}`,Ng=`#define NORMAL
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
}`,Bg=`#define PHONG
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
}`,Fg=`#define PHONG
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
}`,Lg=`#define TOON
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
}`,zg=`#define TOON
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
}`,Gg=`uniform float size;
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#include <common>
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
}`,Hg=`uniform vec3 color;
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
}`,Yg=`uniform float rotation;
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
}`,qg=`uniform vec3 diffuse;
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
}`,Ut={alphahash_fragment:mm,alphahash_pars_fragment:gm,alphamap_fragment:_m,alphamap_pars_fragment:xm,alphatest_fragment:ym,alphatest_pars_fragment:wm,aomap_fragment:vm,aomap_pars_fragment:Mm,batching_pars_vertex:Sm,batching_vertex:bm,begin_vertex:Em,beginnormal_vertex:Tm,bsdfs:Am,iridescence_fragment:Cm,bumpmap_pars_fragment:Rm,clipping_planes_fragment:Im,clipping_planes_pars_fragment:Dm,clipping_planes_pars_vertex:Pm,clipping_planes_vertex:Om,color_fragment:Um,color_pars_fragment:Nm,color_pars_vertex:Bm,color_vertex:Fm,common:km,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Lm,displacementmap_vertex:zm,emissivemap_fragment:Gm,emissivemap_pars_fragment:Wm,colorspace_fragment:Xm,colorspace_pars_fragment:Hm,envmap_fragment:Ym,envmap_common_pars_fragment:qm,envmap_pars_fragment:Km,envmap_pars_vertex:Zm,envmap_physical_pars_fragment:o2,envmap_vertex:Qm,fog_vertex:$m,fog_pars_vertex:Jm,fog_fragment:jm,fog_pars_fragment:e2,gradientmap_pars_fragment:t2,lightmap_pars_fragment:n2,lights_lambert_fragment:i2,lights_lambert_pars_fragment:s2,lights_pars_begin:r2,lights_toon_fragment:a2,lights_toon_pars_fragment:c2,lights_phong_fragment:l2,lights_phong_pars_fragment:h2,lights_physical_fragment:u2,lights_physical_pars_fragment:f2,lights_fragment_begin:d2,lights_fragment_maps:p2,lights_fragment_end:m2,lightprobes_pars_fragment:g2,logdepthbuf_fragment:_2,logdepthbuf_pars_fragment:x2,logdepthbuf_pars_vertex:y2,logdepthbuf_vertex:w2,map_fragment:v2,map_pars_fragment:M2,map_particle_fragment:S2,map_particle_pars_fragment:b2,metalnessmap_fragment:E2,metalnessmap_pars_fragment:T2,morphinstance_vertex:A2,morphcolor_vertex:C2,morphnormal_vertex:R2,morphtarget_pars_vertex:I2,morphtarget_vertex:D2,normal_fragment_begin:P2,normal_fragment_maps:O2,normal_pars_fragment:U2,normal_pars_vertex:N2,normal_vertex:B2,normalmap_pars_fragment:F2,clearcoat_normal_fragment_begin:k2,clearcoat_normal_fragment_maps:V2,clearcoat_pars_fragment:L2,iridescence_pars_fragment:z2,opaque_fragment:G2,packing:W2,premultiplied_alpha_fragment:X2,project_vertex:H2,dithering_fragment:Y2,dithering_pars_fragment:q2,roughnessmap_fragment:K2,roughnessmap_pars_fragment:Z2,shadowmap_pars_fragment:Q2,shadowmap_pars_vertex:$2,shadowmap_vertex:J2,shadowmask_pars_fragment:j2,skinbase_vertex:eg,skinning_pars_vertex:tg,skinning_vertex:ng,skinnormal_vertex:ig,specularmap_fragment:sg,specularmap_pars_fragment:rg,tonemapping_fragment:og,tonemapping_pars_fragment:ag,transmission_fragment:cg,transmission_pars_fragment:lg,uv_pars_fragment:hg,uv_pars_vertex:ug,uv_vertex:fg,worldpos_vertex:dg,background_vert:pg,background_frag:mg,backgroundCube_vert:gg,backgroundCube_frag:_g,cube_vert:xg,cube_frag:yg,depth_vert:wg,depth_frag:vg,distance_vert:Mg,distance_frag:Sg,equirect_vert:bg,equirect_frag:Eg,linedashed_vert:Tg,linedashed_frag:Ag,meshbasic_vert:Cg,meshbasic_frag:Rg,meshlambert_vert:Ig,meshlambert_frag:Dg,meshmatcap_vert:Pg,meshmatcap_frag:Og,meshnormal_vert:Ug,meshnormal_frag:Ng,meshphong_vert:Bg,meshphong_frag:Fg,meshphysical_vert:kg,meshphysical_frag:Vg,meshtoon_vert:Lg,meshtoon_frag:zg,points_vert:Gg,points_frag:Wg,shadow_vert:Xg,shadow_frag:Hg,sprite_vert:Yg,sprite_frag:qg},da=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new zo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new sn(5,5,5),r=new Jt({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:kn,blending:gs});r.uniforms.tEquirect.value=t;let o=new Ye(s,r),a=t.minFilter;return t.minFilter===xs&&(t.minFilter=Nn),new $r(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Xl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new $r(1,10,null),this._boxMesh=new Ye(new sn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===_s||e.mapping===ks?(this._cubemapMaterial===null&&(this._cubemapMaterial=$d(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=$d(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Hl(i,e,t){return new da(i,{minFilter:xs,generateMipmaps:e,type:Rn,colorSpace:Ks,depthBuffer:t})}function io(i,e,t){return new Jt({name:i,uniforms:e,vertexShader:Ut.cube_vert,fragmentShader:t,side:kn,blending:gs,depthTest:!1,depthWrite:!1})}function Qd(i){return io(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function $d(i){return io(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Kg=256,Jd=256,Zg=512,Ou=class{constructor(e){this._cubeMapGenerator=new Xl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Ll(6/r),16),Kg),a=Math.min(2*o,Jd),l=2/a,h=2/o,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Hl(o,!1,!1),n.texture.minFilter=Nn);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Qg());let c=this._blurMaterial.uniforms;return c.envMap.value=g.texture,c.falloff.value=-.5/(d*d),c.level.value=Math.log2(g.width/a),c.sourceSize.value=a,c.radius.value=o>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===_s||e.mapping===ks?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ll(s),Jd),Zg);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Hl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Qg(){return io("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var st={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new Ae(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ae(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Ji={basic:{uniforms:Yn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:Yn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:Yn([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:Yn([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:Yn([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new ze(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:Yn([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:Yn([st.points,st.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:Yn([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:Yn([st.common,st.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:Yn([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:Yn([st.sprite,st.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distance:{uniforms:Yn([st.common,st.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distance_vert,fragmentShader:Ut.distance_frag},shadow:{uniforms:Yn([st.lights,st.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};Ji.physical={uniforms:Yn([Ji.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new Ae(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new Ae},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new Ae},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};var Gl={r:0,b:0,g:0},$g=new _t,x0=new Ot;x0.set(-1,0,0,0,1,0,0,0,1);function Jg(i,e,t,n,s,r){let o=new ze(0),a=s===!0?0:1,l,h,d=null,g=0,c=null,u=new WeakMap,f=null;function m(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let x=w.mapping;(x===_s||x===ks||x===ia||x===sa)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=p(E):w=e.get(w)}return w}function p(E){let w=E.background,x=u.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==w||x.version!==w.pmremVersion||x.blurriness!==S){let P=w.image;if(!(P&&(w.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;f===null&&(f=new Ou(i)),x.renderTarget=f.fromTexture(w,S,x.renderTarget),x.texture!==w&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),w.addEventListener("dispose",x.onTextureDispose),x.texture=w),x.version=w.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function _(E){let w=!1,x=m(E);x===null?M(o,a):x&&x.isColor&&(M(x,1),w=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,w){let x=m(w);x&&x.isCubeTexture?(h===void 0&&(h=new Ye(new sn(1,1,1),new Jt({name:"BackgroundCubeMaterial",uniforms:ar(Ji.backgroundCube.uniforms),vertexShader:Ji.backgroundCube.vertexShader,fragmentShader:Ji.backgroundCube.fragmentShader,side:kn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4($g.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(x0),h.material.toneMapped=Gt.getTransfer(x.colorSpace)!==en,(d!==x||g!==x.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,g=x.version,c=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ye(new Bt(2,2),new Jt({name:"BackgroundMaterial",uniforms:ar(Ji.background.uniforms),vertexShader:Ji.background.vertexShader,fragmentShader:Ji.background.fragmentShader,side:Si,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=Gt.getTransfer(x.colorSpace)!==en,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||g!==x.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,g=x.version,c=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function M(E,w){E.getRGB(Gl,Au(i)),t.buffers.color.setClear(Gl.r,Gl.g,Gl.b,w,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(E,w=1){o.set(E),a=w,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,M(o,a)},render:_,addToRenderList:y,dispose:v}}function jg(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function a(N,W,F,$,ee){let de=!1,L=g(N,$,F,W);r!==L&&(r=L,h(r.object)),de=u(N,$,F,ee),de&&f(N,$,F,ee),ee!==null&&e.update(ee,i.ELEMENT_ARRAY_BUFFER),(de||o)&&(o=!1,v(N,W,F,$),ee!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(ee).buffer))}function l(){return i.createVertexArray()}function h(N){return i.bindVertexArray(N)}function d(N){return i.deleteVertexArray(N)}function g(N,W,F,$){let ee=$.wireframe===!0,de=n[W.id];de===void 0&&(de={},n[W.id]=de);let L=N.isInstancedMesh===!0?N.id:0,Z=de[L];Z===void 0&&(Z={},de[L]=Z);let G=Z[F.id];G===void 0&&(G={},Z[F.id]=G);let B=G[ee];return B===void 0&&(B=c(l()),G[ee]=B),B}function c(N){let W=[],F=[],$=[];for(let ee=0;ee<t;ee++)W[ee]=0,F[ee]=0,$[ee]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:W,enabledAttributes:F,attributeDivisors:$,object:N,attributes:{},index:null}}function u(N,W,F,$){let ee=r.attributes,de=W.attributes,L=0,Z=F.getAttributes();for(let G in Z)if(Z[G].location>=0){let z=ee[G],j=de[G];if(j===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),z===void 0||z.attribute!==j||j&&z.data!==j.data)return!0;L++}return r.attributesNum!==L||r.index!==$}function f(N,W,F,$){let ee={},de=W.attributes,L=0,Z=F.getAttributes();for(let G in Z)if(Z[G].location>=0){let z=de[G];z===void 0&&(G==="instanceMatrix"&&N.instanceMatrix&&(z=N.instanceMatrix),G==="instanceColor"&&N.instanceColor&&(z=N.instanceColor));let j={};j.attribute=z,z&&z.data&&(j.data=z.data),ee[G]=j,L++}r.attributes=ee,r.attributesNum=L,r.index=$}function m(){let N=r.newAttributes;for(let W=0,F=N.length;W<F;W++)N[W]=0}function p(N){_(N,0)}function _(N,W){let F=r.newAttributes,$=r.enabledAttributes,ee=r.attributeDivisors;F[N]=1,$[N]===0&&(i.enableVertexAttribArray(N),$[N]=1),ee[N]!==W&&(i.vertexAttribDivisor(N,W),ee[N]=W)}function y(){let N=r.newAttributes,W=r.enabledAttributes;for(let F=0,$=W.length;F<$;F++)W[F]!==N[F]&&(i.disableVertexAttribArray(F),W[F]=0)}function M(N,W,F,$,ee,de,L){L===!0?i.vertexAttribIPointer(N,W,F,ee,de):i.vertexAttribPointer(N,W,F,$,ee,de)}function v(N,W,F,$){m();let ee=$.attributes,de=F.getAttributes(),L=W.defaultAttributeValues;for(let Z in de){let G=de[Z];if(G.location>=0){let B=ee[Z];if(B===void 0&&(Z==="instanceMatrix"&&N.instanceMatrix&&(B=N.instanceMatrix),Z==="instanceColor"&&N.instanceColor&&(B=N.instanceColor)),B!==void 0){let z=B.normalized,j=B.itemSize,ue=e.get(B);if(ue===void 0)continue;let V=ue.buffer,fe=ue.type,Ee=ue.bytesPerElement,Ue=fe===i.INT||fe===i.UNSIGNED_INT||B.gpuType===nl;if(B.isInterleavedBufferAttribute){let De=B.data,Le=De.isInterleavedBuffer===!0?De.stride:De.itemSize,Ie=B.offset;if(De.isInstancedInterleavedBuffer||De.isInstancedBufferAttribute){for(let qe=0;qe<G.locationSize;qe++)_(G.location+qe,De.meshPerAttribute);N.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=De.meshPerAttribute*De.count)}else for(let qe=0;qe<G.locationSize;qe++)p(G.location+qe);i.bindBuffer(i.ARRAY_BUFFER,V);for(let qe=0;qe<G.locationSize;qe++)M(G.location+qe,j/G.locationSize,fe,z,Le*Ee,(Ie+j/G.locationSize*qe)*Ee,Ue)}else{if(B.isInstancedBufferAttribute){for(let De=0;De<G.locationSize;De++)_(G.location+De,B.meshPerAttribute);N.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let De=0;De<G.locationSize;De++)p(G.location+De);i.bindBuffer(i.ARRAY_BUFFER,V);for(let De=0;De<G.locationSize;De++)M(G.location+De,j/G.locationSize,fe,z,j*Ee,j/G.locationSize*De*Ee,Ue)}}else if(L!==void 0){let z=L[Z];if(z!==void 0)switch(z.length){case 2:i.vertexAttrib2fv(G.location,z);break;case 3:i.vertexAttrib3fv(G.location,z);break;case 4:i.vertexAttrib4fv(G.location,z);break;default:i.vertexAttrib1fv(G.location,z)}}}}y()}function E(){P();for(let N in n){let W=n[N];for(let F in W){let $=W[F];for(let ee in $){let de=$[ee];for(let L in de)d(de[L].object),delete de[L];delete $[ee]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let W=n[N.id];for(let F in W){let $=W[F];for(let ee in $){let de=$[ee];for(let L in de)d(de[L].object),delete de[L];delete $[ee]}}delete n[N.id]}function x(N){for(let W in n){let F=n[W];for(let $ in F){let ee=F[$];if(ee[N.id]===void 0)continue;let de=ee[N.id];for(let L in de)d(de[L].object),delete de[L];delete ee[N.id]}}}function S(N){for(let W in n){let F=n[W],$=N.isInstancedMesh===!0?N.id:0,ee=F[$];if(ee!==void 0){for(let de in ee){let L=ee[de];for(let Z in L)d(L[Z].object),delete L[Z];delete ee[de]}delete F[$],Object.keys(F).length===0&&delete n[W]}}}function P(){I(),o=!0,r!==s&&(r=s,h(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:P,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:m,enableAttribute:p,disableUnusedAttributes:y}}function e3(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let c=0;for(let u=0;u<d;u++)c+=h[u];t.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function t3(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==gi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Rn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==oi&&x!==ti&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",d=l(h);d!==h&&(Rt("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:g,maxTextures:u,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:E,samples:w}}function n3(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Oi,a=new Ot,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,c){let u=g.length!==0||c||n!==0||s;return s=c,n=g.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,c){t=d(g,c,0)},this.setState=function(g,c,u){let f=g.clippingPlanes,m=g.clipIntersection,p=g.clipShadows,_=i.get(g);if(!s||f===null||f.length===0||r&&!p)r?d(null):h();else{let y=r?0:n,M=y*4,v=_.clippingState||null;l.value=v,v=d(f,c,M,u);for(let E=0;E!==M;++E)v[E]=t[E];_.clippingState=v,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(g,c,u,f){let m=g!==null?g.length:0,p=null;if(m!==0){if(p=l.value,f!==!0||p===null){let _=u+m*4,y=c.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<_)&&(p=new Float32Array(_));for(let M=0,v=u;M!==m;++M,v+=4)o.copy(g[M]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,p}}var jd=256,i3=3,s3=20,y0=256,w0=16,r3=3,o3=new O,a3=new ze,no=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=o3}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,c=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,m=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(e.background=l.getClearColor(a3));let p=new $r(n,s,d);return p.position.copy(a),p.update(l,e),l.autoClear=g,l.autoClearColor=c,l.autoClearDepth=u,l.autoClearStencil=f,e.background=m,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(jd,Ll(e))}_fromTexture(e,t){e.mapping===_s||e.mapping===ks?this._setSize(e.image.length===0?jd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Hl(e,!1,!1),n=Math.log2(e)-i3;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Hl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=c3(),this._integrationMaterial=l3());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/w0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-r3)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(y0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=h3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function c3(){return io("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${y0}u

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
	`)}function l3(){return io("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:w0}},`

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
	`)}function h3(){return io("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s3}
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
	`)}function u3(i){let e=new WeakMap,t=new WeakMap,n=null;function s(c,u=!1){return c==null?null:u?o(c):r(c)}function r(c){if(c&&c.isTexture){let u=c.mapping;if(u===ia||u===sa)if(e.has(c)){let f=e.get(c).texture;return a(f,c.mapping)}else{let f=c.image;if(f&&f.height>0){let m=new da(f.height);return m.fromEquirectangularTexture(i,c),e.set(c,m),c.addEventListener("dispose",h),a(m.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,f=u===ia||u===sa,m=u===_s||u===ks;if(f||m){let p=t.get(c),_=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==_)return n===null&&(n=new no(i)),p=f?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let y=c.image;return f&&y&&y.height>0||m&&y&&l(y)?(n===null&&(n=new no(i)),p=f?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",d),p.texture):null}}}return c}function a(c,u){return u===ia?c.mapping=_s:u===sa&&(c.mapping=ks),c}function l(c){let u=0,f=6;for(let m=0;m<f;m++)c[m]!==void 0&&u++;return u===f}function h(c){let u=c.target;u.removeEventListener("dispose",h);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function d(c){let u=c.target;u.removeEventListener("dispose",d);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function f3(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&vi("WebGLRenderer: "+n+" extension not supported."),s}}}function d3(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function h(f,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),t.memory.geometries++),m}function d(f){let m=f.attributes;for(let p in m)e.update(m[p],i.ARRAY_BUFFER)}function g(f){let m=f.index,p=f.attributes.position,_=0;if(p===void 0)return;let y=m!==null?m.count:p.count-1,M=p.count>=65535?Wr:Gr,v=new M(Math.ceil(y/3)*6,1),E=v.array;if(m!==null){let x=m.array;_=m.version;for(let S=0,P=0;S<y;S+=3){let I=x[S+0],N=x[S+1],W=x[S+2];E[P++]=I,E[P++]=N,E[P++]=N,E[P++]=W,E[P++]=W,E[P++]=I}}else{_=p.version;for(let x=0,S=0;x<y;x+=3){let P=x+0,I=x+1,N=x+2;E[S++]=P,E[S++]=I,E[S++]=I,E[S++]=N,E[S++]=N,E[S++]=P}}v.version=_;let w=r.get(f);w&&e.remove(w),r.set(f,v)}function c(f){let m=r.get(f);if(m){let p=f.index;p!==null&&m.version<p.version&&g(f)}else g(f);return r.get(f)}function u(){for(let f in s){let m=s[f].deref();m!==void 0&&l(m)}}return{get:h,update:d,getWireframeAttribute:c,dispose:u}}function p3(i,e,t){let n;function s(g){n=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function l(g,c){i.drawElements(n,c,r,g*o),t.update(c,n,1)}function h(g,c,u){u!==0&&(i.drawElementsInstanced(n,c,r,g*o,u),t.update(c,n,u))}function d(g,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,g,0,u);let m=0;for(let p=0;p<u;p++)m+=c[p];t.update(m,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=d}function m3(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:Ct("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function g3(i,e,t){let n=new WeakMap,s=new cn;function r(o,a,l){let h=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,g=d!==void 0?d.length:0,c=n.get(a);if(c===void 0||c.count!==g){let P=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",P)};c!==void 0&&c.texture.dispose();let u=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;u===!0&&(M=1),f===!0&&(M=2),m===!0&&(M=3);let v=a.attributes.position.count*M,E=1;v>e.maxTextureSize&&(E=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let w=new Float32Array(v*E*4*g),x=new Fo(w,v,E,g);x.type=ti,x.needsUpdate=!0;let S=M*4;for(let I=0;I<g;I++){let N=p[I],W=_[I],F=y[I],$=v*E*4*I;for(let ee=0;ee<N.count;ee++){let de=ee*S;u===!0&&(s.fromBufferAttribute(N,ee),w[$+de+0]=s.x,w[$+de+1]=s.y,w[$+de+2]=s.z,w[$+de+3]=0),f===!0&&(s.fromBufferAttribute(W,ee),w[$+de+4]=s.x,w[$+de+5]=s.y,w[$+de+6]=s.z,w[$+de+7]=0),m===!0&&(s.fromBufferAttribute(F,ee),w[$+de+8]=s.x,w[$+de+9]=s.y,w[$+de+10]=s.z,w[$+de+11]=F.itemSize===4?s.w:1)}}c={count:g,texture:x,size:new Ae(v,E)},n.set(a,c),a.addEventListener("dispose",P)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let m=0;m<h.length;m++)u+=h[m];let f=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function _3(i,e,t,n,s){let r=new WeakMap;function o(h){let d=s.render.frame,g=h.geometry,c=e.get(h,g);if(r.get(c)!==d&&(e.update(c),r.set(c,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==d&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let u=h.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return c}function a(){r=new WeakMap}function l(h){let d=h.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:a}}var x3={[ou]:"LINEAR_TONE_MAPPING",[au]:"REINHARD_TONE_MAPPING",[cu]:"CINEON_TONE_MAPPING",[lu]:"ACES_FILMIC_TONE_MAPPING",[uu]:"AGX_TONE_MAPPING",[fu]:"NEUTRAL_TONE_MAPPING",[hu]:"CUSTOM_TONE_MAPPING"};function y3(i,e,t,n,s,r){let o=new bn(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,d=new Et;d.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new et([0,2,0,0,2,0],2));let g=new Gc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Ye(d,g),u=new ir(-1,1,1,-1,0,1),f=null,m=null,p=!1,_,y=null,M=[],v=!1,E=performance.now();this.setSize=function(w,x){o.setSize(w,x),a!==null&&a.setSize(w,x),l!==null&&l.setSize(w,x);for(let S=0;S<M.length;S++){let P=M[S];P.setSize&&P.setSize(w,x)}},this.setEffects=function(w){M=w,v=M.length>0&&M[0].isRenderPass===!0;let x=o.width,S=o.height;M.length>0&&a===null&&(a=new bn(x,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}),l=new bn(x,S,{type:Rn,depthBuffer:!1,stencilBuffer:!1}));let P=s===!0&&M.some(I=>I.needsDepthTexture===!0);P!==(o.depthTexture!==null)&&(P===!0&&h===null&&(h=new ps(x,S),r===!0&&(h.format=Qi,h.type=or)),o.dispose(),o.depthTexture=P?h:null,o.resolveDepthBuffer=P,o.storeMultisampledDepthBuffer=P);for(let I=0;I<M.length;I++){let N=M[I];N.setSize&&N.setSize(x,S),P&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(w,x){if(p||w.toneMapping===bi&&M.length===0)return!1;if(y=x,x!==null){let S=x.width,P=x.height;(o.width!==S||o.height!==P)&&this.setSize(S,P)}return v===!1&&w.setRenderTarget(o),_=w.toneMapping,w.toneMapping=bi,!0},this.hasRenderPass=function(){return v},this.end=function(w){w.toneMapping=_,p=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let P=o,I=a;for(let N=0;N<M.length;N++){let W=M[N];W.enabled!==!1&&(W.render(w,I,P,S),W.needsSwap!==!1&&(P=I,I=I===a?l:a))}if(f!==w.outputColorSpace||m!==w.toneMapping){f=w.outputColorSpace,m=w.toneMapping,g.defines={},Gt.getTransfer(f)===en&&(g.defines.SRGB_TRANSFER="");let N=x3[m];N&&(g.defines[N]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=P.texture,w.setRenderTarget(y),w.render(c,u),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),d.dispose(),g.dispose()}}var v0=new Hn,M0=new ps(1,1),S0=new Wo(1),b0=new Fo,E0=new Pc,T0=new zo,e0=[],t0=[],n0=new Float32Array(16),i0=new Float32Array(9),s0=new Float32Array(4);function so(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=e0[s];if(r===void 0&&(r=new Float32Array(s),e0[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function In(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function ql(i,e){let t=t0[e];t===void 0&&(t=new Int32Array(e),t0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function w3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function v3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2fv(this.addr,e),Dn(t,e)}}function M3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(In(t,e))return;i.uniform3fv(this.addr,e),Dn(t,e)}}function S3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4fv(this.addr,e),Dn(t,e)}}function b3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,n))return;s0.set(n),i.uniformMatrix2fv(this.addr,!1,s0),Dn(t,n)}}function E3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,n))return;i0.set(n),i.uniformMatrix3fv(this.addr,!1,i0),Dn(t,n)}}function T3(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(In(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Dn(t,e)}else{if(In(t,n))return;n0.set(n),i.uniformMatrix4fv(this.addr,!1,n0),Dn(t,n)}}function A3(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function C3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2iv(this.addr,e),Dn(t,e)}}function R3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3iv(this.addr,e),Dn(t,e)}}function I3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4iv(this.addr,e),Dn(t,e)}}function D3(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function P3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(In(t,e))return;i.uniform2uiv(this.addr,e),Dn(t,e)}}function O3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(In(t,e))return;i.uniform3uiv(this.addr,e),Dn(t,e)}}function U3(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(In(t,e))return;i.uniform4uiv(this.addr,e),Dn(t,e)}}function Kl(i){return i.version===0&&(i.compareFunction=Su,i.needsUpdate=!0),i}function N3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Kl(M0):r=v0,t.setTexture2D(e||r,s)}function B3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||E0,s)}function F3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Kl(S0):r=T0,t.setTextureCube(e||r,s)}function k3(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||b0,s)}function V3(i){switch(i){case 5126:return w3;case 35664:return v3;case 35665:return M3;case 35666:return S3;case 35674:return b3;case 35675:return E3;case 35676:return T3;case 5124:case 35670:return A3;case 35667:case 35671:return C3;case 35668:case 35672:return R3;case 35669:case 35673:return I3;case 5125:return D3;case 36294:return P3;case 36295:return O3;case 36296:return U3;case 35678:case 36198:case 36298:case 36306:case 35682:return N3;case 35679:case 36299:case 36307:return B3;case 35680:case 36300:case 36308:case 36293:return F3;case 36289:case 36303:case 36311:case 36292:return k3}}function L3(i,e){i.uniform1fv(this.addr,e)}function z3(i,e){let t=so(e,this.size,2);i.uniform2fv(this.addr,t)}function G3(i,e){let t=so(e,this.size,3);i.uniform3fv(this.addr,t)}function W3(i,e){let t=so(e,this.size,4);i.uniform4fv(this.addr,t)}function X3(i,e){let t=so(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function H3(i,e){let t=so(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function Y3(i,e){let t=so(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function q3(i,e){i.uniform1iv(this.addr,e)}function K3(i,e){i.uniform2iv(this.addr,e)}function Z3(i,e){i.uniform3iv(this.addr,e)}function Q3(i,e){i.uniform4iv(this.addr,e)}function $3(i,e){i.uniform1uiv(this.addr,e)}function J3(i,e){i.uniform2uiv(this.addr,e)}function j3(i,e){i.uniform3uiv(this.addr,e)}function e_(i,e){i.uniform4uiv(this.addr,e)}function t_(i,e,t){let n=this.cache,s=e.length,r=ql(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Kl(M0):o=v0;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function n_(i,e,t){let n=this.cache,s=e.length,r=ql(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||E0,r[o])}function i_(i,e,t){let n=this.cache,s=e.length,r=ql(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Kl(S0):o=T0;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function s_(i,e,t){let n=this.cache,s=e.length,r=ql(t,s);In(n,r)||(i.uniform1iv(this.addr,r),Dn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||b0,r[o])}function r_(i){switch(i){case 5126:return L3;case 35664:return z3;case 35665:return G3;case 35666:return W3;case 35674:return X3;case 35675:return H3;case 35676:return Y3;case 5124:case 35670:return q3;case 35667:case 35671:return K3;case 35668:case 35672:return Z3;case 35669:case 35673:return Q3;case 5125:return $3;case 36294:return J3;case 36295:return j3;case 36296:return e_;case 35678:case 36198:case 36298:case 36306:case 35682:return t_;case 35679:case 36299:case 36307:return n_;case 35680:case 36300:case 36308:case 36293:return i_;case 36289:case 36303:case 36311:case 36292:return s_}}var Uu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=V3(t.type)}},Nu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=r_(t.type)}},Bu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Du=/(\w+)(\])?(\[|\.)?/g;function r0(i,e){i.seq.push(e),i.map[e.id]=e}function o_(i,e,t){let n=i.name,s=n.length;for(Du.lastIndex=0;;){let r=Du.exec(n),o=Du.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){r0(t,h===void 0?new Uu(a,i,e):new Nu(a,i,e));break}else{let g=t.map[a];g===void 0&&(g=new Bu(a),r0(t,g)),t=g}}}var to=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);o_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function o0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var a_=37297,c_=0;function l_(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var a0=new Ot;function h_(i){Gt._getMatrix(a0,Gt.workingColorSpace,i);let e=`mat3( ${a0.elements.map(t=>t.toFixed(4))} )`;switch(Gt.getTransfer(i)){case No:return[e,"LinearTransferOETF"];case en:return[e,"sRGBTransferOETF"];default:return Rt("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function c0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+l_(i.getShaderSource(e),a)}else return r}function u_(i,e){let t=h_(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var f_={[ou]:"Linear",[au]:"Reinhard",[cu]:"Cineon",[lu]:"ACESFilmic",[uu]:"AgX",[fu]:"Neutral",[hu]:"Custom"};function d_(i,e){let t=f_[e];return t===void 0?(Rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Wl=new O;function p_(){Gt.getLuminanceCoefficients(Wl);let i=Wl.x.toFixed(4),e=Wl.y.toFixed(4),t=Wl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function m_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fa).join(`
`)}function g_(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function __(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function fa(i){return i!==""}function l0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function h0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var x_=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(i){return i.replace(x_,y_)}function y_(i,e){let t=Ut[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Fu(t)}var w_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function u0(i){return i.replace(w_,v_)}function v_(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function f0(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var M_={[sr]:"SHADOWMAP_TYPE_PCF",[Jr]:"SHADOWMAP_TYPE_VSM"};function S_(i){return M_[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var b_={[ks]:"ENVMAP_MODE_REFRACTION"};function E_(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":b_[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var T_={[ru]:"ENVMAP_BLENDING_MULTIPLY",[Ed]:"ENVMAP_BLENDING_MIX",[Td]:"ENVMAP_BLENDING_ADD"};function A_(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":T_[i.combine]||"ENVMAP_BLENDING_NONE"}function C_(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=S_(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=E_(t),g=A_(t),c=m_(t),u=g_(r),f=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(fa).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(fa).join(`
`),p.length>0&&(p+=`
`)):(m=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fa).join(`
`),p=[f0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==bi?"#define TONE_MAPPING":"",t.toneMapping!==bi?Ut.tonemapping_pars_fragment:"",t.toneMapping!==bi?d_("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ut.colorspace_pars_fragment,u_("linearToOutputTexel",t.outputColorSpace),p_(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(fa).join(`
`)),o=Fu(o),o=l0(o,t),o=h0(o,t),a=Fu(a),a=l0(a,t),a=h0(a,t),o=u0(o),a=u0(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Eu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Eu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,M=_+p+a,v=o0(s,s.VERTEX_SHADER,y),E=o0(s,s.FRAGMENT_SHADER,M);s.attachShader(f,v),s.attachShader(f,E),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function w(I){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(f)||"",W=s.getShaderInfoLog(v)||"",F=s.getShaderInfoLog(E)||"",$=N.trim(),ee=W.trim(),de=F.trim(),L=!0,Z=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(L=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,v,E);else{let G=c0(s,v,"vertex"),B=c0(s,E,"fragment");Ct("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+$+`
`+G+`
`+B)}else $!==""?Rt("WebGLProgram: Program Info Log:",$):(ee===""||de==="")&&(Z=!1);Z&&(I.diagnostics={runnable:L,programLog:$,vertexShader:{log:ee,prefix:m},fragmentShader:{log:de,prefix:p}})}s.deleteShader(v),s.deleteShader(E),x=new to(s,f),S=__(s,f)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=s.getProgramParameter(f,a_)),P},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=c_++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=v,this.fragmentShader=E,this}var R_=0,ku=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Vu(e),t.set(e,n)),n}},Vu=class{constructor(e){this.id=R_++,this.code=e,this.usedTimes=0}};function I_(i){return i===Vs||i===la||i===ha}function D_(i,e,t,n,s,r){let o=new ko,a=new ku,l=new Set,h=[],d=new Map,g=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,S,P,I,N,W){let F=I.fog,$=N.geometry,ee=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?I.environment:null,de=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||ee,de),Z=c[x.type],G=n.precision;x.precision!==null&&(G=n.getMaxPrecision(x.precision),G!==x.precision&&Rt("WebGLProgram.getParameters:",x.precision,"not supported, using",G,"instead."));let B=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,z=B!==void 0?B.length:0,j=0;$.morphAttributes.position!==void 0&&(j=1),$.morphAttributes.normal!==void 0&&(j=2),$.morphAttributes.color!==void 0&&(j=3);let ue,V,fe,Ee;if(Z){let le=Ji[Z];ue=le.vertexShader,V=le.fragmentShader}else{ue=x.vertexShader,V=x.fragmentShader;let le=a.getVertexShaderStage(x),Ke=a.getFragmentShaderStage(x);a.update(x,le,Ke),fe=le.id,Ee=Ke.id}let Ue=i.getRenderTarget(),De=i.state.buffers.depth.getReversed(),Le=N.isInstancedMesh===!0,Ie=N.isBatchedMesh===!0,qe=!!x.map,dt=!!x.matcap,mt=!!L,Se=mt&&L.isPMREMTexture===!0,Ge=!!x.aoMap,We=!!x.lightMap,$e=!!x.bumpMap&&x.wireframe===!1,Pe=!!x.normalMap,gt=!!x.displacementMap,ht=!!x.emissiveMap,Y=!!x.metalnessMap,Ne=!!x.roughnessMap,He=x.anisotropy>0,D=x.clearcoat>0,Ce=x.diffuseRoughness>0,Oe=x.dispersion>0,Ze=x.retroreflectivity>0,ye=x.iridescence>0,Be=x.sheen>0,Re=x.transmission>0,Ve=He&&!!x.anisotropyMap,R=D&&!!x.clearcoatMap,b=D&&!!x.clearcoatNormalMap,q=D&&!!x.clearcoatRoughnessMap,we=Ce&&!!x.diffuseRoughnessMap,H=ye&&!!x.iridescenceMap,ve=ye&&!!x.iridescenceThicknessMap,Te=Be&&!!x.sheenColorMap,oe=Be&&!!x.sheenRoughnessMap,_e=!!x.specularMap,U=!!x.specularColorMap,X=!!x.specularIntensityMap,C=Re&&!!x.transmissionMap,k=Re&&!!x.thicknessMap,Q=!!x.gradientMap,te=!!x.alphaMap,ne=x.alphaTest>0,re=!!x.alphaHash,xe=!!x.extensions,J=bi;x.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(J=i.toneMapping);let ge=Se?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,he={shaderID:Z,shaderType:x.type,shaderName:x.name,vertexShader:ue,fragmentShader:V,defines:x.defines,customVertexShaderID:fe,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:G,batching:Ie,batchingColor:Ie&&N._colorsTexture!==null,instancing:Le,instancingColor:Le&&N.instanceColor!==null,instancingMorph:Le&&N.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:Gt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:qe,matcap:dt,envMap:mt,envMapMode:mt&&L.mapping,envMapPMREM:Se,envMapMaxLod:Se?ge.length-1:null,envMapSize:Se?ge[0].width:null,aoMap:Ge,lightMap:We,bumpMap:$e,normalMap:Pe,displacementMap:gt,emissiveMap:ht,normalMapObjectSpace:Pe&&x.normalMapType===Rd,normalMapTangentSpace:Pe&&x.normalMapType===Vl,packedNormalMap:Pe&&x.normalMapType===Vl&&I_(x.normalMap.format),metalnessMap:Y,roughnessMap:Ne,anisotropy:He,anisotropyMap:Ve,clearcoat:D,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:q,diffuseRoughness:Ce,diffuseRoughnessMap:we,dispersion:Oe,retroreflection:Ze,iridescence:ye,iridescenceMap:H,iridescenceThicknessMap:ve,sheen:Be,sheenColorMap:Te,sheenRoughnessMap:oe,specularMap:_e,specularColorMap:U,specularIntensityMap:X,transmission:Re,transmissionMap:C,thicknessMap:k,gradientMap:Q,opaque:x.transparent===!1&&x.blending===Fs&&x.alphaToCoverage===!1,alphaMap:te,alphaTest:ne,alphaHash:re,combine:x.combine,mapUv:qe&&u(x.map.channel),aoMapUv:Ge&&u(x.aoMap.channel),lightMapUv:We&&u(x.lightMap.channel),bumpMapUv:$e&&u(x.bumpMap.channel),normalMapUv:Pe&&u(x.normalMap.channel),displacementMapUv:gt&&u(x.displacementMap.channel),emissiveMapUv:ht&&u(x.emissiveMap.channel),metalnessMapUv:Y&&u(x.metalnessMap.channel),roughnessMapUv:Ne&&u(x.roughnessMap.channel),anisotropyMapUv:Ve&&u(x.anisotropyMap.channel),clearcoatMapUv:R&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:q&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:H&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:ve&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&u(x.sheenRoughnessMap.channel),specularMapUv:_e&&u(x.specularMap.channel),specularColorMapUv:U&&u(x.specularColorMap.channel),specularIntensityMapUv:X&&u(x.specularIntensityMap.channel),transmissionMapUv:C&&u(x.transmissionMap.channel),thicknessMapUv:k&&u(x.thicknessMap.channel),alphaMapUv:te&&u(x.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Pe||He),vertexNormals:!!$.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!$.attributes.uv&&(qe||te),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||$.attributes.normal===void 0&&Pe===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:De,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:$.attributes.position!==void 0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:z,morphTextureStride:j,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:W.filter(le=>le.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:J,decodeVideoTexture:qe&&x.map.isVideoTexture===!0&&Gt.getTransfer(x.map.colorSpace)===en,decodeVideoTextureEmissive:ht&&x.emissiveMap.isVideoTexture===!0&&Gt.getTransfer(x.emissiveMap.colorSpace)===en,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Mt,flipSided:x.side===kn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:xe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(xe&&x.extensions.multiDraw===!0||Ie)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return he.vertexUv1s=l.has(1),he.vertexUv2s=l.has(2),he.vertexUv3s=l.has(3),l.clear(),he}function m(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let P in x.defines)S.push(P),S.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(p(S,x),_(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=c[x.type],P;if(S){let I=Ji[S];P=cr.clone(I.uniforms)}else P=x.uniforms;return P}function M(x,S){let P=d.get(S);return P!==void 0?++P.usedTimes:(P=new C_(i,S,x,s),h.push(P),d.set(S,P)),P}function v(x){if(--x.usedTimes===0){let S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),d.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function w(){a.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:E,programs:h,dispose:w}}function P_(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function O_(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function d0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function p0(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c){let u=0;return c.isInstancedMesh&&(u+=2),c.isSkinnedMesh&&(u+=1),u}function a(c,u,f,m,p,_){let y=i[e];return y===void 0?(y={id:c.id,object:c,geometry:u,material:f,materialVariant:o(c),groupOrder:m,renderOrder:c.renderOrder,z:p,group:_},i[e]=y):(y.id=c.id,y.object=c,y.geometry=u,y.material=f,y.materialVariant=o(c),y.groupOrder=m,y.renderOrder=c.renderOrder,y.z=p,y.group=_),e++,y}function l(c,u,f,m,p,_,y){y.reversedDepth===!0&&(p=-p);let M=a(c,u,f,m,p,_);f.transmission>0?n.push(M):f.transparent===!0?s.push(M):t.push(M)}function h(c,u,f,m,p,_){let y=a(c,u,f,m,p,_);f.transmission>0?n.unshift(y):f.transparent===!0?s.unshift(y):t.unshift(y)}function d(c,u){t.length>1&&t.sort(c||O_),n.length>1&&n.sort(u||d0),s.length>1&&s.sort(u||d0)}function g(){for(let c=e,u=i.length;c<u;c++){let f=i[c];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:g,sort:d}}function U_(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new p0,i.set(n,[o])):s>=r.length?(o=new p0,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function N_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new O,color:new ze};break;case"SpotLight":t={position:new O,direction:new O,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new ze,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":t={color:new ze,position:new O,halfWidth:new O,halfHeight:new O};break}return i[e.id]=t,t}}}function B_(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ae,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var F_=0;function k_(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function V_(i){let e=new N_,t=B_(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new O,r=new _t,o=new _t;function a(h){let d=0,g=0,c=0,u=0,f=0,m=0,p=0,_=0,y=0,M=0,v=0,E=0,w=0,x=0,S=0,P=0;h.sort(k_);for(let N=0,W=h.length;N<W;N++){let F=h[N],$=F.color,ee=F.intensity,de=F.distance,L=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Vs?L=F.shadow.map.texture:L=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)d+=$.r*ee,g+=$.g*ee,c+=$.b*ee;else if(F.isSunLight){let Z=e.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let G=F.shadow,B=t.get(F);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),n.sunShadow[f]=B,n.sunShadowMap[f]=L;let z=G.getViewportCount();for(let j=0;j<z;j++)n.sunShadowMatrix[m+j]=G.getMatrix(j),n.sunShadowCascade[m+j]=G._cascadeData[j];m+=z,f++}n.sun[u]=Z,u++}else if(F.isDirectionalLight){let Z=e.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){let G=F.shadow,B=t.get(F);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,n.directionalShadow[p]=B,n.directionalShadowMap[p]=L,n.directionalShadowMatrix[p]=F.shadow.matrix,E++}n.directional[p]=Z,p++}else if(F.isSpotLight){let Z=e.get(F);Z.position.setFromMatrixPosition(F.matrixWorld),Z.color.copy($).multiplyScalar(ee),Z.distance=de,Z.coneCos=Math.cos(F.angle),Z.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Z.decay=F.decay,n.spot[y]=Z;let G=F.shadow;if(F.map&&(n.spotLightMap[S]=F.map,S++,G.updateMatrices(F),F.castShadow&&P++),n.spotLightMatrix[y]=G.matrix,F.castShadow){let B=t.get(F);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,n.spotShadow[y]=B,n.spotShadowMap[y]=L,x++}y++}else if(F.isRectAreaLight){let Z=e.get(F);Z.color.copy($).multiplyScalar(ee),Z.halfWidth.set(F.width*.5,0,0),Z.halfHeight.set(0,F.height*.5,0),n.rectArea[M]=Z,M++}else if(F.isPointLight){let Z=e.get(F);if(Z.color.copy(F.color).multiplyScalar(F.intensity),Z.distance=F.distance,Z.decay=F.decay,F.castShadow){let G=F.shadow,B=t.get(F);B.shadowIntensity=G.intensity,B.shadowBias=G.bias,B.shadowNormalBias=G.normalBias,B.shadowRadius=G.radius,B.shadowMapSize=G.mapSize,B.shadowCameraNear=G.camera.near,B.shadowCameraFar=G.camera.far,n.pointShadow[_]=B,n.pointShadowMap[_]=L,n.pointShadowMatrix[_]=F.shadow.matrix,w++}n.point[_]=Z,_++}else if(F.isHemisphereLight){let Z=e.get(F);Z.skyColor.copy(F.color).multiplyScalar(ee),Z.groundColor.copy(F.groundColor).multiplyScalar(ee),n.hemi[v]=Z,v++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=st.LTC_FLOAT_1,n.rectAreaLTC2=st.LTC_FLOAT_2):(n.rectAreaLTC1=st.LTC_HALF_1,n.rectAreaLTC2=st.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=g,n.ambient[2]=c;let I=n.hash;(I.sunLength!==u||I.directionalLength!==p||I.pointLength!==_||I.spotLength!==y||I.rectAreaLength!==M||I.hemiLength!==v||I.numSunShadows!==f||I.numDirectionalShadows!==E||I.numPointShadows!==w||I.numSpotShadows!==x||I.numSpotMaps!==S)&&(n.sun.length=u,n.directional.length=p,n.spot.length=y,n.rectArea.length=M,n.point.length=_,n.hemi.length=v,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-P,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=P,I.sunLength=u,I.directionalLength=p,I.pointLength=_,I.spotLength=y,I.rectAreaLength=M,I.hemiLength=v,I.numSunShadows=f,I.numDirectionalShadows=E,I.numPointShadows=w,I.numSpotShadows=x,I.numSpotMaps=S,n.version=F_++)}function l(h,d){let g=0,c=0,u=0,f=0,m=0,p=0,_=d.matrixWorldInverse;for(let y=0,M=h.length;y<M;y++){let v=h[y];if(v.isSunLight){let E=n.sun[g];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(_),g++}else if(v.isDirectionalLight){let E=n.directional[c];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),c++}else if(v.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),f++}else if(v.isRectAreaLight){let E=n.rectArea[m];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(_),o.identity(),r.copy(v.matrixWorld),r.premultiply(_),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),m++}else if(v.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(_),u++}else if(v.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(_),p++}}}return{setup:a,setupView:l,state:n}}function m0(i){let e=new V_(i),t=[],n=[],s=[];function r(g){d.camera=g,t.length=0,n.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):t.push(g)}function a(g){n.push(g)}function l(){e.setup(t),s.sort((g,c)=>g.priority-c.priority||g.id-c.id)}function h(g){e.setupView(t,g)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function L_(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new m0(i),e.set(s,[a])):r>=o.length?(a=new m0(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var z_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,G_=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,W_=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],X_=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],g0=new _t,ua=new O,Pu=new O;function H_(i,e,t){let n=new Rs,s=new Ae,r=new Ae,o=new cn,a=new er,l=new Wc,h={},d=t.maxTextureSize,g={[Si]:kn,[kn]:Si,[Mt]:Mt},c=new Jt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ae},radius:{value:4}},vertexShader:z_,fragmentShader:G_}),u=c.clone();u.defines.HORIZONTAL_PASS=1;let f=new Et;f.setAttribute("position",new fn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Ye(f,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let _=this.type;this.render=function(w,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||w.length===0)return;this.type===od&&(Rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let P=i.getRenderTarget(),I=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),W=i.state;W.setBlending(gs),W.buffers.depth.getReversed()===!0?W.buffers.color.setClear(0,0,0,0):W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let F=_!==this.type;F&&x.traverse(function($){$.material&&(Array.isArray($.material)?$.material.forEach(ee=>ee.needsUpdate=!0):$.material.needsUpdate=!0)});for(let $=0,ee=w.length;$<ee;$++){let de=w[$],L=de.shadow;if(L===void 0){Rt("WebGLShadowMap:",de,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);let Z=L.getFrameExtents();s.multiply(Z),r.copy(L.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/Z.x),s.x=r.x*Z.x,L.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/Z.y),s.y=r.y*Z.y,L.mapSize.y=r.y));let G=i.state.buffers.depth.getReversed();if(L.camera._reversedDepth=G,L.map===null||F===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===Jr){if(de.isPointLight){Rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new bn(s.x,s.y,{format:Vs,type:Rn,minFilter:Nn,magFilter:Nn,generateMipmaps:!1}),L.map.texture.name=de.name+".shadowMap",L.map.depthTexture=new ps(s.x,s.y,ti),L.map.depthTexture.name=de.name+".shadowMapDepth",L.map.depthTexture.format=Xi,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=dn,L.map.depthTexture.magFilter=dn}else de.isPointLight?(L.map=new da(s.x),L.map.depthTexture=new Wo(s.x,Ni)):(L.map=new bn(s.x,s.y),L.map.depthTexture=new ps(s.x,s.y,Ni)),L.map.depthTexture.name=de.name+".shadowMap",L.map.depthTexture.format=Xi,this.type===sr?(L.map.depthTexture.compareFunction=G?Mu:vu,L.map.depthTexture.minFilter=Nn,L.map.depthTexture.magFilter=Nn):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=dn,L.map.depthTexture.magFilter=dn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);let B=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();de.isPointLight!==!0&&L.updateMatrices(de,S);let z=(L.camera.layers.mask&4294967294)!==0?L.camera.layers:S.layers;for(let j=0;j<B;j++){let ue=L.getCamera(j);if(de.isPointLight){let V=L.camera,fe=L.matrix,Ee=de.distance||V.far;Ee!==V.far&&(V.far=Ee,V.updateProjectionMatrix()),ua.setFromMatrixPosition(de.matrixWorld),V.position.copy(ua),Pu.copy(V.position),Pu.add(W_[j]),V.up.copy(X_[j]),V.lookAt(Pu),V.updateMatrixWorld(),fe.makeTranslation(-ua.x,-ua.y,-ua.z),g0.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),L._frustum.setFromProjectionMatrix(g0,V.coordinateSystem,V.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)i.setRenderTarget(L.map,j),i.clear();else{j===0&&(i.setRenderTarget(L.map),i.clear());let V=L.getViewport(j);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),W.viewport(o)}n=L.getFrustum(j),v(x,S,ue,de,z,this.type)}L.isPointLightShadow!==!0&&this.type===Jr&&y(L,S),L.needsUpdate=!1}_=this.type,p.needsUpdate=!1,i.setRenderTarget(P,I,N)};function y(w,x){let S=e.update(m);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new bn(s.x,s.y,{format:Vs,type:Rn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),c.uniforms.shadow_pass.value=w.map.depthTexture,c.uniforms.resolution.value.set(w.map.width,w.map.height),c.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(x,null,S,c,m,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(x,null,S,u,m,null)}function M(w,x,S,P){let I=null,N=S.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)I=N;else if(I=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let W=I.uuid,F=x.uuid,$=h[W];$===void 0&&($={},h[W]=$);let ee=$[F];ee===void 0&&(ee=I.clone(),$[F]=ee,x.addEventListener("dispose",E)),I=ee}if(I.visible=x.visible,I.wireframe=x.wireframe,P===Jr?I.side=x.shadowSide!==null?x.shadowSide:x.side:I.side=x.shadowSide!==null?x.shadowSide:g[x.side],I.alphaMap=x.alphaMap,I.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,I.map=x.map,I.clipShadows=x.clipShadows,I.clippingPlanes=x.clippingPlanes,I.clipIntersection=x.clipIntersection,I.displacementMap=x.displacementMap,I.displacementScale=x.displacementScale,I.displacementBias=x.displacementBias,I.wireframeLinewidth=x.wireframeLinewidth,I.linewidth=x.linewidth,S.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let W=i.properties.get(I);W.light=S}return I}function v(w,x,S,P,I,N){if(w.visible===!1)return;if(w.layers.test(I)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===Jr)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,w.matrixWorld);let $=e.update(w),ee=w.material;if(Array.isArray(ee)){let de=$.groups;for(let L=0,Z=de.length;L<Z;L++){let G=de[L],B=ee[G.materialIndex];if(B&&B.visible){let z=M(w,B,P,N);w.onBeforeShadow(i,w,x,S,$,z,G),i.renderBufferDirect(S,null,$,z,w,G),w.onAfterShadow(i,w,x,S,$,z,G)}}}else if(ee.visible){let de=M(w,ee,P,N);w.onBeforeShadow(i,w,x,S,$,de,null),i.renderBufferDirect(S,null,$,de,w,null),w.onAfterShadow(i,w,x,S,$,de,null)}}let F=w.children;for(let $=0,ee=F.length;$<ee;$++)v(F[$],x,S,P,I,N)}function E(w){w.target.removeEventListener("dispose",E);for(let S in h){let P=h[S],I=w.target.uuid;I in P&&(P[I].dispose(),delete P[I])}}}function Y_(i,e){function t(){let C=!1,k=new cn,Q=null,te=new cn(0,0,0,0);return{setMask:function(ne){Q!==ne&&!C&&(i.colorMask(ne,ne,ne,ne),Q=ne)},setLocked:function(ne){C=ne},setClear:function(ne,re,xe,J,ge){ge===!0&&(ne*=J,re*=J,xe*=J),k.set(ne,re,xe,J),te.equals(k)===!1&&(i.clearColor(ne,re,xe,J),te.copy(k))},reset:function(){C=!1,Q=null,te.set(-1,0,0,0)}}}function n(){let C=!1,k=!1,Q=null,te=null,ne=null;return{setReversed:function(re){if(k!==re){let xe=e.get("EXT_clip_control");re?xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.ZERO_TO_ONE_EXT):xe.clipControlEXT(xe.LOWER_LEFT_EXT,xe.NEGATIVE_ONE_TO_ONE_EXT),k=re;let J=ne;ne=null,this.setClear(J)}},getReversed:function(){return k},setTest:function(re){re?De(i.DEPTH_TEST):Le(i.DEPTH_TEST)},setMask:function(re){Q!==re&&!C&&(i.depthMask(re),Q=re)},setFunc:function(re){if(k&&(re=Vd[re]),te!==re){switch(re){case wc:i.depthFunc(i.NEVER);break;case vc:i.depthFunc(i.ALWAYS);break;case Mc:i.depthFunc(i.LESS);break;case Nr:i.depthFunc(i.LEQUAL);break;case Sc:i.depthFunc(i.EQUAL);break;case bc:i.depthFunc(i.GEQUAL);break;case Ec:i.depthFunc(i.GREATER);break;case Tc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}te=re}},setLocked:function(re){C=re},setClear:function(re){ne!==re&&(ne=re,k&&(re=1-re),i.clearDepth(re))},reset:function(){C=!1,Q=null,te=null,ne=null,k=!1}}}function s(){let C=!1,k=null,Q=null,te=null,ne=null,re=null,xe=null,J=null,ge=null;return{setTest:function(he){C||(he?De(i.STENCIL_TEST):Le(i.STENCIL_TEST))},setMask:function(he){k!==he&&!C&&(i.stencilMask(he),k=he)},setFunc:function(he,le,Ke){(Q!==he||te!==le||ne!==Ke)&&(i.stencilFunc(he,le,Ke),Q=he,te=le,ne=Ke)},setOp:function(he,le,Ke){(re!==he||xe!==le||J!==Ke)&&(i.stencilOp(he,le,Ke),re=he,xe=le,J=Ke)},setLocked:function(he){C=he},setClear:function(he){ge!==he&&(i.clearStencil(he),ge=he)},reset:function(){C=!1,k=null,Q=null,te=null,ne=null,re=null,xe=null,J=null,ge=null}}}let r=new t,o=new n,a=new s,l={},h=new WeakMap,d={},g={},c={},u=new WeakMap,f=[],m=null,p=!1,_=null,y=null,M=null,v=null,E=null,w=null,x=null,S=new ze(0,0,0),P=0,I=!1,N=null,W=null,F=null,$=null,ee=null,de=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),L=!1,Z=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),L=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),L=Z>=2);let B=null,z={},j=i.getParameter(i.SCISSOR_BOX),ue=i.getParameter(i.VIEWPORT),V=new cn().fromArray(j),fe=new cn().fromArray(ue);function Ee(C,k,Q,te){let ne=new Uint8Array(4),re=i.createTexture();i.bindTexture(C,re),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let xe=0;xe<Q;xe++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(k,0,i.RGBA,1,1,te,0,i.RGBA,i.UNSIGNED_BYTE,ne):i.texImage2D(k+xe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ne);return re}let Ue={};Ue[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),De(i.DEPTH_TEST),o.setFunc(Nr),Pe(!1),gt(eu),De(i.CULL_FACE),We(gs);function De(C){d[C]!==!0&&(i.enable(C),d[C]=!0)}function Le(C){d[C]!==!1&&(i.disable(C),d[C]=!1)}function Ie(C,k){return C===i.FRAMEBUFFER?c[i.DRAW_FRAMEBUFFER]===k&&c[i.READ_FRAMEBUFFER]===k?!1:(i.bindFramebuffer(i.FRAMEBUFFER,k),c[i.DRAW_FRAMEBUFFER]=k,c[i.READ_FRAMEBUFFER]=k,!0):c[C]===k?!1:(i.bindFramebuffer(C,k),c[C]=k,!0)}function qe(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),c[C]||null}function dt(C,k){let Q=f,te=!1;if(C){Q=u.get(k),Q===void 0&&(Q=[],u.set(k,Q));let ne=C.textures;if(Q.length!==ne.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let re=0,xe=ne.length;re<xe;re++)Q[re]=i.COLOR_ATTACHMENT0+re;Q.length=ne.length,te=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,te=!0);te&&i.drawBuffers(Q)}function mt(C){return m!==C?(i.useProgram(C),m=C,!0):!1}let Se={[rr]:i.FUNC_ADD,[cd]:i.FUNC_SUBTRACT,[ld]:i.FUNC_REVERSE_SUBTRACT};Se[hd]=i.MIN,Se[ud]=i.MAX;let Ge={[fd]:i.ZERO,[dd]:i.ONE,[pd]:i.SRC_COLOR,[iu]:i.SRC_ALPHA,[wd]:i.SRC_ALPHA_SATURATE,[xd]:i.DST_COLOR,[gd]:i.DST_ALPHA,[md]:i.ONE_MINUS_SRC_COLOR,[su]:i.ONE_MINUS_SRC_ALPHA,[yd]:i.ONE_MINUS_DST_COLOR,[_d]:i.ONE_MINUS_DST_ALPHA,[vd]:i.CONSTANT_COLOR,[Md]:i.ONE_MINUS_CONSTANT_COLOR,[Sd]:i.CONSTANT_ALPHA,[bd]:i.ONE_MINUS_CONSTANT_ALPHA};function We(C,k,Q,te,ne,re,xe,J,ge,he){if(C===gs){p===!0&&(Le(i.BLEND),p=!1);return}if(p===!1&&(De(i.BLEND),p=!0),C!==ad){if(C!==_||he!==I){if((y!==rr||E!==rr)&&(i.blendEquation(i.FUNC_ADD),y=rr,E=rr),he)switch(C){case Fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFunc(i.ONE,i.ONE);break;case tu:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case nu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ct("WebGLState: Invalid blending: ",C);break}else switch(C){case Fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case tu:Ct("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nu:Ct("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ct("WebGLState: Invalid blending: ",C);break}M=null,v=null,w=null,x=null,S.set(0,0,0),P=0,_=C,I=he}return}ne=ne||k,re=re||Q,xe=xe||te,(k!==y||ne!==E)&&(i.blendEquationSeparate(Se[k],Se[ne]),y=k,E=ne),(Q!==M||te!==v||re!==w||xe!==x)&&(i.blendFuncSeparate(Ge[Q],Ge[te],Ge[re],Ge[xe]),M=Q,v=te,w=re,x=xe),(J.equals(S)===!1||ge!==P)&&(i.blendColor(J.r,J.g,J.b,ge),S.copy(J),P=ge),_=C,I=!1}function $e(C,k){C.side===Mt?Le(i.CULL_FACE):De(i.CULL_FACE);let Q=C.side===kn;k&&(Q=!Q),Pe(Q),C.blending===Fs&&C.transparent===!1?We(gs):We(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),o.setFunc(C.depthFunc),o.setTest(C.depthTest),o.setMask(C.depthWrite),r.setMask(C.colorWrite);let te=C.stencilWrite;a.setTest(te),te&&(a.setMask(C.stencilWriteMask),a.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),a.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Y(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?De(i.SAMPLE_ALPHA_TO_COVERAGE):Le(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pe(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function gt(C){C!==sd?(De(i.CULL_FACE),C!==W&&(C===eu?i.cullFace(i.BACK):C===rd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Le(i.CULL_FACE),W=C}function ht(C){C!==F&&(L&&i.lineWidth(C),F=C)}function Y(C,k,Q){C?(De(i.POLYGON_OFFSET_FILL),($!==k||ee!==Q)&&($=k,ee=Q,o.getReversed()&&(k=-k,Q=-Q),i.polygonOffset(k,Q))):Le(i.POLYGON_OFFSET_FILL)}function Ne(C){C?De(i.SCISSOR_TEST):Le(i.SCISSOR_TEST)}function He(C){C===void 0&&(C=i.TEXTURE0+de-1),B!==C&&(i.activeTexture(C),B=C)}function D(C,k,Q){Q===void 0&&(B===null?Q=i.TEXTURE0+de-1:Q=B);let te=z[Q];te===void 0&&(te={type:void 0,texture:void 0},z[Q]=te),(te.type!==C||te.texture!==k)&&(B!==Q&&(i.activeTexture(Q),B=Q),i.bindTexture(C,k||Ue[C]),te.type=C,te.texture=k)}function Ce(){let C=z[B];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Oe(){try{i.compressedTexImage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function Ze(){try{i.compressedTexImage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function ye(){try{i.texSubImage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function Be(){try{i.texSubImage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function Re(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function Ve(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function R(){try{i.texStorage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function b(){try{i.texStorage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function q(){try{i.texImage2D(...arguments)}catch(C){Ct("WebGLState:",C)}}function we(){try{i.texImage3D(...arguments)}catch(C){Ct("WebGLState:",C)}}function H(C){return g[C]!==void 0?g[C]:i.getParameter(C)}function ve(C,k){g[C]!==k&&(i.pixelStorei(C,k),g[C]=k)}function Te(C){V.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),V.copy(C))}function oe(C){fe.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),fe.copy(C))}function _e(C,k){let Q=h.get(k);Q===void 0&&(Q=new WeakMap,h.set(k,Q));let te=Q.get(C);te===void 0&&(te=i.getUniformBlockIndex(k,C.name),i.uniformBlockBinding(k,te,te),Q.set(C,te))}function U(C,k,Q){let ne=h.get(k).get(C);l[ne]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ne,Q),l[ne]=Q)}function X(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},g={},B=null,z={},c={},l={},u=new WeakMap,f=[],m=null,p=!1,_=null,y=null,M=null,v=null,E=null,w=null,x=null,S=new ze(0,0,0),P=0,I=!1,N=null,W=null,F=null,$=null,ee=null,V.set(0,0,i.canvas.width,i.canvas.height),fe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:De,disable:Le,bindFramebuffer:Ie,getBoundFramebuffer:qe,drawBuffers:dt,useProgram:mt,setBlending:We,setMaterial:$e,setFlipSided:Pe,setCullFace:gt,setLineWidth:ht,setPolygonOffset:Y,setScissorTest:Ne,activeTexture:He,bindTexture:D,unbindTexture:Ce,compressedTexImage2D:Oe,compressedTexImage3D:Ze,texImage2D:q,texImage3D:we,pixelStorei:ve,getParameter:H,updateUBOMapping:_e,uniformBlockBinding:U,texStorage2D:R,texStorage3D:b,texSubImage2D:ye,texSubImage3D:Be,compressedTexSubImage2D:Re,compressedTexSubImage3D:Ve,scissor:Te,viewport:oe,reset:X}}function q_(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ae,d=new WeakMap,g=new Set,c,u=new WeakMap,f=new Set,m=new FinalizationRegistry(R=>f.delete(R)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(R,b){return p?new OffscreenCanvas(R,b):Fr("canvas")}function y(R,b,q){let we=1,H=Ve(R);if((H.width>q||H.height>q)&&(we=q/Math.max(H.width,H.height)),we<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ve=Math.floor(we*H.width),Te=Math.floor(we*H.height);c===void 0&&(c=_(ve,Te));let oe=b?_(ve,Te):c;return oe.width=ve,oe.height=Te,oe.getContext("2d").drawImage(R,0,0,ve,Te),Rt("WebGLRenderer: Texture has been resized from ("+H.width+"x"+H.height+") to ("+ve+"x"+Te+")."),oe}else return"data"in R&&Rt("WebGLRenderer: Image in DataTexture is too big ("+H.width+"x"+H.height+")."),R;return R}function M(R){return R.type===ti&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){i.generateMipmap(R)}function E(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(R,b,q,we,H,ve=!1){if(R!==null){if(i[R]!==void 0)return i[R];Rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Te;we&&(Te=e.get("EXT_texture_norm16"),Te||Rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let oe=b;if(b===i.RED&&(q===i.FLOAT&&(oe=i.R32F),q===i.HALF_FLOAT&&(oe=i.R16F),q===i.UNSIGNED_BYTE&&(oe=i.R8),q===i.UNSIGNED_SHORT&&Te&&(oe=Te.R16_EXT),q===i.SHORT&&Te&&(oe=Te.R16_SNORM_EXT)),b===i.RED_INTEGER&&(q===i.UNSIGNED_BYTE&&(oe=i.R8UI),q===i.UNSIGNED_SHORT&&(oe=i.R16UI),q===i.UNSIGNED_INT&&(oe=i.R32UI),q===i.BYTE&&(oe=i.R8I),q===i.SHORT&&(oe=i.R16I),q===i.INT&&(oe=i.R32I)),b===i.RG&&(q===i.FLOAT&&(oe=i.RG32F),q===i.HALF_FLOAT&&(oe=i.RG16F),q===i.UNSIGNED_BYTE&&(oe=i.RG8),q===i.UNSIGNED_SHORT&&Te&&(oe=Te.RG16_EXT),q===i.SHORT&&Te&&(oe=Te.RG16_SNORM_EXT)),b===i.RG_INTEGER&&(q===i.UNSIGNED_BYTE&&(oe=i.RG8UI),q===i.UNSIGNED_SHORT&&(oe=i.RG16UI),q===i.UNSIGNED_INT&&(oe=i.RG32UI),q===i.BYTE&&(oe=i.RG8I),q===i.SHORT&&(oe=i.RG16I),q===i.INT&&(oe=i.RG32I)),b===i.RGB_INTEGER&&(q===i.UNSIGNED_BYTE&&(oe=i.RGB8UI),q===i.UNSIGNED_SHORT&&(oe=i.RGB16UI),q===i.UNSIGNED_INT&&(oe=i.RGB32UI),q===i.BYTE&&(oe=i.RGB8I),q===i.SHORT&&(oe=i.RGB16I),q===i.INT&&(oe=i.RGB32I)),b===i.RGBA_INTEGER&&(q===i.UNSIGNED_BYTE&&(oe=i.RGBA8UI),q===i.UNSIGNED_SHORT&&(oe=i.RGBA16UI),q===i.UNSIGNED_INT&&(oe=i.RGBA32UI),q===i.BYTE&&(oe=i.RGBA8I),q===i.SHORT&&(oe=i.RGBA16I),q===i.INT&&(oe=i.RGBA32I)),b===i.RGB&&(q===i.UNSIGNED_SHORT&&Te&&(oe=Te.RGB16_EXT),q===i.SHORT&&Te&&(oe=Te.RGB16_SNORM_EXT),q===i.UNSIGNED_INT_5_9_9_9_REV&&(oe=i.RGB9_E5),q===i.UNSIGNED_INT_10F_11F_11F_REV&&(oe=i.R11F_G11F_B10F)),b===i.RGBA){let _e=ve?No:Gt.getTransfer(H);q===i.FLOAT&&(oe=i.RGBA32F),q===i.HALF_FLOAT&&(oe=i.RGBA16F),q===i.UNSIGNED_BYTE&&(oe=_e===en?i.SRGB8_ALPHA8:i.RGBA8),q===i.UNSIGNED_SHORT&&Te&&(oe=Te.RGBA16_EXT),q===i.SHORT&&Te&&(oe=Te.RGBA16_SNORM_EXT),q===i.UNSIGNED_SHORT_4_4_4_4&&(oe=i.RGBA4),q===i.UNSIGNED_SHORT_5_5_5_1&&(oe=i.RGB5_A1)}return(oe===i.R16F||oe===i.R32F||oe===i.RG16F||oe===i.RG32F||oe===i.RGBA16F||oe===i.RGBA32F)&&e.get("EXT_color_buffer_float"),oe}function x(R,b){let q;return R?b===null||b===Ni||b===or?q=i.DEPTH24_STENCIL8:b===ti?q=i.DEPTH32F_STENCIL8:b===jr&&(q=i.DEPTH24_STENCIL8,Rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Ni||b===or?q=i.DEPTH_COMPONENT24:b===ti?q=i.DEPTH_COMPONENT32F:b===jr&&(q=i.DEPTH_COMPONENT16),q}function S(R,b){return M(R)===!0||R.isFramebufferTexture&&R.minFilter!==dn&&R.minFilter!==Nn?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function P(R){let b=new WeakRef(R);n.get(R).__ref=b,f.add(b),m.register(R,b,b)}function I(R){let b=n.get(R).__ref;b!==void 0&&(f.delete(b),m.unregister(b))}function N(R){F(R.target)}function W(R){$(R.target)}function F(R){R.removeEventListener("dispose",N),I(R),de(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&g.delete(R)}function $(R){R.removeEventListener("dispose",W),I(R),Z(R)}function ee(){for(let R of f){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?$(b):F(b))}f.clear(),g.clear()}function de(R){let b=n.get(R);if(b.__webglInit===void 0)return;let q=R.source,we=u.get(q);if(we){let H=we[b.__cacheKey];H.usedTimes--,H.usedTimes===0&&L(R),Object.keys(we).length===0&&u.delete(q)}n.remove(R)}function L(R){let b=n.get(R);i.deleteTexture(b.__webglTexture);let q=R.source,we=u.get(q);delete we[b.__cacheKey],o.memory.textures--}function Z(R){let b=n.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let q=R.depthTexture;if(q&&q.renderTarget===R&&F(q),R.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(b.__webglFramebuffer[H]))for(let ve=0;ve<b.__webglFramebuffer[H].length;ve++)i.deleteFramebuffer(b.__webglFramebuffer[H][ve]);else i.deleteFramebuffer(b.__webglFramebuffer[H]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[H])}else{if(Array.isArray(b.__webglFramebuffer))for(let H=0;H<b.__webglFramebuffer.length;H++)i.deleteFramebuffer(b.__webglFramebuffer[H]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let H=0;H<b.__webglColorRenderbuffer.length;H++)b.__webglColorRenderbuffer[H]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[H]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let we=R.textures;for(let H=0,ve=we.length;H<ve;H++){let Te=n.get(we[H]);Te.__webglTexture&&(i.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(we[H])}n.remove(R)}let G=0;function B(){G=0}function z(){return G}function j(R){G=R}function ue(){let R=G;return R>=s.maxTextures&&Rt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),G+=1,R}function V(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function fe(R,b){let q=n.get(R);if(R.isVideoTexture&&Be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&q.__version!==R.version){let we=R.image;if(we===null)Rt("WebGLRenderer: Texture marked for update but no image data found.");else if(we.complete===!1)Rt("WebGLRenderer: Texture marked for update but image is incomplete");else{We(q,R,b);return}}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,q.__webglTexture,i.TEXTURE0+b)}function Ee(R,b){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){We(q,R,b);return}else R.isExternalTexture&&(q.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,q.__webglTexture,i.TEXTURE0+b)}function Ue(R,b){let q=n.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&q.__version!==R.version){We(q,R,b);return}t.bindTexture(i.TEXTURE_3D,q.__webglTexture,i.TEXTURE0+b)}function De(R,b){let q=n.get(R);if(R.version>0&&q.__version!==R.version){$e(q,R,b);return}t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture,i.TEXTURE0+b)}let Le={[Wi]:i.REPEAT,[Gi]:i.CLAMP_TO_EDGE,[Ac]:i.MIRRORED_REPEAT},Ie={[dn]:i.NEAREST,[tl]:i.NEAREST_MIPMAP_NEAREST,[pu]:i.NEAREST_MIPMAP_LINEAR,[Nn]:i.LINEAR,[Ad]:i.LINEAR_MIPMAP_NEAREST,[xs]:i.LINEAR_MIPMAP_LINEAR},qe={[Dd]:i.NEVER,[Su]:i.ALWAYS,[Pd]:i.LESS,[vu]:i.LEQUAL,[Od]:i.EQUAL,[Mu]:i.GEQUAL,[Ud]:i.GREATER,[Nd]:i.NOTEQUAL};function dt(R,b){let q=b.magFilter,we=b.minFilter;if(b.type===ti&&b.format!==Xi&&b.format!==Qi&&e.has("OES_texture_float_linear")===!1&&((q!==dn||we!==dn&&we!==tl)&&vi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),q=dn,we=we!==dn&&we!==Nn&&b.mipmaps.length>0?tl:dn),i.texParameteri(R,i.TEXTURE_WRAP_S,Le[b.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Le[b.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Le[b.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,Ie[q]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,Ie[we]),b.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,qe[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===dn||b.minFilter!==pu&&b.minFilter!==xs||b.type===ti&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let H=e.get("EXT_texture_filter_anisotropic");i.texParameterf(R,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function mt(R,b){let q=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",N),P(b));let we=b.source,H=u.get(we);H===void 0&&(H={},u.set(we,H));let ve=V(b);if(ve!==R.__cacheKey){H[ve]===void 0&&(H[ve]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,q=!0),H[ve].usedTimes++;let Te=H[R.__cacheKey];Te!==void 0&&(H[R.__cacheKey].usedTimes--,Te.usedTimes===0&&L(b)),R.__cacheKey=ve,R.__webglTexture=H[ve].texture}return q}function Se(R,b,q){return Math.floor(Math.floor(R/q)/b)}function Ge(R,b,q,we){let ve=R.updateRanges;if(ve.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,q,we,b.data);else{ve.sort((X,C)=>X.start-C.start);let Te=0;for(let X=1;X<ve.length;X++){let C=ve[Te],k=ve[X],Q=C.start+C.count,te=Se(k.start,b.width,4),ne=Se(C.start,b.width,4);k.start<=Q+1&&te===ne&&Se(k.start+k.count-1,b.width,4)===te?C.count=Math.max(C.count,k.start+k.count-C.start):(++Te,ve[Te]=k)}ve.length=Te+1;let oe=t.getParameter(i.UNPACK_ROW_LENGTH),_e=t.getParameter(i.UNPACK_SKIP_PIXELS),U=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let X=0,C=ve.length;X<C;X++){let k=ve[X],Q=Math.floor(k.start/4),te=Math.ceil(k.count/4),ne=Q%b.width,re=Math.floor(Q/b.width),xe=te,J=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(i.UNPACK_SKIP_ROWS,re),t.texSubImage2D(i.TEXTURE_2D,0,ne,re,xe,J,q,we,b.data)}R.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,oe),t.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),t.pixelStorei(i.UNPACK_SKIP_ROWS,U)}}function We(R,b,q){let we=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(we=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(we=i.TEXTURE_3D);let H=mt(R,b),ve=b.source;t.bindTexture(we,R.__webglTexture,i.TEXTURE0+q);let Te=n.get(ve);if(ve.version!==Te.__version||H===!0){if(t.activeTexture(i.TEXTURE0+q),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let J=Gt.getPrimaries(Gt.workingColorSpace),ge=b.colorSpace===ys?null:Gt.getPrimaries(b.colorSpace),he=b.colorSpace===ys||J===ge?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he)}t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let _e=y(b.image,!1,s.maxTextureSize);_e=Re(b,_e);let U=r.convert(b.format,b.colorSpace),X=r.convert(b.type),C=w(b.internalFormat,U,X,b.normalized,b.colorSpace,b.isVideoTexture);dt(we,b);let k,Q=b.mipmaps,te=b.isVideoTexture!==!0,ne=Te.__version===void 0||H===!0,re=ve.dataReady,xe=S(b,_e);if(b.isDepthTexture)C=x(b.format===Qi,b.type),ne&&(te?t.texStorage2D(i.TEXTURE_2D,1,C,_e.width,_e.height):t.texImage2D(i.TEXTURE_2D,0,C,_e.width,_e.height,0,U,X,null));else if(b.isDataTexture)if(Q.length>0){te&&ne&&t.texStorage2D(i.TEXTURE_2D,xe,C,Q[0].width,Q[0].height);for(let J=0,ge=Q.length;J<ge;J++)k=Q[J],te?re&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,k.width,k.height,U,X,k.data):t.texImage2D(i.TEXTURE_2D,J,C,k.width,k.height,0,U,X,k.data);b.generateMipmaps=!1}else te?(ne&&t.texStorage2D(i.TEXTURE_2D,xe,C,_e.width,_e.height),re&&Ge(b,_e,U,X)):t.texImage2D(i.TEXTURE_2D,0,C,_e.width,_e.height,0,U,X,_e.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){te&&ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,C,Q[0].width,Q[0].height,_e.depth);for(let J=0,ge=Q.length;J<ge;J++)if(k=Q[J],b.format!==gi)if(U!==null)if(te){if(re)if(b.layerUpdates.size>0){let he=Iu(k.width,k.height,b.format,b.type);for(let le of b.layerUpdates){let Ke=k.data.subarray(le*he/k.data.BYTES_PER_ELEMENT,(le+1)*he/k.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,le,k.width,k.height,1,U,Ke)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,k.width,k.height,_e.depth,U,k.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,C,k.width,k.height,_e.depth,0,k.data,0,0);else Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else te?re&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,k.width,k.height,_e.depth,U,X,k.data):t.texImage3D(i.TEXTURE_2D_ARRAY,J,C,k.width,k.height,_e.depth,0,U,X,k.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{te&&ne&&t.texStorage2D(i.TEXTURE_2D,xe,C,Q[0].width,Q[0].height);for(let J=0,ge=Q.length;J<ge;J++)k=Q[J],b.format!==gi?U!==null?te?re&&t.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,k.width,k.height,U,k.data):t.compressedTexImage2D(i.TEXTURE_2D,J,C,k.width,k.height,0,k.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):te?re&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,k.width,k.height,U,X,k.data):t.texImage2D(i.TEXTURE_2D,J,C,k.width,k.height,0,U,X,k.data)}else if(b.isDataArrayTexture)if(te){if(ne&&t.texStorage3D(i.TEXTURE_2D_ARRAY,xe,C,_e.width,_e.height,_e.depth),re)if(b.layerUpdates.size>0){let J=Iu(_e.width,_e.height,b.format,b.type);for(let ge of b.layerUpdates){let he=_e.data.subarray(ge*J/_e.data.BYTES_PER_ELEMENT,(ge+1)*J/_e.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,ge,_e.width,_e.height,1,U,X,he)}b.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,_e.width,_e.height,_e.depth,U,X,_e.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,_e.width,_e.height,_e.depth,0,U,X,_e.data);else if(b.isData3DTexture)te?(ne&&t.texStorage3D(i.TEXTURE_3D,xe,C,_e.width,_e.height,_e.depth),re&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,_e.width,_e.height,_e.depth,U,X,_e.data)):t.texImage3D(i.TEXTURE_3D,0,C,_e.width,_e.height,_e.depth,0,U,X,_e.data);else if(b.isFramebufferTexture){if(ne)if(te)t.texStorage2D(i.TEXTURE_2D,xe,C,_e.width,_e.height);else{let J=_e.width,ge=_e.height;for(let he=0;he<xe;he++)t.texImage2D(i.TEXTURE_2D,he,C,J,ge,0,U,X,null),J>>=1,ge>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let J=i.canvas;if(J.getAttribute("content")!=="drawable"&&J.setAttribute("content","drawable"),_e.hasAttribute("drawable")||_e.setAttribute("drawable",""),_e.parentNode!==J){J.appendChild(_e),g.add(b),J.onpaint=Ke=>{let bt=Ke.changedElements;for(let Je of g)bt.includes(Je.image)&&(Je.needsUpdate=!0)},J.requestPaint();return}let ge;try{ge=J.getElementImageDefaultSize(_e)}catch(Ke){if(Ke.name!=="InvalidStateError")throw Ke;J.requestPaint();return}let he=Math.ceil(ge.width),le=Math.ceil(ge.height);if(he===0||le===0)return;(ne||R.__width!==he||R.__height!==le)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,he,le,0,i.RGBA,i.UNSIGNED_BYTE,null),R.__width=he,R.__height=le),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,_e,{width:he,height:le}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Q.length>0){if(te&&ne){let J=Ve(Q[0]);t.texStorage2D(i.TEXTURE_2D,xe,C,J.width,J.height)}for(let J=0,ge=Q.length;J<ge;J++)k=Q[J],te?re&&t.texSubImage2D(i.TEXTURE_2D,J,0,0,U,X,k):t.texImage2D(i.TEXTURE_2D,J,C,U,X,k);b.generateMipmaps=!1}else if(te){if(ne){let J=Ve(_e);t.texStorage2D(i.TEXTURE_2D,xe,C,J.width,J.height)}re&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,U,X,_e)}else t.texImage2D(i.TEXTURE_2D,0,C,U,X,_e);M(b)&&b.mipmapsAutoUpdate===!0&&v(we),Te.__version=ve.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function $e(R,b,q){if(b.image.length!==6)return;let we=mt(R,b),H=b.source;t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+q);let ve=n.get(H);if(H.version!==ve.__version||we===!0){t.activeTexture(i.TEXTURE0+q);let Te=Gt.getPrimaries(Gt.workingColorSpace),oe=b.colorSpace===ys?null:Gt.getPrimaries(b.colorSpace),_e=b.colorSpace===ys||Te===oe?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_e);let U=b.isCompressedTexture||b.image[0].isCompressedTexture,X=b.image[0]&&b.image[0].isDataTexture,C=[];for(let le=0;le<6;le++)!U&&!X?C[le]=y(b.image[le],!0,s.maxCubemapSize):C[le]=X?b.image[le].image:b.image[le],C[le]=Re(b,C[le]);let k=C[0],Q=r.convert(b.format,b.colorSpace),te=r.convert(b.type),ne=w(b.internalFormat,Q,te,b.normalized,b.colorSpace),re=b.isVideoTexture!==!0,xe=ve.__version===void 0||we===!0,J=H.dataReady,ge=S(b,k);dt(i.TEXTURE_CUBE_MAP,b);let he;if(b.isDepthTexture){if(ne=x(b.format===Qi,b.type),xe)if(re)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ne,k.width,k.height);else for(let le=0;le<6;le++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ne,k.width,k.height,0,Q,te,null)}else if(U){re&&xe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,ne,k.width,k.height);for(let le=0;le<6;le++){he=C[le].mipmaps;for(let Ke=0;Ke<he.length;Ke++){let bt=he[Ke];b.format!==gi?Q!==null?re?J&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ke,0,0,bt.width,bt.height,Q,bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ke,ne,bt.width,bt.height,0,bt.data):Rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):re?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ke,0,0,bt.width,bt.height,Q,te,bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ke,ne,bt.width,bt.height,0,Q,te,bt.data)}}}else{if(he=b.mipmaps,re&&xe){he.length>0&&ge++;let le=Ve(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ge,ne,le.width,le.height)}for(let le=0;le<6;le++)if(X){re?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,C[le].width,C[le].height,Q,te,C[le].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ne,C[le].width,C[le].height,0,Q,te,C[le].data);for(let Ke=0;Ke<he.length;Ke++){let Je=he[Ke].image[le].image;re?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ke+1,0,0,Je.width,Je.height,Q,te,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ke+1,ne,Je.width,Je.height,0,Q,te,Je.data)}}else{re?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,Q,te,C[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,ne,Q,te,C[le]);for(let Ke=0;Ke<he.length;Ke++){let bt=he[Ke];re?J&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ke+1,0,0,Q,te,bt.image[le]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+le,Ke+1,ne,Q,te,bt.image[le])}}}M(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),ve.__version=H.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Pe(R,b,q,we,H,ve){let Te=r.convert(q.format,q.colorSpace),oe=r.convert(q.type),_e=w(q.internalFormat,Te,oe,q.normalized,q.colorSpace),U=n.get(b),X=n.get(q);if(X.__renderTarget=b,!U.__hasExternalTextures){let C=Math.max(1,b.width>>ve),k=Math.max(1,b.height>>ve);H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?t.texImage3D(H,ve,_e,C,k,b.depth,0,Te,oe,null):t.texImage2D(H,ve,_e,C,k,0,Te,oe,null)}t.bindFramebuffer(i.FRAMEBUFFER,R),ye(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,we,H,X.__webglTexture,0,Ze(b)):(H===i.TEXTURE_2D||H>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&H<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,we,H,X.__webglTexture,ve),t.bindFramebuffer(i.FRAMEBUFFER,null)}function gt(R,b,q){if(i.bindRenderbuffer(i.RENDERBUFFER,R),b.depthBuffer){let we=b.depthTexture,H=we&&we.isDepthTexture?we.type:null,ve=x(b.stencilBuffer,H),Te=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ye(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(b),ve,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(b),ve,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,ve,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Te,i.RENDERBUFFER,R)}else{let we=b.textures;for(let H=0;H<we.length;H++){let ve=we[H],Te=r.convert(ve.format,ve.colorSpace),oe=r.convert(ve.type),_e=w(ve.internalFormat,Te,oe,ve.normalized,ve.colorSpace);ye(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ze(b),_e,b.width,b.height):q?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ze(b),_e,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_e,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(R,b,q){let we=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let H=n.get(b.depthTexture);H.__renderTarget=b;let ve=we?b.depthTexture.image[0]:b.depthTexture.image;(!H.__webglTexture||ve.width!==b.width||ve.height!==b.height)&&(ve.width=b.width,ve.height=b.height,b.depthTexture.needsUpdate=!0),we?De(b.depthTexture,0):fe(b.depthTexture,0);let Te=H.__webglTexture,oe=Ze(b),_e=we?i.TEXTURE_CUBE_MAP_POSITIVE_X+q:i.TEXTURE_2D,U=b.depthTexture.format===Qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Xi)ye(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,_e,Te,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,U,_e,Te,0);else if(b.depthTexture.format===Qi)ye(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,_e,Te,0,oe):i.framebufferTexture2D(i.FRAMEBUFFER,U,_e,Te,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Y(R){let b=n.get(R),q=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let we=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),we){let H=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,we.removeEventListener("dispose",H)};we.addEventListener("dispose",H),b.__depthDisposeCallback=H}b.__boundDepthTexture=we}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(q)for(let we=0;we<6;we++)ht(b.__webglFramebuffer[we],R,we);else R.texture.mipmaps.length>0?ht(b.__webglFramebuffer[0],R,0):ht(b.__webglFramebuffer,R,0);else if(q){b.__webglDepthbuffer=[];for(let we=0;we<6;we++)if(t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[we]),b.__webglDepthbuffer[we]===void 0)b.__webglDepthbuffer[we]=i.createRenderbuffer(),gt(b.__webglDepthbuffer[we],R,!1);else{let H=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer[we];i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,ve)}}else if(R.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),gt(b.__webglDepthbuffer,R,!1);else{let H=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ve=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ve),i.framebufferRenderbuffer(i.FRAMEBUFFER,H,i.RENDERBUFFER,ve)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Ne(R,b,q){let we=n.get(R);b!==void 0&&Pe(we.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),q!==void 0&&Y(R)}function He(R){let b=R.texture,q=n.get(R),we=n.get(b);R.addEventListener("dispose",W),P(R);let H=R.textures,ve=R.isWebGLCubeRenderTarget===!0,Te=H.length>1;if(Te||(we.__webglTexture===void 0&&(we.__webglTexture=i.createTexture()),we.__version=b.version,o.memory.textures++),ve){q.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(b.mipmaps.length>0){q.__webglFramebuffer[oe]=[];for(let _e=0;_e<b.mipmaps.length;_e++)q.__webglFramebuffer[oe][_e]=i.createFramebuffer()}else q.__webglFramebuffer[oe]=i.createFramebuffer()}else{if(b.mipmaps.length>0){q.__webglFramebuffer=[];for(let oe=0;oe<b.mipmaps.length;oe++)q.__webglFramebuffer[oe]=i.createFramebuffer()}else q.__webglFramebuffer=i.createFramebuffer();if(Te)for(let oe=0,_e=H.length;oe<_e;oe++){let U=n.get(H[oe]);U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture(),o.memory.textures++)}if(R.samples>0&&ye(R)===!1){q.__webglMultisampledFramebuffer=i.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let oe=0;oe<H.length;oe++){let _e=H[oe];q.__webglColorRenderbuffer[oe]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,q.__webglColorRenderbuffer[oe]);let U=r.convert(_e.format,_e.colorSpace),X=r.convert(_e.type),C=w(_e.internalFormat,U,X,_e.normalized,_e.colorSpace,R.isXRRenderTarget===!0),k=Ze(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,k,C,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+oe,i.RENDERBUFFER,q.__webglColorRenderbuffer[oe])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(q.__webglDepthRenderbuffer=i.createRenderbuffer(),gt(q.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ve){t.bindTexture(i.TEXTURE_CUBE_MAP,we.__webglTexture),dt(i.TEXTURE_CUBE_MAP,b);for(let oe=0;oe<6;oe++)if(b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)Pe(q.__webglFramebuffer[oe][_e],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,_e);else Pe(q.__webglFramebuffer[oe],R,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);M(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}else if(Te){for(let oe=0,_e=H.length;oe<_e;oe++){let U=H[oe],X=n.get(U),C=i.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(C=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,X.__webglTexture),dt(C,U),Pe(q.__webglFramebuffer,R,U,i.COLOR_ATTACHMENT0+oe,C,0),M(U)&&v(C)}t.unbindTexture()}else{let oe=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(oe,we.__webglTexture),dt(oe,b),b.mipmaps.length>0)for(let _e=0;_e<b.mipmaps.length;_e++)Pe(q.__webglFramebuffer[_e],R,b,i.COLOR_ATTACHMENT0,oe,_e);else Pe(q.__webglFramebuffer,R,b,i.COLOR_ATTACHMENT0,oe,0);M(b)?v(oe):b.mipmaps.length>0&&i.texParameteri(oe,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),t.unbindTexture()}R.depthBuffer&&Y(R)}function D(R){let b=R.textures;for(let q=0,we=b.length;q<we;q++){let H=b[q];if(M(H)&&H.mipmapsAutoUpdate===!0){let ve=E(R),Te=n.get(H).__webglTexture;t.bindTexture(ve,Te),v(ve),t.unbindTexture()}}}let Ce=[];function Oe(R){if(R.samples>0){if(ye(R)===!1){let b=R.textures,q=R.width,we=R.height,H=i.COLOR_BUFFER_BIT,ve=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Te=n.get(R),oe=b.length>1;if(oe)for(let U=0;U<b.length;U++)t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Te.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglFramebuffer);for(let U=0;U<b.length;U++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(H|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(H|=i.STENCIL_BUFFER_BIT)),oe){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Te.__webglColorRenderbuffer[U]);let X=n.get(b[U]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,X,0)}i.blitFramebuffer(0,0,q,we,0,0,q,we,H,i.NEAREST),l===!0&&(Ce.length=0,Ce.push(i.COLOR_ATTACHMENT0+U),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Ce.push(ve),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ce))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),oe)for(let U=0;U<b.length;U++){t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,Te.__webglColorRenderbuffer[U]);let X=n.get(b[U]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Te.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.TEXTURE_2D,X,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Te.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let b=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Ze(R){return Math.min(s.maxSamples,R.samples)}function ye(R){let b=n.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Be(R){let b=o.render.frame;d.get(R)!==b&&(d.set(R,b),R.update())}function Re(R,b){let q=R.colorSpace,we=R.format,H=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||q!==Ks&&q!==ys&&(Gt.getTransfer(q)===en?(we!==gi||H!==oi)&&Rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ct("WebGLTextures: Unsupported texture color space:",q)),b}function Ve(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=ue,this.resetTextureUnits=B,this.getTextureUnits=z,this.setTextureUnits=j,this.setTexture2D=fe,this.setTexture2DArray=Ee,this.setTexture3D=Ue,this.setTextureCube=De,this.rebindTextures=Ne,this.setupRenderTarget=He,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Y,this.setupFrameBufferTexture=Pe,this.useMultisampledRTT=ye,this.dispose=ee}function K_(i,e){function t(n,s=ys){let r,o=Gt.getTransfer(s);if(n===oi)return i.UNSIGNED_BYTE;if(n===il)return i.UNSIGNED_SHORT_4_4_4_4;if(n===sl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===_u)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===xu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===mu)return i.BYTE;if(n===gu)return i.SHORT;if(n===jr)return i.UNSIGNED_SHORT;if(n===nl)return i.INT;if(n===Ni)return i.UNSIGNED_INT;if(n===ti)return i.FLOAT;if(n===Rn)return i.HALF_FLOAT;if(n===yu)return i.ALPHA;if(n===wu)return i.RGB;if(n===gi)return i.RGBA;if(n===Xi)return i.DEPTH_COMPONENT;if(n===Qi)return i.DEPTH_STENCIL;if(n===eo)return i.RED;if(n===rl)return i.RED_INTEGER;if(n===Vs)return i.RG;if(n===ol)return i.RG_INTEGER;if(n===al)return i.RGBA_INTEGER;if(n===ra||n===oa||n===aa||n===ca)if(o===en)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===cl||n===ll||n===hl||n===ul)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===cl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===hl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ul)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===fl||n===dl||n===pl||n===ml||n===gl||n===la||n===_l)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===fl||n===dl)return o===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===pl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===ml)return r.COMPRESSED_R11_EAC;if(n===gl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===la)return r.COMPRESSED_RG11_EAC;if(n===_l)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===xl||n===yl||n===wl||n===vl||n===Ml||n===Sl||n===bl||n===El||n===Tl||n===Al||n===Cl||n===Rl||n===Il||n===Dl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===xl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===yl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===wl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===vl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ml)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Sl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===bl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===El)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Tl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Al)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Cl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Rl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Il)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Dl)return o===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Pl||n===Ol||n===Ul)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Pl)return o===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ol)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ul)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Nl||n===Bl||n===ha||n===Fl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Nl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ha)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Fl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===or?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Z_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q_=`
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

}`,Lu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Xo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Jt({vertexShader:Z_,fragmentShader:Q_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ye(new Bt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},zu=class extends Hi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,d=null,g=null,c=null,u=null,f=null,m=typeof XRWebGLBinding<"u",p=new Lu,_={},y=t.getContextAttributes(),M=null,v=null,E=[],w=[],x=new Ae,S=null,P=null,I=new Xn;I.viewport=new cn;let N=new Xn;N.viewport=new cn;let W=[I,N],F=new el,$=null,ee=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let fe=E[V];return fe===void 0&&(fe=new Lr,E[V]=fe),fe.getTargetRaySpace()},this.getControllerGrip=function(V){let fe=E[V];return fe===void 0&&(fe=new Lr,E[V]=fe),fe.getGripSpace()},this.getHand=function(V){let fe=E[V];return fe===void 0&&(fe=new Lr,E[V]=fe),fe.getHandSpace()};function de(V){let fe=w.indexOf(V.inputSource);if(fe===-1)return;let Ee=E[fe];Ee!==void 0&&(Ee.update(V.inputSource,V.frame,h||o),Ee.dispatchEvent({type:V.type,data:V.inputSource}))}function L(){s.removeEventListener("select",de),s.removeEventListener("selectstart",de),s.removeEventListener("selectend",de),s.removeEventListener("squeeze",de),s.removeEventListener("squeezestart",de),s.removeEventListener("squeezeend",de),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",Z);for(let V=0;V<E.length;V++){let fe=w[V];fe!==null&&(w[V]=null,E[V].disconnect(fe))}$=null,ee=null,p.reset();for(let V in _)delete _[V];if(e.setRenderTarget(M),u=null,c=null,g=null,s=null,v=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),P!==null){let V=P.camera;V.fov=P.fov,V.zoom=P.zoom,V.updateProjectionMatrix(),P=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&Rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(V){h=V},this.getBaseLayer=function(){return c!==null?c:u},this.getBinding=function(){return g===null&&m&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",de),s.addEventListener("selectstart",de),s.addEventListener("selectend",de),s.addEventListener("squeeze",de),s.addEventListener("squeezestart",de),s.addEventListener("squeezeend",de),s.addEventListener("end",L),s.addEventListener("inputsourceschange",Z),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Ue=null,De=null;y.depth&&(De=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=y.stencil?Qi:Xi,Ue=y.stencil?or:Ni);let Le={colorFormat:t.RGBA8,depthFormat:De,scaleFactor:r};g=this.getBinding(),c=g.createProjectionLayer(Le),s.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),v=new bn(c.textureWidth,c.textureHeight,{format:gi,type:oi,depthTexture:new ps(c.textureWidth,c.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let Ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new bn(u.framebufferWidth,u.framebufferHeight,{format:gi,type:oi,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),ue.setContext(s),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(V){for(let fe=0;fe<V.removed.length;fe++){let Ee=V.removed[fe],Ue=w.indexOf(Ee);Ue>=0&&(w[Ue]=null,E[Ue].disconnect(Ee))}for(let fe=0;fe<V.added.length;fe++){let Ee=V.added[fe],Ue=w.indexOf(Ee);if(Ue===-1){for(let Le=0;Le<E.length;Le++)if(Le>=w.length){w.push(Ee),Ue=Le;break}else if(w[Le]===null){w[Le]=Ee,Ue=Le;break}if(Ue===-1)break}let De=E[Ue];De&&De.connect(Ee)}}function G(V,fe){fe===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(fe.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let fe=V.near,Ee=V.far;p.texture!==null&&(p.depthNear>0&&(fe=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),F.near=N.near=I.near=fe,F.far=N.far=I.far=Ee,($!==F.near||ee!==F.far)&&(s.updateRenderState({depthNear:F.near,depthFar:F.far}),$=F.near,ee=F.far),F.layers.mask=V.layers.mask|6,I.layers.mask=F.layers.mask&-5,N.layers.mask=F.layers.mask&-3;let Ue=V.parent,De=F.cameras;G(F,Ue);for(let Le=0;Le<De.length;Le++)G(De[Le],Ue);F.projectionMatrix.copy(I.projectionMatrix),F.projectionMatrixInverse.copy(I.projectionMatrixInverse),P===null&&V.isPerspectiveCamera&&(P={camera:V,fov:V.fov,zoom:V.zoom}),B(V,F,Ue)};function B(V,fe,Ee){Ee===null?V.matrix.copy(fe.matrixWorld):(V.matrix.copy(Ee.matrixWorld),V.matrix.invert(),V.matrix.multiply(fe.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(fe.projectionMatrix),V.projectionMatrixInverse.copy(fe.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Rc*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return F},this.getFoveation=function(){if(!(c===null&&u===null))return l},this.setFoveation=function(V){l=V,c!==null&&(c.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(F)},this.getCameraTexture=function(V){return _[V]};let z=null;function j(V,fe){if(d=fe.getViewerPose(h||o),f=fe,d!==null){let Ee=d.views;u!==null&&(e.setRenderTargetFramebuffer(v,u.framebuffer),e.setRenderTarget(v));let Ue=!1;Ee.length!==F.cameras.length&&(F.cameras.length=0,Ue=!0);for(let qe=0;qe<Ee.length;qe++){let dt=Ee[qe],mt=null;if(u!==null)mt=u.getViewport(dt);else{let Ge=g.getViewSubImage(c,dt);mt=Ge.viewport,qe===0&&(e.setRenderTargetTextures(v,Ge.colorTexture,Ge.depthStencilTexture),e.setRenderTarget(v))}let Se=W[qe];Se===void 0&&(Se=new Xn,Se.layers.enable(qe),Se.viewport=new cn,W[qe]=Se),Se.matrix.fromArray(dt.transform.matrix),Se.matrix.decompose(Se.position,Se.quaternion,Se.scale),Se.projectionMatrix.fromArray(dt.projectionMatrix),Se.projectionMatrixInverse.copy(Se.projectionMatrix).invert(),Se.viewport.set(mt.x,mt.y,mt.width,mt.height),qe===0&&(F.matrix.copy(Se.matrix),F.matrix.decompose(F.position,F.quaternion,F.scale)),Ue===!0&&F.cameras.push(Se)}let De=s.enabledFeatures;if(De&&De.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){g=n.getBinding();let qe=g.getDepthInformation(Ee[0]);qe&&qe.isValid&&qe.texture&&p.init(qe,s.renderState)}if(De&&De.includes("camera-access")&&m){e.state.unbindTexture(),g=n.getBinding();for(let qe=0;qe<Ee.length;qe++){let dt=Ee[qe].camera;if(dt){let mt=_[dt];mt||(mt=new Xo,_[dt]=mt);let Se=g.getCameraImage(dt);mt.sourceTexture=Se}}}}for(let Ee=0;Ee<E.length;Ee++){let Ue=w[Ee],De=E[Ee];Ue!==null&&De!==void 0&&De.update(Ue,fe,h||o)}z&&z(V,fe),fe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:fe}),f=null}let ue=new _0;ue.setAnimationLoop(j),this.setAnimationLoop=function(V){z=V},this.dispose=function(){}}},$_=new _t,A0=new Ot;A0.set(-1,0,0,0,1,0,0,0,1);function J_(i,e){function t(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,Au(i)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function s(p,_,y,M,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),g(p,_)):_.isMeshPhongMaterial?(r(p,_),d(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),c(p,_),_.isMeshPhysicalMaterial&&u(p,_,v)):_.isMeshMatcapMaterial?(r(p,_),f(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),m(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(o(p,_),_.isLineDashedMaterial&&a(p,_)):_.isPointsMaterial?l(p,_,y,M):_.isSpriteMaterial?h(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,t(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===kn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,t(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===kn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,t(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,t(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let y=e.get(_),M=y.envMap,v=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4($_.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(A0),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,p.aoMapTransform))}function o(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform))}function a(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,y,M){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*y,p.scale.value=M*.5,_.map&&(p.map.value=_.map,t(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function d(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function g(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function c(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function u(p,_,y){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===kn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,_){_.matcap&&(p.matcap.value=_.matcap)}function m(p,_){let y=e.get(_).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function j_(i,e,t,n){let s={},r={};function o(y,M){let v=M.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,M){let v=s[y.id];v===void 0&&(f(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",p));let E=M.program;n.updateUBOMapping(y,E);let w=e.render.frame;r[y.id]!==w&&(h(y),r[y.id]=w)}function l(y){let M=i.createBuffer(),v=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function h(y){let M=s[y.id],v=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let w=0,x=v.length;w<x;w++){let S=v[w];if(Array.isArray(S))for(let P=0,I=S.length;P<I;P++)d(S[P],w,P,E);else d(S,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,v,E){if(c(y,M,v,E)===!0){let w=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let P=0;P<x.length;P++){let I=x[P],N=m(I,!0);g(I,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else g(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function g(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function c(y,M,v,E){let w=y.value,x=M+"_"+v;if(Array.isArray(w)){E[x]===void 0&&(E[x]=[]);let S=E[x],P=!1;for(let I=0;I<w.length;I++)u(w[I],S,I)===!0&&(P=!0);return P}return u(w,E,x)}function u(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let E=M[v];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function f(y){let M=y.uniforms,v=0,E=16;for(let x=0,S=M.length;x<S;x++){let P=Array.isArray(M[x])?M[x]:[M[x]];for(let I=0,N=P.length;I<N;I++){let W=P[I],F=Array.isArray(W.value)?W.value:[W.value],$=Array.isArray(M[x])||Array.isArray(W.value),ee=v;for(let L=0,Z=F.length;L<Z;L++){let G=F[L],B=m(G,$),z=v%E,j=z%B.boundary,ue=z+j;v+=j,ue!==0&&E-ue<B.storage&&(v+=E-ue),L===0&&(ee=v),v+=B.storage}let de=W.type==="int"?Int32Array:W.type==="uint"?Uint32Array:Float32Array;W.__data=new de((v-ee)/Float32Array.BYTES_PER_ELEMENT),W.__offset=ee}}let w=v%E;return w>0&&(v+=E-w),y.__size=v,y.__cache={},this}function m(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Rt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let M=y.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function _(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:_}}var ex=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function tx(){return $i===null&&($i=new ds(ex,16,16,Vs,Rn),$i.name="DFG_LUT",$i.minFilter=Nn,$i.magFilter=Nn,$i.wrapS=Gi,$i.wrapT=Gi,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var Yl=class{constructor(e={}){let{canvas:t=Bd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:c=!1,outputBufferType:u=oi}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=u,p=new Set([al,ol,rl]),_=new Set([oi,Ni,jr,or,il,sl]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,x=[],S=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,N=!1,W=null,F=null,$=null,ee=null;this._outputColorSpace=gn;let de=0,L=0,Z=null,G=-1,B=null,z=new cn,j=new cn,ue=null,V=new ze(0),fe=0,Ee=t.width,Ue=t.height,De=1,Le=null,Ie=null,qe=new cn(0,0,Ee,Ue),dt=new cn(0,0,Ee,Ue),mt=!1,Se=new Rs,Ge=new Oc,We=!1,$e=!1,Pe=new _t,gt=new O,ht=new cn,Y={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function He(){return Z===null?De:1}let D=n;function Ce(T,K){return t.getContext(T,K)}let Oe,Ze,ye,Be,Re,Ve,R,b,q,we,H,ve,Te,oe,_e,U,X,C,k,Q,te,ne,re;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",he,!1),t.addEventListener("webglcontextcreationerror",le,!1),D===null){let K="webgl2";if(D=Ce(K,T),D===null)throw Ce(K)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}xe()}catch(T){throw t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Ct("WebGLRenderer: "+T.message),T}function xe(){Oe=new f3(D),Oe.init(),te=new K_(D,Oe),Ze=new t3(D,Oe,e,te),ye=new Y_(D,Oe),Ze.reversedDepthBuffer&&c&&ye.buffers.depth.setReversed(!0),F=D.createFramebuffer(),$=D.createFramebuffer(),ee=D.createFramebuffer(),Be=new m3(D),Re=new P_,Ve=new q_(D,Oe,ye,Re,Ze,te,Be),R=new u3(I),b=new pm(D),ne=new jg(D,b),q=new d3(D,b,Be,ne),we=new _3(D,q,b,ne,Be),C=new g3(D,Ze,Ve),_e=new n3(Re),H=new D_(I,R,Oe,Ze,ne,_e),ve=new J_(I,Re),Te=new U_,oe=new L_(Oe),X=new Jg(I,R,ye,we,f,l),U=new H_(I,we,Ze),re=new j_(D,Be,Ze,ye),k=new e3(D,Oe,Be),Q=new p3(D,Oe,Be),Be.programs=H.programs,I.capabilities=Ze,I.extensions=Oe,I.properties=Re,I.renderLists=Te,I.shadowMap=U,I.state=ye,I.info=Be}m!==oi&&(P=new y3(m,t.width,t.height,a,s,r));let J=new zu(I,D);this.xr=J,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let T=Oe.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Oe.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return De},this.setPixelRatio=function(T){T===void 0||T===De||(De=T,this.setSize(Ee,Ue,!1))},this.getSize=function(T){return T.set(Ee,Ue)},this.setSize=function(T,K,me=!0){if(J.isPresenting){Rt("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=T,Ue=K,t.width=Math.floor(T*De),t.height=Math.floor(K*De),me===!0&&(t.style.width=T+"px",t.style.height=K+"px"),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,K)},this.getDrawingBufferSize=function(T){return T.set(Ee*De,Ue*De).floor()},this.setDrawingBufferSize=function(T,K,me){Ee=T,Ue=K,De=me,t.width=Math.floor(T*me),t.height=Math.floor(K*me),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,T,K)},this.setEffects=function(T){if(m===oi){Ct("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let K=0;K<T.length;K++)if(T[K].isOutputPass===!0){Rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(z)},this.getViewport=function(T){return T.copy(qe)},this.setViewport=function(T,K,me,ae){T.isVector4?qe.set(T.x,T.y,T.z,T.w):qe.set(T,K,me,ae),ye.viewport(z.copy(qe).multiplyScalar(He()).round())},this.getScissor=function(T){return T.copy(dt)},this.setScissor=function(T,K,me,ae){T.isVector4?dt.set(T.x,T.y,T.z,T.w):dt.set(T,K,me,ae),ye.scissor(j.copy(dt).multiplyScalar(He()).round())},this.getScissorTest=function(){return mt},this.setScissorTest=function(T){ye.setScissorTest(mt=T)},this.setOpaqueSort=function(T){Le=T},this.setTransparentSort=function(T){Ie=T},this.getClearColor=function(T){return T.copy(X.getClearColor())},this.setClearColor=function(){X.setClearColor(...arguments)},this.getClearAlpha=function(){return X.getClearAlpha()},this.setClearAlpha=function(){X.setClearAlpha(...arguments)},this.clear=function(T=!0,K=!0,me=!0){let ae=0;if(T){let ce=!1;if(Z!==null){let ke=Z.texture.format;ce=p.has(ke)}if(ce){let ke=Z.texture.type,lt=_.has(ke),Xe=X.getClearColor(),nt=X.getClearAlpha(),wt=Xe.r,Tt=Xe.g,kt=Xe.b;lt?(y[0]=wt,y[1]=Tt,y[2]=kt,y[3]=nt,D.clearBufferuiv(D.COLOR,0,y)):(M[0]=wt,M[1]=Tt,M[2]=kt,M[3]=nt,D.clearBufferiv(D.COLOR,0,M))}else ae|=D.COLOR_BUFFER_BIT}K&&(ae|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),me&&(ae|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ae!==0&&D.clear(ae)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),W=T},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",he,!1),t.removeEventListener("webglcontextcreationerror",le,!1),P!==null&&P.dispose(),X.dispose(),Te.dispose(),oe.dispose(),Ve.dispose(),Re.dispose(),R.dispose(),we.dispose(),q.dispose(),ne.dispose(),re.dispose(),H.dispose(),J.dispose(),J.removeEventListener("sessionstart",Me),J.removeEventListener("sessionend",je),Qe.stop()};function ge(T){T.preventDefault(),Bo("WebGLRenderer: Context Lost."),N=!0}function he(){Bo("WebGLRenderer: Context Restored."),N=!1;let T=Be.autoReset,K=U.enabled,me=U.autoUpdate,ae=U.needsUpdate,ce=U.type;xe(),Be.autoReset=T,U.enabled=K,U.autoUpdate=me,U.needsUpdate=ae,U.type=ce}function le(T){Ct("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Ke(T){let K=T.target;K.removeEventListener("dispose",Ke),bt(K)}function bt(T){Je(T),Re.remove(T)}function Je(T){let K=Re.get(T).programs;K!==void 0&&(K.forEach(function(me){H.releaseProgram(me)}),(T.isShaderMaterial||T.isNodeMaterial)&&H.releaseShaderCache(T))}this.renderBufferDirect=function(T,K,me,ae,ce,ke){K===null&&(K=Y);let lt=ce.isMesh&&ce.matrixWorld.determinantAffine()<0,Xe=pn(T,K,me,ae,ce);ye.setMaterial(ae,lt);let nt=me.index,wt=1;if(ae.wireframe===!0){if(nt=q.getWireframeAttribute(me),nt===void 0)return;wt=2}let Tt=me.drawRange,kt=me.attributes.position,ft=Tt.start*wt,Nt=(Tt.start+Tt.count)*wt;ke!==null&&(ft=Math.max(ft,ke.start*wt),Nt=Math.min(Nt,(ke.start+ke.count)*wt)),nt!==null?(ft=Math.max(ft,0),Nt=Math.min(Nt,nt.count)):kt!=null&&(ft=Math.max(ft,0),Nt=Math.min(Nt,kt.count));let an=Nt-ft;if(an<0||an===1/0)return;ne.setup(ce,ae,Xe,me,nt);let Qt,tn=k;if(nt!==null&&(Qt=b.get(nt),tn=Q,tn.setIndex(Qt)),ce.isMesh)ae.wireframe===!0?(ye.setLineWidth(ae.wireframeLinewidth*He()),tn.setMode(D.LINES)):tn.setMode(D.TRIANGLES);else if(ce.isLine){let Ln=ae.linewidth;Ln===void 0&&(Ln=1),ye.setLineWidth(Ln*He()),ce.isLineSegments?tn.setMode(D.LINES):ce.isLineLoop?tn.setMode(D.LINE_LOOP):tn.setMode(D.LINE_STRIP)}else ce.isPoints?tn.setMode(D.POINTS):ce.isSprite&&tn.setMode(D.TRIANGLES);if(ce.isBatchedMesh)if(Oe.get("WEBGL_multi_draw"))tn.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let Ln=ce._multiDrawStarts,pt=ce._multiDrawCounts,$n=ce._multiDrawCount,$t=nt?b.get(nt).bytesPerElement:1,zs=Re.get(ae).currentProgram.getUniforms();for(let zn=0;zn<$n;zn++)zs.setValue(D,"_gl_DrawID",zn),tn.render(Ln[zn]/$t,pt[zn])}else if(ce.isInstancedMesh)tn.renderInstances(ft,an,ce.count);else if(me.isInstancedBufferGeometry){let Ln=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,pt=Math.min(me.instanceCount,Ln);tn.renderInstances(ft,an,pt)}else tn.render(ft,an)};function ie(T,K,me,ae){W!==null&&T.isNodeMaterial&&W.setObject(ae,T),We===!0&&_e.setState(T,me,!1),T.transparent===!0&&T.side===Mt&&T.forceSinglePass===!1?(T.side=kn,T.needsUpdate=!0,ot(T,K,ae),T.side=Si,T.needsUpdate=!0,ot(T,K,ae),T.side=Mt):ot(T,K,ae)}this.compile=function(T,K,me=null){me===null&&(me=T),W!==null&&W.renderStart(T,K,me),w=oe.get(me),w.init(K),S.push(w),me.traverseVisible(function(ce){ce.isLight&&ce.layers.test(K.layers)&&(w.pushLight(ce),ce.castShadow&&w.pushShadow(ce))}),T!==me&&T.traverseVisible(function(ce){ce.isLight&&ce.layers.test(K.layers)&&(w.pushLight(ce),ce.castShadow&&w.pushShadow(ce))}),w.setupLights(),W!==null&&W.updateLights(w.state.lightsArray),$e=this.localClippingEnabled,We=_e.init(this.clippingPlanes,$e),We===!0&&_e.setGlobalState(this.clippingPlanes,K),W!==null&&U.render(w.state.shadowsArray,me,K);let ae=new Set;return T.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let ke=ce.material;if(ke)if(Array.isArray(ke))for(let lt=0;lt<ke.length;lt++){let Xe=ke[lt];ie(Xe,me,K,ce),ae.add(Xe)}else ie(ke,me,K,ce),ae.add(ke)}),w=S.pop(),W!==null&&W.renderEnd(),ae},this.compileAsync=function(T,K,me=null){let ae=this.compile(T,K,me);return new Promise(ce=>{function ke(){if(ae.forEach(function(lt){let nt=Re.get(lt).currentProgram;(nt===void 0||nt.isReady())&&ae.delete(lt)}),ae.size===0){ce(T);return}setTimeout(ke,10)}Oe.get("KHR_parallel_shader_compile")!==null?ke():setTimeout(ke,10)})};let se=null;function pe(T){se&&se(T)}function Me(){Qe.stop()}function je(){Qe.start()}let Qe=new _0;Qe.setAnimationLoop(pe),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(T){se=T,J.setAnimationLoop(T),T===null?Qe.stop():Qe.start()},J.addEventListener("sessionstart",Me),J.addEventListener("sessionend",je),this.render=function(T,K){if(K!==void 0&&K.isCamera!==!0){Ct("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;W!==null&&W.renderStart(T,K);let me=J.enabled===!0&&J.isPresenting===!0,ae=P!==null&&(Z===null||me)&&P.begin(I,Z);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),K.parent===null&&K.matrixWorldAutoUpdate===!0&&K.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(J.cameraAutoUpdate===!0&&J.updateCamera(K),K=J.getCamera()),T.isScene===!0&&T.onBeforeRender(I,T,K,Z),w=oe.get(T,S.length),w.init(K),w.state.textureUnits=Ve.getTextureUnits(),S.push(w),Pe.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),K.isArrayCamera?Ge.setFromArrayCamera(K):Se.setFromProjectionMatrix(Pe,wi,K.reversedDepth),$e=this.localClippingEnabled,We=_e.init(this.clippingPlanes,$e),E=Te.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,J.enabled===!0&&J.isPresenting===!0){let lt=I.xr.getDepthSensingMesh();lt!==null&&Fe(lt,K,-1/0,I.sortObjects)}Fe(T,K,0,I.sortObjects),E.finish(),W!==null&&W.updateLights(w.state.lightsArray),I.sortObjects===!0&&E.sort(Le,Ie),Ne=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,Ne&&X.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),We===!0&&_e.beginShadows();let ce=w.state.shadowsArray;if(U.render(ce,T,K),We===!0&&_e.endShadows(),(ae&&P.hasRenderPass())===!1){let lt=E.opaque,Xe=E.transmissive;if(w.setupLights(),K.isArrayCamera){let nt=K.cameras;if(Xe.length>0)for(let wt=0,Tt=nt.length;wt<Tt;wt++){let kt=nt[wt];Dt(lt,Xe,T,kt)}Ne&&X.render(T);for(let wt=0,Tt=nt.length;wt<Tt;wt++){let kt=nt[wt];ut(E,T,kt,kt.viewport)}}else Xe.length>0&&Dt(lt,Xe,T,K),Ne&&X.render(T),ut(E,T,K)}Z!==null&&L===0&&(Ve.updateMultisampleRenderTarget(Z),Ve.updateRenderTargetMipmap(Z)),ae&&P.end(I),T.isScene===!0&&T.onAfterRender(I,T,K),ne.resetDefaultState(),G=-1,B=null,S.pop(),S.length>0?(w=S[S.length-1],Ve.setTextureUnits(w.state.textureUnits),We===!0&&_e.setGlobalState(I.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,W!==null&&W.renderEnd()};function Fe(T,K,me,ae){if(T.visible===!1)return;if(T.layers.test(K.layers)){if(T.isGroup)me=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(K);else if(T.isLight)w.pushLight(T),T.castShadow&&w.pushShadow(T);else if(T.isSprite){let lt=K.isArrayCamera?Ge:Se;if(!T.frustumCulled||T.intersectsFrustum(lt)){ae&&ht.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Pe);let Xe=we.update(T),nt=T.material;nt.visible&&E.push(T,Xe,nt,me,ht.z,null,K)}}else if(T.isMesh||T.isLine||T.isPoints){let lt=K.isArrayCamera?Ge:Se;if(!T.frustumCulled||T.intersectsFrustum(lt)){let Xe=we.update(T),nt=T.material;if(ae&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ht.copy(T.boundingSphere.center)):(Xe.boundingSphere===null&&Xe.computeBoundingSphere(),ht.copy(Xe.boundingSphere.center)),ht.applyMatrix4(T.matrixWorld).applyMatrix4(Pe)),Array.isArray(nt)){let wt=Xe.groups;for(let Tt=0,kt=wt.length;Tt<kt;Tt++){let ft=wt[Tt],Nt=nt[ft.materialIndex];Nt&&Nt.visible&&E.push(T,Xe,Nt,me,ht.z,ft,K)}}else nt.visible&&E.push(T,Xe,nt,me,ht.z,null,K)}}}let ke=T.children;for(let lt=0,Xe=ke.length;lt<Xe;lt++)Fe(ke[lt],K,me,ae)}function ut(T,K,me,ae){let{opaque:ce,transmissive:ke,transparent:lt}=T;w.setupLightsView(me),We===!0&&_e.setGlobalState(I.clippingPlanes,me),ae&&ye.viewport(z.copy(ae)),ce.length>0&&Pt(ce,K,me),ke.length>0&&Pt(ke,K,me),lt.length>0&&Pt(lt,K,me),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function Dt(T,K,me,ae){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[ae.id]===void 0){let ft=Oe.has("EXT_color_buffer_half_float")||Oe.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[ae.id]=new bn(1,1,{generateMipmaps:!0,type:ft?Rn:oi,minFilter:xs,samples:Math.max(4,Ze.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Gt.workingColorSpace})}let ke=w.state.transmissionRenderTarget[ae.id],lt=ae.viewport||z;ke.setSize(lt.z*I.transmissionResolutionScale,lt.w*I.transmissionResolutionScale);let Xe=I.getRenderTarget(),nt=I.getActiveCubeFace(),wt=I.getActiveMipmapLevel();I.setRenderTarget(ke),I.getClearColor(V),fe=I.getClearAlpha(),fe<1&&I.setClearColor(16777215,.5),I.clear(),Ne&&X.render(me);let Tt=I.toneMapping;I.toneMapping=bi;let kt=ae.viewport;if(ae.viewport!==void 0&&(ae.viewport=void 0),w.setupLightsView(ae),We===!0&&_e.setGlobalState(I.clippingPlanes,ae),Pt(T,me,ae),Ve.updateMultisampleRenderTarget(ke),Ve.updateRenderTargetMipmap(ke),Oe.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Nt=0,an=K.length;Nt<an;Nt++){let Qt=K[Nt],{object:tn,geometry:Ln,material:pt,group:$n}=Qt;if(pt.side===Mt&&tn.layers.test(ae.layers)){let $t=pt.side;pt.side=kn,pt.needsUpdate=!0,rt(tn,me,ae,Ln,pt,$n),pt.side=$t,pt.needsUpdate=!0,ft=!0}}ft===!0&&(Ve.updateMultisampleRenderTarget(ke),Ve.updateRenderTargetMipmap(ke))}I.setRenderTarget(Xe,nt,wt),I.setClearColor(V,fe),kt!==void 0&&(ae.viewport=kt),I.toneMapping=Tt}function Pt(T,K,me){let ae=K.isScene===!0?K.overrideMaterial:null;for(let ce=0,ke=T.length;ce<ke;ce++){let lt=T[ce],{object:Xe,geometry:nt,group:wt}=lt,Tt=lt.material;Tt.allowOverride===!0&&ae!==null&&(Tt=ae),Xe.layers.test(me.layers)&&rt(Xe,K,me,nt,Tt,wt)}}function rt(T,K,me,ae,ce,ke){W!==null&&ce.isNodeMaterial&&W.setObject(T,ce),T.onBeforeRender(I,K,me,ae,ce,ke),T.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),ce.onBeforeRender(I,K,me,ae,T,ke),ce.transparent===!0&&ce.side===Mt&&ce.forceSinglePass===!1?(ce.side=kn,ce.needsUpdate=!0,I.renderBufferDirect(me,K,ae,ce,T,ke),ce.side=Si,ce.needsUpdate=!0,I.renderBufferDirect(me,K,ae,ce,T,ke),ce.side=Mt):I.renderBufferDirect(me,K,ae,ce,T,ke),T.onAfterRender(I,K,me,ae,ce,ke)}function vt(T){let K=0;for(let me of T)me.texture!==null&&K++;return K}function ot(T,K,me){K.isScene!==!0&&(K=Y);let ae=Re.get(T),ce=w.state.lights,ke=w.state.shadowsArray,lt=ce.state.version,Xe=H.getParameters(T,ce.state,ke,K,me,w.state.lightProbeGridArray),nt=H.getProgramCacheKey(Xe),wt=ae.programs;ae.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?K.environment:null,ae.fog=K.fog;let Tt=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;ae.envMap=R.get(T.envMap||ae.environment,Tt),ae.envMapRotation=ae.environment!==null&&T.envMap===null?K.environmentRotation:T.envMapRotation,wt===void 0&&(T.addEventListener("dispose",Ke),wt=new Map,ae.programs=wt,ae.programVariants=new Map);let kt=wt.get(nt);if(kt!==void 0){if(ae.currentProgram===kt&&ae.lightsStateVersion===lt)return Xt(T,Xe),kt}else Xe.uniforms=H.getUniforms(T),W!==null&&T.isNodeMaterial&&W.build(T,me,Xe),T.onBeforeCompile(Xe,I),kt=H.acquireProgram(Xe,nt),wt.set(nt,kt),ae.uniforms=Xe.uniforms;let ft=ae.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(ft.clippingPlanes=_e.uniform),Xt(T,Xe),ae.needsLights=At(T),ae.lightsStateVersion=lt,ae.needsLights&&(ft.ambientLightColor.value=ce.state.ambient,ft.sunLights.value=ce.state.sun,ft.sunLightShadows.value=ce.state.sunShadow,ft.directionalLights.value=ce.state.directional,ft.directionalLightShadows.value=ce.state.directionalShadow,ft.spotLights.value=ce.state.spot,ft.spotLightShadows.value=ce.state.spotShadow,ft.rectAreaLights.value=ce.state.rectArea,ft.ltc_1.value=ce.state.rectAreaLTC1,ft.ltc_2.value=ce.state.rectAreaLTC2,ft.pointLights.value=ce.state.point,ft.pointLightShadows.value=ce.state.pointShadow,ft.hemisphereLights.value=ce.state.hemi,ft.sunShadowMatrix.value=ce.state.sunShadowMatrix,ft.sunShadowCascade.value=ce.state.sunShadowCascade,ft.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,ft.spotLightMatrix.value=ce.state.spotLightMatrix,ft.spotLightMap.value=ce.state.spotLightMap,ft.pointShadowMatrix.value=ce.state.pointShadowMatrix),ae.numLightProbeGrids=vt(w.state.lightProbeGridArray),ae.currentProgram=kt,ae.uniformsList=null,kt}function Yt(T,K,me,ae,ce){let ke=Re.get(T),lt=ke.currentProgram.id+","+ae+","+ce,Xe=ke.programVariants.get(lt);return Xe===void 0?(Xe=ot(T,K,me),ke.programVariants.set(lt,Xe)):(ke.currentProgram=Xe,ke.uniformsList=null,ke.outputColorSpace=ae,ke.toneMapping=ce),Xe}function jt(T){if(T.uniformsList===null){let K=T.currentProgram.getUniforms();T.uniformsList=to.seqWithValue(K.seq,T.uniforms)}return T.uniformsList}function Xt(T,K){let me=Re.get(T);me.outputColorSpace=K.outputColorSpace,me.batching=K.batching,me.batchingColor=K.batchingColor,me.instancing=K.instancing,me.instancingColor=K.instancingColor,me.instancingMorph=K.instancingMorph,me.skinning=K.skinning,me.morphTargets=K.morphTargets,me.morphNormals=K.morphNormals,me.morphColors=K.morphColors,me.morphTargetsCount=K.morphTargetsCount,me.numClippingPlanes=K.numClippingPlanes,me.numIntersection=K.numClipIntersection,me.vertexAlphas=K.vertexAlphas,me.vertexTangents=K.vertexTangents,me.toneMapping=K.toneMapping}function pn(T,K,me,ae,ce){K.isScene!==!0&&(K=Y),Ve.resetTextureUnits();let ke=K.fog,lt=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial?K.environment:null,Xe=Z===null?I.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:Gt.workingColorSpace,nt=ae.isMeshStandardMaterial||ae.isMeshLambertMaterial&&!ae.envMap||ae.isMeshPhongMaterial&&!ae.envMap,wt=R.get(ae.envMap||lt,nt),Tt=ae.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,kt=!!me.attributes.tangent&&(!!ae.normalMap||ae.anisotropy>0),ft=!!me.morphAttributes.position,Nt=!!me.morphAttributes.normal,an=!!me.morphAttributes.color,Qt=bi;ae.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(Qt=I.toneMapping);let tn=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,Ln=tn!==void 0?tn.length:0,pt=Re.get(ae),$n=w.state.lights;if(We===!0&&($e===!0||T!==B)){let hn=T===B&&ae.id===G;_e.setState(ae,T,hn)}let $t=!1,zs=!1;ae.version===pt.__version?pt.needsLights&&pt.lightsStateVersion!==$n.state.version||ce.isBatchedMesh&&pt.batching===!1||!ce.isBatchedMesh&&pt.batching===!0||ce.isBatchedMesh&&pt.batchingColor===!0&&ce._colorsTexture===null||ce.isBatchedMesh&&pt.batchingColor===!1&&ce._colorsTexture!==null||ce.isInstancedMesh&&pt.instancing===!1||!ce.isInstancedMesh&&pt.instancing===!0||ce.isSkinnedMesh&&pt.skinning===!1||!ce.isSkinnedMesh&&pt.skinning===!0||ce.isInstancedMesh&&pt.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&pt.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&pt.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&pt.instancingMorph===!1&&ce.morphTexture!==null||pt.envMap!==wt||ae.fog===!0&&pt.fog!==ke||pt.numClippingPlanes!==void 0&&(pt.numClippingPlanes!==_e.numPlanes||pt.numIntersection!==_e.numIntersection)||pt.vertexAlphas!==Tt||pt.vertexTangents!==kt||pt.morphTargets!==ft||pt.morphNormals!==Nt||pt.morphColors!==an||pt.morphTargetsCount!==Ln||pt.numLightProbeGrids!==vt(w.state.lightProbeGridArray)?$t=!0:(pt.outputColorSpace!==Xe||pt.toneMapping!==Qt)&&(zs=!0):($t=!0,pt.__version=ae.version);let zn=pt.currentProgram;($t===!0||zs===!0)&&(zn=zs===!0?Yt(ae,K,ce,Xe,Qt):ot(ae,K,ce),W&&ae.isNodeMaterial&&W.onUpdateProgram(ae,zn,pt));let Na=!1,Ss=!1,Gs=!1,qt=zn.getUniforms(),Un=pt.uniforms;if(ye.useProgram(zn.program)&&(Na=!0,Ss=!0,Gs=!0),ae.id!==G&&(G=ae.id,Ss=!0),Na||B!==T){ye.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),qt.setValue(D,"projectionMatrix",T.projectionMatrix),qt.setValue(D,"viewMatrix",T.matrixWorldInverse);let Cn=qt.map.cameraPosition;Cn!==void 0&&Cn.setValue(D,gt.setFromMatrixPosition(T.matrixWorld)),Ze.logarithmicDepthBuffer&&qt.setValue(D,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(ae.isMeshPhongMaterial||ae.isMeshToonMaterial||ae.isMeshLambertMaterial||ae.isMeshBasicMaterial||ae.isMeshStandardMaterial||ae.isShaderMaterial)&&qt.setValue(D,"isOrthographic",T.isOrthographicCamera===!0),B!==T&&(B=T,Ss=!0,Gs=!0)}if(pt.needsLights&&($n.state.sunShadowMap.length>0&&qt.setValue(D,"sunShadowMap",$n.state.sunShadowMap,Ve),$n.state.directionalShadowMap.length>0&&qt.setValue(D,"directionalShadowMap",$n.state.directionalShadowMap,Ve),$n.state.spotShadowMap.length>0&&qt.setValue(D,"spotShadowMap",$n.state.spotShadowMap,Ve),$n.state.pointShadowMap.length>0&&qt.setValue(D,"pointShadowMap",$n.state.pointShadowMap,Ve)),ce.isSkinnedMesh){qt.setOptional(D,ce,"bindMatrix"),qt.setOptional(D,ce,"bindMatrixInverse");let hn=ce.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),qt.setValue(D,"boneTexture",hn.boneTexture,Ve))}ce.isBatchedMesh&&(qt.setOptional(D,ce,"batchingTexture"),qt.setValue(D,"batchingTexture",ce._matricesTexture,Ve),qt.setOptional(D,ce,"batchingIdTexture"),qt.setValue(D,"batchingIdTexture",ce._indirectTexture,Ve),qt.setOptional(D,ce,"batchingColorTexture"),ce._colorsTexture!==null&&qt.setValue(D,"batchingColorTexture",ce._colorsTexture,Ve));let Ci=me.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&C.update(ce,me,zn),(Ss||pt.receiveShadow!==ce.receiveShadow)&&(pt.receiveShadow=ce.receiveShadow,qt.setValue(D,"receiveShadow",ce.receiveShadow)),(ae.isMeshStandardMaterial||ae.isMeshLambertMaterial||ae.isMeshPhongMaterial)&&ae.envMap===null&&K.environment!==null&&(Un.envMapIntensity.value=K.environmentIntensity),Un.dfgLUT!==void 0&&(Un.dfgLUT.value=tx()),Ss){if(qt.setValue(D,"toneMappingExposure",I.toneMappingExposure),pt.needsLights&&ii(Un,Gs),ke&&ae.fog===!0&&ve.refreshFogUniforms(Un,ke),ve.refreshMaterialUniforms(Un,ae,De,Ue,w.state.transmissionRenderTarget[T.id]),pt.needsLights&&pt.numLightProbeGrids>0){let hn=v,Cn=0;for(let Vi of w.state.lightProbeGridArray)Vi.texture!==null&&(hn.textures[Cn]=Vi.texture,hn.min[Cn]=Vi.boundingBox.min,hn.max[Cn]=Vi.boundingBox.max,hn.resolution[Cn]=Vi.resolution,hn.intensity[Cn]=Vi.intensity,Cn++);for(let Vi in hn)hn[Vi].length=Cn;Un.probesSH.value=hn.textures,Un.probesMin.value=hn.min,Un.probesMax.value=hn.max,Un.probesResolution.value=hn.resolution,Un.probesIntensity.value=hn.intensity}to.upload(D,jt(pt),Un,Ve)}if(ae.isShaderMaterial&&ae.uniformsNeedUpdate===!0&&(to.upload(D,jt(pt),Un,Ve),ae.uniformsNeedUpdate=!1),ae.isSpriteMaterial&&qt.setValue(D,"center",ce.center),qt.setValue(D,"modelViewMatrix",ce.modelViewMatrix),qt.setValue(D,"normalMatrix",ce.normalMatrix),qt.setValue(D,"modelMatrix",ce.matrixWorld),ae.uniformsGroups!==void 0){let hn=ae.uniformsGroups;for(let Cn=0,Vi=hn.length;Cn<Vi;Cn++){let df=hn[Cn];re.update(df,zn),re.bind(df,zn)}}return zn}function ii(T,K){T.ambientLightColor.needsUpdate=K,T.sunLights.needsUpdate=K,T.sunLightShadows.needsUpdate=K,T.directionalLights.needsUpdate=K,T.directionalLightShadows.needsUpdate=K,T.pointLights.needsUpdate=K,T.pointLightShadows.needsUpdate=K,T.spotLights.needsUpdate=K,T.spotLightShadows.needsUpdate=K,T.rectAreaLights.needsUpdate=K,T.hemisphereLights.needsUpdate=K}function At(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return de},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(T,K,me){let ae=Re.get(T);ae.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,ae.__autoAllocateDepthBuffer===!1&&(ae.__useRenderToTexture=!1),Re.get(T.texture).__webglTexture=K,Re.get(T.depthTexture).__webglTexture=ae.__autoAllocateDepthBuffer?void 0:me,ae.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,K){let me=Re.get(T);me.__webglFramebuffer=K,me.__useDefaultFramebuffer=K===void 0},this.setRenderTarget=function(T,K=0,me=0){Z=T,de=K,L=me;let ae=null,ce=!1,ke=!1;if(T){let Xe=Re.get(T);if(Xe.__useDefaultFramebuffer!==void 0){ye.bindFramebuffer(D.FRAMEBUFFER,Xe.__webglFramebuffer),z.copy(T.viewport),j.copy(T.scissor),ue=T.scissorTest,ye.viewport(z),ye.scissor(j),ye.setScissorTest(ue),G=-1;return}else if(Xe.__webglFramebuffer===void 0)Ve.setupRenderTarget(T);else if(Xe.__hasExternalTextures)Ve.rebindTextures(T,Re.get(T.texture).__webglTexture,Re.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Tt=T.depthTexture;if(Xe.__boundDepthTexture!==Tt){if(Tt!==null&&Re.has(Tt)&&(T.width!==Tt.image.width||T.height!==Tt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ve.setupDepthRenderbuffer(T)}}let nt=T.texture;(nt.isData3DTexture||nt.isDataArrayTexture||nt.isCompressedArrayTexture)&&(ke=!0);let wt=Re.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(wt[K])?ae=wt[K][me]:ae=wt[K],ce=!0):T.samples>0&&Ve.useMultisampledRTT(T)===!1?ae=Re.get(T).__webglMultisampledFramebuffer:Array.isArray(wt)?ae=wt[me]:ae=wt,z.copy(T.viewport),j.copy(T.scissor),ue=T.scissorTest}else z.copy(qe).multiplyScalar(De).round(),j.copy(dt).multiplyScalar(De).round(),ue=mt;if(me!==0&&(ae=F),ye.bindFramebuffer(D.FRAMEBUFFER,ae)&&ye.drawBuffers(T,ae),ye.viewport(z),ye.scissor(j),ye.setScissorTest(ue),ce){let Xe=Re.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+K,Xe.__webglTexture,me)}else if(ke){let Xe=K;for(let nt=0;nt<T.textures.length;nt++){let wt=Re.get(T.textures[nt]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+nt,wt.__webglTexture,me,Xe)}}else if(T!==null&&me!==0){let Xe=Re.get(T.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Xe.__webglTexture,me)}G=-1};function zt(T){let K=Re.get(T);return(K.__readFormat!==T.format||K.__readType!==T.type)&&(K.__readFormat=T.format,K.__readType=T.type,K.__formatReadable=Ze.textureFormatReadable(T.format),K.__typeReadable=Ze.textureTypeReadable(T.type)),K}this.readRenderTargetPixels=function(T,K,me,ae,ce,ke,lt,Xe=0){if(!(T&&T.isWebGLRenderTarget)){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let nt=Re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&lt!==void 0&&(nt=nt[lt]),Array.isArray(nt)&&(nt=nt[0]),nt){let wt=ye.getBoundFramebuffer(D.READ_FRAMEBUFFER);ye.bindFramebuffer(D.READ_FRAMEBUFFER,nt);try{let Tt=T.textures[Xe],kt=Tt.format,ft=Tt.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Xe);let Nt=zt(Tt);if(Nt.__formatReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Nt.__typeReadable===!1){Ct("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}K>=0&&K<=T.width-ae&&me>=0&&me<=T.height-ce&&D.readPixels(K,me,ae,ce,te.convert(kt),te.convert(ft),ke)}finally{ye.bindFramebuffer(D.READ_FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(T,K,me,ae,ce,ke,lt,Xe=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let nt=Re.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&lt!==void 0&&(nt=nt[lt]),Array.isArray(nt)&&(nt=nt[0]),nt)if(K>=0&&K<=T.width-ae&&me>=0&&me<=T.height-ce){let wt=ye.getBoundFramebuffer(D.READ_FRAMEBUFFER);ye.bindFramebuffer(D.READ_FRAMEBUFFER,nt);let Tt=T.textures[Xe],kt=Tt.format,ft=Tt.type;T.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+Xe);let Nt=zt(Tt);if(Nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,an),D.bufferData(D.PIXEL_PACK_BUFFER,ke.byteLength,D.STREAM_READ),D.readPixels(K,me,ae,ce,te.convert(kt),te.convert(ft),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),ye.bindFramebuffer(D.READ_FRAMEBUFFER,wt);let Qt=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await kd(D,Qt,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,an),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,ke),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(an),D.deleteSync(Qt),ke}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,K=null,me=0){let ae=Math.pow(2,-me),ce=Math.floor(T.image.width*ae),ke=Math.floor(T.image.height*ae),lt=K!==null?K.x:0,Xe=K!==null?K.y:0;Ve.setTexture2D(T,0),ye.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,me,0,0,lt,Xe,ce,ke),ye.unbindTexture()},this.copyTextureToTexture=function(T,K,me=null,ae=null,ce=0,ke=0){let lt,Xe,nt,wt,Tt,kt,ft,Nt,an,Qt=T.isCompressedTexture?T.mipmaps[ke]:T.image;if(me!==null)lt=me.max.x-me.min.x,Xe=me.max.y-me.min.y,nt=me.isBox3?me.max.z-me.min.z:1,wt=me.min.x,Tt=me.min.y,kt=me.isBox3?me.min.z:0;else{let qt=Math.pow(2,-ce);lt=Math.floor(T.width*qt),Xe=Math.floor(T.height*qt),T.isDataArrayTexture?nt=Qt.depth:T.isData3DTexture?nt=Math.floor(Qt.depth*qt):nt=1,wt=0,Tt=0,kt=0}ae!==null?(ft=ae.x,Nt=ae.y,an=ae.z):(ft=0,Nt=0,an=0);let tn=te.convert(K.format),Ln=te.convert(K.type),pt;K.isData3DTexture?(Ve.setTexture3D(K,0),pt=D.TEXTURE_3D):K.isDataArrayTexture||K.isCompressedArrayTexture?(Ve.setTexture2DArray(K,0),pt=D.TEXTURE_2D_ARRAY):(Ve.setTexture2D(K,0),pt=D.TEXTURE_2D),ye.activeTexture(D.TEXTURE0),ye.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,K.flipY),ye.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),ye.pixelStorei(D.UNPACK_ALIGNMENT,K.unpackAlignment);let $n=ye.getParameter(D.UNPACK_ROW_LENGTH),$t=ye.getParameter(D.UNPACK_IMAGE_HEIGHT),zs=ye.getParameter(D.UNPACK_SKIP_PIXELS),zn=ye.getParameter(D.UNPACK_SKIP_ROWS),Na=ye.getParameter(D.UNPACK_SKIP_IMAGES);ye.pixelStorei(D.UNPACK_ROW_LENGTH,Qt.width),ye.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Qt.height),ye.pixelStorei(D.UNPACK_SKIP_PIXELS,wt),ye.pixelStorei(D.UNPACK_SKIP_ROWS,Tt),ye.pixelStorei(D.UNPACK_SKIP_IMAGES,kt);let Ss=T.isDataArrayTexture||T.isData3DTexture,Gs=K.isDataArrayTexture||K.isData3DTexture;if(T.isDepthTexture){let qt=Re.get(T),Un=Re.get(K),Ci=Re.get(qt.__renderTarget),hn=Re.get(Un.__renderTarget);ye.bindFramebuffer(D.READ_FRAMEBUFFER,Ci.__webglFramebuffer),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let Cn=0;Cn<nt;Cn++)Ss&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(T).__webglTexture,ce,kt+Cn),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Re.get(K).__webglTexture,ke,an+Cn)),D.blitFramebuffer(wt,Tt,wt+lt,Tt+Xe,ft,Nt,ft+lt,Nt+Xe,D.DEPTH_BUFFER_BIT,D.NEAREST);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(ce!==0||T.isRenderTargetTexture||Re.has(T)){let qt=Re.get(T),Un=Re.get(K);ye.bindFramebuffer(D.READ_FRAMEBUFFER,$),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,ee);for(let Ci=0;Ci<nt;Ci++)Ss?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,qt.__webglTexture,ce,kt+Ci):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,qt.__webglTexture,ce),Gs?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Un.__webglTexture,ke,an+Ci):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Un.__webglTexture,ke),ce!==0?D.blitFramebuffer(wt,Tt,wt+lt,Tt+Xe,ft,Nt,ft+lt,Nt+Xe,D.COLOR_BUFFER_BIT,D.NEAREST):Gs?D.copyTexSubImage3D(pt,ke,ft,Nt,an+Ci,wt,Tt,lt,Xe):D.copyTexSubImage2D(pt,ke,ft,Nt,wt,Tt,lt,Xe);ye.bindFramebuffer(D.READ_FRAMEBUFFER,null),ye.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Gs?T.isDataTexture||T.isData3DTexture?D.texSubImage3D(pt,ke,ft,Nt,an,lt,Xe,nt,tn,Ln,Qt.data):K.isCompressedArrayTexture?D.compressedTexSubImage3D(pt,ke,ft,Nt,an,Qt.width,Qt.height,nt,tn,Qt.data):D.texSubImage3D(pt,ke,ft,Nt,an,lt,Xe,nt,tn,Ln,Qt):T.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,ke,ft,Nt,lt,Xe,tn,Ln,Qt.data):T.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,ke,ft,Nt,Qt.width,Qt.height,tn,Qt.data):D.texSubImage2D(D.TEXTURE_2D,ke,ft,Nt,lt,Xe,tn,Ln,Qt);ye.pixelStorei(D.UNPACK_ROW_LENGTH,$n),ye.pixelStorei(D.UNPACK_IMAGE_HEIGHT,$t),ye.pixelStorei(D.UNPACK_SKIP_PIXELS,zs),ye.pixelStorei(D.UNPACK_SKIP_ROWS,zn),ye.pixelStorei(D.UNPACK_SKIP_IMAGES,Na),ke===0&&K.generateMipmaps===!0&&K.mipmapsAutoUpdate===!0&&D.generateMipmap(pt),ye.unbindTexture()},this.initRenderTarget=function(T){Re.get(T).__webglFramebuffer===void 0&&Ve.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ve.setTextureCube(T,0):T.isData3DTexture?Ve.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ve.setTexture2DArray(T,0):Ve.setTexture2D(T,0),ye.unbindTexture()},this.resetState=function(){de=0,L=0,Z=null,ye.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Gt._getUnpackColorSpace()}};var ro={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Bi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},nx=new ir(-1,1,1,-1,0,1),Gu=class extends Et{constructor(){super(),this.setAttribute("position",new et([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new et([0,2,0,0,2,0],2))}},ix=new Gu,oo=class{constructor(e){this._mesh=new Ye(ix,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,nx)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ao=class extends Bi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Jt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=cr.clone(e.uniforms),this.material=new Jt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new oo(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var pa=class extends Bi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Zl=class extends Bi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ql=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new Ae);this._width=n.width,this._height=n.height,t=new bn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Rn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ao(ro),this.copyPass.material.blending=gs,this.timer=new na}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}pa!==void 0&&(o instanceof pa?n=!0:o instanceof Zl&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ae);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ma=class extends Bi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new ze}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var C0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new ze(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = clamp( texture2D( tDiffuse, vUv ), 0.0, 65504.0 ); // clamp to the half float range to prevent NaN, negative and infinite values from propagating

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var co=class i extends Bi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new Ae(e.x,e.y):new Ae(256,256),this.clearColor=new ze(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new bn(r,o,{type:Rn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let g=new bn(r,o,{type:Rn,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+d,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);let c=new bn(r,o,{type:Rn,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+d,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),r=Math.round(r/2),o=Math.round(o/2)}let a=C0;this.highPassUniforms=cr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Jt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new Ae(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1),new O(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=cr.clone(ro.uniforms),this.blendMaterial=new Jt({uniforms:this.copyUniforms,vertexShader:ro.vertexShader,fragmentShader:ro.fragmentShader,premultipliedAlpha:!0,blending:ei,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new ze,this._oldClearAlpha=1,this._basic=new nn,this._fsQuad=new oo(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ae(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,h=a+l;s.push((o*a+(o+1)*l)/h),r.push(h)}return new Jt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ae(.5,.5)},direction:{value:new Ae(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Jt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};co.BlurDirectionX=new Ae(1,0);co.BlurDirectionY=new Ae(0,1);var lo=20261230,xt=()=>{lo|=0,lo=lo+1831565813|0;let i=Math.imul(lo^lo>>>15,1|lo);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},A=(i,e)=>i+(e-i)*xt(),Jl=i=>i[Math.floor(xt()*i.length)],Ei=new O(.5,.4,-.77).normalize(),Wt={t:{value:0},noi:{value:null}};function R0(i=512){let e=(a,l,h)=>{let d=new Float32Array(i*i),g=1,c=0;for(let u=0;u<a;u++){let f=l<<u,m=new Float32Array(f*f),p=h+u*77;for(let _=0;_<f*f;_++)p=Math.imul(p^p>>>13,1274126177)+_*668265263|0,p^=p>>>15,m[_]=(p>>>0)/4294967296;for(let _=0;_<i;_++)for(let y=0;y<i;y++){let M=y*f/i,v=_*f/i,E=M|0,w=v|0,x=M-E,S=v-w;x=x*x*(3-2*x),S=S*S*(3-2*S);let P=(E+1)%f,I=(w+1)%f;d[_*i+y]+=g*((m[w*f+E]*(1-x)+m[w*f+P]*x)*(1-S)+(m[I*f+E]*(1-x)+m[I*f+P]*x)*S)}c+=g,g*=.56}for(let u=0;u<d.length;u++)d[u]/=c;return d},t=e(6,8,11),n=e(4,4,99),s=new Uint8Array(i*i*4),r=a=>Math.max(0,Math.min(255,a*255));for(let a=0;a<i;a++)for(let l=0;l<i;l++){let h=a*i+l,d=t[a*i+(l+1)%i]-t[a*i+(l+i-1)%i],g=t[(a+1)%i*i+l]-t[(a+i-1)%i*i+l];s[h*4]=r((t[h]-.5)*1.7+.5),s[h*4+1]=r(d*5+.5),s[h*4+2]=r(g*5+.5),s[h*4+3]=r((n[h]-.5)*2+.5)}let o=new ds(s,i,i,gi);return o.wrapS=o.wrapT=Wi,o.minFilter=xs,o.magFilter=Nn,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,Wt.noi.value=o,o}var ga=i=>i.toFixed(4),ho=i=>`vec3(${ga(i[0])},${ga(i[1])},${ga(i[2])})`,$l="",sx=null;function I0(i){sx=i,Ei.set(...i.sun).normalize(),$l=`
vec3 kiriIro(vec3 d){float s=max(dot(d,${ho(Ei.toArray())}),0.);vec3 c=mix(${ho(i.k0)},${ho(i.k1)},smoothstep(-.2,.5,s));c=mix(c,${ho(i.k2)},pow(s,6.)*.62);return c+${ho(i.k3??[1,.6,.3])}*pow(s,40.)*.22;}`,Ut.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFW;
#endif`,Ut.fog_vertex=`#ifdef USE_FOG
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vFW=(modelMatrix*q).xyz;}
#endif`,Ut.fog_pars_fragment=`#ifdef USE_FOG
varying vec3 vFW;uniform vec3 fogColor;uniform float fogDensity;${$l}
#endif`,Ut.fog_fragment=`#ifdef USE_FOG
{vec3 e=vFW-cameraPosition;float L=length(e);vec3 d=e/L;float hy=max(vFW.y,0.);float a=1.-exp(-max(L-5.,0.)*(${ga(i.kd[0])}+${ga(i.kd[1])}*exp(-hy*.42)));a=min(a,.93);gl_FragColor.rgb=mix(gl_FragColor.rgb,kiriIro(d),a);}
#endif`}var D0=ho,jl={v:!1};function ct(i){i={...i,loc:jl.v};let e=new it({color:i.c,roughness:i.r??.9,metalness:i.m??0,side:i.side??Si,vertexColors:!!i.vc,envMapIntensity:i.env??1,flatShading:!!i.flat}),t=(n,s)=>(n??s).toFixed(3);return e.onBeforeCompile=n=>{n.uniforms.uN=Wt.noi,n.uniforms.uT=Wt.t,i.loc&&(n.uniforms.uMV=e.userData.mv),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vWN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
{vec4 q=vec4(transformed,1.);vec3 nn=objectNormal;
#ifdef USE_INSTANCING
q=instanceMatrix*q;nn=mat3(instanceMatrix)*nn;
#endif
${i.loc?"vW=q.xyz;vWN=normalize(nn);":"vW=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*nn);"}}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vWN;${i.loc?"uniform mat4 uMV;":""}uniform sampler2D uN;uniform float uT;vec4 gA;vec3 gG;
void tri(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec4 a=texture2D(uN,p.zy),b=texture2D(uN,p.xz),c=texture2D(uN,p.xy);gA=a*w.x+b*w.y+c*w.z;gG=vec3(0.,a.z-.5,a.y-.5)*w.x+vec3(b.y-.5,0.,b.z-.5)*w.y+vec3(c.y-.5,c.z-.5,0.)*w.z;}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec3 wn=normalize(vWN);vec3 p=vW*vec3(${t(i.sx??i.s,.5)},${t(i.sy??i.s,.5)},${t(i.sz??i.s,.5)});tri(p,wn);vec4 A=gA;vec3 G=gG;tri(p*3.7+.31,wn);G+=gG*.6;float h=A.r*.65+gA.r*.35;
diffuseColor.rgb*=mix(${t(i.lo,.55)},${t(i.hi,1.35)},h);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(${i.tint??".8,.86,.7"}),A.a);
float ms=smoothstep(.45,.75,wn.y*.35+A.a*.55+gA.r*.25)*${t(i.moss,0)};diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.035,.06,.018),vec3(.13,.17,.045),gA.r),ms);
${i.ao?`diffuseColor.rgb*=mix(.32,1.,smoothstep(0.,${t(i.ao)},vW.y));`:""}
${i.ue??""}
gG=G;gA=vec4(h,ms,A.a,gA.r);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(gA.x-.5)*${t(i.rv,.35)}+gA.y*.2,.08,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 g=${i.loc?"(uMV*vec4(gG,0.)).xyz":"(viewMatrix*vec4(gG,0.)).xyz"};normal=normalize(normal-${t(i.b,1.1)}*(g-dot(g,normal)*normal));}`)},e.userData.mv={value:new _t},e.customProgramCacheKey=()=>JSON.stringify(i),e}var Ht=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new Go(n);return s.colorSpace=gn,s.anisotropy=4,s};function O0(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Et;l.morphTargetsRelative=a;let h=0;for(let d=0;d<i.length;++d){let g=i[d],c=0,u=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in g.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(g.attributes[f]),c++}if(c!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in g.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(g.morphAttributes[f]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=g.index.count;else if(g.attributes.position!==void 0)f=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,d),h+=f}}if(t){let d=0,g=[];for(let c=0;c<i.length;++c){let u=i[c].index;for(let f=0;f<u.count;++f)g.push(u.getX(f)+d);d+=i[c].attributes.position.count}l.setIndex(g)}for(let d in r){let g=P0(r[d]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,g)}for(let d in o){let g=o[d][0].length;if(g!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let c=0;c<g;++c){let u=[];for(let m=0;m<o[d].length;++m)u.push(o[d][m][c]);let f=P0(u);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(f)}}}return l}function P0(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let d=i[h];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let g=d.isInterleavedBufferAttribute?ti:d.gpuType;if(s===-1&&(s=g),s!==g)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let o=new e(r),a=new fn(o,t,n),l=0;for(let h=0;h<i.length;++h){let d=i[h];if(d.isInterleavedBufferAttribute){let g=l/t;for(let c=0,u=d.count;c<u;c++)for(let f=0;f<t;f++){let m=d.getComponent(c,f);a.setComponent(c+g,f,m)}}else o.set(d.array,l);l+=d.count*t}return s!==void 0&&(a.gpuType=s),a}var rx=new Float64Array(1),Vw=new Int32Array(rx.buffer);var _a=new O;function Ti(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;_a.copy(e),_a[n]=0,_a.normalize();let h=.5*o/(o+a),d=1-_a.angleTo(i)/l;return Math.sign(_a[t])===1?d*h:a/(o+a)+h+h*(1-d)}var ws=class i extends sn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new O,h=new O,d=new O(e,t,n).divideScalar(2).subScalar(r),g=this.attributes.position.array,c=this.attributes.normal.array,u=this.attributes.uv.array,f=g.length/6,m=new O,p=.5/o;for(let _=0,y=0;_<g.length;_+=3,y+=2)switch(l.fromArray(g,_),h.copy(l),h.x-=Math.sign(h.x)*p,h.y-=Math.sign(h.y)*p,h.z-=Math.sign(h.z)*p,h.normalize(),g[_+0]=d.x*Math.sign(l.x)+h.x*r,g[_+1]=d.y*Math.sign(l.y)+h.y*r,g[_+2]=d.z*Math.sign(l.z)+h.z*r,c[_+0]=h.x,c[_+1]=h.y,c[_+2]=h.z,Math.floor(_/f)){case 0:m.set(1,0,0),u[y+0]=Ti(m,h,"z","y",r,n),u[y+1]=1-Ti(m,h,"y","z",r,t);break;case 1:m.set(-1,0,0),u[y+0]=1-Ti(m,h,"z","y",r,n),u[y+1]=1-Ti(m,h,"y","z",r,t);break;case 2:m.set(0,1,0),u[y+0]=1-Ti(m,h,"x","z",r,e),u[y+1]=Ti(m,h,"z","x",r,n);break;case 3:m.set(0,-1,0),u[y+0]=1-Ti(m,h,"x","z",r,e),u[y+1]=1-Ti(m,h,"z","x",r,n);break;case 4:m.set(0,0,1),u[y+0]=1-Ti(m,h,"x","y",r,e),u[y+1]=1-Ti(m,h,"y","x",r,t);break;case 5:m.set(0,0,-1),u[y+0]=Ti(m,h,"x","y",r,e),u[y+1]=1-Ti(m,h,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var ox=i=>{i=i.index?i.toNonIndexed():i;for(let e in i.attributes)["position","normal","uv"].includes(e)||i.deleteAttribute(e);return i},tt=i=>O0(i.map(ox)),be=(i,e,t,n=0,s=0,r=0,o=.02)=>new ws(i,e,t,2,Math.min(o,i/2.1,e/2.1,t/2.1)).translate(n,s,r),Kn=(i,e=28)=>new Js(i.map(t=>new Ae(t[0],t[1])),e),yt=(i,e,t,n=0,s=0,r=0,o={})=>{let a=new Ye(e,t);return a.position.set(n,s,r),a.castShadow=o.c??!0,a.receiveShadow=!0,t.userData.mv&&(a.onBeforeRender=(l,h,d)=>{t.userData.mv.value.multiplyMatrices(d.matrixWorldInverse,a.matrixWorld).elements,t.uniformsNeedUpdate=!0}),i.add(a),a},Fi=()=>ct({c:10130570,s:.55,b:1.5,moss:.75,ao:.7,lo:.45,hi:1.45}),U0=(i,e,t,n,s=0)=>{let r=new yn,o=24,a=l=>n*Math.pow(Math.abs(l)/(i/2),2.4);r.moveTo(-i/2+s,a(i/2));for(let l=0;l<=o;l++){let h=-i/2+s+(i-2*s)*l/o;r.lineTo(h,a(h))}for(let l=o;l>=0;l--){let h=-i/2+i*l/o;r.lineTo(h,a(h)+e)}return r.closePath(),new Fn(r,{depth:t,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:6}).translate(0,0,-t/2)};function ji(i,e){let t=Fi(),n=[],s=4.75,r=2.25;for(let a of[-1,1]){let l=Kn([[.31,0],[.3,.5],[.27,s*.6],[.25,s-.5],[.25,s-.42]],30),h=new _t().makeShear(0,0,-a*.045,0,0,0);l.applyMatrix4(h),n.push(l.translate(a*(r+.1),0,0)),n.push(Kn([[.25,0],[.36,.05],[.38,.14],[.33,.22],[.2,.23]],30).translate(a*(r-.11),s-.44,0)),n.push(be(.34,.2,.2,a*(r-.62),3.98,0,.02),be(.34,.2,.2,a*(r+.42),3.98,0,.02))}n.push(be(6.3,.42,.3,0,3.7,0,.03),be(.42,.52,.24,0,4.15,0,.02),U0(6.5,.3,.46,.24,.12).translate(0,4.52,0),U0(7,.3,.62,.27,.16).translate(0,4.8,0)),yt(i,tt(n),t,0,0,e);let o=ct({c:6051406,s:.8,b:2,moss:.6,ao:.6});return yt(i,tt([-1,1].flatMap(a=>[be(.86,.95,.86,a*(r+.12),.42,0,.05),be(1.15,.16,1.15,a*(r+.12),.06,0,.05)])),o,0,0,e),[-1,1].map(a=>[a*(r+.12),e,.62])}function xa(i,e,t){let n=new sn(.72,5.1,.5,1,1,1).translate(0,2.55,0),s=n.attributes.position;for(let l=0;l<s.count;l++)s.getY(l)>4&&(s.setX(l,s.getX(l)*.84),s.setZ(l,s.getZ(l)*.84));n.computeVertexNormals(),yt(i,n,Fi(),e,.12,t),yt(i,be(1.5,.35,1.2,0,.1,0,.12),ct({c:5130822,s:.8,b:2,moss:.8}),e,0,t);let r=Ht(256,1800,(l,h,d)=>{l.clearRect(0,0,h,d),l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle";let g=c=>`700 ${c}px "Hiragino Mincho ProN","Yu Mincho",serif`;[["\u5F0F",105,190],["\u5185",105,320],["\u5E61",185,540],["\u982D",185,790],["\u795E",185,1050],["\u793E",185,1320]].forEach(([c,u,f])=>{l.font=g(u),l.fillText(c,h/2,f)})}),o=new it({color:1512207,alphaMap:r,transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}),a=new Ye(new Bt(.64,4.5),o);return a.position.set(e,2.65,t+.243),a.rotation.x=-.0085,i.add(a),[[e,t,.75]]}function ya(i,e,t){let n=[[-1.28,.6],[-.64,.62],[0,.62],[.64,.62],[1.28,.6]],s=[];for(let[f,m]of n){let p=e+xt();for(;p>t;){let _=A(.62,1.35);s.push([f+A(-.012,.012),p-_/2,m-.022,_-.03]),p-=_}}let r=new ws(1,.2,1,2,.035),o=new Zt(r,ct({c:16777215,s:.42,b:1.25,moss:.42,r:.72,rv:.6,lo:.5,hi:1.4,tint:".92,.9,.84"}),s.length),a=new _t,l=new Kt,h=new ze,d=[9275264,8223352,10195588,9076594,7631481,10721932,8748148];s.forEach(([f,m,p,_],y)=>{l.setFromEuler(new xn(A(-.011,.011),A(-.006,.006),A(-.012,.012))),a.compose(new O(f,-.045+A(-.014,.014),m),l,new O(p,1,_)),o.setMatrixAt(y,a),o.setColorAt(y,h.setHex(Jl(d)).multiplyScalar(A(.62,.95)))}),o.receiveShadow=!0,o.frustumCulled=!1,i.add(o);let g=[];for(let f of[-1,1]){let m=e;for(;m>t;){let p=A(1.1,1.9);g.push([f*1.69+A(-.01,.01),m-p/2,p-.03]),m-=p}}let c=new Zt(new ws(.17,.3,1,2,.03),ct({c:9077882,s:.6,b:1.5,moss:.9}),g.length);g.forEach(([f,m,p],_)=>{l.setFromEuler(new xn(A(-.01,.01),0,A(-.03,.03))),c.setMatrixAt(_,a.compose(new O(f,-.06+A(-.01,.02),m),l,new O(1,1,p)))}),c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,i.add(c);let u=new Ye(new Bt(3.4,e-t).rotateX(-Math.PI/2),ct({c:3814950,s:1.2,b:2,moss:.9}));u.position.set(0,0,(e+t)/2),u.receiveShadow=!0,i.add(u)}function Wu(i,e){let t=tt([be(.27,.98,.27,0,.42,0,.035),new Mi(.17,.07,4).rotateY(Math.PI/4).translate(0,.94,0)]),n=e.map(a=>[-2.35,a]),s=new Zt(t,Fi(),n.length),r=new _t,o=new Kt;return n.forEach(([a,l],h)=>s.setMatrixAt(h,r.compose(new O(a,0,l),o.setFromEuler(new xn(A(-.03,.03),A(-.2,.2),A(-.04,.04))),new O(1,1,1)))),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,i.add(s),n.map(([a,l])=>[a,l,.25])}function wa(i,e,t,n=1,s=!0){let r=Fi(),o=[],a=[];if(n>.8){for(let u=0;u<2;u++){let f=1.02-u*.16,m=11-u;for(let p=0;p<m;p++){let _=p/m*6.283+u*.3,y=Math.max(Math.abs(Math.cos(_)),Math.abs(Math.sin(_))),M=new ws(A(.5,.66),.44,.42,3,.13);M.rotateY(-_+Math.PI/2),a.push(M.translate(Math.cos(_)/y*f*.78,.2+u*.38,Math.sin(_)/y*f*.78))}}a.push(be(1.35,.78,1.35,0,.4,0,.06))}let l=n>.8?.8:0;o.push(be(1.22,.22,1.22,0,.1,0,.04),be(.98,.24,.98,0,.32,0,.04),Kn([[.5,.42],[.47,.5],[.38,.6],[.33,.66],[.32,1.1],[.31,1.62],[.36,1.66],[.33,1.72],[.33,1.78]]),Kn([[.3,1.76],[.5,1.9],[.56,1.98],[.56,2.1],[.4,2.12]],6));for(let u of[0,1,2,3])o.push(be(.1,.52,.1,(u&1?1:-1)*.235,2.36,(u&2?1:-1)*.235,.015));o.push(be(.56,.1,.56,0,2.14,0,.015),be(.56,.1,.56,0,2.6,0,.015));let h=Kn([[.3,2.62],[.78,2.68],[.86,2.76],[.84,2.84],[.55,2.95],[.34,3.1],[.24,3.22],[0,3.24]],36),d=h.attributes.position;for(let u=0;u<d.count;u++){let f=Math.atan2(d.getZ(u),d.getX(u)),m=Math.hypot(d.getX(u),d.getZ(u)),p=Math.pow(Math.abs(Math.cos(f*3)),6);if(m>.5){d.setY(u,d.getY(u)+p*.12*(m-.5)/.36);let _=1+p*.1;d.setX(u,d.getX(u)*_),d.setZ(u,d.getZ(u)*_)}}h.computeVertexNormals(),o.push(h,Kn([[0,3.2],[.2,3.22],[.26,3.3],[.16,3.38],[.2,3.46],[.22,3.56],[.16,3.68],[.06,3.77],[0,3.84]]));let g=new It;yt(g,tt(o),r,0,l,0),a.length&&yt(g,tt(a),ct({c:8023904,s:.9,b:2.2,moss:.9,ao:.5}));let c=new Ye(new sn(.4,.4,.4),new nn({color:new ze(.12,.07,.04)}));if(c.position.y=l+2.36,g.add(c),g.userData.hi=c.material,s&&n>.8){let u=Ht(128,256,(m,p,_)=>{m.fillStyle="#fff",m.textAlign="center",m.textBaseline="middle",m.font='700 104px "Hiragino Mincho ProN","Yu Mincho",serif',m.fillText("\u732E",p/2,66),m.fillText("\u71C8",p/2,186)}),f=new Ye(new at(.327,.332,.8,20,1,!0,-.42,.84),new it({color:1840914,alphaMap:u,transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));f.position.y=l+1.15,g.add(f)}return g.scale.setScalar(n),g.position.set(e,0,t),i.add(g),Object.assign([e,t,n>.8?1.05:.45],{hi:c.material,y:(l+2.36)*n})}function N0(i,e){let t=[],n=[];for(let s of[-1,1]){t.push(be(.5,2.75,.42,s*1.95,1.37,0,.05));for(let r=0;r<23;r++){let o=r%4==3?1.72:1.16;t.push(be(.26,o,.24,s*(2.6+r*.52),.42+o/2,0,.03))}t.push(be(12.2,.2,.34,s*8.35,.46,0,.03));for(let r=0;r<18;r++)n.push(be(A(.62,.76),.42,.5,s*(2.6+r*.7),.16,A(-.03,.03),.12))}yt(i,tt(t),Fi(),0,0,e),yt(i,tt(n),ct({c:8023904,s:.9,b:2.2,moss:.9}),0,0,e)}function uo(i,e){let t=ct({c:4860956,sx:2.2,sy:.35,sz:2.2,b:1.3,lo:.5,hi:1.5,tint:".8,.7,.7"}),n=ct({c:2824722,sx:2,sy:.4,sz:2,b:1,lo:.5,hi:1.4,tint:".8,.8,.9"}),s=ct({c:6186094,s:.7,b:.9,r:.5,rv:.5,lo:.6,hi:1.4,moss:.12,tint:".9,.95,1.05"}),r=Fi(),o=[],a=[],l=[];l.push(be(12.6,.5,9,0,.25,-.3,.04));for(let w=0;w<4;w++)l.push(be(4.6-0*w,.2,.5,0,.1+w*.2-0,5.4-w*.42,.03));o.push(be(11.4,.16,8,0,.86,-.3,.02));for(let w=0;w<8;w++){let x=-5.1+w*10.2/7;o.push(be(.26,3.3,.26,x,2.45,3,.03))}for(let w of[1.75,2.75,3.95])o.push(be(10.4,.16,.14,0,w,3.04,.02));o.push(be(10.8,.3,.3,0,4.1,3.05,.03)),a.push(be(10.2,3.2,.1,0,2.5,2.86,.01));for(let w=0;w<64;w++){let x=-5+w*10/63;Math.abs(x)>1.5&&o.push(be(.06,2.1,.06,x,2.85,2.95,.01))}for(let w of[-1,1]){o.push(be(1.36,2.7,.09,w*.7,2.3,2.98,.01));for(let x=0;x<4;x++)for(let S=0;S<5;S++)a.push(be(.26,.42,.05,w*.7-.48+x*.32,1.2+S*.5,3.03,.01))}a.push(be(9.6,3.3,.1,0,2.5,-3.4,.01),be(.1,3.3,6.2,-5.1,2.5,-.3,.01),be(.1,3.3,6.2,5.1,2.5,-.3,.01));for(let w=0;w<54;w++)o.push(be(.09,.1,1.9,-6.4+w*12.8/53,4.42,3.9,.01));yt(i,tt(o),t,0,0,e),yt(i,tt(a),n,0,0,e),yt(i,tt(l),r,0,0,e),yt(i,tt([-1,1].map(w=>new at(.075,.075,4.1,12).translate(w*2.6,2.5,4.7))),ct({c:7223856,s:1,b:.4,r:.5}),0,0,e);let h=w=>w<.62?4.75+w*.35:4.97+(w-.62)/.38*1.85,d=(w,x)=>7.75-3.15*(1-Math.pow(1-w,1.55))-0+.3*Math.pow(Math.abs(x),5)*Math.max(0,(w-.55)/.45),g=w=>.15+w*5.05,c=(w,x,S)=>[h(w)*x,d(w,x),S*g(w)-.3],u=22,f=40,m=[];for(let w of[1,-1]){let x=[],S=[];for(let I=0;I<=u;I++)for(let N=0;N<=f;N++)x.push(...c(I/u,N/f*2-1,w));for(let I=0;I<u;I++)for(let N=0;N<f;N++){let W=I*(f+1)+N,F=W+1,$=W+f+1,ee=$+1;w>0?S.push(W,$,F,F,$,ee):S.push(W,F,$,F,ee,$)}let P=new Et;P.setAttribute("position",new et(x,3)),P.setAttribute("uv",new et(new Float32Array(x.length/3*2),2)),P.setIndex(S),P.computeVertexNormals(),m.push(P)}let p=49;for(let w=0;w<p;w++){let x=-6.72+w*13.44/(p-1),S=[];for(let P=0;P<=16;P++){let I=P/16*1.012,N=h(Math.min(1,I));if(Math.abs(x)<=N+.02){let W=c(Math.min(1,I),x/N,1);S.push(new O(x,W[1]+.045,W[2]+(I>1?.08:0)))}}if(S.length>2){m.push(new ln(new rn(S),14,.082,6));let P=S[S.length-1];m.push(new at(.1,.1,.07,12).rotateX(Math.PI/2).translate(P.x,P.y-0,P.z+.03))}}for(let w of[-1,1])for(let x=0;x<21;x++){let S=x/10-1,P=[];for(let I=0;I<=8;I++){let N=.62+I/8*.385,W=Math.min(1,N),F=S*g(1);Math.abs(F)>g(W)+.02||P.push(new O(w*(h(W)+(N>1?.06:0)),d(W,1)-.3*Math.max(0,(W-.55)/.45)*(1-Math.pow(Math.abs(F)/g(W),5))+.05,F-.3))}P.length>2&&m.push(new ln(new rn(P),8,.082,6))}for(let w=1;w<20;w++){let x=w/20,S=h(x),P=[];for(let I=0;I<=12;I++){let N=c(x,I/6-1,1);P.push(new O(N[0],N[1]+.012,N[2]))}m.push(new ln(new rn(P),24,.022,4))}for(let w=0;w<5;w++)m.push(be(9.7-.1*w,.12,.52-.05*w,0,7.8+w*.125,-.3,.03));m.push(new at(.15,.15,9.8,14).rotateZ(Math.PI/2).translate(0,8.46,-.3));let _=(w,x,S,P)=>m.push(be(.3*P,.72*P,.62*P,w,x,S,.1),new Mi(.12*P,.42*P,8).translate(w,x+.5*P,S));for(let w of[-1,1])_(w*4.95,8.15,-.3,1.1);for(let w of[-1,1]){let x=[],S=[];for(let N=0;N<=8;N++){let W=N/8*.6,F=c(W,w*.965,1);x.push(new O(F[0],F[1]+.13,F[2]))}for(let N=0;N<=8;N++){let W=.6+N/8*.4,F=c(W,w*.99,1);S.push(new O(F[0],F[1]+.12,F[2]))}for(let N of[x,S])m.push(new ln(new rn(N),16,.17,8));_(x[8].x,x[8].y+.1,x[8].z+.12,.7),_(S[8].x,S[8].y+.12,S[8].z,.6);let P=[c(0,w,1),c(.6,w,1),c(.6,w,-1),c(0,w,-1)],I=[c(.62,w,1),c(1,w,1),c(1,w,-1),c(.62,w,-1)];{let W=[],F=[];for(let ee=0;ee<=8;ee++)for(let de=0;de<=16;de++){let L=.62+ee/8*.38,Z=de/16*2-1;W.push(w*h(L),d(L,1)-.3*Math.max(0,(L-.55)/.45)*(1-Math.pow(Math.abs(Z),5)),Z*g(L)-.3)}for(let ee=0;ee<8;ee++)for(let de=0;de<16;de++){let L=ee*17+de,Z=L+1,G=L+16+1,B=G+1;w>0?F.push(L,Z,G,Z,B,G):F.push(L,G,Z,Z,G,B)}let $=new Et;$.setAttribute("position",new et(W,3)),$.setAttribute("uv",new et(new Float32Array(W.length/3*2),2)),$.setIndex(F),$.computeVertexNormals(),m.push($)}for(let N of[P]){let W=new Et,F=w>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];W.setAttribute("position",new et(F.flatMap($=>N[$]),3)),W.setAttribute("uv",new et(new Float32Array(12),2)),W.computeVertexNormals(),m.push(W)}}s.side=Mt,yt(i,tt(m),s,0,0,e);let y=[],M=new rn([-1.7,-.9,0,.9,1.7].map((w,x)=>new O(w,3.72-(x%2?.1:0)-(x==2?.12:0),3.2)));yt(i,new ln(M,30,.055,8),new it({color:13214554,roughness:.9}),0,0,e);for(let w=0;w<4;w++){let x=-1.2+w*.8;for(let S=0;S<3;S++)y.push(be(.13,.17,.01,x+(S%2?.05:-.03),3.5-S*.15,3.22+S*.01,.002))}yt(i,tt(y),new it({color:16052454,roughness:.8,emissive:2234898}),0,0,e),yt(i,tt([be(1.1,.5,.6,0,1.2,4.1,.03),...[0,1,2,3,4].map(w=>be(.08,.08,.62,-.4+w*.2,1.47,4.1,.01))]),ct({c:10117682,sx:1.2,sy:.3,sz:1.2,b:.6,lo:.8,hi:1.2}),0,0,e);let v=new Ye(new Bt(9.8,1.5),new nn({color:new ze(1.15,.5,.17)}));v.position.set(0,3.02,e+2.915),i.add(v);let E=new Ye(new Bt(2.9,3),n);E.position.set(0,2.3,e+2.93),i.add(E)}var Hu=(i,e)=>{let t=i.onBeforeCompile;return i.onBeforeCompile=(n,s)=>{t&&t(n,s),n.uniforms.uT=Wt.t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 o_=vec3(0.);
#ifdef USE_INSTANCING
o_=instanceMatrix[3].xyz;
#endif
float w=sin(uT*1.6+o_.x*.7+o_.z*.5)+.5*sin(uT*3.7+o_.x*2.1+position.x*3.);${e}}`)},i},B0="vec2 jq=mat2(.8,.6,-.6,.8)*vW.xz;vec4 j=vec4(0.);{vec2 P=jq*13.+(gA.rg-.5)*.6,ip=floor(P),fp=fract(P);float md=9.;vec2 mv_=vec2(0.),id=vec2(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(x,y),h=fract(sin(vec2(dot(ip+o,vec2(127.1,311.7)),dot(ip+o,vec2(269.5,183.3))))*43758.5);vec2 e=o+h*.8-fp;float k=dot(e,e);if(k<md){md=k;mv_=e;id=h;}}float fa=smoothstep(26.,9.,distance(vW,cameraPosition));j=vec4(mix(.5,(.25+id.x*.75)*(1.-smoothstep(.12,.5,md)*.75),fa),.5+mv_.x*.42*fa,.5+mv_.y*.42*fa,1.);j.yz=vec2(.5)-(j.yz-vec2(.5));}vec3 ja=mix(vec3(.045,.042,.04),vec3(.40,.37,.33),j.r)*(.8+.5*gA.r);",fo=B0.replace("jq*13.","jq*27.").replace("smoothstep(26.,9.,","smoothstep(17.,5.,"),Sn,Tn=i=>{Sn=i},F0=(i,e)=>{let t=Math.max(0,Math.abs(i)-2.4);return Math.min(1,t/7)*(.28+.32*Math.sin(i*.31+e*.17)+.22*Math.sin(e*.41-i*.2))*(e<-66?Math.max(0,1-(-66-e)/4):1)+Math.max(0,Math.abs(i)-15)*.13-.02};function k0(i){let e=new Bt(90,160,180,230).rotateX(-Math.PI/2).translate(0,0,-40),t=e.attributes.position;for(let s=0;s<t.count;s++)t.setY(s,Sn(t.getX(s),t.getZ(s)));e.computeVertexNormals();let n=new Ye(e,ct({c:16777215,s:.21,b:1.8,r:.97,lo:.75,hi:1.2,tint:"1.,1.,1.",ue:`{float q=smoothstep(.36,.6,A.a+.25*(gA.r-.5));vec3 ha=mix(vec3(.13,.066,.026),vec3(.29,.155,.065),gA.r);vec3 ku=mix(vec3(.028,.05,.014),vec3(.10,.145,.035),gA.r);vec3 e=mix(ha,ku,q);float gr=smoothstep(-65.,-69.,vW.z)*smoothstep(15.5,13.5,abs(vW.x)+gA.r)*smoothstep(-101.,-99.,vW.z);${B0}e=mix(e,ja,gr);G+=vec3(j.y-.5,0.,j.z-.5)*gr*2.;diffuseColor.rgb=e*mix(.55,1.,smoothstep(1.7,2.5,abs(vW.x)));}`}));n.receiveShadow=!0,i.add(n)}function es(i,e,t={}){let n=t.z0??27,s=t.z1??-68,r=t.ok,o=[];for(let p=0;p<7;p++){let _=p*2.4,y=A(.18,.42),M=.018,v=A(.05,.16),E=Math.cos(_),w=Math.sin(_),x=A(.01,.09),S=Math.cos(_*1.7)*x,P=Math.sin(_*1.7)*x,I=[[S-w*M,0,P+E*M],[S+w*M,0,P-E*M],[S-w*M*.7+E*v*.4,y*.6,P+E*M*.7+w*v*.4],[S+w*M*.7+E*v*.4,y*.6,P-E*M*.7+w*v*.4],[S+E*v,y,P+w*v]],N=new Et,W=[0,1,2,2,1,3,2,3,4].flatMap(F=>I[F]);N.setAttribute("position",new et(W,3)),N.setAttribute("normal",new et(W.map((F,$)=>$%3==1?1:0),3)),N.setAttribute("uv",new et(W.flatMap((F,$)=>$%3==1?[0,F/.42]:[]),2)),o.push(N)}let a=Hu(new it({color:16777215,roughness:.85,side:Mt,envMapIntensity:.8}),"transformed.xz+=w*.07*position.y*position.y*6.;"),l=a.onBeforeCompile;a.onBeforeCompile=(p,_)=>{l(p,_),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=position.y/.4;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(.2,1.12,clamp(vH,0.,1.));`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);`)};let h=new Zt(tt(o),a,e),d=new _t,g=new Kt,c=new ze,u=new O(0,1,0),f=0,m=0;for(;f<e&&m++<e*9;){let p=A(n,s),_=xt()<.5?-1:1,y=_*(1.86+Math.pow(xt(),1.7)*13);if(Math.sin(y*.7+p*.23)+Math.sin(p*.61-y*.4)+(Math.abs(y)<2.5?.9:0)<A(-.5,.9)||r&&!r(y,p))continue;let v=A(.6,1.35)*(t.s??(Math.abs(y)<2.2?.62:1));h.setMatrixAt(f,d.compose(new O(y,Sn(y,p)-.01,p),g.setFromAxisAngle(u,xt()*6.3),new O(v,v,v))),h.setColorAt(f,c.setHSL(A(.19,.28),A(.45,.65),A(.12,.23))),f++}h.count=f,h.receiveShadow=!0,h.frustumCulled=!1,i.add(h)}function po(i,e,t={}){let n=[];for(let u=0;u<5;u++){let f=u/5*6.283,m=new Ki(.0135,5).scale(1,1.4,1).translate(0,.017,0).rotateZ(f).rotateX(-1.1);n.push(m.translate(0,.19,0))}{let u=new Bt(.006,.19).translate(0,.095,0);n.push(u)}let s=Hu(new it({color:16777215,roughness:.6,side:Mt,emissive:2756642}),"transformed.xz+=w*.012;"),r=new Zt(tt(n),s,e),o=new _t,a=new Kt,l=new ze,h=new O(0,1,0),d=t.K??[];if(!t.K)for(let u=0;u<34;u++)d.push([(xt()<.62?-1:1)*A(2.5,7),A(13,-60)]);let g=t.w??1.3,c=t.mn??1.9;for(let u=0;u<e;u++){let f=Jl(d),m=f[0]+(xt()+xt()-1)*g,p=f[1]+(xt()+xt()-1)*1.6,_=A(.8,1.7)*(t.s??1);r.setMatrixAt(u,o.compose(new O(Math.abs(m)<c?Math.sign(f[0])*(c+.2):m,Sn(m,p)+A(-.05,.1),p),a.setFromAxisAngle(h,xt()*6.3),new O(_,_,_))),r.setColorAt(u,l.setHSL(A(.82,.93),A(.55,.8),A(.6,.78)))}r.frustumCulled=!1,r.receiveShadow=!0,i.add(r)}var vs=(i,e,t)=>{let n=Hu(new it({map:i,color:e,alphaTest:.42,side:Mt,roughness:.8,envMapIntensity:.75}),`transformed+=vec3(w,.4*w,w)*${t};`),s=n.onBeforeCompile;return n.onBeforeCompile=(r,o)=>{s(r,o),r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
{vec3 L=directionalLights[0].direction;float b=pow(max(dot(-normalize(vViewPosition),-L)*-1.,0.),3.);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*b*.10*vec3(1.1,1.2,.5);}
#endif`)},n};function va(i,e,t){let n=[];for(let s=0;s<i;s++){let r=new Bt(t,t);r.rotateZ(xt()*6.3),r.rotateX(A(-1.4,1.4)),r.rotateY(xt()*6.3);let o=xt()*6.283,a=Math.acos(A(-.55,1)),l=e*Math.cbrt(A(.25,1));r.translate(Math.sin(a)*Math.cos(o)*l,Math.cos(a)*l*.62,Math.sin(a)*Math.sin(o)*l);let h=r.attributes.position,d=r.attributes.normal,g=new O;for(let c=0;c<h.count;c++)g.set(h.getX(c),h.getY(c)*1.5+e*.25,h.getZ(c)).normalize(),d.setXYZ(c,g.x,g.y,g.z);n.push(r)}return tt(n)}var V0=()=>ct({c:7034184,sx:1.5,sy:.42,sz:1.5,b:3.2,lo:.28,hi:1.5,moss:.35,ao:.9,tint:".75,.75,.85"}),Xu=(i,e,t,n=12,s=9)=>{let r=new rn(i),o=new ln(r,n,1,s),a=o.attributes.position,l=new O;for(let h=0;h<=n;h++){r.getPointAt(h/n,l);let d=h/n,g=e+(t-e)*Math.pow(d,.8)+(i[0].y<.2&&d<.12?e*.55*Math.pow(1-d/.12,2):0);for(let c=0;c<=s;c++){let u=h*(s+1)+c,f=g*(1+.1*Math.sin(c*2.7+h*.9));a.setXYZ(u,l.x+(a.getX(u)-l.x)*f,l.y+(a.getY(u)-l.y)*f,l.z+(a.getZ(u)-l.z)*f)}}return o.computeVertexNormals(),o};function Ma(i,e,t){let n=Ht(256,256,(c,u)=>{for(let f=0;f<7;f++){let m=A(60,196),p=A(90,216);for(let _=0;_<64;_++){let y=-Math.PI/2+A(-1.75,1.75),M=A(44,86);c.strokeStyle=`hsl(${A(82,122)},${A(26,44)}%,${A(24,56)}%)`,c.lineWidth=A(1.8,3.4),c.beginPath(),c.moveTo(m,p),c.quadraticCurveTo(m+Math.cos(y)*M*.6,p+Math.sin(y)*M*.7,m+Math.cos(y)*M,p+Math.sin(y)*M*.9+5),c.stroke()}}}),s=[],r=[];for(let[c,u,f,m]of e){let p=Sn(c,u)-.15,_=c<0?1:-1,y=[new O(c,p,u)];for(let x=1;x<=5;x++)y.push(new O(c+_*m*Math.pow(x/5,1.5)*f*.3+A(-.3,.3),p+f*x/5,u+A(-.4,.4)));let M=f*.036+A(0,.08);s.push(Xu(y,M,M*.3,16,10));let v=new rn(y),E=9;for(let x=0;x<E;x++){let S=.42+x/E*.57,P=v.getPointAt(S),I=x*2.4+xt(),N=(1.15-S)*f*.5+A(.6,1.4),W=new O(P.x+Math.cos(I)*N,P.y+A(0,.9),P.z+Math.sin(I)*N),F=new O((P.x+W.x)/2,(P.y+W.y)/2+A(-.3,.35),(P.z+W.z)/2);s.push(Xu([P,F,W],M*.33,.035,6,5));for(let $=0;$<4;$++){let ee=$/3,de=A(.8,1.25);r.push([F.x+(W.x-F.x)*ee*1.05+A(-.45,.45),F.y+(W.y-F.y)*ee+A(.12,.45),F.z+(W.z-F.z)*ee*1.05+A(-.45,.45),de*1.15])}}let w=y[5];r.push([w.x,w.y+.3,w.z,1.35],[w.x+.6,w.y-.2,w.z+.4,1.1])}let o=new Ye(tt(s),V0());o.castShadow=o.receiveShadow=!0,i.add(o);let a=new Zt(va(t,.95,.98),vs(n,16777215,".022"),r.length),l=new _t,h=new Kt,d=new ze,g=new O(0,1,0);r.forEach(([c,u,f,m],p)=>{a.setMatrixAt(p,l.compose(new O(c,u,f),h.setFromAxisAngle(g,xt()*6.3),new O(m,m*.8,m))),a.setColorAt(p,d.setHSL(A(.24,.33),A(.2,.36),A(.34,.56)))}),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,i.add(a),a.customDepthMaterial=new er({depthPacking:kl,map:n,alphaTest:.5,side:Mt})}function ai(i,e,t,n=[.18,.3,.2,.4,.3,.55]){let s=Ht(256,256,c=>{for(let u=0;u<120;u++){let f=xt()*6.3,m=Math.sqrt(xt())*100,p=128+Math.cos(f)*m,_=128+Math.sin(f)*m;c.save(),c.translate(p,_),c.rotate(xt()*6.3),c.fillStyle=`hsl(${A(72,112)},${A(30,48)}%,${A(24,58)}%)`,c.beginPath(),c.ellipse(0,0,A(12,18),A(5,8),0,0,6.3),c.fill(),c.restore()}}),r=[],o=[];for(let[c,u,f,m,p]of e){let _=Sn(c,u);p||o.push(Xu([new O(c,_-.2,u),new O(c+A(-.3,.3),_+f*.4,u),new O(c+A(-.5,.5),_+f*.75,u)],.3,.12,6,7));let y=Math.round(m*m*(p?5:4.4));for(let M=0;M<y;M++){let v=xt()*6.3,E=Math.sqrt(xt());r.push([c+Math.cos(v)*E*m,_+(p?.2:f*.36)+f*(p?.9:.64)*xt()*(1-E*E*.55),u+Math.sin(v)*E*m,A(.75,1.25)*(p?.62:1.25)])}}if(o.length){let c=new Ye(tt(o),V0());c.castShadow=!0,i.add(c)}let a=new Zt(va(t,.95,.92),vs(s,16777215,".018"),r.length),l=new _t,h=new Kt,d=new ze,g=new O(0,1,0);r.forEach(([c,u,f,m],p)=>{a.setMatrixAt(p,l.compose(new O(c,u,f),h.setFromAxisAngle(g,xt()*6.3),new O(m,m,m))),a.setColorAt(p,d.setHSL(A(n[0],n[1]),A(n[2],n[3]),A(n[4],n[5])))}),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,i.add(a),a.customDepthMaterial=new er({depthPacking:kl,map:s,alphaTest:.5,side:Mt})}function ts(i,e){let t=new Bt(e.w,e.d,e.nw??120,e.nd??200).rotateX(-Math.PI/2).translate(e.x??0,0,e.z),n=t.attributes.position;for(let r=0;r<n.count;r++)n.setY(r,Sn(n.getX(r),n.getZ(r)));t.computeVertexNormals();let s=new Ye(t,ct({c:16777215,s:.21,b:1.8,r:.95,lo:.75,hi:1.2,tint:"1.,1.,1.",ue:e.ue}));return s.receiveShadow=!0,i.add(s),s}var L0="/nishio-rittai/c0-5JGWTLLC.webp";var z0="/nishio-rittai/c1-MTP3LTIJ.webp";var G0="/nishio-rittai/c2-IE7QNWHP.webp";var W0="/nishio-rittai/c3-XQ26X6OV.webp";var X0="/nishio-rittai/c5-KOLS7BW6.webp";function fx(i){let e=ct({c:7620908,sx:3,sy:.6,sz:3,b:1,lo:.55,hi:1.45,tint:".9,.8,.7"}),t=ct({c:5519402,sx:4,sy:9,sz:4,b:1.2,lo:.45,hi:1.5}),n=Fi(),s=(f,m,p,_,y,M)=>new sn(f,m,p).translate(_,y,M),r=[],o=[],a=[],l=[];r.push(s(3.9,.14,3.4,0,.95,0));for(let f of[-1.75,-.6,.6,1.75])for(let m of[-1.5,1.5])r.push(s(.17,.95,.17,f,.47,m));for(let f=0;f<4;f++)r.push(s(1.25,.07,.24,0,.2+f*.2,2.35-f*.2));for(let f of[-1,1])r.push(s(.08,1.05,.12,f*.64,.5,2.05).applyMatrix4(new _t));for(let f of[-1.05,1.05])for(let m of[-1.1,.9])r.push(new at(.11,.11,2.3,12).translate(f,2.15,m));for(let f of[-1,1])r.push(s(.14,2.25,.14,f*1.15,2.1,1.62));for(let f=0;f<11;f++)o.push(s(.17,1.95,.06,-.9+f*.18,2,.88));o.push(s(.06,1.95,2,-1.02,2,-.1),s(.06,1.95,2,1.02,2,-.1),s(2,1.95,.06,0,2,-1.08)),r.push(s(2.5,.16,.16,0,3.2,.95),s(2.7,.14,.14,0,3.05,1.62),s(2.3,.1,.12,0,1.35,.93));for(let f=0;f<9;f++)r.push(s(.5,.1,.1,0,3.3,1-f*0).scale(.2,1,1).translate(-1.1+f*.275,0,.15));let h=f=>4.75-1.42*Math.pow(Math.abs(f)/1.75,.82)+.16*Math.pow(Math.abs(f)/1.75,5),d=new yn,g=30;d.moveTo(-1.75,h(1.75)-.2);for(let f=0;f<=g;f++){let m=-1.75+3.5*f/g;d.lineTo(m,h(m))}for(let f=g;f>=0;f--){let m=-1.75+3.5*f/g;d.lineTo(m,h(m)-.2-.02)}a.push(new Fn(d,{depth:3.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}).translate(0,0,-1.75));{let f=[],m=[];for(let v=0;v<2;v++)for(let E=0;E<=12;E++)for(let w=0;w<=16;w++){let x=E/12,S=w/16*2-1;f.push(S*(1.75+.18*x),3.72-.62*Math.pow(x,.8)+.1*S*S*S*S*x-v*.16,1.1+x*1.35)}let y=221;for(let v=0;v<12;v++)for(let E=0;E<16;E++){let w=v*17+E,x=w+1,S=w+16+1,P=S+1;m.push(w,S,x,x,S,P,w+y,x+y,S+y,x+y,P+y,S+y)}for(let v=0;v<16;v++){let E=204+v;m.push(E,E+y,E+1,E+1,E+y,E+1+y)}for(let v=0;v<12;v++)for(let E of[0,16]){let w=v*17+E,x=w+16+1;m.push(w,x,w+y,x,x+y,w+y)}let M=new Et;M.setAttribute("position",new et(f,3)),M.setAttribute("uv",new et(new Float32Array(f.length/3*2),2)),M.setIndex(m),M.computeVertexNormals(),t.side=Mt,a.push(M)}let c=new yn;c.moveTo(-1.2,3.35),c.lineTo(0,4.45),c.lineTo(1.2,3.35),o.push(new Fn(c,{depth:.06,bevelEnabled:!1}).translate(0,0,.95)),l.push(s(.3,.2,3.3,0,4.82,-.2),new Mn(.17,12,8).translate(0,5.02,1.42),new Mi(.08,.3,8).translate(0,5.25,1.42));let u=(f,m)=>{let p=new Ye(tt(f),m);p.castShadow=p.receiveShadow=!0,i.add(p)};u(r,e),u(o,ct({c:9067578,sx:4,sy:.6,sz:4,b:.8,lo:.6,hi:1.35})),u(a,t),u(l,ct({c:4867134,s:2,b:1})),u([s(4.6,.3,4.4,0,-.12,.2)],n)}var H0={na:"\u5E61\u982D\u795E\u793E",hi:"\u897F\u5C3E\u5E02\u5409\u826F\u753A",ten:{sun:[.5,.4,-.77],k0:[.075,.095,.21],k1:[.15,.145,.32],k2:[.74,.4,.27],kd:[.0062,.021],s0:[.3,.22,.46],s1:[.045,.075,.25],s2:[.95,.46,.3],m0:[.3,.22,.44],m1:[1.7,.85,.5],sc:[1,.66,.36],si:6.2,h0:[.4,.5,.86],h1:[.22,.16,.1],hi:1,env:.95,moya:[.24,.26,.5],mo:1,suji:[1,.62,.34],ha:11110988},tsukuru(i,e){Tn(F0),k0(i),ya(i,29,-78-6.6);let n=[...ji(i,0),...xa(i,3.75,1.7)],s=[];for(let c=-5;c>-46;c-=3.1)s.push(c),s.length%4==1&&s.push(c-.5);n.push(...Wu(i,s));let r=[[-3.55,-78+2.6,1],[3.55,-78+2.6,1],[-3.1,-78-3.4,.62],[3.1,-78-3.4,.62]],o=r.map(c=>wa(i,...c));n.push(...o),N0(i,-78),uo(i,-92);let a=[];for(let c=6;c>-66;c-=5.4)for(let u of[-1,1])a.push([u*A(3.9,5.6),c+A(-1.3,1.3)+(u>0?2.3:0),A(8.6,12),A(.25,1)]);for(let c=0;c<(e?12:20);c++)a.push([(c%2?-1:1)*A(8.5,16),A(12,-66),A(8,12),A(0,.6)]);for(let c=0;c<12;c++)a.push([(c%2?-1:1)*A(3.9,11),13+c*1.35,A(8,11.5),A(.2,.9)]);let l=a.filter(c=>!(Math.abs(c[1]-1.7)<2.2&&c[0]>0));Ma(i,l,e?11:15);for(let[c,u]of l)Math.abs(c)<9&&n.push([c,u,.6]);let h=[];for(let c=0;c<20;c++)h.push([-24+c*2.5+A(-1,1),-101+c%2*-4+A(-1.5,1.5),A(11,15.5),A(3,4.2)]);for(let c=0;c<13;c++)h.push([-24+c*4+A(-1,1),A(29,33),A(9,13),A(3,4)]);for(let c of[-1,1])for(let u=26;u>12;u-=5)h.push([c*A(13,19),u,A(7,11),A(2.6,3.6)]);for(let c of[-1,1])for(let u=-60;u>-96;u-=6)h.push([c*A(15,18.5),u,A(8,11),A(2.4,3.2)]);for(let c=12;c>-66;c-=6.5)for(let u of[-1,1])h.push([u*A(17,23),c+A(-2,2),A(5,9),A(2.4,3.4)]);for(let c=0;c<26;c++)h.push([(xt()<.5?-1:1)*A(5.6,11),A(8,-64),A(.9,1.7),A(.7,1.3),1]);ai(i,h,e?8:11),es(i,e?15e3:3e4),po(i,e?3600:6500);let d=[];for(let[c,u,f]of r.slice(0,2)){let m=new jn(new ze(1,.5,.16),42,15,1.8);m.position.set(c*.86,3.3*f,u+.7),i.add(m),d.push(m)}let g=new jn(new ze(1,.52,.2),60,18,1.7);return g.position.set(0,2.5,-78-8.2),i.add(g),{A:n,TO:o,akari:[...d.map((c,u)=>({l:c,b:15,to:o[u]})),{l:g,b:26}],suji:1,cho:7,owari:-68,ashi:(c,u)=>Math.abs(c)<1.8?.065:Sn(c,u)+.02,seigen(c){c.x=Math.max(-10,Math.min(10,c.x)),c.z=Math.max(-78-7.6,Math.min(14.5,c.z)),Math.abs(c.z- -78)<.65&&Math.abs(c.x)>1.35&&(c.z=-78+(c.z>-78?.65:-.65))},mae:c=>c.z<-78-6.2&&Math.abs(c.x)<1.6,card:[[L0,"\u77F3\u306E \u9CE5\u5C45","\u53C2\u9053\u306E \u5165\u308A\u53E3",[0,1,-3.6],5.6,c=>{ji(c,0),xa(c,3.75,.9)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Saigen Jiro\uFF08CC0\uFF09"],[z0,"\u677E\u4E26\u6728\u306E \u53C2\u9053","\u77F3\u7573\u304C \u307E\u3063\u3059\u3050 \u3064\u3065\u304F",[0,1,-36],7.4,c=>{ya(c,5,-5),Wu(c,[3.4,.6,-2.2,-4.4]),Ma(c,[[-3.5,2.2,7.5,.5],[3.4,3.4,8,.6],[3.6,-1.6,7.2,.7],[-3.7,-3.4,8,.4]],9)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Bariston\uFF08CC BY-SA 4.0\uFF09"],[G0,"\u77F3\u706F\u7C60","\u300C\u732E\u71C8\u300D\u306E \u5B57\u304C \u3042\u308B",[-2.4,1,-71],3.2,c=>{wa(c,0,0,1).hi.color.setRGB(1.25,.66,.24);let f=new jn(16752714,.1,2);f.position.set(0,3.2,1),c.add(f)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Bariston\uFF08CC BY-SA 4.0\uFF09"],[W0,"\u62DD\u6BBF","\u304B\u308F\u3089\u5C4B\u6839\u306E \u5927\u304D\u306A \u5EFA\u7269",[0,1,-81.5],10.5,c=>{uo(c,0)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Saigen Jiro\uFF08CC0\uFF09"],[X0,"\u5883\u5185\u306E \u718A\u91CE\u793E","\u6728\u306E \u76AE\u3067 \u3075\u3044\u305F \u5C4B\u6839",[6.6,1,-83],4.4,c=>{fx(c)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Saigen Jiro\uFF08CC0\uFF09"]]}}};var th=(i,e)=>{let t=new Et;return t.setAttribute("position",new et(i,3)),t.setAttribute("uv",new et(new Float32Array(i.length/3*2),2)),t.setIndex(e),t.computeVertexNormals(),t},Pn=(i,e,t,n)=>{let s=[],r=[];for(let o=0;o<=e;o++)for(let a=0;a<=t;a++)s.push(...i(o/e,a/t*2-1));for(let o=0;o<e;o++)for(let a=0;a<t;a++){let l=o*(t+1)+a,h=l+1,d=l+t+1,g=d+1;n?r.push(l,h,d,h,g,d):r.push(l,d,h,h,d,g)}return th(s,r)},_i=(i,e,t)=>new O(i,e,t),Sa=(i,e,t=6,n=5)=>new ln(new rn(i),t,e,n),mn=()=>({K:[],W:[],D:[],B:[],I:[],A:[]});function Lt(i,e,t=0,n=0,s=0,r=0,o=1){let a=new _t().compose(_i(t,n,s),new Kt().setFromEuler(new xn(0,r,0)),_i(o,o,o));for(let l in e)for(let h of e[l])i[l].push(h.applyMatrix4(a))}var dx=()=>({K:ct({c:7370367,s:.7,b:.9,r:.48,rv:.5,lo:.6,hi:1.4,moss:.08,tint:".9,.95,1.05",side:Mt}),W:ct({c:14275524,s:.5,b:.35,r:.9,lo:.86,hi:1.08,tint:".93,.9,.85",side:Mt}),D:ct({c:4599839,sx:2.4,sy:.35,sz:2.4,b:1.2,lo:.5,hi:1.5,tint:".75,.7,.7"}),B:ct({c:2828069,sx:2.6,sy:.3,sz:2.6,b:1.3,r:.72,rv:.5,lo:.5,hi:1.6,tint:".9,.95,1.1"}),I:ct({c:10720124,s:.75,b:1.9,moss:.35,ao:.5,lo:.5,hi:1.4,tint:".85,.86,.95"}),A:new nn({color:new ze(1.5,.72,.26)})}),ni=(i,e)=>{let t=dx();for(let n in e)e[n].length&&yt(i,tt(e[n]),t[n],0,0,0,{c:n!=="A"})};function mo({li:i,di:e,y1:t,lo:n,d0:s,y0:r,so:o=.25,pit:a=.3,shiro:l=1,ed:h=9}){let d=mn();for(let g=0;g<4;g++){let[c,u,f,m]=g&1?[e,s,i,n]:[i,n,e,s],p=(v,E)=>r+(t-r)*Math.pow(Math.max(0,1-v),1.22)+o*Math.pow(Math.abs(E),7)*v*v,_=(v,E)=>[(c+(u-c)*v)*E,p(v,E),f+(m-f)*v],y=[],M=[];y.push(Pn(_,5,18));for(let v=-Math.floor((u-.05)/a)*a;v<u-.02;v+=a){let E=Math.max(0,(Math.abs(v)-c)/(u-c)+.01);if(E>.95)continue;let w=[];for(let S=0;S<=4;S++){let P=E+(1.01-E)*S/4,I=_(P,v/(c+(u-c)*P));w.push(_i(v,I[1]+.035,I[2]))}y.push(Sa(w,a*.25,5,5));let x=w[4];y.push(new at(a*.3,a*.3,.06,9).rotateX(Math.PI/2).translate(x.x,x.y-.01,x.z+.03))}{let v=[];for(let w=0;w<=6;w++){let x=_(w/6*1.02,.995);v.push(_i(x[0],x[1]+.1,x[2]))}y.push(Sa(v,.13,8,7));let E=v[6];y.push(be(.24,.42,.24,E.x,E.y+.16,E.z,.06))}if(l){M.push(Pn((v,E)=>{let w=_(.12+v*.86,E*.985);return[w[0],w[1]-.17,w[2]]},4,14,1),Pn((v,E)=>{let w=_(.985,E*.985);return[w[0],w[1]-.02-v*.17,w[2]]},1,14));for(let v=-u+.35;v<u-.3;v+=.46){let E=_(.86,v/(c+(u-c)*.86));M.push(new sn(.17,.15,(m-f)*.22).translate(v,E[1]-.25,E[2]))}}else M.push(Pn((v,E)=>{let w=_(v*.99,E*.99);return[w[0],w[1]-.07,w[2]]},3,10,1));for(let v of y)d.K.push(v.rotateY(g*Math.PI/2));for(let v of M)(l?d.W:d.D).push(v.rotateY(g*Math.PI/2))}return d}function is({l:i,d:e,y1:t,y0:n,pit:s=.3,iro:r="W",tsuma:o=.32,mune:a=1,sori:l=1.12,shachi:h=0,ura:d="W",so:g=.06}){let c=mn(),u=(_,y)=>n+(t-n)*Math.pow(Math.max(0,1-_),l)+g*Math.pow(Math.abs(y),6),f=(_,y)=>[i*y,u(_,y),e*_],m=c.K;for(let _ of[0,1]){let y=[],M=[];y.push(Pn(f,5,8)),M.push(Pn((E,w)=>{let x=f(E*.99,w*.99);return[x[0],x[1]-.11,x[2]]},3,4,1),Pn((E,w)=>{let x=f(.99,w*.99);return[x[0],x[1]-E*.12,x[2]]},1,4));let v=Math.round(2*i/s);for(let E=0;E<=v;E++){let w=-i+2*i*E/v,x=E==0||E==v,S=[];for(let P=0;P<=4;P++){let I=f(P/4*1.012,w/i);S.push(_i(w,I[1]+(x?.07:.035),I[2]))}y.push(Sa(S,x?s*.36:s*.25,5,5)),y.push(new at(s*(x?.38:.3),s*(x?.38:.3),.06,9).rotateX(Math.PI/2).translate(w,S[4].y-.01,S[4].z+.03))}for(let E of y)m.push(_?E.rotateY(Math.PI):E);for(let E of M)c[d].push(_?E.rotateY(Math.PI):E)}let p=a;for(let _=0;_<3;_++)m.push(be(i*2-.1*_,.11*p,(.42-.06*_)*p,0,t+.05+_*.1*p,0,.02));m.push(new at(.12*p,.12*p,i*2+.04,10).rotateZ(Math.PI/2).translate(0,t+.38*p,0));for(let _ of[-1,1]){m.push(be(.2*p,.62*p,.5*p,_*(i+.02),t+.2*p,0,.07*p),new at(.13*p,.13*p,.08,12).rotateZ(Math.PI/2).translate(_*(i+.13*p),t+.22*p,0));let y=_*(i-o),M=[],v=12;for(let x=0;x<=v;x++){let S=-1+2*x/v,P=Math.abs(S);M.push([S*e*.93,u(P*.93,.8)-.1])}let E=[],w=[];M.forEach(([x,S])=>E.push(y,S,x,y,Math.min(S,n-.1),x));for(let x=0;x<v;x++){let S=x*2;w.push(S,S+1,S+2,S+1,S+3,S+2)}if(c[r].push(th(E,w)),r=="W"){let x=[];for(let S=0;S<=8;S++){let P=-1+S/4;x.push(_i(_*(i-.05),u(Math.abs(P)*.97,1)-.19,P*e*.97))}c.W.push(Sa(x,.09,14,5))}h&&m.push(px(h).rotateY(_>0?0:Math.PI).translate(_*(i-.35),t+.42*p,0))}return c}function px(i){let e=[_i(.16,.02,0),_i(.06,.22,0),_i(-.1,.46,0),_i(-.1,.74,0),_i(.06,1,0),_i(.2,1.2,0)],t=Sa(e,1,12,8),n=t.attributes.position,s=new rn(e),r=_i();for(let a=0;a<=12;a++){s.getPointAt(a/12,r);let l=.19*Math.pow(1-a/12*.86,1.1);for(let h=0;h<=8;h++){let d=a*9+h;n.setXYZ(d,r.x+(n.getX(d)-r.x)*l,r.y+(n.getY(d)-r.y)*l,r.z+(n.getZ(d)-r.z)*l*.8)}}t.computeVertexNormals();let o=(a,l,h)=>{let d=new yn;return d.moveTo(...a),d.lineTo(...l),d.lineTo(...h),new Fn(d,{depth:.03,bevelEnabled:!1}).translate(0,0,-.015)};return tt([t,o([.1,1.05],[.5,1.35],[.22,1.15]),o([.1,1.05],[.02,1.55],[.24,1.2]),o([.12,1.1],[.34,1.55],[.25,1.18]),o([-.14,.35],[-.42,.62],[-.16,.66]),o([-.1,.7],[-.3,1.02],[-.02,.96])]).scale(i,i,i)}var ba=i=>{let e=mo({li:i.l*.8,di:i.d*.56,y1:i.y0+(i.y1-i.y0)*.44,lo:i.l,d0:i.d,y0:i.y0,so:i.so,pit:i.pit,shiro:i.shiro??1});return Lt(e,is({l:i.l*.8+.1,d:i.d*.58,y1:i.y1,y0:i.y0+(i.y1-i.y0)*.42,pit:i.pit,shachi:i.shachi,tsuma:.42,iro:i.iro??"W",ura:i.shiro===0?"D":"W"})),e};function ns(i,e,t,n,s,r,o=.5,a=2){let l=i[e];l.push(be(t,n,s,0,r+n/2,0,.02));for(let h of[0,1,2,3]){let d=h&1?s:t,g=(h&1?t:s)/2,c=Math.max(1,Math.round(d/o)),u=[];for(let f=0;f<=c;f++)u.push(new sn(.055,n,.05).translate(-d/2+d*f/c,r+n/2,g+.015));for(let f=0;f<=a;f++)u.push(new sn(d+.06,.08,.07).translate(0,r+n*f/a,g+.02));for(let f of u)l.push(f.rotateY(h*Math.PI/2))}}function ci(i,e,t,n,s,r,o=0,a=0,l="D"){let h=[],d=[be(s,r,.05,0,0,.03,.005)],g=Math.round(s/.13);for(let u=0;u<=g;u++)h.push(new sn(.045,r,.06).translate(-s/2+s*u/g,0,.07));h.push(be(s+.14,.09,.13,0,r/2,.06,.01),be(s+.14,.09,.13,0,-r/2,.06,.01));let c=new _t().makeRotationY(o).setPosition(e,t,n);for(let u of h)i[l].push(u.applyMatrix4(c));for(let u of d)i[a?"A":"B"].push(u.applyMatrix4(c))}function eh(i,e,t,n,s=.9,r=.62){let o=i.I;for(let a=0;a<4;a++){let l=a&1?t:e,h=a&1?e:t,d=Math.max(2,Math.round(n/(r*.78)));for(let g=0;g<d;g++){let c=(g+.5)/d,u=s*Math.pow(1-c,1.5),f=l/2+u,m=h/2+u,p=n/d,_=-f;for(;_<f-.05;){let y=Math.min(f-_,A(r*.55,r*1.65));f-_-y<r*.4&&(y=f-_);let M=new ws(y*A(1,1.12),p*A(.98,1.42),.5,2,.15),v=M.attributes.position,E=A(-.22,.22),w=A(-.25,.25);for(let x=0;x<v.count;x++)v.setY(x,v.getY(x)*(1+E*v.getX(x)/y*2)+w*p*v.getX(x)/y),v.setX(x,v.getX(x)*(1+w*.6*v.getY(x)/p));M.computeVertexNormals(),M.rotateZ(A(-.1,.1)).rotateX(-Math.atan(s*1.5*Math.pow(1-c,.5)/n)+A(-.05,.05)).rotateY(A(-.05,.05)).translate(_+y/2,(g+.5)*p+A(-.1,.1)*p,m-.2+A(-.05,.06)),o.push(M.rotateY(a*Math.PI/2)),_+=y}}}o.push(new sn(e+.02,n*.98,t+.02).translate(0,n*.49,0))}function Ea(i,e=1.9){let t=mn();t.W.push(be(i,e-.35,.34,0,.35+(e-.35)/2,0,.01)),t.I.push(be(i+.05,.42,.5,0,.2,0,.03)),Lt(t,is({l:i/2+.08,d:.52,y1:e+.34,y0:e+.04,pit:.26,mune:.62,tsuma:.1}));for(let n=-i/2+1.4;n<i/2-1;n+=2.4)t.B.push(be(.2,.3,.36,n,e*.62,0,.01));return t}function go(i){let e=mn();if(i==3){eh(e,8.7,7.7,2.6,1.1,.7),ns(e,"D",8.5,1.75,7.5,2.6,.5,2),e.W.push(be(8.4,1.15,7.4,0,2.6+2.3,0,.01));for(let n of[-2.1,2.1])for(let s of[0,1])ci(e,s?-n:n,2.6+2.32,(s?-1:1)*3.72,.95,.72,s*Math.PI);for(let n of[-1,1])ci(e,n*4.22,2.6+2.32,0,.95,.72,n*Math.PI/2);Lt(e,mo({li:3.75,di:3.25,y1:2.6+3.95,lo:5.45,d0:4.95,y0:2.6+2.95,so:.34})),ns(e,"D",7.4,1.35,6.4,2.6+3.75,.5,2);for(let n of[0,1])for(let s of[-1.1,1.1])ci(e,s,2.6+4.4,(n?-1:1)*3.2,1,.8,n*Math.PI);Lt(e,mo({li:2.85,di:2.35,y1:2.6+6.15,lo:4.75,d0:4.2,y0:2.6+5.05,so:.34}));{let n=is({l:1.5,d:1.5,y1:1.35,y0:.15,pit:.26,mune:.75,tsuma:.3});Lt(e,n,0,2.6+5.2,2.85,-Math.PI/2)}ns(e,"D",5.5,1.3,4.5,2.6+5.95,.5,2);for(let n of[0,1])for(let s of[-1.4,1.4])ci(e,s,2.6+6.6,(n?-1:1)*2.25,.9,.75,n*Math.PI);Lt(e,ba({l:3.95,d:3.5,y1:2.6+9.55,y0:2.6+7.15,so:.36,shachi:.95}))}else{eh(e,6.3,5.7,2.9,1,.66),ns(e,"B",6.1,2.5,5.5,2.9,.46,4),e.W.push(be(6,.5,5.4,0,2.9+2.7,0,.01)),ci(e,1.5,2.9+1.7,2.76,.7,.7),Lt(e,mo({li:2.35,di:2.05,y1:2.9+4,lo:4.05,d0:3.75,y0:2.9+2.95,so:.3}));{let n=is({l:1.25,d:1.35,y1:1.2,y0:.12,pit:.26,mune:.7,tsuma:.28});Lt(e,n,0,2.9+3.1,2.5,-Math.PI/2)}ns(e,"B",4.6,.85,4,2.9+3.85,.46,2),e.W.push(be(4.55,.9,3.95,0,2.9+5.1,0,.01)),ci(e,.9,2.9+5,2,.8,.6),Lt(e,ba({l:3.4,d:3,y1:2.9+7.6,y0:2.9+5.5,so:.3,shachi:.75}))}return e}function Ta(){let i=mn(),e=i.D;for(let t of[-5,-3.3,-1.62,1.62,3.3,5])for(let n of[-1.5,1.5])e.push(be(.44,3.3,.44,t,1.75,n,.03));for(let t of[-1,1])for(let[n,s]of[[2.45,1.3],[4.15,1.3]]){for(let r of[1.42]){e.push(be(s,2.9,.12,t*n,1.65,r,.01));for(let o=0;o<=4;o++)e.push(be(.05,2.9,.05,t*(n-s/2+s*o/4),1.65,r+.08,.01));for(let o of[.35,1.75,3])e.push(be(s,.13,.08,t*n,o,r+.09,.01))}e.push(be(s,2.9,.1,t*n,1.65,-1.42,.01))}for(let t of[-1,1])e.push(be(.1,2.9,2.7,t*1.66,1.65,0,.01),be(.1,2.95,2.3,t*1.5,1.68,-1.9,.01)),i.D.push(be(.14,2.9,3,t*5.1,1.65,0,.01));e.push(be(11,.5,.5,0,3.52,1.5,.03),be(11,.5,.5,0,3.52,-1.5,.03),be(10.6,.14,3.4,0,3.72,0,.01));for(let t=0;t<9;t++)e.push(be(.16,.2,3.6,-4.8+t*1.2,3.55,0,.01));for(let t of[-1,1])for(let n of[1.74,-1.74])i.I.push(be(.7,.22,.7,t*1.62,.08,n*.86,.05));i.I.push(be(11.4,.2,.8,0,.02,2,.06)),Lt(i,mo({li:4.95,di:1.65,y1:4.55,lo:6.35,d0:2.95,y0:3.78,so:.28})),i.W.push(be(9.8,1.45,3.2,0,5.15,0,.01)),ci(i,0,5.15,1.6,4.6,1.05),ci(i,0,5.15,-1.6,4.6,1.05,Math.PI),Lt(i,ba({l:6.6,d:3.25,y1:7.95,y0:5.85,so:.34,shachi:.95}));for(let t of[-1,1]){let n=t*6.75;{let s=mn();ns(s,"B",2.6,2.3,2.2,.1,.5,3),Lt(i,s,n)}i.W.push(be(2.5,.6,2.1,n,2.7,0,.01)),Lt(i,is({l:1.6,d:1.75,y1:4,y0:3.05,pit:.3,mune:.8}),n)}return i}function nh({w:i=7,d:e=5.4,h:t=2.7,ni:n=0,ak:s=1}={}){let r=mn();r.I.push(be(i+.2,.4,e+.2,0,.16,0,.06)),ns(r,"B",i,t-.3,e,.32,.42,2);let o=[];for(let l=-i/2+1.2;l<i/2-.6;l+=2.1)o.push(l);for(let l of[0,1])o.forEach((h,d)=>ci(r,h,1.55,(l?-1:1)*(e/2+.01),d%2?1.5:.95,d%2?1.5:.75,l*Math.PI,s&&xt()<.6,"B"));for(let l of[-1,1])ci(r,l*(i/2+.01),1.7,A(-.8,.8),1,.8,l*Math.PI/2,s&&xt()<.6,"B");let a=t+.05;if(n){Lt(r,mo({li:i/2-.7,di:e/2-.6,y1:a+.75,lo:i/2+.6,d0:e/2+.65,y0:a,so:.08,shiro:0})),ns(r,"B",i-1.5,2,e-1.3,a+.6,.42,1);for(let l of[0,1])ci(r,0,a+1.65,(l?-1:1)*(e/2-.64),2.6,1,l*Math.PI,s&&xt()<.7,"B");Lt(r,is({l:i/2-.2,d:e/2+.05,y1:a+4.05,y0:a+2.5,iro:"B",ura:"D",tsuma:.55}))}else Lt(r,is({l:i/2+.45,d:e/2+.6,y1:a+1.55,y0:a,iro:"B",ura:"D",tsuma:.46}));return r}function Yu(i,e=1.35){let t=mn();t.I.push(be(i,.3,.55,0,.12,0,.08));let n=Math.round((e-.28)/.062);for(let s=0;s<n;s++){let r=-i/2+s%2*.12;for(;r<i/2-.1;){let o=A(.24,.33);t.K.push(new at(.27,.27,o*.96,5,1,!0,Math.PI*.3,Math.PI*.4).rotateZ(Math.PI/2).rotateX(-Math.PI/2*0).scale(1,.32,1).translate(r+o/2,.3+s*.062-0,-.02+A(-.02,.02))),t.K.push(new sn(o*.96,.04,.4).translate(r+o/2,.3+s*.062,A(-.025,.025))),r+=o}}for(let s=-i/2+.7;s<i/2;s+=1.4)t.D.push(be(.13,e,.48,s,e/2,0,.02));return Lt(t,is({l:i/2+.05,d:.42,y1:e+.26,y0:e+.02,pit:.24,mune:.55,tsuma:.08,iro:"K",ura:"D"})),t}var Y0="/nishio-rittai/s0-WMRO3RIT.webp";var q0="/nishio-rittai/s1-7RESOLOE.webp";var K0="/nishio-rittai/s2-NXAG3SOU.webp";var Z0="/nishio-rittai/s3-DRRDMXPT.webp";var li=-13,ss=-63,qu="\u897F\u5C3E\u5E02\u6B74\u53F2\u516C\u5712\uFF08\u897F\u5C3E\u5E02\u9326\u57CE\u753A\uFF09",yx=()=>{let i=mn();i.I.push(be(8.6,.3,6,0,.12,0,.04)),ns(i,"D",7.6,2.3,4.6,.5,.9,2);for(let e of[-2.7,-1])ci(i,e,1.7,2.32,1.5,1.7,0,1);ci(i,2.3,1.7,2.32,1.6,1.8,0,1),Lt(i,ba({l:5,d:3.7,y1:5.1,y0:2.95,so:.12})),Lt(i,is({l:1.6,d:1.5,y1:1.3,y0:.25,pit:.28,mune:.7}),2.3,2.6,2.6,-Math.PI/2);for(let e of[1.1,3.5])i.D.push(be(.16,2.7,.16,e,1.4,4,.01));return i},Q0={na:"\u897F\u5C3E\u57CE",hi:"\u897F\u5C3E\u5E02\u6B74\u53F2\u516C\u5712",ten:{sun:[-.66,.46,.42],k0:[.24,.36,.56],k1:[.36,.43,.54],k2:[.98,.74,.5],k3:[.6,.45,.28],kd:[.003,.0075],s0:[.5,.6,.76],s1:[.045,.17,.56],s2:[1.05,.72,.46],m0:[.78,.8,.88],m1:[1.6,1.3,1.05],sc:[1,.8,.55],si:6.4,h0:[.5,.62,.92],h1:[.26,.22,.14],hi:1,env:1,moya:[.4,.4,.42],mo:.45,suji:[1,.8,.5],ha:10135628,hg:[.022,.036],ex:.98},tsukuru(i,e){let t=(c,u)=>{let f=Math.hypot((c-1.5)/15,(u-ss+2)/12);return 1.7*Math.max(0,1-Math.pow(f,4))},n=(c,u)=>{let f=Math.max(0,Math.abs(c)-3),m=Math.min(1,f/5)*(.18+.2*Math.sin(c*.31+u*.17)+.12*Math.sin(u*.41-c*.2))+Math.max(0,Math.abs(c)-15)*.12-.02;return Math.abs(u-li)<6&&(m*=Math.min(1,Math.max(0,Math.abs(u-li)-3)/3)),m+(u<-44?t(c,u)*Math.min(1,Math.max(Math.max(0,Math.abs(c)-3)/3,(-54.5-u)/3>0?1:0)):0)};Tn(n),ts(i,{w:96,d:150,z:-42,ue:`{float q=smoothstep(.30,.52,A.a+.25*(gA.r-.5));vec3 ha=mix(vec3(.17,.105,.05),vec3(.34,.23,.12),gA.r);vec3 ku=mix(vec3(.05,.095,.02),vec3(.17,.24,.055),gA.r);vec3 e=mix(ha,ku,q);float mi=2.5+.35*(gA.r-.5)+.5*smoothstep(-2.,-9.,vW.z)*smoothstep(-24.,-17.,vW.z)+3.*smoothstep(-48.,-53.,vW.z);float gr=smoothstep(mi+.25,mi-.1,abs(vW.x))*smoothstep(-55.6,-54.6,vW.z);${fo}e=mix(e,ja*vec3(1.32,1.16,.90)+.05,gr);G+=vec3(j.y-.5,0.,j.z-.5)*gr*1.6;diffuseColor.rgb=e;}`});let s=mn();Lt(s,Ta(),0,0,li),Lt(s,Ea(9,2),-12.3,0,li),Lt(s,Ea(9,2),12.3,0,li),Lt(s,go(3),0,n(0,ss),ss),Lt(s,Ea(10,1.8),-10.6,n(-10,ss)+.4,ss-1),Lt(s,Ea(10,1.8),10.6,n(10,ss)+.4,ss-1);for(let c=-9;c<9;){let u=A(.6,1.2);s.I.push(be(u,A(.5,.8),.6,c+u/2,.2,-55+A(-.08,.08),.12)),c+=u}for(let c of[-1,1])for(let u=12;u>-52;){let f=A(.32,.6);Math.abs(u-li)>3.4&&s.I.push(be(A(.22,.34),.26,f*.94,c*(2.72+(u<-49,0)),.03,u-f/2,.08)),u-=f}ni(i,s);let r=[],o=ct({c:2302239,s:1,b:.5,r:.55,m:.6});for(let c of[-1,1]){let u=c*3.55,f=li+4.4,m=[];for(let y=0;y<3;y++){let M=y*2.094+.5;m.push(new at(.022,.022,1.55,6).rotateZ(.26).rotateY(M).translate(Math.cos(M)*.2,.72,-Math.sin(M)*.2))}m.push(Kn([[.13,1.32],[.31,1.68],[.33,1.72],[.29,1.7],[.1,1.35]],10)),yt(i,tt(m),o,u,0,f);let p=new Ye(Kn([[0,1.62],[.17,1.68],[.22,1.8],[.17,1.98],[.08,2.16],[0,2.34]],14),new nn({color:0}));p.position.set(u,0,f),i.add(p);let _=[u,f,.4];_.hi=p.material,_.y=1.9,_.me=p,r.push(_)}let a=r.map(c=>{let u=new jn(new ze(1,.5,.16),10,12,1.8);return u.position.set(c[0],2.3,c[1]+.2),i.add(u),u}),l=[],h=[...r.map(c=>[c[0],c[1],.4])];for(let c=0;c<22;c++)l.push([-33+c*3.1+A(-1,1),ss-13-c%2*4,A(8,12),A(3,4.4)]);for(let c of[-1,1]){for(let u=20;u>-60;u-=6.2)l.push([c*A(16,24),u+A(-2,2),A(6,10),A(2.6,3.8)]);for(let u=8;u>-48;u-=7.4)if(Math.abs(u-li)>5){let f=c*A(6.4,9.5);l.push([f,u+A(-1.5,1.5),A(4.6,6.6),A(1.9,2.7)]),h.push([f,u,.6])}for(let u=0;u<16;u++){let f=A(7,-50);Math.abs(f-li)>4.5&&l.push([c*A(4,6),f,A(.7,1.2),A(.7,1.1),1])}for(let u=0;u<6;u++)l.push([c*A(5.6,14),ss+A(3,9),A(1.2,2),A(1,1.7),1])}for(let c=0;c<12;c++)l.push([-26+c*4.6,A(24,30),A(8,12),A(3,4)]);ai(i,l,e?8:11);let d=[];for(let c of[-1,1])for(let u of[-24,-37,-49])u>-45&&d.push([c*A(5.6,6.6),u+c*2,A(4.6,5.8),A(.6,1.2)]);Ma(i,d,e?10:14);for(let[c,u]of d)h.push([c,u,.45]);es(i,e?13e3:26e3,{z0:22,z1:-74,ok:(c,u)=>Math.abs(c)>2.95&&Math.abs(u-li)>2.6&&!(u<-49&&u>-55&&Math.abs(c)<6)&&!(Math.abs(c)<6&&u<ss+5.4)});let g=[];for(let c=0;c<22;c++){let u=A(10,-46);Math.abs(u-li)>5&&g.push([(c%2?-1:1)*A(3.5,5.6),u])}return po(i,e?1500:3e3,{K:g,mn:3.1,w:.8}),{A:h,TO:r,akari:a.map((c,u)=>({l:c,b:9,to:r[u]})),suji:0,cho:7,owari:-52,ashi:(c,u)=>Math.abs(u-li)<2&&Math.abs(c)<1.6?.02:Sn(c,u)+.02,seigen(c){c.x=Math.max(-10,Math.min(10,c.x)),c.z=Math.max(-53.8,Math.min(14.5,c.z));let u=c.z-li;Math.abs(u)<2.7&&Math.abs(c.x)>1.15&&(Math.abs(u)>2.2?c.z=li+Math.sign(u)*2.7:c.x=Math.sign(c.x)*1.15)},mae:c=>c.z<-51.5&&Math.abs(c.x)<3,ugoku(c,u){for(let f of r)f.me.scale.set(1+.12*Math.sin(u*11),1+.22*Math.sin(u*9+1)+.1*Math.sin(u*23),1)},card:[[Y0,"\u936E\u77F3\u9580","\u4E8C\u306E\u4E38\u306E \u8868\u9580\u3092 \u5FA9\u5143",[0,1,-5],10,c=>{let u=mn();Lt(u,Ta()),ni(c,u)},qu,"\u540D\u53E4\u5C4B\u592A\u90CE\uFF08CC BY-SA 3.0\uFF09"],[Z0,"\u65E7\u8FD1\u885B\u90B8","\u4EAC\u90FD\u304B\u3089 \u3046\u3064\u3057\u305F \u5EFA\u7269",[-1.6,1,-27],8.6,c=>{let u=mn();Lt(u,yx()),ni(c,u)},qu,"Evelyn-rose\uFF08CC0\uFF09"],[K0,"\u4E8C\u306E\u4E38 \u4E11\u5BC5\u6AD3","\u77F3\u57A3\u306E \u4E0A\u306E \u9ED2\u3044 \u4E8C\u5C64\u306E \u6AD3",[1.6,1,-38],9.6,c=>{let u=mn();Lt(u,go(2),0,-1),ni(c,u)},"\u897F\u5C3E\u57CE\u8DE1\uFF08\u897F\u5C3E\u5E02\u9326\u57CE\u753A\uFF09","Evelyn-rose\uFF08CC0\uFF09"],[q0,"\u672C\u4E38 \u4E11\u5BC5\u6AD3","\u4E09\u5C64\u306E \u6AD3\u3092 \u5FA9\u5143",[0,1,-50],12.5,c=>{let u=mn();Lt(u,go(3),0,-1),ni(c,u)},qu,"\u540D\u53E4\u5C4B\u592A\u90CE\uFF08CC BY-SA 3.0\uFF09"]]}}};var $0="/nishio-rittai/t0-Q35TC2IU.webp";var J0="/nishio-rittai/t1-2JLJSFSY.webp";var j0="/nishio-rittai/t2-VJDWTSSP.webp";var e1="/nishio-rittai/t3-UVT5CVLJ.webp";var t1="/nishio-rittai/t4-FTF6BIMM.webp";var Ku="\u7A32\u8377\u5C71\u8336\u5712\u516C\u5712\uFF08\u897F\u5C3E\u5E02\u4E0A\u753A\uFF09",r1='"Hiragino Mincho ProN","Yu Mincho",serif';function Ex(i){let e=[],t=(r,o)=>{let a=(r-.5)*2.5,l=1+.05*Math.sin(o*9);return[Math.sin(a)*.72*l,Math.max(0,.18+Math.cos(a)*.62)*l,o*.5]};e.push(Pn((r,o)=>t(1-r,o),7,3,1));let n=e[0].attributes.position,s=[];for(let r=0;r<i;r++){let o=xt(),a=A(-1,1),l=t(o,a),h=(o-.5)*2.5,d=new O(Math.sin(h),Math.cos(h)+.25,A(-.3,.3)).normalize(),g=new Bt(.34,.34).rotateZ(xt()*6.3);g.lookAt(new O(d.x+A(-.8,.8),d.y+A(-.5,.8),d.z+A(-.8,.8))),g.translate(l[0]+d.x*.03,l[1]+d.y*.03,l[2]);let c=g.attributes.normal;for(let u=0;u<4;u++)c.setXYZ(u,d.x,d.y,d.z);s.push(g)}return[e[0],tt(s)]}function Zu(i,e,t){let[n,s]=Ex(t),r=[];for(let[f,m,p]of e)for(let _=m-.5;_>p;_--)r.push([f,_]);let o=Ht(256,256,f=>{for(let m=0;m<150;m++){let p=A(16,240),_=A(16,240),y=xt()<.45;f.save(),f.translate(p,_),f.rotate(xt()*6.3),f.scale(.62,.72),f.fillStyle=y?`hsl(${A(76,92)},${A(50,66)}%,${A(46,64)}%)`:`hsl(${A(90,118)},${A(34,50)}%,${A(20,38)}%)`,f.beginPath(),f.moveTo(-26,0),f.quadraticCurveTo(-4,-15,26,0),f.quadraticCurveTo(-4,15,-26,0),f.fill(),f.strokeStyle="#ffffff30",f.lineWidth=1.5,f.beginPath(),f.moveTo(-24,0),f.lineTo(22,0),f.stroke(),f.restore()}}),a=new Zt(n,ct({c:3495196,s:1.6,b:2,ao:.35,side:Mt}),r.length),l=new Zt(s,vs(o,16777215,".006"),r.length),h=new _t,d=new Kt,g=new O(0,1,0),c=new ze,u=[];for(let[f,m,p]of e)for(let[_,y]of[[m,1],[p,-1]])u.push(new Mn(1,14,8,0,6.3,0,1.6).scale(.74,.8,.42).translate(f,Sn(f,_)-.02,_-y*.02));{let f=new Ye(tt(u),a.material);f.castShadow=f.receiveShadow=!0,i.add(f)}r.forEach(([f,m],p)=>{let _=A(.94,1.08);h.compose(new O(f+A(-.03,.03),Sn(f,m)-.03,m),d.setFromAxisAngle(g,xt()<.5?0:Math.PI),new O(_,_,1.03)),a.setMatrixAt(p,h),l.setMatrixAt(p,h),l.setColorAt(p,c.setHSL(A(.2,.27),A(.35,.5),A(.46,.62)))});for(let f of[a,l])f.castShadow=f===a,f.receiveShadow=!0,f.frustumCulled=!1,i.add(f)}var o1=(i,e,t,n,s)=>{let r=new it({color:e,alphaMap:Ht(256,Math.round(256*n/t),(o,a,l)=>{o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle";let h=i.length;o.font=`700 ${Math.min(a*.86,l/h*.9)}px ${r1}`,[...i].forEach((d,g)=>o.fillText(d,a/2,l*(g+.5)/h))}),transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-3});return new Ye(new Bt(t,n),r)};function n1(i,e,t,n=1){let s=new It,r=mn();eh(r,3.3,3.3,1.7,.55,.75);let o=[];[[2.3,.36],[1.95,.34],[1.6,.34],[1.3,.32]].reduce((c,[u,f])=>(o.push(be(u,f,u,0,c+f/2,0,.03)),c+f),1.68);let l=(c=>Kn(c.map(([u,f])=>[u*1.414,f]),4).rotateY(Math.PI/4).toNonIndexed())([[.56,3],[.5,3.12],[.34,3.5],[.33,3.7],[.44,4.02],[.5,4.1],[0,4.1]]);l.computeVertexNormals(),o.push(l,be(1.12,.3,1.12,0,4.26,0,.03));for(let c of[-1,1])for(let u of[-1,1])o.push(be(.14,.66,.14,c*.36,4.74,u*.36,.01));o.push(be(.92,.12,.92,0,5.1,0,.02));let h=Pn((c,u)=>{let f=.3+c*.75;return[f*u,5.72-.5*Math.pow(c,.7)+.2*Math.pow(Math.abs(u),4)*c*c,f]},6,10);for(let c=0;c<4;c++)o.push(h.clone().rotateY(c*Math.PI/2),Pn((u,f)=>{let m=.3+u*.74;return[m*f,5.24+.2*Math.pow(Math.abs(f),4)*u*u-.02,m]},4,10,1).rotateY(c*Math.PI/2),Pn((u,f)=>[1.05*f,5.22+.2*Math.pow(Math.abs(f),4)-u*.12+.02,1.045],1,10).rotateY(c*Math.PI/2));o.push(Kn([[.32,5.7],[.4,5.82],[.3,5.9],[.24,5.95],[.36,6.1],[.36,6.24],[.24,6.42],[0,6.54]],20)),ni(s,r),yt(s,tt(o),Fi());let d=o1("\u5E38\u591C\u71C8",1775378,.42,.92);d.position.set(0,3.56,.42),s.add(d);let g=new Ye(new sn(.5,.5,.5),new nn({color:new ze(.12,.07,.04)}));return g.position.y=4.74,s.add(g),s.scale.setScalar(n),s.position.set(e,0,t),i.add(s),Object.assign([e,t,2.5*n],{hi:g.material,y:4.74*n})}function i1(i,e,t){let n=[],s=[],r=[];for(let h=0;h<6;h++){let d=h/6*6.283+.52;s.push(new at(.09,.1,2.5,12).translate(Math.cos(d)*2.1,1.3,Math.sin(d)*2.1));let g=new O(Math.cos(d)*3,2.52,Math.sin(d)*3),c=new O(0,3.95,0);r.push(new ln(new Qs(c,g),2,.085,6));let u=new O(Math.cos(d+1.047)*3,2.52,Math.sin(d+1.047)*3);s.push(new ln(new Qs(g,u),1,.1,5))}n.push(new Mi(3.05,1.45,6,14,!0).rotateY(-.52+Math.PI/2+Math.PI/6*0).translate(0,3.23,0));for(let h=1;h<13;h++){let d=h/13;n.push(new at(3.05*d+0,3.05*d+.035,.05,6,1,!0).rotateY(-.52+Math.PI/2).translate(0,3.955-1.45*d,0))}let a=Sn?Sn(e,t):0,l=(h,d)=>yt(i,tt(h),d,e,a,t);l(n,ct({c:8145462,s:1.6,b:1.6,lo:.5,hi:1.4,side:Mt})),l(r,ct({c:12032640,s:1,b:.5})),l(s,ct({c:9926506,s:1,b:.4,r:.6})),l([new at(2.5,2.55,.16,6).rotateY(Math.PI/6).translate(0,.05,0)],ct({c:10129544,s:.7,b:1})),l([new at(.62,.62,.12,24).translate(0,.78,0),new at(.24,.3,.7,16).translate(0,.4,0),...[0,1,2,3].map(h=>be(.95,.4,.36,Math.cos(h*1.571)*1.15,.3,Math.sin(h*1.571)*1.15,.05))],ct({c:7031092,s:1,b:1}))}function s1(i,e,t,n=0){let s=new yn;s.moveTo(-.5,0),s.lineTo(-.47,2.1),s.quadraticCurveTo(-.42,2.72,0,2.8),s.quadraticCurveTo(.4,2.74,.46,2.1),s.lineTo(.5,0);let r=new It;yt(r,new Fn(s,{depth:.3,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:12}).translate(0,0,-.15),Fi()),yt(r,tt([be(1.5,.34,.95,0,.05,0,.13)]),ct({c:7235421,s:.9,b:2,moss:.6}));let o=o1("\u91D1\u77F3\u795E\u793E\u8336\u5712",1841172,.44,2);o.position.set(0,1.42,.206),r.add(o),r.position.set(e,n,t),i.add(r)}function ih(i,e,t,n,s,r={}){let o=[],a=r.h??2.45,l=r.d??4,h=r.y??((p,_)=>Sn(p,_)),d=[],g=[];for(let p=e;p<=t+.01;p+=l)d.push(p);for(let p=n;p>=s-.01;p-=l)g.push(p);for(let p of d)for(let _ of g)o.push(new at(.034,.034,a,7).translate(p,a/2,_));for(let p of d)o.push(new at(.022,.022,n-s,6).rotateX(Math.PI/2).translate(p,a,(n+s)/2));for(let p of g)o.push(new at(.022,.022,t-e,6).rotateZ(Math.PI/2).translate((e+t)/2,a+.03,p));yt(i,tt(o),new it({color:11844288,metalness:.7,roughness:.42}));let c=Ht(128,128,(p,_)=>{p.fillStyle="#e6e6e6",p.fillRect(0,0,_,_),p.fillStyle="#a8a8a8";for(let y=0;y<_;y+=4)p.fillRect(y,0,1,_),p.fillRect(0,y,_,1)});c.wrapS=c.wrapT=Wi;let u=new it({color:1184790,roughness:.9,side:Mt,transparent:!0,alphaMap:c,opacity:1}),f=[],m=[];for(let p=0;p<g.length-1;p++){let _=(r.maki??(()=>!1))(p),y=g[p],M=g[p+1];if(_)for(let v=0;v<1;v++){let E=[];for(let w=0;w<=16;w++)E.push(new O(e+(t-e)*w/16,a-.06-.1*Math.abs(Math.sin(w*Math.PI/4)),y));m.push(new ln(new rn(E),40,.13,7))}else f.push(Pn((v,E)=>[e+(t-e)*(E+1)/2,a-.02-.13*Math.sin(v*Math.PI)*(1+.4*Math.sin(E*9)),y+(M-y)*(0+v*.9)],6,28))}if(f.length){let p=tt(f),_=p.attributes.uv,y=p.attributes.position;for(let v=0;v<y.count;v++)_.setXY(v,y.getX(v)*2,y.getZ(v)*2);let M=new Ye(p,u);M.castShadow=!0,i.add(M)}m.length&&yt(i,tt(m),ct({c:1382170,s:2,b:1.4}))}function Tx(i,e,t,n=0,s=1){let r=new It,o=new It,a=new it({color:13028560,metalness:.5,roughness:.4}),l=new Ye(new at(.07,.09,6,12).translate(0,3,0),a),h=new Ye(new at(.19,.22,.6,16).rotateX(Math.PI/2).translate(0,6.05,.1),a);l.castShadow=!0;for(let d=0;d<3;d++){let g=new yn;g.moveTo(-.05,.1),g.quadraticCurveTo(-.22,.55,-.1,.95),g.quadraticCurveTo(.02,1.05,.12,.9),g.quadraticCurveTo(.12,.4,.05,.1);let c=new Ye(new Fn(g,{depth:.015,bevelEnabled:!1}).rotateY(.35).rotateZ(d*2.094),a);c.castShadow=!0,o.add(c)}return o.position.set(0,6.05,.45),r.add(l,h,o),r.position.set(e,n,t),r.rotation.y=.4,r.scale.setScalar(s),i.add(r),o}var a1={na:"\u7A32\u8377\u5C71\u8336\u5712",hi:"\u897F\u5C3E\u5E02\u4E0A\u753A",ten:{sun:[-.34,.36,-.8],k0:[.2,.34,.44],k1:[.36,.46,.46],k2:[1.05,.8,.46],k3:[.8,.6,.3],kd:[.003,.012],s0:[.5,.62,.66],s1:[.05,.21,.52],s2:[1.05,.78,.46],m0:[.72,.76,.84],m1:[1.8,1.35,.9],sc:[1,.8,.48],si:5.8,h0:[.52,.66,.8],h1:[.22,.24,.1],hi:1,env:.95,moya:[.42,.46,.4],mo:.5,suji:[.42,.33,.17],ha:10336330,hg:[.03,.07],ex:1},tsukuru(i,e){Tn((c,u)=>Math.max(0,Math.abs(c)-26)*.05*(1+.3*Math.sin(u*.1))-.02+(u<-54?.02*Math.sin(c)*0:0)),ts(i,{w:150,d:170,z:-40,nw:80,nd:90,ue:`{vec3 tu=mix(vec3(.12,.07,.035),vec3(.30,.19,.105),gA.r);vec3 ku=mix(vec3(.05,.085,.02),vec3(.17,.22,.06),gA.r);float ko=smoothstep(-54.,-56.,vW.z);float q=smoothstep(.40,.62,A.a+.25*(gA.r-.5));float w=abs(vW.x);float fu=smoothstep(1.3,1.55,w+.3*(gA.r-.5))*smoothstep(2.1,1.8,w);vec3 e=mix(tu,ku,max(q*mix(.35,1.,ko),fu*.9));float gr=smoothstep(1.62,1.35,w+.25*(gA.r-.5))*(1.-ko);float pz=ko*smoothstep(4.6,4.4,length(vec2(vW.x*.8,vW.z+62.)))+smoothstep(1.7,1.55,w)*ko*smoothstep(-66.,-65.,vW.z);${fo}e=mix(e,mix(tu*1.35,ja*vec3(1.2,1.05,.86)+.03,.55),max(gr,min(1.,pz)));G+=vec3(j.y-.5,0.,j.z-.5)*max(gr,min(1.,pz))*1.3;diffuseColor.rgb=e;}`});let n=[],s=e?7:9;for(let c=0;c<s;c++)for(let u of[-1,1])n.push([u*(2.72+c*1.78),c<4?26:20,-51]);Zu(i,n,e?30:50),ih(i,-18,-2,10,-50,{maki:c=>!(c>5&&c<11)}),ih(i,2,18,10,-50,{maki:c=>!(c>5&&c<11)}),ih(i,-2,2,-14,-34,{maki:c=>c%3===2});let r=[[-9.2,-6],[8.8,-22],[-11,-42]].map(([c,u])=>Tx(i,c,u)),o=[n1(i,-3.6,-68)];i1(i,5.2,-65),s1(i,3.1,-56.5);let a=[[...o[0]],[3.1,-56.5,.75]];for(let c=0;c<6;c++){let u=c/6*6.283+.52;a.push([5.2+Math.cos(u)*2.1,-65+Math.sin(u)*2.1,.12])}a.push([5.2,-65,1]);let l=new jn(new ze(1,.5,.16),20,16,1.7);l.position.set(-3.6,4.8,-66.6),i.add(l);let h=[],d=Ht(128,512,(c,u,f)=>{c.fillStyle="#1f8a3c",c.fillRect(0,0,u,f),c.fillStyle="#8fcf5a",c.fillRect(0,f-60,u,60),c.fillStyle="#fff",c.textAlign="center",c.textBaseline="middle",c.font=`800 74px ${r1}`,[..."\u897F\u5C3E\u306E\u62B9\u8336"].forEach((m,p)=>c.fillText(m,u/2,54+p*84))});for(let[c,u]of[[-2.6,-54.5],[2.5,-54.2],[-7,-60],[-7.4,-63.4],[8.9,-61]]){let f=new Bt(.55,2.1,8,8),m=new Ye(f,new it({map:d,side:Mt,roughness:.8,emissive:16777215,emissiveMap:d,emissiveIntensity:.12}));m.position.set(c+.3,1.62,u),m.castShadow=!0,i.add(m),h.push([m,f.attributes.position.array.slice(),c]),yt(i,new at(.018,.018,2.8,6).translate(0,1.4,0),new it({color:15263968}),c,0,u),a.push([c,u,.1])}let g=[];for(let[c,u,f,m]of[[-8.5,-70,8,3.2],[9.8,-69.5,9,3.6],[1.2,-75,8.5,3.4],[-14,-66,7,3],[14.5,-64,7,3],[-5,-78,9,3.6],[7,-79,9,3.6]])g.push([c,u,f,m]),a.push([c,u,.6]);for(let c=0;c<13;c++)g.push([c%2?A(-13,-6):A(3.8,13),A(-57,-59.5),A(.7,1),A(.7,1),1]);for(let c=0;c<26;c++)g.push([-60+c*4.8,-84-A(0,8),A(4,8),A(2.4,3.6)]);for(let c=0;c<14;c++)g.push([-36+c*5.4,A(34,40),A(5,8),A(2.6,3.4)]);for(let c of[-1,1])for(let u=24;u>-80;u-=9)g.push([c*A(29,36),u,A(4,8),A(2.4,3.4)]);ai(i,g,e?8:11),es(i,e?9e3:18e3,{z0:20,z1:-78,ok:(c,u)=>u>-52?Math.abs(c)<2.2:Math.abs(c)>1.8&&Math.hypot(c*.8,u+62)>4.7&&Math.hypot(c+3.6,u+68)>2.6});for(let[c,u,f]of[[120,9,2],[150,15,5]]){let m=[],p=[];for(let M=0;M<=90;M++){let v=M/90*6.283,E=u*(.45+.3*Math.sin(v*5+f)+.2*Math.sin(v*11+f*2)+.1*Math.sin(v*23));if(m.push(Math.sin(v)*c,-3,Math.cos(v)*c-30,Math.sin(v)*c,Math.max(.5,E),Math.cos(v)*c-30),M<90){let w=M*2;p.push(w,w+1,w+2,w+1,w+3,w+2)}}let y=new Ye(th(m,p),new it({color:2901040,side:Mt,roughness:1}));i.add(y)}return{A:a,TO:o,akari:[{l,b:16,to:o[0]}],suji:1,cho:7,owari:-62,ashi:()=>.02,seigen(c){let u=c.z>-52?1.55:9;c.x=Math.max(-u,Math.min(u,c.x)),c.z=Math.max(-72,Math.min(14.5,c.z))},mae:c=>c.z<-60&&Math.hypot(c.x+3.6,c.z+68)<4.6,ugoku(c,u){for(let f of r)f.rotation.z-=c*2.2;for(let[f,m,p]of h){let _=f.geometry.attributes.position;for(let y=0;y<_.count;y++){let M=m[y*3]+.275;_.setZ(y,Math.sin(u*3+M*6+m[y*3+1]*1.4+p)*.13*M)}_.needsUpdate=!0,f.geometry.computeVertexNormals()}},card:[[$0,"\u8336\u306E \u3046\u306D","\u307E\u308B\u304F \u305D\u308D\u3048\u3066 \u304B\u308B",[0,1,-6],5.4,c=>{let u=Sn;Tn(()=>0),Zu(c,[[-1.9,2.5,-2.5],[0,2.5,-2.5],[1.9,2.5,-2.5]],40),Tn(u)},"\u897F\u5C3E\u306E\u8336\u7551\uFF08\u897F\u5C3E\u5E02\uFF09","At by At\uFF08CC BY-SA 3.0\uFF09"],[J0,"\u8986\u3044\u306E \u8336\u5712","\u9ED2\u3044 \u5E03\u3067 \u65E5\u3092 \u3055\u3048\u304E\u308B",[0,1,-24],6.4,c=>{let u=Sn;Tn(()=>0),Zu(c,[[-1.8,3,-3],[0,3,-3],[1.8,3,-3]],30),ih(c,-2.8,2.8,3,-3,{d:2.8,h:2.3,maki:f=>f==0}),Tn(u)},"\u4E0B\u753A\u306E\u8336\u5712\uFF08\u897F\u5C3E\u5E02\uFF09","Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"],[t1,"\u91D1\u77F3\u795E\u793E\u8336\u5712\u306E \u77F3","\u8336\u5712\u306E \u4E2D\u306B \u7ACB\u3064 \u77F3",[1.5,1,-54.8],3.3,c=>{s1(c,0,0)},Ku,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"],[e1,"\u6771\u5C4B","\u8336\u7551\u3092 \u898B\u308F\u305F\u3057\u3066 \u4F11\u3081\u308B",[2,1,-61.5],5.8,c=>{let u=Sn;Tn(()=>0),i1(c,0,0),Tn(u)},Ku,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"],[j0,"\u5E38\u591C\u71C8","\u77F3\u3092 \u3064\u3093\u3060 \u53F0\u306B \u7ACB\u3064",[-2.4,1,-63.6],6.4,c=>{n1(c,0,0).hi.color.setRGB(1.25,.66,.24)},Ku,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"]]}}};var c1="/nishio-rittai/u0-BPE2OUYS.webp";var l1="/nishio-rittai/u1-Z76AOS3T.webp";var h1="/nishio-rittai/u2-AQP3ZXB5.webp";var u1="/nishio-rittai/u3-NBYCT44Y.webp";var f1="/nishio-rittai/u4-KU77KSXR.webp";var sh="\u4F50\u4E45\u5CF6\uFF08\u897F\u5C3E\u5E02\u4E00\u8272\u753A\uFF09",Zn=-52,Qu=(i,e,t,n,s,r=-.62)=>{let o=new it({color:269352,roughness:.34,metalness:0,envMapIntensity:1.15});o.onBeforeCompile=l=>{l.uniforms.uN=Wt.noi,l.uniforms.uT=Wt.t,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;uniform sampler2D uN;uniform float uT;`).replace("#include <normal_fragment_maps>","{float L=distance(vQ,cameraPosition);vec2 a=(texture2D(uN,vQ.xz*vec2(.05,.09)+uT*vec2(.006,.011)).gb-.5)+(texture2D(uN,vQ.xz*vec2(.13,.21)-uT*vec2(.013,.008)).gb-.5)*.8+(texture2D(uN,vQ.xz*.5+uT*.03).gb-.5)*.5*smoothstep(40.,5.,L);normal=normalize((viewMatrix*vec4(normalize(vec3(a.x*1.1,1.,a.y*1.1)),0.)).xyz);}").replace("#include <opaque_fragment>",`outgoingLight=min(outgoingLight,vec3(1.05,.62,.36));
#include <opaque_fragment>`)};let a=new Ye(new Bt(e,t).rotateX(-Math.PI/2),o);return a.position.set(n,r,s),a.receiveShadow=!0,i.add(a),a};function ur(i,e,t,n,s=1,r=0,o=1){let a=new It,l=2.6,h=(_,y)=>{let M=y,v=.78*Math.pow(Math.max(0,1-Math.pow(Math.max(0,M),3.2)),.6)*(M<-.8?.92:1),E=_*Math.PI-Math.PI/2,w=Math.sin(E);return[w*v*(.82+.18*Math.abs(w)),-.36*Math.pow(Math.cos(E),.7)+.42*Math.abs(w)+.32*Math.pow(Math.max(0,M),2)-0,-M*l]},d=new it({color:s?3112900:15330278,roughness:.4,side:Mt}),g=new it({color:15659242,roughness:.5}),c=new Ye(Pn(h,12,26),d),u=[],f=[];for(let _ of[0,1]){let y=[];for(let M=0;M<=20;M++){let v=h(_,-1+M/10);y.push(new O(...v))}u.push(new ln(new rn(y),30,.05,6))}let m=new Ye(tt([...u,be(1.42,.5,.07,0,.12,l-.02,.02)]),g),p=new Ye(tt([Pn((_,y)=>{let M=h(0,y*.96),v=h(1,y*.96);return[M[0]*.9+(v[0]-M[0])*.9*_,M[1]-.2,M[2]]},2,14,1),be(1.2,.05,.26,0,.2,-.4,.01),be(1.2,.05,.26,0,.2,1,.01)]),new it({color:12170148,roughness:.8,side:Mt}));for(let _ of[c,m,p])_.castShadow=_.receiveShadow=!0;if(a.add(c,m,p),r){let _=new Ye(tt([be(1,.85,1.2,0,.65,.5,.06),be(1.12,.07,1.4,0,1.1,.5,.03),new at(.02,.03,1.5,6).translate(0,1.8,.5)]),g),y=new Ye(be(1.02,.3,1,0,.82,.45,.01),new it({color:1582128,roughness:.15}));_.castShadow=!0,a.add(_,y)}return a.position.set(e,-.52,t),a.rotation.y=n,a.scale.setScalar(o),i.add(a),a}function Px(i,e){let t=ct({c:9209984,s:.8,b:.6}),n=[],s=[],r=7.2;for(let[o,a]of e)n.push(new at(.11,.16,r+.3,12).translate(o,r/2,a),be(1.5,.08,.08,o,r-.5,a,.01),be(1.1,.08,.08,o,r-1.1,a,.01),new at(.2,.2,.6,12).translate(o+.32,r-1.9,a));for(let o=0;o<e.length-1;o++)for(let[a,l]of[[-.65,-.42],[0,-.42],[.65,-.42],[-.5,-1.02],[.5,-1.02]]){let h=e[o],d=e[o+1],g=[];for(let c=0;c<=8;c++){let u=c/8;g.push(new O(h[0]+(d[0]-h[0])*u+a,r+l-Math.sin(u*Math.PI)*.45,h[1]+(d[1]-h[1])*u))}s.push(new ln(new rn(g),10,.012,4))}yt(i,tt(n),t),yt(i,tt(s),new it({color:1381914}))}function d1(i,e,t,n=0){let s=new It,r=new it({color:12854044,roughness:.38,emissive:2360322});yt(s,tt([be(.4,.56,.32,0,1.22,0,.06),be(.46,.07,.38,0,1.52,0,.03),new at(.05,.05,1,10).translate(0,.5,0)]),r),yt(s,tt([be(.28,.035,.02,0,1.36,.165,.005)]),new it({color:1574918})),yt(s,tt([be(.26,.16,.012,0,1.14,.166,.004)]),new it({color:15986660})),s.position.set(e,0,t),s.rotation.y=n,i.add(s)}var p1=(i,e,t,n,s=1)=>{let r=be(.42,2.6,.42,0,.35,0,.06),o=r.attributes.position;for(let l=0;l<o.count;l++)o.setX(l,o.getX(l)*(1-.1*o.getY(l))+(o.getY(l)>1.5?o.getX(l)*0:0));r.rotateZ(.12),yt(i,r,ct({c:11049606,s:.9,b:2.2,moss:.5,lo:.4,hi:1.4}),e,n,t).scale.setScalar(s)},m1={na:"\u4F50\u4E45\u5CF6",hi:"\u9ED2\u3044 \u677F\u306E \u5BB6\u306E \u96C6\u843D",ten:{sun:[.1,.2,-.97],k0:[.1,.13,.27],k1:[.25,.17,.28],k2:[.86,.36,.17],k3:[.55,.28,.1],kd:[.0036,.0065],s0:[.42,.24,.36],s1:[.035,.09,.31],s2:[1.12,.42,.15],m0:[.34,.24,.42],m1:[1.9,.7,.3],sc:[1,.56,.26],si:6.6,h0:[.44,.5,.86],h1:[.24,.17,.12],hi:1.25,env:1.1,moya:[.34,.24,.28],mo:.5,suji:[1,.6,.3],ha:9075274,hg:[.03,.06],ex:.86},tsukuru(i,e){let t=(f,m)=>m<Zn+.6?-3:Math.min(1,Math.max(0,Math.abs(f)-9)/8)*(2.2+1.2*Math.sin(m*.12+f*.1))*Math.min(1,Math.max(0,(m-Zn-9)/8))-.02;Tn(t),ts(i,{w:90,d:92,z:-5.2,nw:140,nd:180,ue:"{vec3 tu=mix(vec3(.12,.075,.04),vec3(.30,.21,.12),gA.r);vec3 ku=mix(vec3(.04,.07,.018),vec3(.15,.19,.05),gA.r);vec3 e=mix(tu,ku,smoothstep(.34,.58,A.a+.25*(gA.r-.5)));float w=abs(vW.x+.35*sin(vW.z*.11));float ha=smoothstep(-40.5,-41.5,vW.z);float mi=max(smoothstep(2.1,2.05,w),ha);vec3 co=mix(vec3(.21,.195,.175),vec3(.40,.375,.335),h)*mix(.8,1.1,A.a);co*=1.-.55*smoothstep(.02,.0,abs(fract(vW.z/4.2)-.5)*4.2)*(1.-ha);float mz=smoothstep(1.62,1.65,w)*(1.-ha)*mi;co=mix(co,vec3(.36,.34,.31)*mix(.8,1.15,gA.r),mz);co*=1.-.6*mz*smoothstep(.03,.0,abs(fract(vW.z/.6)-.5)*.6);e=mix(e,co,mi);G=mix(G,G*.45,mi);diffuseColor.rgb=e;}"}),Qu(i,260,240,0,Zn-119);let n=mn(),s=[],r=[],o=f=>-.35*Math.sin(f*.11),a=[[-1,8,7.4,5.4,1,1],[1,6.5,6.4,5,0,1],[-1,-1.8,6,5,0,0],[1,-3.2,7.6,5.6,1,1],[-1,-10.6,7.4,5.4,1,1],[1,-19,7,5.4,1,0],[-1,-19.4,6.2,5,0,1],[-1,-28,8,5.6,1,1],[1,-28.6,6.6,5.2,0,1],[1,-36.6,6.6,5.2,1,0],[-1,-37,6,4.8,0,0],[-1,18,7,5.4,0,1],[1,17,7,5.4,1,1],[0,26,9,6,1,0]];for(let[f,m,p,_,y,M]of a){let v=M?_:p,E=f*(2.55+v/2+A(0,.35))+o(m);Lt(n,nh({w:p,d:_,ni:y}),E,Math.max(0,t(E,m)*.6),m,M?Math.PI/2:0),r.push([E,m,v/2+.45,(M?p:_)/2+.45])}Lt(n,Yu(5.6),2.75+o(-11.4),0,-11.4,Math.PI/2),r.push([2.75,-11.4,.35,2.9]);for(let f of[-1,1]){for(let m=0;m<5;m++){let p=f*(15+m*7.4),_=-60-m*5.5;Lt(n,nh({w:7,d:5.2,ni:m%2}),p,.05,_,f*.35)}n.I.push(be(44,2.4,.9,f*31,-1.05,-66,.1).rotateY(0))}for(let f=-10.5;f<10.5;){let m=A(.8,1.5);n.I.push(be(m*.98,1.5,.7,f+m/2,-.72,Zn+.35,.07)),f+=m}for(let f of[-1,1])for(let m=Zn;m>-70;){let p=A(.8,1.5);n.I.push(be(.7,1.5,p*.98,f*10.6,-.72,m-p/2,.07)),m-=p}ni(i,n);for(let f of[-1,1]){let m=new Ye(new Bt(60,46).rotateX(-Math.PI/2),ct({c:9077364,s:.4,b:1.2,tint:".7,.85,.6"}));m.position.set(f*40.6,-.02,-73),m.receiveShadow=!0,i.add(m)}let l=[];for(let f=-8;f<=8;f+=4)l.push(new at(.13,.16,.42,12).translate(f,.2,Zn+1.1),new at(.2,.2,.08,12).translate(f,.42,Zn+1.1)),s.push([f,Zn+1.1,.2]);yt(i,tt(l),ct({c:3025963,s:1,b:.8,r:.6}));let h=[ur(i,-4.6,Zn-2.4,1.5,1),ur(i,3.6,Zn-3,-1.45,1,0),ur(i,-1.2,Zn-7.5,1.2,0,1,1.25),ur(i,7.4,Zn-8,.3,1),ur(i,-8.2,Zn-10,.2,0)];p1(i,1.7,Zn-5.4,-.8),Px(i,[[2.35,14],[-2.35,-6.3],[2.3,-24],[-2.4,-42.2]]);for(let f of[[2.35,14],[-2.35,-6.3],[2.3,-24],[-2.4,-42.2]])s.push([...f,.2]);d1(i,-2.35+o(-15),-15.3,Math.PI/2),s.push([-2.35,-15.3,.3]);for(let[f,m,p,_]of[[-60,-190,46,9],[48,-215,60,12]]){let y=new Mn(1,40,16,0,6.3,0,1.57).scale(p,_,14),M=y.attributes.position;for(let E=0;E<M.count;E++)M.setY(E,M.getY(E)*(1+.2*Math.sin(M.getX(E)*.3)));let v=new Ye(y,new it({color:1911846,roughness:1}));v.position.set(f,-1,m),i.add(v)}let d=[];for(let f of[-1,1]){for(let m=30;m>-40;m-=4.6)d.push([f*A(12.5,19),m+A(-1.5,1.5),A(5,8.5),A(2.2,3.4)]);for(let m=0;m<9;m++)d.push([f*A(20,50),-86-A(0,8),A(5,8),A(2.6,3.8)]);for(let m of[2.4,-7,-15,-24,-33])d.push([f*A(3.4,4.4),m+f*.8,A(.8,1.6),A(.6,.9),1])}d.push([5.6,-11.6,3.4,1.5],[6.8,-13.4,4,1.8]);for(let f=0;f<8;f++)d.push([-26+f*7,33,A(7,10),A(3,4)]);let g=(f,m,p=0)=>r.some(_=>Math.abs(f-_[0])<_[2]-p&&Math.abs(m-_[1])<_[3]-p);ai(i,d.filter(f=>!g(f[0],f[1],.4)),e?8:11),es(i,e?7e3:14e3,{z0:24,z1:-41,s:.55,ok:(f,m)=>Math.abs(f-o(m))>2.2&&!g(f,m,.3)});let c=[];for(let f=0;f<26;f++){let m=A(12,-39),p=(f%2?-1:1)*A(2.45,2.8)+o(m);c.push([p,m])}po(i,e?1300:2600,{K:c,mn:2.2,w:.22,s:.68});let u=[[-1.6,-10.6],[1.6,-19],[-1.6,-28],[1.6,-3.4]].map(([f,m])=>{let p=new jn(new ze(1,.55,.2),6,7,1.7);return p.position.set(f,1.7,m),i.add(p),p});return{A:s,akari:u.map(f=>({l:f,b:4.5})),suji:0,cho:0,owari:-49,ashi:()=>.02,seigen(f){if(f.z=Math.max(Zn+.95,Math.min(14.5,f.z)),f.z<-41)f.x=Math.max(-9.6,Math.min(9.6,f.x));else{let m=o(f.z),p=f.z<-40?3:1.95;f.x=Math.max(m-p,Math.min(m+p,f.x))}},haba:f=>f>-41?[o(f)-2.05,o(f)+2.05]:null,mae:f=>f.z<Zn+2.2,ugoku(f,m){h.forEach((p,_)=>{p.position.y=-.52+Math.sin(m*1.1+_*1.7)*.05,p.rotation.z=Math.sin(m*.9+_)*.035,p.rotation.x=Math.sin(m*.7+_*2)*.02})},card:[[c1,"\u9ED2\u3044 \u677F\u306E \u5BB6","\u6F6E\u98A8\u3088\u3051\u306B \u9ED2\u304F \u306C\u3063\u305F",[0,1,-5.5],8.6,f=>{let m=mn();Lt(m,nh({w:7.4,d:5.4,ni:1})),ni(f,m)},sh,"gundam2345\uFF08CC BY 3.0\uFF09"],[h1,"\u8D64\u3044 \u30DD\u30B9\u30C8","\u9ED2\u3044 \u304B\u3079\u306E \u524D\u306B \u7ACB\u3064",[-1,1,-15.6],3,f=>{let m=mn();Lt(m,Yu(2.7,1.25),0,0,-.55),ni(f,m),d1(f,0,.2)},sh,"gundam2345\uFF08CC BY 3.0\uFF09"],[l1,"\u5CF6\u306E \u6E2F","\u5165\u308A\u6C5F\u306B \u6F01\u306E \u821F\u304C \u306A\u3089\u3076",[.3,1,-44],6.6,f=>{Qu(f,5.6,6.6,0,0,.1);let m=ur(f,-1.1,.2,.3,1,1),p=ur(f,1.3,-.6,-.2,1);m.position.y=p.position.y=.22},sh,"gundam2345\uFF08CC BY 3.0\uFF09"],[u1,"\u8239\u3064\u306A\u304E\u306E \u77F3\u67F1","\u6C5F\u6238\u6642\u4EE3\u306B \u8239\u3092 \u3068\u3081\u305F \u77F3",[3.8,1,-49.4],3,f=>{Qu(f,2.7,3,0,0,.1),p1(f,0,0,.35)},sh,"gundam2345\uFF08CC BY 3.0\uFF09"],[f1,"\u5F01\u8CA1\u5929\u306E \u9CE5\u5C45","\u7B52\u5CF6\u306E \u5F01\u8CA1\u5929\u306B \u7ACB\u3064",[-5,1,-47.5],6,f=>{ji(f,0),yt(f,new ln(new rn([-1.9,-1,0,1,1.9].map(m=>new O(m,3.35-.45*(1-m*m/3.6),.34))),24,.09,8),new it({color:13214554,roughness:.9}))},"\u7B52\u5CF6\u5F01\u8CA1\u5929\uFF08\u4F50\u4E45\u5CF6\uFF09","Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"]]}}};var g1="/nishio-rittai/v0-U6CLSSQC.webp";var _1="/nishio-rittai/v1-5RARYRMA.webp";var x1="/nishio-rittai/v2-5VCZITD4.webp";var y1="/nishio-rittai/v3-A462VMAV.webp";var w1="/nishio-rittai/v4-NHESAJIU.webp";var Aa="\u4E09\u6CB3\u4E00\u8272\u8ACF\u8A2A\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u4E00\u8272\u753A\uFF09",kx='"Hiragino Mincho ProN","Yu Mincho",serif',Ca=-76,Vx=(i,e)=>Ht(1024,1024,(t,n,s)=>{let r=n*2;t.fillStyle="#f3dcae",t.fillRect(0,0,r,s);for(let a=0;a<1;a++){let l=a*r/2;t.save(),t.beginPath(),t.rect(l,0,r/2,s),t.clip(),t.translate(l,0);let h=r/2;if(e%3===0){let c=t.createLinearGradient(0,0,0,s);c.addColorStop(0,"#e9a25c"),c.addColorStop(.6,"#f6dfae"),t.fillStyle=c,t.fillRect(0,0,h,s),t.fillStyle="#c8321e",t.beginPath(),t.arc(h*.7,s*.34,150,0,7),t.fill()}if(e%3===1){t.strokeStyle="#4a2c1c",t.lineCap="round";let c=(u,f,m,p,_)=>{if(_<2)return;let y=u+Math.cos(m)*p,M=f+Math.sin(m)*p;if(t.lineWidth=_,t.beginPath(),t.moveTo(u,f),t.lineTo(y,M),t.stroke(),c(y,M,m+A(-.6,.1),p*.8,_*.66),c(y,M,m+A(.1,.8),p*.72,_*.6),_<16)for(let v=0;v<3;v++){let E=y+A(-40,40),w=M+A(-40,40);t.fillStyle=xt()<.6?"#c9304a":"#fff4ea";for(let x=0;x<5;x++)t.beginPath(),t.arc(E+Math.cos(x*1.257)*12,w+Math.sin(x*1.257)*12,10,0,7),t.fill();t.fillStyle="#e9b53a",t.beginPath(),t.arc(E,w,6,0,7),t.fill()}};c(h*.98,s*.8,-2.5,170,34),c(h*.56,s*.12,.5,130,24)}if(e%3===2){for(let c=0;c<9;c++){let u=h*A(.5,.98),f=s*A(.16,.6);t.fillStyle=["#2f6b3f","#3f8450","#24573a"][c%3];for(let m=0;m<5;m++)t.beginPath(),t.ellipse(u+A(-60,60),f+A(-16,16),70,24,0,0,7),t.fill()}t.strokeStyle="#5b3622",t.lineWidth=22,t.beginPath(),t.moveTo(h*.9,s*.8),t.quadraticCurveTo(h*.6,s*.5,h*.8,s*.2),t.stroke()}for(let c=0;c<4;c++)for(let u=-60;u<h+60;u+=88){let f=s*.735+c*44,m=u+c%2*44;for(let[p,_]of[[52,"#1f4f86"],[40,"#e8f0ee"],[30,"#3a78ae"],[18,"#e8f0ee"]])t.fillStyle=_,t.beginPath(),t.arc(m,f+40,p,Math.PI,0),t.fill()}t.fillStyle="#b9281c",t.fillRect(0,0,h,s*.075),t.fillRect(0,s*.9,h,s*.1),t.fillStyle="#e7b84a",t.fillRect(0,s*.075,h,10),t.fillRect(0,s*.89,h,10);for(let c=30;c<h;c+=76)t.beginPath(),t.arc(c,s*.95,15,0,7),t.fill();t.textAlign="center",t.textBaseline="middle";let d=i.length,g=Math.min(200,s*.62/d);t.font=`900 ${g}px ${kx}`,[...i].forEach((c,u)=>{let f=h*.25,m=s*.12+(u+.55)*s*.62/d;t.lineWidth=26,t.lineJoin="round",t.strokeStyle="#f3dcae",t.strokeText(c,f,m),t.fillStyle="#17110d",t.fillText(c,f,m)}),t.restore()}for(let a=0;a<s;a+=16)t.fillStyle="#3a1c0a50",t.fillRect(0,a,r,3);let o=t.createLinearGradient(0,0,0,s);o.addColorStop(0,"rgba(70,20,0,.62)"),o.addColorStop(.45,"rgba(120,50,0,.12)"),o.addColorStop(.72,"rgba(255,190,90,.0)"),o.addColorStop(1,"rgba(80,20,0,.45)"),t.fillStyle=o,t.fillRect(0,0,r,s)}),Lx=["\u8ACF\u8A2A\u796D\u79AE","\u4E09\u6CB3\u4E00\u8272","\u5927\u63D0\u706F","\u732E\u71C8","\u8ACF\u8A2A\u795E\u793E","\u590F\u796D"],v1=[];function M1(i,e,t,n,s,r,o,a=1){v1[e%6]??=(()=>{let p=Vx(Lx[e%6],e%6);return p.colorSpace=gn,p.anisotropy=8,p.wrapS=Wi,p.repeat.x=2,p})();let l=[],h=26;for(let p=0;p<=h;p++){let _=p/h;l.push([2.3*Math.pow(Math.max(0,1-Math.pow(Math.abs(_*2-1),3.1)),.5)*.42+1.42,_*6.2])}let d=new Js(l.map(p=>new Ae(...p)),48),g=new nn({map:v1[e%6],color:new ze(1.25,1.02,.8).multiplyScalar(a)}),c=new It,u=new Ye(d,g);d.rotateY(-Math.PI*.36),c.add(u);let f=ct({c:1380622,s:1,b:.4,r:.5}),m=new it({color:13081146,metalness:.7,roughness:.35});return yt(c,tt([Kn([[0,-.42],[1.3,-.42],[1.46,-.36],[1.46,.05],[1.4,.1]],40),Kn([[1.4,6.1],[1.5,6.16],[1.5,6.5],[1.2,6.62],[0,6.62]],40)]),f),yt(c,tt([-.38,.02,6.2,6.46].map(p=>new ms(1.475,.028,6,48).rotateX(Math.PI/2).translate(0,p,0))),m),Ju(c,0,-.42,0,.9),c.position.set(t,n,s),c.rotation.y=r,c.scale.setScalar(o),i.add(c),g}function Ju(i,e,t,n,s,r=11541012){let o=[];for(let h=0;h<46;h++){let d=h*2.4,g=.17*Math.sqrt(h/46);o.push(new at(.013,.016,1.15,5).translate(Math.cos(d)*g,-1.05,Math.sin(d)*g))}o.push(new at(.018,.018,.4,6).translate(0,-.12,0),new Mn(.15,14,10).scale(1,1.15,1).translate(0,-.36,0),Kn([[.1,-.5],[.2,-.54],[.2,-.62],[.12,-.66]],16));let l=yt(i,tt(o),new it({color:r,roughness:.7,emissive:r,emissiveIntensity:.12}),e,t,n);return l.scale.setScalar(s),l}var zx=i=>Ht(512,256,(e,t,n)=>{e.fillStyle=i?"#1f5fb0":"#c0281c",e.fillRect(0,0,t,n);for(let s=0;s<t;s+=16)e.fillStyle=i?"#123f7e":"#8e160f",e.fillRect(s,0,2,n);for(let s=0;s<n;s+=16)e.fillStyle=i?"#123f7e":"#8e160f",e.fillRect(0,s,t,2);e.fillStyle="#6e4422";for(let s=0;s<=t;s+=64)e.fillRect(s-4,0,8,n);for(let s=0;s<=n;s+=64)e.fillRect(0,s-4,t,8)});function $u(i,e,t,n,s,r,o={}){let a=new It,l=[],h=[],d=ct({c:10119740,sx:4,sy:.3,sz:4,b:.9,lo:.6,hi:1.35}),g=(m,p,_,y,M)=>new at(m*.88,m,p,14).translate(_,y,M);for(let m of[-6,0,6]){l.push(g(.3,13,m,6.4,-.2));for(let p of[-1.9,1.9])l.push(new at(.1,.12,4.6,8).rotateX(p>0?-.62:.62).translate(m,11,-.2+p*.72));l.push(be(.26,.26,5.8,m,12.35,-.2,.03))}for(let[m,p,_]of[[1.75,.12,.2],[1.75,-.55,.2],[11.6,-.2,.24],[12.6,1.5,.15],[12.6,-1.9,.15],[13.6,-.2,.2]])l.push(new at(_,_,14.6,12).rotateZ(Math.PI/2).translate(0,m,p));for(let m=0;m<=10;m++)for(let p of[-1,1])l.push(be(.13,.13,3.7,0,0,0,.01).rotateX(p*.4).translate(-7.2+m*1.44,12.98,-.2+p*1.72));for(let m of[-6.55,6.55]){for(let p of[-.2,.2])l.push(new at(.035,.035,10.6,6).translate(m+p,5.6,.3));for(let p=.8;p<10.8;p+=.42)l.push(new at(.022,.022,.4,5).rotateZ(Math.PI/2).translate(m,p,.3))}yt(a,tt(l),d);let c=zx(r);c.colorSpace=gn;for(let m of[-1,1]){let p=Pn((M,v)=>[7.35*v,13.78-1.55*M-.05*Math.sin(M*Math.PI),-.2+m*3.75*M],4,8,m<0),_=p.attributes.uv;for(let M=0;M<=4;M++)for(let v=0;v<=8;v++)_.setXY(M*9+v,v/8*1,M/4);let y=new Ye(p,new it({map:c,side:Mt,roughness:.85,emissive:16777215,emissiveMap:c,emissiveIntensity:.34}));y.castShadow=y.receiveShadow=!0,a.add(y)}let u=[];for(let m of[-3,3])for(let p of[-1,1])u.push(new ln(new rn([[m+p*.5,11.5,-.2],[m+p*.9,9.4,-.2],[m+p*1.2,9,-.2]].map(_=>new O(..._))),6,.05,6));for(let m of[-6,0,6])for(let p=0;p<5;p++)u.push(new ms(.33+p*.012,.045,6,18).rotateX(Math.PI/2+.12).translate(m,1.55+p*.1,-.2));yt(a,tt(u),ct({c:13482122,s:3,b:1}));let f=o.nashi?[]:[M1(a,s,-3,2.55,-.2,.12,1,o.lit),M1(a,s+1,3,2.55,-.2,-.12,1,o.lit)];return a.position.set(e,0,t),a.rotation.y=n,i.add(a),f}function Gx(i,e,t,n,s,r,o){let a=new It,l=Ht(512,128,(p,_,y)=>{for(let M=0;M<8;M++)p.fillStyle=M%2?r:o,p.fillRect(M*64,0,64,y);p.textAlign="center",p.textBaseline="middle",p.font='900 84px "Hiragino Maru Gothic ProN",sans-serif',p.lineWidth=18,p.lineJoin="round",p.strokeStyle="#fff",p.strokeText(s,_/2,y/2+4),p.fillStyle="#b3201a",p.fillText(s,_/2,y/2+4)});l.colorSpace=gn;let h=new it({map:l,side:Mt,emissive:16777215,emissiveMap:l,emissiveIntensity:.42}),d=new it({color:r,side:Mt,roughness:.8,emissive:r,emissiveIntensity:.25}),g=new Ye(new Bt(3,.62).translate(0,2.25,1.22),h),c=new Ye(Pn((p,_)=>[1.52*_,2.95-.4*p*p,-1.2+2.42*p],4,2),d);g.castShadow=c.castShadow=!0,a.add(g,c);let u=[];for(let p of[-1.42,1.42])for(let _ of[-1.15,1.15])u.push(new at(.03,.03,2.7,6).translate(p,1.35,_));yt(a,tt(u),new it({color:13225682,metalness:.5,roughness:.4})),yt(a,tt([be(2.8,.8,.9,0,.42,.7,.03)]),new it({color:15920608,roughness:.8}));let f=[];for(let p=0;p<9;p++)f.push(new Mn(.11,10,8).translate(-1.1+p*.275,.93,.7+(p%2?.12:-.12)));yt(a,tt(f),new it({color:s==="\u91D1\u9B5A"?14698538:s==="\u6C37"?8177896:14260810,roughness:.4}));let m=new Ye(new Mn(.12,12,8),new nn({color:new ze(2.2,1.6,.9)}));m.position.set(0,2.1,.3),a.add(m),a.position.set(e,0,t),a.rotation.y=n,i.add(a)}function S1(i,e){let t=[],n=[];for(let s of[0,Math.PI]){let r=[];for(let o=0;o<=40;o++){let a=o/20-1,l=o*1.1+s;r.push(new O(a*2,3.35-.42*(1-a*a)+Math.sin(l)*.05,e+.34+Math.cos(l)*.05))}t.push(new ln(new rn(r),90,.065*1,7))}for(let s=0;s<5;s++){let r=-.8+s*.4,o=3.28-.42*(1-r*r);t.push(new Mi(.11,.5,10).translate(r*2,o-.28,e+.34))}yt(i,tt(t),ct({c:14204280,s:4,b:1.4}))}var b1={na:"\u4E00\u8272\u306E \u5927\u63D0\u706F\u307E\u3064\u308A",hi:"\u4E09\u6CB3\u4E00\u8272\u8ACF\u8A2A\u795E\u793E",ten:{sun:[.42,.12,.9],k0:[.055,.075,.17],k1:[.12,.12,.24],k2:[.42,.22,.18],k3:[.3,.15,.1],kd:[.0036,.006],s0:[.3,.19,.3],s1:[.02,.035,.16],s2:[.72,.3,.18],m0:[.16,.14,.3],m1:[.8,.4,.3],sc:[.62,.66,1],si:1.5,h0:[.34,.42,.86],h1:[.4,.22,.1],hi:1,env:.75,moya:[.3,.18,.1],mo:.5,suji:[1,.6,.3],ha:12159564,hg:[.02,.03],ex:1.05},tsukuru(i,e){Tn(()=>-.02),ts(i,{w:110,d:140,z:-38,ue:"{vec3 su=mix(vec3(.24,.19,.135),vec3(.42,.35,.26),gA.r);vec3 ku=mix(vec3(.04,.07,.02),vec3(.13,.17,.05),gA.r);diffuseColor.rgb=mix(su,ku,smoothstep(17.,21.,abs(vW.x)+3.*(A.a-.5)));G*=.6;}"}),ya(i,29,Ca-6);let t=[...ji(i,0),...xa(i,0,-99)].filter(c=>c[1]>-90);S1(i,0),uo(i,Ca-13);let n=[],s=[];[[-1,-17],[1,-19],[-1,-37],[1,-39],[-1,-57],[1,-59]].forEach(([c,u],f)=>{let m=c*10.2;if(n.push(...$u(i,m,u,-c*.42,f*2,f==2||f==5)),f<(e?4:6)){let p=new jn(new ze(1,.5,.18),70,26,1.5);p.position.set(c*6.5,3.6,u+4.2),i.add(p),s.push(p)}for(let p of[-6,0,6])t.push([m+p*Math.cos(.42),u+p*Math.sin(c*.42),.5])});let o=[["\u6C37","#3f9ad8","#f4f4ee"],["\u91D1\u9B5A","#e2b21e","#f6e7a8"],["\u305F\u3053\u3084\u304D","#d8402c","#f6efe2"],["\u308F\u305F\u3042\u3081","#e48ab0","#f8eef2"],["\u3084\u304D\u305D\u3070","#e2b21e","#f6e7a8"],["\u308A\u3093\u3054\u3042\u3081","#d8402c","#f6efe2"]];[[-1,-7.4],[1,-8.6],[-1,-27.4],[1,-29],[-1,-47.4],[1,-49]].forEach(([c,u],f)=>{Gx(i,c*4.7,u,-c*Math.PI/2,...o[f]),t.push([c*4.7,u,1.2])});let a=[],l=[],h=[];for(let c of[-1,1]){let u=[];for(let f=5;f>=-70;f-=2.5){let m=3.5-.35*Math.abs(Math.sin(f*Math.PI/10));u.push(new O(c*2.75,m+.3,f)),!(Math.abs(f)<1.3)&&(a.push(new Mn(.17,14,10).scale(1,1.3,1).translate(c*2.75,m,f)),l.push(new at(.09,.09,.05,10).translate(c*2.75,m+.22,f),new at(.09,.09,.05,10).translate(c*2.75,m-.22,f)))}h.push(new ln(new rn(u),90,.012,4));for(let f=5;f>=-70;f-=10)l.push(new at(.05,.06,3.9,8).translate(c*2.75,1.95,f))}let d=new Ye(tt(a),new nn({color:new ze(1.35,.42,.16)}));i.add(d),yt(i,tt([...l,...h]),new it({color:2759956,roughness:.8}));for(let c of[-1,1])for(let u=5;u>=-70;u-=10)t.push([c*2.75,u,.12]);let g=[];for(let c of[-1,1])for(let u=26;u>-90;u-=6.5)g.push([c*A(22,29),u+A(-2,2),A(7,11),A(2.6,3.8)]);for(let c=0;c<14;c++)g.push([-34+c*5,Ca-26-A(0,5),A(9,13),A(3,4)]);for(let c=0;c<14;c++)g.push([-34+c*5,A(30,36),A(8,12),A(3,4)]);return ai(i,g,e?7:10),{A:t,akari:s.map(c=>({l:c,b:58})),suji:0,cho:0,owari:-70,ashi:(c,u)=>Math.abs(c)<1.8?.065:.02,seigen(c){c.x=Math.max(-3.6,Math.min(3.6,c.x)),c.z=Math.max(Ca-6,Math.min(14.5,c.z))},mae:c=>c.z<Ca-4.6&&Math.abs(c.x)<1.8,ugoku(c,u){n.forEach((f,m)=>{let p=1+.05*Math.sin(u*5.1+m*2)+.035*Math.sin(u*11.3+m);f.color.setRGB(1.25*p,1.02*p,.8*p)})},card:[[g1,"\u8ACF\u8A2A\u795E\u793E\u306E \u9CE5\u5C45","\u307E\u3064\u308A\u306E \u5165\u308A\u53E3",[0,1,-4],5.6,c=>{ji(c,0),S1(c,0)},Aa,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"],[x1,"\u706B\u306E \u5165\u3063\u305F \u5927\u63D0\u706F","6\u7D44\u3067 12\u306F\u308A\u3002\u5927\u304D\u3044 \u7269\u306F \u7D0410m",[0,1,-24],15.5,c=>{$u(c,0,0,0,0,0,{lit:.62})},Aa,"\u897F\u5C3E\u5E02\uFF08CC BY 4.0\uFF09"],[y1,"\u5927\u63D0\u706F\u306E \u8986\u3044","\u306F\u3057\u3054\u3067 \u306E\u307C\u3063\u3066 \u7D44\u307F\u305F\u3066\u308B",[0,1,-40],15.5,c=>{$u(c,0,0,0,0,1,{nashi:1})},Aa,"atsushi masegi\uFF08CC BY-SA 2.0\uFF09"],[w1,"\u8D64\u3044 \u3075\u3055","\u307E\u3064\u308A\u306E \u304B\u3056\u308A",[0,1,-54],2.3,c=>{Ju(c,-.36,2.2,0,1.25),Ju(c,.36,1.95,0,1.25),yt(c,be(1.5,.1,.1,0,2.22,0,.03),ct({c:10119740,s:4,b:.8}));for(let u of[-.7,.7])yt(c,be(.1,2.25,.1,u,1.12,0,.03),ct({c:10119740,s:4,b:.8}))},Aa,"Norio Nomura\uFF08CC BY-SA 2.0\uFF09"],[_1,"\u8ACF\u8A2A\u795E\u793E\u306E \u62DD\u6BBF","\u304B\u308F\u3089\u5C4B\u6839\u306E \u5927\u304D\u306A \u5EFA\u7269",[0,1,-78],10.5,c=>{uo(c,0)},Aa,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"]]}}};var E1="/nishio-rittai/w0-GJCUHU4N.webp";var T1="/nishio-rittai/w1-Q6HOOCLC.webp";var A1="/nishio-rittai/w2-H2VGS46M.webp";var C1="/nishio-rittai/w3-TRKVGE7E.webp";var R1="/nishio-rittai/w4-BHB4MYGU.webp";var I1="\u5E73\u539F\u306E\u6EDD\uFF08\u897F\u5C3E\u5E02\u5E73\u539F\u753A\uFF09",Vn=-60,On=-1.2,rs=i=>.5*Math.sin(i*.09),_o=i=>-3.75+.55*Math.sin(i*.21+1)+.3*Math.sin(i*.47),An=(i,e,t)=>(t=Math.max(0,Math.min(1,(t-i)/(e-i))),t*t*(3-2*t)),Ra=(i,e,t)=>{let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},Kx=[.2,.29,.36,.58,.3,.56];function tf(i,e){let t=i+.22*Math.sin(e*1.7),n=e+.18*Math.sin(i*1.3),s=Math.floor(t),r=Math.floor(n),o=9,a=9,l=0;for(let h=s-1;h<s+2;h++)for(let d=r-1;d<r+2;d++){let g=t-h-.15-.7*Ra(h,d,1),c=n-d-.15-.7*Ra(h,d,2),u=Math.max(Math.abs(g),Math.abs(c))*.93+Math.hypot(g,c)*.07;u<o?(a=o,o=u,l=Ra(h,d,3)-.5+g*(Ra(h,d,4)-.5)*1.1+c*(Ra(h,d,5)-.5)*.9):u<a&&(a=u)}return l-.3*(1-An(0,.1,a-o))}var os=i=>4.9+.55*Math.exp(-Math.pow((i-On)/1.1,2))+.45*Math.sin(i*.8+.6)-.9*An(-3.5,-8,i)+.5*An(3,8,i)-.12*Math.exp(-Math.pow((i-On)/.22,2)),hi=(i,e)=>Vn+tf(i*.62,e*.95)*.72+tf(i*1.7+7,e*2.6+3)*.27-e*.16+1.7*(1-An(.2,2.1,e))+.9*Math.exp(-Math.pow((i-On-.25)/1.6,2))*(1-An(.4,2.6,e))-.42*Math.exp(-Math.pow((i-On)/.55,2))*An(1.3,2.6,e)-.035*i*i*.4;function D1(i,e,t=30,n=10.5,s=0){let r=t<9?90:e?170:260,o=t<9?90:e?100:150,a=[],l=[];for(let f=0;f<=o;f++)for(let m=0;m<=r;m++){let p=s-t/2+t*m/r,_=-.9+n*f/o,y=os(p),M=Math.max(0,_-y),v=Math.min(_,y)+M*.1+(M>0?tf(p*.8,_*.8)*.25*An(0,.8,M):0);a.push(p,v,hi(p,Math.min(_,y))-M)}for(let f=0;f<o;f++)for(let m=0;m<r;m++){let p=f*(r+1)+m,_=p+r+1;l.push(p,p+1,_,_,p+1,_+1)}let h=new Et;h.setAttribute("position",new et(a,3)),h.setIndex(l),h.computeVertexNormals();let d=`(exp(-pow((vW.x-(${On.toFixed(2)}))/(.42+1.5*smoothstep(2.6,.3,vW.y)),2.))*smoothstep(6.,5.,vW.y))`,g=ct({c:11050123,s:.42,b:1.7,r:.92,lo:.42,hi:1.4,moss:.8,tint:".86,.80,.68",ue:`{float q=${d};float ko=smoothstep(.42,.62,gA.r*.5+A.a*.6)*smoothstep(.05,.45,q)*(1.-smoothstep(.75,1.,q));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.10,.018)*(.6+1.6*gA.r),ko*.85);diffuseColor.rgb*=mix(1.,.34,smoothstep(.1,.7,q));diffuseColor.rgb*=mix(.5,1.,smoothstep(-.3,.6,vW.y));}`}),c=g.onBeforeCompile;g.onBeforeCompile=(f,m)=>{c(f,m),f.fragmentShader=f.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.20,smoothstep(.15,.7,${d}));`)};let u=new Ye(h,g);u.castShadow=u.receiveShadow=!0,i.add(u)}var Zx=(i=16,e=30,t=22)=>{let n=[];for(let a=0;a<i;a++){let l=new O(A(-1,1),A(-1,1),A(-1,1)).normalize();n.push([l,A(.62,.98)])}let s=new Mn(1,e,t),r=s.attributes.position,o=new O;for(let a=0;a<r.count;a++){o.fromBufferAttribute(r,a).normalize();let l=1.05;for(let[h,d]of n){let g=o.dot(h);g>.05&&(l=Math.min(l,d/g))}l+=.03*Math.sin(o.x*9+o.y*7)*Math.sin(o.z*8),r.setXYZ(a,o.x*l,o.y*l,o.z*l)}return s.computeVertexNormals(),s},nf=(i={})=>ct({c:9998463,s:.7,b:1.6,r:.9,lo:.4,hi:1.45,moss:.85,tint:".86,.84,.7",...i});function ju(i,e,t=nf(),n=5){let s=[];for(let l=0;l<n;l++)s.push(Zx());let r=new _t,o=new Kt,a=new xn;s.forEach((l,h)=>{let d=e.filter((c,u)=>u%n===h);if(!d.length)return;let g=new Zt(l,t,d.length);d.forEach(([c,u,f,m,p=.7],_)=>g.setMatrixAt(_,r.compose(new O(c,u,f),o.setFromEuler(a.set(A(-.25,.25),xt()*6.3,A(-.25,.25))),new O(m*A(.85,1.25),m*p,m)))),g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,i.add(g)})}var Qx=(i={})=>new Jt({transparent:!0,depthWrite:!1,side:Mt,uniforms:{uN:Wt.noi,uT:Wt.t,k:{value:i.k??1},a0:{value:i.a??.9},se:{value:i.se??0},sp:{value:i.sp??.42}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D uN;uniform float uT,k,a0,se,sp;void main(){float y=u.y*k;float f=y+y*y*.12;float a=texture2D(uN,vec2(u.x*.21+se,f*.10-uT*sp*.55)).r,b=texture2D(uN,vec2(u.x*.63+se*2.,f*.17-uT*sp)).r,c=texture2D(uN,vec2(u.x*1.3-se,f*.42-uT*sp*1.5)).r;float n=a*.45+b*.4+c*.25;float e=smoothstep(0.,.28,u.x)*smoothstep(1.,.72,u.x);float w=smoothstep(.42,.74,n+.22*e-.08);float al=(w*.92+.20)*e*a0*smoothstep(0.,.02,u.y)*smoothstep(1.,.93,u.y);gl_FragColor=vec4(mix(vec3(.20,.34,.40),vec3(1.12,1.20,1.22),w),al);}"});function xo(i,e,t,n,s){let o=[],a=[],l=[],h=0,d=null;for(let u=0;u<=t;u++){let f=u/t,m=e(f);d&&(h+=Math.hypot(m[1]-d[1],m[2]-d[2])),d=m;for(let p=0;p<=8;p++){let _=p/8-.5,y=m[0]+_*n(f);o.push(y,m[1],m[2]+(m[3]?m[3](y,f):0)+.05*Math.cos(_*3.14)),a.push(p/8,f)}}for(let u=0;u<t;u++)for(let f=0;f<8;f++){let m=u*9+f,p=m+8+1;l.push(m,p,m+1,p,p+1,m+1)}let g=new Et;g.setAttribute("position",new et(o,3)),g.setAttribute("uv",new et(a,2)),g.setIndex(l);let c=new Ye(g,Qx({k:h,...s}));return c.renderOrder=3,i.add(c),c}var Ia=(i,e,t,n,s,r=[])=>{let o=new it({color:1454122,roughness:.12,transparent:!0,opacity:.74,envMapIntensity:.8});o.onBeforeCompile=l=>{l.uniforms.uN=Wt.noi,l.uniforms.uT=Wt.t,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;uniform sampler2D uN;uniform float uT;float aw;`).replace("#include <normal_fragment_maps>",`{vec2 a=(texture2D(uN,vQ.xz*vec2(.35,.16)+vec2(uT*.01,-uT*.09)).gb-.5)*1.1+(texture2D(uN,vQ.xz*vec2(.9,.45)+vec2(-uT*.02,-uT*.17)).gb-.5)*.8;aw=smoothstep(.66,.86,texture2D(uN,vQ.xz*vec2(.8,.28)-vec2(0.,uT*.12)).r)*.35;${r.map(([h,d,g])=>`{vec2 d=vQ.xz-vec2(${h.toFixed(2)},${d.toFixed(2)});float r=length(d);float e=exp(-r*${(1.1/g).toFixed(2)});a+=d/max(r,.05)*sin(r*13.-uT*8.)*e*.55;aw+=e*1.1*smoothstep(.35,.7,texture2D(uN,vQ.xz*1.4-d/max(r,.1)*uT*.25).r+e*.35);}`).join("")}normal=normalize((viewMatrix*vec4(normalize(vec3(a.x*.8,1.,a.y*.8)),0.)).xyz);}`).replace("#include <opaque_fragment>",`outgoingLight=mix(min(outgoingLight,vec3(1.3)),vec3(.86,.94,.96),clamp(aw,0.,.9));diffuseColor.a=mix(diffuseColor.a,1.,clamp(aw,0.,1.));
#include <opaque_fragment>`)},o.customProgramCacheKey=()=>"ike"+JSON.stringify(r);let a=new Ye(e,o);return a.position.set(t,n,s),a.receiveShadow=!0,a.renderOrder=1,i.add(a),a},$x=()=>Ht(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)});function P1(i,e,t,n,s,r,o){let a=new Float32Array(e*3),l=new Float32Array(e*4);for(let g=0;g<e;g++)a.set([t+A(-r,r),n,s+A(-.2,.3)],g*3),l.set([A(-1,1)*o*.6,A(.7,1.6)*o,A(.1,1)*o*.7,xt()],g*4);let h=new Et;h.setAttribute("position",new fn(a,3)),h.setAttribute("q",new fn(l,4));let d=new Ds(h,new Jt({transparent:!0,depthWrite:!1,uniforms:{uT:Wt.t},vertexShader:"attribute vec4 q;uniform float uT;varying float a;void main(){float t=fract(uT*1.15+q.w)*.85;vec3 p=position+q.xyz*t+vec3(0.,-4.9*t*t,0.);vec4 e=modelViewMatrix*vec4(p,1.);a=smoothstep(.85,.3,t);gl_PointSize=clamp(38./max(.5,-e.z),1.5,9.)*(.6+q.w*.8);gl_Position=projectionMatrix*e;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.05,1.15,1.18),smoothstep(1.,.2,d)*a*.75);}"}));d.frustumCulled=!1,d.renderOrder=4,i.add(d)}var Jx=()=>Ht(256,64,(i,e,t)=>{i.strokeStyle="#6f8a35",i.lineWidth=3,i.beginPath(),i.moveTo(0,32),i.lineTo(e,32),i.stroke();for(let n=0;n<30;n++){let s=6+n*8.2,r=29*Math.sin(Math.min(1,(1-n/30)*1.35)*1.57)*Math.min(1,.45+n/6);for(let o of[-1,1])i.fillStyle=`hsl(${A(82,104)},${A(42,58)}%,${A(36,58)}%)`,i.beginPath(),i.moveTo(s,32),i.quadraticCurveTo(s+5,32+o*r*.5,s+9,32+o*r),i.quadraticCurveTo(s+9,32+o*r*.4,s+8,32),i.fill()}});function Da(i,e){let t=[];for(let d=0;d<8;d++){let g=d/8*6.283+A(-.2,.2),c=A(.75,1.1),u=A(.5,.95),f=new Bt(1,.26,7,1),m=f.attributes.position;for(let _=0;_<m.count;_++){let y=m.getX(_)+.5,M=m.getY(_),v=y*c*.9,E=u*c*(y*1.25-y*y*1.15)+.02-Math.abs(M)*.25;m.setXYZ(_,Math.cos(g)*v-Math.sin(g)*M,E,Math.sin(g)*v+Math.cos(g)*M)}f.computeVertexNormals();let p=f.attributes.normal;for(let _=0;_<p.count;_++)p.setXYZ(_,m.getX(_)*.5,1,m.getZ(_)*.5);t.push(f)}let s=Jx(),r=new Zt(tt(t),vs(s,16777215,".012"),e.length),o=new _t,a=new Kt,l=new xn,h=new ze;e.forEach(([d,g,c,u,f=0],m)=>{r.setMatrixAt(m,o.compose(new O(d,g,c),a.setFromEuler(l.set(f,xt()*6.3,0,"XYZ")),new O(u,u,u))),r.setColorAt(m,h.setHSL(A(.2,.29),A(.4,.65),A(.32,.55)))}),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,i.add(r)}function ef(i,e,t,n,s=1,r=0){let o=new It,a=[],l=[],h=[],d=ct({c:9067064,sx:5,sy:1,sz:5,b:.9,lo:.55,hi:1.4}),g=be;a.push(g(1.72,.1,1.3,0,.12,0,.02));for(let u of[-.72,.72])for(let f of[-.5,.5])a.push(g(.11,1.15,.11,u,.68,f,.015));a.push(g(1.75,.1,.12,0,1.2,.5),g(1.75,.1,.12,0,1.2,-.5),g(1.3,.07,.1,0,.3,.36),g(1.3,.07,.1,0,1.04,.36));for(let u=0;u<8;u++)l.push(g(.155,.74,.05,-.56+u*.16,.67,.34,.008));l.push(g(.05,.95,.9,-.68,.66,-.08),g(.05,.95,.9,.68,.66,-.08),g(1.4,.95,.05,0,.66,-.5));for(let u of[-.09,.09])a.push(new ms(.045,.012,6,14).translate(u,.68,.385));for(let u of[-1,1]){let f=u*.52,m=p=>p.rotateX(f).translate(0,1.72-.33,u*.56-0);h.push(m(g(2.25,.07,1.34,0,0,0,.02)));for(let p=0;p<=11;p++)h.push(m(new at(.052,.052,1.36,8).rotateX(Math.PI/2).translate(-1.08+p*.1965,.05,0)))}h.push(new at(.1,.1,2.32,12).rotateZ(Math.PI/2).translate(0,1.76,0));for(let u of[-1.16,1.16])h.push(new Mn(.13,12,8).translate(u,1.78,0));for(let u=0;u<9;u++)for(let f of[-1,1])a.push(g(.05,.05,.5,-.96+u*.24,1.17,f*.86,.01).rotateX(0));let c=new yn;c.moveTo(-.56,0),c.lineTo(0,.36),c.lineTo(.56,0);for(let u of[-.76,.72])l.push(new Fn(c,{depth:.05,bevelEnabled:!1}).rotateY(Math.PI/2).translate(u,1.24,0));yt(o,tt(a),d),yt(o,tt(l),ct({c:10514762,sx:7,sy:1,sz:7,b:.7,lo:.6,hi:1.3})),yt(o,tt(h),ct({c:10242612,s:2,b:.9,r:.6,lo:.5,hi:1.4,moss:.25})),o.position.set(e,t,n),o.rotation.y=r,o.scale.setScalar(s),i.add(o)}var jx=i=>Ht(256,1024,(t,n,s)=>{t.clearRect(0,0,n,s),t.textAlign="center",t.textBaseline="middle",t.font='600 118px "Hiragino Mincho ProN","Yu Mincho",serif',t.fillStyle="#231f19",[...i].forEach((r,o)=>t.fillText(r,n/2,(o+.5)*s/i.length))});function ey(i){let e=[be(.42,1.55,.42,0,.72,0,.05),new Mn(.21,20,8,0,6.3,0,1.57).scale(1,.5,1).translate(0,1.47,0)];yt(i,tt(e),nf({c:11577492,s:2.4,moss:.35,b:.9}));let t=new Ye(new Bt(.3,1.18).translate(0,.85,.2145),new it({map:jx("\u5E73\u539F\u6751\u9053\u8DEF\u5143\u6A19"),transparent:!0,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2}));i.add(t)}function ty(i,e,t,n,s,r){let o=[],l=ct({c:11117660,sx:6,sy:6,sz:6,b:.4,r:.5,lo:.7,hi:1.25}),h=[];for(let d=0;d<12;d++){let g=t+(n-t)*(d+.5)/12,c=s+A(-.03,.03),u=1.25;o.push(new at(.052,.048,u,10,1,!0).rotateZ(Math.PI/2+.1).translate(e+.1,c,g));for(let m of[-.25,.2])h.push(new ms(.053,.008,5,12).rotateY(Math.PI/2).translate(e+.1+m,c+m*.1,g));let f=new It;xo(f,m=>[0,-m*(c-r-.06),.38*Math.sqrt(m)+.02],14,m=>.055+.05*m,{se:d*.37,a:1,sp:.6}),f.rotation.y=-Math.PI/2,f.position.set(e-.52,c-.06,g),i.add(f)}o.push(new at(.09,.09,t-n+.7,12).rotateX(Math.PI/2).translate(e+.55,s+.09,(t+n)/2),new at(.05,.05,t-n+.5,10).rotateX(Math.PI/2).translate(e-.02,s-.1,(t+n)/2));for(let d of[t+.12,(t+n)/2,n-.12])o.push(new at(.055,.06,s,10).translate(e-.02,s/2,d));l.side=Mt,yt(i,tt(o),l),yt(i,tt(h),ct({c:8157758,s:3,b:.3}))}var O1={na:"\u5E73\u539F\u306E\u6EDD",hi:"\u897F\u5C3E\u5E02\u5E73\u539F\u753A",ten:{sun:[-.5,.74,.36],k0:[.17,.25,.2],k1:[.34,.4,.24],k2:[.8,.76,.44],k3:[.6,.5,.25],kd:[.003,.01],s0:[.62,.74,.62],s1:[.22,.42,.7],s2:[1,.95,.7],m0:[.8,.86,.86],m1:[1.4,1.35,1.2],sc:[1,.9,.66],si:5,h0:[.62,.8,.78],h1:[.18,.22,.09],hi:1,env:.75,moya:[.2,.26,.2],mo:.35,suji:[.5,.52,.28],ha:10467402,hg:[.05,.07],ex:1.02},tsukuru(i,e){let s=(m,p)=>{let _=Math.abs(m-_o(p)),y=Math.max(0,Math.abs(m+(m<0?1.6:0))-(m<0?5.2:3.6)),M=.12*Math.sin(m*1.3+p*.6)*Math.sin(p*.9-m*.4),v=Math.min(9,Math.pow(y,1.25)*.34)+M*An(1.4,3,Math.abs(m-rs(p)))-.02;v-=.72*(1-An(.55,1.55,_))*An(-59.5,-57.5,p),v+=1.95*An(4.1,4.9,m)*(1-An(6,9,m))*An(-29.200000000000003,-28,p)*(1-An(-22,-20.799999999999997,p));let E=Math.hypot((m+1.3)/5.4,(p+55.9)/3);return v-=.62*(1-An(.62,1,E)),v+5.1*An(-61.6,-63.6,p)*(1-An(9,15,Math.abs(m)))};Tn(s),ts(i,{w:84,d:120,z:-30,nw:e?170:230,nd:e?230:320,ue:`{float d=abs(vW.x-.5*sin(vW.z*.09)+.25*(A.a-.5));vec3 tu=mix(vec3(.055,.036,.020),vec3(.21,.145,.085),gA.r);vec3 ko=mix(vec3(.022,.045,.010),vec3(.115,.175,.035),gA.r);float q=smoothstep(.36,.60,A.a*.7+gA.r*.4);vec3 e=mix(tu,ko,q);${fo}float mi=smoothstep(1.55,1.05,d)*smoothstep(-53.,-50.5,vW.z);ja=mix(ja,ja*vec3(1.1,.94,.74),.8);e=mix(e,ja*.72+tu*.35,mi);G+=vec3(j.y-.5,0.,j.z-.5)*mi*1.3;float nu=smoothstep(-.12,-.38,vW.y);e=mix(e,mix(vec3(.03,.032,.026),vec3(.15,.14,.11),gA.r),nu);diffuseColor.rgb=e;}`}),D1(i,e);let r=os(On)+.02,o=m=>p=>{let _=r-(r-0)*p;return[On+.06*Math.sin(p*5+m)+m*.05,_,.1+m*.03,y=>Math.max(hi(y,_),hi(y,_+.12),hi(On,_))]},a=(m,p)=>_=>m+.16*_+p*Math.pow(An(.62,1,_),1.3);xo(i,o(0),e?60:90,a(.42,1.5),{se:.1,sp:.36,a:.72}),xo(i,o(1),e?60:90,a(.24,.9),{se:.55,sp:.5,a:1}),xo(i,o(-1),e?60:90,a(.12,2.1),{se:.83,sp:.44,a:.55});let l=hi(On,0)+.35;P1(i,e?150:300,On,.02,l,.75,1.5),P1(i,e?60:120,On,1.9,hi(On,1.9)+.12,.2,.9),Ia(i,new Ki(1,48).rotateX(-Math.PI/2).scale(5.6,1,3.5),-1.3,-.2,-56.4,[[On,l-.1,1]]);{let m=[],p=[];for(let M=0;M<=150;M++){let v=30-M*.56;for(let E of[-1.5,1.5])m.push(_o(v)+E,-.27+(v<-51?.04*An(-51,-54,v):0),v)}for(let M=0;M<150;M++){let v=M*2;p.push(v,v+1,v+2,v+1,v+3,v+2)}let y=new Et;y.setAttribute("position",new et(m,3)),y.setIndex(p),y.computeVertexNormals(),Ia(i,y,0,0,0)}let h=$x(),d=[];for(let m=0;m<(e?9:16);m++){let p=new di(new ri({map:h,color:15267058,transparent:!0,opacity:.1,depthWrite:!1,fog:!1}));p.userData=[xt(),A(-1.4,1.4),A(1.2,2.6)],p.renderOrder=5,i.add(p),d.push(p)}ef(i,2.35,os(2.35)+.06,hi(2.35,os(2.35))-1.05,.86,-.22);let g=[];for(let m=0;m<46;m++){let p=A(-.15,3.3),_=A(.98,1.12);g.push([-1.3+Math.cos(p)*5.6*_,A(-.22,0),-56.3+Math.sin(p)*3.4*_,A(.28,.72),A(.5,.8)])}for(let m=27;m>-52;m-=.62){let p=xt()<.5?-1:1;g.push([_o(m)+p*A(1.05,1.75),A(-.32,-.05),m,A(.16,.52),A(.5,.8)]),xt()<.22&&g.push([_o(m)+A(-.6,.6),-.36,m,A(.2,.42),.7])}for(let m=0;m<26;m++){let p=A(24,-50),_=xt()<.5?-1:1;g.push([_<0?A(-10,-6.4):A(3.6,9),0,p,A(.4,1.3),A(.6,.9)])}for(let m of g.slice(-26))m[1]=s(m[0],m[2])+m[3]*.1;for(let m=0;m<34;m++)g.push([4.35+A(-.15,.55),A(.1,1.75),A(-22.4+.3,-27.6-.3),A(.34,.62),A(.55,.85)]);for(let m=-22.4+.5;m>-27.6-.5;m-=.44)g.push([2.72+A(-.08,.08),.04,m,A(.2,.32),.8]);for(let m of[-22.4+.6,-27.6-.6])for(let p=2.9;p<4.3;p+=.42)g.push([p,.06,m,A(.22,.36),.9]);g.push([4.6,6,Vn-3.2,2.5,1],[2.6,6.3,Vn-4,2.3,1.05],[6.6,5.8,Vn-3.4,2,.9],[On-.75,5.35,Vn-1.5,.62,.9],[On+.8,5.3,Vn-1.55,.55,.85],[-6.5,4.6,Vn-2.4,1.5,.8],[3.6,.1,Vn+3.6,.8,.7],[-6.9,.2,Vn+3.2,1.3,.8]),ju(i,g),yt(i,tt([be(1.5,.2,.62,1.55,.66,Vn+2.75,.06),be(.26,.72,.42,1.02,.26,Vn+2.75,.05),be(.26,.72,.42,2.1,.26,Vn+2.75,.05)]),nf({moss:1})),ty(i,3.95,-22.4,-27.6,1.95,.16),Ia(i,new Bt(1.7,-22.4- -27.6+.9).rotateX(-Math.PI/2),3.45,.14,(-22.4+-27.6)/2,[]);let c=[];for(let m=0;m<(e?240:420);m++){let p=A(26,-54),_=xt()<.5?A(-10,-5.2):A(2,9);Math.abs(_-_o(p))<1.2||_<5&&_>2&&p<-22.4+1&&p>-27.6-1||c.push([_,s(_,p),p,A(.45,1.05)])}for(let m=0;m<70;m++){let p=A(-10,11),_=A(1.4,5.4);Math.abs(p-On)<1||_>os(p)-.1||c.push([p,_,hi(p,_)+.03,A(.25,.6),.75])}for(let m=0;m<60;m++){let p=A(-11,12);Math.abs(p-On)<.7||Math.abs(p-2.35)<1.1||c.push([p,os(p)+.05,hi(p,os(p))-A(.1,1.4),A(.4,.9)])}for(let m=0;m<40;m++)c.push([A(4.5,6),1.98,A(-22.4,-27.6),A(.4,.8)]);Da(i,c),es(i,e?9e3:18e3,{z0:27,z1:-52,s:.72,ok:(m,p)=>Math.abs(m-_o(p))>1.35&&Math.abs(m-rs(p))>1.55&&!(m>2.4&&m<4.7&&p<-22.4+.9&&p>-27.6-.9)});let u=[],f=[];for(let m=27;m>-56;m-=5.2)if(u.push([A(-8.6,-6.6),m+A(-1.4,1.4),A(8,12),A(2.5,3.5)],[A(-15,-11),m+A(-2,2),A(9,13),A(3,4)],[A(10,15),m+A(-2,2),A(8,12),A(3,4)]),m>-22.4+2||m<-27.6-2){let p=A(4.3,6.2),_=m+A(-1,1);u.push([p,_,A(8,11.5),A(2.5,3.4)]),f.push([p,_,.4])}for(let m=0;m<13;m++)u.push([-15+m*2.6+A(-.8,.8),Vn-6-m%3*2.4,A(8,12.5),A(2.6,3.6)]);for(let m=0;m<9;m++)u.push([-16+m*4,33+A(-1,2),A(8,12),A(3,4)]);for(let m=0;m<34;m++){let p=A(24,-54);u.push([xt()<.55?A(-10,-6):A(5,10),p,A(.9,1.7),A(.7,1.2),1])}for(let m=0;m<12;m++){let p=A(-11,11);Math.abs(p-On)>1.2&&Math.abs(p-2.35)>1.4&&u.push([p,Vn-3.4,A(1,1.8),A(.7,1.1),1])}return ai(i,u,e?7:10,Kx),{A:f,akari:[],suji:1,cho:5,owari:-49.5,ashi:(m,p)=>Math.max(s(m,p)+.02,-.05),seigen(m){let p=An(-42,-48,m.z),_=rs(m.z);m.x=Math.max(_-1.5-p*.6,Math.min(_+1.5+p*1.8,m.x)),m.z=Math.max(-51.3,Math.min(14.5,m.z))},haba:m=>[rs(m)-2.7,rs(m)+2.3],mae:m=>m.z<-50.4,ugoku(m,p){for(let _ of d){let y=(_.userData[0]+p*.11)%1;_.position.set(On+_.userData[1]*(.5+y),.25+y*1.7,l+.2+y*1.6),_.scale.setScalar(_.userData[2]*(.6+y*.8)),_.material.opacity=.17*Math.sin(y*3.14)}},card:[[E1,"\u5E73\u539F\u306E \u5927\u6EDD","\u9AD8\u3055 5m\u3002\u85AC\u5E2B\u306E\u6EDD\u3068\u3082 \u3088\u3070\u308C\u308B",[rs(-46),1,-46],7.4,m=>{let p=new It;D1(p,1,6.2,8.2,.5),xo(p,o(0),60,a(.42,1.3),{se:.1,sp:.36,a:.8}),xo(p,o(1),60,a(.26,.8),{se:.55,sp:.5,a:1}),Ia(p,new Ki(1,40).rotateX(-Math.PI/2).scale(3,1,1.5),.5,.12,Vn+2.9,[]);let _=[];for(let y=0;y<13;y++)_.push([-2.5+y*.5,.12,Vn+4.2+A(-.15,.15),A(.25,.45),.7]);ju(p,_),ef(p,2.35,os(2.35)+.06,hi(2.35,os(2.35))-1.05,.86,-.22),Da(p,[[-2.2,os(-2.2),hi(-2.2,4)-.4,.7],[1.2,3.4,hi(1.2,3.4),.5,.7],[2.8,2.2,hi(2.8,2.2),.5,.7],[-2.3,2.4,hi(-2.3,2.4),.45,.7]]),p.position.set(-.5,0,-Vn-1.4),m.add(p)},I1,"Onaonan\uFF08CC BY-SA 3.0\uFF09"],[T1,"\u5CA9\u306E \u4E0A\u306E \u793E","\u6EDD\u306E \u3059\u3050 \u6A2A\u306B \u305F\u3064",[rs(-33)+.4,1,-33],3.1,m=>{ju(m,[[-.8,.1,0,.8,.45],[.7,.1,.1,.85,.45],[0,.05,.7,.7,.4],[0,.05,-.6,.8,.5]]),ef(m,0,.38,0,1,0),Da(m,[[-1.15,.3,.5,.45],[1.2,.3,.5,.4]])},I1,"Onaonan\uFF08CC BY-SA 3.0\uFF09"],[A1,"\u5E73\u539F\u6751\u306E \u9053\u8DEF\u5143\u6A19","\u3080\u304B\u3057\u306E \u6751\u306E \u9053\u306E \u3057\u308B\u3057",[rs(-1),1,-1],1.9,m=>{ey(m),Da(m,[[-.5,0,-.15,.5],[.52,0,-.1,.45],[-.35,0,.35,.28]])},"\u897F\u5C3E\u5E02\u5E73\u539F\u753A","Charidri\uFF08CC0\uFF09"],[R1,"\u307B\u305F\u308B\u306E \u3068\u3076 \u91CC","6\u6708\u306E \u591C\u3002\u7D75\u306F \u305D\u3046\u305E\u3046\u306E \u3082\u306E",[rs(-18)-.3,1,-18],4.6,m=>{Ia(m,new Bt(1.7,4).rotateX(-Math.PI/2),-.7,.08,0,[]);let p=[];for(let y=0;y<13;y++)p.push(be(1,.06,.26,1.05,.38,-1.8+y*.3,.01));for(let y=0;y<5;y++)for(let M of[.6,1.5])p.push(be(.08,.85,.08,M,.42,-1.7+y*.85,.01));for(let y of[.6,1.5])p.push(be(.06,.06,3.6,y,.82,0,.01));yt(m,tt(p),ct({c:8016948,sx:5,sy:5,sz:.8,b:.8})),Da(m,Array.from({length:12},(y,M)=>[M%2?-1.75+A(-.2,.2):.25,.03,-1.8+M*.33,A(.4,.65)]));let _=new nn({color:new ze(1.9,2.3,.5)});yt(m,tt(Array.from({length:26},()=>new Mn(.035,8,6).translate(A(-1.9,1.6),A(.4,2.2),A(-1.8,1.8)))),_,0,0,0,{c:!1})},"\u5E73\u539F\u30B2\u30F3\u30B8\u30DC\u30BF\u30EB\u306E\u91CC\uFF08\u897F\u5C3E\u5E02\uFF09","\u306B\u3057\u304A\u3055\u3093\u307DGO"],[C1,"\u79CB\u306E \u5E73\u539F\u306E \u68EE","\u7A7A\u304B\u3089 \u898B\u305F \u68EE\u3002\u79CB\u306F \u8272\u3065\u304F",[rs(8),1,8-.5],6.4,m=>{let p=[];for(let M=0;M<16;M++)p.push([-2.2+M%4*1.45+A(-.3,.3),-2.2+Math.floor(M/4)*1.45+A(-.3,.3),A(1.6,2.7),A(.62,.85)]);let _=new It,y=Sn;Tn(()=>0),ai(_,p.filter((M,v)=>v%2),7,[.03,.09,.6,.8,.38,.55]),ai(_,p.filter((M,v)=>!(v%2)),7,[.17,.27,.4,.6,.3,.5]),Tn(y),m.add(_)},"\u897F\u5C3E\u5E02\u5E73\u539F\u753A","\u56FD\u571F\u5730\u7406\u9662\u306E \u7A7A\u4E2D\u5199\u771F"]]}}};var sf=[["\u897F\u5C3E\u5E02\u6B74\u53F2\u516C\u5712","f",34.866111,137.0475],["\u897F\u5C3E\u5E02\u5CA9\u702C\u6587\u5EAB","f",34.874389,137.053861],["\u4F0A\u6587\u795E\u793E","j",34.870222,137.057389],["\u5EB7\u5168\u5BFA","t",34.869028,137.054389],["\u76DB\u5DCC\u5BFA","t",34.871944,137.0525],["\u4E45\u9EBB\u4E45\u795E\u793E","j",34.876111,137.073889],["\u516B\u30C4\u9762\u5C71","f",34.877354,137.074539],["\u5B9F\u76F8\u5BFA","t",34.876417,137.036333],["\u9577\u5713\u5BFA","t",34.873415,137.122862],["\u990A\u5BFF\u5BFA","t",34.847806,137.027472],["\u5BFA\u6D25\u516B\u5E61\u793E","j",34.841389,137.013889],["\u9053\u306E\u99C5\u306B\u3057\u304A\u5CA1\u30CE\u5C71","f",34.87678,137.08314],["\u897F\u5C3E\u99C5","e",34.863889,137.057778],["\u7A32\u8377\u5C71\u8336\u5712\u516C\u5712","f",34.88184,137.041995],["\u7D05\u6A39\u9662","t",34.880573,137.035217],["\u71B1\u6C60\u516B\u5E61\u793E","j",34.839443,137.042282],["\u4E00\u8272\u3055\u304B\u306A\u5E83\u5834","f",34.794428,137.014115],["\u4E00\u8272\u6E2F","f",34.794466,137.015547],["\u4E09\u6CB3\u4E00\u8272\u8ACF\u8A2A\u795E\u793E","j",34.8085,137.022806],["\u5B89\u4F11\u5BFA","t",34.811722,137.024417],["\u8863\u5D0E\u6D77\u5CB8","f",34.775954,137.040153],["\u5D07\u904B\u5BFA","t",34.726694,137.033722],["\u5927\u6D66\u6D77\u6C34\u6D74\u5834","f",34.722866,137.04579],["\u516B\u5294\u795E\u793E\u30FB\u795E\u660E\u793E","j",34.722417,137.04875],["\u83EF\u8535\u5BFA","t",34.84275,137.0815],["\u6771\u6761\u57CE\u8DE1","f",34.835,137.090556],["\u6E90\u5FB3\u5BFA","t",34.832855,137.068356],["\u91D1\u84EE\u5BFA","t",34.809367,137.07285],["\u5409\u826F\u5409\u7530\u99C5","e",34.79438,137.071011],["\u6B63\u6CD5\u5BFA\u53E4\u58B3","f",34.789444,137.085556],["\u5409\u826F\u30EF\u30A4\u30AD\u30AD\u30D3\u30FC\u30C1","f",34.781273,137.096084],["\u5E61\u982D\u795E\u793E","j",34.778111,137.087472],["\u897F\u5E61\u8C46\u99C5","e",34.792444,137.121181],["\u5BFA\u90E8\u57CE\u5740","f",34.78905,137.12318],["\u6771\u5E61\u8C46\u99C5","e",34.789444,137.145833],["\u5999\u5584\u5BFA","t",34.78894,137.146029],["\u3053\u3069\u3082\u306E\u56FD\u99C5","e",34.788611,137.163056],["\u9CE5\u7FBD\u795E\u660E\u793E","j",34.80127,137.101974],["\u5B89\u6CF0\u5BFA","t",34.792561,137.129608],["\u798F\u6CC9\u5BFA","t",34.832672,137.069992],["\u5E38\u798F\u5BFA","t",34.830536,137.014816],["\u6D44\u540D\u5BFA","t",34.84185,137.021362],["\u898B\u5F71\u5C71\u7A74\u5F18\u6CD5","f",34.794975,137.120041],["\u4E2D\u7551\u516B\u5E61\u793E","j",34.872265,137.014618],["\u4E0A\u6C38\u826F\u795E\u660E\u793E","j",34.875057,137.11409],["\u52DD\u5C71\u5BFA","t",34.869911,137.054947],["\u897F\u6797\u5BFA","t",34.842724,137.089752],["\u9AD8\u5009\u795E\u793E","j",34.82534,137.045914],["\u3068\u3046\u3066\u3044\u5C71\u53E4\u58B3","f",34.792233,137.148605],["\u5929\u7AF9\u795E\u793E","j",34.830273,137.059875],["\u702C\u9580\u795E\u793E","j",34.84217,137.09014],["\u82B1\u5CB3\u5BFA","t",34.84331,137.082246],["\u5186\u878D\u5BFA","t",34.831657,137.122818],["\u897F\u798F\u5BFA\u9418\u697C","t",34.800183,137.067962],["\u52DD\u697D\u5BFA","t",34.805219,137.083409],["\u6075\u6BD4\u5BFF\u6D77\u6C34\u6D74\u5834","f",34.777023,137.088707],["\u5BFA\u90E8\u6D77\u6C34\u6D74\u5834","f",34.782768,137.129266],["\u6771\u5411\u5BFA","t",34.86388,137.10584],["\u6D44\u8CE2\u5BFA","t",34.86447,137.05167],["\u4E45\u9EBB\u4E45\u795E\u793E","j",34.87201,137.07049],["\u8CB4\u5E03\u5F4C\u795E\u793E","j",34.883675,137.051468],["\u7C73\u6D25\u795E\u793E","j",34.894932,137.057343],["\u666E\u5143\u5BFA","t",34.815262,137.020798]];var fr={sen:[{na:"\u897F\u5C3E\u7DDA",p:[[18.0195,4.6145,10.7],[18.0054,4.6286,10.8],[17.9913,4.6427,10.9],[17.9772,4.6567,11],[17.9631,4.6708,11.1],[17.949,4.6849,11.1],[17.9349,4.699,11.3],[17.9208,4.7131,11.3],[17.9067,4.7271,11.3],[17.8926,4.7412,11.3],[17.8785,4.7553,11.3],[17.8644,4.7694,11.4],[17.8503,4.7834,11.4],[17.8362,4.7975,11.4],[17.8221,4.8116,11.5],[17.808,4.8257,11.5],[17.7939,4.8397,11.6],[17.7798,4.8538,11.7],[17.7657,4.8679,11.7],[17.7516,4.882,11.7],[17.7375,4.8961,11.8],[17.7235,4.9102,11.8],[17.7095,4.9244,11.8],[17.6956,4.9386,11.7],[17.6817,4.9529,11.6],[17.6678,4.9671,11.5],[17.6538,4.9814,11.4],[17.6397,4.9955,11.3],[17.6254,5.0093,11.3],[17.6107,5.0227,11.2],[17.5959,5.036,11.1],[17.5813,5.0495,11.1],[17.567,5.0634,11],[17.5531,5.0776,11],[17.5391,5.0918,11],[17.5251,5.106,11],[17.5111,5.1202,11],[17.497,5.1343,11],[17.4829,5.1483,11],[17.4688,5.1624,10.9],[17.4546,5.1764,10.9],[17.4405,5.1904,10.9],[17.4263,5.2045,10.9],[17.4121,5.2185,11],[17.398,5.2325,11],[17.3838,5.2465,10.9],[17.3696,5.2605,10.8],[17.3555,5.2745,10.8],[17.3413,5.2885,10.8],[17.3273,5.3027,10.8],[17.3134,5.3169,10.8],[17.2995,5.3312,10.8],[17.2856,5.3455,10.9],[17.2719,5.3599,10.9],[17.2584,5.3746,10.9],[17.2452,5.3895,11],[17.2323,5.4047,11],[17.2198,5.4202,11],[17.2078,5.436,11],[17.1962,5.4522,10.9],[17.1851,5.4688,10.9],[17.1747,5.4857,10.8],[17.1648,5.503,10.7],[17.1554,5.5205,10.6],[17.1464,5.5383,10.5],[17.138,5.5563,10.5],[17.13,5.5746,10.4],[17.1225,5.593,10.4],[17.1155,5.6117,10.3],[17.1091,5.6305,10.3],[17.1031,5.6495,10.3],[17.0973,5.6685,10.3],[17.0918,5.6877,10.3],[17.0867,5.7069,10.3],[17.082,5.7263,10.4],[17.0776,5.7457,10.5],[17.0736,5.7652,10.7],[17.07,5.7848,10.8],[17.0669,5.8045,11],[17.0644,5.8242,11.3],[17.0625,5.844,11.6],[17.0611,5.8639,11.9],[17.0603,5.8838,12.2],[17.0599,5.9037,12.5],[17.06,5.9236,12.8],[17.0606,5.9435,13.2],[17.0618,5.9634,13.5],[17.0634,5.9832,13.8],[17.0656,6.003,14.2],[17.0681,6.0228,14.5],[17.071,6.0425,14.8],[17.0741,6.0622,15.1],[17.0773,6.0818,15.5],[17.0807,6.1015,15.8],[17.084,6.1211,16],[17.0874,6.1407,15.8],[17.0909,6.1604,15.5],[17.0943,6.18,15.1],[17.0978,6.1996,14.8],[17.1012,6.2192,14.5],[17.1046,6.2389,14.2],[17.1081,6.2585,13.8],[17.1115,6.2781,13.5],[17.1149,6.2977,13.2],[17.1184,6.3174,12.8],[17.1218,6.337,12.6],[17.1253,6.3566,12.7],[17.1287,6.3762,13],[17.1321,6.3959,13.3],[17.1356,6.4155,13.6],[17.139,6.4351,13.9],[17.1425,6.4547,14.3],[17.1459,6.4744,14.6],[17.1493,6.494,14.9],[17.1528,6.5136,15.3],[17.1562,6.5333,15.6],[17.1596,6.5529,15.9],[17.1631,6.5725,16.3],[17.1665,6.5921,16.6],[17.17,6.6118,16.9],[17.1734,6.6314,17.2],[17.1768,6.651,17.6],[17.1803,6.6706,17.9],[17.1837,6.6903,18.2],[17.1872,6.7099,18.6],[17.1906,6.7295,18.9],[17.194,6.7491,19.1],[17.1973,6.7688,18.9],[17.2005,6.7884,18.6],[17.2037,6.8081,18.2],[17.207,6.8278,17.9],[17.2102,6.8474,17.6],[17.2134,6.8671,17.2],[17.2166,6.8868,16.9],[17.2198,6.9064,16.6],[17.2232,6.9261,16.3],[17.2268,6.9457,15.9],[17.2305,6.9652,15.6],[17.2343,6.9848,15.3],[17.238,7.0044,14.9],[17.2416,7.024,14.6],[17.2451,7.0436,14.3],[17.2485,7.0632,13.9],[17.252,7.0828,13.6],[17.2555,7.1024,13.3],[17.259,7.1221,13],[17.2624,7.1417,12.6],[17.2659,7.1613,12.3],[17.2694,7.1809,12],[17.2729,7.2005,11.7],[17.2764,7.2201,11.4],[17.2799,7.2398,11.4],[17.2833,7.2594,11.3],[17.2868,7.279,11.2],[17.2903,7.2986,11.2],[17.2938,7.3182,11.1],[17.2973,7.3378,11.1],[17.3007,7.3575,11.1],[17.3042,7.3771,11.1],[17.3077,7.3967,11.1],[17.3112,7.4163,11.1],[17.3147,7.4359,11.1],[17.3182,7.4556,11.1],[17.3216,7.4752,11.1],[17.3251,7.4948,11.2],[17.3286,7.5144,11.2],[17.3321,7.534,11.2],[17.3355,7.5536,11.3],[17.339,7.5733,11.4],[17.3424,7.5929,11.4],[17.3458,7.6125,11.3],[17.3491,7.6322,11.3],[17.3525,7.6518,11.2],[17.3558,7.6715,11.2],[17.3592,7.6911,11.1],[17.3625,7.7107,11.1],[17.3659,7.7304,11.1],[17.3692,7.75,11],[17.3726,7.7697,11],[17.3759,7.7893,11],[17.3793,7.8089,11],[17.3826,7.8286,11],[17.386,7.8482,10.9],[17.3893,7.8679,10.9],[17.3927,7.8875,10.9],[17.396,7.9071,10.9],[17.3994,7.9268,11],[17.4027,7.9464,11],[17.4061,7.9661,11],[17.4094,7.9857,11],[17.4128,8.0053,11],[17.4163,8.025,11],[17.4197,8.0446,11],[17.4232,8.0642,11],[17.4267,8.0838,11.1],[17.4302,8.1034,11.1],[17.4336,8.1231,11.3],[17.4371,8.1427,11.3],[17.4406,8.1623,11.3],[17.4441,8.1819,11.3],[17.4477,8.2015,11.2],[17.4512,8.2211,11.2],[17.4548,8.2407,11.2],[17.4583,8.2603,11.1],[17.4619,8.2799,11.1],[17.4655,8.2995,11.1],[17.469,8.3191,11.2],[17.4726,8.3387,11.2],[17.4761,8.3583,11.1],[17.4796,8.378,11],[17.4831,8.3976,11],[17.4865,8.4172,10.9],[17.49,8.4368,10.9],[17.4934,8.4565,10.9],[17.4969,8.4761,10.9],[17.5003,8.4957,10.9],[17.5037,8.5153,10.9],[17.5072,8.535,10.9],[17.5106,8.5546,10.9],[17.5141,8.5742,10.9],[17.5175,8.5938,10.9],[17.5209,8.6135,10.9],[17.5244,8.6331,11],[17.5278,8.6527,11],[17.5313,8.6723,11.1],[17.5347,8.692,11.1],[17.5382,8.7116,11.2],[17.5416,8.7312,11.2],[17.545,8.7508,11.1],[17.5485,8.7704,10.9],[17.5519,8.7901,10.7],[17.5554,8.8097,10.5],[17.5588,8.8293,10.4],[17.5623,8.8489,10.2],[17.5657,8.8686,10],[17.5691,8.8882,9.8],[17.5726,8.9078,9.6],[17.5762,8.9274,9.4],[17.5798,8.947,9.3],[17.5835,8.9666,9.1],[17.5873,8.9862,9],[17.5909,9.0057,8.8],[17.5943,9.0254,8.7],[17.5977,9.045,8.6],[17.6011,9.0646,8.5],[17.6045,9.0843,8.4],[17.6079,9.1039,8.3],[17.6112,9.1235,8.2],[17.6146,9.1432,8.1],[17.6179,9.1628,8],[17.6213,9.1825,7.8],[17.6246,9.2021,7.7],[17.628,9.2217,7.6],[17.6314,9.2414,7.5],[17.6347,9.261,7.3],[17.6381,9.2807,7.2],[17.6414,9.3003,7.1],[17.6448,9.3199,7],[17.6481,9.3396,6.8],[17.6515,9.3592,6.7],[17.6549,9.3789,6.6],[17.6583,9.3985,6.4],[17.6617,9.4181,6.1],[17.6651,9.4377,5.9],[17.6684,9.4574,5.7],[17.6715,9.4771,5.5],[17.6743,9.4968,5.4],[17.6771,9.5165,5.3],[17.6799,9.5362,5.2],[17.6828,9.5559,5.1],[17.6858,9.5756,5.1],[17.6886,9.5953,5.1],[17.6909,9.6151,5.1],[17.6928,9.6349,5.1],[17.6943,9.6548,5.2],[17.6954,9.6747,5.5],[17.6959,9.6946,5.8],[17.6959,9.7145,6.1],[17.6955,9.7344,6.5],[17.695,9.7543,6.8],[17.6943,9.7742,7.1],[17.6933,9.7941,7.5],[17.692,9.814,7.8],[17.6903,9.8338,8.1],[17.6886,9.8537,8.5],[17.6867,9.8735,8.8],[17.6845,9.8933,9.1],[17.6819,9.913,9.4],[17.6789,9.9327,9.8],[17.6756,9.9524,10.1],[17.6718,9.9719,10.4],[17.6677,9.9914,10.8],[17.663,10.0108,11],[17.658,10.03,11.1],[17.6528,10.0493,11.1],[17.6473,10.0684,11.2],[17.6414,10.0874,11.2],[17.6349,10.1062,11.3],[17.628,10.1249,11.3],[17.6209,10.1435,11.4],[17.6138,10.1621,11.4],[17.6065,10.1806,11.5],[17.5986,10.1989,11.5],[17.5902,10.217,11.6],[17.5813,10.2348,11.6],[17.5721,10.2524,11.6],[17.5627,10.27,11.6],[17.5532,10.2875,11.6],[17.5436,10.305,11.6],[17.5339,10.3224,11.6],[17.524,10.3397,11.6],[17.5139,10.3568,11.6],[17.5037,10.3739,11.6],[17.4934,10.391,11.7],[17.4831,10.4081,11.7],[17.4728,10.4251,11.7],[17.4625,10.4422,11.8],[17.4523,10.4593,11.8],[17.442,10.4763,11.8],[17.4317,10.4934,11.8],[17.4213,10.5104,11.8],[17.411,10.5274,11.8],[17.4006,10.5444,11.7],[17.3901,10.5614,11.7],[17.3797,10.5784,11.7],[17.3695,10.5955,11.7],[17.3594,10.6126,11.7],[17.3495,10.6299,11.7],[17.3397,10.6473,11.8],[17.33,10.6647,11.9],[17.3202,10.6821,11.9],[17.3105,10.6995,11.9],[17.3007,10.7168,11.9],[17.2909,10.7341,11.8],[17.2808,10.7513,11.8],[17.2707,10.7685,11.7],[17.2604,10.7856,11.6],[17.2502,10.8026,11.4],[17.2399,10.8197,11.3],[17.2297,10.8368,11.2],[17.2194,10.8539,11.1],[17.2091,10.871,11.1],[17.1989,10.888,11.1],[17.1886,10.9051,11.1],[17.1783,10.9222,11.1],[17.1681,10.9393,11.1],[17.1578,10.9563,11.1],[17.1476,10.9734,11.1],[17.1373,10.9905,11.1],[17.127,11.0076,11.1],[17.1167,11.0246,11.1],[17.1065,11.0417,11.1],[17.0962,11.0588,11.1],[17.0859,11.0759,11.1],[17.0757,11.0929,11],[17.0654,11.11,11],[17.0551,11.1271,11],[17.0449,11.1442,11],[17.0346,11.1612,11],[17.0243,11.1783,11],[17.014,11.1954,10.9],[17.0038,11.2125,10.9],[16.9936,11.2296,10.9],[16.9834,11.2467,10.9],[16.9732,11.2638,10.9],[16.9631,11.281,10.8],[16.9529,11.2981,10.8],[16.9427,11.3152,10.8],[16.9325,11.3323,10.8],[16.9223,11.3495,10.8],[16.9121,11.3666,10.8],[16.902,11.3837,10.8],[16.8918,11.4008,10.8],[16.8816,11.418,10.8],[16.8714,11.4351,10.8],[16.8612,11.4522,10.8],[16.8511,11.4693,10.8],[16.8409,11.4865,10.8],[16.8307,11.5036,10.8],[16.8205,11.5207,10.8],[16.8103,11.5379,10.8],[16.8001,11.555,10.8],[16.79,11.5721,10.8],[16.7798,11.5892,10.8],[16.7696,11.6064,10.8],[16.7594,11.6235,10.8],[16.7492,11.6406,10.8],[16.7391,11.6577,10.8],[16.7289,11.6749,10.8],[16.7187,11.692,10.7],[16.7085,11.7091,10.7],[16.6983,11.7262,10.7],[16.6881,11.7433,10.7],[16.6779,11.7604,10.7],[16.6677,11.7775,10.7],[16.6574,11.7947,10.7],[16.6472,11.8118,10.7],[16.637,11.8289,10.7],[16.6268,11.846,10.7],[16.6166,11.8631,10.7],[16.6064,11.8802,10.7],[16.5962,11.8973,10.7],[16.586,11.9144,10.7],[16.5758,11.9315,10.7],[16.5656,11.9486,10.7],[16.5553,11.9657,10.7],[16.5451,11.9829,10.7],[16.5349,12,10.7],[16.5247,12.017,10.7],[16.5143,12.0341,10.7],[16.504,12.0511,10.7],[16.4936,12.0681,10.7],[16.4831,12.0851,10.7],[16.4727,12.1021,10.6],[16.4623,12.119,10.6],[16.4519,12.136,10.6],[16.4415,12.153,10.6],[16.4311,12.17,10.5],[16.4208,12.1871,10.5],[16.4106,12.2042,10.5],[16.4004,12.2213,10.4],[16.3904,12.2385,10.4],[16.3802,12.2557,10.4],[16.37,12.2727,10.3],[16.3596,12.2898,10.3],[16.3493,12.3068,10.3],[16.3389,12.3238,10.2],[16.3285,12.3408,10.2],[16.3181,12.3578,10.2],[16.3077,12.3748,10.2],[16.2974,12.3918,10.2],[16.287,12.4088,10.2],[16.2766,12.4258,10.1],[16.2662,12.4428,10.1],[16.2558,12.4598,10.1],[16.2455,12.4768,10.1],[16.2351,12.4938,10.1],[16.2247,12.5109,10.1],[16.2143,12.5279,10],[16.2039,12.5449,10],[16.1936,12.5619,10],[16.1832,12.5789,10],[16.1729,12.596,10],[16.1626,12.613,10],[16.1523,12.6301,10],[16.142,12.6471,10],[16.1317,12.6642,10],[16.1214,12.6813,10],[16.1111,12.6983,10],[16.1008,12.7154,10],[16.0906,12.7324,10.1],[16.0803,12.7495,10.1],[16.0702,12.7667,10.1],[16.0602,12.7839,10.1],[16.0503,12.8012,10.1],[16.0405,12.8185,10.1],[16.0307,12.8359,10.1],[16.0208,12.8532,10.1],[16.011,12.8705,10.1],[16.0011,12.8879,10.1],[15.9913,12.9052,10],[15.9813,12.9224,10],[15.9712,12.9396,10],[15.9608,12.9566,9.9],[15.9504,12.9736,9.9],[15.94,12.9905,9.9],[15.9295,13.0075,9.9],[15.9191,13.0245,9.9],[15.9086,13.0414,9.9],[15.8982,13.0584,9.9],[15.8878,13.0754,9.9],[15.8773,13.0924,9.9],[15.8669,13.1094,9.9],[15.8566,13.1264,9.9],[15.8464,13.1435,9.9],[15.8363,13.1607,9.9],[15.8262,13.1779,9.9],[15.8161,13.195,9.9],[15.8059,13.2121,9.9],[15.7956,13.2292,9.9],[15.7854,13.2463,9.9],[15.7751,13.2634,9.9],[15.7648,13.2804,10],[15.7545,13.2975,10],[15.7443,13.3146,10],[15.734,13.3316,10],[15.7237,13.3487,10],[15.7134,13.3658,10],[15.7031,13.3828,10],[15.6929,13.3999,10],[15.6826,13.417,10],[15.6723,13.4341,10],[15.662,13.4511,9.9],[15.6518,13.4682,9.9],[15.6415,13.4853,9.9],[15.6312,13.5023,9.9],[15.6209,13.5194,9.8],[15.6106,13.5365,9.8],[15.6004,13.5535,9.7],[15.5901,13.5706,9.7],[15.5798,13.5877,9.7],[15.5695,13.6047,9.6],[15.5592,13.6218,9.6],[15.549,13.6389,9.6],[15.5387,13.6559,9.5],[15.5284,13.673,9.5],[15.5181,13.6901,9.5],[15.5079,13.7072,9.5],[15.4976,13.7242,9.5],[15.4874,13.7413,9.5],[15.4772,13.7584,9.5],[15.4669,13.7755,9.5],[15.4567,13.7926,9.5],[15.4465,13.8097,9.5],[15.4363,13.8268,9.5],[15.426,13.8439,9.6],[15.4158,13.861,9.7],[15.4056,13.8781,9.8],[15.3953,13.8952,9.9],[15.3851,13.9123,10],[15.3749,13.9294,10],[15.3646,13.9465,9.8],[15.3543,13.9635,9.5],[15.344,13.9806,9.1],[15.3337,13.9977,8.8],[15.3235,14.0148,8.5],[15.3132,14.0319,8.2],[15.303,14.049,7.8],[15.2928,14.0661,7.5],[15.2826,14.0832,7.2],[15.2724,14.1003,6.8],[15.2622,14.1174,6.5],[15.2519,14.1345,6.2],[15.2417,14.1516,5.8],[15.2314,14.1686,5.5],[15.2212,14.1857,5.2],[15.2109,14.2028,4.9],[15.2008,14.22,4.5],[15.1908,14.2372,4.2],[15.1811,14.2546,3.9],[15.1717,14.2721,3.5],[15.1624,14.2898,3.2],[15.1533,14.3075,2.9],[15.1444,14.3253,2.6],[15.1358,14.3433,2.4],[15.1276,14.3615,2.3],[15.1199,14.3798,2.3],[15.1126,14.3983,2.2],[15.1057,14.417,2.3],[15.0992,14.4358,2.3],[15.0933,14.4549,2.3],[15.088,14.474,2.3],[15.0833,14.4934,2.2],[15.0791,14.5128,2.2],[15.0754,14.5324,2.2],[15.0722,14.5521,2.1],[15.0695,14.5718,2.1],[15.0672,14.5916,2.1],[15.0652,14.6114,2.1],[15.0634,14.6312,2.1],[15.0616,14.6511,2.2],[15.06,14.6709,2.2],[15.0584,14.6908,2.1],[15.0568,14.7106,2.1],[15.0552,14.7305,2],[15.0537,14.7504,2],[15.0521,14.7702,2],[15.0505,14.7901,2],[15.0489,14.81,2],[15.0474,14.8298,2],[15.0458,14.8497,2.1],[15.0442,14.8695,2.1],[15.0427,14.8894,2],[15.0411,14.9093,2],[15.0395,14.9291,2],[15.038,14.949,2],[15.0364,14.9689,2],[15.0348,14.9887,2],[15.0332,15.0086,2.2],[15.0315,15.0284,2.3],[15.0299,15.0483,2.4],[15.0282,15.0681,2.3],[15.0266,15.088,2.3],[15.0249,15.1079,2.3],[15.0233,15.1277,2.3],[15.0217,15.1476,2.3],[15.0201,15.1674,2.4],[15.0185,15.1873,2.3],[15.0169,15.2071,2.3],[15.0152,15.227,2.3],[15.0135,15.2468,2.3],[15.0118,15.2667,2.3],[15.0101,15.2866,2.4],[15.0085,15.3064,2.4],[15.0069,15.3263,2.4],[15.0054,15.3461,2.5],[15.0039,15.366,2.6],[15.0024,15.3859,2.6],[15.0008,15.4057,2.6],[14.9993,15.4256,2.6],[14.9977,15.4455,2.6],[14.9962,15.4653,2.7],[14.9946,15.4852,2.7],[14.993,15.5051,2.7],[14.9915,15.5249,2.7],[14.9899,15.5448,2.7],[14.9883,15.5646,2.7],[14.9867,15.5845,2.6],[14.985,15.6044,2.6],[14.9833,15.6242,2.6],[14.9816,15.644,2.6],[14.9798,15.6639,2.6],[14.9781,15.6837,2.5],[14.9763,15.7036,2.5],[14.9745,15.7234,2.4],[14.9728,15.7433,2.4],[14.9711,15.7631,2.3],[14.9695,15.783,2.3],[14.9679,15.8028,2.3],[14.9663,15.8227,2.2],[14.9646,15.8426,2.2],[14.963,15.8624,2.2],[14.9614,15.8823,2.2],[14.9598,15.9021,2.2],[14.9582,15.922,2.2],[14.9566,15.9419,2.2],[14.955,15.9617,2.3],[14.9534,15.9816,2.4],[14.9518,16.0014,2.4],[14.9502,16.0213,2.5],[14.9484,16.0411,2.5],[14.9463,16.061,2.5],[14.9441,16.0808,2.5],[14.9419,16.1006,2.6],[14.9399,16.1204,2.6],[14.938,16.1402,2.7],[14.9363,16.1601,2.9],[14.9346,16.1799,2.9],[14.933,16.1998,2.9],[14.9313,16.2196,2.9],[14.9297,16.2395,2.8],[14.9281,16.2593,2.7],[14.9267,16.2792,2.5],[14.9254,16.2991,2.4],[14.9244,16.319,2.3],[14.9233,16.3389,2.2],[14.9223,16.3588,2.1],[14.9213,16.3787,2.1],[14.9203,16.3986,2.1],[14.9195,16.4185,2.1],[14.9189,16.4384,2.1],[14.9186,16.4583,2.2],[14.9188,16.4782,2.2],[14.9198,16.4981,2.2],[14.9216,16.5179,2.2],[14.9244,16.5376,2.2],[14.9279,16.5571,2.3],[14.9322,16.5766,2.3],[14.9373,16.5958,2.4],[14.9433,16.6147,2.5],[14.95,16.6335,2.5],[14.9575,16.6519,2.6],[14.9656,16.6701,2.7],[14.9745,16.6879,2.8],[14.9842,16.7052,2.9],[14.9947,16.7221,3.1],[15.0058,16.7387,3.3],[15.0175,16.7548,3.3],[15.0298,16.7704,3.3],[15.0428,16.7854,3.3],[15.0565,16.7998,3.1],[15.0708,16.8137,3],[15.0854,16.8272,2.8],[15.1005,16.8402,2.7],[15.1161,16.8524,2.7],[15.1325,16.8637,2.6],[15.1494,16.8742,2.6],[15.1667,16.884,2.6],[15.1843,16.8932,2.6],[15.2023,16.9017,2.6],[15.2206,16.9093,2.6],[15.2393,16.9161,2.7],[15.2583,16.922,2.7],[15.2775,16.9272,2.7],[15.2969,16.932,2.7],[15.3163,16.9365,2.7],[15.3357,16.9408,2.6],[15.3552,16.9451,2.6],[15.3747,16.9493,2.6],[15.3941,16.9534,2.6],[15.4136,16.9576,2.6],[15.4331,16.9618,2.6],[15.4526,16.966,2.7],[15.4721,16.9702,2.7],[15.4916,16.9743,2.6],[15.511,16.9785,2.6],[15.5305,16.9827,2.6],[15.55,16.9869,2.6],[15.5695,16.9911,2.6],[15.589,16.9953,2.5],[15.6084,16.9994,2.6],[15.6279,17.0036,2.6],[15.6474,17.0078,2.6],[15.6669,17.012,2.5],[15.6864,17.0161,2.4],[15.7059,17.0203,2.4],[15.7253,17.0244,2.4],[15.7448,17.0286,2.4],[15.7643,17.0327,2.4],[15.7838,17.0369,2.3],[15.8033,17.041,2.3],[15.8228,17.0452,2.2],[15.8423,17.0493,2.2],[15.8617,17.0535,2.2],[15.8812,17.0577,2.2],[15.9007,17.0618,2.3],[15.9202,17.066,2.3],[15.9397,17.0701,2.2],[15.9592,17.0743,2.2],[15.9787,17.0785,2.2],[15.9981,17.0826,2.2],[16.0176,17.0868,2.2],[16.0371,17.0909,2.3],[16.0566,17.0951,2.3],[16.0761,17.0992,2.3],[16.0956,17.1033,2.2],[16.1151,17.1075,2.2],[16.1346,17.1116,2.2],[16.154,17.1158,2.3],[16.1735,17.1199,2.3],[16.193,17.1241,2.4],[16.2125,17.1282,2.3],[16.232,17.1324,2.3],[16.2515,17.1365,2.3],[16.271,17.1407,2.3],[16.2905,17.1448,2.4],[16.31,17.149,2.4],[16.3294,17.1531,2.4],[16.3489,17.1572,2.4],[16.3684,17.1614,2.4],[16.3879,17.1655,2.4],[16.4074,17.1697,2.4],[16.4269,17.1738,2.4],[16.4464,17.178,2.4],[16.4659,17.1821,2.4],[16.4853,17.1863,2.5],[16.5048,17.1904,2.5],[16.5243,17.1946,2.6],[16.5438,17.1987,2.5],[16.5633,17.2029,2.5],[16.5828,17.207,2.5],[16.6023,17.2111,2.6],[16.6218,17.2153,2.6],[16.6413,17.2194,2.6],[16.6607,17.2236,2.7],[16.6802,17.2277,2.7],[16.6997,17.2319,2.7],[16.7192,17.236,2.7],[16.7387,17.2402,2.8],[16.7582,17.2443,2.8],[16.7777,17.2484,2.8],[16.7972,17.2526,2.8],[16.8167,17.2567,2.8],[16.8361,17.2609,2.9],[16.8556,17.265,2.9],[16.8751,17.2691,3],[16.8946,17.2733,3],[16.9141,17.2774,3],[16.9336,17.2816,3],[16.9531,17.2857,3.1],[16.9726,17.2898,3.1],[16.9921,17.294,3],[17.0115,17.2981,3],[17.031,17.3022,3],[17.0505,17.3064,3],[17.07,17.3105,3],[17.0895,17.3146,3],[17.109,17.3187,3.1],[17.1285,17.3229,3.1],[17.148,17.327,3.1],[17.1675,17.3311,3.1],[17.187,17.3353,3.1],[17.2065,17.3394,3.1],[17.226,17.3435,3.1],[17.2454,17.3477,3],[17.2649,17.3518,3],[17.2844,17.3559,3],[17.3039,17.36,3],[17.3234,17.3642,3],[17.3429,17.3683,3],[17.3624,17.3724,3],[17.3819,17.3766,3],[17.4014,17.3807,2.9],[17.4209,17.3849,2.9],[17.4403,17.3891,3],[17.4598,17.3933,3],[17.4793,17.3975,3],[17.4988,17.4018,3.1],[17.5182,17.406,3.2],[17.5377,17.4102,3.3],[17.5572,17.4144,3.3],[17.5766,17.4186,3.4],[17.5961,17.4228,3.5],[17.6156,17.427,3.5],[17.6351,17.4312,3.6],[17.6545,17.4355,3.6],[17.674,17.4397,3.7],[17.6935,17.4439,3.7],[17.713,17.4481,3.7],[17.7324,17.4523,3.8],[17.7519,17.4565,3.9],[17.7714,17.4607,4.1],[17.7908,17.465,4.3],[17.8103,17.4694,4.5],[17.8297,17.474,4.5],[17.849,17.4788,4.3],[17.8682,17.484,4.1],[17.8874,17.4895,4.1],[17.9064,17.4954,4.1],[17.9253,17.5017,4.1],[17.944,17.5084,4.1],[17.9626,17.5156,4.1],[17.981,17.5232,4.3],[17.9993,17.531,4.5],[18.0175,17.5392,4.4],[18.0355,17.5477,4.3],[18.0533,17.5566,4.5],[18.0709,17.5659,4.6],[18.0883,17.5756,4.7],[18.1053,17.5859,4.9],[18.1222,17.5964,5.3],[18.139,17.6072,5.6],[18.1558,17.6179,5.9],[18.1726,17.6287,6.3],[18.1893,17.6394,6.6],[18.2061,17.6502,6.9],[18.2228,17.661,7.3],[18.2395,17.6719,7.6],[18.2562,17.6829,7.9],[18.2728,17.6938,8.2],[18.2894,17.7048,8.6],[18.3061,17.7158,8.9],[18.3227,17.7267,9.2],[18.3393,17.7377,9.6],[18.356,17.7487,9.9],[18.3726,17.7596,10.2],[18.3892,17.7706,10.6],[18.4059,17.7816,10.9],[18.4225,17.7925,11.1],[18.4391,17.8035,10.9],[18.4558,17.8145,10.6],[18.4724,17.8254,10.2],[18.489,17.8364,9.9],[18.5057,17.8474,9.7],[18.5223,17.8583,9.6],[18.5389,17.8693,9.7],[18.5556,17.8802,9.9],[18.5724,17.891,10],[18.5891,17.9018,10.2],[18.6059,17.9125,10.4],[18.6227,17.9232,10.7],[18.6395,17.9339,10.9],[18.6561,17.9449,11.2],[18.6726,17.9561,11.5],[18.689,17.9674,11.8],[18.7053,17.9789,12.1],[18.7217,17.9902,12.3],[18.7382,18.0014,12.1],[18.7548,18.0124,11.8],[18.7714,18.0234,11.5],[18.788,18.0343,11.1],[18.8047,18.0453,10.8],[18.8213,18.0562,10.5],[18.838,18.0672,10.2],[18.8546,18.0782,9.8],[18.8713,18.0891,9.5],[18.8879,18.1001,9.2],[18.9045,18.111,8.8],[18.9212,18.122,8.5],[18.9378,18.1329,8.2],[18.9545,18.1439,7.8],[18.971,18.1549,7.5],[18.9875,18.1662,7.2],[19.0036,18.1778,6.9],[19.0195,18.1899,6.5],[19.035,18.2023,6.2],[19.0502,18.2152,5.9],[19.0651,18.2284,5.5],[19.0798,18.2419,5.2],[19.0942,18.2556,4.9],[19.1083,18.2696,4.6],[19.1221,18.284,4.3],[19.1356,18.2987,4.1],[19.1486,18.3137,4],[19.1611,18.3292,3.9],[19.1732,18.345,3.8],[19.1849,18.3612,3.8],[19.1961,18.3776,3.7],[19.2068,18.3944,3.7],[19.217,18.4115,3.7],[19.2268,18.4288,3.6],[19.2363,18.4463,3.5],[19.2457,18.4639,3.5],[19.2547,18.4817,3.4],[19.2633,18.4996,3.4],[19.2712,18.5179,3.3],[19.2786,18.5364,3.3],[19.2854,18.5551,3.3],[19.2917,18.574,3.2],[19.2975,18.593,3.2],[19.3027,18.6122,3.2],[19.3075,18.6315,3.2],[19.3121,18.6509,3.2],[19.3164,18.6704,3.2],[19.3203,18.6899,3.2],[19.3235,18.7095,3.2],[19.3261,18.7293,3.2],[19.328,18.7491,3.3],[19.3294,18.7689,3.2],[19.3304,18.7888,3.1],[19.331,18.8087,3],[19.3313,18.8287,2.9],[19.3312,18.8486,2.9],[19.3306,18.8685,2.8],[19.3294,18.8883,2.8],[19.3275,18.9082,2.8],[19.3251,18.9279,2.8],[19.3223,18.9476,2.8],[19.319,18.9673,2.9],[19.3153,18.9868,2.8],[19.3112,19.0063,2.8],[19.3069,19.0258,2.8],[19.3025,19.0452,2.7],[19.298,19.0646,2.7],[19.2934,19.084,2.7],[19.2887,19.1034,2.7],[19.284,19.1227,2.7],[19.2792,19.1421,2.7],[19.2744,19.1614,2.7],[19.2693,19.1807,2.7],[19.2641,19.1999,2.7],[19.2589,19.2191,2.7],[19.2536,19.2383,2.6],[19.2483,19.2575,2.6],[19.2431,19.2768,2.6],[19.2381,19.2961,2.7],[19.2334,19.3154,2.7],[19.2288,19.3348,2.7],[19.2243,19.3542,2.8],[19.2197,19.3736,2.8],[19.2149,19.3929,2.8],[19.2099,19.4122,2.7],[19.2046,19.4314,2.6],[19.1991,19.4506,2.5],[19.1937,19.4697,2.5],[19.1882,19.4889,2.4],[19.1828,19.5081,2.4],[19.1774,19.5272,2.3],[19.172,19.5464,2.3],[19.1667,19.5656,2.3],[19.1616,19.5849,2.2],[19.1564,19.6041,2.2],[19.1514,19.6234,2.2],[19.1464,19.6427,2.2],[19.1414,19.662,2.3],[19.1365,19.6813,2.2],[19.1316,19.7006,2.2],[19.1267,19.7199,2.2],[19.1218,19.7392,2.3],[19.117,19.7586,2.3],[19.1124,19.7779,2.3],[19.1078,19.7973,2.3],[19.1032,19.8167,2.2],[19.0987,19.8361,2.2],[19.0941,19.8555,2.2],[19.0896,19.8749,2.2],[19.085,19.8943,2.3],[19.0803,19.9137,2.3],[19.0756,19.933,2.3],[19.0708,19.9524,2.2],[19.0659,19.9717,2.2],[19.0611,19.991,2.1],[19.0563,20.0103,2.1],[19.0514,20.0297,2],[19.0466,20.049,1.9],[19.0418,20.0683,1.9],[19.037,20.0877,1.9],[19.0322,20.107,1.9],[19.0274,20.1263,1.8],[19.0225,20.1457,1.8],[19.0177,20.165,1.8],[19.0129,20.1843,1.8],[19.0081,20.2037,1.8],[19.0033,20.223,1.9],[18.9984,20.2423,1.9],[18.9936,20.2617,1.9],[18.9888,20.281,1.8],[18.9839,20.3003,1.8],[18.9791,20.3196,1.8],[18.9742,20.339,1.8],[18.9693,20.3583,1.8],[18.9645,20.3776,1.8],[18.9596,20.3969,1.8],[18.9548,20.4163,1.8],[18.9499,20.4356,1.7],[18.9451,20.4549,1.6],[18.9402,20.4742,1.6],[18.9354,20.4936,1.6],[18.9305,20.5129,1.6],[18.9257,20.5322,1.6],[18.9209,20.5516,1.6],[18.9161,20.5709,1.7],[18.9114,20.5902,1.9],[18.9066,20.6096,1.9],[18.9018,20.6289,1.7],[18.897,20.6483,1.6],[18.8922,20.6676,1.6],[18.8874,20.6869,1.5],[18.8826,20.7063,1.5],[18.8777,20.7256,1.5],[18.8728,20.7449,1.4],[18.8679,20.7642,1.4],[18.863,20.7835,1.4],[18.8581,20.8028,1.3],[18.8532,20.8222,1.3],[18.8483,20.8415,1.3],[18.8434,20.8608,1.4],[18.8385,20.8801,1.4],[18.8336,20.8994,1.4],[18.8287,20.9187,1.4],[18.8238,20.938,1.5],[18.8189,20.9573,1.6],[18.814,20.9767,1.6],[18.8091,20.996,1.5],[18.8041,21.0153,1.4],[18.7992,21.0346,1.4],[18.7943,21.0539,1.4],[18.7894,21.0732,1.4],[18.7845,21.0925,1.4],[18.7797,21.1118,1.3],[18.7748,21.1311,1.3],[18.7699,21.1505,1.3],[18.765,21.1698,1.3],[18.7602,21.1891,1.3],[18.7553,21.2084,1.3],[18.7504,21.2277,1.3],[18.7455,21.2471,1.3],[18.7407,21.2664,1.3],[18.7358,21.2857,1.3],[18.7309,21.305,1.3],[18.7261,21.3243,1.3],[18.7212,21.3437,1.4],[18.7163,21.363,1.4],[18.7114,21.3823,1.4],[18.7066,21.4016,1.3],[18.7017,21.4209,1.3],[18.6968,21.4403,1.2],[18.692,21.4596,1.2],[18.6871,21.4789,1.2],[18.6822,21.4982,1.2],[18.6773,21.5175,1.2],[18.6725,21.5369,1.2],[18.6676,21.5562,1.2],[18.6627,21.5755,1.2],[18.6578,21.5948,1.2],[18.653,21.6141,1.2],[18.6481,21.6334,1.2],[18.6432,21.6528,1.2],[18.6384,21.6721,1.2],[18.6335,21.6914,1.2],[18.6286,21.7107,1.3],[18.6238,21.7301,1.3],[18.6189,21.7494,1.4],[18.6142,21.7687,1.5],[18.6094,21.7881,1.5],[18.6047,21.8074,1.5],[18.6,21.8268,1.5],[18.5952,21.8461,1.6],[18.5905,21.8655,1.6],[18.5858,21.8849,1.6],[18.581,21.9042,1.6],[18.5763,21.9236,1.7],[18.5716,21.9429,1.7],[18.5668,21.9623,1.8],[18.5621,21.9816,1.8],[18.5573,22.001,1.8],[18.5525,22.0203,1.8],[18.5477,22.0396,1.9],[18.5429,22.059,1.8],[18.538,22.0783,1.8],[18.5332,22.0976,1.8],[18.5284,22.1169,1.8],[18.5235,22.1363,1.8],[18.5187,22.1556,1.8],[18.5139,22.1749,1.8],[18.509,22.1943,1.9],[18.5042,22.2136,1.8],[18.4993,22.2329,1.7],[18.4945,22.2522,1.6],[18.4897,22.2716,1.6],[18.4848,22.2909,1.5],[18.48,22.3102,1.5],[18.4752,22.3296,1.4],[18.4703,22.3489,1.5],[18.4655,22.3682,1.5],[18.4606,22.3875,1.4],[18.4558,22.4069,1.4],[18.4509,22.4262,1.4],[18.4461,22.4455,1.4],[18.4412,22.4648,1.4],[18.4363,22.4842,1.5],[18.4315,22.5035,1.5],[18.4266,22.5228,1.5],[18.4218,22.5421,1.5],[18.4169,22.5614,1.5],[18.4121,22.5808,1.4],[18.4072,22.6001,1.4],[18.4023,22.6194,1.4],[18.3975,22.6387,1.5],[18.3926,22.6581,1.4],[18.3878,22.6774,1.3],[18.3829,22.6967,1.1],[18.378,22.716,1],[18.3732,22.7354,.9],[18.3683,22.7547,.9],[18.3635,22.774,.8],[18.3586,22.7933,.8],[18.3537,22.8126,.8],[18.3489,22.832,.8],[18.344,22.8513,.8],[18.3392,22.8706,.8],[18.3343,22.8899,.8],[18.3295,22.9093,.7],[18.3246,22.9286,.8],[18.3197,22.9479,.8],[18.3149,22.9672,.8],[18.31,22.9866,.8],[18.3052,23.0059,.7],[18.3004,23.0252,.7],[18.2956,23.0445,.8],[18.2908,23.0639,.8],[18.2859,23.0832,.9],[18.2811,23.1026,.9],[18.2763,23.1219,.9],[18.2715,23.1412,.9],[18.2667,23.1606,.9],[18.2619,23.1799,.9],[18.2571,23.1992,.9],[18.2523,23.2186,.9],[18.2475,23.2379,.9],[18.2427,23.2572,.9],[18.2379,23.2766,.9],[18.233,23.2959,.9],[18.2282,23.3152,.9],[18.2234,23.3346,.9],[18.2185,23.3539,1],[18.2136,23.3732,.9],[18.2088,23.3925,1],[18.2039,23.4118,1],[18.199,23.4312,1],[18.1941,23.4505,1.1],[18.1893,23.4698,1.2],[18.1844,23.4891,1.1],[18.1795,23.5084,1],[18.1746,23.5277,.9],[18.1698,23.5471,.9],[18.1649,23.5664,.9],[18.1601,23.5857,.8],[18.1554,23.6051,.8],[18.1506,23.6244,.9],[18.1459,23.6438,.8],[18.1412,23.6632,.8],[18.1366,23.6825,.8],[18.1321,23.702,.9],[18.1279,23.7214,.9],[18.1241,23.741,.9],[18.1206,23.7606,.9],[18.1173,23.7802,.8],[18.1144,23.7999,.8],[18.1121,23.8197,.8],[18.1103,23.8395,.9],[18.1089,23.8594,.9],[18.1078,23.8793,.8],[18.1071,23.8992,.7],[18.1069,23.9191,.7],[18.1074,23.939,.6],[18.1084,23.9589,.6],[18.1099,23.9787,.7],[18.1119,23.9985,.7],[18.1145,24.0183,.8],[18.1176,24.0379,.9],[18.1211,24.0575,1],[18.1252,24.077,1],[18.1296,24.0964,1],[18.1345,24.1158,1],[18.1395,24.135,1.1],[18.1447,24.1543,1],[18.1498,24.1735,1],[18.155,24.1928,1],[18.1602,24.212,1],[18.1654,24.2312,1.1],[18.1705,24.2505,1.2],[18.1757,24.2697,1.2],[18.1809,24.289,1.2],[18.186,24.3082,1.1],[18.1912,24.3275,1],[18.1964,24.3467,1],[18.2015,24.3659,1],[18.2067,24.3852,1],[18.2118,24.4044,1],[18.217,24.4237,1],[18.2221,24.4429,1.1],[18.2272,24.4622,1.1],[18.2323,24.4815,1.1],[18.2374,24.5007,1.2],[18.2424,24.52,1.2],[18.2475,24.5393,1.2],[18.2526,24.5585,1.2],[18.2576,24.5778,1.2],[18.2627,24.5971,1.2],[18.2678,24.6164,1.1],[18.2728,24.6356,1.1],[18.278,24.6549,1.1],[18.2831,24.6741,1.1],[18.2882,24.6934,1.1],[18.2933,24.7126,1.2],[18.2985,24.7319,1.2],[18.3036,24.7511,1.2],[18.3087,24.7704,1.2],[18.3139,24.7896,1.2],[18.319,24.8089,1.3],[18.3241,24.8282,1.3],[18.3292,24.8474,1.3],[18.3344,24.8667,1.2],[18.3395,24.8859,1.2],[18.3446,24.9052,1.2],[18.3497,24.9244,1.2],[18.3549,24.9437,1.2],[18.36,24.9629,1.2],[18.3651,24.9822,1.2],[18.3702,25.0014,1.2],[18.3754,25.0207,1.2],[18.3805,25.0399,1.2],[18.3857,25.0592,1.2],[18.3908,25.0784,1.2],[18.3959,25.0977,1.2],[18.4011,25.1169,1.2],[18.4062,25.1362,1.3],[18.4113,25.1554,1.3],[18.4165,25.1747,1.4],[18.4216,25.1939,1.4],[18.4268,25.2132,1.4],[18.4319,25.2324,1.4],[18.437,25.2517,1.4],[18.4422,25.2709,1.3],[18.4473,25.2902,1.3],[18.4524,25.3094,1.3],[18.4576,25.3287,1.3],[18.4627,25.3479,1.3],[18.4679,25.3672,1.3],[18.473,25.3864,1.3],[18.4781,25.4057,1.4],[18.4833,25.4249,1.3],[18.4884,25.4442,1.3],[18.4935,25.4634,1.4],[18.4987,25.4827,1.4],[18.5038,25.5019,1.4],[18.509,25.5212,1.4],[18.5141,25.5404,1.4],[18.5192,25.5597,1.4],[18.5244,25.5789,1.4],[18.5295,25.5982,1.4],[18.5346,25.6175,1.5],[18.5398,25.6367,1.5],[18.5449,25.656,1.4],[18.55,25.6752,1.4],[18.5552,25.6945,1.4],[18.5603,25.7137,1.4],[18.5655,25.733,1.3],[18.5706,25.7522,1.2],[18.5757,25.7715,1.1],[18.5809,25.7907,1.1],[18.586,25.81,1.1],[18.5911,25.8292,1],[18.5963,25.8485,1],[18.6014,25.8677,1],[18.6066,25.887,1.1],[18.6117,25.9062,1.1],[18.6168,25.9255,1],[18.622,25.9447,1],[18.6271,25.964,1],[18.6322,25.9832,.9],[18.6374,26.0025,.9],[18.6425,26.0217,.9],[18.6476,26.041,.9],[18.6528,26.0602,.8],[18.6579,26.0795,.8],[18.6631,26.0987,.8],[18.6682,26.118,.8],[18.6734,26.1372,.9],[18.6784,26.1565,.9],[18.6835,26.1758,.9],[18.6885,26.195,1],[18.6934,26.2143,1],[18.6984,26.2336,1],[18.7034,26.2529,.9],[18.7085,26.2722,.9],[18.7136,26.2914,.8],[18.7188,26.3107,.8],[18.724,26.3299,.8],[18.7292,26.3492,.8],[18.7343,26.3684,.8],[18.7395,26.3876,.8],[18.7447,26.4069,.8],[18.7499,26.4261,.9],[18.7551,26.4453,.9],[18.7602,26.4646,.9],[18.7654,26.4838,1],[18.7705,26.5031,1],[18.7756,26.5224,.9],[18.7807,26.5416,.9],[18.7858,26.5609,.9],[18.7909,26.5801,.9],[18.796,26.5994,1],[18.801,26.6187,.9],[18.8061,26.6379,.9],[18.8112,26.6572,.9],[18.8163,26.6765,.9],[18.8214,26.6957,.9],[18.8265,26.715,.9],[18.8316,26.7342,.9],[18.8367,26.7535,.9],[18.8418,26.7728,.9],[18.8469,26.792,.9],[18.852,26.8113,.9],[18.8571,26.8306,.8],[18.8622,26.8498,.9],[18.8674,26.869,.9],[18.8726,26.8883,.9],[18.8778,26.9075,.9],[18.883,26.9267,.9],[18.8882,26.946,.9],[18.8934,26.9652,.9],[18.8986,26.9844,.9],[18.9038,27.0037,.8],[18.9089,27.0229,.8],[18.914,27.0422,.8],[18.919,27.0615,.8],[18.9241,27.0807,.8],[18.9292,27.1,.8],[18.9344,27.1192,.7],[18.9398,27.1384,.7],[18.9457,27.1574,.7],[18.952,27.1763,.8],[18.9585,27.1951,.8],[18.9655,27.2138,.9],[18.9731,27.2322,.9],[18.9815,27.2502,1],[18.9909,27.2677,1.1],[19.0014,27.2846,1.3],[19.0128,27.3008,1.3],[19.0252,27.3163,1.3],[19.0386,27.3309,1.3],[19.0529,27.3446,1.3],[19.0681,27.3574,1.2],[19.0838,27.3695,1.1]],st:"0000000000000000000000000000000000000000000000000000000000000000000000000000000000011001110000111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000001100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000000110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",eki:[["\u7C73\u6D25",58],["\u685C\u753A\u524D",203],["\u897F\u5C3E\u53E3",315],["\u897F\u5C3E",401],["\u798F\u5730",637],["\u4E0A\u6A2A\u9808\u8CC0",949],["\u5409\u826F\u5409\u7530",1362]]},{na:"\u84B2\u90E1\u7DDA",p:[[18.916,27.4045,1.4],[18.9359,27.4056,1.5],[18.9558,27.4067,1.5],[18.9757,27.4078,1.6],[18.9956,27.4089,1.5],[19.0155,27.4101,1.5],[19.0354,27.4114,1.4],[19.0552,27.4128,1.3],[19.0751,27.4144,1.2],[19.0949,27.4161,1.2],[19.1148,27.4178,1.2],[19.1346,27.4195,1.2],[19.1545,27.4212,1.2],[19.1743,27.4229,1.3],[19.1942,27.4246,1.3],[19.214,27.4263,1.4],[19.2339,27.4281,1.4],[19.2538,27.4297,1.5],[19.2736,27.4312,1.5],[19.2935,27.4325,1.6],[19.3134,27.4336,1.7],[19.3333,27.4346,1.7],[19.3532,27.4355,1.8],[19.3731,27.4363,1.9],[19.393,27.4369,2],[19.4129,27.4372,2],[19.4328,27.4374,2.2],[19.4528,27.4373,2.3],[19.4727,27.4369,2.3],[19.4926,27.4363,2.3],[19.5125,27.4357,2.1],[19.5324,27.4348,1.9],[19.5523,27.4338,1.8],[19.5722,27.4327,1.8],[19.5921,27.4315,1.8],[19.612,27.4303,1.8],[19.6319,27.4292,1.8],[19.6518,27.4282,1.9],[19.6717,27.4273,2],[19.6916,27.4265,1.9],[19.7115,27.4256,1.6],[19.7314,27.4249,1.5],[19.7513,27.4243,1.4],[19.7712,27.4239,1.2],[19.7911,27.424,1.2],[19.811,27.4246,1.1],[19.8309,27.4256,1.1],[19.8508,27.427,1.1],[19.8706,27.4288,1.1],[19.8904,27.4309,1.2],[19.9102,27.4334,1.2],[19.9299,27.4362,1.2],[19.9496,27.4392,1.2],[19.9693,27.4424,1.2],[19.9889,27.4458,1.2],[20.0085,27.4493,1.2],[20.0281,27.4531,1.2],[20.0476,27.457,1.2],[20.0671,27.4609,1.1],[20.0867,27.4649,.9],[20.1062,27.4688,.8],[20.1257,27.4727,.7],[20.1453,27.4766,.7],[20.1648,27.4805,.6],[20.1844,27.4844,.6],[20.2039,27.4883,.6],[20.2234,27.4922,.6],[20.243,27.4961,.6],[20.2625,27.5,.7],[20.282,27.504,.7],[20.3016,27.5079,.7],[20.3211,27.5118,.7],[20.3407,27.5157,.6],[20.3602,27.5196,.6],[20.3797,27.5235,.5],[20.3993,27.5274,.5],[20.4188,27.5313,.5],[20.4383,27.5352,.6],[20.4579,27.5391,.6],[20.4774,27.543,.5],[20.4969,27.547,.5],[20.5165,27.5509,.5],[20.536,27.5548,.5],[20.5556,27.5587,.4],[20.5751,27.5626,.5],[20.5946,27.5665,.5],[20.6142,27.5704,.4],[20.6337,27.5743,.3],[20.6532,27.5782,.3],[20.6728,27.5821,.3],[20.6923,27.5861,.2],[20.7119,27.59,.2],[20.7314,27.5939,.3],[20.7509,27.5978,.3],[20.7705,27.6017,.3],[20.79,27.6056,.3],[20.8095,27.6095,.3],[20.8291,27.6134,.3],[20.8486,27.6173,.3],[20.8682,27.6211,.3],[20.8877,27.6249,.4],[20.9073,27.6286,.4],[20.9269,27.6324,.5],[20.9464,27.6362,.6],[20.966,27.6399,.6],[20.9856,27.6437,.7],[21.0051,27.6476,.7],[21.0247,27.6514,.8],[21.0442,27.6554,.9],[21.0637,27.6593,1],[21.0833,27.6632,1],[21.1028,27.6671,1],[21.1223,27.671,1],[21.1419,27.6749,1],[21.1614,27.6788,1.2],[21.181,27.6827,1.3],[21.2005,27.6865,1.3],[21.2201,27.6903,1.1],[21.2396,27.6942,.9],[21.2592,27.698,.9],[21.2787,27.7019,.8],[21.2982,27.7058,.7],[21.3178,27.7097,.7],[21.3373,27.7136,.7],[21.3569,27.7175,.7],[21.3764,27.7214,.7],[21.396,27.7252,.6],[21.4155,27.7291,.6],[21.435,27.733,.6],[21.4546,27.7369,.7],[21.4741,27.7408,.9],[21.4937,27.7447,1.2],[21.5132,27.7486,1.5],[21.5327,27.7525,1.7],[21.5523,27.7564,1.5],[21.5718,27.7602,1.3],[21.5914,27.7641,1.3],[21.6109,27.768,1.3],[21.6304,27.7719,1.4],[21.65,27.7758,1.5],[21.6695,27.7797,1.7],[21.6891,27.7836,1.8],[21.7086,27.7875,1.8],[21.7282,27.7914,1.7],[21.7477,27.7952,1.7],[21.7672,27.7991,1.7],[21.7868,27.803,1.7],[21.8063,27.8069,1.8],[21.8259,27.8108,1.9],[21.8454,27.8147,1.8],[21.8649,27.8186,1.6],[21.8845,27.8225,1.4],[21.904,27.8264,1.3],[21.9236,27.8302,1.2],[21.9431,27.8341,1.2],[21.9626,27.838,1],[21.9822,27.8419,.9],[22.0017,27.8458,.9],[22.0213,27.8498,.8],[22.0408,27.8537,.6],[22.0603,27.8577,.6],[22.0798,27.8617,.6],[22.0994,27.8656,.5],[22.1189,27.8696,.5],[22.1384,27.8736,.5],[22.1579,27.8775,.5],[22.1775,27.8815,.5],[22.197,27.8855,.4],[22.2165,27.8894,.5],[22.236,27.8934,.5],[22.2556,27.8974,.5],[22.2751,27.9014,.5],[22.2946,27.9053,.6],[22.3141,27.9093,.6],[22.3337,27.9132,.6],[22.3532,27.9172,.6],[22.3727,27.9212,.7],[22.3922,27.9251,.7],[22.4118,27.9291,.8],[22.4313,27.933,1],[22.4508,27.937,1.1],[22.4703,27.941,1.2],[22.4899,27.9449,1.3],[22.5094,27.9489,1.3],[22.5289,27.9528,1.2],[22.5485,27.9568,1.1],[22.568,27.9607,1.1],[22.5875,27.9646,1],[22.6071,27.9682,.9],[22.6268,27.9715,.9],[22.6465,27.9743,.8],[22.6662,27.9766,.8],[22.6861,27.9784,.8],[22.7059,27.9795,.8],[22.7258,27.9799,.8],[22.7457,27.9796,.8],[22.7656,27.9785,.8],[22.7854,27.9768,.8],[22.8052,27.9745,.8],[22.8249,27.9717,.8],[22.8445,27.9681,.8],[22.8639,27.9638,.8],[22.8832,27.9589,.8],[22.9023,27.9532,.8],[22.9211,27.9469,.8],[22.9398,27.9399,.8],[22.9582,27.9322,.8],[22.9764,27.9242,.8],[22.9945,27.9158,.9],[23.0124,27.9072,.9],[23.0303,27.8984,.9],[23.048,27.8894,.8],[23.0658,27.8803,.8],[23.0835,27.8712,.8],[23.1012,27.8621,.7],[23.1189,27.8529,.7],[23.1366,27.8438,.7],[23.1543,27.8347,.6],[23.1721,27.8256,.6],[23.1898,27.8165,.6],[23.2075,27.8074,.5],[23.2252,27.7982,.5],[23.2429,27.7891,.6],[23.2606,27.78,.6],[23.2784,27.7709,.6],[23.2961,27.7618,.6],[23.3137,27.7526,.6],[23.3314,27.7433,.6],[23.349,27.734,.6],[23.3666,27.7246,.6],[23.3842,27.7153,.7],[23.4018,27.706,.7],[23.4195,27.6968,.8],[23.4372,27.6877,.8],[23.455,27.6788,.9],[23.4729,27.67,1],[23.4908,27.6612,1.2],[23.5086,27.6523,1.3],[23.5265,27.6435,1.4],[23.5444,27.6347,1.4],[23.5622,27.6259,1.5],[23.5801,27.6171,1.6],[23.598,27.6082,1.8],[23.6158,27.5994,2],[23.6336,27.5904,2],[23.6514,27.5814,1.9],[23.6691,27.5722,2],[23.6867,27.563,2.1],[23.7044,27.5538,2.3],[23.7221,27.5447,2.5],[23.7398,27.5355,2.9],[23.7574,27.5263,3.2],[23.7751,27.5171,3.5],[23.7928,27.5079,3.9],[23.8104,27.4987,4.2],[23.8281,27.4895,4.5],[23.8458,27.4803,4.8],[23.8635,27.4711,5.2],[23.8813,27.4621,5.5],[23.8991,27.4532,5.8],[23.917,27.4444,6.2],[23.9349,27.4357,6.5],[23.9529,27.4272,6.8],[23.971,27.4189,7],[23.9894,27.4113,7.1],[24.008,27.4043,7.4],[24.0269,27.3979,7.7],[24.0459,27.392,7.9],[24.0651,27.3867,8],[24.0844,27.382,7.8],[24.1039,27.378,7.5],[24.1235,27.3749,7.3],[24.1433,27.3725,7.2],[24.1631,27.3708,7],[24.183,27.3698,6.9],[24.2029,27.3695,6.8],[24.2228,27.3698,6.7],[24.2427,27.3708,6.6],[24.2625,27.3724,6.4],[24.2823,27.3746,6.1],[24.302,27.3775,5.8],[24.3216,27.3808,5.5],[24.3412,27.3844,5.2],[24.3608,27.3881,5],[24.3804,27.3918,4.8],[24.4,27.3955,4.6],[24.4195,27.3992,4.4],[24.4391,27.4029,4.2],[24.4587,27.4066,4.1],[24.4783,27.4103,4],[24.4978,27.4141,3.8],[24.5174,27.4178,3.8],[24.537,27.4215,3.7],[24.5565,27.4252,3.7],[24.5761,27.429,3.7],[24.5957,27.4328,3.8],[24.6152,27.4367,3.8],[24.6348,27.4405,3.7],[24.6543,27.4443,3.6],[24.6739,27.4481,3.5],[24.6934,27.452,3.5],[24.713,27.4558,3.5],[24.7325,27.4596,3.5],[24.7521,27.4634,3.6],[24.7716,27.4673,3.6],[24.7912,27.4711,3.5],[24.8108,27.4749,3.4],[24.8303,27.4787,3.2],[24.8499,27.4826,3.1],[24.8694,27.4864,3],[24.889,27.4902,3.1],[24.9085,27.494,3.1],[24.9281,27.4978,3.2],[24.9477,27.5015,3.2],[24.9672,27.5053,3.2],[24.9868,27.5091,3.2],[25.0063,27.513,3.3],[25.0259,27.5169,3.3],[25.0454,27.5209,3.4],[25.0649,27.5249,3.4],[25.0844,27.529,3.3],[25.1039,27.533,3.3],[25.1234,27.5371,3.2],[25.1429,27.5411,3.1],[25.1624,27.5451,3.1],[25.182,27.5491,3],[25.2015,27.553,2.9],[25.221,27.5569,2.8],[25.2406,27.5608,2.7],[25.2601,27.5647,2.6],[25.2797,27.5685,2.5],[25.2992,27.5724,2.4],[25.3188,27.5762,2.3],[25.3384,27.5799,2.3],[25.3579,27.5836,2.3],[25.3775,27.5872,2.3],[25.3971,27.5909,2.3],[25.4167,27.5945,2.1],[25.4363,27.5981,2.1],[25.4559,27.6018,2],[25.4755,27.6054,2],[25.4951,27.609,1.9],[25.5147,27.6127,1.9],[25.5342,27.6163,1.9],[25.5538,27.62,1.9],[25.5734,27.6236,1.9],[25.593,27.6272,1.9],[25.6126,27.6309,2],[25.6322,27.6346,2],[25.6517,27.6384,2],[25.6713,27.6422,2.1],[25.6908,27.6461,2.1],[25.7104,27.6499,2.1],[25.7299,27.6538,2],[25.7495,27.6577,2],[25.769,27.6615,2],[25.7886,27.6654,2.1],[25.8081,27.6692,2.1],[25.8277,27.673,2.1],[25.8473,27.6767,2.1],[25.8668,27.6804,2.1],[25.8864,27.6842,2.1],[25.906,27.6879,2.1],[25.9255,27.6916,2.2],[25.9451,27.6954,2.2],[25.9647,27.6991,2.3],[25.9843,27.7028,2.3],[26.0038,27.7065,2.4],[26.0234,27.7102,2.4],[26.043,27.714,2.5],[26.0626,27.7177,2.6],[26.0821,27.7214,2.7],[26.1017,27.7251,2.7],[26.1213,27.7288,2.7],[26.1409,27.7325,2.7],[26.1604,27.7362,2.7],[26.18,27.7399,2.8],[26.1996,27.7436,2.8],[26.2192,27.7474,2.7],[26.2387,27.7511,2.8],[26.2583,27.7548,2.8],[26.2779,27.7585,2.7],[26.2975,27.7622,2.6],[26.317,27.7659,2.6],[26.3366,27.7696,2.7],[26.3562,27.7733,2.7],[26.3758,27.777,2.8],[26.3953,27.7807,2.9],[26.4149,27.7844,3],[26.4345,27.788,3.2],[26.4542,27.7914,3.2],[26.4738,27.7944,3.3],[26.4936,27.7971,3.3],[26.5133,27.7995,3.2],[26.5332,27.8017,2.9],[26.553,27.8034,3],[26.5729,27.8047,3.1],[26.5927,27.8055,3.1],[26.6127,27.806,3.1],[26.6326,27.8063,3.2],[26.6525,27.8063,3.3],[26.6724,27.8058,3.4],[26.6923,27.805,3.6],[26.7122,27.804,3.7],[26.7321,27.8027,3.8],[26.7519,27.801,3.9],[26.7718,27.7992,3.9],[26.7916,27.7972,4],[26.8114,27.7952,4],[26.8312,27.7933,4.1],[26.8511,27.7913,4.2],[26.8709,27.7892,4.4],[26.8907,27.7871,4.6],[26.9105,27.7849,4.9],[26.9303,27.7828,5.3],[26.9501,27.7806,5.6],[26.9699,27.7784,5.9],[26.9897,27.7763,6.3],[27.0095,27.7741,6.6],[27.0293,27.772,6.9],[27.0492,27.77,7.3],[27.069,27.7679,7.6],[27.0888,27.7658,7.9],[27.1086,27.7637,8.2],[27.1284,27.7616,8.5],[27.1482,27.7596,8.7],[27.1681,27.7575,8.9],[27.1879,27.7554,9.2],[27.2077,27.7533,9.4],[27.2275,27.7512,9.7],[27.2473,27.7491,9.9],[27.2671,27.7471,10.2],[27.2869,27.745,10.5],[27.3068,27.7429,10.8],[27.3266,27.7408,11.1],[27.3464,27.7387,11.4],[27.3662,27.7365,11.7],[27.386,27.7344,12],[27.4058,27.7322,12.3],[27.4256,27.7301,12.6],[27.4454,27.728,12.8],[27.4652,27.7258,13],[27.485,27.7237,13.2],[27.5048,27.7215,13.4],[27.5247,27.7194,13.6],[27.5445,27.7172,13.8],[27.5643,27.7151,13.9],[27.5841,27.713,13.9],[27.6039,27.7108,13.9],[27.6237,27.7087,14],[27.6435,27.7065,14],[27.6633,27.7044,14],[27.6831,27.7024,14.1],[27.703,27.7006,14.2],[27.7228,27.6991,14.2],[27.7427,27.6979,14.3],[27.7626,27.6971,14.4],[27.7825,27.6967,14.5],[27.8024,27.6969,14.5],[27.8223,27.6976,14.6],[27.8422,27.6987,14.6],[27.8621,27.7003,14.6],[27.8819,27.7022,14.6],[27.9017,27.7043,14.6],[27.9215,27.7065,14.5],[27.9413,27.7087,14.5],[27.9611,27.7108,14.5],[27.9809,27.713,14.4],[28.0007,27.7153,14.4],[28.0205,27.7177,14.4],[28.0402,27.7204,14.4],[28.0599,27.7234,14.4],[28.0796,27.7265,14.4],[28.0993,27.7294,14.5],[28.1191,27.7319,14.5],[28.1389,27.7341,14.5],[28.1587,27.7362,14.6],[28.1785,27.7381,14.7],[28.1983,27.7401,14.8],[28.2181,27.7422,14.7],[28.2379,27.7443,14.5],[28.2577,27.7468,14.3],[28.2774,27.7497,14.2],[28.2971,27.7526,14],[28.3168,27.7555,13.7],[28.3366,27.7581,13.4],[28.3563,27.7607,13.3],[28.3761,27.7633,13.4],[28.3959,27.7658,13.7],[28.4156,27.7684,14],[28.4354,27.771,14.3],[28.4551,27.7735,14.5],[28.4749,27.7761,14.7],[28.4946,27.7787,14.8],[28.5144,27.7813,14.9],[28.5342,27.7838,14.9],[28.5539,27.7863,15],[28.5737,27.7887,15.1],[28.5935,27.791,15.2],[28.6133,27.7933,15.2],[28.6331,27.7955,15],[28.6529,27.7978,14.7],[28.6727,27.8,14.6],[28.6925,27.8023,14.5],[28.7123,27.8047,14.4],[28.732,27.8072,14.3],[28.7518,27.8097,14.4],[28.7715,27.8123,14.4],[28.7913,27.815,14.5],[28.811,27.8176,14.7],[28.8308,27.8202,14.9],[28.8505,27.8228,15.1],[28.8703,27.8254,15.3],[28.8901,27.8279,15.5],[28.9098,27.8305,15.7],[28.9296,27.833,15.8],[28.9493,27.8355,16],[28.9691,27.8381,16.1],[28.9889,27.8406,16.2],[29.0086,27.8432,16.4],[29.0284,27.8458,16.7],[29.0481,27.8485,17],[29.0678,27.8514,17.3],[29.0875,27.8545,17.7],[29.1072,27.8578,18],[29.1268,27.861,18.3],[29.1465,27.8643,18.6],[29.1661,27.8676,19],[29.1858,27.8707,19.3],[29.2055,27.8736,19.6],[29.2252,27.8765,20],[29.245,27.8792,20.3],[29.2647,27.8819,20.6],[29.2844,27.8846,21],[29.3042,27.8873,21.3],[29.3239,27.89,21.6],[29.3437,27.8927,21.9],[29.3634,27.8954,22.3],[29.3831,27.8983,22.6],[29.4028,27.9015,22.9],[29.4224,27.9049,23.3],[29.442,27.9085,23.6],[29.4616,27.9121,23.9],[29.4812,27.9158,24.3],[29.5007,27.9194,24.6],[29.5203,27.9231,24.9],[29.5399,27.9267,25.2],[29.5595,27.9304,25.6],[29.5791,27.934,25.9],[29.5987,27.9376,26.2],[29.6183,27.9413,26.6],[29.6379,27.9449,26.9],[29.6575,27.9486,27.2],[29.677,27.9522,27.5],[29.6966,27.9558,27.8],[29.7162,27.9595,27.7],[29.7358,27.9631,27.5],[29.7554,27.9668,27.1],[29.775,27.9704,26.8],[29.7946,27.9741,26.5],[29.8142,27.9777,26.4],[29.8338,27.9813,26.3],[29.8534,27.9848,26],[29.873,27.9883,25.7],[29.8926,27.9917,25.4],[29.9122,27.9951,25],[29.9319,27.9986,24.7],[29.9515,28.0022,24.4],[29.971,28.0059,24],[29.9906,28.0096,23.7],[30.0102,28.0134,23.4],[30.0297,28.0172,23.1],[30.0493,28.0211,22.7],[30.0688,28.025,22.4],[30.0883,28.0291,22.1],[30.1078,28.0332,21.7],[30.1272,28.0376,21.4],[30.1466,28.0422,21.1],[30.1658,28.0473,20.7],[30.185,28.0528,20.4],[30.2041,28.0585,20.1],[30.2231,28.0644,19.8],[30.2421,28.0705,19.4],[30.261,28.0767,19.1],[30.2799,28.0829,18.8],[30.2989,28.089,18.4],[30.3179,28.095,18.1],[30.3369,28.1009,17.8],[30.3559,28.1069,17.4],[30.375,28.1128,17.1],[30.394,28.1187,16.8],[30.413,28.1246,16.5],[30.432,28.1305,16.1],[30.4511,28.1364,15.8],[30.4701,28.1424,15.5],[30.4891,28.1483,15.1],[30.5081,28.1543,14.8],[30.5271,28.1604,14.5],[30.5461,28.1664,14.1],[30.5651,28.1725,13.8],[30.584,28.1785,13.5],[30.603,28.1846,13.2],[30.622,28.1906,12.8],[30.641,28.1967,12.5],[30.66,28.2027,12.2],[30.679,28.2088,11.8],[30.6979,28.2148,11.5],[30.7169,28.2208,11.2],[30.7359,28.2269,10.8],[30.7549,28.2329,10.5],[30.7739,28.239,10.2],[30.7929,28.2449,9.9],[30.812,28.2508,9.5],[30.8311,28.2564,9.2],[30.8502,28.2618,8.9],[30.8695,28.2668,8.5],[30.8889,28.2712,8.2],[30.9084,28.2751,7.9],[30.9281,28.2782,7.6],[30.9478,28.2804,7.3],[30.9677,28.2817,7.1],[30.9876,28.2824,7],[31.0075,28.2826,7],[31.0274,28.2825,7],[31.0473,28.2823,7],[31.0672,28.2821,7.1],[31.0872,28.2819,7.2],[31.1071,28.2817,7.4],[31.127,28.2815,7.7],[31.1469,28.2813,8],[31.1669,28.2811,8.4],[31.1868,28.2807,8.7],[31.2067,28.2803,9],[31.2266,28.2799,9.3],[31.2465,28.2794,9.4],[31.2665,28.2789,9.6],[31.2864,28.2784,9.7],[31.3063,28.2779,9.8],[31.3262,28.2775,9.9],[31.3461,28.277,10.1],[31.366,28.2765,10.2],[31.386,28.276,10.5],[31.4059,28.2755,10.8],[31.4258,28.2751,11.1],[31.4457,28.2746,11.4],[31.4656,28.2741,11.7],[31.4856,28.2736,12.1],[31.5055,28.2731,12.4],[31.5254,28.2727,12.7],[31.5453,28.2722,12.9],[31.5652,28.2717,13.1],[31.5852,28.2712,13.1],[31.6051,28.2708,13.2],[31.625,28.2704,13.3],[31.6449,28.27,13.4],[31.6648,28.2697,13.5],[31.6848,28.2694,13.7],[31.7047,28.2691,13.7],[31.7246,28.2688,13.4],[31.7445,28.2684,13.1],[31.7644,28.2679,12.8],[31.7844,28.2675,12.5],[31.8043,28.267,12.1],[31.8242,28.2665,11.8],[31.8441,28.266,11.5],[31.864,28.2657,11.2],[31.8839,28.2655,11],[31.9039,28.2657,10.8],[31.9238,28.2663,10.7],[31.9437,28.2673,10.5],[31.9635,28.2688,10.2],[31.9833,28.2708,9.8],[32.0031,28.2734,9.5],[32.0227,28.2767,9.2],[32.0422,28.2806,8.8],[32.0615,28.2853,8.5],[32.0807,28.2907,8.2],[32.0996,28.2968,7.9],[32.1184,28.3034,7.6],[32.1372,28.31,7.4],[32.156,28.3168,7.2],[32.1747,28.3234,7.1],[32.1935,28.33,7],[32.2124,28.3365,6.8],[32.2313,28.3427,6.8],[32.2504,28.3484,6.8],[32.2696,28.3535,6.8],[32.289,28.358,6.8],[32.3085,28.3619,6.8],[32.3281,28.3653,6.9],[32.3478,28.3681,6.9],[32.3676,28.37,7],[32.3874,28.3709,7],[32.4073,28.371,6.9],[32.4273,28.3706,6.9],[32.4472,28.3701,6.8],[32.4671,28.3696,6.7],[32.487,28.369,6.7],[32.5069,28.3685,6.6],[32.5268,28.368,6.6],[32.5468,28.3674,6.7],[32.5667,28.3668,6.7],[32.5866,28.3662,6.8],[32.6065,28.3656,6.9],[32.6264,28.3649,7],[32.6463,28.3642,7.1],[32.6662,28.3635,7.2],[32.6862,28.3629,7.3],[32.7061,28.3625,7.2],[32.7259,28.3627,7.2],[32.7457,28.3639,7.3],[32.7655,28.3662,7.4],[32.7851,28.3692,7.4],[32.8047,28.3728,7.5],[32.8243,28.3765,7.7],[32.8439,28.3803,7.9],[32.8634,28.3841,7.9],[32.883,28.3879,7.8],[32.9025,28.392,7.7],[32.9219,28.3964,7.7],[32.9412,28.4014,7.6],[32.9602,28.407,7.6],[32.9791,28.4134,7.7],[32.9977,28.4205,7.7],[33.016,28.4284,7.8],[33.0339,28.4369,7.9],[33.0515,28.4462,8],[33.0688,28.456,8.1],[33.0858,28.4665,8.3],[33.1022,28.4776,8.5],[33.1183,28.4894,8.7],[33.1339,28.5018,8.9],[33.149,28.5147,9.1],[33.1636,28.5282,9.2],[33.1777,28.5422,9.3],[33.1912,28.5568,9.3],[33.2041,28.572,9.2],[33.2163,28.5877,9.2],[33.2281,28.6038,9.2],[33.2393,28.6202,9.2],[33.25,28.6369,9.1],[33.2604,28.6539,9.1],[33.2706,28.671,9.1],[33.2807,28.6882,9.1],[33.2908,28.7054,9.1],[33.301,28.7226,9.1],[33.3111,28.7397,9.1],[33.3212,28.7569,9.1],[33.3313,28.7741,9.1],[33.3414,28.7912,9],[33.3515,28.8084,9],[33.3616,28.8256,8.9],[33.3717,28.8428,8.6],[33.3818,28.8599,8.3],[33.3919,28.8771,8],[33.4019,28.8943,7.6],[33.412,28.9115,7.3],[33.4221,28.9287,7],[33.4322,28.9459,6.7],[33.4422,28.9631,6.5],[33.4523,28.9803,6.6],[33.4624,28.9975,6.8],[33.4724,29.0146,7.2],[33.4826,29.0318,7.5],[33.4927,29.049,7.8],[33.5028,29.0661,8.2],[33.5129,29.0833,8.5],[33.5231,29.1004,8.8],[33.5336,29.1174,9.2],[33.5443,29.1341,9.5],[33.5555,29.1506,9.8],[33.567,29.1669,10.1],[33.5788,29.1829,10.5],[33.5909,29.1987,10.8],[33.6034,29.2142,11.1],[33.6164,29.2293,11.5],[33.63,29.2438,11.8],[33.6443,29.2575,12.1],[33.6593,29.2707,12.5],[33.6746,29.2834,12.8],[33.6903,29.2956,13.1],[33.7065,29.3071,13.4],[33.7231,29.3181,13.8],[33.74,29.3287,14.1],[33.757,29.3389,14.4],[33.7744,29.3487,14.8],[33.7921,29.3578,15.1],[33.8101,29.3662,15.4],[33.8284,29.3739,15.8],[33.847,29.3811,16.1],[33.8658,29.3876,16.4],[33.8848,29.3935,16.5],[33.904,29.3987,16.3],[33.9234,29.4032,16],[33.9429,29.4071,15.7],[33.9625,29.4105,15.4],[33.9823,29.4132,15],[34.0021,29.4153,14.7],[34.0219,29.4166,14.4],[34.0418,29.4173,14],[34.0617,29.4174,13.7],[34.0816,29.4168,13.5],[34.1015,29.4157,13.4],[34.1213,29.4142,13.3],[34.1412,29.4123,13.3],[34.161,29.4104,13.4],[34.1808,29.4083,13.4],[34.2006,29.4062,13.3],[34.2205,29.4042,13.2],[34.2403,29.4021,13.3],[34.2601,29.4,13.3],[34.2799,29.398,13.2],[34.2997,29.3959,13],[34.3195,29.3938,13],[34.3393,29.3917,13.1],[34.3592,29.3895,13.3],[34.379,29.3873,13.6],[34.3988,29.3851,13.9],[34.4186,29.3829,13.9],[34.4384,29.3807,13.7],[34.4582,29.3784,13.4],[34.4779,29.376,13],[34.4976,29.3731,12.8],[34.5173,29.3698,12.8],[34.5368,29.3659,13.1],[34.5561,29.3612,13.4],[34.5753,29.3558,13.8],[34.5942,29.3497,14],[34.613,29.3431,14],[34.6315,29.3358,14],[34.6498,29.3279,14],[34.6678,29.3194,14],[34.6855,29.3103,14],[34.7028,29.3005,14],[34.7199,29.2903,14],[34.7366,29.2794,14],[34.7529,29.268,13.9],[34.7688,29.256,13.8],[34.7843,29.2435,13.6],[34.7993,29.2305,13.3],[34.8139,29.217,13],[34.828,29.2029,13],[34.8416,29.1884,13],[34.8547,29.1734,12.9],[34.8675,29.1581,12.9],[34.8798,29.1425,13],[34.8919,29.1267,13.2],[34.9039,29.1107,13.4],[34.9157,29.0947,13.6],[34.9274,29.0786,13.7],[34.9391,29.0624,13.8],[34.9507,29.0462,13.8],[34.9623,29.0301,13.9],[34.9739,29.0139,14.1],[34.9855,28.9977,14.4],[34.9971,28.9815,14.8],[35.0087,28.9653,15.1],[35.0203,28.949,15.4],[35.0318,28.9328,15.7],[35.0435,28.9167,16.1],[35.0554,28.9007,16.4],[35.0676,28.885,16.7],[35.0802,28.8695,17],[35.093,28.8543,17.2],[35.1061,28.8393,17.5],[35.1197,28.8247,17.6],[35.1336,28.8106,17.6],[35.1482,28.7969,17.6],[35.1632,28.7839,17.5],[35.1787,28.7714,17.1],[35.1944,28.7593,16.8],[35.2105,28.7475,16.5],[35.2269,28.7361,16.2],[35.2436,28.7253,15.8],[35.2606,28.715,15.5],[35.2779,28.7051,15.2],[35.2954,28.6957,14.8],[35.3132,28.6869,14.5],[35.3314,28.6789,14.2],[35.3499,28.6716,13.8],[35.3687,28.6648,13.5],[35.3875,28.6585,13.2],[35.4066,28.6526,12.9],[35.4257,28.647,12.5],[35.4448,28.6416,12.2],[35.464,28.6361,11.9],[35.4832,28.6306,11.5],[35.5023,28.6252,11.2],[35.5215,28.6197,10.9],[35.5406,28.6142,10.5],[35.5598,28.6088,10.2],[35.579,28.6034,9.9],[35.5982,28.598,9.6],[35.6173,28.5926,9.3],[35.6365,28.5872,9.4],[35.6557,28.5819,9.7],[35.6749,28.5765,10],[35.6941,28.5712,10.3],[35.7133,28.5658,10.6],[35.7325,28.5604,11],[35.7517,28.5551,11.3],[35.7709,28.5497,11.6],[35.7901,28.5444,12],[35.8092,28.539,12.3],[35.8284,28.5337,12.6],[35.8476,28.5284,13],[35.8669,28.5231,13.3],[35.8861,28.518,13.6],[35.9054,28.513,13.9],[35.9248,28.5083,14.3],[35.9442,28.5042,14.6],[35.9638,28.5007,14.9],[35.9835,28.498,15.3],[36.0033,28.4961,15.6],[36.0232,28.4952,15.9],[36.0431,28.4952,16.3],[36.063,28.496,16.6],[36.0828,28.4977,16.9],[36.1025,28.5003,17.2],[36.1221,28.5038,17.6],[36.1415,28.5081,17.9],[36.1607,28.5132,18.2],[36.1797,28.5192,18.6],[36.1984,28.526,18.9],[36.2168,28.5335,19.2],[36.2349,28.5418,19.6],[36.2528,28.5505,19.9],[36.2705,28.5597,20.2],[36.288,28.5692,20.5],[36.3055,28.5787,20.7],[36.3229,28.5883,20.5],[36.3404,28.5979,20.2],[36.358,28.6072,19.9],[36.3758,28.6163,19.6],[36.3937,28.6248,19.2],[36.412,28.6327,18.9],[36.4306,28.6397,18.6],[36.4495,28.6455,18.2],[36.4688,28.6506,17.9],[36.4882,28.6549,17.6],[36.5077,28.6585,17.2],[36.5274,28.6611,16.9],[36.5473,28.6629,16.6],[36.5671,28.6638,16.3],[36.587,28.664,15.9],[36.6069,28.6636,15.6],[36.6268,28.6629,15.3],[36.6467,28.662,14.9],[36.6666,28.661,14.6],[36.6865,28.6601,14.3],[36.7065,28.6591,13.9],[36.7264,28.6582,13.6],[36.7463,28.6572,13.3],[36.7662,28.6563,13],[36.7861,28.6554,12.6],[36.806,28.6545,12.3],[36.8259,28.6537,12],[36.8458,28.6529,11.6],[36.8657,28.6522,11.3],[36.8856,28.6517,11],[36.9055,28.6517,10.6],[36.9254,28.6522,10.3],[36.9453,28.6533,10],[36.9651,28.6549,9.7],[36.9849,28.657,9.3],[37.0047,28.6593,9]],st:"000000000000000000000000000000001111100000110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111000000000000000000000000000000000000000000000000000000000000000011000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111100000000000000000000000000000000000000000001100000000000000000000000000000000000000000000000000000000000000011011111111111111000000000000000000000000000000111100000000000000000000000000",eki:[["\u5409\u826F\u5409\u7530",3],["\u4E09\u6CB3\u9CE5\u7FBD",328],["\u897F\u5E61\u8C46",477],["\u6771\u5E61\u8C46",705],["\u3053\u3069\u3082\u306E\u56FD",897]]}],yoko:[[[24.6577,15.8093],[24.6506,15.8223]],[[24.6375,15.8401],[24.6443,15.8323]],[[22.5073,24.0195],[22.5168,24],[22.5281,23.9771]],[[23.0056,23.4976],[23.0195,23.4939]],[[23.0012,23.6084],[23.0195,23.6118]],[[22.9939,23.6313],[23,23.6294],[23.0195,23.6238]],[[22.9954,23.6431],[23,23.6414],[23.0195,23.6345]],[[22.9919,23.6863],[23,23.6831],[23.0195,23.676]],[[22.9976,23.6892],[23,23.6882],[23.0195,23.6814]],[[23.0112,23.7644],[23.0195,23.7615]],[[22.4609,24.1157],[22.5168,24],[22.5264,23.9805]],[[13.4722,6.281],[13.3711,6.2612]],[[30.4861,19.3052],[30.5132,19.3]],[[30.4678,19.8826],[30.4402,19.8823],[30.4373,19.8164]],[[30.4392,19.8589],[30.4666,19.8579]],[[30.5134,19.3062],[30.5454,19.2576]],[[30.5251,19.2776],[30.5522,19.2429]],[[30.5305,19.3276],[30.5125,19.314]],[[30.5596,19.2449],[30.5691,19.2563]],[[30.7629,19.2778],[30.8184,19.2922]],[[30.7866,19.3335],[30.8279,19.3442]],[[30.7891,19.3396],[30.8125,19.3462],[30.8301,19.3472]],[[30.7764,19.3713],[30.8079,19.3547]],[[30.7864,19.4441],[30.8079,19.3618],[30.8235,19.3069],[30.7961,19.2903]],[[30.7898,19.3152],[30.8367,19.3293]],[[30.8113,19.3572],[30.8325,19.3447],[30.8208,19.3877]],[[30.8384,19.325],[30.8682,19.3279]],[[30.8345,19.354],[30.8616,19.3613]],[[30.8386,19.3291],[30.8662,19.3455],[30.8547,19.3755]],[[30.8071,19.4355],[30.8201,19.3896],[30.7781,19.3735]],[[30.8582,19.3201],[30.8267,19.4338]],[[30.9451,19.3491],[30.9497,19.311],[30.9263,19.3008]],[[23.0056,23.4976],[23.0422,23.4885]],[[23.0254,23.5432],[23.0725,23.543]],[[23.0242,23.5759],[23.0369,23.6128]],[[23.0012,23.6084],[23.0344,23.6147]],[[23.0498,23.6038],[23.0498,23.543]],[[23.0767,23.6003],[23.0894,23.5222]],[[22.9939,23.6313],[23,23.6294],[23.03,23.6208]],[[22.9954,23.6431],[23,23.6414],[23.0232,23.6333]],[[23.0337,23.6675],[23.0227,23.6318],[23.0327,23.6287]],[[22.9919,23.6863],[23,23.6831],[23.0208,23.6758]],[[22.9976,23.6892],[23,23.6882],[23.0349,23.676]],[[23.0291,23.7441],[23.0559,23.7183],[23.0315,23.7053],[23.0361,23.6797]],[[23.0615,23.7083],[23.0532,23.6819]],[[23.0793,23.7124],[23.0479,23.6375]],[[23.0823,23.7341],[23.051,23.6729]],[[23.0112,23.7644],[23.0657,23.7466],[23.0955,23.7686]],[[23.0547,23.7532],[23.0513,23.7795]],[[23.052,23.7886],[23.0479,23.8145]],[[23.0867,23.7483],[23.0964,23.7708]],[[23.0642,23.7854],[23.0933,23.7751]],[[23.0667,23.7871],[23.0994,23.792]],[[23.1003,23.7881],[23.1243,23.8513]],[[10.6848,13.332],[10.6755,13.3191]],[[10.7227,13.3511],[10.6938,13.2812]],[[23.4304,29.7847],[23.4241,29.7966],[23.4214,29.8064],[23.4211,29.8164],[23.4248,29.8374]],[[22.2349,15.665],[22.2341,15.6541],[22.2544,15.6516],[22.281,15.6504]],[[22.3718,15.7],[22.3523,15.697]],[[22.3743,15.7097],[22.3723,15.731]],[[22.3689,15.7373],[22.3574,15.7346],[22.3535,15.7571]],[[22.3699,15.7356],[22.3655,15.7502]],[[28.6038,17.3245],[28.6377,17.2947]],[[28.6353,17.2852],[28.6355,17.2695]],[[28.6436,17.2896],[28.6631,17.2725]],[[28.6565,17.2595],[28.6968,17.3411]],[[28.6716,17.335],[28.6389,17.3181],[28.6404,17.2949]],[[28.6877,17.3118],[28.7285,17.2986]],[[28.7371,17.3018],[28.7083,17.3306]],[[28.7175,17.3213],[28.7466,17.3586]],[[28.7156,17.3613],[28.7812,17.3406]],[[28.7026,17.501],[28.6958,17.4797]],[[28.7192,17.5027],[28.7019,17.4844]],[[28.6956,17.4773],[28.7275,17.4934]],[[28.7129,17.4778],[28.738,17.5044]],[[28.7805,17.3362],[28.74,17.3066]],[[28.7898,17.343],[28.7478,17.3801]],[[28.7917,17.3418],[28.8418,17.3616]],[[28.8401,17.3564],[28.8442,17.363]],[[28.8391,17.3655],[28.7686,17.4077]],[[28.8291,17.3743],[28.8442,17.3782]],[[28.8442,17.4194],[28.8223,17.4353]],[[28.8359,17.448],[28.8442,17.4324]],[[28.6523,17.5208],[28.6882,17.4897]],[[28.6921,17.499],[28.655,17.5215]],[[28.6594,17.5376],[28.6633,17.5427],[28.698,17.5112]],[[28.728,17.5125],[28.7795,17.5696]],[[28.7493,17.5435],[28.7961,17.5984]],[[28.8442,17.363],[28.8645,17.394]],[[28.8442,17.3782],[28.8689,17.3845]],[[28.8582,17.4094],[28.8442,17.4194]],[[28.8442,17.4324],[28.855,17.4128]],[[28.948,17.436],[28.9097,17.4949]],[[28.8933,17.4846],[28.9272,17.5056]],[[25.8103,12.269],[25.823,12.2249]],[[25.8096,12.2717],[25.8103,12.269]],[[25.8152,12.283],[25.8167,12.2673]],[[25.8467,12.2898],[25.8123,12.2788]],[[37.5796,26.2271],[37.5889,26.1936]],[[7.5037,16.7437],[7.5198,16.7512]],[[7.5215,16.7388],[7.5132,16.7344]],[[7.4976,16.7646],[7.5059,16.7356]],[[7.5381,16.7471],[7.4861,16.7385],[7.478,16.7673]],[[7.5022,16.7654],[7.5161,16.7581]],[[7.5425,16.7402],[7.5767,16.7466],[7.5737,16.7778]],[[21.8823,16.0398],[21.8645,16.0349],[21.8735,16],[21.8789,15.9805]],[[21.926,16.0581],[21.9414,16],[21.9465,15.9805]],[[21.8684,16.0195],[21.8735,16],[21.8916,15.9329]],[[21.9363,16.0195],[21.9414,16],[21.9487,15.9731]],[[36.3098,24.2371],[36.3232,24.2495]],[[36.3684,24.2126],[36.3699,24.2112],[36.3713,24.2126]],[[36.3342,24.2456],[36.3684,24.2126]],[[36.3276,24.2583],[36.3738,24.2375]],[[36.3713,24.2126],[36.3818,24.2234]],[[36.2588,24.3103],[36.2891,24.2805]],[[36.2886,24.2756],[36.2739,24.2615]],[[36.2827,24.27],[36.3196,24.2568]],[[36.3013,24.2847],[36.3188,24.3025]],[[36.2908,24.3416],[36.2532,24.3047]],[[36.2627,24.3647],[36.3125,24.3149]],[[36.3398,24.2747],[36.3179,24.2783]],[[36.3467,24.2805],[36.3264,24.3005]],[[36.3757,24.2395],[36.3494,24.2666]],[[36.3472,24.3093],[36.3518,24.2834]],[[36.3206,24.3127],[36.3113,24.3521]]],j:[[7.8845,22.2092],[16.9827,19.3042],[5.616,15.3625],[28.0903,26.8555],[11.9641,9.009],[11.4072,15.0164],[27.5408,23.6462],[18.9912,18.6736],[18.179,18.417],[18.8596,18.3806],[14.0044,11.3818],[14.7295,11.3672],[13.7649,17.238],[16.3979,20.0591],[7.4353,21.791],[16.5938,4.9268],[13.998,19.418],[27.78,26.4458],[34.239,29.165],[8.1121,21.7048],[11.6665,13.7219],[16.6375,17.3789],[24.1843,8.4321],[24.5974,4.0522],[20.1377,25.3608],[13.3042,16.5366],[13.5117,10.6506],[28.1917,28.2212],[11.4973,17.238],[34.98,26.2944],[16.9224,14.6357],[16.5378,10.5398],[14.2231,21.9924],[14.8135,21.0354],[11.5193,20.1995],[15.6272,23.0254],[27.6106,28.4561],[18.3838,8.1724],[30.3306,5.552],[18.4893,13.0847],[18.3965,13.7761],[15.9495,24.897],[22.0117,30.8484],[16.8213,2.7427],[13.8674,8.136],[24.8384,6.3506],[16.5271,9.1418],[16.8425,9.9041],[10.1323,9.969],[10.9944,15.5938],[25.2751,10.3391],[21.8564,27.073],[15.0342,12.0208],[4.8889,15.1216],[25.4229,2.7217],[21.7949,28.4211],[6.7249,21.9644],[13.1682,41.5249],[35.3108,28.2625],[35.9089,28.678],[19.3884,18.9807],[14.9329,27.7585],[14.4993,29.4595],[19.2522,6.9343],[19.8557,6.5518],[9.6206,22.2151],[31.2034,7.1526],[31.7776,7.6699],[25.3057,7.8396],[22.5396,21.3401],[4.2375,13.0193],[25.6621,8.2444],[17.7966,17.0754],[19.4944,19.0034],[10.1956,7.189],[19.2151,9.8179],[19.5337,15.157],[14.1577,26.7322],[17.2749,7.6035],[12.1809,10.7275],[4.9253,17.8699],[29.0952,28.373],[29.4302,27.1052],[32.6589,32.384],[19.8506,14.3411],[14.5957,23.3254],[31.2974,5.8579],[17.5154,10.615],[17.0835,16.4729],[25.1782,5.8086],[25.9941,5.7297],[4.0894,19.5198],[12.1487,8.6902],[17.7983,15.2144],[6.8884,12.2129],[10.5574,19.1912],[32.7981,28.0403],[32.9036,28.8386],[32.967,28.9165],[19.6936,12.3518],[9.9187,16.989],[24.499,25.9995],[20.166,18.3943],[22.957,9.3198],[27.5054,13.7329],[27.2834,7.761],[11.2441,25.8235],[22.4988,16.6594],[12.7603,12.7981],[19.282,11.4395],[10.7869,21.811],[9.1199,13.0071],[9.7781,13.1887],[11.8271,23.3779],[27.7415,9.6458],[15.1514,19.1648],[22.8608,7.2324],[9.8755,14.0842],[9.4138,8.3855],[28.0715,7.0283],[37.5247,27.1448],[37.7896,23.1294],[24.6785,33.3352],[17.2708,22.9771],[15.4456,2.9216],[27.7153,5.4143],[15.5635,16.105],[15.3008,10.4453],[22.5295,18.1538],[25.1794,12.5352],[20.0381,9.55],[14.7212,44.9927],[19.8625,21.3948],[37.1958,26.3806],[20.9871,13.021],[13.3572,24.0369],[21.8914,31.0847],[21.959,31.3914],[22.3909,6.8975],[15.6287,14.7834],[18.1104,24.4614],[15.4514,7.4912],[15.7314,13.5059],[22.0186,5.5559],[22.616,5.4084],[20.8367,8.1606],[9.7546,20.6125],[37.9653,25.4009],[19.551,22.3789],[14.9692,43.2063],[28.9219,19.0964],[10.1372,26.3933],[14.2483,17.7656],[14.9961,17.0588],[8.583,16.8582],[12.1055,27.0618],[21.2712,17.6477],[8.7979,9.947],[18.7749,.9871],[14.7014,18.2378],[23.6243,10.8511],[13.6277,12.5806],[31.5393,26.8718],[23.396,14.7007],[26.8169,9.3159],[14.7517,20.4287],[21.4189,19.2837],[12.9539,29.2205],[29.4165,7.8757],[10.1272,24.1997],[7.395,19.6182],[24.5627,11.5757],[31.0183,27.197],[11.3965,12.9358],[8.928,18.1211],[12.7654,25.4224],[21.1809,10.2087],[21.4768,15.9556],[12.5889,26.5413],[14.1558,16.1335],[24.3406,12.5098],[16.0774,21.4639],[7.1113,20.5203],[23.8694,6.2583],[19.4695,23.7695],[26.0103,3.3462],[14.4458,14.7957],[14.0876,8.4116],[8.5657,19.1543],[21.7048,14.0554],[17.5898,26.7244],[36.4902,25.1792],[23.4531,19.9131]],t:[[7.98,22.699],[16.7505,5.8711],[16.958,19.4075],[16.655,19.7573],[13.2273,18.4609],[20.054,27.2097],[28.166,26.9331],[14.1719,12.311],[11.0869,15.4084],[12.1548,42.2986],[27.8904,24.1746],[18.1646,18.7261],[18.5417,18.804],[18.8357,18.8284],[13.9905,17.6873],[24.5735,13.3096],[11.1543,14.9636],[18.1021,20.0325],[8.0981,22.8711],[16.1401,3.4041],[24.5977,8.0085],[9.8726,23.1682],[16.8794,13.3037],[13.125,16.7732],[13.0598,10.1128],[28.1313,28.4988],[28.6873,28.376],[11.4668,17.6604],[8.6541,11.8445],[8.8853,12.179],[8.9561,12.5537],[34.2754,26.6399],[18.8062,10.2039],[22.6907,27.031],[13.2219,9.1096],[16.1189,10.2546],[16.041,10.4595],[16.0107,10.7402],[7.135,11.9006],[18.2654,14.3296],[18.2112,8.4529],[18.1064,8.7783],[30.5173,5.7717],[30.5879,6.5703],[18.3835,7.6909],[18.3499,7.7937],[27.25,27.8652],[27.9207,27.4397],[27.8401,27.5647],[22.1599,30.9026],[22.5344,30.5549],[11.239,19.4172],[11.291,19.1133],[11.8582,19.2263],[11.7793,19.9744],[14.23,22.9583],[14.2935,22.8882],[13.7634,8.8701],[16.6699,15.2378],[24.4312,6.0688],[24.4116,20.5725],[16.6589,9.5818],[10.6152,15.8726],[35.498,27.6162],[17.6941,5.7822],[21.7664,27.1919],[15.2478,11.4561],[15.4932,11.8145],[21.8853,28.521],[14.4395,27.3657],[23.5225,25.6575],[10.6892,14.7249],[19.9026,20.9453],[9.7661,22.1206],[4.0154,13.0869],[29.6375,24.2568],[21.3032,29.4915],[17.5471,17.2021],[9.5525,21.3538],[9.8394,21.616],[10.9475,7.0583],[19.571,9.1174],[19.2146,15.572],[17.1252,13.9478],[17.4014,7.0203],[12.4316,10.4617],[21.3433,25.6602],[29.5574,27.6631],[12.0334,9.2114],[25.8337,3.7173],[17.054,14.2205],[19.0911,10.052],[19.0525,10.928],[10.4971,20.8779],[14.7195,23.4087],[14.502,23.7549],[17.7642,10.8865],[17.4517,16.3535],[25.5977,5.5923],[12.3135,13.3538],[12.8572,13.2776],[21.2124,24.781],[21.27,24.8625],[12.5366,8.1912],[17.1792,9.6985],[26.0813,27.2693],[26.9941,27.6924],[19.6848,7.1458],[10.6375,19.2886],[32.7068,28.1047],[32.7458,28.4983],[19.0867,12.4343],[19.7234,12.7117],[28.376,15.3726],[28.5164,9.7844],[9.5879,16.8003],[9.9553,16.7666],[9.9509,10.0684],[20.3372,18.311],[22.2607,9.6743],[11.5642,26.8674],[27.0176,13.53],[27.3154,13.7676],[27.3091,7.9934],[11.6726,25.0867],[22.3943,16.6428],[13.9487,28.5527],[24.8503,26.5032],[24.9233,26.7014],[9.1677,9.926],[9.6528,9.8225],[9.2332,15.6252],[19.1611,11.3174],[32.1621,27.7231],[9.0264,13.0234],[9.1885,13.6943],[9.0437,13.814],[20.741,19.488],[22.8879,14.7839],[11.5452,23.7329],[15.4414,20.9666],[27.0366,9.1311],[15.8618,5.8384],[10.418,22.5383],[32.9241,26.3979],[9.2441,18.3669],[20.9419,16.5137],[20.8103,10.5544],[25.3931,11.8789],[30.8882,27.9695],[22.6824,17.7114],[15.3416,15.2551],[18.7612,26.2029],[18.5967,26.8564],[18.7112,26.9541],[18.4382,25.9724],[15.4465,10.822],[15.6624,10.0461],[15.7097,10.3435],[15.55,10.6184],[15.7227,10.9468],[15.8799,10.7913],[22.6826,18.0237],[13.3682,26.6418],[28.2212,6.5071],[20.1655,7.6926],[20.8447,13.3296],[22.8762,6.8877],[22.3733,20.7773],[15.3948,8.2449],[15.4919,8.2847],[18.4038,24.4304],[18.1357,24.748],[15.7964,13.4175],[13.1113,23.5835],[13.8303,23.5898],[16.478,26.303],[24.4226,29.4197],[19.718,22.4854],[28.1055,19.3481],[23.9719,9.4441],[26.9551,8.2393],[14.5029,3.679],[8.8049,16.9121],[8.2708,10.6372],[21.281,18.1824],[21.207,17.8748],[25.0845,26.5994],[33.1118,27.8071],[33.6279,27.0752],[13.4395,12.7212],[16.8711,11.2593],[10.5828,23.4626],[10.9507,23.2673],[10.5933,23.6702],[10.5503,23.9331],[26.1536,9.8877],[26.4773,9.7139],[14.8877,20.4573],[11.3333,21.2065],[17.9534,27.2019],[12.3381,29.3723],[12.8389,29.7363],[14.1079,19.6948],[23.0364,7.2405],[23.3518,7.7378],[10.3818,24.45],[16.5667,22.8591],[24.5063,11.3721],[19.2759,26.5977],[19.793,26.8582],[14.2051,15.8848],[11.6021,12.3296],[11.5205,12.9717],[8.8193,18.1885],[21.0669,16.3997],[21.3662,16.5686],[21.6138,16.2285],[21.9827,9.9722],[12.0818,26.6006],[17.7886,23.01],[8.5474,17.1379],[8.6968,17.426],[8.9465,17.0127],[8.5225,17.5266],[8.5308,17.9358],[8.7769,17.5457],[19.9353,25.6694],[23.1128,18.0554],[24.1272,12.5547],[24.8049,12.437],[24.9338,12.8389],[23.9995,20.4756],[19.375,23.9292],[14.8311,14.0142],[29.1292,6.6616],[8.7791,19.2256],[21.0027,7.8337],[21.2393,14.5571],[36.1323,25.1592],[18.0613,22.9004],[15.0452,43.446],[23.9141,5.7061],[23.9106,5.9661],[13.4834,21.2849]],cha:[[11.4897,9.7852],[11.6143,9.9023],[11.6909,9.7671],[11.7786,9.5156],[11.8098,9.7019],[11.8,9.9509],[11.9927,9.856],[11.937,9.9741],[11.2297,10.0078],[11.3608,10.1453],[11.6973,10.0256],[11.9031,10.1433],[24.1467,18.0432],[24.2495,18.0042],[24.4343,18.1436],[24.2625,18.2607],[24.3672,18.4658],[24.4709,18.4475],[13.1475,10.8083],[13.2485,10.7644],[30.1367,18.0327],[18.4417,1.6902],[18.3303,1.7947],[13.3723,9.1541],[24.1157,17.3918],[24.2715,17.4692],[24.3459,17.9741],[16.5339,8.2175],[24.5674,19.0386],[24.9065,5.5967],[13.4487,7.3679],[13.2119,7.6277],[13.0525,7.8682],[13.3413,7.7429],[13.4502,7.6248],[13.2915,7.8682],[13.5283,7.4429],[13.6343,7.2695],[13.5466,7.7703],[13.6992,7.8792],[13.7573,7.75],[13.9148,7.8147],[30.3411,19.0654],[30.0103,19.6553],[30.2009,19.6384],[30.033,19.7913],[30.311,19.7317],[30.5742,19.6248],[30.0425,20.1226],[30.9314,20.0144],[13.0359,8.126],[13.2036,8.126],[13.0559,8.397],[13.4031,8.0342],[13.2517,8.2959],[13.8369,8.0195],[24.9324,6.3501],[24.5715,20.5415],[27.4692,21.4231],[27.3276,21.6614],[27.4644,21.6357],[27.6421,21.562],[27.7561,21.6528],[27.8958,21.5808],[20.0789,12.5208],[28.1255,21.1809],[12.0374,10.0195],[12.0352,10.2263],[12.1277,10.1538],[12.4443,9.4321],[12.1284,9.9087],[19.4797,8.1548],[31.0125,19.7415],[31.2554,19.6614],[31.5159,19.9685],[12.6338,13.2715],[12.6492,13.3943],[12.281,8.3767],[12.0889,8.8071],[12.2249,8.9829],[12.3689,8.9009],[12.7222,8.0017],[12.7141,8.2109],[12.5166,8.4456],[12.8435,8.1343],[12.9712,8.0217],[12.9629,8.2554],[12.6284,8.5808],[25.1353,6.2349],[25.1829,20.0867],[31.5554,20.1475],[31.7234,20.085],[31.9009,20.1375],[15.7102,3.3308],[15.9072,3.1477],[9.4431,9.9639],[20.2407,20.3967],[27.3586,20.1091],[27.7739,20.0144],[27.8645,20.1384],[27.5676,20.8311],[27.6018,20.9951],[27.0034,19.3535],[27.165,19.5193],[27.1606,19.6877],[27.2773,19.5071],[27.3704,19.5107],[27.2798,19.7212],[27.3958,19.7158],[27.4265,19.9043],[27.7437,19.3521],[27.5657,19.7068],[27.6768,19.9885],[27.8547,19.8877],[15.0117,8.0259],[27.8708,18.8999],[27.8943,18.6619],[20.491,8.9292],[28.0137,19.564],[13.4114,11.198],[23.2207,16.7454],[21.9873,6.9207],[23.146,17.8054],[14.2949,9.2729],[14.0361,9.9412],[14.7073,9.0813],[29.384,17.9546],[29.2922,18.1643],[29.4692,18.0684],[29.4724,18.2427],[29.592,18.1567],[29.7932,18.1292],[29.4348,18.7493],[26.2158,19.1941],[26.1946,19.3389],[26.7847,19.3718],[26.5105,19.5525],[26.5808,19.8047],[26.9377,19.5474],[26.9456,19.74],[26.9871,19.9529],[14.0361,10.0645],[23.3398,18.0066],[23.8984,18.0686],[23.8455,6.5652],[14.051,8.1589],[14.2268,8.0398],[14.3232,8.1692],[14.3132,8.353],[14.1472,8.9067],[14.5938,8.2004],[14.6016,8.4326],[14.6746,8.2764],[14.8599,8.0706],[14.7708,8.8625],[29.0991,20.0029],[29.2021,19.2661],[29.5889,19.8303],[29.7319,19.9277],[29.9097,19.5491],[29.8169,19.7932],[29.9241,19.8816],[14.2651,7.4241],[14.2319,7.5674],[14.4143,7.7397],[14.6409,7.4666],[14.8872,7.4724],[14.71,7.6411],[14.668,7.7913],[14.9678,7.6389],[23.9702,5.9075]]};var rh=fr,sy={\u7C73\u6D25:"\u3088\u306D\u3065",\u685C\u753A\u524D:"\u3055\u304F\u3089\u307E\u3061\u307E\u3048",\u897F\u5C3E\u53E3:"\u306B\u3057\u304A\u3050\u3061",\u897F\u5C3E:"\u306B\u3057\u304A",\u798F\u5730:"\u3075\u304F\u3061",\u4E0A\u6A2A\u9808\u8CC0:"\u304B\u307F\u3088\u3053\u3059\u304B",\u5409\u826F\u5409\u7530:"\u304D\u3089\u3088\u3057\u3060",\u4E09\u6CB3\u9CE5\u7FBD:"\u307F\u304B\u308F\u3068\u3070",\u897F\u5E61\u8C46:"\u306B\u3057\u306F\u305A",\u6771\u5E61\u8C46:"\u3072\u304C\u3057\u306F\u305A",\u3053\u3069\u3082\u306E\u56FD:"\u3053\u3069\u3082\u306E\u304F\u306B"};function U1(i,{M_:e,OX:t,OZ:n,takasa:s,michi:r,naka:o}){let a=fr.sen.map(Y=>{let Ne=Y.p.map(([He,D,Ce])=>new O((He-t)*e,Ce,(D-n)*e));return{...Y,p:Ne,L:(Ne.length-1)*10}}),l=(Y,Ne,He)=>{Ne=Math.max(0,Math.min(Y.L-.01,Ne));let D=Math.floor(Ne/10),Ce=Ne/10-D;return He.copy(Y.p[D]).lerp(Y.p[D+1],Ce)},h=(Y,Ne=.8,He=0)=>new it({color:Y,roughness:Ne,metalness:He}),d=ct({c:8089443,s:1.3,b:1.6,r:.95,lo:.5,hi:1.5}),g=ct({c:11052188,s:.4,b:.5,r:.9,lo:.72,hi:1.12}),c=h(9076600,.35,.7),u=h(5722186,.95),f=h(9409172,.6,.3),m=ct({c:11841702,s:.7,b:.5,r:.9,lo:.8,hi:1.1}),p=h(14201642,.8),_=h(10134694,.6,.2),y=new Is({color:2764083,transparent:!0,opacity:.5}),M=(Y,Ne,He,D)=>{let Ce=[],Oe=[],Ze=[];for(let Be=Ne;Be<=He;Be++){let Re=Y.p[Be],Ve=Y.p[Math.min(Y.p.length-1,Be+1)].clone().sub(Y.p[Math.max(0,Be-1)]).setY(0).normalize(),R=D(Be,Re);if(!R){Ze.push(0);continue}let b=Ce.length/3;for(let[q,we]of R)Ce.push(Re.x-Ve.z*q,Re.y+we,Re.z+Ve.x*q);Ze.push([b,R.length])}for(let Be=0;Be<Ze.length-1;Be++){let Re=Ze[Be],Ve=Ze[Be+1];if(!(!Re||!Ve))for(let R=0;R<Re[1]-1;R++){let b=Re[0]+R,q=Ve[0]+R;Oe.push(b,b+1,q,q,b+1,q+1)}}if(!Oe.length)return null;let ye=new Et;return ye.setAttribute("position",new et(Ce,3)),ye.setAttribute("uv",new et(new Float32Array(Ce.length/3*2),2)),ye.setIndex(Oe),ye=ye.toNonIndexed(),ye.computeVertexNormals(),ye},v=new Kt,E=new O,w=new O,x=new _t,S=new O(0,1,0),P=new O(1,1,1),I=new sn(2.2,.14,.24),N=tt([be(.2,6.6,.2,2.5,3,0,.03),be(2.9,.09,.09,1.2,5.6,0,.02),be(.07,.07,.07,0,5.2,0,.01)]),W=new sn(1.5,1,1.3),F=ct({c:6973540,s:.9,b:.6,r:.9,lo:.7,hi:1.2,side:Mt}),$=new nn({color:5901324}),ee=Ht(32,256,(Y,Ne,He)=>{for(let D=0;D<8;D++)Y.fillStyle=D%2?"#1a1a1a":"#e8b718",Y.fillRect(0,D*32,Ne,32)}),de=[[new at(.07,.07,3,10).translate(0,1.5,0),new it({map:ee,roughness:.6})],[tt([be(1.15,.17,.05,0,0,0,.01).rotateZ(.75).translate(0,2.85,.09),be(1.15,.17,.05,0,0,0,.01).rotateZ(-.75).translate(0,2.85,.11)]),h(15251224,.6)],[tt([be(.95,.36,.1,0,2.1,.08,.04)]),h(1842463,.7)],[tt([new at(.12,.12,.06,14).rotateX(Math.PI/2).translate(-.28,2.1,.15),new at(.12,.12,.06,14).rotateX(Math.PI/2).translate(.28,2.1,.15)]),$]],L=40,Z=new Map,G=(Y,Ne,He)=>{let D=new It,Ce=He*L,Oe=Math.min(Y.p.length-1,Ce+L),Ze=H=>Y.p[H].y-s(Y.p[H].x,Y.p[H].z),ye=(H,ve,Te=1)=>{if(!H)return;let oe=new Ye(H,ve);oe.castShadow=!!Te,oe.receiveShadow=!0,D.add(oe)},Be=H=>Y.st[H]==="2",Re=H=>Y.st[H]==="1"&&Ze(H)>1.2;ye(M(Y,Ce,Oe,H=>Be(H)?null:[[-1.75,-.02],[1.75,-.02]]),d,0);for(let H of[-.53,.53])ye(M(Y,Ce,Oe,ve=>Be(ve)?null:[[H-.04,.02],[H-.04,.17],[H+.04,.17],[H+.04,.02]]),c,0);ye(M(Y,Ce,Oe,H=>{let ve=Ze(H);return Be(H)||Re(H)?null:[[-1.7-Math.max(.3,ve*1.3),-Math.max(.35,ve)-.6],[-1.75,-.03],[1.75,-.03],[1.7+Math.max(.3,ve*1.3),-Math.max(.35,ve)-.6]]}),d),ye(M(Y,Ce,Oe,H=>Re(H)?[[-.9,-1.25],[-2.5,-.5],[-2.5,.75],[-2.3,.75],[-2.3,-.04],[2.3,-.04],[2.3,.75],[2.5,.75],[2.5,-.5],[.9,-1.25],[-.9,-1.25]]:null),g);let Ve=[],R=[],b=[];for(let H=Ce;H<Oe;H++){if(Be(H))continue;let ve=w.copy(Y.p[H+1]).sub(Y.p[H]),Te=Math.atan2(ve.x,ve.z);for(let oe=0;oe<14;oe++)Ve.push([Y.p[H].x+ve.x*oe/14,Y.p[H].y+ve.y*oe/14-.02,Y.p[H].z+ve.z*oe/14,Te]);if(H%5===0&&R.push([Y.p[H].x,Y.p[H].y,Y.p[H].z,Te]),Re(H)&&H%2===0&&!r(Y.p[H].x,Y.p[H].z)){let oe=Ze(H);oe>1.6&&b.push([Y.p[H].x,Y.p[H].y-1.2-oe/2,Y.p[H].z,Te,oe])}}for(let[H,ve,Te]of[[I,u,Ve],[N,f,R],[W,g,b]])if(Te.length){let oe=new Zt(H,ve,Te.length);Te.forEach((_e,U)=>oe.setMatrixAt(U,x.compose(E.set(_e[0],_e[1],_e[2]),v.setFromAxisAngle(S,_e[3]),w.set(1,_e[4]??1,1)))),oe.castShadow=H!==I,oe.receiveShadow=!0,oe.computeBoundingSphere(),D.add(oe)}let q=[];for(let H=Ce;H<Oe;H++)if(!Be(H)&&!Be(H+1))for(let ve of[5.2,5.9])q.push(Y.p[H].x,Y.p[H].y+ve,Y.p[H].z,Y.p[H+1].x,Y.p[H+1].y+ve,Y.p[H+1].z);if(q.length){let H=new Et;H.setAttribute("position",new et(q,3)),D.add(new Zs(H,y))}let we=H=>Y.st[H]!=="1"&&!Be(H)&&Math.abs(Ze(H))<1.3&&(r(Y.p[H].x,Y.p[H].z)||H<Y.p.length-1&&r((Y.p[H].x+Y.p[H+1].x)/2,(Y.p[H].z+Y.p[H+1].z)/2));ye(M(Y,Ce,Oe,H=>we(H)||H&&we(H-1)?[[-2.6,-.12],[-1.7,.165],[1.7,.165],[2.6,-.12]]:null),F,0);{let H=[];for(let ve=Math.max(1,Ce);ve<Oe;ve++)if(we(ve)&&!we(ve-1)){let Te=w.copy(Y.p[ve+1]).sub(Y.p[ve-1]).setY(0).normalize();for(let oe of[-1,1]){let _e=oe<0?-7:13,U=ve;for(;U<Oe&&we(U);)U++;let X=oe<0?ve*10-6:(U-1)*10+12,C=l(Y,X,new O),k=C.x-Te.z*3*oe,Q=C.z+Te.x*3*oe;r(k,Q)||H.push([k,s(k,Q),Q,Math.atan2(-Te.z,Te.x)+(oe<0?Math.PI:0)])}}if(H.length)for(let[ve,Te]of de){let oe=new Zt(ve,Te,H.length);H.forEach((_e,U)=>oe.setMatrixAt(U,x.compose(E.set(_e[0],_e[1],_e[2]),v.setFromAxisAngle(S,_e[3]),P))),oe.castShadow=!0,oe.computeBoundingSphere(),D.add(oe)}}for(let[H,ve]of Y.eki)if(Math.floor(ve/L)===He&&!(Ne&&H==="\u5409\u826F\u5409\u7530")){let Te=ve%2?1:-1,oe=1.55*Te,_e=4.6*Te,U=Math.max(1,ve-4),X=Math.min(Y.p.length-2,ve+4),C=(ge,he)=>Te>0?[ge,he]:[ge,he],k=ge=>Te>0?ge:ge.slice().reverse();ye(M(Y,U,X,ge=>k([[oe,-Math.min(2,Ze(ge)+.6)],[oe,1.05],[_e,1.05],[_e,-Math.max(.6,Math.min(1.6,Ze(ge)+.6))]])),m),ye(M(Y,U,X,()=>k([[oe+.55*Te,1.07],[oe+.85*Te,1.07]])),p,0),ye(M(Y,ve-2,ve+2,()=>k([[oe-.2*Te,3.95],[_e+.2*Te,3.7],[_e+.2*Te,3.55],[oe-.2*Te,3.8],[oe-.2*Te,3.95]])),_);let Q=Y.p[ve],te=Y.p[ve+1].clone().sub(Y.p[ve-1]).setY(0).normalize();for(let ge of[-2,0,2]){let he=Y.p[ve+ge],le=new Ye(new at(.08,.08,2.7,8),f);le.position.set(he.x-te.z*(_e-1*Te),he.y+2.4,he.z+te.x*(_e-1*Te)),le.castShadow=!0,D.add(le)}let ne=Ht(512,256,(ge,he,le)=>{ge.fillStyle="#fdfdfb",ge.fillRect(0,0,he,le),ge.fillStyle="#c8202c",ge.fillRect(0,176,he,26),ge.fillStyle="#1a1a1e",ge.textAlign="center",ge.font='700 74px "Hiragino Sans","Yu Gothic",sans-serif',ge.fillText(H,he/2,92,he-40),ge.font='500 38px "Hiragino Sans","Yu Gothic",sans-serif',ge.fillText(sy[H]??"",he/2,150,he-40)}),re=new Ye(new Bt(2.4,1.2),new it({map:ne,roughness:.5,side:Mt,color:13158600})),xe=new Ye(re.geometry,re.material);for(let[ge,he]of[[re,0],[xe,Math.PI]]){ge.position.set(Q.x-te.z*(_e-.35*Te),Q.y+2.35,Q.z+te.x*(_e-.35*Te));let le=Math.atan2(te.x,te.z)+Math.PI/2+he;ge.rotation.y=le,ge.translateZ(.04),D.add(ge)}re.material.side=Si;let J=new di(new ri({map:ne,color:12105912,fog:!1}));J.scale.set(3.4,1.7,1),J.position.set(Q.x,Q.y+8.2,Q.z),D.add(J)}return D.traverse(H=>{H.matrixAutoUpdate=!1,H.updateMatrix()}),D},B="#c41f2b",z=Ht(2048,320,(Y,Ne,He)=>{Y.fillStyle=B,Y.fillRect(0,0,Ne,He);let D=Ne/18.2,Ce=(Oe,Ze)=>{Y.fillStyle="#8d9296",Y.beginPath(),Y.roundRect(Oe*D-5,66,Ze*D+10,112,9),Y.fill();let ye=Y.createLinearGradient(0,70,0,174);ye.addColorStop(0,"#3b4a55"),ye.addColorStop(1,"#161c22"),Y.fillStyle=ye,Y.beginPath(),Y.roundRect(Oe*D,71,Ze*D,102,6),Y.fill(),Y.fillStyle="#8d9296";for(let Be=1;Be<Math.round(Ze/.9);Be++)Y.fillRect(Oe*D+Ze*D*Be/Math.round(Ze/.9)-2,71,4,102)};for(let Oe of[2.2,8.35,14.5]){Y.fillStyle="#7d1119",Y.fillRect(Oe*D-3,46,1.4*D+6,250),Y.fillStyle="#b81c27",Y.fillRect(Oe*D,48,1.4*D,248),Y.fillStyle="#20272d";for(let Ze of[.12,.78])Y.beginPath(),Y.roundRect((Oe+Ze)*D,71,.5*D,100,6),Y.fill();Y.fillStyle="#7d1119",Y.fillRect((Oe+.69)*D,48,3,248)}Ce(.5,1.3),Ce(4.05,3.9),Ce(10.2,3.9),Ce(16.35,1.3),Y.fillStyle="#00000030",Y.fillRect(0,He-26,Ne,26),Y.fillStyle="#ffffff22",Y.fillRect(0,22,Ne,5)}),j=Ht(512,640,(Y,Ne,He)=>{Y.fillStyle=B,Y.fillRect(0,0,Ne,He),Y.fillStyle="#15191d",Y.beginPath(),Y.roundRect(24,96,464,210,16),Y.fill();for(let[D,Ce]of[[40,140],[332,140]]){let Oe=Y.createLinearGradient(0,110,0,290);Oe.addColorStop(0,"#5b7180"),Oe.addColorStop(1,"#1d262d"),Y.fillStyle=Oe,Y.fillRect(D,112,Ce,178)}Y.fillStyle="#a81824",Y.fillRect(192,60,128,560),Y.strokeStyle="#6d0e15",Y.lineWidth=5,Y.strokeRect(192,60,128,560),Y.fillStyle="#26323a",Y.fillRect(212,112,88,170),Y.fillStyle="#0b0d10",Y.fillRect(196,28,120,42),Y.fillStyle="#ffe9b0",Y.font='700 30px "Hiragino Sans",sans-serif',Y.textAlign="center",Y.fillText("\u666E \u901A",256,60);for(let D of[78,434])Y.fillStyle="#d8d8d4",Y.beginPath(),Y.arc(D,400,34,0,7),Y.fill(),Y.fillStyle="#fffbe6",Y.beginPath(),Y.arc(D,400,25,0,7),Y.fill(),Y.fillStyle="#6d0e15",Y.fillRect(D-30,452,60,26);Y.fillStyle="#3a3d40",Y.fillRect(0,600,Ne,40)}),ue=new it({map:z,color:14079702,roughness:.32,envMapIntensity:.9}),V=new it({map:j,color:14079702,roughness:.32,envMapIntensity:.9}),fe=h(10229280,.35),Ee=h(8159620,.7),Ue=h(2500651,.8),De=new nn({color:new ze(3.2,2.9,2.2)}),Le=Y=>{let Ne=new It,He=18.2,D=1.36,Ce=1.05,Oe=3.55,Ze=(b,q)=>{let we=new Ye(b,q);return we.castShadow=!0,we.receiveShadow=!0,Ne.add(we),we};for(let b of[-1,1]){let q=Ze(new Bt(He,Oe-Ce),ue);q.rotation.y=b*Math.PI/2,q.position.set(b*D,(Ce+Oe)/2,0)}for(let b of[-1,1]){let q=Ze(new Bt(D*2,Oe-Ce+.15),b===1===Y?V:fe);q.position.set(0,(Ce+Oe)/2+.05,b*(He/2+(b===1===Y?.06:0))),b<0&&(q.rotation.y=Math.PI)}let ye=8,Be=[],Re=[];for(let b=0;b<=ye;b++){let q=Math.PI*b/ye,we=D*Math.sign(Math.cos(q))*Math.pow(Math.abs(Math.cos(q)),.55),H=Oe+.48*Math.pow(Math.sin(q),.8);Be.push(we,H,-He/2-.03,we,H,He/2+.03)}for(let b=0;b<ye;b++){let q=b*2;Re.push(q,q+2,q+1,q+1,q+2,q+3)}for(let b of[0,1]){let q=Be.length/3;Be.push(0,Oe,b?He/2+.03:-He/2-.03);for(let we=0;we<ye;we++){let H=we*2+b;b?Re.push(q,H,H+2):Re.push(q,H+2,H)}}let Ve=new Et;Ve.setAttribute("position",new et(Be,3)),Ve.setIndex(Re),Ve.computeVertexNormals(),Ee.side=Mt,Ze(Ve,Ee),Ze(tt([be(1.7,.32,2.2,0,4.12,-5,.08),be(1.7,.32,2.2,0,4.12,0,.08),be(1.7,.32,2.2,0,4.12,5,.08)]),Ee);let R=[be(2.3,.35,He-1,0,.86,0,.05),be(1.9,.5,4.4,0,.5,0,.05)];for(let b of[-6.2,6.2]){R.push(be(2.1,.32,2.9,0,.5,b,.05));for(let q of[-1.05,1.05])for(let we of[-.53,.53])R.push(new at(.42,.42,.13,16).rotateZ(Math.PI/2).translate(we,.42,b+q))}if(Y)for(let[b,q,we,H]of[[-.6,4.25,.6,4.75],[.6,4.75,-.5,5.2]]){let ve=Math.hypot(we-b,H-q);R.push(be(.07,.07,ve,0,0,0,.01).rotateX(-Math.atan2(H-q,we-b)).translate(0,(q+H)/2,6.5+(b+we)/2))}if(Y&&R.push(be(1.7,.05,.1,0,5.2,6,.01)),Ze(tt(R),Ue),Y)for(let b of[-.95,.95]){let q=new Ye(new Ki(.12,14),De);q.position.set(b*.99,Ce+.99,He/2+.075),Ne.add(q)}return Ne},Ie=[];a.forEach((Y,Ne)=>{let He=Ne?4:6,D=15.5,Ce=Y.eki.map(Be=>Be[1]*10).filter(Be=>Be>60&&Be<Y.L-60),Oe=[[0,0]],Ze=0,ye=0;for(let Be of[...Ce,Y.L])Ze+=(Be-ye)/D+6,Oe.push([Ze,Be]),Be<Y.L&&(Ze+=14,Oe.push([Ze,Be])),ye=Be;Y.T=Ze,Y.W=Oe;for(let Be=0;Be<He;Be++){let Re=Le(!0),Ve=Le(!1);Ve.children,Re.visible=Ve.visible=!1,i.add(Re,Ve),Ie.push({l:Y,t:Ze*(Be+.35)/He,k:1,a:Re,b:Ve})}});let qe=Y=>Y*Y*(3-2*Y),dt=(Y,Ne)=>{for(let He=1;He<Y.W.length;He++)if(Ne<=Y.W[He][0]){let[D,Ce]=Y.W[He-1],[Oe,Ze]=Y.W[He];if(Ce===Ze)return Ce;let ye=Oe-D,Be=(Ne-D)/ye,Re=6/ye,Ve=Be<Re?Be*Be/(2*Re):Be>1-Re?1-Re-(1-Be)*(1-Be)/(2*Re):Be-Re/2;return Ce+(Ze-Ce)*Ve/(1-Re)}return Y.L},mt=new O,Se=new O,Ge=new _t,We=9,$e=0,Pe=(Y,Ne,He)=>{l(Ne,He+6.2,mt),l(Ne,He-6.2,Se),Y.position.copy(mt).add(Se).multiplyScalar(.5),Y.position.y+=.17,Ge.lookAt(mt,Se,S),Y.quaternion.setFromRotationMatrix(Ge);let D=Math.round(He/10);Y.visible=Ne.st[Math.min(Ne.st.length-1,D)]!=="2"&&He>19&&He<Ne.L-10&&o(Y.position.x,Y.position.z)},gt=new Map;return a.forEach(Y=>Y.p.forEach((Ne,He)=>{if(Y.st[He]==="0"&&He<Y.p.length-1){let D=Math.floor(Ne.x/20)+","+Math.floor(Ne.z/20);gt.has(D)||gt.set(D,[]),gt.get(D).push([Y,He])}})),{TR:Ie,LN:a,ashi:(Y,Ne)=>{let He=Math.floor(Y/20),D=Math.floor(Ne/20),Ce=-9;for(let Oe=-1;Oe<2;Oe++)for(let Ze=-1;Ze<2;Ze++)for(let[ye,Be]of gt.get(He+Oe+","+(D+Ze))??[]){let Re=ye.p[Be],Ve=ye.p[Be+1],R=Ve.x-Re.x,b=Ve.z-Re.z,q=R*R+b*b,we=((Y-Re.x)*R+(Ne-Re.z)*b)/q;if(we<-.01||we>1.01)continue;let H=Math.abs((Y-Re.x)*b-(Ne-Re.z)*R)/Math.sqrt(q),ve=Re.y+(Ve.y-Re.y)*we;ve-s(Y,Ne)>1.4||(Ce=Math.max(Ce,ve+.1-Math.max(0,H-1.75)*.7))}return Ce},step(Y,Ne,He){We+=Y;let D=0;for(let Ce of Ie){Ce.a.visible&&Math.hypot(Ne.x-Ce.a.position.x,Ne.z-Ce.a.position.z)<260&&(D=1);let Oe=dt(Ce.l,Ce.t),Ze=Ce.a.position,ye=1,Be=Ne.x-Ze.x,Re=Ne.z-Ze.z;if(Ce.a.visible&&Be*Be+Re*Re<8100){let R=mt.set(0,0,1).applyQuaternion(Ce.a.quaternion),b=Be*R.x+Re*R.z,q=Math.abs(Be*R.z-Re*R.x);b>0&&q<2.3+b*.02&&Math.abs(He-Ze.y)<3&&(ye=Math.max(0,Math.min(1,(b-14)/42)))}Ce.k+=(ye-Ce.k)*Math.min(1,Y*(ye<Ce.k?3:.8)),ye===0&&(Ce.k=Math.min(Ce.k,.02)),Ce.k<.021&&ye===0&&(Ce.k=0),Ce.t+=Y*Ce.k,Ce.t>Ce.l.T&&(Ce.t=0);let Ve=dt(Ce.l,Ce.t);Pe(Ce.a,Ce.l,Ve),Pe(Ce.b,Ce.l,Ve-18.7);for(let R of[Ce.a,Ce.b])if(R.visible&&Math.abs(He-R.position.y)<3){let b=mt.set(0,0,1).applyQuaternion(R.quaternion),q=Ne.x-R.position.x,we=Ne.z-R.position.z,H=q*b.x+we*b.z,ve=q*b.z-we*b.x;if(Math.abs(H)<9.6&&Math.abs(ve)<1.95){let Te=(ve<0?-1.95:1.95)-ve;Ne.x+=b.z*Te,Ne.z-=b.x*Te}}}if($e+=Y,$.color.setRGB(D&&$e%1<.5?3.2:.1,.02,.02),We>.25){We=0;let Ce=0;a.forEach((Oe,Ze)=>{for(let ye=0;ye*L<Oe.p.length-1;ye++){let Be=Oe.p[Math.min(Oe.p.length-1,ye*L+L/2)],Re=Math.hypot(Be.x-Ne.x,Be.z-Ne.z),Ve=Ze+"_"+ye,R=Z.get(Ve);if(Re<900&&!R&&!Ce){let b=G(Oe,Ze,ye);i.add(b),Z.set(Ve,b),Ce=Re>420?1:0}else R&&Re>1100&&(R.traverse(b=>{b.isInstancedMesh?b.dispose():b.geometry&&!b.isSprite&&b.geometry.dispose()}),i.remove(R),Z.delete(Ve))}})}},reset(){We=9}}}var rf=[["\u5409\u826F\u30EF\u30A4\u30AD\u30AD\u30D3\u30FC\u30C1",34.781273,137.096084],["\u6075\u6BD4\u5BFF\u6D77\u6C34\u6D74\u5834",34.777023,137.088707],["\u5BFA\u90E8\u6D77\u6C34\u6D74\u5834",34.782768,137.129266],["\u5927\u6D66\u6D77\u6C34\u6D74\u5834",34.722866,137.04579]],ry=[[34.7893,137.0159,34],[34.7944,137.0147,14],[34.8261,137.0023,14],[34.78867,137.11514,14],[34.78562,137.10735,12],[34.78522,137.1263,14],[34.78439,137.14102,14],[34.77925,137.08025,18],[34.72509,137.03245,14]];function N1(i,{iti:e,takasa:t,tochi:n,michi:s,uchiKa:r,mizu:o,M_:a,OX:l,OZ:h,lite:d}){let g=new Map,c=new Kt,u=new O,f=new O,m=new _t,p=new O(0,1,0),_=(L,Z)=>{let G=Math.sin(L*12.9898+Z*78.233)*43758.5453;return G-Math.floor(G)},y=(()=>{let Z=[],G=[];for(let z=0;z<=5;z++)for(let j=0;j<=8;j++){let ue=Math.PI*j/8,V=1+.09*(_(j*3.1,z*1.7)-.5);Z.push(Math.cos(ue)*.72*V,Math.pow(Math.sin(ue),.75)*.86*V,(z/5-.5)*3.04)}for(let z=0;z<5;z++)for(let j=0;j<8;j++){let ue=z*9+j;G.push(ue,ue+8+1,ue+1,ue+1,ue+8+1,ue+8+2)}for(let z of[0,5]){let j=Z.length/3;Z.push(0,0,(z/5-.5)*3.2);for(let ue=0;ue<8;ue++){let V=z*9+ue;z?G.push(j,V+1,V):G.push(j,V,V+1)}}let B=new Et;return B.setAttribute("position",new et(Z,3)),B.setIndex(G),B.computeVertexNormals(),B})(),M=ct({c:3097632,s:2.6,b:2.8,r:.85,lo:.35,hi:1.35,tint:"1.,.96,.8",side:Mt}),v={bs:0},E=(L,Z)=>{let G=new It,B=[];for(let z=-34;z<=34;z+=1.85)for(let j=-33;j<=33;j+=3){if(z*z+j*j>1156)continue;let ue=Math.round(L/1.85)*1.85+z,V=Math.round(Z/3)*3+j,fe=Math.round(ue/1.85)+","+Math.round(V/3);if(E.mi.has(fe))continue;let Ee=n(ue,V);Ee!==2&&Ee!==4&&Ee!==1||s(ue,V)||s(ue,V+1.5)||s(ue,V-1.5)||r(ue,V)||o(ue,V)||(E.mi.add(fe),B.push([ue,V,fe]))}if(B.length){let z=new Zt(y,M,B.length);B.forEach(([j,ue],V)=>{let fe=t(j,ue-1.5),Ee=t(j,ue+1.5);c.setFromEuler(new xn(-Math.atan2(Ee-fe,3),0,0)),z.setMatrixAt(V,m.compose(u.set(j,(fe+Ee)/2-.06,ue),c,f.set(1,.95+_(j,ue)*.12,1)))}),z.castShadow=z.receiveShadow=!0,z.computeBoundingSphere(),G.add(z)}return G.userData=B.map(z=>z[2]),G};E.mi=new Set;let w=new it({color:14212314,roughness:.45,side:Mt}),x=new it({color:2054794,roughness:.5,side:Mt}),S=new it({color:8364954,roughness:.8}),P=new it({color:1581866,roughness:.15}),I=new it({color:12172476,roughness:.5}),N=(()=>{let Z=(B,z,j,ue)=>{let V=[],fe=[];for(let Ue=0;Ue<=12;Ue++){let De=Ue/12,Le=1.45*Math.pow(Math.sin(Math.min(1,(1-De)*1.45)*Math.PI/2),.8),Ie=-5+10.4*De,qe=Math.pow(De,3)*.75;for(let dt of[-1,1])V.push(dt*Le*j,B+qe*(B>0?1:.2),Ie-(1-j)*De,dt*Le*ue,z+qe,Ie)}for(let Ue=0;Ue<12;Ue++)for(let De of[0,2]){let Le=Ue*4+De;fe.push(Le,Le+4,Le+1,Le+1,Le+4,Le+5)}fe.push(0,1,2,2,1,3);let Ee=new Et;return Ee.setAttribute("position",new et(V,3)),Ee.setIndex(fe),Ee.computeVertexNormals(),Ee},G=new yn;for(let B=0;B<=12;B++){let z=B/12,j=1.4*Math.pow(Math.sin(Math.min(1,(1-z)*1.45)*Math.PI/2),.8);G[B?"lineTo":"moveTo"](j,-5+10.4*z)}for(let B=12;B>=0;B--){let z=B/12;G.lineTo(-1.4*Math.pow(Math.sin(Math.min(1,(1-z)*1.45)*Math.PI/2),.8),-5+10.4*z)}return[[Z(-.5,.35,.72,.95),x],[Z(.35,.95,.95,1),w],[new Zi(G).rotateX(Math.PI/2).translate(0,.55,0),S],[tt([be(1.9,1.75,2.3,0,1.4,-1.2,.12),be(2.2,.12,2.7,0,2.32,-1.2,.05)]),w],[tt([be(1.6,.6,.06,0,1.75,-.02,.02),be(.06,.55,1.7,.96,1.75,-1.2,.02),be(.06,.55,1.7,-.96,1.75,-1.2,.02)]),P],[tt([new at(.05,.07,3.4,6).translate(0,3.9,-1.7),be(1.6,.05,.05,0,4.7,-1.7,.01),new at(.04,.04,3,6).rotateX(1.1).translate(0,2.2,2.2)]),I]]})();S.side=Mt;let W=(L,Z,G)=>{let B=new It,z=[];for(let j=0;j<330&&z.length<G;j+=9)for(let ue=0;ue<6.28&&z.length<G;ue+=9/Math.max(9,j)){let V=L+Math.cos(ue)*j,fe=Z+Math.sin(ue)*j;if(t(V,fe)>-1||!o(V,fe)||s(V,fe))continue;let Ee=1,Ue=null;for(let Le=0;Le<12;Le++){let Ie=Le*.5236;if(!o(V+Math.cos(Ie)*3.4,fe+Math.sin(Ie)*3.4)){Ee=0;break}Ue===null&&!o(V+Math.cos(Ie)*8.5,fe+Math.sin(Ie)*8.5)&&(Ue=Ie)}if(!Ee||Ue===null||z.some(Le=>Math.hypot(Le[0]-V,Le[1]-fe)<7.5))continue;let De=-Ue;!o(V+Math.cos(Ue+1.57)*5,fe+Math.sin(Ue+1.57)*5)||!o(V-Math.cos(Ue+1.57)*5,fe-Math.sin(Ue+1.57)*5)||z.push([V,fe,De+(_(V,fe)>.5?Math.PI:0),.8+_(fe,V)*.35])}if(z.length)for(let[j,ue]of N){let V=new Zt(j,ue,z.length);V.castShadow=!0,V.receiveShadow=!0,B.add(V)}return B.userData=z,B},F=(()=>{let L=new rn([[0,-.3,0],[.15,2,0],[.45,4.2,0],[.95,6.4,0]].map(j=>new O(...j))),Z=new ln(L,8,.17,7),G=[],B=[];for(let j=0;j<15;j++){let ue=j*2.4,V=.5-j%3*.42,fe=2.5+.5*_(j,3),Ee=G.length/3;for(let Ue=0;Ue<=6;Ue++){let De=Ue/6,Le=fe*De,Ie=6.4+Le*V-1.5*De*De*1.1,qe=.34*Math.sin(Math.PI*Math.min(1,De*.86+.12));for(let dt of[-1,0,1])G.push(.95+Math.cos(ue)*Le-Math.sin(ue)*qe*dt,Ie-Math.abs(dt)*qe*.55,Math.sin(ue)*Le+Math.cos(ue)*qe*dt);if(Ue)for(let dt of[0,1]){let mt=Ee+(Ue-1)*3+dt,Se=Ee+Ue*3+dt;B.push(mt,Se,mt+1,mt+1,Se,Se+1)}}}let z=new Et;return z.setAttribute("position",new et(G,3)),z.setIndex(B),z.computeVertexNormals(),[[Z,new it({color:8020296,roughness:.95})],[z,new it({color:5208620,roughness:.7,side:Mt})]]})(),$=(L,Z)=>{let G=new It,B=[];for(let z=-200;z<=200;z+=5)for(let j=-200;j<=200;j+=5){let ue=L+z,V=Z+j,fe=t(ue,V);if(fe<.8||fe>4.5||s(ue,V)||r(ue,V)||o(ue,V)||_(ue,V)>.5)continue;let Ee=0;for(let Ue=0;Ue<8;Ue++)t(ue+Math.cos(Ue*.785)*32,V+Math.sin(Ue*.785)*32)<-.4&&Ee++;Ee<2||B.some(Ue=>Math.hypot(Ue[0]-ue,Ue[1]-V)<11)||B.length>40||B.push([ue,V])}for(let[z,j]of F)if(B.length){let ue=new Zt(z,j,B.length);B.forEach(([V,fe],Ee)=>ue.setMatrixAt(Ee,m.compose(u.set(V,t(V,fe),fe),c.setFromAxisAngle(p,_(V,fe)*20),f.setScalar(.85+_(fe,V)*.35)))),ue.castShadow=ue.receiveShadow=!0,ue.computeBoundingSphere(),G.add(ue)}return G},ee=[...fr.cha.map(([L,Z])=>({x:(L-l)*a,z:(Z-h)*a,R:d?230:330,f:E})),...ry.map(([L,Z,G])=>{let[B,z]=e(L,Z);return{x:B,z,R:900,n:G,f:W,u:1}}),...rf.slice(0,2).map(([,L,Z])=>{let[G,B]=e(L,Z);return{x:G,z:B,R:600,f:$}})],de=9;return{step(L,Z){de+=L;{let B=Math.round(Z.x/1.85),z=Math.round(Z.z/3);if(E.mi.has(B+","+z)&&t(Z.x,Z.z)>-9){let j=Z.x-B*1.85;Z.x=B*1.85+(j<0?-.925:.925)}}let G=Wt.t.value;for(let B of ee)if(B.u&&B.g&&Math.hypot(B.x-Z.x,B.z-Z.z)<600){B.g.userData.forEach((j,ue)=>{m.compose(u.set(j[0],-.86+.05*Math.sin(G*1.1+ue),j[1]),c.setFromEuler(new xn(.015*Math.sin(G*.9+ue),j[2],.03*Math.sin(G*1.3+ue*2))),f.setScalar(j[3]));for(let V of B.g.children)V.setMatrixAt(ue,m)});for(let j of B.g.children)j.instanceMatrix.needsUpdate=!0,(!j.boundingSphere||!B.k)&&j.computeBoundingSphere();B.k=1}if(de>.2){de=0;let B=0;for(let z of ee){let j=Math.hypot(z.x-Z.x,z.z-Z.z);if(j<z.R&&!z.g&&B<2)B++,z.g=z.f(z.x,z.z,z.n),i.add(z.g);else if(z.g&&j>z.R*1.35){if(z.f===E)for(let ue of z.g.userData)E.mi.delete(ue);z.g.traverse(ue=>ue.isInstancedMesh&&ue.dispose()),i.remove(z.g),z.g=null,z.k=0}}}}}}var oh="/nishio-rittai/machi-BT5QBF43.bin";var ah="/nishio-rittai/machi-LES6J53F.webp";var St=501.9,cy=57702,ly=25977,B1=65536,wn=20.6,vn=16.5,xi=(i,e)=>[((e+180)/360*B1-cy-wn)*St,((1-Math.log(Math.tan(i*Math.PI/180)+1/Math.cos(i*Math.PI/180))/Math.PI)/2*B1-ly-vn)*St],Ft=null;async function hy(){if(Ft)return Ft;let i=new Uint8Array(await new Response((typeof oh=="string"?await fetch(oh).then(g=>{if(!g.ok)throw Error("\u5730\u56F3\u304C \u8AAD\u3081\u306A\u3044");return g.blob()}):new Blob([oh])).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()),e=new DataView(i.buffer),t=e.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(4,4+t))),s=4+t,r=n.nx*n.s+1,o=n.ny*n.s+1,a=new Float32Array(r*o),l=r*o;for(let g=0;g<o;g++){let c=0;for(let u=0;u<r;u++){let f=g*r+u,m=i[s+f]|i[s+l+f]<<8;m>32767&&(m-=65536),c+=m,a[f]=c*.1}}s+=n.nh;let h=i.subarray(s,s+n.nu);s+=n.nu;let d=new Map(n.ix.map(([g,c,u])=>[g+","+c,s+u]));return Ft={b:i,dv:e,h:n,q:a,W:r,HH:o,lu:h,ix:d}}function on(i,e){let t=Ft.h.s,n=(i/St+wn)*t,s=(e/St+vn)*t;n=Math.max(0,Math.min(Ft.W-1.001,n)),s=Math.max(0,Math.min(Ft.HH-1.001,s));let r=n|0,o=s|0,a=n-r,l=s-o,h=Ft.q,d=o*Ft.W+r;return a+l<1?h[d]+(h[d+1]-h[d])*a+(h[d+Ft.W]-h[d])*l:h[d+Ft.W+1]+(h[d+Ft.W]-h[d+Ft.W+1])*(1-a)+(h[d+1]-h[d+Ft.W+1])*(1-l)}var Pa=(i,e)=>{let t=Ft.h.s,n=Math.floor((i/St+wn)*t),s=Math.floor((e/St+vn)*t);return n<0||s<0||n>=Ft.h.nx*t||s>=Ft.h.ny*t?9:Ft.lu[s*Ft.h.nx*t+n]},af=()=>Ft;function F1(i,e){let t=Ft.ix.get(i+","+e);if(t===void 0)return null;let n=Ft.b,s=t+16,r=[0,4,8,12].map(c=>Ft.dv.getUint32(t+c,!0)),o=St/2048,a=(i-wn)*St,l=(e-vn)*St,h=()=>{let c=0,u=0,f;do f=n[s++],c|=(f&127)<<u,u+=7;while(f>127);return c>>>1^-(c&1)},d=c=>{let u=[],f=0,m=0;for(let p=0;p<c;p++)f+=h(),m+=h(),u.push([a+f*o,l+m*o]);return u},g={t:[],r:[],a:[],s:[]};for(let c=0;c<r[0];c++){let u=n[s++],f=n[s++]<<8|n[s++];g.t.push({k:u&3,c:[((f>>11)/31)**2.2,((f>>5&63)/63)**2.2,((f&31)/31)**2.2],p:d(u>>2)})}for(let c=0;c<r[1];c++){let u=n[s++],f=n[s++],m={w:u&7,ho:u>>3&1,ha:u>>4&1,ko:u>>6&1};m.ha&&(m.y0=Ft.dv.getInt16(s,!0)*.1,m.y1=Ft.dv.getInt16(s+2,!0)*.1,s+=4),m.p=d(f),g.r.push(m)}for(let c=0;c<r[2];c++){let u=n[s++],f=[];for(let m=0;m<u;m++)f.push(d(h()));g.a.push(f)}for(let c=0;c<r[3];c++){let u=n[s++],f=n[s++];g.s.push({f:u,p:d(f)})}{let[c,u]=xi(34.87444,137.05347);if(Math.floor(c/St+wn)===i&&Math.floor(u/St+vn)===e){let f=[.68,-.73],m=[.73,.68];g.t.push({k:0,o:"r",c:[.1,.1,.1],p:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,_])=>[c+f[0]*5.5*p+m[0]*4.25*_,u+f[1]*5.5*p+m[1]*4.25*_])})}}return g}var uy=(i,e)=>{let t=Ft.h.nx+1,n=Math.max(0,Math.min(Ft.h.nx-.001,i/St+wn)),s=Math.max(0,Math.min(Ft.h.ny-.001,e/St+vn)),r=n|0,o=s|0,a=n-r,l=s-o,h=Ft.h.wl,d=o*t+r;return((h[d]*(1-a)+h[d+1]*a)*(1-l)+(h[d+t]*(1-a)+h[d+t+1]*a)*l)*.1},fy=(i,e,t,n)=>{if(!n)return on(i,e)+.03;let s=uy(i,e);return Math.max(-.88,Math.abs(t+1.6-s)<3?s-.1:t+1.5)},Qn=(i,e)=>{let t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)},dy=(i,e)=>{let t=on(i,e);return Math.max(t,Math.min(t+.35,(on(i+2.4,e)+on(i-2.4,e))/2,1e9),Math.min(t+.35,(on(i,e+2.4)+on(i,e-2.4))/2))+.03},Ms=()=>({p:[],n:[],u:[],c:[],i:[]}),ch=i=>{let e=new Et;return e.setAttribute("position",new et(i.p,3)),i.n.length&&e.setAttribute("normal",new et(i.n,3)),i.u.length&&e.setAttribute("uv",new et(i.u,2)),i.c.length&&e.setAttribute("color",new et(i.c,3)),e.setIndex(i.i),i.n.length||e.computeVertexNormals(),e};function Ai(i,e,t,n,s,r,o,a){let l=i.p.length/3;i.p.push(...e,...t,...n,...s);for(let h=0;h<4;h++)i.n.push(...r),i.c.push(...a);i.u.push(...o),i.i.push(l,l+1,l+2,l,l+2,l+3)}function k1(i,e,t,n,s,r,o){let a=i.p.length/3;i.p.push(...e,...t,...n);for(let l=0;l<3;l++)i.n.push(...s),i.c.push(...o);i.u.push(...r),i.i.push(a,a+1,a+2)}var lh=(i,e,t)=>{let n=e[0]-i[0],s=e[1]-i[1],r=e[2]-i[2],o=t[0]-i[0],a=t[1]-i[1],l=t[2]-i[2],h=[s*l-r*a,r*o-n*l,n*a-s*o],d=Math.hypot(...h)||1;return h.map(g=>g/d)},V1=[[.86,.83,.76],[.92,.9,.86],[.78,.73,.64],[.7,.68,.65],[.88,.84,.72],[.62,.56,.48],[.95,.94,.92],[.74,.77,.78]].map(i=>i.map(e=>e**2.2*.8)),py=[[34.8094,137.07252,"h"]];function my(i,e,t){let n=[];for(let[r,o]of[["t","t"],["j","j"]])for(let a of rh[r])Math.floor(a[0])===e&&Math.floor(a[1])===t&&n.push([(a[0]-wn)*St,(a[1]-vn)*St,o]);let s=r=>{if(!r.m){let o=0,a=0,l=0,h=r.p,d=h.length;for(let g=0;g<d;g++){let c=h[g],u=h[(g+1)%d];o+=c[0]*u[1]-u[0]*c[1],a+=c[0]/d,l+=c[1]/d}r.m=[a,l,Math.abs(o/2)]}return r.m};for(let[r,o,a]of n){let l=null,h=0;for(let d of i.t){if(d.k===2||d.k===3)continue;let g=s(d),c=Math.hypot(g[0]-r,g[1]-o);if(c>48||g[2]<(a==="t"?70:22)||g[2]>950)continue;let u=Math.min(g[2],420)/(14+c);u>h&&(h=u,l=d)}l&&!l.o&&(l.o=a)}{let[r,o]=xi(34.87444,137.05347);if(Math.floor(r/St+wn)===e&&Math.floor(o/St+vn)===t)for(let a of i.t){let l=s(a);l[2]>500&&Math.hypot(l[0]-r,l[1]-o)<60&&(a.hi=8.2)}}for(let[r,o,a]of py){let[l,h]=xi(r,o),d=null,g=11;for(let c of i.t){let u=s(c),f=Math.hypot(u[0]-l,u[1]-h);f<g&&u[2]<260&&(g=f,d=c)}d&&(d.o=a)}}function gy(i,e,t){let n=t.p,s=n.length,r=0,o=0,a=0,l=1e9;for(let L=0;L<s;L++){let Z=n[L],G=n[(L+1)%s];r+=Z[0]*G[1]-G[0]*Z[1],o+=Z[0]/s,a+=Z[1]/s,l=Math.min(l,on(Z[0],Z[1]))}r/=2;let h=Math.abs(r),d=Qn(o,a),g=Qn(a,o*.7);r<0&&n.reverse();let c=t.k===2?26+d*20:t.k===1?h>900?9+d*4.5:8.5+d*5:t.k===3?2.7+d*.6:h<28?2.5:h<55?d<.5?2.9:5.4:h<380?d<.22?3.4:5.7+g*.4:h<900?6.5+d*1.5:8+d*3;a>7e3&&c>7?c=6.6:t.k===1&&h<350&&(c=Math.min(c,9.2)),t.hi&&(c=t.hi),t.o&&(c=t.o==="t"?5.2:t.o==="j"?3.7:t.o==="r"?9.6:3.6);let u=t.k===0&&h<420||t.o,f=t.k===3?[.48,.5,.52]:V1[Math.floor(g*8)],m=t.o?{t:3,j:3,h:3,r:4}[t.o]:t.k===3?0:t.k===0&&h>380?2:1,p=0;for(let L=0;L<s;L++){let Z=n[L],G=n[(L+1)%s],B=G[0]-Z[0],z=G[1]-Z[1],j=Math.hypot(B,z);if(j<.05)continue;let ue=z/j,V=-B/j;Ai(i,[Z[0],l-.8,Z[1]],[Z[0],l+c,Z[1]],[G[0],l+c,G[1]],[G[0],l-.8,G[1]],[ue,0,V],[p,-.8,p,c,p+j,c,p+j,-.8].map((fe,Ee)=>Ee%2?fe+m*100:fe+d*37),f),p+=j}let _=t.c,y=(_[0]+_[1]+_[2])/3,M=t.o==="h"?[.12,.075,.045]:t.o?[.105,.115,.13].map(L=>L*(t.o==="j"&&d>.6?1.5:1)):_.map(L=>Math.max(.012,Math.min(.6,(y+(L-y)*1.7)*.85)));if(!u){let L=si.triangulateShape(n.map(G=>new Ae(G[0],G[1])),[]),Z=e.p.length/3;for(let G of n)e.p.push(G[0],l+c,G[1]),e.n.push(0,1,0),e.u.push(G[0],G[1]+(t.k===3?1e3:0)*0),e.c.push(...M);for(let[G,B,z]of L){let j=n[G],ue=n[B],V=n[z];(ue[0]-j[0])*(V[1]-j[1])-(ue[1]-j[1])*(V[0]-j[0])>0?e.i.push(Z+G,Z+z,Z+B):e.i.push(Z+G,Z+B,Z+z)}if(t.k!==3&&h>60)for(let G=0;G<s;G++){let B=n[G],z=n[(G+1)%s],j=z[0]-B[0],ue=z[1]-B[1],V=Math.hypot(j,ue);if(V<.3)continue;let fe=ue/V,Ee=-j/V;Ai(i,[B[0]-fe*.25,l+c+.45,B[1]-Ee*.25],[B[0]-fe*.25,l+c-.1,B[1]-Ee*.25],[z[0]-fe*.25,l+c-.1,z[1]-Ee*.25],[z[0]-fe*.25,l+c+.45,z[1]-Ee*.25],[-fe,0,-Ee],[0,0,0,0,0,0,0,0],f),Ai(i,[B[0],l+c-.05,B[1]],[B[0],l+c+.45,B[1]],[z[0],l+c+.45,z[1]],[z[0],l+c-.05,z[1]],[fe,0,Ee],[0,0,0,0,0,0,0,0],f),Ai(i,[B[0],l+c+.45,B[1]],[B[0]-fe*.25,l+c+.45,B[1]-Ee*.25],[z[0]-fe*.25,l+c+.45,z[1]-Ee*.25],[z[0],l+c+.45,z[1]],[0,1,0],[0,0,0,0,0,0,0,0],f)}return}let v=0,E=0;for(let L=0;L<s;L++){let Z=n[L],G=n[(L+1)%s],B=Math.hypot(G[0]-Z[0],G[1]-Z[1]);B>v&&(v=B,E=Math.atan2(G[1]-Z[1],G[0]-Z[0]))}let w=Math.cos(E),x=Math.sin(E),S=n.map(([L,Z])=>[(L-o)*w+(Z-a)*x,-(L-o)*x+(Z-a)*w]),P=L=>{let Z=S.map(B=>B[L]).sort((B,z)=>B-z),G=[Z[0]];for(let B of Z)B-G[G.length-1]>.7&&G.push(B);return G[G.length-1]=Math.max(G[G.length-1],Z[Z.length-1]),G},I=P(0),N=P(1),W=I.length-1,F=N.length-1;if(W<1||F<1)return;let $=(L,Z)=>{let G=!1;for(let B=0,z=s-1;B<s;z=B++){let j=S[B],ue=S[z];j[1]>Z!=ue[1]>Z&&L<(ue[0]-j[0])*(Z-j[1])/(ue[1]-j[1])+j[0]&&(G=!G)}return G},ee=[];for(let L=0;L<F;L++)for(let Z=0;Z<W;Z++)ee.push($((I[Z]+I[Z+1])/2,(N[L]+N[L+1])/2)?1:0);let de=ee.slice();for(let L=0;L<4;L++){let Z=0,G=null;for(let V=0;V<F;V++)for(let fe=0;fe<W;fe++)for(let Ee=V;Ee<F;Ee++)for(let Ue=fe;Ue<W;Ue++){let De=1,Le=0;for(let Ie=V;Ie<=Ee&&De;Ie++)for(let qe=fe;qe<=Ue;qe++){if(!de[Ie*W+qe]){De=0;break}Le+=ee[Ie*W+qe]?(I[qe+1]-I[qe])*(N[Ie+1]-N[Ie]):0}if(!De)break;Le>Z&&(Z=Le,G=[fe,V,Ue,Ee])}if(!G||Z<4)break;let[B,z,j,ue]=G;for(let V=z;V<=ue;V++)for(let fe=B;fe<=j;fe++)ee[V*W+fe]=0;_y(e,i,I[B],N[z],I[j+1],N[ue+1],l+c-(L?.25*L:0),d,M,f,(V,fe,Ee)=>[o+V*w-Ee*x,fe,a+V*x+Ee*w],t.o)}}function _y(i,e,t,n,s,r,o,a,l,h,d,g){let c=r-n>s-t,u=(B,z,j)=>c?d(z,j,B):d(B,j,z),[f,m,p,_]=c?[n,t,r,s]:[t,n,s,r],y=g==="t"?1.7:g==="r"?.7:g?1.3:.55;f-=y,m-=y,p+=y,_+=y;let M=(m+_)/2,v=(_-m)/2,E=o-.12,w=E+v*(g==="r"?.55:g?.78:.42+a*.1),x=g==="r"||g==="h"?Math.min(v,(p-f)/2-.2):g==="t"?Math.min(v*.62,(p-f)/2-.2):g?0:a>.45?Math.min(v,(p-f)/2-.2):0,S=u(f,m,E),P=u(p,m,E),I=u(p,_,E),N=u(f,_,E),W=u(f+x,M,w),F=u(p-x,M,w),$=Math.hypot(v,w-E),ee=p-f,de=B=>B[1]<0?B.map(z=>-z):B,L=(B,z,j,ue,V)=>{let fe=lh(B,z,j);fe[1]<0&&([z,ue]=[ue,z],V=[V[0],V[1],V[6],V[7],V[4],V[5],V[2],V[3]],fe=fe.map(Ee=>-Ee)),Ai(i,B,z,j,ue,fe,V,l)},Z=(B,z,j,ue)=>{let V=lh(B,z,j);V[1]<0&&([z,j]=[j,z],ue=[ue[0],ue[1],ue[4],ue[5],ue[2],ue[3]],V=V.map(fe=>-fe)),k1(i,B,z,j,V,ue,l)};if(L(S,P,F,W,[0,0,ee,0,ee-x,$,x,$]),L(N,I,F,W,[0,0,ee,0,ee-x,$,x,$]),x)Z(S,N,W,[0,0,2*v,0,v,$]),Z(P,I,F,[0,0,2*v,0,v,$]);else for(let[B,z]of[[f+y,1],[p-y,-1]]){let j=u(B,m+y,E+.1),ue=u(B,_-y,E+.1),V=u(B,M,w-.12);for(let[fe,Ee]of[[j,ue],[ue,j]])k1(e,fe,Ee,V,lh(fe,Ee,V),[0,0,0,0,0,0],h)}let G=.16;for(let[B,z]of[[S,P],[P,I],[I,N],[N,S]]){let j=[B[0],B[1]-G,B[2]],ue=[z[0],z[1]-G,z[2]],V=lh(B,z,ue);Ai(e,B,z,ue,j,V,[0,0,0,0,0,0,0,0],[.12,.1,.085]),Ai(e,z,B,j,ue,V.map(fe=>-fe),[0,0,0,0,0,0,0,0],[.12,.1,.085])}for(let[B,z]of[[W,F]]){let j=[z[2]-B[2],0,-(z[0]-B[0])],ue=Math.hypot(...j)||1,V=j.map(fe=>fe/ue*.17);Ai(i,[B[0]+V[0],B[1]-.02,B[2]+V[2]],[B[0],B[1]+.2,B[2]],[z[0],z[1]+.2,z[2]],[z[0]+V[0],z[1]-.02,z[2]+V[2]],[V[0]*4,.6,V[2]*4],[0,0,0,0,0,0,0,0],l.map(fe=>fe*.8)),Ai(i,[z[0]-V[0],z[1]-.02,z[2]-V[2]],[z[0],z[1]+.2,z[2]],[B[0],B[1]+.2,B[2]],[B[0]-V[0],B[1]-.02,B[2]-V[2]],[-V[0]*4,.6,-V[2]*4],[0,0,0,0,0,0,0,0],l.map(fe=>fe*.8))}}var dr=[3,4.6,7.4,15,21,6,6,6];function of(i,e,t,n,s,r=1){let o=[];for(let h=0;h<e.length-1;h++){let d=e[h],g=e[h+1],c=Math.hypot(g[0]-d[0],g[1]-d[1]),u=Math.max(1,Math.ceil(c/(t>2?4.5:7)));for(let f=0;f<u;f++)o.push([d[0]+(g[0]-d[0])*f/u,d[1]+(g[1]-d[1])*f/u])}o.push(e[e.length-1]);let a=0,l=i.p.length/3;for(let h=0;h<o.length;h++){let d=o[Math.max(0,h-1)],g=o[Math.min(o.length-1,h+1)],c=g[0]-d[0],u=g[1]-d[1],f=Math.hypot(c,u)||1,m=-u/f*t/2,p=c/f*t/2;h&&(a+=Math.hypot(o[h][0]-o[h-1][0],o[h][1]-o[h-1][1]));let _=o[h];for(let y of[-1,0,1]){let M=_[0]+m*y,v=_[1]+p*y;i.p.push(M,n(M,v,_,h/(o.length-1)),v),i.n.push(0,1,0),i.u.push(y*t/2,a*r),i.c.push(...s)}h&&i.i.push(l-3,l-2,l,l,l-2,l+1,l-2,l-1,l+1,l+1,l-1,l+2),l+=3}}var xy=()=>{let i=new it({color:2902604,roughness:.16,envMapIntensity:.9,polygonOffset:!0,polygonOffsetFactor:-1});return i.onBeforeCompile=e=>{e.uniforms.uN=Wt.noi,e.uniforms.uT=Wt.t,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;uniform sampler2D uN;uniform float uT;`).replace("#include <normal_fragment_maps>","{float L=distance(vQ,cameraPosition);vec2 a=(texture2D(uN,vQ.xz*.021+uT*vec2(.006,.009)).gb-.5)+(texture2D(uN,vQ.xz*.093-uT*vec2(.013,.008)).gb-.5)*.8+(texture2D(uN,vQ.xz*.42+uT*.03).gb-.5)*.6*smoothstep(60.,8.,L);a*=mix(.7,.22,smoothstep(80.,900.,L));normal=normalize((viewMatrix*vec4(normalize(vec3(a.x,1.,a.y)),0.)).xyz);}")},i},cf=[["hazu","\u5E61\u982D\u795E\u793E",34.778111,137.087472],["shiro","\u897F\u5C3E\u57CE",34.866111,137.0475],["cha","\u7A32\u8377\u5C71\u8336\u5712",34.88184,137.041995],["shima","\u4F50\u4E45\u5CF6\u306E \u9ED2\u3044\u5BB6",34.729,137.037],["taki","\u5E73\u539F\u306E\u6EDD",34.848264,137.122222],["chochin","\u5927\u63D0\u706F\u307E\u3064\u308A",34.8085,137.022806]];var L1={na:"\u897F\u5C3E\u5E02 \u305C\u3093\u3076",hi:"\u672C\u7269\u306E \u5730\u56F3\u304B\u3089 \u3064\u304F\u3063\u305F \u753A",machi:1,ten:{sun:[-.55,.52,.45],k0:[.5,.6,.7],k1:[.6,.64,.66],k2:[.92,.8,.6],k3:[.6,.42,.25],kd:[12e-5,16e-5],s0:[.5,.66,.82],s1:[.09,.25,.6],s2:[1,.92,.74],m0:[.86,.9,.95],m1:[1.3,1.25,1.15],sc:[1,.88,.68],si:4,h0:[.8,.78,.74],h1:[.42,.35,.24],hi:.8,env:.42,moya:[0,0,0],mo:0,suji:[1,.8,.5],ha:13623456,hg:[.02,.02],ex:1,far:9e3,near:.25,sky:4500,kage:46},junbi:hy,hajimari:i=>{if(window.__modoru&&!i.has("to"))return[...window.__modoru,0];let e={honten:[34.8916,137.059],shiro:[34.8661,137.0475]}[i.get("to")]??[34.864,137.0567];return[...xi(...e),0]},tsukuru(i,e){let t=Ft.h.s,n=Ft.h.nx,s=Ft.h.ny,r=e?2:3,o=e?5:8,a=new tr().load(ah);a.colorSpace=gn,a.anisotropy=8;let l=new ds(Ft.lu.slice(),n*t,s*t,eo);l.magFilter=l.minFilter=dn,l.needsUpdate=!0;let h=ct({c:16777215,s:.55,b:.7,r:.96,lo:.84,hi:1.14,tint:"1.,1.,1.",ue:`{vec2 q=vec2(vW.x/${(St*n).toFixed(2)}+${(wn/n).toFixed(6)},vW.z/${(St*s).toFixed(2)}+${(vn/s).toFixed(6)});vec3 p=texture2D(uP,vec2(q.x,1.-q.y)).rgb;float L=distance(vW,cameraPosition);float lu=texture2D(uL,q+(A.rg-.5)*.0002).r*255.;float l=dot(p,vec3(.3,.5,.2));p=mix(vec3(l),p,1.35)*.92;float ne=smoothstep(160.,20.,L);vec3 ku=mix(vec3(.075,.10,.03),vec3(.19,.22,.07),gA.r),tu=mix(vec3(.17,.13,.085),vec3(.31,.25,.17),gA.r);vec3 e=p;if(lu>.5&&lu<1.5)e=mix(p,mix(vec3(.62,.43,.10),vec3(.44,.38,.09),smoothstep(.35,.65,A.a))*(.62+l*.9),.80);else if(lu<2.5)e=mix(p,mix(tu,ku,smoothstep(.3,.7,A.a)),.45);else if(lu<3.5)e=mix(p,ku,.55);else if(lu<4.5)e=mix(p,ku,.4);else e=mix(p,mix(tu,vec3(.27,.25,.22),.6)*(.6+gA.r*.7),.6*ne);{float sn=0.;for(int i=0;i<4;i++)sn=max(sn,smoothstep(250.,170.,distance(vW.xz,uH[i])));sn*=smoothstep(3.4,2.2,vW.y)*step(.12,p.r-p.b*.72);e=mix(e,vec3(.74,.66,.50)*(.84+.3*gA.r),sn*.85);}diffuseColor.rgb=e*.82*(.8+.4*gA.r*ne+.2*(1.-ne));G*=mix(.15,1.,ne);}`}),d=h.onBeforeCompile;h.onBeforeCompile=(U,X)=>{d(U,X),U.uniforms.uP={value:a},U.uniforms.uL={value:l},U.uniforms.uH={value:rf.map(C=>new Ae(...xi(C[1],C[2])))},U.fragmentShader=U.fragmentShader.replace("uniform sampler2D uN;","uniform sampler2D uN,uP,uL;uniform vec2 uH[4];")};let g=(U,X,C)=>{let k=t/C,Q=[],te=[];for(let xe=0;xe<=k;xe++)for(let J=0;J<=k;J++){let ge=U*t+J*C,he=X*t+xe*C;Q.push((ge/t-wn)*St,ge>=0&&he>=0&&ge<Ft.W&&he<Ft.HH?Ft.q[he*Ft.W+ge]:-3,(he/t-vn)*St)}for(let xe=0;xe<k;xe++)for(let J=0;J<k;J++){let ge=xe*(k+1)+J,he=ge+k+1;te.push(ge,he,ge+1,he,he+1,ge+1)}let ne=new Et;ne.setAttribute("position",new et(Q,3)),ne.setIndex(te),ne.computeVertexNormals();let re=new Ye(ne,h);return re.receiveShadow=!0,re};{let U=[];for(let X=0;X<s;X+=2)for(let C=0;C<n;C+=2){let k=[],te=2*t/4,ne=[];for(let J=0;J<=te;J++)for(let ge=0;ge<=te;ge++){let he=C*t+ge*4,le=X*t+J*4;k.push((he/t-wn)*St,Ft.q[Math.min(le,Ft.HH-1)*Ft.W+Math.min(he,Ft.W-1)]-0,(le/t-vn)*St)}for(let J=0;J<te;J++)for(let ge=0;ge<te;ge++){let he=J*(te+1)+ge,le=he+te+1;ne.push(he,le,he+1,le,le+1,he+1)}let re=new Et;re.setAttribute("position",new et(k,3)),re.setIndex(ne),re.computeVertexNormals();let xe=new Ye(re,h);xe.receiveShadow=!1,xe.userData={x:C,y:X},i.add(xe),U.push(xe)}i.userData.toi=U}let c=xy(),u=new Ye(new Bt(6e4,6e4).rotateX(-Math.PI/2),c);u.position.y=-.9,i.add(u);let f=new it({vertexColors:!0,roughness:.85,envMapIntensity:.8});f.onBeforeCompile=U=>{U.uniforms.uN=Wt.noi,U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL;`).replace("#include <project_vertex>",`#include <project_vertex>
vK=uv;vL=-mvPosition.z;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL;uniform sampler2D uN;float mdo;`).replace("#include <color_fragment>",`#include <color_fragment>
{float ty=floor((vK.y+20.)/100.);vec2 q=vec2(vK.x,vK.y-ty*100.);mdo=0.;vec4 n=texture2D(uN,q*.11);diffuseColor.rgb*=.86+.28*n.r;if(ty>3.5){float by=q.y*13.,bx=q.x*4.4+floor(by)*.5;vec2 b=abs(vec2(fract(bx),fract(by))-.5);float fa=smoothstep(26.,6.,vL),h=fract(sin(floor(bx)*12.7+floor(by)*47.3)*4375.5);vec3 c=mix(vec3(.30,.085,.05),vec3(.40,.13,.075),mix(.5,h,fa))*(.8+.4*n.r);c=mix(c,vec3(.42,.36,.30),max(step(.47,b.x),step(.42,b.y))*fa*.7);float fl=floor(max(q.y,0.)/3.1),y=q.y-fl*3.1,x=mod(q.x,2.6)-1.3;float w=step(abs(x),.42)*step(.95,y)*step(y,2.35)*step(0.,q.y),se=step(abs(x),.58)*(step(.78,y)*step(y,.95)+step(2.35,y)*step(y,2.6))*step(0.,q.y);c=mix(c,vec3(.52,.49,.43),se);c=mix(c,mix(vec3(.05,.07,.08),vec3(.45),step(.38,abs(x))+step(abs(x),.025)+step(abs(y-1.65),.025)),w);diffuseColor.rgb=c;mdo=w*.7;}else if(ty>2.5){vec3 wd=vec3(.115,.07,.042)*(.7+.6*texture2D(uN,vec2(q.x*2.3,q.y*.35)).r);float x=mod(q.x,1.9)-.95;float ha=step(.84,abs(x)),sh=step(.5,q.y)*step(q.y,2.35);vec3 c=mix(vec3(.60,.56,.48)*(.9+.2*n.r),wd,step(q.y,.5)+step(abs(q.y-2.5),.14));vec3 ko=mix(wd*.45,wd*1.25,step(.62,fract(x*8.)));c=mix(c,ko,sh);c=mix(c,wd*1.1,ha);diffuseColor.rgb=c*(1.-.35*smoothstep(1.2,.0,q.y)*.4);}else if(ty>.5){float fl=floor(max(q.y,0.)/2.8),y=q.y-fl*2.8;float sx=ty>1.5?5.2:2.7,ix=floor(q.x/sx),x=q.x-ix*sx,h=fract(sin(ix*12.7+fl*47.3)*4375.5);float w=ty>1.5?1.3:mix(.55,.95,h),c=sx*.5;float lo=(fl<.5&&h>.6)?.25:1.0,hi=2.12;vec2 a=vec2(abs(x-c),y);float d=max(a.x-w,max(lo-y,y-hi)),aa=max(.012,vL*.0011);float on=step(.22,h)*step(.0,q.y);float wk=smoothstep(.09+aa,.09-aa,d)*on,gl=smoothstep(aa,-aa,d)*on*smoothstep(.02,.02+aa,abs(x-c)-.0);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.80,.78),wk);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.05,.07,.09),vec3(.30,.33,.34),step(.62,fract(h*7.3))*.8),gl);mdo=gl;diffuseColor.rgb*=1.-.35*smoothstep(.45,.0,q.y);diffuseColor.rgb*=1.-.10*smoothstep(.06,.0,abs(y-.04));}else if(q.y>.05)diffuseColor.rgb*=.92+.10*step(.5,fract(q.x*2.4));}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.12,mdo);`)};let m=new it({vertexColors:!0,roughness:.62,envMapIntensity:.8});m.onBeforeCompile=U=>{U.uniforms.uN=Wt.noi,U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL,vU;`).replace("#include <project_vertex>",`#include <project_vertex>
vK=uv;vL=-mvPosition.z;vU=normal.y;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL,vU;uniform sampler2D uN;`).replace("#include <color_fragment>",`#include <color_fragment>
{vec4 n=texture2D(uN,vK*.09);diffuseColor.rgb*=.80+.42*n.r;if(vU<.985){float f=smoothstep(60.,14.,vL);float a=abs(fract(vK.x*3.6)-.5)*2.,b=fract(vK.y*3.4);diffuseColor.rgb*=mix(1.,(.62+.5*sqrt(max(0.,1.-a*a*.8)))*(.78+.34*smoothstep(0.,.25,b)),f);}}`)};let p=new it({vertexColors:!0,roughness:.92,envMapIntensity:.6,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-60});p.onBeforeCompile=U=>{U.uniforms.uN=Wt.noi,U.vertexShader=U.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vQ;`).replace("#include <project_vertex>",`#include <project_vertex>
vK=uv;vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),U.fragmentShader=U.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vQ;uniform sampler2D uN;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=distance(vQ,cameraPosition);vec4 n=texture2D(uN,vQ.xz*.05),m=texture2D(uN,vQ.xz*2.7);float w=vColor.g*24.,aa=max(.02,L*.0016);vec3 c=mix(vec3(.17,.17,.175),vec3(.25,.25,.25),n.r)*(.82+.36*m.r*smoothstep(50.,5.,L)+.18*smoothstep(5.,50.,L));float e=w*.5-abs(vK.x);float si=smoothstep(.07+aa,.07-aa,abs(e-.45))*step(5.5,w);float ce=smoothstep(.07+aa,.07-aa,abs(vK.x))*step(5.5,w)*mix(step(.45,fract(vK.y/10.)),1.,step(.5,vColor.b));c=mix(c,vec3(.78,.78,.75),max(si,ce)*(.55+.35*m.r)*smoothstep(400.,120.,L));if(vColor.r>.5){c=mix(vec3(.30,.27,.24),vec3(.46,.43,.39),m.r);}diffuseColor.rgb=c;}`)};let _=ct({c:8089443,s:1.3,b:1.6,r:.95,lo:.5,hi:1.5}),y=new it({color:9076600,metalness:.7,roughness:.35}),M=Ht(256,256,U=>{for(let X=0;X<900;X++){let C=xt()*6.3,k=Math.sqrt(xt())*(X%3?112:122);U.fillStyle=`hsl(${A(78,118)},${A(26,42)}%,${A(20,52)}%)`,U.beginPath(),U.ellipse(128+Math.cos(C)*k,128+Math.sin(C)*k,A(4.5,8.5),A(2.4,4.4),xt()*3,0,6.3),U.fill()}}),v=(()=>{let U=va(e?7:11,2.5,4),X=U.attributes.position;for(let k=0;k<X.count;k++)X.setY(k,X.getY(k)*1.05+5);let C=new at(.16,.28,4.4,5).translate(0,2,0);return[U,C]})(),E=vs(M,16777215,".02"),w=new it({color:5981750,roughness:.95});for(let U of[E,w]){let X=U.onBeforeCompile;U.onBeforeCompile=(C,k)=>{X?.call(U,C,k),C.fragmentShader=C.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{float L=length(vViewPosition);if(L<7.6&&fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))>smoothstep(4.5,7.6,L))discard;}`)},U.customProgramCacheKey=()=>"chika"+(U===E)}let x=new Kt,S=new O,P=new O,I=new O(0,1,0),N=new _t,W=new ze,F=new Map,$=rh.sen.flatMap(U=>U.p.filter((X,C)=>C%2===0).map(([X,C,k])=>[(X-wn)*St,(C-vn)*St,k])),ee=rh.sen.flatMap(U=>U.eki.map(X=>[(U.p[X[1]][0]-wn)*St,(U.p[X[1]][1]-vn)*St])),de=U=>{let X=U[U.length>>1];return ee.some(C=>Math.hypot(C[0]-X[0],C[1]-X[1])<95)||$.some(C=>Math.hypot(C[0]-X[0],C[1]-X[1])<60&&C[2]-on(C[0],C[1])>1.5)},L=(U,X,C)=>{let k=new It,Q=F1(U,X);if(C&&k.add(g(U,X,1)),!Q)return k;let te=Ms(),ne=Ms(),re=Ms(),xe=Ms(),J=Ms(),ge=Ms();if(my(Q,U,X),C){for(let Je of Q.t)gy(te,ne,Je);for(let Je of Q.r){let ie=dr[Je.w];of(re,Je.p,Je.ho?1.6:ie,Je.ha?(se,pe,Me,je)=>Math.max(on(...Me),Je.y0*(1-je)+Je.y1*je)+.22:(se,pe)=>dy(se,pe)+.07+Je.w*.012,[Je.ho?1:0,(Je.ho?1.6:ie)/24,Je.ko?1:0])}for(let Je of Q.s)if(!(Je.f!==21||de(Je.p))){of(J,Je.p,3.4,(ie,se)=>on(ie,se)+.16,[1,1,1]);for(let ie of[-.53,.53])of(ge,Je.p.map((se,pe,Me)=>{let je=Me[Math.min(Me.length-1,pe+1)],Qe=Me[Math.max(0,pe-1)],Fe=Math.hypot(je[0]-Qe[0],je[1]-Qe[1])||1;return[se[0]-(je[1]-Qe[1])/Fe*ie,se[1]+(je[0]-Qe[0])/Fe*ie]}),.09,(se,pe)=>on(se,pe)+.3,[1,1,1])}}else for(let Je of Q.t){let ie=0,se=Je.p,pe=se.length;for(let rt=0;rt<pe;rt++){let vt=se[rt],ot=se[(rt+1)%pe];ie+=vt[0]*ot[1]-ot[0]*vt[1]}if(ie/=2,Math.abs(ie)<45)continue;ie<0&&se.reverse();let Me=Math.abs(ie),je=Qn(se[0][0],se[0][1]),Qe=se[0][1]>7e3?6:Je.k===2?34:Je.k===1?Me<350?9:12:Je.k===3?3:Me>400?8:6.6,Fe=on(...se[0]),ut=V1[Math.floor(je*8)];for(let rt=0;rt<pe;rt++){let vt=se[rt],ot=se[(rt+1)%pe],Yt=ot[0]-vt[0],jt=ot[1]-vt[1],Xt=Math.hypot(Yt,jt);Xt<1.5||Ai(te,[vt[0],Fe-1,vt[1]],[vt[0],Fe+Qe,vt[1]],[ot[0],Fe+Qe,ot[1]],[ot[0],Fe-1,ot[1]],[jt/Xt,0,-Yt/Xt],[0,-1,0,Qe,Xt,Qe,Xt,-1],ut.map(pn=>pn*.86))}let Dt=si.triangulateShape(se.map(rt=>new Ae(rt[0],rt[1])),[]),Pt=ne.p.length/3;for(let rt of se)ne.p.push(rt[0],Fe+Qe,rt[1]),ne.n.push(0,1,0),ne.u.push(rt[0],rt[1]),ne.c.push(...Je.c);for(let[rt,vt,ot]of Dt){let Yt=se[rt],jt=se[vt],Xt=se[ot];(jt[0]-Yt[0])*(Xt[1]-Yt[1])-(jt[1]-Yt[1])*(Xt[0]-Yt[0])>0?ne.i.push(Pt+rt,Pt+ot,Pt+vt):ne.i.push(Pt+rt,Pt+vt,Pt+ot)}}for(let Je of Q.a){let ie=1e9;for(let ut of Je[0]){let Dt=on(...ut);Dt<ie&&(ie=Dt)}let se=Je.map(ut=>ut.map(Dt=>new Ae(Dt[0],Dt[1]))),pe=0;for(let ut=0;ut<se[0].length;ut++){let Dt=se[0][ut],Pt=se[0][(ut+1)%se[0].length];pe+=Dt.x*Pt.y-Pt.x*Dt.y}if(!C&&Math.abs(pe)<6e3)continue;let Me=Math.abs(pe)/2>5e3,je=si.triangulateShape(se[0],se.slice(1)),Qe=se.flat(),Fe=xe.p.length/3;for(let ut of Qe)xe.p.push(ut.x,fy(ut.x,ut.y,ie,Me),ut.y),xe.n.push(0,1,0);for(let[ut,Dt,Pt]of je){let rt=Qe[ut],vt=Qe[Dt],ot=Qe[Pt];(vt.x-rt.x)*(ot.y-rt.y)-(vt.y-rt.y)*(ot.x-rt.x)>0?xe.i.push(Fe+ut,Fe+Pt,Fe+Dt):xe.i.push(Fe+ut,Fe+Dt,Fe+Pt)}}let he=(Je,ie,se,pe=!0)=>{if(!Je.i.length)return;let Me=new Ye(ch(Je),ie);Me.castShadow=se&&C,Me.receiveShadow=pe&&C,k.add(Me)};he(te,f,!0),he(ne,m,!0),he(re,p,!1),he(xe,c,!1),he(J,_,!1),he(ge,y,!1),C&&ue(k,Q,U,X);let le=[],Ke=C?e?11:8:20;for(let Je=0;Je<St;Je+=Ke)for(let ie=0;ie<St;ie+=Ke){let se=(U-wn)*St+Je,pe=(X-vn)*St+ie,Me=Qn(se*.1,pe*.13),je=Qn(pe*.21,se*.17),Qe=Pa(se,pe);if(Qe===3||C&&Qe===4&&Me<.2){let Fe=se+(Me-.5)*Ke*.9,ut=pe+(je-.5)*Ke*.9,Dt=on(Fe,ut);Dt>.4&&le.push([Fe,Dt-.4,ut,C?.75+Me*.7:1.5+Me*.9,je])}}if(C&&le.length)for(let Je of Q.r){let ie=Je.p;for(let se=0;se<ie.length-1;se++){let pe=ie[se],Me=ie[se+1],je=(Me[0]-pe[0])**2+(Me[1]-pe[1])**2||1;for(let Qe of le){if(!Qe[3])continue;let Fe=Math.max(0,Math.min(1,((Qe[0]-pe[0])*(Me[0]-pe[0])+(Qe[2]-pe[1])*(Me[1]-pe[1]))/je));Math.hypot(Qe[0]-pe[0]-(Me[0]-pe[0])*Fe,Qe[2]-pe[1]-(Me[1]-pe[1])*Fe)<dr[Je.w]/2+1.6&&(Qe[3]=0)}}}let bt=le.filter(Je=>Je[3]);if(bt.length)for(let[Je,ie]of C?[[0,E],[1,w]]:[[0,E]]){let se=new Zt(v[Je],ie,bt.length);bt.forEach(([pe,Me,je,Qe,Fe],ut)=>{se.setMatrixAt(ut,N.compose(S.set(pe,Me,je),x.setFromAxisAngle(I,Fe*6.3),P.set(Qe,Qe*(.85+Fe*.4),Qe))),Je||se.setColorAt(ut,W.setHSL(.19+Fe*.1,.16+Fe*.14,.26+Fe*.16))}),se.castShadow=C,se.receiveShadow=C,se.computeBoundingSphere(),k.add(se)}return k},Z=(()=>{let U=new at(.11,.17,9.6,7).translate(0,4.6,0),X=new sn(1.7,.09,.09).translate(0,8.9,0),C=new sn(1.2,.08,.08).translate(0,8.1,0),k=new at(.24,.24,.7,8).translate(.36,7.3,0),Q=[U,X,C,k].map(re=>re.toNonIndexed()),te=Q.reduce((re,xe)=>re+xe.attributes.position.count,0),ne=new Et;for(let re of["position","normal"]){let xe=new Float32Array(te*3),J=0;for(let ge of Q)xe.set(ge.attributes[re].array,J),J+=ge.attributes[re].array.length;ne.setAttribute(re,new fn(xe,3))}return ne})(),G=ct({c:9276294,s:.9,b:.5,r:.9,lo:.7,hi:1.15}),B=new Is({color:2764083,transparent:!0,opacity:.55}),z=ct({c:10986394,s:.7,b:.8,r:.95,lo:.7,hi:1.15,ue:"{vec2 q=vec2(abs(wn.x)>.7?vW.z:vW.x,vW.y);vec2 e=abs(fract(q/vec2(.4,.2)+vec2(floor(q.y/.2)*.5,0.))-.5);diffuseColor.rgb*=1.-.35*max(step(.475,e.x),step(.45,e.y))*smoothstep(30.,6.,distance(vW,cameraPosition));}"}),j=vs(M,16777215,".01"),ue=(U,X,C,k)=>{let Q=(C-wn)*St,te=(k-vn)*St,ne=(se,pe)=>se>=Q&&pe>=te&&se<Q+St&&pe<te+St,re=new Map,xe=(se,pe)=>Math.floor(se/12)+","+Math.floor(pe/12),J=X.t.map(se=>{let pe=1e9,Me=1e9,je=-1e9,Qe=-1e9;for(let[Fe,ut]of se.p)pe=Math.min(pe,Fe),Me=Math.min(Me,ut),je=Math.max(je,Fe),Qe=Math.max(Qe,ut);return[pe,Me,je,Qe]}),ge=(se,pe,Me)=>J.some(je=>se>je[0]-Me&&se<je[2]+Me&&pe>je[1]-Me&&pe<je[3]+Me),he=[];for(let se of X.r)for(let pe=0;pe<se.p.length-1;pe++)he.push([se.p[pe],se.p[pe+1],dr[se.w]/2,se]);let le=(se,pe,Me,je)=>he.some(([Qe,Fe,ut,Dt])=>{if(Dt===je)return!1;let Pt=Fe[0]-Qe[0],rt=Fe[1]-Qe[1],vt=Pt*Pt+rt*rt||1,ot=Math.max(0,Math.min(1,((se-Qe[0])*Pt+(pe-Qe[1])*rt)/vt));return Math.hypot(se-Qe[0]-Pt*ot,pe-Qe[1]-rt*ot)<ut+Me}),Ke=[],bt=[],Je=Ms(),ie=[];for(let se of X.r){if(se.ho||se.ha||se.w>3)continue;let pe=dr[se.w]/2,Me=Qn(se.p[0][0],se.p[0][1])<.5?-1:1,je=null,Qe=14*Qn(se.p[0][1],3.1);for(let Fe=0;Fe<se.p.length-1;Fe++){let ut=se.p[Fe],Dt=se.p[Fe+1],Pt=Dt[0]-ut[0],rt=Dt[1]-ut[1],vt=Math.hypot(Pt,rt);if(vt<.5)continue;let ot=Pt/vt,Yt=rt/vt;for(let jt=30-Qe;jt<vt;jt+=30){let Xt=ut[0]+ot*jt-Yt*(pe+.35)*Me,pn=ut[1]+Yt*jt+ot*(pe+.35)*Me,ii=Pa(Xt,pn);if(!ne(Xt,pn)||ii!==5&&ii!==0&&ii!==2&&ii!==1||le(Xt,pn,.1,se)||ge(Xt,pn,-.1)){je=null;continue}let At=[Xt,on(Xt,pn),pn,Math.atan2(-Yt,ot)+Math.PI/2];Ke.push(At),je&&bt.push([je,At]),je=At}Qe=(Qe+vt)%30;for(let jt of[-1,1])for(let Xt=1.5;Xt<vt-6;Xt+=7.5){let pn=Qn(ut[0]+Xt*jt,ut[1]*1.3);if(pn>.62)continue;let ii=pe+.55,At=pn<.44?6.2:4.2,zt=[ut[0]+ot*Xt-Yt*ii*jt,ut[1]+Yt*Xt+ot*ii*jt],T=[zt[0]+ot*At,zt[1]+Yt*At],K=(zt[0]+T[0])/2,me=(zt[1]+T[1])/2;if(!ne(K,me)||Pa(K,me)!==5||[zt,T,[K,me]].some(ke=>le(ke[0],ke[1],.25,se)||ge(ke[0],ke[1],.15))||!ge(K-Yt*7*jt,me+ot*7*jt,3))continue;let ae=on(...zt),ce=on(...T);if(pn<.4){let ke=pn<.2?1.25:1.6,lt=.07,Xe=[-Yt,ot],nt=[zt[0]+Xe[0]*lt,zt[1]+Xe[1]*lt],wt=[T[0]+Xe[0]*lt,T[1]+Xe[1]*lt],Tt=[T[0]-Xe[0]*lt,T[1]-Xe[1]*lt],kt=[zt[0]-Xe[0]*lt,zt[1]-Xe[1]*lt],ft=Math.max(ae,ce),Nt=(an,Qt,tn)=>Ai(Je,[an[0],Math.min(ae,ce)-.4,an[1]],[an[0],ft+ke,an[1]],[Qt[0],ft+ke,Qt[1]],[Qt[0],Math.min(ae,ce)-.4,Qt[1]],tn,[0,0,0,0,0,0,0,0],[1,1,1]);Nt(wt,nt,[Xe[0],0,Xe[1]]),Nt(kt,Tt,[-Xe[0],0,-Xe[1]]),Nt(nt,kt,[-ot,0,-Yt]),Nt(Tt,wt,[ot,0,Yt]),Ai(Je,[nt[0],ft+ke,nt[1]],[wt[0],ft+ke,wt[1]],[Tt[0],ft+ke,Tt[1]],[kt[0],ft+ke,kt[1]],[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1])}else for(let ke=.5;ke<At;ke+=.85)ie.push([zt[0]+ot*ke,on(zt[0]+ot*ke,zt[1]+Yt*ke),zt[1]+Yt*ke,pn*9+ke])}}}if(Ke.length){let se=new Zt(Z,G,Ke.length);Ke.forEach((pe,Me)=>se.setMatrixAt(Me,N.compose(S.set(pe[0],pe[1],pe[2]),x.setFromAxisAngle(I,pe[3]),P.set(1,1,1)))),se.castShadow=se.receiveShadow=!0,se.computeBoundingSphere(),U.add(se)}if(bt.length){let se=[];for(let[Me,je]of bt)for(let[Qe,Fe]of[[-.75,8.95],[0,8.95],[.75,8.95],[-.5,8.15],[.5,8.15],[.1,6.6]]){let ut=Dt=>{let Pt=Me[3]+(je[3]-Me[3])*0,rt=Math.cos(Pt),vt=-Math.sin(Pt);return[Me[0]+(je[0]-Me[0])*Dt+rt*Qe,Me[1]+(je[1]-Me[1])*Dt+Fe-Math.sin(Dt*Math.PI)*(Fe<7?.7:.45),Me[2]+(je[2]-Me[2])*Dt+vt*Qe]};for(let Dt=0;Dt<8;Dt++)se.push(...ut(Dt/8),...ut((Dt+1)/8))}let pe=new Et;pe.setAttribute("position",new et(se,3)),U.add(new Zs(pe,B))}if(Je.i.length){let se=new Ye(ch(Je),z);se.castShadow=se.receiveShadow=!0,U.add(se)}if(ie.length){let se=new Zt(V,j,ie.length);ie.forEach((pe,Me)=>{se.setMatrixAt(Me,N.compose(S.set(pe[0],pe[1]-.38,pe[2]),x.setFromAxisAngle(I,pe[3]),P.set(1,1.1,1))),se.setColorAt(Me,W.setHSL(.24,.24,.3))}),se.castShadow=se.receiveShadow=!0,se.computeBoundingSphere(),U.add(se)}},V=(()=>{let U=va(6,.62,.9),X=U.attributes.position;for(let C=0;C<X.count;C++)X.setY(C,X.getY(C)*.9+.75);return U})(),fe=(()=>{let U=Ms();for(let X=0;X<11;X++){let C=X*2.4,k=.05+.13*Qn(X,2),Q=.18+.22*Qn(X,5),te=.62+.2*Qn(X,9),ne=Math.cos(C),re=Math.sin(C),xe=-re*.012,J=ne*.012,ge=U.p.length/3;for(let he=0;he<=4;he++){let le=he/4,Ke=k+Q*le*le,bt=te*le*(1-.22*le*le),Je=he===4?.2:he===3?1.9:1;U.p.push(ne*Ke-xe*Je,bt,re*Ke-J*Je,ne*Ke+xe*Je,bt,re*Ke+J*Je);let ie=le>.6?[.8,.55,.14]:[.36+.2*le,.36+.08*le,.08];U.c.push(...ie,...ie),U.n.push(0,1,0,0,1,0),U.u.push(0,le,1,le),he&&U.i.push(ge-2,ge-1,ge,ge,ge-1,ge+1),ge+=2}}return ch(U)})(),Ee=(()=>{let U=Ms();for(let X=0;X<9;X++){let C=X*2.4,k=.02+.12*Qn(X,1),Q=.1+.12*Qn(X,4),te=.16+.2*Qn(X,8),ne=Math.cos(C),re=Math.sin(C),xe=U.p.length/3;U.p.push(ne*k+re*.012,0,re*k-ne*.012,ne*k-re*.012,0,re*k+ne*.012,ne*(k+Q),te,re*(k+Q));for(let J of[[.09,.12,.03],[.09,.12,.03],[.26,.31,.09]])U.c.push(...J);for(let J=0;J<3;J++)U.n.push(0,1,0),U.u.push(0,0);U.i.push(xe,xe+1,xe+2)}return ch(U)})(),Ue={value:new O},De=()=>{let U=new it({vertexColors:!0,side:Mt,roughness:.8,envMapIntensity:.6});return U.onBeforeCompile=X=>{X.uniforms.uT=Wt.t,X.uniforms.uP=Ue,X.vertexShader=X.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;uniform vec3 uP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 o=instanceMatrix[3].xyz;transformed.xz+=vec2(.09,.05)*position.y*(sin(uT*1.6+o.x*.35+o.z*.22)+.4*sin(uT*3.7+o.x*1.3));vec2 e=o.xz-uP.xz;float L=length(e);transformed.xz+=(L>.01?e/L:vec2(1.,0.))*position.y*1.1*smoothstep(1.5,.2,L);}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);")},U},Le=e?26:38,Ie=.62,qe=[fe,Ee].map(U=>{let X=new Zt(U,De(),Le*Le);return X.frustumCulled=!1,X.receiveShadow=!0,X.count=0,i.add(X),X}),dt="",mt=new Map,Se=U=>{let X=Math.floor(U.x/Ie),C=Math.floor(U.z/Ie),k=(X>>1)+","+(C>>1);if(k===dt)return;dt=k;let Q=[0,0];for(let te=X-(Le>>1);te<X+(Le>>1);te++)for(let ne=C-(Le>>1);ne<C+(Le>>1);ne++){let re=te*100003+ne,xe=mt.get(re);if(xe===void 0){let J=Qn(te*.7,ne*.9),ge=(te+.5+(J-.5)*.5)*Ie,he=(ne+.5+(Qn(ne,te)-.5)*.5)*Ie,le=Pa(ge,he);xe=null,(le===1||(le===2||le===4||le===3)&&J<.6||(le===5||le===0)&&J<.13)&&!ye(ge,he)&&!Ce(ge,he,.3,"t",Ke=>Oe(Ke.p,ge,he))&&!Be(ge,he)&&(xe=[le===1?0:1,ge,on(ge,he),he,J]),mt.set(re,xe)}if(xe){let J=xe[0];qe[J].setMatrixAt(Q[J]++,N.compose(S.set(xe[1],xe[2]-.02,xe[3]),x.setFromAxisAngle(I,xe[4]*40),P.setScalar(.8+xe[4]*.5)))}}mt.size>9e3&&mt.clear(),qe.forEach((te,ne)=>{te.count=Q[ne],te.instanceMatrix.needsUpdate=!0})},Ge=U=>{U.traverse(X=>{X.isInstancedMesh?X.dispose():X.geometry&&X.geometry.dispose()}),i.remove(U)},We=null,$e=(U,X=6)=>{let C=Math.floor(U.x/St+wn),k=Math.floor(U.z/St+vn),Q=[],te=U.x/St+wn-.5,ne=U.z/St+vn-.5;for(let J=k-o;J<=k+o;J++)for(let ge=C-o;ge<=C+o;ge++){if(ge<0||J<0||ge>=n||J>=s)continue;let he=Math.hypot(ge-te,J-ne);he<=o&&Q.push([he,ge,J,he<r-.4?1:0])}Q.sort((J,ge)=>J[0]-ge[0]);let re=performance.now(),xe=new Set;for(let[J,ge,he,le]of Q){let Ke=ge+","+he;xe.add(Ke);let bt=F.get(Ke);if(bt&&(bt.n===le||bt.n&&J<r+.3)||performance.now()-re>X)continue;let Je=L(ge,he,le);bt&&Ge(bt.g),i.add(Je),F.set(Ke,{g:Je,n:le})}for(let[J,ge]of F)xe.has(J)||(Ge(ge.g),F.delete(J));for(let J of i.userData.toi){let ge=1;for(let le=0;le<2&&ge;le++)for(let Ke=0;Ke<2;Ke++){let bt=F.get(J.userData.x+Ke+","+(J.userData.y+le));if(!bt||!bt.n){ge=0;break}}J.visible=!ge,J.position.y=-0;let he=0;for(let le=0;le<2;le++)for(let Ke=0;Ke<2;Ke++){let bt=F.get(J.userData.x+Ke+","+(J.userData.y+le));bt&&bt.n&&(he=1)}J.position.y=he?-1.2:0}},Pe=Ft.h.sak,gt=(U,X)=>{let C=U/St+wn,k=X/St+vn,Q=!1;for(let te of Pe)for(let ne=0,re=te.length-1;ne<te.length;re=ne++){let xe=te[ne],J=te[re];xe[1]>k!=J[1]>k&&C<(J[0]-xe[0])*(k-xe[1])/(J[1]-xe[1])+xe[0]&&(Q=!Q)}return Q},ht=0,Y=0,Ne=0,He=new Map,D=(U,X)=>{let C=U+","+X,k=He.get(C);if(k!==void 0)return k;let Q=F1(U,X);if(Q){let te=ne=>{let re=1e9,xe=1e9,J=-1e9,ge=-1e9;for(let[he,le]of ne)re=Math.min(re,he),xe=Math.min(xe,le),J=Math.max(J,he),ge=Math.max(ge,le);return[re,xe,J,ge]};k={t:Q.t.filter(ne=>ne.k!==3).map(ne=>({p:ne.p,b:te(ne.p)})),r:Q.r.map(ne=>({...ne,b:te(ne.p)})),a:Q.a.map(ne=>({q:ne,b:te(ne[0])}))}}else k=null;return He.set(C,k),He.size>40&&He.delete(He.keys().next().value),k},Ce=(U,X,C,k,Q)=>{let te=Math.floor((U-C)/St+wn),ne=Math.floor((X-C)/St+vn),re=Math.floor((U+C)/St+wn),xe=Math.floor((X+C)/St+vn);for(let J=te-(k==="t"?1:0);J<=re+(k==="t"?1:0);J++)for(let ge=ne-(k==="t"?1:0);ge<=xe+(k==="t"?1:0);ge++){let he=D(J,ge);if(he){for(let le of he[k])if(U>le.b[0]-C&&U<le.b[2]+C&&X>le.b[1]-C&&X<le.b[3]+C&&Q(le))return!0}}return!1},Oe=(U,X,C)=>{let k=!1;for(let Q=0,te=U.length-1;Q<U.length;te=Q++){let ne=U[Q],re=U[te];ne[1]>C!=re[1]>C&&X<(re[0]-ne[0])*(C-ne[1])/(re[1]-ne[1])+ne[0]&&(k=!k)}return k},Ze=(U,X)=>{let C=null;return Ce(U,X,12,"r",k=>{if(!k.ha)return;let Q=k.p,te=0,ne=0;for(let re=0;re<Q.length-1;re++)ne+=Math.hypot(Q[re+1][0]-Q[re][0],Q[re+1][1]-Q[re][1]);for(let re=0;re<Q.length-1;re++){let xe=Q[re],J=Q[re+1],ge=J[0]-xe[0],he=J[1]-xe[1],le=Math.hypot(ge,he)||1,Ke=Math.max(0,Math.min(1,((U-xe[0])*ge+(X-xe[1])*he)/le/le));if(Math.hypot(U-xe[0]-ge*Ke,X-xe[1]-he*Ke)<dr[k.w]/2+.3){let Je=k.y0+(k.y1-k.y0)*(te+Ke*le)/ne+.22;(C===null||Je>C)&&(C=Je)}te+=le}}),C},ye=(U,X,C=.4)=>Ce(U,X,12,"r",k=>{for(let Q=0;Q<k.p.length-1;Q++){let te=k.p[Q],ne=k.p[Q+1],re=ne[0]-te[0],xe=ne[1]-te[1],J=re*re+xe*xe||1,ge=Math.max(0,Math.min(1,((U-te[0])*re+(X-te[1])*xe)/J));if(Math.hypot(U-te[0]-re*ge,X-te[1]-xe*ge)<dr[k.w]/2+C)return!0}}),Be=(U,X)=>on(U,X)<-.75||Ce(U,X,1,"a",C=>Oe(C.q[0],U,X)&&!C.q.slice(1).some(k=>Oe(k,U,X))),Re=U=>{for(let X=0;X<2;X++)Ce(U.x,U.z,.5,"t",C=>{let k=C.p,Q=Oe(k,U.x,U.z),te=1e9,ne=0,re=0;for(let he=0;he<k.length;he++){let le=k[he],Ke=k[(he+1)%k.length],bt=Ke[0]-le[0],Je=Ke[1]-le[1],ie=bt*bt+Je*Je||1,se=Math.max(0,Math.min(1,((U.x-le[0])*bt+(U.z-le[1])*Je)/ie)),pe=le[0]+bt*se,Me=le[1]+Je*se,je=Math.hypot(U.x-pe,U.z-Me);je<te&&(te=je,ne=pe,re=Me)}if(!Q&&te>.42||te<1e-5)return;let xe=Q?-1:1,J=(U.x-ne)/te*xe,ge=(U.z-re)/te*xe;U.x=ne+J*.43,U.z=re+ge*.43})},Ve=(U,X,C=120)=>{let k=null,Q=1e9;return Ce(U,X,C,"r",te=>{if(!(te.ho||te.ha))for(let ne=0;ne<te.p.length-1;ne++){let re=te.p[ne],xe=te.p[ne+1],J=xe[0]-re[0],ge=xe[1]-re[1],he=J*J+ge*ge;if(he<100)continue;let le=Math.max(.1,Math.min(.9,((U-re[0])*J+(X-re[1])*ge)/he)),Ke=re[0]+J*le,bt=re[1]+ge*le,Je=Math.hypot(U-Ke,X-bt)-te.w*2;Je<Q&&gt(Ke,bt)&&(Q=Je,k=[Ke,bt,Math.atan2(-J,-ge)])}}),k||C>500?k:Ve(U,X,600)},R=(U,X)=>!gt(U,X)||Be(U,X)&&!ye(U,X,-.3),b=cf.map(([U,X,C,k])=>{let[Q,te]=xi(C,k),ne=Ve(Q,te);ne&&([Q,te]=ne);let re=new It,xe=Ht(512,160,(he,le,Ke)=>{he.fillStyle="#fffaf0",he.strokeStyle="#d9a441",he.lineWidth=12,he.beginPath(),he.roundRect(8,8,le-16,Ke-16,34),he.fill(),he.stroke(),he.fillStyle="#2a2a30",he.font='700 62px "Hiragino Sans","Yu Gothic",sans-serif',he.textAlign="center",he.fillText(X,le/2,78,le-60),he.font='500 32px "Hiragino Sans","Yu Gothic",sans-serif',he.fillStyle="#8a5a10",he.fillText("\u3053\u3053\u304B\u3089 \u5165\u308C\u307E\u3059",le/2,126)}),J=new di(new ri({map:xe,fog:!1,color:11579568}));J.scale.set(4.2,1.32,1),J.position.y=3.5;let ge=new Ye(new at(1.5,1.5,14,32,1,!0).translate(0,7,0),new Jt({transparent:!0,depthWrite:!1,side:Mt,blending:ei,vertexShader:"varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);v=mix(1.,uv.y,smoothstep(6.,14.,length((modelViewMatrix*vec4(0.,1.,0.,1.)).xyz)));gl_Position=projectionMatrix*q;}",fragmentShader:"varying float v;void main(){gl_FragColor=vec4(vec3(1.2,.8,.3)*pow(1.-v,2.)*.55,1.);}"}));return re.add(J,ge),re.position.set(Q,on(Q,te)+.1,te),i.add(re),{id:U,na:X,x:Q,z:te,g:re}}),q=null,we=[],ve=z1(i,{iti:xi,takasa:on,michiHe:Ve,aki:(U,X,C)=>gt(U,X)&&!Be(U,X)&&!Ce(U,X,C,"t",k=>Oe(k.p,U,X)||k.p.some((Q,te)=>{let ne=k.p[(te+1)%k.p.length],re=ne[0]-Q[0],xe=ne[1]-Q[1],J=Math.max(0,Math.min(1,((U-Q[0])*re+(X-Q[1])*xe)/(re*re+xe*xe||1)));return Math.hypot(U-Q[0]-re*J,X-Q[1]-xe*J)<C}))&&!Ce(U,X,C+4,"r",k=>{for(let Q=0;Q<k.p.length-1;Q++){let te=k.p[Q],ne=k.p[Q+1],re=ne[0]-te[0],xe=ne[1]-te[1],J=Math.max(0,Math.min(1,((U-te[0])*re+(X-te[1])*xe)/(re*re+xe*xe||1)));if(Math.hypot(U-te[0]-re*J,X-te[1]-xe*J)<dr[k.w]/2+C*.8)return!0}}),A:we}),Te=(U,X)=>Ce(U,X,1.2,"t",C=>Oe(C.p,U,X)||C.p.some(k=>Math.hypot(k[0]-U,k[1]-X)<1.5)),oe=U1(i,{M_:St,OX:wn,OZ:vn,takasa:on,michi:ye,naka:gt}),_e=N1(i,{iti:xi,takasa:on,tochi:Pa,michi:ye,uchiKa:Te,mizu:Be,M_:St,OX:wn,OZ:vn,lite:e});return{IR:b,TE:oe,tateNaka:(U,X)=>Ce(U,X,1,"t",C=>Oe(C.p,U,X)),hashi:Ze,mizu:Be,A:we,akari:[],suji:0,cho:0,owari:-1e9,card:[],koshin:$e,naka:gt,D:Ft,iti:xi,ashi:(U,X)=>{let C=Ze(U,X);return Math.max(-.85,on(U,X)+.09,C??-9,oe.ashi(U,X))},seigen(U){Re(U),R(U.x,U.z)&&!R(ht,Y)&&(R(U.x,Y)?R(ht,U.z)?(U.x=ht,U.z=Y):U.x=ht:U.z=Y),ht=U.x,Y=U.z},cam(U,X){let C=on(U.x,U.z)+.45;U.y<C&&(U.y=C);let k=1;for(let Q=1;Q<=10;Q++){let te=Q/10,ne=X.x+(U.x-X.x)*te,re=X.z+(U.z-X.z)*te;if(Ce(ne,re,.25,"t",xe=>Oe(xe.p,ne,re))){k=Math.max(.16,(Q-1.2)/10);break}}k<1&&(U.x=X.x+(U.x-X.x)*k,U.z=X.z+(U.z-X.z)*k,U.y=X.y+(U.y-X.y)*k+.25*(1-k))},hajime(U){oe.reset(),oe.step(.001,U,on(U.x,U.z));for(let X of b)X.ok=0;ht=U.x,Y=U.z,$e(U,1e9)},ugoku(U,X,C){Ne+=U;for(let k of b){let Q=Math.hypot(C.x-k.x,C.z-k.z);Q>9&&(k.ok=1),k.ok&&Q<1.7&&!q&&(q=1,window.__modoru=[k.x,k.z],window.__iku(k.id))}Se(C),ve(C),oe.step(U,C,on(C.x,C.z)+.1),_e.step(U,C),Ue.value.copy(C),Ne>.12&&(Ne=0,$e(C))},michiHe:Ve,na(U,X){let C=null,k=1e9,Q=U/St+wn,te=X/St+vn;for(let ne of Ft.h.lb){if(ne[3]!==210)continue;let re=Math.hypot(ne[1]-Q,ne[2]-te)*St;re<k&&(k=re,C=ne)}return[C[0],k]}}}};var G1=sf;function z1(i,{iti:e,takasa:t,michiHe:n,aki:s,A:r}){let o=sf.map(([d,g,c,u])=>{let[f,m]=e(c,u),p=n(f,m);return{na:d,k:g,x:f,z:m,r:p}});for(let d of["j","t"])for(let[g,c]of fr[d]){let u=(g-20.6)*St,f=(c-16.5)*St;o.some(m=>(m.k===d||m.na)&&Math.hypot(m.x-u,m.z-f)<(m.na?110:30))||o.push({na:"",k:d,x:u,z:f,r:null,mada:1})}let a=0,l=(d,g)=>{let c=Ht(384,96,(f,m,p)=>{f.fillStyle="#3a2a1c",f.beginPath(),f.roundRect(4,4,m-8,p-8,14),f.fill(),f.strokeStyle="#caa468",f.lineWidth=5,f.stroke(),f.fillStyle="#fff6e2",f.font='700 46px "Hiragino Mincho ProN","Yu Mincho",serif',f.textAlign="center",f.textBaseline="middle",f.fillText(d,m/2,p/2+2,m-40)}),u=new di(new ri({map:c,color:12105912,fog:!1}));return u.scale.set(2.6,.65,1),u},h=d=>{d.mada&&(d.r=n(d.x,d.z),d.mada=0);let g=new It,{x:c,z:u,r:f}=d;if(i.add(g),d.g=g,!f)return;let m=c-f[0],p=u-f[1],_=Math.hypot(m,p);_<4?(m=Math.cos(f[2]),p=-Math.sin(f[2]),_=18):(m/=_,p/=_);let y=Math.atan2(m,p),M=d.k==="j"?2.9:d.k==="t"?4.2:4.8,v=(S,P,I)=>{for(let N=P;N<I;N+=1.2)for(let W of[0,2.5,-2.5,5,-5]){let F=f[0]+m*N-p*W,$=f[1]+p*N+m*W;if(s(F,$,S))return[F,$]}return null},E=(S,P,I=1)=>{let N=new It;N.position.set(S[0],t(...S)-.05,S[1]),N.rotation.y=y,N.scale.setScalar(I);let W=P(N);return g.add(N),W},w=(S,P,I=1)=>{for(let[N,W,F]of P)r.push([S[0]+(N*Math.cos(y)+W*Math.sin(y))*I,S[1]+(-N*Math.sin(y)+W*Math.cos(y))*I,F*I])},x=null;if(d.k==="j"){if(x=v(3.4,4,Math.max(16,_)),x){w(x,E(x,P=>ji(P,0)));let S=[x[0]+m*4.5,x[1]+p*4.5];for(let P of[-1,1]){let I=[S[0]-p*2.6*P,S[1]+m*2.6*P];s(...I,.9)&&(E(I,N=>wa(N,0,0,.7,!1)),r.push([...I,.6]))}}}else d.k==="t"?(x=v(4.3,5,Math.max(18,_)),x&&(E(x,S=>{let P=mn();Lt(P,Ta()),ni(S,P)},.72),w(x,[[-5,0,.6],[-3.3,0,.6],[3.3,0,.6],[5,0,.6]],.72))):d.na==="\u897F\u5C3E\u5E02\u6B74\u53F2\u516C\u5712"&&(x=v(6.5,8,70),x&&(E(x,S=>{let P=mn();Lt(P,go(3)),ni(S,P)}),w(x,[[0,0,5.4]])));if(d.na){let S=l(d.na),P=x?[x[0]-p*M,x[1]+m*M]:[f[0]+m*4,f[1]+p*4];S.position.set(P[0],t(...P)+1.9,P[1]),g.add(S)}g.traverse(S=>{S.isMesh&&(S.castShadow=S.receiveShadow=!0)}),d.q=x};return d=>{if(!(a++%20))for(let g of o){let c=Math.hypot(d.x-g.x,d.z-g.z);if(c<420&&!g.g){h(g),a=1;return}g.g&&(g.g.visible=c<520)}}}var yo=.66,Oa=.92,wo='"Hiragino Maru Gothic ProN","Hiragino Sans","Yu Gothic",sans-serif',hh=(i,e,t)=>{let n=new yn,s=-i/2,r=-e/2;return n.moveTo(s+t,r),n.lineTo(s+i-t,r),n.quadraticCurveTo(s+i,r,s+i,r+t),n.lineTo(s+i,r+e-t),n.quadraticCurveTo(s+i,r+e,s+i-t,r+e),n.lineTo(s+t,r+e),n.quadraticCurveTo(s,r+e,s,r+e-t),n.lineTo(s,r+t),n.quadraticCurveTo(s,r,s+t,r),n},W1=(i,e,t)=>{let n=i.attributes.position,s=i.attributes.uv;for(let r=0;r<n.count;r++)s.setXY(r,n.getX(r)/e+.5,n.getY(r)/t+.5);return i},X1=.575,H1=.43,Y1=.155,yy=()=>new it({color:14264383,metalness:.95,roughness:.28,emissive:2890244});function q1(i,e,t,n,s){let r=new tr,o=[],a=Ht(512,714,(x,S,P)=>{x.fillStyle="#1d6f78",x.fillRect(0,0,S,P),x.strokeStyle="#ffffff2e",x.lineWidth=3;for(let I=0;I<P+60;I+=34)for(let N=I/34%2*34;N<S+60;N+=68)for(let W of[34,23,12])x.beginPath(),x.arc(N,I,W,Math.PI,0),x.stroke();x.strokeStyle="#f0cf7a",x.lineWidth=8,x.strokeRect(26,26,S-52,P-52),x.fillStyle="#1d6f78",x.beginPath(),x.arc(S/2,P/2,118,0,7),x.fill(),x.stroke(),x.fillStyle="#fff",x.textAlign="center",x.textBaseline="middle",x.font=`800 42px ${wo}`,x.fillText("\u306B\u3057\u304A",S/2,P/2-28),x.fillText("\u3055\u3093\u307DGO",S/2,P/2+28)});n.forEach(([x,S,P,I,N,W,F,$],ee)=>{let de=new It,L=hh(yo,Oa,.045),Z=hh(X1,H1,.02),G=Z.getPoints(6).map(Ie=>new Ae(Ie.x,Ie.y+Y1)).reverse();L.holes.push(new Ps(G));let B=Ht(1024,1428,(Ie,qe,dt)=>{let mt=Ie.createLinearGradient(0,0,qe,dt);mt.addColorStop(0,"#fffdf3"),mt.addColorStop(1,"#f6e7c4"),Ie.fillStyle=mt,Ie.fillRect(0,0,qe,dt),Ie.strokeStyle="#d9a441",Ie.lineWidth=7,Ie.strokeRect(34,34,qe-68,dt-68),Ie.fillStyle="#2a2a30",Ie.textAlign="center",Ie.textBaseline="middle";let Se=112;do Ie.font=`800 ${Se}px ${wo}`,Se-=4;while(Ie.measureText(S).width>qe-150);Ie.fillText(S,qe/2,970),Ie.fillStyle="#d9a441",Ie.fillRect(qe/2-70,1050,140,9),Ie.fillStyle="#4a4640",Ie.font=`600 58px ${wo}`,Ie.fillText(P,qe/2,1140),Ie.fillStyle="#1d6f78",Ie.font=`700 46px ${wo}`;{let Ge=46;do Ie.font=`700 ${Ge}px ${wo}`,Ge-=2;while(Ie.measureText(F).width>qe-130)}Ie.fillText(F,qe/2,1250),Ie.fillStyle="#7a7468",Ie.font=`500 30px ${wo}`,Ie.fillText("\u7D75\u306E \u3082\u3068\u306E \u5199\u771F\u3000"+$,qe/2,1336)}),z=new js({map:B,roughness:.62,clearcoat:.3,clearcoatRoughness:.35,emissive:16777215,emissiveMap:B,emissiveIntensity:.12});z.onBeforeCompile=Ie=>{Ie.uniforms.uT=Wt.t,Ie.vertexShader=Ie.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position;`),Ie.fragmentShader=Ie.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;uniform float uT;`).replace("#include <opaque_fragment>",`{float a=dot(normal,normalize(vViewPosition))*7.+vL.x*5.+vL.y*4.;vec3 r=.5+.5*cos(a*2.+vec3(0.,2.1,4.2));float b=smoothstep(.10,0.,abs(fract(vL.x*.6+vL.y*.35-uT*.16)-.5));outgoingLight+=r*.09+vec3(1.,.95,.8)*b*.16;}
#include <opaque_fragment>`)};let j=new Ye(W1(new Zi(L,8),yo,Oa),z);j.position.z=.0325;let ue=r.load(x);ue.colorSpace=gn,ue.anisotropy=8;let V=new Ye(new Bt(X1*1.09,H1*1.09),new it({map:ue,roughness:.7,emissive:16777215,emissiveMap:ue,emissiveIntensity:.42}));V.position.set(0,Y1,-.012);let fe=hh(yo,Oa,.045);fe.holes.push(new Ps(G));let Ee=new Ye(new Fn(fe,{depth:.046,bevelEnabled:!0,bevelSize:.006,bevelThickness:.004,bevelSegments:2,curveSegments:8}).translate(0,0,-.024),yy()),Ue=new Ye(W1(new Zi(hh(yo,Oa,.045),8),yo,Oa).rotateY(Math.PI),new it({map:a,roughness:.4,emissive:16777215,emissiveMap:a,emissiveIntensity:.2}));Ue.position.z=-.0335;let De=Ue.geometry.attributes.uv;for(let Ie=0;Ie<De.count;Ie++)De.setX(Ie,1-De.getX(Ie)*1);let Le=Ue.geometry.attributes.position;for(let Ie=0;Ie<Le.count;Ie++)De.setX(Ie,.5-Le.getX(Ie)/yo);for(let Ie of[j,V,Ee,Ue])Ie.castShadow=Ie!==V,Ie.receiveShadow=!0,de.add(Ie);o.push({g:de,na:S,hi:P,p:new O(...I),span:N,mk:W,n:ee,got:s.has(x),src:x,mini:null})});let l=new Jt({transparent:!0,depthWrite:!1,side:Mt,blending:ei,uniforms:{uT:Wt.t},vertexShader:"varying vec2 u;varying float vd;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);vd=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 u;varying float vd;uniform float uT;void main(){float a=smoothstep(1.6,5.5,vd)*pow(max(0.,1.-u.y),1.6)*(.55+.45*sin(u.x*44.+uT*1.4)*sin(u.x*19.-uT));gl_FragColor=vec4(vec3(1.,.68,.26)*a*.5,1.);}"}),h=new Jt({transparent:!0,depthWrite:!1,blending:ei,uniforms:{uT:Wt.t},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uT;void main(){float r=length(u),q=fract(uT*.5);float a=smoothstep(.06,0.,abs(r-.55))*.8+smoothstep(.09,0.,abs(r-q))*(1.-q)*.7+smoothstep(.55,0.,r)*.35;gl_FragColor=vec4(vec3(1.4,.85,.3)*a,1.);}"});for(let x of o){let S=new It;S.add(x.g);let P=new Ye(new at(.36,.42,2.3,32,1,!0),l);P.position.y=1.05-x.p.y+.1;let I=new Ye(new Bt(1.7,1.7).rotateX(-Math.PI/2),h);I.position.y=-x.p.y+.1,S.add(P,I),S.position.copy(x.p),S.visible=!x.got,x.h=S,e.add(S)}let d=new Cs;d.environment=t,d.environmentIntensity=.7;let g=new It;d.add(g);let c=new Bs(new ze(1,.86,.68),2.7);c.position.set(-1.3,2.1,1.6),c.target.position.set(0,0,-2.4),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-1,right:1,top:1,bottom:-1,near:.5,far:7}),c.shadow.bias=-8e-4,c.shadow.normalBias=.004;let u=new Bs(new ze(.45,.55,1),2.2);u.position.set(2,1,-4.4),u.target.position.set(0,0,-2.4),g.add(c,c.target,u,u.target),d.add(new nr(11187455,6965816,.75));let f=new Ye(new Bt(40,40),new nn({color:328719,transparent:!0,opacity:0,depthWrite:!1}));f.position.z=-9,g.add(f);let m=new It;g.add(m);let p=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x)),_=x=>x<=0?0:x>=1?1:1-Math.exp(-5.5*x)*Math.cos(x*9.5)*(1-x*.2),y=null,M=0,v=new O,E=null,w=(x,S,P)=>{if(y=x,M=0,x.got=!0,s.add(x.src),P?(x.g.getWorldPosition(v),S.worldToLocal(v)):v.set(0,-1.6,-2.6),x.h.visible=!1,m.clear(),m.add(x.g),x.g.position.set(0,0,0),x.g.rotation.set(0,0,0),x.g.scale.setScalar(1),!x.mini){jl.v=!0;let I=new It;x.mk(I),jl.v=!1;let N=new It;N.add(I),I.scale.setScalar(.62/x.span),x.mini=N}m.add(x.mini),x.mini.visible=!1};return{list:o,S2:d,te:g,get now(){return y},get t(){return M},open:w,tojiru(){y&&M>1&&M<9&&(M=Math.max(M,9))},step(x,S,P,I,N){for(let j of o)j.got||(j.g.position.y=Math.sin(S*1.6+j.n)*.07,j.g.rotation.y=S*1.15+j.n,j.g.rotation.z=Math.sin(S*.9+j.n)*.07,!y&&!N&&Math.hypot(P.x-j.p.x,P.z-j.p.z)<.85&&(E=j,w(j,I,!0)));if(!y)return;M+=x;let W=y,F=innerWidth>innerHeight,$=F?-2.1:-2.7;g.position.copy(I.position),g.quaternion.copy(I.quaternion);let ee=p(M/.95),de=p((M-2.5)/.9),L=p((M-9)/.6),Z=0,G=F?.03:.1;m.position.set(v.x*(1-ee)+Z+L*(F?1.5:.75),v.y*(1-ee)+G*ee-de*.27+L*(F?.95:1.5),v.z*(1-ee)+$*ee),m.scale.setScalar((1-L*.92)*(1+de*.02)),W.g.rotation.set(-1.18*de,(1-ee)*-9.4+Math.sin(M*1.5)*.22*ee*(1-de),0);let B=W.mini,z=(M-2.9)/1.3;if(B.visible=z>0,z>0){let j=_(z);B.scale.set(j,Math.max(.001,_(z-.06)),j),B.position.set(0,.04,.02),B.rotation.set(.37,0,0),B.children[0].rotation.y=Math.sin((M-2.9)*.55)*.62+(1-Math.min(1,z))*1.6,B.children[0].position.y=0}f.material.opacity=.62*ee*(1-L),M>9.6&&(m.clear(),y=null)}}}var ki={machi:L1,hazu:H0,shiro:Q0,cha:a1,shima:m1,taki:O1,chochin:b1},wy=new Set,uh=null;function vy(i){let e=new AbortController,t={signal:e.signal};window.__ok=0;let n=ki[i].ten;I0(n);let s=D0;document.getElementById("na").firstChild.textContent=ki[i].na,document.querySelector("#na small").textContent=ki[i].hi+"\uFF08\u898B\u672C\uFF09";let r=new URLSearchParams(location.search),o=/iPhone|iPad|Android/i.test(navigator.userAgent)||navigator.maxTouchPoints>1,a=r.get("q")?r.get("q")==="1":o,l=new Yl({antialias:!1,powerPreference:"high-performance"});l.toneMapping=bi,l.outputColorSpace=Ks,l.shadowMap.enabled=!0,l.shadowMap.type=sr,document.body.prepend(l.domElement),l.domElement.id="e";let h=Math.min(devicePixelRatio||1,a?1.35:1.6);R0();let d=new Cs;d.fog=new Vo(2236996,.02);let g=new Xn(52,1,n.near??.1,n.far??260),c=!!ki[i].machi,u=0,f=new Ye(new Mn(200,40,24),new Jt({side:kn,depthWrite:!1,fog:!1,uniforms:{uN:Wt.noi,uT:Wt.t},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform sampler2D uN;uniform float uT;${$l}
void main(){vec3 v=normalize(d);float s=max(dot(v,vec3(${Ei.x},${Ei.y},${Ei.z})),0.),h=max(v.y,0.);vec3 c=mix(${s(n.s0)},${s(n.s1)},smoothstep(0.,.6,h));c=mix(c,${s(n.s2)},pow(s,3.)*.66);vec2 q=v.xz/(h+.22);float n=texture2D(uN,q*.13+uT*.0012).a*.6+texture2D(uN,q*.31-uT*.002).r*.4;float k=smoothstep(.5,.78,n)*smoothstep(.02,.25,h);c=mix(c,mix(${s(n.m0)},${s(n.m1)},pow(s,2.)),k*.7);c+=vec3(3.,1.7,.8)*pow(s,60.)*.35+vec3(7.,4.6,2.6)*smoothstep(.9988,.9996,s);c=mix(kiriIro(v),c,smoothstep(-.02,.22,v.y));gl_FragColor=vec4(c,1.);}`})),m=new no(l),p=new Cs;p.add(f),d.environment=m.fromScene(p,.03,.1,300).texture,d.environmentIntensity=n.env,n.sky&&f.scale.setScalar(n.sky/200),d.add(f);let _=new Bs(new ze(...n.sc),n.si);_.castShadow=!0;let y=a?1536:2560;_.shadow.mapSize.set(y,y),Object.assign(_.shadow.camera,c?{left:-n.kage,right:n.kage,top:n.kage,bottom:-n.kage,near:1,far:260}:{left:-19,right:19,top:20,bottom:-19,near:1,far:95}),_.shadow.bias=-6e-4,_.shadow.normalBias=c?.09:.035,_.shadow.radius=2.4,d.add(_,_.target),d.add(new nr(new ze(...n.h0),new ze(...n.h1),n.hi));let M=ki[i].tsukuru(d,a),v=M.A,E=M.TO??[],w=-78,x=Ht(128,128,(ie,se)=>{let pe=ie.createRadialGradient(64,64,0,64,64,64);pe.addColorStop(0,"rgba(255,255,255,1)"),pe.addColorStop(.35,"rgba(255,255,255,.45)"),pe.addColorStop(1,"rgba(255,255,255,0)"),ie.fillStyle=pe,ie.fillRect(0,0,se,se)}),S=[];for(let ie=0;ie<(a?16:26);ie++){let se=new di(new ri({map:x,color:new ze(...n.moya),transparent:!0,opacity:A(.07,.16)*n.mo,depthWrite:!1,fog:!1,blending:ei}));se.scale.set(A(9,17),A(2.2,4.4),1),se.position.set(A(-11,11),A(.4,1.7),-6-ie*(a?4.4:2.8)),se.userData=[se.position.x,A(.03,.09),xt()*6],d.add(se),S.push(se)}let P=[];{let ie="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";for(let se=0;se<(M.suji?a?14:22:0);se++){let pe=A(.5,1.9),Me=17,je=new Bt(pe,Me),Qe=new Ye(je,new Jt({transparent:!0,depthWrite:!1,blending:ei,side:Mt,uniforms:{uT:Wt.t,s:{value:xt()*20},k:{value:A(.1,.24)}},vertexShader:ie,fragmentShader:"varying vec2 u;uniform float uT,s,k;const vec3 SI="+s(n.suji)+";void main(){float e=sin(u.x*3.1416);float q=.65+.35*sin(u.x*19.+s+uT*.3)*sin(u.x*7.-uT*.2+s);gl_FragColor=vec4(SI*e*e*q*k*smoothstep(0.,.35,u.y)*smoothstep(1.,.55,u.y)*(.8+.2*sin(uT*.5+s)),1.);}"})),Fe=A(-5,3.5),ut=6-se*(a?4.9:3.1)+A(-1,1);Qe.position.set(Fe,-.4,ut).addScaledVector(Ei,Me*.46),Qe.userData=1,d.add(Qe),P.push(Qe)}}let I=a?170:300,N=new Float32Array(I*3),W=new Float32Array(I);for(let ie=0;ie<I;ie++)N.set([A(-9,9),A(.2,5),A(12,w-6)],ie*3),W[ie]=xt()*30;let F=new Et;F.setAttribute("position",new fn(N,3)),F.setAttribute("s",new fn(W,1));let $=new Ds(F,new Jt({transparent:!0,depthWrite:!1,blending:ei,uniforms:{uT:Wt.t,px:{value:1}},vertexShader:"attribute float s;uniform float uT,px;varying float a;void main(){vec3 p=position+vec3(sin(uT*.35+s),sin(uT*.5+s*2.)*.5,cos(uT*.3+s*1.7))*.7;vec4 q=modelViewMatrix*vec4(p,1.);a=max(0.,.45+.55*sin(uT*1.3+s*4.))*smoothstep(60.,8.,-q.z);gl_PointSize=px*(mod(s,1.)<.2?34.:15.)/max(1.,-q.z);gl_Position=projectionMatrix*q;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(2.6,1.7,.7)*pow(max(0.,1.-d),2.)*a,1.);}"}));if($.frustumCulled=!1,!c)d.add($);else for(let ie of S)d.remove(ie);let ee=(ie,se,pe)=>{let Me=new Float32Array(ie*3),je=new Float32Array(ie),Qe=new Float32Array(ie),Fe=new Et;Fe.setAttribute("position",new fn(Me,3)),Fe.setAttribute("a",new fn(je,1)),Fe.setAttribute("z",new fn(Qe,1));let ut=new Ds(Fe,new Jt({transparent:!0,depthWrite:!1,blending:pe.add?ei:Fs,uniforms:{c:{value:pe.c},px:$.material.uniforms.px,t:{value:se}},vertexShader:"attribute float a,z;uniform float px;varying float v;void main(){v=a;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=px*z*100./max(.6,-q.z);gl_Position=projectionMatrix*q;}",fragmentShader:"varying float v;uniform vec3 c;uniform sampler2D t;void main(){gl_FragColor=vec4(c,texture2D(t,gl_PointCoord).a*v);}"}));ut.frustumCulled=!1,d.add(ut);let Dt=[],Pt=0;return{de(rt,vt,ot,Yt,jt,Xt,pn,ii){let At=Pt++%ie;Dt[At]={x:rt,y:vt,z:ot,vx:Yt,vy:jt,vz:Xt,s:pn,l:ii,t:0}},step(rt){for(let vt=0;vt<ie;vt++){let ot=Dt[vt];if(!ot){je[vt]=0;continue}if(ot.t+=rt,ot.t>ot.l){Dt[vt]=null,je[vt]=0;continue}ot.vy+=(pe.g||0)*rt;let Yt=Math.exp(-rt*(pe.d||0));ot.vx*=Yt,ot.vy*=Yt,ot.vz*=Yt,ot.x+=ot.vx*rt,ot.y+=ot.vy*rt,ot.z+=ot.vz*rt,Me.set([ot.x,ot.y,ot.z],vt*3);let jt=ot.t/ot.l;je[vt]=(pe.al||1)*Math.sin(Math.min(1,jt*4)*1.57)*(1-jt),Qe[vt]=ot.s*(1+jt*(pe.gr||0))}for(let vt of["position","a","z"])Fe.attributes[vt].needsUpdate=!0}}},de=ee(48,x,{c:new ze(.42,.34,.3),al:.34,g:.1,d:2.6,gr:2.2}),L=ee(160,x,{c:new ze(3.4,1.7,.5),add:1,g:.25,d:.5}),Z=a?90:170,G=new Bt(...n.hg??[.012,.17]),B=new Zt(G,new it({color:n.ha,side:Mt,roughness:.8,emissive:2759176}),Z),z=[];for(let ie=0;ie<Z;ie++)z.push([A(-7,7),A(0,8),A(-14,10),xt()*6,A(.35,.75)]);B.frustumCulled=!1,c||d.add(B);let j=[];{let ie=new yn;ie.moveTo(0,0),ie.bezierCurveTo(.02,.1,.14,.15,.15,.06),ie.bezierCurveTo(.15,0,.08,-.01,.05,-.01),ie.bezierCurveTo(.12,-.03,.11,-.12,.06,-.1),ie.bezierCurveTo(.02,-.09,0,-.04,0,0);let se=new Zi(ie,6).rotateX(-Math.PI/2);for(let pe=0;pe<(M.cho??0);pe++){let Me=new It,je=new it({color:pe%3?16184292:16045940,side:Mt,roughness:.7,emissive:pe%3?4868696:4864528}),Qe=new Ye(se,je),Fe=new Ye(se,je);Fe.scale.x=-1,Me.add(Qe,Fe),d.add(Me),j.push({o:Me,l:Qe,r:Fe,x:(pe%2?-1:1)*A(2.4,4.2),z:4-pe*8+A(-2,2),s:xt()*9})}}let ue=new _t,V=new Kt,fe=new xn,Ee=new O,Ue=new O(1,1,1);function De(ie,se){for(let pe=0;pe<Z;pe++){let Me=z[pe];Me[1]-=Me[4]*ie,Me[0]+=Math.sin(se*.9+Me[3])*ie*.5+ie*.12,Me[1]<.03&&(Me[1]=A(6,9),Me[0]=A(-7,7),Me[2]=A(-14,10));let je=((Me[2]+se*0-D.z)%24+36)%24-16+D.z;ue.compose(Ee.set(Me[0],Me[1],je),V.setFromEuler(fe.set(se*1.7+Me[3],se*2.3*Me[4]+Me[3],Me[3])),Ue),B.setMatrixAt(pe,ue)}B.instanceMatrix.needsUpdate=!0;for(let pe of j){let Me=se*.45+pe.s;pe.o.position.set(pe.x+Math.sin(Me)*1.1+Math.sin(Me*2.3)*.4,.75+Math.sin(Me*1.7)*.28+Math.sin(se*9+pe.s)*.03,pe.z+Math.cos(Me*.8)*1.5),pe.o.rotation.y=Math.atan2(Math.cos(Me)*1.1+Math.cos(Me*2.3)*.92,-Math.sin(Me*.8)*1.2)+Math.PI;let je=Math.sin(se*15+pe.s)*.95+.25;pe.l.rotation.z=je,pe.r.rotation.z=-je}de.step(ie),L.step(ie),E.forEach((pe,Me)=>{let je=Math.hypot(D.x-pe[0],D.z-pe[1]);if(!pe.on&&je<(Me<2?15:9)&&!Ie){pe.on=1e-4;for(let Qe=0;Qe<34;Qe++)L.de(pe[0]+A(-.2,.2),pe.y+A(-.1,.2),pe[1]+A(-.2,.2),A(-.7,.7),A(.2,1.5),A(-.7,.7),A(.03,.09),A(1.2,3))}if(pe.on){pe.on=Math.min(1,pe.on+ie*.9);let Qe=pe.on,Fe=Qe*Qe*(3-2*Qe)+Math.sin(Qe*3.14)*.7;pe.hi.color.setRGB(.12+2.2*Fe,.07+1.02*Fe,.04+.33*Fe),pe.k=Fe,xt()<ie*1.1&&L.de(pe[0]+A(-.15,.15),pe.y+.1,pe[1]+A(-.15,.15),A(-.12,.12),A(.2,.5),A(-.12,.12),A(.02,.045),A(1.5,3))}})}let Le=0,Ie=0,qe=0,dt=1,mt=new It,Se=new It;mt.add(Se),d.add(mt);{let ie=new Mn(1,72,56),se=ie.attributes.position,pe=ie.attributes.uv;for(let Fe=0;Fe<se.count;Fe++){let ut=se.getX(Fe),Dt=se.getY(Fe),Pt=se.getZ(Fe),rt=(Dt+1)/2,vt=1-.17*Math.pow(rt,2.2)-.05*Math.pow(1-rt,3),ot=ut*.385*vt,Yt=Dt*.54,jt=Pt*.33*vt,Xt=Math.hypot(ut+.6,Dt-.8),pn=.12*Math.exp(-Xt*Xt/.05);ot+=pn*.75,Yt-=pn*.95,se.setXYZ(Fe,ot,Yt,jt),pe.setXY(Fe,Pt>.05?.5+ot/.9:.01,.5+Yt/1.2)}ie.computeVertexNormals();let Me=Ht(1024,1024,(Fe,ut)=>{let Dt=Fe.createLinearGradient(0,0,0,ut);Dt.addColorStop(0,"#fffdf6"),Dt.addColorStop(1,"#f3ead6"),Fe.fillStyle=Dt,Fe.fillRect(0,0,ut,ut);let Pt=vt=>ut*(.5+vt/.9),rt=vt=>ut*(.5-vt/1.2);Fe.lineCap="round",Fe.strokeStyle="#33241c",Fe.lineWidth=19;for(let vt of[-1,1]){Fe.beginPath(),Fe.ellipse(Pt(vt*.135),rt(.045),ut*.052,ut*.05,0,Math.PI*1.08,Math.PI*1.92),Fe.stroke();let ot=Fe.createRadialGradient(Pt(vt*.225),rt(-.06),2,Pt(vt*.225),rt(-.06),58);ot.addColorStop(0,"rgba(255,120,130,.75)"),ot.addColorStop(1,"rgba(255,120,130,0)"),Fe.fillStyle=ot,Fe.fillRect(0,0,ut,ut)}Fe.fillStyle="#8e2a2a",Fe.beginPath(),Fe.moveTo(Pt(-.075),rt(-.055)),Fe.quadraticCurveTo(Pt(0),rt(-.07),Pt(.075),rt(-.055)),Fe.bezierCurveTo(Pt(.07),rt(-.185),Pt(-.07),rt(-.185),Pt(-.075),rt(-.055)),Fe.fill(),Fe.fillStyle="#f0838a",Fe.beginPath(),Fe.ellipse(Pt(0),rt(-.135),ut*.038,ut*.018,0,0,7),Fe.fill()}),je=new js({map:Me,color:12894396,roughness:.34,clearcoat:.55,clearcoatRoughness:.3,sheen:.6,sheenColor:new ze(1,.86,.7),sheenRoughness:.5,emissive:new ze(.085,.066,.066)});je.onBeforeCompile=Fe=>{Fe.fragmentShader=Fe.fragmentShader.replace("#include <opaque_fragment>",`{float f=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),2.6);outgoingLight+=vec3(1.,.72,.5)*f*.30;}
#include <opaque_fragment>`)};let Qe=new Ye(ie,je);Qe.position.y=.54,Qe.castShadow=!0,Qe.receiveShadow=!0,Se.add(Qe)}let Ge=new Ye(new Bt(1.25,1).rotateX(-Math.PI/2),new nn({map:x,color:0,alphaMap:x,transparent:!0,opacity:.75,depthWrite:!1,fog:!1}));Ge.position.y=.012,mt.add(Ge);let We=new bn(4,4,{type:Rn,samples:a?2:4}),$e=new Ql(l,We);$e.addPass(new ma(d,g));let Pe=q1(l,d,d.environment,M.card,wy),gt=new ma(Pe.S2,g);gt.clear=!1,gt.clearDepth=!0,gt.enabled=!1,$e.addPass(gt);let ht=new co(new Ae(4,4),.3,.7,1.25);$e.addPass(ht);let Y=new ao({uniforms:{tDiffuse:{value:null},sp:{value:new O},uT:Wt.t,as:{value:1},fade:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform vec3 sp;uniform float uT,as,fade;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture2D(tDiffuse,u).rgb;if(sp.z>0.){vec2 d=(sp.xy-u)/${a?"14":"22"}.;vec2 q=u+d*hs(gl_FragCoord.xy+fract(uT));float w=1.;vec3 g=vec3(0.);for(int i=0;i<${a?"14":"22"};i++){vec3 s=texture2D(tDiffuse,clamp(q,0.,1.)).rgb;float l=dot(s,vec3(.3,.5,.2));g+=min(s,vec3(3.))*smoothstep(.9,2.6,l)*w;w*=.94;q+=d;}c+=.42*(1.-exp(-g*vec3(1.,.70,.46)*.045))*sp.z;}
c*=${(n.ex??1.12).toFixed(3)};c=mix(c,c*vec3(${c?"1.02,.99,.98":".90,.96,1.12"}),smoothstep(.35,0.,dot(c,vec3(.33))));c=aces(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.14);c=pow(max(c,0.),vec3(1./2.2));vec2 e=(u-.5)*vec2(min(as,1.),min(1./as,1.));c*=1.-dot(e,e)*.95;c+=(hs(gl_FragCoord.xy+fract(uT)*9.)-.5)*.012;gl_FragColor=vec4(c*fade,1.);}`});$e.addPass(Y);function Ne(){let ie=innerWidth,se=innerHeight;g.aspect=ie/se,g.fov=ie<se?62:50,g.updateProjectionMatrix(),l.setPixelRatio(h),l.setSize(ie,se),$e.setPixelRatio(h),$e.setSize(ie,se),ht.setSize(ie*h/2,se*h/2),Y.uniforms.as.value=ie/se,$.material.uniforms.px.value=h*(se/700)*2.2}addEventListener("resize",Ne,t),Ne();let He=ki[i].hajimari?.(r)??[0,11],D=new O(+(r.get("x")??He[0]),0,+(r.get("z")??He[1])),Ce=new Ae,Oe=Math.PI,Ze=+(r.get("y")??He[2]??0),ye=.17,Be=Ze,Re={},Ve={id:null,x:0,y:0,dx:0,dy:0},R={id:null},b=!1;addEventListener("keydown",ie=>{Re[ie.code]=1,b=!0,(ie.code.startsWith("Arrow")||ie.code==="Space")&&ie.preventDefault()},t),addEventListener("keyup",ie=>{Re[ie.code]=0},t),addEventListener("blur",()=>{for(let ie in Re)Re[ie]=0},t);let q=l.domElement,we=document.getElementById("wa"),H=document.getElementById("ko");q.addEventListener("pointerdown",ie=>{if(b=!0,document.body.classList.remove("er"),Pe.now){Pe.tojiru();return}try{q.setPointerCapture(ie.pointerId)}catch{}Ve.id===null&&ie.pointerType!=="mouse"&&ie.clientX<innerWidth*.6?(Object.assign(Ve,{id:ie.pointerId,x:ie.clientX,y:ie.clientY,dx:0,dy:0}),we.style.left=ie.clientX+"px",we.style.top=ie.clientY+"px"):R.id===null&&Object.assign(R,{id:ie.pointerId,x:ie.clientX,y:ie.clientY})}),q.addEventListener("pointermove",ie=>{if(ie.pointerId===Ve.id){let se=(ie.clientX-Ve.x)/52,pe=(ie.clientY-Ve.y)/52,Me=Math.hypot(se,pe);Me>1&&(se/=Me,pe/=Me),Ve.dx=se,Ve.dy=pe,H.style.transform=`translate(${se*30}px,${pe*30}px)`}else ie.pointerId===R.id&&(Ze-=(ie.clientX-R.x)*.0052,ye=Math.max(-.06,Math.min(.75,ye+(ie.clientY-R.y)*.003)),R.x=ie.clientX,R.y=ie.clientY)});let ve=ie=>{ie.pointerId===Ve.id&&(Ve.id=null,Ve.dx=Ve.dy=0,H.style.transform="",we.style.left=we.style.top=""),ie.pointerId===R.id&&(R.id=null)};q.addEventListener("pointerup",ve),q.addEventListener("pointercancel",ve),q.addEventListener("contextmenu",ie=>ie.preventDefault());let Te=document.getElementById("su");function oe(){let ie=Pe.list.filter(se=>se.got).length;Te.textContent="\u30AB\u30FC\u30C9 "+ie+" / "+Pe.list.length,Te.hidden=!ie}oe();let _e=0;Te.addEventListener("click",()=>{let ie=Pe.list.filter(se=>se.got);ie.length&&!Pe.now&&Pe.open(ie[_e++%ie.length],g,!1)},t);let U=r.has("demo"),X=0,C=0,k=0,Q=0,te=0,ne=0,re=new O,xe=new O,J=new O,ge=0,he=ie=>4.6+Math.min(1,Math.max(0,(ie-1.2)/1.6))*5.4+Math.min(1,Math.max(0,(ie-4)/3))*14;function le(ie,se){Ie&&(b=b&&1);let pe=Ve.dx+(Re.ArrowRight||Re.KeyD?1:0)-(Re.ArrowLeft||Re.KeyA?1:0),Me=Ve.dy+(Re.ArrowDown||Re.KeyS?1:0)-(Re.ArrowUp||Re.KeyW?1:0);Pe.now?pe=Me=0:U&&(Me=D.z>M.owari?-.8:0);let je=Math.hypot(pe,Me);je>1&&(pe/=je,Me/=je,je=1);let Qe=Math.cos(Ze),Fe=Math.sin(Ze),ut=pe*Qe+Me*Fe,Dt=-pe*Fe+Me*Qe,Pt=c?he(je>.5?ge+=ie:ge=0):4.6;Ce.x+=(ut*Pt-Ce.x)*Math.min(1,ie*9),Ce.y+=(Dt*Pt-Ce.y)*Math.min(1,ie*9),D.x+=Ce.x*ie,D.z+=Ce.y*ie;for(let[At,zt,T]of v){let K=D.x-At,me=D.z-zt,ae=Math.hypot(K,me),ce=T+.36;ae<ce&&ae>1e-4&&(D.x=At+K/ae*ce,D.z=zt+me/ae*ce)}M.seigen(D);let rt=Ce.length();if(rt>.25){let At=Math.atan2(Ce.x,Ce.y)-Oe;At=Math.atan2(Math.sin(At),Math.cos(At)),Oe+=At*Math.min(1,ie*10),!R.id&&Math.abs(pe)>.1&&Me<.5&&(Ze-=pe*ie*.75)}X+=ie*(rt>.25?10.5:2.2);let vt=rt>.25?Math.abs(Math.sin(X))*.17*Math.min(1,rt/3):0,ot=rt>.25?1+.07*Math.sin(X*2-1.2)*Math.min(1,rt/3):1+.018*Math.sin(X);{let At=M.ashi(D.x,D.z);u=c&&!se?Math.max(At-.04,u+(At-u)*Math.min(1,ie*16)):At}if(mt.position.set(D.x,u,D.z),mt.rotation.y=Oe,Se.position.y=vt,Se.scale.set(1/Math.sqrt(ot),ot,1/Math.sqrt(ot)),Se.rotation.set(rt*.028,0,Math.sin(X)*.07*Math.min(1,rt/3)),Le){Le+=ie/1.1;let At=Le;if(At>1)Le=0;else{Se.position.y+=Math.sin(At*Math.PI)*.75,Se.rotation.y=At*At*(3-2*At)*6.283;let zt=1+.16*Math.sin(At*12.6)*(1-At);Se.scale.set(1/Math.sqrt(zt),zt,1/Math.sqrt(zt))}}Ge.material.opacity=.75-vt*1.6;let Yt=Ze-Be;if(Be+=Yt*(se?1:Math.min(1,ie*7)),rt>.6&&Math.floor(X/Math.PI)!==Math.floor((X-ie*10.5)/Math.PI))for(let At=0;At<4;At++)de.de(D.x+A(-.2,.2),u+.12,D.z+A(-.2,.2),A(-.7,.7)-Ce.x*.1,A(.1,.5),A(-.7,.7)-Ce.y*.1,A(.1,.2),A(.4,.8));let jt=M.mae?M.mae(D):!1;if(jt||(dt=1),jt&&rt<.3&&dt&&!qe&&(qe=.001,dt=0),qe){qe+=ie/3.2;let At=Math.PI-Oe;At=Math.atan2(Math.sin(At),Math.cos(At)),Oe+=At*Math.min(1,ie*6);let zt=T=>T<0||T>1?0:Math.pow(Math.sin(T*Math.PI),.7);if(Se.rotation.x=.62*(zt((qe-.08)/.36)+zt((qe-.52)/.4)),qe>1||rt>.6)qe=0;else if(qe>.9&&!le.k){le.k=1;for(let T=0;T<60;T++)L.de(D.x+A(-1.6,1.6),A(.1,.6),D.z+A(-1.6,1.2),A(-.15,.15),A(.5,1.7),A(-.15,.15),A(.03,.08),A(2,4.5))}}else le.k=0;let Xt=innerWidth<innerHeight?4.5:4.1;if(J.set(D.x+Math.sin(Be)*Math.cos(ye)*Xt,mt.position.y-.05+Math.max(.35,.95+Math.sin(ye)*Xt),D.z+Math.cos(Be)*Math.cos(ye)*Xt),xe.lerp(J,se?1:1-Math.exp(-ie*9)),J.set(D.x-Math.sin(Be)*1.2,mt.position.y+1.07,D.z-Math.cos(Be)*1.2),re.lerp(J,se?1:1-Math.exp(-ie*11)),g.position.copy(xe),M.cam&&M.cam(g.position,re),g.lookAt(re),Ie){Ie+=ie/7.5;let At=Ie,zt=T=>(T=Math.max(0,Math.min(1,T)),T*T*T*(T*(T*6-15)+10));if(b||At>=1)b&&xe.copy(g.position),Ie=0,document.body.classList.remove("hj");else{let T=zt((At-.42)/.58),K=zt(At/.46),me=Math.PI*(1-T)*.86,ae=1.9+(Xt-1.9)*T+(1-K)*7,ce=(1-K)*4.6+.62+(J.y*0+.95+Math.sin(ye)*Xt-.62)*T;g.position.set(D.x+Math.sin(me)*ae+(1-K)*1.2,ce,D.z+Math.cos(me)*ae),Ee.set(D.x-(1-T)*0,.62+.5*T+(1-K)*1.6,D.z-1.2*T),g.lookAt(Ee),xe.copy(g.position),re.copy(Ee)}}if(M.haba){let At=M.haba(g.position.z);if(At){let zt=Math.max(At[0],Math.min(At[1],g.position.x));zt!==g.position.x&&(g.position.x=zt,g.lookAt(re))}}let pn=Math.round(D.x*.5/1)*1,ii=Math.round((D.z-9)/1)*1;if(c){let At=n.kage,zt=2*At/y*8,T=Math.round((D.x-Math.sin(Be)*At*.55)/zt)*zt,K=Math.round((D.z-Math.cos(Be)*At*.55)/zt)*zt,me=Math.round(u);_.target.position.set(T,me,K),_.position.set(T,me,K).addScaledVector(Ei,130)}else _.target.position.set(pn,0,ii),_.position.set(pn,0,ii).addScaledVector(Ei,46)}let Ke=new O;function bt(ie){Wt.t.value+=ie;let se=Wt.t.value;De(ie,se),M.ugoku?.(ie,se,D),g.updateMatrixWorld();{let Me=Pe.now;if(Pe.step(ie,se,D,g,Ie>0),Pe.now&&!Me){Le=.001;for(let je=0;je<50;je++)L.de(D.x+A(-.5,.5),A(.4,1.4),D.z+A(-.5,.5),A(-1.4,1.4),A(.3,2.4),A(-1.4,1.4),A(.03,.1),A(1,2.6))}!Pe.now&&Me&&oe(),gt.enabled=!!Pe.now,document.body.classList.toggle("mi",!!Pe.now)}for(let Me of S)Me.position.x=Me.userData[0]+Math.sin(se*Me.userData[1]+Me.userData[2])*3;(M.akari??[]).forEach((Me,je)=>Me.l.intensity=Me.b*(Me.to?Me.to.k||0:1)*(1+.09*Math.sin(se*7+je*2)+.05*Math.sin(se*17+je))),f.position.copy(g.position);for(let Me of P){let je=Ei,Qe=Ke.copy(g.position).sub(Me.position);Qe.addScaledVector(je,-Qe.dot(je)).normalize();let Fe=J.crossVectors(je,Qe);Me.matrixAutoUpdate=!1,Me.matrix.makeBasis(Fe,je,Qe).setPosition(Me.position),Me.matrixWorldNeedsUpdate=!0}g.updateMatrixWorld(),g.getWorldDirection(Ke);let pe=Math.max(0,Ke.dot(Ei));Ke.copy(g.position).addScaledVector(Ei,100).project(g),Y.uniforms.sp.value.set(Ke.x*.5+.5,Ke.y*.5+.5,Math.min(1,Math.max(0,pe*2.2-.6))),$e.render(ie)}if(M.michiHe&&!r.has("fix")){let ie=M.michiHe(D.x,D.z);ie&&(D.x=ie[0],D.z=ie[1],Ze=Be=ie[2])}M.hajime?.(D),!c&&!r.has("z")&&!r.has("fix")&&(Ie=1e-4,document.body.classList.add("hj")),le(0,!0);let Je=0;l.setAnimationLoop(ie=>{let se=Math.min(.05,Je?(ie-Je)/1e3:.016),pe=ie-Je;if(Je=ie,le(se),Y.uniforms.fade.value=Math.min(1,Y.uniforms.fade.value+se*1.4),bt(se),Q++,te+=pe,te>1500&&Q>3){let Me=Q*1e3/te;window.__fps=Me,Q=te=0,Me<40&&h>.8&&Wt.t.value>3&&!r.has("fix")?++ne>1&&(h=Math.max(.8,h*.86),ne=0,Ne()):ne=0}window.__ok||(window.__ok=1,document.getElementById("yo").hidden=!0)}),window.__m={K:Pe,cardAt(ie,se){let pe=Pe.list[ie];Pe.open(pe,g,!1);for(let Me=0;Me<se*20;Me++)Pe.step(.05,1,D,g,!0)},ji(ie){Ie=ie,b=!1},go(ie,se){Re[ie]=se},tobu(ie,se){let pe=M.michiHe(ie,se);pe&&this.set(pe[0],pe[1],pe[2],.2)},cam:g,R:l,pos:D,S:d,P:M,id:i,get pr(){return h},set(ie,se,pe,Me){D.set(ie,0,se),Ze=Be=pe??0,ye=Me??ye,Ce.set(0,0),M.hajime?.(D),le(0,!0)}},uh=()=>{l.setAnimationLoop(null),e.abort(),$e.dispose(),l.dispose(),l.forceContextLoss(),l.domElement.remove();for(let ie of["hj","mi"])document.body.classList.remove(ie)}}var My=document.getElementById("li"),hf=document.getElementById("yo"),uf=i=>{document.body.classList.remove("er"),hf.hidden=!1,setTimeout(async()=>{uh&&uh(),uh=null,await ki[i].junbi?.(),vy(i)},60)};for(let i in ki){let e=document.createElement("button");e.textContent=ki[i].na;let t=document.createElement("small");t.textContent=ki[i].hi,e.append(t),e.id="b-"+i,e.addEventListener("click",()=>uf(i)),My.append(e)}document.getElementById("ho").addEventListener("click",()=>document.body.classList.toggle("er"));window.__iku=uf;var K1=new URLSearchParams(location.search).get("ba")||location.hash.slice(1);uf(ki[K1]?K1:"machi");var Ua=document.getElementById("tz"),pr=Ua.querySelector("canvas"),Q1=document.getElementById("mb"),fh=new Image;fh.src=ah;var Z1=()=>{let i=af();if(!i)return;let e=Math.min(innerWidth-24,(innerHeight-120)*i.h.nx/i.h.ny),t=e*i.h.ny/i.h.nx,n=Math.min(2,devicePixelRatio||1);pr.width=e*n,pr.height=t*n,pr.style.width=e+"px",pr.style.height=t+"px";let s=pr.getContext("2d");s.scale(n,n),s.drawImage(fh,0,0,e,t);let r=e/i.h.nx,o=(h,d)=>[(h/St+20.6)*r,(d/St+16.5)*r];s.fillStyle="#0a1420a8",s.beginPath(),s.rect(0,0,e,t);for(let h of i.h.sak)h.forEach((d,g)=>s[g?"lineTo":"moveTo"](d[0]*r,d[1]*r)),s.closePath();s.fill("evenodd"),s.strokeStyle="#ffe08a",s.lineWidth=1.5,s.beginPath();for(let h of i.h.sak)h.forEach((d,g)=>s[g?"lineTo":"moveTo"](d[0]*r,d[1]*r)),s.closePath();s.stroke(),s.textAlign="center",s.lineJoin="round";let a=(h,d,g,c,u)=>{s.font=c,s.lineWidth=4,s.strokeStyle="#101824d0",d=Math.max(s.measureText(h).width/2+3,Math.min(e-s.measureText(h).width/2-3,d)),s.strokeText(h,d,g),s.fillStyle=u,s.fillText(h,d,g)};for(let[h,d,g]of[["\u897F\u5C3E\u99C5",34.863889,137.057778],["\u7C73\u6D25",34.8917,137.0592],["\u4E00\u8272",34.8128,137.0215],["\u5409\u826F",34.806,137.079],["\u6771\u5E61\u8C46",34.793,137.133]]){let[c,u]=o(...xi(d,g));a(h,c,u+18,'600 12px "Hiragino Sans",sans-serif',"#fff")}for(let[,h,d,g]of G1){let[c,u]=o(...xi(d,g));s.fillStyle=h==="j"?"#ff7a5c":h==="t"?"#d9b98a":"#9fe0ff",s.beginPath(),s.arc(c,u,2.4,0,7),s.fill()}for(let[h,d,g,c]of cf){let[u,f]=o(...xi(g,c));s.fillStyle="#ffb52e",s.strokeStyle="#fff",s.lineWidth=2,s.beginPath(),s.arc(u,f,6,0,7),s.fill(),s.stroke(),a(d,u,f-11,'700 13px "Hiragino Sans",sans-serif',"#ffe9b0")}let l=window.__m;if(l?.id==="machi"){let[h,d]=o(l.pos.x,l.pos.z);s.fillStyle="#fff",s.strokeStyle="#e0403a",s.lineWidth=3,s.beginPath(),s.ellipse(h,d,6,8,0,0,7),s.fill(),s.stroke()}},ff=()=>{Ua.hidden=!0};Q1.addEventListener("click",()=>{Ua.hidden?(Ua.hidden=!1,fh.complete?Z1():fh.onload=Z1):ff()});Ua.querySelector("button").addEventListener("click",ff);pr.addEventListener("click",i=>{let e=af(),t=pr.getBoundingClientRect(),n=((i.clientX-t.left)/t.width*e.h.nx-20.6)*St,s=((i.clientY-t.top)/t.height*e.h.ny-16.5)*St;__m.P.naka(n,s)&&(ff(),hf.hidden=!1,setTimeout(()=>{__m.tobu(n,s),hf.hidden=!0},60))});var lf="";setInterval(()=>{let i=window.__m,e=i?.id==="machi";if(Q1.hidden=!e,document.getElementById("de").hidden=!e,!e)return;let t=i.P.na(i.pos.x,i.pos.z);t[0]&&t[0]!==lf&&(lf=t[0],document.querySelector("#na small").textContent=lf+" \u306E \u8FD1\u304F")},600);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
