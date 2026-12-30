var td=0,Jh=1,nd=2;var nr=1,id=2,Qr=3,Yi=0,Nn=1,xt=2,ds=0,Ns=1,Jn=2,jh=3,eu=4,sd=5;var ir=100,rd=101,od=102,ad=103,cd=104,ld=200,hd=201,ud=202,fd=203,tu=204,nu=205,dd=206,pd=207,md=208,gd=209,_d=210,xd=211,yd=212,vd=213,wd=214,xc=0,yc=1,vc=2,Pr=3,wc=4,Mc=5,Sc=6,bc=7,iu=0,Md=1,Sd=2,vi=0,su=1,ru=2,ou=3,au=4,cu=5,lu=6,hu=7;var uu=300,ps=301,Bs=302,na=303,ia=304,zi=1e3,Li=1001,Ec=1002,rn=1003,jc=1004;var fu=1005;var Pn=1006,bd=1007;var ms=1008;var ii=1009,du=1010,pu=1011,$r=1012,el=1013,Pi=1014,jn=1015,bn=1016,tl=1017,nl=1018,sr=1020,mu=35902,gu=35899,_u=1021,xu=1022,di=1023,Gi=1026,qi=1027,Jr=1028,il=1029,Fs=1030,sl=1031;var rl=1033,sa=33776,ra=33777,oa=33778,aa=33779,ol=35840,al=35841,cl=35842,ll=35843,hl=36196,ul=37492,fl=37496,dl=37488,pl=37489,ca=37490,ml=37491,gl=37808,_l=37809,xl=37810,yl=37811,vl=37812,wl=37813,Ml=37814,Sl=37815,bl=37816,El=37817,Tl=37818,Al=37819,Cl=37820,Rl=37821,Il=36492,Dl=36494,Pl=36495,Ol=36283,Ul=36284,la=36285,Nl=36286;var Po=2300,Tc=2301,mc=2302,Lh=2303,zh=2400,Gh=2401,Wh=2402;var Ed=3200,Bl=3201;var Fl=0,Td=1,gs="",un="srgb",qs="srgb-linear",Oo="linear",qt="srgb";var gc=7680;var Ad=519,Cd=512,Rd=513,Id=514,yu=515,Dd=516,Pd=517,vu=518,wu=519,Mu=35044;var Su="300 es",gi=2e3,Or=2001;function Ym(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var qm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(qm.Float16Array=Float16Array);function Km(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ur(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Od(){let i=Ur("canvas");return i.style.display="block",i}var uf={},Nr=null;function Uo(...i){let e="THREE."+i.shift();Nr?Nr("log",e,...i):console.log(e,...i)}function Ud(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function ft(...i){i=Ud(i);let e="THREE."+i.shift();if(Nr)Nr("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function ut(...i){i=Ud(i);let e="THREE."+i.shift();if(Nr)Nr("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function _i(...i){let e=i.join(" ");e in uf||(uf[e]=!0,ft(...i))}function Nd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var Bd={[xc]:xc,[vc]:Sc,[wc]:wc,[Pr]:Mc,[yc]:yc,[Sc]:vc,[bc]:bc,[Mc]:Pr},Wi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},Vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uh=Math.PI/180,Ac=180/Math.PI;function ks(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Vn[i&255]+Vn[i>>8&255]+Vn[i>>16&255]+Vn[i>>24&255]+"-"+Vn[e&255]+Vn[e>>8&255]+"-"+Vn[e>>16&15|64]+Vn[e>>24&255]+"-"+Vn[t&63|128]+Vn[t>>8&255]+"-"+Vn[t>>16&255]+Vn[t>>24&255]+Vn[n&255]+Vn[n>>8&255]+Vn[n>>16&255]+Vn[n>>24&255]).toLowerCase()}function Pt(i,e,t){return Math.max(e,Math.min(t,i))}function Zm(i,e){return(i%e+e)%e}function fh(i,e,t){return(1-t)*i+t*e}function kl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Vl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Fd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function kd(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Vl(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var ge=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let l=n[s+0],h=n[s+1],d=n[s+2],g=n[s+3],c=r[o+0],u=r[o+1],f=r[o+2],m=r[o+3];if(g!==m||l!==c||h!==u||d!==f){let p=l*c+h*u+d*f+g*m;p<0&&(c=-c,u=-u,f=-f,m=-m,p=-p);let _=1-a;if(p<.9995){let y=Math.acos(p),M=Math.sin(y);_=Math.sin(_*y)/M,a=Math.sin(a*y)/M,l=l*_+c*a,h=h*_+u*a,d=d*_+f*a,g=g*_+m*a}else{l=l*_+c*a,h=h*_+u*a,d=d*_+f*a,g=g*_+m*a;let y=1/Math.sqrt(l*l+h*h+d*d+g*g);l*=y,h*=y,d*=y,g*=y}}e[t]=l,e[t+1]=h,e[t+2]=d,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],d=n[s+3],g=r[o],c=r[o+1],u=r[o+2],f=r[o+3];return e[t]=a*f+d*g+l*u-h*c,e[t+1]=l*f+d*c+h*g-a*u,e[t+2]=h*f+d*u+a*c-l*g,e[t+3]=d*f-a*g-l*c-h*u,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,h=a(n/2),d=a(s/2),g=a(r/2),c=l(n/2),u=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=c*d*g+h*u*f,this._y=h*u*g-c*d*f,this._z=h*d*f+c*u*g,this._w=h*d*g-c*u*f;break;case"YXZ":this._x=c*d*g+h*u*f,this._y=h*u*g-c*d*f,this._z=h*d*f-c*u*g,this._w=h*d*g+c*u*f;break;case"ZXY":this._x=c*d*g-h*u*f,this._y=h*u*g+c*d*f,this._z=h*d*f+c*u*g,this._w=h*d*g-c*u*f;break;case"ZYX":this._x=c*d*g-h*u*f,this._y=h*u*g+c*d*f,this._z=h*d*f-c*u*g,this._w=h*d*g+c*u*f;break;case"YZX":this._x=c*d*g+h*u*f,this._y=h*u*g+c*d*f,this._z=h*d*f-c*u*g,this._w=h*d*g-c*u*f;break;case"XZY":this._x=c*d*g-h*u*f,this._y=h*u*g-c*d*f,this._z=h*d*f+c*u*g,this._w=h*d*g+c*u*f;break;default:ft("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],l=t[9],h=t[2],d=t[6],g=t[10],c=n+a+g;if(c>0){let u=.5/Math.sqrt(c+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-h)*u,this._z=(o-s)*u}else if(n>a&&n>g){let u=2*Math.sqrt(1+n-a-g);this._w=(d-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+h)/u}else if(a>g){let u=2*Math.sqrt(1+a-n-g);this._w=(r-h)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+d)/u}else{let u=2*Math.sqrt(1+g-n-a);this._w=(o-s)/u,this._x=(r+h)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Pt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,l=t._y,h=t._z,d=t._w;return this._x=n*d+o*a+s*h-r*l,this._y=s*d+o*l+r*a-n*h,this._z=r*d+o*h+n*l-s*a,this._w=o*d-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=this.dot(e);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-t;if(a<.9995){let h=Math.acos(a),d=Math.sin(h);l=Math.sin(l*h)/d,t=Math.sin(t*h)/d,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+o*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ff.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ff.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,l=e.w,h=2*(o*s-a*n),d=2*(a*t-r*s),g=2*(r*n-o*t);return this.x=t+l*h+o*g-a*d,this.y=n+l*d+a*h-r*g,this.z=s+l*g+r*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return dh.copy(this).projectOnVector(e),this.sub(dh)}reflect(e){return this.sub(dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Pt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},dh=new D,ff=new Zt,St=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h)}set(e,t,n,s,r,o,a,l,h){let d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],d=n[4],g=n[7],c=n[2],u=n[5],f=n[8],m=s[0],p=s[3],_=s[6],y=s[1],M=s[4],w=s[7],T=s[2],v=s[5],x=s[8];return r[0]=o*m+a*y+l*T,r[3]=o*p+a*M+l*v,r[6]=o*_+a*w+l*x,r[1]=h*m+d*y+g*T,r[4]=h*p+d*M+g*v,r[7]=h*_+d*w+g*x,r[2]=c*m+u*y+f*T,r[5]=c*p+u*M+f*v,r[8]=c*_+u*w+f*x,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],d=e[8];return t*o*d-t*a*h-n*r*d+n*a*l+s*r*h-s*o*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],d=e[8],g=d*o-a*h,c=a*l-d*r,u=h*r-o*l,f=t*g+n*c+s*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/f;return e[0]=g*m,e[1]=(s*h-d*n)*m,e[2]=(a*n-s*o)*m,e[3]=c*m,e[4]=(d*t-s*l)*m,e[5]=(s*r-a*t)*m,e[6]=u*m,e[7]=(n*l-h*t)*m,e[8]=(o*t-n*r)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+e,-s*h,s*l,-s*(-h*o+l*a)+a+t,0,0,1),this}scale(e,t){return _i("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ph.makeScale(e,t)),this}rotate(e){return _i("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ph.makeRotation(-e)),this}translate(e,t){return _i("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ph.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ph=new St,df=new St().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),pf=new St().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Qm(){let i={enabled:!0,workingColorSpace:qs,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===qt&&(s.r=ls(s.r),s.g=ls(s.g),s.b=ls(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===qt&&(s.r=Dr(s.r),s.g=Dr(s.g),s.b=Dr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===gs?Oo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[qs]:{primaries:e,whitePoint:n,transfer:Oo,toXYZ:df,fromXYZ:pf,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:un},outputColorSpaceConfig:{drawingBufferColorSpace:un}},[un]:{primaries:e,whitePoint:n,transfer:qt,toXYZ:df,fromXYZ:pf,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:un}}}),i}var zt=Qm();function ls(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Dr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var fr,Cc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{fr===void 0&&(fr=Ur("canvas")),fr.width=e.width,fr.height=e.height;let s=fr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=fr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Ur("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ls(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ls(t[n]/255)*255):t[n]=ls(t[n]);return{data:t,width:e.width,height:e.height}}else return ft("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},$m=0,Br=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:$m++}),this.uuid=ks(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(mh(s[o].image)):r.push(mh(s[o]))}else r=mh(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(ft("Texture: Unable to serialize Texture."),{})}var Jm=0,gh=new D,Gn=class i extends Wi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Li,s=Li,r=Pn,o=ms,a=di,l=ii,h=i.DEFAULT_ANISOTROPY,d=gs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=ks(),this.name="",this.source=new Br(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ge(0,0),this.repeat=new ge(1,1),this.center=new ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new St,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(gh).x}get height(){return this.source.getSize(gh).y}get depth(){return this.source.getSize(gh).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){ft(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==uu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case zi:e.x=e.x-Math.floor(e.x);break;case Li:e.x=e.x<0?0:1;break;case Ec:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case zi:e.y=e.y-Math.floor(e.y);break;case Li:e.y=e.y<0?0:1;break;case Ec:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=uu;Gn.DEFAULT_ANISOTROPY=1;var Jt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=Pt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,h=l[0],d=l[4],g=l[8],c=l[1],u=l[5],f=l[9],m=l[2],p=l[6],_=l[10];if(Math.abs(d-c)<.01&&Math.abs(g-m)<.01&&Math.abs(f-p)<.01){if(Math.abs(d+c)<.1&&Math.abs(g+m)<.1&&Math.abs(f+p)<.1&&Math.abs(h+u+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(h+1)/2,w=(u+1)/2,T=(_+1)/2,v=(d+c)/4,x=(g+m)/4,S=(f+p)/4;return M>w&&M>T?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=v/n,r=x/n):w>T?w<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),n=v/s,r=S/s):T<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),n=x/r,s=S/r),this.set(n,s,r,t),this}let y=Math.sqrt((p-f)*(p-f)+(g-m)*(g-m)+(c-d)*(c-d));return Math.abs(y)<.001&&(y=1),this.x=(p-f)/y,this.y=(g-m)/y,this.z=(c-d)/y,this.w=Math.acos((h+u+_-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Pt(this.x,e.x,t.x),this.y=Pt(this.y,e.y,t.y),this.z=Pt(this.z,e.z,t.z),this.w=Pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Pt(this.x,e,t),this.y=Pt(this.y,e,t),this.z=Pt(this.z,e,t),this.w=Pt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Pt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Rc=class extends Wi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Jt(0,0,e,t),this.scissorTest=!1,this.viewport=new Jt(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Gn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=e,l.height=t,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Br(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Rc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},No=class extends Gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ic=class extends Gn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=rn,this.minFilter=rn,this.wrapR=Li,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var ct=class i{static{this.prototype.isMatrix4=!0}constructor(e,t,n,s,r,o,a,l,h,d,g,c,u,f,m,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,l,h,d,g,c,u,f,m,p)}set(e,t,n,s,r,o,a,l,h,d,g,c,u,f,m,p){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=h,_[6]=d,_[10]=g,_[14]=c,_[3]=u,_[7]=f,_[11]=m,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/dr.setFromMatrixColumn(e,0).length(),r=1/dr.setFromMatrixColumn(e,1).length(),o=1/dr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),d=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let c=o*d,u=o*g,f=a*d,m=a*g;t[0]=l*d,t[4]=-l*g,t[8]=h,t[1]=u+f*h,t[5]=c-m*h,t[9]=-a*l,t[2]=m-c*h,t[6]=f+u*h,t[10]=o*l}else if(e.order==="YXZ"){let c=l*d,u=l*g,f=h*d,m=h*g;t[0]=c+m*a,t[4]=f*a-u,t[8]=o*h,t[1]=o*g,t[5]=o*d,t[9]=-a,t[2]=u*a-f,t[6]=m+c*a,t[10]=o*l}else if(e.order==="ZXY"){let c=l*d,u=l*g,f=h*d,m=h*g;t[0]=c-m*a,t[4]=-o*g,t[8]=f+u*a,t[1]=u+f*a,t[5]=o*d,t[9]=m-c*a,t[2]=-o*h,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let c=o*d,u=o*g,f=a*d,m=a*g;t[0]=l*d,t[4]=f*h-u,t[8]=c*h+m,t[1]=l*g,t[5]=m*h+c,t[9]=u*h-f,t[2]=-h,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let c=o*l,u=o*h,f=a*l,m=a*h;t[0]=l*d,t[4]=m-c*g,t[8]=f*g+u,t[1]=g,t[5]=o*d,t[9]=-a*d,t[2]=-h*d,t[6]=u*g+f,t[10]=c-m*g}else if(e.order==="XZY"){let c=o*l,u=o*h,f=a*l,m=a*h;t[0]=l*d,t[4]=-g,t[8]=h*d,t[1]=c*g+m,t[5]=o*d,t[9]=u*g-f,t[2]=f*g-u,t[6]=a*d,t[10]=m*g+c}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(jm,e,e0)}lookAt(e,t,n){let s=this.elements;return li.subVectors(e,t),li.lengthSq()===0&&(li.z=1),li.normalize(),ws.crossVectors(n,li),ws.lengthSq()===0&&(Math.abs(n.z)===1?li.x+=1e-4:li.z+=1e-4,li.normalize(),ws.crossVectors(n,li)),ws.normalize(),Ua.crossVectors(li,ws),s[0]=ws.x,s[4]=Ua.x,s[8]=li.x,s[1]=ws.y,s[5]=Ua.y,s[9]=li.y,s[2]=ws.z,s[6]=Ua.z,s[10]=li.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],d=n[1],g=n[5],c=n[9],u=n[13],f=n[2],m=n[6],p=n[10],_=n[14],y=n[3],M=n[7],w=n[11],T=n[15],v=s[0],x=s[4],S=s[8],O=s[12],C=s[1],N=s[5],V=s[9],U=s[13],H=s[2],Z=s[6],he=s[10],W=s[14],j=s[3],k=s[7],Y=s[11],fe=s[15];return r[0]=o*v+a*C+l*H+h*j,r[4]=o*x+a*N+l*Z+h*k,r[8]=o*S+a*V+l*he+h*Y,r[12]=o*O+a*U+l*W+h*fe,r[1]=d*v+g*C+c*H+u*j,r[5]=d*x+g*N+c*Z+u*k,r[9]=d*S+g*V+c*he+u*Y,r[13]=d*O+g*U+c*W+u*fe,r[2]=f*v+m*C+p*H+_*j,r[6]=f*x+m*N+p*Z+_*k,r[10]=f*S+m*V+p*he+_*Y,r[14]=f*O+m*U+p*W+_*fe,r[3]=y*v+M*C+w*H+T*j,r[7]=y*x+M*N+w*Z+T*k,r[11]=y*S+M*V+w*he+T*Y,r[15]=y*O+M*U+w*W+T*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],l=e[9],h=e[13],d=e[2],g=e[6],c=e[10],u=e[14],f=e[3],m=e[7],p=e[11],_=e[15],y=l*u-h*c,M=a*u-h*g,w=a*c-l*g,T=o*u-h*d,v=o*c-l*d,x=o*g-a*d;return t*(m*y-p*M+_*w)-n*(f*y-p*T+_*v)+s*(f*M-m*T+_*x)-r*(f*w-m*v+p*x)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],o=e[5],a=e[9],l=e[2],h=e[6],d=e[10];return t*(o*d-a*h)-n*(r*d-a*l)+s*(r*h-o*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],l=e[6],h=e[7],d=e[8],g=e[9],c=e[10],u=e[11],f=e[12],m=e[13],p=e[14],_=e[15],y=t*a-n*o,M=t*l-s*o,w=t*h-r*o,T=n*l-s*a,v=n*h-r*a,x=s*h-r*l,S=d*m-g*f,O=d*p-c*f,C=d*_-u*f,N=g*p-c*m,V=g*_-u*m,U=c*_-u*p,H=y*U-M*V+w*N+T*C-v*O+x*S;if(H===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/H;return e[0]=(a*U-l*V+h*N)*Z,e[1]=(s*V-n*U-r*N)*Z,e[2]=(m*x-p*v+_*T)*Z,e[3]=(c*v-g*x-u*T)*Z,e[4]=(l*C-o*U-h*O)*Z,e[5]=(t*U-s*C+r*O)*Z,e[6]=(p*w-f*x-_*M)*Z,e[7]=(d*x-c*w+u*M)*Z,e[8]=(o*V-a*C+h*S)*Z,e[9]=(n*C-t*V-r*S)*Z,e[10]=(f*v-m*w+_*y)*Z,e[11]=(g*w-d*v-u*y)*Z,e[12]=(a*O-o*N-l*S)*Z,e[13]=(t*N-n*O+s*S)*Z,e[14]=(m*M-f*T-p*y)*Z,e[15]=(d*T-g*M+c*y)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,h=r*o,d=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,d*a+n,d*l-s*o,0,h*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,h=r+r,d=o+o,g=a+a,c=r*h,u=r*d,f=r*g,m=o*d,p=o*g,_=a*g,y=l*h,M=l*d,w=l*g,T=n.x,v=n.y,x=n.z;return s[0]=(1-(m+_))*T,s[1]=(u+w)*T,s[2]=(f-M)*T,s[3]=0,s[4]=(u-w)*v,s[5]=(1-(c+_))*v,s[6]=(p+y)*v,s[7]=0,s[8]=(f+M)*x,s[9]=(p-y)*x,s[10]=(1-(c+m))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let o=dr.set(s[0],s[1],s[2]).length(),a=dr.set(s[4],s[5],s[6]).length(),l=dr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ei.copy(this);let h=1/o,d=1/a,g=1/l;return Ei.elements[0]*=h,Ei.elements[1]*=h,Ei.elements[2]*=h,Ei.elements[4]*=d,Ei.elements[5]*=d,Ei.elements[6]*=d,Ei.elements[8]*=g,Ei.elements[9]*=g,Ei.elements[10]*=g,t.setFromRotationMatrix(Ei),n.x=o,n.y=a,n.z=l,this}makePerspective(e,t,n,s,r,o,a=gi,l=!1){let h=this.elements,d=2*r/(t-e),g=2*r/(n-s),c=(t+e)/(t-e),u=(n+s)/(n-s),f,m;if(l)f=r/(o-r),m=o*r/(o-r);else if(a===gi)f=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===Or)f=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=d,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=g,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=m,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=gi,l=!1){let h=this.elements,d=2/(t-e),g=2/(n-s),c=-(t+e)/(t-e),u=-(n+s)/(n-s),f,m;if(l)f=1/(o-r),m=o/(o-r);else if(a===gi)f=-2/(o-r),m=-(o+r)/(o-r);else if(a===Or)f=-1/(o-r),m=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=d,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=g,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=f,h[14]=m,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},dr=new D,Ei=new ct,jm=new D(0,0,0),e0=new D(1,1,1),ws=new D,Ua=new D,li=new D,mf=new ct,gf=new Zt,vn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],d=s[9],g=s[2],c=s[6],u=s[10];switch(t){case"XYZ":this._y=Math.asin(Pt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Pt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(Pt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-g,u),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Pt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(c,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:ft("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return mf.makeRotationFromQuaternion(e),this.setFromRotationMatrix(mf,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gf.setFromEuler(this),this.setFromQuaternion(gf,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vn.DEFAULT_ORDER="XYZ";var Bo=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},t0=0,_f=new D,pr=new Zt,ss=new ct,Na=new D,yo=new D,n0=new D,i0=new Zt,xf=new D(1,0,0),yf=new D(0,1,0),vf=new D(0,0,1),wf={type:"added"},s0={type:"removed"},mr={type:"childadded",child:null},_h={type:"childremoved",child:null},xh=!0,yh=!0,On=class i extends Wi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:t0++}),this.uuid=ks(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new D,t=new vn,n=new Zt,s=new D(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new St}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=xh,this.matrixWorldAutoUpdate=yh,this.matrixWorldNeedsUpdate=!1,this.layers=new Bo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.multiply(pr),this}rotateOnWorldAxis(e,t){return pr.setFromAxisAngle(e,t),this.quaternion.premultiply(pr),this}rotateX(e){return this.rotateOnAxis(xf,e)}rotateY(e){return this.rotateOnAxis(yf,e)}rotateZ(e){return this.rotateOnAxis(vf,e)}translateOnAxis(e,t){return _f.copy(e).applyQuaternion(this.quaternion),this.position.add(_f.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(xf,e)}translateY(e){return this.translateOnAxis(yf,e)}translateZ(e){return this.translateOnAxis(vf,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ss.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Na.copy(e):Na.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),yo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ss.lookAt(yo,Na,this.up):ss.lookAt(Na,yo,this.up),this.quaternion.setFromRotationMatrix(ss),s&&(ss.extractRotation(s.matrixWorld),pr.setFromRotationMatrix(ss),this.quaternion.premultiply(pr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(ut("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(wf),mr.child=e,this.dispatchEvent(mr),mr.child=null):ut("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(s0),_h.child=e,this.dispatchEvent(_h),_h.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ss.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ss.multiply(e.parent.matrixWorld)),e.applyMatrix4(ss),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(wf),mr.child=e,this.dispatchEvent(mr),mr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,e,n0),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(yo,i0,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){let g=l[h];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(e.materials,this.material[l]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),h=o(e.textures),d=o(e.images),g=o(e.shapes),c=o(e.skeletons),u=o(e.animations),f=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),g.length>0&&(n.shapes=g),c.length>0&&(n.skeletons=c),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let l=[];for(let h in a){let d=a[h];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh}static set DEFAULT_MATRIX_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),xh=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return _i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){_i('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),yh=e}};On.DEFAULT_UP=new D(0,1,0);var Rt=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},r0={type:"move"},Fr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Rt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Rt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Rt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(let m of e.hand.values()){let p=t.getJointPose(m,n),_=this._getHandJoint(h,m);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let d=h.joints["index-finger-tip"],g=h.joints["thumb-tip"],c=d.position.distanceTo(g.position),u=.02,f=.005;h.inputState.pinching&&c>u+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&c<=u-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(r0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Rt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Gs={h:0,s:0,l:0};function vh(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ce=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=un){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,zt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=zt.workingColorSpace){return this.r=e,this.g=t,this.b=n,zt.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=zt.workingColorSpace){if(e=Zm(e,1),t=Pt(t,0,1),n=Pt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=vh(o,r,e+1/3),this.g=vh(o,r,e),this.b=vh(o,r,e-1/3)}return zt.colorSpaceToWorking(this,s),this}setStyle(e,t=un){function n(r){r!==void 0&&parseFloat(r)<1&&ft("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:ft("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);ft("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=un){let n=Vd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):ft("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ls(e.r),this.g=ls(e.g),this.b=ls(e.b),this}copyLinearToSRGB(e){return this.r=Dr(e.r),this.g=Dr(e.g),this.b=Dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=un){return zt.workingToColorSpace(Ln.copy(this),e),Math.round(Pt(Ln.r*255,0,255))*65536+Math.round(Pt(Ln.g*255,0,255))*256+Math.round(Pt(Ln.b*255,0,255))}getHexString(e=un){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=zt.workingColorSpace){zt.workingToColorSpace(Ln.copy(this),t);let n=Ln.r,s=Ln.g,r=Ln.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,d=(a+o)/2;if(a===o)l=0,h=0;else{let g=o-a;switch(h=d<=.5?g/(o+a):g/(2-o-a),o){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=h,e.l=d,e}getRGB(e,t=zt.workingColorSpace){return zt.workingToColorSpace(Ln.copy(this),t),e.r=Ln.r,e.g=Ln.g,e.b=Ln.b,e}getStyle(e=un){zt.workingToColorSpace(Ln.copy(this),e);let t=Ln.r,n=Ln.g,s=Ln.b;return e!==un?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(Gs),Ti.s===0&&(Ti.h=Gs.h),Gs.s===0&&(Gs.h=Ti.h);let n=fh(Ti.h,Gs.h,t),s=fh(Ti.s,Gs.s,t),r=fh(Ti.l,Gs.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new Ce;Ce.NAMES=Vd;var Fo=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ce(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Es=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vn,this.environmentIntensity=1,this.environmentRotation=new vn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ai=new D,rs=new D,wh=new D,os=new D,gr=new D,_r=new D,Mf=new D,Mh=new D,Sh=new D,bh=new D,Eh=new Jt,Th=new Jt,Ah=new Jt,kr=class i{constructor(e=new D,t=new D,n=new D){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Ai.subVectors(e,t),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Ai.subVectors(s,t),rs.subVectors(n,t),wh.subVectors(e,t);let o=Ai.dot(Ai),a=Ai.dot(rs),l=Ai.dot(wh),h=rs.dot(rs),d=rs.dot(wh),g=o*h-a*a;if(g===0)return r.set(0,0,0),null;let c=1/g,u=(h*l-a*d)*c,f=(o*d-a*l)*c;return r.set(1-u-f,f,u)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,os)===null?!1:os.x>=0&&os.y>=0&&os.x+os.y<=1}static getInterpolation(e,t,n,s,r,o,a,l){return this.getBarycoord(e,t,n,s,os)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,os.x),l.addScaledVector(o,os.y),l.addScaledVector(a,os.z),l)}static getInterpolatedAttribute(e,t,n,s,r,o){return Eh.setScalar(0),Th.setScalar(0),Ah.setScalar(0),Eh.fromBufferAttribute(e,t),Th.fromBufferAttribute(e,n),Ah.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Eh,r.x),o.addScaledVector(Th,r.y),o.addScaledVector(Ah,r.z),o}static isFrontFacing(e,t,n,s){return Ai.subVectors(n,t),rs.subVectors(e,t),Ai.cross(rs).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ai.subVectors(this.c,this.b),rs.subVectors(this.a,this.b),Ai.cross(rs).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;gr.subVectors(s,n),_r.subVectors(r,n),Mh.subVectors(e,n);let l=gr.dot(Mh),h=_r.dot(Mh);if(l<=0&&h<=0)return t.copy(n);Sh.subVectors(e,s);let d=gr.dot(Sh),g=_r.dot(Sh);if(d>=0&&g<=d)return t.copy(s);let c=l*g-d*h;if(c<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),t.copy(n).addScaledVector(gr,o);bh.subVectors(e,r);let u=gr.dot(bh),f=_r.dot(bh);if(f>=0&&u<=f)return t.copy(r);let m=u*h-l*f;if(m<=0&&h>=0&&f<=0)return a=h/(h-f),t.copy(n).addScaledVector(_r,a);let p=d*f-u*g;if(p<=0&&g-d>=0&&u-f>=0)return Mf.subVectors(r,s),a=(g-d)/(g-d+(u-f)),t.copy(s).addScaledVector(Mf,a);let _=1/(p+m+c);return o=m*_,a=c*_,t.copy(n).addScaledVector(gr,o).addScaledVector(_r,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xi=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ci.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ci.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ci.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ci):Ci.fromBufferAttribute(r,o),Ci.applyMatrix4(e.matrixWorld),this.expandByPoint(Ci);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ba.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ba.copy(n.boundingBox)),Ba.applyMatrix4(e.matrixWorld),this.union(Ba)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Ci),Ci.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(vo),Fa.subVectors(this.max,vo),xr.subVectors(e.a,vo),yr.subVectors(e.b,vo),vr.subVectors(e.c,vo),!Ch(o0,xr,yr,vr,Fa)))return!1;Ms.subVectors(yr,xr),Ss.subVectors(vr,yr),Ws.subVectors(xr,vr);let t=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-Ws.z,Ws.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,Ws.z,0,-Ws.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-Ws.y,Ws.x,0];return Ch(t,xr,yr,vr,Fa)?(ka.crossVectors(Ms,Ss),t=[ka.x,ka.y,ka.z],Ch(t,xr,yr,vr,Fa)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ci).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ci).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(as[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),as[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),as[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),as[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),as[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),as[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),as[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),as[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(as),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},as=[new D,new D,new D,new D,new D,new D,new D,new D],Ci=new D,Ba=new Xi,xr=new D,yr=new D,vr=new D,Ms=new D,Ss=new D,Ws=new D,vo=new D,Fa=new D,ka=new D,Xs=new D,o0=[1,0,0,0,1,0,0,0,1];function Ch(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Xs.fromArray(i,r);let a=s.x*Math.abs(Xs.x)+s.y*Math.abs(Xs.y)+s.z*Math.abs(Xs.z),l=e.dot(Xs),h=t.dot(Xs),d=n.dot(Xs);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>a)return!1}return!0}var yn=new D,Va=new ge,a0=0,sn=class extends Wi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:a0++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Mu,this.updateRanges=[],this.gpuType=jn,this.version=0,this._normalizationScale=e!==void 0?Vl(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Va.fromBufferAttribute(this,t),Va.applyMatrix3(e),this.setXY(t,Va.x,Va.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix3(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyMatrix4(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.applyNormalMatrix(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)yn.fromBufferAttribute(this,t),yn.transformDirection(e),this.setXYZ(t,yn.x,yn.y,yn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fd(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kd(e,this.array)}};var Vr=class extends sn{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Lr=class extends sn{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var We=class extends sn{constructor(e,t,n){super(new Float32Array(e),t,n)}},c0=new Xi,wo=new D,Rh=new D,Hi=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):c0.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wo,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Rh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(Rh)),this.expandByPoint(wo.copy(e.center).sub(Rh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},l0=0,mi=new ct,Ih=new On,wr=new D,hi=new Xi,Mo=new Xi,ki=new D,La=new D,za=new D,wt=class i extends Wi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=ks(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Ym(e)?Lr:Vr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new St().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,t,n){return mi.makeTranslation(e,t,n),this.applyMatrix4(mi),this}scale(e,t,n){return mi.makeScale(e,t,n),this.applyMatrix4(mi),this}lookAt(e){return Ih.lookAt(e),Ih.updateMatrix(),this.applyMatrix4(Ih.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(wr).negate(),this.translate(wr.x,wr.y,wr.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new We(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&ft("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];hi.setFromBufferAttribute(r),this.morphTargetsRelative?(La.addVectors(this.boundingBox.min,hi.min),za.addVectors(this.boundingBox.max,hi.max),this.boundingBox.expandByPoint(La),this.boundingBox.expandByPoint(za)):(this.boundingBox.expandByPoint(hi.min),this.boundingBox.expandByPoint(hi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ut('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){ut("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let n=this.boundingSphere.center;if(hi.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Mo.setFromBufferAttribute(a),this.morphTargetsRelative?(La.addVectors(hi.min,Mo.min),za.addVectors(hi.max,Mo.max),hi.expandByPoint(La),hi.expandByPoint(za)):(hi.expandByPoint(Mo.min),hi.expandByPoint(Mo.max))}hi.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)ki.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ki));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)ki.fromBufferAttribute(a,h),l&&(wr.fromBufferAttribute(e,h),ki.add(wr)),s=Math.max(s,n.distanceToSquared(ki))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ut('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){ut("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new sn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let O=0;O<n.count;O++)a[O]=new D,l[O]=new D;let d=new D,g=new D,c=new D,u=new ge,f=new ge,m=new ge,p=new D,_=new D;function y(O,C,N){h[O]=h[C]=h[N]=1,d.fromBufferAttribute(n,O),g.fromBufferAttribute(n,C),c.fromBufferAttribute(n,N),u.fromBufferAttribute(r,O),f.fromBufferAttribute(r,C),m.fromBufferAttribute(r,N),g.sub(d),c.sub(d),f.sub(u),m.sub(u);let V=1/(f.x*m.y-m.x*f.y);isFinite(V)&&(p.copy(g).multiplyScalar(m.y).addScaledVector(c,-f.y).multiplyScalar(V),_.copy(c).multiplyScalar(f.x).addScaledVector(g,-m.x).multiplyScalar(V),a[O].add(p),a[C].add(p),a[N].add(p),l[O].add(_),l[C].add(_),l[N].add(_))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let O=0,C=M.length;O<C;++O){let N=M[O],V=N.start,U=N.count;for(let H=V,Z=Math.min(e.count,V+U);H<Z;H+=3)y(e.getX(H+0),e.getX(H+1),e.getX(H+2))}let w=new D,T=new D,v=new D,x=new D;function S(O){v.fromBufferAttribute(s,O),x.copy(v);let C=a[O];w.copy(C),w.sub(v.multiplyScalar(v.dot(C))).normalize(),w.lengthSq()===0&&(Math.abs(x.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(x,w).normalize()),T.crossVectors(x,C);let V=T.dot(l[O])<0?-1:1;o.setXYZW(O,w.x,w.y,w.z,V)}for(let O=0,C=n.count;O<C;++O)h[O]&&S(O);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new sn(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let c=0,u=n.count;c<u;c++)n.setXYZ(c,0,0,0);let s=new D,r=new D,o=new D,a=new D,l=new D,h=new D,d=new D,g=new D;if(e)for(let c=0,u=e.count;c<u;c+=3){let f=e.getX(c+0),m=e.getX(c+1),p=e.getX(c+2);s.fromBufferAttribute(t,f),r.fromBufferAttribute(t,m),o.fromBufferAttribute(t,p),d.subVectors(o,r),g.subVectors(s,r),d.cross(g),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,m),h.fromBufferAttribute(n,p),a.add(d),l.add(d),h.add(d),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(m,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let c=0,u=t.count;c<u;c+=3)s.fromBufferAttribute(t,c+0),r.fromBufferAttribute(t,c+1),o.fromBufferAttribute(t,c+2),d.subVectors(o,r),g.subVectors(s,r),d.cross(g),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ki.fromBufferAttribute(e,t),ki.normalize(),e.setXYZ(t,ki.x,ki.y,ki.z)}toNonIndexed(){function e(a,l){let h=a.array,d=a.itemSize,g=a.normalized,c=new h.constructor(l.length*d),u=0,f=0;for(let m=0,p=l.length;m<p;m++){a.isInterleavedBufferAttribute?u=l[m]*a.data.stride+a.offset:u=l[m]*d;for(let _=0;_<d;_++)c[f++]=h[u++]}return new sn(c,d,g)}if(this.index===null)return ft("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=e(l,n);t.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let d=0,g=h.length;d<g;d++){let c=h[d],u=e(c,n);l.push(u)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let h=n[l];e.data.attributes[l]=h.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],d=[];for(let g=0,c=h.length;g<c;g++){let u=h[g];d.push(u.toJSON(e.data))}d.length>0&&(s[l]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(t))}let r=e.morphAttributes;for(let h in r){let d=[],g=r[h];for(let c=0,u=g.length;c<u;c++)d.push(g[c].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let h=0,d=o.length;h<d;h++){let g=o[h];this.addGroup(g.start,g.count,g.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ko=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Mu,this.updateRanges=[],this.version=0,this.uuid=ks()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Sf(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Sf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ks()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Qn=new D,zr=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s,this._normalizationScale=e!==void 0?Vl(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyMatrix4(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.applyNormalMatrix(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qn.fromBufferAttribute(this,t),Qn.transformDirection(e),this.setXYZ(t,Qn.x,Qn.y,Qn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){Uo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new sn(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Uo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Fd(e,this.data.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):kd(e,this.data.array)}},Dh=new D,h0=new D,u0=new St,Ri=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Dh.subVectors(n,t).cross(h0.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Dh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let o=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:t.copy(e.start).addScaledVector(s,o)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||u0.getNormalMatrix(e),s=this.coplanarPoint(Dh).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},f0=0,Ii=class extends Wi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f0++}),this.uuid=ks(),this.name="",this.type="Material",this.blending=Ns,this.side=Yi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tu,this.blendDst=nu,this.blendEquation=ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ce(0,0,0),this.blendAlpha=0,this.depthFunc=Pr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ad,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gc,this.stencilZFail=gc,this.stencilZPass=gc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){ft(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){ft(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Ce().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ri().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ge().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ge().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},xi=class extends Ii{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Mr,So=new D,Sr=new D,br=new D,Er=new ge,bo=new ge,Ld=new ct,Ga=new D,Eo=new D,Wa=new D,bf=new ge,Ph=new ge,Ef=new ge,Di=class extends On{constructor(e=new xi){if(super(),this.isSprite=!0,this.type="Sprite",Mr===void 0){Mr=new wt;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ko(t,5);Mr.setIndex([0,1,2,0,2,3]),Mr.setAttribute("position",new zr(n,3,0,!1)),Mr.setAttribute("uv",new zr(n,2,3,!1))}this.geometry=Mr,this.material=e,this.center=new ge(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&ut('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Sr.setFromMatrixScale(this.matrixWorld),Ld.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),br.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Sr.multiplyScalar(-br.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Xa(Ga.set(-.5,-.5,0),br,o,Sr,s,r),Xa(Eo.set(.5,-.5,0),br,o,Sr,s,r),Xa(Wa.set(.5,.5,0),br,o,Sr,s,r),bf.set(0,0),Ph.set(1,0),Ef.set(1,1);let a=e.ray.intersectTriangle(Ga,Eo,Wa,!1,So);if(a===null&&(Xa(Eo.set(-.5,.5,0),br,o,Sr,s,r),Ph.set(0,1),a=e.ray.intersectTriangle(Ga,Wa,Eo,!1,So),a===null))return;let l=e.ray.origin.distanceTo(So);l<e.near||l>e.far||t.push({distance:l,point:So.clone(),uv:kr.getInterpolation(So,Ga,Eo,Wa,bf,Ph,Ef,new ge),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Xa(i,e,t,n,s,r){Er.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(bo.x=r*Er.x-s*Er.y,bo.y=s*Er.x+r*Er.y):bo.copy(Er),i.copy(e),i.x+=bo.x,i.y+=bo.y,i.applyMatrix4(Ld)}var cs=new D,Oh=new D,Ha=new D,Ya=new D,Gr=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,cs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=cs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(cs.copy(this.origin).addScaledVector(this.direction,t),cs.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Oh.copy(e).add(t).multiplyScalar(.5),Ha.copy(t).sub(e).normalize(),Ya.copy(this.origin).sub(Oh);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Ha),a=Ya.dot(this.direction),l=-Ya.dot(Ha),h=Ya.lengthSq(),d=Math.abs(1-o*o),g,c,u,f;if(d>0)if(g=o*l-a,c=o*a-l,f=r*d,g>=0)if(c>=-f)if(c<=f){let m=1/d;g*=m,c*=m,u=g*(g+o*c+2*a)+c*(o*g+c+2*l)+h}else c=r,g=Math.max(0,-(o*c+a)),u=-g*g+c*(c+2*l)+h;else c=-r,g=Math.max(0,-(o*c+a)),u=-g*g+c*(c+2*l)+h;else c<=-f?(g=Math.max(0,-(-o*r+a)),c=g>0?-r:Math.min(Math.max(-r,-l),r),u=-g*g+c*(c+2*l)+h):c<=f?(g=0,c=Math.min(Math.max(-r,-l),r),u=c*(c+2*l)+h):(g=Math.max(0,-(o*r+a)),c=g>0?r:Math.min(Math.max(-r,-l),r),u=-g*g+c*(c+2*l)+h);else c=o>0?-r:r,g=Math.max(0,-(o*c+a)),u=-g*g+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Oh).addScaledVector(Ha,c),u}intersectSphere(e,t){if(e.radius<0)return null;cs.subVectors(e.center,this.origin);let n=cs.dot(this.direction),s=cs.dot(cs)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,l,h=1/this.direction.x,d=1/this.direction.y,g=1/this.direction.z,c=this.origin;return h>=0?(n=(e.min.x-c.x)*h,s=(e.max.x-c.x)*h):(n=(e.max.x-c.x)*h,s=(e.min.x-c.x)*h),d>=0?(r=(e.min.y-c.y)*d,o=(e.max.y-c.y)*d):(r=(e.max.y-c.y)*d,o=(e.min.y-c.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),g>=0?(a=(e.min.z-c.z)*g,l=(e.max.z-c.z)*g):(a=(e.max.z-c.z)*g,l=(e.min.z-c.z)*g),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,cs)!==null}intersectTriangle(e,t,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,d=a.z,g=e.x-o.x,c=e.y-o.y,u=e.z-o.z,f=t.x-o.x,m=t.y-o.y,p=t.z-o.z,_=n.x-o.x,y=n.y-o.y,M=n.z-o.z,w=Math.abs(l),T=Math.abs(h),v=Math.abs(d),x,S,O,C,N,V,U,H,Z,he,W,j;if(w>=T&&w>=v?(O=l,V=g,Z=f,j=_,l>=0?(x=h,S=d,C=c,N=u,U=m,H=p,he=y,W=M):(x=d,S=h,C=u,N=c,U=p,H=m,he=M,W=y)):T>=v?(O=h,V=c,Z=m,j=y,h>=0?(x=d,S=l,C=u,N=g,U=p,H=f,he=M,W=_):(x=l,S=d,C=g,N=u,U=f,H=p,he=_,W=M)):(O=d,V=u,Z=p,j=M,d>=0?(x=l,S=h,C=g,N=c,U=f,H=m,he=_,W=y):(x=h,S=l,C=c,N=g,U=m,H=f,he=y,W=_)),O===0)return null;let k=x/O,Y=S/O,fe=1/O,de=C-k*V,Se=N-Y*V,te=U-k*Z,ve=H-Y*Z,Ee=he-k*j,Xe=W-Y*j,Pe=Ee*ve-Xe*te,Ye=de*Xe-Se*Ee,Ae=te*Se-ve*de;if(s){if(Pe<0||Ye<0||Ae<0)return null}else if((Pe<0||Ye<0||Ae<0)&&(Pe>0||Ye>0||Ae>0))return null;let Ve=Pe+Ye+Ae;if(Ve===0)return null;let dt=fe*(Pe*V+Ye*Z+Ae*j);return(Ve>0?dt<0:dt>0)?null:this.at(dt/Ve,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},on=class extends Ii{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ce(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.combine=iu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Tf=new ct,Hs=new Gr,qa=new Hi,Af=new D,Ka=new D,Za=new D,Qa=new D,Cf=new D,Rf=new D,If=new D,$a=new ge,Ja=new ge,ja=new ge,Uh=new Jt,ec=new Jt,Df=new D,tc=new D,Fe=class extends On{constructor(e=new wt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],o=s.morphAttributes[e],a=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(o&&l){ec.setScalar(0);for(let h=0,d=o.length;h<d;h++){let g=l[h];g!==0&&(Uh.fromBufferAttribute(o[h],t),a?ec.addScaledVector(Uh,g):ec.addScaledVector(Uh.sub(n),g))}n.add(ec)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),qa.copy(n.boundingSphere),qa.applyMatrix4(r),Hs.copy(e.ray).recast(e.near),!(qa.containsPoint(Hs.origin)===!1&&(Hs.intersectSphere(qa,Af)===null||Hs.origin.distanceToSquared(Af)>(e.far-e.near)**2))&&(Tf.copy(r).invert(),Hs.copy(e.ray).applyMatrix4(Tf),!(n.boundingBox!==null&&Hs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hs)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,g=r.attributes.normal,c=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,m=c.length;f<m;f++){let p=c[f],_=o[p.materialIndex],y=Math.max(p.start,u.start),M=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let w=y,T=M;w<T;w+=3){let v=a.getX(w),x=a.getX(w+1),S=a.getX(w+2);s=nc(this,_,e,n,h,d,g,v,x,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let f=Math.max(0,u.start),m=Math.min(a.count,u.start+u.count);for(let p=f,_=m;p<_;p+=3){let y=a.getX(p),M=a.getX(p+1),w=a.getX(p+2);s=nc(this,o,e,n,h,d,g,y,M,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,m=c.length;f<m;f++){let p=c[f],_=o[p.materialIndex],y=Math.max(p.start,u.start),M=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let w=y,T=M;w<T;w+=3){let v=w,x=w+1,S=w+2;s=nc(this,_,e,n,h,d,g,v,x,S),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let f=Math.max(0,u.start),m=Math.min(l.count,u.start+u.count);for(let p=f,_=m;p<_;p+=3){let y=p,M=p+1,w=p+2;s=nc(this,o,e,n,h,d,g,y,M,w),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function d0(i,e,t,n,s,r,o,a){let l;if(e.side===Nn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,e.side===Yi,a),l===null)return null;tc.copy(a),tc.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(tc);return h<t.near||h>t.far?null:{distance:h,point:tc.clone(),object:i}}function nc(i,e,t,n,s,r,o,a,l,h){i.getVertexAttribute("position",a,Ka),i.getVertexAttribute("position",l,Za),i.getVertexAttribute("position",h,Qa);let d=d0(i,e,t,n,Ka,Za,Qa,Df);if(d){let g=new D;kr.getBarycoord(Df,Ka,Za,Qa,g),s&&(i.getVertexAttribute("uv",a,$a),i.getVertexAttribute("uv",l,Ja),i.getVertexAttribute("uv",h,ja),d.uv=new ge().addScaledVector($a,g.x).addScaledVector(Ja,g.y).addScaledVector(ja,g.z)),r&&(i.getVertexAttribute("uv1",a,$a),i.getVertexAttribute("uv1",l,Ja),i.getVertexAttribute("uv1",h,ja),d.uv1=new ge().addScaledVector($a,g.x).addScaledVector(Ja,g.y).addScaledVector(ja,g.z)),o&&(i.getVertexAttribute("normal",a,Cf),i.getVertexAttribute("normal",l,Rf),i.getVertexAttribute("normal",h,If),d.normal=new D().addScaledVector(Cf,g.x).addScaledVector(Rf,g.y).addScaledVector(If,g.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let c={a,b:l,c:h,normal:new D,materialIndex:0};kr.getNormal(Ka,Za,Qa,c.normal),d.face=c,d.barycoord=g}return d}var hs=class extends Gn{constructor(e=null,t=1,n=1,s,r,o,a,l,h=rn,d=rn,g,c){super(null,o,a,l,h,d,s,r,g,c),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Wr=class extends sn{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Tr=new ct,Pf=new ct,ic=[],Of=new Xi,p0=new ct,To=new Fe,Ao=new Hi,an=class extends Fe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Wr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,p0)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Of.copy(e.boundingBox).applyMatrix4(Tr),this.boundingBox.union(Of)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Tr),Ao.copy(e.boundingSphere).applyMatrix4(Tr),this.boundingSphere.union(Ao)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(To.geometry=this.geometry,To.material=this.material,To.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ao.copy(this.boundingSphere),Ao.applyMatrix4(n),e.ray.intersectsSphere(Ao)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Tr),Pf.multiplyMatrices(n,Tr),To.matrixWorld=Pf,To.raycast(e,ic);for(let o=0,a=ic.length;o<a;o++){let l=ic[o];l.instanceId=r,l.object=this,t.push(l)}ic.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Wr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hs(new Float32Array(s*this.count),s,this.count,Jr,jn));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*e;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Ys=new Hi,m0=new ge(.5,.5),sc=new D,Ts=class{constructor(e=new Ri,t=new Ri,n=new Ri,s=new Ri,r=new Ri,o=new Ri){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=gi,n=!1){let s=this.planes,r=e.elements,o=r[0],a=r[1],l=r[2],h=r[3],d=r[4],g=r[5],c=r[6],u=r[7],f=r[8],m=r[9],p=r[10],_=r[11],y=r[12],M=r[13],w=r[14],T=r[15];if(s[0].setComponents(h-o,u-d,_-f,T-y).normalize(),s[1].setComponents(h+o,u+d,_+f,T+y).normalize(),s[2].setComponents(h+a,u+g,_+m,T+M).normalize(),s[3].setComponents(h-a,u-g,_-m,T-M).normalize(),n)s[4].setComponents(l,c,p,w).normalize(),s[5].setComponents(h-l,u-c,_-p,T-w).normalize();else if(s[4].setComponents(h-l,u-c,_-p,T-w).normalize(),t===gi)s[5].setComponents(h+l,u+c,_+p,T+w).normalize();else if(t===Or)s[5].setComponents(l,c,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ys.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ys.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ys)}intersectsSprite(e){Ys.center.set(0,0,0);let t=m0.distanceTo(e.center);return Ys.radius=.7071067811865476+t,Ys.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ys)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(sc.x=s.normal.x>0?e.max.x:e.min.x,sc.y=s.normal.y>0?e.max.y:e.min.y,sc.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(sc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Uf=new ct,Dc=class i{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Uf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Ts),n[s].setFromProjectionMatrix(Uf,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ts),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Xr=class extends Ii{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ce(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Pc=new D,Oc=new D,Nf=new ct,Co=new Gr,rc=new Hi,Nh=new D,Bf=new D,Uc=class extends On{constructor(e=new wt,t=new Xr){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Pc.fromBufferAttribute(t,s-1),Oc.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Pc.distanceTo(Oc);e.setAttribute("lineDistance",new We(n,1))}else ft("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),rc.copy(n.boundingSphere),rc.applyMatrix4(s),rc.radius+=r,e.ray.intersectsSphere(rc)===!1)return;Nf.copy(s).invert(),Co.copy(e.ray).applyMatrix4(Nf);let a=r/s.getMaxScaleOnAxis(),l=a*a,h=this.isLineSegments?2:1,d=n.index,c=n.attributes.position;if(d!==null){let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let m=u,p=f-1;m<p;m+=h){let _=d.getX(m),y=d.getX(m+1),M=oc(this,e,Co,l,_,y,m);M&&t.push(M)}if(this.isLineLoop){let m=d.getX(f-1),p=d.getX(u),_=oc(this,e,Co,l,m,p,f-1);_&&t.push(_)}}else{let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let m=u,p=f-1;m<p;m+=h){let _=oc(this,e,Co,l,m,m+1,m);_&&t.push(_)}if(this.isLineLoop){let m=oc(this,e,Co,l,f-1,u,f-1);m&&t.push(m)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function oc(i,e,t,n,s,r,o){let a=i.geometry.attributes.position;if(Pc.fromBufferAttribute(a,s),Oc.fromBufferAttribute(a,r),t.distanceSqToSegment(Pc,Oc,Nh,Bf)>n)return;Nh.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Nh);if(!(h<e.near||h>e.far))return{distance:h,point:Bf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Ff=new D,kf=new D,Vo=class extends Uc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Ff.fromBufferAttribute(t,s),kf.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ff.distanceTo(kf);e.setAttribute("lineDistance",new We(n,1))}else ft("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Nc=class extends Ii{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ce(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Vf=new ct,Xh=new Gr,ac=new Hi,cc=new D,As=class extends On{constructor(e=new wt,t=new Nc){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ac.copy(n.boundingSphere),ac.applyMatrix4(s),ac.radius+=r,e.ray.intersectsSphere(ac)===!1)return;Vf.copy(s).invert(),Xh.copy(e.ray).applyMatrix4(Vf);let a=r/s.getMaxScaleOnAxis(),l=a*a,h=n.index,g=n.attributes.position;if(h!==null){let c=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let f=c,m=u;f<m;f++){let p=h.getX(f);cc.fromBufferAttribute(g,p),Lf(cc,p,l,s,e,t,this)}}else{let c=Math.max(0,o.start),u=Math.min(g.count,o.start+o.count);for(let f=c,m=u;f<m;f++)cc.fromBufferAttribute(g,f),Lf(cc,f,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Lf(i,e,t,n,s,r,o){let a=Xh.distanceSqToPoint(i);if(a<t){let l=new D;Xh.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Lo=class extends Gn{constructor(e=[],t=ps,n,s,r,o,a,l,h,d){super(e,t,n,s,r,o,a,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},zo=class extends Gn{constructor(e,t,n,s,r,o,a,l,h){super(e,t,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var us=class extends Gn{constructor(e,t,n=Pi,s,r,o,a=rn,l=rn,h,d=Gi,g=1){if(d!==Gi&&d!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:e,height:t,depth:g};super(c,s,r,o,a,l,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Br(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Go=class extends us{constructor(e,t=Pi,n=ps,s,r,o=rn,a=rn,l,h=Gi){let d={width:e,height:e,depth:1},g=[d,d,d,d,d,d];super(e,e,t,n,s,r,o,a,l,h),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Wo=class extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cn=class i extends wt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],d=[],g=[],c=0,u=0;f("z","y","x",-1,-1,n,t,e,o,r,0),f("z","y","x",1,-1,n,t,-e,o,r,1),f("x","z","y",1,1,e,n,t,s,o,2),f("x","z","y",1,-1,e,n,-t,s,o,3),f("x","y","z",1,-1,e,t,n,s,r,4),f("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(g,2));function f(m,p,_,y,M,w,T,v,x,S,O){let C=w/x,N=T/S,V=w/2,U=T/2,H=v/2,Z=x+1,he=S+1,W=0,j=0,k=new D;for(let Y=0;Y<he;Y++){let fe=Y*N-U;for(let de=0;de<Z;de++){let Se=de*C-V;k[m]=Se*y,k[p]=fe*M,k[_]=H,h.push(k.x,k.y,k.z),k[m]=0,k[p]=0,k[_]=v>0?1:-1,d.push(k.x,k.y,k.z),g.push(de/x),g.push(1-Y/S),W+=1}}for(let Y=0;Y<S;Y++)for(let fe=0;fe<x;fe++){let de=c+fe+Z*Y,Se=c+fe+Z*(Y+1),te=c+(fe+1)+Z*(Y+1),ve=c+(fe+1)+Z*Y;l.push(de,Se,ve),l.push(Se,te,ve),j+=6}a.addGroup(u,j,O),u+=j,c+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var Cs=class i extends wt{constructor(e=1,t=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:s},t=Math.max(3,t);let r=[],o=[],a=[],l=[],h=new D,d=new ge;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let g=0,c=3;g<=t;g++,c+=3){let u=n+g/t*s;h.x=e*Math.cos(u),h.y=e*Math.sin(u),o.push(h.x,h.y,h.z),a.push(0,0,1),d.x=(o[c]/e+1)/2,d.y=(o[c+1]/e+1)/2,l.push(d.x,d.y)}for(let g=1;g<=t;g++)r.push(g,g+1,0);this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("normal",new We(a,3)),this.setAttribute("uv",new We(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.segments,e.thetaStart,e.thetaLength)}},tt=class i extends wt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],g=[],c=[],u=[],f=0,m=[],p=n/2,_=0;y(),o===!1&&(e>0&&M(!0),t>0&&M(!1)),this.setIndex(d),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(u,2));function y(){let w=new D,T=new D,v=0,x=(t-e)/n;for(let S=0;S<=r;S++){let O=[],C=S/r,N=C*(t-e)+e;for(let V=0;V<=s;V++){let U=V/s,H=U*l+a,Z=Math.sin(H),he=Math.cos(H);T.x=N*Z,T.y=-C*n+p,T.z=N*he,g.push(T.x,T.y,T.z),w.set(Z,x,he).normalize(),c.push(w.x,w.y,w.z),u.push(U,1-C),O.push(f++)}m.push(O)}for(let S=0;S<s;S++)for(let O=0;O<r;O++){let C=m[O][S],N=m[O+1][S],V=m[O+1][S+1],U=m[O][S+1];(e>0||O!==0)&&(d.push(C,N,U),v+=3),(t>0||O!==r-1)&&(d.push(N,V,U),v+=3)}h.addGroup(_,v,0),_+=v}function M(w){let T=f,v=new ge,x=new D,S=0,O=w===!0?e:t,C=w===!0?1:-1;for(let V=1;V<=s;V++)g.push(0,p*C,0),c.push(0,C,0),u.push(.5,.5),f++;let N=f;for(let V=0;V<=s;V++){let H=V/s*l+a,Z=Math.cos(H),he=Math.sin(H);x.x=O*he,x.y=p*C,x.z=O*Z,g.push(x.x,x.y,x.z),c.push(0,C,0),v.x=Z*.5+.5,v.y=he*.5*C+.5,u.push(v.x,v.y),f++}for(let V=0;V<s;V++){let U=T+V,H=N+V;w===!0?d.push(H,H+1,U):d.push(H+1,H,U),S+=3}h.addGroup(_,S,w===!0?1:2),_+=S}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},yi=class i extends tt{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new i(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){ft("Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,s=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(s),t.push(r),s=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),s=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let d=n[s],c=n[s+1]-d,u=(o-d)/c;return(s+u)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=t||(o.isVector2?new ge:new D);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new D,s=[],r=[],o=[],a=new D,l=new ct;for(let u=0;u<=e;u++){let f=u/e;s[u]=this.getTangentAt(f,new D)}r[0]=new D,o[0]=new D;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),g=Math.abs(s[0].y),c=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),g<=h&&(h=g,n.set(0,1,0)),c<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=e;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(Pt(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,f))}o[u].crossVectors(s[u],r[u])}if(t===!0){let u=Math.acos(Pt(r[0].dot(r[e]),-1,1));u/=e,s[0].dot(a.crossVectors(r[0],r[e]))>0&&(u=-u);for(let f=1;f<=e;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],u*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Hr=class extends ui{constructor(e=0,t=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ge){let n=t,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),g=Math.sin(this.aRotation),c=l-this.aX,u=h-this.aY;l=c*d-u*g+this.aX,h=c*g+u*d+this.aY}return n.set(l,h)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Bc=class extends Hr{constructor(e,t,n,s,r,o){super(e,t,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function bu(){let i=0,e=0,t=0,n=0;function s(r,o,a,l){i=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,d,g){let c=(o-r)/h-(a-r)/(h+d)+(a-o)/d,u=(a-o)/d-(l-o)/(d+g)+(l-a)/g;c*=d,u*=d,s(o,a,c,u)},calc:function(r){let o=r*r,a=o*r;return i+e*r+t*o+n*a}}}var zf=new D,Gf=new D,Bh=new bu,Fh=new bu,kh=new bu,en=class extends ui{constructor(e=[],t=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=s}getPoint(e,t=new D){let n=t,s=this.points,r=s.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,d;this.closed||a>0?h=s[(a-1)%r]:(Gf.subVectors(s[0],s[1]).add(s[0]),h=Gf);let g=s[a%r],c=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(zf.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=zf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(h.distanceToSquared(g),u),m=Math.pow(g.distanceToSquared(c),u),p=Math.pow(c.distanceToSquared(d),u);m<1e-4&&(m=1),f<1e-4&&(f=m),p<1e-4&&(p=m),Bh.initNonuniformCatmullRom(h.x,g.x,c.x,d.x,f,m,p),Fh.initNonuniformCatmullRom(h.y,g.y,c.y,d.y,f,m,p),kh.initNonuniformCatmullRom(h.z,g.z,c.z,d.z,f,m,p)}else this.curveType==="catmullrom"&&(Bh.initCatmullRom(h.x,g.x,c.x,d.x,this.tension),Fh.initCatmullRom(h.y,g.y,c.y,d.y,this.tension),kh.initCatmullRom(h.z,g.z,c.z,d.z,this.tension));return n.set(Bh.calc(l),Fh.calc(l),kh.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new D().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Wf(i,e,t,n,s){let r=(n-e)*.5,o=(s-t)*.5,a=i*i,l=i*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*i+t}function g0(i,e){let t=1-i;return t*t*e}function _0(i,e){return 2*(1-i)*i*e}function x0(i,e){return i*i*e}function Io(i,e,t,n){return g0(i,e)+_0(i,t)+x0(i,n)}function y0(i,e){let t=1-i;return t*t*t*e}function v0(i,e){let t=1-i;return 3*t*t*i*e}function w0(i,e){return 3*(1-i)*i*i*e}function M0(i,e){return i*i*i*e}function Do(i,e,t,n,s){return y0(i,e)+v0(i,t)+w0(i,n)+M0(i,s)}var Xo=class extends ui{constructor(e=new ge,t=new ge,n=new ge,s=new ge){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Do(e,s.x,r.x,o.x,a.x),Do(e,s.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Fc=class extends ui{constructor(e=new D,t=new D,n=new D,s=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=s}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Do(e,s.x,r.x,o.x,a.x),Do(e,s.y,r.y,o.y,a.y),Do(e,s.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ho=class extends ui{constructor(e=new ge,t=new ge){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ge){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ge){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ks=class extends ui{constructor(e=new D,t=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new D){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new D){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Yo=class extends ui{constructor(e=new ge,t=new ge,n=new ge){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ge){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Io(e,s.x,r.x,o.x),Io(e,s.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},qo=class extends ui{constructor(e=new D,t=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new D){let n=t,s=this.v0,r=this.v1,o=this.v2;return n.set(Io(e,s.x,r.x,o.x),Io(e,s.y,r.y,o.y),Io(e,s.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ko=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ge){let n=t,s=this.points,r=(s.length-1)*e,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],d=s[o>s.length-2?s.length-1:o+1],g=s[o>s.length-3?s.length-1:o+2];return n.set(Wf(a,l.x,h.x,d.x,g.x),Wf(a,l.y,h.y,d.y,g.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let s=e.points[t];this.points.push(new ge().fromArray(s))}return this}},kc=Object.freeze({__proto__:null,ArcCurve:Bc,CatmullRomCurve3:en,CubicBezierCurve:Xo,CubicBezierCurve3:Fc,EllipseCurve:Hr,LineCurve:Ho,LineCurve3:Ks,QuadraticBezierCurve:Yo,QuadraticBezierCurve3:qo,SplineCurve:Ko}),Vc=class extends ui{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new kc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,s=this.curves.length;n<s;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let h=0;h<l.length;h++){let d=l[h];n&&n.equals(d)||(t.push(d),n=d)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let s=e.curves[t];this.curves.push(new kc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Rs=class extends Vc{constructor(e){super(),this.type="Path",this.currentPoint=new ge,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Ho(this.currentPoint.clone(),new ge(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,s){let r=new Yo(this.currentPoint.clone(),new ge(e,t),new ge(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(e,t,n,s,r,o){let a=new Xo(this.currentPoint.clone(),new ge(e,t),new ge(n,s),new ge(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Ko(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,s,r,o),this}absarc(e,t,n,s,r,o){return this.absellipse(e,t,n,n,s,r,o),this}ellipse(e,t,n,s,r,o,a,l){let h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(e+h,t+d,n,s,r,o,a,l),this}absellipse(e,t,n,s,r,o,a,l){let h=new Hr(e,t,n,s,r,o,a,l);if(this.curves.length>0){let g=h.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(h);let d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},xn=class extends Rs{constructor(e){super(e),this.uuid=ks(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,s=this.holes.length;n<s;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let s=e.holes[t];this.holes.push(new Rs().fromJSON(s))}return this}};function S0(i,e,t=2){let n=e&&e.length,s=n?e[0]*t:i.length,r=zd(i,0,s,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=C0(i,e,r,t)),i.length>80*t){a=i[0],l=i[1];let d=a,g=l;for(let c=t;c<s;c+=t){let u=i[c],f=i[c+1];u<a&&(a=u),f<l&&(l=f),u>d&&(d=u),f>g&&(g=f)}h=Math.max(d-a,g-l),h=h!==0?32767/h:0}return Zo(r,o,t,a,l,h,0),o}function zd(i,e,t,n,s){let r;if(s===V0(i,e,t,n)>0)for(let o=e;o<t;o+=n)r=Xf(o/n|0,i[o],i[o+1],r);else for(let o=t-n;o>=e;o-=n)r=Xf(o/n|0,i[o],i[o+1],r);return r&&Yr(r,r.next)&&($o(r),r=r.next),r}function Zs(i,e){if(!i)return i;e||(e=i);let t=i,n;do if(n=!1,!t.steiner&&(Yr(t,t.next)||fn(t.prev,t,t.next)===0)){if($o(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Zo(i,e,t,n,s,r,o){if(!i)return;!o&&r&&O0(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?E0(i,n,s,r):b0(i)){e.push(l.i,i.i,h.i),$o(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=T0(Zs(i),e),Zo(i,e,t,n,s,r,2)):o===2&&A0(i,e,t,n,s,r):Zo(Zs(i),e,t,n,s,r,1);break}}}function b0(i){let e=i.prev,t=i,n=i.next;if(fn(e,t,n)>=0)return!1;let s=e.x,r=t.x,o=n.x,a=e.y,l=t.y,h=n.y,d=Math.min(s,r,o),g=Math.min(a,l,h),c=Math.max(s,r,o),u=Math.max(a,l,h),f=n.next;for(;f!==e;){if(f.x>=d&&f.x<=c&&f.y>=g&&f.y<=u&&Ro(s,a,r,l,o,h,f.x,f.y)&&fn(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function E0(i,e,t,n){let s=i.prev,r=i,o=i.next;if(fn(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,d=s.y,g=r.y,c=o.y,u=Math.min(a,l,h),f=Math.min(d,g,c),m=Math.max(a,l,h),p=Math.max(d,g,c),_=Hh(u,f,e,t,n),y=Hh(m,p,e,t,n),M=i.prevZ,w=i.nextZ;for(;M&&M.z>=_&&w&&w.z<=y;){if(M.x>=u&&M.x<=m&&M.y>=f&&M.y<=p&&M!==s&&M!==o&&Ro(a,d,l,g,h,c,M.x,M.y)&&fn(M.prev,M,M.next)>=0||(M=M.prevZ,w.x>=u&&w.x<=m&&w.y>=f&&w.y<=p&&w!==s&&w!==o&&Ro(a,d,l,g,h,c,w.x,w.y)&&fn(w.prev,w,w.next)>=0))return!1;w=w.nextZ}for(;M&&M.z>=_;){if(M.x>=u&&M.x<=m&&M.y>=f&&M.y<=p&&M!==s&&M!==o&&Ro(a,d,l,g,h,c,M.x,M.y)&&fn(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;w&&w.z<=y;){if(w.x>=u&&w.x<=m&&w.y>=f&&w.y<=p&&w!==s&&w!==o&&Ro(a,d,l,g,h,c,w.x,w.y)&&fn(w.prev,w,w.next)>=0)return!1;w=w.nextZ}return!0}function T0(i,e){let t=i;do{let n=t.prev,s=t.next.next;!Yr(n,s)&&Wd(n,t,t.next,s)&&Qo(n,s)&&Qo(s,n)&&(e.push(n.i,t.i,s.i),$o(t),$o(t.next),t=i=s),t=t.next}while(t!==i);return Zs(t)}function A0(i,e,t,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&B0(o,a)){let l=Xd(o,a);o=Zs(o,o.next),l=Zs(l,l.next),Zo(o,e,t,n,s,r,0),Zo(l,e,t,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function C0(i,e,t,n){let s=[];for(let r=0,o=e.length;r<o;r++){let a=e[r]*n,l=r<o-1?e[r+1]*n:i.length,h=zd(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(N0(h))}s.sort(R0);for(let r=0;r<s.length;r++)t=I0(s[r],t);return t}function R0(i,e){let t=i.x-e.x;if(t===0&&(t=i.y-e.y,t===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=n-s}return t}function I0(i,e){let t=D0(i,e);if(!t)return e;let n=Xd(t,i);return Zs(n,n.next),Zs(t,t.next)}function D0(i,e){let t=e,n=i.x,s=i.y,r=-1/0,o;if(Yr(i,t))return t;do{if(Yr(i,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){let g=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(g<=n&&g>r&&(r=g,o=t.x<t.next.x?t:t.next,g===n))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,h=o.y,d=1/0;t=o;do{if(n>=t.x&&t.x>=l&&n!==t.x&&Gd(s<h?n:r,s,l,h,s<h?r:n,s,t.x,t.y)){let g=Math.abs(s-t.y)/(n-t.x);Qo(t,i)&&(g<d||g===d&&(t.x>o.x||t.x===o.x&&P0(o,t)))&&(o=t,d=g)}t=t.next}while(t!==a);return o}function P0(i,e){return fn(i.prev,i,e.prev)<0&&fn(e.next,i,i.next)<0}function O0(i,e,t,n){let s=i;do s.z===0&&(s.z=Hh(s.x,s.y,e,t,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,U0(s)}function U0(i){let e,t=1;do{let n=i,s;i=null;let r=null;for(e=0;n;){e++;let o=n,a=0;for(let h=0;h<t&&(a++,o=o.nextZ,!!o);h++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,t*=2}while(e>1);return i}function Hh(i,e,t,n,s){return i=(i-t)*s|0,e=(e-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,i|e<<1}function N0(i){let e=i,t=i;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==i);return t}function Gd(i,e,t,n,s,r,o,a){return(s-o)*(e-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(s-o)*(n-a)}function Ro(i,e,t,n,s,r,o,a){return!(i===o&&e===a)&&Gd(i,e,t,n,s,r,o,a)}function B0(i,e){return i.next.i!==e.i&&i.prev.i!==e.i&&!F0(i,e)&&(Qo(i,e)&&Qo(e,i)&&k0(i,e)&&(fn(i.prev,i,e.prev)||fn(i,e.prev,e))||Yr(i,e)&&fn(i.prev,i,i.next)>0&&fn(e.prev,e,e.next)>0)}function fn(i,e,t){return(e.y-i.y)*(t.x-e.x)-(e.x-i.x)*(t.y-e.y)}function Yr(i,e){return i.x===e.x&&i.y===e.y}function Wd(i,e,t,n){let s=hc(fn(i,e,t)),r=hc(fn(i,e,n)),o=hc(fn(t,n,i)),a=hc(fn(t,n,e));return!!(s!==r&&o!==a||s===0&&lc(i,t,e)||r===0&&lc(i,n,e)||o===0&&lc(t,i,n)||a===0&&lc(t,e,n))}function lc(i,e,t){return e.x<=Math.max(i.x,t.x)&&e.x>=Math.min(i.x,t.x)&&e.y<=Math.max(i.y,t.y)&&e.y>=Math.min(i.y,t.y)}function hc(i){return i>0?1:i<0?-1:0}function F0(i,e){let t=i;do{if(t.i!==i.i&&t.next.i!==i.i&&t.i!==e.i&&t.next.i!==e.i&&Wd(t,t.next,i,e))return!0;t=t.next}while(t!==i);return!1}function Qo(i,e){return fn(i.prev,i,i.next)<0?fn(i,e,i.next)>=0&&fn(i,i.prev,e)>=0:fn(i,e,i.prev)<0||fn(i,i.next,e)<0}function k0(i,e){let t=i,n=!1,s=(i.x+e.x)/2,r=(i.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==i);return n}function Xd(i,e){let t=Yh(i.i,i.x,i.y),n=Yh(e.i,e.x,e.y),s=i.next,r=e.prev;return i.next=e,e.prev=i,t.next=s,s.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function Xf(i,e,t,n){let s=Yh(i,e,t);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function $o(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Yh(i,e,t){return{i,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function V0(i,e,t,n){let s=0;for(let r=e,o=t-n;r<t;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var qh=class{static triangulate(e,t,n=2){return S0(e,t,n)}},ni=class i{static area(e){let t=e.length,n=0;for(let s=t-1,r=0;r<t;s=r++)n+=e[s].x*e[r].y-e[r].x*e[s].y;return n*.5}static isClockWise(e){return i.area(e)<0}static triangulateShape(e,t){let n=[],s=[],r=[];Hf(e),Yf(n,e);let o=e.length;t.forEach(Hf);for(let l=0;l<t.length;l++)s.push(o),o+=t[l].length,Yf(n,t[l]);let a=qh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hf(i){let e=i.length;e>2&&i[e-1].equals(i[0])&&i.pop()}function Yf(i,e){for(let t=0;t<e.length;t++)i.push(e[t].x),i.push(e[t].y)}var Un=class i extends wt{constructor(e=new xn([new ge(.5,.5),new ge(-.5,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,s=[],r=[];for(let a=0,l=e.length;a<l;a++){let h=e[a];o(h)}this.setAttribute("position",new We(s,3)),this.setAttribute("uv",new We(r,2)),this.computeVertexNormals();function o(a){let l=[],h=t.curveSegments!==void 0?t.curveSegments:12,d=t.steps!==void 0?t.steps:1,g=t.depth!==void 0?t.depth:1,c=t.bevelEnabled!==void 0?t.bevelEnabled:!0,u=t.bevelThickness!==void 0?t.bevelThickness:.2,f=t.bevelSize!==void 0?t.bevelSize:u-.1,m=t.bevelOffset!==void 0?t.bevelOffset:0,p=t.bevelSegments!==void 0?t.bevelSegments:3,_=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:L0,M,w=!1,T,v,x,S;if(_){M=_.getSpacedPoints(d),w=!0,c=!1;let pe=_.isCatmullRomCurve3?_.closed:!1;T=_.computeFrenetFrames(d,pe),v=new D,x=new D,S=new D}c||(p=0,u=0,f=0,m=0);let O=a.extractPoints(h),C=O.shape,N=O.holes;!ni.isClockWise(C)&&(C=C.reverse());for(let pe=0,Ie=N.length;pe<Ie;pe++){let Re=N[pe];ni.isClockWise(Re)&&(N[pe]=Re.reverse())}function U(pe){let Re=10000000000000001e-36,ke=pe[0];for(let we=1;we<=pe.length;we++){let lt=we%pe.length,Qe=pe[lt],Mt=Qe.x-ke.x,pt=Qe.y-ke.y,At=Mt*Mt+pt*pt,F=Math.max(Math.abs(Qe.x),Math.abs(Qe.y),Math.abs(ke.x),Math.abs(ke.y)),Vt=Re*F*F;if(At<=Vt){pe.splice(lt,1),we--;continue}ke=Qe}}U(C),N.forEach(U);let H=N.length,Z=C;for(let pe=0;pe<H;pe++){let Ie=N[pe];C=C.concat(Ie)}function he(pe,Ie,Re){return Ie||ut("ExtrudeGeometry: vec does not exist"),pe.clone().addScaledVector(Ie,Re)}let W=C.length;function j(pe,Ie,Re){let ke,we,lt,Qe=pe.x-Ie.x,Mt=pe.y-Ie.y,pt=Re.x-pe.x,At=Re.y-pe.y,F=Qe*Qe+Mt*Mt,Vt=Qe*At-Mt*pt;if(Math.abs(Vt)>Number.EPSILON){let gt=Math.sqrt(F),Nt=Math.sqrt(pt*pt+At*At),Te=Ie.x-Mt/gt,Bt=Ie.y+Qe/gt,qe=Re.x-At/Nt,je=Re.y+pt/Nt,I=((qe-Te)*At-(je-Bt)*pt)/(Qe*At-Mt*pt);ke=Te+Qe*I-pe.x,we=Bt+Mt*I-pe.y;let A=ke*ke+we*we;if(A<=2)return new ge(ke,we);lt=Math.sqrt(A/2)}else{let gt=!1;Qe>Number.EPSILON?pt>Number.EPSILON&&(gt=!0):Qe<-Number.EPSILON?pt<-Number.EPSILON&&(gt=!0):Math.sign(Mt)===Math.sign(At)&&(gt=!0),gt?(ke=-Mt,we=Qe,lt=Math.sqrt(F)):(ke=Qe,we=Mt,lt=Math.sqrt(F/2))}return new ge(ke/lt,we/lt)}let k=[];for(let pe=0,Ie=Z.length,Re=Ie-1,ke=pe+1;pe<Ie;pe++,Re++,ke++)Re===Ie&&(Re=0),ke===Ie&&(ke=0),k[pe]=j(Z[pe],Z[Re],Z[ke]);let Y=[],fe,de=k.concat();for(let pe=0,Ie=H;pe<Ie;pe++){let Re=N[pe];fe=[];for(let ke=0,we=Re.length,lt=we-1,Qe=ke+1;ke<we;ke++,lt++,Qe++)lt===we&&(lt=0),Qe===we&&(Qe=0),fe[ke]=j(Re[ke],Re[lt],Re[Qe]);Y.push(fe),de=de.concat(fe)}let Se;if(p===0)Se=ni.triangulateShape(Z,N);else{let pe=[],Ie=[];for(let Re=0;Re<p;Re++){let ke=Re/p,we=u*Math.cos(ke*Math.PI/2),lt=f*Math.sin(ke*Math.PI/2)+m;for(let Qe=0,Mt=Z.length;Qe<Mt;Qe++){let pt=he(Z[Qe],k[Qe],lt);Ye(pt.x,pt.y,-we),ke===0&&pe.push(pt)}for(let Qe=0,Mt=H;Qe<Mt;Qe++){let pt=N[Qe];fe=Y[Qe];let At=[];for(let F=0,Vt=pt.length;F<Vt;F++){let gt=he(pt[F],fe[F],lt);Ye(gt.x,gt.y,-we),ke===0&&At.push(gt)}ke===0&&Ie.push(At)}}Se=ni.triangulateShape(pe,Ie)}let te=Se.length,ve=f+m;for(let pe=0;pe<W;pe++){let Ie=c?he(C[pe],de[pe],ve):C[pe];w?(x.copy(T.normals[0]).multiplyScalar(Ie.x),v.copy(T.binormals[0]).multiplyScalar(Ie.y),S.copy(M[0]).add(x).add(v),Ye(S.x,S.y,S.z)):Ye(Ie.x,Ie.y,0)}for(let pe=1;pe<=d;pe++)for(let Ie=0;Ie<W;Ie++){let Re=c?he(C[Ie],de[Ie],ve):C[Ie];w?(x.copy(T.normals[pe]).multiplyScalar(Re.x),v.copy(T.binormals[pe]).multiplyScalar(Re.y),S.copy(M[pe]).add(x).add(v),Ye(S.x,S.y,S.z)):Ye(Re.x,Re.y,g/d*pe)}for(let pe=p-1;pe>=0;pe--){let Ie=pe/p,Re=u*Math.cos(Ie*Math.PI/2),ke=f*Math.sin(Ie*Math.PI/2)+m;for(let we=0,lt=Z.length;we<lt;we++){let Qe=he(Z[we],k[we],ke);Ye(Qe.x,Qe.y,g+Re)}for(let we=0,lt=N.length;we<lt;we++){let Qe=N[we];fe=Y[we];for(let Mt=0,pt=Qe.length;Mt<pt;Mt++){let At=he(Qe[Mt],fe[Mt],ke);w?Ye(At.x,At.y+M[d-1].y,M[d-1].x+Re):Ye(At.x,At.y,g+Re)}}}Ee(),Xe();function Ee(){let pe=s.length/3;if(c){let Ie=0,Re=W*Ie;for(let ke=0;ke<te;ke++){let we=Se[ke];Ae(we[2]+Re,we[1]+Re,we[0]+Re)}Ie=d+p*2,Re=W*Ie;for(let ke=0;ke<te;ke++){let we=Se[ke];Ae(we[0]+Re,we[1]+Re,we[2]+Re)}}else{for(let Ie=0;Ie<te;Ie++){let Re=Se[Ie];Ae(Re[2],Re[1],Re[0])}for(let Ie=0;Ie<te;Ie++){let Re=Se[Ie];Ae(Re[0]+W*d,Re[1]+W*d,Re[2]+W*d)}}n.addGroup(pe,s.length/3-pe,0)}function Xe(){let pe=s.length/3,Ie=0;Pe(Z,Ie),Ie+=Z.length;for(let Re=0,ke=N.length;Re<ke;Re++){let we=N[Re];Pe(we,Ie),Ie+=we.length}n.addGroup(pe,s.length/3-pe,1)}function Pe(pe,Ie){let Re=pe.length;for(;--Re>=0;){let ke=Re,we=Re-1;we<0&&(we=pe.length-1);for(let lt=0,Qe=d+p*2;lt<Qe;lt++){let Mt=W*lt,pt=W*(lt+1),At=Ie+ke+Mt,F=Ie+we+Mt,Vt=Ie+we+pt,gt=Ie+ke+pt;Ve(At,F,Vt,gt)}}}function Ye(pe,Ie,Re){l.push(pe),l.push(Ie),l.push(Re)}function Ae(pe,Ie,Re){dt(pe),dt(Ie),dt(Re);let ke=s.length/3,we=y.generateTopUV(n,s,ke-3,ke-2,ke-1);yt(we[0]),yt(we[1]),yt(we[2])}function Ve(pe,Ie,Re,ke){dt(pe),dt(Ie),dt(ke),dt(Ie),dt(Re),dt(ke);let we=s.length/3,lt=y.generateSideWallUV(n,s,we-6,we-3,we-2,we-1);yt(lt[0]),yt(lt[1]),yt(lt[3]),yt(lt[1]),yt(lt[2]),yt(lt[3])}function dt(pe){s.push(l[pe*3+0]),s.push(l[pe*3+1]),s.push(l[pe*3+2])}function yt(pe){r.push(pe.x),r.push(pe.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return z0(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new kc[s.type]().fromJSON(s)),new i(n,e.options)}},L0={generateTopUV:function(i,e,t,n,s){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],h=e[s*3],d=e[s*3+1];return[new ge(r,o),new ge(a,l),new ge(h,d)]},generateSideWallUV:function(i,e,t,n,s,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],h=e[n*3],d=e[n*3+1],g=e[n*3+2],c=e[s*3],u=e[s*3+1],f=e[s*3+2],m=e[r*3],p=e[r*3+1],_=e[r*3+2];return Math.abs(a-d)<Math.abs(o-h)?[new ge(o,1-l),new ge(h,1-g),new ge(c,1-f),new ge(m,1-_)]:[new ge(a,1-l),new ge(d,1-g),new ge(u,1-f),new ge(p,1-_)]}};function z0(i,e,t){if(t.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];t.shapes.push(r.uuid)}else t.shapes.push(i.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qs=class i extends wt{constructor(e=[new ge(0,-.5),new ge(.5,0),new ge(0,.5)],t=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:s},t=Math.floor(t),s=Pt(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],d=1/t,g=new D,c=new ge,u=new D,f=new D,m=new D,p=0,_=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:p=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,u.x=_*1,u.y=-p,u.z=_*0,m.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case e.length-1:m.normalize(),l.push(m.x,m.y,m.z);break;default:p=e[y+1].x-e[y].x,_=e[y+1].y-e[y].y,u.x=_*1,u.y=-p,u.z=_*0,f.copy(u),u.x+=m.x,u.y+=m.y,u.z+=m.z,u.normalize(),l.push(u.x,u.y,u.z),m.copy(f)}for(let y=0;y<=t;y++){let M=n+y*d*s,w=Math.sin(M),T=Math.cos(M);for(let v=0;v<=e.length-1;v++){g.x=e[v].x*w,g.y=e[v].y,g.z=e[v].x*T,o.push(g.x,g.y,g.z),c.x=y/t,c.y=v/(e.length-1),a.push(c.x,c.y);let x=l[3*v+0]*w,S=l[3*v+1],O=l[3*v+0]*T;h.push(x,S,O)}}for(let y=0;y<t;y++)for(let M=0;M<e.length-1;M++){let w=M+y*e.length,T=w,v=w+e.length,x=w+e.length+1,S=w+1;r.push(T,v,S),r.push(x,S,v)}this.setIndex(r),this.setAttribute("position",new We(o,3)),this.setAttribute("uv",new We(a,2)),this.setAttribute("normal",new We(h,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ot=class i extends wt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(s),h=a+1,d=l+1,g=e/a,c=t/l,u=[],f=[],m=[],p=[];for(let _=0;_<d;_++){let y=_*c-o;for(let M=0;M<h;M++){let w=M*g-r;f.push(w,-y,0),m.push(0,0,1),p.push(M/a),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<a;y++){let M=y+h*_,w=y+h*(_+1),T=y+1+h*(_+1),v=y+1+h*_;u.push(M,w,v),u.push(w,T,v)}this.setIndex(u),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(m,3)),this.setAttribute("uv",new We(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};var Is=class i extends wt{constructor(e=new xn([new ge(0,.5),new ge(-.5,-.5),new ge(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)h(e);else for(let d=0;d<e.length;d++)h(e[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new We(s,3)),this.setAttribute("normal",new We(r,3)),this.setAttribute("uv",new We(o,2));function h(d){let g=s.length/3,c=d.extractPoints(t),u=c.shape,f=c.holes;ni.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,_=f.length;p<_;p++){let y=f[p];ni.isClockWise(y)===!0&&(f[p]=y.reverse())}let m=ni.triangulateShape(u,f);for(let p=0,_=f.length;p<_;p++){let y=f[p];u=u.concat(y)}for(let p=0,_=u.length;p<_;p++){let y=u[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,_=m.length;p<_;p++){let y=m[p],M=y[0]+g,w=y[1]+g,T=y[2]+g;n.push(M,w,T),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return G0(t,e)}static fromJSON(e,t){let n=[];for(let s=0,r=e.shapes.length;s<r;s++){let o=t[e.shapes[s]];n.push(o)}return new i(n,e.curveSegments)}};function G0(i,e){if(e.shapes=[],Array.isArray(i))for(let t=0,n=i.length;t<n;t++){let s=i[t];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e}var mn=class i extends wt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,d=[],g=new D,c=new D,u=[],f=[],m=[],p=[];for(let _=0;_<=n;_++){let y=[],M=_/n,w=o+M*a,T=e*Math.cos(w),v=Math.sqrt(e*e-T*T),x=0;_===0&&o===0?x=.5/t:_===n&&l===Math.PI&&(x=-.5/t);for(let S=0;S<=t;S++){let O=S/t,C=s+O*r;g.x=-v*Math.cos(C),g.y=T,g.z=v*Math.sin(C),f.push(g.x,g.y,g.z),c.copy(g).normalize(),m.push(c.x,c.y,c.z),p.push(O+x,1-M),y.push(h++)}d.push(y)}for(let _=0;_<n;_++)for(let y=0;y<t;y++){let M=d[_][y+1],w=d[_][y],T=d[_+1][y],v=d[_+1][y+1];(_!==0||o>0)&&u.push(M,w,v),(_!==n-1||l<Math.PI)&&u.push(w,T,v)}this.setIndex(u),this.setAttribute("position",new We(f,3)),this.setAttribute("normal",new We(m,3)),this.setAttribute("uv",new We(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var fs=class i extends wt{constructor(e=1,t=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],d=[],g=[],c=new D,u=new D,f=new D;for(let m=0;m<=n;m++){let p=o+m/n*a;for(let _=0;_<=s;_++){let y=_/s*r;u.x=(e+t*Math.cos(p))*Math.cos(y),u.y=(e+t*Math.cos(p))*Math.sin(y),u.z=t*Math.sin(p),h.push(u.x,u.y,u.z),c.x=e*Math.cos(y),c.y=e*Math.sin(y),f.subVectors(u,c).normalize(),d.push(f.x,f.y,f.z),g.push(_/s),g.push(m/n)}}for(let m=1;m<=n;m++)for(let p=1;p<=s;p++){let _=(s+1)*m+p-1,y=(s+1)*(m-1)+p-1,M=(s+1)*(m-1)+p,w=(s+1)*m+p;l.push(_,y,w),l.push(y,M,w)}this.setIndex(l),this.setAttribute("position",new We(h,3)),this.setAttribute("normal",new We(d,3)),this.setAttribute("uv",new We(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}};var ln=class i extends wt{constructor(e=new qo(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),t=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:s,closed:r};let o=e.computeFrenetFrames(t,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,l=new D,h=new ge,d=new D,g=[],c=[],u=[],f=[];m(),this.setIndex(f),this.setAttribute("position",new We(g,3)),this.setAttribute("normal",new We(c,3)),this.setAttribute("uv",new We(u,2));function m(){for(let M=0;M<t;M++)p(M);p(r===!1?t:0),y(),_()}function p(M){d=e.getPointAt(M/t,d);let w=o.normals[M],T=o.binormals[M];for(let v=0;v<=s;v++){let x=v/s*Math.PI*2,S=Math.sin(x),O=-Math.cos(x);l.x=O*w.x+S*T.x,l.y=O*w.y+S*T.y,l.z=O*w.z+S*T.z,l.normalize(),c.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,g.push(a.x,a.y,a.z)}}function _(){for(let M=1;M<=t;M++)for(let w=1;w<=s;w++){let T=(s+1)*(M-1)+(w-1),v=(s+1)*M+(w-1),x=(s+1)*M+w,S=(s+1)*(M-1)+w;f.push(T,v,S),f.push(v,x,S)}}function y(){for(let M=0;M<=t;M++)for(let w=0;w<=s;w++)h.x=M/t,h.y=w/s,u.push(h.x,h.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new kc[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};function rr(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(qf(s))s.isRenderTargetTexture?(ft("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(qf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function Wn(i){let e={};for(let t=0;t<i.length;t++){let n=rr(i[t]);for(let s in n)e[s]=n[s]}return e}function qf(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function W0(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function Eu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:zt.workingColorSpace}var or={clone:rr,merge:Wn},X0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,H0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Yt=class extends Ii{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=X0,this.fragmentShader=H0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rr(e.uniforms),this.uniformsGroups=W0(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Ce().setHex(s.value);break;case"v2":this.uniforms[n].value=new ge().fromArray(s.value);break;case"v3":this.uniforms[n].value=new D().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Jt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new St().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ct().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Lc=class extends Yt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},it=class extends Ii{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ce(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ce(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Fl,this.normalScale=new ge(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},$s=class extends it{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ge(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Ce(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ce(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ce(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(e){this._diffuseRoughness>0!=e>0&&this.version++,this._diffuseRoughness=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get reflectivity(){return Pt(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(e){this.ior=(1+.4*e)/(1-.4*e)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}get iridescenceThicknessRange(){return _i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(e){_i('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=e[0],this.iridescenceThicknessMaximum=e[1]}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.diffuseRoughness=e.diffuseRoughness,this.diffuseRoughnessMap=e.diffuseRoughnessMap,this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum,this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};var Js=class extends Ii{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ed,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},zc=class extends Ii{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ar(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function uc(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ds=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Gc=class extends Ds{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:zh,endingEnd:zh}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Gh:r=e,a=2*t-n;break;case Wh:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Gh:o=e,l=2*n-t;break;case Wh:o=1,l=n+s[1]-s[0];break;default:o=e-1,l=t}let h=(n-t)*.5,d=this.valueSize;this._weightPrev=h/(t-a),this._weightNext=h/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,d=this._offsetPrev,g=this._offsetNext,c=this._weightPrev,u=this._weightNext,f=(n-t)/(s-t),m=f*f,p=m*f,_=-c*p+2*c*m-c*f,y=(1+c)*p+(-1.5-2*c)*m+(-.5+c)*f+1,M=(-1-u)*p+(1.5+u)*m+.5*f,w=u*p-u*m;for(let T=0;T!==a;++T)r[T]=_*o[d+T]+y*o[h+T]+M*o[l+T]+w*o[g+T];return r}},Wc=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,d=(n-t)/(s-t),g=1-d;for(let c=0;c!==a;++c)r[c]=o[h+c]*g+o[l+c]*d;return r}},Xc=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Hc=class extends Ds{interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,h=l-a,d=this.inTangents,g=this.outTangents;if(!d||!g){let f=(n-t)/(s-t),m=1-f;for(let p=0;p!==a;++p)r[p]=o[h+p]*m+o[l+p]*f;return r}let c=a*2,u=e-1;for(let f=0;f!==a;++f){let m=o[h+f],p=o[l+f],_=u*c+f*2,y=g[_],M=g[_+1],w=e*c+f*2,T=d[w],v=d[w+1],x=q0(n,t,y,T,s);r[f]=Hd(x,m,M,v,p)}return r}};function Hd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Y0(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function q0(i,e,t,n,s){let r=(i-e)/(s-e);for(let o=0;o<8;o++){let a=Hd(r,e,t,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Y0(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var fi=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ar(t,this.TimeBufferType),this.values=Ar(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Ar(e.times,Array),values:Ar(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),uc(e.settings)&&(n.settings={inTangents:Ar(e.settings.inTangents,Array),outTangents:Ar(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Gc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Hc(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Po:t=this.InterpolantFactoryMethodDiscrete;break;case Tc:t=this.InterpolantFactoryMethodLinear;break;case mc:t=this.InterpolantFactoryMethodSmooth;break;case Lh:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return ft("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return Tc;case this.InterpolantFactoryMethodSmooth:return mc;case this.InterpolantFactoryMethodBezier:return Lh}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;uc(this.settings)&&(Kf(this.settings.inTangents,e),Kf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;uc(this.settings)&&(Zf(this.settings.inTangents,e),Zf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(ut("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ut("KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ut("KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){ut("KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(s!==void 0&&Km(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){ut("KeyframeTrack: Value is not a valid number.",this,a,h),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===mc,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=e[a],d=e[a+1];if(h!==d&&(a!==1||h!==e[0]))if(s)l=!0;else{let g=a*n,c=g-n,u=g+n;for(let f=0;f!==n;++f){let m=t[g+f];if(m!==t[c+f]||m!==t[u+f]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let g=a*n,c=o*n;for(let u=0;u!==n;++u)t[c+u]=t[g+u]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)t[l+h]=t[a+h];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,uc(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Kf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function Zf(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}fi.prototype.ValueTypeName="";fi.prototype.TimeBufferType=Float32Array;fi.prototype.ValueBufferType=Float32Array;fi.prototype.DefaultInterpolation=Tc;var Ps=class extends fi{constructor(e,t,n){super(e,t,n)}};Ps.prototype.ValueTypeName="bool";Ps.prototype.ValueBufferType=Array;Ps.prototype.DefaultInterpolation=Po;Ps.prototype.InterpolantFactoryMethodLinear=void 0;Ps.prototype.InterpolantFactoryMethodSmooth=void 0;var Yc=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};Yc.prototype.ValueTypeName="color";var qc=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};qc.prototype.ValueTypeName="number";var Kc=class extends Ds{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(s-t),h=e*a;for(let d=h+a;h!==d;h+=4)Zt.slerpFlat(r,0,o,h-a,o,h,l);return r}},Jo=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Kc(this.times,this.values,this.getValueSize(),e)}};Jo.prototype.ValueTypeName="quaternion";Jo.prototype.InterpolantFactoryMethodSmooth=void 0;var Os=class extends fi{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName="string";Os.prototype.ValueBufferType=Array;Os.prototype.DefaultInterpolation=Po;Os.prototype.InterpolantFactoryMethodLinear=void 0;Os.prototype.InterpolantFactoryMethodSmooth=void 0;var Zc=class extends fi{constructor(e,t,n,s){super(e,t,n,s)}};Zc.prototype.ValueTypeName="vector";var _c={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(Qf(i)||(this.files[i]=e))},get:function(i){if(this.enabled!==!1&&!Qf(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Qf(i){try{let e=i.slice(i.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}var Qc=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,g){return h.push(d,g),this},this.removeHandler=function(d){let g=h.indexOf(d);return g!==-1&&h.splice(g,2),this},this.getHandler=function(d){for(let g=0,c=h.length;g<c;g+=2){let u=h[g],f=h[g+1];if(u.global&&(u.lastIndex=0),u.test(d))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Yd=new Qc,qr=class{constructor(e){this.manager=e!==void 0?e:Yd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};qr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=new WeakMap,$c=class extends qr{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=_c.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0);else{let g=Cr.get(o);g===void 0&&(g=[],Cr.set(o,g)),g.push({onLoad:t,onError:s})}return o}let a=Ur("img");function l(){d(),t&&t(this);let g=Cr.get(this)||[];for(let c=0;c<g.length;c++){let u=g[c];u.onLoad&&u.onLoad(this)}Cr.delete(this),r.manager.itemEnd(e)}function h(g){d(),s&&s(g),_c.remove(`image:${e}`);let c=Cr.get(this)||[];for(let u=0;u<c.length;u++){let f=c[u];f.onError&&f.onError(g)}Cr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),_c.add(`image:${e}`,a),r.manager.itemStart(e),a.fetchPriority=this.priority,a.src=e,a}};var js=class extends qr{constructor(e){super(e)}load(e,t,n,s){let r=new Gn,o=new $c(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Kr=class extends On{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ce(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},er=class extends Kr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ce(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Vh=new ct,$f=new D,Jf=new D,jo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ge(512,512),this.mapType=ii,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new ge(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;$f.setFromMatrixPosition(e.matrixWorld),t.position.copy($f),Jf.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jf),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,s){Vh.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Vh,e.coordinateSystem,e.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;e.coordinateSystem===Or||e.reversedDepth?t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):t.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),t.multiply(Vh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},fc=new D,dc=new Zt,Vi=new D,ea=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(fc,dc,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,Vi.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(fc,dc,Vi),Vi.x===1&&Vi.y===1&&Vi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(fc,dc,Vi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new D,jf=new ge,ed=new ge,zn=class extends ea{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Ac*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(uh*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ac*2*Math.atan(Math.tan(uh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(bs.x,bs.y).multiplyScalar(-e/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(bs.x,bs.y).multiplyScalar(-e/bs.z)}getViewSize(e,t){return this.getViewBounds(e,jf,ed),t.subVectors(ed,jf)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(uh*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,t-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Kh=class extends jo{constructor(){super(new zn(90,1,.5,500)),this.isPointLightShadow=!0}},$n=class extends Kr{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Kh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},tr=class extends ea{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Zh=class extends jo{constructor(){super(new tr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Us=class extends Kr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new Zh}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}};var Rr=-90,Ir=1,Zr=class extends On{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new zn(Rr,Ir,e,t);s.layers=this.layers,this.add(s);let r=new zn(Rr,Ir,e,t);r.layers=this.layers,this.add(r);let o=new zn(Rr,Ir,e,t);o.layers=this.layers,this.add(o);let a=new zn(Rr,Ir,e,t);a.layers=this.layers,this.add(a);let l=new zn(Rr,Ir,e,t);l.layers=this.layers,this.add(l);let h=new zn(Rr,Ir,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,l]=t;for(let h of t)this.remove(h);if(e===gi)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Or)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,d]=this.children,g=e.getRenderTarget(),c=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(g,c,u),e.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},Jc=class extends zn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ta=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=K0.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function K0(){this._document.hidden===!1&&this.reset()}var Tu="\\[\\]\\.:\\/",Z0=new RegExp("["+Tu+"]","g"),Au="[^"+Tu+"]",Q0="[^"+Tu.replace("\\.","")+"]",$0=/((?:WC+[\/:])*)/.source.replace("WC",Au),J0=/(WCOD+)?/.source.replace("WCOD",Q0),j0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Au),eg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Au),tg=new RegExp("^"+$0+J0+j0+eg+"$"),ng=["material","materials","bones","map"],pc=["__proto__","constructor","prototype"],Qh=class{constructor(e,t,n){let s=n||nn.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},nn=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Z0,"")}static parseTrackName(e){let t=tg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){ft("PropertyBinding: No target node found for track: "+this.path+".");return}if(pc.includes(n)||pc.includes(t.objectIndex)||pc.includes(s)||pc.includes(r)){ut("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=t.objectIndex;switch(n){case"materials":if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){ut("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){ut("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let d=0;d<e.length;d++)if(e[d].name===h){h=d;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){ut("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){ut("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){ut("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(h!==void 0){if(e[h]===void 0){ut("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[h]}}let o=e[s];if(o===void 0){let h=t.nodeName;ut("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){ut("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(o[r]===void 0){ut("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};nn.Composite=Qh;nn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};nn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};nn.prototype.GetterByBindingType=[nn.prototype._getValue_direct,nn.prototype._getValue_array,nn.prototype._getValue_arrayElement,nn.prototype._getValue_toArray];nn.prototype.SetterByBindingTypeAndVersioning=[[nn.prototype._setValue_direct,nn.prototype._setValue_direct_setNeedsUpdate,nn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_array,nn.prototype._setValue_array_setNeedsUpdate,nn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_arrayElement,nn.prototype._setValue_arrayElement_setNeedsUpdate,nn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[nn.prototype._setValue_fromArray,nn.prototype._setValue_fromArray_setNeedsUpdate,nn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fw=new Float32Array(1);var $h=class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};function Cu(i,e,t,n){let s=ig(n);switch(t){case _u:return i*e;case Jr:return i*e/s.components*s.byteLength;case il:return i*e/s.components*s.byteLength;case Fs:return i*e*2/s.components*s.byteLength;case sl:return i*e*2/s.components*s.byteLength;case xu:return i*e*3/s.components*s.byteLength;case di:return i*e*4/s.components*s.byteLength;case rl:return i*e*4/s.components*s.byteLength;case sa:case ra:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case oa:case aa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case al:case ll:return Math.max(i,16)*Math.max(e,8)/4;case ol:case cl:return Math.max(i,8)*Math.max(e,8)/2;case hl:case ul:case dl:case pl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case fl:case ca:case ml:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case _l:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case xl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case yl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case El:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Tl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case Al:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Rl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Il:case Dl:case Pl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Ol:case Ul:return Math.ceil(i/4)*Math.ceil(e/4)*8;case la:case Nl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function ig(i){switch(i){case ii:case du:return{byteLength:1,components:1};case $r:case pu:case bn:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case Pi:case el:case jn:return{byteLength:4,components:1};case mu:case gu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?ft("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function pp(){let i=null,e=!1,t=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),t(r,o)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function lg(i){let e=new WeakMap;function t(l,h){let d=l.array,g=l.usage,c=d.byteLength,u=i.createBuffer();i.bindBuffer(h,u),i.bufferData(h,d,g),l.onUploadCallback();let f;if(d instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=i.HALF_FLOAT;else if(d instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=i.SHORT;else if(d instanceof Uint32Array)f=i.UNSIGNED_INT;else if(d instanceof Int32Array)f=i.INT;else if(d instanceof Int8Array)f=i.BYTE;else if(d instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:c}}function n(l,h,d){let g=h.array,c=h.updateRanges;if(i.bindBuffer(d,l),c.length===0)i.bufferSubData(d,0,g);else{c.sort(s);let u=0;for(let f=1;f<c.length;f++){let m=c[u],p=c[f];p.start<=m.start+m.count+1?m.count=Math.max(m.count,p.start+p.count-m.start):(++u,c[u]=p)}c.length=u+1;for(let f=0,m=c.length;f<m;f++){let p=c[f];i.bufferSubData(d,p.start*g.BYTES_PER_ELEMENT,g,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=e.get(l);h&&(i.deleteBuffer(h.buffer),e.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=e.get(l);if(d===void 0)e.set(l,t(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,h),d.version=l.version}}return{get:r,remove:o,update:a}}var hg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ug=`#ifdef USE_ALPHAHASH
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
#endif`,fg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gg=`#ifdef USE_AOMAP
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
#endif`,_g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xg=`#ifdef USE_BATCHING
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
#endif`,yg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,wg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Sg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ag=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ig=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Pg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,Ug=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Vg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hg=`#ifdef USE_ENVMAP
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
#endif`,Yg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Qg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,t_=`#ifdef USE_ANISOTROPY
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
#endif`,n_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o_=`PhysicalMaterial material;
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
#endif`,a_=`uniform sampler2D dfgLUT;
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
}`,c_=`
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
#endif`,l_=`#if defined( RE_IndirectDiffuse )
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
#endif`,h_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,__=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,x_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,y_=`#if defined( USE_POINTS_UV )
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
#endif`,v_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,w_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S_=`#if defined( USE_MORPHCOLORS )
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
#endif`,b_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`#ifdef USE_MORPHTARGETS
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
#endif`,T_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,A_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,C_=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,R_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,D_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,P_=`#ifdef USE_NORMALMAP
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
#endif`,O_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,U_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,N_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,B_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,F_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k_=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,V_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,L_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,G_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,W_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,X_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,H_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Y_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,q_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,K_=`float getShadowMask() {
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
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Q_=`#ifdef USE_SKINNING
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
#endif`,$_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,J_=`#ifdef USE_SKINNING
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
#endif`,j_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ix=`#ifdef USE_TRANSMISSION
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
#endif`,sx=`#ifdef USE_TRANSMISSION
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
#endif`,rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ox=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ax=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hx=`uniform sampler2D t2D;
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
}`,ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fx=`uniform float backgroundBlurriness;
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
}`,dx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,px=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mx=`#include <common>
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
}`,gx=`#if DEPTH_PACKING == 3200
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
}`,_x=`#define DISTANCE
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
}`,xx=`#define DISTANCE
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
}`,yx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wx=`uniform float scale;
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
}`,Mx=`uniform vec3 diffuse;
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
}`,Sx=`#include <common>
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
}`,bx=`uniform vec3 diffuse;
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
}`,Ex=`#define LAMBERT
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
}`,Tx=`#define LAMBERT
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
}`,Ax=`#define MATCAP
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
}`,Cx=`#define MATCAP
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
}`,Rx=`#define NORMAL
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
}`,Ix=`#define NORMAL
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
}`,Dx=`#define PHONG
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
}`,Px=`#define PHONG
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
}`,Ox=`#define STANDARD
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
}`,Ux=`#define STANDARD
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
}`,Nx=`#define TOON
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
}`,Bx=`#define TOON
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
}`,Fx=`uniform float size;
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
}`,kx=`uniform vec3 diffuse;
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
}`,Vx=`#include <common>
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
}`,Lx=`uniform vec3 color;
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
}`,zx=`uniform float rotation;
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
}`,Gx=`uniform vec3 diffuse;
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
}`,Tt={alphahash_fragment:hg,alphahash_pars_fragment:ug,alphamap_fragment:fg,alphamap_pars_fragment:dg,alphatest_fragment:pg,alphatest_pars_fragment:mg,aomap_fragment:gg,aomap_pars_fragment:_g,batching_pars_vertex:xg,batching_vertex:yg,begin_vertex:vg,beginnormal_vertex:wg,bsdfs:Mg,iridescence_fragment:Sg,bumpmap_pars_fragment:bg,clipping_planes_fragment:Eg,clipping_planes_pars_fragment:Tg,clipping_planes_pars_vertex:Ag,clipping_planes_vertex:Cg,color_fragment:Rg,color_pars_fragment:Ig,color_pars_vertex:Dg,color_vertex:Pg,common:Og,defaultnormal_vertex:Ug,displacementmap_pars_vertex:Ng,displacementmap_vertex:Bg,emissivemap_fragment:Fg,emissivemap_pars_fragment:kg,colorspace_fragment:Vg,colorspace_pars_fragment:Lg,envmap_fragment:zg,envmap_common_pars_fragment:Gg,envmap_pars_fragment:Wg,envmap_pars_vertex:Xg,envmap_physical_pars_fragment:t_,envmap_vertex:Hg,fog_vertex:Yg,fog_pars_vertex:qg,fog_fragment:Kg,fog_pars_fragment:Zg,gradientmap_pars_fragment:Qg,lightmap_pars_fragment:$g,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:jg,lights_pars_begin:e_,lights_toon_fragment:n_,lights_toon_pars_fragment:i_,lights_phong_fragment:s_,lights_phong_pars_fragment:r_,lights_physical_fragment:o_,lights_physical_pars_fragment:a_,lights_fragment_begin:c_,lights_fragment_maps:l_,lights_fragment_end:h_,lightprobes_pars_fragment:u_,logdepthbuf_fragment:f_,logdepthbuf_pars_fragment:d_,logdepthbuf_pars_vertex:p_,logdepthbuf_vertex:m_,map_fragment:g_,map_pars_fragment:__,map_particle_fragment:x_,map_particle_pars_fragment:y_,metalnessmap_fragment:v_,metalnessmap_pars_fragment:w_,morphinstance_vertex:M_,morphcolor_vertex:S_,morphnormal_vertex:b_,morphtarget_pars_vertex:E_,morphtarget_vertex:T_,normal_fragment_begin:A_,normal_fragment_maps:C_,normal_pars_fragment:R_,normal_pars_vertex:I_,normal_vertex:D_,normalmap_pars_fragment:P_,clearcoat_normal_fragment_begin:O_,clearcoat_normal_fragment_maps:U_,clearcoat_pars_fragment:N_,iridescence_pars_fragment:B_,opaque_fragment:F_,packing:k_,premultiplied_alpha_fragment:V_,project_vertex:L_,dithering_fragment:z_,dithering_pars_fragment:G_,roughnessmap_fragment:W_,roughnessmap_pars_fragment:X_,shadowmap_pars_fragment:H_,shadowmap_pars_vertex:Y_,shadowmap_vertex:q_,shadowmask_pars_fragment:K_,skinbase_vertex:Z_,skinning_pars_vertex:Q_,skinning_vertex:$_,skinnormal_vertex:J_,specularmap_fragment:j_,specularmap_pars_fragment:ex,tonemapping_fragment:tx,tonemapping_pars_fragment:nx,transmission_fragment:ix,transmission_pars_fragment:sx,uv_pars_fragment:rx,uv_pars_vertex:ox,uv_vertex:ax,worldpos_vertex:cx,background_vert:lx,background_frag:hx,backgroundCube_vert:ux,backgroundCube_frag:fx,cube_vert:dx,cube_frag:px,depth_vert:mx,depth_frag:gx,distance_vert:_x,distance_frag:xx,equirect_vert:yx,equirect_frag:vx,linedashed_vert:wx,linedashed_frag:Mx,meshbasic_vert:Sx,meshbasic_frag:bx,meshlambert_vert:Ex,meshlambert_frag:Tx,meshmatcap_vert:Ax,meshmatcap_frag:Cx,meshnormal_vert:Rx,meshnormal_frag:Ix,meshphong_vert:Dx,meshphong_frag:Px,meshphysical_vert:Ox,meshphysical_frag:Ux,meshtoon_vert:Nx,meshtoon_frag:Bx,points_vert:Fx,points_frag:kx,shadow_vert:Vx,shadow_frag:Lx,sprite_vert:zx,sprite_frag:Gx},fa=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Lo(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new cn(5,5,5),r=new Yt({name:"CubemapFromEquirect",uniforms:rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Nn,blending:ds});r.uniforms.tEquirect.value=t;let o=new Fe(s,r),a=t.minFilter;return t.minFilter===ms&&(t.minFilter=Pn),new Zr(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},Gl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Fe(new cn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===ps||e.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=qd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let o=e.width>>t;e.viewport.set(0,0,o,o),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=qd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Wl(i,e,t){return new fa(i,{minFilter:ms,generateMipmaps:e,type:bn,colorSpace:qs,depthBuffer:t})}function to(i,e,t){return new Yt({name:i,uniforms:e,vertexShader:Tt.cube_vert,fragmentShader:t,side:Nn,blending:ds,depthTest:!1,depthWrite:!1})}function qd(i){return to(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Kd(i){return to(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Wx=256,Zd=256,Xx=512,Du=class{constructor(e){this._cubeMapGenerator=new Gl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(kl(6/r),16),Wx),a=Math.min(2*o,Zd),l=2/a,h=2/o,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Wl(o,!1,!1),n.texture.minFilter=Pn);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Hx());let c=this._blurMaterial.uniforms;return c.envMap.value=g.texture,c.falloff.value=-.5/(d*d),c.level.value=Math.log2(g.width/a),c.sourceSize.value=a,c.radius.value=o>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ps||e.mapping===Bs?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(kl(s),Zd),Xx);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Wl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Hx(){return to("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ge={common:{diffuse:{value:new Ce(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new St}},envmap:{envMap:{value:null},envMapRotation:{value:new St},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new St}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new St}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new St},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new St},normalScale:{value:new ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new St},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new St}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new St}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new St}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ce(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Ce(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0},uvTransform:{value:new St}},sprite:{diffuse:{value:new Ce(16777215)},opacity:{value:1},center:{value:new ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new St},alphaMap:{value:null},alphaMapTransform:{value:new St},alphaTest:{value:0}}},Zi={basic:{uniforms:Wn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.fog]),vertexShader:Tt.meshbasic_vert,fragmentShader:Tt.meshbasic_frag},lambert:{uniforms:Wn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ce(0)},envMapIntensity:{value:1}}]),vertexShader:Tt.meshlambert_vert,fragmentShader:Tt.meshlambert_frag},phong:{uniforms:Wn([Ge.common,Ge.specularmap,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,Ge.lights,{emissive:{value:new Ce(0)},specular:{value:new Ce(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphong_vert,fragmentShader:Tt.meshphong_frag},standard:{uniforms:Wn([Ge.common,Ge.envmap,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.roughnessmap,Ge.metalnessmap,Ge.fog,Ge.lights,{emissive:{value:new Ce(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag},toon:{uniforms:Wn([Ge.common,Ge.aomap,Ge.lightmap,Ge.emissivemap,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.gradientmap,Ge.fog,Ge.lights,{emissive:{value:new Ce(0)}}]),vertexShader:Tt.meshtoon_vert,fragmentShader:Tt.meshtoon_frag},matcap:{uniforms:Wn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,Ge.fog,{matcap:{value:null}}]),vertexShader:Tt.meshmatcap_vert,fragmentShader:Tt.meshmatcap_frag},points:{uniforms:Wn([Ge.points,Ge.fog]),vertexShader:Tt.points_vert,fragmentShader:Tt.points_frag},dashed:{uniforms:Wn([Ge.common,Ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Tt.linedashed_vert,fragmentShader:Tt.linedashed_frag},depth:{uniforms:Wn([Ge.common,Ge.displacementmap]),vertexShader:Tt.depth_vert,fragmentShader:Tt.depth_frag},normal:{uniforms:Wn([Ge.common,Ge.bumpmap,Ge.normalmap,Ge.displacementmap,{opacity:{value:1}}]),vertexShader:Tt.meshnormal_vert,fragmentShader:Tt.meshnormal_frag},sprite:{uniforms:Wn([Ge.sprite,Ge.fog]),vertexShader:Tt.sprite_vert,fragmentShader:Tt.sprite_frag},background:{uniforms:{uvTransform:{value:new St},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Tt.background_vert,fragmentShader:Tt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new St}},vertexShader:Tt.backgroundCube_vert,fragmentShader:Tt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Tt.cube_vert,fragmentShader:Tt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Tt.equirect_vert,fragmentShader:Tt.equirect_frag},distance:{uniforms:Wn([Ge.common,Ge.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Tt.distance_vert,fragmentShader:Tt.distance_frag},shadow:{uniforms:Wn([Ge.lights,Ge.fog,{color:{value:new Ce(0)},opacity:{value:1}}]),vertexShader:Tt.shadow_vert,fragmentShader:Tt.shadow_frag}};Zi.physical={uniforms:Wn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new St},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new St},clearcoatNormalScale:{value:new ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new St},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new St},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new St},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new St},sheen:{value:0},sheenColor:{value:new Ce(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new St},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new St},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new St},transmissionSamplerSize:{value:new ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new St},attenuationDistance:{value:0},attenuationColor:{value:new Ce(0)},specularColor:{value:new Ce(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new St},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new St},anisotropyVector:{value:new ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new St}}]),vertexShader:Tt.meshphysical_vert,fragmentShader:Tt.meshphysical_frag};var Ll={r:0,b:0,g:0},Yx=new ct,mp=new St;mp.set(-1,0,0,0,1,0,0,0,1);function qx(i,e,t,n,s,r){let o=new Ce(0),a=s===!0?0:1,l,h,d=null,g=0,c=null,u=new WeakMap,f=null;function m(T){let v=T.isScene===!0?T.background:null;if(v&&v.isTexture){let x=v.mapping;(x===ps||x===Bs||x===na||x===ia)&&T.backgroundBlurriness>0&&v.isPMREMTexture===!1?v=p(T):v=e.get(v)}return v}function p(T){let v=T.background,x=u.get(T);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(T,x));let S=T.backgroundBlurriness;if(x.texture!==v||x.version!==v.pmremVersion||x.blurriness!==S){let O=v.image;if(!(O&&(v.isCubeTexture===!0?O.length===6&&O.includes(void 0)===!1:O.height>0)))return null;f===null&&(f=new Du(i)),x.renderTarget=f.fromTexture(v,S,x.renderTarget),x.texture!==v&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),v.addEventListener("dispose",x.onTextureDispose),x.texture=v),x.version=v.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function _(T){let v=!1,x=m(T);x===null?M(o,a):x&&x.isColor&&(M(x,1),v=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||v)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(T,v){let x=m(v);x&&x.isCubeTexture?(h===void 0&&(h=new Fe(new cn(1,1,1),new Yt({name:"BackgroundCubeMaterial",uniforms:rr(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,O,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Yx.makeRotationFromEuler(v.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(mp),h.material.toneMapped=zt.getTransfer(x.colorSpace)!==qt,(d!==x||g!==x.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,g=x.version,c=i.toneMapping),h.layers.enableAll(),T.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Fe(new Ot(2,2),new Yt({name:"BackgroundMaterial",uniforms:rr(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Yi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=zt.getTransfer(x.colorSpace)!==qt,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||g!==x.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,g=x.version,c=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function M(T,v){T.getRGB(Ll,Eu(i)),t.buffers.color.setClear(Ll.r,Ll.g,Ll.b,v,r)}function w(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(T,v=1){o.set(T),a=v,M(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(T){a=T,M(o,a)},render:_,addToRenderList:y,dispose:w}}function Kx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function a(N,V,U,H,Z){let he=!1,W=g(N,H,U,V);r!==W&&(r=W,h(r.object)),he=u(N,H,U,Z),he&&f(N,H,U,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(he||o)&&(o=!1,w(N,V,U,H),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function h(N){return i.bindVertexArray(N)}function d(N){return i.deleteVertexArray(N)}function g(N,V,U,H){let Z=H.wireframe===!0,he=n[V.id];he===void 0&&(he={},n[V.id]=he);let W=N.isInstancedMesh===!0?N.id:0,j=he[W];j===void 0&&(j={},he[W]=j);let k=j[U.id];k===void 0&&(k={},j[U.id]=k);let Y=k[Z];return Y===void 0&&(Y=c(l()),k[Z]=Y),Y}function c(N){let V=[],U=[],H=[];for(let Z=0;Z<t;Z++)V[Z]=0,U[Z]=0,H[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:U,attributeDivisors:H,object:N,attributes:{},index:null}}function u(N,V,U,H){let Z=r.attributes,he=V.attributes,W=0,j=U.getAttributes();for(let k in j)if(j[k].location>=0){let fe=Z[k],de=he[k];if(de===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(de=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(de=N.instanceColor)),fe===void 0||fe.attribute!==de||de&&fe.data!==de.data)return!0;W++}return r.attributesNum!==W||r.index!==H}function f(N,V,U,H){let Z={},he=V.attributes,W=0,j=U.getAttributes();for(let k in j)if(j[k].location>=0){let fe=he[k];fe===void 0&&(k==="instanceMatrix"&&N.instanceMatrix&&(fe=N.instanceMatrix),k==="instanceColor"&&N.instanceColor&&(fe=N.instanceColor));let de={};de.attribute=fe,fe&&fe.data&&(de.data=fe.data),Z[k]=de,W++}r.attributes=Z,r.attributesNum=W,r.index=H}function m(){let N=r.newAttributes;for(let V=0,U=N.length;V<U;V++)N[V]=0}function p(N){_(N,0)}function _(N,V){let U=r.newAttributes,H=r.enabledAttributes,Z=r.attributeDivisors;U[N]=1,H[N]===0&&(i.enableVertexAttribArray(N),H[N]=1),Z[N]!==V&&(i.vertexAttribDivisor(N,V),Z[N]=V)}function y(){let N=r.newAttributes,V=r.enabledAttributes;for(let U=0,H=V.length;U<H;U++)V[U]!==N[U]&&(i.disableVertexAttribArray(U),V[U]=0)}function M(N,V,U,H,Z,he,W){W===!0?i.vertexAttribIPointer(N,V,U,Z,he):i.vertexAttribPointer(N,V,U,H,Z,he)}function w(N,V,U,H){m();let Z=H.attributes,he=U.getAttributes(),W=V.defaultAttributeValues;for(let j in he){let k=he[j];if(k.location>=0){let Y=Z[j];if(Y===void 0&&(j==="instanceMatrix"&&N.instanceMatrix&&(Y=N.instanceMatrix),j==="instanceColor"&&N.instanceColor&&(Y=N.instanceColor)),Y!==void 0){let fe=Y.normalized,de=Y.itemSize,Se=e.get(Y);if(Se===void 0)continue;let te=Se.buffer,ve=Se.type,Ee=Se.bytesPerElement,Xe=ve===i.INT||ve===i.UNSIGNED_INT||Y.gpuType===el;if(Y.isInterleavedBufferAttribute){let Pe=Y.data,Ye=Pe.isInterleavedBuffer===!0?Pe.stride:Pe.itemSize,Ae=Y.offset;if(Pe.isInstancedInterleavedBuffer||Pe.isInstancedBufferAttribute){for(let Ve=0;Ve<k.locationSize;Ve++)_(k.location+Ve,Pe.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Pe.meshPerAttribute*Pe.count)}else for(let Ve=0;Ve<k.locationSize;Ve++)p(k.location+Ve);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Ve=0;Ve<k.locationSize;Ve++)M(k.location+Ve,de/k.locationSize,ve,fe,Ye*Ee,(Ae+de/k.locationSize*Ve)*Ee,Xe)}else{if(Y.isInstancedBufferAttribute){for(let Pe=0;Pe<k.locationSize;Pe++)_(k.location+Pe,Y.meshPerAttribute);N.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let Pe=0;Pe<k.locationSize;Pe++)p(k.location+Pe);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Pe=0;Pe<k.locationSize;Pe++)M(k.location+Pe,de/k.locationSize,ve,fe,de*Ee,de/k.locationSize*Pe*Ee,Xe)}}else if(W!==void 0){let fe=W[j];if(fe!==void 0)switch(fe.length){case 2:i.vertexAttrib2fv(k.location,fe);break;case 3:i.vertexAttrib3fv(k.location,fe);break;case 4:i.vertexAttrib4fv(k.location,fe);break;default:i.vertexAttrib1fv(k.location,fe)}}}}y()}function T(){O();for(let N in n){let V=n[N];for(let U in V){let H=V[U];for(let Z in H){let he=H[Z];for(let W in he)d(he[W].object),delete he[W];delete H[Z]}}delete n[N]}}function v(N){if(n[N.id]===void 0)return;let V=n[N.id];for(let U in V){let H=V[U];for(let Z in H){let he=H[Z];for(let W in he)d(he[W].object),delete he[W];delete H[Z]}}delete n[N.id]}function x(N){for(let V in n){let U=n[V];for(let H in U){let Z=U[H];if(Z[N.id]===void 0)continue;let he=Z[N.id];for(let W in he)d(he[W].object),delete he[W];delete Z[N.id]}}}function S(N){for(let V in n){let U=n[V],H=N.isInstancedMesh===!0?N.id:0,Z=U[H];if(Z!==void 0){for(let he in Z){let W=Z[he];for(let j in W)d(W[j].object),delete W[j];delete Z[he]}delete U[H],Object.keys(U).length===0&&delete n[V]}}}function O(){C(),o=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:O,resetDefaultState:C,dispose:T,releaseStatesOfGeometry:v,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:m,enableAttribute:p,disableUnusedAttributes:y}}function Zx(i,e,t){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),t.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),t.update(h,n,d))}function a(l,h,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let c=0;for(let u=0;u<d;u++)c+=h[u];t.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function Qx(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let x=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==di&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===bn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==ii&&x!==jn&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp",d=l(h);d!==h&&(ft("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),c=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&ft("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&ft("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),T=i.getParameter(i.MAX_SAMPLES),v=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:g,maxTextures:u,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:w,maxSamples:T,samples:v}}function $x(i){let e=this,t=null,n=0,s=!1,r=!1,o=new Ri,a=new St,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,c){let u=g.length!==0||c||n!==0||s;return s=c,n=g.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,c){t=d(g,c,0)},this.setState=function(g,c,u){let f=g.clippingPlanes,m=g.clipIntersection,p=g.clipShadows,_=i.get(g);if(!s||f===null||f.length===0||r&&!p)r?d(null):h();else{let y=r?0:n,M=y*4,w=_.clippingState||null;l.value=w,w=d(f,c,M,u);for(let T=0;T!==M;++T)w[T]=t[T];_.clippingState=w,this.numIntersection=m?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(g,c,u,f){let m=g!==null?g.length:0,p=null;if(m!==0){if(p=l.value,f!==!0||p===null){let _=u+m*4,y=c.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<_)&&(p=new Float32Array(_));for(let M=0,w=u;M!==m;++M,w+=4)o.copy(g[M]).applyMatrix4(y,a),o.normal.toArray(p,w),p[w+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=m,e.numIntersection=0,p}}var Qd=256,Jx=3,jx=20,gp=256,_p=16,e1=3,t1=new D,n1=new Ce,eo=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Gl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:o=256,position:a=t1}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),d=this._getSourceTarget(!0);t>0&&(d.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,c=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,m=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,m===null&&(e.background=l.getClearColor(n1));let p=new Zr(n,s,d);return p.position.copy(a),p.update(l,e),l.autoClear=g,l.autoClearColor=c,l.autoClearDepth=u,l.autoClearStencil=f,e.background=m,t>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,t)),this._applyPMREM(h),h}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Qd,kl(e))}_fromTexture(e,t){e.mapping===ps||e.mapping===Bs?this._setSize(e.image.length===0?Qd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Wl(e,!1,!1),n=Math.log2(e)-Jx;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Wl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=i1(),this._integrationMaterial=s1());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/_p);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-e1)r.roughness.value=a,this._cubeMapGenerator.render(e,o,this._integrationMaterial);else{let l=a>0?Math.log2(t)+.5*Math.log2(6/(gp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(e,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=r1());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function i1(){return to("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gp}u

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
	`)}function s1(){return to("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_p}},`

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
	`)}function r1(){return to("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${jx}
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
	`)}function o1(i){let e=new WeakMap,t=new WeakMap,n=null;function s(c,u=!1){return c==null?null:u?o(c):r(c)}function r(c){if(c&&c.isTexture){let u=c.mapping;if(u===na||u===ia)if(e.has(c)){let f=e.get(c).texture;return a(f,c.mapping)}else{let f=c.image;if(f&&f.height>0){let m=new fa(f.height);return m.fromEquirectangularTexture(i,c),e.set(c,m),c.addEventListener("dispose",h),a(m.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,f=u===na||u===ia,m=u===ps||u===Bs;if(f||m){let p=t.get(c),_=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==_)return n===null&&(n=new eo(i)),p=f?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),p.texture;if(p!==void 0)return p.texture;{let y=c.image;return f&&y&&y.height>0||m&&y&&l(y)?(n===null&&(n=new eo(i)),p=f?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,t.set(c,p),c.addEventListener("dispose",d),p.texture):null}}}return c}function a(c,u){return u===na?c.mapping=ps:u===ia&&(c.mapping=Bs),c}function l(c){let u=0,f=6;for(let m=0;m<f;m++)c[m]!==void 0&&u++;return u===f}function h(c){let u=c.target;u.removeEventListener("dispose",h);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function d(c){let u=c.target;u.removeEventListener("dispose",d);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function a1(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&_i("WebGLRenderer: "+n+" extension not supported."),s}}}function c1(i,e,t,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&e.remove(f.index);for(let p in f.attributes)e.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let m=r.get(f);m&&(e.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function h(f,m){return s[m.id]!==void 0||(m.addEventListener("dispose",a),s[m.id]=new WeakRef(m),o.register(m,m.id,m),t.memory.geometries++),m}function d(f){let m=f.attributes;for(let p in m)e.update(m[p],i.ARRAY_BUFFER)}function g(f){let m=f.index,p=f.attributes.position,_=0;if(p===void 0)return;let y=m!==null?m.count:p.count-1,M=p.count>=65535?Lr:Vr,w=new M(Math.ceil(y/3)*6,1),T=w.array;if(m!==null){let x=m.array;_=m.version;for(let S=0,O=0;S<y;S+=3){let C=x[S+0],N=x[S+1],V=x[S+2];T[O++]=C,T[O++]=N,T[O++]=N,T[O++]=V,T[O++]=V,T[O++]=C}}else{_=p.version;for(let x=0,S=0;x<y;x+=3){let O=x+0,C=x+1,N=x+2;T[S++]=O,T[S++]=C,T[S++]=C,T[S++]=N,T[S++]=N,T[S++]=O}}w.version=_;let v=r.get(f);v&&e.remove(v),r.set(f,w)}function c(f){let m=r.get(f);if(m){let p=f.index;p!==null&&m.version<p.version&&g(f)}else g(f);return r.get(f)}function u(){for(let f in s){let m=s[f].deref();m!==void 0&&l(m)}}return{get:h,update:d,getWireframeAttribute:c,dispose:u}}function l1(i,e,t){let n;function s(g){n=g}let r,o;function a(g){r=g.type,o=g.bytesPerElement}function l(g,c){i.drawElements(n,c,r,g*o),t.update(c,n,1)}function h(g,c,u){u!==0&&(i.drawElementsInstanced(n,c,r,g*o,u),t.update(c,n,u))}function d(g,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,g,0,u);let m=0;for(let p=0;p<u;p++)m+=c[p];t.update(m,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=d}function h1(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:ut("WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function u1(i,e,t){let n=new WeakMap,s=new Jt;function r(o,a,l){let h=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,g=d!==void 0?d.length:0,c=n.get(a);if(c===void 0||c.count!==g){let O=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",O)};c!==void 0&&c.texture.dispose();let u=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],M=0;u===!0&&(M=1),f===!0&&(M=2),m===!0&&(M=3);let w=a.attributes.position.count*M,T=1;w>e.maxTextureSize&&(T=Math.ceil(w/e.maxTextureSize),w=e.maxTextureSize);let v=new Float32Array(w*T*4*g),x=new No(v,w,T,g);x.type=jn,x.needsUpdate=!0;let S=M*4;for(let C=0;C<g;C++){let N=p[C],V=_[C],U=y[C],H=w*T*4*C;for(let Z=0;Z<N.count;Z++){let he=Z*S;u===!0&&(s.fromBufferAttribute(N,Z),v[H+he+0]=s.x,v[H+he+1]=s.y,v[H+he+2]=s.z,v[H+he+3]=0),f===!0&&(s.fromBufferAttribute(V,Z),v[H+he+4]=s.x,v[H+he+5]=s.y,v[H+he+6]=s.z,v[H+he+7]=0),m===!0&&(s.fromBufferAttribute(U,Z),v[H+he+8]=s.x,v[H+he+9]=s.y,v[H+he+10]=s.z,v[H+he+11]=U.itemSize===4?s.w:1)}}c={count:g,texture:x,size:new ge(w,T)},n.set(a,c),a.addEventListener("dispose",O)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let u=0;for(let m=0;m<h.length;m++)u+=h[m];let f=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function f1(i,e,t,n,s){let r=new WeakMap;function o(h){let d=s.render.frame,g=h.geometry,c=e.get(h,g);if(r.get(c)!==d&&(e.update(c),r.set(c,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==d&&(t.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let u=h.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return c}function a(){r=new WeakMap}function l(h){let d=h.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:o,dispose:a}}var d1={[su]:"LINEAR_TONE_MAPPING",[ru]:"REINHARD_TONE_MAPPING",[ou]:"CINEON_TONE_MAPPING",[au]:"ACES_FILMIC_TONE_MAPPING",[lu]:"AGX_TONE_MAPPING",[hu]:"NEUTRAL_TONE_MAPPING",[cu]:"CUSTOM_TONE_MAPPING"};function p1(i,e,t,n,s,r){let o=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,d=new wt;d.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new We([0,2,0,0,2,0],2));let g=new Lc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Fe(d,g),u=new tr(-1,1,1,-1,0,1),f=null,m=null,p=!1,_,y=null,M=[],w=!1,T=performance.now();this.setSize=function(v,x){o.setSize(v,x),a!==null&&a.setSize(v,x),l!==null&&l.setSize(v,x);for(let S=0;S<M.length;S++){let O=M[S];O.setSize&&O.setSize(v,x)}},this.setEffects=function(v){M=v,w=M.length>0&&M[0].isRenderPass===!0;let x=o.width,S=o.height;M.length>0&&a===null&&(a=new _n(x,S,{type:bn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(x,S,{type:bn,depthBuffer:!1,stencilBuffer:!1}));let O=s===!0&&M.some(C=>C.needsDepthTexture===!0);O!==(o.depthTexture!==null)&&(O===!0&&h===null&&(h=new us(x,S),r===!0&&(h.format=qi,h.type=sr)),o.dispose(),o.depthTexture=O?h:null,o.resolveDepthBuffer=O,o.storeMultisampledDepthBuffer=O);for(let C=0;C<M.length;C++){let N=M[C];N.setSize&&N.setSize(x,S),O&&N.needsDepthTexture===!0&&N.setDepthTexture&&N.setDepthTexture(h)}},this.begin=function(v,x){if(p||v.toneMapping===vi&&M.length===0)return!1;if(y=x,x!==null){let S=x.width,O=x.height;(o.width!==S||o.height!==O)&&this.setSize(S,O)}return w===!1&&v.setRenderTarget(o),_=v.toneMapping,v.toneMapping=vi,!0},this.hasRenderPass=function(){return w},this.end=function(v){v.toneMapping=_,p=!0;let x=performance.now(),S=(x-T)/1e3;T=x;let O=o,C=a;for(let N=0;N<M.length;N++){let V=M[N];V.enabled!==!1&&(V.render(v,C,O,S),V.needsSwap!==!1&&(O=C,C=C===a?l:a))}if(f!==v.outputColorSpace||m!==v.toneMapping){f=v.outputColorSpace,m=v.toneMapping,g.defines={},zt.getTransfer(f)===qt&&(g.defines.SRGB_TRANSFER="");let N=d1[m];N&&(g.defines[N]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=O.texture,v.setRenderTarget(y),v.render(c,u),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),d.dispose(),g.dispose()}}var xp=new Gn,yp=new us(1,1),vp=new Go(1),wp=new No,Mp=new Ic,Sp=new Lo,$d=[],Jd=[],jd=new Float32Array(16),ep=new Float32Array(9),tp=new Float32Array(4);function no(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=$d[s];if(r===void 0&&(r=new Float32Array(s),$d[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function En(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function Tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Hl(i,e){let t=Jd[e];t===void 0&&(t=new Int32Array(e),Jd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function m1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function g1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2fv(this.addr,e),Tn(t,e)}}function _1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(En(t,e))return;i.uniform3fv(this.addr,e),Tn(t,e)}}function x1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4fv(this.addr,e),Tn(t,e)}}function y1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,n))return;tp.set(n),i.uniformMatrix2fv(this.addr,!1,tp),Tn(t,n)}}function v1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,n))return;ep.set(n),i.uniformMatrix3fv(this.addr,!1,ep),Tn(t,n)}}function w1(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(En(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),Tn(t,e)}else{if(En(t,n))return;jd.set(n),i.uniformMatrix4fv(this.addr,!1,jd),Tn(t,n)}}function M1(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function S1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2iv(this.addr,e),Tn(t,e)}}function b1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3iv(this.addr,e),Tn(t,e)}}function E1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4iv(this.addr,e),Tn(t,e)}}function T1(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function A1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(En(t,e))return;i.uniform2uiv(this.addr,e),Tn(t,e)}}function C1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(En(t,e))return;i.uniform3uiv(this.addr,e),Tn(t,e)}}function R1(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(En(t,e))return;i.uniform4uiv(this.addr,e),Tn(t,e)}}function Yl(i){return i.version===0&&(i.compareFunction=wu,i.needsUpdate=!0),i}function I1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=Yl(yp):r=xp,t.setTexture2D(e||r,s)}function D1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Mp,s)}function P1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Yl(vp):r=Sp,t.setTextureCube(e||r,s)}function O1(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wp,s)}function U1(i){switch(i){case 5126:return m1;case 35664:return g1;case 35665:return _1;case 35666:return x1;case 35674:return y1;case 35675:return v1;case 35676:return w1;case 5124:case 35670:return M1;case 35667:case 35671:return S1;case 35668:case 35672:return b1;case 35669:case 35673:return E1;case 5125:return T1;case 36294:return A1;case 36295:return C1;case 36296:return R1;case 35678:case 36198:case 36298:case 36306:case 35682:return I1;case 35679:case 36299:case 36307:return D1;case 35680:case 36300:case 36308:case 36293:return P1;case 36289:case 36303:case 36311:case 36292:return O1}}function N1(i,e){i.uniform1fv(this.addr,e)}function B1(i,e){let t=no(e,this.size,2);i.uniform2fv(this.addr,t)}function F1(i,e){let t=no(e,this.size,3);i.uniform3fv(this.addr,t)}function k1(i,e){let t=no(e,this.size,4);i.uniform4fv(this.addr,t)}function V1(i,e){let t=no(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function L1(i,e){let t=no(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function z1(i,e){let t=no(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function G1(i,e){i.uniform1iv(this.addr,e)}function W1(i,e){i.uniform2iv(this.addr,e)}function X1(i,e){i.uniform3iv(this.addr,e)}function H1(i,e){i.uniform4iv(this.addr,e)}function Y1(i,e){i.uniform1uiv(this.addr,e)}function q1(i,e){i.uniform2uiv(this.addr,e)}function K1(i,e){i.uniform3uiv(this.addr,e)}function Z1(i,e){i.uniform4uiv(this.addr,e)}function Q1(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=Yl(yp):o=xp;for(let a=0;a!==s;++a)t.setTexture2D(e[a]||o,r[a])}function $1(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Mp,r[o])}function J1(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=Yl(vp):o=Sp;for(let a=0;a!==s;++a)t.setTextureCube(e[a]||o,r[a])}function j1(i,e,t){let n=this.cache,s=e.length,r=Hl(t,s);En(n,r)||(i.uniform1iv(this.addr,r),Tn(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wp,r[o])}function ey(i){switch(i){case 5126:return N1;case 35664:return B1;case 35665:return F1;case 35666:return k1;case 35674:return V1;case 35675:return L1;case 35676:return z1;case 5124:case 35670:return G1;case 35667:case 35671:return W1;case 35668:case 35672:return X1;case 35669:case 35673:return H1;case 5125:return Y1;case 36294:return q1;case 36295:return K1;case 36296:return Z1;case 35678:case 36198:case 36298:case 36306:case 35682:return Q1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return J1;case 36289:case 36303:case 36311:case 36292:return j1}}var Pu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=U1(t.type)}},Ou=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ey(t.type)}},Uu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},Ru=/(\w+)(\])?(\[|\.)?/g;function np(i,e){i.seq.push(e),i.map[e.id]=e}function ty(i,e,t){let n=i.name,s=n.length;for(Ru.lastIndex=0;;){let r=Ru.exec(n),o=Ru.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){np(t,h===void 0?new Pu(a,i,e):new Ou(a,i,e));break}else{let g=t.map[a];g===void 0&&(g=new Uu(a),np(t,g)),t=g}}}var jr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=e.getActiveUniform(t,o),l=e.getUniformLocation(t,a.name);ty(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===e.SAMPLER_2D_SHADOW||o.type===e.SAMPLER_CUBE_SHADOW||o.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function ip(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var ny=37297,iy=0;function sy(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var sp=new St;function ry(i){zt._getMatrix(sp,zt.workingColorSpace,i);let e=`mat3( ${sp.elements.map(t=>t.toFixed(4))} )`;switch(zt.getTransfer(i)){case Oo:return[e,"LinearTransferOETF"];case qt:return[e,"sRGBTransferOETF"];default:return ft("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function rp(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+r+`

`+sy(i.getShaderSource(e),a)}else return r}function oy(i,e){let t=ry(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ay={[su]:"Linear",[ru]:"Reinhard",[ou]:"Cineon",[au]:"ACESFilmic",[lu]:"AgX",[hu]:"Neutral",[cu]:"Custom"};function cy(i,e){let t=ay[e];return t===void 0?(ft("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var zl=new D;function ly(){zt.getLuminanceCoefficients(zl);let i=zl.x.toFixed(4),e=zl.y.toFixed(4),t=zl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hy(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ua).join(`
`)}function uy(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function fy(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function ua(i){return i!==""}function op(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ap(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var dy=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nu(i){return i.replace(dy,py)}function py(i,e){let t=Tt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Nu(t)}var my=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function cp(i){return i.replace(my,gy)}function gy(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lp(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var _y={[nr]:"SHADOWMAP_TYPE_PCF",[Qr]:"SHADOWMAP_TYPE_VSM"};function xy(i){return _y[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var yy={[Bs]:"ENVMAP_MODE_REFRACTION"};function vy(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":yy[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var wy={[iu]:"ENVMAP_BLENDING_MULTIPLY",[Md]:"ENVMAP_BLENDING_MIX",[Sd]:"ENVMAP_BLENDING_ADD"};function My(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":wy[i.combine]||"ENVMAP_BLENDING_NONE"}function Sy(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=xy(t),h=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=vy(t),g=My(t),c=hy(t),u=uy(r),f=s.createProgram(),m,p,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ua).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u].filter(ua).join(`
`),p.length>0&&(p+=`
`)):(m=[lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ua).join(`
`),p=[lp(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,u,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==vi?"#define TONE_MAPPING":"",t.toneMapping!==vi?Tt.tonemapping_pars_fragment:"",t.toneMapping!==vi?cy("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Tt.colorspace_pars_fragment,oy("linearToOutputTexel",t.outputColorSpace),ly(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ua).join(`
`)),o=Nu(o),o=op(o,t),o=ap(o,t),a=Nu(a),a=op(a,t),a=ap(a,t),o=cp(o),a=cp(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",t.glslVersion===Su?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Su?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+m+o,M=_+p+a,w=ip(s,s.VERTEX_SHADER,y),T=ip(s,s.FRAGMENT_SHADER,M);s.attachShader(f,w),s.attachShader(f,T),t.index0AttributeName!==void 0?s.bindAttribLocation(f,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function v(C){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(f)||"",V=s.getShaderInfoLog(w)||"",U=s.getShaderInfoLog(T)||"",H=N.trim(),Z=V.trim(),he=U.trim(),W=!0,j=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,w,T);else{let k=rp(s,w,"vertex"),Y=rp(s,T,"fragment");ut("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+H+`
`+k+`
`+Y)}else H!==""?ft("WebGLProgram: Program Info Log:",H):(Z===""||he==="")&&(j=!1);j&&(C.diagnostics={runnable:W,programLog:H,vertexShader:{log:Z,prefix:m},fragmentShader:{log:he,prefix:p}})}s.deleteShader(w),s.deleteShader(T),x=new jr(s,f),S=fy(s,f)}let x;this.getUniforms=function(){return x===void 0&&v(this),x};let S;this.getAttributes=function(){return S===void 0&&v(this),S};let O=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return O===!1&&(O=s.getProgramParameter(f,ny)),O},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=iy++,this.cacheKey=e,this.usedTimes=1,this.program=f,this.vertexShader=w,this.fragmentShader=T,this}var by=0,Bu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Fu(e),t.set(e,n)),n}},Fu=class{constructor(e){this.id=by++,this.code=e,this.usedTimes=0}};function Ey(i){return i===Fs||i===ca||i===la}function Ty(i,e,t,n,s,r){let o=new Bo,a=new Bu,l=new Set,h=[],d=new Map,g=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,S,O,C,N,V){let U=C.fog,H=N.geometry,Z=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,he=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,W=e.get(x.envMap||Z,he),j=c[x.type],k=n.precision;x.precision!==null&&(k=n.getMaxPrecision(x.precision),k!==x.precision&&ft("WebGLProgram.getParameters:",x.precision,"not supported, using",k,"instead."));let Y=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,fe=Y!==void 0?Y.length:0,de=0;H.morphAttributes.position!==void 0&&(de=1),H.morphAttributes.normal!==void 0&&(de=2),H.morphAttributes.color!==void 0&&(de=3);let Se,te,ve,Ee;if(j){let ce=Zi[j];Se=ce.vertexShader,te=ce.fragmentShader}else{Se=x.vertexShader,te=x.fragmentShader;let ce=a.getVertexShaderStage(x),Me=a.getFragmentShaderStage(x);a.update(x,ce,Me),ve=ce.id,Ee=Me.id}let Xe=i.getRenderTarget(),Pe=i.state.buffers.depth.getReversed(),Ye=N.isInstancedMesh===!0,Ae=N.isBatchedMesh===!0,Ve=!!x.map,dt=!!x.matcap,yt=!!W,pe=yt&&W.isPMREMTexture===!0,Ie=!!x.aoMap,Re=!!x.lightMap,ke=!!x.bumpMap&&x.wireframe===!1,we=!!x.normalMap,lt=!!x.displacementMap,Qe=!!x.emissiveMap,Mt=!!x.metalnessMap,pt=!!x.roughnessMap,At=x.anisotropy>0,F=x.clearcoat>0,Vt=x.diffuseRoughness>0,gt=x.dispersion>0,Nt=x.retroreflectivity>0,Te=x.iridescence>0,Bt=x.sheen>0,qe=x.transmission>0,je=At&&!!x.anisotropyMap,I=F&&!!x.clearcoatMap,A=F&&!!x.clearcoatNormalMap,se=F&&!!x.clearcoatRoughnessMap,P=Vt&&!!x.diffuseRoughnessMap,B=Te&&!!x.iridescenceMap,K=Te&&!!x.iridescenceThicknessMap,q=Bt&&!!x.sheenColorMap,G=Bt&&!!x.sheenRoughnessMap,X=!!x.specularMap,$=!!x.specularColorMap,re=!!x.specularIntensityMap,R=qe&&!!x.transmissionMap,L=qe&&!!x.thicknessMap,Q=!!x.gradientMap,ee=!!x.alphaMap,ue=x.alphaTest>0,me=!!x.alphaHash,Oe=!!x.extensions,ie=vi;x.toneMapped&&(Xe===null||Xe.isXRRenderTarget===!0)&&(ie=i.toneMapping);let Be=pe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,oe={shaderID:j,shaderType:x.type,shaderName:x.name,vertexShader:Se,fragmentShader:te,defines:x.defines,customVertexShaderID:ve,customFragmentShaderID:Ee,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:k,batching:Ae,batchingColor:Ae&&N._colorsTexture!==null,instancing:Ye,instancingColor:Ye&&N.instanceColor!==null,instancingMorph:Ye&&N.morphTexture!==null,outputColorSpace:Xe===null?i.outputColorSpace:Xe.isXRRenderTarget===!0?Xe.texture.colorSpace:zt.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ve,matcap:dt,envMap:yt,envMapMode:yt&&W.mapping,envMapPMREM:pe,envMapMaxLod:pe?Be.length-1:null,envMapSize:pe?Be[0].width:null,aoMap:Ie,lightMap:Re,bumpMap:ke,normalMap:we,displacementMap:lt,emissiveMap:Qe,normalMapObjectSpace:we&&x.normalMapType===Td,normalMapTangentSpace:we&&x.normalMapType===Fl,packedNormalMap:we&&x.normalMapType===Fl&&Ey(x.normalMap.format),metalnessMap:Mt,roughnessMap:pt,anisotropy:At,anisotropyMap:je,clearcoat:F,clearcoatMap:I,clearcoatNormalMap:A,clearcoatRoughnessMap:se,diffuseRoughness:Vt,diffuseRoughnessMap:P,dispersion:gt,retroreflection:Nt,iridescence:Te,iridescenceMap:B,iridescenceThicknessMap:K,sheen:Bt,sheenColorMap:q,sheenRoughnessMap:G,specularMap:X,specularColorMap:$,specularIntensityMap:re,transmission:qe,transmissionMap:R,thicknessMap:L,gradientMap:Q,opaque:x.transparent===!1&&x.blending===Ns&&x.alphaToCoverage===!1,alphaMap:ee,alphaTest:ue,alphaHash:me,combine:x.combine,mapUv:Ve&&u(x.map.channel),aoMapUv:Ie&&u(x.aoMap.channel),lightMapUv:Re&&u(x.lightMap.channel),bumpMapUv:ke&&u(x.bumpMap.channel),normalMapUv:we&&u(x.normalMap.channel),displacementMapUv:lt&&u(x.displacementMap.channel),emissiveMapUv:Qe&&u(x.emissiveMap.channel),metalnessMapUv:Mt&&u(x.metalnessMap.channel),roughnessMapUv:pt&&u(x.roughnessMap.channel),anisotropyMapUv:je&&u(x.anisotropyMap.channel),clearcoatMapUv:I&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:se&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:P&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:B&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:K&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:q&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:G&&u(x.sheenRoughnessMap.channel),specularMapUv:X&&u(x.specularMap.channel),specularColorMapUv:$&&u(x.specularColorMap.channel),specularIntensityMapUv:re&&u(x.specularIntensityMap.channel),transmissionMapUv:R&&u(x.transmissionMap.channel),thicknessMapUv:L&&u(x.thicknessMap.channel),alphaMapUv:ee&&u(x.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(we||At),vertexNormals:!!H.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!H.attributes.uv&&(Ve||ee),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||H.attributes.normal===void 0&&we===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:Pe,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:H.attributes.position!==void 0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:de,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:V.filter(ce=>ce.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:Ve&&x.map.isVideoTexture===!0&&zt.getTransfer(x.map.colorSpace)===qt,decodeVideoTextureEmissive:Qe&&x.emissiveMap.isVideoTexture===!0&&zt.getTransfer(x.emissiveMap.colorSpace)===qt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xt,flipSided:x.side===Nn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Oe&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&x.extensions.multiDraw===!0||Ae)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return oe.vertexUv1s=l.has(1),oe.vertexUv2s=l.has(2),oe.vertexUv3s=l.has(3),l.clear(),oe}function m(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let O in x.defines)S.push(O),S.push(x.defines[O]);return x.isRawShaderMaterial===!1&&(p(S,x),_(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=c[x.type],O;if(S){let C=Zi[S];O=or.clone(C.uniforms)}else O=x.uniforms;return O}function M(x,S){let O=d.get(S);return O!==void 0?++O.usedTimes:(O=new Sy(i,S,x,s),h.push(O),d.set(S,O)),O}function w(x){if(--x.usedTimes===0){let S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),d.delete(x.cacheKey),x.destroy()}}function T(x){a.remove(x)}function v(){a.dispose()}return{getParameters:f,getProgramCacheKey:m,getUniforms:y,acquireProgram:M,releaseProgram:w,releaseShaderCache:T,programs:h,dispose:v}}function Ay(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Cy(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function hp(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function up(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(c){let u=0;return c.isInstancedMesh&&(u+=2),c.isSkinnedMesh&&(u+=1),u}function a(c,u,f,m,p,_){let y=i[e];return y===void 0?(y={id:c.id,object:c,geometry:u,material:f,materialVariant:o(c),groupOrder:m,renderOrder:c.renderOrder,z:p,group:_},i[e]=y):(y.id=c.id,y.object=c,y.geometry=u,y.material=f,y.materialVariant=o(c),y.groupOrder=m,y.renderOrder=c.renderOrder,y.z=p,y.group=_),e++,y}function l(c,u,f,m,p,_,y){y.reversedDepth===!0&&(p=-p);let M=a(c,u,f,m,p,_);f.transmission>0?n.push(M):f.transparent===!0?s.push(M):t.push(M)}function h(c,u,f,m,p,_){let y=a(c,u,f,m,p,_);f.transmission>0?n.unshift(y):f.transparent===!0?s.unshift(y):t.unshift(y)}function d(c,u){t.length>1&&t.sort(c||Cy),n.length>1&&n.sort(u||hp),s.length>1&&s.sort(u||hp)}function g(){for(let c=e,u=i.length;c<u;c++){let f=i[c];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:g,sort:d}}function Ry(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new up,i.set(n,[o])):s>=r.length?(o=new up,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Iy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new D,color:new Ce};break;case"SpotLight":t={position:new D,direction:new D,color:new Ce,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ce,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ce,groundColor:new Ce};break;case"RectAreaLight":t={color:new Ce,position:new D,halfWidth:new D,halfHeight:new D};break}return i[e.id]=t,t}}}function Dy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Py=0;function Oy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Uy(i){let e=new Iy,t=Dy(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new D,r=new ct,o=new ct;function a(h){let d=0,g=0,c=0,u=0,f=0,m=0,p=0,_=0,y=0,M=0,w=0,T=0,v=0,x=0,S=0,O=0;h.sort(Oy);for(let N=0,V=h.length;N<V;N++){let U=h[N],H=U.color,Z=U.intensity,he=U.distance,W=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Fs?W=U.shadow.map.texture:W=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)d+=H.r*Z,g+=H.g*Z,c+=H.b*Z;else if(U.isSunLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let k=U.shadow,Y=t.get(U);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),n.sunShadow[f]=Y,n.sunShadowMap[f]=W;let fe=k.getViewportCount();for(let de=0;de<fe;de++)n.sunShadowMatrix[m+de]=k.getMatrix(de),n.sunShadowCascade[m+de]=k._cascadeData[de];m+=fe,f++}n.sun[u]=j,u++}else if(U.isDirectionalLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let k=U.shadow,Y=t.get(U);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=U.shadow.matrix,T++}n.directional[p]=j,p++}else if(U.isSpotLight){let j=e.get(U);j.position.setFromMatrixPosition(U.matrixWorld),j.color.copy(H).multiplyScalar(Z),j.distance=he,j.coneCos=Math.cos(U.angle),j.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),j.decay=U.decay,n.spot[y]=j;let k=U.shadow;if(U.map&&(n.spotLightMap[S]=U.map,S++,k.updateMatrices(U),U.castShadow&&O++),n.spotLightMatrix[y]=k.matrix,U.castShadow){let Y=t.get(U);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,n.spotShadow[y]=Y,n.spotShadowMap[y]=W,x++}y++}else if(U.isRectAreaLight){let j=e.get(U);j.color.copy(H).multiplyScalar(Z),j.halfWidth.set(U.width*.5,0,0),j.halfHeight.set(0,U.height*.5,0),n.rectArea[M]=j,M++}else if(U.isPointLight){let j=e.get(U);if(j.color.copy(U.color).multiplyScalar(U.intensity),j.distance=U.distance,j.decay=U.decay,U.castShadow){let k=U.shadow,Y=t.get(U);Y.shadowIntensity=k.intensity,Y.shadowBias=k.bias,Y.shadowNormalBias=k.normalBias,Y.shadowRadius=k.radius,Y.shadowMapSize=k.mapSize,Y.shadowCameraNear=k.camera.near,Y.shadowCameraFar=k.camera.far,n.pointShadow[_]=Y,n.pointShadowMap[_]=W,n.pointShadowMatrix[_]=U.shadow.matrix,v++}n.point[_]=j,_++}else if(U.isHemisphereLight){let j=e.get(U);j.skyColor.copy(U.color).multiplyScalar(Z),j.groundColor.copy(U.groundColor).multiplyScalar(Z),n.hemi[w]=j,w++}}M>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ge.LTC_FLOAT_1,n.rectAreaLTC2=Ge.LTC_FLOAT_2):(n.rectAreaLTC1=Ge.LTC_HALF_1,n.rectAreaLTC2=Ge.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=g,n.ambient[2]=c;let C=n.hash;(C.sunLength!==u||C.directionalLength!==p||C.pointLength!==_||C.spotLength!==y||C.rectAreaLength!==M||C.hemiLength!==w||C.numSunShadows!==f||C.numDirectionalShadows!==T||C.numPointShadows!==v||C.numSpotShadows!==x||C.numSpotMaps!==S)&&(n.sun.length=u,n.directional.length=p,n.spot.length=y,n.rectArea.length=M,n.point.length=_,n.hemi.length=w,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=m,n.sunShadowCascade.length=m,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.directionalShadowMatrix.length=T,n.pointShadow.length=v,n.pointShadowMap.length=v,n.pointShadowMatrix.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-O,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=O,C.sunLength=u,C.directionalLength=p,C.pointLength=_,C.spotLength=y,C.rectAreaLength=M,C.hemiLength=w,C.numSunShadows=f,C.numDirectionalShadows=T,C.numPointShadows=v,C.numSpotShadows=x,C.numSpotMaps=S,n.version=Py++)}function l(h,d){let g=0,c=0,u=0,f=0,m=0,p=0,_=d.matrixWorldInverse;for(let y=0,M=h.length;y<M;y++){let w=h[y];if(w.isSunLight){let T=n.sun[g];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(_),g++}else if(w.isDirectionalLight){let T=n.directional[c];T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),c++}else if(w.isSpotLight){let T=n.spot[f];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(_),T.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),T.direction.sub(s),T.direction.transformDirection(_),f++}else if(w.isRectAreaLight){let T=n.rectArea[m];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(_),o.identity(),r.copy(w.matrixWorld),r.premultiply(_),o.extractRotation(r),T.halfWidth.set(w.width*.5,0,0),T.halfHeight.set(0,w.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),m++}else if(w.isPointLight){let T=n.point[u];T.position.setFromMatrixPosition(w.matrixWorld),T.position.applyMatrix4(_),u++}else if(w.isHemisphereLight){let T=n.hemi[p];T.direction.setFromMatrixPosition(w.matrixWorld),T.direction.transformDirection(_),p++}}}return{setup:a,setupView:l,state:n}}function fp(i){let e=new Uy(i),t=[],n=[],s=[];function r(g){d.camera=g,t.length=0,n.length=0,s.length=0}function o(g){g.isLightProbeGrid?s.push(g):t.push(g)}function a(g){n.push(g)}function l(){e.setup(t),s.sort((g,c)=>g.priority-c.priority||g.id-c.id)}function h(g){e.setupView(t,g)}let d={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function Ny(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new fp(i),e.set(s,[a])):r>=o.length?(a=new fp(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var By=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fy=`uniform sampler2D shadow_pass;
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
}`,ky=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],Vy=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],dp=new ct,ha=new D,Iu=new D;function Ly(i,e,t){let n=new Ts,s=new ge,r=new ge,o=new Jt,a=new Js,l=new zc,h={},d=t.maxTextureSize,g={[Yi]:Nn,[Nn]:Yi,[xt]:xt},c=new Yt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ge},radius:{value:4}},vertexShader:By,fragmentShader:Fy}),u=c.clone();u.defines.HORIZONTAL_PASS=1;let f=new wt;f.setAttribute("position",new sn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let m=new Fe(f,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nr;let _=this.type;this.render=function(v,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||v.length===0)return;this.type===id&&(ft("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=nr);let O=i.getRenderTarget(),C=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),V=i.state;V.setBlending(ds),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);let U=_!==this.type;U&&x.traverse(function(H){H.material&&(Array.isArray(H.material)?H.material.forEach(Z=>Z.needsUpdate=!0):H.material.needsUpdate=!0)});for(let H=0,Z=v.length;H<Z;H++){let he=v[H],W=he.shadow;if(W===void 0){ft("WebGLShadowMap:",he,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let j=W.getFrameExtents();s.multiply(j),r.copy(W.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/j.x),s.x=r.x*j.x,W.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/j.y),s.y=r.y*j.y,W.mapSize.y=r.y));let k=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=k,W.map===null||U===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Qr){if(he.isPointLight){ft("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new _n(s.x,s.y,{format:Fs,type:bn,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),W.map.texture.name=he.name+".shadowMap",W.map.depthTexture=new us(s.x,s.y,jn),W.map.depthTexture.name=he.name+".shadowMapDepth",W.map.depthTexture.format=Gi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=rn,W.map.depthTexture.magFilter=rn}else he.isPointLight?(W.map=new fa(s.x),W.map.depthTexture=new Go(s.x,Pi)):(W.map=new _n(s.x,s.y),W.map.depthTexture=new us(s.x,s.y,Pi)),W.map.depthTexture.name=he.name+".shadowMap",W.map.depthTexture.format=Gi,this.type===nr?(W.map.depthTexture.compareFunction=k?vu:yu,W.map.depthTexture.minFilter=Pn,W.map.depthTexture.magFilter=Pn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=rn,W.map.depthTexture.magFilter=rn);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let Y=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();he.isPointLight!==!0&&W.updateMatrices(he,S);let fe=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:S.layers;for(let de=0;de<Y;de++){let Se=W.getCamera(de);if(he.isPointLight){let te=W.camera,ve=W.matrix,Ee=he.distance||te.far;Ee!==te.far&&(te.far=Ee,te.updateProjectionMatrix()),ha.setFromMatrixPosition(he.matrixWorld),te.position.copy(ha),Iu.copy(te.position),Iu.add(ky[de]),te.up.copy(Vy[de]),te.lookAt(Iu),te.updateMatrixWorld(),ve.makeTranslation(-ha.x,-ha.y,-ha.z),dp.multiplyMatrices(te.projectionMatrix,te.matrixWorldInverse),W._frustum.setFromProjectionMatrix(dp,te.coordinateSystem,te.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,de),i.clear();else{de===0&&(i.setRenderTarget(W.map),i.clear());let te=W.getViewport(de);o.set(r.x*te.x,r.y*te.y,r.x*te.z,r.y*te.w),V.viewport(o)}n=W.getFrustum(de),w(x,S,Se,he,fe,this.type)}W.isPointLightShadow!==!0&&this.type===Qr&&y(W,S),W.needsUpdate=!1}_=this.type,p.needsUpdate=!1,i.setRenderTarget(O,C,N)};function y(v,x){let S=e.update(m);c.defines.VSM_SAMPLES!==v.blurSamples&&(c.defines.VSM_SAMPLES=v.blurSamples,u.defines.VSM_SAMPLES=v.blurSamples,c.needsUpdate=!0,u.needsUpdate=!0),v.mapPass===null?v.mapPass=new _n(s.x,s.y,{format:Fs,type:bn}):(v.mapPass.width!==v.map.width||v.mapPass.height!==v.map.height)&&v.mapPass.setSize(v.map.width,v.map.height),c.uniforms.shadow_pass.value=v.map.depthTexture,c.uniforms.resolution.value.set(v.map.width,v.map.height),c.uniforms.radius.value=v.radius,i.setRenderTarget(v.mapPass),i.clear(),i.renderBufferDirect(x,null,S,c,m,null),u.uniforms.shadow_pass.value=v.mapPass.texture,u.uniforms.resolution.value.set(v.map.width,v.map.height),u.uniforms.radius.value=v.radius,i.setRenderTarget(v.map),i.clear(),i.renderBufferDirect(x,null,S,u,m,null)}function M(v,x,S,O){let C=null,N=S.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(N!==void 0)C=N;else if(C=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let V=C.uuid,U=x.uuid,H=h[V];H===void 0&&(H={},h[V]=H);let Z=H[U];Z===void 0&&(Z=C.clone(),H[U]=Z,x.addEventListener("dispose",T)),C=Z}if(C.visible=x.visible,C.wireframe=x.wireframe,O===Qr?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:g[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let V=i.properties.get(C);V.light=S}return C}function w(v,x,S,O,C,N){if(v.visible===!1)return;if(v.layers.test(C)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&N===Qr)&&(!v.frustumCulled||v.intersectsFrustum(n))){v.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,v.matrixWorld);let H=e.update(v),Z=v.material;if(Array.isArray(Z)){let he=H.groups;for(let W=0,j=he.length;W<j;W++){let k=he[W],Y=Z[k.materialIndex];if(Y&&Y.visible){let fe=M(v,Y,O,N);v.onBeforeShadow(i,v,x,S,H,fe,k),i.renderBufferDirect(S,null,H,fe,v,k),v.onAfterShadow(i,v,x,S,H,fe,k)}}}else if(Z.visible){let he=M(v,Z,O,N);v.onBeforeShadow(i,v,x,S,H,he,null),i.renderBufferDirect(S,null,H,he,v,null),v.onAfterShadow(i,v,x,S,H,he,null)}}let U=v.children;for(let H=0,Z=U.length;H<Z;H++)w(U[H],x,S,O,C,N)}function T(v){v.target.removeEventListener("dispose",T);for(let S in h){let O=h[S],C=v.target.uuid;C in O&&(O[C].dispose(),delete O[C])}}}function zy(i,e){function t(){let R=!1,L=new Jt,Q=null,ee=new Jt(0,0,0,0);return{setMask:function(ue){Q!==ue&&!R&&(i.colorMask(ue,ue,ue,ue),Q=ue)},setLocked:function(ue){R=ue},setClear:function(ue,me,Oe,ie,Be){Be===!0&&(ue*=ie,me*=ie,Oe*=ie),L.set(ue,me,Oe,ie),ee.equals(L)===!1&&(i.clearColor(ue,me,Oe,ie),ee.copy(L))},reset:function(){R=!1,Q=null,ee.set(-1,0,0,0)}}}function n(){let R=!1,L=!1,Q=null,ee=null,ue=null;return{setReversed:function(me){if(L!==me){let Oe=e.get("EXT_clip_control");me?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),L=me;let ie=ue;ue=null,this.setClear(ie)}},getReversed:function(){return L},setTest:function(me){me?Pe(i.DEPTH_TEST):Ye(i.DEPTH_TEST)},setMask:function(me){Q!==me&&!R&&(i.depthMask(me),Q=me)},setFunc:function(me){if(L&&(me=Bd[me]),ee!==me){switch(me){case xc:i.depthFunc(i.NEVER);break;case yc:i.depthFunc(i.ALWAYS);break;case vc:i.depthFunc(i.LESS);break;case Pr:i.depthFunc(i.LEQUAL);break;case wc:i.depthFunc(i.EQUAL);break;case Mc:i.depthFunc(i.GEQUAL);break;case Sc:i.depthFunc(i.GREATER);break;case bc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ee=me}},setLocked:function(me){R=me},setClear:function(me){ue!==me&&(ue=me,L&&(me=1-me),i.clearDepth(me))},reset:function(){R=!1,Q=null,ee=null,ue=null,L=!1}}}function s(){let R=!1,L=null,Q=null,ee=null,ue=null,me=null,Oe=null,ie=null,Be=null;return{setTest:function(oe){R||(oe?Pe(i.STENCIL_TEST):Ye(i.STENCIL_TEST))},setMask:function(oe){L!==oe&&!R&&(i.stencilMask(oe),L=oe)},setFunc:function(oe,ce,Me){(Q!==oe||ee!==ce||ue!==Me)&&(i.stencilFunc(oe,ce,Me),Q=oe,ee=ce,ue=Me)},setOp:function(oe,ce,Me){(me!==oe||Oe!==ce||ie!==Me)&&(i.stencilOp(oe,ce,Me),me=oe,Oe=ce,ie=Me)},setLocked:function(oe){R=oe},setClear:function(oe){Be!==oe&&(i.clearStencil(oe),Be=oe)},reset:function(){R=!1,L=null,Q=null,ee=null,ue=null,me=null,Oe=null,ie=null,Be=null}}}let r=new t,o=new n,a=new s,l={},h=new WeakMap,d={},g={},c={},u=new WeakMap,f=[],m=null,p=!1,_=null,y=null,M=null,w=null,T=null,v=null,x=null,S=new Ce(0,0,0),O=0,C=!1,N=null,V=null,U=null,H=null,Z=null,he=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,j=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=j>=2);let Y=null,fe={},de=i.getParameter(i.SCISSOR_BOX),Se=i.getParameter(i.VIEWPORT),te=new Jt().fromArray(de),ve=new Jt().fromArray(Se);function Ee(R,L,Q,ee){let ue=new Uint8Array(4),me=i.createTexture();i.bindTexture(R,me),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<Q;Oe++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(L,0,i.RGBA,1,1,ee,0,i.RGBA,i.UNSIGNED_BYTE,ue):i.texImage2D(L+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ue);return me}let Xe={};Xe[i.TEXTURE_2D]=Ee(i.TEXTURE_2D,i.TEXTURE_2D,1),Xe[i.TEXTURE_CUBE_MAP]=Ee(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Xe[i.TEXTURE_2D_ARRAY]=Ee(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Xe[i.TEXTURE_3D]=Ee(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Pe(i.DEPTH_TEST),o.setFunc(Pr),we(!1),lt(Jh),Pe(i.CULL_FACE),Re(ds);function Pe(R){d[R]!==!0&&(i.enable(R),d[R]=!0)}function Ye(R){d[R]!==!1&&(i.disable(R),d[R]=!1)}function Ae(R,L){return R===i.FRAMEBUFFER?c[i.DRAW_FRAMEBUFFER]===L&&c[i.READ_FRAMEBUFFER]===L?!1:(i.bindFramebuffer(i.FRAMEBUFFER,L),c[i.DRAW_FRAMEBUFFER]=L,c[i.READ_FRAMEBUFFER]=L,!0):c[R]===L?!1:(i.bindFramebuffer(R,L),c[R]=L,!0)}function Ve(R){return R===i.FRAMEBUFFER&&(R=i.DRAW_FRAMEBUFFER),c[R]||null}function dt(R,L){let Q=f,ee=!1;if(R){Q=u.get(L),Q===void 0&&(Q=[],u.set(L,Q));let ue=R.textures;if(Q.length!==ue.length||Q[0]!==i.COLOR_ATTACHMENT0){for(let me=0,Oe=ue.length;me<Oe;me++)Q[me]=i.COLOR_ATTACHMENT0+me;Q.length=ue.length,ee=!0}}else Q[0]!==i.BACK&&(Q[0]=i.BACK,ee=!0);ee&&i.drawBuffers(Q)}function yt(R){return m!==R?(i.useProgram(R),m=R,!0):!1}let pe={[ir]:i.FUNC_ADD,[rd]:i.FUNC_SUBTRACT,[od]:i.FUNC_REVERSE_SUBTRACT};pe[ad]=i.MIN,pe[cd]=i.MAX;let Ie={[ld]:i.ZERO,[hd]:i.ONE,[ud]:i.SRC_COLOR,[tu]:i.SRC_ALPHA,[_d]:i.SRC_ALPHA_SATURATE,[md]:i.DST_COLOR,[dd]:i.DST_ALPHA,[fd]:i.ONE_MINUS_SRC_COLOR,[nu]:i.ONE_MINUS_SRC_ALPHA,[gd]:i.ONE_MINUS_DST_COLOR,[pd]:i.ONE_MINUS_DST_ALPHA,[xd]:i.CONSTANT_COLOR,[yd]:i.ONE_MINUS_CONSTANT_COLOR,[vd]:i.CONSTANT_ALPHA,[wd]:i.ONE_MINUS_CONSTANT_ALPHA};function Re(R,L,Q,ee,ue,me,Oe,ie,Be,oe){if(R===ds){p===!0&&(Ye(i.BLEND),p=!1);return}if(p===!1&&(Pe(i.BLEND),p=!0),R!==sd){if(R!==_||oe!==C){if((y!==ir||T!==ir)&&(i.blendEquation(i.FUNC_ADD),y=ir,T=ir),oe)switch(R){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case jh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eu:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ut("WebGLState: Invalid blending: ",R);break}else switch(R){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case jh:ut("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eu:ut("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ut("WebGLState: Invalid blending: ",R);break}M=null,w=null,v=null,x=null,S.set(0,0,0),O=0,_=R,C=oe}return}ue=ue||L,me=me||Q,Oe=Oe||ee,(L!==y||ue!==T)&&(i.blendEquationSeparate(pe[L],pe[ue]),y=L,T=ue),(Q!==M||ee!==w||me!==v||Oe!==x)&&(i.blendFuncSeparate(Ie[Q],Ie[ee],Ie[me],Ie[Oe]),M=Q,w=ee,v=me,x=Oe),(ie.equals(S)===!1||Be!==O)&&(i.blendColor(ie.r,ie.g,ie.b,Be),S.copy(ie),O=Be),_=R,C=!1}function ke(R,L){R.side===xt?Ye(i.CULL_FACE):Pe(i.CULL_FACE);let Q=R.side===Nn;L&&(Q=!Q),we(Q),R.blending===Ns&&R.transparent===!1?Re(ds):Re(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let ee=R.stencilWrite;a.setTest(ee),ee&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),Mt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Pe(i.SAMPLE_ALPHA_TO_COVERAGE):Ye(i.SAMPLE_ALPHA_TO_COVERAGE)}function we(R){N!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),N=R)}function lt(R){R!==td?(Pe(i.CULL_FACE),R!==V&&(R===Jh?i.cullFace(i.BACK):R===nd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ye(i.CULL_FACE),V=R}function Qe(R){R!==U&&(W&&i.lineWidth(R),U=R)}function Mt(R,L,Q){R?(Pe(i.POLYGON_OFFSET_FILL),(H!==L||Z!==Q)&&(H=L,Z=Q,o.getReversed()&&(L=-L,Q=-Q),i.polygonOffset(L,Q))):Ye(i.POLYGON_OFFSET_FILL)}function pt(R){R?Pe(i.SCISSOR_TEST):Ye(i.SCISSOR_TEST)}function At(R){R===void 0&&(R=i.TEXTURE0+he-1),Y!==R&&(i.activeTexture(R),Y=R)}function F(R,L,Q){Q===void 0&&(Y===null?Q=i.TEXTURE0+he-1:Q=Y);let ee=fe[Q];ee===void 0&&(ee={type:void 0,texture:void 0},fe[Q]=ee),(ee.type!==R||ee.texture!==L)&&(Y!==Q&&(i.activeTexture(Q),Y=Q),i.bindTexture(R,L||Xe[R]),ee.type=R,ee.texture=L)}function Vt(){let R=fe[Y];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function gt(){try{i.compressedTexImage2D(...arguments)}catch(R){ut("WebGLState:",R)}}function Nt(){try{i.compressedTexImage3D(...arguments)}catch(R){ut("WebGLState:",R)}}function Te(){try{i.texSubImage2D(...arguments)}catch(R){ut("WebGLState:",R)}}function Bt(){try{i.texSubImage3D(...arguments)}catch(R){ut("WebGLState:",R)}}function qe(){try{i.compressedTexSubImage2D(...arguments)}catch(R){ut("WebGLState:",R)}}function je(){try{i.compressedTexSubImage3D(...arguments)}catch(R){ut("WebGLState:",R)}}function I(){try{i.texStorage2D(...arguments)}catch(R){ut("WebGLState:",R)}}function A(){try{i.texStorage3D(...arguments)}catch(R){ut("WebGLState:",R)}}function se(){try{i.texImage2D(...arguments)}catch(R){ut("WebGLState:",R)}}function P(){try{i.texImage3D(...arguments)}catch(R){ut("WebGLState:",R)}}function B(R){return g[R]!==void 0?g[R]:i.getParameter(R)}function K(R,L){g[R]!==L&&(i.pixelStorei(R,L),g[R]=L)}function q(R){te.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),te.copy(R))}function G(R){ve.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),ve.copy(R))}function X(R,L){let Q=h.get(L);Q===void 0&&(Q=new WeakMap,h.set(L,Q));let ee=Q.get(R);ee===void 0&&(ee=i.getUniformBlockIndex(L,R.name),i.uniformBlockBinding(L,ee,ee),Q.set(R,ee))}function $(R,L,Q){let ue=h.get(L).get(R);l[ue]!==Q&&(i.bindBufferBase(i.UNIFORM_BUFFER,ue,Q),l[ue]=Q)}function re(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},g={},Y=null,fe={},c={},l={},u=new WeakMap,f=[],m=null,p=!1,_=null,y=null,M=null,w=null,T=null,v=null,x=null,S=new Ce(0,0,0),O=0,C=!1,N=null,V=null,U=null,H=null,Z=null,te.set(0,0,i.canvas.width,i.canvas.height),ve.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Pe,disable:Ye,bindFramebuffer:Ae,getBoundFramebuffer:Ve,drawBuffers:dt,useProgram:yt,setBlending:Re,setMaterial:ke,setFlipSided:we,setCullFace:lt,setLineWidth:Qe,setPolygonOffset:Mt,setScissorTest:pt,activeTexture:At,bindTexture:F,unbindTexture:Vt,compressedTexImage2D:gt,compressedTexImage3D:Nt,texImage2D:se,texImage3D:P,pixelStorei:K,getParameter:B,updateUBOMapping:X,uniformBlockBinding:$,texStorage2D:I,texStorage3D:A,texSubImage2D:Te,texSubImage3D:Bt,compressedTexSubImage2D:qe,compressedTexSubImage3D:je,scissor:q,viewport:G,reset:re}}function Gy(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new ge,d=new WeakMap,g=new Set,c,u=new WeakMap,f=new Set,m=new FinalizationRegistry(I=>f.delete(I)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(I,A){return p?new OffscreenCanvas(I,A):Ur("canvas")}function y(I,A,se){let P=1,B=je(I);if((B.width>se||B.height>se)&&(P=se/Math.max(B.width,B.height)),P<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){let K=Math.floor(P*B.width),q=Math.floor(P*B.height);c===void 0&&(c=_(K,q));let G=A?_(K,q):c;return G.width=K,G.height=q,G.getContext("2d").drawImage(I,0,0,K,q),ft("WebGLRenderer: Texture has been resized from ("+B.width+"x"+B.height+") to ("+K+"x"+q+")."),G}else return"data"in I&&ft("WebGLRenderer: Image in DataTexture is too big ("+B.width+"x"+B.height+")."),I;return I}function M(I){return I.type===jn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:I.generateMipmaps}function w(I){i.generateMipmap(I)}function T(I){return I.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?i.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(I,A,se,P,B,K=!1){if(I!==null){if(i[I]!==void 0)return i[I];ft("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let q;P&&(q=e.get("EXT_texture_norm16"),q||ft("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let G=A;if(A===i.RED&&(se===i.FLOAT&&(G=i.R32F),se===i.HALF_FLOAT&&(G=i.R16F),se===i.UNSIGNED_BYTE&&(G=i.R8),se===i.UNSIGNED_SHORT&&q&&(G=q.R16_EXT),se===i.SHORT&&q&&(G=q.R16_SNORM_EXT)),A===i.RED_INTEGER&&(se===i.UNSIGNED_BYTE&&(G=i.R8UI),se===i.UNSIGNED_SHORT&&(G=i.R16UI),se===i.UNSIGNED_INT&&(G=i.R32UI),se===i.BYTE&&(G=i.R8I),se===i.SHORT&&(G=i.R16I),se===i.INT&&(G=i.R32I)),A===i.RG&&(se===i.FLOAT&&(G=i.RG32F),se===i.HALF_FLOAT&&(G=i.RG16F),se===i.UNSIGNED_BYTE&&(G=i.RG8),se===i.UNSIGNED_SHORT&&q&&(G=q.RG16_EXT),se===i.SHORT&&q&&(G=q.RG16_SNORM_EXT)),A===i.RG_INTEGER&&(se===i.UNSIGNED_BYTE&&(G=i.RG8UI),se===i.UNSIGNED_SHORT&&(G=i.RG16UI),se===i.UNSIGNED_INT&&(G=i.RG32UI),se===i.BYTE&&(G=i.RG8I),se===i.SHORT&&(G=i.RG16I),se===i.INT&&(G=i.RG32I)),A===i.RGB_INTEGER&&(se===i.UNSIGNED_BYTE&&(G=i.RGB8UI),se===i.UNSIGNED_SHORT&&(G=i.RGB16UI),se===i.UNSIGNED_INT&&(G=i.RGB32UI),se===i.BYTE&&(G=i.RGB8I),se===i.SHORT&&(G=i.RGB16I),se===i.INT&&(G=i.RGB32I)),A===i.RGBA_INTEGER&&(se===i.UNSIGNED_BYTE&&(G=i.RGBA8UI),se===i.UNSIGNED_SHORT&&(G=i.RGBA16UI),se===i.UNSIGNED_INT&&(G=i.RGBA32UI),se===i.BYTE&&(G=i.RGBA8I),se===i.SHORT&&(G=i.RGBA16I),se===i.INT&&(G=i.RGBA32I)),A===i.RGB&&(se===i.UNSIGNED_SHORT&&q&&(G=q.RGB16_EXT),se===i.SHORT&&q&&(G=q.RGB16_SNORM_EXT),se===i.UNSIGNED_INT_5_9_9_9_REV&&(G=i.RGB9_E5),se===i.UNSIGNED_INT_10F_11F_11F_REV&&(G=i.R11F_G11F_B10F)),A===i.RGBA){let X=K?Oo:zt.getTransfer(B);se===i.FLOAT&&(G=i.RGBA32F),se===i.HALF_FLOAT&&(G=i.RGBA16F),se===i.UNSIGNED_BYTE&&(G=X===qt?i.SRGB8_ALPHA8:i.RGBA8),se===i.UNSIGNED_SHORT&&q&&(G=q.RGBA16_EXT),se===i.SHORT&&q&&(G=q.RGBA16_SNORM_EXT),se===i.UNSIGNED_SHORT_4_4_4_4&&(G=i.RGBA4),se===i.UNSIGNED_SHORT_5_5_5_1&&(G=i.RGB5_A1)}return(G===i.R16F||G===i.R32F||G===i.RG16F||G===i.RG32F||G===i.RGBA16F||G===i.RGBA32F)&&e.get("EXT_color_buffer_float"),G}function x(I,A){let se;return I?A===null||A===Pi||A===sr?se=i.DEPTH24_STENCIL8:A===jn?se=i.DEPTH32F_STENCIL8:A===$r&&(se=i.DEPTH24_STENCIL8,ft("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Pi||A===sr?se=i.DEPTH_COMPONENT24:A===jn?se=i.DEPTH_COMPONENT32F:A===$r&&(se=i.DEPTH_COMPONENT16),se}function S(I,A){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==rn&&I.minFilter!==Pn?Math.log2(Math.max(A.width,A.height))+1:I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?A.mipmaps.length:1}function O(I){let A=new WeakRef(I);n.get(I).__ref=A,f.add(A),m.register(I,A,A)}function C(I){let A=n.get(I).__ref;A!==void 0&&(f.delete(A),m.unregister(A))}function N(I){U(I.target)}function V(I){H(I.target)}function U(I){I.removeEventListener("dispose",N),C(I),he(I),I.isVideoTexture&&d.delete(I),I.isHTMLTexture&&g.delete(I)}function H(I){I.removeEventListener("dispose",V),C(I),j(I)}function Z(){for(let I of f){let A=I.deref();A!==void 0&&(A.isRenderTarget===!0?H(A):U(A))}f.clear(),g.clear()}function he(I){let A=n.get(I);if(A.__webglInit===void 0)return;let se=I.source,P=u.get(se);if(P){let B=P[A.__cacheKey];B.usedTimes--,B.usedTimes===0&&W(I),Object.keys(P).length===0&&u.delete(se)}n.remove(I)}function W(I){let A=n.get(I);i.deleteTexture(A.__webglTexture);let se=I.source,P=u.get(se);delete P[A.__cacheKey],o.memory.textures--}function j(I){let A=n.get(I);A.__depthDisposeCallback&&A.__depthDisposeCallback();let se=I.depthTexture;if(se&&se.renderTarget===I&&U(se),I.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(A.__webglFramebuffer[B]))for(let K=0;K<A.__webglFramebuffer[B].length;K++)i.deleteFramebuffer(A.__webglFramebuffer[B][K]);else i.deleteFramebuffer(A.__webglFramebuffer[B]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[B])}else{if(Array.isArray(A.__webglFramebuffer))for(let B=0;B<A.__webglFramebuffer.length;B++)i.deleteFramebuffer(A.__webglFramebuffer[B]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let B=0;B<A.__webglColorRenderbuffer.length;B++)A.__webglColorRenderbuffer[B]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[B]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let P=I.textures;for(let B=0,K=P.length;B<K;B++){let q=n.get(P[B]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(P[B])}n.remove(I)}let k=0;function Y(){k=0}function fe(){return k}function de(I){k=I}function Se(){let I=k;return I>=s.maxTextures&&ft("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,I}function te(I){let A=[];return A.push(I.wrapS),A.push(I.wrapT),A.push(I.wrapR||0),A.push(I.magFilter),A.push(I.minFilter),A.push(I.anisotropy),A.push(I.internalFormat),A.push(I.format),A.push(I.type),A.push(I.generateMipmaps),A.push(I.mipmapsAutoUpdate),A.push(I.premultiplyAlpha),A.push(I.flipY),A.push(I.unpackAlignment),A.push(I.colorSpace),A.join()}function ve(I,A){let se=n.get(I);if(I.isVideoTexture&&Bt(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&se.__version!==I.version){let P=I.image;if(P===null)ft("WebGLRenderer: Texture marked for update but no image data found.");else if(P.complete===!1)ft("WebGLRenderer: Texture marked for update but image is incomplete");else{Re(se,I,A);return}}else I.isExternalTexture&&(se.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,se.__webglTexture,i.TEXTURE0+A)}function Ee(I,A){let se=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&se.__version!==I.version){Re(se,I,A);return}else I.isExternalTexture&&(se.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,se.__webglTexture,i.TEXTURE0+A)}function Xe(I,A){let se=n.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&se.__version!==I.version){Re(se,I,A);return}t.bindTexture(i.TEXTURE_3D,se.__webglTexture,i.TEXTURE0+A)}function Pe(I,A){let se=n.get(I);if(I.version>0&&se.__version!==I.version){ke(se,I,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,se.__webglTexture,i.TEXTURE0+A)}let Ye={[zi]:i.REPEAT,[Li]:i.CLAMP_TO_EDGE,[Ec]:i.MIRRORED_REPEAT},Ae={[rn]:i.NEAREST,[jc]:i.NEAREST_MIPMAP_NEAREST,[fu]:i.NEAREST_MIPMAP_LINEAR,[Pn]:i.LINEAR,[bd]:i.LINEAR_MIPMAP_NEAREST,[ms]:i.LINEAR_MIPMAP_LINEAR},Ve={[Cd]:i.NEVER,[wu]:i.ALWAYS,[Rd]:i.LESS,[yu]:i.LEQUAL,[Id]:i.EQUAL,[vu]:i.GEQUAL,[Dd]:i.GREATER,[Pd]:i.NOTEQUAL};function dt(I,A){let se=A.magFilter,P=A.minFilter;if(A.type===jn&&A.format!==Gi&&A.format!==qi&&e.has("OES_texture_float_linear")===!1&&((se!==rn||P!==rn&&P!==jc)&&_i("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),se=rn,P=P!==rn&&P!==Pn&&A.mipmaps.length>0?jc:rn),i.texParameteri(I,i.TEXTURE_WRAP_S,Ye[A.wrapS]),i.texParameteri(I,i.TEXTURE_WRAP_T,Ye[A.wrapT]),(I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY)&&i.texParameteri(I,i.TEXTURE_WRAP_R,Ye[A.wrapR]),i.texParameteri(I,i.TEXTURE_MAG_FILTER,Ae[se]),i.texParameteri(I,i.TEXTURE_MIN_FILTER,Ae[P]),A.compareFunction&&(i.texParameteri(I,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(I,i.TEXTURE_COMPARE_FUNC,Ve[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===rn||A.minFilter!==fu&&A.minFilter!==ms||A.type===jn&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let B=e.get("EXT_texture_filter_anisotropic");i.texParameterf(I,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function yt(I,A){let se=!1;I.__webglInit===void 0&&(I.__webglInit=!0,A.addEventListener("dispose",N),O(A));let P=A.source,B=u.get(P);B===void 0&&(B={},u.set(P,B));let K=te(A);if(K!==I.__cacheKey){B[K]===void 0&&(B[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,se=!0),B[K].usedTimes++;let q=B[I.__cacheKey];q!==void 0&&(B[I.__cacheKey].usedTimes--,q.usedTimes===0&&W(A)),I.__cacheKey=K,I.__webglTexture=B[K].texture}return se}function pe(I,A,se){return Math.floor(Math.floor(I/se)/A)}function Ie(I,A,se,P){let K=I.updateRanges;if(K.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,A.width,A.height,se,P,A.data);else{K.sort((re,R)=>re.start-R.start);let q=0;for(let re=1;re<K.length;re++){let R=K[q],L=K[re],Q=R.start+R.count,ee=pe(L.start,A.width,4),ue=pe(R.start,A.width,4);L.start<=Q+1&&ee===ue&&pe(L.start+L.count-1,A.width,4)===ee?R.count=Math.max(R.count,L.start+L.count-R.start):(++q,K[q]=L)}K.length=q+1;let G=t.getParameter(i.UNPACK_ROW_LENGTH),X=t.getParameter(i.UNPACK_SKIP_PIXELS),$=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,A.width);for(let re=0,R=K.length;re<R;re++){let L=K[re],Q=Math.floor(L.start/4),ee=Math.ceil(L.count/4),ue=Q%A.width,me=Math.floor(Q/A.width),Oe=ee,ie=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),t.pixelStorei(i.UNPACK_SKIP_ROWS,me),t.texSubImage2D(i.TEXTURE_2D,0,ue,me,Oe,ie,se,P,A.data)}I.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,G),t.pixelStorei(i.UNPACK_SKIP_PIXELS,X),t.pixelStorei(i.UNPACK_SKIP_ROWS,$)}}function Re(I,A,se){let P=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(P=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(P=i.TEXTURE_3D);let B=yt(I,A),K=A.source;t.bindTexture(P,I.__webglTexture,i.TEXTURE0+se);let q=n.get(K);if(K.version!==q.__version||B===!0){if(t.activeTexture(i.TEXTURE0+se),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ie=zt.getPrimaries(zt.workingColorSpace),Be=A.colorSpace===gs?null:zt.getPrimaries(A.colorSpace),oe=A.colorSpace===gs||ie===Be?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,oe)}t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment);let X=y(A.image,!1,s.maxTextureSize);X=qe(A,X);let $=r.convert(A.format,A.colorSpace),re=r.convert(A.type),R=v(A.internalFormat,$,re,A.normalized,A.colorSpace,A.isVideoTexture);dt(P,A);let L,Q=A.mipmaps,ee=A.isVideoTexture!==!0,ue=q.__version===void 0||B===!0,me=K.dataReady,Oe=S(A,X);if(A.isDepthTexture)R=x(A.format===qi,A.type),ue&&(ee?t.texStorage2D(i.TEXTURE_2D,1,R,X.width,X.height):t.texImage2D(i.TEXTURE_2D,0,R,X.width,X.height,0,$,re,null));else if(A.isDataTexture)if(Q.length>0){ee&&ue&&t.texStorage2D(i.TEXTURE_2D,Oe,R,Q[0].width,Q[0].height);for(let ie=0,Be=Q.length;ie<Be;ie++)L=Q[ie],ee?me&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,L.width,L.height,$,re,L.data):t.texImage2D(i.TEXTURE_2D,ie,R,L.width,L.height,0,$,re,L.data);A.generateMipmaps=!1}else ee?(ue&&t.texStorage2D(i.TEXTURE_2D,Oe,R,X.width,X.height),me&&Ie(A,X,$,re)):t.texImage2D(i.TEXTURE_2D,0,R,X.width,X.height,0,$,re,X.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ee&&ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,R,Q[0].width,Q[0].height,X.depth);for(let ie=0,Be=Q.length;ie<Be;ie++)if(L=Q[ie],A.format!==di)if($!==null)if(ee){if(me)if(A.layerUpdates.size>0){let oe=Cu(L.width,L.height,A.format,A.type);for(let ce of A.layerUpdates){let Me=L.data.subarray(ce*oe/L.data.BYTES_PER_ELEMENT,(ce+1)*oe/L.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,ce,L.width,L.height,1,$,Me)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,L.width,L.height,X.depth,$,L.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ie,R,L.width,L.height,X.depth,0,L.data,0,0);else ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ee?me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ie,0,0,0,L.width,L.height,X.depth,$,re,L.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ie,R,L.width,L.height,X.depth,0,$,re,L.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ee&&ue&&t.texStorage2D(i.TEXTURE_2D,Oe,R,Q[0].width,Q[0].height);for(let ie=0,Be=Q.length;ie<Be;ie++)L=Q[ie],A.format!==di?$!==null?ee?me&&t.compressedTexSubImage2D(i.TEXTURE_2D,ie,0,0,L.width,L.height,$,L.data):t.compressedTexImage2D(i.TEXTURE_2D,ie,R,L.width,L.height,0,L.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ee?me&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,L.width,L.height,$,re,L.data):t.texImage2D(i.TEXTURE_2D,ie,R,L.width,L.height,0,$,re,L.data)}else if(A.isDataArrayTexture)if(ee){if(ue&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Oe,R,X.width,X.height,X.depth),me)if(A.layerUpdates.size>0){let ie=Cu(X.width,X.height,A.format,A.type);for(let Be of A.layerUpdates){let oe=X.data.subarray(Be*ie/X.data.BYTES_PER_ELEMENT,(Be+1)*ie/X.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Be,X.width,X.height,1,$,re,oe)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,X.width,X.height,X.depth,$,re,X.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,R,X.width,X.height,X.depth,0,$,re,X.data);else if(A.isData3DTexture)ee?(ue&&t.texStorage3D(i.TEXTURE_3D,Oe,R,X.width,X.height,X.depth),me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,X.width,X.height,X.depth,$,re,X.data)):t.texImage3D(i.TEXTURE_3D,0,R,X.width,X.height,X.depth,0,$,re,X.data);else if(A.isFramebufferTexture){if(ue)if(ee)t.texStorage2D(i.TEXTURE_2D,Oe,R,X.width,X.height);else{let ie=X.width,Be=X.height;for(let oe=0;oe<Oe;oe++)t.texImage2D(i.TEXTURE_2D,oe,R,ie,Be,0,$,re,null),ie>>=1,Be>>=1}}else if(A.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let ie=i.canvas;if(ie.getAttribute("content")!=="drawable"&&ie.setAttribute("content","drawable"),X.hasAttribute("drawable")||X.setAttribute("drawable",""),X.parentNode!==ie){ie.appendChild(X),g.add(A),ie.onpaint=Me=>{let Je=Me.changedElements;for(let et of g)Je.includes(et.image)&&(et.needsUpdate=!0)},ie.requestPaint();return}let Be;try{Be=ie.getElementImageDefaultSize(X)}catch(Me){if(Me.name!=="InvalidStateError")throw Me;ie.requestPaint();return}let oe=Math.ceil(Be.width),ce=Math.ceil(Be.height);if(oe===0||ce===0)return;(ue||I.__width!==oe||I.__height!==ce)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,oe,ce,0,i.RGBA,i.UNSIGNED_BYTE,null),I.__width=oe,I.__height=ce),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,X,{width:oe,height:ce}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Q.length>0){if(ee&&ue){let ie=je(Q[0]);t.texStorage2D(i.TEXTURE_2D,Oe,R,ie.width,ie.height)}for(let ie=0,Be=Q.length;ie<Be;ie++)L=Q[ie],ee?me&&t.texSubImage2D(i.TEXTURE_2D,ie,0,0,$,re,L):t.texImage2D(i.TEXTURE_2D,ie,R,$,re,L);A.generateMipmaps=!1}else if(ee){if(ue){let ie=je(X);t.texStorage2D(i.TEXTURE_2D,Oe,R,ie.width,ie.height)}me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,$,re,X)}else t.texImage2D(i.TEXTURE_2D,0,R,$,re,X);M(A)&&A.mipmapsAutoUpdate===!0&&w(P),q.__version=K.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function ke(I,A,se){if(A.image.length!==6)return;let P=yt(I,A),B=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,I.__webglTexture,i.TEXTURE0+se);let K=n.get(B);if(B.version!==K.__version||P===!0){t.activeTexture(i.TEXTURE0+se);let q=zt.getPrimaries(zt.workingColorSpace),G=A.colorSpace===gs?null:zt.getPrimaries(A.colorSpace),X=A.colorSpace===gs||q===G?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,X);let $=A.isCompressedTexture||A.image[0].isCompressedTexture,re=A.image[0]&&A.image[0].isDataTexture,R=[];for(let ce=0;ce<6;ce++)!$&&!re?R[ce]=y(A.image[ce],!0,s.maxCubemapSize):R[ce]=re?A.image[ce].image:A.image[ce],R[ce]=qe(A,R[ce]);let L=R[0],Q=r.convert(A.format,A.colorSpace),ee=r.convert(A.type),ue=v(A.internalFormat,Q,ee,A.normalized,A.colorSpace),me=A.isVideoTexture!==!0,Oe=K.__version===void 0||P===!0,ie=B.dataReady,Be=S(A,L);dt(i.TEXTURE_CUBE_MAP,A);let oe;if(A.isDepthTexture){if(ue=x(A.format===qi,A.type),Oe)if(me)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ue,L.width,L.height);else for(let ce=0;ce<6;ce++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ue,L.width,L.height,0,Q,ee,null)}else if($){me&&Oe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,ue,L.width,L.height);for(let ce=0;ce<6;ce++){oe=R[ce].mipmaps;for(let Me=0;Me<oe.length;Me++){let Je=oe[Me];A.format!==di?Q!==null?me?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,Je.width,Je.height,Q,Je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,ue,Je.width,Je.height,0,Je.data):ft("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,0,0,Je.width,Je.height,Q,ee,Je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me,ue,Je.width,Je.height,0,Q,ee,Je.data)}}}else{if(oe=A.mipmaps,me&&Oe){oe.length>0&&Be++;let ce=je(R[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Be,ue,ce.width,ce.height)}for(let ce=0;ce<6;ce++)if(re){me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,R[ce].width,R[ce].height,Q,ee,R[ce].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ue,R[ce].width,R[ce].height,0,Q,ee,R[ce].data);for(let Me=0;Me<oe.length;Me++){let et=oe[Me].image[ce].image;me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,et.width,et.height,Q,ee,et.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,ue,et.width,et.height,0,Q,ee,et.data)}}else{me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,0,0,Q,ee,R[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0,ue,Q,ee,R[ce]);for(let Me=0;Me<oe.length;Me++){let Je=oe[Me];me?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,0,0,Q,ee,Je.image[ce]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+ce,Me+1,ue,Q,ee,Je.image[ce])}}}M(A)&&A.mipmapsAutoUpdate===!0&&w(i.TEXTURE_CUBE_MAP),K.__version=B.version,A.onUpdate&&A.onUpdate(A)}I.__version=A.version}function we(I,A,se,P,B,K){let q=r.convert(se.format,se.colorSpace),G=r.convert(se.type),X=v(se.internalFormat,q,G,se.normalized,se.colorSpace),$=n.get(A),re=n.get(se);if(re.__renderTarget=A,!$.__hasExternalTextures){let R=Math.max(1,A.width>>K),L=Math.max(1,A.height>>K);B===i.TEXTURE_3D||B===i.TEXTURE_2D_ARRAY?t.texImage3D(B,K,X,R,L,A.depth,0,q,G,null):t.texImage2D(B,K,X,R,L,0,q,G,null)}t.bindFramebuffer(i.FRAMEBUFFER,I),Te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,P,B,re.__webglTexture,0,Nt(A)):(B===i.TEXTURE_2D||B>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&B<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,P,B,re.__webglTexture,K),t.bindFramebuffer(i.FRAMEBUFFER,null)}function lt(I,A,se){if(i.bindRenderbuffer(i.RENDERBUFFER,I),A.depthBuffer){let P=A.depthTexture,B=P&&P.isDepthTexture?P.type:null,K=x(A.stencilBuffer,B),q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;Te(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(A),K,A.width,A.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(A),K,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,K,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,q,i.RENDERBUFFER,I)}else{let P=A.textures;for(let B=0;B<P.length;B++){let K=P[B],q=r.convert(K.format,K.colorSpace),G=r.convert(K.type),X=v(K.internalFormat,q,G,K.normalized,K.colorSpace);Te(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Nt(A),X,A.width,A.height):se?i.renderbufferStorageMultisample(i.RENDERBUFFER,Nt(A),X,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,X,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Qe(I,A,se){let P=A.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,I),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let B=n.get(A.depthTexture);B.__renderTarget=A;let K=P?A.depthTexture.image[0]:A.depthTexture.image;(!B.__webglTexture||K.width!==A.width||K.height!==A.height)&&(K.width=A.width,K.height=A.height,A.depthTexture.needsUpdate=!0),P?Pe(A.depthTexture,0):ve(A.depthTexture,0);let q=B.__webglTexture,G=Nt(A),X=P?i.TEXTURE_CUBE_MAP_POSITIVE_X+se:i.TEXTURE_2D,$=A.depthTexture.format===qi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(A.depthTexture.format===Gi)Te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,X,q,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,$,X,q,0);else if(A.depthTexture.format===qi)Te(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,X,q,0,G):i.framebufferTexture2D(i.FRAMEBUFFER,$,X,q,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Mt(I){let A=n.get(I),se=I.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==I.depthTexture){let P=I.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),P){let B=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,P.removeEventListener("dispose",B)};P.addEventListener("dispose",B),A.__depthDisposeCallback=B}A.__boundDepthTexture=P}if(I.depthTexture&&!A.__autoAllocateDepthBuffer)if(se)for(let P=0;P<6;P++)Qe(A.__webglFramebuffer[P],I,P);else I.texture.mipmaps.length>0?Qe(A.__webglFramebuffer[0],I,0):Qe(A.__webglFramebuffer,I,0);else if(se){A.__webglDepthbuffer=[];for(let P=0;P<6;P++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[P]),A.__webglDepthbuffer[P]===void 0)A.__webglDepthbuffer[P]=i.createRenderbuffer(),lt(A.__webglDepthbuffer[P],I,!1);else{let B=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer[P];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,K)}}else if(I.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),lt(A.__webglDepthbuffer,I,!1);else{let B=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,B,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pt(I,A,se){let P=n.get(I);A!==void 0&&we(P.__webglFramebuffer,I,I.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),se!==void 0&&Mt(I)}function At(I){let A=I.texture,se=n.get(I),P=n.get(A);I.addEventListener("dispose",V),O(I);let B=I.textures,K=I.isWebGLCubeRenderTarget===!0,q=B.length>1;if(q||(P.__webglTexture===void 0&&(P.__webglTexture=i.createTexture()),P.__version=A.version,o.memory.textures++),K){se.__webglFramebuffer=[];for(let G=0;G<6;G++)if(A.mipmaps.length>0){se.__webglFramebuffer[G]=[];for(let X=0;X<A.mipmaps.length;X++)se.__webglFramebuffer[G][X]=i.createFramebuffer()}else se.__webglFramebuffer[G]=i.createFramebuffer()}else{if(A.mipmaps.length>0){se.__webglFramebuffer=[];for(let G=0;G<A.mipmaps.length;G++)se.__webglFramebuffer[G]=i.createFramebuffer()}else se.__webglFramebuffer=i.createFramebuffer();if(q)for(let G=0,X=B.length;G<X;G++){let $=n.get(B[G]);$.__webglTexture===void 0&&($.__webglTexture=i.createTexture(),o.memory.textures++)}if(I.samples>0&&Te(I)===!1){se.__webglMultisampledFramebuffer=i.createFramebuffer(),se.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,se.__webglMultisampledFramebuffer);for(let G=0;G<B.length;G++){let X=B[G];se.__webglColorRenderbuffer[G]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,se.__webglColorRenderbuffer[G]);let $=r.convert(X.format,X.colorSpace),re=r.convert(X.type),R=v(X.internalFormat,$,re,X.normalized,X.colorSpace,I.isXRRenderTarget===!0),L=Nt(I);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,R,I.width,I.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+G,i.RENDERBUFFER,se.__webglColorRenderbuffer[G])}i.bindRenderbuffer(i.RENDERBUFFER,null),I.depthBuffer&&(se.__webglDepthRenderbuffer=i.createRenderbuffer(),lt(se.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){t.bindTexture(i.TEXTURE_CUBE_MAP,P.__webglTexture),dt(i.TEXTURE_CUBE_MAP,A);for(let G=0;G<6;G++)if(A.mipmaps.length>0)for(let X=0;X<A.mipmaps.length;X++)we(se.__webglFramebuffer[G][X],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,X);else we(se.__webglFramebuffer[G],I,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+G,0);M(A)?w(i.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}else if(q){for(let G=0,X=B.length;G<X;G++){let $=B[G],re=n.get($),R=i.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(R=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(R,re.__webglTexture),dt(R,$),we(se.__webglFramebuffer,I,$,i.COLOR_ATTACHMENT0+G,R,0),M($)&&w(R)}t.unbindTexture()}else{let G=i.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(G=I.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,P.__webglTexture),dt(G,A),A.mipmaps.length>0)for(let X=0;X<A.mipmaps.length;X++)we(se.__webglFramebuffer[X],I,A,i.COLOR_ATTACHMENT0,G,X);else we(se.__webglFramebuffer,I,A,i.COLOR_ATTACHMENT0,G,0);M(A)?w(G):A.mipmaps.length>0&&i.texParameteri(G,i.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),t.unbindTexture()}I.depthBuffer&&Mt(I)}function F(I){let A=I.textures;for(let se=0,P=A.length;se<P;se++){let B=A[se];if(M(B)&&B.mipmapsAutoUpdate===!0){let K=T(I),q=n.get(B).__webglTexture;t.bindTexture(K,q),w(K),t.unbindTexture()}}}let Vt=[];function gt(I){if(I.samples>0){if(Te(I)===!1){let A=I.textures,se=I.width,P=I.height,B=i.COLOR_BUFFER_BIT,K=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=n.get(I),G=A.length>1;if(G)for(let $=0;$<A.length;$++)t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,q.__webglMultisampledFramebuffer),I.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglFramebuffer);for(let $=0;$<A.length;$++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(B|=i.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(B|=i.STENCIL_BUFFER_BIT)),G){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,q.__webglColorRenderbuffer[$]);let re=n.get(A[$]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,re,0)}i.blitFramebuffer(0,0,se,P,0,0,se,P,B,i.NEAREST),l===!0&&(Vt.length=0,Vt.push(i.COLOR_ATTACHMENT0+$),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&Vt.push(K),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Vt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),G)for(let $=0;$<A.length;$++){t.bindFramebuffer(i.FRAMEBUFFER,q.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,q.__webglColorRenderbuffer[$]);let re=n.get(A[$]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,q.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,re,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,q.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){let A=I.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Nt(I){return Math.min(s.maxSamples,I.samples)}function Te(I){let A=n.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Bt(I){let A=o.render.frame;d.get(I)!==A&&(d.set(I,A),I.update())}function qe(I,A){let se=I.colorSpace,P=I.format,B=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||se!==qs&&se!==gs&&(zt.getTransfer(se)===qt?(P!==di||B!==ii)&&ft("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ut("WebGLTextures: Unsupported texture color space:",se)),A}function je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=Se,this.resetTextureUnits=Y,this.getTextureUnits=fe,this.setTextureUnits=de,this.setTexture2D=ve,this.setTexture2DArray=Ee,this.setTexture3D=Xe,this.setTextureCube=Pe,this.rebindTextures=pt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=we,this.useMultisampledRTT=Te,this.dispose=Z}function Wy(i,e){function t(n,s=gs){let r,o=zt.getTransfer(s);if(n===ii)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===nl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===gu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===du)return i.BYTE;if(n===pu)return i.SHORT;if(n===$r)return i.UNSIGNED_SHORT;if(n===el)return i.INT;if(n===Pi)return i.UNSIGNED_INT;if(n===jn)return i.FLOAT;if(n===bn)return i.HALF_FLOAT;if(n===_u)return i.ALPHA;if(n===xu)return i.RGB;if(n===di)return i.RGBA;if(n===Gi)return i.DEPTH_COMPONENT;if(n===qi)return i.DEPTH_STENCIL;if(n===Jr)return i.RED;if(n===il)return i.RED_INTEGER;if(n===Fs)return i.RG;if(n===sl)return i.RG_INTEGER;if(n===rl)return i.RGBA_INTEGER;if(n===sa||n===ra||n===oa||n===aa)if(o===qt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===sa)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===sa)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ra)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===oa)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===aa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ol||n===al||n===cl||n===ll)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ol)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===al)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===cl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ll)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===hl||n===ul||n===fl||n===dl||n===pl||n===ca||n===ml)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===hl||n===ul)return o===qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===fl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===dl)return r.COMPRESSED_R11_EAC;if(n===pl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ca)return r.COMPRESSED_RG11_EAC;if(n===ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===gl||n===_l||n===xl||n===yl||n===vl||n===wl||n===Ml||n===Sl||n===bl||n===El||n===Tl||n===Al||n===Cl||n===Rl)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===gl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===_l)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===xl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===yl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===vl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ml)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Sl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===bl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===El)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Tl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Al)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Cl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Rl)return o===qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Il||n===Dl||n===Pl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===Il)return o===qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Dl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Pl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Ol||n===Ul||n===la||n===Nl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ul)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===la)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Nl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===sr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Xy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Hy=`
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

}`,ku=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Wo(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Yt({vertexShader:Xy,fragmentShader:Hy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Fe(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Vu=class extends Wi{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,d=null,g=null,c=null,u=null,f=null,m=typeof XRWebGLBinding<"u",p=new ku,_={},y=t.getContextAttributes(),M=null,w=null,T=[],v=[],x=new ge,S=null,O=null,C=new zn;C.viewport=new Jt;let N=new zn;N.viewport=new Jt;let V=[C,N],U=new Jc,H=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ve=T[te];return ve===void 0&&(ve=new Fr,T[te]=ve),ve.getTargetRaySpace()},this.getControllerGrip=function(te){let ve=T[te];return ve===void 0&&(ve=new Fr,T[te]=ve),ve.getGripSpace()},this.getHand=function(te){let ve=T[te];return ve===void 0&&(ve=new Fr,T[te]=ve),ve.getHandSpace()};function he(te){let ve=v.indexOf(te.inputSource);if(ve===-1)return;let Ee=T[ve];Ee!==void 0&&(Ee.update(te.inputSource,te.frame,h||o),Ee.dispatchEvent({type:te.type,data:te.inputSource}))}function W(){s.removeEventListener("select",he),s.removeEventListener("selectstart",he),s.removeEventListener("selectend",he),s.removeEventListener("squeeze",he),s.removeEventListener("squeezestart",he),s.removeEventListener("squeezeend",he),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",j);for(let te=0;te<T.length;te++){let ve=v[te];ve!==null&&(v[te]=null,T[te].disconnect(ve))}H=null,Z=null,p.reset();for(let te in _)delete _[te];if(e.setRenderTarget(M),u=null,c=null,g=null,s=null,w=null,Se.stop(),n.isPresenting=!1,e.setPixelRatio(S),e.setSize(x.width,x.height,!1),O!==null){let te=O.camera;te.fov=O.fov,te.zoom=O.zoom,te.updateProjectionMatrix(),O=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){r=te,n.isPresenting===!0&&ft("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,n.isPresenting===!0&&ft("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(te){h=te},this.getBaseLayer=function(){return c!==null?c:u},this.getBinding=function(){return g===null&&m&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(te){if(s=te,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",he),s.addEventListener("selectstart",he),s.addEventListener("selectend",he),s.addEventListener("squeeze",he),s.addEventListener("squeezestart",he),s.addEventListener("squeezeend",he),s.addEventListener("end",W),s.addEventListener("inputsourceschange",j),y.xrCompatible!==!0&&await t.makeXRCompatible(),S=e.getPixelRatio(),e.getSize(x),m&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ee=null,Xe=null,Pe=null;y.depth&&(Pe=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ee=y.stencil?qi:Gi,Xe=y.stencil?sr:Pi);let Ye={colorFormat:t.RGBA8,depthFormat:Pe,scaleFactor:r};g=this.getBinding(),c=g.createProjectionLayer(Ye),s.updateRenderState({layers:[c]}),e.setPixelRatio(1),e.setSize(c.textureWidth,c.textureHeight,!1),w=new _n(c.textureWidth,c.textureHeight,{format:di,type:ii,depthTexture:new us(c.textureWidth,c.textureHeight,Xe,void 0,void 0,void 0,void 0,void 0,void 0,Ee),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let Ee={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,t,Ee),s.updateRenderState({baseLayer:u}),e.setPixelRatio(1),e.setSize(u.framebufferWidth,u.framebufferHeight,!1),w=new _n(u.framebufferWidth,u.framebufferHeight,{format:di,type:ii,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),Se.setContext(s),Se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(te){for(let ve=0;ve<te.removed.length;ve++){let Ee=te.removed[ve],Xe=v.indexOf(Ee);Xe>=0&&(v[Xe]=null,T[Xe].disconnect(Ee))}for(let ve=0;ve<te.added.length;ve++){let Ee=te.added[ve],Xe=v.indexOf(Ee);if(Xe===-1){for(let Ye=0;Ye<T.length;Ye++)if(Ye>=v.length){v.push(Ee),Xe=Ye;break}else if(v[Ye]===null){v[Ye]=Ee,Xe=Ye;break}if(Xe===-1)break}let Pe=T[Xe];Pe&&Pe.connect(Ee)}}function k(te,ve){ve===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ve.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(s===null)return;let ve=te.near,Ee=te.far;p.texture!==null&&(p.depthNear>0&&(ve=p.depthNear),p.depthFar>0&&(Ee=p.depthFar)),U.near=N.near=C.near=ve,U.far=N.far=C.far=Ee,(H!==U.near||Z!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),H=U.near,Z=U.far),U.layers.mask=te.layers.mask|6,C.layers.mask=U.layers.mask&-5,N.layers.mask=U.layers.mask&-3;let Xe=te.parent,Pe=U.cameras;k(U,Xe);for(let Ye=0;Ye<Pe.length;Ye++)k(Pe[Ye],Xe);U.projectionMatrix.copy(C.projectionMatrix),U.projectionMatrixInverse.copy(C.projectionMatrixInverse),O===null&&te.isPerspectiveCamera&&(O={camera:te,fov:te.fov,zoom:te.zoom}),Y(te,U,Xe)};function Y(te,ve,Ee){Ee===null?te.matrix.copy(ve.matrixWorld):(te.matrix.copy(Ee.matrixWorld),te.matrix.invert(),te.matrix.multiply(ve.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ve.projectionMatrix),te.projectionMatrixInverse.copy(ve.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Ac*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(c===null&&u===null))return l},this.setFoveation=function(te){l=te,c!==null&&(c.fixedFoveation=te),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=te)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(te){return _[te]};let fe=null;function de(te,ve){if(d=ve.getViewerPose(h||o),f=ve,d!==null){let Ee=d.views;u!==null&&(e.setRenderTargetFramebuffer(w,u.framebuffer),e.setRenderTarget(w));let Xe=!1;Ee.length!==U.cameras.length&&(U.cameras.length=0,Xe=!0);for(let Ve=0;Ve<Ee.length;Ve++){let dt=Ee[Ve],yt=null;if(u!==null)yt=u.getViewport(dt);else{let Ie=g.getViewSubImage(c,dt);yt=Ie.viewport,Ve===0&&(e.setRenderTargetTextures(w,Ie.colorTexture,Ie.depthStencilTexture),e.setRenderTarget(w))}let pe=V[Ve];pe===void 0&&(pe=new zn,pe.layers.enable(Ve),pe.viewport=new Jt,V[Ve]=pe),pe.matrix.fromArray(dt.transform.matrix),pe.matrix.decompose(pe.position,pe.quaternion,pe.scale),pe.projectionMatrix.fromArray(dt.projectionMatrix),pe.projectionMatrixInverse.copy(pe.projectionMatrix).invert(),pe.viewport.set(yt.x,yt.y,yt.width,yt.height),Ve===0&&(U.matrix.copy(pe.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),Xe===!0&&U.cameras.push(pe)}let Pe=s.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&m){g=n.getBinding();let Ve=g.getDepthInformation(Ee[0]);Ve&&Ve.isValid&&Ve.texture&&p.init(Ve,s.renderState)}if(Pe&&Pe.includes("camera-access")&&m){e.state.unbindTexture(),g=n.getBinding();for(let Ve=0;Ve<Ee.length;Ve++){let dt=Ee[Ve].camera;if(dt){let yt=_[dt];yt||(yt=new Wo,_[dt]=yt);let pe=g.getCameraImage(dt);yt.sourceTexture=pe}}}}for(let Ee=0;Ee<T.length;Ee++){let Xe=v[Ee],Pe=T[Ee];Xe!==null&&Pe!==void 0&&Pe.update(Xe,ve,h||o)}fe&&fe(te,ve),ve.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ve}),f=null}let Se=new pp;Se.setAnimationLoop(de),this.setAnimationLoop=function(te){fe=te},this.dispose=function(){}}},Yy=new ct,bp=new St;bp.set(-1,0,0,0,1,0,0,0,1);function qy(i,e){function t(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,Eu(i)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function s(p,_,y,M,w){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),g(p,_)):_.isMeshPhongMaterial?(r(p,_),d(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),c(p,_),_.isMeshPhysicalMaterial&&u(p,_,w)):_.isMeshMatcapMaterial?(r(p,_),f(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),m(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(o(p,_),_.isLineDashedMaterial&&a(p,_)):_.isPointsMaterial?l(p,_,y,M):_.isSpriteMaterial?h(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,t(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===Nn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,t(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===Nn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,t(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,t(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,t(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let y=e.get(_),M=y.envMap,w=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Yy.makeRotationFromEuler(w)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bp),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,t(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,t(_.aoMap,p.aoMapTransform))}function o(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform))}function a(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,y,M){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*y,p.scale.value=M*.5,_.map&&(p.map.value=_.map,t(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,t(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,t(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function d(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function g(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function c(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,t(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,t(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function u(p,_,y){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,t(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,t(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,t(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,t(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,t(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,t(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===Nn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,t(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,t(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,t(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,t(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,t(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,t(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,t(_.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,_){_.matcap&&(p.matcap.value=_.matcap)}function m(p,_){let y=e.get(_).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ky(i,e,t,n){let s={},r={};function o(y,M){let w=M.program;n.uniformBlockBinding(y,w,s[y.id])}function a(y,M){let w=s[y.id];w===void 0&&(f(y),w=l(y),s[y.id]=w,y.addEventListener("dispose",p));let T=M.program;n.updateUBOMapping(y,T);let v=e.render.frame;r[y.id]!==v&&(h(y),r[y.id]=v)}function l(y){let M=i.createBuffer(),w=y.__size,T=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,M),i.bufferData(i.UNIFORM_BUFFER,w,T),i.bindBuffer(i.UNIFORM_BUFFER,null),M}function h(y){let M=s[y.id],w=y.uniforms,T=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let v=0,x=w.length;v<x;v++){let S=w[v];if(Array.isArray(S))for(let O=0,C=S.length;O<C;O++)d(S[O],v,O,T);else d(S,v,0,T)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,M,w,T){if(c(y,M,w,T)===!0){let v=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let O=0;O<x.length;O++){let C=x[O],N=m(C,!0);g(C,y.__data,S),S+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else g(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,v,y.__data)}}function g(y,M,w){typeof y=="number"||typeof y=="boolean"?M[w]=y:y.isMatrix3?(M[w]=y.elements[0],M[w+1]=y.elements[1],M[w+2]=y.elements[2],M[w+3]=0,M[w+4]=y.elements[3],M[w+5]=y.elements[4],M[w+6]=y.elements[5],M[w+7]=0,M[w+8]=y.elements[6],M[w+9]=y.elements[7],M[w+10]=y.elements[8],M[w+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-w),w):y.toArray(M,w)}function c(y,M,w,T){let v=y.value,x=M+"_"+w;if(Array.isArray(v)){T[x]===void 0&&(T[x]=[]);let S=T[x],O=!1;for(let C=0;C<v.length;C++)u(v[C],S,C)===!0&&(O=!0);return O}return u(v,T,x)}function u(y,M,w){if(M[w]===void 0)return typeof y=="number"||typeof y=="boolean"?M[w]=y:ArrayBuffer.isView(y)?M[w]=y.slice():M[w]=y.clone(),!0;{let T=M[w];if(typeof y=="number"||typeof y=="boolean"){if(T!==y)return M[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(T.equals(y)===!1)return T.copy(y),!0}}return!1}function f(y){let M=y.uniforms,w=0,T=16;for(let x=0,S=M.length;x<S;x++){let O=Array.isArray(M[x])?M[x]:[M[x]];for(let C=0,N=O.length;C<N;C++){let V=O[C],U=Array.isArray(V.value)?V.value:[V.value],H=Array.isArray(M[x])||Array.isArray(V.value),Z=w;for(let W=0,j=U.length;W<j;W++){let k=U[W],Y=m(k,H),fe=w%T,de=fe%Y.boundary,Se=fe+de;w+=de,Se!==0&&T-Se<Y.storage&&(w+=T-Se),W===0&&(Z=w),w+=Y.storage}let he=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new he((w-Z)/Float32Array.BYTES_PER_ELEMENT),V.__offset=Z}}let v=w%T;return v>0&&(w+=T-v),y.__size=w,y.__cache={},this}function m(y,M){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?ft("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):ft("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(y){let M=y.target;M.removeEventListener("dispose",p),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function _(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:_}}var Zy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ki=null;function Qy(){return Ki===null&&(Ki=new hs(Zy,16,16,Fs,bn),Ki.name="DFG_LUT",Ki.minFilter=Pn,Ki.magFilter=Pn,Ki.wrapS=Li,Ki.wrapT=Li,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}var Xl=class{constructor(e={}){let{canvas:t=Od(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:c=!1,outputBufferType:u=ii}=e;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let m=u,p=new Set([rl,sl,il]),_=new Set([ii,Pi,$r,sr,tl,nl]),y=new Uint32Array(4),M=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},T=null,v=null,x=[],S=[],O=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=vi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,N=!1,V=null,U=null,H=null,Z=null;this._outputColorSpace=un;let he=0,W=0,j=null,k=-1,Y=null,fe=new Jt,de=new Jt,Se=null,te=new Ce(0),ve=0,Ee=t.width,Xe=t.height,Pe=1,Ye=null,Ae=null,Ve=new Jt(0,0,Ee,Xe),dt=new Jt(0,0,Ee,Xe),yt=!1,pe=new Ts,Ie=new Dc,Re=!1,ke=!1,we=new ct,lt=new D,Qe=new Jt,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function At(){return j===null?Pe:1}let F=n;function Vt(b,z){return t.getContext(b,z)}let gt,Nt,Te,Bt,qe,je,I,A,se,P,B,K,q,G,X,$,re,R,L,Q,ee,ue,me;try{let b={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Be,!1),t.addEventListener("webglcontextrestored",oe,!1),t.addEventListener("webglcontextcreationerror",ce,!1),F===null){let z="webgl2";if(F=Vt(z,b),F===null)throw Vt(z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Oe()}catch(b){throw t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),ut("WebGLRenderer: "+b.message),b}function Oe(){gt=new a1(F),gt.init(),ee=new Wy(F,gt),Nt=new Qx(F,gt,e,ee),Te=new zy(F,gt),Nt.reversedDepthBuffer&&c&&Te.buffers.depth.setReversed(!0),U=F.createFramebuffer(),H=F.createFramebuffer(),Z=F.createFramebuffer(),Bt=new h1(F),qe=new Ay,je=new Gy(F,gt,Te,qe,Nt,ee,Bt),I=new o1(C),A=new lg(F),ue=new Kx(F,A),se=new c1(F,A,Bt,ue),P=new f1(F,se,A,ue,Bt),R=new u1(F,Nt,je),X=new $x(qe),B=new Ty(C,I,gt,Nt,ue,X),K=new qy(C,qe),q=new Ry,G=new Ny(gt),re=new qx(C,I,Te,P,f,l),$=new Ly(C,P,Nt),me=new Ky(F,Bt,Nt,Te),L=new Zx(F,gt,Bt),Q=new l1(F,gt,Bt),Bt.programs=B.programs,C.capabilities=Nt,C.extensions=gt,C.properties=qe,C.renderLists=q,C.shadowMap=$,C.state=Te,C.info=Bt}m!==ii&&(O=new p1(m,t.width,t.height,a,s,r));let ie=new Vu(C,F);this.xr=ie,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let b=gt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=gt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Pe},this.setPixelRatio=function(b){b===void 0||b===Pe||(Pe=b,this.setSize(Ee,Xe,!1))},this.getSize=function(b){return b.set(Ee,Xe)},this.setSize=function(b,z,le=!0){if(ie.isPresenting){ft("WebGLRenderer: Can't change size while VR device is presenting.");return}Ee=b,Xe=z,t.width=Math.floor(b*Pe),t.height=Math.floor(z*Pe),le===!0&&(t.style.width=b+"px",t.style.height=z+"px"),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.getDrawingBufferSize=function(b){return b.set(Ee*Pe,Xe*Pe).floor()},this.setDrawingBufferSize=function(b,z,le){Ee=b,Xe=z,Pe=le,t.width=Math.floor(b*le),t.height=Math.floor(z*le),O!==null&&O.setSize(t.width,t.height),this.setViewport(0,0,b,z)},this.setEffects=function(b){if(m===ii){ut("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let z=0;z<b.length;z++)if(b[z].isOutputPass===!0){ft("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}O.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(fe)},this.getViewport=function(b){return b.copy(Ve)},this.setViewport=function(b,z,le,ne){b.isVector4?Ve.set(b.x,b.y,b.z,b.w):Ve.set(b,z,le,ne),Te.viewport(fe.copy(Ve).multiplyScalar(At()).round())},this.getScissor=function(b){return b.copy(dt)},this.setScissor=function(b,z,le,ne){b.isVector4?dt.set(b.x,b.y,b.z,b.w):dt.set(b,z,le,ne),Te.scissor(de.copy(dt).multiplyScalar(At()).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(b){Te.setScissorTest(yt=b)},this.setOpaqueSort=function(b){Ye=b},this.setTransparentSort=function(b){Ae=b},this.getClearColor=function(b){return b.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor(...arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha(...arguments)},this.clear=function(b=!0,z=!0,le=!0){let ne=0;if(b){let ae=!1;if(j!==null){let Ue=j.texture.format;ae=p.has(Ue)}if(ae){let Ue=j.texture.type,He=_.has(Ue),Ne=re.getClearColor(),Le=re.getClearAlpha(),at=Ne.r,mt=Ne.g,Lt=Ne.b;He?(y[0]=at,y[1]=mt,y[2]=Lt,y[3]=Le,F.clearBufferuiv(F.COLOR,0,y)):(M[0]=at,M[1]=mt,M[2]=Lt,M[3]=Le,F.clearBufferiv(F.COLOR,0,M))}else ne|=F.COLOR_BUFFER_BIT}z&&(ne|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),le&&(ne|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ne!==0&&F.clear(ne)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),V=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Be,!1),t.removeEventListener("webglcontextrestored",oe,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),O!==null&&O.dispose(),re.dispose(),q.dispose(),G.dispose(),je.dispose(),qe.dispose(),I.dispose(),P.dispose(),se.dispose(),ue.dispose(),me.dispose(),B.dispose(),ie.dispose(),ie.removeEventListener("sessionstart",be),ie.removeEventListener("sessionend",ze),Ze.stop()};function Be(b){b.preventDefault(),Uo("WebGLRenderer: Context Lost."),N=!0}function oe(){Uo("WebGLRenderer: Context Restored."),N=!1;let b=Bt.autoReset,z=$.enabled,le=$.autoUpdate,ne=$.needsUpdate,ae=$.type;Oe(),Bt.autoReset=b,$.enabled=z,$.autoUpdate=le,$.needsUpdate=ne,$.type=ae}function ce(b){ut("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Me(b){let z=b.target;z.removeEventListener("dispose",Me),Je(z)}function Je(b){et(b),qe.remove(b)}function et(b){let z=qe.get(b).programs;z!==void 0&&(z.forEach(function(le){B.releaseProgram(le)}),(b.isShaderMaterial||b.isNodeMaterial)&&B.releaseShaderCache(b))}this.renderBufferDirect=function(b,z,le,ne,ae,Ue){z===null&&(z=Mt);let He=ae.isMesh&&ae.matrixWorld.determinantAffine()<0,Ne=ti(b,z,le,ne,ae);Te.setMaterial(ne,He);let Le=le.index,at=1;if(ne.wireframe===!0){if(Le=se.getWireframeAttribute(le),Le===void 0)return;at=2}let mt=le.drawRange,Lt=le.attributes.position,rt=mt.start*at,kt=(mt.start+mt.count)*at;Ue!==null&&(rt=Math.max(rt,Ue.start*at),kt=Math.min(kt,(Ue.start+Ue.count)*at)),Le!==null?(rt=Math.max(rt,0),kt=Math.min(kt,Le.count)):Lt!=null&&(rt=Math.max(rt,0),kt=Math.min(kt,Lt.count));let pn=kt-rt;if(pn<0||pn===1/0)return;ue.setup(ae,ne,Ne,le,Le);let jt,$t=L;if(Le!==null&&(jt=A.get(Le),$t=Q,$t.setIndex(jt)),ae.isMesh)ne.wireframe===!0?(Te.setLineWidth(ne.wireframeLinewidth*At()),$t.setMode(F.LINES)):$t.setMode(F.TRIANGLES);else if(ae.isLine){let Fn=ne.linewidth;Fn===void 0&&(Fn=1),Te.setLineWidth(Fn*At()),ae.isLineSegments?$t.setMode(F.LINES):ae.isLineLoop?$t.setMode(F.LINE_LOOP):$t.setMode(F.LINE_STRIP)}else ae.isPoints?$t.setMode(F.POINTS):ae.isSprite&&$t.setMode(F.TRIANGLES);if(ae.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))$t.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Fn=ae._multiDrawStarts,nt=ae._multiDrawCounts,Zn=ae._multiDrawCount,Ht=Le?A.get(Le).bytesPerElement:1,Ls=qe.get(ne).currentProgram.getUniforms();for(let kn=0;kn<Zn;kn++)Ls.setValue(F,"_gl_DrawID",kn),$t.render(Fn[kn]/Ht,nt[kn])}else if(ae.isInstancedMesh)$t.renderInstances(rt,pn,ae.count);else if(le.isInstancedBufferGeometry){let Fn=le._maxInstanceCount!==void 0?le._maxInstanceCount:1/0,nt=Math.min(le.instanceCount,Fn);$t.renderInstances(rt,pn,nt)}else $t.render(rt,pn)};function J(b,z,le,ne){V!==null&&b.isNodeMaterial&&V.setObject(ne,b),Re===!0&&X.setState(b,le,!1),b.transparent===!0&&b.side===xt&&b.forceSinglePass===!1?(b.side=Nn,b.needsUpdate=!0,_t(b,z,ne),b.side=Yi,b.needsUpdate=!0,_t(b,z,ne),b.side=xt):_t(b,z,ne)}this.compile=function(b,z,le=null){le===null&&(le=b),V!==null&&V.renderStart(b,z,le),v=G.get(le),v.init(z),S.push(v),le.traverseVisible(function(ae){ae.isLight&&ae.layers.test(z.layers)&&(v.pushLight(ae),ae.castShadow&&v.pushShadow(ae))}),b!==le&&b.traverseVisible(function(ae){ae.isLight&&ae.layers.test(z.layers)&&(v.pushLight(ae),ae.castShadow&&v.pushShadow(ae))}),v.setupLights(),V!==null&&V.updateLights(v.state.lightsArray),ke=this.localClippingEnabled,Re=X.init(this.clippingPlanes,ke),Re===!0&&X.setGlobalState(this.clippingPlanes,z),V!==null&&$.render(v.state.shadowsArray,le,z);let ne=new Set;return b.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Ue=ae.material;if(Ue)if(Array.isArray(Ue))for(let He=0;He<Ue.length;He++){let Ne=Ue[He];J(Ne,le,z,ae),ne.add(Ne)}else J(Ue,le,z,ae),ne.add(Ue)}),v=S.pop(),V!==null&&V.renderEnd(),ne},this.compileAsync=function(b,z,le=null){let ne=this.compile(b,z,le);return new Promise(ae=>{function Ue(){if(ne.forEach(function(He){let Le=qe.get(He).currentProgram;(Le===void 0||Le.isReady())&&ne.delete(He)}),ne.size===0){ae(b);return}setTimeout(Ue,10)}gt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let _e=null;function xe(b){_e&&_e(b)}function be(){Ze.stop()}function ze(){Ze.start()}let Ze=new pp;Ze.setAnimationLoop(xe),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(b){_e=b,ie.setAnimationLoop(b),b===null?Ze.stop():Ze.start()},ie.addEventListener("sessionstart",be),ie.addEventListener("sessionend",ze),this.render=function(b,z){if(z!==void 0&&z.isCamera!==!0){ut("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;V!==null&&V.renderStart(b,z);let le=ie.enabled===!0&&ie.isPresenting===!0,ne=O!==null&&(j===null||le)&&O.begin(C,j);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),ie.enabled===!0&&ie.isPresenting===!0&&(O===null||O.isCompositing()===!1)&&(ie.cameraAutoUpdate===!0&&ie.updateCamera(z),z=ie.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,z,j),v=G.get(b,S.length),v.init(z),v.state.textureUnits=je.getTextureUnits(),S.push(v),we.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),z.isArrayCamera?Ie.setFromArrayCamera(z):pe.setFromProjectionMatrix(we,gi,z.reversedDepth),ke=this.localClippingEnabled,Re=X.init(this.clippingPlanes,ke),T=q.get(b,x.length),T.init(),x.push(T),this.info.render.frame++,ie.enabled===!0&&ie.isPresenting===!0){let He=C.xr.getDepthSensingMesh();He!==null&&De(He,z,-1/0,C.sortObjects)}De(b,z,0,C.sortObjects),T.finish(),V!==null&&V.updateLights(v.state.lightsArray),C.sortObjects===!0&&T.sort(Ye,Ae),pt=ie.enabled===!1||ie.isPresenting===!1||ie.hasDepthSensing()===!1,pt&&re.addToRenderList(T,b),this.info.autoReset===!0&&this.info.reset(),Re===!0&&X.beginShadows();let ae=v.state.shadowsArray;if($.render(ae,b,z),Re===!0&&X.endShadows(),(ne&&O.hasRenderPass())===!1){let He=T.opaque,Ne=T.transmissive;if(v.setupLights(),z.isArrayCamera){let Le=z.cameras;if(Ne.length>0)for(let at=0,mt=Le.length;at<mt;at++){let Lt=Le[at];Wt(He,Ne,b,Lt)}pt&&re.render(b);for(let at=0,mt=Le.length;at<mt;at++){let Lt=Le[at];bt(T,b,Lt,Lt.viewport)}}else Ne.length>0&&Wt(He,Ne,b,z),pt&&re.render(b),bt(T,b,z)}j!==null&&W===0&&(je.updateMultisampleRenderTarget(j),je.updateRenderTargetMipmap(j)),ne&&O.end(C),b.isScene===!0&&b.onAfterRender(C,b,z),ue.resetDefaultState(),k=-1,Y=null,S.pop(),S.length>0?(v=S[S.length-1],je.setTextureUnits(v.state.textureUnits),Re===!0&&X.setGlobalState(C.clippingPlanes,v.state.camera)):v=null,x.pop(),x.length>0?T=x[x.length-1]:T=null,V!==null&&V.renderEnd()};function De(b,z,le,ne){if(b.visible===!1)return;if(b.layers.test(z.layers)){if(b.isGroup)le=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(z);else if(b.isLight)v.pushLight(b),b.castShadow&&v.pushShadow(b);else if(b.isSprite){let He=z.isArrayCamera?Ie:pe;if(!b.frustumCulled||b.intersectsFrustum(He)){ne&&Qe.setFromMatrixPosition(b.matrixWorld).applyMatrix4(we);let Ne=P.update(b),Le=b.material;Le.visible&&T.push(b,Ne,Le,le,Qe.z,null,z)}}else if(b.isMesh||b.isLine||b.isPoints){let He=z.isArrayCamera?Ie:pe;if(!b.frustumCulled||b.intersectsFrustum(He)){let Ne=P.update(b),Le=b.material;if(ne&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Qe.copy(b.boundingSphere.center)):(Ne.boundingSphere===null&&Ne.computeBoundingSphere(),Qe.copy(Ne.boundingSphere.center)),Qe.applyMatrix4(b.matrixWorld).applyMatrix4(we)),Array.isArray(Le)){let at=Ne.groups;for(let mt=0,Lt=at.length;mt<Lt;mt++){let rt=at[mt],kt=Le[rt.materialIndex];kt&&kt.visible&&T.push(b,Ne,kt,le,Qe.z,rt,z)}}else Le.visible&&T.push(b,Ne,Le,le,Qe.z,null,z)}}}let Ue=b.children;for(let He=0,Ne=Ue.length;He<Ne;He++)De(Ue[He],z,le,ne)}function bt(b,z,le,ne){let{opaque:ae,transmissive:Ue,transparent:He}=b;v.setupLightsView(le),Re===!0&&X.setGlobalState(C.clippingPlanes,le),ne&&Te.viewport(fe.copy(ne)),ae.length>0&&Et(ae,z,le),Ue.length>0&&Et(Ue,z,le),He.length>0&&Et(He,z,le),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Wt(b,z,le,ne){if((le.isScene===!0?le.overrideMaterial:null)!==null)return;if(v.state.transmissionRenderTarget[ne.id]===void 0){let rt=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");v.state.transmissionRenderTarget[ne.id]=new _n(1,1,{generateMipmaps:!0,type:rt?bn:ii,minFilter:ms,samples:Math.max(4,Nt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:zt.workingColorSpace})}let Ue=v.state.transmissionRenderTarget[ne.id],He=ne.viewport||fe;Ue.setSize(He.z*C.transmissionResolutionScale,He.w*C.transmissionResolutionScale);let Ne=C.getRenderTarget(),Le=C.getActiveCubeFace(),at=C.getActiveMipmapLevel();C.setRenderTarget(Ue),C.getClearColor(te),ve=C.getClearAlpha(),ve<1&&C.setClearColor(16777215,.5),C.clear(),pt&&re.render(le);let mt=C.toneMapping;C.toneMapping=vi;let Lt=ne.viewport;if(ne.viewport!==void 0&&(ne.viewport=void 0),v.setupLightsView(ne),Re===!0&&X.setGlobalState(C.clippingPlanes,ne),Et(b,le,ne),je.updateMultisampleRenderTarget(Ue),je.updateRenderTargetMipmap(Ue),gt.has("WEBGL_multisampled_render_to_texture")===!1){let rt=!1;for(let kt=0,pn=z.length;kt<pn;kt++){let jt=z[kt],{object:$t,geometry:Fn,material:nt,group:Zn}=jt;if(nt.side===xt&&$t.layers.test(ne.layers)){let Ht=nt.side;nt.side=Nn,nt.needsUpdate=!0,ht($t,le,ne,Fn,nt,Zn),nt.side=Ht,nt.needsUpdate=!0,rt=!0}}rt===!0&&(je.updateMultisampleRenderTarget(Ue),je.updateRenderTargetMipmap(Ue))}C.setRenderTarget(Ne,Le,at),C.setClearColor(te,ve),Lt!==void 0&&(ne.viewport=Lt),C.toneMapping=mt}function Et(b,z,le){let ne=z.isScene===!0?z.overrideMaterial:null;for(let ae=0,Ue=b.length;ae<Ue;ae++){let He=b[ae],{object:Ne,geometry:Le,group:at}=He,mt=He.material;mt.allowOverride===!0&&ne!==null&&(mt=ne),Ne.layers.test(le.layers)&&ht(Ne,z,le,Le,mt,at)}}function ht(b,z,le,ne,ae,Ue){V!==null&&ae.isNodeMaterial&&V.setObject(b,ae),b.onBeforeRender(C,z,le,ne,ae,Ue),b.modelViewMatrix.multiplyMatrices(le.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),ae.onBeforeRender(C,z,le,ne,b,Ue),ae.transparent===!0&&ae.side===xt&&ae.forceSinglePass===!1?(ae.side=Nn,ae.needsUpdate=!0,C.renderBufferDirect(le,z,ne,ae,b,Ue),ae.side=Yi,ae.needsUpdate=!0,C.renderBufferDirect(le,z,ne,ae,b,Ue),ae.side=xt):C.renderBufferDirect(le,z,ne,ae,b,Ue),b.onAfterRender(C,z,le,ne,ae,Ue)}function Ft(b){let z=0;for(let le of b)le.texture!==null&&z++;return z}function _t(b,z,le){z.isScene!==!0&&(z=Mt);let ne=qe.get(b),ae=v.state.lights,Ue=v.state.shadowsArray,He=ae.state.version,Ne=B.getParameters(b,ae.state,Ue,z,le,v.state.lightProbeGridArray),Le=B.getProgramCacheKey(Ne),at=ne.programs;ne.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?z.environment:null,ne.fog=z.fog;let mt=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;ne.envMap=I.get(b.envMap||ne.environment,mt),ne.envMapRotation=ne.environment!==null&&b.envMap===null?z.environmentRotation:b.envMapRotation,at===void 0&&(b.addEventListener("dispose",Me),at=new Map,ne.programs=at,ne.programVariants=new Map);let Lt=at.get(Le);if(Lt!==void 0){if(ne.currentProgram===Lt&&ne.lightsStateVersion===He)return In(b,Ne),Lt}else Ne.uniforms=B.getUniforms(b),V!==null&&b.isNodeMaterial&&V.build(b,le,Ne),b.onBeforeCompile(Ne,C),Lt=B.acquireProgram(Ne,Le),at.set(Le,Lt),ne.uniforms=Ne.uniforms;let rt=ne.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(rt.clippingPlanes=X.uniform),In(b,Ne),ne.needsLights=vt(b),ne.lightsStateVersion=He,ne.needsLights&&(rt.ambientLightColor.value=ae.state.ambient,rt.sunLights.value=ae.state.sun,rt.sunLightShadows.value=ae.state.sunShadow,rt.directionalLights.value=ae.state.directional,rt.directionalLightShadows.value=ae.state.directionalShadow,rt.spotLights.value=ae.state.spot,rt.spotLightShadows.value=ae.state.spotShadow,rt.rectAreaLights.value=ae.state.rectArea,rt.ltc_1.value=ae.state.rectAreaLTC1,rt.ltc_2.value=ae.state.rectAreaLTC2,rt.pointLights.value=ae.state.point,rt.pointLightShadows.value=ae.state.pointShadow,rt.hemisphereLights.value=ae.state.hemi,rt.sunShadowMatrix.value=ae.state.sunShadowMatrix,rt.sunShadowCascade.value=ae.state.sunShadowCascade,rt.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,rt.spotLightMatrix.value=ae.state.spotLightMatrix,rt.spotLightMap.value=ae.state.spotLightMap,rt.pointShadowMatrix.value=ae.state.pointShadowMatrix),ne.numLightProbeGrids=Ft(v.state.lightProbeGridArray),ne.currentProgram=Lt,ne.uniformsList=null,Lt}function Qt(b,z,le,ne,ae){let Ue=qe.get(b),He=Ue.currentProgram.id+","+ne+","+ae,Ne=Ue.programVariants.get(He);return Ne===void 0?(Ne=_t(b,z,le),Ue.programVariants.set(He,Ne)):(Ue.currentProgram=Ne,Ue.uniformsList=null,Ue.outputColorSpace=ne,Ue.toneMapping=ae),Ne}function dn(b){if(b.uniformsList===null){let z=b.currentProgram.getUniforms();b.uniformsList=jr.seqWithValue(z.seq,b.uniforms)}return b.uniformsList}function In(b,z){let le=qe.get(b);le.outputColorSpace=z.outputColorSpace,le.batching=z.batching,le.batchingColor=z.batchingColor,le.instancing=z.instancing,le.instancingColor=z.instancingColor,le.instancingMorph=z.instancingMorph,le.skinning=z.skinning,le.morphTargets=z.morphTargets,le.morphNormals=z.morphNormals,le.morphColors=z.morphColors,le.morphTargetsCount=z.morphTargetsCount,le.numClippingPlanes=z.numClippingPlanes,le.numIntersection=z.numClipIntersection,le.vertexAlphas=z.vertexAlphas,le.vertexTangents=z.vertexTangents,le.toneMapping=z.toneMapping}function ti(b,z,le,ne,ae){z.isScene!==!0&&(z=Mt),je.resetTextureUnits();let Ue=z.fog,He=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial?z.environment:null,Ne=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:zt.workingColorSpace,Le=ne.isMeshStandardMaterial||ne.isMeshLambertMaterial&&!ne.envMap||ne.isMeshPhongMaterial&&!ne.envMap,at=I.get(ne.envMap||He,Le),mt=ne.vertexColors===!0&&!!le.attributes.color&&le.attributes.color.itemSize===4,Lt=!!le.attributes.tangent&&(!!ne.normalMap||ne.anisotropy>0),rt=!!le.morphAttributes.position,kt=!!le.morphAttributes.normal,pn=!!le.morphAttributes.color,jt=vi;ne.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(jt=C.toneMapping);let $t=le.morphAttributes.position||le.morphAttributes.normal||le.morphAttributes.color,Fn=$t!==void 0?$t.length:0,nt=qe.get(ne),Zn=v.state.lights;if(Re===!0&&(ke===!0||b!==Y)){let tn=b===Y&&ne.id===k;X.setState(ne,b,tn)}let Ht=!1,Ls=!1;ne.version===nt.__version?nt.needsLights&&nt.lightsStateVersion!==Zn.state.version||ae.isBatchedMesh&&nt.batching===!1||!ae.isBatchedMesh&&nt.batching===!0||ae.isBatchedMesh&&nt.batchingColor===!0&&ae._colorsTexture===null||ae.isBatchedMesh&&nt.batchingColor===!1&&ae._colorsTexture!==null||ae.isInstancedMesh&&nt.instancing===!1||!ae.isInstancedMesh&&nt.instancing===!0||ae.isSkinnedMesh&&nt.skinning===!1||!ae.isSkinnedMesh&&nt.skinning===!0||ae.isInstancedMesh&&nt.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&nt.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&nt.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&nt.instancingMorph===!1&&ae.morphTexture!==null||nt.envMap!==at||ne.fog===!0&&nt.fog!==Ue||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==X.numPlanes||nt.numIntersection!==X.numIntersection)||nt.vertexAlphas!==mt||nt.vertexTangents!==Lt||nt.morphTargets!==rt||nt.morphNormals!==kt||nt.morphColors!==pn||nt.morphTargetsCount!==Fn||nt.numLightProbeGrids!==Ft(v.state.lightProbeGridArray)?Ht=!0:(nt.outputColorSpace!==Ne||nt.toneMapping!==jt)&&(Ls=!0):(Ht=!0,nt.__version=ne.version);let kn=nt.currentProgram;(Ht===!0||Ls===!0)&&(kn=Ls===!0?Qt(ne,z,ae,Ne,jt):_t(ne,z,ae),V&&ne.isNodeMaterial&&V.onUpdateProgram(ne,kn,nt));let Oa=!1,vs=!1,zs=!1,Xt=kn.getUniforms(),Dn=nt.uniforms;if(Te.useProgram(kn.program)&&(Oa=!0,vs=!0,zs=!0),ne.id!==k&&(k=ne.id,vs=!0),Oa||Y!==b){Te.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Xt.setValue(F,"projectionMatrix",b.projectionMatrix),Xt.setValue(F,"viewMatrix",b.matrixWorldInverse);let Sn=Xt.map.cameraPosition;Sn!==void 0&&Sn.setValue(F,lt.setFromMatrixPosition(b.matrixWorld)),Nt.logarithmicDepthBuffer&&Xt.setValue(F,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(ne.isMeshPhongMaterial||ne.isMeshToonMaterial||ne.isMeshLambertMaterial||ne.isMeshBasicMaterial||ne.isMeshStandardMaterial||ne.isShaderMaterial)&&Xt.setValue(F,"isOrthographic",b.isOrthographicCamera===!0),Y!==b&&(Y=b,vs=!0,zs=!0)}if(nt.needsLights&&(Zn.state.sunShadowMap.length>0&&Xt.setValue(F,"sunShadowMap",Zn.state.sunShadowMap,je),Zn.state.directionalShadowMap.length>0&&Xt.setValue(F,"directionalShadowMap",Zn.state.directionalShadowMap,je),Zn.state.spotShadowMap.length>0&&Xt.setValue(F,"spotShadowMap",Zn.state.spotShadowMap,je),Zn.state.pointShadowMap.length>0&&Xt.setValue(F,"pointShadowMap",Zn.state.pointShadowMap,je)),ae.isSkinnedMesh){Xt.setOptional(F,ae,"bindMatrix"),Xt.setOptional(F,ae,"bindMatrixInverse");let tn=ae.skeleton;tn&&(tn.boneTexture===null&&tn.computeBoneTexture(),Xt.setValue(F,"boneTexture",tn.boneTexture,je))}ae.isBatchedMesh&&(Xt.setOptional(F,ae,"batchingTexture"),Xt.setValue(F,"batchingTexture",ae._matricesTexture,je),Xt.setOptional(F,ae,"batchingIdTexture"),Xt.setValue(F,"batchingIdTexture",ae._indirectTexture,je),Xt.setOptional(F,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Xt.setValue(F,"batchingColorTexture",ae._colorsTexture,je));let bi=le.morphAttributes;if((bi.position!==void 0||bi.normal!==void 0||bi.color!==void 0)&&R.update(ae,le,kn),(vs||nt.receiveShadow!==ae.receiveShadow)&&(nt.receiveShadow=ae.receiveShadow,Xt.setValue(F,"receiveShadow",ae.receiveShadow)),(ne.isMeshStandardMaterial||ne.isMeshLambertMaterial||ne.isMeshPhongMaterial)&&ne.envMap===null&&z.environment!==null&&(Dn.envMapIntensity.value=z.environmentIntensity),Dn.dfgLUT!==void 0&&(Dn.dfgLUT.value=Qy()),vs){if(Xt.setValue(F,"toneMappingExposure",C.toneMappingExposure),nt.needsLights&&Bi(Dn,zs),Ue&&ne.fog===!0&&K.refreshFogUniforms(Dn,Ue),K.refreshMaterialUniforms(Dn,ne,Pe,Xe,v.state.transmissionRenderTarget[b.id]),nt.needsLights&&nt.numLightProbeGrids>0){let tn=w,Sn=0;for(let Fi of v.state.lightProbeGridArray)Fi.texture!==null&&(tn.textures[Sn]=Fi.texture,tn.min[Sn]=Fi.boundingBox.min,tn.max[Sn]=Fi.boundingBox.max,tn.resolution[Sn]=Fi.resolution,tn.intensity[Sn]=Fi.intensity,Sn++);for(let Fi in tn)tn[Fi].length=Sn;Dn.probesSH.value=tn.textures,Dn.probesMin.value=tn.min,Dn.probesMax.value=tn.max,Dn.probesResolution.value=tn.resolution,Dn.probesIntensity.value=tn.intensity}jr.upload(F,dn(nt),Dn,je)}if(ne.isShaderMaterial&&ne.uniformsNeedUpdate===!0&&(jr.upload(F,dn(nt),Dn,je),ne.uniformsNeedUpdate=!1),ne.isSpriteMaterial&&Xt.setValue(F,"center",ae.center),Xt.setValue(F,"modelViewMatrix",ae.modelViewMatrix),Xt.setValue(F,"normalMatrix",ae.normalMatrix),Xt.setValue(F,"modelMatrix",ae.matrixWorld),ne.uniformsGroups!==void 0){let tn=ne.uniformsGroups;for(let Sn=0,Fi=tn.length;Sn<Fi;Sn++){let hf=tn[Sn];me.update(hf,kn),me.bind(hf,kn)}}return kn}function Bi(b,z){b.ambientLightColor.needsUpdate=z,b.sunLights.needsUpdate=z,b.sunLightShadows.needsUpdate=z,b.directionalLights.needsUpdate=z,b.directionalLightShadows.needsUpdate=z,b.pointLights.needsUpdate=z,b.pointLightShadows.needsUpdate=z,b.spotLights.needsUpdate=z,b.spotLightShadows.needsUpdate=z,b.rectAreaLights.needsUpdate=z,b.hemisphereLights.needsUpdate=z}function vt(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return he},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(b,z,le){let ne=qe.get(b);ne.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,ne.__autoAllocateDepthBuffer===!1&&(ne.__useRenderToTexture=!1),qe.get(b.texture).__webglTexture=z,qe.get(b.depthTexture).__webglTexture=ne.__autoAllocateDepthBuffer?void 0:le,ne.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,z){let le=qe.get(b);le.__webglFramebuffer=z,le.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(b,z=0,le=0){j=b,he=z,W=le;let ne=null,ae=!1,Ue=!1;if(b){let Ne=qe.get(b);if(Ne.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(F.FRAMEBUFFER,Ne.__webglFramebuffer),fe.copy(b.viewport),de.copy(b.scissor),Se=b.scissorTest,Te.viewport(fe),Te.scissor(de),Te.setScissorTest(Se),k=-1;return}else if(Ne.__webglFramebuffer===void 0)je.setupRenderTarget(b);else if(Ne.__hasExternalTextures)je.rebindTextures(b,qe.get(b.texture).__webglTexture,qe.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let mt=b.depthTexture;if(Ne.__boundDepthTexture!==mt){if(mt!==null&&qe.has(mt)&&(b.width!==mt.image.width||b.height!==mt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");je.setupDepthRenderbuffer(b)}}let Le=b.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(Ue=!0);let at=qe.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(at[z])?ne=at[z][le]:ne=at[z],ae=!0):b.samples>0&&je.useMultisampledRTT(b)===!1?ne=qe.get(b).__webglMultisampledFramebuffer:Array.isArray(at)?ne=at[le]:ne=at,fe.copy(b.viewport),de.copy(b.scissor),Se=b.scissorTest}else fe.copy(Ve).multiplyScalar(Pe).round(),de.copy(dt).multiplyScalar(Pe).round(),Se=yt;if(le!==0&&(ne=U),Te.bindFramebuffer(F.FRAMEBUFFER,ne)&&Te.drawBuffers(b,ne),Te.viewport(fe),Te.scissor(de),Te.setScissorTest(Se),ae){let Ne=qe.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+z,Ne.__webglTexture,le)}else if(Ue){let Ne=z;for(let Le=0;Le<b.textures.length;Le++){let at=qe.get(b.textures[Le]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Le,at.__webglTexture,le,Ne)}}else if(b!==null&&le!==0){let Ne=qe.get(b.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ne.__webglTexture,le)}k=-1};function Ct(b){let z=qe.get(b);return(z.__readFormat!==b.format||z.__readType!==b.type)&&(z.__readFormat=b.format,z.__readType=b.type,z.__formatReadable=Nt.textureFormatReadable(b.format),z.__typeReadable=Nt.textureTypeReadable(b.type)),z}this.readRenderTargetPixels=function(b,z,le,ne,ae,Ue,He,Ne=0){if(!(b&&b.isWebGLRenderTarget)){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(Le=Le[He]),Array.isArray(Le)&&(Le=Le[0]),Le){let at=Te.getBoundFramebuffer(F.READ_FRAMEBUFFER);Te.bindFramebuffer(F.READ_FRAMEBUFFER,Le);try{let mt=b.textures[Ne],Lt=mt.format,rt=mt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ne);let kt=Ct(mt);if(kt.__formatReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(kt.__typeReadable===!1){ut("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=b.width-ne&&le>=0&&le<=b.height-ae&&F.readPixels(z,le,ne,ae,ee.convert(Lt),ee.convert(rt),Ue)}finally{Te.bindFramebuffer(F.READ_FRAMEBUFFER,at)}}},this.readRenderTargetPixelsAsync=async function(b,z,le,ne,ae,Ue,He,Ne=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=qe.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&He!==void 0&&(Le=Le[He]),Array.isArray(Le)&&(Le=Le[0]),Le)if(z>=0&&z<=b.width-ne&&le>=0&&le<=b.height-ae){let at=Te.getBoundFramebuffer(F.READ_FRAMEBUFFER);Te.bindFramebuffer(F.READ_FRAMEBUFFER,Le);let mt=b.textures[Ne],Lt=mt.format,rt=mt.type;b.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ne);let kt=Ct(mt);if(kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,pn),F.bufferData(F.PIXEL_PACK_BUFFER,Ue.byteLength,F.STREAM_READ),F.readPixels(z,le,ne,ae,ee.convert(Lt),ee.convert(rt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),Te.bindFramebuffer(F.READ_FRAMEBUFFER,at);let jt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Nd(F,jt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,pn),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ue),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(pn),F.deleteSync(jt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,z=null,le=0){let ne=Math.pow(2,-le),ae=Math.floor(b.image.width*ne),Ue=Math.floor(b.image.height*ne),He=z!==null?z.x:0,Ne=z!==null?z.y:0;je.setTexture2D(b,0),Te.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,le,0,0,He,Ne,ae,Ue),Te.unbindTexture()},this.copyTextureToTexture=function(b,z,le=null,ne=null,ae=0,Ue=0){let He,Ne,Le,at,mt,Lt,rt,kt,pn,jt=b.isCompressedTexture?b.mipmaps[Ue]:b.image;if(le!==null)He=le.max.x-le.min.x,Ne=le.max.y-le.min.y,Le=le.isBox3?le.max.z-le.min.z:1,at=le.min.x,mt=le.min.y,Lt=le.isBox3?le.min.z:0;else{let Xt=Math.pow(2,-ae);He=Math.floor(b.width*Xt),Ne=Math.floor(b.height*Xt),b.isDataArrayTexture?Le=jt.depth:b.isData3DTexture?Le=Math.floor(jt.depth*Xt):Le=1,at=0,mt=0,Lt=0}ne!==null?(rt=ne.x,kt=ne.y,pn=ne.z):(rt=0,kt=0,pn=0);let $t=ee.convert(z.format),Fn=ee.convert(z.type),nt;z.isData3DTexture?(je.setTexture3D(z,0),nt=F.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(je.setTexture2DArray(z,0),nt=F.TEXTURE_2D_ARRAY):(je.setTexture2D(z,0),nt=F.TEXTURE_2D),Te.activeTexture(F.TEXTURE0),Te.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,z.flipY),Te.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),Te.pixelStorei(F.UNPACK_ALIGNMENT,z.unpackAlignment);let Zn=Te.getParameter(F.UNPACK_ROW_LENGTH),Ht=Te.getParameter(F.UNPACK_IMAGE_HEIGHT),Ls=Te.getParameter(F.UNPACK_SKIP_PIXELS),kn=Te.getParameter(F.UNPACK_SKIP_ROWS),Oa=Te.getParameter(F.UNPACK_SKIP_IMAGES);Te.pixelStorei(F.UNPACK_ROW_LENGTH,jt.width),Te.pixelStorei(F.UNPACK_IMAGE_HEIGHT,jt.height),Te.pixelStorei(F.UNPACK_SKIP_PIXELS,at),Te.pixelStorei(F.UNPACK_SKIP_ROWS,mt),Te.pixelStorei(F.UNPACK_SKIP_IMAGES,Lt);let vs=b.isDataArrayTexture||b.isData3DTexture,zs=z.isDataArrayTexture||z.isData3DTexture;if(b.isDepthTexture){let Xt=qe.get(b),Dn=qe.get(z),bi=qe.get(Xt.__renderTarget),tn=qe.get(Dn.__renderTarget);Te.bindFramebuffer(F.READ_FRAMEBUFFER,bi.__webglFramebuffer),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,tn.__webglFramebuffer);for(let Sn=0;Sn<Le;Sn++)vs&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.get(b).__webglTexture,ae,Lt+Sn),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,qe.get(z).__webglTexture,Ue,pn+Sn)),F.blitFramebuffer(at,mt,at+He,mt+Ne,rt,kt,rt+He,kt+Ne,F.DEPTH_BUFFER_BIT,F.NEAREST);Te.bindFramebuffer(F.READ_FRAMEBUFFER,null),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ae!==0||b.isRenderTargetTexture||qe.has(b)){let Xt=qe.get(b),Dn=qe.get(z);Te.bindFramebuffer(F.READ_FRAMEBUFFER,H),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,Z);for(let bi=0;bi<Le;bi++)vs?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.__webglTexture,ae,Lt+bi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Xt.__webglTexture,ae),zs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Dn.__webglTexture,Ue,pn+bi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Dn.__webglTexture,Ue),ae!==0?F.blitFramebuffer(at,mt,at+He,mt+Ne,rt,kt,rt+He,kt+Ne,F.COLOR_BUFFER_BIT,F.NEAREST):zs?F.copyTexSubImage3D(nt,Ue,rt,kt,pn+bi,at,mt,He,Ne):F.copyTexSubImage2D(nt,Ue,rt,kt,at,mt,He,Ne);Te.bindFramebuffer(F.READ_FRAMEBUFFER,null),Te.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else zs?b.isDataTexture||b.isData3DTexture?F.texSubImage3D(nt,Ue,rt,kt,pn,He,Ne,Le,$t,Fn,jt.data):z.isCompressedArrayTexture?F.compressedTexSubImage3D(nt,Ue,rt,kt,pn,jt.width,jt.height,Le,$t,jt.data):F.texSubImage3D(nt,Ue,rt,kt,pn,He,Ne,Le,$t,Fn,jt):b.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ue,rt,kt,He,Ne,$t,Fn,jt.data):b.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ue,rt,kt,jt.width,jt.height,$t,jt.data):F.texSubImage2D(F.TEXTURE_2D,Ue,rt,kt,He,Ne,$t,Fn,jt);Te.pixelStorei(F.UNPACK_ROW_LENGTH,Zn),Te.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ht),Te.pixelStorei(F.UNPACK_SKIP_PIXELS,Ls),Te.pixelStorei(F.UNPACK_SKIP_ROWS,kn),Te.pixelStorei(F.UNPACK_SKIP_IMAGES,Oa),Ue===0&&z.generateMipmaps===!0&&z.mipmapsAutoUpdate===!0&&F.generateMipmap(nt),Te.unbindTexture()},this.initRenderTarget=function(b){qe.get(b).__webglFramebuffer===void 0&&je.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?je.setTextureCube(b,0):b.isData3DTexture?je.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?je.setTexture2DArray(b,0):je.setTexture2D(b,0),Te.unbindTexture()},this.resetState=function(){he=0,W=0,j=null,Te.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=zt._getDrawingBufferColorSpace(e),t.unpackColorSpace=zt._getUnpackColorSpace()}};var io={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Oi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},$y=new tr(-1,1,1,-1,0,1),Lu=class extends wt{constructor(){super(),this.setAttribute("position",new We([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new We([0,2,0,0,2,0],2))}},Jy=new Lu,so=class{constructor(e){this._mesh=new Fe(Jy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$y)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ro=class extends Oi{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Yt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=or.clone(e.uniforms),this.material=new Yt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new so(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var da=class extends Oi{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},ql=class extends Oi{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Kl=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new ge);this._width=n.width,this._height=n.height,t=new _n(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:bn}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ro(io),this.copyPass.material.blending=ds,this.timer=new ta}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}da!==void 0&&(o instanceof da?n=!0:o instanceof ql&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pa=class extends Oi{constructor(e,t,n=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Ce}render(e,t,n){let s=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=s}};var Ep={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Ce(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var oo=class i extends Oi{constructor(e,t=1,n,s){super(),this.strength=t,this.radius=n,this.threshold=s,this.resolution=e!==void 0?new ge(e.x,e.y):new ge(256,256),this.clearColor=new Ce(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new _n(r,o,{type:bn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let g=new _n(r,o,{type:bn,depthBuffer:!1});g.texture.name="UnrealBloomPass.h"+d,g.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(g);let c=new _n(r,o,{type:bn,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+d,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),r=Math.round(r/2),o=Math.round(o/2)}let a=Ep;this.highPassUniforms=or.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Yt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new ge(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1),new D(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=or.clone(io.uniforms),this.blendMaterial=new Yt({uniforms:this.copyUniforms,vertexShader:io.vertexShader,fragmentShader:io.fragmentShader,premultipliedAlpha:!0,blending:Jn,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Ce,this._oldClearAlpha=1,this._basic=new on,this._fsQuad=new so(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new ge(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(e,t,n,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(n),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let o=0;o<e;o++)t.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<e;o+=2){let a=t[o],l=o+1<e?t[o+1]:0,h=a+l;s.push((o*a+(o+1)*l)/h),r.push(h)}return new Yt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new ge(.5,.5)},direction:{value:new ge(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Yt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};oo.BlurDirectionX=new ge(1,0);oo.BlurDirectionY=new ge(0,1);var ao=20261230,st=()=>{ao|=0,ao=ao+1831565813|0;let i=Math.imul(ao^ao>>>15,1|ao);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},E=(i,e)=>i+(e-i)*st(),Ql=i=>i[Math.floor(st()*i.length)],wi=new D(.5,.4,-.77).normalize(),Gt={t:{value:0},noi:{value:null}};function Tp(i=512){let e=(a,l,h)=>{let d=new Float32Array(i*i),g=1,c=0;for(let u=0;u<a;u++){let f=l<<u,m=new Float32Array(f*f),p=h+u*77;for(let _=0;_<f*f;_++)p=Math.imul(p^p>>>13,1274126177)+_*668265263|0,p^=p>>>15,m[_]=(p>>>0)/4294967296;for(let _=0;_<i;_++)for(let y=0;y<i;y++){let M=y*f/i,w=_*f/i,T=M|0,v=w|0,x=M-T,S=w-v;x=x*x*(3-2*x),S=S*S*(3-2*S);let O=(T+1)%f,C=(v+1)%f;d[_*i+y]+=g*((m[v*f+T]*(1-x)+m[v*f+O]*x)*(1-S)+(m[C*f+T]*(1-x)+m[C*f+O]*x)*S)}c+=g,g*=.56}for(let u=0;u<d.length;u++)d[u]/=c;return d},t=e(6,8,11),n=e(4,4,99),s=new Uint8Array(i*i*4),r=a=>Math.max(0,Math.min(255,a*255));for(let a=0;a<i;a++)for(let l=0;l<i;l++){let h=a*i+l,d=t[a*i+(l+1)%i]-t[a*i+(l+i-1)%i],g=t[(a+1)%i*i+l]-t[(a+i-1)%i*i+l];s[h*4]=r((t[h]-.5)*1.7+.5),s[h*4+1]=r(d*5+.5),s[h*4+2]=r(g*5+.5),s[h*4+3]=r((n[h]-.5)*2+.5)}let o=new hs(s,i,i,di);return o.wrapS=o.wrapT=zi,o.minFilter=ms,o.magFilter=Pn,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,Gt.noi.value=o,o}var ma=i=>i.toFixed(4),co=i=>`vec3(${ma(i[0])},${ma(i[1])},${ma(i[2])})`,Zl="",jy=null;function Ap(i){jy=i,wi.set(...i.sun).normalize(),Zl=`
vec3 kiriIro(vec3 d){float s=max(dot(d,${co(wi.toArray())}),0.);vec3 c=mix(${co(i.k0)},${co(i.k1)},smoothstep(-.2,.5,s));c=mix(c,${co(i.k2)},pow(s,6.)*.62);return c+${co(i.k3??[1,.6,.3])}*pow(s,40.)*.22;}`,Tt.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFW;
#endif`,Tt.fog_vertex=`#ifdef USE_FOG
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vFW=(modelMatrix*q).xyz;}
#endif`,Tt.fog_pars_fragment=`#ifdef USE_FOG
varying vec3 vFW;uniform vec3 fogColor;uniform float fogDensity;${Zl}
#endif`,Tt.fog_fragment=`#ifdef USE_FOG
{vec3 e=vFW-cameraPosition;float L=length(e);vec3 d=e/L;float hy=max(vFW.y,0.);float a=1.-exp(-max(L-5.,0.)*(${ma(i.kd[0])}+${ma(i.kd[1])}*exp(-hy*.42)));a=min(a,.93);gl_FragColor.rgb=mix(gl_FragColor.rgb,kiriIro(d),a);}
#endif`}var Cp=co,$l={v:!1};function $e(i){i={...i,loc:$l.v};let e=new it({color:i.c,roughness:i.r??.9,metalness:i.m??0,side:i.side??Yi,vertexColors:!!i.vc,envMapIntensity:i.env??1,flatShading:!!i.flat}),t=(n,s)=>(n??s).toFixed(3);return e.onBeforeCompile=n=>{n.uniforms.uN=Gt.noi,n.uniforms.uT=Gt.t,i.loc&&(n.uniforms.uMV=e.userData.mv),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
{vec3 g=${i.loc?"(uMV*vec4(gG,0.)).xyz":"(viewMatrix*vec4(gG,0.)).xyz"};normal=normalize(normal-${t(i.b,1.1)}*(g-dot(g,normal)*normal));}`)},e.userData.mv={value:new ct},e.customProgramCacheKey=()=>JSON.stringify(i),e}var Kt=(i,e,t)=>{let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let s=new zo(n);return s.colorSpace=un,s.anisotropy=4,s};function Ip(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new wt;l.morphTargetsRelative=a;let h=0;for(let d=0;d<i.length;++d){let g=i[d],c=0,u=0;if(t!==(g.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in g.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(g.attributes[f]),c++}if(c!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==g.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in g.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(g.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(g.morphAttributes[f]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(e){let f;if(t)f=g.index.count;else if(g.attributes.position!==void 0)f=g.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,d),h+=f}}if(t){let d=0,g=[];for(let c=0;c<i.length;++c){let u=i[c].index;for(let f=0;f<u.count;++f)g.push(u.getX(f)+d);d+=i[c].attributes.position.count}l.setIndex(g)}for(let d in r){let g=Rp(r[d]);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,g)}for(let d in o){let g=o[d][0].length;if(g!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let c=0;c<g;++c){let u=[];for(let m=0;m<o[d].length;++m)u.push(o[d][m][c]);let f=Rp(u);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(f)}}}return l}function Rp(i){let e,t,n,s=-1,r=0;for(let h=0;h<i.length;++h){let d=i[h];if(e===void 0&&(e=d.array.constructor),e!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=d.itemSize),t!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let g=d.isInterleavedBufferAttribute?jn:d.gpuType;if(s===-1&&(s=g),s!==g)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*t}let o=new e(r),a=new sn(o,t,n),l=0;for(let h=0;h<i.length;++h){let d=i[h];if(d.isInterleavedBufferAttribute){let g=l/t;for(let c=0,u=d.count;c<u;c++)for(let f=0;f<t;f++){let m=d.getComponent(c,f);a.setComponent(c+g,f,m)}}else o.set(d.array,l);l+=d.count*t}return s!==void 0&&(a.gpuType=s),a}var ev=new Float64Array(1),Cb=new Int32Array(ev.buffer);var ga=new D;function Mi(i,e,t,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ga.copy(e),ga[n]=0,ga.normalize();let h=.5*o/(o+a),d=1-ga.angleTo(i)/l;return Math.sign(ga[t])===1?d*h:a/(o+a)+h+h*(1-d)}var _s=class i extends cn{constructor(e=1,t=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(e/2,t/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new D,h=new D,d=new D(e,t,n).divideScalar(2).subScalar(r),g=this.attributes.position.array,c=this.attributes.normal.array,u=this.attributes.uv.array,f=g.length/6,m=new D,p=.5/o;for(let _=0,y=0;_<g.length;_+=3,y+=2)switch(l.fromArray(g,_),h.copy(l),h.x-=Math.sign(h.x)*p,h.y-=Math.sign(h.y)*p,h.z-=Math.sign(h.z)*p,h.normalize(),g[_+0]=d.x*Math.sign(l.x)+h.x*r,g[_+1]=d.y*Math.sign(l.y)+h.y*r,g[_+2]=d.z*Math.sign(l.z)+h.z*r,c[_+0]=h.x,c[_+1]=h.y,c[_+2]=h.z,Math.floor(_/f)){case 0:m.set(1,0,0),u[y+0]=Mi(m,h,"z","y",r,n),u[y+1]=1-Mi(m,h,"y","z",r,t);break;case 1:m.set(-1,0,0),u[y+0]=1-Mi(m,h,"z","y",r,n),u[y+1]=1-Mi(m,h,"y","z",r,t);break;case 2:m.set(0,1,0),u[y+0]=1-Mi(m,h,"x","z",r,e),u[y+1]=Mi(m,h,"z","x",r,n);break;case 3:m.set(0,-1,0),u[y+0]=1-Mi(m,h,"x","z",r,e),u[y+1]=1-Mi(m,h,"z","x",r,n);break;case 4:m.set(0,0,1),u[y+0]=1-Mi(m,h,"x","y",r,e),u[y+1]=1-Mi(m,h,"y","x",r,t);break;case 5:m.set(0,0,-1),u[y+0]=Mi(m,h,"x","y",r,e),u[y+1]=1-Mi(m,h,"y","x",r,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var tv=i=>{i=i.index?i.toNonIndexed():i;for(let e in i.attributes)["position","normal","uv"].includes(e)||i.deleteAttribute(e);return i},Ke=i=>Ip(i.map(tv)),ye=(i,e,t,n=0,s=0,r=0,o=.02)=>new _s(i,e,t,2,Math.min(o,i/2.1,e/2.1,t/2.1)).translate(n,s,r),Xn=(i,e=28)=>new Qs(i.map(t=>new ge(t[0],t[1])),e),ot=(i,e,t,n=0,s=0,r=0,o={})=>{let a=new Fe(e,t);return a.position.set(n,s,r),a.castShadow=o.c??!0,a.receiveShadow=!0,t.userData.mv&&(a.onBeforeRender=(l,h,d)=>{t.userData.mv.value.multiplyMatrices(d.matrixWorldInverse,a.matrixWorld).elements,t.uniformsNeedUpdate=!0}),i.add(a),a},Ui=()=>$e({c:10130570,s:.55,b:1.5,moss:.75,ao:.7,lo:.45,hi:1.45}),Dp=(i,e,t,n,s=0)=>{let r=new xn,o=24,a=l=>n*Math.pow(Math.abs(l)/(i/2),2.4);r.moveTo(-i/2+s,a(i/2));for(let l=0;l<=o;l++){let h=-i/2+s+(i-2*s)*l/o;r.lineTo(h,a(h))}for(let l=o;l>=0;l--){let h=-i/2+i*l/o;r.lineTo(h,a(h)+e)}return r.closePath(),new Un(r,{depth:t,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:6}).translate(0,0,-t/2)};function Qi(i,e){let t=Ui(),n=[],s=4.75,r=2.25;for(let a of[-1,1]){let l=Xn([[.31,0],[.3,.5],[.27,s*.6],[.25,s-.5],[.25,s-.42]],30),h=new ct().makeShear(0,0,-a*.045,0,0,0);l.applyMatrix4(h),n.push(l.translate(a*(r+.1),0,0)),n.push(Xn([[.25,0],[.36,.05],[.38,.14],[.33,.22],[.2,.23]],30).translate(a*(r-.11),s-.44,0)),n.push(ye(.34,.2,.2,a*(r-.62),3.98,0,.02),ye(.34,.2,.2,a*(r+.42),3.98,0,.02))}n.push(ye(6.3,.42,.3,0,3.7,0,.03),ye(.42,.52,.24,0,4.15,0,.02),Dp(6.5,.3,.46,.24,.12).translate(0,4.52,0),Dp(7,.3,.62,.27,.16).translate(0,4.8,0)),ot(i,Ke(n),t,0,0,e);let o=$e({c:6051406,s:.8,b:2,moss:.6,ao:.6});return ot(i,Ke([-1,1].flatMap(a=>[ye(.86,.95,.86,a*(r+.12),.42,0,.05),ye(1.15,.16,1.15,a*(r+.12),.06,0,.05)])),o,0,0,e),[-1,1].map(a=>[a*(r+.12),e,.62])}function _a(i,e,t){let n=new cn(.72,5.1,.5,1,1,1).translate(0,2.55,0),s=n.attributes.position;for(let l=0;l<s.count;l++)s.getY(l)>4&&(s.setX(l,s.getX(l)*.84),s.setZ(l,s.getZ(l)*.84));n.computeVertexNormals(),ot(i,n,Ui(),e,.12,t),ot(i,ye(1.5,.35,1.2,0,.1,0,.12),$e({c:5130822,s:.8,b:2,moss:.8}),e,0,t);let r=Kt(256,1800,(l,h,d)=>{l.clearRect(0,0,h,d),l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle";let g=c=>`700 ${c}px "Hiragino Mincho ProN","Yu Mincho",serif`;[["\u5F0F",105,190],["\u5185",105,320],["\u5E61",185,540],["\u982D",185,790],["\u795E",185,1050],["\u793E",185,1320]].forEach(([c,u,f])=>{l.font=g(u),l.fillText(c,h/2,f)})}),o=new it({color:1512207,alphaMap:r,transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}),a=new Fe(new Ot(.64,4.5),o);return a.position.set(e,2.65,t+.243),a.rotation.x=-.0085,i.add(a),[[e,t,.75]]}function xa(i,e,t){let n=[[-1.28,.6],[-.64,.62],[0,.62],[.64,.62],[1.28,.6]],s=[];for(let[f,m]of n){let p=e+st();for(;p>t;){let _=E(.62,1.35);s.push([f+E(-.012,.012),p-_/2,m-.022,_-.03]),p-=_}}let r=new _s(1,.2,1,2,.035),o=new an(r,$e({c:16777215,s:.42,b:1.25,moss:.42,r:.72,rv:.6,lo:.5,hi:1.4,tint:".92,.9,.84"}),s.length),a=new ct,l=new Zt,h=new Ce,d=[9275264,8223352,10195588,9076594,7631481,10721932,8748148];s.forEach(([f,m,p,_],y)=>{l.setFromEuler(new vn(E(-.011,.011),E(-.006,.006),E(-.012,.012))),a.compose(new D(f,-.045+E(-.014,.014),m),l,new D(p,1,_)),o.setMatrixAt(y,a),o.setColorAt(y,h.setHex(Ql(d)).multiplyScalar(E(.62,.95)))}),o.receiveShadow=!0,o.frustumCulled=!1,i.add(o);let g=[];for(let f of[-1,1]){let m=e;for(;m>t;){let p=E(1.1,1.9);g.push([f*1.69+E(-.01,.01),m-p/2,p-.03]),m-=p}}let c=new an(new _s(.17,.3,1,2,.03),$e({c:9077882,s:.6,b:1.5,moss:.9}),g.length);g.forEach(([f,m,p],_)=>{l.setFromEuler(new vn(E(-.01,.01),0,E(-.03,.03))),c.setMatrixAt(_,a.compose(new D(f,-.06+E(-.01,.02),m),l,new D(1,1,p)))}),c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,i.add(c);let u=new Fe(new Ot(3.4,e-t).rotateX(-Math.PI/2),$e({c:3814950,s:1.2,b:2,moss:.9}));u.position.set(0,0,(e+t)/2),u.receiveShadow=!0,i.add(u)}function zu(i,e){let t=Ke([ye(.27,.98,.27,0,.42,0,.035),new yi(.17,.07,4).rotateY(Math.PI/4).translate(0,.94,0)]),n=e.map(a=>[-2.35,a]),s=new an(t,Ui(),n.length),r=new ct,o=new Zt;return n.forEach(([a,l],h)=>s.setMatrixAt(h,r.compose(new D(a,0,l),o.setFromEuler(new vn(E(-.03,.03),E(-.2,.2),E(-.04,.04))),new D(1,1,1)))),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,i.add(s),n.map(([a,l])=>[a,l,.25])}function ya(i,e,t,n=1,s=!0){let r=Ui(),o=[],a=[];if(n>.8){for(let u=0;u<2;u++){let f=1.02-u*.16,m=11-u;for(let p=0;p<m;p++){let _=p/m*6.283+u*.3,y=Math.max(Math.abs(Math.cos(_)),Math.abs(Math.sin(_))),M=new _s(E(.5,.66),.44,.42,3,.13);M.rotateY(-_+Math.PI/2),a.push(M.translate(Math.cos(_)/y*f*.78,.2+u*.38,Math.sin(_)/y*f*.78))}}a.push(ye(1.35,.78,1.35,0,.4,0,.06))}let l=n>.8?.8:0;o.push(ye(1.22,.22,1.22,0,.1,0,.04),ye(.98,.24,.98,0,.32,0,.04),Xn([[.5,.42],[.47,.5],[.38,.6],[.33,.66],[.32,1.1],[.31,1.62],[.36,1.66],[.33,1.72],[.33,1.78]]),Xn([[.3,1.76],[.5,1.9],[.56,1.98],[.56,2.1],[.4,2.12]],6));for(let u of[0,1,2,3])o.push(ye(.1,.52,.1,(u&1?1:-1)*.235,2.36,(u&2?1:-1)*.235,.015));o.push(ye(.56,.1,.56,0,2.14,0,.015),ye(.56,.1,.56,0,2.6,0,.015));let h=Xn([[.3,2.62],[.78,2.68],[.86,2.76],[.84,2.84],[.55,2.95],[.34,3.1],[.24,3.22],[0,3.24]],36),d=h.attributes.position;for(let u=0;u<d.count;u++){let f=Math.atan2(d.getZ(u),d.getX(u)),m=Math.hypot(d.getX(u),d.getZ(u)),p=Math.pow(Math.abs(Math.cos(f*3)),6);if(m>.5){d.setY(u,d.getY(u)+p*.12*(m-.5)/.36);let _=1+p*.1;d.setX(u,d.getX(u)*_),d.setZ(u,d.getZ(u)*_)}}h.computeVertexNormals(),o.push(h,Xn([[0,3.2],[.2,3.22],[.26,3.3],[.16,3.38],[.2,3.46],[.22,3.56],[.16,3.68],[.06,3.77],[0,3.84]]));let g=new Rt;ot(g,Ke(o),r,0,l,0),a.length&&ot(g,Ke(a),$e({c:8023904,s:.9,b:2.2,moss:.9,ao:.5}));let c=new Fe(new cn(.4,.4,.4),new on({color:new Ce(.12,.07,.04)}));if(c.position.y=l+2.36,g.add(c),g.userData.hi=c.material,s&&n>.8){let u=Kt(128,256,(m,p,_)=>{m.fillStyle="#fff",m.textAlign="center",m.textBaseline="middle",m.font='700 104px "Hiragino Mincho ProN","Yu Mincho",serif',m.fillText("\u732E",p/2,66),m.fillText("\u71C8",p/2,186)}),f=new Fe(new tt(.327,.332,.8,20,1,!0,-.42,.84),new it({color:1840914,alphaMap:u,transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));f.position.y=l+1.15,g.add(f)}return g.scale.setScalar(n),g.position.set(e,0,t),i.add(g),Object.assign([e,t,n>.8?1.05:.45],{hi:c.material,y:(l+2.36)*n})}function Pp(i,e){let t=[],n=[];for(let s of[-1,1]){t.push(ye(.5,2.75,.42,s*1.95,1.37,0,.05));for(let r=0;r<23;r++){let o=r%4==3?1.72:1.16;t.push(ye(.26,o,.24,s*(2.6+r*.52),.42+o/2,0,.03))}t.push(ye(12.2,.2,.34,s*8.35,.46,0,.03));for(let r=0;r<18;r++)n.push(ye(E(.62,.76),.42,.5,s*(2.6+r*.7),.16,E(-.03,.03),.12))}ot(i,Ke(t),Ui(),0,0,e),ot(i,Ke(n),$e({c:8023904,s:.9,b:2.2,moss:.9}),0,0,e)}function lo(i,e){let t=$e({c:4860956,sx:2.2,sy:.35,sz:2.2,b:1.3,lo:.5,hi:1.5,tint:".8,.7,.7"}),n=$e({c:2824722,sx:2,sy:.4,sz:2,b:1,lo:.5,hi:1.4,tint:".8,.8,.9"}),s=$e({c:6186094,s:.7,b:.9,r:.5,rv:.5,lo:.6,hi:1.4,moss:.12,tint:".9,.95,1.05"}),r=Ui(),o=[],a=[],l=[];l.push(ye(12.6,.5,9,0,.25,-.3,.04));for(let v=0;v<4;v++)l.push(ye(4.6-0*v,.2,.5,0,.1+v*.2-0,5.4-v*.42,.03));o.push(ye(11.4,.16,8,0,.86,-.3,.02));for(let v=0;v<8;v++){let x=-5.1+v*10.2/7;o.push(ye(.26,3.3,.26,x,2.45,3,.03))}for(let v of[1.75,2.75,3.95])o.push(ye(10.4,.16,.14,0,v,3.04,.02));o.push(ye(10.8,.3,.3,0,4.1,3.05,.03)),a.push(ye(10.2,3.2,.1,0,2.5,2.86,.01));for(let v=0;v<64;v++){let x=-5+v*10/63;Math.abs(x)>1.5&&o.push(ye(.06,2.1,.06,x,2.85,2.95,.01))}for(let v of[-1,1]){o.push(ye(1.36,2.7,.09,v*.7,2.3,2.98,.01));for(let x=0;x<4;x++)for(let S=0;S<5;S++)a.push(ye(.26,.42,.05,v*.7-.48+x*.32,1.2+S*.5,3.03,.01))}a.push(ye(9.6,3.3,.1,0,2.5,-3.4,.01),ye(.1,3.3,6.2,-5.1,2.5,-.3,.01),ye(.1,3.3,6.2,5.1,2.5,-.3,.01));for(let v=0;v<54;v++)o.push(ye(.09,.1,1.9,-6.4+v*12.8/53,4.42,3.9,.01));ot(i,Ke(o),t,0,0,e),ot(i,Ke(a),n,0,0,e),ot(i,Ke(l),r,0,0,e),ot(i,Ke([-1,1].map(v=>new tt(.075,.075,4.1,12).translate(v*2.6,2.5,4.7))),$e({c:7223856,s:1,b:.4,r:.5}),0,0,e);let h=v=>v<.62?4.75+v*.35:4.97+(v-.62)/.38*1.85,d=(v,x)=>7.75-3.15*(1-Math.pow(1-v,1.55))-0+.3*Math.pow(Math.abs(x),5)*Math.max(0,(v-.55)/.45),g=v=>.15+v*5.05,c=(v,x,S)=>[h(v)*x,d(v,x),S*g(v)-.3],u=22,f=40,m=[];for(let v of[1,-1]){let x=[],S=[];for(let C=0;C<=u;C++)for(let N=0;N<=f;N++)x.push(...c(C/u,N/f*2-1,v));for(let C=0;C<u;C++)for(let N=0;N<f;N++){let V=C*(f+1)+N,U=V+1,H=V+f+1,Z=H+1;v>0?S.push(V,H,U,U,H,Z):S.push(V,U,H,U,Z,H)}let O=new wt;O.setAttribute("position",new We(x,3)),O.setAttribute("uv",new We(new Float32Array(x.length/3*2),2)),O.setIndex(S),O.computeVertexNormals(),m.push(O)}let p=49;for(let v=0;v<p;v++){let x=-6.72+v*13.44/(p-1),S=[];for(let O=0;O<=16;O++){let C=O/16*1.012,N=h(Math.min(1,C));if(Math.abs(x)<=N+.02){let V=c(Math.min(1,C),x/N,1);S.push(new D(x,V[1]+.045,V[2]+(C>1?.08:0)))}}if(S.length>2){m.push(new ln(new en(S),14,.082,6));let O=S[S.length-1];m.push(new tt(.1,.1,.07,12).rotateX(Math.PI/2).translate(O.x,O.y-0,O.z+.03))}}for(let v of[-1,1])for(let x=0;x<21;x++){let S=x/10-1,O=[];for(let C=0;C<=8;C++){let N=.62+C/8*.385,V=Math.min(1,N),U=S*g(1);Math.abs(U)>g(V)+.02||O.push(new D(v*(h(V)+(N>1?.06:0)),d(V,1)-.3*Math.max(0,(V-.55)/.45)*(1-Math.pow(Math.abs(U)/g(V),5))+.05,U-.3))}O.length>2&&m.push(new ln(new en(O),8,.082,6))}for(let v=1;v<20;v++){let x=v/20,S=h(x),O=[];for(let C=0;C<=12;C++){let N=c(x,C/6-1,1);O.push(new D(N[0],N[1]+.012,N[2]))}m.push(new ln(new en(O),24,.022,4))}for(let v=0;v<5;v++)m.push(ye(9.7-.1*v,.12,.52-.05*v,0,7.8+v*.125,-.3,.03));m.push(new tt(.15,.15,9.8,14).rotateZ(Math.PI/2).translate(0,8.46,-.3));let _=(v,x,S,O)=>m.push(ye(.3*O,.72*O,.62*O,v,x,S,.1),new yi(.12*O,.42*O,8).translate(v,x+.5*O,S));for(let v of[-1,1])_(v*4.95,8.15,-.3,1.1);for(let v of[-1,1]){let x=[],S=[];for(let N=0;N<=8;N++){let V=N/8*.6,U=c(V,v*.965,1);x.push(new D(U[0],U[1]+.13,U[2]))}for(let N=0;N<=8;N++){let V=.6+N/8*.4,U=c(V,v*.99,1);S.push(new D(U[0],U[1]+.12,U[2]))}for(let N of[x,S])m.push(new ln(new en(N),16,.17,8));_(x[8].x,x[8].y+.1,x[8].z+.12,.7),_(S[8].x,S[8].y+.12,S[8].z,.6);let O=[c(0,v,1),c(.6,v,1),c(.6,v,-1),c(0,v,-1)],C=[c(.62,v,1),c(1,v,1),c(1,v,-1),c(.62,v,-1)];{let V=[],U=[];for(let Z=0;Z<=8;Z++)for(let he=0;he<=16;he++){let W=.62+Z/8*.38,j=he/16*2-1;V.push(v*h(W),d(W,1)-.3*Math.max(0,(W-.55)/.45)*(1-Math.pow(Math.abs(j),5)),j*g(W)-.3)}for(let Z=0;Z<8;Z++)for(let he=0;he<16;he++){let W=Z*17+he,j=W+1,k=W+16+1,Y=k+1;v>0?U.push(W,j,k,j,Y,k):U.push(W,k,j,j,k,Y)}let H=new wt;H.setAttribute("position",new We(V,3)),H.setAttribute("uv",new We(new Float32Array(V.length/3*2),2)),H.setIndex(U),H.computeVertexNormals(),m.push(H)}for(let N of[O]){let V=new wt,U=v>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];V.setAttribute("position",new We(U.flatMap(H=>N[H]),3)),V.setAttribute("uv",new We(new Float32Array(12),2)),V.computeVertexNormals(),m.push(V)}}s.side=xt,ot(i,Ke(m),s,0,0,e);let y=[],M=new en([-1.7,-.9,0,.9,1.7].map((v,x)=>new D(v,3.72-(x%2?.1:0)-(x==2?.12:0),3.2)));ot(i,new ln(M,30,.055,8),new it({color:13214554,roughness:.9}),0,0,e);for(let v=0;v<4;v++){let x=-1.2+v*.8;for(let S=0;S<3;S++)y.push(ye(.13,.17,.01,x+(S%2?.05:-.03),3.5-S*.15,3.22+S*.01,.002))}ot(i,Ke(y),new it({color:16052454,roughness:.8,emissive:2234898}),0,0,e),ot(i,Ke([ye(1.1,.5,.6,0,1.2,4.1,.03),...[0,1,2,3,4].map(v=>ye(.08,.08,.62,-.4+v*.2,1.47,4.1,.01))]),$e({c:10117682,sx:1.2,sy:.3,sz:1.2,b:.6,lo:.8,hi:1.2}),0,0,e);let w=new Fe(new Ot(9.8,1.5),new on({color:new Ce(1.15,.5,.17)}));w.position.set(0,3.02,e+2.915),i.add(w);let T=new Fe(new Ot(2.9,3),n);T.position.set(0,2.3,e+2.93),i.add(T)}var Wu=(i,e)=>{let t=i.onBeforeCompile;return i.onBeforeCompile=(n,s)=>{t&&t(n,s),n.uniforms.uT=Gt.t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 o_=vec3(0.);
#ifdef USE_INSTANCING
o_=instanceMatrix[3].xyz;
#endif
float w=sin(uT*1.6+o_.x*.7+o_.z*.5)+.5*sin(uT*3.7+o_.x*2.1+position.x*3.);${e}}`)},i},Op="vec2 jq=mat2(.8,.6,-.6,.8)*vW.xz;vec4 j=vec4(0.);{vec2 P=jq*13.+(gA.rg-.5)*.6,ip=floor(P),fp=fract(P);float md=9.;vec2 mv_=vec2(0.),id=vec2(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(x,y),h=fract(sin(vec2(dot(ip+o,vec2(127.1,311.7)),dot(ip+o,vec2(269.5,183.3))))*43758.5);vec2 e=o+h*.8-fp;float k=dot(e,e);if(k<md){md=k;mv_=e;id=h;}}float fa=smoothstep(26.,9.,distance(vW,cameraPosition));j=vec4(mix(.5,(.25+id.x*.75)*(1.-smoothstep(.12,.5,md)*.75),fa),.5+mv_.x*.42*fa,.5+mv_.y*.42*fa,1.);j.yz=vec2(.5)-(j.yz-vec2(.5));}vec3 ja=mix(vec3(.045,.042,.04),vec3(.40,.37,.33),j.r)*(.8+.5*gA.r);",ho=Op.replace("jq*13.","jq*27.").replace("smoothstep(26.,9.,","smoothstep(17.,5.,"),gn,wn=i=>{gn=i},Up=(i,e)=>{let t=Math.max(0,Math.abs(i)-2.4);return Math.min(1,t/7)*(.28+.32*Math.sin(i*.31+e*.17)+.22*Math.sin(e*.41-i*.2))*(e<-66?Math.max(0,1-(-66-e)/4):1)+Math.max(0,Math.abs(i)-15)*.13-.02};function Np(i){let e=new Ot(90,160,180,230).rotateX(-Math.PI/2).translate(0,0,-40),t=e.attributes.position;for(let s=0;s<t.count;s++)t.setY(s,gn(t.getX(s),t.getZ(s)));e.computeVertexNormals();let n=new Fe(e,$e({c:16777215,s:.21,b:1.8,r:.97,lo:.75,hi:1.2,tint:"1.,1.,1.",ue:`{float q=smoothstep(.36,.6,A.a+.25*(gA.r-.5));vec3 ha=mix(vec3(.13,.066,.026),vec3(.29,.155,.065),gA.r);vec3 ku=mix(vec3(.028,.05,.014),vec3(.10,.145,.035),gA.r);vec3 e=mix(ha,ku,q);float gr=smoothstep(-65.,-69.,vW.z)*smoothstep(15.5,13.5,abs(vW.x)+gA.r)*smoothstep(-101.,-99.,vW.z);${Op}e=mix(e,ja,gr);G+=vec3(j.y-.5,0.,j.z-.5)*gr*2.;diffuseColor.rgb=e*mix(.55,1.,smoothstep(1.7,2.5,abs(vW.x)));}`}));n.receiveShadow=!0,i.add(n)}function $i(i,e,t={}){let n=t.z0??27,s=t.z1??-68,r=t.ok,o=[];for(let p=0;p<7;p++){let _=p*2.4,y=E(.18,.42),M=.018,w=E(.05,.16),T=Math.cos(_),v=Math.sin(_),x=E(.01,.09),S=Math.cos(_*1.7)*x,O=Math.sin(_*1.7)*x,C=[[S-v*M,0,O+T*M],[S+v*M,0,O-T*M],[S-v*M*.7+T*w*.4,y*.6,O+T*M*.7+v*w*.4],[S+v*M*.7+T*w*.4,y*.6,O-T*M*.7+v*w*.4],[S+T*w,y,O+v*w]],N=new wt,V=[0,1,2,2,1,3,2,3,4].flatMap(U=>C[U]);N.setAttribute("position",new We(V,3)),N.setAttribute("normal",new We(V.map((U,H)=>H%3==1?1:0),3)),N.setAttribute("uv",new We(V.flatMap((U,H)=>H%3==1?[0,U/.42]:[]),2)),o.push(N)}let a=Wu(new it({color:16777215,roughness:.85,side:xt,envMapIntensity:.8}),"transformed.xz+=w*.07*position.y*position.y*6.;"),l=a.onBeforeCompile;a.onBeforeCompile=(p,_)=>{l(p,_),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=position.y/.4;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(.2,1.12,clamp(vH,0.,1.));`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);`)};let h=new an(Ke(o),a,e),d=new ct,g=new Zt,c=new Ce,u=new D(0,1,0),f=0,m=0;for(;f<e&&m++<e*9;){let p=E(n,s),_=st()<.5?-1:1,y=_*(1.86+Math.pow(st(),1.7)*13);if(Math.sin(y*.7+p*.23)+Math.sin(p*.61-y*.4)+(Math.abs(y)<2.5?.9:0)<E(-.5,.9)||r&&!r(y,p))continue;let w=E(.6,1.35)*(t.s??(Math.abs(y)<2.2?.62:1));h.setMatrixAt(f,d.compose(new D(y,gn(y,p)-.01,p),g.setFromAxisAngle(u,st()*6.3),new D(w,w,w))),h.setColorAt(f,c.setHSL(E(.19,.28),E(.45,.65),E(.12,.23))),f++}h.count=f,h.receiveShadow=!0,h.frustumCulled=!1,i.add(h)}function uo(i,e,t={}){let n=[];for(let u=0;u<5;u++){let f=u/5*6.283,m=new Cs(.0135,5).scale(1,1.4,1).translate(0,.017,0).rotateZ(f).rotateX(-1.1);n.push(m.translate(0,.19,0))}{let u=new Ot(.006,.19).translate(0,.095,0);n.push(u)}let s=Wu(new it({color:16777215,roughness:.6,side:xt,emissive:2756642}),"transformed.xz+=w*.012;"),r=new an(Ke(n),s,e),o=new ct,a=new Zt,l=new Ce,h=new D(0,1,0),d=t.K??[];if(!t.K)for(let u=0;u<34;u++)d.push([(st()<.62?-1:1)*E(2.5,7),E(13,-60)]);let g=t.w??1.3,c=t.mn??1.9;for(let u=0;u<e;u++){let f=Ql(d),m=f[0]+(st()+st()-1)*g,p=f[1]+(st()+st()-1)*1.6,_=E(.8,1.7)*(t.s??1);r.setMatrixAt(u,o.compose(new D(Math.abs(m)<c?Math.sign(f[0])*(c+.2):m,gn(m,p)+E(-.05,.1),p),a.setFromAxisAngle(h,st()*6.3),new D(_,_,_))),r.setColorAt(u,l.setHSL(E(.82,.93),E(.55,.8),E(.6,.78)))}r.frustumCulled=!1,r.receiveShadow=!0,i.add(r)}var xs=(i,e,t)=>{let n=Wu(new it({map:i,color:e,alphaTest:.42,side:xt,roughness:.8,envMapIntensity:.75}),`transformed+=vec3(w,.4*w,w)*${t};`),s=n.onBeforeCompile;return n.onBeforeCompile=(r,o)=>{s(r,o),r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
{vec3 L=directionalLights[0].direction;float b=pow(max(dot(-normalize(vViewPosition),-L)*-1.,0.),3.);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*b*.10*vec3(1.1,1.2,.5);}
#endif`)},n};function va(i,e,t){let n=[];for(let s=0;s<i;s++){let r=new Ot(t,t);r.rotateZ(st()*6.3),r.rotateX(E(-1.4,1.4)),r.rotateY(st()*6.3);let o=st()*6.283,a=Math.acos(E(-.55,1)),l=e*Math.cbrt(E(.25,1));r.translate(Math.sin(a)*Math.cos(o)*l,Math.cos(a)*l*.62,Math.sin(a)*Math.sin(o)*l);let h=r.attributes.position,d=r.attributes.normal,g=new D;for(let c=0;c<h.count;c++)g.set(h.getX(c),h.getY(c)*1.5+e*.25,h.getZ(c)).normalize(),d.setXYZ(c,g.x,g.y,g.z);n.push(r)}return Ke(n)}var Bp=()=>$e({c:7034184,sx:1.5,sy:.42,sz:1.5,b:3.2,lo:.28,hi:1.5,moss:.35,ao:.9,tint:".75,.75,.85"}),Gu=(i,e,t,n=12,s=9)=>{let r=new en(i),o=new ln(r,n,1,s),a=o.attributes.position,l=new D;for(let h=0;h<=n;h++){r.getPointAt(h/n,l);let d=h/n,g=e+(t-e)*Math.pow(d,.8)+(i[0].y<.2&&d<.12?e*.55*Math.pow(1-d/.12,2):0);for(let c=0;c<=s;c++){let u=h*(s+1)+c,f=g*(1+.1*Math.sin(c*2.7+h*.9));a.setXYZ(u,l.x+(a.getX(u)-l.x)*f,l.y+(a.getY(u)-l.y)*f,l.z+(a.getZ(u)-l.z)*f)}}return o.computeVertexNormals(),o};function wa(i,e,t){let n=Kt(256,256,(c,u)=>{for(let f=0;f<7;f++){let m=E(60,196),p=E(90,216);for(let _=0;_<64;_++){let y=-Math.PI/2+E(-1.75,1.75),M=E(44,86);c.strokeStyle=`hsl(${E(82,122)},${E(26,44)}%,${E(24,56)}%)`,c.lineWidth=E(1.8,3.4),c.beginPath(),c.moveTo(m,p),c.quadraticCurveTo(m+Math.cos(y)*M*.6,p+Math.sin(y)*M*.7,m+Math.cos(y)*M,p+Math.sin(y)*M*.9+5),c.stroke()}}}),s=[],r=[];for(let[c,u,f,m]of e){let p=gn(c,u)-.15,_=c<0?1:-1,y=[new D(c,p,u)];for(let x=1;x<=5;x++)y.push(new D(c+_*m*Math.pow(x/5,1.5)*f*.3+E(-.3,.3),p+f*x/5,u+E(-.4,.4)));let M=f*.036+E(0,.08);s.push(Gu(y,M,M*.3,16,10));let w=new en(y),T=9;for(let x=0;x<T;x++){let S=.42+x/T*.57,O=w.getPointAt(S),C=x*2.4+st(),N=(1.15-S)*f*.5+E(.6,1.4),V=new D(O.x+Math.cos(C)*N,O.y+E(0,.9),O.z+Math.sin(C)*N),U=new D((O.x+V.x)/2,(O.y+V.y)/2+E(-.3,.35),(O.z+V.z)/2);s.push(Gu([O,U,V],M*.33,.035,6,5));for(let H=0;H<4;H++){let Z=H/3,he=E(.8,1.25);r.push([U.x+(V.x-U.x)*Z*1.05+E(-.45,.45),U.y+(V.y-U.y)*Z+E(.12,.45),U.z+(V.z-U.z)*Z*1.05+E(-.45,.45),he*1.15])}}let v=y[5];r.push([v.x,v.y+.3,v.z,1.35],[v.x+.6,v.y-.2,v.z+.4,1.1])}let o=new Fe(Ke(s),Bp());o.castShadow=o.receiveShadow=!0,i.add(o);let a=new an(va(t,.95,.98),xs(n,16777215,".022"),r.length),l=new ct,h=new Zt,d=new Ce,g=new D(0,1,0);r.forEach(([c,u,f,m],p)=>{a.setMatrixAt(p,l.compose(new D(c,u,f),h.setFromAxisAngle(g,st()*6.3),new D(m,m*.8,m))),a.setColorAt(p,d.setHSL(E(.24,.33),E(.2,.36),E(.34,.56)))}),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,i.add(a),a.customDepthMaterial=new Js({depthPacking:Bl,map:n,alphaTest:.5,side:xt})}function ri(i,e,t,n=[.18,.3,.2,.4,.3,.55]){let s=Kt(256,256,c=>{for(let u=0;u<120;u++){let f=st()*6.3,m=Math.sqrt(st())*100,p=128+Math.cos(f)*m,_=128+Math.sin(f)*m;c.save(),c.translate(p,_),c.rotate(st()*6.3),c.fillStyle=`hsl(${E(72,112)},${E(30,48)}%,${E(24,58)}%)`,c.beginPath(),c.ellipse(0,0,E(12,18),E(5,8),0,0,6.3),c.fill(),c.restore()}}),r=[],o=[];for(let[c,u,f,m,p]of e){let _=gn(c,u);p||o.push(Gu([new D(c,_-.2,u),new D(c+E(-.3,.3),_+f*.4,u),new D(c+E(-.5,.5),_+f*.75,u)],.3,.12,6,7));let y=Math.round(m*m*(p?5:4.4));for(let M=0;M<y;M++){let w=st()*6.3,T=Math.sqrt(st());r.push([c+Math.cos(w)*T*m,_+(p?.2:f*.36)+f*(p?.9:.64)*st()*(1-T*T*.55),u+Math.sin(w)*T*m,E(.75,1.25)*(p?.62:1.25)])}}if(o.length){let c=new Fe(Ke(o),Bp());c.castShadow=!0,i.add(c)}let a=new an(va(t,.95,.92),xs(s,16777215,".018"),r.length),l=new ct,h=new Zt,d=new Ce,g=new D(0,1,0);r.forEach(([c,u,f,m],p)=>{a.setMatrixAt(p,l.compose(new D(c,u,f),h.setFromAxisAngle(g,st()*6.3),new D(m,m,m))),a.setColorAt(p,d.setHSL(E(n[0],n[1]),E(n[2],n[3]),E(n[4],n[5])))}),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,i.add(a),a.customDepthMaterial=new Js({depthPacking:Bl,map:s,alphaTest:.5,side:xt})}function Ji(i,e){let t=new Ot(e.w,e.d,e.nw??120,e.nd??200).rotateX(-Math.PI/2).translate(e.x??0,0,e.z),n=t.attributes.position;for(let r=0;r<n.count;r++)n.setY(r,gn(n.getX(r),n.getZ(r)));t.computeVertexNormals();let s=new Fe(t,$e({c:16777215,s:.21,b:1.8,r:.95,lo:.75,hi:1.2,tint:"1.,1.,1.",ue:e.ue}));return s.receiveShadow=!0,i.add(s),s}var Fp="/nishio-rittai/c0-5JGWTLLC.webp";var kp="/nishio-rittai/c1-MTP3LTIJ.webp";var Vp="/nishio-rittai/c2-IE7QNWHP.webp";var Lp="/nishio-rittai/c3-XQ26X6OV.webp";var zp="/nishio-rittai/c5-KOLS7BW6.webp";function av(i){let e=$e({c:7620908,sx:3,sy:.6,sz:3,b:1,lo:.55,hi:1.45,tint:".9,.8,.7"}),t=$e({c:5519402,sx:4,sy:9,sz:4,b:1.2,lo:.45,hi:1.5}),n=Ui(),s=(f,m,p,_,y,M)=>new cn(f,m,p).translate(_,y,M),r=[],o=[],a=[],l=[];r.push(s(3.9,.14,3.4,0,.95,0));for(let f of[-1.75,-.6,.6,1.75])for(let m of[-1.5,1.5])r.push(s(.17,.95,.17,f,.47,m));for(let f=0;f<4;f++)r.push(s(1.25,.07,.24,0,.2+f*.2,2.35-f*.2));for(let f of[-1,1])r.push(s(.08,1.05,.12,f*.64,.5,2.05).applyMatrix4(new ct));for(let f of[-1.05,1.05])for(let m of[-1.1,.9])r.push(new tt(.11,.11,2.3,12).translate(f,2.15,m));for(let f of[-1,1])r.push(s(.14,2.25,.14,f*1.15,2.1,1.62));for(let f=0;f<11;f++)o.push(s(.17,1.95,.06,-.9+f*.18,2,.88));o.push(s(.06,1.95,2,-1.02,2,-.1),s(.06,1.95,2,1.02,2,-.1),s(2,1.95,.06,0,2,-1.08)),r.push(s(2.5,.16,.16,0,3.2,.95),s(2.7,.14,.14,0,3.05,1.62),s(2.3,.1,.12,0,1.35,.93));for(let f=0;f<9;f++)r.push(s(.5,.1,.1,0,3.3,1-f*0).scale(.2,1,1).translate(-1.1+f*.275,0,.15));let h=f=>4.75-1.42*Math.pow(Math.abs(f)/1.75,.82)+.16*Math.pow(Math.abs(f)/1.75,5),d=new xn,g=30;d.moveTo(-1.75,h(1.75)-.2);for(let f=0;f<=g;f++){let m=-1.75+3.5*f/g;d.lineTo(m,h(m))}for(let f=g;f>=0;f--){let m=-1.75+3.5*f/g;d.lineTo(m,h(m)-.2-.02)}a.push(new Un(d,{depth:3.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}).translate(0,0,-1.75));{let f=[],m=[];for(let w=0;w<2;w++)for(let T=0;T<=12;T++)for(let v=0;v<=16;v++){let x=T/12,S=v/16*2-1;f.push(S*(1.75+.18*x),3.72-.62*Math.pow(x,.8)+.1*S*S*S*S*x-w*.16,1.1+x*1.35)}let y=221;for(let w=0;w<12;w++)for(let T=0;T<16;T++){let v=w*17+T,x=v+1,S=v+16+1,O=S+1;m.push(v,S,x,x,S,O,v+y,x+y,S+y,x+y,O+y,S+y)}for(let w=0;w<16;w++){let T=204+w;m.push(T,T+y,T+1,T+1,T+y,T+1+y)}for(let w=0;w<12;w++)for(let T of[0,16]){let v=w*17+T,x=v+16+1;m.push(v,x,v+y,x,x+y,v+y)}let M=new wt;M.setAttribute("position",new We(f,3)),M.setAttribute("uv",new We(new Float32Array(f.length/3*2),2)),M.setIndex(m),M.computeVertexNormals(),t.side=xt,a.push(M)}let c=new xn;c.moveTo(-1.2,3.35),c.lineTo(0,4.45),c.lineTo(1.2,3.35),o.push(new Un(c,{depth:.06,bevelEnabled:!1}).translate(0,0,.95)),l.push(s(.3,.2,3.3,0,4.82,-.2),new mn(.17,12,8).translate(0,5.02,1.42),new yi(.08,.3,8).translate(0,5.25,1.42));let u=(f,m)=>{let p=new Fe(Ke(f),m);p.castShadow=p.receiveShadow=!0,i.add(p)};u(r,e),u(o,$e({c:9067578,sx:4,sy:.6,sz:4,b:.8,lo:.6,hi:1.35})),u(a,t),u(l,$e({c:4867134,s:2,b:1})),u([s(4.6,.3,4.4,0,-.12,.2)],n)}var Gp={na:"\u5E61\u982D\u795E\u793E",hi:"\u897F\u5C3E\u5E02\u5409\u826F\u753A",ten:{sun:[.5,.4,-.77],k0:[.075,.095,.21],k1:[.15,.145,.32],k2:[.74,.4,.27],kd:[.0062,.021],s0:[.3,.22,.46],s1:[.045,.075,.25],s2:[.95,.46,.3],m0:[.3,.22,.44],m1:[1.7,.85,.5],sc:[1,.66,.36],si:6.2,h0:[.4,.5,.86],h1:[.22,.16,.1],hi:1,env:.95,moya:[.24,.26,.5],mo:1,suji:[1,.62,.34],ha:11110988},tsukuru(i,e){wn(Up),Np(i),xa(i,29,-78-6.6);let n=[...Qi(i,0),..._a(i,3.75,1.7)],s=[];for(let c=-5;c>-46;c-=3.1)s.push(c),s.length%4==1&&s.push(c-.5);n.push(...zu(i,s));let r=[[-3.55,-78+2.6,1],[3.55,-78+2.6,1],[-3.1,-78-3.4,.62],[3.1,-78-3.4,.62]],o=r.map(c=>ya(i,...c));n.push(...o),Pp(i,-78),lo(i,-92);let a=[];for(let c=6;c>-66;c-=5.4)for(let u of[-1,1])a.push([u*E(3.9,5.6),c+E(-1.3,1.3)+(u>0?2.3:0),E(8.6,12),E(.25,1)]);for(let c=0;c<(e?12:20);c++)a.push([(c%2?-1:1)*E(8.5,16),E(12,-66),E(8,12),E(0,.6)]);for(let c=0;c<12;c++)a.push([(c%2?-1:1)*E(3.9,11),13+c*1.35,E(8,11.5),E(.2,.9)]);let l=a.filter(c=>!(Math.abs(c[1]-1.7)<2.2&&c[0]>0));wa(i,l,e?11:15);for(let[c,u]of l)Math.abs(c)<9&&n.push([c,u,.6]);let h=[];for(let c=0;c<20;c++)h.push([-24+c*2.5+E(-1,1),-101+c%2*-4+E(-1.5,1.5),E(11,15.5),E(3,4.2)]);for(let c=0;c<13;c++)h.push([-24+c*4+E(-1,1),E(29,33),E(9,13),E(3,4)]);for(let c of[-1,1])for(let u=26;u>12;u-=5)h.push([c*E(13,19),u,E(7,11),E(2.6,3.6)]);for(let c of[-1,1])for(let u=-60;u>-96;u-=6)h.push([c*E(15,18.5),u,E(8,11),E(2.4,3.2)]);for(let c=12;c>-66;c-=6.5)for(let u of[-1,1])h.push([u*E(17,23),c+E(-2,2),E(5,9),E(2.4,3.4)]);for(let c=0;c<26;c++)h.push([(st()<.5?-1:1)*E(5.6,11),E(8,-64),E(.9,1.7),E(.7,1.3),1]);ri(i,h,e?8:11),$i(i,e?15e3:3e4),uo(i,e?3600:6500);let d=[];for(let[c,u,f]of r.slice(0,2)){let m=new $n(new Ce(1,.5,.16),42,15,1.8);m.position.set(c*.86,3.3*f,u+.7),i.add(m),d.push(m)}let g=new $n(new Ce(1,.52,.2),60,18,1.7);return g.position.set(0,2.5,-78-8.2),i.add(g),{A:n,TO:o,akari:[...d.map((c,u)=>({l:c,b:15,to:o[u]})),{l:g,b:26}],suji:1,cho:7,owari:-68,ashi:(c,u)=>Math.abs(c)<1.8?.065:gn(c,u)+.02,seigen(c){c.x=Math.max(-10,Math.min(10,c.x)),c.z=Math.max(-78-7.6,Math.min(14.5,c.z)),Math.abs(c.z- -78)<.65&&Math.abs(c.x)>1.35&&(c.z=-78+(c.z>-78?.65:-.65))},mae:c=>c.z<-78-6.2&&Math.abs(c.x)<1.6,card:[[Fp,"\u77F3\u306E \u9CE5\u5C45","\u53C2\u9053\u306E \u5165\u308A\u53E3",[0,1,-3.6],5.6,c=>{Qi(c,0),_a(c,3.75,.9)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Saigen Jiro\uFF08CC0\uFF09"],[kp,"\u677E\u4E26\u6728\u306E \u53C2\u9053","\u77F3\u7573\u304C \u307E\u3063\u3059\u3050 \u3064\u3065\u304F",[0,1,-36],7.4,c=>{xa(c,5,-5),zu(c,[3.4,.6,-2.2,-4.4]),wa(c,[[-3.5,2.2,7.5,.5],[3.4,3.4,8,.6],[3.6,-1.6,7.2,.7],[-3.7,-3.4,8,.4]],9)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Bariston\uFF08CC BY-SA 4.0\uFF09"],[Vp,"\u77F3\u706F\u7C60","\u300C\u732E\u71C8\u300D\u306E \u5B57\u304C \u3042\u308B",[-2.4,1,-71],3.2,c=>{ya(c,0,0,1).hi.color.setRGB(1.25,.66,.24);let f=new $n(16752714,.1,2);f.position.set(0,3.2,1),c.add(f)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Bariston\uFF08CC BY-SA 4.0\uFF09"],[Lp,"\u62DD\u6BBF","\u304B\u308F\u3089\u5C4B\u6839\u306E \u5927\u304D\u306A \u5EFA\u7269",[0,1,-81.5],10.5,c=>{lo(c,0)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Saigen Jiro\uFF08CC0\uFF09"],[zp,"\u5883\u5185\u306E \u718A\u91CE\u793E","\u6728\u306E \u76AE\u3067 \u3075\u3044\u305F \u5C4B\u6839",[6.6,1,-83],4.4,c=>{av(c)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Saigen Jiro\uFF08CC0\uFF09"]]}}};var jl=(i,e)=>{let t=new wt;return t.setAttribute("position",new We(i,3)),t.setAttribute("uv",new We(new Float32Array(i.length/3*2),2)),t.setIndex(e),t.computeVertexNormals(),t},An=(i,e,t,n)=>{let s=[],r=[];for(let o=0;o<=e;o++)for(let a=0;a<=t;a++)s.push(...i(o/e,a/t*2-1));for(let o=0;o<e;o++)for(let a=0;a<t;a++){let l=o*(t+1)+a,h=l+1,d=l+t+1,g=d+1;n?r.push(l,h,d,h,g,d):r.push(l,d,h,h,d,g)}return jl(s,r)},pi=(i,e,t)=>new D(i,e,t),Ma=(i,e,t=6,n=5)=>new ln(new en(i),t,e,n),hn=()=>({K:[],W:[],D:[],B:[],I:[],A:[]});function Ut(i,e,t=0,n=0,s=0,r=0,o=1){let a=new ct().compose(pi(t,n,s),new Zt().setFromEuler(new vn(0,r,0)),pi(o,o,o));for(let l in e)for(let h of e[l])i[l].push(h.applyMatrix4(a))}var cv=()=>({K:$e({c:7370367,s:.7,b:.9,r:.48,rv:.5,lo:.6,hi:1.4,moss:.08,tint:".9,.95,1.05",side:xt}),W:$e({c:14275524,s:.5,b:.35,r:.9,lo:.86,hi:1.08,tint:".93,.9,.85",side:xt}),D:$e({c:4599839,sx:2.4,sy:.35,sz:2.4,b:1.2,lo:.5,hi:1.5,tint:".75,.7,.7"}),B:$e({c:2828069,sx:2.6,sy:.3,sz:2.6,b:1.3,r:.72,rv:.5,lo:.5,hi:1.6,tint:".9,.95,1.1"}),I:$e({c:10720124,s:.75,b:1.9,moss:.35,ao:.5,lo:.5,hi:1.4,tint:".85,.86,.95"}),A:new on({color:new Ce(1.5,.72,.26)})}),ei=(i,e)=>{let t=cv();for(let n in e)e[n].length&&ot(i,Ke(e[n]),t[n],0,0,0,{c:n!=="A"})};function fo({li:i,di:e,y1:t,lo:n,d0:s,y0:r,so:o=.25,pit:a=.3,shiro:l=1,ed:h=9}){let d=hn();for(let g=0;g<4;g++){let[c,u,f,m]=g&1?[e,s,i,n]:[i,n,e,s],p=(w,T)=>r+(t-r)*Math.pow(Math.max(0,1-w),1.22)+o*Math.pow(Math.abs(T),7)*w*w,_=(w,T)=>[(c+(u-c)*w)*T,p(w,T),f+(m-f)*w],y=[],M=[];y.push(An(_,5,18));for(let w=-Math.floor((u-.05)/a)*a;w<u-.02;w+=a){let T=Math.max(0,(Math.abs(w)-c)/(u-c)+.01);if(T>.95)continue;let v=[];for(let S=0;S<=4;S++){let O=T+(1.01-T)*S/4,C=_(O,w/(c+(u-c)*O));v.push(pi(w,C[1]+.035,C[2]))}y.push(Ma(v,a*.25,5,5));let x=v[4];y.push(new tt(a*.3,a*.3,.06,9).rotateX(Math.PI/2).translate(x.x,x.y-.01,x.z+.03))}{let w=[];for(let v=0;v<=6;v++){let x=_(v/6*1.02,.995);w.push(pi(x[0],x[1]+.1,x[2]))}y.push(Ma(w,.13,8,7));let T=w[6];y.push(ye(.24,.42,.24,T.x,T.y+.16,T.z,.06))}if(l){M.push(An((w,T)=>{let v=_(.12+w*.86,T*.985);return[v[0],v[1]-.17,v[2]]},4,14,1),An((w,T)=>{let v=_(.985,T*.985);return[v[0],v[1]-.02-w*.17,v[2]]},1,14));for(let w=-u+.35;w<u-.3;w+=.46){let T=_(.86,w/(c+(u-c)*.86));M.push(new cn(.17,.15,(m-f)*.22).translate(w,T[1]-.25,T[2]))}}else M.push(An((w,T)=>{let v=_(w*.99,T*.99);return[v[0],v[1]-.07,v[2]]},3,10,1));for(let w of y)d.K.push(w.rotateY(g*Math.PI/2));for(let w of M)(l?d.W:d.D).push(w.rotateY(g*Math.PI/2))}return d}function es({l:i,d:e,y1:t,y0:n,pit:s=.3,iro:r="W",tsuma:o=.32,mune:a=1,sori:l=1.12,shachi:h=0,ura:d="W",so:g=.06}){let c=hn(),u=(_,y)=>n+(t-n)*Math.pow(Math.max(0,1-_),l)+g*Math.pow(Math.abs(y),6),f=(_,y)=>[i*y,u(_,y),e*_],m=c.K;for(let _ of[0,1]){let y=[],M=[];y.push(An(f,5,8)),M.push(An((T,v)=>{let x=f(T*.99,v*.99);return[x[0],x[1]-.11,x[2]]},3,4,1),An((T,v)=>{let x=f(.99,v*.99);return[x[0],x[1]-T*.12,x[2]]},1,4));let w=Math.round(2*i/s);for(let T=0;T<=w;T++){let v=-i+2*i*T/w,x=T==0||T==w,S=[];for(let O=0;O<=4;O++){let C=f(O/4*1.012,v/i);S.push(pi(v,C[1]+(x?.07:.035),C[2]))}y.push(Ma(S,x?s*.36:s*.25,5,5)),y.push(new tt(s*(x?.38:.3),s*(x?.38:.3),.06,9).rotateX(Math.PI/2).translate(v,S[4].y-.01,S[4].z+.03))}for(let T of y)m.push(_?T.rotateY(Math.PI):T);for(let T of M)c[d].push(_?T.rotateY(Math.PI):T)}let p=a;for(let _=0;_<3;_++)m.push(ye(i*2-.1*_,.11*p,(.42-.06*_)*p,0,t+.05+_*.1*p,0,.02));m.push(new tt(.12*p,.12*p,i*2+.04,10).rotateZ(Math.PI/2).translate(0,t+.38*p,0));for(let _ of[-1,1]){m.push(ye(.2*p,.62*p,.5*p,_*(i+.02),t+.2*p,0,.07*p),new tt(.13*p,.13*p,.08,12).rotateZ(Math.PI/2).translate(_*(i+.13*p),t+.22*p,0));let y=_*(i-o),M=[],w=12;for(let x=0;x<=w;x++){let S=-1+2*x/w,O=Math.abs(S);M.push([S*e*.93,u(O*.93,.8)-.1])}let T=[],v=[];M.forEach(([x,S])=>T.push(y,S,x,y,Math.min(S,n-.1),x));for(let x=0;x<w;x++){let S=x*2;v.push(S,S+1,S+2,S+1,S+3,S+2)}if(c[r].push(jl(T,v)),r=="W"){let x=[];for(let S=0;S<=8;S++){let O=-1+S/4;x.push(pi(_*(i-.05),u(Math.abs(O)*.97,1)-.19,O*e*.97))}c.W.push(Ma(x,.09,14,5))}h&&m.push(lv(h).rotateY(_>0?0:Math.PI).translate(_*(i-.35),t+.42*p,0))}return c}function lv(i){let e=[pi(.16,.02,0),pi(.06,.22,0),pi(-.1,.46,0),pi(-.1,.74,0),pi(.06,1,0),pi(.2,1.2,0)],t=Ma(e,1,12,8),n=t.attributes.position,s=new en(e),r=pi();for(let a=0;a<=12;a++){s.getPointAt(a/12,r);let l=.19*Math.pow(1-a/12*.86,1.1);for(let h=0;h<=8;h++){let d=a*9+h;n.setXYZ(d,r.x+(n.getX(d)-r.x)*l,r.y+(n.getY(d)-r.y)*l,r.z+(n.getZ(d)-r.z)*l*.8)}}t.computeVertexNormals();let o=(a,l,h)=>{let d=new xn;return d.moveTo(...a),d.lineTo(...l),d.lineTo(...h),new Un(d,{depth:.03,bevelEnabled:!1}).translate(0,0,-.015)};return Ke([t,o([.1,1.05],[.5,1.35],[.22,1.15]),o([.1,1.05],[.02,1.55],[.24,1.2]),o([.12,1.1],[.34,1.55],[.25,1.18]),o([-.14,.35],[-.42,.62],[-.16,.66]),o([-.1,.7],[-.3,1.02],[-.02,.96])]).scale(i,i,i)}var Sa=i=>{let e=fo({li:i.l*.8,di:i.d*.56,y1:i.y0+(i.y1-i.y0)*.44,lo:i.l,d0:i.d,y0:i.y0,so:i.so,pit:i.pit,shiro:i.shiro??1});return Ut(e,es({l:i.l*.8+.1,d:i.d*.58,y1:i.y1,y0:i.y0+(i.y1-i.y0)*.42,pit:i.pit,shachi:i.shachi,tsuma:.42,iro:i.iro??"W",ura:i.shiro===0?"D":"W"})),e};function ji(i,e,t,n,s,r,o=.5,a=2){let l=i[e];l.push(ye(t,n,s,0,r+n/2,0,.02));for(let h of[0,1,2,3]){let d=h&1?s:t,g=(h&1?t:s)/2,c=Math.max(1,Math.round(d/o)),u=[];for(let f=0;f<=c;f++)u.push(new cn(.055,n,.05).translate(-d/2+d*f/c,r+n/2,g+.015));for(let f=0;f<=a;f++)u.push(new cn(d+.06,.08,.07).translate(0,r+n*f/a,g+.02));for(let f of u)l.push(f.rotateY(h*Math.PI/2))}}function oi(i,e,t,n,s,r,o=0,a=0,l="D"){let h=[],d=[ye(s,r,.05,0,0,.03,.005)],g=Math.round(s/.13);for(let u=0;u<=g;u++)h.push(new cn(.045,r,.06).translate(-s/2+s*u/g,0,.07));h.push(ye(s+.14,.09,.13,0,r/2,.06,.01),ye(s+.14,.09,.13,0,-r/2,.06,.01));let c=new ct().makeRotationY(o).setPosition(e,t,n);for(let u of h)i[l].push(u.applyMatrix4(c));for(let u of d)i[a?"A":"B"].push(u.applyMatrix4(c))}function Jl(i,e,t,n,s=.9,r=.62){let o=i.I;for(let a=0;a<4;a++){let l=a&1?t:e,h=a&1?e:t,d=Math.max(2,Math.round(n/(r*.78)));for(let g=0;g<d;g++){let c=(g+.5)/d,u=s*Math.pow(1-c,1.5),f=l/2+u,m=h/2+u,p=n/d,_=-f;for(;_<f-.05;){let y=Math.min(f-_,E(r*.55,r*1.65));f-_-y<r*.4&&(y=f-_);let M=new _s(y*E(1,1.12),p*E(.98,1.42),.5,2,.15),w=M.attributes.position,T=E(-.22,.22),v=E(-.25,.25);for(let x=0;x<w.count;x++)w.setY(x,w.getY(x)*(1+T*w.getX(x)/y*2)+v*p*w.getX(x)/y),w.setX(x,w.getX(x)*(1+v*.6*w.getY(x)/p));M.computeVertexNormals(),M.rotateZ(E(-.1,.1)).rotateX(-Math.atan(s*1.5*Math.pow(1-c,.5)/n)+E(-.05,.05)).rotateY(E(-.05,.05)).translate(_+y/2,(g+.5)*p+E(-.1,.1)*p,m-.2+E(-.05,.06)),o.push(M.rotateY(a*Math.PI/2)),_+=y}}}o.push(new cn(e+.02,n*.98,t+.02).translate(0,n*.49,0))}function ba(i,e=1.9){let t=hn();t.W.push(ye(i,e-.35,.34,0,.35+(e-.35)/2,0,.01)),t.I.push(ye(i+.05,.42,.5,0,.2,0,.03)),Ut(t,es({l:i/2+.08,d:.52,y1:e+.34,y0:e+.04,pit:.26,mune:.62,tsuma:.1}));for(let n=-i/2+1.4;n<i/2-1;n+=2.4)t.B.push(ye(.2,.3,.36,n,e*.62,0,.01));return t}function po(i){let e=hn();if(i==3){Jl(e,8.7,7.7,2.6,1.1,.7),ji(e,"D",8.5,1.75,7.5,2.6,.5,2),e.W.push(ye(8.4,1.15,7.4,0,2.6+2.3,0,.01));for(let n of[-2.1,2.1])for(let s of[0,1])oi(e,s?-n:n,2.6+2.32,(s?-1:1)*3.72,.95,.72,s*Math.PI);for(let n of[-1,1])oi(e,n*4.22,2.6+2.32,0,.95,.72,n*Math.PI/2);Ut(e,fo({li:3.75,di:3.25,y1:2.6+3.95,lo:5.45,d0:4.95,y0:2.6+2.95,so:.34})),ji(e,"D",7.4,1.35,6.4,2.6+3.75,.5,2);for(let n of[0,1])for(let s of[-1.1,1.1])oi(e,s,2.6+4.4,(n?-1:1)*3.2,1,.8,n*Math.PI);Ut(e,fo({li:2.85,di:2.35,y1:2.6+6.15,lo:4.75,d0:4.2,y0:2.6+5.05,so:.34}));{let n=es({l:1.5,d:1.5,y1:1.35,y0:.15,pit:.26,mune:.75,tsuma:.3});Ut(e,n,0,2.6+5.2,2.85,-Math.PI/2)}ji(e,"D",5.5,1.3,4.5,2.6+5.95,.5,2);for(let n of[0,1])for(let s of[-1.4,1.4])oi(e,s,2.6+6.6,(n?-1:1)*2.25,.9,.75,n*Math.PI);Ut(e,Sa({l:3.95,d:3.5,y1:2.6+9.55,y0:2.6+7.15,so:.36,shachi:.95}))}else{Jl(e,6.3,5.7,2.9,1,.66),ji(e,"B",6.1,2.5,5.5,2.9,.46,4),e.W.push(ye(6,.5,5.4,0,2.9+2.7,0,.01)),oi(e,1.5,2.9+1.7,2.76,.7,.7),Ut(e,fo({li:2.35,di:2.05,y1:2.9+4,lo:4.05,d0:3.75,y0:2.9+2.95,so:.3}));{let n=es({l:1.25,d:1.35,y1:1.2,y0:.12,pit:.26,mune:.7,tsuma:.28});Ut(e,n,0,2.9+3.1,2.5,-Math.PI/2)}ji(e,"B",4.6,.85,4,2.9+3.85,.46,2),e.W.push(ye(4.55,.9,3.95,0,2.9+5.1,0,.01)),oi(e,.9,2.9+5,2,.8,.6),Ut(e,Sa({l:3.4,d:3,y1:2.9+7.6,y0:2.9+5.5,so:.3,shachi:.75}))}return e}function Ea(){let i=hn(),e=i.D;for(let t of[-5,-3.3,-1.62,1.62,3.3,5])for(let n of[-1.5,1.5])e.push(ye(.44,3.3,.44,t,1.75,n,.03));for(let t of[-1,1])for(let[n,s]of[[2.45,1.3],[4.15,1.3]]){for(let r of[1.42]){e.push(ye(s,2.9,.12,t*n,1.65,r,.01));for(let o=0;o<=4;o++)e.push(ye(.05,2.9,.05,t*(n-s/2+s*o/4),1.65,r+.08,.01));for(let o of[.35,1.75,3])e.push(ye(s,.13,.08,t*n,o,r+.09,.01))}e.push(ye(s,2.9,.1,t*n,1.65,-1.42,.01))}for(let t of[-1,1])e.push(ye(.1,2.9,2.7,t*1.66,1.65,0,.01),ye(.1,2.95,2.3,t*1.5,1.68,-1.9,.01)),i.D.push(ye(.14,2.9,3,t*5.1,1.65,0,.01));e.push(ye(11,.5,.5,0,3.52,1.5,.03),ye(11,.5,.5,0,3.52,-1.5,.03),ye(10.6,.14,3.4,0,3.72,0,.01));for(let t=0;t<9;t++)e.push(ye(.16,.2,3.6,-4.8+t*1.2,3.55,0,.01));for(let t of[-1,1])for(let n of[1.74,-1.74])i.I.push(ye(.7,.22,.7,t*1.62,.08,n*.86,.05));i.I.push(ye(11.4,.2,.8,0,.02,2,.06)),Ut(i,fo({li:4.95,di:1.65,y1:4.55,lo:6.35,d0:2.95,y0:3.78,so:.28})),i.W.push(ye(9.8,1.45,3.2,0,5.15,0,.01)),oi(i,0,5.15,1.6,4.6,1.05),oi(i,0,5.15,-1.6,4.6,1.05,Math.PI),Ut(i,Sa({l:6.6,d:3.25,y1:7.95,y0:5.85,so:.34,shachi:.95}));for(let t of[-1,1]){let n=t*6.75;{let s=hn();ji(s,"B",2.6,2.3,2.2,.1,.5,3),Ut(i,s,n)}i.W.push(ye(2.5,.6,2.1,n,2.7,0,.01)),Ut(i,es({l:1.6,d:1.75,y1:4,y0:3.05,pit:.3,mune:.8}),n)}return i}function eh({w:i=7,d:e=5.4,h:t=2.7,ni:n=0,ak:s=1}={}){let r=hn();r.I.push(ye(i+.2,.4,e+.2,0,.16,0,.06)),ji(r,"B",i,t-.3,e,.32,.42,2);let o=[];for(let l=-i/2+1.2;l<i/2-.6;l+=2.1)o.push(l);for(let l of[0,1])o.forEach((h,d)=>oi(r,h,1.55,(l?-1:1)*(e/2+.01),d%2?1.5:.95,d%2?1.5:.75,l*Math.PI,s&&st()<.6,"B"));for(let l of[-1,1])oi(r,l*(i/2+.01),1.7,E(-.8,.8),1,.8,l*Math.PI/2,s&&st()<.6,"B");let a=t+.05;if(n){Ut(r,fo({li:i/2-.7,di:e/2-.6,y1:a+.75,lo:i/2+.6,d0:e/2+.65,y0:a,so:.08,shiro:0})),ji(r,"B",i-1.5,2,e-1.3,a+.6,.42,1);for(let l of[0,1])oi(r,0,a+1.65,(l?-1:1)*(e/2-.64),2.6,1,l*Math.PI,s&&st()<.7,"B");Ut(r,es({l:i/2-.2,d:e/2+.05,y1:a+4.05,y0:a+2.5,iro:"B",ura:"D",tsuma:.55}))}else Ut(r,es({l:i/2+.45,d:e/2+.6,y1:a+1.55,y0:a,iro:"B",ura:"D",tsuma:.46}));return r}function Xu(i,e=1.35){let t=hn();t.I.push(ye(i,.3,.55,0,.12,0,.08));let n=Math.round((e-.28)/.062);for(let s=0;s<n;s++){let r=-i/2+s%2*.12;for(;r<i/2-.1;){let o=E(.24,.33);t.K.push(new tt(.27,.27,o*.96,5,1,!0,Math.PI*.3,Math.PI*.4).rotateZ(Math.PI/2).rotateX(-Math.PI/2*0).scale(1,.32,1).translate(r+o/2,.3+s*.062-0,-.02+E(-.02,.02))),t.K.push(new cn(o*.96,.04,.4).translate(r+o/2,.3+s*.062,E(-.025,.025))),r+=o}}for(let s=-i/2+.7;s<i/2;s+=1.4)t.D.push(ye(.13,e,.48,s,e/2,0,.02));return Ut(t,es({l:i/2+.05,d:.42,y1:e+.26,y0:e+.02,pit:.24,mune:.55,tsuma:.08,iro:"K",ura:"D"})),t}var Wp="/nishio-rittai/s0-WMRO3RIT.webp";var Xp="/nishio-rittai/s1-7RESOLOE.webp";var Hp="/nishio-rittai/s2-NXAG3SOU.webp";var Yp="/nishio-rittai/s3-DRRDMXPT.webp";var ai=-13,ts=-63,Hu="\u897F\u5C3E\u5E02\u6B74\u53F2\u516C\u5712\uFF08\u897F\u5C3E\u5E02\u9326\u57CE\u753A\uFF09",pv=()=>{let i=hn();i.I.push(ye(8.6,.3,6,0,.12,0,.04)),ji(i,"D",7.6,2.3,4.6,.5,.9,2);for(let e of[-2.7,-1])oi(i,e,1.7,2.32,1.5,1.7,0,1);oi(i,2.3,1.7,2.32,1.6,1.8,0,1),Ut(i,Sa({l:5,d:3.7,y1:5.1,y0:2.95,so:.12})),Ut(i,es({l:1.6,d:1.5,y1:1.3,y0:.25,pit:.28,mune:.7}),2.3,2.6,2.6,-Math.PI/2);for(let e of[1.1,3.5])i.D.push(ye(.16,2.7,.16,e,1.4,4,.01));return i},qp={na:"\u897F\u5C3E\u57CE",hi:"\u897F\u5C3E\u5E02\u6B74\u53F2\u516C\u5712",ten:{sun:[-.66,.46,.42],k0:[.24,.36,.56],k1:[.36,.43,.54],k2:[.98,.74,.5],k3:[.6,.45,.28],kd:[.003,.0075],s0:[.5,.6,.76],s1:[.045,.17,.56],s2:[1.05,.72,.46],m0:[.78,.8,.88],m1:[1.6,1.3,1.05],sc:[1,.8,.55],si:6.4,h0:[.5,.62,.92],h1:[.26,.22,.14],hi:1,env:1,moya:[.4,.4,.42],mo:.45,suji:[1,.8,.5],ha:10135628,hg:[.022,.036],ex:.98},tsukuru(i,e){let t=(c,u)=>{let f=Math.hypot((c-1.5)/15,(u-ts+2)/12);return 1.7*Math.max(0,1-Math.pow(f,4))},n=(c,u)=>{let f=Math.max(0,Math.abs(c)-3),m=Math.min(1,f/5)*(.18+.2*Math.sin(c*.31+u*.17)+.12*Math.sin(u*.41-c*.2))+Math.max(0,Math.abs(c)-15)*.12-.02;return Math.abs(u-ai)<6&&(m*=Math.min(1,Math.max(0,Math.abs(u-ai)-3)/3)),m+(u<-44?t(c,u)*Math.min(1,Math.max(Math.max(0,Math.abs(c)-3)/3,(-54.5-u)/3>0?1:0)):0)};wn(n),Ji(i,{w:96,d:150,z:-42,ue:`{float q=smoothstep(.30,.52,A.a+.25*(gA.r-.5));vec3 ha=mix(vec3(.17,.105,.05),vec3(.34,.23,.12),gA.r);vec3 ku=mix(vec3(.05,.095,.02),vec3(.17,.24,.055),gA.r);vec3 e=mix(ha,ku,q);float mi=2.5+.35*(gA.r-.5)+.5*smoothstep(-2.,-9.,vW.z)*smoothstep(-24.,-17.,vW.z)+3.*smoothstep(-48.,-53.,vW.z);float gr=smoothstep(mi+.25,mi-.1,abs(vW.x))*smoothstep(-55.6,-54.6,vW.z);${ho}e=mix(e,ja*vec3(1.32,1.16,.90)+.05,gr);G+=vec3(j.y-.5,0.,j.z-.5)*gr*1.6;diffuseColor.rgb=e;}`});let s=hn();Ut(s,Ea(),0,0,ai),Ut(s,ba(9,2),-12.3,0,ai),Ut(s,ba(9,2),12.3,0,ai),Ut(s,po(3),0,n(0,ts),ts),Ut(s,ba(10,1.8),-10.6,n(-10,ts)+.4,ts-1),Ut(s,ba(10,1.8),10.6,n(10,ts)+.4,ts-1);for(let c=-9;c<9;){let u=E(.6,1.2);s.I.push(ye(u,E(.5,.8),.6,c+u/2,.2,-55+E(-.08,.08),.12)),c+=u}for(let c of[-1,1])for(let u=12;u>-52;){let f=E(.32,.6);Math.abs(u-ai)>3.4&&s.I.push(ye(E(.22,.34),.26,f*.94,c*(2.72+(u<-49,0)),.03,u-f/2,.08)),u-=f}ei(i,s);let r=[],o=$e({c:2302239,s:1,b:.5,r:.55,m:.6});for(let c of[-1,1]){let u=c*3.55,f=ai+4.4,m=[];for(let y=0;y<3;y++){let M=y*2.094+.5;m.push(new tt(.022,.022,1.55,6).rotateZ(.26).rotateY(M).translate(Math.cos(M)*.2,.72,-Math.sin(M)*.2))}m.push(Xn([[.13,1.32],[.31,1.68],[.33,1.72],[.29,1.7],[.1,1.35]],10)),ot(i,Ke(m),o,u,0,f);let p=new Fe(Xn([[0,1.62],[.17,1.68],[.22,1.8],[.17,1.98],[.08,2.16],[0,2.34]],14),new on({color:0}));p.position.set(u,0,f),i.add(p);let _=[u,f,.4];_.hi=p.material,_.y=1.9,_.me=p,r.push(_)}let a=r.map(c=>{let u=new $n(new Ce(1,.5,.16),10,12,1.8);return u.position.set(c[0],2.3,c[1]+.2),i.add(u),u}),l=[],h=[...r.map(c=>[c[0],c[1],.4])];for(let c=0;c<22;c++)l.push([-33+c*3.1+E(-1,1),ts-13-c%2*4,E(8,12),E(3,4.4)]);for(let c of[-1,1]){for(let u=20;u>-60;u-=6.2)l.push([c*E(16,24),u+E(-2,2),E(6,10),E(2.6,3.8)]);for(let u=8;u>-48;u-=7.4)if(Math.abs(u-ai)>5){let f=c*E(6.4,9.5);l.push([f,u+E(-1.5,1.5),E(4.6,6.6),E(1.9,2.7)]),h.push([f,u,.6])}for(let u=0;u<16;u++){let f=E(7,-50);Math.abs(f-ai)>4.5&&l.push([c*E(4,6),f,E(.7,1.2),E(.7,1.1),1])}for(let u=0;u<6;u++)l.push([c*E(5.6,14),ts+E(3,9),E(1.2,2),E(1,1.7),1])}for(let c=0;c<12;c++)l.push([-26+c*4.6,E(24,30),E(8,12),E(3,4)]);ri(i,l,e?8:11);let d=[];for(let c of[-1,1])for(let u of[-24,-37,-49])u>-45&&d.push([c*E(5.6,6.6),u+c*2,E(4.6,5.8),E(.6,1.2)]);wa(i,d,e?10:14);for(let[c,u]of d)h.push([c,u,.45]);$i(i,e?13e3:26e3,{z0:22,z1:-74,ok:(c,u)=>Math.abs(c)>2.95&&Math.abs(u-ai)>2.6&&!(u<-49&&u>-55&&Math.abs(c)<6)&&!(Math.abs(c)<6&&u<ts+5.4)});let g=[];for(let c=0;c<22;c++){let u=E(10,-46);Math.abs(u-ai)>5&&g.push([(c%2?-1:1)*E(3.5,5.6),u])}return uo(i,e?1500:3e3,{K:g,mn:3.1,w:.8}),{A:h,TO:r,akari:a.map((c,u)=>({l:c,b:9,to:r[u]})),suji:0,cho:7,owari:-52,ashi:(c,u)=>Math.abs(u-ai)<2&&Math.abs(c)<1.6?.02:gn(c,u)+.02,seigen(c){c.x=Math.max(-10,Math.min(10,c.x)),c.z=Math.max(-53.8,Math.min(14.5,c.z));let u=c.z-ai;Math.abs(u)<2.7&&Math.abs(c.x)>1.15&&(Math.abs(u)>2.2?c.z=ai+Math.sign(u)*2.7:c.x=Math.sign(c.x)*1.15)},mae:c=>c.z<-51.5&&Math.abs(c.x)<3,ugoku(c,u){for(let f of r)f.me.scale.set(1+.12*Math.sin(u*11),1+.22*Math.sin(u*9+1)+.1*Math.sin(u*23),1)},card:[[Wp,"\u936E\u77F3\u9580","\u4E8C\u306E\u4E38\u306E \u8868\u9580\u3092 \u5FA9\u5143",[0,1,-5],10,c=>{let u=hn();Ut(u,Ea()),ei(c,u)},Hu,"\u540D\u53E4\u5C4B\u592A\u90CE\uFF08CC BY-SA 3.0\uFF09"],[Yp,"\u65E7\u8FD1\u885B\u90B8","\u4EAC\u90FD\u304B\u3089 \u3046\u3064\u3057\u305F \u5EFA\u7269",[-1.6,1,-27],8.6,c=>{let u=hn();Ut(u,pv()),ei(c,u)},Hu,"Evelyn-rose\uFF08CC0\uFF09"],[Hp,"\u4E8C\u306E\u4E38 \u4E11\u5BC5\u6AD3","\u77F3\u57A3\u306E \u4E0A\u306E \u9ED2\u3044 \u4E8C\u5C64\u306E \u6AD3",[1.6,1,-38],9.6,c=>{let u=hn();Ut(u,po(2),0,-1),ei(c,u)},"\u897F\u5C3E\u57CE\u8DE1\uFF08\u897F\u5C3E\u5E02\u9326\u57CE\u753A\uFF09","Evelyn-rose\uFF08CC0\uFF09"],[Xp,"\u672C\u4E38 \u4E11\u5BC5\u6AD3","\u4E09\u5C64\u306E \u6AD3\u3092 \u5FA9\u5143",[0,1,-50],12.5,c=>{let u=hn();Ut(u,po(3),0,-1),ei(c,u)},Hu,"\u540D\u53E4\u5C4B\u592A\u90CE\uFF08CC BY-SA 3.0\uFF09"]]}}};var Kp="/nishio-rittai/t0-Q35TC2IU.webp";var Zp="/nishio-rittai/t1-2JLJSFSY.webp";var Qp="/nishio-rittai/t2-VJDWTSSP.webp";var $p="/nishio-rittai/t3-UVT5CVLJ.webp";var Jp="/nishio-rittai/t4-FTF6BIMM.webp";var Yu="\u7A32\u8377\u5C71\u8336\u5712\u516C\u5712\uFF08\u897F\u5C3E\u5E02\u4E0A\u753A\uFF09",nm='"Hiragino Mincho ProN","Yu Mincho",serif';function vv(i){let e=[],t=(r,o)=>{let a=(r-.5)*2.5,l=1+.05*Math.sin(o*9);return[Math.sin(a)*.72*l,Math.max(0,.18+Math.cos(a)*.62)*l,o*.5]};e.push(An((r,o)=>t(1-r,o),7,3,1));let n=e[0].attributes.position,s=[];for(let r=0;r<i;r++){let o=st(),a=E(-1,1),l=t(o,a),h=(o-.5)*2.5,d=new D(Math.sin(h),Math.cos(h)+.25,E(-.3,.3)).normalize(),g=new Ot(.34,.34).rotateZ(st()*6.3);g.lookAt(new D(d.x+E(-.8,.8),d.y+E(-.5,.8),d.z+E(-.8,.8))),g.translate(l[0]+d.x*.03,l[1]+d.y*.03,l[2]);let c=g.attributes.normal;for(let u=0;u<4;u++)c.setXYZ(u,d.x,d.y,d.z);s.push(g)}return[e[0],Ke(s)]}function qu(i,e,t){let[n,s]=vv(t),r=[];for(let[f,m,p]of e)for(let _=m-.5;_>p;_--)r.push([f,_]);let o=Kt(256,256,f=>{for(let m=0;m<150;m++){let p=E(16,240),_=E(16,240),y=st()<.45;f.save(),f.translate(p,_),f.rotate(st()*6.3),f.scale(.62,.72),f.fillStyle=y?`hsl(${E(76,92)},${E(50,66)}%,${E(46,64)}%)`:`hsl(${E(90,118)},${E(34,50)}%,${E(20,38)}%)`,f.beginPath(),f.moveTo(-26,0),f.quadraticCurveTo(-4,-15,26,0),f.quadraticCurveTo(-4,15,-26,0),f.fill(),f.strokeStyle="#ffffff30",f.lineWidth=1.5,f.beginPath(),f.moveTo(-24,0),f.lineTo(22,0),f.stroke(),f.restore()}}),a=new an(n,$e({c:3495196,s:1.6,b:2,ao:.35,side:xt}),r.length),l=new an(s,xs(o,16777215,".006"),r.length),h=new ct,d=new Zt,g=new D(0,1,0),c=new Ce,u=[];for(let[f,m,p]of e)for(let[_,y]of[[m,1],[p,-1]])u.push(new mn(1,14,8,0,6.3,0,1.6).scale(.74,.8,.42).translate(f,gn(f,_)-.02,_-y*.02));{let f=new Fe(Ke(u),a.material);f.castShadow=f.receiveShadow=!0,i.add(f)}r.forEach(([f,m],p)=>{let _=E(.94,1.08);h.compose(new D(f+E(-.03,.03),gn(f,m)-.03,m),d.setFromAxisAngle(g,st()<.5?0:Math.PI),new D(_,_,1.03)),a.setMatrixAt(p,h),l.setMatrixAt(p,h),l.setColorAt(p,c.setHSL(E(.2,.27),E(.35,.5),E(.46,.62)))});for(let f of[a,l])f.castShadow=f===a,f.receiveShadow=!0,f.frustumCulled=!1,i.add(f)}var im=(i,e,t,n,s)=>{let r=new it({color:e,alphaMap:Kt(256,Math.round(256*n/t),(o,a,l)=>{o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle";let h=i.length;o.font=`700 ${Math.min(a*.86,l/h*.9)}px ${nm}`,[...i].forEach((d,g)=>o.fillText(d,a/2,l*(g+.5)/h))}),transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-3});return new Fe(new Ot(t,n),r)};function jp(i,e,t,n=1){let s=new Rt,r=hn();Jl(r,3.3,3.3,1.7,.55,.75);let o=[];[[2.3,.36],[1.95,.34],[1.6,.34],[1.3,.32]].reduce((c,[u,f])=>(o.push(ye(u,f,u,0,c+f/2,0,.03)),c+f),1.68);let l=(c=>Xn(c.map(([u,f])=>[u*1.414,f]),4).rotateY(Math.PI/4).toNonIndexed())([[.56,3],[.5,3.12],[.34,3.5],[.33,3.7],[.44,4.02],[.5,4.1],[0,4.1]]);l.computeVertexNormals(),o.push(l,ye(1.12,.3,1.12,0,4.26,0,.03));for(let c of[-1,1])for(let u of[-1,1])o.push(ye(.14,.66,.14,c*.36,4.74,u*.36,.01));o.push(ye(.92,.12,.92,0,5.1,0,.02));let h=An((c,u)=>{let f=.3+c*.75;return[f*u,5.72-.5*Math.pow(c,.7)+.2*Math.pow(Math.abs(u),4)*c*c,f]},6,10);for(let c=0;c<4;c++)o.push(h.clone().rotateY(c*Math.PI/2),An((u,f)=>{let m=.3+u*.74;return[m*f,5.24+.2*Math.pow(Math.abs(f),4)*u*u-.02,m]},4,10,1).rotateY(c*Math.PI/2),An((u,f)=>[1.05*f,5.22+.2*Math.pow(Math.abs(f),4)-u*.12+.02,1.045],1,10).rotateY(c*Math.PI/2));o.push(Xn([[.32,5.7],[.4,5.82],[.3,5.9],[.24,5.95],[.36,6.1],[.36,6.24],[.24,6.42],[0,6.54]],20)),ei(s,r),ot(s,Ke(o),Ui());let d=im("\u5E38\u591C\u71C8",1775378,.42,.92);d.position.set(0,3.56,.42),s.add(d);let g=new Fe(new cn(.5,.5,.5),new on({color:new Ce(.12,.07,.04)}));return g.position.y=4.74,s.add(g),s.scale.setScalar(n),s.position.set(e,0,t),i.add(s),Object.assign([e,t,2.5*n],{hi:g.material,y:4.74*n})}function em(i,e,t){let n=[],s=[],r=[];for(let h=0;h<6;h++){let d=h/6*6.283+.52;s.push(new tt(.09,.1,2.5,12).translate(Math.cos(d)*2.1,1.3,Math.sin(d)*2.1));let g=new D(Math.cos(d)*3,2.52,Math.sin(d)*3),c=new D(0,3.95,0);r.push(new ln(new Ks(c,g),2,.085,6));let u=new D(Math.cos(d+1.047)*3,2.52,Math.sin(d+1.047)*3);s.push(new ln(new Ks(g,u),1,.1,5))}n.push(new yi(3.05,1.45,6,14,!0).rotateY(-.52+Math.PI/2+Math.PI/6*0).translate(0,3.23,0));for(let h=1;h<13;h++){let d=h/13;n.push(new tt(3.05*d+0,3.05*d+.035,.05,6,1,!0).rotateY(-.52+Math.PI/2).translate(0,3.955-1.45*d,0))}let a=gn?gn(e,t):0,l=(h,d)=>ot(i,Ke(h),d,e,a,t);l(n,$e({c:8145462,s:1.6,b:1.6,lo:.5,hi:1.4,side:xt})),l(r,$e({c:12032640,s:1,b:.5})),l(s,$e({c:9926506,s:1,b:.4,r:.6})),l([new tt(2.5,2.55,.16,6).rotateY(Math.PI/6).translate(0,.05,0)],$e({c:10129544,s:.7,b:1})),l([new tt(.62,.62,.12,24).translate(0,.78,0),new tt(.24,.3,.7,16).translate(0,.4,0),...[0,1,2,3].map(h=>ye(.95,.4,.36,Math.cos(h*1.571)*1.15,.3,Math.sin(h*1.571)*1.15,.05))],$e({c:7031092,s:1,b:1}))}function tm(i,e,t,n=0){let s=new xn;s.moveTo(-.5,0),s.lineTo(-.47,2.1),s.quadraticCurveTo(-.42,2.72,0,2.8),s.quadraticCurveTo(.4,2.74,.46,2.1),s.lineTo(.5,0);let r=new Rt;ot(r,new Un(s,{depth:.3,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:12}).translate(0,0,-.15),Ui()),ot(r,Ke([ye(1.5,.34,.95,0,.05,0,.13)]),$e({c:7235421,s:.9,b:2,moss:.6}));let o=im("\u91D1\u77F3\u795E\u793E\u8336\u5712",1841172,.44,2);o.position.set(0,1.42,.206),r.add(o),r.position.set(e,n,t),i.add(r)}function th(i,e,t,n,s,r={}){let o=[],a=r.h??2.45,l=r.d??4,h=r.y??((p,_)=>gn(p,_)),d=[],g=[];for(let p=e;p<=t+.01;p+=l)d.push(p);for(let p=n;p>=s-.01;p-=l)g.push(p);for(let p of d)for(let _ of g)o.push(new tt(.034,.034,a,7).translate(p,a/2,_));for(let p of d)o.push(new tt(.022,.022,n-s,6).rotateX(Math.PI/2).translate(p,a,(n+s)/2));for(let p of g)o.push(new tt(.022,.022,t-e,6).rotateZ(Math.PI/2).translate((e+t)/2,a+.03,p));ot(i,Ke(o),new it({color:11844288,metalness:.7,roughness:.42}));let c=Kt(128,128,(p,_)=>{p.fillStyle="#e6e6e6",p.fillRect(0,0,_,_),p.fillStyle="#a8a8a8";for(let y=0;y<_;y+=4)p.fillRect(y,0,1,_),p.fillRect(0,y,_,1)});c.wrapS=c.wrapT=zi;let u=new it({color:1184790,roughness:.9,side:xt,transparent:!0,alphaMap:c,opacity:1}),f=[],m=[];for(let p=0;p<g.length-1;p++){let _=(r.maki??(()=>!1))(p),y=g[p],M=g[p+1];if(_)for(let w=0;w<1;w++){let T=[];for(let v=0;v<=16;v++)T.push(new D(e+(t-e)*v/16,a-.06-.1*Math.abs(Math.sin(v*Math.PI/4)),y));m.push(new ln(new en(T),40,.13,7))}else f.push(An((w,T)=>[e+(t-e)*(T+1)/2,a-.02-.13*Math.sin(w*Math.PI)*(1+.4*Math.sin(T*9)),y+(M-y)*(0+w*.9)],6,28))}if(f.length){let p=Ke(f),_=p.attributes.uv,y=p.attributes.position;for(let w=0;w<y.count;w++)_.setXY(w,y.getX(w)*2,y.getZ(w)*2);let M=new Fe(p,u);M.castShadow=!0,i.add(M)}m.length&&ot(i,Ke(m),$e({c:1382170,s:2,b:1.4}))}function wv(i,e,t,n=0,s=1){let r=new Rt,o=new Rt,a=new it({color:13028560,metalness:.5,roughness:.4}),l=new Fe(new tt(.07,.09,6,12).translate(0,3,0),a),h=new Fe(new tt(.19,.22,.6,16).rotateX(Math.PI/2).translate(0,6.05,.1),a);l.castShadow=!0;for(let d=0;d<3;d++){let g=new xn;g.moveTo(-.05,.1),g.quadraticCurveTo(-.22,.55,-.1,.95),g.quadraticCurveTo(.02,1.05,.12,.9),g.quadraticCurveTo(.12,.4,.05,.1);let c=new Fe(new Un(g,{depth:.015,bevelEnabled:!1}).rotateY(.35).rotateZ(d*2.094),a);c.castShadow=!0,o.add(c)}return o.position.set(0,6.05,.45),r.add(l,h,o),r.position.set(e,n,t),r.rotation.y=.4,r.scale.setScalar(s),i.add(r),o}var sm={na:"\u7A32\u8377\u5C71\u8336\u5712",hi:"\u897F\u5C3E\u5E02\u4E0A\u753A",ten:{sun:[-.34,.36,-.8],k0:[.2,.34,.44],k1:[.36,.46,.46],k2:[1.05,.8,.46],k3:[.8,.6,.3],kd:[.003,.012],s0:[.5,.62,.66],s1:[.05,.21,.52],s2:[1.05,.78,.46],m0:[.72,.76,.84],m1:[1.8,1.35,.9],sc:[1,.8,.48],si:5.8,h0:[.52,.66,.8],h1:[.22,.24,.1],hi:1,env:.95,moya:[.42,.46,.4],mo:.5,suji:[.42,.33,.17],ha:10336330,hg:[.03,.07],ex:1},tsukuru(i,e){wn((c,u)=>Math.max(0,Math.abs(c)-26)*.05*(1+.3*Math.sin(u*.1))-.02+(u<-54?.02*Math.sin(c)*0:0)),Ji(i,{w:150,d:170,z:-40,nw:80,nd:90,ue:`{vec3 tu=mix(vec3(.12,.07,.035),vec3(.30,.19,.105),gA.r);vec3 ku=mix(vec3(.05,.085,.02),vec3(.17,.22,.06),gA.r);float ko=smoothstep(-54.,-56.,vW.z);float q=smoothstep(.40,.62,A.a+.25*(gA.r-.5));float w=abs(vW.x);float fu=smoothstep(1.3,1.55,w+.3*(gA.r-.5))*smoothstep(2.1,1.8,w);vec3 e=mix(tu,ku,max(q*mix(.35,1.,ko),fu*.9));float gr=smoothstep(1.62,1.35,w+.25*(gA.r-.5))*(1.-ko);float pz=ko*smoothstep(4.6,4.4,length(vec2(vW.x*.8,vW.z+62.)))+smoothstep(1.7,1.55,w)*ko*smoothstep(-66.,-65.,vW.z);${ho}e=mix(e,mix(tu*1.35,ja*vec3(1.2,1.05,.86)+.03,.55),max(gr,min(1.,pz)));G+=vec3(j.y-.5,0.,j.z-.5)*max(gr,min(1.,pz))*1.3;diffuseColor.rgb=e;}`});let n=[],s=e?7:9;for(let c=0;c<s;c++)for(let u of[-1,1])n.push([u*(2.72+c*1.78),c<4?26:20,-51]);qu(i,n,e?30:50),th(i,-18,-2,10,-50,{maki:c=>!(c>5&&c<11)}),th(i,2,18,10,-50,{maki:c=>!(c>5&&c<11)}),th(i,-2,2,-14,-34,{maki:c=>c%3===2});let r=[[-9.2,-6],[8.8,-22],[-11,-42]].map(([c,u])=>wv(i,c,u)),o=[jp(i,-3.6,-68)];em(i,5.2,-65),tm(i,3.1,-56.5);let a=[[...o[0]],[3.1,-56.5,.75]];for(let c=0;c<6;c++){let u=c/6*6.283+.52;a.push([5.2+Math.cos(u)*2.1,-65+Math.sin(u)*2.1,.12])}a.push([5.2,-65,1]);let l=new $n(new Ce(1,.5,.16),20,16,1.7);l.position.set(-3.6,4.8,-66.6),i.add(l);let h=[],d=Kt(128,512,(c,u,f)=>{c.fillStyle="#1f8a3c",c.fillRect(0,0,u,f),c.fillStyle="#8fcf5a",c.fillRect(0,f-60,u,60),c.fillStyle="#fff",c.textAlign="center",c.textBaseline="middle",c.font=`800 74px ${nm}`,[..."\u897F\u5C3E\u306E\u62B9\u8336"].forEach((m,p)=>c.fillText(m,u/2,54+p*84))});for(let[c,u]of[[-2.6,-54.5],[2.5,-54.2],[-7,-60],[-7.4,-63.4],[8.9,-61]]){let f=new Ot(.55,2.1,8,8),m=new Fe(f,new it({map:d,side:xt,roughness:.8,emissive:16777215,emissiveMap:d,emissiveIntensity:.12}));m.position.set(c+.3,1.62,u),m.castShadow=!0,i.add(m),h.push([m,f.attributes.position.array.slice(),c]),ot(i,new tt(.018,.018,2.8,6).translate(0,1.4,0),new it({color:15263968}),c,0,u),a.push([c,u,.1])}let g=[];for(let[c,u,f,m]of[[-8.5,-70,8,3.2],[9.8,-69.5,9,3.6],[1.2,-75,8.5,3.4],[-14,-66,7,3],[14.5,-64,7,3],[-5,-78,9,3.6],[7,-79,9,3.6]])g.push([c,u,f,m]),a.push([c,u,.6]);for(let c=0;c<13;c++)g.push([c%2?E(-13,-6):E(3.8,13),E(-57,-59.5),E(.7,1),E(.7,1),1]);for(let c=0;c<26;c++)g.push([-60+c*4.8,-84-E(0,8),E(4,8),E(2.4,3.6)]);for(let c=0;c<14;c++)g.push([-36+c*5.4,E(34,40),E(5,8),E(2.6,3.4)]);for(let c of[-1,1])for(let u=24;u>-80;u-=9)g.push([c*E(29,36),u,E(4,8),E(2.4,3.4)]);ri(i,g,e?8:11),$i(i,e?9e3:18e3,{z0:20,z1:-78,ok:(c,u)=>u>-52?Math.abs(c)<2.2:Math.abs(c)>1.8&&Math.hypot(c*.8,u+62)>4.7&&Math.hypot(c+3.6,u+68)>2.6});for(let[c,u,f]of[[120,9,2],[150,15,5]]){let m=[],p=[];for(let M=0;M<=90;M++){let w=M/90*6.283,T=u*(.45+.3*Math.sin(w*5+f)+.2*Math.sin(w*11+f*2)+.1*Math.sin(w*23));if(m.push(Math.sin(w)*c,-3,Math.cos(w)*c-30,Math.sin(w)*c,Math.max(.5,T),Math.cos(w)*c-30),M<90){let v=M*2;p.push(v,v+1,v+2,v+1,v+3,v+2)}}let y=new Fe(jl(m,p),new it({color:2901040,side:xt,roughness:1}));i.add(y)}return{A:a,TO:o,akari:[{l,b:16,to:o[0]}],suji:1,cho:7,owari:-62,ashi:()=>.02,seigen(c){let u=c.z>-52?1.55:9;c.x=Math.max(-u,Math.min(u,c.x)),c.z=Math.max(-72,Math.min(14.5,c.z))},mae:c=>c.z<-60&&Math.hypot(c.x+3.6,c.z+68)<4.6,ugoku(c,u){for(let f of r)f.rotation.z-=c*2.2;for(let[f,m,p]of h){let _=f.geometry.attributes.position;for(let y=0;y<_.count;y++){let M=m[y*3]+.275;_.setZ(y,Math.sin(u*3+M*6+m[y*3+1]*1.4+p)*.13*M)}_.needsUpdate=!0,f.geometry.computeVertexNormals()}},card:[[Kp,"\u8336\u306E \u3046\u306D","\u307E\u308B\u304F \u305D\u308D\u3048\u3066 \u304B\u308B",[0,1,-6],5.4,c=>{let u=gn;wn(()=>0),qu(c,[[-1.9,2.5,-2.5],[0,2.5,-2.5],[1.9,2.5,-2.5]],40),wn(u)},"\u897F\u5C3E\u306E\u8336\u7551\uFF08\u897F\u5C3E\u5E02\uFF09","At by At\uFF08CC BY-SA 3.0\uFF09"],[Zp,"\u8986\u3044\u306E \u8336\u5712","\u9ED2\u3044 \u5E03\u3067 \u65E5\u3092 \u3055\u3048\u304E\u308B",[0,1,-24],6.4,c=>{let u=gn;wn(()=>0),qu(c,[[-1.8,3,-3],[0,3,-3],[1.8,3,-3]],30),th(c,-2.8,2.8,3,-3,{d:2.8,h:2.3,maki:f=>f==0}),wn(u)},"\u4E0B\u753A\u306E\u8336\u5712\uFF08\u897F\u5C3E\u5E02\uFF09","Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"],[Jp,"\u91D1\u77F3\u795E\u793E\u8336\u5712\u306E \u77F3","\u8336\u5712\u306E \u4E2D\u306B \u7ACB\u3064 \u77F3",[1.5,1,-54.8],3.3,c=>{tm(c,0,0)},Yu,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"],[$p,"\u6771\u5C4B","\u8336\u7551\u3092 \u898B\u308F\u305F\u3057\u3066 \u4F11\u3081\u308B",[2,1,-61.5],5.8,c=>{let u=gn;wn(()=>0),em(c,0,0),wn(u)},Yu,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"],[Qp,"\u5E38\u591C\u71C8","\u77F3\u3092 \u3064\u3093\u3060 \u53F0\u306B \u7ACB\u3064",[-2.4,1,-63.6],6.4,c=>{jp(c,0,0).hi.color.setRGB(1.25,.66,.24)},Yu,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"]]}}};var rm="/nishio-rittai/u0-BPE2OUYS.webp";var om="/nishio-rittai/u1-Z76AOS3T.webp";var am="/nishio-rittai/u2-AQP3ZXB5.webp";var cm="/nishio-rittai/u3-NBYCT44Y.webp";var lm="/nishio-rittai/u4-KU77KSXR.webp";var nh="\u4F50\u4E45\u5CF6\uFF08\u897F\u5C3E\u5E02\u4E00\u8272\u753A\uFF09",Hn=-52,Ku=(i,e,t,n,s,r=-.62)=>{let o=new it({color:269352,roughness:.34,metalness:0,envMapIntensity:1.15});o.onBeforeCompile=l=>{l.uniforms.uN=Gt.noi,l.uniforms.uT=Gt.t,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;uniform sampler2D uN;uniform float uT;`).replace("#include <normal_fragment_maps>","{float L=distance(vQ,cameraPosition);vec2 a=(texture2D(uN,vQ.xz*vec2(.05,.09)+uT*vec2(.006,.011)).gb-.5)+(texture2D(uN,vQ.xz*vec2(.13,.21)-uT*vec2(.013,.008)).gb-.5)*.8+(texture2D(uN,vQ.xz*.5+uT*.03).gb-.5)*.5*smoothstep(40.,5.,L);normal=normalize((viewMatrix*vec4(normalize(vec3(a.x*1.1,1.,a.y*1.1)),0.)).xyz);}").replace("#include <opaque_fragment>",`outgoingLight=min(outgoingLight,vec3(1.05,.62,.36));
#include <opaque_fragment>`)};let a=new Fe(new Ot(e,t).rotateX(-Math.PI/2),o);return a.position.set(n,r,s),a.receiveShadow=!0,i.add(a),a};function lr(i,e,t,n,s=1,r=0,o=1){let a=new Rt,l=2.6,h=(_,y)=>{let M=y,w=.78*Math.pow(Math.max(0,1-Math.pow(Math.max(0,M),3.2)),.6)*(M<-.8?.92:1),T=_*Math.PI-Math.PI/2,v=Math.sin(T);return[v*w*(.82+.18*Math.abs(v)),-.36*Math.pow(Math.cos(T),.7)+.42*Math.abs(v)+.32*Math.pow(Math.max(0,M),2)-0,-M*l]},d=new it({color:s?3112900:15330278,roughness:.4,side:xt}),g=new it({color:15659242,roughness:.5}),c=new Fe(An(h,12,26),d),u=[],f=[];for(let _ of[0,1]){let y=[];for(let M=0;M<=20;M++){let w=h(_,-1+M/10);y.push(new D(...w))}u.push(new ln(new en(y),30,.05,6))}let m=new Fe(Ke([...u,ye(1.42,.5,.07,0,.12,l-.02,.02)]),g),p=new Fe(Ke([An((_,y)=>{let M=h(0,y*.96),w=h(1,y*.96);return[M[0]*.9+(w[0]-M[0])*.9*_,M[1]-.2,M[2]]},2,14,1),ye(1.2,.05,.26,0,.2,-.4,.01),ye(1.2,.05,.26,0,.2,1,.01)]),new it({color:12170148,roughness:.8,side:xt}));for(let _ of[c,m,p])_.castShadow=_.receiveShadow=!0;if(a.add(c,m,p),r){let _=new Fe(Ke([ye(1,.85,1.2,0,.65,.5,.06),ye(1.12,.07,1.4,0,1.1,.5,.03),new tt(.02,.03,1.5,6).translate(0,1.8,.5)]),g),y=new Fe(ye(1.02,.3,1,0,.82,.45,.01),new it({color:1582128,roughness:.15}));_.castShadow=!0,a.add(_,y)}return a.position.set(e,-.52,t),a.rotation.y=n,a.scale.setScalar(o),i.add(a),a}function Av(i,e){let t=$e({c:9209984,s:.8,b:.6}),n=[],s=[],r=7.2;for(let[o,a]of e)n.push(new tt(.11,.16,r+.3,12).translate(o,r/2,a),ye(1.5,.08,.08,o,r-.5,a,.01),ye(1.1,.08,.08,o,r-1.1,a,.01),new tt(.2,.2,.6,12).translate(o+.32,r-1.9,a));for(let o=0;o<e.length-1;o++)for(let[a,l]of[[-.65,-.42],[0,-.42],[.65,-.42],[-.5,-1.02],[.5,-1.02]]){let h=e[o],d=e[o+1],g=[];for(let c=0;c<=8;c++){let u=c/8;g.push(new D(h[0]+(d[0]-h[0])*u+a,r+l-Math.sin(u*Math.PI)*.45,h[1]+(d[1]-h[1])*u))}s.push(new ln(new en(g),10,.012,4))}ot(i,Ke(n),t),ot(i,Ke(s),new it({color:1381914}))}function hm(i,e,t,n=0){let s=new Rt,r=new it({color:12854044,roughness:.38,emissive:2360322});ot(s,Ke([ye(.4,.56,.32,0,1.22,0,.06),ye(.46,.07,.38,0,1.52,0,.03),new tt(.05,.05,1,10).translate(0,.5,0)]),r),ot(s,Ke([ye(.28,.035,.02,0,1.36,.165,.005)]),new it({color:1574918})),ot(s,Ke([ye(.26,.16,.012,0,1.14,.166,.004)]),new it({color:15986660})),s.position.set(e,0,t),s.rotation.y=n,i.add(s)}var um=(i,e,t,n,s=1)=>{let r=ye(.42,2.6,.42,0,.35,0,.06),o=r.attributes.position;for(let l=0;l<o.count;l++)o.setX(l,o.getX(l)*(1-.1*o.getY(l))+(o.getY(l)>1.5?o.getX(l)*0:0));r.rotateZ(.12),ot(i,r,$e({c:11049606,s:.9,b:2.2,moss:.5,lo:.4,hi:1.4}),e,n,t).scale.setScalar(s)},fm={na:"\u4F50\u4E45\u5CF6",hi:"\u9ED2\u3044 \u677F\u306E \u5BB6\u306E \u96C6\u843D",ten:{sun:[.1,.2,-.97],k0:[.1,.13,.27],k1:[.25,.17,.28],k2:[.86,.36,.17],k3:[.55,.28,.1],kd:[.0036,.0065],s0:[.42,.24,.36],s1:[.035,.09,.31],s2:[1.12,.42,.15],m0:[.34,.24,.42],m1:[1.9,.7,.3],sc:[1,.56,.26],si:6.6,h0:[.44,.5,.86],h1:[.24,.17,.12],hi:1.25,env:1.1,moya:[.34,.24,.28],mo:.5,suji:[1,.6,.3],ha:9075274,hg:[.03,.06],ex:.86},tsukuru(i,e){let t=(f,m)=>m<Hn+.6?-3:Math.min(1,Math.max(0,Math.abs(f)-9)/8)*(2.2+1.2*Math.sin(m*.12+f*.1))*Math.min(1,Math.max(0,(m-Hn-9)/8))-.02;wn(t),Ji(i,{w:90,d:92,z:-5.2,nw:140,nd:180,ue:"{vec3 tu=mix(vec3(.12,.075,.04),vec3(.30,.21,.12),gA.r);vec3 ku=mix(vec3(.04,.07,.018),vec3(.15,.19,.05),gA.r);vec3 e=mix(tu,ku,smoothstep(.34,.58,A.a+.25*(gA.r-.5)));float w=abs(vW.x+.35*sin(vW.z*.11));float ha=smoothstep(-40.5,-41.5,vW.z);float mi=max(smoothstep(2.1,2.05,w),ha);vec3 co=mix(vec3(.21,.195,.175),vec3(.40,.375,.335),h)*mix(.8,1.1,A.a);co*=1.-.55*smoothstep(.02,.0,abs(fract(vW.z/4.2)-.5)*4.2)*(1.-ha);float mz=smoothstep(1.62,1.65,w)*(1.-ha)*mi;co=mix(co,vec3(.36,.34,.31)*mix(.8,1.15,gA.r),mz);co*=1.-.6*mz*smoothstep(.03,.0,abs(fract(vW.z/.6)-.5)*.6);e=mix(e,co,mi);G=mix(G,G*.45,mi);diffuseColor.rgb=e;}"}),Ku(i,260,240,0,Hn-119);let n=hn(),s=[],r=[],o=f=>-.35*Math.sin(f*.11),a=[[-1,8,7.4,5.4,1,1],[1,6.5,6.4,5,0,1],[-1,-1.8,6,5,0,0],[1,-3.2,7.6,5.6,1,1],[-1,-10.6,7.4,5.4,1,1],[1,-19,7,5.4,1,0],[-1,-19.4,6.2,5,0,1],[-1,-28,8,5.6,1,1],[1,-28.6,6.6,5.2,0,1],[1,-36.6,6.6,5.2,1,0],[-1,-37,6,4.8,0,0],[-1,18,7,5.4,0,1],[1,17,7,5.4,1,1],[0,26,9,6,1,0]];for(let[f,m,p,_,y,M]of a){let w=M?_:p,T=f*(2.55+w/2+E(0,.35))+o(m);Ut(n,eh({w:p,d:_,ni:y}),T,Math.max(0,t(T,m)*.6),m,M?Math.PI/2:0),r.push([T,m,w/2+.45,(M?p:_)/2+.45])}Ut(n,Xu(5.6),2.75+o(-11.4),0,-11.4,Math.PI/2),r.push([2.75,-11.4,.35,2.9]);for(let f of[-1,1]){for(let m=0;m<5;m++){let p=f*(15+m*7.4),_=-60-m*5.5;Ut(n,eh({w:7,d:5.2,ni:m%2}),p,.05,_,f*.35)}n.I.push(ye(44,2.4,.9,f*31,-1.05,-66,.1).rotateY(0))}for(let f=-10.5;f<10.5;){let m=E(.8,1.5);n.I.push(ye(m*.98,1.5,.7,f+m/2,-.72,Hn+.35,.07)),f+=m}for(let f of[-1,1])for(let m=Hn;m>-70;){let p=E(.8,1.5);n.I.push(ye(.7,1.5,p*.98,f*10.6,-.72,m-p/2,.07)),m-=p}ei(i,n);for(let f of[-1,1]){let m=new Fe(new Ot(60,46).rotateX(-Math.PI/2),$e({c:9077364,s:.4,b:1.2,tint:".7,.85,.6"}));m.position.set(f*40.6,-.02,-73),m.receiveShadow=!0,i.add(m)}let l=[];for(let f=-8;f<=8;f+=4)l.push(new tt(.13,.16,.42,12).translate(f,.2,Hn+1.1),new tt(.2,.2,.08,12).translate(f,.42,Hn+1.1)),s.push([f,Hn+1.1,.2]);ot(i,Ke(l),$e({c:3025963,s:1,b:.8,r:.6}));let h=[lr(i,-4.6,Hn-2.4,1.5,1),lr(i,3.6,Hn-3,-1.45,1,0),lr(i,-1.2,Hn-7.5,1.2,0,1,1.25),lr(i,7.4,Hn-8,.3,1),lr(i,-8.2,Hn-10,.2,0)];um(i,1.7,Hn-5.4,-.8),Av(i,[[2.35,14],[-2.35,-6.3],[2.3,-24],[-2.4,-42.2]]);for(let f of[[2.35,14],[-2.35,-6.3],[2.3,-24],[-2.4,-42.2]])s.push([...f,.2]);hm(i,-2.35+o(-15),-15.3,Math.PI/2),s.push([-2.35,-15.3,.3]);for(let[f,m,p,_]of[[-60,-190,46,9],[48,-215,60,12]]){let y=new mn(1,40,16,0,6.3,0,1.57).scale(p,_,14),M=y.attributes.position;for(let T=0;T<M.count;T++)M.setY(T,M.getY(T)*(1+.2*Math.sin(M.getX(T)*.3)));let w=new Fe(y,new it({color:1911846,roughness:1}));w.position.set(f,-1,m),i.add(w)}let d=[];for(let f of[-1,1]){for(let m=30;m>-40;m-=4.6)d.push([f*E(12.5,19),m+E(-1.5,1.5),E(5,8.5),E(2.2,3.4)]);for(let m=0;m<9;m++)d.push([f*E(20,50),-86-E(0,8),E(5,8),E(2.6,3.8)]);for(let m of[2.4,-7,-15,-24,-33])d.push([f*E(3.4,4.4),m+f*.8,E(.8,1.6),E(.6,.9),1])}d.push([5.6,-11.6,3.4,1.5],[6.8,-13.4,4,1.8]);for(let f=0;f<8;f++)d.push([-26+f*7,33,E(7,10),E(3,4)]);let g=(f,m,p=0)=>r.some(_=>Math.abs(f-_[0])<_[2]-p&&Math.abs(m-_[1])<_[3]-p);ri(i,d.filter(f=>!g(f[0],f[1],.4)),e?8:11),$i(i,e?7e3:14e3,{z0:24,z1:-41,s:.55,ok:(f,m)=>Math.abs(f-o(m))>2.2&&!g(f,m,.3)});let c=[];for(let f=0;f<26;f++){let m=E(12,-39),p=(f%2?-1:1)*E(2.45,2.8)+o(m);c.push([p,m])}uo(i,e?1300:2600,{K:c,mn:2.2,w:.22,s:.68});let u=[[-1.6,-10.6],[1.6,-19],[-1.6,-28],[1.6,-3.4]].map(([f,m])=>{let p=new $n(new Ce(1,.55,.2),6,7,1.7);return p.position.set(f,1.7,m),i.add(p),p});return{A:s,akari:u.map(f=>({l:f,b:4.5})),suji:0,cho:0,owari:-49,ashi:()=>.02,seigen(f){if(f.z=Math.max(Hn+.95,Math.min(14.5,f.z)),f.z<-41)f.x=Math.max(-9.6,Math.min(9.6,f.x));else{let m=o(f.z),p=f.z<-40?3:1.95;f.x=Math.max(m-p,Math.min(m+p,f.x))}},haba:f=>f>-41?[o(f)-2.05,o(f)+2.05]:null,mae:f=>f.z<Hn+2.2,ugoku(f,m){h.forEach((p,_)=>{p.position.y=-.52+Math.sin(m*1.1+_*1.7)*.05,p.rotation.z=Math.sin(m*.9+_)*.035,p.rotation.x=Math.sin(m*.7+_*2)*.02})},card:[[rm,"\u9ED2\u3044 \u677F\u306E \u5BB6","\u6F6E\u98A8\u3088\u3051\u306B \u9ED2\u304F \u306C\u3063\u305F",[0,1,-5.5],8.6,f=>{let m=hn();Ut(m,eh({w:7.4,d:5.4,ni:1})),ei(f,m)},nh,"gundam2345\uFF08CC BY 3.0\uFF09"],[am,"\u8D64\u3044 \u30DD\u30B9\u30C8","\u9ED2\u3044 \u304B\u3079\u306E \u524D\u306B \u7ACB\u3064",[-1,1,-15.6],3,f=>{let m=hn();Ut(m,Xu(2.7,1.25),0,0,-.55),ei(f,m),hm(f,0,.2)},nh,"gundam2345\uFF08CC BY 3.0\uFF09"],[om,"\u5CF6\u306E \u6E2F","\u5165\u308A\u6C5F\u306B \u6F01\u306E \u821F\u304C \u306A\u3089\u3076",[.3,1,-44],6.6,f=>{Ku(f,5.6,6.6,0,0,.1);let m=lr(f,-1.1,.2,.3,1,1),p=lr(f,1.3,-.6,-.2,1);m.position.y=p.position.y=.22},nh,"gundam2345\uFF08CC BY 3.0\uFF09"],[cm,"\u8239\u3064\u306A\u304E\u306E \u77F3\u67F1","\u6C5F\u6238\u6642\u4EE3\u306B \u8239\u3092 \u3068\u3081\u305F \u77F3",[3.8,1,-49.4],3,f=>{Ku(f,2.7,3,0,0,.1),um(f,0,0,.35)},nh,"gundam2345\uFF08CC BY 3.0\uFF09"],[lm,"\u5F01\u8CA1\u5929\u306E \u9CE5\u5C45","\u7B52\u5CF6\u306E \u5F01\u8CA1\u5929\u306B \u7ACB\u3064",[-5,1,-47.5],6,f=>{Qi(f,0),ot(f,new ln(new en([-1.9,-1,0,1,1.9].map(m=>new D(m,3.35-.45*(1-m*m/3.6),.34))),24,.09,8),new it({color:13214554,roughness:.9}))},"\u7B52\u5CF6\u5F01\u8CA1\u5929\uFF08\u4F50\u4E45\u5CF6\uFF09","Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"]]}}};var dm="/nishio-rittai/v0-U6CLSSQC.webp";var pm="/nishio-rittai/v1-5RARYRMA.webp";var mm="/nishio-rittai/v2-5VCZITD4.webp";var gm="/nishio-rittai/v3-A462VMAV.webp";var _m="/nishio-rittai/v4-NHESAJIU.webp";var Ta="\u4E09\u6CB3\u4E00\u8272\u8ACF\u8A2A\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u4E00\u8272\u753A\uFF09",Ov='"Hiragino Mincho ProN","Yu Mincho",serif',Aa=-76,Uv=(i,e)=>Kt(1024,1024,(t,n,s)=>{let r=n*2;t.fillStyle="#f3dcae",t.fillRect(0,0,r,s);for(let a=0;a<1;a++){let l=a*r/2;t.save(),t.beginPath(),t.rect(l,0,r/2,s),t.clip(),t.translate(l,0);let h=r/2;if(e%3===0){let c=t.createLinearGradient(0,0,0,s);c.addColorStop(0,"#e9a25c"),c.addColorStop(.6,"#f6dfae"),t.fillStyle=c,t.fillRect(0,0,h,s),t.fillStyle="#c8321e",t.beginPath(),t.arc(h*.7,s*.34,150,0,7),t.fill()}if(e%3===1){t.strokeStyle="#4a2c1c",t.lineCap="round";let c=(u,f,m,p,_)=>{if(_<2)return;let y=u+Math.cos(m)*p,M=f+Math.sin(m)*p;if(t.lineWidth=_,t.beginPath(),t.moveTo(u,f),t.lineTo(y,M),t.stroke(),c(y,M,m+E(-.6,.1),p*.8,_*.66),c(y,M,m+E(.1,.8),p*.72,_*.6),_<16)for(let w=0;w<3;w++){let T=y+E(-40,40),v=M+E(-40,40);t.fillStyle=st()<.6?"#c9304a":"#fff4ea";for(let x=0;x<5;x++)t.beginPath(),t.arc(T+Math.cos(x*1.257)*12,v+Math.sin(x*1.257)*12,10,0,7),t.fill();t.fillStyle="#e9b53a",t.beginPath(),t.arc(T,v,6,0,7),t.fill()}};c(h*.98,s*.8,-2.5,170,34),c(h*.56,s*.12,.5,130,24)}if(e%3===2){for(let c=0;c<9;c++){let u=h*E(.5,.98),f=s*E(.16,.6);t.fillStyle=["#2f6b3f","#3f8450","#24573a"][c%3];for(let m=0;m<5;m++)t.beginPath(),t.ellipse(u+E(-60,60),f+E(-16,16),70,24,0,0,7),t.fill()}t.strokeStyle="#5b3622",t.lineWidth=22,t.beginPath(),t.moveTo(h*.9,s*.8),t.quadraticCurveTo(h*.6,s*.5,h*.8,s*.2),t.stroke()}for(let c=0;c<4;c++)for(let u=-60;u<h+60;u+=88){let f=s*.735+c*44,m=u+c%2*44;for(let[p,_]of[[52,"#1f4f86"],[40,"#e8f0ee"],[30,"#3a78ae"],[18,"#e8f0ee"]])t.fillStyle=_,t.beginPath(),t.arc(m,f+40,p,Math.PI,0),t.fill()}t.fillStyle="#b9281c",t.fillRect(0,0,h,s*.075),t.fillRect(0,s*.9,h,s*.1),t.fillStyle="#e7b84a",t.fillRect(0,s*.075,h,10),t.fillRect(0,s*.89,h,10);for(let c=30;c<h;c+=76)t.beginPath(),t.arc(c,s*.95,15,0,7),t.fill();t.textAlign="center",t.textBaseline="middle";let d=i.length,g=Math.min(200,s*.62/d);t.font=`900 ${g}px ${Ov}`,[...i].forEach((c,u)=>{let f=h*.25,m=s*.12+(u+.55)*s*.62/d;t.lineWidth=26,t.lineJoin="round",t.strokeStyle="#f3dcae",t.strokeText(c,f,m),t.fillStyle="#17110d",t.fillText(c,f,m)}),t.restore()}for(let a=0;a<s;a+=16)t.fillStyle="#3a1c0a50",t.fillRect(0,a,r,3);let o=t.createLinearGradient(0,0,0,s);o.addColorStop(0,"rgba(70,20,0,.62)"),o.addColorStop(.45,"rgba(120,50,0,.12)"),o.addColorStop(.72,"rgba(255,190,90,.0)"),o.addColorStop(1,"rgba(80,20,0,.45)"),t.fillStyle=o,t.fillRect(0,0,r,s)}),Nv=["\u8ACF\u8A2A\u796D\u79AE","\u4E09\u6CB3\u4E00\u8272","\u5927\u63D0\u706F","\u732E\u71C8","\u8ACF\u8A2A\u795E\u793E","\u590F\u796D"],xm=[];function ym(i,e,t,n,s,r,o,a=1){xm[e%6]??=(()=>{let p=Uv(Nv[e%6],e%6);return p.colorSpace=un,p.anisotropy=8,p.wrapS=zi,p.repeat.x=2,p})();let l=[],h=26;for(let p=0;p<=h;p++){let _=p/h;l.push([2.3*Math.pow(Math.max(0,1-Math.pow(Math.abs(_*2-1),3.1)),.5)*.42+1.42,_*6.2])}let d=new Qs(l.map(p=>new ge(...p)),48),g=new on({map:xm[e%6],color:new Ce(1.25,1.02,.8).multiplyScalar(a)}),c=new Rt,u=new Fe(d,g);d.rotateY(-Math.PI*.36),c.add(u);let f=$e({c:1380622,s:1,b:.4,r:.5}),m=new it({color:13081146,metalness:.7,roughness:.35});return ot(c,Ke([Xn([[0,-.42],[1.3,-.42],[1.46,-.36],[1.46,.05],[1.4,.1]],40),Xn([[1.4,6.1],[1.5,6.16],[1.5,6.5],[1.2,6.62],[0,6.62]],40)]),f),ot(c,Ke([-.38,.02,6.2,6.46].map(p=>new fs(1.475,.028,6,48).rotateX(Math.PI/2).translate(0,p,0))),m),Qu(c,0,-.42,0,.9),c.position.set(t,n,s),c.rotation.y=r,c.scale.setScalar(o),i.add(c),g}function Qu(i,e,t,n,s,r=11541012){let o=[];for(let h=0;h<46;h++){let d=h*2.4,g=.17*Math.sqrt(h/46);o.push(new tt(.013,.016,1.15,5).translate(Math.cos(d)*g,-1.05,Math.sin(d)*g))}o.push(new tt(.018,.018,.4,6).translate(0,-.12,0),new mn(.15,14,10).scale(1,1.15,1).translate(0,-.36,0),Xn([[.1,-.5],[.2,-.54],[.2,-.62],[.12,-.66]],16));let l=ot(i,Ke(o),new it({color:r,roughness:.7,emissive:r,emissiveIntensity:.12}),e,t,n);return l.scale.setScalar(s),l}var Bv=i=>Kt(512,256,(e,t,n)=>{e.fillStyle=i?"#1f5fb0":"#c0281c",e.fillRect(0,0,t,n);for(let s=0;s<t;s+=16)e.fillStyle=i?"#123f7e":"#8e160f",e.fillRect(s,0,2,n);for(let s=0;s<n;s+=16)e.fillStyle=i?"#123f7e":"#8e160f",e.fillRect(0,s,t,2);e.fillStyle="#6e4422";for(let s=0;s<=t;s+=64)e.fillRect(s-4,0,8,n);for(let s=0;s<=n;s+=64)e.fillRect(0,s-4,t,8)});function Zu(i,e,t,n,s,r,o={}){let a=new Rt,l=[],h=[],d=$e({c:10119740,sx:4,sy:.3,sz:4,b:.9,lo:.6,hi:1.35}),g=(m,p,_,y,M)=>new tt(m*.88,m,p,14).translate(_,y,M);for(let m of[-6,0,6]){l.push(g(.3,13,m,6.4,-.2));for(let p of[-1.9,1.9])l.push(new tt(.1,.12,4.6,8).rotateX(p>0?-.62:.62).translate(m,11,-.2+p*.72));l.push(ye(.26,.26,5.8,m,12.35,-.2,.03))}for(let[m,p,_]of[[1.75,.12,.2],[1.75,-.55,.2],[11.6,-.2,.24],[12.6,1.5,.15],[12.6,-1.9,.15],[13.6,-.2,.2]])l.push(new tt(_,_,14.6,12).rotateZ(Math.PI/2).translate(0,m,p));for(let m=0;m<=10;m++)for(let p of[-1,1])l.push(ye(.13,.13,3.7,0,0,0,.01).rotateX(p*.4).translate(-7.2+m*1.44,12.98,-.2+p*1.72));for(let m of[-6.55,6.55]){for(let p of[-.2,.2])l.push(new tt(.035,.035,10.6,6).translate(m+p,5.6,.3));for(let p=.8;p<10.8;p+=.42)l.push(new tt(.022,.022,.4,5).rotateZ(Math.PI/2).translate(m,p,.3))}ot(a,Ke(l),d);let c=Bv(r);c.colorSpace=un;for(let m of[-1,1]){let p=An((M,w)=>[7.35*w,13.78-1.55*M-.05*Math.sin(M*Math.PI),-.2+m*3.75*M],4,8,m<0),_=p.attributes.uv;for(let M=0;M<=4;M++)for(let w=0;w<=8;w++)_.setXY(M*9+w,w/8*1,M/4);let y=new Fe(p,new it({map:c,side:xt,roughness:.85,emissive:16777215,emissiveMap:c,emissiveIntensity:.34}));y.castShadow=y.receiveShadow=!0,a.add(y)}let u=[];for(let m of[-3,3])for(let p of[-1,1])u.push(new ln(new en([[m+p*.5,11.5,-.2],[m+p*.9,9.4,-.2],[m+p*1.2,9,-.2]].map(_=>new D(..._))),6,.05,6));for(let m of[-6,0,6])for(let p=0;p<5;p++)u.push(new fs(.33+p*.012,.045,6,18).rotateX(Math.PI/2+.12).translate(m,1.55+p*.1,-.2));ot(a,Ke(u),$e({c:13482122,s:3,b:1}));let f=o.nashi?[]:[ym(a,s,-3,2.55,-.2,.12,1,o.lit),ym(a,s+1,3,2.55,-.2,-.12,1,o.lit)];return a.position.set(e,0,t),a.rotation.y=n,i.add(a),f}function Fv(i,e,t,n,s,r,o){let a=new Rt,l=Kt(512,128,(p,_,y)=>{for(let M=0;M<8;M++)p.fillStyle=M%2?r:o,p.fillRect(M*64,0,64,y);p.textAlign="center",p.textBaseline="middle",p.font='900 84px "Hiragino Maru Gothic ProN",sans-serif',p.lineWidth=18,p.lineJoin="round",p.strokeStyle="#fff",p.strokeText(s,_/2,y/2+4),p.fillStyle="#b3201a",p.fillText(s,_/2,y/2+4)});l.colorSpace=un;let h=new it({map:l,side:xt,emissive:16777215,emissiveMap:l,emissiveIntensity:.42}),d=new it({color:r,side:xt,roughness:.8,emissive:r,emissiveIntensity:.25}),g=new Fe(new Ot(3,.62).translate(0,2.25,1.22),h),c=new Fe(An((p,_)=>[1.52*_,2.95-.4*p*p,-1.2+2.42*p],4,2),d);g.castShadow=c.castShadow=!0,a.add(g,c);let u=[];for(let p of[-1.42,1.42])for(let _ of[-1.15,1.15])u.push(new tt(.03,.03,2.7,6).translate(p,1.35,_));ot(a,Ke(u),new it({color:13225682,metalness:.5,roughness:.4})),ot(a,Ke([ye(2.8,.8,.9,0,.42,.7,.03)]),new it({color:15920608,roughness:.8}));let f=[];for(let p=0;p<9;p++)f.push(new mn(.11,10,8).translate(-1.1+p*.275,.93,.7+(p%2?.12:-.12)));ot(a,Ke(f),new it({color:s==="\u91D1\u9B5A"?14698538:s==="\u6C37"?8177896:14260810,roughness:.4}));let m=new Fe(new mn(.12,12,8),new on({color:new Ce(2.2,1.6,.9)}));m.position.set(0,2.1,.3),a.add(m),a.position.set(e,0,t),a.rotation.y=n,i.add(a)}function vm(i,e){let t=[],n=[];for(let s of[0,Math.PI]){let r=[];for(let o=0;o<=40;o++){let a=o/20-1,l=o*1.1+s;r.push(new D(a*2,3.35-.42*(1-a*a)+Math.sin(l)*.05,e+.34+Math.cos(l)*.05))}t.push(new ln(new en(r),90,.065*1,7))}for(let s=0;s<5;s++){let r=-.8+s*.4,o=3.28-.42*(1-r*r);t.push(new yi(.11,.5,10).translate(r*2,o-.28,e+.34))}ot(i,Ke(t),$e({c:14204280,s:4,b:1.4}))}var wm={na:"\u4E00\u8272\u306E \u5927\u63D0\u706F\u307E\u3064\u308A",hi:"\u4E09\u6CB3\u4E00\u8272\u8ACF\u8A2A\u795E\u793E",ten:{sun:[.42,.12,.9],k0:[.055,.075,.17],k1:[.12,.12,.24],k2:[.42,.22,.18],k3:[.3,.15,.1],kd:[.0036,.006],s0:[.3,.19,.3],s1:[.02,.035,.16],s2:[.72,.3,.18],m0:[.16,.14,.3],m1:[.8,.4,.3],sc:[.62,.66,1],si:1.5,h0:[.34,.42,.86],h1:[.4,.22,.1],hi:1,env:.75,moya:[.3,.18,.1],mo:.5,suji:[1,.6,.3],ha:12159564,hg:[.02,.03],ex:1.05},tsukuru(i,e){wn(()=>-.02),Ji(i,{w:110,d:140,z:-38,ue:"{vec3 su=mix(vec3(.24,.19,.135),vec3(.42,.35,.26),gA.r);vec3 ku=mix(vec3(.04,.07,.02),vec3(.13,.17,.05),gA.r);diffuseColor.rgb=mix(su,ku,smoothstep(17.,21.,abs(vW.x)+3.*(A.a-.5)));G*=.6;}"}),xa(i,29,Aa-6);let t=[...Qi(i,0),..._a(i,0,-99)].filter(c=>c[1]>-90);vm(i,0),lo(i,Aa-13);let n=[],s=[];[[-1,-17],[1,-19],[-1,-37],[1,-39],[-1,-57],[1,-59]].forEach(([c,u],f)=>{let m=c*10.2;if(n.push(...Zu(i,m,u,-c*.42,f*2,f==2||f==5)),f<(e?4:6)){let p=new $n(new Ce(1,.5,.18),70,26,1.5);p.position.set(c*6.5,3.6,u+4.2),i.add(p),s.push(p)}for(let p of[-6,0,6])t.push([m+p*Math.cos(.42),u+p*Math.sin(c*.42),.5])});let o=[["\u6C37","#3f9ad8","#f4f4ee"],["\u91D1\u9B5A","#e2b21e","#f6e7a8"],["\u305F\u3053\u3084\u304D","#d8402c","#f6efe2"],["\u308F\u305F\u3042\u3081","#e48ab0","#f8eef2"],["\u3084\u304D\u305D\u3070","#e2b21e","#f6e7a8"],["\u308A\u3093\u3054\u3042\u3081","#d8402c","#f6efe2"]];[[-1,-7.4],[1,-8.6],[-1,-27.4],[1,-29],[-1,-47.4],[1,-49]].forEach(([c,u],f)=>{Fv(i,c*4.7,u,-c*Math.PI/2,...o[f]),t.push([c*4.7,u,1.2])});let a=[],l=[],h=[];for(let c of[-1,1]){let u=[];for(let f=5;f>=-70;f-=2.5){let m=3.5-.35*Math.abs(Math.sin(f*Math.PI/10));u.push(new D(c*2.75,m+.3,f)),!(Math.abs(f)<1.3)&&(a.push(new mn(.17,14,10).scale(1,1.3,1).translate(c*2.75,m,f)),l.push(new tt(.09,.09,.05,10).translate(c*2.75,m+.22,f),new tt(.09,.09,.05,10).translate(c*2.75,m-.22,f)))}h.push(new ln(new en(u),90,.012,4));for(let f=5;f>=-70;f-=10)l.push(new tt(.05,.06,3.9,8).translate(c*2.75,1.95,f))}let d=new Fe(Ke(a),new on({color:new Ce(1.35,.42,.16)}));i.add(d),ot(i,Ke([...l,...h]),new it({color:2759956,roughness:.8}));for(let c of[-1,1])for(let u=5;u>=-70;u-=10)t.push([c*2.75,u,.12]);let g=[];for(let c of[-1,1])for(let u=26;u>-90;u-=6.5)g.push([c*E(22,29),u+E(-2,2),E(7,11),E(2.6,3.8)]);for(let c=0;c<14;c++)g.push([-34+c*5,Aa-26-E(0,5),E(9,13),E(3,4)]);for(let c=0;c<14;c++)g.push([-34+c*5,E(30,36),E(8,12),E(3,4)]);return ri(i,g,e?7:10),{A:t,akari:s.map(c=>({l:c,b:58})),suji:0,cho:0,owari:-70,ashi:(c,u)=>Math.abs(c)<1.8?.065:.02,seigen(c){c.x=Math.max(-3.6,Math.min(3.6,c.x)),c.z=Math.max(Aa-6,Math.min(14.5,c.z))},mae:c=>c.z<Aa-4.6&&Math.abs(c.x)<1.8,ugoku(c,u){n.forEach((f,m)=>{let p=1+.05*Math.sin(u*5.1+m*2)+.035*Math.sin(u*11.3+m);f.color.setRGB(1.25*p,1.02*p,.8*p)})},card:[[dm,"\u8ACF\u8A2A\u795E\u793E\u306E \u9CE5\u5C45","\u307E\u3064\u308A\u306E \u5165\u308A\u53E3",[0,1,-4],5.6,c=>{Qi(c,0),vm(c,0)},Ta,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"],[mm,"\u706B\u306E \u5165\u3063\u305F \u5927\u63D0\u706F","6\u7D44\u3067 12\u306F\u308A\u3002\u5927\u304D\u3044 \u7269\u306F \u7D0410m",[0,1,-24],15.5,c=>{Zu(c,0,0,0,0,0,{lit:.62})},Ta,"\u897F\u5C3E\u5E02\uFF08CC BY 4.0\uFF09"],[gm,"\u5927\u63D0\u706F\u306E \u8986\u3044","\u306F\u3057\u3054\u3067 \u306E\u307C\u3063\u3066 \u7D44\u307F\u305F\u3066\u308B",[0,1,-40],15.5,c=>{Zu(c,0,0,0,0,1,{nashi:1})},Ta,"atsushi masegi\uFF08CC BY-SA 2.0\uFF09"],[_m,"\u8D64\u3044 \u3075\u3055","\u307E\u3064\u308A\u306E \u304B\u3056\u308A",[0,1,-54],2.3,c=>{Qu(c,-.36,2.2,0,1.25),Qu(c,.36,1.95,0,1.25),ot(c,ye(1.5,.1,.1,0,2.22,0,.03),$e({c:10119740,s:4,b:.8}));for(let u of[-.7,.7])ot(c,ye(.1,2.25,.1,u,1.12,0,.03),$e({c:10119740,s:4,b:.8}))},Ta,"Norio Nomura\uFF08CC BY-SA 2.0\uFF09"],[pm,"\u8ACF\u8A2A\u795E\u793E\u306E \u62DD\u6BBF","\u304B\u308F\u3089\u5C4B\u6839\u306E \u5927\u304D\u306A \u5EFA\u7269",[0,1,-78],10.5,c=>{lo(c,0)},Ta,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"]]}}};var Mm="/nishio-rittai/w0-GJCUHU4N.webp";var Sm="/nishio-rittai/w1-Q6HOOCLC.webp";var bm="/nishio-rittai/w2-H2VGS46M.webp";var Em="/nishio-rittai/w3-TRKVGE7E.webp";var Tm="/nishio-rittai/w4-BHB4MYGU.webp";var Am="\u5E73\u539F\u306E\u6EDD\uFF08\u897F\u5C3E\u5E02\u5E73\u539F\u753A\uFF09",Bn=-60,Cn=-1.2,ns=i=>.5*Math.sin(i*.09),mo=i=>-3.75+.55*Math.sin(i*.21+1)+.3*Math.sin(i*.47),Mn=(i,e,t)=>(t=Math.max(0,Math.min(1,(t-i)/(e-i))),t*t*(3-2*t)),Ca=(i,e,t)=>{let n=Math.sin(i*127.1+e*311.7+t*74.7)*43758.5453;return n-Math.floor(n)},Wv=[.2,.29,.36,.58,.3,.56];function ju(i,e){let t=i+.22*Math.sin(e*1.7),n=e+.18*Math.sin(i*1.3),s=Math.floor(t),r=Math.floor(n),o=9,a=9,l=0;for(let h=s-1;h<s+2;h++)for(let d=r-1;d<r+2;d++){let g=t-h-.15-.7*Ca(h,d,1),c=n-d-.15-.7*Ca(h,d,2),u=Math.max(Math.abs(g),Math.abs(c))*.93+Math.hypot(g,c)*.07;u<o?(a=o,o=u,l=Ca(h,d,3)-.5+g*(Ca(h,d,4)-.5)*1.1+c*(Ca(h,d,5)-.5)*.9):u<a&&(a=u)}return l-.3*(1-Mn(0,.1,a-o))}var is=i=>4.9+.55*Math.exp(-Math.pow((i-Cn)/1.1,2))+.45*Math.sin(i*.8+.6)-.9*Mn(-3.5,-8,i)+.5*Mn(3,8,i)-.12*Math.exp(-Math.pow((i-Cn)/.22,2)),ci=(i,e)=>Bn+ju(i*.62,e*.95)*.72+ju(i*1.7+7,e*2.6+3)*.27-e*.16+1.7*(1-Mn(.2,2.1,e))+.9*Math.exp(-Math.pow((i-Cn-.25)/1.6,2))*(1-Mn(.4,2.6,e))-.42*Math.exp(-Math.pow((i-Cn)/.55,2))*Mn(1.3,2.6,e)-.035*i*i*.4;function Cm(i,e,t=30,n=10.5,s=0){let r=t<9?90:e?170:260,o=t<9?90:e?100:150,a=[],l=[];for(let f=0;f<=o;f++)for(let m=0;m<=r;m++){let p=s-t/2+t*m/r,_=-.9+n*f/o,y=is(p),M=Math.max(0,_-y),w=Math.min(_,y)+M*.1+(M>0?ju(p*.8,_*.8)*.25*Mn(0,.8,M):0);a.push(p,w,ci(p,Math.min(_,y))-M)}for(let f=0;f<o;f++)for(let m=0;m<r;m++){let p=f*(r+1)+m,_=p+r+1;l.push(p,p+1,_,_,p+1,_+1)}let h=new wt;h.setAttribute("position",new We(a,3)),h.setIndex(l),h.computeVertexNormals();let d=`(exp(-pow((vW.x-(${Cn.toFixed(2)}))/(.42+1.5*smoothstep(2.6,.3,vW.y)),2.))*smoothstep(6.,5.,vW.y))`,g=$e({c:11050123,s:.42,b:1.7,r:.92,lo:.42,hi:1.4,moss:.8,tint:".86,.80,.68",ue:`{float q=${d};float ko=smoothstep(.42,.62,gA.r*.5+A.a*.6)*smoothstep(.05,.45,q)*(1.-smoothstep(.75,1.,q));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.10,.018)*(.6+1.6*gA.r),ko*.85);diffuseColor.rgb*=mix(1.,.34,smoothstep(.1,.7,q));diffuseColor.rgb*=mix(.5,1.,smoothstep(-.3,.6,vW.y));}`}),c=g.onBeforeCompile;g.onBeforeCompile=(f,m)=>{c(f,m),f.fragmentShader=f.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.20,smoothstep(.15,.7,${d}));`)};let u=new Fe(h,g);u.castShadow=u.receiveShadow=!0,i.add(u)}var Xv=(i=16,e=30,t=22)=>{let n=[];for(let a=0;a<i;a++){let l=new D(E(-1,1),E(-1,1),E(-1,1)).normalize();n.push([l,E(.62,.98)])}let s=new mn(1,e,t),r=s.attributes.position,o=new D;for(let a=0;a<r.count;a++){o.fromBufferAttribute(r,a).normalize();let l=1.05;for(let[h,d]of n){let g=o.dot(h);g>.05&&(l=Math.min(l,d/g))}l+=.03*Math.sin(o.x*9+o.y*7)*Math.sin(o.z*8),r.setXYZ(a,o.x*l,o.y*l,o.z*l)}return s.computeVertexNormals(),s},ef=(i={})=>$e({c:9998463,s:.7,b:1.6,r:.9,lo:.4,hi:1.45,moss:.85,tint:".86,.84,.7",...i});function $u(i,e,t=ef(),n=5){let s=[];for(let l=0;l<n;l++)s.push(Xv());let r=new ct,o=new Zt,a=new vn;s.forEach((l,h)=>{let d=e.filter((c,u)=>u%n===h);if(!d.length)return;let g=new an(l,t,d.length);d.forEach(([c,u,f,m,p=.7],_)=>g.setMatrixAt(_,r.compose(new D(c,u,f),o.setFromEuler(a.set(E(-.25,.25),st()*6.3,E(-.25,.25))),new D(m*E(.85,1.25),m*p,m)))),g.castShadow=g.receiveShadow=!0,g.frustumCulled=!1,i.add(g)})}var Hv=(i={})=>new Yt({transparent:!0,depthWrite:!1,side:xt,uniforms:{uN:Gt.noi,uT:Gt.t,k:{value:i.k??1},a0:{value:i.a??.9},se:{value:i.se??0},sp:{value:i.sp??.42}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D uN;uniform float uT,k,a0,se,sp;void main(){float y=u.y*k;float f=y+y*y*.12;float a=texture2D(uN,vec2(u.x*.21+se,f*.10-uT*sp*.55)).r,b=texture2D(uN,vec2(u.x*.63+se*2.,f*.17-uT*sp)).r,c=texture2D(uN,vec2(u.x*1.3-se,f*.42-uT*sp*1.5)).r;float n=a*.45+b*.4+c*.25;float e=smoothstep(0.,.28,u.x)*smoothstep(1.,.72,u.x);float w=smoothstep(.42,.74,n+.22*e-.08);float al=(w*.92+.20)*e*a0*smoothstep(0.,.02,u.y)*smoothstep(1.,.93,u.y);gl_FragColor=vec4(mix(vec3(.20,.34,.40),vec3(1.12,1.20,1.22),w),al);}"});function go(i,e,t,n,s){let o=[],a=[],l=[],h=0,d=null;for(let u=0;u<=t;u++){let f=u/t,m=e(f);d&&(h+=Math.hypot(m[1]-d[1],m[2]-d[2])),d=m;for(let p=0;p<=8;p++){let _=p/8-.5,y=m[0]+_*n(f);o.push(y,m[1],m[2]+(m[3]?m[3](y,f):0)+.05*Math.cos(_*3.14)),a.push(p/8,f)}}for(let u=0;u<t;u++)for(let f=0;f<8;f++){let m=u*9+f,p=m+8+1;l.push(m,p,m+1,p,p+1,m+1)}let g=new wt;g.setAttribute("position",new We(o,3)),g.setAttribute("uv",new We(a,2)),g.setIndex(l);let c=new Fe(g,Hv({k:h,...s}));return c.renderOrder=3,i.add(c),c}var Ra=(i,e,t,n,s,r=[])=>{let o=new it({color:1454122,roughness:.12,transparent:!0,opacity:.74,envMapIntensity:.8});o.onBeforeCompile=l=>{l.uniforms.uN=Gt.noi,l.uniforms.uT=Gt.t,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;uniform sampler2D uN;uniform float uT;float aw;`).replace("#include <normal_fragment_maps>",`{vec2 a=(texture2D(uN,vQ.xz*vec2(.35,.16)+vec2(uT*.01,-uT*.09)).gb-.5)*1.1+(texture2D(uN,vQ.xz*vec2(.9,.45)+vec2(-uT*.02,-uT*.17)).gb-.5)*.8;aw=smoothstep(.66,.86,texture2D(uN,vQ.xz*vec2(.8,.28)-vec2(0.,uT*.12)).r)*.35;${r.map(([h,d,g])=>`{vec2 d=vQ.xz-vec2(${h.toFixed(2)},${d.toFixed(2)});float r=length(d);float e=exp(-r*${(1.1/g).toFixed(2)});a+=d/max(r,.05)*sin(r*13.-uT*8.)*e*.55;aw+=e*1.1*smoothstep(.35,.7,texture2D(uN,vQ.xz*1.4-d/max(r,.1)*uT*.25).r+e*.35);}`).join("")}normal=normalize((viewMatrix*vec4(normalize(vec3(a.x*.8,1.,a.y*.8)),0.)).xyz);}`).replace("#include <opaque_fragment>",`outgoingLight=mix(min(outgoingLight,vec3(1.3)),vec3(.86,.94,.96),clamp(aw,0.,.9));diffuseColor.a=mix(diffuseColor.a,1.,clamp(aw,0.,1.));
#include <opaque_fragment>`)},o.customProgramCacheKey=()=>"ike"+JSON.stringify(r);let a=new Fe(e,o);return a.position.set(t,n,s),a.receiveShadow=!0,a.renderOrder=1,i.add(a),a},Yv=()=>Kt(64,64,i=>{let e=i.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"rgba(255,255,255,1)"),e.addColorStop(.4,"rgba(255,255,255,.4)"),e.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=e,i.fillRect(0,0,64,64)});function Rm(i,e,t,n,s,r,o){let a=new Float32Array(e*3),l=new Float32Array(e*4);for(let g=0;g<e;g++)a.set([t+E(-r,r),n,s+E(-.2,.3)],g*3),l.set([E(-1,1)*o*.6,E(.7,1.6)*o,E(.1,1)*o*.7,st()],g*4);let h=new wt;h.setAttribute("position",new sn(a,3)),h.setAttribute("q",new sn(l,4));let d=new As(h,new Yt({transparent:!0,depthWrite:!1,uniforms:{uT:Gt.t},vertexShader:"attribute vec4 q;uniform float uT;varying float a;void main(){float t=fract(uT*1.15+q.w)*.85;vec3 p=position+q.xyz*t+vec3(0.,-4.9*t*t,0.);vec4 e=modelViewMatrix*vec4(p,1.);a=smoothstep(.85,.3,t);gl_PointSize=clamp(38./max(.5,-e.z),1.5,9.)*(.6+q.w*.8);gl_Position=projectionMatrix*e;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.05,1.15,1.18),smoothstep(1.,.2,d)*a*.75);}"}));d.frustumCulled=!1,d.renderOrder=4,i.add(d)}var qv=()=>Kt(256,64,(i,e,t)=>{i.strokeStyle="#6f8a35",i.lineWidth=3,i.beginPath(),i.moveTo(0,32),i.lineTo(e,32),i.stroke();for(let n=0;n<30;n++){let s=6+n*8.2,r=29*Math.sin(Math.min(1,(1-n/30)*1.35)*1.57)*Math.min(1,.45+n/6);for(let o of[-1,1])i.fillStyle=`hsl(${E(82,104)},${E(42,58)}%,${E(36,58)}%)`,i.beginPath(),i.moveTo(s,32),i.quadraticCurveTo(s+5,32+o*r*.5,s+9,32+o*r),i.quadraticCurveTo(s+9,32+o*r*.4,s+8,32),i.fill()}});function Ia(i,e){let t=[];for(let d=0;d<8;d++){let g=d/8*6.283+E(-.2,.2),c=E(.75,1.1),u=E(.5,.95),f=new Ot(1,.26,7,1),m=f.attributes.position;for(let _=0;_<m.count;_++){let y=m.getX(_)+.5,M=m.getY(_),w=y*c*.9,T=u*c*(y*1.25-y*y*1.15)+.02-Math.abs(M)*.25;m.setXYZ(_,Math.cos(g)*w-Math.sin(g)*M,T,Math.sin(g)*w+Math.cos(g)*M)}f.computeVertexNormals();let p=f.attributes.normal;for(let _=0;_<p.count;_++)p.setXYZ(_,m.getX(_)*.5,1,m.getZ(_)*.5);t.push(f)}let s=qv(),r=new an(Ke(t),xs(s,16777215,".012"),e.length),o=new ct,a=new Zt,l=new vn,h=new Ce;e.forEach(([d,g,c,u,f=0],m)=>{r.setMatrixAt(m,o.compose(new D(d,g,c),a.setFromEuler(l.set(f,st()*6.3,0,"XYZ")),new D(u,u,u))),r.setColorAt(m,h.setHSL(E(.2,.29),E(.4,.65),E(.32,.55)))}),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,i.add(r)}function Ju(i,e,t,n,s=1,r=0){let o=new Rt,a=[],l=[],h=[],d=$e({c:9067064,sx:5,sy:1,sz:5,b:.9,lo:.55,hi:1.4}),g=ye;a.push(g(1.72,.1,1.3,0,.12,0,.02));for(let u of[-.72,.72])for(let f of[-.5,.5])a.push(g(.11,1.15,.11,u,.68,f,.015));a.push(g(1.75,.1,.12,0,1.2,.5),g(1.75,.1,.12,0,1.2,-.5),g(1.3,.07,.1,0,.3,.36),g(1.3,.07,.1,0,1.04,.36));for(let u=0;u<8;u++)l.push(g(.155,.74,.05,-.56+u*.16,.67,.34,.008));l.push(g(.05,.95,.9,-.68,.66,-.08),g(.05,.95,.9,.68,.66,-.08),g(1.4,.95,.05,0,.66,-.5));for(let u of[-.09,.09])a.push(new fs(.045,.012,6,14).translate(u,.68,.385));for(let u of[-1,1]){let f=u*.52,m=p=>p.rotateX(f).translate(0,1.72-.33,u*.56-0);h.push(m(g(2.25,.07,1.34,0,0,0,.02)));for(let p=0;p<=11;p++)h.push(m(new tt(.052,.052,1.36,8).rotateX(Math.PI/2).translate(-1.08+p*.1965,.05,0)))}h.push(new tt(.1,.1,2.32,12).rotateZ(Math.PI/2).translate(0,1.76,0));for(let u of[-1.16,1.16])h.push(new mn(.13,12,8).translate(u,1.78,0));for(let u=0;u<9;u++)for(let f of[-1,1])a.push(g(.05,.05,.5,-.96+u*.24,1.17,f*.86,.01).rotateX(0));let c=new xn;c.moveTo(-.56,0),c.lineTo(0,.36),c.lineTo(.56,0);for(let u of[-.76,.72])l.push(new Un(c,{depth:.05,bevelEnabled:!1}).rotateY(Math.PI/2).translate(u,1.24,0));ot(o,Ke(a),d),ot(o,Ke(l),$e({c:10514762,sx:7,sy:1,sz:7,b:.7,lo:.6,hi:1.3})),ot(o,Ke(h),$e({c:10242612,s:2,b:.9,r:.6,lo:.5,hi:1.4,moss:.25})),o.position.set(e,t,n),o.rotation.y=r,o.scale.setScalar(s),i.add(o)}var Kv=i=>Kt(256,1024,(t,n,s)=>{t.clearRect(0,0,n,s),t.textAlign="center",t.textBaseline="middle",t.font='600 118px "Hiragino Mincho ProN","Yu Mincho",serif',t.fillStyle="#231f19",[...i].forEach((r,o)=>t.fillText(r,n/2,(o+.5)*s/i.length))});function Zv(i){let e=[ye(.42,1.55,.42,0,.72,0,.05),new mn(.21,20,8,0,6.3,0,1.57).scale(1,.5,1).translate(0,1.47,0)];ot(i,Ke(e),ef({c:11577492,s:2.4,moss:.35,b:.9}));let t=new Fe(new Ot(.3,1.18).translate(0,.85,.2145),new it({map:Kv("\u5E73\u539F\u6751\u9053\u8DEF\u5143\u6A19"),transparent:!0,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2}));i.add(t)}function Qv(i,e,t,n,s,r){let o=[],l=$e({c:11117660,sx:6,sy:6,sz:6,b:.4,r:.5,lo:.7,hi:1.25}),h=[];for(let d=0;d<12;d++){let g=t+(n-t)*(d+.5)/12,c=s+E(-.03,.03),u=1.25;o.push(new tt(.052,.048,u,10,1,!0).rotateZ(Math.PI/2+.1).translate(e+.1,c,g));for(let m of[-.25,.2])h.push(new fs(.053,.008,5,12).rotateY(Math.PI/2).translate(e+.1+m,c+m*.1,g));let f=new Rt;go(f,m=>[0,-m*(c-r-.06),.38*Math.sqrt(m)+.02],14,m=>.055+.05*m,{se:d*.37,a:1,sp:.6}),f.rotation.y=-Math.PI/2,f.position.set(e-.52,c-.06,g),i.add(f)}o.push(new tt(.09,.09,t-n+.7,12).rotateX(Math.PI/2).translate(e+.55,s+.09,(t+n)/2),new tt(.05,.05,t-n+.5,10).rotateX(Math.PI/2).translate(e-.02,s-.1,(t+n)/2));for(let d of[t+.12,(t+n)/2,n-.12])o.push(new tt(.055,.06,s,10).translate(e-.02,s/2,d));l.side=xt,ot(i,Ke(o),l),ot(i,Ke(h),$e({c:8157758,s:3,b:.3}))}var Im={na:"\u5E73\u539F\u306E\u6EDD",hi:"\u897F\u5C3E\u5E02\u5E73\u539F\u753A",ten:{sun:[-.5,.74,.36],k0:[.17,.25,.2],k1:[.34,.4,.24],k2:[.8,.76,.44],k3:[.6,.5,.25],kd:[.003,.01],s0:[.62,.74,.62],s1:[.22,.42,.7],s2:[1,.95,.7],m0:[.8,.86,.86],m1:[1.4,1.35,1.2],sc:[1,.9,.66],si:5,h0:[.62,.8,.78],h1:[.18,.22,.09],hi:1,env:.75,moya:[.2,.26,.2],mo:.35,suji:[.5,.52,.28],ha:10467402,hg:[.05,.07],ex:1.02},tsukuru(i,e){let s=(m,p)=>{let _=Math.abs(m-mo(p)),y=Math.max(0,Math.abs(m+(m<0?1.6:0))-(m<0?5.2:3.6)),M=.12*Math.sin(m*1.3+p*.6)*Math.sin(p*.9-m*.4),w=Math.min(9,Math.pow(y,1.25)*.34)+M*Mn(1.4,3,Math.abs(m-ns(p)))-.02;w-=.72*(1-Mn(.55,1.55,_))*Mn(-59.5,-57.5,p),w+=1.95*Mn(4.1,4.9,m)*(1-Mn(6,9,m))*Mn(-29.200000000000003,-28,p)*(1-Mn(-22,-20.799999999999997,p));let T=Math.hypot((m+1.3)/5.4,(p+55.9)/3);return w-=.62*(1-Mn(.62,1,T)),w+5.1*Mn(-61.6,-63.6,p)*(1-Mn(9,15,Math.abs(m)))};wn(s),Ji(i,{w:84,d:120,z:-30,nw:e?170:230,nd:e?230:320,ue:`{float d=abs(vW.x-.5*sin(vW.z*.09)+.25*(A.a-.5));vec3 tu=mix(vec3(.055,.036,.020),vec3(.21,.145,.085),gA.r);vec3 ko=mix(vec3(.022,.045,.010),vec3(.115,.175,.035),gA.r);float q=smoothstep(.36,.60,A.a*.7+gA.r*.4);vec3 e=mix(tu,ko,q);${ho}float mi=smoothstep(1.55,1.05,d)*smoothstep(-53.,-50.5,vW.z);ja=mix(ja,ja*vec3(1.1,.94,.74),.8);e=mix(e,ja*.72+tu*.35,mi);G+=vec3(j.y-.5,0.,j.z-.5)*mi*1.3;float nu=smoothstep(-.12,-.38,vW.y);e=mix(e,mix(vec3(.03,.032,.026),vec3(.15,.14,.11),gA.r),nu);diffuseColor.rgb=e;}`}),Cm(i,e);let r=is(Cn)+.02,o=m=>p=>{let _=r-(r-0)*p;return[Cn+.06*Math.sin(p*5+m)+m*.05,_,.1+m*.03,y=>Math.max(ci(y,_),ci(y,_+.12),ci(Cn,_))]},a=(m,p)=>_=>m+.16*_+p*Math.pow(Mn(.62,1,_),1.3);go(i,o(0),e?60:90,a(.42,1.5),{se:.1,sp:.36,a:.72}),go(i,o(1),e?60:90,a(.24,.9),{se:.55,sp:.5,a:1}),go(i,o(-1),e?60:90,a(.12,2.1),{se:.83,sp:.44,a:.55});let l=ci(Cn,0)+.35;Rm(i,e?150:300,Cn,.02,l,.75,1.5),Rm(i,e?60:120,Cn,1.9,ci(Cn,1.9)+.12,.2,.9),Ra(i,new Cs(1,48).rotateX(-Math.PI/2).scale(5.6,1,3.5),-1.3,-.2,-56.4,[[Cn,l-.1,1]]);{let m=[],p=[];for(let M=0;M<=150;M++){let w=30-M*.56;for(let T of[-1.5,1.5])m.push(mo(w)+T,-.27+(w<-51?.04*Mn(-51,-54,w):0),w)}for(let M=0;M<150;M++){let w=M*2;p.push(w,w+1,w+2,w+1,w+3,w+2)}let y=new wt;y.setAttribute("position",new We(m,3)),y.setIndex(p),y.computeVertexNormals(),Ra(i,y,0,0,0)}let h=Yv(),d=[];for(let m=0;m<(e?9:16);m++){let p=new Di(new xi({map:h,color:15267058,transparent:!0,opacity:.1,depthWrite:!1,fog:!1}));p.userData=[st(),E(-1.4,1.4),E(1.2,2.6)],p.renderOrder=5,i.add(p),d.push(p)}Ju(i,2.35,is(2.35)+.06,ci(2.35,is(2.35))-1.05,.86,-.22);let g=[];for(let m=0;m<46;m++){let p=E(-.15,3.3),_=E(.98,1.12);g.push([-1.3+Math.cos(p)*5.6*_,E(-.22,0),-56.3+Math.sin(p)*3.4*_,E(.28,.72),E(.5,.8)])}for(let m=27;m>-52;m-=.62){let p=st()<.5?-1:1;g.push([mo(m)+p*E(1.05,1.75),E(-.32,-.05),m,E(.16,.52),E(.5,.8)]),st()<.22&&g.push([mo(m)+E(-.6,.6),-.36,m,E(.2,.42),.7])}for(let m=0;m<26;m++){let p=E(24,-50),_=st()<.5?-1:1;g.push([_<0?E(-10,-6.4):E(3.6,9),0,p,E(.4,1.3),E(.6,.9)])}for(let m of g.slice(-26))m[1]=s(m[0],m[2])+m[3]*.1;for(let m=0;m<34;m++)g.push([4.35+E(-.15,.55),E(.1,1.75),E(-22.4+.3,-27.6-.3),E(.34,.62),E(.55,.85)]);for(let m=-22.4+.5;m>-27.6-.5;m-=.44)g.push([2.72+E(-.08,.08),.04,m,E(.2,.32),.8]);for(let m of[-22.4+.6,-27.6-.6])for(let p=2.9;p<4.3;p+=.42)g.push([p,.06,m,E(.22,.36),.9]);g.push([4.6,6,Bn-3.2,2.5,1],[2.6,6.3,Bn-4,2.3,1.05],[6.6,5.8,Bn-3.4,2,.9],[Cn-.75,5.35,Bn-1.5,.62,.9],[Cn+.8,5.3,Bn-1.55,.55,.85],[-6.5,4.6,Bn-2.4,1.5,.8],[3.6,.1,Bn+3.6,.8,.7],[-6.9,.2,Bn+3.2,1.3,.8]),$u(i,g),ot(i,Ke([ye(1.5,.2,.62,1.55,.66,Bn+2.75,.06),ye(.26,.72,.42,1.02,.26,Bn+2.75,.05),ye(.26,.72,.42,2.1,.26,Bn+2.75,.05)]),ef({moss:1})),Qv(i,3.95,-22.4,-27.6,1.95,.16),Ra(i,new Ot(1.7,-22.4- -27.6+.9).rotateX(-Math.PI/2),3.45,.14,(-22.4+-27.6)/2,[]);let c=[];for(let m=0;m<(e?240:420);m++){let p=E(26,-54),_=st()<.5?E(-10,-5.2):E(2,9);Math.abs(_-mo(p))<1.2||_<5&&_>2&&p<-22.4+1&&p>-27.6-1||c.push([_,s(_,p),p,E(.45,1.05)])}for(let m=0;m<70;m++){let p=E(-10,11),_=E(1.4,5.4);Math.abs(p-Cn)<1||_>is(p)-.1||c.push([p,_,ci(p,_)+.03,E(.25,.6),.75])}for(let m=0;m<60;m++){let p=E(-11,12);Math.abs(p-Cn)<.7||Math.abs(p-2.35)<1.1||c.push([p,is(p)+.05,ci(p,is(p))-E(.1,1.4),E(.4,.9)])}for(let m=0;m<40;m++)c.push([E(4.5,6),1.98,E(-22.4,-27.6),E(.4,.8)]);Ia(i,c),$i(i,e?9e3:18e3,{z0:27,z1:-52,s:.72,ok:(m,p)=>Math.abs(m-mo(p))>1.35&&Math.abs(m-ns(p))>1.55&&!(m>2.4&&m<4.7&&p<-22.4+.9&&p>-27.6-.9)});let u=[],f=[];for(let m=27;m>-56;m-=5.2)if(u.push([E(-8.6,-6.6),m+E(-1.4,1.4),E(8,12),E(2.5,3.5)],[E(-15,-11),m+E(-2,2),E(9,13),E(3,4)],[E(10,15),m+E(-2,2),E(8,12),E(3,4)]),m>-22.4+2||m<-27.6-2){let p=E(4.3,6.2),_=m+E(-1,1);u.push([p,_,E(8,11.5),E(2.5,3.4)]),f.push([p,_,.4])}for(let m=0;m<13;m++)u.push([-15+m*2.6+E(-.8,.8),Bn-6-m%3*2.4,E(8,12.5),E(2.6,3.6)]);for(let m=0;m<9;m++)u.push([-16+m*4,33+E(-1,2),E(8,12),E(3,4)]);for(let m=0;m<34;m++){let p=E(24,-54);u.push([st()<.55?E(-10,-6):E(5,10),p,E(.9,1.7),E(.7,1.2),1])}for(let m=0;m<12;m++){let p=E(-11,11);Math.abs(p-Cn)>1.2&&Math.abs(p-2.35)>1.4&&u.push([p,Bn-3.4,E(1,1.8),E(.7,1.1),1])}return ri(i,u,e?7:10,Wv),{A:f,akari:[],suji:1,cho:5,owari:-49.5,ashi:(m,p)=>Math.max(s(m,p)+.02,-.05),seigen(m){let p=Mn(-42,-48,m.z),_=ns(m.z);m.x=Math.max(_-1.5-p*.6,Math.min(_+1.5+p*1.8,m.x)),m.z=Math.max(-51.3,Math.min(14.5,m.z))},haba:m=>[ns(m)-2.7,ns(m)+2.3],mae:m=>m.z<-50.4,ugoku(m,p){for(let _ of d){let y=(_.userData[0]+p*.11)%1;_.position.set(Cn+_.userData[1]*(.5+y),.25+y*1.7,l+.2+y*1.6),_.scale.setScalar(_.userData[2]*(.6+y*.8)),_.material.opacity=.17*Math.sin(y*3.14)}},card:[[Mm,"\u5E73\u539F\u306E \u5927\u6EDD","\u9AD8\u3055 5m\u3002\u85AC\u5E2B\u306E\u6EDD\u3068\u3082 \u3088\u3070\u308C\u308B",[ns(-46),1,-46],7.4,m=>{let p=new Rt;Cm(p,1,6.2,8.2,.5),go(p,o(0),60,a(.42,1.3),{se:.1,sp:.36,a:.8}),go(p,o(1),60,a(.26,.8),{se:.55,sp:.5,a:1}),Ra(p,new Cs(1,40).rotateX(-Math.PI/2).scale(3,1,1.5),.5,.12,Bn+2.9,[]);let _=[];for(let y=0;y<13;y++)_.push([-2.5+y*.5,.12,Bn+4.2+E(-.15,.15),E(.25,.45),.7]);$u(p,_),Ju(p,2.35,is(2.35)+.06,ci(2.35,is(2.35))-1.05,.86,-.22),Ia(p,[[-2.2,is(-2.2),ci(-2.2,4)-.4,.7],[1.2,3.4,ci(1.2,3.4),.5,.7],[2.8,2.2,ci(2.8,2.2),.5,.7],[-2.3,2.4,ci(-2.3,2.4),.45,.7]]),p.position.set(-.5,0,-Bn-1.4),m.add(p)},Am,"Onaonan\uFF08CC BY-SA 3.0\uFF09"],[Sm,"\u5CA9\u306E \u4E0A\u306E \u793E","\u6EDD\u306E \u3059\u3050 \u6A2A\u306B \u305F\u3064",[ns(-33)+.4,1,-33],3.1,m=>{$u(m,[[-.8,.1,0,.8,.45],[.7,.1,.1,.85,.45],[0,.05,.7,.7,.4],[0,.05,-.6,.8,.5]]),Ju(m,0,.38,0,1,0),Ia(m,[[-1.15,.3,.5,.45],[1.2,.3,.5,.4]])},Am,"Onaonan\uFF08CC BY-SA 3.0\uFF09"],[bm,"\u5E73\u539F\u6751\u306E \u9053\u8DEF\u5143\u6A19","\u3080\u304B\u3057\u306E \u6751\u306E \u9053\u306E \u3057\u308B\u3057",[ns(-1),1,-1],1.9,m=>{Zv(m),Ia(m,[[-.5,0,-.15,.5],[.52,0,-.1,.45],[-.35,0,.35,.28]])},"\u897F\u5C3E\u5E02\u5E73\u539F\u753A","Charidri\uFF08CC0\uFF09"],[Tm,"\u307B\u305F\u308B\u306E \u3068\u3076 \u91CC","6\u6708\u306E \u591C\u3002\u7D75\u306F \u305D\u3046\u305E\u3046\u306E \u3082\u306E",[ns(-18)-.3,1,-18],4.6,m=>{Ra(m,new Ot(1.7,4).rotateX(-Math.PI/2),-.7,.08,0,[]);let p=[];for(let y=0;y<13;y++)p.push(ye(1,.06,.26,1.05,.38,-1.8+y*.3,.01));for(let y=0;y<5;y++)for(let M of[.6,1.5])p.push(ye(.08,.85,.08,M,.42,-1.7+y*.85,.01));for(let y of[.6,1.5])p.push(ye(.06,.06,3.6,y,.82,0,.01));ot(m,Ke(p),$e({c:8016948,sx:5,sy:5,sz:.8,b:.8})),Ia(m,Array.from({length:12},(y,M)=>[M%2?-1.75+E(-.2,.2):.25,.03,-1.8+M*.33,E(.4,.65)]));let _=new on({color:new Ce(1.9,2.3,.5)});ot(m,Ke(Array.from({length:26},()=>new mn(.035,8,6).translate(E(-1.9,1.6),E(.4,2.2),E(-1.8,1.8)))),_,0,0,0,{c:!1})},"\u5E73\u539F\u30B2\u30F3\u30B8\u30DC\u30BF\u30EB\u306E\u91CC\uFF08\u897F\u5C3E\u5E02\uFF09","\u306B\u3057\u304A\u3055\u3093\u307DGO"],[Em,"\u79CB\u306E \u5E73\u539F\u306E \u68EE","\u7A7A\u304B\u3089 \u898B\u305F \u68EE\u3002\u79CB\u306F \u8272\u3065\u304F",[ns(8),1,8-.5],6.4,m=>{let p=[];for(let M=0;M<16;M++)p.push([-2.2+M%4*1.45+E(-.3,.3),-2.2+Math.floor(M/4)*1.45+E(-.3,.3),E(1.6,2.7),E(.62,.85)]);let _=new Rt,y=gn;wn(()=>0),ri(_,p.filter((M,w)=>w%2),7,[.03,.09,.6,.8,.38,.55]),ri(_,p.filter((M,w)=>!(w%2)),7,[.17,.27,.4,.6,.3,.5]),wn(y),m.add(_)},"\u897F\u5C3E\u5E02\u5E73\u539F\u753A","\u56FD\u571F\u5730\u7406\u9662\u306E \u7A7A\u4E2D\u5199\u771F"]]}}};var tf=[["\u897F\u5C3E\u5E02\u6B74\u53F2\u516C\u5712","f",34.866111,137.0475],["\u897F\u5C3E\u5E02\u5CA9\u702C\u6587\u5EAB","f",34.874389,137.053861],["\u4F0A\u6587\u795E\u793E","j",34.870222,137.057389],["\u5EB7\u5168\u5BFA","t",34.869028,137.054389],["\u76DB\u5DCC\u5BFA","t",34.871944,137.0525],["\u4E45\u9EBB\u4E45\u795E\u793E","j",34.876111,137.073889],["\u516B\u30C4\u9762\u5C71","f",34.877354,137.074539],["\u5B9F\u76F8\u5BFA","t",34.876417,137.036333],["\u9577\u5713\u5BFA","t",34.873415,137.122862],["\u990A\u5BFF\u5BFA","t",34.847806,137.027472],["\u5BFA\u6D25\u516B\u5E61\u793E","j",34.841389,137.013889],["\u9053\u306E\u99C5\u306B\u3057\u304A\u5CA1\u30CE\u5C71","f",34.87678,137.08314],["\u897F\u5C3E\u99C5","e",34.863889,137.057778],["\u7A32\u8377\u5C71\u8336\u5712\u516C\u5712","f",34.88184,137.041995],["\u7D05\u6A39\u9662","t",34.880573,137.035217],["\u71B1\u6C60\u516B\u5E61\u793E","j",34.839443,137.042282],["\u4E00\u8272\u3055\u304B\u306A\u5E83\u5834","f",34.794428,137.014115],["\u4E00\u8272\u6E2F","f",34.794466,137.015547],["\u4E09\u6CB3\u4E00\u8272\u8ACF\u8A2A\u795E\u793E","j",34.8085,137.022806],["\u5B89\u4F11\u5BFA","t",34.811722,137.024417],["\u8863\u5D0E\u6D77\u5CB8","f",34.775954,137.040153],["\u5D07\u904B\u5BFA","t",34.726694,137.033722],["\u5927\u6D66\u6D77\u6C34\u6D74\u5834","f",34.722866,137.04579],["\u516B\u5294\u795E\u793E\u30FB\u795E\u660E\u793E","j",34.722417,137.04875],["\u83EF\u8535\u5BFA","t",34.84275,137.0815],["\u6771\u6761\u57CE\u8DE1","f",34.835,137.090556],["\u6E90\u5FB3\u5BFA","t",34.832855,137.068356],["\u91D1\u84EE\u5BFA","t",34.809367,137.07285],["\u5409\u826F\u5409\u7530\u99C5","e",34.79438,137.071011],["\u6B63\u6CD5\u5BFA\u53E4\u58B3","f",34.789444,137.085556],["\u5409\u826F\u30EF\u30A4\u30AD\u30AD\u30D3\u30FC\u30C1","f",34.781273,137.096084],["\u5E61\u982D\u795E\u793E","j",34.778111,137.087472],["\u897F\u5E61\u8C46\u99C5","e",34.792444,137.121181],["\u5BFA\u90E8\u57CE\u5740","f",34.78905,137.12318],["\u6771\u5E61\u8C46\u99C5","e",34.789444,137.145833],["\u5999\u5584\u5BFA","t",34.78894,137.146029],["\u3053\u3069\u3082\u306E\u56FD\u99C5","e",34.788611,137.163056],["\u9CE5\u7FBD\u795E\u660E\u793E","j",34.80127,137.101974],["\u5B89\u6CF0\u5BFA","t",34.792561,137.129608],["\u798F\u6CC9\u5BFA","t",34.832672,137.069992],["\u5E38\u798F\u5BFA","t",34.830536,137.014816],["\u6D44\u540D\u5BFA","t",34.84185,137.021362],["\u898B\u5F71\u5C71\u7A74\u5F18\u6CD5","f",34.794975,137.120041],["\u4E2D\u7551\u516B\u5E61\u793E","j",34.872265,137.014618],["\u4E0A\u6C38\u826F\u795E\u660E\u793E","j",34.875057,137.11409],["\u52DD\u5C71\u5BFA","t",34.869911,137.054947],["\u897F\u6797\u5BFA","t",34.842724,137.089752],["\u9AD8\u5009\u795E\u793E","j",34.82534,137.045914],["\u3068\u3046\u3066\u3044\u5C71\u53E4\u58B3","f",34.792233,137.148605],["\u5929\u7AF9\u795E\u793E","j",34.830273,137.059875],["\u702C\u9580\u795E\u793E","j",34.84217,137.09014],["\u82B1\u5CB3\u5BFA","t",34.84331,137.082246],["\u5186\u878D\u5BFA","t",34.831657,137.122818],["\u897F\u798F\u5BFA\u9418\u697C","t",34.800183,137.067962],["\u52DD\u697D\u5BFA","t",34.805219,137.083409],["\u6075\u6BD4\u5BFF\u6D77\u6C34\u6D74\u5834","f",34.777023,137.088707],["\u5BFA\u90E8\u6D77\u6C34\u6D74\u5834","f",34.782768,137.129266],["\u6771\u5411\u5BFA","t",34.86388,137.10584],["\u6D44\u8CE2\u5BFA","t",34.86447,137.05167],["\u4E45\u9EBB\u4E45\u795E\u793E","j",34.87201,137.07049],["\u8CB4\u5E03\u5F4C\u795E\u793E","j",34.883675,137.051468],["\u7C73\u6D25\u795E\u793E","j",34.894932,137.057343],["\u666E\u5143\u5BFA","t",34.815262,137.020798]];var Dm=tf;function Pm(i,{iti:e,takasa:t,michiHe:n,aki:s,A:r}){let o=tf.map(([d,g,c,u])=>{let[f,m]=e(c,u),p=n(f,m);return{na:d,k:g,x:f,z:m,r:p}}),a=0,l=(d,g)=>{let c=Kt(384,96,(f,m,p)=>{f.fillStyle="#3a2a1c",f.beginPath(),f.roundRect(4,4,m-8,p-8,14),f.fill(),f.strokeStyle="#caa468",f.lineWidth=5,f.stroke(),f.fillStyle="#fff6e2",f.font='700 46px "Hiragino Mincho ProN","Yu Mincho",serif',f.textAlign="center",f.textBaseline="middle",f.fillText(d,m/2,p/2+2,m-40)}),u=new Di(new xi({map:c,color:12105912,fog:!1}));return u.scale.set(2.6,.65,1),u},h=d=>{let g=new Rt,{x:c,z:u,r:f}=d;if(i.add(g),d.g=g,!f)return;let m=c-f[0],p=u-f[1],_=Math.hypot(m,p);_<4?(m=Math.cos(f[2]),p=-Math.sin(f[2]),_=18):(m/=_,p/=_);let y=Math.atan2(m,p),M=d.k==="j"?2.9:d.k==="t"?4.2:4.8,w=(C,N,V)=>{for(let U=N;U<V;U+=1.2)for(let H of[0,2.5,-2.5,5,-5]){let Z=f[0]+m*U-p*H,he=f[1]+p*U+m*H;if(s(Z,he,C))return[Z,he]}return null},T=(C,N,V=1)=>{let U=new Rt;U.position.set(C[0],t(...C)-.05,C[1]),U.rotation.y=y,U.scale.setScalar(V);let H=N(U);return g.add(U),H},v=(C,N,V=1)=>{for(let[U,H,Z]of N)r.push([C[0]+(U*Math.cos(y)+H*Math.sin(y))*V,C[1]+(-U*Math.sin(y)+H*Math.cos(y))*V,Z*V])},x=null;if(d.k==="j"){if(x=w(3.4,4,Math.max(16,_)),x){v(x,T(x,N=>Qi(N,0)));let C=[x[0]+m*4.5,x[1]+p*4.5];for(let N of[-1,1]){let V=[C[0]-p*2.6*N,C[1]+m*2.6*N];s(...V,.9)&&(T(V,U=>ya(U,0,0,.7,!1)),r.push([...V,.6]))}}}else d.k==="t"?(x=w(4.3,5,Math.max(18,_)),x&&(T(x,C=>{let N=hn();Ut(N,Ea()),ei(C,N)},.72),v(x,[[-5,0,.6],[-3.3,0,.6],[3.3,0,.6],[5,0,.6]],.72))):d.na==="\u897F\u5C3E\u5E02\u6B74\u53F2\u516C\u5712"&&(x=w(6.5,8,70),x&&(T(x,C=>{let N=hn();Ut(N,po(3)),ei(C,N)}),v(x,[[0,0,5.4]])));let S=l(d.na),O=x?[x[0]-p*M,x[1]+m*M]:[f[0]+m*4,f[1]+p*4];S.position.set(O[0],t(...O)+1.9,O[1]),g.add(S),g.traverse(C=>{C.isMesh&&(C.castShadow=C.receiveShadow=!0)}),d.q=x};return d=>{if(!(a++%20))for(let g of o){let c=Math.hypot(d.x-g.x,d.z-g.z);if(c<420&&!g.g){h(g),a=1;return}g.g&&(g.g.visible=c<520)}}}var ih="/nishio-rittai/machi-BT5QBF43.bin";var sh="/nishio-rittai/machi-LES6J53F.webp";var It=501.9,ew=57702,tw=25977,Om=65536,qn=20.6,Kn=16.5,Vs=(i,e)=>[((e+180)/360*Om-ew-qn)*It,((1-Math.log(Math.tan(i*Math.PI/180)+1/Math.cos(i*Math.PI/180))/Math.PI)/2*Om-tw-Kn)*It],Dt=null;async function nw(){if(Dt)return Dt;let i=new Uint8Array(await new Response((typeof ih=="string"?await fetch(ih).then(g=>{if(!g.ok)throw Error("\u5730\u56F3\u304C \u8AAD\u3081\u306A\u3044");return g.blob()}):new Blob([ih])).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()),e=new DataView(i.buffer),t=e.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(4,4+t))),s=4+t,r=n.nx*n.s+1,o=n.ny*n.s+1,a=new Float32Array(r*o),l=r*o;for(let g=0;g<o;g++){let c=0;for(let u=0;u<r;u++){let f=g*r+u,m=i[s+f]|i[s+l+f]<<8;m>32767&&(m-=65536),c+=m,a[f]=c*.1}}s+=n.nh;let h=i.subarray(s,s+n.nu);s+=n.nu;let d=new Map(n.ix.map(([g,c,u])=>[g+","+c,s+u]));return Dt={b:i,dv:e,h:n,q:a,W:r,HH:o,lu:h,ix:d}}function Rn(i,e){let t=Dt.h.s,n=(i/It+qn)*t,s=(e/It+Kn)*t;n=Math.max(0,Math.min(Dt.W-1.001,n)),s=Math.max(0,Math.min(Dt.HH-1.001,s));let r=n|0,o=s|0,a=n-r,l=s-o,h=Dt.q,d=o*Dt.W+r;return a+l<1?h[d]+(h[d+1]-h[d])*a+(h[d+Dt.W]-h[d])*l:h[d+Dt.W+1]+(h[d+Dt.W]-h[d+Dt.W+1])*(1-a)+(h[d+1]-h[d+Dt.W+1])*(1-l)}var rh=(i,e)=>{let t=Dt.h.s,n=Math.floor((i/It+qn)*t),s=Math.floor((e/It+Kn)*t);return n<0||s<0||n>=Dt.h.nx*t||s>=Dt.h.ny*t?9:Dt.lu[s*Dt.h.nx*t+n]},sf=()=>Dt;function Um(i,e){let t=Dt.ix.get(i+","+e);if(t===void 0)return null;let n=Dt.b,s=t+16,r=[0,4,8,12].map(c=>Dt.dv.getUint32(t+c,!0)),o=It/2048,a=(i-qn)*It,l=(e-Kn)*It,h=()=>{let c=0,u=0,f;do f=n[s++],c|=(f&127)<<u,u+=7;while(f>127);return c>>>1^-(c&1)},d=c=>{let u=[],f=0,m=0;for(let p=0;p<c;p++)f+=h(),m+=h(),u.push([a+f*o,l+m*o]);return u},g={t:[],r:[],a:[],s:[]};for(let c=0;c<r[0];c++){let u=n[s++],f=n[s++]<<8|n[s++];g.t.push({k:u&3,c:[((f>>11)/31)**2.2,((f>>5&63)/63)**2.2,((f&31)/31)**2.2],p:d(u>>2)})}for(let c=0;c<r[1];c++){let u=n[s++],f=n[s++],m={w:u&7,ho:u>>3&1,ha:u>>4&1,ko:u>>6&1};m.ha&&(m.y0=Dt.dv.getInt16(s,!0)*.1,m.y1=Dt.dv.getInt16(s+2,!0)*.1,s+=4),m.p=d(f),g.r.push(m)}for(let c=0;c<r[2];c++){let u=n[s++],f=[];for(let m=0;m<u;m++)f.push(d(h()));g.a.push(f)}for(let c=0;c<r[3];c++){let u=n[s++],f=n[s++];g.s.push({f:u,p:d(f)})}return g}var iw=(i,e)=>{let t=Dt.h.nx+1,n=Math.max(0,Math.min(Dt.h.nx-.001,i/It+qn)),s=Math.max(0,Math.min(Dt.h.ny-.001,e/It+Kn)),r=n|0,o=s|0,a=n-r,l=s-o,h=Dt.h.wl,d=o*t+r;return((h[d]*(1-a)+h[d+1]*a)*(1-l)+(h[d+t]*(1-a)+h[d+t+1]*a)*l)*.1},sw=(i,e,t,n)=>{if(!n)return Rn(i,e)+.03;let s=iw(i,e);return Math.max(-.88,Math.abs(t+1.6-s)<3?s-.1:t+1.5)},Yn=(i,e)=>{let t=Math.sin(i*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)},ys=()=>({p:[],n:[],u:[],c:[],i:[]}),oh=i=>{let e=new wt;return e.setAttribute("position",new We(i.p,3)),i.n.length&&e.setAttribute("normal",new We(i.n,3)),i.u.length&&e.setAttribute("uv",new We(i.u,2)),i.c.length&&e.setAttribute("color",new We(i.c,3)),e.setIndex(i.i),i.n.length||e.computeVertexNormals(),e};function Si(i,e,t,n,s,r,o,a){let l=i.p.length/3;i.p.push(...e,...t,...n,...s);for(let h=0;h<4;h++)i.n.push(...r),i.c.push(...a);i.u.push(...o),i.i.push(l,l+1,l+2,l,l+2,l+3)}function Nm(i,e,t,n,s,r,o){let a=i.p.length/3;i.p.push(...e,...t,...n);for(let l=0;l<3;l++)i.n.push(...s),i.c.push(...o);i.u.push(...r),i.i.push(a,a+1,a+2)}var ah=(i,e,t)=>{let n=e[0]-i[0],s=e[1]-i[1],r=e[2]-i[2],o=t[0]-i[0],a=t[1]-i[1],l=t[2]-i[2],h=[s*l-r*a,r*o-n*l,n*a-s*o],d=Math.hypot(...h)||1;return h.map(g=>g/d)},Bm=[[.86,.83,.76],[.92,.9,.86],[.78,.73,.64],[.7,.68,.65],[.88,.84,.72],[.62,.56,.48],[.95,.94,.92],[.74,.77,.78]].map(i=>i.map(e=>e**2.2*.8));function rw(i,e,t){let n=t.p,s=n.length,r=0,o=0,a=0,l=1e9;for(let W=0;W<s;W++){let j=n[W],k=n[(W+1)%s];r+=j[0]*k[1]-k[0]*j[1],o+=j[0]/s,a+=j[1]/s,l=Math.min(l,Rn(j[0],j[1]))}r/=2;let h=Math.abs(r),d=Yn(o,a),g=Yn(a,o*.7);r<0&&n.reverse();let c=t.k===2?26+d*20:t.k===1?h>900?13+d*6:9.5+d*7:t.k===3?2.7+d*.6:h<28?2.5:h<55?d<.5?2.9:5.4:h<380?d<.22?3.4:5.7+g*.4:h<900?6.5+d*1.5:8+d*3;a>7e3&&c>7?c=6.6:t.k===1&&h<350&&(c=Math.min(c,9.2));let u=t.k===0&&h<420,f=t.k===3?[.48,.5,.52]:Bm[Math.floor(g*8)],m=t.k===3?0:t.k===0&&h>380?2:1,p=0;for(let W=0;W<s;W++){let j=n[W],k=n[(W+1)%s],Y=k[0]-j[0],fe=k[1]-j[1],de=Math.hypot(Y,fe);if(de<.05)continue;let Se=fe/de,te=-Y/de;Si(i,[j[0],l-.8,j[1]],[j[0],l+c,j[1]],[k[0],l+c,k[1]],[k[0],l-.8,k[1]],[Se,0,te],[p,-.8,p,c,p+de,c,p+de,-.8].map((ve,Ee)=>Ee%2?ve+m*100:ve+d*37),f),p+=de}let _=t.c,y=(_[0]+_[1]+_[2])/3,M=_.map(W=>Math.max(.012,Math.min(.6,(y+(W-y)*1.7)*.85)));if(!u){let W=ni.triangulateShape(n.map(k=>new ge(k[0],k[1])),[]),j=e.p.length/3;for(let k of n)e.p.push(k[0],l+c,k[1]),e.n.push(0,1,0),e.u.push(k[0],k[1]+(t.k===3?1e3:0)*0),e.c.push(...M);for(let[k,Y,fe]of W){let de=n[k],Se=n[Y],te=n[fe];(Se[0]-de[0])*(te[1]-de[1])-(Se[1]-de[1])*(te[0]-de[0])>0?e.i.push(j+k,j+fe,j+Y):e.i.push(j+k,j+Y,j+fe)}if(t.k!==3&&h>60)for(let k=0;k<s;k++){let Y=n[k],fe=n[(k+1)%s],de=fe[0]-Y[0],Se=fe[1]-Y[1],te=Math.hypot(de,Se);if(te<.3)continue;let ve=Se/te,Ee=-de/te;Si(i,[Y[0]-ve*.25,l+c+.45,Y[1]-Ee*.25],[Y[0]-ve*.25,l+c-.1,Y[1]-Ee*.25],[fe[0]-ve*.25,l+c-.1,fe[1]-Ee*.25],[fe[0]-ve*.25,l+c+.45,fe[1]-Ee*.25],[-ve,0,-Ee],[0,0,0,0,0,0,0,0],f),Si(i,[Y[0],l+c-.05,Y[1]],[Y[0],l+c+.45,Y[1]],[fe[0],l+c+.45,fe[1]],[fe[0],l+c-.05,fe[1]],[ve,0,Ee],[0,0,0,0,0,0,0,0],f),Si(i,[Y[0],l+c+.45,Y[1]],[Y[0]-ve*.25,l+c+.45,Y[1]-Ee*.25],[fe[0]-ve*.25,l+c+.45,fe[1]-Ee*.25],[fe[0],l+c+.45,fe[1]],[0,1,0],[0,0,0,0,0,0,0,0],f)}return}let w=0,T=0;for(let W=0;W<s;W++){let j=n[W],k=n[(W+1)%s],Y=Math.hypot(k[0]-j[0],k[1]-j[1]);Y>w&&(w=Y,T=Math.atan2(k[1]-j[1],k[0]-j[0]))}let v=Math.cos(T),x=Math.sin(T),S=n.map(([W,j])=>[(W-o)*v+(j-a)*x,-(W-o)*x+(j-a)*v]),O=W=>{let j=S.map(Y=>Y[W]).sort((Y,fe)=>Y-fe),k=[j[0]];for(let Y of j)Y-k[k.length-1]>.7&&k.push(Y);return k[k.length-1]=Math.max(k[k.length-1],j[j.length-1]),k},C=O(0),N=O(1),V=C.length-1,U=N.length-1;if(V<1||U<1)return;let H=(W,j)=>{let k=!1;for(let Y=0,fe=s-1;Y<s;fe=Y++){let de=S[Y],Se=S[fe];de[1]>j!=Se[1]>j&&W<(Se[0]-de[0])*(j-de[1])/(Se[1]-de[1])+de[0]&&(k=!k)}return k},Z=[];for(let W=0;W<U;W++)for(let j=0;j<V;j++)Z.push(H((C[j]+C[j+1])/2,(N[W]+N[W+1])/2)?1:0);let he=Z.slice();for(let W=0;W<4;W++){let j=0,k=null;for(let te=0;te<U;te++)for(let ve=0;ve<V;ve++)for(let Ee=te;Ee<U;Ee++)for(let Xe=ve;Xe<V;Xe++){let Pe=1,Ye=0;for(let Ae=te;Ae<=Ee&&Pe;Ae++)for(let Ve=ve;Ve<=Xe;Ve++){if(!he[Ae*V+Ve]){Pe=0;break}Ye+=Z[Ae*V+Ve]?(C[Ve+1]-C[Ve])*(N[Ae+1]-N[Ae]):0}if(!Pe)break;Ye>j&&(j=Ye,k=[ve,te,Xe,Ee])}if(!k||j<4)break;let[Y,fe,de,Se]=k;for(let te=fe;te<=Se;te++)for(let ve=Y;ve<=de;ve++)Z[te*V+ve]=0;ow(e,i,C[Y],N[fe],C[de+1],N[Se+1],l+c-(W?.25*W:0),d,M,f,(te,ve,Ee)=>[o+te*v-Ee*x,ve,a+te*x+Ee*v])}}function ow(i,e,t,n,s,r,o,a,l,h,d){let g=r-n>s-t,c=(k,Y,fe)=>g?d(Y,fe,k):d(k,fe,Y),[u,f,m,p]=g?[n,t,r,s]:[t,n,s,r],_=.55;u-=_,f-=_,m+=_,p+=_;let y=(f+p)/2,M=(p-f)/2,w=o-.12,T=w+M*(.42+a*.1),v=a>.45?Math.min(M,(m-u)/2-.2):0,x=c(u,f,w),S=c(m,f,w),O=c(m,p,w),C=c(u,p,w),N=c(u+v,y,T),V=c(m-v,y,T),U=Math.hypot(M,T-w),H=m-u,Z=k=>k[1]<0?k.map(Y=>-Y):k,he=(k,Y,fe,de,Se)=>{let te=ah(k,Y,fe);te[1]<0&&([Y,de]=[de,Y],Se=[Se[0],Se[1],Se[6],Se[7],Se[4],Se[5],Se[2],Se[3]],te=te.map(ve=>-ve)),Si(i,k,Y,fe,de,te,Se,l)},W=(k,Y,fe,de)=>{let Se=ah(k,Y,fe);Se[1]<0&&([Y,fe]=[fe,Y],de=[de[0],de[1],de[4],de[5],de[2],de[3]],Se=Se.map(te=>-te)),Nm(i,k,Y,fe,Se,de,l)};if(he(x,S,V,N,[0,0,H,0,H-v,U,v,U]),he(C,O,V,N,[0,0,H,0,H-v,U,v,U]),v)W(x,C,N,[0,0,2*M,0,M,U]),W(S,O,V,[0,0,2*M,0,M,U]);else for(let[k,Y]of[[u+_,1],[m-_,-1]]){let fe=c(k,f+_,w+.1),de=c(k,p-_,w+.1),Se=c(k,y,T-.12);for(let[te,ve]of[[fe,de],[de,fe]])Nm(e,te,ve,Se,ah(te,ve,Se),[0,0,0,0,0,0],h)}let j=.16;for(let[k,Y]of[[x,S],[S,O],[O,C],[C,x]]){let fe=[k[0],k[1]-j,k[2]],de=[Y[0],Y[1]-j,Y[2]],Se=ah(k,Y,de);Si(e,k,Y,de,fe,Se,[0,0,0,0,0,0,0,0],[.12,.1,.085]),Si(e,Y,k,fe,de,Se.map(te=>-te),[0,0,0,0,0,0,0,0],[.12,.1,.085])}for(let[k,Y]of[[N,V]]){let fe=[Y[2]-k[2],0,-(Y[0]-k[0])],de=Math.hypot(...fe)||1,Se=fe.map(te=>te/de*.17);Si(i,[k[0]+Se[0],k[1]-.02,k[2]+Se[2]],[k[0],k[1]+.2,k[2]],[Y[0],Y[1]+.2,Y[2]],[Y[0]+Se[0],Y[1]-.02,Y[2]+Se[2]],[Se[0]*4,.6,Se[2]*4],[0,0,0,0,0,0,0,0],l.map(te=>te*.8)),Si(i,[Y[0]-Se[0],Y[1]-.02,Y[2]-Se[2]],[Y[0],Y[1]+.2,Y[2]],[k[0],k[1]+.2,k[2]],[k[0]-Se[0],k[1]-.02,k[2]-Se[2]],[-Se[0]*4,.6,-Se[2]*4],[0,0,0,0,0,0,0,0],l.map(te=>te*.8))}}var hr=[3,4.6,7.4,15,21,6,6,6];function nf(i,e,t,n,s,r=1){let o=[];for(let h=0;h<e.length-1;h++){let d=e[h],g=e[h+1],c=Math.hypot(g[0]-d[0],g[1]-d[1]),u=Math.max(1,Math.ceil(c/(t>2?4.5:7)));for(let f=0;f<u;f++)o.push([d[0]+(g[0]-d[0])*f/u,d[1]+(g[1]-d[1])*f/u])}o.push(e[e.length-1]);let a=0,l=i.p.length/3;for(let h=0;h<o.length;h++){let d=o[Math.max(0,h-1)],g=o[Math.min(o.length-1,h+1)],c=g[0]-d[0],u=g[1]-d[1],f=Math.hypot(c,u)||1,m=-u/f*t/2,p=c/f*t/2;h&&(a+=Math.hypot(o[h][0]-o[h-1][0],o[h][1]-o[h-1][1]));let _=o[h];for(let y of[-1,0,1]){let M=_[0]+m*y,w=_[1]+p*y;i.p.push(M,n(M,w,_,h/(o.length-1)),w),i.n.push(0,1,0),i.u.push(y*t/2,a*r),i.c.push(...s)}h&&i.i.push(l-3,l-2,l,l,l-2,l+1,l-2,l-1,l+1,l+1,l-1,l+2),l+=3}}var aw=()=>{let i=new it({color:2902604,roughness:.16,envMapIntensity:.9,polygonOffset:!0,polygonOffsetFactor:-1});return i.onBeforeCompile=e=>{e.uniforms.uN=Gt.noi,e.uniforms.uT=Gt.t,e.vertexShader=e.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),e.fragmentShader=e.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;uniform sampler2D uN;uniform float uT;`).replace("#include <normal_fragment_maps>","{float L=distance(vQ,cameraPosition);vec2 a=(texture2D(uN,vQ.xz*.021+uT*vec2(.006,.009)).gb-.5)+(texture2D(uN,vQ.xz*.093-uT*vec2(.013,.008)).gb-.5)*.8+(texture2D(uN,vQ.xz*.42+uT*.03).gb-.5)*.6*smoothstep(60.,8.,L);a*=mix(.7,.22,smoothstep(80.,900.,L));normal=normalize((viewMatrix*vec4(normalize(vec3(a.x,1.,a.y)),0.)).xyz);}")},i},rf=[["hazu","\u5E61\u982D\u795E\u793E",34.778111,137.087472],["shiro","\u897F\u5C3E\u57CE",34.866111,137.0475],["cha","\u7A32\u8377\u5C71\u8336\u5712",34.88184,137.041995],["shima","\u4F50\u4E45\u5CF6\u306E \u9ED2\u3044\u5BB6",34.729,137.037],["taki","\u5E73\u539F\u306E\u6EDD",34.848264,137.122222],["chochin","\u5927\u63D0\u706F\u307E\u3064\u308A",34.8085,137.022806]];var Fm={na:"\u897F\u5C3E\u5E02 \u305C\u3093\u3076",hi:"\u672C\u7269\u306E \u5730\u56F3\u304B\u3089 \u3064\u304F\u3063\u305F \u753A",machi:1,ten:{sun:[-.55,.52,.45],k0:[.5,.6,.7],k1:[.6,.64,.66],k2:[.92,.8,.6],k3:[.6,.42,.25],kd:[12e-5,16e-5],s0:[.5,.66,.82],s1:[.09,.25,.6],s2:[1,.92,.74],m0:[.86,.9,.95],m1:[1.3,1.25,1.15],sc:[1,.88,.68],si:4,h0:[.8,.78,.74],h1:[.42,.35,.24],hi:.8,env:.42,moya:[0,0,0],mo:0,suji:[1,.8,.5],ha:13623456,hg:[.02,.02],ex:1,far:9e3,near:.25,sky:4500,kage:46},junbi:nw,hajimari:i=>{if(window.__modoru&&!i.has("to"))return[...window.__modoru,0];let e={honten:[34.8916,137.059],shiro:[34.8661,137.0475]}[i.get("to")]??[34.864,137.0567];return[...Vs(...e),0]},tsukuru(i,e){let t=Dt.h.s,n=Dt.h.nx,s=Dt.h.ny,r=e?2:3,o=e?5:8,a=new js().load(sh);a.colorSpace=un,a.anisotropy=8;let l=new hs(Dt.lu.slice(),n*t,s*t,Jr);l.magFilter=l.minFilter=rn,l.needsUpdate=!0;let h=$e({c:16777215,s:.55,b:.7,r:.96,lo:.84,hi:1.14,tint:"1.,1.,1.",ue:`{vec2 q=vec2(vW.x/${(It*n).toFixed(2)}+${(qn/n).toFixed(6)},vW.z/${(It*s).toFixed(2)}+${(Kn/s).toFixed(6)});vec3 p=texture2D(uP,vec2(q.x,1.-q.y)).rgb;float L=distance(vW,cameraPosition);float lu=texture2D(uL,q+(A.rg-.5)*.0002).r*255.;float l=dot(p,vec3(.3,.5,.2));p=mix(vec3(l),p,1.35)*.92;float ne=smoothstep(160.,20.,L);vec3 ku=mix(vec3(.075,.10,.03),vec3(.19,.22,.07),gA.r),tu=mix(vec3(.17,.13,.085),vec3(.31,.25,.17),gA.r);vec3 e=p;if(lu>.5&&lu<1.5)e=mix(p,mix(vec3(.62,.43,.10),vec3(.44,.38,.09),smoothstep(.35,.65,A.a))*(.62+l*.9),.80);else if(lu<2.5)e=mix(p,mix(tu,ku,smoothstep(.3,.7,A.a)),.45);else if(lu<3.5)e=mix(p,ku,.55);else if(lu<4.5)e=mix(p,ku,.4);else e=mix(p,mix(tu,vec3(.27,.25,.22),.6)*(.6+gA.r*.7),.6*ne);diffuseColor.rgb=e*.82*(.8+.4*gA.r*ne+.2*(1.-ne));G*=mix(.15,1.,ne);}`}),d=h.onBeforeCompile;h.onBeforeCompile=(P,B)=>{d(P,B),P.uniforms.uP={value:a},P.uniforms.uL={value:l},P.fragmentShader=P.fragmentShader.replace("uniform sampler2D uN;","uniform sampler2D uN,uP,uL;")};let g=(P,B,K)=>{let q=t/K,G=[],X=[];for(let R=0;R<=q;R++)for(let L=0;L<=q;L++){let Q=P*t+L*K,ee=B*t+R*K;G.push((Q/t-qn)*It,Q>=0&&ee>=0&&Q<Dt.W&&ee<Dt.HH?Dt.q[ee*Dt.W+Q]:-3,(ee/t-Kn)*It)}for(let R=0;R<q;R++)for(let L=0;L<q;L++){let Q=R*(q+1)+L,ee=Q+q+1;X.push(Q,ee,Q+1,ee,ee+1,Q+1)}let $=new wt;$.setAttribute("position",new We(G,3)),$.setIndex(X),$.computeVertexNormals();let re=new Fe($,h);return re.receiveShadow=!0,re};{let P=[];for(let B=0;B<s;B+=2)for(let K=0;K<n;K+=2){let q=[],X=2*t/4,$=[];for(let L=0;L<=X;L++)for(let Q=0;Q<=X;Q++){let ee=K*t+Q*4,ue=B*t+L*4;q.push((ee/t-qn)*It,Dt.q[Math.min(ue,Dt.HH-1)*Dt.W+Math.min(ee,Dt.W-1)]-0,(ue/t-Kn)*It)}for(let L=0;L<X;L++)for(let Q=0;Q<X;Q++){let ee=L*(X+1)+Q,ue=ee+X+1;$.push(ee,ue,ee+1,ue,ue+1,ee+1)}let re=new wt;re.setAttribute("position",new We(q,3)),re.setIndex($),re.computeVertexNormals();let R=new Fe(re,h);R.receiveShadow=!1,R.userData={x:K,y:B},i.add(R),P.push(R)}i.userData.toi=P}let c=aw(),u=new Fe(new Ot(6e4,6e4).rotateX(-Math.PI/2),c);u.position.y=-.9,i.add(u);let f=new it({vertexColors:!0,roughness:.85,envMapIntensity:.8});f.onBeforeCompile=P=>{P.uniforms.uN=Gt.noi,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL;`).replace("#include <project_vertex>",`#include <project_vertex>
vK=uv;vL=-mvPosition.z;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL;uniform sampler2D uN;float mdo;`).replace("#include <color_fragment>",`#include <color_fragment>
{float ty=floor((vK.y+20.)/100.);vec2 q=vec2(vK.x,vK.y-ty*100.);mdo=0.;vec4 n=texture2D(uN,q*.11);diffuseColor.rgb*=.86+.28*n.r;if(ty>.5){float fl=floor(max(q.y,0.)/2.8),y=q.y-fl*2.8;float sx=ty>1.5?5.2:2.7,ix=floor(q.x/sx),x=q.x-ix*sx,h=fract(sin(ix*12.7+fl*47.3)*4375.5);float w=ty>1.5?1.3:mix(.55,.95,h),c=sx*.5;float lo=(fl<.5&&h>.6)?.25:1.0,hi=2.12;vec2 a=vec2(abs(x-c),y);float d=max(a.x-w,max(lo-y,y-hi)),aa=max(.012,vL*.0011);float on=step(.22,h)*step(.0,q.y);float wk=smoothstep(.09+aa,.09-aa,d)*on,gl=smoothstep(aa,-aa,d)*on*smoothstep(.02,.02+aa,abs(x-c)-.0);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.80,.78),wk);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.05,.07,.09),vec3(.30,.33,.34),step(.62,fract(h*7.3))*.8),gl);mdo=gl;diffuseColor.rgb*=1.-.35*smoothstep(.45,.0,q.y);diffuseColor.rgb*=1.-.10*smoothstep(.06,.0,abs(y-.04));}else if(q.y>.05)diffuseColor.rgb*=.92+.10*step(.5,fract(q.x*2.4));}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.12,mdo);`)};let m=new it({vertexColors:!0,roughness:.62,envMapIntensity:.8});m.onBeforeCompile=P=>{P.uniforms.uN=Gt.noi,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL,vU;`).replace("#include <project_vertex>",`#include <project_vertex>
vK=uv;vL=-mvPosition.z;vU=normal.y;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL,vU;uniform sampler2D uN;`).replace("#include <color_fragment>",`#include <color_fragment>
{vec4 n=texture2D(uN,vK*.09);diffuseColor.rgb*=.80+.42*n.r;if(vU<.985){float f=smoothstep(60.,14.,vL);float a=abs(fract(vK.x*3.6)-.5)*2.,b=fract(vK.y*3.4);diffuseColor.rgb*=mix(1.,(.62+.5*sqrt(max(0.,1.-a*a*.8)))*(.78+.34*smoothstep(0.,.25,b)),f);}}`)};let p=new it({vertexColors:!0,roughness:.92,envMapIntensity:.6,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-60});p.onBeforeCompile=P=>{P.uniforms.uN=Gt.noi,P.vertexShader=P.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vQ;`).replace("#include <project_vertex>",`#include <project_vertex>
vK=uv;vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),P.fragmentShader=P.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vQ;uniform sampler2D uN;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=distance(vQ,cameraPosition);vec4 n=texture2D(uN,vQ.xz*.05),m=texture2D(uN,vQ.xz*2.7);float w=vColor.g*24.,aa=max(.02,L*.0016);vec3 c=mix(vec3(.17,.17,.175),vec3(.25,.25,.25),n.r)*(.82+.36*m.r*smoothstep(50.,5.,L)+.18*smoothstep(5.,50.,L));float e=w*.5-abs(vK.x);float si=smoothstep(.07+aa,.07-aa,abs(e-.45))*step(5.5,w);float ce=smoothstep(.07+aa,.07-aa,abs(vK.x))*step(5.5,w)*mix(step(.45,fract(vK.y/10.)),1.,step(.5,vColor.b));c=mix(c,vec3(.78,.78,.75),max(si,ce)*(.55+.35*m.r)*smoothstep(400.,120.,L));if(vColor.r>.5){c=mix(vec3(.30,.27,.24),vec3(.46,.43,.39),m.r);}diffuseColor.rgb=c;}`)};let _=$e({c:8089443,s:1.3,b:1.6,r:.95,lo:.5,hi:1.5}),y=new it({color:9076600,metalness:.7,roughness:.35}),M=Kt(256,256,P=>{for(let B=0;B<260;B++){let K=st()*6.3,q=Math.sqrt(st())*112;P.fillStyle=`hsl(${E(78,118)},${E(26,42)}%,${E(20,52)}%)`,P.beginPath(),P.ellipse(128+Math.cos(K)*q,128+Math.sin(K)*q,E(9,17),E(5,9),st()*3,0,6.3),P.fill()}}),w=(()=>{let P=va(e?7:11,2.5,4),B=P.attributes.position;for(let q=0;q<B.count;q++)B.setY(q,B.getY(q)*1.05+5);let K=new tt(.16,.28,4.4,5).translate(0,2,0);return[P,K]})(),T=xs(M,16777215,".02"),v=new it({color:5981750,roughness:.95});for(let P of[T,v]){let B=P.onBeforeCompile;P.onBeforeCompile=(K,q)=>{B?.call(P,K,q),K.fragmentShader=K.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{float L=length(vViewPosition);if(L<7.&&fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))>smoothstep(3.2,7.,L))discard;}`)},P.customProgramCacheKey=()=>"chika"+(P===T)}let x=new Zt,S=new D,O=new D,C=new D(0,1,0),N=new ct,V=new Ce,U=new Map,H=(P,B,K)=>{let q=new Rt,G=Um(P,B);if(K&&q.add(g(P,B,1)),!G)return q;let X=ys(),$=ys(),re=ys(),R=ys(),L=ys(),Q=ys();if(K){for(let ie of G.t)rw(X,$,ie);for(let ie of G.r){let Be=hr[ie.w];nf(re,ie.p,ie.ho?1.6:Be,ie.ha?(oe,ce,Me,Je)=>Math.max(Rn(...Me),ie.y0*(1-Je)+ie.y1*Je)+.22:(oe,ce)=>Rn(oe,ce)+.07+ie.w*.012,[ie.ho?1:0,(ie.ho?1.6:Be)/24,ie.ko?1:0])}for(let ie of G.s){nf(L,ie.p,3.4,(Be,oe)=>Rn(Be,oe)+.16,[1,1,1]);for(let Be of[-.53,.53])nf(Q,ie.p.map((oe,ce,Me)=>{let Je=Me[Math.min(Me.length-1,ce+1)],et=Me[Math.max(0,ce-1)],J=Math.hypot(Je[0]-et[0],Je[1]-et[1])||1;return[oe[0]-(Je[1]-et[1])/J*Be,oe[1]+(Je[0]-et[0])/J*Be]}),.09,(oe,ce)=>Rn(oe,ce)+.3,[1,1,1])}}else for(let ie of G.t){let Be=0,oe=ie.p,ce=oe.length;for(let ze=0;ze<ce;ze++){let Ze=oe[ze],De=oe[(ze+1)%ce];Be+=Ze[0]*De[1]-De[0]*Ze[1]}if(Be/=2,Math.abs(Be)<45)continue;Be<0&&oe.reverse();let Me=Math.abs(Be),Je=Yn(oe[0][0],oe[0][1]),et=oe[0][1]>7e3?6:ie.k===2?34:ie.k===1?Me<350?9:12:ie.k===3?3:Me>400?8:6.6,J=Rn(...oe[0]),_e=Bm[Math.floor(Je*8)];for(let ze=0;ze<ce;ze++){let Ze=oe[ze],De=oe[(ze+1)%ce],bt=De[0]-Ze[0],Wt=De[1]-Ze[1],Et=Math.hypot(bt,Wt);Et<1.5||Si(X,[Ze[0],J-1,Ze[1]],[Ze[0],J+et,Ze[1]],[De[0],J+et,De[1]],[De[0],J-1,De[1]],[Wt/Et,0,-bt/Et],[0,-1,0,et,Et,et,Et,-1],_e.map(ht=>ht*.86))}let xe=ni.triangulateShape(oe.map(ze=>new ge(ze[0],ze[1])),[]),be=$.p.length/3;for(let ze of oe)$.p.push(ze[0],J+et,ze[1]),$.n.push(0,1,0),$.u.push(ze[0],ze[1]),$.c.push(...ie.c);for(let[ze,Ze,De]of xe){let bt=oe[ze],Wt=oe[Ze],Et=oe[De];(Wt[0]-bt[0])*(Et[1]-bt[1])-(Wt[1]-bt[1])*(Et[0]-bt[0])>0?$.i.push(be+ze,be+De,be+Ze):$.i.push(be+ze,be+Ze,be+De)}}for(let ie of G.a){let Be=1e9;for(let _e of ie[0]){let xe=Rn(..._e);xe<Be&&(Be=xe)}let oe=ie.map(_e=>_e.map(xe=>new ge(xe[0],xe[1]))),ce=0;for(let _e=0;_e<oe[0].length;_e++){let xe=oe[0][_e],be=oe[0][(_e+1)%oe[0].length];ce+=xe.x*be.y-be.x*xe.y}if(!K&&Math.abs(ce)<6e3)continue;let Me=Math.abs(ce)/2>5e3,Je=ni.triangulateShape(oe[0],oe.slice(1)),et=oe.flat(),J=R.p.length/3;for(let _e of et)R.p.push(_e.x,sw(_e.x,_e.y,Be,Me),_e.y),R.n.push(0,1,0);for(let[_e,xe,be]of Je){let ze=et[_e],Ze=et[xe],De=et[be];(Ze.x-ze.x)*(De.y-ze.y)-(Ze.y-ze.y)*(De.x-ze.x)>0?R.i.push(J+_e,J+be,J+xe):R.i.push(J+_e,J+xe,J+be)}}let ee=(ie,Be,oe,ce=!0)=>{if(!ie.i.length)return;let Me=new Fe(oh(ie),Be);Me.castShadow=oe&&K,Me.receiveShadow=ce&&K,q.add(Me)};ee(X,f,!0),ee($,m,!0),ee(re,p,!1),ee(R,c,!1),ee(L,_,!1),ee(Q,y,!1),K&&Y(q,G,P,B);let ue=[],me=K?e?11:8:20;for(let ie=0;ie<It;ie+=me)for(let Be=0;Be<It;Be+=me){let oe=(P-qn)*It+ie,ce=(B-Kn)*It+Be,Me=Yn(oe*.1,ce*.13),Je=Yn(ce*.21,oe*.17),et=rh(oe,ce);if(et===3||K&&et===4&&Me<.2){let J=oe+(Me-.5)*me*.9,_e=ce+(Je-.5)*me*.9,xe=Rn(J,_e);xe>.4&&ue.push([J,xe-.4,_e,K?.75+Me*.7:1.5+Me*.9,Je])}}if(K&&ue.length)for(let ie of G.r){let Be=ie.p;for(let oe=0;oe<Be.length-1;oe++){let ce=Be[oe],Me=Be[oe+1],Je=(Me[0]-ce[0])**2+(Me[1]-ce[1])**2||1;for(let et of ue){if(!et[3])continue;let J=Math.max(0,Math.min(1,((et[0]-ce[0])*(Me[0]-ce[0])+(et[2]-ce[1])*(Me[1]-ce[1]))/Je));Math.hypot(et[0]-ce[0]-(Me[0]-ce[0])*J,et[2]-ce[1]-(Me[1]-ce[1])*J)<hr[ie.w]/2+1.6&&(et[3]=0)}}}let Oe=ue.filter(ie=>ie[3]);if(Oe.length)for(let[ie,Be]of K?[[0,T],[1,v]]:[[0,T]]){let oe=new an(w[ie],Be,Oe.length);Oe.forEach(([ce,Me,Je,et,J],_e)=>{oe.setMatrixAt(_e,N.compose(S.set(ce,Me,Je),x.setFromAxisAngle(C,J*6.3),O.set(et,et*(.85+J*.4),et))),ie||oe.setColorAt(_e,V.setHSL(.19+J*.1,.16+J*.14,.26+J*.16))}),oe.castShadow=K,oe.receiveShadow=K,oe.computeBoundingSphere(),q.add(oe)}return q},Z=(()=>{let P=new tt(.11,.17,9.6,7).translate(0,4.6,0),B=new cn(1.7,.09,.09).translate(0,8.9,0),K=new cn(1.2,.08,.08).translate(0,8.1,0),q=new tt(.24,.24,.7,8).translate(.36,7.3,0),G=[P,B,K,q].map(re=>re.toNonIndexed()),X=G.reduce((re,R)=>re+R.attributes.position.count,0),$=new wt;for(let re of["position","normal"]){let R=new Float32Array(X*3),L=0;for(let Q of G)R.set(Q.attributes[re].array,L),L+=Q.attributes[re].array.length;$.setAttribute(re,new sn(R,3))}return $})(),he=$e({c:9276294,s:.9,b:.5,r:.9,lo:.7,hi:1.15}),W=new Xr({color:2764083,transparent:!0,opacity:.55}),j=$e({c:10986394,s:.7,b:.8,r:.95,lo:.7,hi:1.15,ue:"{vec2 q=vec2(abs(wn.x)>.7?vW.z:vW.x,vW.y);vec2 e=abs(fract(q/vec2(.4,.2)+vec2(floor(q.y/.2)*.5,0.))-.5);diffuseColor.rgb*=1.-.35*max(step(.475,e.x),step(.45,e.y))*smoothstep(30.,6.,distance(vW,cameraPosition));}"}),k=xs(M,16777215,".01"),Y=(P,B,K,q)=>{let G=(K-qn)*It,X=(q-Kn)*It,$=(oe,ce)=>oe>=G&&ce>=X&&oe<G+It&&ce<X+It,re=new Map,R=(oe,ce)=>Math.floor(oe/12)+","+Math.floor(ce/12),L=B.t.map(oe=>{let ce=1e9,Me=1e9,Je=-1e9,et=-1e9;for(let[J,_e]of oe.p)ce=Math.min(ce,J),Me=Math.min(Me,_e),Je=Math.max(Je,J),et=Math.max(et,_e);return[ce,Me,Je,et]}),Q=(oe,ce,Me)=>L.some(Je=>oe>Je[0]-Me&&oe<Je[2]+Me&&ce>Je[1]-Me&&ce<Je[3]+Me),ee=[];for(let oe of B.r)for(let ce=0;ce<oe.p.length-1;ce++)ee.push([oe.p[ce],oe.p[ce+1],hr[oe.w]/2,oe]);let ue=(oe,ce,Me,Je)=>ee.some(([et,J,_e,xe])=>{if(xe===Je)return!1;let be=J[0]-et[0],ze=J[1]-et[1],Ze=be*be+ze*ze||1,De=Math.max(0,Math.min(1,((oe-et[0])*be+(ce-et[1])*ze)/Ze));return Math.hypot(oe-et[0]-be*De,ce-et[1]-ze*De)<_e+Me}),me=[],Oe=[],ie=ys(),Be=[];for(let oe of B.r){if(oe.ho||oe.ha||oe.w>3)continue;let ce=hr[oe.w]/2,Me=Yn(oe.p[0][0],oe.p[0][1])<.5?-1:1,Je=null,et=14*Yn(oe.p[0][1],3.1);for(let J=0;J<oe.p.length-1;J++){let _e=oe.p[J],xe=oe.p[J+1],be=xe[0]-_e[0],ze=xe[1]-_e[1],Ze=Math.hypot(be,ze);if(Ze<.5)continue;let De=be/Ze,bt=ze/Ze;for(let Wt=30-et;Wt<Ze;Wt+=30){let Et=_e[0]+De*Wt-bt*(ce+.35)*Me,ht=_e[1]+bt*Wt+De*(ce+.35)*Me,Ft=rh(Et,ht);if(!$(Et,ht)||Ft!==5&&Ft!==0&&Ft!==2&&Ft!==1||ue(Et,ht,.1,oe)||Q(Et,ht,-.1)){Je=null;continue}let _t=[Et,Rn(Et,ht),ht,Math.atan2(-bt,De)+Math.PI/2];me.push(_t),Je&&Oe.push([Je,_t]),Je=_t}et=(et+Ze)%30;for(let Wt of[-1,1])for(let Et=1.5;Et<Ze-6;Et+=7.5){let ht=Yn(_e[0]+Et*Wt,_e[1]*1.3);if(ht>.62)continue;let Ft=ce+.55,_t=ht<.44?6.2:4.2,Qt=[_e[0]+De*Et-bt*Ft*Wt,_e[1]+bt*Et+De*Ft*Wt],dn=[Qt[0]+De*_t,Qt[1]+bt*_t],In=(Qt[0]+dn[0])/2,ti=(Qt[1]+dn[1])/2;if(!$(In,ti)||rh(In,ti)!==5||[Qt,dn,[In,ti]].some(Ct=>ue(Ct[0],Ct[1],.25,oe)||Q(Ct[0],Ct[1],.15))||!Q(In-bt*7*Wt,ti+De*7*Wt,3))continue;let Bi=Rn(...Qt),vt=Rn(...dn);if(ht<.4){let Ct=ht<.2?1.25:1.6,b=.07,z=[-bt,De],le=[Qt[0]+z[0]*b,Qt[1]+z[1]*b],ne=[dn[0]+z[0]*b,dn[1]+z[1]*b],ae=[dn[0]-z[0]*b,dn[1]-z[1]*b],Ue=[Qt[0]-z[0]*b,Qt[1]-z[1]*b],He=Math.max(Bi,vt),Ne=(Le,at,mt)=>Si(ie,[Le[0],Math.min(Bi,vt)-.4,Le[1]],[Le[0],He+Ct,Le[1]],[at[0],He+Ct,at[1]],[at[0],Math.min(Bi,vt)-.4,at[1]],mt,[0,0,0,0,0,0,0,0],[1,1,1]);Ne(ne,le,[z[0],0,z[1]]),Ne(Ue,ae,[-z[0],0,-z[1]]),Ne(le,Ue,[-De,0,-bt]),Ne(ae,ne,[De,0,bt]),Si(ie,[le[0],He+Ct,le[1]],[ne[0],He+Ct,ne[1]],[ae[0],He+Ct,ae[1]],[Ue[0],He+Ct,Ue[1]],[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1])}else for(let Ct=.5;Ct<_t;Ct+=.85)Be.push([Qt[0]+De*Ct,Rn(Qt[0]+De*Ct,Qt[1]+bt*Ct),Qt[1]+bt*Ct,ht*9+Ct])}}}if(me.length){let oe=new an(Z,he,me.length);me.forEach((ce,Me)=>oe.setMatrixAt(Me,N.compose(S.set(ce[0],ce[1],ce[2]),x.setFromAxisAngle(C,ce[3]),O.set(1,1,1)))),oe.castShadow=oe.receiveShadow=!0,oe.computeBoundingSphere(),P.add(oe)}if(Oe.length){let oe=[];for(let[Me,Je]of Oe)for(let[et,J]of[[-.75,8.95],[0,8.95],[.75,8.95],[-.5,8.15],[.5,8.15],[.1,6.6]]){let _e=xe=>{let be=Me[3]+(Je[3]-Me[3])*0,ze=Math.cos(be),Ze=-Math.sin(be);return[Me[0]+(Je[0]-Me[0])*xe+ze*et,Me[1]+(Je[1]-Me[1])*xe+J-Math.sin(xe*Math.PI)*(J<7?.7:.45),Me[2]+(Je[2]-Me[2])*xe+Ze*et]};for(let xe=0;xe<8;xe++)oe.push(..._e(xe/8),..._e((xe+1)/8))}let ce=new wt;ce.setAttribute("position",new We(oe,3)),P.add(new Vo(ce,W))}if(ie.i.length){let oe=new Fe(oh(ie),j);oe.castShadow=oe.receiveShadow=!0,P.add(oe)}if(Be.length){let oe=new an(fe,k,Be.length);Be.forEach((ce,Me)=>{oe.setMatrixAt(Me,N.compose(S.set(ce[0],ce[1]-.38,ce[2]),x.setFromAxisAngle(C,ce[3]),O.set(1,1.1,1))),oe.setColorAt(Me,V.setHSL(.24,.24,.3))}),oe.castShadow=oe.receiveShadow=!0,oe.computeBoundingSphere(),P.add(oe)}},fe=(()=>{let P=va(6,.62,.9),B=P.attributes.position;for(let K=0;K<B.count;K++)B.setY(K,B.getY(K)*.9+.75);return P})(),de=(()=>{let P=ys();for(let B=0;B<11;B++){let K=B*2.4,q=.05+.13*Yn(B,2),G=.18+.22*Yn(B,5),X=.62+.2*Yn(B,9),$=Math.cos(K),re=Math.sin(K),R=-re*.012,L=$*.012,Q=P.p.length/3;for(let ee=0;ee<=4;ee++){let ue=ee/4,me=q+G*ue*ue,Oe=X*ue*(1-.22*ue*ue),ie=ee===4?.2:ee===3?1.9:1;P.p.push($*me-R*ie,Oe,re*me-L*ie,$*me+R*ie,Oe,re*me+L*ie);let Be=ue>.6?[.8,.55,.14]:[.36+.2*ue,.36+.08*ue,.08];P.c.push(...Be,...Be),P.n.push(0,1,0,0,1,0),P.u.push(0,ue,1,ue),ee&&P.i.push(Q-2,Q-1,Q,Q,Q-1,Q+1),Q+=2}}return oh(P)})(),Se=(()=>{let P=ys();for(let B=0;B<9;B++){let K=B*2.4,q=.02+.12*Yn(B,1),G=.1+.12*Yn(B,4),X=.16+.2*Yn(B,8),$=Math.cos(K),re=Math.sin(K),R=P.p.length/3;P.p.push($*q+re*.012,0,re*q-$*.012,$*q-re*.012,0,re*q+$*.012,$*(q+G),X,re*(q+G));for(let L of[[.09,.12,.03],[.09,.12,.03],[.26,.31,.09]])P.c.push(...L);for(let L=0;L<3;L++)P.n.push(0,1,0),P.u.push(0,0);P.i.push(R,R+1,R+2)}return oh(P)})(),te={value:new D},ve=()=>{let P=new it({vertexColors:!0,side:xt,roughness:.8,envMapIntensity:.6});return P.onBeforeCompile=B=>{B.uniforms.uT=Gt.t,B.uniforms.uP=te,B.vertexShader=B.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;uniform vec3 uP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 o=instanceMatrix[3].xyz;transformed.xz+=vec2(.09,.05)*position.y*(sin(uT*1.6+o.x*.35+o.z*.22)+.4*sin(uT*3.7+o.x*1.3));vec2 e=o.xz-uP.xz;float L=length(e);transformed.xz+=(L>.01?e/L:vec2(1.,0.))*position.y*1.1*smoothstep(1.5,.2,L);}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);")},P},Ee=e?26:38,Xe=.62,Pe=[de,Se].map(P=>{let B=new an(P,ve(),Ee*Ee);return B.frustumCulled=!1,B.receiveShadow=!0,B.count=0,i.add(B),B}),Ye="",Ae=new Map,Ve=P=>{let B=Math.floor(P.x/Xe),K=Math.floor(P.z/Xe),q=(B>>1)+","+(K>>1);if(q===Ye)return;Ye=q;let G=[0,0];for(let X=B-(Ee>>1);X<B+(Ee>>1);X++)for(let $=K-(Ee>>1);$<K+(Ee>>1);$++){let re=X*100003+$,R=Ae.get(re);if(R===void 0){let L=Yn(X*.7,$*.9),Q=(X+.5+(L-.5)*.5)*Xe,ee=($+.5+(Yn($,X)-.5)*.5)*Xe,ue=rh(Q,ee);R=null,(ue===1||(ue===2||ue===4||ue===3)&&L<.6||(ue===5||ue===0)&&L<.13)&&!Vt(Q,ee)&&!pt(Q,ee,.3,"t",me=>At(me.p,Q,ee))&&!gt(Q,ee)&&(R=[ue===1?0:1,Q,Rn(Q,ee),ee,L]),Ae.set(re,R)}if(R){let L=R[0];Pe[L].setMatrixAt(G[L]++,N.compose(S.set(R[1],R[2]-.02,R[3]),x.setFromAxisAngle(C,R[4]*40),O.setScalar(.8+R[4]*.5)))}}Ae.size>9e3&&Ae.clear(),Pe.forEach((X,$)=>{X.count=G[$],X.instanceMatrix.needsUpdate=!0})},dt=P=>{P.traverse(B=>{B.isInstancedMesh?B.dispose():B.geometry&&B.geometry.dispose()}),i.remove(P)},yt=null,pe=(P,B=6)=>{let K=Math.floor(P.x/It+qn),q=Math.floor(P.z/It+Kn),G=[],X=P.x/It+qn-.5,$=P.z/It+Kn-.5;for(let L=q-o;L<=q+o;L++)for(let Q=K-o;Q<=K+o;Q++){if(Q<0||L<0||Q>=n||L>=s)continue;let ee=Math.hypot(Q-X,L-$);ee<=o&&G.push([ee,Q,L,ee<r-.4?1:0])}G.sort((L,Q)=>L[0]-Q[0]);let re=performance.now(),R=new Set;for(let[L,Q,ee,ue]of G){let me=Q+","+ee;R.add(me);let Oe=U.get(me);if(Oe&&(Oe.n===ue||Oe.n&&L<r+.3)||performance.now()-re>B)continue;let ie=H(Q,ee,ue);Oe&&dt(Oe.g),i.add(ie),U.set(me,{g:ie,n:ue})}for(let[L,Q]of U)R.has(L)||(dt(Q.g),U.delete(L));for(let L of i.userData.toi){let Q=1;for(let ue=0;ue<2&&Q;ue++)for(let me=0;me<2;me++){let Oe=U.get(L.userData.x+me+","+(L.userData.y+ue));if(!Oe||!Oe.n){Q=0;break}}L.visible=!Q,L.position.y=-0;let ee=0;for(let ue=0;ue<2;ue++)for(let me=0;me<2;me++){let Oe=U.get(L.userData.x+me+","+(L.userData.y+ue));Oe&&Oe.n&&(ee=1)}L.position.y=ee?-1.2:0}},Ie=Dt.h.sak,Re=(P,B)=>{let K=P/It+qn,q=B/It+Kn,G=!1;for(let X of Ie)for(let $=0,re=X.length-1;$<X.length;re=$++){let R=X[$],L=X[re];R[1]>q!=L[1]>q&&K<(L[0]-R[0])*(q-R[1])/(L[1]-R[1])+R[0]&&(G=!G)}return G},ke=0,we=0,lt=0,Qe=new Map,Mt=(P,B)=>{let K=P+","+B,q=Qe.get(K);if(q!==void 0)return q;let G=Um(P,B);if(G){let X=$=>{let re=1e9,R=1e9,L=-1e9,Q=-1e9;for(let[ee,ue]of $)re=Math.min(re,ee),R=Math.min(R,ue),L=Math.max(L,ee),Q=Math.max(Q,ue);return[re,R,L,Q]};q={t:G.t.filter($=>$.k!==3).map($=>({p:$.p,b:X($.p)})),r:G.r.map($=>({...$,b:X($.p)})),a:G.a.map($=>({q:$,b:X($[0])}))}}else q=null;return Qe.set(K,q),Qe.size>40&&Qe.delete(Qe.keys().next().value),q},pt=(P,B,K,q,G)=>{let X=Math.floor((P-K)/It+qn),$=Math.floor((B-K)/It+Kn),re=Math.floor((P+K)/It+qn),R=Math.floor((B+K)/It+Kn);for(let L=X-(q==="t"?1:0);L<=re+(q==="t"?1:0);L++)for(let Q=$-(q==="t"?1:0);Q<=R+(q==="t"?1:0);Q++){let ee=Mt(L,Q);if(ee){for(let ue of ee[q])if(P>ue.b[0]-K&&P<ue.b[2]+K&&B>ue.b[1]-K&&B<ue.b[3]+K&&G(ue))return!0}}return!1},At=(P,B,K)=>{let q=!1;for(let G=0,X=P.length-1;G<P.length;X=G++){let $=P[G],re=P[X];$[1]>K!=re[1]>K&&B<(re[0]-$[0])*(K-$[1])/(re[1]-$[1])+$[0]&&(q=!q)}return q},F=(P,B)=>{let K=null;return pt(P,B,12,"r",q=>{if(!q.ha)return;let G=q.p,X=0,$=0;for(let re=0;re<G.length-1;re++)$+=Math.hypot(G[re+1][0]-G[re][0],G[re+1][1]-G[re][1]);for(let re=0;re<G.length-1;re++){let R=G[re],L=G[re+1],Q=L[0]-R[0],ee=L[1]-R[1],ue=Math.hypot(Q,ee)||1,me=Math.max(0,Math.min(1,((P-R[0])*Q+(B-R[1])*ee)/ue/ue));if(Math.hypot(P-R[0]-Q*me,B-R[1]-ee*me)<hr[q.w]/2+.3){let ie=q.y0+(q.y1-q.y0)*(X+me*ue)/$+.22;(K===null||ie>K)&&(K=ie)}X+=ue}}),K},Vt=(P,B)=>pt(P,B,12,"r",K=>{for(let q=0;q<K.p.length-1;q++){let G=K.p[q],X=K.p[q+1],$=X[0]-G[0],re=X[1]-G[1],R=$*$+re*re||1,L=Math.max(0,Math.min(1,((P-G[0])*$+(B-G[1])*re)/R));if(Math.hypot(P-G[0]-$*L,B-G[1]-re*L)<hr[K.w]/2+.4)return!0}}),gt=(P,B)=>Rn(P,B)<-.75||pt(P,B,1,"a",K=>At(K.q[0],P,B)&&!K.q.slice(1).some(q=>At(q,P,B))),Nt=P=>{for(let B=0;B<2;B++)pt(P.x,P.z,.5,"t",K=>{let q=K.p,G=At(q,P.x,P.z),X=1e9,$=0,re=0;for(let ee=0;ee<q.length;ee++){let ue=q[ee],me=q[(ee+1)%q.length],Oe=me[0]-ue[0],ie=me[1]-ue[1],Be=Oe*Oe+ie*ie||1,oe=Math.max(0,Math.min(1,((P.x-ue[0])*Oe+(P.z-ue[1])*ie)/Be)),ce=ue[0]+Oe*oe,Me=ue[1]+ie*oe,Je=Math.hypot(P.x-ce,P.z-Me);Je<X&&(X=Je,$=ce,re=Me)}if(!G&&X>.42||X<1e-5)return;let R=G?-1:1,L=(P.x-$)/X*R,Q=(P.z-re)/X*R;P.x=$+L*.43,P.z=re+Q*.43})},Te=(P,B,K=120)=>{let q=null,G=1e9;return pt(P,B,K,"r",X=>{if(!(X.ho||X.ha))for(let $=0;$<X.p.length-1;$++){let re=X.p[$],R=X.p[$+1],L=R[0]-re[0],Q=R[1]-re[1],ee=L*L+Q*Q;if(ee<100)continue;let ue=Math.max(.1,Math.min(.9,((P-re[0])*L+(B-re[1])*Q)/ee)),me=re[0]+L*ue,Oe=re[1]+Q*ue,ie=Math.hypot(P-me,B-Oe)-X.w*2;ie<G&&Re(me,Oe)&&(G=ie,q=[me,Oe,Math.atan2(-L,-Q)])}}),q||K>500?q:Te(P,B,600)},Bt=(P,B)=>!Re(P,B)||gt(P,B)&&!Vt(P,B),qe=rf.map(([P,B,K,q])=>{let[G,X]=Vs(K,q),$=Te(G,X);$&&([G,X]=$);let re=new Rt,R=Kt(512,160,(ee,ue,me)=>{ee.fillStyle="#fffaf0",ee.strokeStyle="#d9a441",ee.lineWidth=12,ee.beginPath(),ee.roundRect(8,8,ue-16,me-16,34),ee.fill(),ee.stroke(),ee.fillStyle="#2a2a30",ee.font='700 62px "Hiragino Sans","Yu Gothic",sans-serif',ee.textAlign="center",ee.fillText(B,ue/2,78,ue-60),ee.font='500 32px "Hiragino Sans","Yu Gothic",sans-serif',ee.fillStyle="#8a5a10",ee.fillText("\u3053\u3053\u304B\u3089 \u5165\u308C\u307E\u3059",ue/2,126)}),L=new Di(new xi({map:R,fog:!1,color:11579568}));L.scale.set(4.2,1.32,1),L.position.y=3.5;let Q=new Fe(new tt(1.5,1.5,14,32,1,!0).translate(0,7,0),new Yt({transparent:!0,depthWrite:!1,side:xt,blending:Jn,vertexShader:"varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);v=mix(1.,uv.y,smoothstep(6.,14.,length((modelViewMatrix*vec4(0.,1.,0.,1.)).xyz)));gl_Position=projectionMatrix*q;}",fragmentShader:"varying float v;void main(){gl_FragColor=vec4(vec3(1.2,.8,.3)*pow(1.-v,2.)*.55,1.);}"}));return re.add(L,Q),re.position.set(G,Rn(G,X)+.1,X),i.add(re),{id:P,na:B,x:G,z:X,g:re}}),je=null,I=[],se=Pm(i,{iti:Vs,takasa:Rn,michiHe:Te,aki:(P,B,K)=>Re(P,B)&&!gt(P,B)&&!pt(P,B,K,"t",q=>At(q.p,P,B)||q.p.some((G,X)=>{let $=q.p[(X+1)%q.p.length],re=$[0]-G[0],R=$[1]-G[1],L=Math.max(0,Math.min(1,((P-G[0])*re+(B-G[1])*R)/(re*re+R*R||1)));return Math.hypot(P-G[0]-re*L,B-G[1]-R*L)<K}))&&!pt(P,B,K+4,"r",q=>{for(let G=0;G<q.p.length-1;G++){let X=q.p[G],$=q.p[G+1],re=$[0]-X[0],R=$[1]-X[1],L=Math.max(0,Math.min(1,((P-X[0])*re+(B-X[1])*R)/(re*re+R*R||1)));if(Math.hypot(P-X[0]-re*L,B-X[1]-R*L)<hr[q.w]/2+K*.8)return!0}}),A:I});return{IR:qe,hashi:F,mizu:gt,A:I,akari:[],suji:0,cho:0,owari:-1e9,card:[],koshin:pe,naka:Re,D:Dt,iti:Vs,ashi:(P,B)=>{let K=F(P,B);return Math.max(-.85,Rn(P,B)+.09,K??-9)},seigen(P){Nt(P),Bt(P.x,P.z)&&!Bt(ke,we)&&(Bt(P.x,we)?Bt(ke,P.z)?(P.x=ke,P.z=we):P.x=ke:P.z=we),ke=P.x,we=P.z},cam(P,B){let K=Rn(P.x,P.z)+.45;P.y<K&&(P.y=K);let q=1;for(let G=1;G<=10;G++){let X=G/10,$=B.x+(P.x-B.x)*X,re=B.z+(P.z-B.z)*X;if(pt($,re,.25,"t",R=>At(R.p,$,re))){q=Math.max(.16,(G-1.2)/10);break}}q<1&&(P.x=B.x+(P.x-B.x)*q,P.z=B.z+(P.z-B.z)*q,P.y=B.y+(P.y-B.y)*q+.25*(1-q))},hajime(P){for(let B of qe)B.ok=0;ke=P.x,we=P.z,pe(P,1e9)},ugoku(P,B,K){lt+=P;for(let q of qe){let G=Math.hypot(K.x-q.x,K.z-q.z);G>9&&(q.ok=1),q.ok&&G<1.7&&!je&&(je=1,window.__modoru=[q.x,q.z],window.__iku(q.id))}Ve(K),se(K),te.value.copy(K),lt>.12&&(lt=0,pe(K))},michiHe:Te,na(P,B){let K=null,q=1e9,G=P/It+qn,X=B/It+Kn;for(let $ of Dt.h.lb){if($[3]!==210)continue;let re=Math.hypot($[1]-G,$[2]-X)*It;re<q&&(q=re,K=$)}return[K[0],q]}}}};var _o=.66,Da=.92,xo='"Hiragino Maru Gothic ProN","Hiragino Sans","Yu Gothic",sans-serif',ch=(i,e,t)=>{let n=new xn,s=-i/2,r=-e/2;return n.moveTo(s+t,r),n.lineTo(s+i-t,r),n.quadraticCurveTo(s+i,r,s+i,r+t),n.lineTo(s+i,r+e-t),n.quadraticCurveTo(s+i,r+e,s+i-t,r+e),n.lineTo(s+t,r+e),n.quadraticCurveTo(s,r+e,s,r+e-t),n.lineTo(s,r+t),n.quadraticCurveTo(s,r,s+t,r),n},km=(i,e,t)=>{let n=i.attributes.position,s=i.attributes.uv;for(let r=0;r<n.count;r++)s.setXY(r,n.getX(r)/e+.5,n.getY(r)/t+.5);return i},Vm=.575,Lm=.43,zm=.155,cw=()=>new it({color:14264383,metalness:.95,roughness:.28,emissive:2890244});function Gm(i,e,t,n,s){let r=new js,o=[],a=Kt(512,714,(x,S,O)=>{x.fillStyle="#1d6f78",x.fillRect(0,0,S,O),x.strokeStyle="#ffffff2e",x.lineWidth=3;for(let C=0;C<O+60;C+=34)for(let N=C/34%2*34;N<S+60;N+=68)for(let V of[34,23,12])x.beginPath(),x.arc(N,C,V,Math.PI,0),x.stroke();x.strokeStyle="#f0cf7a",x.lineWidth=8,x.strokeRect(26,26,S-52,O-52),x.fillStyle="#1d6f78",x.beginPath(),x.arc(S/2,O/2,118,0,7),x.fill(),x.stroke(),x.fillStyle="#fff",x.textAlign="center",x.textBaseline="middle",x.font=`800 42px ${xo}`,x.fillText("\u306B\u3057\u304A",S/2,O/2-28),x.fillText("\u3055\u3093\u307DGO",S/2,O/2+28)});n.forEach(([x,S,O,C,N,V,U,H],Z)=>{let he=new Rt,W=ch(_o,Da,.045),j=ch(Vm,Lm,.02),k=j.getPoints(6).map(Ae=>new ge(Ae.x,Ae.y+zm)).reverse();W.holes.push(new Rs(k));let Y=Kt(1024,1428,(Ae,Ve,dt)=>{let yt=Ae.createLinearGradient(0,0,Ve,dt);yt.addColorStop(0,"#fffdf3"),yt.addColorStop(1,"#f6e7c4"),Ae.fillStyle=yt,Ae.fillRect(0,0,Ve,dt),Ae.strokeStyle="#d9a441",Ae.lineWidth=7,Ae.strokeRect(34,34,Ve-68,dt-68),Ae.fillStyle="#2a2a30",Ae.textAlign="center",Ae.textBaseline="middle";let pe=112;do Ae.font=`800 ${pe}px ${xo}`,pe-=4;while(Ae.measureText(S).width>Ve-150);Ae.fillText(S,Ve/2,970),Ae.fillStyle="#d9a441",Ae.fillRect(Ve/2-70,1050,140,9),Ae.fillStyle="#4a4640",Ae.font=`600 58px ${xo}`,Ae.fillText(O,Ve/2,1140),Ae.fillStyle="#1d6f78",Ae.font=`700 46px ${xo}`;{let Ie=46;do Ae.font=`700 ${Ie}px ${xo}`,Ie-=2;while(Ae.measureText(U).width>Ve-130)}Ae.fillText(U,Ve/2,1250),Ae.fillStyle="#7a7468",Ae.font=`500 30px ${xo}`,Ae.fillText("\u7D75\u306E \u3082\u3068\u306E \u5199\u771F\u3000"+H,Ve/2,1336)}),fe=new $s({map:Y,roughness:.62,clearcoat:.3,clearcoatRoughness:.35,emissive:16777215,emissiveMap:Y,emissiveIntensity:.12});fe.onBeforeCompile=Ae=>{Ae.uniforms.uT=Gt.t,Ae.vertexShader=Ae.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position;`),Ae.fragmentShader=Ae.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;uniform float uT;`).replace("#include <opaque_fragment>",`{float a=dot(normal,normalize(vViewPosition))*7.+vL.x*5.+vL.y*4.;vec3 r=.5+.5*cos(a*2.+vec3(0.,2.1,4.2));float b=smoothstep(.10,0.,abs(fract(vL.x*.6+vL.y*.35-uT*.16)-.5));outgoingLight+=r*.09+vec3(1.,.95,.8)*b*.16;}
#include <opaque_fragment>`)};let de=new Fe(km(new Is(W,8),_o,Da),fe);de.position.z=.0325;let Se=r.load(x);Se.colorSpace=un,Se.anisotropy=8;let te=new Fe(new Ot(Vm*1.09,Lm*1.09),new it({map:Se,roughness:.7,emissive:16777215,emissiveMap:Se,emissiveIntensity:.42}));te.position.set(0,zm,-.012);let ve=ch(_o,Da,.045);ve.holes.push(new Rs(k));let Ee=new Fe(new Un(ve,{depth:.046,bevelEnabled:!0,bevelSize:.006,bevelThickness:.004,bevelSegments:2,curveSegments:8}).translate(0,0,-.024),cw()),Xe=new Fe(km(new Is(ch(_o,Da,.045),8),_o,Da).rotateY(Math.PI),new it({map:a,roughness:.4,emissive:16777215,emissiveMap:a,emissiveIntensity:.2}));Xe.position.z=-.0335;let Pe=Xe.geometry.attributes.uv;for(let Ae=0;Ae<Pe.count;Ae++)Pe.setX(Ae,1-Pe.getX(Ae)*1);let Ye=Xe.geometry.attributes.position;for(let Ae=0;Ae<Ye.count;Ae++)Pe.setX(Ae,.5-Ye.getX(Ae)/_o);for(let Ae of[de,te,Ee,Xe])Ae.castShadow=Ae!==te,Ae.receiveShadow=!0,he.add(Ae);o.push({g:he,na:S,hi:O,p:new D(...C),span:N,mk:V,n:Z,got:s.has(x),src:x,mini:null})});let l=new Yt({transparent:!0,depthWrite:!1,side:xt,blending:Jn,uniforms:{uT:Gt.t},vertexShader:"varying vec2 u;varying float vd;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);vd=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 u;varying float vd;uniform float uT;void main(){float a=smoothstep(1.6,5.5,vd)*pow(max(0.,1.-u.y),1.6)*(.55+.45*sin(u.x*44.+uT*1.4)*sin(u.x*19.-uT));gl_FragColor=vec4(vec3(1.,.68,.26)*a*.5,1.);}"}),h=new Yt({transparent:!0,depthWrite:!1,blending:Jn,uniforms:{uT:Gt.t},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uT;void main(){float r=length(u),q=fract(uT*.5);float a=smoothstep(.06,0.,abs(r-.55))*.8+smoothstep(.09,0.,abs(r-q))*(1.-q)*.7+smoothstep(.55,0.,r)*.35;gl_FragColor=vec4(vec3(1.4,.85,.3)*a,1.);}"});for(let x of o){let S=new Rt;S.add(x.g);let O=new Fe(new tt(.36,.42,2.3,32,1,!0),l);O.position.y=1.05-x.p.y+.1;let C=new Fe(new Ot(1.7,1.7).rotateX(-Math.PI/2),h);C.position.y=-x.p.y+.1,S.add(O,C),S.position.copy(x.p),S.visible=!x.got,x.h=S,e.add(S)}let d=new Es;d.environment=t,d.environmentIntensity=.7;let g=new Rt;d.add(g);let c=new Us(new Ce(1,.86,.68),2.7);c.position.set(-1.3,2.1,1.6),c.target.position.set(0,0,-2.4),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-1,right:1,top:1,bottom:-1,near:.5,far:7}),c.shadow.bias=-8e-4,c.shadow.normalBias=.004;let u=new Us(new Ce(.45,.55,1),2.2);u.position.set(2,1,-4.4),u.target.position.set(0,0,-2.4),g.add(c,c.target,u,u.target),d.add(new er(11187455,6965816,.75));let f=new Fe(new Ot(40,40),new on({color:328719,transparent:!0,opacity:0,depthWrite:!1}));f.position.z=-9,g.add(f);let m=new Rt;g.add(m);let p=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x)),_=x=>x<=0?0:x>=1?1:1-Math.exp(-5.5*x)*Math.cos(x*9.5)*(1-x*.2),y=null,M=0,w=new D,T=null,v=(x,S,O)=>{if(y=x,M=0,x.got=!0,s.add(x.src),O?(x.g.getWorldPosition(w),S.worldToLocal(w)):w.set(0,-1.6,-2.6),x.h.visible=!1,m.clear(),m.add(x.g),x.g.position.set(0,0,0),x.g.rotation.set(0,0,0),x.g.scale.setScalar(1),!x.mini){$l.v=!0;let C=new Rt;x.mk(C),$l.v=!1;let N=new Rt;N.add(C),C.scale.setScalar(.62/x.span),x.mini=N}m.add(x.mini),x.mini.visible=!1};return{list:o,S2:d,te:g,get now(){return y},get t(){return M},open:v,tojiru(){y&&M>1&&M<9&&(M=Math.max(M,9))},step(x,S,O,C,N){for(let de of o)de.got||(de.g.position.y=Math.sin(S*1.6+de.n)*.07,de.g.rotation.y=S*1.15+de.n,de.g.rotation.z=Math.sin(S*.9+de.n)*.07,!y&&!N&&Math.hypot(O.x-de.p.x,O.z-de.p.z)<.85&&(T=de,v(de,C,!0)));if(!y)return;M+=x;let V=y,U=innerWidth>innerHeight,H=U?-2.1:-2.7;g.position.copy(C.position),g.quaternion.copy(C.quaternion);let Z=p(M/.95),he=p((M-2.5)/.9),W=p((M-9)/.6),j=0,k=U?.03:.1;m.position.set(w.x*(1-Z)+j+W*(U?1.5:.75),w.y*(1-Z)+k*Z-he*.27+W*(U?.95:1.5),w.z*(1-Z)+H*Z),m.scale.setScalar((1-W*.92)*(1+he*.02)),V.g.rotation.set(-1.18*he,(1-Z)*-9.4+Math.sin(M*1.5)*.22*Z*(1-he),0);let Y=V.mini,fe=(M-2.9)/1.3;if(Y.visible=fe>0,fe>0){let de=_(fe);Y.scale.set(de,Math.max(.001,_(fe-.06)),de),Y.position.set(0,.04,.02),Y.rotation.set(.37,0,0),Y.children[0].rotation.y=Math.sin((M-2.9)*.55)*.62+(1-Math.min(1,fe))*1.6,Y.children[0].position.y=0}f.material.opacity=.62*Z*(1-W),M>9.6&&(m.clear(),y=null)}}}var Ni={machi:Fm,hazu:Gp,shiro:qp,cha:sm,shima:fm,taki:Im,chochin:wm},lw=new Set,lh=null;function hw(i){let e=new AbortController,t={signal:e.signal};window.__ok=0;let n=Ni[i].ten;Ap(n);let s=Cp;document.getElementById("na").firstChild.textContent=Ni[i].na,document.querySelector("#na small").textContent=Ni[i].hi+"\uFF08\u898B\u672C\uFF09";let r=new URLSearchParams(location.search),o=/iPhone|iPad|Android/i.test(navigator.userAgent)||navigator.maxTouchPoints>1,a=r.get("q")?r.get("q")==="1":o,l=new Xl({antialias:!1,powerPreference:"high-performance"});l.toneMapping=vi,l.outputColorSpace=qs,l.shadowMap.enabled=!0,l.shadowMap.type=nr,document.body.prepend(l.domElement),l.domElement.id="e";let h=Math.min(devicePixelRatio||1,a?1.35:1.6);Tp();let d=new Es;d.fog=new Fo(2236996,.02);let g=new zn(52,1,n.near??.1,n.far??260),c=!!Ni[i].machi,u=0,f=new Fe(new mn(200,40,24),new Yt({side:Nn,depthWrite:!1,fog:!1,uniforms:{uN:Gt.noi,uT:Gt.t},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform sampler2D uN;uniform float uT;${Zl}
void main(){vec3 v=normalize(d);float s=max(dot(v,vec3(${wi.x},${wi.y},${wi.z})),0.),h=max(v.y,0.);vec3 c=mix(${s(n.s0)},${s(n.s1)},smoothstep(0.,.6,h));c=mix(c,${s(n.s2)},pow(s,3.)*.66);vec2 q=v.xz/(h+.22);float n=texture2D(uN,q*.13+uT*.0012).a*.6+texture2D(uN,q*.31-uT*.002).r*.4;float k=smoothstep(.5,.78,n)*smoothstep(.02,.25,h);c=mix(c,mix(${s(n.m0)},${s(n.m1)},pow(s,2.)),k*.7);c+=vec3(3.,1.7,.8)*pow(s,60.)*.35+vec3(7.,4.6,2.6)*smoothstep(.9988,.9996,s);c=mix(kiriIro(v),c,smoothstep(-.02,.22,v.y));gl_FragColor=vec4(c,1.);}`})),m=new eo(l),p=new Es;p.add(f),d.environment=m.fromScene(p,.03,.1,300).texture,d.environmentIntensity=n.env,n.sky&&f.scale.setScalar(n.sky/200),d.add(f);let _=new Us(new Ce(...n.sc),n.si);_.castShadow=!0;let y=a?1536:2560;_.shadow.mapSize.set(y,y),Object.assign(_.shadow.camera,c?{left:-n.kage,right:n.kage,top:n.kage,bottom:-n.kage,near:1,far:260}:{left:-19,right:19,top:20,bottom:-19,near:1,far:95}),_.shadow.bias=-6e-4,_.shadow.normalBias=c?.09:.035,_.shadow.radius=2.4,d.add(_,_.target),d.add(new er(new Ce(...n.h0),new Ce(...n.h1),n.hi));let M=Ni[i].tsukuru(d,a),w=M.A,T=M.TO??[],v=-78,x=Kt(128,128,(J,_e)=>{let xe=J.createRadialGradient(64,64,0,64,64,64);xe.addColorStop(0,"rgba(255,255,255,1)"),xe.addColorStop(.35,"rgba(255,255,255,.45)"),xe.addColorStop(1,"rgba(255,255,255,0)"),J.fillStyle=xe,J.fillRect(0,0,_e,_e)}),S=[];for(let J=0;J<(a?16:26);J++){let _e=new Di(new xi({map:x,color:new Ce(...n.moya),transparent:!0,opacity:E(.07,.16)*n.mo,depthWrite:!1,fog:!1,blending:Jn}));_e.scale.set(E(9,17),E(2.2,4.4),1),_e.position.set(E(-11,11),E(.4,1.7),-6-J*(a?4.4:2.8)),_e.userData=[_e.position.x,E(.03,.09),st()*6],d.add(_e),S.push(_e)}let O=[];{let J="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";for(let _e=0;_e<(M.suji?a?14:22:0);_e++){let xe=E(.5,1.9),be=17,ze=new Ot(xe,be),Ze=new Fe(ze,new Yt({transparent:!0,depthWrite:!1,blending:Jn,side:xt,uniforms:{uT:Gt.t,s:{value:st()*20},k:{value:E(.1,.24)}},vertexShader:J,fragmentShader:"varying vec2 u;uniform float uT,s,k;const vec3 SI="+s(n.suji)+";void main(){float e=sin(u.x*3.1416);float q=.65+.35*sin(u.x*19.+s+uT*.3)*sin(u.x*7.-uT*.2+s);gl_FragColor=vec4(SI*e*e*q*k*smoothstep(0.,.35,u.y)*smoothstep(1.,.55,u.y)*(.8+.2*sin(uT*.5+s)),1.);}"})),De=E(-5,3.5),bt=6-_e*(a?4.9:3.1)+E(-1,1);Ze.position.set(De,-.4,bt).addScaledVector(wi,be*.46),Ze.userData=1,d.add(Ze),O.push(Ze)}}let C=a?170:300,N=new Float32Array(C*3),V=new Float32Array(C);for(let J=0;J<C;J++)N.set([E(-9,9),E(.2,5),E(12,v-6)],J*3),V[J]=st()*30;let U=new wt;U.setAttribute("position",new sn(N,3)),U.setAttribute("s",new sn(V,1));let H=new As(U,new Yt({transparent:!0,depthWrite:!1,blending:Jn,uniforms:{uT:Gt.t,px:{value:1}},vertexShader:"attribute float s;uniform float uT,px;varying float a;void main(){vec3 p=position+vec3(sin(uT*.35+s),sin(uT*.5+s*2.)*.5,cos(uT*.3+s*1.7))*.7;vec4 q=modelViewMatrix*vec4(p,1.);a=max(0.,.45+.55*sin(uT*1.3+s*4.))*smoothstep(60.,8.,-q.z);gl_PointSize=px*(mod(s,1.)<.2?34.:15.)/max(1.,-q.z);gl_Position=projectionMatrix*q;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(2.6,1.7,.7)*pow(max(0.,1.-d),2.)*a,1.);}"}));if(H.frustumCulled=!1,!c)d.add(H);else for(let J of S)d.remove(J);let Z=(J,_e,xe)=>{let be=new Float32Array(J*3),ze=new Float32Array(J),Ze=new Float32Array(J),De=new wt;De.setAttribute("position",new sn(be,3)),De.setAttribute("a",new sn(ze,1)),De.setAttribute("z",new sn(Ze,1));let bt=new As(De,new Yt({transparent:!0,depthWrite:!1,blending:xe.add?Jn:Ns,uniforms:{c:{value:xe.c},px:H.material.uniforms.px,t:{value:_e}},vertexShader:"attribute float a,z;uniform float px;varying float v;void main(){v=a;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=px*z*100./max(.6,-q.z);gl_Position=projectionMatrix*q;}",fragmentShader:"varying float v;uniform vec3 c;uniform sampler2D t;void main(){gl_FragColor=vec4(c,texture2D(t,gl_PointCoord).a*v);}"}));bt.frustumCulled=!1,d.add(bt);let Wt=[],Et=0;return{de(ht,Ft,_t,Qt,dn,In,ti,Bi){let vt=Et++%J;Wt[vt]={x:ht,y:Ft,z:_t,vx:Qt,vy:dn,vz:In,s:ti,l:Bi,t:0}},step(ht){for(let Ft=0;Ft<J;Ft++){let _t=Wt[Ft];if(!_t){ze[Ft]=0;continue}if(_t.t+=ht,_t.t>_t.l){Wt[Ft]=null,ze[Ft]=0;continue}_t.vy+=(xe.g||0)*ht;let Qt=Math.exp(-ht*(xe.d||0));_t.vx*=Qt,_t.vy*=Qt,_t.vz*=Qt,_t.x+=_t.vx*ht,_t.y+=_t.vy*ht,_t.z+=_t.vz*ht,be.set([_t.x,_t.y,_t.z],Ft*3);let dn=_t.t/_t.l;ze[Ft]=(xe.al||1)*Math.sin(Math.min(1,dn*4)*1.57)*(1-dn),Ze[Ft]=_t.s*(1+dn*(xe.gr||0))}for(let Ft of["position","a","z"])De.attributes[Ft].needsUpdate=!0}}},he=Z(48,x,{c:new Ce(.42,.34,.3),al:.34,g:.1,d:2.6,gr:2.2}),W=Z(160,x,{c:new Ce(3.4,1.7,.5),add:1,g:.25,d:.5}),j=a?90:170,k=new Ot(...n.hg??[.012,.17]),Y=new an(k,new it({color:n.ha,side:xt,roughness:.8,emissive:2759176}),j),fe=[];for(let J=0;J<j;J++)fe.push([E(-7,7),E(0,8),E(-14,10),st()*6,E(.35,.75)]);Y.frustumCulled=!1,c||d.add(Y);let de=[];{let J=new xn;J.moveTo(0,0),J.bezierCurveTo(.02,.1,.14,.15,.15,.06),J.bezierCurveTo(.15,0,.08,-.01,.05,-.01),J.bezierCurveTo(.12,-.03,.11,-.12,.06,-.1),J.bezierCurveTo(.02,-.09,0,-.04,0,0);let _e=new Is(J,6).rotateX(-Math.PI/2);for(let xe=0;xe<(M.cho??0);xe++){let be=new Rt,ze=new it({color:xe%3?16184292:16045940,side:xt,roughness:.7,emissive:xe%3?4868696:4864528}),Ze=new Fe(_e,ze),De=new Fe(_e,ze);De.scale.x=-1,be.add(Ze,De),d.add(be),de.push({o:be,l:Ze,r:De,x:(xe%2?-1:1)*E(2.4,4.2),z:4-xe*8+E(-2,2),s:st()*9})}}let Se=new ct,te=new Zt,ve=new vn,Ee=new D,Xe=new D(1,1,1);function Pe(J,_e){for(let xe=0;xe<j;xe++){let be=fe[xe];be[1]-=be[4]*J,be[0]+=Math.sin(_e*.9+be[3])*J*.5+J*.12,be[1]<.03&&(be[1]=E(6,9),be[0]=E(-7,7),be[2]=E(-14,10));let ze=((be[2]+_e*0-F.z)%24+36)%24-16+F.z;Se.compose(Ee.set(be[0],be[1],ze),te.setFromEuler(ve.set(_e*1.7+be[3],_e*2.3*be[4]+be[3],be[3])),Xe),Y.setMatrixAt(xe,Se)}Y.instanceMatrix.needsUpdate=!0;for(let xe of de){let be=_e*.45+xe.s;xe.o.position.set(xe.x+Math.sin(be)*1.1+Math.sin(be*2.3)*.4,.75+Math.sin(be*1.7)*.28+Math.sin(_e*9+xe.s)*.03,xe.z+Math.cos(be*.8)*1.5),xe.o.rotation.y=Math.atan2(Math.cos(be)*1.1+Math.cos(be*2.3)*.92,-Math.sin(be*.8)*1.2)+Math.PI;let ze=Math.sin(_e*15+xe.s)*.95+.25;xe.l.rotation.z=ze,xe.r.rotation.z=-ze}he.step(J),W.step(J),T.forEach((xe,be)=>{let ze=Math.hypot(F.x-xe[0],F.z-xe[1]);if(!xe.on&&ze<(be<2?15:9)&&!Ae){xe.on=1e-4;for(let Ze=0;Ze<34;Ze++)W.de(xe[0]+E(-.2,.2),xe.y+E(-.1,.2),xe[1]+E(-.2,.2),E(-.7,.7),E(.2,1.5),E(-.7,.7),E(.03,.09),E(1.2,3))}if(xe.on){xe.on=Math.min(1,xe.on+J*.9);let Ze=xe.on,De=Ze*Ze*(3-2*Ze)+Math.sin(Ze*3.14)*.7;xe.hi.color.setRGB(.12+2.2*De,.07+1.02*De,.04+.33*De),xe.k=De,st()<J*1.1&&W.de(xe[0]+E(-.15,.15),xe.y+.1,xe[1]+E(-.15,.15),E(-.12,.12),E(.2,.5),E(-.12,.12),E(.02,.045),E(1.5,3))}})}let Ye=0,Ae=0,Ve=0,dt=1,yt=new Rt,pe=new Rt;yt.add(pe),d.add(yt);{let J=new mn(1,72,56),_e=J.attributes.position,xe=J.attributes.uv;for(let De=0;De<_e.count;De++){let bt=_e.getX(De),Wt=_e.getY(De),Et=_e.getZ(De),ht=(Wt+1)/2,Ft=1-.17*Math.pow(ht,2.2)-.05*Math.pow(1-ht,3),_t=bt*.385*Ft,Qt=Wt*.54,dn=Et*.33*Ft,In=Math.hypot(bt+.6,Wt-.8),ti=.12*Math.exp(-In*In/.05);_t+=ti*.75,Qt-=ti*.95,_e.setXYZ(De,_t,Qt,dn),xe.setXY(De,Et>.05?.5+_t/.9:.01,.5+Qt/1.2)}J.computeVertexNormals();let be=Kt(1024,1024,(De,bt)=>{let Wt=De.createLinearGradient(0,0,0,bt);Wt.addColorStop(0,"#fffdf6"),Wt.addColorStop(1,"#f3ead6"),De.fillStyle=Wt,De.fillRect(0,0,bt,bt);let Et=Ft=>bt*(.5+Ft/.9),ht=Ft=>bt*(.5-Ft/1.2);De.lineCap="round",De.strokeStyle="#33241c",De.lineWidth=19;for(let Ft of[-1,1]){De.beginPath(),De.ellipse(Et(Ft*.135),ht(.045),bt*.052,bt*.05,0,Math.PI*1.08,Math.PI*1.92),De.stroke();let _t=De.createRadialGradient(Et(Ft*.225),ht(-.06),2,Et(Ft*.225),ht(-.06),58);_t.addColorStop(0,"rgba(255,120,130,.75)"),_t.addColorStop(1,"rgba(255,120,130,0)"),De.fillStyle=_t,De.fillRect(0,0,bt,bt)}De.fillStyle="#8e2a2a",De.beginPath(),De.moveTo(Et(-.075),ht(-.055)),De.quadraticCurveTo(Et(0),ht(-.07),Et(.075),ht(-.055)),De.bezierCurveTo(Et(.07),ht(-.185),Et(-.07),ht(-.185),Et(-.075),ht(-.055)),De.fill(),De.fillStyle="#f0838a",De.beginPath(),De.ellipse(Et(0),ht(-.135),bt*.038,bt*.018,0,0,7),De.fill()}),ze=new $s({map:be,color:12894396,roughness:.34,clearcoat:.55,clearcoatRoughness:.3,sheen:.6,sheenColor:new Ce(1,.86,.7),sheenRoughness:.5,emissive:new Ce(.085,.066,.066)});ze.onBeforeCompile=De=>{De.fragmentShader=De.fragmentShader.replace("#include <opaque_fragment>",`{float f=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),2.6);outgoingLight+=vec3(1.,.72,.5)*f*.30;}
#include <opaque_fragment>`)};let Ze=new Fe(J,ze);Ze.position.y=.54,Ze.castShadow=!0,Ze.receiveShadow=!0,pe.add(Ze)}let Ie=new Fe(new Ot(1.25,1).rotateX(-Math.PI/2),new on({map:x,color:0,alphaMap:x,transparent:!0,opacity:.75,depthWrite:!1,fog:!1}));Ie.position.y=.012,yt.add(Ie);let Re=new _n(4,4,{type:bn,samples:a?2:4}),ke=new Kl(l,Re);ke.addPass(new pa(d,g));let we=Gm(l,d,d.environment,M.card,lw),lt=new pa(we.S2,g);lt.clear=!1,lt.clearDepth=!0,lt.enabled=!1,ke.addPass(lt);let Qe=new oo(new ge(4,4),.3,.7,1.25);ke.addPass(Qe);let Mt=new ro({uniforms:{tDiffuse:{value:null},sp:{value:new D},uT:Gt.t,as:{value:1},fade:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform vec3 sp;uniform float uT,as,fade;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture2D(tDiffuse,u).rgb;if(sp.z>0.){vec2 d=(sp.xy-u)/${a?"14":"22"}.;vec2 q=u+d*hs(gl_FragCoord.xy+fract(uT));float w=1.;vec3 g=vec3(0.);for(int i=0;i<${a?"14":"22"};i++){vec3 s=texture2D(tDiffuse,clamp(q,0.,1.)).rgb;float l=dot(s,vec3(.3,.5,.2));g+=min(s,vec3(3.))*smoothstep(.9,2.6,l)*w;w*=.94;q+=d;}c+=.42*(1.-exp(-g*vec3(1.,.70,.46)*.045))*sp.z;}
c*=${(n.ex??1.12).toFixed(3)};c=mix(c,c*vec3(${c?"1.02,.99,.98":".90,.96,1.12"}),smoothstep(.35,0.,dot(c,vec3(.33))));c=aces(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.14);c=pow(max(c,0.),vec3(1./2.2));vec2 e=(u-.5)*vec2(min(as,1.),min(1./as,1.));c*=1.-dot(e,e)*.95;c+=(hs(gl_FragCoord.xy+fract(uT)*9.)-.5)*.012;gl_FragColor=vec4(c*fade,1.);}`});ke.addPass(Mt);function pt(){let J=innerWidth,_e=innerHeight;g.aspect=J/_e,g.fov=J<_e?62:50,g.updateProjectionMatrix(),l.setPixelRatio(h),l.setSize(J,_e),ke.setPixelRatio(h),ke.setSize(J,_e),Qe.setSize(J*h/2,_e*h/2),Mt.uniforms.as.value=J/_e,H.material.uniforms.px.value=h*(_e/700)*2.2}addEventListener("resize",pt,t),pt();let At=Ni[i].hajimari?.(r)??[0,11],F=new D(+(r.get("x")??At[0]),0,+(r.get("z")??At[1])),Vt=new ge,gt=Math.PI,Nt=+(r.get("y")??At[2]??0),Te=.17,Bt=Nt,qe={},je={id:null,x:0,y:0,dx:0,dy:0},I={id:null},A=!1;addEventListener("keydown",J=>{qe[J.code]=1,A=!0,(J.code.startsWith("Arrow")||J.code==="Space")&&J.preventDefault()},t),addEventListener("keyup",J=>{qe[J.code]=0},t),addEventListener("blur",()=>{for(let J in qe)qe[J]=0},t);let se=l.domElement,P=document.getElementById("wa"),B=document.getElementById("ko");se.addEventListener("pointerdown",J=>{if(A=!0,document.body.classList.remove("er"),we.now){we.tojiru();return}try{se.setPointerCapture(J.pointerId)}catch{}je.id===null&&J.pointerType!=="mouse"&&J.clientX<innerWidth*.6?(Object.assign(je,{id:J.pointerId,x:J.clientX,y:J.clientY,dx:0,dy:0}),P.style.left=J.clientX+"px",P.style.top=J.clientY+"px"):I.id===null&&Object.assign(I,{id:J.pointerId,x:J.clientX,y:J.clientY})}),se.addEventListener("pointermove",J=>{if(J.pointerId===je.id){let _e=(J.clientX-je.x)/52,xe=(J.clientY-je.y)/52,be=Math.hypot(_e,xe);be>1&&(_e/=be,xe/=be),je.dx=_e,je.dy=xe,B.style.transform=`translate(${_e*30}px,${xe*30}px)`}else J.pointerId===I.id&&(Nt-=(J.clientX-I.x)*.0052,Te=Math.max(-.06,Math.min(.75,Te+(J.clientY-I.y)*.003)),I.x=J.clientX,I.y=J.clientY)});let K=J=>{J.pointerId===je.id&&(je.id=null,je.dx=je.dy=0,B.style.transform="",P.style.left=P.style.top=""),J.pointerId===I.id&&(I.id=null)};se.addEventListener("pointerup",K),se.addEventListener("pointercancel",K),se.addEventListener("contextmenu",J=>J.preventDefault());let q=document.getElementById("su");function G(){let J=we.list.filter(_e=>_e.got).length;q.textContent="\u30AB\u30FC\u30C9 "+J+" / "+we.list.length,q.hidden=!J}G();let X=0;q.addEventListener("click",()=>{let J=we.list.filter(_e=>_e.got);J.length&&!we.now&&we.open(J[X++%J.length],g,!1)},t);let $=r.has("demo"),re=0,R=0,L=0,Q=0,ee=0,ue=0,me=new D,Oe=new D,ie=new D,Be=0,oe=J=>4.6+Math.min(1,Math.max(0,(J-1.2)/1.6))*5.4+Math.min(1,Math.max(0,(J-4)/3))*14;function ce(J,_e){Ae&&(A=A&&1);let xe=je.dx+(qe.ArrowRight||qe.KeyD?1:0)-(qe.ArrowLeft||qe.KeyA?1:0),be=je.dy+(qe.ArrowDown||qe.KeyS?1:0)-(qe.ArrowUp||qe.KeyW?1:0);we.now?xe=be=0:$&&(be=F.z>M.owari?-.8:0);let ze=Math.hypot(xe,be);ze>1&&(xe/=ze,be/=ze,ze=1);let Ze=Math.cos(Nt),De=Math.sin(Nt),bt=xe*Ze+be*De,Wt=-xe*De+be*Ze,Et=c?oe(ze>.5?Be+=J:Be=0):4.6;Vt.x+=(bt*Et-Vt.x)*Math.min(1,J*9),Vt.y+=(Wt*Et-Vt.y)*Math.min(1,J*9),F.x+=Vt.x*J,F.z+=Vt.y*J;for(let[vt,Ct,b]of w){let z=F.x-vt,le=F.z-Ct,ne=Math.hypot(z,le),ae=b+.36;ne<ae&&ne>1e-4&&(F.x=vt+z/ne*ae,F.z=Ct+le/ne*ae)}M.seigen(F);let ht=Vt.length();if(ht>.25){let vt=Math.atan2(Vt.x,Vt.y)-gt;vt=Math.atan2(Math.sin(vt),Math.cos(vt)),gt+=vt*Math.min(1,J*10),!I.id&&Math.abs(xe)>.1&&be<.5&&(Nt-=xe*J*.75)}re+=J*(ht>.25?10.5:2.2);let Ft=ht>.25?Math.abs(Math.sin(re))*.17*Math.min(1,ht/3):0,_t=ht>.25?1+.07*Math.sin(re*2-1.2)*Math.min(1,ht/3):1+.018*Math.sin(re);{let vt=M.ashi(F.x,F.z);u=c&&!_e?Math.max(vt-.04,u+(vt-u)*Math.min(1,J*16)):vt}if(yt.position.set(F.x,u,F.z),yt.rotation.y=gt,pe.position.y=Ft,pe.scale.set(1/Math.sqrt(_t),_t,1/Math.sqrt(_t)),pe.rotation.set(ht*.028,0,Math.sin(re)*.07*Math.min(1,ht/3)),Ye){Ye+=J/1.1;let vt=Ye;if(vt>1)Ye=0;else{pe.position.y+=Math.sin(vt*Math.PI)*.75,pe.rotation.y=vt*vt*(3-2*vt)*6.283;let Ct=1+.16*Math.sin(vt*12.6)*(1-vt);pe.scale.set(1/Math.sqrt(Ct),Ct,1/Math.sqrt(Ct))}}Ie.material.opacity=.75-Ft*1.6;let Qt=Nt-Bt;if(Bt+=Qt*(_e?1:Math.min(1,J*7)),ht>.6&&Math.floor(re/Math.PI)!==Math.floor((re-J*10.5)/Math.PI))for(let vt=0;vt<4;vt++)he.de(F.x+E(-.2,.2),u+.12,F.z+E(-.2,.2),E(-.7,.7)-Vt.x*.1,E(.1,.5),E(-.7,.7)-Vt.y*.1,E(.1,.2),E(.4,.8));let dn=M.mae?M.mae(F):!1;if(dn||(dt=1),dn&&ht<.3&&dt&&!Ve&&(Ve=.001,dt=0),Ve){Ve+=J/3.2;let vt=Math.PI-gt;vt=Math.atan2(Math.sin(vt),Math.cos(vt)),gt+=vt*Math.min(1,J*6);let Ct=b=>b<0||b>1?0:Math.pow(Math.sin(b*Math.PI),.7);if(pe.rotation.x=.62*(Ct((Ve-.08)/.36)+Ct((Ve-.52)/.4)),Ve>1||ht>.6)Ve=0;else if(Ve>.9&&!ce.k){ce.k=1;for(let b=0;b<60;b++)W.de(F.x+E(-1.6,1.6),E(.1,.6),F.z+E(-1.6,1.2),E(-.15,.15),E(.5,1.7),E(-.15,.15),E(.03,.08),E(2,4.5))}}else ce.k=0;let In=innerWidth<innerHeight?4.5:4.1;if(ie.set(F.x+Math.sin(Bt)*Math.cos(Te)*In,yt.position.y-.05+Math.max(.35,.95+Math.sin(Te)*In),F.z+Math.cos(Bt)*Math.cos(Te)*In),Oe.lerp(ie,_e?1:1-Math.exp(-J*9)),ie.set(F.x-Math.sin(Bt)*1.2,yt.position.y+1.07,F.z-Math.cos(Bt)*1.2),me.lerp(ie,_e?1:1-Math.exp(-J*11)),g.position.copy(Oe),M.cam&&M.cam(g.position,me),g.lookAt(me),Ae){Ae+=J/7.5;let vt=Ae,Ct=b=>(b=Math.max(0,Math.min(1,b)),b*b*b*(b*(b*6-15)+10));if(A||vt>=1)A&&Oe.copy(g.position),Ae=0,document.body.classList.remove("hj");else{let b=Ct((vt-.42)/.58),z=Ct(vt/.46),le=Math.PI*(1-b)*.86,ne=1.9+(In-1.9)*b+(1-z)*7,ae=(1-z)*4.6+.62+(ie.y*0+.95+Math.sin(Te)*In-.62)*b;g.position.set(F.x+Math.sin(le)*ne+(1-z)*1.2,ae,F.z+Math.cos(le)*ne),Ee.set(F.x-(1-b)*0,.62+.5*b+(1-z)*1.6,F.z-1.2*b),g.lookAt(Ee),Oe.copy(g.position),me.copy(Ee)}}if(M.haba){let vt=M.haba(g.position.z);if(vt){let Ct=Math.max(vt[0],Math.min(vt[1],g.position.x));Ct!==g.position.x&&(g.position.x=Ct,g.lookAt(me))}}let ti=Math.round(F.x*.5/1)*1,Bi=Math.round((F.z-9)/1)*1;if(c){let vt=n.kage,Ct=2*vt/y*8,b=Math.round((F.x-Math.sin(Bt)*vt*.55)/Ct)*Ct,z=Math.round((F.z-Math.cos(Bt)*vt*.55)/Ct)*Ct,le=Math.round(u);_.target.position.set(b,le,z),_.position.set(b,le,z).addScaledVector(wi,130)}else _.target.position.set(ti,0,Bi),_.position.set(ti,0,Bi).addScaledVector(wi,46)}let Me=new D;function Je(J){Gt.t.value+=J;let _e=Gt.t.value;Pe(J,_e),M.ugoku?.(J,_e,F),g.updateMatrixWorld();{let be=we.now;if(we.step(J,_e,F,g,Ae>0),we.now&&!be){Ye=.001;for(let ze=0;ze<50;ze++)W.de(F.x+E(-.5,.5),E(.4,1.4),F.z+E(-.5,.5),E(-1.4,1.4),E(.3,2.4),E(-1.4,1.4),E(.03,.1),E(1,2.6))}!we.now&&be&&G(),lt.enabled=!!we.now,document.body.classList.toggle("mi",!!we.now)}for(let be of S)be.position.x=be.userData[0]+Math.sin(_e*be.userData[1]+be.userData[2])*3;(M.akari??[]).forEach((be,ze)=>be.l.intensity=be.b*(be.to?be.to.k||0:1)*(1+.09*Math.sin(_e*7+ze*2)+.05*Math.sin(_e*17+ze))),f.position.copy(g.position);for(let be of O){let ze=wi,Ze=Me.copy(g.position).sub(be.position);Ze.addScaledVector(ze,-Ze.dot(ze)).normalize();let De=ie.crossVectors(ze,Ze);be.matrixAutoUpdate=!1,be.matrix.makeBasis(De,ze,Ze).setPosition(be.position),be.matrixWorldNeedsUpdate=!0}g.updateMatrixWorld(),g.getWorldDirection(Me);let xe=Math.max(0,Me.dot(wi));Me.copy(g.position).addScaledVector(wi,100).project(g),Mt.uniforms.sp.value.set(Me.x*.5+.5,Me.y*.5+.5,Math.min(1,Math.max(0,xe*2.2-.6))),ke.render(J)}if(M.michiHe&&!r.has("fix")){let J=M.michiHe(F.x,F.z);J&&(F.x=J[0],F.z=J[1],Nt=Bt=J[2])}M.hajime?.(F),!c&&!r.has("z")&&!r.has("fix")&&(Ae=1e-4,document.body.classList.add("hj")),ce(0,!0);let et=0;l.setAnimationLoop(J=>{let _e=Math.min(.05,et?(J-et)/1e3:.016),xe=J-et;if(et=J,ce(_e),Mt.uniforms.fade.value=Math.min(1,Mt.uniforms.fade.value+_e*1.4),Je(_e),Q++,ee+=xe,ee>1500&&Q>3){let be=Q*1e3/ee;window.__fps=be,Q=ee=0,be<40&&h>.8&&Gt.t.value>3&&!r.has("fix")?++ue>1&&(h=Math.max(.8,h*.86),ue=0,pt()):ue=0}window.__ok||(window.__ok=1,document.getElementById("yo").hidden=!0)}),window.__m={K:we,cardAt(J,_e){let xe=we.list[J];we.open(xe,g,!1);for(let be=0;be<_e*20;be++)we.step(.05,1,F,g,!0)},ji(J){Ae=J,A=!1},go(J,_e){qe[J]=_e},tobu(J,_e){let xe=M.michiHe(J,_e);xe&&this.set(xe[0],xe[1],xe[2],.2)},cam:g,R:l,pos:F,S:d,P:M,id:i,get pr(){return h},set(J,_e,xe,be){F.set(J,0,_e),Nt=Bt=xe??0,Te=be??Te,Vt.set(0,0),M.hajime?.(F),ce(0,!0)}},lh=()=>{l.setAnimationLoop(null),e.abort(),ke.dispose(),l.dispose(),l.forceContextLoss(),l.domElement.remove();for(let J of["hj","mi"])document.body.classList.remove(J)}}var uw=document.getElementById("li"),af=document.getElementById("yo"),cf=i=>{document.body.classList.remove("er"),af.hidden=!1,setTimeout(async()=>{lh&&lh(),lh=null,await Ni[i].junbi?.(),hw(i)},60)};for(let i in Ni){let e=document.createElement("button");e.textContent=Ni[i].na;let t=document.createElement("small");t.textContent=Ni[i].hi,e.append(t),e.id="b-"+i,e.addEventListener("click",()=>cf(i)),uw.append(e)}document.getElementById("ho").addEventListener("click",()=>document.body.classList.toggle("er"));window.__iku=cf;var Wm=new URLSearchParams(location.search).get("ba")||location.hash.slice(1);cf(Ni[Wm]?Wm:"machi");var Pa=document.getElementById("tz"),ur=Pa.querySelector("canvas"),Hm=document.getElementById("mb"),hh=new Image;hh.src=sh;var Xm=()=>{let i=sf();if(!i)return;let e=Math.min(innerWidth-24,(innerHeight-120)*i.h.nx/i.h.ny),t=e*i.h.ny/i.h.nx,n=Math.min(2,devicePixelRatio||1);ur.width=e*n,ur.height=t*n,ur.style.width=e+"px",ur.style.height=t+"px";let s=ur.getContext("2d");s.scale(n,n),s.drawImage(hh,0,0,e,t);let r=e/i.h.nx,o=(h,d)=>[(h/It+20.6)*r,(d/It+16.5)*r];s.fillStyle="#0a1420a8",s.beginPath(),s.rect(0,0,e,t);for(let h of i.h.sak)h.forEach((d,g)=>s[g?"lineTo":"moveTo"](d[0]*r,d[1]*r)),s.closePath();s.fill("evenodd"),s.strokeStyle="#ffe08a",s.lineWidth=1.5,s.beginPath();for(let h of i.h.sak)h.forEach((d,g)=>s[g?"lineTo":"moveTo"](d[0]*r,d[1]*r)),s.closePath();s.stroke(),s.textAlign="center",s.lineJoin="round";let a=(h,d,g,c,u)=>{s.font=c,s.lineWidth=4,s.strokeStyle="#101824d0",d=Math.max(s.measureText(h).width/2+3,Math.min(e-s.measureText(h).width/2-3,d)),s.strokeText(h,d,g),s.fillStyle=u,s.fillText(h,d,g)};for(let[h,d,g]of[["\u897F\u5C3E\u99C5",34.863889,137.057778],["\u7C73\u6D25",34.8917,137.0592],["\u4E00\u8272",34.8128,137.0215],["\u5409\u826F",34.806,137.079],["\u6771\u5E61\u8C46",34.793,137.133]]){let[c,u]=o(...Vs(d,g));a(h,c,u+18,'600 12px "Hiragino Sans",sans-serif',"#fff")}for(let[,h,d,g]of Dm){let[c,u]=o(...Vs(d,g));s.fillStyle=h==="j"?"#ff7a5c":h==="t"?"#d9b98a":"#9fe0ff",s.beginPath(),s.arc(c,u,2.4,0,7),s.fill()}for(let[h,d,g,c]of rf){let[u,f]=o(...Vs(g,c));s.fillStyle="#ffb52e",s.strokeStyle="#fff",s.lineWidth=2,s.beginPath(),s.arc(u,f,6,0,7),s.fill(),s.stroke(),a(d,u,f-11,'700 13px "Hiragino Sans",sans-serif',"#ffe9b0")}let l=window.__m;if(l?.id==="machi"){let[h,d]=o(l.pos.x,l.pos.z);s.fillStyle="#fff",s.strokeStyle="#e0403a",s.lineWidth=3,s.beginPath(),s.ellipse(h,d,6,8,0,0,7),s.fill(),s.stroke()}},lf=()=>{Pa.hidden=!0};Hm.addEventListener("click",()=>{Pa.hidden?(Pa.hidden=!1,hh.complete?Xm():hh.onload=Xm):lf()});Pa.querySelector("button").addEventListener("click",lf);ur.addEventListener("click",i=>{let e=sf(),t=ur.getBoundingClientRect(),n=((i.clientX-t.left)/t.width*e.h.nx-20.6)*It,s=((i.clientY-t.top)/t.height*e.h.ny-16.5)*It;__m.P.naka(n,s)&&(lf(),af.hidden=!1,setTimeout(()=>{__m.tobu(n,s),af.hidden=!0},60))});var of="";setInterval(()=>{let i=window.__m,e=i?.id==="machi";if(Hm.hidden=!e,document.getElementById("de").hidden=!e,!e)return;let t=i.P.na(i.pos.x,i.pos.z);t[0]&&t[0]!==of&&(of=t[0],document.querySelector("#na small").textContent=of+" \u306E \u8FD1\u304F")},600);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
