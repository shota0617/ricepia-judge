var hd=0,su=1,ud=2;var cr=1,fd=2,no=3,Ri=0,qn=1,ye=2,Ss=0,Ws=1,ri=2,ru=3,ou=4,dd=5;var lr=100,pd=101,md=102,gd=103,_d=104,xd=200,yd=201,vd=202,Md=203,au=204,cu=205,wd=206,Sd=207,bd=208,Ed=209,Td=210,Ad=211,Dd=212,Cd=213,Rd=214,bc=0,Ec=1,Tc=2,Vr=3,Ac=4,Dc=5,Cc=6,Rc=7,lu=0,Id=1,Ud=2,Ii=0,hu=1,uu=2,fu=3,du=4,pu=5,mu=6,gu=7;var _u=300,bs=301,Gs=302,la=303,ha=304,Ki=1e3,Zi=1001,Ic=1002,_n=1003,rl=1004;var xu=1005;var Gn=1006,Pd=1007;var Es=1008;var li=1009,yu=1010,vu=1011,io=1012,ol=1013,zi=1014,oi=1015,Fn=1016,al=1017,cl=1018,hr=1020,Mu=35902,wu=35899,Su=1021,bu=1022,yi=1023,Qi=1026,es=1027,so=1028,ll=1029,Xs=1030,hl=1031;var ul=1033,ua=33776,fa=33777,da=33778,pa=33779,fl=35840,dl=35841,pl=35842,ml=35843,gl=36196,_l=37492,xl=37496,yl=37488,vl=37489,ma=37490,Ml=37491,wl=37808,Sl=37809,bl=37810,El=37811,Tl=37812,Al=37813,Dl=37814,Cl=37815,Rl=37816,Il=37817,Ul=37818,Pl=37819,Ol=37820,Nl=37821,Fl=36492,kl=36494,Bl=36495,Vl=36283,Ll=36284,ga=36285,zl=36286;var Lo=2300,Uc=2301,Mc=2302,qh=2303,Yh=2400,$h=2401,Zh=2402;var Od=3200,Wl=3201;var Gl=0,Nd=1,Ts="",wn="srgb",Js="srgb-linear",zo="linear",an="srgb";var wc=7680;var Fd=519,kd=512,Bd=513,Vd=514,Eu=515,Ld=516,zd=517,Tu=518,Au=519,Du=35044;var Cu="300 es",Ei=2e3,Lr=2001;function Cp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Rp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Rp.Float16Array=Float16Array);function Ip(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function zr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wd(){let i=zr("canvas");return i.style.display="block",i}var vf={},Wr=null;function Wo(...i){let t="THREE."+i.shift();Wr?Wr("log",t,...i):console.log(t,...i)}function Gd(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Be(...i){i=Gd(i);let t="THREE."+i.shift();if(Wr)Wr("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function ke(...i){i=Gd(i);let t="THREE."+i.shift();if(Wr)Wr("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function Ti(...i){let t=i.join(" ");t in vf||(vf[t]=!0,Be(...i))}function Xd(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Hd={[bc]:bc,[Tc]:Cc,[Ac]:Ac,[Vr]:Dc,[Ec]:Ec,[Cc]:Tc,[Rc]:Rc,[Dc]:Vr},ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var _h=Math.PI/180,Pc=180/Math.PI;function Hs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]+"-"+Zn[t&255]+Zn[t>>8&255]+"-"+Zn[t>>16&15|64]+Zn[t>>24&255]+"-"+Zn[e&63|128]+Zn[e>>8&255]+"-"+Zn[e>>16&255]+Zn[e>>24&255]+Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]).toLowerCase()}function qe(i,t,e){return Math.max(t,Math.min(e,i))}function Up(i,t){return(i%t+t)%t}function xh(i,t,e){return(1-e)*i+e*t}function Xl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Hl(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function qd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Yd(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Hl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var At=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},je=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],h=n[s+1],d=n[s+2],m=n[s+3],c=r[o+0],u=r[o+1],f=r[o+2],g=r[o+3];if(m!==g||l!==c||h!==u||d!==f){let p=l*c+h*u+d*f+m*g;p<0&&(c=-c,u=-u,f=-f,g=-g,p=-p);let _=1-a;if(p<.9995){let y=Math.acos(p),w=Math.sin(y);_=Math.sin(_*y)/w,a=Math.sin(a*y)/w,l=l*_+c*a,h=h*_+u*a,d=d*_+f*a,m=m*_+g*a}else{l=l*_+c*a,h=h*_+u*a,d=d*_+f*a,m=m*_+g*a;let y=1/Math.sqrt(l*l+h*h+d*d+m*m);l*=y,h*=y,d*=y,m*=y}}t[e]=l,t[e+1]=h,t[e+2]=d,t[e+3]=m}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],l=n[s+1],h=n[s+2],d=n[s+3],m=r[o],c=r[o+1],u=r[o+2],f=r[o+3];return t[e]=a*f+d*m+l*u-h*c,t[e+1]=l*f+d*c+h*m-a*u,t[e+2]=h*f+d*u+a*c-l*m,t[e+3]=d*f-a*m-l*c-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,h=a(n/2),d=a(s/2),m=a(r/2),c=l(n/2),u=l(s/2),f=l(r/2);switch(o){case"XYZ":this._x=c*d*m+h*u*f,this._y=h*u*m-c*d*f,this._z=h*d*f+c*u*m,this._w=h*d*m-c*u*f;break;case"YXZ":this._x=c*d*m+h*u*f,this._y=h*u*m-c*d*f,this._z=h*d*f-c*u*m,this._w=h*d*m+c*u*f;break;case"ZXY":this._x=c*d*m-h*u*f,this._y=h*u*m+c*d*f,this._z=h*d*f+c*u*m,this._w=h*d*m-c*u*f;break;case"ZYX":this._x=c*d*m-h*u*f,this._y=h*u*m+c*d*f,this._z=h*d*f-c*u*m,this._w=h*d*m+c*u*f;break;case"YZX":this._x=c*d*m+h*u*f,this._y=h*u*m+c*d*f,this._z=h*d*f-c*u*m,this._w=h*d*m-c*u*f;break;case"XZY":this._x=c*d*m-h*u*f,this._y=h*u*m-c*d*f,this._z=h*d*f+c*u*m,this._w=h*d*m+c*u*f;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],h=e[2],d=e[6],m=e[10],c=n+a+m;if(c>0){let u=.5/Math.sqrt(c+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-h)*u,this._z=(o-s)*u}else if(n>a&&n>m){let u=2*Math.sqrt(1+n-a-m);this._w=(d-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+h)/u}else if(a>m){let u=2*Math.sqrt(1+a-n-m);this._w=(r-h)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+d)/u}else{let u=2*Math.sqrt(1+m-n-a);this._w=(o-s)/u,this._x=(r+h)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,h=e._z,d=e._w;return this._x=n*d+o*a+s*h-r*l,this._y=s*d+o*l+r*a-n*h,this._z=r*d+o*h+n*l-s*a,this._w=o*d-n*a-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let h=Math.acos(a),d=Math.sin(h);l=Math.sin(l*h)/d,e=Math.sin(e*h)/d,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},I=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,h=2*(o*s-a*n),d=2*(a*e-r*s),m=2*(r*n-o*e);return this.x=e+l*h+o*m-a*d,this.y=n+l*d+a*h-r*m,this.z=s+l*m+r*d-o*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this.z=qe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this.z=qe(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return yh.copy(this).projectOnVector(t),this.sub(yh)}reflect(t){return this.sub(yh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},yh=new I,Mf=new je,Le=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,o,a,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h)}set(t,e,n,s,r,o,a,l,h){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],h=n[1],d=n[4],m=n[7],c=n[2],u=n[5],f=n[8],g=s[0],p=s[3],_=s[6],y=s[1],w=s[4],v=s[7],E=s[2],M=s[5],x=s[8];return r[0]=o*g+a*y+l*E,r[3]=o*p+a*w+l*M,r[6]=o*_+a*v+l*x,r[1]=h*g+d*y+m*E,r[4]=h*p+d*w+m*M,r[7]=h*_+d*v+m*x,r[2]=c*g+u*y+f*E,r[5]=c*p+u*w+f*M,r[8]=c*_+u*v+f*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],d=t[8];return e*o*d-e*a*h-n*r*d+n*a*l+s*r*h-s*o*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],d=t[8],m=d*o-a*h,c=a*l-d*r,u=h*r-o*l,f=e*m+n*c+s*u;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/f;return t[0]=m*g,t[1]=(s*h-d*n)*g,t[2]=(a*n-s*o)*g,t[3]=c*g,t[4]=(d*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=u*g,t[7]=(n*l-h*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*o+h*a)+o+t,-s*h,s*l,-s*(-h*o+l*a)+a+e,0,0,1),this}scale(t,e){return Ti("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(vh.makeScale(t,e)),this}rotate(t){return Ti("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(vh.makeRotation(-t)),this}translate(t,e){return Ti("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(vh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vh=new Le,wf=new Le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new Le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Pp(){let i={enabled:!0,workingColorSpace:Js,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===an&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===an&&(s.r=Br(s.r),s.g=Br(s.g),s.b=Br(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ts?zo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Js]:{primaries:t,whitePoint:n,transfer:zo,toXYZ:wf,fromXYZ:Sf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:wn},outputColorSpaceConfig:{drawingBufferColorSpace:wn}},[wn]:{primaries:t,whitePoint:n,transfer:an,toXYZ:wf,fromXYZ:Sf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:wn}}}),i}var Qe=Pp();function xs(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Br(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var yr,Oc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{yr===void 0&&(yr=zr("canvas")),yr.width=t.width,yr.height=t.height;let s=yr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=yr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=zr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=xs(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(xs(e[n]/255)*255):e[n]=xs(e[n]);return{data:e,width:t.width,height:t.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Op=0,Gr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Hs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Mh(s[o].image)):r.push(Mh(s[o]))}else r=Mh(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Mh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}var Np=0,wh=new I,jn=class i extends ji{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Zi,s=Zi,r=Gn,o=Es,a=yi,l=li,h=i.DEFAULT_ANISOTROPY,d=Ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=Hs(),this.name="",this.source=new Gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=l,this.offset=new At(0,0),this.repeat=new At(1,1),this.center=new At(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wh).x}get height(){return this.source.getSize(wh).y}get depth(){return this.source.getSize(wh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Be(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Be(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==_u)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ki:t.x=t.x-Math.floor(t.x);break;case Zi:t.x=t.x<0?0:1;break;case Ic:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ki:t.y=t.y-Math.floor(t.y);break;case Zi:t.y=t.y<0?0:1;break;case Ic:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=_u;jn.DEFAULT_ANISOTROPY=1;var un=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=qe(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],d=l[4],m=l[8],c=l[1],u=l[5],f=l[9],g=l[2],p=l[6],_=l[10];if(Math.abs(d-c)<.01&&Math.abs(m-g)<.01&&Math.abs(f-p)<.01){if(Math.abs(d+c)<.1&&Math.abs(m+g)<.1&&Math.abs(f+p)<.1&&Math.abs(h+u+_-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(h+1)/2,v=(u+1)/2,E=(_+1)/2,M=(d+c)/4,x=(m+g)/4,S=(f+p)/4;return w>v&&w>E?w<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(w),s=M/n,r=x/n):v>E?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=M/s,r=S/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=x/r,s=S/r),this.set(n,s,r,e),this}let y=Math.sqrt((p-f)*(p-f)+(m-g)*(m-g)+(c-d)*(c-d));return Math.abs(y)<.001&&(y=1),this.x=(p-f)/y,this.y=(m-g)/y,this.z=(c-d)/y,this.w=Math.acos((h+u+_-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qe(this.x,t.x,e.x),this.y=qe(this.y,t.y,e.y),this.z=qe(this.z,t.z,e.z),this.w=qe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qe(this.x,t,e),this.y=qe(this.y,t,e),this.z=qe(this.z,t,e),this.w=qe(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qe(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nc=class extends ji{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Gn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new un(0,0,t,e),this.scissorTest=!1,this.viewport=new un(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new jn({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Gn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,o=this.textures.length;r<o;r++){let a=this.textures[r],l=a.images?a.images[0]:a.image;l.width=t,l.height=e,l.depth=n,a.isData3DTexture!==!0&&(a.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Gr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Cn=class extends Nc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Go=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Fc=class extends jn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_n,this.minFilter=_n,this.wrapR=Zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Se=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,o,a,l,h,d,m,c,u,f,g,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,h,d,m,c,u,f,g,p)}set(t,e,n,s,r,o,a,l,h,d,m,c,u,f,g,p){let _=this.elements;return _[0]=t,_[4]=e,_[8]=n,_[12]=s,_[1]=r,_[5]=o,_[9]=a,_[13]=l,_[2]=h,_[6]=d,_[10]=m,_[14]=c,_[3]=u,_[7]=f,_[11]=g,_[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/vr.setFromMatrixColumn(t,0).length(),r=1/vr.setFromMatrixColumn(t,1).length(),o=1/vr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),h=Math.sin(s),d=Math.cos(r),m=Math.sin(r);if(t.order==="XYZ"){let c=o*d,u=o*m,f=a*d,g=a*m;e[0]=l*d,e[4]=-l*m,e[8]=h,e[1]=u+f*h,e[5]=c-g*h,e[9]=-a*l,e[2]=g-c*h,e[6]=f+u*h,e[10]=o*l}else if(t.order==="YXZ"){let c=l*d,u=l*m,f=h*d,g=h*m;e[0]=c+g*a,e[4]=f*a-u,e[8]=o*h,e[1]=o*m,e[5]=o*d,e[9]=-a,e[2]=u*a-f,e[6]=g+c*a,e[10]=o*l}else if(t.order==="ZXY"){let c=l*d,u=l*m,f=h*d,g=h*m;e[0]=c-g*a,e[4]=-o*m,e[8]=f+u*a,e[1]=u+f*a,e[5]=o*d,e[9]=g-c*a,e[2]=-o*h,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let c=o*d,u=o*m,f=a*d,g=a*m;e[0]=l*d,e[4]=f*h-u,e[8]=c*h+g,e[1]=l*m,e[5]=g*h+c,e[9]=u*h-f,e[2]=-h,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let c=o*l,u=o*h,f=a*l,g=a*h;e[0]=l*d,e[4]=g-c*m,e[8]=f*m+u,e[1]=m,e[5]=o*d,e[9]=-a*d,e[2]=-h*d,e[6]=u*m+f,e[10]=c-g*m}else if(t.order==="XZY"){let c=o*l,u=o*h,f=a*l,g=a*h;e[0]=l*d,e[4]=-m,e[8]=h*d,e[1]=c*m+g,e[5]=o*d,e[9]=u*m-f,e[2]=f*m-u,e[6]=a*d,e[10]=g*m+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Fp,t,kp)}lookAt(t,e,n){let s=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Cs.crossVectors(n,pi),Cs.lengthSq()===0&&(Math.abs(n.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Cs.crossVectors(n,pi)),Cs.normalize(),La.crossVectors(pi,Cs),s[0]=Cs.x,s[4]=La.x,s[8]=pi.x,s[1]=Cs.y,s[5]=La.y,s[9]=pi.y,s[2]=Cs.z,s[6]=La.z,s[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],h=n[12],d=n[1],m=n[5],c=n[9],u=n[13],f=n[2],g=n[6],p=n[10],_=n[14],y=n[3],w=n[7],v=n[11],E=n[15],M=s[0],x=s[4],S=s[8],R=s[12],C=s[1],P=s[5],z=s[9],k=s[13],q=s[2],J=s[6],ht=s[10],Q=s[14],ot=s[3],W=s[7],O=s[11],B=s[15];return r[0]=o*M+a*C+l*q+h*ot,r[4]=o*x+a*P+l*J+h*W,r[8]=o*S+a*z+l*ht+h*O,r[12]=o*R+a*k+l*Q+h*B,r[1]=d*M+m*C+c*q+u*ot,r[5]=d*x+m*P+c*J+u*W,r[9]=d*S+m*z+c*ht+u*O,r[13]=d*R+m*k+c*Q+u*B,r[2]=f*M+g*C+p*q+_*ot,r[6]=f*x+g*P+p*J+_*W,r[10]=f*S+g*z+p*ht+_*O,r[14]=f*R+g*k+p*Q+_*B,r[3]=y*M+w*C+v*q+E*ot,r[7]=y*x+w*P+v*J+E*W,r[11]=y*S+w*z+v*ht+E*O,r[15]=y*R+w*k+v*Q+E*B,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],h=t[13],d=t[2],m=t[6],c=t[10],u=t[14],f=t[3],g=t[7],p=t[11],_=t[15],y=l*u-h*c,w=a*u-h*m,v=a*c-l*m,E=o*u-h*d,M=o*c-l*d,x=o*m-a*d;return e*(g*y-p*w+_*v)-n*(f*y-p*E+_*M)+s*(f*w-g*E+_*x)-r*(f*v-g*M+p*x)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],h=t[6],d=t[10];return e*(o*d-a*h)-n*(r*d-a*l)+s*(r*h-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],h=t[7],d=t[8],m=t[9],c=t[10],u=t[11],f=t[12],g=t[13],p=t[14],_=t[15],y=e*a-n*o,w=e*l-s*o,v=e*h-r*o,E=n*l-s*a,M=n*h-r*a,x=s*h-r*l,S=d*g-m*f,R=d*p-c*f,C=d*_-u*f,P=m*p-c*g,z=m*_-u*g,k=c*_-u*p,q=y*k-w*z+v*P+E*C-M*R+x*S;if(q===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/q;return t[0]=(a*k-l*z+h*P)*J,t[1]=(s*z-n*k-r*P)*J,t[2]=(g*x-p*M+_*E)*J,t[3]=(c*M-m*x-u*E)*J,t[4]=(l*C-o*k-h*R)*J,t[5]=(e*k-s*C+r*R)*J,t[6]=(p*v-f*x-_*w)*J,t[7]=(d*x-c*v+u*w)*J,t[8]=(o*z-a*C+h*S)*J,t[9]=(n*C-e*z-r*S)*J,t[10]=(f*M-g*v+_*y)*J,t[11]=(m*v-d*M-u*y)*J,t[12]=(a*R-o*P-l*S)*J,t[13]=(e*P-n*R+s*S)*J,t[14]=(g*w-f*E-p*y)*J,t[15]=(d*E-m*w+c*y)*J,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,h=r*o,d=r*a;return this.set(h*o+n,h*a-s*l,h*l+s*a,0,h*a+s*l,d*a+n,d*l-s*o,0,h*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,h=r+r,d=o+o,m=a+a,c=r*h,u=r*d,f=r*m,g=o*d,p=o*m,_=a*m,y=l*h,w=l*d,v=l*m,E=n.x,M=n.y,x=n.z;return s[0]=(1-(g+_))*E,s[1]=(u+v)*E,s[2]=(f-w)*E,s[3]=0,s[4]=(u-v)*M,s[5]=(1-(c+_))*M,s[6]=(p+y)*M,s[7]=0,s[8]=(f+w)*x,s[9]=(p-y)*x,s[10]=(1-(c+g))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let o=vr.set(s[0],s[1],s[2]).length(),a=vr.set(s[4],s[5],s[6]).length(),l=vr.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Ni.copy(this);let h=1/o,d=1/a,m=1/l;return Ni.elements[0]*=h,Ni.elements[1]*=h,Ni.elements[2]*=h,Ni.elements[4]*=d,Ni.elements[5]*=d,Ni.elements[6]*=d,Ni.elements[8]*=m,Ni.elements[9]*=m,Ni.elements[10]*=m,e.setFromRotationMatrix(Ni),n.x=o,n.y=a,n.z=l,this}makePerspective(t,e,n,s,r,o,a=Ei,l=!1){let h=this.elements,d=2*r/(e-t),m=2*r/(n-s),c=(e+t)/(e-t),u=(n+s)/(n-s),f,g;if(l)f=r/(o-r),g=o*r/(o-r);else if(a===Ei)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Lr)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return h[0]=d,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=m,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=g,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=Ei,l=!1){let h=this.elements,d=2/(e-t),m=2/(n-s),c=-(e+t)/(e-t),u=-(n+s)/(n-s),f,g;if(l)f=1/(o-r),g=o/(o-r);else if(a===Ei)f=-2/(o-r),g=-(o+r)/(o-r);else if(a===Lr)f=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return h[0]=d,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=m,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=f,h[14]=g,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},vr=new I,Ni=new Se,Fp=new I(0,0,0),kp=new I(1,1,1),Cs=new I,La=new I,pi=new I,bf=new Se,Ef=new je,xn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],h=s[5],d=s[9],m=s[2],c=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-qe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-m,r),this._z=0);break;case"ZXY":this._x=Math.asin(qe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-m,u),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-qe(m,-1,1)),Math.abs(m)<.9999999?(this._x=Math.atan2(c,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-m,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bf,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ef.setFromEuler(this),this.setFromQuaternion(Ef,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Xo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Bp=0,Tf=new I,Mr=new je,ds=new Se,za=new I,Ao=new I,Vp=new I,Lp=new je,Af=new I(1,0,0),Df=new I(0,1,0),Cf=new I(0,0,1),Rf={type:"added"},zp={type:"removed"},wr={type:"childadded",child:null},Sh={type:"childremoved",child:null},bh=!0,Eh=!0,Xn=class i extends ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=Hs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new I,e=new xn,n=new je,s=new I(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Se},normalMatrix:{value:new Le}}),this.matrix=new Se,this.matrixWorld=new Se,this.matrixAutoUpdate=bh,this.matrixWorldAutoUpdate=Eh,this.matrixWorldNeedsUpdate=!1,this.layers=new Xo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(Af,t)}rotateY(t){return this.rotateOnAxis(Df,t)}rotateZ(t){return this.rotateOnAxis(Cf,t)}translateOnAxis(t,e){return Tf.copy(t).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Af,t)}translateY(t){return this.translateOnAxis(Df,t)}translateZ(t){return this.translateOnAxis(Cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?za.copy(t):za.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ao.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(Ao,za,this.up):ds.lookAt(za,Ao,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(ds),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ke("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rf),wr.child=t,this.dispatchEvent(wr),wr.child=null):ke("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(zp),Sh.child=t,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rf),wr.child=t,this.dispatchEvent(wr),wr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,t,Vp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ao,Lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let h=0,d=l.length;h<d;h++){let m=l[h];r(t.shapes,m)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,h=this.material.length;l<h;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),h=o(t.textures),d=o(t.images),m=o(t.shapes),c=o(t.skeletons),u=o(t.animations),f=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),m.length>0&&(n.shapes=m),c.length>0&&(n.skeletons=c),u.length>0&&(n.animations=u),f.length>0&&(n.nodes=f)}return n.object=s,n;function o(a){let l=[];for(let h in a){let d=a[h];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ti('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Eh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ti('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Eh=t}};Xn.DEFAULT_UP=new I(0,1,0);var Ue=class extends Xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Wp={type:"move"},Xr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new I,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new I),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new I,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new I,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){o=!0;for(let g of t.hand.values()){let p=e.getJointPose(g,n),_=this._getHandJoint(h,g);p!==null&&(_.matrix.fromArray(p.transform.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale),_.matrixWorldNeedsUpdate=!0,_.jointRadius=p.radius),_.visible=p!==null}let d=h.joints["index-finger-tip"],m=h.joints["thumb-tip"],c=d.position.distanceTo(m.position),u=.02,f=.005;h.inputState.pinching&&c>u+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=u-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Wp)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$d={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Fi={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Th(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var $t=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=wn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Qe.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Qe.workingColorSpace){return this.r=t,this.g=e,this.b=n,Qe.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Qe.workingColorSpace){if(t=Up(t,1),e=qe(e,0,1),n=qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Th(o,r,t+1/3),this.g=Th(o,r,t),this.b=Th(o,r,t-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(t,e=wn){function n(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Be("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Be("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=wn){let n=$d[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Be("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=Br(t.r),this.g=Br(t.g),this.b=Br(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=wn){return Qe.workingToColorSpace(Kn.copy(this),t),Math.round(qe(Kn.r*255,0,255))*65536+Math.round(qe(Kn.g*255,0,255))*256+Math.round(qe(Kn.b*255,0,255))}getHexString(t=wn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Qe.workingColorSpace){Qe.workingToColorSpace(Kn.copy(this),e);let n=Kn.r,s=Kn.g,r=Kn.b,o=Math.max(n,s,r),a=Math.min(n,s,r),l,h,d=(a+o)/2;if(a===o)l=0,h=0;else{let m=o-a;switch(h=d<=.5?m/(o+a):m/(2-o-a),o){case n:l=(s-r)/m+(s<r?6:0);break;case s:l=(r-n)/m+2;break;case r:l=(n-s)/m+4;break}l/=6}return t.h=l,t.s=h,t.l=d,t}getRGB(t,e=Qe.workingColorSpace){return Qe.workingToColorSpace(Kn.copy(this),e),t.r=Kn.r,t.g=Kn.g,t.b=Kn.b,t}getStyle(t=wn){Qe.workingToColorSpace(Kn.copy(this),t);let e=Kn.r,n=Kn.g,s=Kn.b;return t!==wn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Fi),this.setHSL(Fi.h+t,Fi.s+e,Fi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Fi),t.getHSL($s),Fi.s===0&&(Fi.h=$s.h),$s.s===0&&($s.h=Fi.h);let n=xh(Fi.h,$s.h,e),s=xh(Fi.s,$s.s,e),r=xh(Fi.l,$s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Kn=new $t;$t.NAMES=$d;var Ho=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new $t(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ps=class extends Xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ki=new I,ps=new I,Ah=new I,ms=new I,Sr=new I,br=new I,If=new I,Dh=new I,Ch=new I,Rh=new I,Ih=new un,Uh=new un,Ph=new un,Hr=class i{constructor(t=new I,e=new I,n=new I){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ki.subVectors(t,e),s.cross(ki);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ki.subVectors(s,e),ps.subVectors(n,e),Ah.subVectors(t,e);let o=ki.dot(ki),a=ki.dot(ps),l=ki.dot(Ah),h=ps.dot(ps),d=ps.dot(Ah),m=o*h-a*a;if(m===0)return r.set(0,0,0),null;let c=1/m,u=(h*l-a*d)*c,f=(o*d-a*l)*c;return r.set(1-u-f,f,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,ms)===null?!1:ms.x>=0&&ms.y>=0&&ms.x+ms.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,ms)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ms.x),l.addScaledVector(o,ms.y),l.addScaledVector(a,ms.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ih.setScalar(0),Uh.setScalar(0),Ph.setScalar(0),Ih.fromBufferAttribute(t,e),Uh.fromBufferAttribute(t,n),Ph.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ih,r.x),o.addScaledVector(Uh,r.y),o.addScaledVector(Ph,r.z),o}static isFrontFacing(t,e,n,s){return ki.subVectors(n,e),ps.subVectors(t,e),ki.cross(ps).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),ps.subVectors(this.a,this.b),ki.cross(ps).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Sr.subVectors(s,n),br.subVectors(r,n),Dh.subVectors(t,n);let l=Sr.dot(Dh),h=br.dot(Dh);if(l<=0&&h<=0)return e.copy(n);Ch.subVectors(t,s);let d=Sr.dot(Ch),m=br.dot(Ch);if(d>=0&&m<=d)return e.copy(s);let c=l*m-d*h;if(c<=0&&l>=0&&d<=0&&l-d>0)return o=l/(l-d),e.copy(n).addScaledVector(Sr,o);Rh.subVectors(t,r);let u=Sr.dot(Rh),f=br.dot(Rh);if(f>=0&&u<=f)return e.copy(r);let g=u*h-l*f;if(g<=0&&h>=0&&f<=0)return a=h/(h-f),e.copy(n).addScaledVector(br,a);let p=d*f-u*m;if(p<=0&&m-d>=0&&u-f>=0)return If.subVectors(r,s),a=(m-d)/(m-d+(u-f)),e.copy(s).addScaledVector(If,a);let _=1/(p+g+c);return o=g*_,a=c*_,e.copy(n).addScaledVector(Sr,o).addScaledVector(br,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ji=class{constructor(t=new I(1/0,1/0,1/0),e=new I(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Bi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Bi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Bi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Bi):Bi.fromBufferAttribute(r,o),Bi.applyMatrix4(t.matrixWorld),this.expandByPoint(Bi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Wa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Wa.copy(n.boundingBox)),Wa.applyMatrix4(t.matrixWorld),this.union(Wa)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Bi),Bi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Do),Ga.subVectors(this.max,Do),Er.subVectors(t.a,Do),Tr.subVectors(t.b,Do),Ar.subVectors(t.c,Do),!Oh(Gp,Er,Tr,Ar,Ga)))return!1;Rs.subVectors(Tr,Er),Is.subVectors(Ar,Tr),Zs.subVectors(Er,Ar);let e=[0,-Rs.z,Rs.y,0,-Is.z,Is.y,0,-Zs.z,Zs.y,Rs.z,0,-Rs.x,Is.z,0,-Is.x,Zs.z,0,-Zs.x,-Rs.y,Rs.x,0,-Is.y,Is.x,0,-Zs.y,Zs.x,0];return Oh(e,Er,Tr,Ar,Ga)?(Xa.crossVectors(Rs,Is),e=[Xa.x,Xa.y,Xa.z],Oh(e,Er,Tr,Ar,Ga)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Bi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Bi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(gs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),gs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),gs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),gs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),gs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),gs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),gs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),gs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(gs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},gs=[new I,new I,new I,new I,new I,new I,new I,new I],Bi=new I,Wa=new Ji,Er=new I,Tr=new I,Ar=new I,Rs=new I,Is=new I,Zs=new I,Do=new I,Ga=new I,Xa=new I,Ks=new I,Gp=[1,0,0,0,1,0,0,0,1];function Oh(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ks.fromArray(i,r);let a=s.x*Math.abs(Ks.x)+s.y*Math.abs(Ks.y)+s.z*Math.abs(Ks.z),l=t.dot(Ks),h=e.dot(Ks),d=n.dot(Ks);if(Math.max(-Math.max(l,h,d),Math.min(l,h,d))>a)return!1}return!0}var In=new I,Ha=new At,Xp=0,gn=class extends ji{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Xp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Du,this.updateRanges=[],this.gpuType=oi,this.version=0,this._normalizationScale=t!==void 0?Hl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Ha.fromBufferAttribute(this,e),Ha.applyMatrix3(t),this.setXY(e,Ha.x,Ha.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix3(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyMatrix4(t),this.setXYZ(e,In.x,In.y,In.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.applyNormalMatrix(t),this.setXYZ(e,In.x,In.y,In.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)In.fromBufferAttribute(this,e),In.transformDirection(t),this.setXYZ(e,In.x,In.y,In.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qd(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yd(t,this.array)}};var qr=class extends gn{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends gn{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ce=class extends gn{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hp=new Ji,Co=new I,Nh=new I,ts=class{constructor(t=new I,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Co.subVectors(t,this.center);let e=Co.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Co,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Co.copy(t.center).add(Nh)),this.expandByPoint(Co.copy(t.center).sub(Nh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},qp=0,bi=new Se,Fh=new Xn,Dr=new I,mi=new Ji,Ro=new Ji,Yi=new I,qa=new I,Ya=new I,Re=class i extends ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:qp++}),this.uuid=Hs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Cp(t)?Yr:qr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Le().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return bi.makeRotationFromQuaternion(t),this.applyMatrix4(bi),this}rotateX(t){return bi.makeRotationX(t),this.applyMatrix4(bi),this}rotateY(t){return bi.makeRotationY(t),this.applyMatrix4(bi),this}rotateZ(t){return bi.makeRotationZ(t),this.applyMatrix4(bi),this}translate(t,e,n){return bi.makeTranslation(t,e,n),this.applyMatrix4(bi),this}scale(t,e,n){return bi.makeScale(t,e,n),this.applyMatrix4(bi),this}lookAt(t){return Fh.lookAt(t),Fh.updateMatrix(),this.applyMatrix4(Fh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Dr).negate(),this.translate(Dr.x,Dr.y,Dr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ce(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ji);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new I(-1/0,-1/0,-1/0),new I(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];mi.setFromBufferAttribute(r),this.morphTargetsRelative?(qa.addVectors(this.boundingBox.min,mi.min),Ya.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(qa),this.boundingBox.expandByPoint(Ya)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ke('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ke("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new I,1/0);return}if(t){let n=this.boundingSphere.center;if(mi.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Ro.setFromBufferAttribute(a),this.morphTargetsRelative?(qa.addVectors(mi.min,Ro.min),Ya.addVectors(mi.max,Ro.max),mi.expandByPoint(qa),mi.expandByPoint(Ya)):(mi.expandByPoint(Ro.min),mi.expandByPoint(Ro.max))}mi.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Yi.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Yi));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)Yi.fromBufferAttribute(a,h),l&&(Dr.fromBufferAttribute(t,h),Yi.add(Dr)),s=Math.max(s,n.distanceToSquared(Yi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ke('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ke("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new gn(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],l=[],h=new Uint8Array(n.count);for(let R=0;R<n.count;R++)a[R]=new I,l[R]=new I;let d=new I,m=new I,c=new I,u=new At,f=new At,g=new At,p=new I,_=new I;function y(R,C,P){h[R]=h[C]=h[P]=1,d.fromBufferAttribute(n,R),m.fromBufferAttribute(n,C),c.fromBufferAttribute(n,P),u.fromBufferAttribute(r,R),f.fromBufferAttribute(r,C),g.fromBufferAttribute(r,P),m.sub(d),c.sub(d),f.sub(u),g.sub(u);let z=1/(f.x*g.y-g.x*f.y);isFinite(z)&&(p.copy(m).multiplyScalar(g.y).addScaledVector(c,-f.y).multiplyScalar(z),_.copy(c).multiplyScalar(f.x).addScaledVector(m,-g.x).multiplyScalar(z),a[R].add(p),a[C].add(p),a[P].add(p),l[R].add(_),l[C].add(_),l[P].add(_))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let R=0,C=w.length;R<C;++R){let P=w[R],z=P.start,k=P.count;for(let q=z,J=Math.min(t.count,z+k);q<J;q+=3)y(t.getX(q+0),t.getX(q+1),t.getX(q+2))}let v=new I,E=new I,M=new I,x=new I;function S(R){M.fromBufferAttribute(s,R),x.copy(M);let C=a[R];v.copy(C),v.sub(M.multiplyScalar(M.dot(C))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),E.crossVectors(x,C);let z=E.dot(l[R])<0?-1:1;o.setXYZW(R,v.x,v.y,v.z,z)}for(let R=0,C=n.count;R<C;++R)h[R]&&S(R);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new gn(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let c=0,u=n.count;c<u;c++)n.setXYZ(c,0,0,0);let s=new I,r=new I,o=new I,a=new I,l=new I,h=new I,d=new I,m=new I;if(t)for(let c=0,u=t.count;c<u;c+=3){let f=t.getX(c+0),g=t.getX(c+1),p=t.getX(c+2);s.fromBufferAttribute(e,f),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,p),d.subVectors(o,r),m.subVectors(s,r),d.cross(m),a.fromBufferAttribute(n,f),l.fromBufferAttribute(n,g),h.fromBufferAttribute(n,p),a.add(d),l.add(d),h.add(d),n.setXYZ(f,a.x,a.y,a.z),n.setXYZ(g,l.x,l.y,l.z),n.setXYZ(p,h.x,h.y,h.z)}else for(let c=0,u=e.count;c<u;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),o.fromBufferAttribute(e,c+2),d.subVectors(o,r),m.subVectors(s,r),d.cross(m),n.setXYZ(c+0,d.x,d.y,d.z),n.setXYZ(c+1,d.x,d.y,d.z),n.setXYZ(c+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Yi.fromBufferAttribute(t,e),Yi.normalize(),t.setXYZ(e,Yi.x,Yi.y,Yi.z)}toNonIndexed(){function t(a,l){let h=a.array,d=a.itemSize,m=a.normalized,c=new h.constructor(l.length*d),u=0,f=0;for(let g=0,p=l.length;g<p;g++){a.isInterleavedBufferAttribute?u=l[g]*a.data.stride+a.offset:u=l[g]*d;for(let _=0;_<d;_++)c[f++]=h[u++]}return new gn(c,d,m)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let l=s[a],h=t(l,n);e.setAttribute(a,h)}let r=this.morphAttributes;for(let a in r){let l=[],h=r[a];for(let d=0,m=h.length;d<m;d++){let c=h[d],u=t(c,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let h=o[a];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],d=[];for(let m=0,c=h.length;m<c;m++){let u=h[m];d.push(u.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let h in s){let d=s[h];this.setAttribute(h,d.clone(e))}let r=t.morphAttributes;for(let h in r){let d=[],m=r[h];for(let c=0,u=m.length;c<u;c++)d.push(m[c].clone(e));this.morphAttributes[h]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let h=0,d=o.length;h<d;h++){let m=o[h];this.addGroup(m.start,m.count,m.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},qo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Du,this.updateRanges=[],this.version=0,this.uuid=Hs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Uf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Uf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Uf(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=Hs()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var ni=new I,$r=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Hl(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyMatrix4(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.applyNormalMatrix(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ni.fromBufferAttribute(this,e),ni.transformDirection(t),this.setXYZ(e,ni.x,ni.y,ni.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Wo("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new gn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Wo("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):qd(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Yd(t,this.data.array)}},kh=new I,Yp=new I,$p=new Le,Vi=class{constructor(t=new I(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=kh.subVectors(n,e).cross(Yp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(kh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$p.getNormalMatrix(t),s=this.coplanarPoint(kh).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Zp=0,Li=class extends ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Zp++}),this.uuid=Hs(),this.name="",this.type="Material",this.blending=Ws,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=au,this.blendDst=cu,this.blendEquation=lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new $t(0,0,0),this.blendAlpha=0,this.depthFunc=Vr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wc,this.stencilZFail=wc,this.stencilZPass=wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Be(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Be(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new $t().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Vi().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new At().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new At().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ci=class extends Li{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Cr,Io=new I,Rr=new I,Ir=new I,Ur=new At,Uo=new At,Zd=new Se,$a=new I,Po=new I,Za=new I,Pf=new At,Bh=new At,Of=new At,gi=class extends Xn{constructor(t=new ci){if(super(),this.isSprite=!0,this.type="Sprite",Cr===void 0){Cr=new Re;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new qo(e,5);Cr.setIndex([0,1,2,0,2,3]),Cr.setAttribute("position",new $r(n,3,0,!1)),Cr.setAttribute("uv",new $r(n,2,3,!1))}this.geometry=Cr,this.material=t,this.center=new At(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ke('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Rr.setFromMatrixScale(this.matrixWorld),Zd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ir.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Rr.multiplyScalar(-Ir.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let o=this.center;Ka($a.set(-.5,-.5,0),Ir,o,Rr,s,r),Ka(Po.set(.5,-.5,0),Ir,o,Rr,s,r),Ka(Za.set(.5,.5,0),Ir,o,Rr,s,r),Pf.set(0,0),Bh.set(1,0),Of.set(1,1);let a=t.ray.intersectTriangle($a,Po,Za,!1,Io);if(a===null&&(Ka(Po.set(-.5,.5,0),Ir,o,Rr,s,r),Bh.set(0,1),a=t.ray.intersectTriangle($a,Za,Po,!1,Io),a===null))return;let l=t.ray.origin.distanceTo(Io);l<t.near||l>t.far||e.push({distance:l,point:Io.clone(),uv:Hr.getInterpolation(Io,$a,Po,Za,Pf,Bh,Of,new At),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this.count=t.count,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e.object.count=this.count,e}};function Ka(i,t,e,n,s,r){Ur.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Uo.x=r*Ur.x-s*Ur.y,Uo.y=s*Ur.x+r*Ur.y):Uo.copy(Ur),i.copy(t),i.x+=Uo.x,i.y+=Uo.y,i.applyMatrix4(Zd)}var _s=new I,Vh=new I,Qa=new I,ja=new I,Zr=class{constructor(t=new I,e=new I(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,_s)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=_s.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(_s.copy(this.origin).addScaledVector(this.direction,e),_s.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Vh.copy(t).add(e).multiplyScalar(.5),Qa.copy(e).sub(t).normalize(),ja.copy(this.origin).sub(Vh);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Qa),a=ja.dot(this.direction),l=-ja.dot(Qa),h=ja.lengthSq(),d=Math.abs(1-o*o),m,c,u,f;if(d>0)if(m=o*l-a,c=o*a-l,f=r*d,m>=0)if(c>=-f)if(c<=f){let g=1/d;m*=g,c*=g,u=m*(m+o*c+2*a)+c*(o*m+c+2*l)+h}else c=r,m=Math.max(0,-(o*c+a)),u=-m*m+c*(c+2*l)+h;else c=-r,m=Math.max(0,-(o*c+a)),u=-m*m+c*(c+2*l)+h;else c<=-f?(m=Math.max(0,-(-o*r+a)),c=m>0?-r:Math.min(Math.max(-r,-l),r),u=-m*m+c*(c+2*l)+h):c<=f?(m=0,c=Math.min(Math.max(-r,-l),r),u=c*(c+2*l)+h):(m=Math.max(0,-(o*r+a)),c=m>0?r:Math.min(Math.max(-r,-l),r),u=-m*m+c*(c+2*l)+h);else c=o>0?-r:r,m=Math.max(0,-(o*c+a)),u=-m*m+c*(c+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,m),s&&s.copy(Vh).addScaledVector(Qa,c),u}intersectSphere(t,e){if(t.radius<0)return null;_s.subVectors(t.center,this.origin);let n=_s.dot(this.direction),s=_s.dot(_s)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l,h=1/this.direction.x,d=1/this.direction.y,m=1/this.direction.z,c=this.origin;return h>=0?(n=(t.min.x-c.x)*h,s=(t.max.x-c.x)*h):(n=(t.max.x-c.x)*h,s=(t.min.x-c.x)*h),d>=0?(r=(t.min.y-c.y)*d,o=(t.max.y-c.y)*d):(r=(t.max.y-c.y)*d,o=(t.min.y-c.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),m>=0?(a=(t.min.z-c.z)*m,l=(t.max.z-c.z)*m):(a=(t.max.z-c.z)*m,l=(t.min.z-c.z)*m),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,_s)!==null}intersectTriangle(t,e,n,s,r){let o=this.origin,a=this.direction,l=a.x,h=a.y,d=a.z,m=t.x-o.x,c=t.y-o.y,u=t.z-o.z,f=e.x-o.x,g=e.y-o.y,p=e.z-o.z,_=n.x-o.x,y=n.y-o.y,w=n.z-o.z,v=Math.abs(l),E=Math.abs(h),M=Math.abs(d),x,S,R,C,P,z,k,q,J,ht,Q,ot;if(v>=E&&v>=M?(R=l,z=m,J=f,ot=_,l>=0?(x=h,S=d,C=c,P=u,k=g,q=p,ht=y,Q=w):(x=d,S=h,C=u,P=c,k=p,q=g,ht=w,Q=y)):E>=M?(R=h,z=c,J=g,ot=y,h>=0?(x=d,S=l,C=u,P=m,k=p,q=f,ht=w,Q=_):(x=l,S=d,C=m,P=u,k=f,q=p,ht=_,Q=w)):(R=d,z=u,J=p,ot=w,d>=0?(x=l,S=h,C=m,P=c,k=f,q=g,ht=_,Q=y):(x=h,S=l,C=c,P=m,k=g,q=f,ht=y,Q=_)),R===0)return null;let W=x/R,O=S/R,B=1/R,H=C-W*z,nt=P-O*z,V=k-W*J,ft=q-O*J,wt=ht-W*ot,bt=Q-O*ot,Dt=wt*ft-bt*V,Vt=H*bt-nt*wt,Pt=V*nt-ft*H;if(s){if(Dt<0||Vt<0||Pt<0)return null}else if((Dt<0||Vt<0||Pt<0)&&(Dt>0||Vt>0||Pt>0))return null;let te=Dt+Vt+Pt;if(te===0)return null;let ue=B*(Dt*z+Vt*J+Pt*ot);return(te>0?ue<0:ue>0)?null:this.at(ue/te,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},cn=class extends Li{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new $t(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=lu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nf=new Se,Qs=new Zr,Ja=new ts,Ff=new I,tc=new I,ec=new I,nc=new I,kf=new I,Bf=new I,Vf=new I,ic=new At,sc=new At,rc=new At,Lh=new un,oc=new un,Lf=new I,ac=new I,Wt=class extends Xn{constructor(t=new Re,e=new cn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],o=s.morphAttributes[t],a=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(o&&l){oc.setScalar(0);for(let h=0,d=o.length;h<d;h++){let m=l[h];m!==0&&(Lh.fromBufferAttribute(o[h],e),a?oc.addScaledVector(Lh,m):oc.addScaledVector(Lh.sub(n),m))}n.add(oc)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ja.copy(n.boundingSphere),Ja.applyMatrix4(r),Qs.copy(t.ray).recast(t.near),!(Ja.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(Ja,Ff)===null||Qs.origin.distanceToSquared(Ff)>(t.far-t.near)**2))&&(Nf.copy(r).invert(),Qs.copy(t.ray).applyMatrix4(Nf),!(n.boundingBox!==null&&Qs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Qs)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,m=r.attributes.normal,c=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let f=0,g=c.length;f<g;f++){let p=c[f],_=o[p.materialIndex],y=Math.max(p.start,u.start),w=Math.min(a.count,Math.min(p.start+p.count,u.start+u.count));for(let v=y,E=w;v<E;v+=3){let M=a.getX(v),x=a.getX(v+1),S=a.getX(v+2);s=cc(this,_,t,n,h,d,m,M,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),g=Math.min(a.count,u.start+u.count);for(let p=f,_=g;p<_;p+=3){let y=a.getX(p),w=a.getX(p+1),v=a.getX(p+2);s=cc(this,o,t,n,h,d,m,y,w,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let f=0,g=c.length;f<g;f++){let p=c[f],_=o[p.materialIndex],y=Math.max(p.start,u.start),w=Math.min(l.count,Math.min(p.start+p.count,u.start+u.count));for(let v=y,E=w;v<E;v+=3){let M=v,x=v+1,S=v+2;s=cc(this,_,t,n,h,d,m,M,x,S),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let f=Math.max(0,u.start),g=Math.min(l.count,u.start+u.count);for(let p=f,_=g;p<_;p+=3){let y=p,w=p+1,v=p+2;s=cc(this,o,t,n,h,d,m,y,w,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Kp(i,t,e,n,s,r,o,a){let l;if(t.side===qn?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===Ri,a),l===null)return null;ac.copy(a),ac.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(ac);return h<e.near||h>e.far?null:{distance:h,point:ac.clone(),object:i}}function cc(i,t,e,n,s,r,o,a,l,h){i.getVertexAttribute("position",a,tc),i.getVertexAttribute("position",l,ec),i.getVertexAttribute("position",h,nc);let d=Kp(i,t,e,n,tc,ec,nc,Lf);if(d){let m=new I;Hr.getBarycoord(Lf,tc,ec,nc,m),s&&(i.getVertexAttribute("uv",a,ic),i.getVertexAttribute("uv",l,sc),i.getVertexAttribute("uv",h,rc),d.uv=new At().addScaledVector(ic,m.x).addScaledVector(sc,m.y).addScaledVector(rc,m.z)),r&&(i.getVertexAttribute("uv1",a,ic),i.getVertexAttribute("uv1",l,sc),i.getVertexAttribute("uv1",h,rc),d.uv1=new At().addScaledVector(ic,m.x).addScaledVector(sc,m.y).addScaledVector(rc,m.z)),o&&(i.getVertexAttribute("normal",a,kf),i.getVertexAttribute("normal",l,Bf),i.getVertexAttribute("normal",h,Vf),d.normal=new I().addScaledVector(kf,m.x).addScaledVector(Bf,m.y).addScaledVector(Vf,m.z),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let c={a,b:l,c:h,normal:new I,materialIndex:0};Hr.getNormal(tc,ec,nc,c.normal),d.face=c,d.barycoord=m}return d}var ys=class extends jn{constructor(t=null,e=1,n=1,s,r,o,a,l,h=_n,d=_n,m,c){super(null,o,a,l,h,d,s,r,m,c),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Kr=class extends gn{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Pr=new Se,zf=new Se,lc=[],Wf=new Ji,Qp=new Se,Oo=new Wt,No=new ts,Je=class extends Wt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Kr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Qp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Ji),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),Wf.copy(t.boundingBox).applyMatrix4(Pr),this.boundingBox.union(Wf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Pr),No.copy(t.boundingSphere).applyMatrix4(Pr),this.boundingSphere.union(No)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Oo.geometry=this.geometry,Oo.material=this.material,Oo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),No.copy(this.boundingSphere),No.applyMatrix4(n),t.ray.intersectsSphere(No)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Pr),zf.multiplyMatrices(n,Pr),Oo.matrixWorld=zf,Oo.raycast(t,lc);for(let o=0,a=lc.length;o<a;o++){let l=lc[o];l.instanceId=r,l.object=this,e.push(l)}lc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Kr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ys(new Float32Array(s*this.count),s,this.count,so,oi));let r=this.morphTexture.source.data.data,o=0;for(let h=0;h<n.length;h++)o+=n[h];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},js=new ts,jp=new At(.5,.5),hc=new I,Os=class{constructor(t=new Vi,e=new Vi,n=new Vi,s=new Vi,r=new Vi,o=new Vi){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ei,n=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],h=r[3],d=r[4],m=r[5],c=r[6],u=r[7],f=r[8],g=r[9],p=r[10],_=r[11],y=r[12],w=r[13],v=r[14],E=r[15];if(s[0].setComponents(h-o,u-d,_-f,E-y).normalize(),s[1].setComponents(h+o,u+d,_+f,E+y).normalize(),s[2].setComponents(h+a,u+m,_+g,E+w).normalize(),s[3].setComponents(h-a,u-m,_-g,E-w).normalize(),n)s[4].setComponents(l,c,p,v).normalize(),s[5].setComponents(h-l,u-c,_-p,E-v).normalize();else if(s[4].setComponents(h-l,u-c,_-p,E-v).normalize(),e===Ei)s[5].setComponents(h+l,u+c,_+p,E+v).normalize();else if(e===Lr)s[5].setComponents(l,c,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(js)}intersectsSprite(t){js.center.set(0,0,0);let e=jp.distanceTo(t.center);return js.radius=.7071067811865476+e,js.applyMatrix4(t.matrixWorld),this.intersectsSphere(js)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(hc.x=s.normal.x>0?t.max.x:t.min.x,hc.y=s.normal.y>0?t.max.y:t.min.y,hc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(hc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gf=new Se,kc=class i{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Gf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Os),n[s].setFromProjectionMatrix(Gf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Os),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ns=class extends Li{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new $t(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Bc=new I,Vc=new I,Xf=new Se,Fo=new Zr,uc=new ts,zh=new I,Hf=new I,Lc=class extends Xn{constructor(t=new Re,e=new Ns){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Bc.fromBufferAttribute(e,s-1),Vc.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Bc.distanceTo(Vc);t.setAttribute("lineDistance",new ce(n,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(s),uc.radius+=r,t.ray.intersectsSphere(uc)===!1)return;Xf.copy(s).invert(),Fo.copy(t.ray).applyMatrix4(Xf);let a=r/s.getMaxScaleOnAxis(),l=a*a,h=this.isLineSegments?2:1,d=n.index,c=n.attributes.position;if(d!==null){let u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,p=f-1;g<p;g+=h){let _=d.getX(g),y=d.getX(g+1),w=fc(this,t,Fo,l,_,y,g);w&&e.push(w)}if(this.isLineLoop){let g=d.getX(f-1),p=d.getX(u),_=fc(this,t,Fo,l,g,p,f-1);_&&e.push(_)}}else{let u=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=u,p=f-1;g<p;g+=h){let _=fc(this,t,Fo,l,g,g+1,g);_&&e.push(_)}if(this.isLineLoop){let g=fc(this,t,Fo,l,f-1,u,f-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function fc(i,t,e,n,s,r,o){let a=i.geometry.attributes.position;if(Bc.fromBufferAttribute(a,s),Vc.fromBufferAttribute(a,r),e.distanceSqToSegment(Bc,Vc,zh,Hf)>n)return;zh.applyMatrix4(i.matrixWorld);let h=t.ray.origin.distanceTo(zh);if(!(h<t.near||h>t.far))return{distance:h,point:Hf.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var qf=new I,Yf=new I,tr=class extends Lc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)qf.fromBufferAttribute(e,s),Yf.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+qf.distanceTo(Yf);t.setAttribute("lineDistance",new ce(n,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var zc=class extends Li{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new $t(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$f=new Se,Kh=new Zr,dc=new ts,pc=new I,Fs=class extends Xn{constructor(t=new Re,e=new zc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),dc.copy(n.boundingSphere),dc.applyMatrix4(s),dc.radius+=r,t.ray.intersectsSphere(dc)===!1)return;$f.copy(s).invert(),Kh.copy(t.ray).applyMatrix4($f);let a=r/s.getMaxScaleOnAxis(),l=a*a,h=n.index,m=n.attributes.position;if(h!==null){let c=Math.max(0,o.start),u=Math.min(h.count,o.start+o.count);for(let f=c,g=u;f<g;f++){let p=h.getX(f);pc.fromBufferAttribute(m,p),Zf(pc,p,l,s,t,e,this)}}else{let c=Math.max(0,o.start),u=Math.min(m.count,o.start+o.count);for(let f=c,g=u;f<g;f++)pc.fromBufferAttribute(m,f),Zf(pc,f,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Zf(i,t,e,n,s,r,o){let a=Kh.distanceSqToPoint(i);if(a<e){let l=new I;Kh.closestPointToPoint(i,l),l.applyMatrix4(n);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Yo=class extends jn{constructor(t=[],e=bs,n,s,r,o,a,l,h,d){super(t,e,n,s,r,o,a,l,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},$o=class extends jn{constructor(t,e,n,s,r,o,a,l,h){super(t,e,n,s,r,o,a,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vs=class extends jn{constructor(t,e,n=zi,s,r,o,a=_n,l=_n,h,d=Qi,m=1){if(d!==Qi&&d!==es)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:m};super(c,s,r,o,a,l,d,n,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Gr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Zo=class extends vs{constructor(t,e=zi,n=bs,s,r,o=_n,a=_n,l,h=Qi){let d={width:t,height:t,depth:1},m=[d,d,d,d,d,d];super(t,t,e,n,s,r,o,a,l,h),this.image=m,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ko=class extends jn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},rn=class i extends Re{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],h=[],d=[],m=[],c=0,u=0;f("z","y","x",-1,-1,n,e,t,o,r,0),f("z","y","x",1,-1,n,e,-t,o,r,1),f("x","z","y",1,1,t,n,e,s,o,2),f("x","z","y",1,-1,t,n,-e,s,o,3),f("x","y","z",1,-1,t,e,n,s,r,4),f("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(m,2));function f(g,p,_,y,w,v,E,M,x,S,R){let C=v/x,P=E/S,z=v/2,k=E/2,q=M/2,J=x+1,ht=S+1,Q=0,ot=0,W=new I;for(let O=0;O<ht;O++){let B=O*P-k;for(let H=0;H<J;H++){let nt=H*C-z;W[g]=nt*y,W[p]=B*w,W[_]=q,h.push(W.x,W.y,W.z),W[g]=0,W[p]=0,W[_]=M>0?1:-1,d.push(W.x,W.y,W.z),m.push(H/x),m.push(1-O/S),Q+=1}}for(let O=0;O<S;O++)for(let B=0;B<x;B++){let H=c+B+J*O,nt=c+B+J*(O+1),V=c+(B+1)+J*(O+1),ft=c+(B+1)+J*O;l.push(H,nt,ft),l.push(nt,V,ft),ot+=6}a.addGroup(u,ot,R),u+=ot,c+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ai=class i extends Re{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],h=new I,d=new At;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let m=0,c=3;m<=e;m++,c+=3){let u=n+m/e*s;h.x=t*Math.cos(u),h.y=t*Math.sin(u),o.push(h.x,h.y,h.z),a.push(0,0,1),d.x=(o[c]/t+1)/2,d.y=(o[c+1]/t+1)/2,l.push(d.x,d.y)}for(let m=1;m<=e;m++)r.push(m,m+1,0);this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("normal",new ce(a,3)),this.setAttribute("uv",new ce(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},oe=class i extends Re{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let d=[],m=[],c=[],u=[],f=0,g=[],p=n/2,_=0;y(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(d),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(u,2));function y(){let v=new I,E=new I,M=0,x=(e-t)/n;for(let S=0;S<=r;S++){let R=[],C=S/r,P=C*(e-t)+t;for(let z=0;z<=s;z++){let k=z/s,q=k*l+a,J=Math.sin(q),ht=Math.cos(q);E.x=P*J,E.y=-C*n+p,E.z=P*ht,m.push(E.x,E.y,E.z),v.set(J,x,ht).normalize(),c.push(v.x,v.y,v.z),u.push(k,1-C),R.push(f++)}g.push(R)}for(let S=0;S<s;S++)for(let R=0;R<r;R++){let C=g[R][S],P=g[R+1][S],z=g[R+1][S+1],k=g[R][S+1];(t>0||R!==0)&&(d.push(C,P,k),M+=3),(e>0||R!==r-1)&&(d.push(P,z,k),M+=3)}h.addGroup(_,M,0),_+=M}function w(v){let E=f,M=new At,x=new I,S=0,R=v===!0?t:e,C=v===!0?1:-1;for(let z=1;z<=s;z++)m.push(0,p*C,0),c.push(0,C,0),u.push(.5,.5),f++;let P=f;for(let z=0;z<=s;z++){let q=z/s*l+a,J=Math.cos(q),ht=Math.sin(q);x.x=R*ht,x.y=p*C,x.z=R*J,m.push(x.x,x.y,x.z),c.push(0,C,0),M.x=J*.5+.5,M.y=ht*.5*C+.5,u.push(M.x,M.y),f++}for(let z=0;z<s;z++){let k=E+z,q=P+z;v===!0?d.push(q,q+1,k):d.push(q+1,q,k),S+=3}h.addGroup(_,S,v===!0?1:2),_+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Di=class i extends oe{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var _i=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Be("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,o;e?o=e:o=t*n[r-1];let a=0,l=r-1,h;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),h=n[s]-o,h<0)a=s+1;else if(h>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);let d=n[s],c=n[s+1]-d,u=(o-d)/c;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new At:new I);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new I,s=[],r=[],o=[],a=new I,l=new Se;for(let u=0;u<=t;u++){let f=u/t;s[u]=this.getTangentAt(f,new I)}r[0]=new I,o[0]=new I;let h=Number.MAX_VALUE,d=Math.abs(s[0].x),m=Math.abs(s[0].y),c=Math.abs(s[0].z);d<=h&&(h=d,n.set(1,0,0)),m<=h&&(h=m,n.set(0,1,0)),c<=h&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();let f=Math.acos(qe(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,f))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(qe(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let f=1;f<=t;f++)r[f].applyMatrix4(l.makeRotationAxis(s[f],u*f)),o[f].crossVectors(s[f],r[f])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Qr=class extends _i{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new At){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),h=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let d=Math.cos(this.aRotation),m=Math.sin(this.aRotation),c=l-this.aX,u=h-this.aY;l=c*d-u*m+this.aX,h=c*m+u*d+this.aY}return n.set(l,h)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Wc=class extends Qr{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ru(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,h){s(o,a,h*(a-r),h*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,h,d,m){let c=(o-r)/h-(a-r)/(h+d)+(a-o)/d,u=(a-o)/d-(l-o)/(d+m)+(l-a)/m;c*=d,u*=d,s(o,a,c,u)},calc:function(r){let o=r*r,a=o*r;return i+t*r+e*o+n*a}}}var Kf=new I,Qf=new I,Wh=new Ru,Gh=new Ru,Xh=new Ru,ln=class extends _i{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new I){let n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let h,d;this.closed||a>0?h=s[(a-1)%r]:(Qf.subVectors(s[0],s[1]).add(s[0]),h=Qf);let m=s[a%r],c=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(Kf.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=Kf),this.curveType==="centripetal"||this.curveType==="chordal"){let u=this.curveType==="chordal"?.5:.25,f=Math.pow(h.distanceToSquared(m),u),g=Math.pow(m.distanceToSquared(c),u),p=Math.pow(c.distanceToSquared(d),u);g<1e-4&&(g=1),f<1e-4&&(f=g),p<1e-4&&(p=g),Wh.initNonuniformCatmullRom(h.x,m.x,c.x,d.x,f,g,p),Gh.initNonuniformCatmullRom(h.y,m.y,c.y,d.y,f,g,p),Xh.initNonuniformCatmullRom(h.z,m.z,c.z,d.z,f,g,p)}else this.curveType==="catmullrom"&&(Wh.initCatmullRom(h.x,m.x,c.x,d.x,this.tension),Gh.initCatmullRom(h.y,m.y,c.y,d.y,this.tension),Xh.initCatmullRom(h.z,m.z,c.z,d.z,this.tension));return n.set(Wh.calc(l),Gh.calc(l),Xh.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new I().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function jf(i,t,e,n,s){let r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Jp(i,t){let e=1-i;return e*e*t}function tm(i,t){return 2*(1-i)*i*t}function em(i,t){return i*i*t}function Bo(i,t,e,n){return Jp(i,t)+tm(i,e)+em(i,n)}function nm(i,t){let e=1-i;return e*e*e*t}function im(i,t){let e=1-i;return 3*e*e*i*t}function sm(i,t){return 3*(1-i)*i*i*t}function rm(i,t){return i*i*i*t}function Vo(i,t,e,n,s){return nm(i,t)+im(i,e)+sm(i,n)+rm(i,s)}var Qo=class extends _i{constructor(t=new At,e=new At,n=new At,s=new At){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,s.x,r.x,o.x,a.x),Vo(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Gc=class extends _i{constructor(t=new I,e=new I,n=new I,s=new I){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Vo(t,s.x,r.x,o.x,a.x),Vo(t,s.y,r.y,o.y,a.y),Vo(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jo=class extends _i{constructor(t=new At,e=new At){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new At){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new At){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},er=class extends _i{constructor(t=new I,e=new I){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new I){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new I){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Jo=class extends _i{constructor(t=new At,e=new At,n=new At){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new At){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bo(t,s.x,r.x,o.x),Bo(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ta=class extends _i{constructor(t=new I,e=new I,n=new I){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new I){let n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(Bo(t,s.x,r.x,o.x),Bo(t,s.y,r.y,o.y),Bo(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ea=class extends _i{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new At){let n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],h=s[o],d=s[o>s.length-2?s.length-1:o+1],m=s[o>s.length-3?s.length-1:o+2];return n.set(jf(a,l.x,h.x,d.x,m.x),jf(a,l.y,h.y,d.y,m.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new At().fromArray(s))}return this}},Xc=Object.freeze({__proto__:null,ArcCurve:Wc,CatmullRomCurve3:ln,CubicBezierCurve:Qo,CubicBezierCurve3:Gc,EllipseCurve:Qr,LineCurve:jo,LineCurve3:er,QuadraticBezierCurve:Jo,QuadraticBezierCurve3:ta,SplineCurve:ea}),Hc=class extends _i{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let o=s[r]-n,a=this.curves[r],l=a.getLength(),h=l===0?0:1-o/l;return a.getPointAt(h,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let h=0;h<l.length;h++){let d=l[h];n&&n.equals(d)||(e.push(d),n=d)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Xc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},ks=class extends Hc{constructor(t){super(),this.type="Path",this.currentPoint=new At,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new jo(this.currentPoint.clone(),new At(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Jo(this.currentPoint.clone(),new At(t,e),new At(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,o){let a=new Qo(this.currentPoint.clone(),new At(t,e),new At(n,s),new At(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new ea(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,n,s,r,o),this}absarc(t,e,n,s,r,o){return this.absellipse(t,e,n,n,s,r,o),this}ellipse(t,e,n,s,r,o,a,l){let h=this.currentPoint.x,d=this.currentPoint.y;return this.absellipse(t+h,e+d,n,s,r,o,a,l),this}absellipse(t,e,n,s,r,o,a,l){let h=new Qr(t,e,n,s,r,o,a,l);if(this.curves.length>0){let m=h.getPoint(0);m.equals(this.currentPoint)||this.lineTo(m.x,m.y)}this.curves.push(h);let d=h.getPoint(1);return this.currentPoint.copy(d),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yn=class extends ks{constructor(t){super(t),this.uuid=Hs(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new ks().fromJSON(s))}return this}};function om(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=Kd(i,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,h;if(n&&(r=um(i,t,r,e)),i.length>80*e){a=i[0],l=i[1];let d=a,m=l;for(let c=e;c<s;c+=e){let u=i[c],f=i[c+1];u<a&&(a=u),f<l&&(l=f),u>d&&(d=u),f>m&&(m=f)}h=Math.max(d-a,m-l),h=h!==0?32767/h:0}return na(r,o,e,a,l,h,0),o}function Kd(i,t,e,n,s){let r;if(s===wm(i,t,e,n)>0)for(let o=t;o<e;o+=n)r=Jf(o/n|0,i[o],i[o+1],r);else for(let o=e-n;o>=t;o-=n)r=Jf(o/n|0,i[o],i[o+1],r);return r&&jr(r,r.next)&&(sa(r),r=r.next),r}function nr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(jr(e,e.next)||Sn(e.prev,e,e.next)===0)){if(sa(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function na(i,t,e,n,s,r,o){if(!i)return;!o&&r&&gm(i,n,s,r);let a=i;for(;i.prev!==i.next;){let l=i.prev,h=i.next;if(r?cm(i,n,s,r):am(i)){t.push(l.i,i.i,h.i),sa(i),i=h.next,a=h.next;continue}if(i=h,i===a){o?o===1?(i=lm(nr(i),t),na(i,t,e,n,s,r,2)):o===2&&hm(i,t,e,n,s,r):na(nr(i),t,e,n,s,r,1);break}}}function am(i){let t=i.prev,e=i,n=i.next;if(Sn(t,e,n)>=0)return!1;let s=t.x,r=e.x,o=n.x,a=t.y,l=e.y,h=n.y,d=Math.min(s,r,o),m=Math.min(a,l,h),c=Math.max(s,r,o),u=Math.max(a,l,h),f=n.next;for(;f!==t;){if(f.x>=d&&f.x<=c&&f.y>=m&&f.y<=u&&ko(s,a,r,l,o,h,f.x,f.y)&&Sn(f.prev,f,f.next)>=0)return!1;f=f.next}return!0}function cm(i,t,e,n){let s=i.prev,r=i,o=i.next;if(Sn(s,r,o)>=0)return!1;let a=s.x,l=r.x,h=o.x,d=s.y,m=r.y,c=o.y,u=Math.min(a,l,h),f=Math.min(d,m,c),g=Math.max(a,l,h),p=Math.max(d,m,c),_=Qh(u,f,t,e,n),y=Qh(g,p,t,e,n),w=i.prevZ,v=i.nextZ;for(;w&&w.z>=_&&v&&v.z<=y;){if(w.x>=u&&w.x<=g&&w.y>=f&&w.y<=p&&w!==s&&w!==o&&ko(a,d,l,m,h,c,w.x,w.y)&&Sn(w.prev,w,w.next)>=0||(w=w.prevZ,v.x>=u&&v.x<=g&&v.y>=f&&v.y<=p&&v!==s&&v!==o&&ko(a,d,l,m,h,c,v.x,v.y)&&Sn(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;w&&w.z>=_;){if(w.x>=u&&w.x<=g&&w.y>=f&&w.y<=p&&w!==s&&w!==o&&ko(a,d,l,m,h,c,w.x,w.y)&&Sn(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;v&&v.z<=y;){if(v.x>=u&&v.x<=g&&v.y>=f&&v.y<=p&&v!==s&&v!==o&&ko(a,d,l,m,h,c,v.x,v.y)&&Sn(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function lm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!jr(n,s)&&jd(n,e,e.next,s)&&ia(n,s)&&ia(s,n)&&(t.push(n.i,e.i,s.i),sa(e),sa(e.next),e=i=s),e=e.next}while(e!==i);return nr(e)}function hm(i,t,e,n,s,r){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&ym(o,a)){let l=Jd(o,a);o=nr(o,o.next),l=nr(l,l.next),na(o,t,e,n,s,r,0),na(l,t,e,n,s,r,0);return}a=a.next}o=o.next}while(o!==i)}function um(i,t,e,n){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*n,l=r<o-1?t[r+1]*n:i.length,h=Kd(i,a,l,n,!1);h===h.next&&(h.steiner=!0),s.push(xm(h))}s.sort(fm);for(let r=0;r<s.length;r++)e=dm(s[r],e);return e}function fm(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function dm(i,t){let e=pm(i,t);if(!e)return t;let n=Jd(e,i);return nr(n,n.next),nr(e,e.next)}function pm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,o;if(jr(i,e))return e;do{if(jr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let m=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(m<=n&&m>r&&(r=m,o=e.x<e.next.x?e:e.next,m===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,h=o.y,d=1/0;e=o;do{if(n>=e.x&&e.x>=l&&n!==e.x&&Qd(s<h?n:r,s,l,h,s<h?r:n,s,e.x,e.y)){let m=Math.abs(s-e.y)/(n-e.x);ia(e,i)&&(m<d||m===d&&(e.x>o.x||e.x===o.x&&mm(o,e)))&&(o=e,d=m)}e=e.next}while(e!==a);return o}function mm(i,t){return Sn(i.prev,i,t.prev)<0&&Sn(t.next,i,i.next)<0}function gm(i,t,e,n){let s=i;do s.z===0&&(s.z=Qh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,_m(s)}function _m(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let o=n,a=0;for(let h=0;h<e&&(a++,o=o.nextZ,!!o);h++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||n.z<=o.z)?(s=n,n=n.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=o}r.nextZ=null,e*=2}while(t>1);return i}function Qh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function xm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function Qd(i,t,e,n,s,r,o,a){return(s-o)*(t-a)>=(i-o)*(r-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(n-a)}function ko(i,t,e,n,s,r,o,a){return!(i===o&&t===a)&&Qd(i,t,e,n,s,r,o,a)}function ym(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!vm(i,t)&&(ia(i,t)&&ia(t,i)&&Mm(i,t)&&(Sn(i.prev,i,t.prev)||Sn(i,t.prev,t))||jr(i,t)&&Sn(i.prev,i,i.next)>0&&Sn(t.prev,t,t.next)>0)}function Sn(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function jr(i,t){return i.x===t.x&&i.y===t.y}function jd(i,t,e,n){let s=gc(Sn(i,t,e)),r=gc(Sn(i,t,n)),o=gc(Sn(e,n,i)),a=gc(Sn(e,n,t));return!!(s!==r&&o!==a||s===0&&mc(i,e,t)||r===0&&mc(i,n,t)||o===0&&mc(e,i,n)||a===0&&mc(e,t,n))}function mc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function gc(i){return i>0?1:i<0?-1:0}function vm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&jd(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ia(i,t){return Sn(i.prev,i,i.next)<0?Sn(i,t,i.next)>=0&&Sn(i,i.prev,t)>=0:Sn(i,t,i.prev)<0||Sn(i,i.next,t)<0}function Mm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Jd(i,t){let e=jh(i.i,i.x,i.y),n=jh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Jf(i,t,e,n){let s=jh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function sa(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function jh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function wm(i,t,e,n){let s=0;for(let r=t,o=e-n;r<e;r+=n)s+=(i[o]-i[r])*(i[r+1]+i[o+1]),o=r;return s}var Jh=class{static triangulate(t,e,n=2){return om(t,e,n)}},ii=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];td(t),ed(n,t);let o=t.length;e.forEach(td);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,ed(n,e[l]);let a=Jh.triangulate(n,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function td(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ed(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Hn=class i extends Re{constructor(t=new yn([new At(.5,.5),new At(-.5,.5),new At(-.5,-.5),new At(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let h=t[a];o(h)}this.setAttribute("position",new ce(s,3)),this.setAttribute("uv",new ce(r,2)),this.computeVertexNormals();function o(a){let l=[],h=e.curveSegments!==void 0?e.curveSegments:12,d=e.steps!==void 0?e.steps:1,m=e.depth!==void 0?e.depth:1,c=e.bevelEnabled!==void 0?e.bevelEnabled:!0,u=e.bevelThickness!==void 0?e.bevelThickness:.2,f=e.bevelSize!==void 0?e.bevelSize:u-.1,g=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,_=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:Sm,w,v=!1,E,M,x,S;if(_){w=_.getSpacedPoints(d),v=!0,c=!1;let xt=_.isCatmullRomCurve3?_.closed:!1;E=_.computeFrenetFrames(d,xt),M=new I,x=new I,S=new I}c||(p=0,u=0,f=0,g=0);let R=a.extractPoints(h),C=R.shape,P=R.holes;!ii.isClockWise(C)&&(C=C.reverse());for(let xt=0,Nt=P.length;xt<Nt;xt++){let Ft=P[xt];ii.isClockWise(Ft)&&(P[xt]=Ft.reverse())}function k(xt){let Ft=10000000000000001e-36,ae=xt[0];for(let Ot=1;Ot<=xt.length;Ot++){let Ee=Ot%xt.length,we=xt[Ee],Z=we.x-ae.x,qt=we.y-ae.y,ee=Z*Z+qt*qt,U=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(ae.x),Math.abs(ae.y)),Ut=Ft*U*U;if(ee<=Ut){xt.splice(Ee,1),Ot--;continue}ae=we}}k(C),P.forEach(k);let q=P.length,J=C;for(let xt=0;xt<q;xt++){let Nt=P[xt];C=C.concat(Nt)}function ht(xt,Nt,Ft){return Nt||ke("ExtrudeGeometry: vec does not exist"),xt.clone().addScaledVector(Nt,Ft)}let Q=C.length;function ot(xt,Nt,Ft){let ae,Ot,Ee,we=xt.x-Nt.x,Z=xt.y-Nt.y,qt=Ft.x-xt.x,ee=Ft.y-xt.y,U=we*we+Z*Z,Ut=we*ee-Z*qt;if(Math.abs(Ut)>Number.EPSILON){let Gt=Math.sqrt(U),Jt=Math.sqrt(qt*qt+ee*ee),gt=Nt.x-Z/Gt,Lt=Nt.y+we/Gt,It=Ft.x-ee/Jt,kt=Ft.y+qt/Jt,D=((It-gt)*ee-(kt-Lt)*qt)/(we*ee-Z*qt);ae=gt+we*D-xt.x,Ot=Lt+Z*D-xt.y;let b=ae*ae+Ot*Ot;if(b<=2)return new At(ae,Ot);Ee=Math.sqrt(b/2)}else{let Gt=!1;we>Number.EPSILON?qt>Number.EPSILON&&(Gt=!0):we<-Number.EPSILON?qt<-Number.EPSILON&&(Gt=!0):Math.sign(Z)===Math.sign(ee)&&(Gt=!0),Gt?(ae=-Z,Ot=we,Ee=Math.sqrt(U)):(ae=we,Ot=Z,Ee=Math.sqrt(U/2))}return new At(ae/Ee,Ot/Ee)}let W=[];for(let xt=0,Nt=J.length,Ft=Nt-1,ae=xt+1;xt<Nt;xt++,Ft++,ae++)Ft===Nt&&(Ft=0),ae===Nt&&(ae=0),W[xt]=ot(J[xt],J[Ft],J[ae]);let O=[],B,H=W.concat();for(let xt=0,Nt=q;xt<Nt;xt++){let Ft=P[xt];B=[];for(let ae=0,Ot=Ft.length,Ee=Ot-1,we=ae+1;ae<Ot;ae++,Ee++,we++)Ee===Ot&&(Ee=0),we===Ot&&(we=0),B[ae]=ot(Ft[ae],Ft[Ee],Ft[we]);O.push(B),H=H.concat(B)}let nt;if(p===0)nt=ii.triangulateShape(J,P);else{let xt=[],Nt=[];for(let Ft=0;Ft<p;Ft++){let ae=Ft/p,Ot=u*Math.cos(ae*Math.PI/2),Ee=f*Math.sin(ae*Math.PI/2)+g;for(let we=0,Z=J.length;we<Z;we++){let qt=ht(J[we],W[we],Ee);Vt(qt.x,qt.y,-Ot),ae===0&&xt.push(qt)}for(let we=0,Z=q;we<Z;we++){let qt=P[we];B=O[we];let ee=[];for(let U=0,Ut=qt.length;U<Ut;U++){let Gt=ht(qt[U],B[U],Ee);Vt(Gt.x,Gt.y,-Ot),ae===0&&ee.push(Gt)}ae===0&&Nt.push(ee)}}nt=ii.triangulateShape(xt,Nt)}let V=nt.length,ft=f+g;for(let xt=0;xt<Q;xt++){let Nt=c?ht(C[xt],H[xt],ft):C[xt];v?(x.copy(E.normals[0]).multiplyScalar(Nt.x),M.copy(E.binormals[0]).multiplyScalar(Nt.y),S.copy(w[0]).add(x).add(M),Vt(S.x,S.y,S.z)):Vt(Nt.x,Nt.y,0)}for(let xt=1;xt<=d;xt++)for(let Nt=0;Nt<Q;Nt++){let Ft=c?ht(C[Nt],H[Nt],ft):C[Nt];v?(x.copy(E.normals[xt]).multiplyScalar(Ft.x),M.copy(E.binormals[xt]).multiplyScalar(Ft.y),S.copy(w[xt]).add(x).add(M),Vt(S.x,S.y,S.z)):Vt(Ft.x,Ft.y,m/d*xt)}for(let xt=p-1;xt>=0;xt--){let Nt=xt/p,Ft=u*Math.cos(Nt*Math.PI/2),ae=f*Math.sin(Nt*Math.PI/2)+g;for(let Ot=0,Ee=J.length;Ot<Ee;Ot++){let we=ht(J[Ot],W[Ot],ae);Vt(we.x,we.y,m+Ft)}for(let Ot=0,Ee=P.length;Ot<Ee;Ot++){let we=P[Ot];B=O[Ot];for(let Z=0,qt=we.length;Z<qt;Z++){let ee=ht(we[Z],B[Z],ae);v?Vt(ee.x,ee.y+w[d-1].y,w[d-1].x+Ft):Vt(ee.x,ee.y,m+Ft)}}}wt(),bt();function wt(){let xt=s.length/3;if(c){let Nt=0,Ft=Q*Nt;for(let ae=0;ae<V;ae++){let Ot=nt[ae];Pt(Ot[2]+Ft,Ot[1]+Ft,Ot[0]+Ft)}Nt=d+p*2,Ft=Q*Nt;for(let ae=0;ae<V;ae++){let Ot=nt[ae];Pt(Ot[0]+Ft,Ot[1]+Ft,Ot[2]+Ft)}}else{for(let Nt=0;Nt<V;Nt++){let Ft=nt[Nt];Pt(Ft[2],Ft[1],Ft[0])}for(let Nt=0;Nt<V;Nt++){let Ft=nt[Nt];Pt(Ft[0]+Q*d,Ft[1]+Q*d,Ft[2]+Q*d)}}n.addGroup(xt,s.length/3-xt,0)}function bt(){let xt=s.length/3,Nt=0;Dt(J,Nt),Nt+=J.length;for(let Ft=0,ae=P.length;Ft<ae;Ft++){let Ot=P[Ft];Dt(Ot,Nt),Nt+=Ot.length}n.addGroup(xt,s.length/3-xt,1)}function Dt(xt,Nt){let Ft=xt.length;for(;--Ft>=0;){let ae=Ft,Ot=Ft-1;Ot<0&&(Ot=xt.length-1);for(let Ee=0,we=d+p*2;Ee<we;Ee++){let Z=Q*Ee,qt=Q*(Ee+1),ee=Nt+ae+Z,U=Nt+Ot+Z,Ut=Nt+Ot+qt,Gt=Nt+ae+qt;te(ee,U,Ut,Gt)}}}function Vt(xt,Nt,Ft){l.push(xt),l.push(Nt),l.push(Ft)}function Pt(xt,Nt,Ft){ue(xt),ue(Nt),ue(Ft);let ae=s.length/3,Ot=y.generateTopUV(n,s,ae-3,ae-2,ae-1);_e(Ot[0]),_e(Ot[1]),_e(Ot[2])}function te(xt,Nt,Ft,ae){ue(xt),ue(Nt),ue(ae),ue(Nt),ue(Ft),ue(ae);let Ot=s.length/3,Ee=y.generateSideWallUV(n,s,Ot-6,Ot-3,Ot-2,Ot-1);_e(Ee[0]),_e(Ee[1]),_e(Ee[3]),_e(Ee[1]),_e(Ee[2]),_e(Ee[3])}function ue(xt){s.push(l[xt*3+0]),s.push(l[xt*3+1]),s.push(l[xt*3+2])}function _e(xt){r.push(xt.x),r.push(xt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return bm(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];n.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Xc[s.type]().fromJSON(s)),new i(n,t.options)}},Sm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],o=t[e*3+1],a=t[n*3],l=t[n*3+1],h=t[s*3],d=t[s*3+1];return[new At(r,o),new At(a,l),new At(h,d)]},generateSideWallUV:function(i,t,e,n,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],h=t[n*3],d=t[n*3+1],m=t[n*3+2],c=t[s*3],u=t[s*3+1],f=t[s*3+2],g=t[r*3],p=t[r*3+1],_=t[r*3+2];return Math.abs(a-d)<Math.abs(o-h)?[new At(o,1-l),new At(h,1-m),new At(c,1-f),new At(g,1-_)]:[new At(a,1-l),new At(d,1-m),new At(u,1-f),new At(p,1-_)]}};function bm(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Ms=class i extends Re{constructor(t=[new At(0,-.5),new At(.5,0),new At(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=qe(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],h=[],d=1/e,m=new I,c=new At,u=new I,f=new I,g=new I,p=0,_=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,_=t[y+1].y-t[y].y,u.x=_*1,u.y=-p,u.z=_*0,g.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:g.normalize(),l.push(g.x,g.y,g.z);break;default:p=t[y+1].x-t[y].x,_=t[y+1].y-t[y].y,u.x=_*1,u.y=-p,u.z=_*0,f.copy(u),u.x+=g.x,u.y+=g.y,u.z+=g.z,u.normalize(),l.push(u.x,u.y,u.z),g.copy(f)}for(let y=0;y<=e;y++){let w=n+y*d*s,v=Math.sin(w),E=Math.cos(w);for(let M=0;M<=t.length-1;M++){m.x=t[M].x*v,m.y=t[M].y,m.z=t[M].x*E,o.push(m.x,m.y,m.z),c.x=y/e,c.y=M/(t.length-1),a.push(c.x,c.y);let x=l[3*M+0]*v,S=l[3*M+1],R=l[3*M+0]*E;h.push(x,S,R)}}for(let y=0;y<e;y++)for(let w=0;w<t.length-1;w++){let v=w+y*t.length,E=v,M=v+t.length,x=v+t.length+1,S=v+1;r.push(E,M,S),r.push(x,S,M)}this.setIndex(r),this.setAttribute("position",new ce(o,3)),this.setAttribute("uv",new ce(a,2)),this.setAttribute("normal",new ce(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Ve=class i extends Re{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),h=a+1,d=l+1,m=t/a,c=e/l,u=[],f=[],g=[],p=[];for(let _=0;_<d;_++){let y=_*c-o;for(let w=0;w<h;w++){let v=w*m-r;f.push(v,-y,0),g.push(0,0,1),p.push(w/a),p.push(1-_/l)}}for(let _=0;_<l;_++)for(let y=0;y<a;y++){let w=y+h*_,v=y+h*(_+1),E=y+1+h*(_+1),M=y+1+h*_;u.push(w,v,M),u.push(v,E,M)}this.setIndex(u),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(g,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Ci=class i extends Re{constructor(t=new yn([new At(0,.5),new At(-.5,-.5),new At(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)h(t);else for(let d=0;d<t.length;d++)h(t[d]),this.addGroup(a,l,d),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new ce(s,3)),this.setAttribute("normal",new ce(r,3)),this.setAttribute("uv",new ce(o,2));function h(d){let m=s.length/3,c=d.extractPoints(e),u=c.shape,f=c.holes;ii.isClockWise(u)===!1&&(u=u.reverse());for(let p=0,_=f.length;p<_;p++){let y=f[p];ii.isClockWise(y)===!0&&(f[p]=y.reverse())}let g=ii.triangulateShape(u,f);for(let p=0,_=f.length;p<_;p++){let y=f[p];u=u.concat(y)}for(let p=0,_=u.length;p<_;p++){let y=u[p];s.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let p=0,_=g.length;p<_;p++){let y=g[p],w=y[0]+m,v=y[1]+m,E=y[2]+m;n.push(w,v,E),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Em(e,t)}static fromJSON(t,e){let n=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];n.push(o)}return new i(n,t.curveSegments)}};function Em(i,t){if(t.shapes=[],Array.isArray(i))for(let e=0,n=i.length;e<n;e++){let s=i[e];t.shapes.push(s.uuid)}else t.shapes.push(i.uuid);return t}var En=class i extends Re{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),h=0,d=[],m=new I,c=new I,u=[],f=[],g=[],p=[];for(let _=0;_<=n;_++){let y=[],w=_/n,v=o+w*a,E=t*Math.cos(v),M=Math.sqrt(t*t-E*E),x=0;_===0&&o===0?x=.5/e:_===n&&l===Math.PI&&(x=-.5/e);for(let S=0;S<=e;S++){let R=S/e,C=s+R*r;m.x=-M*Math.cos(C),m.y=E,m.z=M*Math.sin(C),f.push(m.x,m.y,m.z),c.copy(m).normalize(),g.push(c.x,c.y,c.z),p.push(R+x,1-w),y.push(h++)}d.push(y)}for(let _=0;_<n;_++)for(let y=0;y<e;y++){let w=d[_][y+1],v=d[_][y],E=d[_+1][y],M=d[_+1][y+1];(_!==0||o>0)&&u.push(w,v,M),(_!==n-1||l<Math.PI)&&u.push(v,E,M)}this.setIndex(u),this.setAttribute("position",new ce(f,3)),this.setAttribute("normal",new ce(g,3)),this.setAttribute("uv",new ce(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ws=class i extends Re{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},n=Math.floor(n),s=Math.floor(s);let l=[],h=[],d=[],m=[],c=new I,u=new I,f=new I;for(let g=0;g<=n;g++){let p=o+g/n*a;for(let _=0;_<=s;_++){let y=_/s*r;u.x=(t+e*Math.cos(p))*Math.cos(y),u.y=(t+e*Math.cos(p))*Math.sin(y),u.z=e*Math.sin(p),h.push(u.x,u.y,u.z),c.x=t*Math.cos(y),c.y=t*Math.sin(y),f.subVectors(u,c).normalize(),d.push(f.x,f.y,f.z),m.push(_/s),m.push(g/n)}}for(let g=1;g<=n;g++)for(let p=1;p<=s;p++){let _=(s+1)*g+p-1,y=(s+1)*(g-1)+p-1,w=(s+1)*(g-1)+p,v=(s+1)*g+p;l.push(_,y,v),l.push(y,w,v)}this.setIndex(l),this.setAttribute("position",new ce(h,3)),this.setAttribute("normal",new ce(d,3)),this.setAttribute("uv",new ce(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var hn=class i extends Re{constructor(t=new ta(new I(-1,-1,0),new I(-1,1,0),new I(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new I,l=new I,h=new At,d=new I,m=[],c=[],u=[],f=[];g(),this.setIndex(f),this.setAttribute("position",new ce(m,3)),this.setAttribute("normal",new ce(c,3)),this.setAttribute("uv",new ce(u,2));function g(){for(let w=0;w<e;w++)p(w);p(r===!1?e:0),y(),_()}function p(w){d=t.getPointAt(w/e,d);let v=o.normals[w],E=o.binormals[w];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,S=Math.sin(x),R=-Math.cos(x);l.x=R*v.x+S*E.x,l.y=R*v.y+S*E.y,l.z=R*v.z+S*E.z,l.normalize(),c.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,m.push(a.x,a.y,a.z)}}function _(){for(let w=1;w<=e;w++)for(let v=1;v<=s;v++){let E=(s+1)*(w-1)+(v-1),M=(s+1)*w+(v-1),x=(s+1)*w+v,S=(s+1)*(w-1)+v;f.push(E,M,S),f.push(M,x,S)}}function y(){for(let w=0;w<=e;w++)for(let v=0;v<=s;v++)h.x=w/e,h.y=v/s,u.push(h.x,h.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Xc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ur(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(nd(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(nd(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function Jn(i){let t={};for(let e=0;e<i.length;e++){let n=ur(i[e]);for(let s in n)t[s]=n[s]}return t}function nd(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Tm(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Iu(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Qe.workingColorSpace}var fr={clone:ur,merge:Jn},Am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Li{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Am,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=Tm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new $t().setHex(s.value);break;case"v2":this.uniforms[n].value=new At().fromArray(s.value);break;case"v3":this.uniforms[n].value=new I().fromArray(s.value);break;case"v4":this.uniforms[n].value=new un().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Le().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Se().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},qc=class extends on{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Kt=class extends Li{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new $t(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new $t(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Gl,this.normalScale=new At(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},ir=class extends Kt{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new At(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new $t(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new $t(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new $t(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return qe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Ti('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var sr=class extends Li{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Od,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Yc=class extends Li{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Or(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function _c(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Bs=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},$c=class extends Bs{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Yh,endingEnd:Yh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case $h:r=t,a=2*e-n;break;case Zh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case $h:o=t,l=2*n-e;break;case Zh:o=1,l=n+s[1]-s[0];break;default:o=t-1,l=e}let h=(n-e)*.5,d=this.valueSize;this._weightPrev=h/(e-a),this._weightNext=h/(l-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,d=this._offsetPrev,m=this._offsetNext,c=this._weightPrev,u=this._weightNext,f=(n-e)/(s-e),g=f*f,p=g*f,_=-c*p+2*c*g-c*f,y=(1+c)*p+(-1.5-2*c)*g+(-.5+c)*f+1,w=(-1-u)*p+(1.5+u)*g+.5*f,v=u*p-u*g;for(let E=0;E!==a;++E)r[E]=_*o[d+E]+y*o[h+E]+w*o[l+E]+v*o[m+E];return r}},Zc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,d=(n-e)/(s-e),m=1-d;for(let c=0;c!==a;++c)r[c]=o[h+c]*m+o[l+c]*d;return r}},Kc=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Qc=class extends Bs{interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,h=l-a,d=this.inTangents,m=this.outTangents;if(!d||!m){let f=(n-e)/(s-e),g=1-f;for(let p=0;p!==a;++p)r[p]=o[h+p]*g+o[l+p]*f;return r}let c=a*2,u=t-1;for(let f=0;f!==a;++f){let g=o[h+f],p=o[l+f],_=u*c+f*2,y=m[_],w=m[_+1],v=t*c+f*2,E=d[v],M=d[v+1],x=Rm(n,e,y,E,s);r[f]=t0(x,g,w,M,p)}return r}};function t0(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Cm(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Rm(i,t,e,n,s){let r=(i-t)/(s-t);for(let o=0;o<8;o++){let a=t0(r,t,e,n,s)-i;if(Math.abs(a)<1e-10)break;let l=Cm(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var xi=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Or(e,this.TimeBufferType),this.values=Or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Or(t.times,Array),values:Or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),_c(t.settings)&&(n.settings={inTangents:Or(t.settings.inTangents,Array),outTangents:Or(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Kc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Qc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Lo:e=this.InterpolantFactoryMethodDiscrete;break;case Uc:e=this.InterpolantFactoryMethodLinear;break;case Mc:e=this.InterpolantFactoryMethodSmooth;break;case qh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Be("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Lo;case this.InterpolantFactoryMethodLinear:return Uc;case this.InterpolantFactoryMethodSmooth:return Mc;case this.InterpolantFactoryMethodBezier:return qh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;_c(this.settings)&&(id(this.settings.inTangents,t),id(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;_c(this.settings)&&(sd(this.settings.inTangents,t),sd(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ke("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(ke("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){ke("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ke("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&Ip(s))for(let a=0,l=s.length;a!==l;++a){let h=s[a];if(isNaN(h)){ke("KeyframeTrack: Value is not a valid number.",this,a,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mc,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,h=t[a],d=t[a+1];if(h!==d&&(a!==1||h!==t[0]))if(s)l=!0;else{let m=a*n,c=m-n,u=m+n;for(let f=0;f!==n;++f){let g=e[m+f];if(g!==e[c+f]||g!==e[u+f]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let m=a*n,c=o*n;for(let u=0;u!==n;++u)e[c+u]=e[m+u]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,l=o*n,h=0;h!==n;++h)e[l+h]=e[a+h];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,_c(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function id(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function sd(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}xi.prototype.ValueTypeName="";xi.prototype.TimeBufferType=Float32Array;xi.prototype.ValueBufferType=Float32Array;xi.prototype.DefaultInterpolation=Uc;var Vs=class extends xi{constructor(t,e,n){super(t,e,n)}};Vs.prototype.ValueTypeName="bool";Vs.prototype.ValueBufferType=Array;Vs.prototype.DefaultInterpolation=Lo;Vs.prototype.InterpolantFactoryMethodLinear=void 0;Vs.prototype.InterpolantFactoryMethodSmooth=void 0;var jc=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}};jc.prototype.ValueTypeName="color";var Jc=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}};Jc.prototype.ValueTypeName="number";var tl=class extends Bs{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(s-e),h=t*a;for(let d=h+a;h!==d;h+=4)je.slerpFlat(r,0,o,h-a,o,h,l);return r}},ra=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new tl(this.times,this.values,this.getValueSize(),t)}};ra.prototype.ValueTypeName="quaternion";ra.prototype.InterpolantFactoryMethodSmooth=void 0;var Ls=class extends xi{constructor(t,e,n){super(t,e,n)}};Ls.prototype.ValueTypeName="string";Ls.prototype.ValueBufferType=Array;Ls.prototype.DefaultInterpolation=Lo;Ls.prototype.InterpolantFactoryMethodLinear=void 0;Ls.prototype.InterpolantFactoryMethodSmooth=void 0;var el=class extends xi{constructor(t,e,n,s){super(t,e,n,s)}};el.prototype.ValueTypeName="vector";var Sc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(rd(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!rd(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function rd(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var nl=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),l?l(d):d},this.setURLModifier=function(d){return l=d,this},this.addHandler=function(d,m){return h.push(d,m),this},this.removeHandler=function(d){let m=h.indexOf(d);return m!==-1&&h.splice(m,2),this},this.getHandler=function(d){for(let m=0,c=h.length;m<c;m+=2){let u=h[m],f=h[m+1];if(u.global&&(u.lastIndex=0),u.test(d))return f}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},e0=new nl,Jr=class{constructor(t){this.manager=t!==void 0?t:e0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Jr.DEFAULT_MATERIAL_NAME="__DEFAULT";var Nr=new WeakMap,il=class extends Jr{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,o=Sc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(o),r.manager.itemEnd(t)},0);else{let m=Nr.get(o);m===void 0&&(m=[],Nr.set(o,m)),m.push({onLoad:e,onError:s})}return o}let a=zr("img");function l(){d(),e&&e(this);let m=Nr.get(this)||[];for(let c=0;c<m.length;c++){let u=m[c];u.onLoad&&u.onLoad(this)}Nr.delete(this),r.manager.itemEnd(t)}function h(m){d(),s&&s(m),Sc.remove(`image:${t}`);let c=Nr.get(this)||[];for(let u=0;u<c.length;u++){let f=c[u];f.onError&&f.onError(m)}Nr.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function d(){a.removeEventListener("load",l,!1),a.removeEventListener("error",h,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Sc.add(`image:${t}`,a),r.manager.itemStart(t),a.fetchPriority=this.priority,a.src=t,a}};var rr=class extends Jr{constructor(t){super(t)}load(t,e,n,s){let r=new jn,o=new il(this.manager);return o.setPriority(this.priority),o.setCache(this.cache),o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){r.image=a,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},to=class extends Xn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new $t(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},or=class extends to{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new $t(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},Hh=new Se,od=new I,ad=new I,oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new At(512,512),this.mapType=li,this.map=null,this.mapPass=null,this.matrix=new Se,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Os,this._frameExtents=new At(1,1),this._viewportCount=1,this._viewports=[new un(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;od.setFromMatrixPosition(t.matrixWorld),e.position.copy(od),ad.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ad),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){Hh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Hh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,h=s?s.y/r.y:0;t.coordinateSystem===Lr||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+h,0,0,.5,.5,0,0,0,1),e.multiply(Hh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},xc=new I,yc=new je,$i=new I,aa=class extends Xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Se,this.projectionMatrix=new Se,this.projectionMatrixInverse=new Se,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(xc,yc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,yc,$i.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(xc,yc,$i),$i.x===1&&$i.y===1&&$i.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(xc,yc,$i.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Us=new I,cd=new At,ld=new At,Qn=class extends aa{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Pc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(_h*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Pc*2*Math.atan(Math.tan(_h*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Us.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Us.x,Us.y).multiplyScalar(-t/Us.z),Us.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Us.x,Us.y).multiplyScalar(-t/Us.z)}getViewSize(t,e){return this.getViewBounds(t,cd,ld),e.subVectors(ld,cd)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(_h*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/h,s*=o.width/l,n*=o.height/h}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var tu=class extends oa{constructor(){super(new Qn(90,1,.5,500)),this.isPointLightShadow=!0}},si=class extends to{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new tu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ar=class extends aa{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},eu=class extends oa{constructor(){super(new ar(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends to{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xn.DEFAULT_UP),this.updateMatrix(),this.target=new Xn,this.shadow=new eu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Fr=-90,kr=1,eo=class extends Xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Qn(Fr,kr,t,e);s.layers=this.layers,this.add(s);let r=new Qn(Fr,kr,t,e);r.layers=this.layers,this.add(r);let o=new Qn(Fr,kr,t,e);o.layers=this.layers,this.add(o);let a=new Qn(Fr,kr,t,e);a.layers=this.layers,this.add(a);let l=new Qn(Fr,kr,t,e);l.layers=this.layers,this.add(l);let h=new Qn(Fr,kr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(let h of e)this.remove(h);if(t===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Lr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,h,d]=this.children,m=t.getRenderTarget(),c=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),f=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),n.texture.mipmapsAutoUpdate=g,t.setRenderTarget(n,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,d),t.setRenderTarget(m,c,u),t.xr.enabled=f,n.texture.needsPMREMUpdate=!0}},sl=class extends Qn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}},ca=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(t){this._document=t,t.hidden!==void 0&&(this._pageVisibilityHandler=Im.bind(this),t.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(t){return this._timescale=t,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(t){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(t!==void 0?t:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function Im(){this._document.hidden===!1&&this.reset()}var Uu="\\[\\]\\.:\\/",Um=new RegExp("["+Uu+"]","g"),Pu="[^"+Uu+"]",Pm="[^"+Uu.replace("\\.","")+"]",Om=/((?:WC+[\/:])*)/.source.replace("WC",Pu),Nm=/(WCOD+)?/.source.replace("WCOD",Pm),Fm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pu),km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pu),Bm=new RegExp("^"+Om+Nm+Fm+km+"$"),Vm=["material","materials","bones","map"],vc=["__proto__","constructor","prototype"],nu=class{constructor(t,e,n){let s=n||mn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},mn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Um,"")}static parseTrackName(t){let e=Bm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Vm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Be("PropertyBinding: No target node found for track: "+this.path+".");return}if(vc.includes(n)||vc.includes(e.objectIndex)||vc.includes(s)||vc.includes(r)){ke("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ke("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ke("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===h){h=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ke("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ke("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){ke("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){ke("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let o=t[s];if(o===void 0){let h=e.nodeName;ke("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ke("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(o[r]===void 0){ke("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mn.Composite=nu;mn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mn.prototype.GetterByBindingType=[mn.prototype._getValue_direct,mn.prototype._getValue_array,mn.prototype._getValue_arrayElement,mn.prototype._getValue_toArray];mn.prototype.SetterByBindingTypeAndVersioning=[[mn.prototype._setValue_direct,mn.prototype._setValue_direct_setNeedsUpdate,mn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_array,mn.prototype._setValue_array_setNeedsUpdate,mn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_arrayElement,mn.prototype._setValue_arrayElement_setNeedsUpdate,mn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mn.prototype._setValue_fromArray,mn.prototype._setValue_fromArray_setNeedsUpdate,mn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var l5=new Float32Array(1);var iu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Ou(i,t,e,n){let s=Lm(n);switch(e){case Su:return i*t;case so:return i*t/s.components*s.byteLength;case ll:return i*t/s.components*s.byteLength;case Xs:return i*t*2/s.components*s.byteLength;case hl:return i*t*2/s.components*s.byteLength;case bu:return i*t*3/s.components*s.byteLength;case yi:return i*t*4/s.components*s.byteLength;case ul:return i*t*4/s.components*s.byteLength;case ua:case fa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case da:case pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dl:case ml:return Math.max(i,16)*Math.max(t,8)/4;case fl:case pl:return Math.max(i,8)*Math.max(t,8)/2;case gl:case _l:case yl:case vl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case xl:case ma:case Ml:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case El:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Tl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Al:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Nl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Fl:case kl:case Bl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Vl:case Ll:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ga:case zl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lm(i){switch(i){case li:case yu:return{byteLength:1,components:1};case io:case vu:case Fn:return{byteLength:2,components:1};case al:case cl:return{byteLength:2,components:4};case zi:case ol:case oi:return{byteLength:4,components:1};case Mu:case wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function S0(){let i=null,t=!1,e=null,n=null;function s(r,o){n=i.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function qm(i){let t=new WeakMap;function e(l,h){let d=l.array,m=l.usage,c=d.byteLength,u=i.createBuffer();i.bindBuffer(h,u),i.bufferData(h,d,m),l.onUploadCallback();let f;if(d instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)f=i.HALF_FLOAT;else if(d instanceof Uint16Array)f=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)f=i.SHORT;else if(d instanceof Uint32Array)f=i.UNSIGNED_INT;else if(d instanceof Int32Array)f=i.INT;else if(d instanceof Int8Array)f=i.BYTE;else if(d instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:u,type:f,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:c}}function n(l,h,d){let m=h.array,c=h.updateRanges;if(i.bindBuffer(d,l),c.length===0)i.bufferSubData(d,0,m);else{c.sort(s);let u=0;for(let f=1;f<c.length;f++){let g=c[u],p=c[f];p.start<=g.start+g.count+1?g.count=Math.max(g.count,p.start+p.count-g.start):(++u,c[u]=p)}c.length=u+1;for(let f=0,g=c.length;f<g;f++){let p=c[f];i.bufferSubData(d,p.start*m.BYTES_PER_ELEMENT,m,p.start,p.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(i.deleteBuffer(h.buffer),t.delete(l))}function a(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let m=t.get(l);(!m||m.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let d=t.get(l);if(d===void 0)t.set(l,e(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(d.buffer,l,h),d.version=l.version}}return{get:r,remove:o,update:a}}var Ym=`#ifdef USE_ALPHAHASH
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
#endif`,Zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Jm=`#ifdef USE_AOMAP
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
#endif`,t2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,e2=`#ifdef USE_BATCHING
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
#endif`,n2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,i2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,s2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,r2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,o2=`#ifdef USE_IRIDESCENCE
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
#endif`,a2=`#ifdef USE_BUMPMAP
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
#endif`,c2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,l2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,h2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,u2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,f2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,d2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,p2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,m2=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,g2=`#define PI 3.141592653589793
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
} // validated`,_2=`vec3 transformedNormal = objectNormal;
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
#endif`,x2=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y2=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v2=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,M2=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,w2="gl_FragColor = linearToOutputTexel( gl_FragColor );",S2=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,b2=`#ifdef USE_ENVMAP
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
#endif`,E2=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,T2=`#ifdef USE_ENVMAP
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
#endif`,A2=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,D2=`#ifdef USE_ENVMAP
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
#endif`,C2=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R2=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I2=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,U2=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,P2=`#ifdef USE_GRADIENTMAP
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
}`,O2=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,N2=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,F2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k2=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,B2=`#ifdef USE_ANISOTROPY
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
#endif`,V2=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,L2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z2=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,W2=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G2=`PhysicalMaterial material;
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
#endif`,X2=`uniform sampler2D dfgLUT;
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
}`,H2=`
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
#endif`,q2=`#if defined( RE_IndirectDiffuse )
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
#endif`,Y2=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$2=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Z2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,K2=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Q2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,j2=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,J2=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ng=`#if defined( USE_POINTS_UV )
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
#endif`,ig=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,og=`#if defined( USE_MORPHCOLORS )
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
#endif`,ag=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cg=`#ifdef USE_MORPHTARGETS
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
#endif`,lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,mg=`#ifdef USE_NORMALMAP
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
#endif`,gg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_g=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xg=`#ifdef USE_CLEARCOATMAP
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
#endif`,vg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Mg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Sg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Eg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ag=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ig=`float getShadowMask() {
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
}`,Ug=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Pg=`#ifdef USE_SKINNING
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
#endif`,Og=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ng=`#ifdef USE_SKINNING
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
#endif`,Fg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Vg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,zg=`#ifdef USE_TRANSMISSION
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
#endif`,Gg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,qg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yg=`uniform sampler2D t2D;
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
}`,Zg=`uniform float backgroundBlurriness;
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
}`,Kg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jg=`#include <common>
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
}`,Jg=`#if DEPTH_PACKING == 3200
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
}`,t3=`#define DISTANCE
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
}`,e3=`#define DISTANCE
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
}`,n3=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,i3=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,s3=`uniform float scale;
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
}`,r3=`uniform vec3 diffuse;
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
}`,o3=`#include <common>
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
}`,a3=`uniform vec3 diffuse;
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
}`,c3=`#define LAMBERT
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
}`,l3=`#define LAMBERT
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
}`,h3=`#define MATCAP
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
}`,u3=`#define MATCAP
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
}`,f3=`#define NORMAL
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
}`,d3=`#define NORMAL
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
}`,p3=`#define PHONG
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
}`,m3=`#define PHONG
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
}`,g3=`#define STANDARD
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
}`,_3=`#define STANDARD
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
}`,x3=`#define TOON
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
}`,y3=`#define TOON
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
}`,v3=`uniform float size;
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
}`,M3=`uniform vec3 diffuse;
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
}`,w3=`#include <common>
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
}`,S3=`uniform vec3 color;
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
}`,b3=`uniform float rotation;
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
}`,E3=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Ym,alphahash_pars_fragment:$m,alphamap_fragment:Zm,alphamap_pars_fragment:Km,alphatest_fragment:Qm,alphatest_pars_fragment:jm,aomap_fragment:Jm,aomap_pars_fragment:t2,batching_pars_vertex:e2,batching_vertex:n2,begin_vertex:i2,beginnormal_vertex:s2,bsdfs:r2,iridescence_fragment:o2,bumpmap_pars_fragment:a2,clipping_planes_fragment:c2,clipping_planes_pars_fragment:l2,clipping_planes_pars_vertex:h2,clipping_planes_vertex:u2,color_fragment:f2,color_pars_fragment:d2,color_pars_vertex:p2,color_vertex:m2,common:g2,defaultnormal_vertex:_2,displacementmap_pars_vertex:x2,displacementmap_vertex:y2,emissivemap_fragment:v2,emissivemap_pars_fragment:M2,colorspace_fragment:w2,colorspace_pars_fragment:S2,envmap_fragment:b2,envmap_common_pars_fragment:E2,envmap_pars_fragment:T2,envmap_pars_vertex:A2,envmap_physical_pars_fragment:B2,envmap_vertex:D2,fog_vertex:C2,fog_pars_vertex:R2,fog_fragment:I2,fog_pars_fragment:U2,gradientmap_pars_fragment:P2,lightmap_pars_fragment:O2,lights_lambert_fragment:N2,lights_lambert_pars_fragment:F2,lights_pars_begin:k2,lights_toon_fragment:V2,lights_toon_pars_fragment:L2,lights_phong_fragment:z2,lights_phong_pars_fragment:W2,lights_physical_fragment:G2,lights_physical_pars_fragment:X2,lights_fragment_begin:H2,lights_fragment_maps:q2,lights_fragment_end:Y2,lightprobes_pars_fragment:$2,logdepthbuf_fragment:Z2,logdepthbuf_pars_fragment:K2,logdepthbuf_pars_vertex:Q2,logdepthbuf_vertex:j2,map_fragment:J2,map_pars_fragment:tg,map_particle_fragment:eg,map_particle_pars_fragment:ng,metalnessmap_fragment:ig,metalnessmap_pars_fragment:sg,morphinstance_vertex:rg,morphcolor_vertex:og,morphnormal_vertex:ag,morphtarget_pars_vertex:cg,morphtarget_vertex:lg,normal_fragment_begin:hg,normal_fragment_maps:ug,normal_pars_fragment:fg,normal_pars_vertex:dg,normal_vertex:pg,normalmap_pars_fragment:mg,clearcoat_normal_fragment_begin:gg,clearcoat_normal_fragment_maps:_g,clearcoat_pars_fragment:xg,iridescence_pars_fragment:yg,opaque_fragment:vg,packing:Mg,premultiplied_alpha_fragment:wg,project_vertex:Sg,dithering_fragment:bg,dithering_pars_fragment:Eg,roughnessmap_fragment:Tg,roughnessmap_pars_fragment:Ag,shadowmap_pars_fragment:Dg,shadowmap_pars_vertex:Cg,shadowmap_vertex:Rg,shadowmask_pars_fragment:Ig,skinbase_vertex:Ug,skinning_pars_vertex:Pg,skinning_vertex:Og,skinnormal_vertex:Ng,specularmap_fragment:Fg,specularmap_pars_fragment:kg,tonemapping_fragment:Bg,tonemapping_pars_fragment:Vg,transmission_fragment:Lg,transmission_pars_fragment:zg,uv_pars_fragment:Wg,uv_pars_vertex:Gg,uv_vertex:Xg,worldpos_vertex:Hg,background_vert:qg,background_frag:Yg,backgroundCube_vert:$g,backgroundCube_frag:Zg,cube_vert:Kg,cube_frag:Qg,depth_vert:jg,depth_frag:Jg,distance_vert:t3,distance_frag:e3,equirect_vert:n3,equirect_frag:i3,linedashed_vert:s3,linedashed_frag:r3,meshbasic_vert:o3,meshbasic_frag:a3,meshlambert_vert:c3,meshlambert_frag:l3,meshmatcap_vert:h3,meshmatcap_frag:u3,meshnormal_vert:f3,meshnormal_frag:d3,meshphong_vert:p3,meshphong_frag:m3,meshphysical_vert:g3,meshphysical_frag:_3,meshtoon_vert:x3,meshtoon_frag:y3,points_vert:v3,points_frag:M3,shadow_vert:w3,shadow_frag:S3,sprite_vert:b3,sprite_frag:E3},ya=class extends Cn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new rn(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qn,blending:Ss});r.uniforms.tEquirect.value=e;let o=new Wt(s,r),a=e.minFilter;return e.minFilter===Es&&(e.minFilter=Gn),new eo(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},$l=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new eo(1,10,null),this._boxMesh=new Wt(new rn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===bs||t.mapping===Gs?(this._cubemapMaterial===null&&(this._cubemapMaterial=i0(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=n0(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=i0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=n0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Zl(i,t,e){return new ya(i,{minFilter:Es,generateMipmaps:t,type:Fn,colorSpace:Js,depthBuffer:e})}function ao(i,t,e){return new on({name:i,uniforms:t,vertexShader:ze.cube_vert,fragmentShader:e,side:qn,blending:Ss,depthTest:!1,depthWrite:!1})}function n0(i){return ao(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function i0(i){return ao(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var T3=256,s0=256,A3=512,ku=class{constructor(t){this._cubeMapGenerator=new $l(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,o=Math.min(Math.max(Xl(6/r),16),T3),a=Math.min(2*o,s0),l=2/a,h=2/o,d=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);n!==null&&n.width!==o&&(n.dispose(),n=null),n===null&&(n=Zl(o,!1,!1),n.texture.minFilter=Gn);let m=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=D3());let c=this._blurMaterial.uniforms;return c.envMap.value=m.texture,c.falloff.value=-.5/(d*d),c.level.value=Math.log2(m.width/a),c.sourceSize.value=a,c.radius.value=o>16?Math.ceil(4*d/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===bs||t.mapping===Gs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Xl(s),s0),A3);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Zl(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function D3(){return ao("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var pe={common:{diffuse:{value:new $t(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Le}},envmap:{envMap:{value:null},envMapRotation:{value:new Le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Le},normalScale:{value:new At(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new $t(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new $t(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0},uvTransform:{value:new Le}},sprite:{diffuse:{value:new $t(16777215)},opacity:{value:1},center:{value:new At(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Le},alphaMap:{value:null},alphaMapTransform:{value:new Le},alphaTest:{value:0}}},is={basic:{uniforms:Jn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Jn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new $t(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Jn([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new $t(0)},specular:{value:new $t(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Jn([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new $t(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Jn([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new $t(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Jn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Jn([pe.points,pe.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Jn([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Jn([pe.common,pe.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Jn([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Jn([pe.sprite,pe.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Le}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Jn([pe.common,pe.displacementmap,{referencePosition:{value:new I},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Jn([pe.lights,pe.fog,{color:{value:new $t(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};is.physical={uniforms:Jn([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Le},clearcoatNormalScale:{value:new At(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Le},sheen:{value:0},sheenColor:{value:new $t(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Le},transmissionSamplerSize:{value:new At},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Le},attenuationDistance:{value:0},attenuationColor:{value:new $t(0)},specularColor:{value:new $t(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Le},anisotropyVector:{value:new At},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Le}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};var ql={r:0,b:0,g:0},C3=new Se,b0=new Le;b0.set(-1,0,0,0,1,0,0,0,1);function R3(i,t,e,n,s,r){let o=new $t(0),a=s===!0?0:1,l,h,d=null,m=0,c=null,u=new WeakMap,f=null;function g(E){let M=E.isScene===!0?E.background:null;if(M&&M.isTexture){let x=M.mapping;(x===bs||x===Gs||x===la||x===ha)&&E.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(E):M=t.get(M)}return M}function p(E){let M=E.background,x=u.get(E);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},u.set(E,x));let S=E.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==S){let R=M.image;if(!(R&&(M.isCubeTexture===!0?R.length===6&&R.includes(void 0)===!1:R.height>0)))return null;f===null&&(f=new ku(i)),x.renderTarget=f.fromTexture(M,S,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=S}return x.renderTarget.texture}function _(E){let M=!1,x=g(E);x===null?w(o,a):x&&x.isColor&&(w(x,1),M=!0);let S=i.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function y(E,M){let x=g(M);x&&x.isCubeTexture?(h===void 0&&(h=new Wt(new rn(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:ur(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(S,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),h.material.uniforms.envMap.value=x,h.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(C3.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(b0),h.material.toneMapped=Qe.getTransfer(x.colorSpace)!==an,(d!==x||m!==x.version||c!==i.toneMapping)&&(h.material.needsUpdate=!0,d=x,m=x.version,c=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Wt(new Ve(2,2),new on({name:"BackgroundMaterial",uniforms:ur(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(x.colorSpace)!==an,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||m!==x.version||c!==i.toneMapping)&&(l.material.needsUpdate=!0,d=x,m=x.version,c=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function w(E,M){E.getRGB(ql,Iu(i)),e.buffers.color.setClear(ql.r,ql.g,ql.b,M,r)}function v(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,f!==null&&(f.dispose(),f=null)}return{getClearColor:function(){return o},setClearColor:function(E,M=1){o.set(E),a=M,w(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(E){a=E,w(o,a)},render:_,addToRenderList:y,dispose:v}}function I3(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=c(null),r=s,o=!1;function a(P,z,k,q,J){let ht=!1,Q=m(P,q,k,z);r!==Q&&(r=Q,h(r.object)),ht=u(P,q,k,J),ht&&f(P,q,k,J),J!==null&&t.update(J,i.ELEMENT_ARRAY_BUFFER),(ht||o)&&(o=!1,v(P,z,k,q),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function l(){return i.createVertexArray()}function h(P){return i.bindVertexArray(P)}function d(P){return i.deleteVertexArray(P)}function m(P,z,k,q){let J=q.wireframe===!0,ht=n[z.id];ht===void 0&&(ht={},n[z.id]=ht);let Q=P.isInstancedMesh===!0?P.id:0,ot=ht[Q];ot===void 0&&(ot={},ht[Q]=ot);let W=ot[k.id];W===void 0&&(W={},ot[k.id]=W);let O=W[J];return O===void 0&&(O=c(l()),W[J]=O),O}function c(P){let z=[],k=[],q=[];for(let J=0;J<e;J++)z[J]=0,k[J]=0,q[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:k,attributeDivisors:q,object:P,attributes:{},index:null}}function u(P,z,k,q){let J=r.attributes,ht=z.attributes,Q=0,ot=k.getAttributes();for(let W in ot)if(ot[W].location>=0){let B=J[W],H=ht[W];if(H===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(H=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(H=P.instanceColor)),B===void 0||B.attribute!==H||H&&B.data!==H.data)return!0;Q++}return r.attributesNum!==Q||r.index!==q}function f(P,z,k,q){let J={},ht=z.attributes,Q=0,ot=k.getAttributes();for(let W in ot)if(ot[W].location>=0){let B=ht[W];B===void 0&&(W==="instanceMatrix"&&P.instanceMatrix&&(B=P.instanceMatrix),W==="instanceColor"&&P.instanceColor&&(B=P.instanceColor));let H={};H.attribute=B,B&&B.data&&(H.data=B.data),J[W]=H,Q++}r.attributes=J,r.attributesNum=Q,r.index=q}function g(){let P=r.newAttributes;for(let z=0,k=P.length;z<k;z++)P[z]=0}function p(P){_(P,0)}function _(P,z){let k=r.newAttributes,q=r.enabledAttributes,J=r.attributeDivisors;k[P]=1,q[P]===0&&(i.enableVertexAttribArray(P),q[P]=1),J[P]!==z&&(i.vertexAttribDivisor(P,z),J[P]=z)}function y(){let P=r.newAttributes,z=r.enabledAttributes;for(let k=0,q=z.length;k<q;k++)z[k]!==P[k]&&(i.disableVertexAttribArray(k),z[k]=0)}function w(P,z,k,q,J,ht,Q){Q===!0?i.vertexAttribIPointer(P,z,k,J,ht):i.vertexAttribPointer(P,z,k,q,J,ht)}function v(P,z,k,q){g();let J=q.attributes,ht=k.getAttributes(),Q=z.defaultAttributeValues;for(let ot in ht){let W=ht[ot];if(W.location>=0){let O=J[ot];if(O===void 0&&(ot==="instanceMatrix"&&P.instanceMatrix&&(O=P.instanceMatrix),ot==="instanceColor"&&P.instanceColor&&(O=P.instanceColor)),O!==void 0){let B=O.normalized,H=O.itemSize,nt=t.get(O);if(nt===void 0)continue;let V=nt.buffer,ft=nt.type,wt=nt.bytesPerElement,bt=ft===i.INT||ft===i.UNSIGNED_INT||O.gpuType===ol;if(O.isInterleavedBufferAttribute){let Dt=O.data,Vt=Dt.isInterleavedBuffer===!0?Dt.stride:Dt.itemSize,Pt=O.offset;if(Dt.isInstancedInterleavedBuffer||Dt.isInstancedBufferAttribute){for(let te=0;te<W.locationSize;te++)_(W.location+te,Dt.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Dt.meshPerAttribute*Dt.count)}else for(let te=0;te<W.locationSize;te++)p(W.location+te);i.bindBuffer(i.ARRAY_BUFFER,V);for(let te=0;te<W.locationSize;te++)w(W.location+te,H/W.locationSize,ft,B,Vt*wt,(Pt+H/W.locationSize*te)*wt,bt)}else{if(O.isInstancedBufferAttribute){for(let Dt=0;Dt<W.locationSize;Dt++)_(W.location+Dt,O.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=O.meshPerAttribute*O.count)}else for(let Dt=0;Dt<W.locationSize;Dt++)p(W.location+Dt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let Dt=0;Dt<W.locationSize;Dt++)w(W.location+Dt,H/W.locationSize,ft,B,H*wt,H/W.locationSize*Dt*wt,bt)}}else if(Q!==void 0){let B=Q[ot];if(B!==void 0)switch(B.length){case 2:i.vertexAttrib2fv(W.location,B);break;case 3:i.vertexAttrib3fv(W.location,B);break;case 4:i.vertexAttrib4fv(W.location,B);break;default:i.vertexAttrib1fv(W.location,B)}}}}y()}function E(){R();for(let P in n){let z=n[P];for(let k in z){let q=z[k];for(let J in q){let ht=q[J];for(let Q in ht)d(ht[Q].object),delete ht[Q];delete q[J]}}delete n[P]}}function M(P){if(n[P.id]===void 0)return;let z=n[P.id];for(let k in z){let q=z[k];for(let J in q){let ht=q[J];for(let Q in ht)d(ht[Q].object),delete ht[Q];delete q[J]}}delete n[P.id]}function x(P){for(let z in n){let k=n[z];for(let q in k){let J=k[q];if(J[P.id]===void 0)continue;let ht=J[P.id];for(let Q in ht)d(ht[Q].object),delete ht[Q];delete J[P.id]}}}function S(P){for(let z in n){let k=n[z],q=P.isInstancedMesh===!0?P.id:0,J=k[q];if(J!==void 0){for(let ht in J){let Q=J[ht];for(let ot in Q)d(Q[ot].object),delete Q[ot];delete J[ht]}delete k[q],Object.keys(k).length===0&&delete n[z]}}}function R(){C(),o=!0,r!==s&&(r=s,h(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:C,dispose:E,releaseStatesOfGeometry:M,releaseStatesOfObject:S,releaseStatesOfProgram:x,initAttributes:g,enableAttribute:p,disableUnusedAttributes:y}}function U3(i,t,e){let n;function s(l){n=l}function r(l,h){i.drawArrays(n,l,h),e.update(h,n,1)}function o(l,h,d){d!==0&&(i.drawArraysInstanced(n,l,h,d),e.update(h,n,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,d);let c=0;for(let u=0;u<d;u++)c+=h[u];e.update(c,n,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function P3(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(x){return!(x!==yi&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(x){let S=x===Fn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==li&&x!==oi&&!S&&n.convert(x)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",d=l(h);d!==h&&(Be("WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);let m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&m===!1;e.reversedDepthBuffer===!0&&m===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&m===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),_=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:m,maxTextures:u,maxVertexTextures:f,maxTextureSize:g,maxCubemapSize:p,maxAttributes:_,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:v,maxSamples:E,samples:M}}function O3(i){let t=this,e=null,n=0,s=!1,r=!1,o=new Vi,a=new Le,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(m,c){let u=m.length!==0||c||n!==0||s;return s=c,n=m.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(m,c){e=d(m,c,0)},this.setState=function(m,c,u){let f=m.clippingPlanes,g=m.clipIntersection,p=m.clipShadows,_=i.get(m);if(!s||f===null||f.length===0||r&&!p)r?d(null):h();else{let y=r?0:n,w=y*4,v=_.clippingState||null;l.value=v,v=d(f,c,w,u);for(let E=0;E!==w;++E)v[E]=e[E];_.clippingState=v,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(m,c,u,f){let g=m!==null?m.length:0,p=null;if(g!==0){if(p=l.value,f!==!0||p===null){let _=u+g*4,y=c.matrixWorldInverse;a.getNormalMatrix(y),(p===null||p.length<_)&&(p=new Float32Array(_));for(let w=0,v=u;w!==g;++w,v+=4)o.copy(m[w]).applyMatrix4(y,a),o.normal.toArray(p,v),p[v+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,p}}var r0=256,N3=3,F3=20,E0=256,T0=16,k3=3,B3=new I,V3=new $t,oo=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new $l(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:a=B3}=r,l=this._renderer;this._setSize(o);let h=this._allocateTarget(),d=this._getSourceTarget(!0);e>0&&(d.texture.mipmapsAutoUpdate=!1);let m=l.autoClear,c=l.autoClearColor,u=l.autoClearDepth,f=l.autoClearStencil,g=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,g===null&&(t.background=l.getClearColor(V3));let p=new eo(n,s,d);return p.position.copy(a),p.update(l,t),l.autoClear=m,l.autoClearColor=c,l.autoClearDepth=u,l.autoClearStencil=f,t.background=g,e>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(r0,Xl(t))}_fromTexture(t,e){t.mapping===bs||t.mapping===Gs?this._setSize(t.image.length===0?r0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=Zl(t,!1,!1),n=Math.log2(t)-N3;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Zl(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=L3(),this._integrationMaterial=z3());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/T0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-k3)r.roughness.value=a,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(E0*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=W3());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function L3(){return ao("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${E0}u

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
	`)}function z3(){return ao("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:T0}},`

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
	`)}function W3(){return ao("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${F3}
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
	`)}function G3(i){let t=new WeakMap,e=new WeakMap,n=null;function s(c,u=!1){return c==null?null:u?o(c):r(c)}function r(c){if(c&&c.isTexture){let u=c.mapping;if(u===la||u===ha)if(t.has(c)){let f=t.get(c).texture;return a(f,c.mapping)}else{let f=c.image;if(f&&f.height>0){let g=new ya(f.height);return g.fromEquirectangularTexture(i,c),t.set(c,g),c.addEventListener("dispose",h),a(g.texture,c.mapping)}else return null}}return c}function o(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,f=u===la||u===ha,g=u===bs||u===Gs;if(f||g){let p=e.get(c),_=p!==void 0?p.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==_)return n===null&&(n=new oo(i)),p=f?n.fromEquirectangular(c,p):n.fromCubemap(c,p),p.texture.pmremVersion=c.pmremVersion,e.set(c,p),p.texture;if(p!==void 0)return p.texture;{let y=c.image;return f&&y&&y.height>0||g&&y&&l(y)?(n===null&&(n=new oo(i)),p=f?n.fromEquirectangular(c):n.fromCubemap(c),p.texture.pmremVersion=c.pmremVersion,e.set(c,p),c.addEventListener("dispose",d),p.texture):null}}}return c}function a(c,u){return u===la?c.mapping=bs:u===ha&&(c.mapping=Gs),c}function l(c){let u=0,f=6;for(let g=0;g<f;g++)c[g]!==void 0&&u++;return u===f}function h(c){let u=c.target;u.removeEventListener("dispose",h);let f=t.get(u);f!==void 0&&(t.delete(u),f.dispose())}function d(c){let u=c.target;u.removeEventListener("dispose",d);let f=e.get(u);f!==void 0&&(e.delete(u),f.dispose())}function m(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:m}}function X3(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Ti("WebGLRenderer: "+n+" extension not supported."),s}}}function H3(i,t,e,n){let s={},r=new WeakMap,o=new FinalizationRegistry(f=>delete s[f]);function a(f){l(f.target)}function l(f){f.index!==null&&t.remove(f.index);for(let p in f.attributes)t.remove(f.attributes[p]);f.removeEventListener("dispose",a),delete s[f.id],o.unregister(f);let g=r.get(f);g&&(t.remove(g),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function h(f,g){return s[g.id]!==void 0||(g.addEventListener("dispose",a),s[g.id]=new WeakRef(g),o.register(g,g.id,g),e.memory.geometries++),g}function d(f){let g=f.attributes;for(let p in g)t.update(g[p],i.ARRAY_BUFFER)}function m(f){let g=f.index,p=f.attributes.position,_=0;if(p===void 0)return;let y=g!==null?g.count:p.count-1,w=p.count>=65535?Yr:qr,v=new w(Math.ceil(y/3)*6,1),E=v.array;if(g!==null){let x=g.array;_=g.version;for(let S=0,R=0;S<y;S+=3){let C=x[S+0],P=x[S+1],z=x[S+2];E[R++]=C,E[R++]=P,E[R++]=P,E[R++]=z,E[R++]=z,E[R++]=C}}else{_=p.version;for(let x=0,S=0;x<y;x+=3){let R=x+0,C=x+1,P=x+2;E[S++]=R,E[S++]=C,E[S++]=C,E[S++]=P,E[S++]=P,E[S++]=R}}v.version=_;let M=r.get(f);M&&t.remove(M),r.set(f,v)}function c(f){let g=r.get(f);if(g){let p=f.index;p!==null&&g.version<p.version&&m(f)}else m(f);return r.get(f)}function u(){for(let f in s){let g=s[f].deref();g!==void 0&&l(g)}}return{get:h,update:d,getWireframeAttribute:c,dispose:u}}function q3(i,t,e){let n;function s(m){n=m}let r,o;function a(m){r=m.type,o=m.bytesPerElement}function l(m,c){i.drawElements(n,c,r,m*o),e.update(c,n,1)}function h(m,c,u){u!==0&&(i.drawElementsInstanced(n,c,r,m*o,u),e.update(c,n,u))}function d(m,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,c,0,r,m,0,u);let g=0;for(let p=0;p<u;p++)g+=c[p];e.update(g,n,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=h,this.renderMultiDraw=d}function Y3(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:ke("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function $3(i,t,e){let n=new WeakMap,s=new un;function r(o,a,l){let h=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,m=d!==void 0?d.length:0,c=n.get(a);if(c===void 0||c.count!==m){let R=function(){x.dispose(),n.delete(a),a.removeEventListener("dispose",R)};c!==void 0&&c.texture.dispose();let u=a.morphAttributes.position!==void 0,f=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],_=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],w=0;u===!0&&(w=1),f===!0&&(w=2),g===!0&&(w=3);let v=a.attributes.position.count*w,E=1;v>t.maxTextureSize&&(E=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*E*4*m),x=new Go(M,v,E,m);x.type=oi,x.needsUpdate=!0;let S=w*4;for(let C=0;C<m;C++){let P=p[C],z=_[C],k=y[C],q=v*E*4*C;for(let J=0;J<P.count;J++){let ht=J*S;u===!0&&(s.fromBufferAttribute(P,J),M[q+ht+0]=s.x,M[q+ht+1]=s.y,M[q+ht+2]=s.z,M[q+ht+3]=0),f===!0&&(s.fromBufferAttribute(z,J),M[q+ht+4]=s.x,M[q+ht+5]=s.y,M[q+ht+6]=s.z,M[q+ht+7]=0),g===!0&&(s.fromBufferAttribute(k,J),M[q+ht+8]=s.x,M[q+ht+9]=s.y,M[q+ht+10]=s.z,M[q+ht+11]=k.itemSize===4?s.w:1)}}c={count:m,texture:x,size:new At(v,E)},n.set(a,c),a.addEventListener("dispose",R)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let u=0;for(let g=0;g<h.length;g++)u+=h[g];let f=a.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",f),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",c.size)}return{update:r}}function Z3(i,t,e,n,s){let r=new WeakMap;function o(h){let d=s.render.frame,m=h.geometry,c=t.get(h,m);if(r.get(c)!==d&&(t.update(c),r.set(c,d)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==d&&(e.update(h.instanceMatrix,i.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,i.ARRAY_BUFFER),r.set(h,d))),h.isSkinnedMesh){let u=h.skeleton;r.get(u)!==d&&(u.update(),r.set(u,d))}return c}function a(){r=new WeakMap}function l(h){let d=h.target;d.removeEventListener("dispose",l),n.releaseStatesOfObject(d),e.remove(d.instanceMatrix),d.instanceColor!==null&&e.remove(d.instanceColor)}return{update:o,dispose:a}}var K3={[hu]:"LINEAR_TONE_MAPPING",[uu]:"REINHARD_TONE_MAPPING",[fu]:"CINEON_TONE_MAPPING",[du]:"ACES_FILMIC_TONE_MAPPING",[mu]:"AGX_TONE_MAPPING",[gu]:"NEUTRAL_TONE_MAPPING",[pu]:"CUSTOM_TONE_MAPPING"};function Q3(i,t,e,n,s,r){let o=new Cn(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,h=null,d=new Re;d.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new ce([0,2,0,0,2,0],2));let m=new qc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Wt(d,m),u=new ar(-1,1,1,-1,0,1),f=null,g=null,p=!1,_,y=null,w=[],v=!1,E=performance.now();this.setSize=function(M,x){o.setSize(M,x),a!==null&&a.setSize(M,x),l!==null&&l.setSize(M,x);for(let S=0;S<w.length;S++){let R=w[S];R.setSize&&R.setSize(M,x)}},this.setEffects=function(M){w=M,v=w.length>0&&w[0].isRenderPass===!0;let x=o.width,S=o.height;w.length>0&&a===null&&(a=new Cn(x,S,{type:Fn,depthBuffer:!1,stencilBuffer:!1}),l=new Cn(x,S,{type:Fn,depthBuffer:!1,stencilBuffer:!1}));let R=s===!0&&w.some(C=>C.needsDepthTexture===!0);R!==(o.depthTexture!==null)&&(R===!0&&h===null&&(h=new vs(x,S),r===!0&&(h.format=es,h.type=hr)),o.dispose(),o.depthTexture=R?h:null,o.resolveDepthBuffer=R,o.storeMultisampledDepthBuffer=R);for(let C=0;C<w.length;C++){let P=w[C];P.setSize&&P.setSize(x,S),R&&P.needsDepthTexture===!0&&P.setDepthTexture&&P.setDepthTexture(h)}},this.begin=function(M,x){if(p||M.toneMapping===Ii&&w.length===0)return!1;if(y=x,x!==null){let S=x.width,R=x.height;(o.width!==S||o.height!==R)&&this.setSize(S,R)}return v===!1&&M.setRenderTarget(o),_=M.toneMapping,M.toneMapping=Ii,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=_,p=!0;let x=performance.now(),S=(x-E)/1e3;E=x;let R=o,C=a;for(let P=0;P<w.length;P++){let z=w[P];z.enabled!==!1&&(z.render(M,C,R,S),z.needsSwap!==!1&&(R=C,C=C===a?l:a))}if(f!==M.outputColorSpace||g!==M.toneMapping){f=M.outputColorSpace,g=M.toneMapping,m.defines={},Qe.getTransfer(f)===an&&(m.defines.SRGB_TRANSFER="");let P=K3[g];P&&(m.defines[P]=""),m.needsUpdate=!0}m.uniforms.tDiffuse.value=R.texture,M.setRenderTarget(y),M.render(c,u),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),d.dispose(),m.dispose()}}var A0=new jn,D0=new vs(1,1),C0=new Zo(1),R0=new Go,I0=new Fc,U0=new Yo,o0=[],a0=[],c0=new Float32Array(16),l0=new Float32Array(9),h0=new Float32Array(4);function co(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=o0[s];if(r===void 0&&(r=new Float32Array(s),o0[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function kn(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Bn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ql(i,t){let e=a0[t];e===void 0&&(e=new Int32Array(t),a0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j3(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function J3(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2fv(this.addr,t),Bn(e,t)}}function t_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(kn(e,t))return;i.uniform3fv(this.addr,t),Bn(e,t)}}function e_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4fv(this.addr,t),Bn(e,t)}}function n_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Bn(e,t)}else{if(kn(e,n))return;h0.set(n),i.uniformMatrix2fv(this.addr,!1,h0),Bn(e,n)}}function i_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Bn(e,t)}else{if(kn(e,n))return;l0.set(n),i.uniformMatrix3fv(this.addr,!1,l0),Bn(e,n)}}function s_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(kn(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Bn(e,t)}else{if(kn(e,n))return;c0.set(n),i.uniformMatrix4fv(this.addr,!1,c0),Bn(e,n)}}function r_(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function o_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2iv(this.addr,t),Bn(e,t)}}function a_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3iv(this.addr,t),Bn(e,t)}}function c_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4iv(this.addr,t),Bn(e,t)}}function l_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function h_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(kn(e,t))return;i.uniform2uiv(this.addr,t),Bn(e,t)}}function u_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(kn(e,t))return;i.uniform3uiv(this.addr,t),Bn(e,t)}}function f_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(kn(e,t))return;i.uniform4uiv(this.addr,t),Bn(e,t)}}function jl(i){return i.version===0&&(i.compareFunction=Au,i.needsUpdate=!0),i}function d_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=jl(D0):r=A0,e.setTexture2D(t||r,s)}function p_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||I0,s)}function m_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=jl(C0):r=U0,e.setTextureCube(t||r,s)}function g_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||R0,s)}function __(i){switch(i){case 5126:return j3;case 35664:return J3;case 35665:return t_;case 35666:return e_;case 35674:return n_;case 35675:return i_;case 35676:return s_;case 5124:case 35670:return r_;case 35667:case 35671:return o_;case 35668:case 35672:return a_;case 35669:case 35673:return c_;case 5125:return l_;case 36294:return h_;case 36295:return u_;case 36296:return f_;case 35678:case 36198:case 36298:case 36306:case 35682:return d_;case 35679:case 36299:case 36307:return p_;case 35680:case 36300:case 36308:case 36293:return m_;case 36289:case 36303:case 36311:case 36292:return g_}}function x_(i,t){i.uniform1fv(this.addr,t)}function y_(i,t){let e=co(t,this.size,2);i.uniform2fv(this.addr,e)}function v_(i,t){let e=co(t,this.size,3);i.uniform3fv(this.addr,e)}function M_(i,t){let e=co(t,this.size,4);i.uniform4fv(this.addr,e)}function w_(i,t){let e=co(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function S_(i,t){let e=co(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function b_(i,t){let e=co(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function E_(i,t){i.uniform1iv(this.addr,t)}function T_(i,t){i.uniform2iv(this.addr,t)}function A_(i,t){i.uniform3iv(this.addr,t)}function D_(i,t){i.uniform4iv(this.addr,t)}function C_(i,t){i.uniform1uiv(this.addr,t)}function R_(i,t){i.uniform2uiv(this.addr,t)}function I_(i,t){i.uniform3uiv(this.addr,t)}function U_(i,t){i.uniform4uiv(this.addr,t)}function P_(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));let o;this.type===i.SAMPLER_2D_SHADOW?o=jl(D0):o=A0;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function O_(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||I0,r[o])}function N_(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=jl(C0):o=U0;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function F_(i,t,e){let n=this.cache,s=t.length,r=Ql(e,s);kn(n,r)||(i.uniform1iv(this.addr,r),Bn(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||R0,r[o])}function k_(i){switch(i){case 5126:return x_;case 35664:return y_;case 35665:return v_;case 35666:return M_;case 35674:return w_;case 35675:return S_;case 35676:return b_;case 5124:case 35670:return E_;case 35667:case 35671:return T_;case 35668:case 35672:return A_;case 35669:case 35673:return D_;case 5125:return C_;case 36294:return R_;case 36295:return I_;case 36296:return U_;case 35678:case 36198:case 36298:case 36306:case 35682:return P_;case 35679:case 36299:case 36307:return O_;case 35680:case 36300:case 36308:case 36293:return N_;case 36289:case 36303:case 36311:case 36292:return F_}}var Bu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=__(e.type)}},Vu=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=k_(e.type)}},Lu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Nu=/(\w+)(\])?(\[|\.)?/g;function u0(i,t){i.seq.push(t),i.map[t.id]=t}function B_(i,t,e){let n=i.name,s=n.length;for(Nu.lastIndex=0;;){let r=Nu.exec(n),o=Nu.lastIndex,a=r[1],l=r[2]==="]",h=r[3];if(l&&(a=a|0),h===void 0||h==="["&&o+2===s){u0(e,h===void 0?new Bu(a,i,t):new Vu(a,i,t));break}else{let m=e.map[a];m===void 0&&(m=new Lu(a),u0(e,m)),e=m}}}var ro=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);B_(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function f0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var V_=37297,L_=0;function z_(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var d0=new Le;function W_(i){Qe._getMatrix(d0,Qe.workingColorSpace,i);let t=`mat3( ${d0.elements.map(e=>e.toFixed(4))} )`;switch(Qe.getTransfer(i)){case zo:return[t,"LinearTransferOETF"];case an:return[t,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function p0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+z_(i.getShaderSource(t),a)}else return r}function G_(i,t){let e=W_(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var X_={[hu]:"Linear",[uu]:"Reinhard",[fu]:"Cineon",[du]:"ACESFilmic",[mu]:"AgX",[gu]:"Neutral",[pu]:"Custom"};function H_(i,t){let e=X_[t];return e===void 0?(Be("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yl=new I;function q_(){Qe.getLuminanceCoefficients(Yl);let i=Yl.x.toFixed(4),t=Yl.y.toFixed(4),e=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Y_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(xa).join(`
`)}function $_(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Z_(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function xa(i){return i!==""}function m0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var K_=/^[ \t]*#include +<([\w\d./]+)>/gm;function zu(i){return i.replace(K_,Q_)}function Q_(i,t){let e=ze[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return zu(e)}var j_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _0(i){return i.replace(j_,J_)}function J_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function x0(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var tx={[cr]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function ex(i){return tx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var nx={[Gs]:"ENVMAP_MODE_REFRACTION"};function ix(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":nx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var sx={[lu]:"ENVMAP_BLENDING_MULTIPLY",[Id]:"ENVMAP_BLENDING_MIX",[Ud]:"ENVMAP_BLENDING_ADD"};function rx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":sx[i.combine]||"ENVMAP_BLENDING_NONE"}function ox(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=ex(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=ix(e),m=rx(e),c=Y_(e),u=$_(r),f=s.createProgram(),g,p,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xa).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(xa).join(`
`),p.length>0&&(p+=`
`)):(g=[x0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(xa).join(`
`),p=[x0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMap?"#define "+m:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ii?"#define TONE_MAPPING":"",e.toneMapping!==Ii?ze.tonemapping_pars_fragment:"",e.toneMapping!==Ii?H_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,G_("linearToOutputTexel",e.outputColorSpace),q_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(xa).join(`
`)),o=zu(o),o=m0(o,e),o=g0(o,e),a=zu(a),a=m0(a,e),a=g0(a,e),o=_0(o),a=_0(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Cu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=_+g+o,w=_+p+a,v=f0(s,s.VERTEX_SHADER,y),E=f0(s,s.FRAGMENT_SHADER,w);s.attachShader(f,v),s.attachShader(f,E),e.index0AttributeName!==void 0?s.bindAttribLocation(f,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(f,0,"position"),s.linkProgram(f);function M(C){if(i.debug.checkShaderErrors){let P=s.getProgramInfoLog(f)||"",z=s.getShaderInfoLog(v)||"",k=s.getShaderInfoLog(E)||"",q=P.trim(),J=z.trim(),ht=k.trim(),Q=!0,ot=!0;if(s.getProgramParameter(f,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,f,v,E);else{let W=p0(s,v,"vertex"),O=p0(s,E,"fragment");ke("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(f,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+q+`
`+W+`
`+O)}else q!==""?Be("WebGLProgram: Program Info Log:",q):(J===""||ht==="")&&(ot=!1);ot&&(C.diagnostics={runnable:Q,programLog:q,vertexShader:{log:J,prefix:g},fragmentShader:{log:ht,prefix:p}})}s.deleteShader(v),s.deleteShader(E),x=new ro(s,f),S=Z_(s,f)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let S;this.getAttributes=function(){return S===void 0&&M(this),S};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(f,V_)),R},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(f),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=L_++,this.cacheKey=t,this.usedTimes=1,this.program=f,this.vertexShader=v,this.fragmentShader=E,this}var ax=0,Wu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Gu(t),e.set(t,n)),n}},Gu=class{constructor(t){this.id=ax++,this.code=t,this.usedTimes=0}};function cx(i){return i===Xs||i===ma||i===ga}function lx(i,t,e,n,s,r){let o=new Xo,a=new Wu,l=new Set,h=[],d=new Map,m=n.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(x){return l.add(x),x===0?"uv":`uv${x}`}function f(x,S,R,C,P,z){let k=C.fog,q=P.geometry,J=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,ht=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Q=t.get(x.envMap||J,ht),ot=c[x.type],W=n.precision;x.precision!==null&&(W=n.getMaxPrecision(x.precision),W!==x.precision&&Be("WebGLProgram.getParameters:",x.precision,"not supported, using",W,"instead."));let O=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,B=O!==void 0?O.length:0,H=0;q.morphAttributes.position!==void 0&&(H=1),q.morphAttributes.normal!==void 0&&(H=2),q.morphAttributes.color!==void 0&&(H=3);let nt,V,ft,wt;if(ot){let et=is[ot];nt=et.vertexShader,V=et.fragmentShader}else{nt=x.vertexShader,V=x.fragmentShader;let et=a.getVertexShaderStage(x),pt=a.getFragmentShaderStage(x);a.update(x,et,pt),ft=et.id,wt=pt.id}let bt=i.getRenderTarget(),Dt=i.state.buffers.depth.getReversed(),Vt=P.isInstancedMesh===!0,Pt=P.isBatchedMesh===!0,te=!!x.map,ue=!!x.matcap,_e=!!Q,xt=_e&&Q.isPMREMTexture===!0,Nt=!!x.aoMap,Ft=!!x.lightMap,ae=!!x.bumpMap&&x.wireframe===!1,Ot=!!x.normalMap,Ee=!!x.displacementMap,we=!!x.emissiveMap,Z=!!x.metalnessMap,qt=!!x.roughnessMap,ee=x.anisotropy>0,U=x.clearcoat>0,Ut=x.diffuseRoughness>0,Gt=x.dispersion>0,Jt=x.retroreflectivity>0,gt=x.iridescence>0,Lt=x.sheen>0,It=x.transmission>0,kt=ee&&!!x.anisotropyMap,D=U&&!!x.clearcoatMap,b=U&&!!x.clearcoatNormalMap,$=U&&!!x.clearcoatRoughnessMap,mt=Ut&&!!x.diffuseRoughnessMap,Y=gt&&!!x.iridescenceMap,_t=gt&&!!x.iridescenceThicknessMap,Et=Lt&&!!x.sheenColorMap,lt=Lt&&!!x.sheenRoughnessMap,dt=!!x.specularMap,Xt=!!x.specularColorMap,he=!!x.specularIntensityMap,X=It&&!!x.transmissionMap,yt=It&&!!x.thicknessMap,Tt=!!x.gradientMap,Bt=!!x.alphaMap,ie=x.alphaTest>0,ne=!!x.alphaHash,F=!!x.extensions,N=Ii;x.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(N=i.toneMapping);let j=xt?Q.isCompressedCubeTexture?Q.image[0].mipmaps:Q.mipmaps:null,K={shaderID:ot,shaderType:x.type,shaderName:x.name,vertexShader:nt,fragmentShader:V,defines:x.defines,customVertexShaderID:ft,customFragmentShaderID:wt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:W,batching:Pt,batchingColor:Pt&&P._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&P.instanceColor!==null,instancingMorph:Vt&&P.morphTexture!==null,outputColorSpace:bt===null?i.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:te,matcap:ue,envMap:_e,envMapMode:_e&&Q.mapping,envMapPMREM:xt,envMapMaxLod:xt?j.length-1:null,envMapSize:xt?j[0].width:null,aoMap:Nt,lightMap:Ft,bumpMap:ae,normalMap:Ot,displacementMap:Ee,emissiveMap:we,normalMapObjectSpace:Ot&&x.normalMapType===Nd,normalMapTangentSpace:Ot&&x.normalMapType===Gl,packedNormalMap:Ot&&x.normalMapType===Gl&&cx(x.normalMap.format),metalnessMap:Z,roughnessMap:qt,anisotropy:ee,anisotropyMap:kt,clearcoat:U,clearcoatMap:D,clearcoatNormalMap:b,clearcoatRoughnessMap:$,diffuseRoughness:Ut,diffuseRoughnessMap:mt,dispersion:Gt,retroreflection:Jt,iridescence:gt,iridescenceMap:Y,iridescenceThicknessMap:_t,sheen:Lt,sheenColorMap:Et,sheenRoughnessMap:lt,specularMap:dt,specularColorMap:Xt,specularIntensityMap:he,transmission:It,transmissionMap:X,thicknessMap:yt,gradientMap:Tt,opaque:x.transparent===!1&&x.blending===Ws&&x.alphaToCoverage===!1,alphaMap:Bt,alphaTest:ie,alphaHash:ne,combine:x.combine,mapUv:te&&u(x.map.channel),aoMapUv:Nt&&u(x.aoMap.channel),lightMapUv:Ft&&u(x.lightMap.channel),bumpMapUv:ae&&u(x.bumpMap.channel),normalMapUv:Ot&&u(x.normalMap.channel),displacementMapUv:Ee&&u(x.displacementMap.channel),emissiveMapUv:we&&u(x.emissiveMap.channel),metalnessMapUv:Z&&u(x.metalnessMap.channel),roughnessMapUv:qt&&u(x.roughnessMap.channel),anisotropyMapUv:kt&&u(x.anisotropyMap.channel),clearcoatMapUv:D&&u(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&u(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&u(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&u(x.diffuseRoughnessMap.channel),iridescenceMapUv:Y&&u(x.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&u(x.iridescenceThicknessMap.channel),sheenColorMapUv:Et&&u(x.sheenColorMap.channel),sheenRoughnessMapUv:lt&&u(x.sheenRoughnessMap.channel),specularMapUv:dt&&u(x.specularMap.channel),specularColorMapUv:Xt&&u(x.specularColorMap.channel),specularIntensityMapUv:he&&u(x.specularIntensityMap.channel),transmissionMapUv:X&&u(x.transmissionMap.channel),thicknessMapUv:yt&&u(x.thicknessMap.channel),alphaMapUv:Bt&&u(x.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ot||ee),vertexNormals:!!q.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!q.attributes.uv&&(te||Bt),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||q.attributes.normal===void 0&&Ot===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:m,reversedDepthBuffer:Dt,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:q.attributes.position!==void 0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:H,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(et=>et.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:N,decodeVideoTexture:te&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===an,decodeVideoTextureEmissive:we&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===an,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===ye,flipSided:x.side===qn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:F&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(F&&x.extensions.multiDraw===!0||Pt)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return K.vertexUv1s=l.has(1),K.vertexUv2s=l.has(2),K.vertexUv3s=l.has(3),l.clear(),K}function g(x){let S=[];if(x.shaderID?S.push(x.shaderID):(S.push(x.customVertexShaderID),S.push(x.customFragmentShaderID)),x.defines!==void 0)for(let R in x.defines)S.push(R),S.push(x.defines[R]);return x.isRawShaderMaterial===!1&&(p(S,x),_(S,x)),S.push(x.customProgramCacheKey),S.join()}function p(x,S){x.push(S.precision),x.push(S.outputColorSpace),x.push(S.envMapMode),x.push(S.envMapPMREM),x.push(S.envMapMaxLod),x.push(S.envMapSize),x.push(S.mapUv),x.push(S.alphaMapUv),x.push(S.lightMapUv),x.push(S.aoMapUv),x.push(S.bumpMapUv),x.push(S.normalMapUv),x.push(S.displacementMapUv),x.push(S.emissiveMapUv),x.push(S.metalnessMapUv),x.push(S.roughnessMapUv),x.push(S.anisotropyMapUv),x.push(S.clearcoatMapUv),x.push(S.clearcoatNormalMapUv),x.push(S.clearcoatRoughnessMapUv),x.push(S.diffuseRoughnessMapUv),x.push(S.iridescenceMapUv),x.push(S.iridescenceThicknessMapUv),x.push(S.sheenColorMapUv),x.push(S.sheenRoughnessMapUv),x.push(S.specularMapUv),x.push(S.specularColorMapUv),x.push(S.specularIntensityMapUv),x.push(S.transmissionMapUv),x.push(S.thicknessMapUv),x.push(S.combine),x.push(S.fogExp2),x.push(S.sizeAttenuation),x.push(S.morphTargetsCount),x.push(S.numSunLights),x.push(S.numDirLights),x.push(S.numPointLights),x.push(S.numSpotLights),x.push(S.numSpotLightMaps),x.push(S.numHemiLights),x.push(S.numRectAreaLights),x.push(S.numSunLightShadows),x.push(S.numDirLightShadows),x.push(S.numPointLightShadows),x.push(S.numSpotLightShadows),x.push(S.numSpotLightShadowsWithMaps),x.push(S.numLightProbeGrids),x.push(S.shadowMapType),x.push(S.toneMapping),x.push(S.numClippingPlanes),x.push(S.numClipIntersection),x.push(S.depthPacking)}function _(x,S){o.disableAll(),S.instancing&&o.enable(0),S.instancingColor&&o.enable(1),S.instancingMorph&&o.enable(2),S.matcap&&o.enable(3),S.envMap&&o.enable(4),S.normalMapObjectSpace&&o.enable(5),S.normalMapTangentSpace&&o.enable(6),S.clearcoat&&o.enable(7),S.iridescence&&o.enable(8),S.alphaTest&&o.enable(9),S.vertexColors&&o.enable(10),S.vertexAlphas&&o.enable(11),S.vertexUv1s&&o.enable(12),S.vertexUv2s&&o.enable(13),S.vertexUv3s&&o.enable(14),S.vertexTangents&&o.enable(15),S.anisotropy&&o.enable(16),S.alphaHash&&o.enable(17),S.batching&&o.enable(18),S.dispersion&&o.enable(19),S.retroreflection&&o.enable(24),S.diffuseRoughness&&o.enable(25),S.batchingColor&&o.enable(20),S.gradientMap&&o.enable(21),S.packedNormalMap&&o.enable(22),S.vertexNormals&&o.enable(23),x.push(o.mask),o.disableAll(),S.fog&&o.enable(0),S.useFog&&o.enable(1),S.flatShading&&o.enable(2),S.logarithmicDepthBuffer&&o.enable(3),S.reversedDepthBuffer&&o.enable(4),S.skinning&&o.enable(5),S.morphTargets&&o.enable(6),S.morphNormals&&o.enable(7),S.morphColors&&o.enable(8),S.premultipliedAlpha&&o.enable(9),S.shadowMapEnabled&&o.enable(10),S.doubleSided&&o.enable(11),S.flipSided&&o.enable(12),S.useDepthPacking&&o.enable(13),S.dithering&&o.enable(14),S.transmission&&o.enable(15),S.sheen&&o.enable(16),S.opaque&&o.enable(17),S.pointsUvs&&o.enable(18),S.decodeVideoTexture&&o.enable(19),S.decodeVideoTextureEmissive&&o.enable(20),S.alphaToCoverage&&o.enable(21),S.numLightProbeGrids>0&&o.enable(22),S.hasPositionAttribute&&o.enable(23),x.push(o.mask)}function y(x){let S=c[x.type],R;if(S){let C=is[S];R=fr.clone(C.uniforms)}else R=x.uniforms;return R}function w(x,S){let R=d.get(S);return R!==void 0?++R.usedTimes:(R=new ox(i,S,x,s),h.push(R),d.set(S,R)),R}function v(x){if(--x.usedTimes===0){let S=h.indexOf(x);h[S]=h[h.length-1],h.pop(),d.delete(x.cacheKey),x.destroy()}}function E(x){a.remove(x)}function M(){a.dispose()}return{getParameters:f,getProgramCacheKey:g,getUniforms:y,acquireProgram:w,releaseProgram:v,releaseShaderCache:E,programs:h,dispose:M}}function hx(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function ux(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function y0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function v0(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(c){let u=0;return c.isInstancedMesh&&(u+=2),c.isSkinnedMesh&&(u+=1),u}function a(c,u,f,g,p,_){let y=i[t];return y===void 0?(y={id:c.id,object:c,geometry:u,material:f,materialVariant:o(c),groupOrder:g,renderOrder:c.renderOrder,z:p,group:_},i[t]=y):(y.id=c.id,y.object=c,y.geometry=u,y.material=f,y.materialVariant=o(c),y.groupOrder=g,y.renderOrder=c.renderOrder,y.z=p,y.group=_),t++,y}function l(c,u,f,g,p,_,y){y.reversedDepth===!0&&(p=-p);let w=a(c,u,f,g,p,_);f.transmission>0?n.push(w):f.transparent===!0?s.push(w):e.push(w)}function h(c,u,f,g,p,_){let y=a(c,u,f,g,p,_);f.transmission>0?n.unshift(y):f.transparent===!0?s.unshift(y):e.unshift(y)}function d(c,u){e.length>1&&e.sort(c||ux),n.length>1&&n.sort(u||y0),s.length>1&&s.sort(u||y0)}function m(){for(let c=t,u=i.length;c<u;c++){let f=i[c];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:h,finish:m,sort:d}}function fx(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new v0,i.set(n,[o])):s>=r.length?(o=new v0,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function dx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new I,color:new $t};break;case"SpotLight":e={position:new I,direction:new I,color:new $t,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new I,color:new $t,distance:0,decay:0};break;case"HemisphereLight":e={direction:new I,skyColor:new $t,groundColor:new $t};break;case"RectAreaLight":e={color:new $t,position:new I,halfWidth:new I,halfHeight:new I};break}return i[t.id]=e,e}}}function px(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new At,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var mx=0;function gx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function _x(i){let t=new dx,e=px(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new I,r=new Se,o=new Se;function a(h){let d=0,m=0,c=0,u=0,f=0,g=0,p=0,_=0,y=0,w=0,v=0,E=0,M=0,x=0,S=0,R=0;h.sort(gx);for(let P=0,z=h.length;P<z;P++){let k=h[P],q=k.color,J=k.intensity,ht=k.distance,Q=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===Xs?Q=k.shadow.map.texture:Q=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)d+=q.r*J,m+=q.g*J,c+=q.b*J;else if(k.isSunLight){let ot=t.get(k);if(ot.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let W=k.shadow,O=e.get(k);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize.copy(W.mapSize).multiply(W.getFrameExtents()),n.sunShadow[f]=O,n.sunShadowMap[f]=Q;let B=W.getViewportCount();for(let H=0;H<B;H++)n.sunShadowMatrix[g+H]=W.getMatrix(H),n.sunShadowCascade[g+H]=W._cascadeData[H];g+=B,f++}n.sun[u]=ot,u++}else if(k.isDirectionalLight){let ot=t.get(k);if(ot.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let W=k.shadow,O=e.get(k);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=Q,n.directionalShadowMatrix[p]=k.shadow.matrix,E++}n.directional[p]=ot,p++}else if(k.isSpotLight){let ot=t.get(k);ot.position.setFromMatrixPosition(k.matrixWorld),ot.color.copy(q).multiplyScalar(J),ot.distance=ht,ot.coneCos=Math.cos(k.angle),ot.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ot.decay=k.decay,n.spot[y]=ot;let W=k.shadow;if(k.map&&(n.spotLightMap[S]=k.map,S++,W.updateMatrices(k),k.castShadow&&R++),n.spotLightMatrix[y]=W.matrix,k.castShadow){let O=e.get(k);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,n.spotShadow[y]=O,n.spotShadowMap[y]=Q,x++}y++}else if(k.isRectAreaLight){let ot=t.get(k);ot.color.copy(q).multiplyScalar(J),ot.halfWidth.set(k.width*.5,0,0),ot.halfHeight.set(0,k.height*.5,0),n.rectArea[w]=ot,w++}else if(k.isPointLight){let ot=t.get(k);if(ot.color.copy(k.color).multiplyScalar(k.intensity),ot.distance=k.distance,ot.decay=k.decay,k.castShadow){let W=k.shadow,O=e.get(k);O.shadowIntensity=W.intensity,O.shadowBias=W.bias,O.shadowNormalBias=W.normalBias,O.shadowRadius=W.radius,O.shadowMapSize=W.mapSize,O.shadowCameraNear=W.camera.near,O.shadowCameraFar=W.camera.far,n.pointShadow[_]=O,n.pointShadowMap[_]=Q,n.pointShadowMatrix[_]=k.shadow.matrix,M++}n.point[_]=ot,_++}else if(k.isHemisphereLight){let ot=t.get(k);ot.skyColor.copy(k.color).multiplyScalar(J),ot.groundColor.copy(k.groundColor).multiplyScalar(J),n.hemi[v]=ot,v++}}w>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=pe.LTC_FLOAT_1,n.rectAreaLTC2=pe.LTC_FLOAT_2):(n.rectAreaLTC1=pe.LTC_HALF_1,n.rectAreaLTC2=pe.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=m,n.ambient[2]=c;let C=n.hash;(C.sunLength!==u||C.directionalLength!==p||C.pointLength!==_||C.spotLength!==y||C.rectAreaLength!==w||C.hemiLength!==v||C.numSunShadows!==f||C.numDirectionalShadows!==E||C.numPointShadows!==M||C.numSpotShadows!==x||C.numSpotMaps!==S)&&(n.sun.length=u,n.directional.length=p,n.spot.length=y,n.rectArea.length=w,n.point.length=_,n.hemi.length=v,n.sunShadow.length=f,n.sunShadowMap.length=f,n.sunShadowMatrix.length=g,n.sunShadowCascade.length=g,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=x,n.spotShadowMap.length=x,n.spotLightMatrix.length=x+S-R,n.spotLightMap.length=S,n.numSpotLightShadowsWithMaps=R,C.sunLength=u,C.directionalLength=p,C.pointLength=_,C.spotLength=y,C.rectAreaLength=w,C.hemiLength=v,C.numSunShadows=f,C.numDirectionalShadows=E,C.numPointShadows=M,C.numSpotShadows=x,C.numSpotMaps=S,n.version=mx++)}function l(h,d){let m=0,c=0,u=0,f=0,g=0,p=0,_=d.matrixWorldInverse;for(let y=0,w=h.length;y<w;y++){let v=h[y];if(v.isSunLight){let E=n.sun[m];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(_),m++}else if(v.isDirectionalLight){let E=n.directional[c];E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),c++}else if(v.isSpotLight){let E=n.spot[f];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(_),E.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(_),f++}else if(v.isRectAreaLight){let E=n.rectArea[g];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(_),o.identity(),r.copy(v.matrixWorld),r.premultiply(_),o.extractRotation(r),E.halfWidth.set(v.width*.5,0,0),E.halfHeight.set(0,v.height*.5,0),E.halfWidth.applyMatrix4(o),E.halfHeight.applyMatrix4(o),g++}else if(v.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(v.matrixWorld),E.position.applyMatrix4(_),u++}else if(v.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(v.matrixWorld),E.direction.transformDirection(_),p++}}}return{setup:a,setupView:l,state:n}}function M0(i){let t=new _x(i),e=[],n=[],s=[];function r(m){d.camera=m,e.length=0,n.length=0,s.length=0}function o(m){m.isLightProbeGrid?s.push(m):e.push(m)}function a(m){n.push(m)}function l(){t.setup(e),s.sort((m,c)=>m.priority-c.priority||m.id-c.id)}function h(m){t.setupView(e,m)}let d={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:d,setupLights:l,setupLightsView:h,pushLight:o,pushShadow:a}}function xx(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new M0(i),t.set(s,[a])):r>=o.length?(a=new M0(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,vx=`uniform sampler2D shadow_pass;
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
}`,Mx=[new I(1,0,0),new I(-1,0,0),new I(0,1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1)],wx=[new I(0,-1,0),new I(0,-1,0),new I(0,0,1),new I(0,0,-1),new I(0,-1,0),new I(0,-1,0)],w0=new Se,_a=new I,Fu=new I;function Sx(i,t,e){let n=new Os,s=new At,r=new At,o=new un,a=new sr,l=new Yc,h={},d=e.maxTextureSize,m={[Ri]:qn,[qn]:Ri,[ye]:ye},c=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new At},radius:{value:4}},vertexShader:yx,fragmentShader:vx}),u=c.clone();u.defines.HORIZONTAL_PASS=1;let f=new Re;f.setAttribute("position",new gn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Wt(f,c),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cr;let _=this.type;this.render=function(M,x,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===fd&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=cr);let R=i.getRenderTarget(),C=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Ss),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let k=_!==this.type;k&&x.traverse(function(q){q.material&&(Array.isArray(q.material)?q.material.forEach(J=>J.needsUpdate=!0):q.material.needsUpdate=!0)});for(let q=0,J=M.length;q<J;q++){let ht=M[q],Q=ht.shadow;if(Q===void 0){Be("WebGLShadowMap:",ht,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;s.copy(Q.mapSize);let ot=Q.getFrameExtents();s.multiply(ot),r.copy(Q.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ot.x),s.x=r.x*ot.x,Q.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ot.y),s.y=r.y*ot.y,Q.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(Q.camera._reversedDepth=W,Q.map===null||k===!0){if(Q.map!==null&&(Q.map.depthTexture!==null&&(Q.map.depthTexture.dispose(),Q.map.depthTexture=null),Q.map.dispose()),this.type===no){if(ht.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Q.map=new Cn(s.x,s.y,{format:Xs,type:Fn,minFilter:Gn,magFilter:Gn,generateMipmaps:!1}),Q.map.texture.name=ht.name+".shadowMap",Q.map.depthTexture=new vs(s.x,s.y,oi),Q.map.depthTexture.name=ht.name+".shadowMapDepth",Q.map.depthTexture.format=Qi,Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=_n,Q.map.depthTexture.magFilter=_n}else ht.isPointLight?(Q.map=new ya(s.x),Q.map.depthTexture=new Zo(s.x,zi)):(Q.map=new Cn(s.x,s.y),Q.map.depthTexture=new vs(s.x,s.y,zi)),Q.map.depthTexture.name=ht.name+".shadowMap",Q.map.depthTexture.format=Qi,this.type===cr?(Q.map.depthTexture.compareFunction=W?Tu:Eu,Q.map.depthTexture.minFilter=Gn,Q.map.depthTexture.magFilter=Gn):(Q.map.depthTexture.compareFunction=null,Q.map.depthTexture.minFilter=_n,Q.map.depthTexture.magFilter=_n);Q.camera.updateProjectionMatrix()}Q.map.isWebGLCubeRenderTarget!==!0&&(Q.map.width!==s.x||Q.map.height!==s.y)&&Q.map.setSize(s.x,s.y);let O=Q.map.isWebGLCubeRenderTarget?6:Q.getViewportCount();ht.isPointLight!==!0&&Q.updateMatrices(ht,S);let B=(Q.camera.layers.mask&4294967294)!==0?Q.camera.layers:S.layers;for(let H=0;H<O;H++){let nt=Q.getCamera(H);if(ht.isPointLight){let V=Q.camera,ft=Q.matrix,wt=ht.distance||V.far;wt!==V.far&&(V.far=wt,V.updateProjectionMatrix()),_a.setFromMatrixPosition(ht.matrixWorld),V.position.copy(_a),Fu.copy(V.position),Fu.add(Mx[H]),V.up.copy(wx[H]),V.lookAt(Fu),V.updateMatrixWorld(),ft.makeTranslation(-_a.x,-_a.y,-_a.z),w0.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Q._frustum.setFromProjectionMatrix(w0,V.coordinateSystem,V.reversedDepth)}if(Q.map.isWebGLCubeRenderTarget)i.setRenderTarget(Q.map,H),i.clear();else{H===0&&(i.setRenderTarget(Q.map),i.clear());let V=Q.getViewport(H);o.set(r.x*V.x,r.y*V.y,r.x*V.z,r.y*V.w),z.viewport(o)}n=Q.getFrustum(H),v(x,S,nt,ht,B,this.type)}Q.isPointLightShadow!==!0&&this.type===no&&y(Q,S),Q.needsUpdate=!1}_=this.type,p.needsUpdate=!1,i.setRenderTarget(R,C,P)};function y(M,x){let S=t.update(g);c.defines.VSM_SAMPLES!==M.blurSamples&&(c.defines.VSM_SAMPLES=M.blurSamples,u.defines.VSM_SAMPLES=M.blurSamples,c.needsUpdate=!0,u.needsUpdate=!0),M.mapPass===null?M.mapPass=new Cn(s.x,s.y,{format:Xs,type:Fn}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),c.uniforms.shadow_pass.value=M.map.depthTexture,c.uniforms.resolution.value.set(M.map.width,M.map.height),c.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(x,null,S,c,g,null),u.uniforms.shadow_pass.value=M.mapPass.texture,u.uniforms.resolution.value.set(M.map.width,M.map.height),u.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(x,null,S,u,g,null)}function w(M,x,S,R){let C=null,P=S.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(P!==void 0)C=P;else if(C=S.isPointLight===!0?l:a,i.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let z=C.uuid,k=x.uuid,q=h[z];q===void 0&&(q={},h[z]=q);let J=q[k];J===void 0&&(J=C.clone(),q[k]=J,x.addEventListener("dispose",E)),C=J}if(C.visible=x.visible,C.wireframe=x.wireframe,R===no?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:m[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=i.properties.get(C);z.light=S}return C}function v(M,x,S,R,C,P){if(M.visible===!1)return;if(M.layers.test(C)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&P===no)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,M.matrixWorld);let q=t.update(M),J=M.material;if(Array.isArray(J)){let ht=q.groups;for(let Q=0,ot=ht.length;Q<ot;Q++){let W=ht[Q],O=J[W.materialIndex];if(O&&O.visible){let B=w(M,O,R,P);M.onBeforeShadow(i,M,x,S,q,B,W),i.renderBufferDirect(S,null,q,B,M,W),M.onAfterShadow(i,M,x,S,q,B,W)}}}else if(J.visible){let ht=w(M,J,R,P);M.onBeforeShadow(i,M,x,S,q,ht,null),i.renderBufferDirect(S,null,q,ht,M,null),M.onAfterShadow(i,M,x,S,q,ht,null)}}let k=M.children;for(let q=0,J=k.length;q<J;q++)v(k[q],x,S,R,C,P)}function E(M){M.target.removeEventListener("dispose",E);for(let S in h){let R=h[S],C=M.target.uuid;C in R&&(R[C].dispose(),delete R[C])}}}function bx(i,t){function e(){let X=!1,yt=new un,Tt=null,Bt=new un(0,0,0,0);return{setMask:function(ie){Tt!==ie&&!X&&(i.colorMask(ie,ie,ie,ie),Tt=ie)},setLocked:function(ie){X=ie},setClear:function(ie,ne,F,N,j){j===!0&&(ie*=N,ne*=N,F*=N),yt.set(ie,ne,F,N),Bt.equals(yt)===!1&&(i.clearColor(ie,ne,F,N),Bt.copy(yt))},reset:function(){X=!1,Tt=null,Bt.set(-1,0,0,0)}}}function n(){let X=!1,yt=!1,Tt=null,Bt=null,ie=null;return{setReversed:function(ne){if(yt!==ne){let F=t.get("EXT_clip_control");ne?F.clipControlEXT(F.LOWER_LEFT_EXT,F.ZERO_TO_ONE_EXT):F.clipControlEXT(F.LOWER_LEFT_EXT,F.NEGATIVE_ONE_TO_ONE_EXT),yt=ne;let N=ie;ie=null,this.setClear(N)}},getReversed:function(){return yt},setTest:function(ne){ne?Dt(i.DEPTH_TEST):Vt(i.DEPTH_TEST)},setMask:function(ne){Tt!==ne&&!X&&(i.depthMask(ne),Tt=ne)},setFunc:function(ne){if(yt&&(ne=Hd[ne]),Bt!==ne){switch(ne){case bc:i.depthFunc(i.NEVER);break;case Ec:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case Vr:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Dc:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Bt=ne}},setLocked:function(ne){X=ne},setClear:function(ne){ie!==ne&&(ie=ne,yt&&(ne=1-ne),i.clearDepth(ne))},reset:function(){X=!1,Tt=null,Bt=null,ie=null,yt=!1}}}function s(){let X=!1,yt=null,Tt=null,Bt=null,ie=null,ne=null,F=null,N=null,j=null;return{setTest:function(K){X||(K?Dt(i.STENCIL_TEST):Vt(i.STENCIL_TEST))},setMask:function(K){yt!==K&&!X&&(i.stencilMask(K),yt=K)},setFunc:function(K,et,pt){(Tt!==K||Bt!==et||ie!==pt)&&(i.stencilFunc(K,et,pt),Tt=K,Bt=et,ie=pt)},setOp:function(K,et,pt){(ne!==K||F!==et||N!==pt)&&(i.stencilOp(K,et,pt),ne=K,F=et,N=pt)},setLocked:function(K){X=K},setClear:function(K){j!==K&&(i.clearStencil(K),j=K)},reset:function(){X=!1,yt=null,Tt=null,Bt=null,ie=null,ne=null,F=null,N=null,j=null}}}let r=new e,o=new n,a=new s,l={},h=new WeakMap,d={},m={},c={},u=new WeakMap,f=[],g=null,p=!1,_=null,y=null,w=null,v=null,E=null,M=null,x=null,S=new $t(0,0,0),R=0,C=!1,P=null,z=null,k=null,q=null,J=null,ht=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Q=!1,ot=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(ot=parseFloat(/^WebGL (\d)/.exec(W)[1]),Q=ot>=1):W.indexOf("OpenGL ES")!==-1&&(ot=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),Q=ot>=2);let O=null,B={},H=i.getParameter(i.SCISSOR_BOX),nt=i.getParameter(i.VIEWPORT),V=new un().fromArray(H),ft=new un().fromArray(nt);function wt(X,yt,Tt,Bt){let ie=new Uint8Array(4),ne=i.createTexture();i.bindTexture(X,ne),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let F=0;F<Tt;F++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(yt,0,i.RGBA,1,1,Bt,0,i.RGBA,i.UNSIGNED_BYTE,ie):i.texImage2D(yt+F,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ie);return ne}let bt={};bt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),bt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),bt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),Dt(i.DEPTH_TEST),o.setFunc(Vr),Ot(!1),Ee(su),Dt(i.CULL_FACE),Ft(Ss);function Dt(X){d[X]!==!0&&(i.enable(X),d[X]=!0)}function Vt(X){d[X]!==!1&&(i.disable(X),d[X]=!1)}function Pt(X,yt){return X===i.FRAMEBUFFER?c[i.DRAW_FRAMEBUFFER]===yt&&c[i.READ_FRAMEBUFFER]===yt?!1:(i.bindFramebuffer(i.FRAMEBUFFER,yt),c[i.DRAW_FRAMEBUFFER]=yt,c[i.READ_FRAMEBUFFER]=yt,!0):c[X]===yt?!1:(i.bindFramebuffer(X,yt),c[X]=yt,!0)}function te(X){return X===i.FRAMEBUFFER&&(X=i.DRAW_FRAMEBUFFER),c[X]||null}function ue(X,yt){let Tt=f,Bt=!1;if(X){Tt=u.get(yt),Tt===void 0&&(Tt=[],u.set(yt,Tt));let ie=X.textures;if(Tt.length!==ie.length||Tt[0]!==i.COLOR_ATTACHMENT0){for(let ne=0,F=ie.length;ne<F;ne++)Tt[ne]=i.COLOR_ATTACHMENT0+ne;Tt.length=ie.length,Bt=!0}}else Tt[0]!==i.BACK&&(Tt[0]=i.BACK,Bt=!0);Bt&&i.drawBuffers(Tt)}function _e(X){return g!==X?(i.useProgram(X),g=X,!0):!1}let xt={[lr]:i.FUNC_ADD,[pd]:i.FUNC_SUBTRACT,[md]:i.FUNC_REVERSE_SUBTRACT};xt[gd]=i.MIN,xt[_d]=i.MAX;let Nt={[xd]:i.ZERO,[yd]:i.ONE,[vd]:i.SRC_COLOR,[au]:i.SRC_ALPHA,[Td]:i.SRC_ALPHA_SATURATE,[bd]:i.DST_COLOR,[wd]:i.DST_ALPHA,[Md]:i.ONE_MINUS_SRC_COLOR,[cu]:i.ONE_MINUS_SRC_ALPHA,[Ed]:i.ONE_MINUS_DST_COLOR,[Sd]:i.ONE_MINUS_DST_ALPHA,[Ad]:i.CONSTANT_COLOR,[Dd]:i.ONE_MINUS_CONSTANT_COLOR,[Cd]:i.CONSTANT_ALPHA,[Rd]:i.ONE_MINUS_CONSTANT_ALPHA};function Ft(X,yt,Tt,Bt,ie,ne,F,N,j,K){if(X===Ss){p===!0&&(Vt(i.BLEND),p=!1);return}if(p===!1&&(Dt(i.BLEND),p=!0),X!==dd){if(X!==_||K!==C){if((y!==lr||E!==lr)&&(i.blendEquation(i.FUNC_ADD),y=lr,E=lr),K)switch(X){case Ws:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFunc(i.ONE,i.ONE);break;case ru:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case ou:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:ke("WebGLState: Invalid blending: ",X);break}else switch(X){case Ws:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case ri:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case ru:ke("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ou:ke("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ke("WebGLState: Invalid blending: ",X);break}w=null,v=null,M=null,x=null,S.set(0,0,0),R=0,_=X,C=K}return}ie=ie||yt,ne=ne||Tt,F=F||Bt,(yt!==y||ie!==E)&&(i.blendEquationSeparate(xt[yt],xt[ie]),y=yt,E=ie),(Tt!==w||Bt!==v||ne!==M||F!==x)&&(i.blendFuncSeparate(Nt[Tt],Nt[Bt],Nt[ne],Nt[F]),w=Tt,v=Bt,M=ne,x=F),(N.equals(S)===!1||j!==R)&&(i.blendColor(N.r,N.g,N.b,j),S.copy(N),R=j),_=X,C=!1}function ae(X,yt){X.side===ye?Vt(i.CULL_FACE):Dt(i.CULL_FACE);let Tt=X.side===qn;yt&&(Tt=!Tt),Ot(Tt),X.blending===Ws&&X.transparent===!1?Ft(Ss):Ft(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),o.setFunc(X.depthFunc),o.setTest(X.depthTest),o.setMask(X.depthWrite),r.setMask(X.colorWrite);let Bt=X.stencilWrite;a.setTest(Bt),Bt&&(a.setMask(X.stencilWriteMask),a.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),a.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Z(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?Dt(i.SAMPLE_ALPHA_TO_COVERAGE):Vt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(X){P!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),P=X)}function Ee(X){X!==hd?(Dt(i.CULL_FACE),X!==z&&(X===su?i.cullFace(i.BACK):X===ud?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Vt(i.CULL_FACE),z=X}function we(X){X!==k&&(Q&&i.lineWidth(X),k=X)}function Z(X,yt,Tt){X?(Dt(i.POLYGON_OFFSET_FILL),(q!==yt||J!==Tt)&&(q=yt,J=Tt,o.getReversed()&&(yt=-yt,Tt=-Tt),i.polygonOffset(yt,Tt))):Vt(i.POLYGON_OFFSET_FILL)}function qt(X){X?Dt(i.SCISSOR_TEST):Vt(i.SCISSOR_TEST)}function ee(X){X===void 0&&(X=i.TEXTURE0+ht-1),O!==X&&(i.activeTexture(X),O=X)}function U(X,yt,Tt){Tt===void 0&&(O===null?Tt=i.TEXTURE0+ht-1:Tt=O);let Bt=B[Tt];Bt===void 0&&(Bt={type:void 0,texture:void 0},B[Tt]=Bt),(Bt.type!==X||Bt.texture!==yt)&&(O!==Tt&&(i.activeTexture(Tt),O=Tt),i.bindTexture(X,yt||bt[X]),Bt.type=X,Bt.texture=yt)}function Ut(){let X=B[O];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function Gt(){try{i.compressedTexImage2D(...arguments)}catch(X){ke("WebGLState:",X)}}function Jt(){try{i.compressedTexImage3D(...arguments)}catch(X){ke("WebGLState:",X)}}function gt(){try{i.texSubImage2D(...arguments)}catch(X){ke("WebGLState:",X)}}function Lt(){try{i.texSubImage3D(...arguments)}catch(X){ke("WebGLState:",X)}}function It(){try{i.compressedTexSubImage2D(...arguments)}catch(X){ke("WebGLState:",X)}}function kt(){try{i.compressedTexSubImage3D(...arguments)}catch(X){ke("WebGLState:",X)}}function D(){try{i.texStorage2D(...arguments)}catch(X){ke("WebGLState:",X)}}function b(){try{i.texStorage3D(...arguments)}catch(X){ke("WebGLState:",X)}}function $(){try{i.texImage2D(...arguments)}catch(X){ke("WebGLState:",X)}}function mt(){try{i.texImage3D(...arguments)}catch(X){ke("WebGLState:",X)}}function Y(X){return m[X]!==void 0?m[X]:i.getParameter(X)}function _t(X,yt){m[X]!==yt&&(i.pixelStorei(X,yt),m[X]=yt)}function Et(X){V.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),V.copy(X))}function lt(X){ft.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),ft.copy(X))}function dt(X,yt){let Tt=h.get(yt);Tt===void 0&&(Tt=new WeakMap,h.set(yt,Tt));let Bt=Tt.get(X);Bt===void 0&&(Bt=i.getUniformBlockIndex(yt,X.name),i.uniformBlockBinding(yt,Bt,Bt),Tt.set(X,Bt))}function Xt(X,yt,Tt){let ie=h.get(yt).get(X);l[ie]!==Tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,ie,Tt),l[ie]=Tt)}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),d={},m={},O=null,B={},c={},l={},u=new WeakMap,f=[],g=null,p=!1,_=null,y=null,w=null,v=null,E=null,M=null,x=null,S=new $t(0,0,0),R=0,C=!1,P=null,z=null,k=null,q=null,J=null,V.set(0,0,i.canvas.width,i.canvas.height),ft.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:Dt,disable:Vt,bindFramebuffer:Pt,getBoundFramebuffer:te,drawBuffers:ue,useProgram:_e,setBlending:Ft,setMaterial:ae,setFlipSided:Ot,setCullFace:Ee,setLineWidth:we,setPolygonOffset:Z,setScissorTest:qt,activeTexture:ee,bindTexture:U,unbindTexture:Ut,compressedTexImage2D:Gt,compressedTexImage3D:Jt,texImage2D:$,texImage3D:mt,pixelStorei:_t,getParameter:Y,updateUBOMapping:dt,uniformBlockBinding:Xt,texStorage2D:D,texStorage3D:b,texSubImage2D:gt,texSubImage3D:Lt,compressedTexSubImage2D:It,compressedTexSubImage3D:kt,scissor:Et,viewport:lt,reset:he}}function Ex(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new At,d=new WeakMap,m=new Set,c,u=new WeakMap,f=new Set,g=new FinalizationRegistry(D=>f.delete(D)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(D,b){return p?new OffscreenCanvas(D,b):zr("canvas")}function y(D,b,$){let mt=1,Y=kt(D);if((Y.width>$||Y.height>$)&&(mt=$/Math.max(Y.width,Y.height)),mt<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){let _t=Math.floor(mt*Y.width),Et=Math.floor(mt*Y.height);c===void 0&&(c=_(_t,Et));let lt=b?_(_t,Et):c;return lt.width=_t,lt.height=Et,lt.getContext("2d").drawImage(D,0,0,_t,Et),Be("WebGLRenderer: Texture has been resized from ("+Y.width+"x"+Y.height+") to ("+_t+"x"+Et+")."),lt}else return"data"in D&&Be("WebGLRenderer: Image in DataTexture is too big ("+Y.width+"x"+Y.height+")."),D;return D}function w(D){return D.type===oi&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:D.generateMipmaps}function v(D){i.generateMipmap(D)}function E(D){return D.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?i.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(D,b,$,mt,Y,_t=!1){if(D!==null){if(i[D]!==void 0)return i[D];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let Et;mt&&(Et=t.get("EXT_texture_norm16"),Et||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let lt=b;if(b===i.RED&&($===i.FLOAT&&(lt=i.R32F),$===i.HALF_FLOAT&&(lt=i.R16F),$===i.UNSIGNED_BYTE&&(lt=i.R8),$===i.UNSIGNED_SHORT&&Et&&(lt=Et.R16_EXT),$===i.SHORT&&Et&&(lt=Et.R16_SNORM_EXT)),b===i.RED_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.R8UI),$===i.UNSIGNED_SHORT&&(lt=i.R16UI),$===i.UNSIGNED_INT&&(lt=i.R32UI),$===i.BYTE&&(lt=i.R8I),$===i.SHORT&&(lt=i.R16I),$===i.INT&&(lt=i.R32I)),b===i.RG&&($===i.FLOAT&&(lt=i.RG32F),$===i.HALF_FLOAT&&(lt=i.RG16F),$===i.UNSIGNED_BYTE&&(lt=i.RG8),$===i.UNSIGNED_SHORT&&Et&&(lt=Et.RG16_EXT),$===i.SHORT&&Et&&(lt=Et.RG16_SNORM_EXT)),b===i.RG_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RG8UI),$===i.UNSIGNED_SHORT&&(lt=i.RG16UI),$===i.UNSIGNED_INT&&(lt=i.RG32UI),$===i.BYTE&&(lt=i.RG8I),$===i.SHORT&&(lt=i.RG16I),$===i.INT&&(lt=i.RG32I)),b===i.RGB_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RGB8UI),$===i.UNSIGNED_SHORT&&(lt=i.RGB16UI),$===i.UNSIGNED_INT&&(lt=i.RGB32UI),$===i.BYTE&&(lt=i.RGB8I),$===i.SHORT&&(lt=i.RGB16I),$===i.INT&&(lt=i.RGB32I)),b===i.RGBA_INTEGER&&($===i.UNSIGNED_BYTE&&(lt=i.RGBA8UI),$===i.UNSIGNED_SHORT&&(lt=i.RGBA16UI),$===i.UNSIGNED_INT&&(lt=i.RGBA32UI),$===i.BYTE&&(lt=i.RGBA8I),$===i.SHORT&&(lt=i.RGBA16I),$===i.INT&&(lt=i.RGBA32I)),b===i.RGB&&($===i.UNSIGNED_SHORT&&Et&&(lt=Et.RGB16_EXT),$===i.SHORT&&Et&&(lt=Et.RGB16_SNORM_EXT),$===i.UNSIGNED_INT_5_9_9_9_REV&&(lt=i.RGB9_E5),$===i.UNSIGNED_INT_10F_11F_11F_REV&&(lt=i.R11F_G11F_B10F)),b===i.RGBA){let dt=_t?zo:Qe.getTransfer(Y);$===i.FLOAT&&(lt=i.RGBA32F),$===i.HALF_FLOAT&&(lt=i.RGBA16F),$===i.UNSIGNED_BYTE&&(lt=dt===an?i.SRGB8_ALPHA8:i.RGBA8),$===i.UNSIGNED_SHORT&&Et&&(lt=Et.RGBA16_EXT),$===i.SHORT&&Et&&(lt=Et.RGBA16_SNORM_EXT),$===i.UNSIGNED_SHORT_4_4_4_4&&(lt=i.RGBA4),$===i.UNSIGNED_SHORT_5_5_5_1&&(lt=i.RGB5_A1)}return(lt===i.R16F||lt===i.R32F||lt===i.RG16F||lt===i.RG32F||lt===i.RGBA16F||lt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function x(D,b){let $;return D?b===null||b===zi||b===hr?$=i.DEPTH24_STENCIL8:b===oi?$=i.DEPTH32F_STENCIL8:b===io&&($=i.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===zi||b===hr?$=i.DEPTH_COMPONENT24:b===oi?$=i.DEPTH_COMPONENT32F:b===io&&($=i.DEPTH_COMPONENT16),$}function S(D,b){return w(D)===!0||D.isFramebufferTexture&&D.minFilter!==_n&&D.minFilter!==Gn?Math.log2(Math.max(b.width,b.height))+1:D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?b.mipmaps.length:1}function R(D){let b=new WeakRef(D);n.get(D).__ref=b,f.add(b),g.register(D,b,b)}function C(D){let b=n.get(D).__ref;b!==void 0&&(f.delete(b),g.unregister(b))}function P(D){k(D.target)}function z(D){q(D.target)}function k(D){D.removeEventListener("dispose",P),C(D),ht(D),D.isVideoTexture&&d.delete(D),D.isHTMLTexture&&m.delete(D)}function q(D){D.removeEventListener("dispose",z),C(D),ot(D)}function J(){for(let D of f){let b=D.deref();b!==void 0&&(b.isRenderTarget===!0?q(b):k(b))}f.clear(),m.clear()}function ht(D){let b=n.get(D);if(b.__webglInit===void 0)return;let $=D.source,mt=u.get($);if(mt){let Y=mt[b.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&Q(D),Object.keys(mt).length===0&&u.delete($)}n.remove(D)}function Q(D){let b=n.get(D);i.deleteTexture(b.__webglTexture);let $=D.source,mt=u.get($);delete mt[b.__cacheKey],o.memory.textures--}function ot(D){let b=n.get(D);b.__depthDisposeCallback&&b.__depthDisposeCallback();let $=D.depthTexture;if($&&$.renderTarget===D&&k($),D.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(b.__webglFramebuffer[Y]))for(let _t=0;_t<b.__webglFramebuffer[Y].length;_t++)i.deleteFramebuffer(b.__webglFramebuffer[Y][_t]);else i.deleteFramebuffer(b.__webglFramebuffer[Y]);b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer[Y])}else{if(Array.isArray(b.__webglFramebuffer))for(let Y=0;Y<b.__webglFramebuffer.length;Y++)i.deleteFramebuffer(b.__webglFramebuffer[Y]);else i.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&i.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&i.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let Y=0;Y<b.__webglColorRenderbuffer.length;Y++)b.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(b.__webglColorRenderbuffer[Y]);b.__webglDepthRenderbuffer&&i.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let mt=D.textures;for(let Y=0,_t=mt.length;Y<_t;Y++){let Et=n.get(mt[Y]);Et.__webglTexture&&(i.deleteTexture(Et.__webglTexture),o.memory.textures--),n.remove(mt[Y])}n.remove(D)}let W=0;function O(){W=0}function B(){return W}function H(D){W=D}function nt(){let D=W;return D>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,D}function V(D){let b=[];return b.push(D.wrapS),b.push(D.wrapT),b.push(D.wrapR||0),b.push(D.magFilter),b.push(D.minFilter),b.push(D.anisotropy),b.push(D.internalFormat),b.push(D.format),b.push(D.type),b.push(D.generateMipmaps),b.push(D.mipmapsAutoUpdate),b.push(D.premultiplyAlpha),b.push(D.flipY),b.push(D.unpackAlignment),b.push(D.colorSpace),b.join()}function ft(D,b){let $=n.get(D);if(D.isVideoTexture&&Lt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&$.__version!==D.version){let mt=D.image;if(mt===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{Ft($,D,b);return}}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,$.__webglTexture,i.TEXTURE0+b)}function wt(D,b){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Ft($,D,b);return}else D.isExternalTexture&&($.__webglTexture=D.sourceTexture?D.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,$.__webglTexture,i.TEXTURE0+b)}function bt(D,b){let $=n.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&$.__version!==D.version){Ft($,D,b);return}e.bindTexture(i.TEXTURE_3D,$.__webglTexture,i.TEXTURE0+b)}function Dt(D,b){let $=n.get(D);if(D.version>0&&$.__version!==D.version){ae($,D,b);return}e.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture,i.TEXTURE0+b)}let Vt={[Ki]:i.REPEAT,[Zi]:i.CLAMP_TO_EDGE,[Ic]:i.MIRRORED_REPEAT},Pt={[_n]:i.NEAREST,[rl]:i.NEAREST_MIPMAP_NEAREST,[xu]:i.NEAREST_MIPMAP_LINEAR,[Gn]:i.LINEAR,[Pd]:i.LINEAR_MIPMAP_NEAREST,[Es]:i.LINEAR_MIPMAP_LINEAR},te={[kd]:i.NEVER,[Au]:i.ALWAYS,[Bd]:i.LESS,[Eu]:i.LEQUAL,[Vd]:i.EQUAL,[Tu]:i.GEQUAL,[Ld]:i.GREATER,[zd]:i.NOTEQUAL};function ue(D,b){let $=b.magFilter,mt=b.minFilter;if(b.type===oi&&b.format!==Qi&&b.format!==es&&t.has("OES_texture_float_linear")===!1&&(($!==_n||mt!==_n&&mt!==rl)&&Ti("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),$=_n,mt=mt!==_n&&mt!==Gn&&b.mipmaps.length>0?rl:_n),i.texParameteri(D,i.TEXTURE_WRAP_S,Vt[b.wrapS]),i.texParameteri(D,i.TEXTURE_WRAP_T,Vt[b.wrapT]),(D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY)&&i.texParameteri(D,i.TEXTURE_WRAP_R,Vt[b.wrapR]),i.texParameteri(D,i.TEXTURE_MAG_FILTER,Pt[$]),i.texParameteri(D,i.TEXTURE_MIN_FILTER,Pt[mt]),b.compareFunction&&(i.texParameteri(D,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(D,i.TEXTURE_COMPARE_FUNC,te[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===_n||b.minFilter!==xu&&b.minFilter!==Es||b.type===oi&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||n.get(b).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(D,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),n.get(b).__currentAnisotropy=b.anisotropy}}}function _e(D,b){let $=!1;D.__webglInit===void 0&&(D.__webglInit=!0,b.addEventListener("dispose",P),R(b));let mt=b.source,Y=u.get(mt);Y===void 0&&(Y={},u.set(mt,Y));let _t=V(b);if(_t!==D.__cacheKey){Y[_t]===void 0&&(Y[_t]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,$=!0),Y[_t].usedTimes++;let Et=Y[D.__cacheKey];Et!==void 0&&(Y[D.__cacheKey].usedTimes--,Et.usedTimes===0&&Q(b)),D.__cacheKey=_t,D.__webglTexture=Y[_t].texture}return $}function xt(D,b,$){return Math.floor(Math.floor(D/$)/b)}function Nt(D,b,$,mt){let _t=D.updateRanges;if(_t.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,b.width,b.height,$,mt,b.data);else{_t.sort((he,X)=>he.start-X.start);let Et=0;for(let he=1;he<_t.length;he++){let X=_t[Et],yt=_t[he],Tt=X.start+X.count,Bt=xt(yt.start,b.width,4),ie=xt(X.start,b.width,4);yt.start<=Tt+1&&Bt===ie&&xt(yt.start+yt.count-1,b.width,4)===Bt?X.count=Math.max(X.count,yt.start+yt.count-X.start):(++Et,_t[Et]=yt)}_t.length=Et+1;let lt=e.getParameter(i.UNPACK_ROW_LENGTH),dt=e.getParameter(i.UNPACK_SKIP_PIXELS),Xt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,b.width);for(let he=0,X=_t.length;he<X;he++){let yt=_t[he],Tt=Math.floor(yt.start/4),Bt=Math.ceil(yt.count/4),ie=Tt%b.width,ne=Math.floor(Tt/b.width),F=Bt,N=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ie),e.pixelStorei(i.UNPACK_SKIP_ROWS,ne),e.texSubImage2D(i.TEXTURE_2D,0,ie,ne,F,N,$,mt,b.data)}D.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,lt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,dt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Xt)}}function Ft(D,b,$){let mt=i.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),b.isData3DTexture&&(mt=i.TEXTURE_3D);let Y=_e(D,b),_t=b.source;e.bindTexture(mt,D.__webglTexture,i.TEXTURE0+$);let Et=n.get(_t);if(_t.version!==Et.__version||Y===!0){if(e.activeTexture(i.TEXTURE0+$),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let N=Qe.getPrimaries(Qe.workingColorSpace),j=b.colorSpace===Ts?null:Qe.getPrimaries(b.colorSpace),K=b.colorSpace===Ts||N===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K)}e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment);let dt=y(b.image,!1,s.maxTextureSize);dt=It(b,dt);let Xt=r.convert(b.format,b.colorSpace),he=r.convert(b.type),X=M(b.internalFormat,Xt,he,b.normalized,b.colorSpace,b.isVideoTexture);ue(mt,b);let yt,Tt=b.mipmaps,Bt=b.isVideoTexture!==!0,ie=Et.__version===void 0||Y===!0,ne=_t.dataReady,F=S(b,dt);if(b.isDepthTexture)X=x(b.format===es,b.type),ie&&(Bt?e.texStorage2D(i.TEXTURE_2D,1,X,dt.width,dt.height):e.texImage2D(i.TEXTURE_2D,0,X,dt.width,dt.height,0,Xt,he,null));else if(b.isDataTexture)if(Tt.length>0){Bt&&ie&&e.texStorage2D(i.TEXTURE_2D,F,X,Tt[0].width,Tt[0].height);for(let N=0,j=Tt.length;N<j;N++)yt=Tt[N],Bt?ne&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,yt.width,yt.height,Xt,he,yt.data):e.texImage2D(i.TEXTURE_2D,N,X,yt.width,yt.height,0,Xt,he,yt.data);b.generateMipmaps=!1}else Bt?(ie&&e.texStorage2D(i.TEXTURE_2D,F,X,dt.width,dt.height),ne&&Nt(b,dt,Xt,he)):e.texImage2D(i.TEXTURE_2D,0,X,dt.width,dt.height,0,Xt,he,dt.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){Bt&&ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,F,X,Tt[0].width,Tt[0].height,dt.depth);for(let N=0,j=Tt.length;N<j;N++)if(yt=Tt[N],b.format!==yi)if(Xt!==null)if(Bt){if(ne)if(b.layerUpdates.size>0){let K=Ou(yt.width,yt.height,b.format,b.type);for(let et of b.layerUpdates){let pt=yt.data.subarray(et*K/yt.data.BYTES_PER_ELEMENT,(et+1)*K/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,et,yt.width,yt.height,1,Xt,pt)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,yt.width,yt.height,dt.depth,Xt,yt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,N,X,yt.width,yt.height,dt.depth,0,yt.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Bt?ne&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,N,0,0,0,yt.width,yt.height,dt.depth,Xt,he,yt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,N,X,yt.width,yt.height,dt.depth,0,Xt,he,yt.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{Bt&&ie&&e.texStorage2D(i.TEXTURE_2D,F,X,Tt[0].width,Tt[0].height);for(let N=0,j=Tt.length;N<j;N++)yt=Tt[N],b.format!==yi?Xt!==null?Bt?ne&&e.compressedTexSubImage2D(i.TEXTURE_2D,N,0,0,yt.width,yt.height,Xt,yt.data):e.compressedTexImage2D(i.TEXTURE_2D,N,X,yt.width,yt.height,0,yt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Bt?ne&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,yt.width,yt.height,Xt,he,yt.data):e.texImage2D(i.TEXTURE_2D,N,X,yt.width,yt.height,0,Xt,he,yt.data)}else if(b.isDataArrayTexture)if(Bt){if(ie&&e.texStorage3D(i.TEXTURE_2D_ARRAY,F,X,dt.width,dt.height,dt.depth),ne)if(b.layerUpdates.size>0){let N=Ou(dt.width,dt.height,b.format,b.type);for(let j of b.layerUpdates){let K=dt.data.subarray(j*N/dt.data.BYTES_PER_ELEMENT,(j+1)*N/dt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,j,dt.width,dt.height,1,Xt,he,K)}b.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,Xt,he,dt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,X,dt.width,dt.height,dt.depth,0,Xt,he,dt.data);else if(b.isData3DTexture)Bt?(ie&&e.texStorage3D(i.TEXTURE_3D,F,X,dt.width,dt.height,dt.depth),ne&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,Xt,he,dt.data)):e.texImage3D(i.TEXTURE_3D,0,X,dt.width,dt.height,dt.depth,0,Xt,he,dt.data);else if(b.isFramebufferTexture){if(ie)if(Bt)e.texStorage2D(i.TEXTURE_2D,F,X,dt.width,dt.height);else{let N=dt.width,j=dt.height;for(let K=0;K<F;K++)e.texImage2D(i.TEXTURE_2D,K,X,N,j,0,Xt,he,null),N>>=1,j>>=1}}else if(b.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let N=i.canvas;if(N.getAttribute("content")!=="drawable"&&N.setAttribute("content","drawable"),dt.hasAttribute("drawable")||dt.setAttribute("drawable",""),dt.parentNode!==N){N.appendChild(dt),m.add(b),N.onpaint=pt=>{let Mt=pt.changedElements;for(let Rt of m)Mt.includes(Rt.image)&&(Rt.needsUpdate=!0)},N.requestPaint();return}let j;try{j=N.getElementImageDefaultSize(dt)}catch(pt){if(pt.name!=="InvalidStateError")throw pt;N.requestPaint();return}let K=Math.ceil(j.width),et=Math.ceil(j.height);if(K===0||et===0)return;(ie||D.__width!==K||D.__height!==et)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,K,et,0,i.RGBA,i.UNSIGNED_BYTE,null),D.__width=K,D.__height=et),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,dt,{width:K,height:et}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(Tt.length>0){if(Bt&&ie){let N=kt(Tt[0]);e.texStorage2D(i.TEXTURE_2D,F,X,N.width,N.height)}for(let N=0,j=Tt.length;N<j;N++)yt=Tt[N],Bt?ne&&e.texSubImage2D(i.TEXTURE_2D,N,0,0,Xt,he,yt):e.texImage2D(i.TEXTURE_2D,N,X,Xt,he,yt);b.generateMipmaps=!1}else if(Bt){if(ie){let N=kt(dt);e.texStorage2D(i.TEXTURE_2D,F,X,N.width,N.height)}ne&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Xt,he,dt)}else e.texImage2D(i.TEXTURE_2D,0,X,Xt,he,dt);w(b)&&b.mipmapsAutoUpdate===!0&&v(mt),Et.__version=_t.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function ae(D,b,$){if(b.image.length!==6)return;let mt=_e(D,b),Y=b.source;e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+$);let _t=n.get(Y);if(Y.version!==_t.__version||mt===!0){e.activeTexture(i.TEXTURE0+$);let Et=Qe.getPrimaries(Qe.workingColorSpace),lt=b.colorSpace===Ts?null:Qe.getPrimaries(b.colorSpace),dt=b.colorSpace===Ts||Et===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Xt=b.isCompressedTexture||b.image[0].isCompressedTexture,he=b.image[0]&&b.image[0].isDataTexture,X=[];for(let et=0;et<6;et++)!Xt&&!he?X[et]=y(b.image[et],!0,s.maxCubemapSize):X[et]=he?b.image[et].image:b.image[et],X[et]=It(b,X[et]);let yt=X[0],Tt=r.convert(b.format,b.colorSpace),Bt=r.convert(b.type),ie=M(b.internalFormat,Tt,Bt,b.normalized,b.colorSpace),ne=b.isVideoTexture!==!0,F=_t.__version===void 0||mt===!0,N=Y.dataReady,j=S(b,yt);ue(i.TEXTURE_CUBE_MAP,b);let K;if(b.isDepthTexture){if(ie=x(b.format===es,b.type),F)if(ne)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ie,yt.width,yt.height);else for(let et=0;et<6;et++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,yt.width,yt.height,0,Tt,Bt,null)}else if(Xt){ne&&F&&e.texStorage2D(i.TEXTURE_CUBE_MAP,j,ie,yt.width,yt.height);for(let et=0;et<6;et++){K=X[et].mipmaps;for(let pt=0;pt<K.length;pt++){let Mt=K[pt];b.format!==yi?Tt!==null?ne?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,0,0,Mt.width,Mt.height,Tt,Mt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,ie,Mt.width,Mt.height,0,Mt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ne?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,0,0,Mt.width,Mt.height,Tt,Bt,Mt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt,ie,Mt.width,Mt.height,0,Tt,Bt,Mt.data)}}}else{if(K=b.mipmaps,ne&&F){K.length>0&&j++;let et=kt(X[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,j,ie,et.width,et.height)}for(let et=0;et<6;et++)if(he){ne?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,X[et].width,X[et].height,Tt,Bt,X[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,X[et].width,X[et].height,0,Tt,Bt,X[et].data);for(let pt=0;pt<K.length;pt++){let Rt=K[pt].image[et].image;ne?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,0,0,Rt.width,Rt.height,Tt,Bt,Rt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,ie,Rt.width,Rt.height,0,Tt,Bt,Rt.data)}}else{ne?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Tt,Bt,X[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ie,Tt,Bt,X[et]);for(let pt=0;pt<K.length;pt++){let Mt=K[pt];ne?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,0,0,Tt,Bt,Mt.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,pt+1,ie,Tt,Bt,Mt.image[et])}}}w(b)&&b.mipmapsAutoUpdate===!0&&v(i.TEXTURE_CUBE_MAP),_t.__version=Y.version,b.onUpdate&&b.onUpdate(b)}D.__version=b.version}function Ot(D,b,$,mt,Y,_t){let Et=r.convert($.format,$.colorSpace),lt=r.convert($.type),dt=M($.internalFormat,Et,lt,$.normalized,$.colorSpace),Xt=n.get(b),he=n.get($);if(he.__renderTarget=b,!Xt.__hasExternalTextures){let X=Math.max(1,b.width>>_t),yt=Math.max(1,b.height>>_t);Y===i.TEXTURE_3D||Y===i.TEXTURE_2D_ARRAY?e.texImage3D(Y,_t,dt,X,yt,b.depth,0,Et,lt,null):e.texImage2D(Y,_t,dt,X,yt,0,Et,lt,null)}e.bindFramebuffer(i.FRAMEBUFFER,D),gt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,Y,he.__webglTexture,0,Jt(b)):(Y===i.TEXTURE_2D||Y>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,Y,he.__webglTexture,_t),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ee(D,b,$){if(i.bindRenderbuffer(i.RENDERBUFFER,D),b.depthBuffer){let mt=b.depthTexture,Y=mt&&mt.isDepthTexture?mt.type:null,_t=x(b.stencilBuffer,Y),Et=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;gt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(b),_t,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(b),_t,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,_t,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,D)}else{let mt=b.textures;for(let Y=0;Y<mt.length;Y++){let _t=mt[Y],Et=r.convert(_t.format,_t.colorSpace),lt=r.convert(_t.type),dt=M(_t.internalFormat,Et,lt,_t.normalized,_t.colorSpace);gt(b)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(b),dt,b.width,b.height):$?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(b),dt,b.width,b.height):i.renderbufferStorage(i.RENDERBUFFER,dt,b.width,b.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(D,b,$){let mt=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,D),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Y=n.get(b.depthTexture);Y.__renderTarget=b;let _t=mt?b.depthTexture.image[0]:b.depthTexture.image;(!Y.__webglTexture||_t.width!==b.width||_t.height!==b.height)&&(_t.width=b.width,_t.height=b.height,b.depthTexture.needsUpdate=!0),mt?Dt(b.depthTexture,0):ft(b.depthTexture,0);let Et=Y.__webglTexture,lt=Jt(b),dt=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+$:i.TEXTURE_2D,Xt=b.depthTexture.format===es?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(b.depthTexture.format===Qi)gt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xt,dt,Et,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Xt,dt,Et,0);else if(b.depthTexture.format===es)gt(b)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Xt,dt,Et,0,lt):i.framebufferTexture2D(i.FRAMEBUFFER,Xt,dt,Et,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Z(D){let b=n.get(D),$=D.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==D.depthTexture){let mt=D.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),mt){let Y=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,mt.removeEventListener("dispose",Y)};mt.addEventListener("dispose",Y),b.__depthDisposeCallback=Y}b.__boundDepthTexture=mt}if(D.depthTexture&&!b.__autoAllocateDepthBuffer)if($)for(let mt=0;mt<6;mt++)we(b.__webglFramebuffer[mt],D,mt);else D.texture.mipmaps.length>0?we(b.__webglFramebuffer[0],D,0):we(b.__webglFramebuffer,D,0);else if($){b.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[mt]),b.__webglDepthbuffer[mt]===void 0)b.__webglDepthbuffer[mt]=i.createRenderbuffer(),Ee(b.__webglDepthbuffer[mt],D,!1);else{let Y=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=b.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,_t)}}else if(D.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=i.createRenderbuffer(),Ee(b.__webglDepthbuffer,D,!1);else{let Y=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,_t=b.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,_t),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,_t)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function qt(D,b,$){let mt=n.get(D);b!==void 0&&Ot(mt.__webglFramebuffer,D,D.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),$!==void 0&&Z(D)}function ee(D){let b=D.texture,$=n.get(D),mt=n.get(b);D.addEventListener("dispose",z),R(D);let Y=D.textures,_t=D.isWebGLCubeRenderTarget===!0,Et=Y.length>1;if(Et||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=b.version,o.memory.textures++),_t){$.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(b.mipmaps.length>0){$.__webglFramebuffer[lt]=[];for(let dt=0;dt<b.mipmaps.length;dt++)$.__webglFramebuffer[lt][dt]=i.createFramebuffer()}else $.__webglFramebuffer[lt]=i.createFramebuffer()}else{if(b.mipmaps.length>0){$.__webglFramebuffer=[];for(let lt=0;lt<b.mipmaps.length;lt++)$.__webglFramebuffer[lt]=i.createFramebuffer()}else $.__webglFramebuffer=i.createFramebuffer();if(Et)for(let lt=0,dt=Y.length;lt<dt;lt++){let Xt=n.get(Y[lt]);Xt.__webglTexture===void 0&&(Xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(D.samples>0&&gt(D)===!1){$.__webglMultisampledFramebuffer=i.createFramebuffer(),$.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,$.__webglMultisampledFramebuffer);for(let lt=0;lt<Y.length;lt++){let dt=Y[lt];$.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,$.__webglColorRenderbuffer[lt]);let Xt=r.convert(dt.format,dt.colorSpace),he=r.convert(dt.type),X=M(dt.internalFormat,Xt,he,dt.normalized,dt.colorSpace,D.isXRRenderTarget===!0),yt=Jt(D);i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,X,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,$.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),D.depthBuffer&&($.__webglDepthRenderbuffer=i.createRenderbuffer(),Ee($.__webglDepthRenderbuffer,D,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(_t){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),ue(i.TEXTURE_CUBE_MAP,b);for(let lt=0;lt<6;lt++)if(b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)Ot($.__webglFramebuffer[lt][dt],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,dt);else Ot($.__webglFramebuffer[lt],D,b,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);w(b)?v(i.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(Et){for(let lt=0,dt=Y.length;lt<dt;lt++){let Xt=Y[lt],he=n.get(Xt),X=i.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(X=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(X,he.__webglTexture),ue(X,Xt),Ot($.__webglFramebuffer,D,Xt,i.COLOR_ATTACHMENT0+lt,X,0),w(Xt)&&v(X)}e.unbindTexture()}else{let lt=i.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(lt=D.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(lt,mt.__webglTexture),ue(lt,b),b.mipmaps.length>0)for(let dt=0;dt<b.mipmaps.length;dt++)Ot($.__webglFramebuffer[dt],D,b,i.COLOR_ATTACHMENT0,lt,dt);else Ot($.__webglFramebuffer,D,b,i.COLOR_ATTACHMENT0,lt,0);w(b)?v(lt):b.mipmaps.length>0&&i.texParameteri(lt,i.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}D.depthBuffer&&Z(D)}function U(D){let b=D.textures;for(let $=0,mt=b.length;$<mt;$++){let Y=b[$];if(w(Y)&&Y.mipmapsAutoUpdate===!0){let _t=E(D),Et=n.get(Y).__webglTexture;e.bindTexture(_t,Et),v(_t),e.unbindTexture()}}}let Ut=[];function Gt(D){if(D.samples>0){if(gt(D)===!1){let b=D.textures,$=D.width,mt=D.height,Y=i.COLOR_BUFFER_BIT,_t=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(D),lt=b.length>1;if(lt)for(let Xt=0;Xt<b.length;Xt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),D.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let Xt=0;Xt<b.length;Xt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(Y|=i.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(Y|=i.STENCIL_BUFFER_BIT)),lt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Xt]);let he=n.get(b[Xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,he,0)}i.blitFramebuffer(0,0,$,mt,0,0,$,mt,Y,i.NEAREST),l===!0&&(Ut.length=0,Ut.push(i.COLOR_ATTACHMENT0+Xt),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&Ut.push(_t),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let Xt=0;Xt<b.length;Xt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[Xt]);let he=n.get(b[Xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Xt,i.TEXTURE_2D,he,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&l){let b=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[b])}}}function Jt(D){return Math.min(s.maxSamples,D.samples)}function gt(D){let b=n.get(D);return D.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Lt(D){let b=o.render.frame;d.get(D)!==b&&(d.set(D,b),D.update())}function It(D,b){let $=D.colorSpace,mt=D.format,Y=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||$!==Js&&$!==Ts&&(Qe.getTransfer($)===an?(mt!==yi||Y!==li)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ke("WebGLTextures: Unsupported texture color space:",$)),b}function kt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(h.width=D.naturalWidth||D.width,h.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(h.width=D.displayWidth,h.height=D.displayHeight):(h.width=D.width,h.height=D.height),h}this.allocateTextureUnit=nt,this.resetTextureUnits=O,this.getTextureUnits=B,this.setTextureUnits=H,this.setTexture2D=ft,this.setTexture2DArray=wt,this.setTexture3D=bt,this.setTextureCube=Dt,this.rebindTextures=qt,this.setupRenderTarget=ee,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=Gt,this.setupDepthRenderbuffer=Z,this.setupFrameBufferTexture=Ot,this.useMultisampledRTT=gt,this.dispose=J}function Tx(i,t){function e(n,s=Ts){let r,o=Qe.getTransfer(s);if(n===li)return i.UNSIGNED_BYTE;if(n===al)return i.UNSIGNED_SHORT_4_4_4_4;if(n===cl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mu)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===wu)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yu)return i.BYTE;if(n===vu)return i.SHORT;if(n===io)return i.UNSIGNED_SHORT;if(n===ol)return i.INT;if(n===zi)return i.UNSIGNED_INT;if(n===oi)return i.FLOAT;if(n===Fn)return i.HALF_FLOAT;if(n===Su)return i.ALPHA;if(n===bu)return i.RGB;if(n===yi)return i.RGBA;if(n===Qi)return i.DEPTH_COMPONENT;if(n===es)return i.DEPTH_STENCIL;if(n===so)return i.RED;if(n===ll)return i.RED_INTEGER;if(n===Xs)return i.RG;if(n===hl)return i.RG_INTEGER;if(n===ul)return i.RGBA_INTEGER;if(n===ua||n===fa||n===da||n===pa)if(o===an)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ua)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ua)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===fa)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===da)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fl||n===dl||n===pl||n===ml)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===dl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===pl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ml)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===gl||n===_l||n===xl||n===yl||n===vl||n===ma||n===Ml)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===gl||n===_l)return o===an?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===xl)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===yl)return r.COMPRESSED_R11_EAC;if(n===vl)return r.COMPRESSED_SIGNED_R11_EAC;if(n===ma)return r.COMPRESSED_RG11_EAC;if(n===Ml)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===wl||n===Sl||n===bl||n===El||n===Tl||n===Al||n===Dl||n===Cl||n===Rl||n===Il||n===Ul||n===Pl||n===Ol||n===Nl)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Sl)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bl)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===El)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Tl)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Al)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dl)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Cl)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Rl)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Il)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Pl)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ol)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Nl)return o===an?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Fl||n===kl||n===Bl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Fl)return o===an?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Bl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Vl||n===Ll||n===ga||n===zl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Vl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ga)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===zl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===hr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dx=`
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

}`,Xu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ko(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:Ax,fragmentShader:Dx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Wt(new Ve(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hu=class extends ji{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",l=1,h=null,d=null,m=null,c=null,u=null,f=null,g=typeof XRWebGLBinding<"u",p=new Xu,_={},y=e.getContextAttributes(),w=null,v=null,E=[],M=[],x=new At,S=null,R=null,C=new Qn;C.viewport=new un;let P=new Qn;P.viewport=new un;let z=[C,P],k=new sl,q=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let ft=E[V];return ft===void 0&&(ft=new Xr,E[V]=ft),ft.getTargetRaySpace()},this.getControllerGrip=function(V){let ft=E[V];return ft===void 0&&(ft=new Xr,E[V]=ft),ft.getGripSpace()},this.getHand=function(V){let ft=E[V];return ft===void 0&&(ft=new Xr,E[V]=ft),ft.getHandSpace()};function ht(V){let ft=M.indexOf(V.inputSource);if(ft===-1)return;let wt=E[ft];wt!==void 0&&(wt.update(V.inputSource,V.frame,h||o),wt.dispatchEvent({type:V.type,data:V.inputSource}))}function Q(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ot);for(let V=0;V<E.length;V++){let ft=M[V];ft!==null&&(M[V]=null,E[V].disconnect(ft))}q=null,J=null,p.reset();for(let V in _)delete _[V];if(t.setRenderTarget(w),u=null,c=null,m=null,s=null,v=null,nt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(x.width,x.height,!1),R!==null){let V=R.camera;V.fov=R.fov,V.zoom=R.zoom,V.updateProjectionMatrix(),R=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){r=V,n.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(V){h=V},this.getBaseLayer=function(){return c!==null?c:u},this.getBinding=function(){return m===null&&g&&(m=new XRWebGLBinding(s,e)),m},this.getFrame=function(){return f},this.getSession=function(){return s},this.setSession=async function(V){if(s=V,s!==null){if(w=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ot),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(x),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,bt=null,Dt=null;y.depth&&(Dt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?es:Qi,bt=y.stencil?hr:zi);let Vt={colorFormat:e.RGBA8,depthFormat:Dt,scaleFactor:r};m=this.getBinding(),c=m.createProjectionLayer(Vt),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),v=new Cn(c.textureWidth,c.textureHeight,{format:yi,type:li,depthTexture:new vs(c.textureWidth,c.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),v=new Cn(u.framebufferWidth,u.framebufferHeight,{format:yi,type:li,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),h=null,o=await s.requestReferenceSpace(a),nt.setContext(s),nt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ot(V){for(let ft=0;ft<V.removed.length;ft++){let wt=V.removed[ft],bt=M.indexOf(wt);bt>=0&&(M[bt]=null,E[bt].disconnect(wt))}for(let ft=0;ft<V.added.length;ft++){let wt=V.added[ft],bt=M.indexOf(wt);if(bt===-1){for(let Vt=0;Vt<E.length;Vt++)if(Vt>=M.length){M.push(wt),bt=Vt;break}else if(M[Vt]===null){M[Vt]=wt,bt=Vt;break}if(bt===-1)break}let Dt=E[bt];Dt&&Dt.connect(wt)}}function W(V,ft){ft===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices(ft.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(s===null)return;let ft=V.near,wt=V.far;p.texture!==null&&(p.depthNear>0&&(ft=p.depthNear),p.depthFar>0&&(wt=p.depthFar)),k.near=P.near=C.near=ft,k.far=P.far=C.far=wt,(q!==k.near||J!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),q=k.near,J=k.far),k.layers.mask=V.layers.mask|6,C.layers.mask=k.layers.mask&-5,P.layers.mask=k.layers.mask&-3;let bt=V.parent,Dt=k.cameras;W(k,bt);for(let Vt=0;Vt<Dt.length;Vt++)W(Dt[Vt],bt);k.projectionMatrix.copy(C.projectionMatrix),k.projectionMatrixInverse.copy(C.projectionMatrixInverse),R===null&&V.isPerspectiveCamera&&(R={camera:V,fov:V.fov,zoom:V.zoom}),O(V,k,bt)};function O(V,ft,wt){wt===null?V.matrix.copy(ft.matrixWorld):(V.matrix.copy(wt.matrixWorld),V.matrix.invert(),V.matrix.multiply(ft.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy(ft.projectionMatrix),V.projectionMatrixInverse.copy(ft.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Pc*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(c===null&&u===null))return l},this.setFoveation=function(V){l=V,c!==null&&(c.fixedFoveation=V),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=V)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(V){return _[V]};let B=null;function H(V,ft){if(d=ft.getViewerPose(h||o),f=ft,d!==null){let wt=d.views;u!==null&&(t.setRenderTargetFramebuffer(v,u.framebuffer),t.setRenderTarget(v));let bt=!1;wt.length!==k.cameras.length&&(k.cameras.length=0,bt=!0);for(let te=0;te<wt.length;te++){let ue=wt[te],_e=null;if(u!==null)_e=u.getViewport(ue);else{let Nt=m.getViewSubImage(c,ue);_e=Nt.viewport,te===0&&(t.setRenderTargetTextures(v,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(v))}let xt=z[te];xt===void 0&&(xt=new Qn,xt.layers.enable(te),xt.viewport=new un,z[te]=xt),xt.matrix.fromArray(ue.transform.matrix),xt.matrix.decompose(xt.position,xt.quaternion,xt.scale),xt.projectionMatrix.fromArray(ue.projectionMatrix),xt.projectionMatrixInverse.copy(xt.projectionMatrix).invert(),xt.viewport.set(_e.x,_e.y,_e.width,_e.height),te===0&&(k.matrix.copy(xt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),bt===!0&&k.cameras.push(xt)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){m=n.getBinding();let te=m.getDepthInformation(wt[0]);te&&te.isValid&&te.texture&&p.init(te,s.renderState)}if(Dt&&Dt.includes("camera-access")&&g){t.state.unbindTexture(),m=n.getBinding();for(let te=0;te<wt.length;te++){let ue=wt[te].camera;if(ue){let _e=_[ue];_e||(_e=new Ko,_[ue]=_e);let xt=m.getCameraImage(ue);_e.sourceTexture=xt}}}}for(let wt=0;wt<E.length;wt++){let bt=M[wt],Dt=E[wt];bt!==null&&Dt!==void 0&&Dt.update(bt,ft,h||o)}B&&B(V,ft),ft.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ft}),f=null}let nt=new S0;nt.setAnimationLoop(H),this.setAnimationLoop=function(V){B=V},this.dispose=function(){}}},Cx=new Se,P0=new Le;P0.set(-1,0,0,0,1,0,0,0,1);function Rx(i,t){function e(p,_){p.matrixAutoUpdate===!0&&p.updateMatrix(),_.value.copy(p.matrix)}function n(p,_){_.color.getRGB(p.fogColor.value,Iu(i)),_.isFog?(p.fogNear.value=_.near,p.fogFar.value=_.far):_.isFogExp2&&(p.fogDensity.value=_.density)}function s(p,_,y,w,v){_.isNodeMaterial?_.uniformsNeedUpdate=!1:_.isMeshBasicMaterial?r(p,_):_.isMeshLambertMaterial?(r(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshToonMaterial?(r(p,_),m(p,_)):_.isMeshPhongMaterial?(r(p,_),d(p,_),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)):_.isMeshStandardMaterial?(r(p,_),c(p,_),_.isMeshPhysicalMaterial&&u(p,_,v)):_.isMeshMatcapMaterial?(r(p,_),f(p,_)):_.isMeshDepthMaterial?r(p,_):_.isMeshDistanceMaterial?(r(p,_),g(p,_)):_.isMeshNormalMaterial?r(p,_):_.isLineBasicMaterial?(o(p,_),_.isLineDashedMaterial&&a(p,_)):_.isPointsMaterial?l(p,_,y,w):_.isSpriteMaterial?h(p,_):_.isShadowMaterial?(p.color.value.copy(_.color),p.opacity.value=_.opacity):_.isShaderMaterial&&(_.uniformsNeedUpdate=!1)}function r(p,_){p.opacity.value=_.opacity,_.color&&p.diffuse.value.copy(_.color),_.emissive&&p.emissive.value.copy(_.emissive).multiplyScalar(_.emissiveIntensity),_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.bumpMap&&(p.bumpMap.value=_.bumpMap,e(_.bumpMap,p.bumpMapTransform),p.bumpScale.value=_.bumpScale,_.side===qn&&(p.bumpScale.value*=-1)),_.normalMap&&(p.normalMap.value=_.normalMap,e(_.normalMap,p.normalMapTransform),p.normalScale.value.copy(_.normalScale),_.side===qn&&p.normalScale.value.negate()),_.displacementMap&&(p.displacementMap.value=_.displacementMap,e(_.displacementMap,p.displacementMapTransform),p.displacementScale.value=_.displacementScale,p.displacementBias.value=_.displacementBias),_.emissiveMap&&(p.emissiveMap.value=_.emissiveMap,e(_.emissiveMap,p.emissiveMapTransform)),_.specularMap&&(p.specularMap.value=_.specularMap,e(_.specularMap,p.specularMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest);let y=t.get(_),w=y.envMap,v=y.envMapRotation;w&&(p.envMap.value=w,p.envMapRotation.value.setFromMatrix4(Cx.makeRotationFromEuler(v)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(P0),p.reflectivity.value=_.reflectivity,p.ior.value=_.ior,p.refractionRatio.value=_.refractionRatio),_.lightMap&&(p.lightMap.value=_.lightMap,p.lightMapIntensity.value=_.lightMapIntensity,e(_.lightMap,p.lightMapTransform)),_.aoMap&&(p.aoMap.value=_.aoMap,p.aoMapIntensity.value=_.aoMapIntensity,e(_.aoMap,p.aoMapTransform))}function o(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform))}function a(p,_){p.dashSize.value=_.dashSize,p.totalSize.value=_.dashSize+_.gapSize,p.scale.value=_.scale}function l(p,_,y,w){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.size.value=_.size*y,p.scale.value=w*.5,_.map&&(p.map.value=_.map,e(_.map,p.uvTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function h(p,_){p.diffuse.value.copy(_.color),p.opacity.value=_.opacity,p.rotation.value=_.rotation,_.map&&(p.map.value=_.map,e(_.map,p.mapTransform)),_.alphaMap&&(p.alphaMap.value=_.alphaMap,e(_.alphaMap,p.alphaMapTransform)),_.alphaTest>0&&(p.alphaTest.value=_.alphaTest)}function d(p,_){p.specular.value.copy(_.specular),p.shininess.value=Math.max(_.shininess,1e-4)}function m(p,_){_.gradientMap&&(p.gradientMap.value=_.gradientMap)}function c(p,_){p.metalness.value=_.metalness,_.metalnessMap&&(p.metalnessMap.value=_.metalnessMap,e(_.metalnessMap,p.metalnessMapTransform)),p.roughness.value=_.roughness,_.roughnessMap&&(p.roughnessMap.value=_.roughnessMap,e(_.roughnessMap,p.roughnessMapTransform)),_.envMap&&(p.envMapIntensity.value=_.envMapIntensity)}function u(p,_,y){p.ior.value=_.ior,_.diffuseRoughness>0&&(p.diffuseRoughness.value=_.diffuseRoughness,_.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=_.diffuseRoughnessMap,e(_.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),_.sheen>0&&(p.sheenColor.value.copy(_.sheenColor).multiplyScalar(_.sheen),p.sheenRoughness.value=_.sheenRoughness,_.sheenColorMap&&(p.sheenColorMap.value=_.sheenColorMap,e(_.sheenColorMap,p.sheenColorMapTransform)),_.sheenRoughnessMap&&(p.sheenRoughnessMap.value=_.sheenRoughnessMap,e(_.sheenRoughnessMap,p.sheenRoughnessMapTransform))),_.clearcoat>0&&(p.clearcoat.value=_.clearcoat,p.clearcoatRoughness.value=_.clearcoatRoughness,_.clearcoatMap&&(p.clearcoatMap.value=_.clearcoatMap,e(_.clearcoatMap,p.clearcoatMapTransform)),_.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=_.clearcoatRoughnessMap,e(_.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),_.clearcoatNormalMap&&(p.clearcoatNormalMap.value=_.clearcoatNormalMap,e(_.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(_.clearcoatNormalScale),_.side===qn&&p.clearcoatNormalScale.value.negate())),_.dispersion>0&&(p.dispersion.value=_.dispersion),_.retroreflectivity>0&&(p.retroreflectivity.value=_.retroreflectivity),_.iridescence>0&&(p.iridescence.value=_.iridescence,p.iridescenceIOR.value=_.iridescenceIOR,p.iridescenceThicknessMinimum.value=_.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=_.iridescenceThicknessMaximum,_.iridescenceMap&&(p.iridescenceMap.value=_.iridescenceMap,e(_.iridescenceMap,p.iridescenceMapTransform)),_.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=_.iridescenceThicknessMap,e(_.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),_.transmission>0&&(p.transmission.value=_.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),_.transmissionMap&&(p.transmissionMap.value=_.transmissionMap,e(_.transmissionMap,p.transmissionMapTransform)),p.thickness.value=_.thickness,_.thicknessMap&&(p.thicknessMap.value=_.thicknessMap,e(_.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=_.attenuationDistance,p.attenuationColor.value.copy(_.attenuationColor)),_.anisotropy>0&&(p.anisotropyVector.value.set(_.anisotropy*Math.cos(_.anisotropyRotation),_.anisotropy*Math.sin(_.anisotropyRotation)),_.anisotropyMap&&(p.anisotropyMap.value=_.anisotropyMap,e(_.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=_.specularIntensity,p.specularColor.value.copy(_.specularColor),_.specularColorMap&&(p.specularColorMap.value=_.specularColorMap,e(_.specularColorMap,p.specularColorMapTransform)),_.specularIntensityMap&&(p.specularIntensityMap.value=_.specularIntensityMap,e(_.specularIntensityMap,p.specularIntensityMapTransform))}function f(p,_){_.matcap&&(p.matcap.value=_.matcap)}function g(p,_){let y=t.get(_).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Ix(i,t,e,n){let s={},r={};function o(y,w){let v=w.program;n.uniformBlockBinding(y,v,s[y.id])}function a(y,w){let v=s[y.id];v===void 0&&(f(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",p));let E=w.program;n.updateUBOMapping(y,E);let M=t.render.frame;r[y.id]!==M&&(h(y),r[y.id]=M)}function l(y){let w=i.createBuffer(),v=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,v,E),i.bindBuffer(i.UNIFORM_BUFFER,null),w}function h(y){let w=s[y.id],v=y.uniforms,E=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,x=v.length;M<x;M++){let S=v[M];if(Array.isArray(S))for(let R=0,C=S.length;R<C;R++)d(S[R],M,R,E);else d(S,M,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(y,w,v,E){if(c(y,w,v,E)===!0){let M=y.__offset,x=y.value;if(Array.isArray(x)){let S=0;for(let R=0;R<x.length;R++){let C=x[R],P=g(C,!0);m(C,y.__data,S),S+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else m(x,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,y.__data)}}function m(y,w,v){typeof y=="number"||typeof y=="boolean"?w[v]=y:y.isMatrix3?(w[v]=y.elements[0],w[v+1]=y.elements[1],w[v+2]=y.elements[2],w[v+3]=0,w[v+4]=y.elements[3],w[v+5]=y.elements[4],w[v+6]=y.elements[5],w[v+7]=0,w[v+8]=y.elements[6],w[v+9]=y.elements[7],w[v+10]=y.elements[8],w[v+11]=0):ArrayBuffer.isView(y)?w.set(y.subarray(0,w.length-v),v):y.toArray(w,v)}function c(y,w,v,E){let M=y.value,x=w+"_"+v;if(Array.isArray(M)){E[x]===void 0&&(E[x]=[]);let S=E[x],R=!1;for(let C=0;C<M.length;C++)u(M[C],S,C)===!0&&(R=!0);return R}return u(M,E,x)}function u(y,w,v){if(w[v]===void 0)return typeof y=="number"||typeof y=="boolean"?w[v]=y:ArrayBuffer.isView(y)?w[v]=y.slice():w[v]=y.clone(),!0;{let E=w[v];if(typeof y=="number"||typeof y=="boolean"){if(E!==y)return w[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(E.equals(y)===!1)return E.copy(y),!0}}return!1}function f(y){let w=y.uniforms,v=0,E=16;for(let x=0,S=w.length;x<S;x++){let R=Array.isArray(w[x])?w[x]:[w[x]];for(let C=0,P=R.length;C<P;C++){let z=R[C],k=Array.isArray(z.value)?z.value:[z.value],q=Array.isArray(w[x])||Array.isArray(z.value),J=v;for(let Q=0,ot=k.length;Q<ot;Q++){let W=k[Q],O=g(W,q),B=v%E,H=B%O.boundary,nt=B+H;v+=H,nt!==0&&E-nt<O.storage&&(v+=E-nt),Q===0&&(J=v),v+=O.storage}let ht=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new ht((v-J)/Float32Array.BYTES_PER_ELEMENT),z.__offset=J}}let M=v%E;return M>0&&(v+=E-M),y.__size=v,y.__cache={},this}function g(y,w){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",y),w===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let w=y.target;w.removeEventListener("dispose",p),i.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function _(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:o,update:a,dispose:_}}var Ux=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ns=null;function Px(){return ns===null&&(ns=new ys(Ux,16,16,Xs,Fn),ns.name="DFG_LUT",ns.minFilter=Gn,ns.magFilter=Gn,ns.wrapS=Zi,ns.wrapT=Zi,ns.generateMipmaps=!1,ns.needsUpdate=!0),ns}var Kl=class{constructor(t={}){let{canvas:e=Wd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:m=!1,reversedDepthBuffer:c=!1,outputBufferType:u=li}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=o;let g=u,p=new Set([ul,hl,ll]),_=new Set([li,zi,io,hr,al,cl]),y=new Uint32Array(4),w=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,M=null,x=[],S=[],R=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ii,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,P=!1,z=null,k=null,q=null,J=null;this._outputColorSpace=wn;let ht=0,Q=0,ot=null,W=-1,O=null,B=new un,H=new un,nt=null,V=new $t(0),ft=0,wt=e.width,bt=e.height,Dt=1,Vt=null,Pt=null,te=new un(0,0,wt,bt),ue=new un(0,0,wt,bt),_e=!1,xt=new Os,Nt=new kc,Ft=!1,ae=!1,Ot=new Se,Ee=new I,we=new un,Z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},qt=!1;function ee(){return ot===null?Dt:1}let U=n;function Ut(T,L){return e.getContext(T,L)}let Gt,Jt,gt,Lt,It,kt,D,b,$,mt,Y,_t,Et,lt,dt,Xt,he,X,yt,Tt,Bt,ie,ne;try{let T={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:m};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",K,!1),e.addEventListener("webglcontextcreationerror",et,!1),U===null){let L="webgl2";if(U=Ut(L,T),U===null)throw Ut(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}F()}catch(T){throw e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",et,!1),ke("WebGLRenderer: "+T.message),T}function F(){Gt=new X3(U),Gt.init(),Bt=new Tx(U,Gt),Jt=new P3(U,Gt,t,Bt),gt=new bx(U,Gt),Jt.reversedDepthBuffer&&c&&gt.buffers.depth.setReversed(!0),k=U.createFramebuffer(),q=U.createFramebuffer(),J=U.createFramebuffer(),Lt=new Y3(U),It=new hx,kt=new Ex(U,Gt,gt,It,Jt,Bt,Lt),D=new G3(C),b=new qm(U),ie=new I3(U,b),$=new H3(U,b,Lt,ie),mt=new Z3(U,$,b,ie,Lt),X=new $3(U,Jt,kt),dt=new O3(It),Y=new lx(C,D,Gt,Jt,ie,dt),_t=new Rx(C,It),Et=new fx,lt=new xx(Gt),he=new R3(C,D,gt,mt,f,l),Xt=new Sx(C,mt,Jt),ne=new Ix(U,Lt,Jt,gt),yt=new U3(U,Gt,Lt),Tt=new q3(U,Gt,Lt),Lt.programs=Y.programs,C.capabilities=Jt,C.extensions=Gt,C.properties=It,C.renderLists=Et,C.shadowMap=Xt,C.state=gt,C.info=Lt}g!==li&&(R=new Q3(g,e.width,e.height,a,s,r));let N=new Hu(C,U);this.xr=N,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let T=Gt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Gt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Dt},this.setPixelRatio=function(T){T===void 0||T===Dt||(Dt=T,this.setSize(wt,bt,!1))},this.getSize=function(T){return T.set(wt,bt)},this.setSize=function(T,L,at=!0){if(N.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=T,bt=L,e.width=Math.floor(T*Dt),e.height=Math.floor(L*Dt),at===!0&&(e.style.width=T+"px",e.style.height=L+"px"),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,L)},this.getDrawingBufferSize=function(T){return T.set(wt*Dt,bt*Dt).floor()},this.setDrawingBufferSize=function(T,L,at){wt=T,bt=L,Dt=at,e.width=Math.floor(T*at),e.height=Math.floor(L*at),R!==null&&R.setSize(e.width,e.height),this.setViewport(0,0,T,L)},this.setEffects=function(T){if(g===li){ke("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let L=0;L<T.length;L++)if(T[L].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(B)},this.getViewport=function(T){return T.copy(te)},this.setViewport=function(T,L,at,tt){T.isVector4?te.set(T.x,T.y,T.z,T.w):te.set(T,L,at,tt),gt.viewport(B.copy(te).multiplyScalar(ee()).round())},this.getScissor=function(T){return T.copy(ue)},this.setScissor=function(T,L,at,tt){T.isVector4?ue.set(T.x,T.y,T.z,T.w):ue.set(T,L,at,tt),gt.scissor(H.copy(ue).multiplyScalar(ee()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(T){gt.setScissorTest(_e=T)},this.setOpaqueSort=function(T){Vt=T},this.setTransparentSort=function(T){Pt=T},this.getClearColor=function(T){return T.copy(he.getClearColor())},this.setClearColor=function(){he.setClearColor(...arguments)},this.getClearAlpha=function(){return he.getClearAlpha()},this.setClearAlpha=function(){he.setClearAlpha(...arguments)},this.clear=function(T=!0,L=!0,at=!0){let tt=0;if(T){let st=!1;if(ot!==null){let Zt=ot.texture.format;st=p.has(Zt)}if(st){let Zt=ot.texture.type,de=_.has(Zt),Yt=he.getClearColor(),le=he.getClearAlpha(),De=Yt.r,Fe=Yt.g,He=Yt.b;de?(y[0]=De,y[1]=Fe,y[2]=He,y[3]=le,U.clearBufferuiv(U.COLOR,0,y)):(w[0]=De,w[1]=Fe,w[2]=He,w[3]=le,U.clearBufferiv(U.COLOR,0,w))}else tt|=U.COLOR_BUFFER_BIT}L&&(tt|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),at&&(tt|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),tt!==0&&U.clear(tt)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),z=T},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",K,!1),e.removeEventListener("webglcontextcreationerror",et,!1),R!==null&&R.dispose(),he.dispose(),Et.dispose(),lt.dispose(),kt.dispose(),It.dispose(),D.dispose(),mt.dispose(),$.dispose(),ie.dispose(),ne.dispose(),Y.dispose(),N.dispose(),N.removeEventListener("sessionstart",ct),N.removeEventListener("sessionend",Ct),Qt.stop()};function j(T){T.preventDefault(),Wo("WebGLRenderer: Context Lost."),P=!0}function K(){Wo("WebGLRenderer: Context Restored."),P=!1;let T=Lt.autoReset,L=Xt.enabled,at=Xt.autoUpdate,tt=Xt.needsUpdate,st=Xt.type;F(),Lt.autoReset=T,Xt.enabled=L,Xt.autoUpdate=at,Xt.needsUpdate=tt,Xt.type=st}function et(T){ke("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function pt(T){let L=T.target;L.removeEventListener("dispose",pt),Mt(L)}function Mt(T){Rt(T),It.remove(T)}function Rt(T){let L=It.get(T).programs;L!==void 0&&(L.forEach(function(at){Y.releaseProgram(at)}),(T.isShaderMaterial||T.isNodeMaterial)&&Y.releaseShaderCache(T))}this.renderBufferDirect=function(T,L,at,tt,st,Zt){L===null&&(L=Z);let de=st.isMesh&&st.matrixWorld.determinantAffine()<0,Yt=Pe(T,L,at,tt,st);gt.setMaterial(tt,de);let le=at.index,De=1;if(tt.wireframe===!0){if(le=$.getWireframeAttribute(at),le===void 0)return;De=2}let Fe=at.drawRange,He=at.attributes.position,Me=Fe.start*De,Ce=(Fe.start+Fe.count)*De;Zt!==null&&(Me=Math.max(Me,Zt.start*De),Ce=Math.min(Ce,(Zt.start+Zt.count)*De)),le!==null?(Me=Math.max(Me,0),Ce=Math.min(Ce,le.count)):He!=null&&(Me=Math.max(Me,0),Ce=Math.min(Ce,He.count));let sn=Ce-Me;if(sn<0||sn===1/0)return;ie.setup(st,tt,Yt,at,le);let Ye,nn=yt;if(le!==null&&(Ye=b.get(le),nn=Tt,nn.setIndex(Ye)),st.isMesh)tt.wireframe===!0?(gt.setLineWidth(tt.wireframeLinewidth*ee()),nn.setMode(U.LINES)):nn.setMode(U.TRIANGLES);else if(st.isLine){let An=tt.linewidth;An===void 0&&(An=1),gt.setLineWidth(An*ee()),st.isLineSegments?nn.setMode(U.LINES):st.isLineLoop?nn.setMode(U.LINE_LOOP):nn.setMode(U.LINE_STRIP)}else st.isPoints?nn.setMode(U.POINTS):st.isSprite&&nn.setMode(U.TRIANGLES);if(st.isBatchedMesh)if(Gt.get("WEBGL_multi_draw"))nn.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let An=st._multiDrawStarts,xe=st._multiDrawCounts,Rn=st._multiDrawCount,Ke=le?b.get(le).bytesPerElement:1,Si=It.get(tt).currentProgram.getUniforms();for(let Dn=0;Dn<Rn;Dn++)Si.setValue(U,"_gl_DrawID",Dn),nn.render(An[Dn]/Ke,xe[Dn])}else if(st.isInstancedMesh)nn.renderInstances(Me,sn,st.count);else if(at.isInstancedBufferGeometry){let An=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,xe=Math.min(at.instanceCount,An);nn.renderInstances(Me,sn,xe)}else nn.render(Me,sn)};function G(T,L,at,tt){z!==null&&T.isNodeMaterial&&z.setObject(tt,T),Ft===!0&&dt.setState(T,at,!1),T.transparent===!0&&T.side===ye&&T.forceSinglePass===!1?(T.side=qn,T.needsUpdate=!0,St(T,L,tt),T.side=Ri,T.needsUpdate=!0,St(T,L,tt),T.side=ye):St(T,L,tt)}this.compile=function(T,L,at=null){at===null&&(at=T),z!==null&&z.renderStart(T,L,at),M=lt.get(at),M.init(L),S.push(M),at.traverseVisible(function(st){st.isLight&&st.layers.test(L.layers)&&(M.pushLight(st),st.castShadow&&M.pushShadow(st))}),T!==at&&T.traverseVisible(function(st){st.isLight&&st.layers.test(L.layers)&&(M.pushLight(st),st.castShadow&&M.pushShadow(st))}),M.setupLights(),z!==null&&z.updateLights(M.state.lightsArray),ae=this.localClippingEnabled,Ft=dt.init(this.clippingPlanes,ae),Ft===!0&&dt.setGlobalState(this.clippingPlanes,L),z!==null&&Xt.render(M.state.shadowsArray,at,L);let tt=new Set;return T.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Zt=st.material;if(Zt)if(Array.isArray(Zt))for(let de=0;de<Zt.length;de++){let Yt=Zt[de];G(Yt,at,L,st),tt.add(Yt)}else G(Zt,at,L,st),tt.add(Zt)}),M=S.pop(),z!==null&&z.renderEnd(),tt},this.compileAsync=function(T,L,at=null){let tt=this.compile(T,L,at);return new Promise(st=>{function Zt(){if(tt.forEach(function(de){let le=It.get(de).currentProgram;(le===void 0||le.isReady())&&tt.delete(de)}),tt.size===0){st(T);return}setTimeout(Zt,10)}Gt.get("KHR_parallel_shader_compile")!==null?Zt():setTimeout(Zt,10)})};let it=null;function rt(T){it&&it(T)}function ct(){Qt.stop()}function Ct(){Qt.start()}let Qt=new S0;Qt.setAnimationLoop(rt),typeof self<"u"&&Qt.setContext(self),this.setAnimationLoop=function(T){it=T,N.setAnimationLoop(T),T===null?Qt.stop():Qt.start()},N.addEventListener("sessionstart",ct),N.addEventListener("sessionend",Ct),this.render=function(T,L){if(L!==void 0&&L.isCamera!==!0){ke("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;z!==null&&z.renderStart(T,L);let at=N.enabled===!0&&N.isPresenting===!0,tt=R!==null&&(ot===null||at)&&R.begin(C,ot);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),N.enabled===!0&&N.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(N.cameraAutoUpdate===!0&&N.updateCamera(L),L=N.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,L,ot),M=lt.get(T,S.length),M.init(L),M.state.textureUnits=kt.getTextureUnits(),S.push(M),Ot.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Nt.setFromArrayCamera(L):xt.setFromProjectionMatrix(Ot,Ei,L.reversedDepth),ae=this.localClippingEnabled,Ft=dt.init(this.clippingPlanes,ae),E=Et.get(T,x.length),E.init(),x.push(E),this.info.render.frame++,N.enabled===!0&&N.isPresenting===!0){let de=C.xr.getDepthSensingMesh();de!==null&&zt(de,L,-1/0,C.sortObjects)}zt(T,L,0,C.sortObjects),E.finish(),z!==null&&z.updateLights(M.state.lightsArray),C.sortObjects===!0&&E.sort(Vt,Pt),qt=N.enabled===!1||N.isPresenting===!1||N.hasDepthSensing()===!1,qt&&he.addToRenderList(E,T),this.info.autoReset===!0&&this.info.reset(),Ft===!0&&dt.beginShadows();let st=M.state.shadowsArray;if(Xt.render(st,T,L),Ft===!0&&dt.endShadows(),(tt&&R.hasRenderPass())===!1){let de=E.opaque,Yt=E.transmissive;if(M.setupLights(),L.isArrayCamera){let le=L.cameras;if(Yt.length>0)for(let De=0,Fe=le.length;De<Fe;De++){let He=le[De];Xe(de,Yt,T,He)}qt&&he.render(T);for(let De=0,Fe=le.length;De<Fe;De++){let He=le[De];Te(E,T,He,He.viewport)}}else Yt.length>0&&Xe(de,Yt,T,L),qt&&he.render(T),Te(E,T,L)}ot!==null&&Q===0&&(kt.updateMultisampleRenderTarget(ot),kt.updateRenderTargetMipmap(ot)),tt&&R.end(C),T.isScene===!0&&T.onAfterRender(C,T,L),ie.resetDefaultState(),W=-1,O=null,S.pop(),S.length>0?(M=S[S.length-1],kt.setTextureUnits(M.state.textureUnits),Ft===!0&&dt.setGlobalState(C.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?E=x[x.length-1]:E=null,z!==null&&z.renderEnd()};function zt(T,L,at,tt){if(T.visible===!1)return;if(T.layers.test(L.layers)){if(T.isGroup)at=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(L);else if(T.isLight)M.pushLight(T),T.castShadow&&M.pushShadow(T);else if(T.isSprite){let de=L.isArrayCamera?Nt:xt;if(!T.frustumCulled||T.intersectsFrustum(de)){tt&&we.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Ot);let Yt=mt.update(T),le=T.material;le.visible&&E.push(T,Yt,le,at,we.z,null,L)}}else if(T.isMesh||T.isLine||T.isPoints){let de=L.isArrayCamera?Nt:xt;if(!T.frustumCulled||T.intersectsFrustum(de)){let Yt=mt.update(T),le=T.material;if(tt&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),we.copy(T.boundingSphere.center)):(Yt.boundingSphere===null&&Yt.computeBoundingSphere(),we.copy(Yt.boundingSphere.center)),we.applyMatrix4(T.matrixWorld).applyMatrix4(Ot)),Array.isArray(le)){let De=Yt.groups;for(let Fe=0,He=De.length;Fe<He;Fe++){let Me=De[Fe],Ce=le[Me.materialIndex];Ce&&Ce.visible&&E.push(T,Yt,Ce,at,we.z,Me,L)}}else le.visible&&E.push(T,Yt,le,at,we.z,null,L)}}}let Zt=T.children;for(let de=0,Yt=Zt.length;de<Yt;de++)zt(Zt[de],L,at,tt)}function Te(T,L,at,tt){let{opaque:st,transmissive:Zt,transparent:de}=T;M.setupLightsView(at),Ft===!0&&dt.setGlobalState(C.clippingPlanes,at),tt&&gt.viewport(B.copy(tt)),st.length>0&&re(st,L,at),Zt.length>0&&re(Zt,L,at),de.length>0&&re(de,L,at),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Xe(T,L,at,tt){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[tt.id]===void 0){let Me=Gt.has("EXT_color_buffer_half_float")||Gt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[tt.id]=new Cn(1,1,{generateMipmaps:!0,type:Me?Fn:li,minFilter:Es,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}let Zt=M.state.transmissionRenderTarget[tt.id],de=tt.viewport||B;Zt.setSize(de.z*C.transmissionResolutionScale,de.w*C.transmissionResolutionScale);let Yt=C.getRenderTarget(),le=C.getActiveCubeFace(),De=C.getActiveMipmapLevel();C.setRenderTarget(Zt),C.getClearColor(V),ft=C.getClearAlpha(),ft<1&&C.setClearColor(16777215,.5),C.clear(),qt&&he.render(at);let Fe=C.toneMapping;C.toneMapping=Ii;let He=tt.viewport;if(tt.viewport!==void 0&&(tt.viewport=void 0),M.setupLightsView(tt),Ft===!0&&dt.setGlobalState(C.clippingPlanes,tt),re(T,at,tt),kt.updateMultisampleRenderTarget(Zt),kt.updateRenderTargetMipmap(Zt),Gt.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Ce=0,sn=L.length;Ce<sn;Ce++){let Ye=L[Ce],{object:nn,geometry:An,material:xe,group:Rn}=Ye;if(xe.side===ye&&nn.layers.test(tt.layers)){let Ke=xe.side;xe.side=qn,xe.needsUpdate=!0,vt(nn,at,tt,An,xe,Rn),xe.side=Ke,xe.needsUpdate=!0,Me=!0}}Me===!0&&(kt.updateMultisampleRenderTarget(Zt),kt.updateRenderTargetMipmap(Zt))}C.setRenderTarget(Yt,le,De),C.setClearColor(V,ft),He!==void 0&&(tt.viewport=He),C.toneMapping=Fe}function re(T,L,at){let tt=L.isScene===!0?L.overrideMaterial:null;for(let st=0,Zt=T.length;st<Zt;st++){let de=T[st],{object:Yt,geometry:le,group:De}=de,Fe=de.material;Fe.allowOverride===!0&&tt!==null&&(Fe=tt),Yt.layers.test(at.layers)&&vt(Yt,L,at,le,Fe,De)}}function vt(T,L,at,tt,st,Zt){z!==null&&st.isNodeMaterial&&z.setObject(T,st),T.onBeforeRender(C,L,at,tt,st,Zt),T.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),st.onBeforeRender(C,L,at,tt,T,Zt),st.transparent===!0&&st.side===ye&&st.forceSinglePass===!1?(st.side=qn,st.needsUpdate=!0,C.renderBufferDirect(at,L,tt,st,T,Zt),st.side=Ri,st.needsUpdate=!0,C.renderBufferDirect(at,L,tt,st,T,Zt),st.side=ye):C.renderBufferDirect(at,L,tt,st,T,Zt),T.onAfterRender(C,L,at,tt,st,Zt)}function Ht(T){let L=0;for(let at of T)at.texture!==null&&L++;return L}function St(T,L,at){L.isScene!==!0&&(L=Z);let tt=It.get(T),st=M.state.lights,Zt=M.state.shadowsArray,de=st.state.version,Yt=Y.getParameters(T,st.state,Zt,L,at,M.state.lightProbeGridArray),le=Y.getProgramCacheKey(Yt),De=tt.programs;tt.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?L.environment:null,tt.fog=L.fog;let Fe=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;tt.envMap=D.get(T.envMap||tt.environment,Fe),tt.envMapRotation=tt.environment!==null&&T.envMap===null?L.environmentRotation:T.envMapRotation,De===void 0&&(T.addEventListener("dispose",pt),De=new Map,tt.programs=De,tt.programVariants=new Map);let He=De.get(le);if(He!==void 0){if(tt.currentProgram===He&&tt.lightsStateVersion===de)return Oe(T,Yt),He}else Yt.uniforms=Y.getUniforms(T),z!==null&&T.isNodeMaterial&&z.build(T,at,Yt),T.onBeforeCompile(Yt,C),He=Y.acquireProgram(Yt,le),De.set(le,He),tt.uniforms=Yt.uniforms;let Me=tt.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Me.clippingPlanes=dt.uniform),Oe(T,Yt),tt.needsLights=se(T),tt.lightsStateVersion=de,tt.needsLights&&(Me.ambientLightColor.value=st.state.ambient,Me.sunLights.value=st.state.sun,Me.sunLightShadows.value=st.state.sunShadow,Me.directionalLights.value=st.state.directional,Me.directionalLightShadows.value=st.state.directionalShadow,Me.spotLights.value=st.state.spot,Me.spotLightShadows.value=st.state.spotShadow,Me.rectAreaLights.value=st.state.rectArea,Me.ltc_1.value=st.state.rectAreaLTC1,Me.ltc_2.value=st.state.rectAreaLTC2,Me.pointLights.value=st.state.point,Me.pointLightShadows.value=st.state.pointShadow,Me.hemisphereLights.value=st.state.hemi,Me.sunShadowMatrix.value=st.state.sunShadowMatrix,Me.sunShadowCascade.value=st.state.sunShadowCascade,Me.directionalShadowMatrix.value=st.state.directionalShadowMatrix,Me.spotLightMatrix.value=st.state.spotLightMatrix,Me.spotLightMap.value=st.state.spotLightMap,Me.pointShadowMatrix.value=st.state.pointShadowMatrix),tt.numLightProbeGrids=Ht(M.state.lightProbeGridArray),tt.currentProgram=He,tt.uniformsList=null,He}function fe(T,L,at,tt,st){let Zt=It.get(T),de=Zt.currentProgram.id+","+tt+","+st,Yt=Zt.programVariants.get(de);return Yt===void 0?(Yt=St(T,L,at),Zt.programVariants.set(de,Yt)):(Zt.currentProgram=Yt,Zt.uniformsList=null,Zt.outputColorSpace=tt,Zt.toneMapping=st),Yt}function ge(T){if(T.uniformsList===null){let L=T.currentProgram.getUniforms();T.uniformsList=ro.seqWithValue(L.seq,T.uniforms)}return T.uniformsList}function Oe(T,L){let at=It.get(T);at.outputColorSpace=L.outputColorSpace,at.batching=L.batching,at.batchingColor=L.batchingColor,at.instancing=L.instancing,at.instancingColor=L.instancingColor,at.instancingMorph=L.instancingMorph,at.skinning=L.skinning,at.morphTargets=L.morphTargets,at.morphNormals=L.morphNormals,at.morphColors=L.morphColors,at.morphTargetsCount=L.morphTargetsCount,at.numClippingPlanes=L.numClippingPlanes,at.numIntersection=L.numClipIntersection,at.vertexAlphas=L.vertexAlphas,at.vertexTangents=L.vertexTangents,at.toneMapping=L.toneMapping}function Pe(T,L,at,tt,st){L.isScene!==!0&&(L=Z),kt.resetTextureUnits();let Zt=L.fog,de=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial?L.environment:null,Yt=ot===null?C.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:Qe.workingColorSpace,le=tt.isMeshStandardMaterial||tt.isMeshLambertMaterial&&!tt.envMap||tt.isMeshPhongMaterial&&!tt.envMap,De=D.get(tt.envMap||de,le),Fe=tt.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,He=!!at.attributes.tangent&&(!!tt.normalMap||tt.anisotropy>0),Me=!!at.morphAttributes.position,Ce=!!at.morphAttributes.normal,sn=!!at.morphAttributes.color,Ye=Ii;tt.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(Ye=C.toneMapping);let nn=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,An=nn!==void 0?nn.length:0,xe=It.get(tt),Rn=M.state.lights;if(Ft===!0&&(ae===!0||T!==O)){let pn=T===O&&tt.id===W;dt.setState(tt,T,pn)}let Ke=!1,Si=!1;tt.version===xe.__version?xe.needsLights&&xe.lightsStateVersion!==Rn.state.version||st.isBatchedMesh&&xe.batching===!1||!st.isBatchedMesh&&xe.batching===!0||st.isBatchedMesh&&xe.batchingColor===!0&&st._colorsTexture===null||st.isBatchedMesh&&xe.batchingColor===!1&&st._colorsTexture!==null||st.isInstancedMesh&&xe.instancing===!1||!st.isInstancedMesh&&xe.instancing===!0||st.isSkinnedMesh&&xe.skinning===!1||!st.isSkinnedMesh&&xe.skinning===!0||st.isInstancedMesh&&xe.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&xe.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&xe.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&xe.instancingMorph===!1&&st.morphTexture!==null||xe.envMap!==De||tt.fog===!0&&xe.fog!==Zt||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==dt.numPlanes||xe.numIntersection!==dt.numIntersection)||xe.vertexAlphas!==Fe||xe.vertexTangents!==He||xe.morphTargets!==Me||xe.morphNormals!==Ce||xe.morphColors!==sn||xe.morphTargetsCount!==An||xe.numLightProbeGrids!==Ht(M.state.lightProbeGridArray)?Ke=!0:(xe.outputColorSpace!==Yt||xe.toneMapping!==Ye)&&(Si=!0):(Ke=!0,xe.__version=tt.version);let Dn=xe.currentProgram;(Ke===!0||Si===!0)&&(Dn=Si===!0?fe(tt,L,st,Yt,Ye):St(tt,L,st),z&&tt.isNodeMaterial&&z.onUpdateProgram(tt,Dn,xe));let fs=!1,Hi=!1,Ys=!1,tn=Dn.getUniforms(),zn=xe.uniforms;if(gt.useProgram(Dn.program)&&(fs=!0,Hi=!0,Ys=!0),tt.id!==W&&(W=tt.id,Hi=!0),fs||O!==T){gt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),tn.setValue(U,"projectionMatrix",T.projectionMatrix),tn.setValue(U,"viewMatrix",T.matrixWorldInverse);let Nn=tn.map.cameraPosition;Nn!==void 0&&Nn.setValue(U,Ee.setFromMatrixPosition(T.matrixWorld)),Jt.logarithmicDepthBuffer&&tn.setValue(U,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(tt.isMeshPhongMaterial||tt.isMeshToonMaterial||tt.isMeshLambertMaterial||tt.isMeshBasicMaterial||tt.isMeshStandardMaterial||tt.isShaderMaterial)&&tn.setValue(U,"isOrthographic",T.isOrthographicCamera===!0),O!==T&&(O=T,Hi=!0,Ys=!0)}if(xe.needsLights&&(Rn.state.sunShadowMap.length>0&&tn.setValue(U,"sunShadowMap",Rn.state.sunShadowMap,kt),Rn.state.directionalShadowMap.length>0&&tn.setValue(U,"directionalShadowMap",Rn.state.directionalShadowMap,kt),Rn.state.spotShadowMap.length>0&&tn.setValue(U,"spotShadowMap",Rn.state.spotShadowMap,kt),Rn.state.pointShadowMap.length>0&&tn.setValue(U,"pointShadowMap",Rn.state.pointShadowMap,kt)),st.isSkinnedMesh){tn.setOptional(U,st,"bindMatrix"),tn.setOptional(U,st,"bindMatrixInverse");let pn=st.skeleton;pn&&(pn.boneTexture===null&&pn.computeBoneTexture(),tn.setValue(U,"boneTexture",pn.boneTexture,kt))}st.isBatchedMesh&&(tn.setOptional(U,st,"batchingTexture"),tn.setValue(U,"batchingTexture",st._matricesTexture,kt),tn.setOptional(U,st,"batchingIdTexture"),tn.setValue(U,"batchingIdTexture",st._indirectTexture,kt),tn.setOptional(U,st,"batchingColorTexture"),st._colorsTexture!==null&&tn.setValue(U,"batchingColorTexture",st._colorsTexture,kt));let Oi=at.morphAttributes;if((Oi.position!==void 0||Oi.normal!==void 0||Oi.color!==void 0)&&X.update(st,at,Dn),(Hi||xe.receiveShadow!==st.receiveShadow)&&(xe.receiveShadow=st.receiveShadow,tn.setValue(U,"receiveShadow",st.receiveShadow)),(tt.isMeshStandardMaterial||tt.isMeshLambertMaterial||tt.isMeshPhongMaterial)&&tt.envMap===null&&L.environment!==null&&(zn.envMapIntensity.value=L.environmentIntensity),zn.dfgLUT!==void 0&&(zn.dfgLUT.value=Px()),Hi){if(tn.setValue(U,"toneMappingExposure",C.toneMappingExposure),xe.needsLights&&Ne(zn,Ys),Zt&&tt.fog===!0&&_t.refreshFogUniforms(zn,Zt),_t.refreshMaterialUniforms(zn,tt,Dt,bt,M.state.transmissionRenderTarget[T.id]),xe.needsLights&&xe.numLightProbeGrids>0){let pn=v,Nn=0;for(let qi of M.state.lightProbeGridArray)qi.texture!==null&&(pn.textures[Nn]=qi.texture,pn.min[Nn]=qi.boundingBox.min,pn.max[Nn]=qi.boundingBox.max,pn.resolution[Nn]=qi.resolution,pn.intensity[Nn]=qi.intensity,Nn++);for(let qi in pn)pn[qi].length=Nn;zn.probesSH.value=pn.textures,zn.probesMin.value=pn.min,zn.probesMax.value=pn.max,zn.probesResolution.value=pn.resolution,zn.probesIntensity.value=pn.intensity}ro.upload(U,ge(xe),zn,kt)}if(tt.isShaderMaterial&&tt.uniformsNeedUpdate===!0&&(ro.upload(U,ge(xe),zn,kt),tt.uniformsNeedUpdate=!1),tt.isSpriteMaterial&&tn.setValue(U,"center",st.center),tn.setValue(U,"modelViewMatrix",st.modelViewMatrix),tn.setValue(U,"normalMatrix",st.normalMatrix),tn.setValue(U,"modelMatrix",st.matrixWorld),tt.uniformsGroups!==void 0){let pn=tt.uniformsGroups;for(let Nn=0,qi=pn.length;Nn<qi;Nn++){let yf=pn[Nn];ne.update(yf,Dn),ne.bind(yf,Dn)}}return Dn}function Ne(T,L){T.ambientLightColor.needsUpdate=L,T.sunLights.needsUpdate=L,T.sunLightShadows.needsUpdate=L,T.directionalLights.needsUpdate=L,T.directionalLightShadows.needsUpdate=L,T.pointLights.needsUpdate=L,T.pointLightShadows.needsUpdate=L,T.spotLights.needsUpdate=L,T.spotLightShadows.needsUpdate=L,T.rectAreaLights.needsUpdate=L,T.hemisphereLights.needsUpdate=L}function se(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return ht},this.getActiveMipmapLevel=function(){return Q},this.getRenderTarget=function(){return ot},this.setRenderTargetTextures=function(T,L,at){let tt=It.get(T);tt.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,tt.__autoAllocateDepthBuffer===!1&&(tt.__useRenderToTexture=!1),It.get(T.texture).__webglTexture=L,It.get(T.depthTexture).__webglTexture=tt.__autoAllocateDepthBuffer?void 0:at,tt.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,L){let at=It.get(T);at.__webglFramebuffer=L,at.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(T,L=0,at=0){ot=T,ht=L,Q=at;let tt=null,st=!1,Zt=!1;if(T){let Yt=It.get(T);if(Yt.__useDefaultFramebuffer!==void 0){gt.bindFramebuffer(U.FRAMEBUFFER,Yt.__webglFramebuffer),B.copy(T.viewport),H.copy(T.scissor),nt=T.scissorTest,gt.viewport(B),gt.scissor(H),gt.setScissorTest(nt),W=-1;return}else if(Yt.__webglFramebuffer===void 0)kt.setupRenderTarget(T);else if(Yt.__hasExternalTextures)kt.rebindTextures(T,It.get(T.texture).__webglTexture,It.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Fe=T.depthTexture;if(Yt.__boundDepthTexture!==Fe){if(Fe!==null&&It.has(Fe)&&(T.width!==Fe.image.width||T.height!==Fe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");kt.setupDepthRenderbuffer(T)}}let le=T.texture;(le.isData3DTexture||le.isDataArrayTexture||le.isCompressedArrayTexture)&&(Zt=!0);let De=It.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(De[L])?tt=De[L][at]:tt=De[L],st=!0):T.samples>0&&kt.useMultisampledRTT(T)===!1?tt=It.get(T).__webglMultisampledFramebuffer:Array.isArray(De)?tt=De[at]:tt=De,B.copy(T.viewport),H.copy(T.scissor),nt=T.scissorTest}else B.copy(te).multiplyScalar(Dt).round(),H.copy(ue).multiplyScalar(Dt).round(),nt=_e;if(at!==0&&(tt=k),gt.bindFramebuffer(U.FRAMEBUFFER,tt)&&gt.drawBuffers(T,tt),gt.viewport(B),gt.scissor(H),gt.setScissorTest(nt),st){let Yt=It.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+L,Yt.__webglTexture,at)}else if(Zt){let Yt=L;for(let le=0;le<T.textures.length;le++){let De=It.get(T.textures[le]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+le,De.__webglTexture,at,Yt)}}else if(T!==null&&at!==0){let Yt=It.get(T.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Yt.__webglTexture,at)}W=-1};function Ie(T){let L=It.get(T);return(L.__readFormat!==T.format||L.__readType!==T.type)&&(L.__readFormat=T.format,L.__readType=T.type,L.__formatReadable=Jt.textureFormatReadable(T.format),L.__typeReadable=Jt.textureTypeReadable(T.type)),L}this.readRenderTargetPixels=function(T,L,at,tt,st,Zt,de,Yt=0){if(!(T&&T.isWebGLRenderTarget)){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let le=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&de!==void 0&&(le=le[de]),Array.isArray(le)&&(le=le[0]),le){let De=gt.getBoundFramebuffer(U.READ_FRAMEBUFFER);gt.bindFramebuffer(U.READ_FRAMEBUFFER,le);try{let Fe=T.textures[Yt],He=Fe.format,Me=Fe.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Yt);let Ce=Ie(Fe);if(Ce.__formatReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){ke("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=T.width-tt&&at>=0&&at<=T.height-st&&U.readPixels(L,at,tt,st,Bt.convert(He),Bt.convert(Me),Zt)}finally{gt.bindFramebuffer(U.READ_FRAMEBUFFER,De)}}},this.readRenderTargetPixelsAsync=async function(T,L,at,tt,st,Zt,de,Yt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let le=It.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&de!==void 0&&(le=le[de]),Array.isArray(le)&&(le=le[0]),le)if(L>=0&&L<=T.width-tt&&at>=0&&at<=T.height-st){let De=gt.getBoundFramebuffer(U.READ_FRAMEBUFFER);gt.bindFramebuffer(U.READ_FRAMEBUFFER,le);let Fe=T.textures[Yt],He=Fe.format,Me=Fe.type;T.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+Yt);let Ce=Ie(Fe);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let sn=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,sn),U.bufferData(U.PIXEL_PACK_BUFFER,Zt.byteLength,U.STREAM_READ),U.readPixels(L,at,tt,st,Bt.convert(He),Bt.convert(Me),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),gt.bindFramebuffer(U.READ_FRAMEBUFFER,De);let Ye=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Xd(U,Ye,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,sn),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Zt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(sn),U.deleteSync(Ye),Zt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,L=null,at=0){let tt=Math.pow(2,-at),st=Math.floor(T.image.width*tt),Zt=Math.floor(T.image.height*tt),de=L!==null?L.x:0,Yt=L!==null?L.y:0;kt.setTexture2D(T,0),gt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,at,0,0,de,Yt,st,Zt),gt.unbindTexture()},this.copyTextureToTexture=function(T,L,at=null,tt=null,st=0,Zt=0){let de,Yt,le,De,Fe,He,Me,Ce,sn,Ye=T.isCompressedTexture?T.mipmaps[Zt]:T.image;if(at!==null)de=at.max.x-at.min.x,Yt=at.max.y-at.min.y,le=at.isBox3?at.max.z-at.min.z:1,De=at.min.x,Fe=at.min.y,He=at.isBox3?at.min.z:0;else{let tn=Math.pow(2,-st);de=Math.floor(T.width*tn),Yt=Math.floor(T.height*tn),T.isDataArrayTexture?le=Ye.depth:T.isData3DTexture?le=Math.floor(Ye.depth*tn):le=1,De=0,Fe=0,He=0}tt!==null?(Me=tt.x,Ce=tt.y,sn=tt.z):(Me=0,Ce=0,sn=0);let nn=Bt.convert(L.format),An=Bt.convert(L.type),xe;L.isData3DTexture?(kt.setTexture3D(L,0),xe=U.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(kt.setTexture2DArray(L,0),xe=U.TEXTURE_2D_ARRAY):(kt.setTexture2D(L,0),xe=U.TEXTURE_2D),gt.activeTexture(U.TEXTURE0),gt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,L.flipY),gt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),gt.pixelStorei(U.UNPACK_ALIGNMENT,L.unpackAlignment);let Rn=gt.getParameter(U.UNPACK_ROW_LENGTH),Ke=gt.getParameter(U.UNPACK_IMAGE_HEIGHT),Si=gt.getParameter(U.UNPACK_SKIP_PIXELS),Dn=gt.getParameter(U.UNPACK_SKIP_ROWS),fs=gt.getParameter(U.UNPACK_SKIP_IMAGES);gt.pixelStorei(U.UNPACK_ROW_LENGTH,Ye.width),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ye.height),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,De),gt.pixelStorei(U.UNPACK_SKIP_ROWS,Fe),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,He);let Hi=T.isDataArrayTexture||T.isData3DTexture,Ys=L.isDataArrayTexture||L.isData3DTexture;if(T.isDepthTexture){let tn=It.get(T),zn=It.get(L),Oi=It.get(tn.__renderTarget),pn=It.get(zn.__renderTarget);gt.bindFramebuffer(U.READ_FRAMEBUFFER,Oi.__webglFramebuffer),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,pn.__webglFramebuffer);for(let Nn=0;Nn<le;Nn++)Hi&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(T).__webglTexture,st,He+Nn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,It.get(L).__webglTexture,Zt,sn+Nn)),U.blitFramebuffer(De,Fe,De+de,Fe+Yt,Me,Ce,Me+de,Ce+Yt,U.DEPTH_BUFFER_BIT,U.NEAREST);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(st!==0||T.isRenderTargetTexture||It.has(T)){let tn=It.get(T),zn=It.get(L);gt.bindFramebuffer(U.READ_FRAMEBUFFER,q),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,J);for(let Oi=0;Oi<le;Oi++)Hi?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,tn.__webglTexture,st,He+Oi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,tn.__webglTexture,st),Ys?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,zn.__webglTexture,Zt,sn+Oi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,zn.__webglTexture,Zt),st!==0?U.blitFramebuffer(De,Fe,De+de,Fe+Yt,Me,Ce,Me+de,Ce+Yt,U.COLOR_BUFFER_BIT,U.NEAREST):Ys?U.copyTexSubImage3D(xe,Zt,Me,Ce,sn+Oi,De,Fe,de,Yt):U.copyTexSubImage2D(xe,Zt,Me,Ce,De,Fe,de,Yt);gt.bindFramebuffer(U.READ_FRAMEBUFFER,null),gt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else Ys?T.isDataTexture||T.isData3DTexture?U.texSubImage3D(xe,Zt,Me,Ce,sn,de,Yt,le,nn,An,Ye.data):L.isCompressedArrayTexture?U.compressedTexSubImage3D(xe,Zt,Me,Ce,sn,Ye.width,Ye.height,le,nn,Ye.data):U.texSubImage3D(xe,Zt,Me,Ce,sn,de,Yt,le,nn,An,Ye):T.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Zt,Me,Ce,de,Yt,nn,An,Ye.data):T.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Zt,Me,Ce,Ye.width,Ye.height,nn,Ye.data):U.texSubImage2D(U.TEXTURE_2D,Zt,Me,Ce,de,Yt,nn,An,Ye);gt.pixelStorei(U.UNPACK_ROW_LENGTH,Rn),gt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ke),gt.pixelStorei(U.UNPACK_SKIP_PIXELS,Si),gt.pixelStorei(U.UNPACK_SKIP_ROWS,Dn),gt.pixelStorei(U.UNPACK_SKIP_IMAGES,fs),Zt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&U.generateMipmap(xe),gt.unbindTexture()},this.initRenderTarget=function(T){It.get(T).__webglFramebuffer===void 0&&kt.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?kt.setTextureCube(T,0):T.isData3DTexture?kt.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?kt.setTexture2DArray(T,0):kt.setTexture2D(T,0),gt.unbindTexture()},this.resetState=function(){ht=0,Q=0,ot=null,gt.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(t),e.unpackColorSpace=Qe._getUnpackColorSpace()}};var lo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Wi=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ox=new ar(-1,1,1,-1,0,1),qu=class extends Re{constructor(){super(),this.setAttribute("position",new ce([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ce([0,2,0,0,2,0],2))}},Nx=new qu,ho=class{constructor(t){this._mesh=new Wt(Nx,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,Ox)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}};var uo=class extends Wi{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof on?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=fr.clone(t.uniforms),this.material=new on({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new ho(this.material)}render(t,e,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var va=class extends Wi{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,n){let s=t.getContext(),r=t.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),t.setRenderTarget(n),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}},Jl=class extends Wi{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}};var th=class{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){let n=t.getSize(new At);this._width=n.width,this._height=n.height,e=new Cn(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Fn}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uo(lo),this.copyPass.material.blending=Ss,this.timer=new ca}swapBuffers(){let t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){let e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){this.timer.update(),t===void 0&&(t=this.timer.getDelta());let e=this.renderer.getRenderTarget(),n=!1;for(let s=0,r=this.passes.length;s<r;s++){let o=this.passes[s];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),o.render(this.renderer,this.writeBuffer,this.readBuffer,t,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}va!==void 0&&(o instanceof va?n=!0:o instanceof Jl&&(n=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){let e=this.renderer.getSize(new At);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;let n=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(n,s),this.renderTarget2.setSize(n,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,s)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ma=class extends Wi{constructor(t,e,n=null,s=null,r=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=n,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new $t}render(t,e,n){let s=t.autoClear;t.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(r=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),t.autoClear=s}};var O0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new $t(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var fo=class i extends Wi{constructor(t,e=1,n,s){super(),this.strength=e,this.radius=n,this.threshold=s,this.resolution=t!==void 0?new At(t.x,t.y):new At(256,256),this.clearColor=new $t(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Cn(r,o,{type:Fn,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let d=0;d<this.nMips;d++){let m=new Cn(r,o,{type:Fn,depthBuffer:!1});m.texture.name="UnrealBloomPass.h"+d,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);let c=new Cn(r,o,{type:Fn,depthBuffer:!1});c.texture.name="UnrealBloomPass.v"+d,c.texture.generateMipmaps=!1,this.renderTargetsVertical.push(c),r=Math.round(r/2),o=Math.round(o/2)}let a=O0;this.highPassUniforms=fr.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new on({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let d=0;d<this.nMips;d++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[d])),this.separableBlurMaterials[d].uniforms.invSize.value=new At(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fr.clone(lo.uniforms),this.blendMaterial=new on({uniforms:this.copyUniforms,vertexShader:lo.vertexShader,fragmentShader:lo.fragmentShader,premultipliedAlpha:!0,blending:ri,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new $t,this._oldClearAlpha=1,this._basic=new cn,this._fsQuad=new ho(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let n=Math.round(t/2),s=Math.round(e/2);this.renderTargetBright.setSize(n,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,s),this.renderTargetsVertical[r].setSize(n,s),this.separableBlurMaterials[r].uniforms.invSize.value=new At(1/n,1/s),n=Math.round(n/2),s=Math.round(s/2)}render(t,e,n,s,r){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),r&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=n.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=i.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),a=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(n),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(t){let e=[],n=t/3;for(let o=0;o<t;o++)e.push(.39894*Math.exp(-.5*o*o/(n*n))/n);let s=[],r=[];for(let o=1;o<t;o+=2){let a=e[o],l=o+1<t?e[o+1]:0,h=a+l;s.push((o*a+(o+1)*l)/h),r.push(h)}return new on({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new At(.5,.5)},direction:{value:new At(.5,.5)},centerWeight:{value:e[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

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

				}`})}_getCompositeMaterial(t){return new on({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};fo.BlurDirectionX=new At(1,0);fo.BlurDirectionY=new At(0,1);var po=20261230,be=()=>{po|=0,po=po+1831565813|0;let i=Math.imul(po^po>>>15,1|po);return i=i+Math.imul(i^i>>>7,61|i)^i,((i^i>>>14)>>>0)/4294967296},A=(i,t)=>i+(t-i)*be(),nh=i=>i[Math.floor(be()*i.length)],Ui=new I(.5,.4,-.77).normalize(),Ge={t:{value:0},noi:{value:null}};function N0(i=512){let t=(a,l,h)=>{let d=new Float32Array(i*i),m=1,c=0;for(let u=0;u<a;u++){let f=l<<u,g=new Float32Array(f*f),p=h+u*77;for(let _=0;_<f*f;_++)p=Math.imul(p^p>>>13,1274126177)+_*668265263|0,p^=p>>>15,g[_]=(p>>>0)/4294967296;for(let _=0;_<i;_++)for(let y=0;y<i;y++){let w=y*f/i,v=_*f/i,E=w|0,M=v|0,x=w-E,S=v-M;x=x*x*(3-2*x),S=S*S*(3-2*S);let R=(E+1)%f,C=(M+1)%f;d[_*i+y]+=m*((g[M*f+E]*(1-x)+g[M*f+R]*x)*(1-S)+(g[C*f+E]*(1-x)+g[C*f+R]*x)*S)}c+=m,m*=.56}for(let u=0;u<d.length;u++)d[u]/=c;return d},e=t(6,8,11),n=t(4,4,99),s=new Uint8Array(i*i*4),r=a=>Math.max(0,Math.min(255,a*255));for(let a=0;a<i;a++)for(let l=0;l<i;l++){let h=a*i+l,d=e[a*i+(l+1)%i]-e[a*i+(l+i-1)%i],m=e[(a+1)%i*i+l]-e[(a+i-1)%i*i+l];s[h*4]=r((e[h]-.5)*1.7+.5),s[h*4+1]=r(d*5+.5),s[h*4+2]=r(m*5+.5),s[h*4+3]=r((n[h]-.5)*2+.5)}let o=new ys(s,i,i,yi);return o.wrapS=o.wrapT=Ki,o.minFilter=Es,o.magFilter=Gn,o.generateMipmaps=!0,o.anisotropy=4,o.needsUpdate=!0,Ge.noi.value=o,o}var wa=i=>i.toFixed(4),mo=i=>`vec3(${wa(i[0])},${wa(i[1])},${wa(i[2])})`,eh="",Fx=null;function F0(i){Fx=i,Ui.set(...i.sun).normalize(),eh=`
vec3 kiriIro(vec3 d){float s=max(dot(d,${mo(Ui.toArray())}),0.);vec3 c=mix(${mo(i.k0)},${mo(i.k1)},smoothstep(-.2,.5,s));c=mix(c,${mo(i.k2)},pow(s,6.)*.62);return c+${mo(i.k3??[1,.6,.3])}*pow(s,40.)*.22;}`,ze.fog_pars_vertex=`#ifdef USE_FOG
varying vec3 vFW;
#endif`,ze.fog_vertex=`#ifdef USE_FOG
{vec4 q=vec4(transformed,1.);
#ifdef USE_INSTANCING
q=instanceMatrix*q;
#endif
vFW=(modelMatrix*q).xyz;}
#endif`,ze.fog_pars_fragment=`#ifdef USE_FOG
varying vec3 vFW;uniform vec3 fogColor;uniform float fogDensity;${eh}
#endif`,ze.fog_fragment=`#ifdef USE_FOG
{vec3 e=vFW-cameraPosition;float L=length(e);vec3 d=e/L;float hy=max(vFW.y,0.);float a=1.-exp(-max(L-5.,0.)*(${wa(i.kd[0])}+${wa(i.kd[1])}*exp(-hy*.42)));a=min(a,.93);gl_FragColor.rgb=mix(gl_FragColor.rgb,kiriIro(d),a);}
#endif`}var k0=mo,ih={v:!1};function me(i){i={...i,loc:ih.v};let t=new Kt({color:i.c,roughness:i.r??.9,metalness:i.m??0,side:i.side??Ri,vertexColors:!!i.vc,envMapIntensity:i.env??1,flatShading:!!i.flat}),e=(n,s)=>(n??s).toFixed(3);return t.onBeforeCompile=n=>{n.uniforms.uN=Ge.noi,n.uniforms.uT=Ge.t,i.loc&&(n.uniforms.uMV=t.userData.mv),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vWN;`).replace("#include <fog_vertex>",`#include <fog_vertex>
{vec4 q=vec4(transformed,1.);vec3 nn=objectNormal;
#ifdef USE_INSTANCING
q=instanceMatrix*q;nn=mat3(instanceMatrix)*nn;
#endif
${i.loc?"vW=q.xyz;vWN=normalize(nn);":"vW=(modelMatrix*q).xyz;vWN=normalize(mat3(modelMatrix)*nn);"}}`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW;varying vec3 vWN;${i.loc?"uniform mat4 uMV;":""}uniform sampler2D uN;uniform float uT;vec4 gA;vec3 gG;
void tri(vec3 p,vec3 n){vec3 w=pow(abs(n),vec3(4.));w/=w.x+w.y+w.z;vec4 a=texture2D(uN,p.zy),b=texture2D(uN,p.xz),c=texture2D(uN,p.xy);gA=a*w.x+b*w.y+c*w.z;gG=vec3(0.,a.z-.5,a.y-.5)*w.x+vec3(b.y-.5,0.,b.z-.5)*w.y+vec3(c.y-.5,c.z-.5,0.)*w.z;}`).replace("#include <color_fragment>",`#include <color_fragment>
{vec3 wn=normalize(vWN);vec3 p=vW*vec3(${e(i.sx??i.s,.5)},${e(i.sy??i.s,.5)},${e(i.sz??i.s,.5)});tri(p,wn);vec4 A=gA;vec3 G=gG;tri(p*3.7+.31,wn);G+=gG*.6;float h=A.r*.65+gA.r*.35;
diffuseColor.rgb*=mix(${e(i.lo,.55)},${e(i.hi,1.35)},h);diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(${i.tint??".8,.86,.7"}),A.a);
float ms=smoothstep(.45,.75,wn.y*.35+A.a*.55+gA.r*.25)*${e(i.moss,0)};diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.035,.06,.018),vec3(.13,.17,.045),gA.r),ms);
${i.ao?`diffuseColor.rgb*=mix(.32,1.,smoothstep(0.,${e(i.ao)},vW.y));`:""}
${i.ue??""}
gG=G;gA=vec4(h,ms,A.a,gA.r);}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=clamp(roughnessFactor+(gA.x-.5)*${e(i.rv,.35)}+gA.y*.2,.08,1.);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
{vec3 g=${i.loc?"(uMV*vec4(gG,0.)).xyz":"(viewMatrix*vec4(gG,0.)).xyz"};normal=normalize(normal-${e(i.b,1.1)}*(g-dot(g,normal)*normal));}`)},t.userData.mv={value:new Se},t.customProgramCacheKey=()=>JSON.stringify(i),t}var $e=(i,t,e)=>{let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let s=new $o(n);return s.colorSpace=wn,s.anisotropy=4,s};function V0(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},o={},a=i[0].morphTargetsRelative,l=new Re;l.morphTargetsRelative=a;let h=0;for(let d=0;d<i.length;++d){let m=i[d],c=0,u=0;if(e!==(m.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in m.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(m.attributes[f]),c++}if(c!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of attributes."),null;if(a!==m.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in m.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+".  .morphAttributes must be consistent throughout all geometries."),null;if(m.morphAttributes[f].length!==i[0].morphAttributes[f].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+'. All geometries must have the same number of morph targets for the "'+f+'" morph attribute.'),null;o[f]===void 0&&(o[f]=[]),o[f].push(m.morphAttributes[f]),u++}if(u!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". Make sure all geometries have the same number of morph attributes."),null;if(t){let f;if(e)f=m.index.count;else if(m.attributes.position!==void 0)f=m.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+d+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,f,d),h+=f}}if(e){let d=0,m=[];for(let c=0;c<i.length;++c){let u=i[c].index;for(let f=0;f<u.count;++f)m.push(u.getX(f)+d);d+=i[c].attributes.position.count}l.setIndex(m)}for(let d in r){let m=B0(r[d]);if(!m)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" attribute."),null;l.setAttribute(d,m)}for(let d in o){let m=o[d][0].length;if(m!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[d]=[];for(let c=0;c<m;++c){let u=[];for(let g=0;g<o[d].length;++g)u.push(o[d][g][c]);let f=B0(u);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+d+" morphAttribute."),null;l.morphAttributes[d].push(f)}}}return l}function B0(i){let t,e,n,s=-1,r=0;for(let h=0;h<i.length;++h){let d=i[h];if(t===void 0&&(t=d.array.constructor),t!==d.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=d.itemSize),e!==d.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=d.normalized),n!==d.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;let m=d.isInterleavedBufferAttribute?oi:d.gpuType;if(s===-1&&(s=m),s!==m)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=d.count*e}let o=new t(r),a=new gn(o,e,n),l=0;for(let h=0;h<i.length;++h){let d=i[h];if(d.isInterleavedBufferAttribute){let m=l/e;for(let c=0,u=d.count;c<u;c++)for(let f=0;f<e;f++){let g=d.getComponent(c,f);a.setComponent(c+m,f,g)}}else o.set(d.array,l);l+=d.count*e}return s!==void 0&&(a.gpuType=s),a}var kx=new Float64Array(1),Ev=new Int32Array(kx.buffer);var Sa=new I;function Pi(i,t,e,n,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;Sa.copy(t),Sa[n]=0,Sa.normalize();let h=.5*o/(o+a),d=1-Sa.angleTo(i)/l;return Math.sign(Sa[e])===1?d*h:a/(o+a)+h+h*(1-d)}var As=class i extends rn{constructor(t=1,e=1,n=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,n/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new I,h=new I,d=new I(t,e,n).divideScalar(2).subScalar(r),m=this.attributes.position.array,c=this.attributes.normal.array,u=this.attributes.uv.array,f=m.length/6,g=new I,p=.5/o;for(let _=0,y=0;_<m.length;_+=3,y+=2)switch(l.fromArray(m,_),h.copy(l),h.x-=Math.sign(h.x)*p,h.y-=Math.sign(h.y)*p,h.z-=Math.sign(h.z)*p,h.normalize(),m[_+0]=d.x*Math.sign(l.x)+h.x*r,m[_+1]=d.y*Math.sign(l.y)+h.y*r,m[_+2]=d.z*Math.sign(l.z)+h.z*r,c[_+0]=h.x,c[_+1]=h.y,c[_+2]=h.z,Math.floor(_/f)){case 0:g.set(1,0,0),u[y+0]=Pi(g,h,"z","y",r,n),u[y+1]=1-Pi(g,h,"y","z",r,e);break;case 1:g.set(-1,0,0),u[y+0]=1-Pi(g,h,"z","y",r,n),u[y+1]=1-Pi(g,h,"y","z",r,e);break;case 2:g.set(0,1,0),u[y+0]=1-Pi(g,h,"x","z",r,t),u[y+1]=Pi(g,h,"z","x",r,n);break;case 3:g.set(0,-1,0),u[y+0]=1-Pi(g,h,"x","z",r,t),u[y+1]=1-Pi(g,h,"z","x",r,n);break;case 4:g.set(0,0,1),u[y+0]=1-Pi(g,h,"x","y",r,t),u[y+1]=1-Pi(g,h,"y","x",r,e);break;case 5:g.set(0,0,-1),u[y+0]=Pi(g,h,"x","y",r,t),u[y+1]=1-Pi(g,h,"y","x",r,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Bx=i=>{i=i.index?i.toNonIndexed():i;for(let t in i.attributes)["position","normal","uv"].includes(t)||i.deleteAttribute(t);return i},jt=i=>V0(i.map(Bx)),ut=(i,t,e,n=0,s=0,r=0,o=.02)=>new As(i,t,e,2,Math.min(o,i/2.1,t/2.1,e/2.1)).translate(n,s,r),ti=(i,t=28)=>new Ms(i.map(e=>new At(e[0],e[1])),t),Ae=(i,t,e,n=0,s=0,r=0,o={})=>{let a=new Wt(t,e);return a.position.set(n,s,r),a.castShadow=o.c??!0,a.receiveShadow=!0,e.userData.mv&&(a.onBeforeRender=(l,h,d)=>{e.userData.mv.value.multiplyMatrices(d.matrixWorldInverse,a.matrixWorld).elements,e.uniformsNeedUpdate=!0}),i.add(a),a},Gi=()=>me({c:10130570,s:.55,b:1.5,moss:.75,ao:.7,lo:.45,hi:1.45}),L0=(i,t,e,n,s=0)=>{let r=new yn,o=24,a=l=>n*Math.pow(Math.abs(l)/(i/2),2.4);r.moveTo(-i/2+s,a(i/2));for(let l=0;l<=o;l++){let h=-i/2+s+(i-2*s)*l/o;r.lineTo(h,a(h))}for(let l=o;l>=0;l--){let h=-i/2+i*l/o;r.lineTo(h,a(h)+t)}return r.closePath(),new Hn(r,{depth:e,bevelEnabled:!0,bevelSize:.025,bevelThickness:.025,bevelSegments:2,curveSegments:6}).translate(0,0,-e/2)};function ss(i,t){let e=Gi(),n=[],s=4.75,r=2.25;for(let a of[-1,1]){let l=ti([[.31,0],[.3,.5],[.27,s*.6],[.25,s-.5],[.25,s-.42]],30),h=new Se().makeShear(0,0,-a*.045,0,0,0);l.applyMatrix4(h),n.push(l.translate(a*(r+.1),0,0)),n.push(ti([[.25,0],[.36,.05],[.38,.14],[.33,.22],[.2,.23]],30).translate(a*(r-.11),s-.44,0)),n.push(ut(.34,.2,.2,a*(r-.62),3.98,0,.02),ut(.34,.2,.2,a*(r+.42),3.98,0,.02))}n.push(ut(6.3,.42,.3,0,3.7,0,.03),ut(.42,.52,.24,0,4.15,0,.02),L0(6.5,.3,.46,.24,.12).translate(0,4.52,0),L0(7,.3,.62,.27,.16).translate(0,4.8,0)),Ae(i,jt(n),e,0,0,t);let o=me({c:6051406,s:.8,b:2,moss:.6,ao:.6});return Ae(i,jt([-1,1].flatMap(a=>[ut(.86,.95,.86,a*(r+.12),.42,0,.05),ut(1.15,.16,1.15,a*(r+.12),.06,0,.05)])),o,0,0,t),[-1,1].map(a=>[a*(r+.12),t,.62])}function ba(i,t,e){let n=new rn(.72,5.1,.5,1,1,1).translate(0,2.55,0),s=n.attributes.position;for(let l=0;l<s.count;l++)s.getY(l)>4&&(s.setX(l,s.getX(l)*.84),s.setZ(l,s.getZ(l)*.84));n.computeVertexNormals(),Ae(i,n,Gi(),t,.12,e),Ae(i,ut(1.5,.35,1.2,0,.1,0,.12),me({c:5130822,s:.8,b:2,moss:.8}),t,0,e);let r=$e(256,1800,(l,h,d)=>{l.clearRect(0,0,h,d),l.fillStyle="#fff",l.textAlign="center",l.textBaseline="middle";let m=c=>`700 ${c}px "Hiragino Mincho ProN","Yu Mincho",serif`;[["\u5F0F",105,190],["\u5185",105,320],["\u5E61",185,540],["\u982D",185,790],["\u795E",185,1050],["\u793E",185,1320]].forEach(([c,u,f])=>{l.font=m(u),l.fillText(c,h/2,f)})}),o=new Kt({color:1512207,alphaMap:r,transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}),a=new Wt(new Ve(.64,4.5),o);return a.position.set(t,2.65,e+.243),a.rotation.x=-.0085,i.add(a),[[t,e,.75]]}function Ea(i,t,e){let n=[[-1.28,.6],[-.64,.62],[0,.62],[.64,.62],[1.28,.6]],s=[];for(let[f,g]of n){let p=t+be();for(;p>e;){let _=A(.62,1.35);s.push([f+A(-.012,.012),p-_/2,g-.022,_-.03]),p-=_}}let r=new As(1,.2,1,2,.035),o=new Je(r,me({c:16777215,s:.42,b:1.25,moss:.42,r:.72,rv:.6,lo:.5,hi:1.4,tint:".92,.9,.84"}),s.length),a=new Se,l=new je,h=new $t,d=[9275264,8223352,10195588,9076594,7631481,10721932,8748148];s.forEach(([f,g,p,_],y)=>{l.setFromEuler(new xn(A(-.011,.011),A(-.006,.006),A(-.012,.012))),a.compose(new I(f,-.045+A(-.014,.014),g),l,new I(p,1,_)),o.setMatrixAt(y,a),o.setColorAt(y,h.setHex(nh(d)).multiplyScalar(A(.62,.95)))}),o.receiveShadow=!0,o.frustumCulled=!1,i.add(o);let m=[];for(let f of[-1,1]){let g=t;for(;g>e;){let p=A(1.1,1.9);m.push([f*1.69+A(-.01,.01),g-p/2,p-.03]),g-=p}}let c=new Je(new As(.17,.3,1,2,.03),me({c:9077882,s:.6,b:1.5,moss:.9}),m.length);m.forEach(([f,g,p],_)=>{l.setFromEuler(new xn(A(-.01,.01),0,A(-.03,.03))),c.setMatrixAt(_,a.compose(new I(f,-.06+A(-.01,.02),g),l,new I(1,1,p)))}),c.castShadow=c.receiveShadow=!0,c.frustumCulled=!1,i.add(c);let u=new Wt(new Ve(3.4,t-e).rotateX(-Math.PI/2),me({c:3814950,s:1.2,b:2,moss:.9}));u.position.set(0,0,(t+e)/2),u.receiveShadow=!0,i.add(u)}function Yu(i,t){let e=jt([ut(.27,.98,.27,0,.42,0,.035),new Di(.17,.07,4).rotateY(Math.PI/4).translate(0,.94,0)]),n=t.map(a=>[-2.35,a]),s=new Je(e,Gi(),n.length),r=new Se,o=new je;return n.forEach(([a,l],h)=>s.setMatrixAt(h,r.compose(new I(a,0,l),o.setFromEuler(new xn(A(-.03,.03),A(-.2,.2),A(-.04,.04))),new I(1,1,1)))),s.castShadow=s.receiveShadow=!0,s.frustumCulled=!1,i.add(s),n.map(([a,l])=>[a,l,.25])}function Ta(i,t,e,n=1,s=!0){let r=Gi(),o=[],a=[];if(n>.8){for(let u=0;u<2;u++){let f=1.02-u*.16,g=11-u;for(let p=0;p<g;p++){let _=p/g*6.283+u*.3,y=Math.max(Math.abs(Math.cos(_)),Math.abs(Math.sin(_))),w=new As(A(.5,.66),.44,.42,3,.13);w.rotateY(-_+Math.PI/2),a.push(w.translate(Math.cos(_)/y*f*.78,.2+u*.38,Math.sin(_)/y*f*.78))}}a.push(ut(1.35,.78,1.35,0,.4,0,.06))}let l=n>.8?.8:0;o.push(ut(1.22,.22,1.22,0,.1,0,.04),ut(.98,.24,.98,0,.32,0,.04),ti([[.5,.42],[.47,.5],[.38,.6],[.33,.66],[.32,1.1],[.31,1.62],[.36,1.66],[.33,1.72],[.33,1.78]]),ti([[.3,1.76],[.5,1.9],[.56,1.98],[.56,2.1],[.4,2.12]],6));for(let u of[0,1,2,3])o.push(ut(.1,.52,.1,(u&1?1:-1)*.235,2.36,(u&2?1:-1)*.235,.015));o.push(ut(.56,.1,.56,0,2.14,0,.015),ut(.56,.1,.56,0,2.6,0,.015));let h=ti([[.3,2.62],[.78,2.68],[.86,2.76],[.84,2.84],[.55,2.95],[.34,3.1],[.24,3.22],[0,3.24]],36),d=h.attributes.position;for(let u=0;u<d.count;u++){let f=Math.atan2(d.getZ(u),d.getX(u)),g=Math.hypot(d.getX(u),d.getZ(u)),p=Math.pow(Math.abs(Math.cos(f*3)),6);if(g>.5){d.setY(u,d.getY(u)+p*.12*(g-.5)/.36);let _=1+p*.1;d.setX(u,d.getX(u)*_),d.setZ(u,d.getZ(u)*_)}}h.computeVertexNormals(),o.push(h,ti([[0,3.2],[.2,3.22],[.26,3.3],[.16,3.38],[.2,3.46],[.22,3.56],[.16,3.68],[.06,3.77],[0,3.84]]));let m=new Ue;Ae(m,jt(o),r,0,l,0),a.length&&Ae(m,jt(a),me({c:8023904,s:.9,b:2.2,moss:.9,ao:.5}));let c=new Wt(new rn(.4,.4,.4),new cn({color:new $t(.12,.07,.04)}));if(c.position.y=l+2.36,m.add(c),m.userData.hi=c.material,s&&n>.8){let u=$e(128,256,(g,p,_)=>{g.fillStyle="#fff",g.textAlign="center",g.textBaseline="middle",g.font='700 104px "Hiragino Mincho ProN","Yu Mincho",serif',g.fillText("\u732E",p/2,66),g.fillText("\u71C8",p/2,186)}),f=new Wt(new oe(.327,.332,.8,20,1,!0,-.42,.84),new Kt({color:1840914,alphaMap:u,transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-2}));f.position.y=l+1.15,m.add(f)}return m.scale.setScalar(n),m.position.set(t,0,e),i.add(m),Object.assign([t,e,n>.8?1.05:.45],{hi:c.material,y:(l+2.36)*n})}function z0(i,t){let e=[],n=[];for(let s of[-1,1]){e.push(ut(.5,2.75,.42,s*1.95,1.37,0,.05));for(let r=0;r<23;r++){let o=r%4==3?1.72:1.16;e.push(ut(.26,o,.24,s*(2.6+r*.52),.42+o/2,0,.03))}e.push(ut(12.2,.2,.34,s*8.35,.46,0,.03));for(let r=0;r<18;r++)n.push(ut(A(.62,.76),.42,.5,s*(2.6+r*.7),.16,A(-.03,.03),.12))}Ae(i,jt(e),Gi(),0,0,t),Ae(i,jt(n),me({c:8023904,s:.9,b:2.2,moss:.9}),0,0,t)}function go(i,t){let e=me({c:4860956,sx:2.2,sy:.35,sz:2.2,b:1.3,lo:.5,hi:1.5,tint:".8,.7,.7"}),n=me({c:2824722,sx:2,sy:.4,sz:2,b:1,lo:.5,hi:1.4,tint:".8,.8,.9"}),s=me({c:6186094,s:.7,b:.9,r:.5,rv:.5,lo:.6,hi:1.4,moss:.12,tint:".9,.95,1.05"}),r=Gi(),o=[],a=[],l=[];l.push(ut(12.6,.5,9,0,.25,-.3,.04));for(let M=0;M<4;M++)l.push(ut(4.6-0*M,.2,.5,0,.1+M*.2-0,5.4-M*.42,.03));o.push(ut(11.4,.16,8,0,.86,-.3,.02));for(let M=0;M<8;M++){let x=-5.1+M*10.2/7;o.push(ut(.26,3.3,.26,x,2.45,3,.03))}for(let M of[1.75,2.75,3.95])o.push(ut(10.4,.16,.14,0,M,3.04,.02));o.push(ut(10.8,.3,.3,0,4.1,3.05,.03)),a.push(ut(10.2,3.2,.1,0,2.5,2.86,.01));for(let M=0;M<64;M++){let x=-5+M*10/63;Math.abs(x)>1.5&&o.push(ut(.06,2.1,.06,x,2.85,2.95,.01))}for(let M of[-1,1]){o.push(ut(1.36,2.7,.09,M*.7,2.3,2.98,.01));for(let x=0;x<4;x++)for(let S=0;S<5;S++)a.push(ut(.26,.42,.05,M*.7-.48+x*.32,1.2+S*.5,3.03,.01))}a.push(ut(9.6,3.3,.1,0,2.5,-3.4,.01),ut(.1,3.3,6.2,-5.1,2.5,-.3,.01),ut(.1,3.3,6.2,5.1,2.5,-.3,.01));for(let M=0;M<54;M++)o.push(ut(.09,.1,1.9,-6.4+M*12.8/53,4.42,3.9,.01));Ae(i,jt(o),e,0,0,t),Ae(i,jt(a),n,0,0,t),Ae(i,jt(l),r,0,0,t),Ae(i,jt([-1,1].map(M=>new oe(.075,.075,4.1,12).translate(M*2.6,2.5,4.7))),me({c:7223856,s:1,b:.4,r:.5}),0,0,t);let h=M=>M<.62?4.75+M*.35:4.97+(M-.62)/.38*1.85,d=(M,x)=>7.75-3.15*(1-Math.pow(1-M,1.55))-0+.3*Math.pow(Math.abs(x),5)*Math.max(0,(M-.55)/.45),m=M=>.15+M*5.05,c=(M,x,S)=>[h(M)*x,d(M,x),S*m(M)-.3],u=22,f=40,g=[];for(let M of[1,-1]){let x=[],S=[];for(let C=0;C<=u;C++)for(let P=0;P<=f;P++)x.push(...c(C/u,P/f*2-1,M));for(let C=0;C<u;C++)for(let P=0;P<f;P++){let z=C*(f+1)+P,k=z+1,q=z+f+1,J=q+1;M>0?S.push(z,q,k,k,q,J):S.push(z,k,q,k,J,q)}let R=new Re;R.setAttribute("position",new ce(x,3)),R.setAttribute("uv",new ce(new Float32Array(x.length/3*2),2)),R.setIndex(S),R.computeVertexNormals(),g.push(R)}let p=49;for(let M=0;M<p;M++){let x=-6.72+M*13.44/(p-1),S=[];for(let R=0;R<=16;R++){let C=R/16*1.012,P=h(Math.min(1,C));if(Math.abs(x)<=P+.02){let z=c(Math.min(1,C),x/P,1);S.push(new I(x,z[1]+.045,z[2]+(C>1?.08:0)))}}if(S.length>2){g.push(new hn(new ln(S),14,.082,6));let R=S[S.length-1];g.push(new oe(.1,.1,.07,12).rotateX(Math.PI/2).translate(R.x,R.y-0,R.z+.03))}}for(let M of[-1,1])for(let x=0;x<21;x++){let S=x/10-1,R=[];for(let C=0;C<=8;C++){let P=.62+C/8*.385,z=Math.min(1,P),k=S*m(1);Math.abs(k)>m(z)+.02||R.push(new I(M*(h(z)+(P>1?.06:0)),d(z,1)-.3*Math.max(0,(z-.55)/.45)*(1-Math.pow(Math.abs(k)/m(z),5))+.05,k-.3))}R.length>2&&g.push(new hn(new ln(R),8,.082,6))}for(let M=1;M<20;M++){let x=M/20,S=h(x),R=[];for(let C=0;C<=12;C++){let P=c(x,C/6-1,1);R.push(new I(P[0],P[1]+.012,P[2]))}g.push(new hn(new ln(R),24,.022,4))}for(let M=0;M<5;M++)g.push(ut(9.7-.1*M,.12,.52-.05*M,0,7.8+M*.125,-.3,.03));g.push(new oe(.15,.15,9.8,14).rotateZ(Math.PI/2).translate(0,8.46,-.3));let _=(M,x,S,R)=>g.push(ut(.3*R,.72*R,.62*R,M,x,S,.1),new Di(.12*R,.42*R,8).translate(M,x+.5*R,S));for(let M of[-1,1])_(M*4.95,8.15,-.3,1.1);for(let M of[-1,1]){let x=[],S=[];for(let P=0;P<=8;P++){let z=P/8*.6,k=c(z,M*.965,1);x.push(new I(k[0],k[1]+.13,k[2]))}for(let P=0;P<=8;P++){let z=.6+P/8*.4,k=c(z,M*.99,1);S.push(new I(k[0],k[1]+.12,k[2]))}for(let P of[x,S])g.push(new hn(new ln(P),16,.17,8));_(x[8].x,x[8].y+.1,x[8].z+.12,.7),_(S[8].x,S[8].y+.12,S[8].z,.6);let R=[c(0,M,1),c(.6,M,1),c(.6,M,-1),c(0,M,-1)],C=[c(.62,M,1),c(1,M,1),c(1,M,-1),c(.62,M,-1)];{let z=[],k=[];for(let J=0;J<=8;J++)for(let ht=0;ht<=16;ht++){let Q=.62+J/8*.38,ot=ht/16*2-1;z.push(M*h(Q),d(Q,1)-.3*Math.max(0,(Q-.55)/.45)*(1-Math.pow(Math.abs(ot),5)),ot*m(Q)-.3)}for(let J=0;J<8;J++)for(let ht=0;ht<16;ht++){let Q=J*17+ht,ot=Q+1,W=Q+16+1,O=W+1;M>0?k.push(Q,ot,W,ot,O,W):k.push(Q,W,ot,ot,W,O)}let q=new Re;q.setAttribute("position",new ce(z,3)),q.setAttribute("uv",new ce(new Float32Array(z.length/3*2),2)),q.setIndex(k),q.computeVertexNormals(),g.push(q)}for(let P of[R]){let z=new Re,k=M>0?[0,1,2,0,2,3]:[0,2,1,0,3,2];z.setAttribute("position",new ce(k.flatMap(q=>P[q]),3)),z.setAttribute("uv",new ce(new Float32Array(12),2)),z.computeVertexNormals(),g.push(z)}}s.side=ye,Ae(i,jt(g),s,0,0,t);let y=[],w=new ln([-1.7,-.9,0,.9,1.7].map((M,x)=>new I(M,3.72-(x%2?.1:0)-(x==2?.12:0),3.2)));Ae(i,new hn(w,30,.055,8),new Kt({color:13214554,roughness:.9}),0,0,t);for(let M=0;M<4;M++){let x=-1.2+M*.8;for(let S=0;S<3;S++)y.push(ut(.13,.17,.01,x+(S%2?.05:-.03),3.5-S*.15,3.22+S*.01,.002))}Ae(i,jt(y),new Kt({color:16052454,roughness:.8,emissive:2234898}),0,0,t),Ae(i,jt([ut(1.1,.5,.6,0,1.2,4.1,.03),...[0,1,2,3,4].map(M=>ut(.08,.08,.62,-.4+M*.2,1.47,4.1,.01))]),me({c:10117682,sx:1.2,sy:.3,sz:1.2,b:.6,lo:.8,hi:1.2}),0,0,t);let v=new Wt(new Ve(9.8,1.5),new cn({color:new $t(1.15,.5,.17)}));v.position.set(0,3.02,t+2.915),i.add(v);let E=new Wt(new Ve(2.9,3),n);E.position.set(0,2.3,t+2.93),i.add(E)}var Zu=(i,t)=>{let e=i.onBeforeCompile;return i.onBeforeCompile=(n,s)=>{e&&e(n,s),n.uniforms.uT=Ge.t,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 o_=vec3(0.);
#ifdef USE_INSTANCING
o_=instanceMatrix[3].xyz;
#endif
float w=sin(uT*1.6+o_.x*.7+o_.z*.5)+.5*sin(uT*3.7+o_.x*2.1+position.x*3.);${t}}`)},i},W0="vec2 jq=mat2(.8,.6,-.6,.8)*vW.xz;vec4 j=vec4(0.);{vec2 P=jq*13.+(gA.rg-.5)*.6,ip=floor(P),fp=fract(P);float md=9.;vec2 mv_=vec2(0.),id=vec2(0.);for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 o=vec2(x,y),h=fract(sin(vec2(dot(ip+o,vec2(127.1,311.7)),dot(ip+o,vec2(269.5,183.3))))*43758.5);vec2 e=o+h*.8-fp;float k=dot(e,e);if(k<md){md=k;mv_=e;id=h;}}float fa=smoothstep(26.,9.,distance(vW,cameraPosition));j=vec4(mix(.5,(.25+id.x*.75)*(1.-smoothstep(.12,.5,md)*.75),fa),.5+mv_.x*.42*fa,.5+mv_.y*.42*fa,1.);j.yz=vec2(.5)-(j.yz-vec2(.5));}vec3 ja=mix(vec3(.045,.042,.04),vec3(.40,.37,.33),j.r)*(.8+.5*gA.r);",_o=W0.replace("jq*13.","jq*27.").replace("smoothstep(26.,9.,","smoothstep(17.,5.,"),Tn,Un=i=>{Tn=i},G0=(i,t)=>{let e=Math.max(0,Math.abs(i)-2.4);return Math.min(1,e/7)*(.28+.32*Math.sin(i*.31+t*.17)+.22*Math.sin(t*.41-i*.2))*(t<-66?Math.max(0,1-(-66-t)/4):1)+Math.max(0,Math.abs(i)-15)*.13-.02};function X0(i){let t=new Ve(90,160,180,230).rotateX(-Math.PI/2).translate(0,0,-40),e=t.attributes.position;for(let s=0;s<e.count;s++)e.setY(s,Tn(e.getX(s),e.getZ(s)));t.computeVertexNormals();let n=new Wt(t,me({c:16777215,s:.21,b:1.8,r:.97,lo:.75,hi:1.2,tint:"1.,1.,1.",ue:`{float q=smoothstep(.36,.6,A.a+.25*(gA.r-.5));vec3 ha=mix(vec3(.13,.066,.026),vec3(.29,.155,.065),gA.r);vec3 ku=mix(vec3(.028,.05,.014),vec3(.10,.145,.035),gA.r);vec3 e=mix(ha,ku,q);float gr=smoothstep(-65.,-69.,vW.z)*smoothstep(15.5,13.5,abs(vW.x)+gA.r)*smoothstep(-101.,-99.,vW.z);${W0}e=mix(e,ja,gr);G+=vec3(j.y-.5,0.,j.z-.5)*gr*2.;diffuseColor.rgb=e*mix(.55,1.,smoothstep(1.7,2.5,abs(vW.x)));}`}));n.receiveShadow=!0,i.add(n)}function rs(i,t,e={}){let n=e.z0??27,s=e.z1??-68,r=e.ok,o=[];for(let p=0;p<7;p++){let _=p*2.4,y=A(.18,.42),w=.018,v=A(.05,.16),E=Math.cos(_),M=Math.sin(_),x=A(.01,.09),S=Math.cos(_*1.7)*x,R=Math.sin(_*1.7)*x,C=[[S-M*w,0,R+E*w],[S+M*w,0,R-E*w],[S-M*w*.7+E*v*.4,y*.6,R+E*w*.7+M*v*.4],[S+M*w*.7+E*v*.4,y*.6,R-E*w*.7+M*v*.4],[S+E*v,y,R+M*v]],P=new Re,z=[0,1,2,2,1,3,2,3,4].flatMap(k=>C[k]);P.setAttribute("position",new ce(z,3)),P.setAttribute("normal",new ce(z.map((k,q)=>q%3==1?1:0),3)),P.setAttribute("uv",new ce(z.flatMap((k,q)=>q%3==1?[0,k/.42]:[]),2)),o.push(P)}let a=Zu(new Kt({color:16777215,roughness:.85,side:ye,envMapIntensity:.8}),"transformed.xz+=w*.07*position.y*position.y*6.;"),l=a.onBeforeCompile;a.onBeforeCompile=(p,_)=>{l(p,_),p.vertexShader=p.vertexShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vH=position.y/.4;`),p.fragmentShader=p.fragmentShader.replace("#include <common>",`#include <common>
varying float vH;`).replace("#include <color_fragment>",`#include <color_fragment>
diffuseColor.rgb*=mix(.2,1.12,clamp(vH,0.,1.));`).replace("#include <normal_fragment_begin>",`#include <normal_fragment_begin>
normal=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);`)};let h=new Je(jt(o),a,t),d=new Se,m=new je,c=new $t,u=new I(0,1,0),f=0,g=0;for(;f<t&&g++<t*9;){let p=A(n,s),_=be()<.5?-1:1,y=_*(1.86+Math.pow(be(),1.7)*13);if(Math.sin(y*.7+p*.23)+Math.sin(p*.61-y*.4)+(Math.abs(y)<2.5?.9:0)<A(-.5,.9)||r&&!r(y,p))continue;let v=A(.6,1.35)*(e.s??(Math.abs(y)<2.2?.62:1));h.setMatrixAt(f,d.compose(new I(y,Tn(y,p)-.01,p),m.setFromAxisAngle(u,be()*6.3),new I(v,v,v))),h.setColorAt(f,c.setHSL(A(.19,.28),A(.45,.65),A(.12,.23))),f++}h.count=f,h.receiveShadow=!0,h.frustumCulled=!1,i.add(h)}function xo(i,t,e={}){let n=[];for(let u=0;u<5;u++){let f=u/5*6.283,g=new Ai(.0135,5).scale(1,1.4,1).translate(0,.017,0).rotateZ(f).rotateX(-1.1);n.push(g.translate(0,.19,0))}{let u=new Ve(.006,.19).translate(0,.095,0);n.push(u)}let s=Zu(new Kt({color:16777215,roughness:.6,side:ye,emissive:2756642}),"transformed.xz+=w*.012;"),r=new Je(jt(n),s,t),o=new Se,a=new je,l=new $t,h=new I(0,1,0),d=e.K??[];if(!e.K)for(let u=0;u<34;u++)d.push([(be()<.62?-1:1)*A(2.5,7),A(13,-60)]);let m=e.w??1.3,c=e.mn??1.9;for(let u=0;u<t;u++){let f=nh(d),g=f[0]+(be()+be()-1)*m,p=f[1]+(be()+be()-1)*1.6,_=A(.8,1.7)*(e.s??1);r.setMatrixAt(u,o.compose(new I(Math.abs(g)<c?Math.sign(f[0])*(c+.2):g,Tn(g,p)+A(-.05,.1),p),a.setFromAxisAngle(h,be()*6.3),new I(_,_,_))),r.setColorAt(u,l.setHSL(A(.82,.93),A(.55,.8),A(.6,.78)))}r.frustumCulled=!1,r.receiveShadow=!0,i.add(r)}var Ds=(i,t,e)=>{let n=Zu(new Kt({map:i,color:t,alphaTest:.42,side:ye,roughness:.8,envMapIntensity:.75}),`transformed+=vec3(w,.4*w,w)*${e};`),s=n.onBeforeCompile;return n.onBeforeCompile=(r,o)=>{s(r,o),r.fragmentShader=r.fragmentShader.replace("#include <normal_fragment_begin>","vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;float faceDirection=1.;").replace("#include <lights_fragment_end>",`#include <lights_fragment_end>
#if NUM_DIR_LIGHTS>0
{vec3 L=directionalLights[0].direction;float b=pow(max(dot(-normalize(vViewPosition),-L)*-1.,0.),3.);reflectedLight.directDiffuse+=diffuseColor.rgb*directionalLights[0].color*b*.10*vec3(1.1,1.2,.5);}
#endif`)},n};function Aa(i,t,e){let n=[];for(let s=0;s<i;s++){let r=new Ve(e,e);r.rotateZ(be()*6.3),r.rotateX(A(-1.4,1.4)),r.rotateY(be()*6.3);let o=be()*6.283,a=Math.acos(A(-.55,1)),l=t*Math.cbrt(A(.25,1));r.translate(Math.sin(a)*Math.cos(o)*l,Math.cos(a)*l*.62,Math.sin(a)*Math.sin(o)*l);let h=r.attributes.position,d=r.attributes.normal,m=new I;for(let c=0;c<h.count;c++)m.set(h.getX(c),h.getY(c)*1.5+t*.25,h.getZ(c)).normalize(),d.setXYZ(c,m.x,m.y,m.z);n.push(r)}return jt(n)}var H0=()=>me({c:7034184,sx:1.5,sy:.42,sz:1.5,b:3.2,lo:.28,hi:1.5,moss:.35,ao:.9,tint:".75,.75,.85"}),$u=(i,t,e,n=12,s=9)=>{let r=new ln(i),o=new hn(r,n,1,s),a=o.attributes.position,l=new I;for(let h=0;h<=n;h++){r.getPointAt(h/n,l);let d=h/n,m=t+(e-t)*Math.pow(d,.8)+(i[0].y<.2&&d<.12?t*.55*Math.pow(1-d/.12,2):0);for(let c=0;c<=s;c++){let u=h*(s+1)+c,f=m*(1+.1*Math.sin(c*2.7+h*.9));a.setXYZ(u,l.x+(a.getX(u)-l.x)*f,l.y+(a.getY(u)-l.y)*f,l.z+(a.getZ(u)-l.z)*f)}}return o.computeVertexNormals(),o};function Da(i,t,e){let n=$e(256,256,(c,u)=>{for(let f=0;f<7;f++){let g=A(60,196),p=A(90,216);for(let _=0;_<64;_++){let y=-Math.PI/2+A(-1.75,1.75),w=A(44,86);c.strokeStyle=`hsl(${A(82,122)},${A(26,44)}%,${A(24,56)}%)`,c.lineWidth=A(1.8,3.4),c.beginPath(),c.moveTo(g,p),c.quadraticCurveTo(g+Math.cos(y)*w*.6,p+Math.sin(y)*w*.7,g+Math.cos(y)*w,p+Math.sin(y)*w*.9+5),c.stroke()}}}),s=[],r=[];for(let[c,u,f,g]of t){let p=Tn(c,u)-.15,_=c<0?1:-1,y=[new I(c,p,u)];for(let x=1;x<=5;x++)y.push(new I(c+_*g*Math.pow(x/5,1.5)*f*.3+A(-.3,.3),p+f*x/5,u+A(-.4,.4)));let w=f*.036+A(0,.08);s.push($u(y,w,w*.3,16,10));let v=new ln(y),E=9;for(let x=0;x<E;x++){let S=.42+x/E*.57,R=v.getPointAt(S),C=x*2.4+be(),P=(1.15-S)*f*.5+A(.6,1.4),z=new I(R.x+Math.cos(C)*P,R.y+A(0,.9),R.z+Math.sin(C)*P),k=new I((R.x+z.x)/2,(R.y+z.y)/2+A(-.3,.35),(R.z+z.z)/2);s.push($u([R,k,z],w*.33,.035,6,5));for(let q=0;q<4;q++){let J=q/3,ht=A(.8,1.25);r.push([k.x+(z.x-k.x)*J*1.05+A(-.45,.45),k.y+(z.y-k.y)*J+A(.12,.45),k.z+(z.z-k.z)*J*1.05+A(-.45,.45),ht*1.15])}}let M=y[5];r.push([M.x,M.y+.3,M.z,1.35],[M.x+.6,M.y-.2,M.z+.4,1.1])}let o=new Wt(jt(s),H0());o.castShadow=o.receiveShadow=!0,i.add(o);let a=new Je(Aa(e,.95,.98),Ds(n,16777215,".022"),r.length),l=new Se,h=new je,d=new $t,m=new I(0,1,0);r.forEach(([c,u,f,g],p)=>{a.setMatrixAt(p,l.compose(new I(c,u,f),h.setFromAxisAngle(m,be()*6.3),new I(g,g*.8,g))),a.setColorAt(p,d.setHSL(A(.24,.33),A(.2,.36),A(.34,.56)))}),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,i.add(a),a.customDepthMaterial=new sr({depthPacking:Wl,map:n,alphaTest:.5,side:ye})}function hi(i,t,e,n=[.18,.3,.2,.4,.3,.55]){let s=$e(256,256,c=>{for(let u=0;u<120;u++){let f=be()*6.3,g=Math.sqrt(be())*100,p=128+Math.cos(f)*g,_=128+Math.sin(f)*g;c.save(),c.translate(p,_),c.rotate(be()*6.3),c.fillStyle=`hsl(${A(72,112)},${A(30,48)}%,${A(24,58)}%)`,c.beginPath(),c.ellipse(0,0,A(12,18),A(5,8),0,0,6.3),c.fill(),c.restore()}}),r=[],o=[];for(let[c,u,f,g,p]of t){let _=Tn(c,u);p||o.push($u([new I(c,_-.2,u),new I(c+A(-.3,.3),_+f*.4,u),new I(c+A(-.5,.5),_+f*.75,u)],.3,.12,6,7));let y=Math.round(g*g*(p?5:4.4));for(let w=0;w<y;w++){let v=be()*6.3,E=Math.sqrt(be());r.push([c+Math.cos(v)*E*g,_+(p?.2:f*.36)+f*(p?.9:.64)*be()*(1-E*E*.55),u+Math.sin(v)*E*g,A(.75,1.25)*(p?.62:1.25)])}}if(o.length){let c=new Wt(jt(o),H0());c.castShadow=!0,i.add(c)}let a=new Je(Aa(e,.95,.92),Ds(s,16777215,".018"),r.length),l=new Se,h=new je,d=new $t,m=new I(0,1,0);r.forEach(([c,u,f,g],p)=>{a.setMatrixAt(p,l.compose(new I(c,u,f),h.setFromAxisAngle(m,be()*6.3),new I(g,g,g))),a.setColorAt(p,d.setHSL(A(n[0],n[1]),A(n[2],n[3]),A(n[4],n[5])))}),a.castShadow=a.receiveShadow=!0,a.frustumCulled=!1,i.add(a),a.customDepthMaterial=new sr({depthPacking:Wl,map:s,alphaTest:.5,side:ye})}function os(i,t){let e=new Ve(t.w,t.d,t.nw??120,t.nd??200).rotateX(-Math.PI/2).translate(t.x??0,0,t.z),n=e.attributes.position;for(let r=0;r<n.count;r++)n.setY(r,Tn(n.getX(r),n.getZ(r)));e.computeVertexNormals();let s=new Wt(e,me({c:16777215,s:.21,b:1.8,r:.95,lo:.75,hi:1.2,tint:"1.,1.,1.",ue:t.ue}));return s.receiveShadow=!0,i.add(s),s}var q0="/nishio-rittai/c0-5JGWTLLC.webp";var Y0="/nishio-rittai/c1-MTP3LTIJ.webp";var $0="/nishio-rittai/c2-IE7QNWHP.webp";var Z0="/nishio-rittai/c3-XQ26X6OV.webp";var K0="/nishio-rittai/c5-KOLS7BW6.webp";function Xx(i){let t=me({c:7620908,sx:3,sy:.6,sz:3,b:1,lo:.55,hi:1.45,tint:".9,.8,.7"}),e=me({c:5519402,sx:4,sy:9,sz:4,b:1.2,lo:.45,hi:1.5}),n=Gi(),s=(f,g,p,_,y,w)=>new rn(f,g,p).translate(_,y,w),r=[],o=[],a=[],l=[];r.push(s(3.9,.14,3.4,0,.95,0));for(let f of[-1.75,-.6,.6,1.75])for(let g of[-1.5,1.5])r.push(s(.17,.95,.17,f,.47,g));for(let f=0;f<4;f++)r.push(s(1.25,.07,.24,0,.2+f*.2,2.35-f*.2));for(let f of[-1,1])r.push(s(.08,1.05,.12,f*.64,.5,2.05).applyMatrix4(new Se));for(let f of[-1.05,1.05])for(let g of[-1.1,.9])r.push(new oe(.11,.11,2.3,12).translate(f,2.15,g));for(let f of[-1,1])r.push(s(.14,2.25,.14,f*1.15,2.1,1.62));for(let f=0;f<11;f++)o.push(s(.17,1.95,.06,-.9+f*.18,2,.88));o.push(s(.06,1.95,2,-1.02,2,-.1),s(.06,1.95,2,1.02,2,-.1),s(2,1.95,.06,0,2,-1.08)),r.push(s(2.5,.16,.16,0,3.2,.95),s(2.7,.14,.14,0,3.05,1.62),s(2.3,.1,.12,0,1.35,.93));for(let f=0;f<9;f++)r.push(s(.5,.1,.1,0,3.3,1-f*0).scale(.2,1,1).translate(-1.1+f*.275,0,.15));let h=f=>4.75-1.42*Math.pow(Math.abs(f)/1.75,.82)+.16*Math.pow(Math.abs(f)/1.75,5),d=new yn,m=30;d.moveTo(-1.75,h(1.75)-.2);for(let f=0;f<=m;f++){let g=-1.75+3.5*f/m;d.lineTo(g,h(g))}for(let f=m;f>=0;f--){let g=-1.75+3.5*f/m;d.lineTo(g,h(g)-.2-.02)}a.push(new Hn(d,{depth:3.1,bevelEnabled:!0,bevelSize:.03,bevelThickness:.03,bevelSegments:2}).translate(0,0,-1.75));{let f=[],g=[];for(let v=0;v<2;v++)for(let E=0;E<=12;E++)for(let M=0;M<=16;M++){let x=E/12,S=M/16*2-1;f.push(S*(1.75+.18*x),3.72-.62*Math.pow(x,.8)+.1*S*S*S*S*x-v*.16,1.1+x*1.35)}let y=221;for(let v=0;v<12;v++)for(let E=0;E<16;E++){let M=v*17+E,x=M+1,S=M+16+1,R=S+1;g.push(M,S,x,x,S,R,M+y,x+y,S+y,x+y,R+y,S+y)}for(let v=0;v<16;v++){let E=204+v;g.push(E,E+y,E+1,E+1,E+y,E+1+y)}for(let v=0;v<12;v++)for(let E of[0,16]){let M=v*17+E,x=M+16+1;g.push(M,x,M+y,x,x+y,M+y)}let w=new Re;w.setAttribute("position",new ce(f,3)),w.setAttribute("uv",new ce(new Float32Array(f.length/3*2),2)),w.setIndex(g),w.computeVertexNormals(),e.side=ye,a.push(w)}let c=new yn;c.moveTo(-1.2,3.35),c.lineTo(0,4.45),c.lineTo(1.2,3.35),o.push(new Hn(c,{depth:.06,bevelEnabled:!1}).translate(0,0,.95)),l.push(s(.3,.2,3.3,0,4.82,-.2),new En(.17,12,8).translate(0,5.02,1.42),new Di(.08,.3,8).translate(0,5.25,1.42));let u=(f,g)=>{let p=new Wt(jt(f),g);p.castShadow=p.receiveShadow=!0,i.add(p)};u(r,t),u(o,me({c:9067578,sx:4,sy:.6,sz:4,b:.8,lo:.6,hi:1.35})),u(a,e),u(l,me({c:4867134,s:2,b:1})),u([s(4.6,.3,4.4,0,-.12,.2)],n)}var Q0={na:"\u5E61\u982D\u795E\u793E",hi:"\u897F\u5C3E\u5E02\u5409\u826F\u753A",ten:{sun:[.5,.4,-.77],k0:[.075,.095,.21],k1:[.15,.145,.32],k2:[.74,.4,.27],kd:[.0062,.021],s0:[.3,.22,.46],s1:[.045,.075,.25],s2:[.95,.46,.3],m0:[.3,.22,.44],m1:[1.7,.85,.5],sc:[1,.66,.36],si:6.2,h0:[.4,.5,.86],h1:[.22,.16,.1],hi:1,env:.95,moya:[.24,.26,.5],mo:1,suji:[1,.62,.34],ha:11110988},tsukuru(i,t){Un(G0),X0(i),Ea(i,29,-78-6.6);let n=[...ss(i,0),...ba(i,3.75,1.7)],s=[];for(let c=-5;c>-46;c-=3.1)s.push(c),s.length%4==1&&s.push(c-.5);n.push(...Yu(i,s));let r=[[-3.55,-78+2.6,1],[3.55,-78+2.6,1],[-3.1,-78-3.4,.62],[3.1,-78-3.4,.62]],o=r.map(c=>Ta(i,...c));n.push(...o),z0(i,-78),go(i,-92);let a=[];for(let c=6;c>-66;c-=5.4)for(let u of[-1,1])a.push([u*A(3.9,5.6),c+A(-1.3,1.3)+(u>0?2.3:0),A(8.6,12),A(.25,1)]);for(let c=0;c<(t?12:20);c++)a.push([(c%2?-1:1)*A(8.5,16),A(12,-66),A(8,12),A(0,.6)]);for(let c=0;c<12;c++)a.push([(c%2?-1:1)*A(3.9,11),13+c*1.35,A(8,11.5),A(.2,.9)]);let l=a.filter(c=>!(Math.abs(c[1]-1.7)<2.2&&c[0]>0));Da(i,l,t?11:15);for(let[c,u]of l)Math.abs(c)<9&&n.push([c,u,.6]);let h=[];for(let c=0;c<20;c++)h.push([-24+c*2.5+A(-1,1),-101+c%2*-4+A(-1.5,1.5),A(11,15.5),A(3,4.2)]);for(let c=0;c<13;c++)h.push([-24+c*4+A(-1,1),A(29,33),A(9,13),A(3,4)]);for(let c of[-1,1])for(let u=26;u>12;u-=5)h.push([c*A(13,19),u,A(7,11),A(2.6,3.6)]);for(let c of[-1,1])for(let u=-60;u>-96;u-=6)h.push([c*A(15,18.5),u,A(8,11),A(2.4,3.2)]);for(let c=12;c>-66;c-=6.5)for(let u of[-1,1])h.push([u*A(17,23),c+A(-2,2),A(5,9),A(2.4,3.4)]);for(let c=0;c<26;c++)h.push([(be()<.5?-1:1)*A(5.6,11),A(8,-64),A(.9,1.7),A(.7,1.3),1]);hi(i,h,t?8:11),rs(i,t?15e3:3e4),xo(i,t?3600:6500);let d=[];for(let[c,u,f]of r.slice(0,2)){let g=new si(new $t(1,.5,.16),42,15,1.8);g.position.set(c*.86,3.3*f,u+.7),i.add(g),d.push(g)}let m=new si(new $t(1,.52,.2),60,18,1.7);return m.position.set(0,2.5,-78-8.2),i.add(m),{A:n,TO:o,akari:[...d.map((c,u)=>({l:c,b:15,to:o[u]})),{l:m,b:26}],suji:1,cho:7,owari:-68,ashi:(c,u)=>Math.abs(c)<1.8?.065:Tn(c,u)+.02,seigen(c){c.x=Math.max(-10,Math.min(10,c.x)),c.z=Math.max(-78-7.6,Math.min(14.5,c.z)),Math.abs(c.z- -78)<.65&&Math.abs(c.x)>1.35&&(c.z=-78+(c.z>-78?.65:-.65))},mae:c=>c.z<-78-6.2&&Math.abs(c.x)<1.6,card:[[q0,"\u77F3\u306E \u9CE5\u5C45","\u53C2\u9053\u306E \u5165\u308A\u53E3",[0,1,-3.6],5.6,c=>{ss(c,0),ba(c,3.75,.9)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Saigen Jiro\uFF08CC0\uFF09"],[Y0,"\u677E\u4E26\u6728\u306E \u53C2\u9053","\u77F3\u7573\u304C \u307E\u3063\u3059\u3050 \u3064\u3065\u304F",[0,1,-36],7.4,c=>{Ea(c,5,-5),Yu(c,[3.4,.6,-2.2,-4.4]),Da(c,[[-3.5,2.2,7.5,.5],[3.4,3.4,8,.6],[3.6,-1.6,7.2,.7],[-3.7,-3.4,8,.4]],9)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Bariston\uFF08CC BY-SA 4.0\uFF09"],[$0,"\u77F3\u706F\u7C60","\u300C\u732E\u71C8\u300D\u306E \u5B57\u304C \u3042\u308B",[-2.4,1,-71],3.2,c=>{Ta(c,0,0,1).hi.color.setRGB(1.25,.66,.24);let f=new si(16752714,.1,2);f.position.set(0,3.2,1),c.add(f)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Bariston\uFF08CC BY-SA 4.0\uFF09"],[Z0,"\u62DD\u6BBF","\u304B\u308F\u3089\u5C4B\u6839\u306E \u5927\u304D\u306A \u5EFA\u7269",[0,1,-81.5],10.5,c=>{go(c,0)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Saigen Jiro\uFF08CC0\uFF09"],[K0,"\u5883\u5185\u306E \u718A\u91CE\u793E","\u6728\u306E \u76AE\u3067 \u3075\u3044\u305F \u5C4B\u6839",[6.6,1,-83],4.4,c=>{Xx(c)},"\u5E61\u982D\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","Saigen Jiro\uFF08CC0\uFF09"]]}}};var rh=(i,t)=>{let e=new Re;return e.setAttribute("position",new ce(i,3)),e.setAttribute("uv",new ce(new Float32Array(i.length/3*2),2)),e.setIndex(t),e.computeVertexNormals(),e},Vn=(i,t,e,n)=>{let s=[],r=[];for(let o=0;o<=t;o++)for(let a=0;a<=e;a++)s.push(...i(o/t,a/e*2-1));for(let o=0;o<t;o++)for(let a=0;a<e;a++){let l=o*(e+1)+a,h=l+1,d=l+e+1,m=d+1;n?r.push(l,h,d,h,m,d):r.push(l,d,h,h,d,m)}return rh(s,r)},vi=(i,t,e)=>new I(i,t,e),Ca=(i,t,e=6,n=5)=>new hn(new ln(i),e,t,n),vn=()=>({K:[],W:[],D:[],B:[],I:[],A:[]});function Ze(i,t,e=0,n=0,s=0,r=0,o=1){let a=new Se().compose(vi(e,n,s),new je().setFromEuler(new xn(0,r,0)),vi(o,o,o));for(let l in t)for(let h of t[l])i[l].push(h.applyMatrix4(a))}var Hx=()=>({K:me({c:7370367,s:.7,b:.9,r:.48,rv:.5,lo:.6,hi:1.4,moss:.08,tint:".9,.95,1.05",side:ye}),W:me({c:14275524,s:.5,b:.35,r:.9,lo:.86,hi:1.08,tint:".93,.9,.85",side:ye}),D:me({c:4599839,sx:2.4,sy:.35,sz:2.4,b:1.2,lo:.5,hi:1.5,tint:".75,.7,.7"}),B:me({c:2828069,sx:2.6,sy:.3,sz:2.6,b:1.3,r:.72,rv:.5,lo:.5,hi:1.6,tint:".9,.95,1.1"}),I:me({c:10720124,s:.75,b:1.9,moss:.35,ao:.5,lo:.5,hi:1.4,tint:".85,.86,.95"}),A:new cn({color:new $t(1.5,.72,.26)})}),ai=(i,t)=>{let e=Hx();for(let n in t)t[n].length&&Ae(i,jt(t[n]),e[n],0,0,0,{c:n!=="A"})};function yo({li:i,di:t,y1:e,lo:n,d0:s,y0:r,so:o=.25,pit:a=.3,shiro:l=1,ed:h=9}){let d=vn();for(let m=0;m<4;m++){let[c,u,f,g]=m&1?[t,s,i,n]:[i,n,t,s],p=(v,E)=>r+(e-r)*Math.pow(Math.max(0,1-v),1.22)+o*Math.pow(Math.abs(E),7)*v*v,_=(v,E)=>[(c+(u-c)*v)*E,p(v,E),f+(g-f)*v],y=[],w=[];y.push(Vn(_,5,18));for(let v=-Math.floor((u-.05)/a)*a;v<u-.02;v+=a){let E=Math.max(0,(Math.abs(v)-c)/(u-c)+.01);if(E>.95)continue;let M=[];for(let S=0;S<=4;S++){let R=E+(1.01-E)*S/4,C=_(R,v/(c+(u-c)*R));M.push(vi(v,C[1]+.035,C[2]))}y.push(Ca(M,a*.25,5,5));let x=M[4];y.push(new oe(a*.3,a*.3,.06,9).rotateX(Math.PI/2).translate(x.x,x.y-.01,x.z+.03))}{let v=[];for(let M=0;M<=6;M++){let x=_(M/6*1.02,.995);v.push(vi(x[0],x[1]+.1,x[2]))}y.push(Ca(v,.13,8,7));let E=v[6];y.push(ut(.24,.42,.24,E.x,E.y+.16,E.z,.06))}if(l){w.push(Vn((v,E)=>{let M=_(.12+v*.86,E*.985);return[M[0],M[1]-.17,M[2]]},4,14,1),Vn((v,E)=>{let M=_(.985,E*.985);return[M[0],M[1]-.02-v*.17,M[2]]},1,14));for(let v=-u+.35;v<u-.3;v+=.46){let E=_(.86,v/(c+(u-c)*.86));w.push(new rn(.17,.15,(g-f)*.22).translate(v,E[1]-.25,E[2]))}}else w.push(Vn((v,E)=>{let M=_(v*.99,E*.99);return[M[0],M[1]-.07,M[2]]},3,10,1));for(let v of y)d.K.push(v.rotateY(m*Math.PI/2));for(let v of w)(l?d.W:d.D).push(v.rotateY(m*Math.PI/2))}return d}function cs({l:i,d:t,y1:e,y0:n,pit:s=.3,iro:r="W",tsuma:o=.32,mune:a=1,sori:l=1.12,shachi:h=0,ura:d="W",so:m=.06}){let c=vn(),u=(_,y)=>n+(e-n)*Math.pow(Math.max(0,1-_),l)+m*Math.pow(Math.abs(y),6),f=(_,y)=>[i*y,u(_,y),t*_],g=c.K;for(let _ of[0,1]){let y=[],w=[];y.push(Vn(f,5,8)),w.push(Vn((E,M)=>{let x=f(E*.99,M*.99);return[x[0],x[1]-.11,x[2]]},3,4,1),Vn((E,M)=>{let x=f(.99,M*.99);return[x[0],x[1]-E*.12,x[2]]},1,4));let v=Math.round(2*i/s);for(let E=0;E<=v;E++){let M=-i+2*i*E/v,x=E==0||E==v,S=[];for(let R=0;R<=4;R++){let C=f(R/4*1.012,M/i);S.push(vi(M,C[1]+(x?.07:.035),C[2]))}y.push(Ca(S,x?s*.36:s*.25,5,5)),y.push(new oe(s*(x?.38:.3),s*(x?.38:.3),.06,9).rotateX(Math.PI/2).translate(M,S[4].y-.01,S[4].z+.03))}for(let E of y)g.push(_?E.rotateY(Math.PI):E);for(let E of w)c[d].push(_?E.rotateY(Math.PI):E)}let p=a;for(let _=0;_<3;_++)g.push(ut(i*2-.1*_,.11*p,(.42-.06*_)*p,0,e+.05+_*.1*p,0,.02));g.push(new oe(.12*p,.12*p,i*2+.04,10).rotateZ(Math.PI/2).translate(0,e+.38*p,0));for(let _ of[-1,1]){g.push(ut(.2*p,.62*p,.5*p,_*(i+.02),e+.2*p,0,.07*p),new oe(.13*p,.13*p,.08,12).rotateZ(Math.PI/2).translate(_*(i+.13*p),e+.22*p,0));let y=_*(i-o),w=[],v=12;for(let x=0;x<=v;x++){let S=-1+2*x/v,R=Math.abs(S);w.push([S*t*.93,u(R*.93,.8)-.1])}let E=[],M=[];w.forEach(([x,S])=>E.push(y,S,x,y,Math.min(S,n-.1),x));for(let x=0;x<v;x++){let S=x*2;M.push(S,S+1,S+2,S+1,S+3,S+2)}if(c[r].push(rh(E,M)),r=="W"){let x=[];for(let S=0;S<=8;S++){let R=-1+S/4;x.push(vi(_*(i-.05),u(Math.abs(R)*.97,1)-.19,R*t*.97))}c.W.push(Ca(x,.09,14,5))}h&&g.push(qx(h).rotateY(_>0?0:Math.PI).translate(_*(i-.35),e+.42*p,0))}return c}function qx(i){let t=[vi(.16,.02,0),vi(.06,.22,0),vi(-.1,.46,0),vi(-.1,.74,0),vi(.06,1,0),vi(.2,1.2,0)],e=Ca(t,1,12,8),n=e.attributes.position,s=new ln(t),r=vi();for(let a=0;a<=12;a++){s.getPointAt(a/12,r);let l=.19*Math.pow(1-a/12*.86,1.1);for(let h=0;h<=8;h++){let d=a*9+h;n.setXYZ(d,r.x+(n.getX(d)-r.x)*l,r.y+(n.getY(d)-r.y)*l,r.z+(n.getZ(d)-r.z)*l*.8)}}e.computeVertexNormals();let o=(a,l,h)=>{let d=new yn;return d.moveTo(...a),d.lineTo(...l),d.lineTo(...h),new Hn(d,{depth:.03,bevelEnabled:!1}).translate(0,0,-.015)};return jt([e,o([.1,1.05],[.5,1.35],[.22,1.15]),o([.1,1.05],[.02,1.55],[.24,1.2]),o([.12,1.1],[.34,1.55],[.25,1.18]),o([-.14,.35],[-.42,.62],[-.16,.66]),o([-.1,.7],[-.3,1.02],[-.02,.96])]).scale(i,i,i)}var Ra=i=>{let t=yo({li:i.l*.8,di:i.d*.56,y1:i.y0+(i.y1-i.y0)*.44,lo:i.l,d0:i.d,y0:i.y0,so:i.so,pit:i.pit,shiro:i.shiro??1});return Ze(t,cs({l:i.l*.8+.1,d:i.d*.58,y1:i.y1,y0:i.y0+(i.y1-i.y0)*.42,pit:i.pit,shachi:i.shachi,tsuma:.42,iro:i.iro??"W",ura:i.shiro===0?"D":"W"})),t};function as(i,t,e,n,s,r,o=.5,a=2){let l=i[t];l.push(ut(e,n,s,0,r+n/2,0,.02));for(let h of[0,1,2,3]){let d=h&1?s:e,m=(h&1?e:s)/2,c=Math.max(1,Math.round(d/o)),u=[];for(let f=0;f<=c;f++)u.push(new rn(.055,n,.05).translate(-d/2+d*f/c,r+n/2,m+.015));for(let f=0;f<=a;f++)u.push(new rn(d+.06,.08,.07).translate(0,r+n*f/a,m+.02));for(let f of u)l.push(f.rotateY(h*Math.PI/2))}}function ui(i,t,e,n,s,r,o=0,a=0,l="D"){let h=[],d=[ut(s,r,.05,0,0,.03,.005)],m=Math.round(s/.13);for(let u=0;u<=m;u++)h.push(new rn(.045,r,.06).translate(-s/2+s*u/m,0,.07));h.push(ut(s+.14,.09,.13,0,r/2,.06,.01),ut(s+.14,.09,.13,0,-r/2,.06,.01));let c=new Se().makeRotationY(o).setPosition(t,e,n);for(let u of h)i[l].push(u.applyMatrix4(c));for(let u of d)i[a?"A":"B"].push(u.applyMatrix4(c))}function sh(i,t,e,n,s=.9,r=.62){let o=i.I;for(let a=0;a<4;a++){let l=a&1?e:t,h=a&1?t:e,d=Math.max(2,Math.round(n/(r*.78)));for(let m=0;m<d;m++){let c=(m+.5)/d,u=s*Math.pow(1-c,1.5),f=l/2+u,g=h/2+u,p=n/d,_=-f;for(;_<f-.05;){let y=Math.min(f-_,A(r*.55,r*1.65));f-_-y<r*.4&&(y=f-_);let w=new As(y*A(1,1.12),p*A(.98,1.42),.5,2,.15),v=w.attributes.position,E=A(-.22,.22),M=A(-.25,.25);for(let x=0;x<v.count;x++)v.setY(x,v.getY(x)*(1+E*v.getX(x)/y*2)+M*p*v.getX(x)/y),v.setX(x,v.getX(x)*(1+M*.6*v.getY(x)/p));w.computeVertexNormals(),w.rotateZ(A(-.1,.1)).rotateX(-Math.atan(s*1.5*Math.pow(1-c,.5)/n)+A(-.05,.05)).rotateY(A(-.05,.05)).translate(_+y/2,(m+.5)*p+A(-.1,.1)*p,g-.2+A(-.05,.06)),o.push(w.rotateY(a*Math.PI/2)),_+=y}}}o.push(new rn(t+.02,n*.98,e+.02).translate(0,n*.49,0))}function Ia(i,t=1.9){let e=vn();e.W.push(ut(i,t-.35,.34,0,.35+(t-.35)/2,0,.01)),e.I.push(ut(i+.05,.42,.5,0,.2,0,.03)),Ze(e,cs({l:i/2+.08,d:.52,y1:t+.34,y0:t+.04,pit:.26,mune:.62,tsuma:.1}));for(let n=-i/2+1.4;n<i/2-1;n+=2.4)e.B.push(ut(.2,.3,.36,n,t*.62,0,.01));return e}function vo(i){let t=vn();if(i==3){sh(t,8.7,7.7,2.6,1.1,.7),as(t,"D",8.5,1.75,7.5,2.6,.5,2),t.W.push(ut(8.4,1.15,7.4,0,2.6+2.3,0,.01));for(let n of[-2.1,2.1])for(let s of[0,1])ui(t,s?-n:n,2.6+2.32,(s?-1:1)*3.72,.95,.72,s*Math.PI);for(let n of[-1,1])ui(t,n*4.22,2.6+2.32,0,.95,.72,n*Math.PI/2);Ze(t,yo({li:3.75,di:3.25,y1:2.6+3.95,lo:5.45,d0:4.95,y0:2.6+2.95,so:.34})),as(t,"D",7.4,1.35,6.4,2.6+3.75,.5,2);for(let n of[0,1])for(let s of[-1.1,1.1])ui(t,s,2.6+4.4,(n?-1:1)*3.2,1,.8,n*Math.PI);Ze(t,yo({li:2.85,di:2.35,y1:2.6+6.15,lo:4.75,d0:4.2,y0:2.6+5.05,so:.34}));{let n=cs({l:1.5,d:1.5,y1:1.35,y0:.15,pit:.26,mune:.75,tsuma:.3});Ze(t,n,0,2.6+5.2,2.85,-Math.PI/2)}as(t,"D",5.5,1.3,4.5,2.6+5.95,.5,2);for(let n of[0,1])for(let s of[-1.4,1.4])ui(t,s,2.6+6.6,(n?-1:1)*2.25,.9,.75,n*Math.PI);Ze(t,Ra({l:3.95,d:3.5,y1:2.6+9.55,y0:2.6+7.15,so:.36,shachi:.95}))}else{sh(t,6.3,5.7,2.9,1,.66),as(t,"B",6.1,2.5,5.5,2.9,.46,4),t.W.push(ut(6,.5,5.4,0,2.9+2.7,0,.01)),ui(t,1.5,2.9+1.7,2.76,.7,.7),Ze(t,yo({li:2.35,di:2.05,y1:2.9+4,lo:4.05,d0:3.75,y0:2.9+2.95,so:.3}));{let n=cs({l:1.25,d:1.35,y1:1.2,y0:.12,pit:.26,mune:.7,tsuma:.28});Ze(t,n,0,2.9+3.1,2.5,-Math.PI/2)}as(t,"B",4.6,.85,4,2.9+3.85,.46,2),t.W.push(ut(4.55,.9,3.95,0,2.9+5.1,0,.01)),ui(t,.9,2.9+5,2,.8,.6),Ze(t,Ra({l:3.4,d:3,y1:2.9+7.6,y0:2.9+5.5,so:.3,shachi:.75}))}return t}function Ua(){let i=vn(),t=i.D;for(let e of[-5,-3.3,-1.62,1.62,3.3,5])for(let n of[-1.5,1.5])t.push(ut(.44,3.3,.44,e,1.75,n,.03));for(let e of[-1,1])for(let[n,s]of[[2.45,1.3],[4.15,1.3]]){for(let r of[1.42]){t.push(ut(s,2.9,.12,e*n,1.65,r,.01));for(let o=0;o<=4;o++)t.push(ut(.05,2.9,.05,e*(n-s/2+s*o/4),1.65,r+.08,.01));for(let o of[.35,1.75,3])t.push(ut(s,.13,.08,e*n,o,r+.09,.01))}t.push(ut(s,2.9,.1,e*n,1.65,-1.42,.01))}for(let e of[-1,1])t.push(ut(.1,2.9,2.7,e*1.66,1.65,0,.01),ut(.1,2.95,2.3,e*1.5,1.68,-1.9,.01)),i.D.push(ut(.14,2.9,3,e*5.1,1.65,0,.01));t.push(ut(11,.5,.5,0,3.52,1.5,.03),ut(11,.5,.5,0,3.52,-1.5,.03),ut(10.6,.14,3.4,0,3.72,0,.01));for(let e=0;e<9;e++)t.push(ut(.16,.2,3.6,-4.8+e*1.2,3.55,0,.01));for(let e of[-1,1])for(let n of[1.74,-1.74])i.I.push(ut(.7,.22,.7,e*1.62,.08,n*.86,.05));i.I.push(ut(11.4,.2,.8,0,.02,2,.06)),Ze(i,yo({li:4.95,di:1.65,y1:4.55,lo:6.35,d0:2.95,y0:3.78,so:.28})),i.W.push(ut(9.8,1.45,3.2,0,5.15,0,.01)),ui(i,0,5.15,1.6,4.6,1.05),ui(i,0,5.15,-1.6,4.6,1.05,Math.PI),Ze(i,Ra({l:6.6,d:3.25,y1:7.95,y0:5.85,so:.34,shachi:.95}));for(let e of[-1,1]){let n=e*6.75;{let s=vn();as(s,"B",2.6,2.3,2.2,.1,.5,3),Ze(i,s,n)}i.W.push(ut(2.5,.6,2.1,n,2.7,0,.01)),Ze(i,cs({l:1.6,d:1.75,y1:4,y0:3.05,pit:.3,mune:.8}),n)}return i}function oh({w:i=7,d:t=5.4,h:e=2.7,ni:n=0,ak:s=1}={}){let r=vn();r.I.push(ut(i+.2,.4,t+.2,0,.16,0,.06)),as(r,"B",i,e-.3,t,.32,.42,2);let o=[];for(let l=-i/2+1.2;l<i/2-.6;l+=2.1)o.push(l);for(let l of[0,1])o.forEach((h,d)=>ui(r,h,1.55,(l?-1:1)*(t/2+.01),d%2?1.5:.95,d%2?1.5:.75,l*Math.PI,s&&be()<.6,"B"));for(let l of[-1,1])ui(r,l*(i/2+.01),1.7,A(-.8,.8),1,.8,l*Math.PI/2,s&&be()<.6,"B");let a=e+.05;if(n){Ze(r,yo({li:i/2-.7,di:t/2-.6,y1:a+.75,lo:i/2+.6,d0:t/2+.65,y0:a,so:.08,shiro:0})),as(r,"B",i-1.5,2,t-1.3,a+.6,.42,1);for(let l of[0,1])ui(r,0,a+1.65,(l?-1:1)*(t/2-.64),2.6,1,l*Math.PI,s&&be()<.7,"B");Ze(r,cs({l:i/2-.2,d:t/2+.05,y1:a+4.05,y0:a+2.5,iro:"B",ura:"D",tsuma:.55}))}else Ze(r,cs({l:i/2+.45,d:t/2+.6,y1:a+1.55,y0:a,iro:"B",ura:"D",tsuma:.46}));return r}function Ku(i,t=1.35){let e=vn();e.I.push(ut(i,.3,.55,0,.12,0,.08));let n=Math.round((t-.28)/.062);for(let s=0;s<n;s++){let r=-i/2+s%2*.12;for(;r<i/2-.1;){let o=A(.24,.33);e.K.push(new oe(.27,.27,o*.96,5,1,!0,Math.PI*.3,Math.PI*.4).rotateZ(Math.PI/2).rotateX(-Math.PI/2*0).scale(1,.32,1).translate(r+o/2,.3+s*.062-0,-.02+A(-.02,.02))),e.K.push(new rn(o*.96,.04,.4).translate(r+o/2,.3+s*.062,A(-.025,.025))),r+=o}}for(let s=-i/2+.7;s<i/2;s+=1.4)e.D.push(ut(.13,t,.48,s,t/2,0,.02));return Ze(e,cs({l:i/2+.05,d:.42,y1:t+.26,y0:t+.02,pit:.24,mune:.55,tsuma:.08,iro:"K",ura:"D"})),e}var j0="/nishio-rittai/s0-WMRO3RIT.webp";var J0="/nishio-rittai/s1-7RESOLOE.webp";var t1="/nishio-rittai/s2-NXAG3SOU.webp";var e1="/nishio-rittai/s3-DRRDMXPT.webp";var fi=-13,ls=-63,Qu="\u897F\u5C3E\u5E02\u6B74\u53F2\u516C\u5712\uFF08\u897F\u5C3E\u5E02\u9326\u57CE\u753A\uFF09",Qx=()=>{let i=vn();i.I.push(ut(8.6,.3,6,0,.12,0,.04)),as(i,"D",7.6,2.3,4.6,.5,.9,2);for(let t of[-2.7,-1])ui(i,t,1.7,2.32,1.5,1.7,0,1);ui(i,2.3,1.7,2.32,1.6,1.8,0,1),Ze(i,Ra({l:5,d:3.7,y1:5.1,y0:2.95,so:.12})),Ze(i,cs({l:1.6,d:1.5,y1:1.3,y0:.25,pit:.28,mune:.7}),2.3,2.6,2.6,-Math.PI/2);for(let t of[1.1,3.5])i.D.push(ut(.16,2.7,.16,t,1.4,4,.01));return i},n1={na:"\u897F\u5C3E\u57CE",hi:"\u897F\u5C3E\u5E02\u6B74\u53F2\u516C\u5712",ten:{sun:[-.66,.46,.42],k0:[.24,.36,.56],k1:[.36,.43,.54],k2:[.98,.74,.5],k3:[.6,.45,.28],kd:[.003,.0075],s0:[.5,.6,.76],s1:[.045,.17,.56],s2:[1.05,.72,.46],m0:[.78,.8,.88],m1:[1.6,1.3,1.05],sc:[1,.8,.55],si:6.4,h0:[.5,.62,.92],h1:[.26,.22,.14],hi:1,env:1,moya:[.4,.4,.42],mo:.45,suji:[1,.8,.5],ha:10135628,hg:[.022,.036],ex:.98},tsukuru(i,t){let e=(c,u)=>{let f=Math.hypot((c-1.5)/15,(u-ls+2)/12);return 1.7*Math.max(0,1-Math.pow(f,4))},n=(c,u)=>{let f=Math.max(0,Math.abs(c)-3),g=Math.min(1,f/5)*(.18+.2*Math.sin(c*.31+u*.17)+.12*Math.sin(u*.41-c*.2))+Math.max(0,Math.abs(c)-15)*.12-.02;return Math.abs(u-fi)<6&&(g*=Math.min(1,Math.max(0,Math.abs(u-fi)-3)/3)),g+(u<-44?e(c,u)*Math.min(1,Math.max(Math.max(0,Math.abs(c)-3)/3,(-54.5-u)/3>0?1:0)):0)};Un(n),os(i,{w:96,d:150,z:-42,ue:`{float q=smoothstep(.30,.52,A.a+.25*(gA.r-.5));vec3 ha=mix(vec3(.17,.105,.05),vec3(.34,.23,.12),gA.r);vec3 ku=mix(vec3(.05,.095,.02),vec3(.17,.24,.055),gA.r);vec3 e=mix(ha,ku,q);float mi=2.5+.35*(gA.r-.5)+.5*smoothstep(-2.,-9.,vW.z)*smoothstep(-24.,-17.,vW.z)+3.*smoothstep(-48.,-53.,vW.z);float gr=smoothstep(mi+.25,mi-.1,abs(vW.x))*smoothstep(-55.6,-54.6,vW.z);${_o}e=mix(e,ja*vec3(1.32,1.16,.90)+.05,gr);G+=vec3(j.y-.5,0.,j.z-.5)*gr*1.6;diffuseColor.rgb=e;}`});let s=vn();Ze(s,Ua(),0,0,fi),Ze(s,Ia(9,2),-12.3,0,fi),Ze(s,Ia(9,2),12.3,0,fi),Ze(s,vo(3),0,n(0,ls),ls),Ze(s,Ia(10,1.8),-10.6,n(-10,ls)+.4,ls-1),Ze(s,Ia(10,1.8),10.6,n(10,ls)+.4,ls-1);for(let c=-9;c<9;){let u=A(.6,1.2);s.I.push(ut(u,A(.5,.8),.6,c+u/2,.2,-55+A(-.08,.08),.12)),c+=u}for(let c of[-1,1])for(let u=12;u>-52;){let f=A(.32,.6);Math.abs(u-fi)>3.4&&s.I.push(ut(A(.22,.34),.26,f*.94,c*(2.72+(u<-49,0)),.03,u-f/2,.08)),u-=f}ai(i,s);let r=[],o=me({c:2302239,s:1,b:.5,r:.55,m:.6});for(let c of[-1,1]){let u=c*3.55,f=fi+4.4,g=[];for(let y=0;y<3;y++){let w=y*2.094+.5;g.push(new oe(.022,.022,1.55,6).rotateZ(.26).rotateY(w).translate(Math.cos(w)*.2,.72,-Math.sin(w)*.2))}g.push(ti([[.13,1.32],[.31,1.68],[.33,1.72],[.29,1.7],[.1,1.35]],10)),Ae(i,jt(g),o,u,0,f);let p=new Wt(ti([[0,1.62],[.17,1.68],[.22,1.8],[.17,1.98],[.08,2.16],[0,2.34]],14),new cn({color:0}));p.position.set(u,0,f),i.add(p);let _=[u,f,.4];_.hi=p.material,_.y=1.9,_.me=p,r.push(_)}let a=r.map(c=>{let u=new si(new $t(1,.5,.16),10,12,1.8);return u.position.set(c[0],2.3,c[1]+.2),i.add(u),u}),l=[],h=[...r.map(c=>[c[0],c[1],.4])];for(let c=0;c<22;c++)l.push([-33+c*3.1+A(-1,1),ls-13-c%2*4,A(8,12),A(3,4.4)]);for(let c of[-1,1]){for(let u=20;u>-60;u-=6.2)l.push([c*A(16,24),u+A(-2,2),A(6,10),A(2.6,3.8)]);for(let u=8;u>-48;u-=7.4)if(Math.abs(u-fi)>5){let f=c*A(6.4,9.5);l.push([f,u+A(-1.5,1.5),A(4.6,6.6),A(1.9,2.7)]),h.push([f,u,.6])}for(let u=0;u<16;u++){let f=A(7,-50);Math.abs(f-fi)>4.5&&l.push([c*A(4,6),f,A(.7,1.2),A(.7,1.1),1])}for(let u=0;u<6;u++)l.push([c*A(5.6,14),ls+A(3,9),A(1.2,2),A(1,1.7),1])}for(let c=0;c<12;c++)l.push([-26+c*4.6,A(24,30),A(8,12),A(3,4)]);hi(i,l,t?8:11);let d=[];for(let c of[-1,1])for(let u of[-24,-37,-49])u>-45&&d.push([c*A(5.6,6.6),u+c*2,A(4.6,5.8),A(.6,1.2)]);Da(i,d,t?10:14);for(let[c,u]of d)h.push([c,u,.45]);rs(i,t?13e3:26e3,{z0:22,z1:-74,ok:(c,u)=>Math.abs(c)>2.95&&Math.abs(u-fi)>2.6&&!(u<-49&&u>-55&&Math.abs(c)<6)&&!(Math.abs(c)<6&&u<ls+5.4)});let m=[];for(let c=0;c<22;c++){let u=A(10,-46);Math.abs(u-fi)>5&&m.push([(c%2?-1:1)*A(3.5,5.6),u])}return xo(i,t?1500:3e3,{K:m,mn:3.1,w:.8}),{A:h,TO:r,akari:a.map((c,u)=>({l:c,b:9,to:r[u]})),suji:0,cho:7,owari:-52,ashi:(c,u)=>Math.abs(u-fi)<2&&Math.abs(c)<1.6?.02:Tn(c,u)+.02,seigen(c){c.x=Math.max(-10,Math.min(10,c.x)),c.z=Math.max(-53.8,Math.min(14.5,c.z));let u=c.z-fi;Math.abs(u)<2.7&&Math.abs(c.x)>1.15&&(Math.abs(u)>2.2?c.z=fi+Math.sign(u)*2.7:c.x=Math.sign(c.x)*1.15)},mae:c=>c.z<-51.5&&Math.abs(c.x)<3,ugoku(c,u){for(let f of r)f.me.scale.set(1+.12*Math.sin(u*11),1+.22*Math.sin(u*9+1)+.1*Math.sin(u*23),1)},card:[[j0,"\u936E\u77F3\u9580","\u4E8C\u306E\u4E38\u306E \u8868\u9580\u3092 \u5FA9\u5143",[0,1,-5],10,c=>{let u=vn();Ze(u,Ua()),ai(c,u)},Qu,"\u540D\u53E4\u5C4B\u592A\u90CE\uFF08CC BY-SA 3.0\uFF09"],[e1,"\u65E7\u8FD1\u885B\u90B8","\u4EAC\u90FD\u304B\u3089 \u3046\u3064\u3057\u305F \u5EFA\u7269",[-1.6,1,-27],8.6,c=>{let u=vn();Ze(u,Qx()),ai(c,u)},Qu,"Evelyn-rose\uFF08CC0\uFF09"],[t1,"\u4E8C\u306E\u4E38 \u4E11\u5BC5\u6AD3","\u77F3\u57A3\u306E \u4E0A\u306E \u9ED2\u3044 \u4E8C\u5C64\u306E \u6AD3",[1.6,1,-38],9.6,c=>{let u=vn();Ze(u,vo(2),0,-1),ai(c,u)},"\u897F\u5C3E\u57CE\u8DE1\uFF08\u897F\u5C3E\u5E02\u9326\u57CE\u753A\uFF09","Evelyn-rose\uFF08CC0\uFF09"],[J0,"\u672C\u4E38 \u4E11\u5BC5\u6AD3","\u4E09\u5C64\u306E \u6AD3\u3092 \u5FA9\u5143",[0,1,-50],12.5,c=>{let u=vn();Ze(u,vo(3),0,-1),ai(c,u)},Qu,"\u540D\u53E4\u5C4B\u592A\u90CE\uFF08CC BY-SA 3.0\uFF09"]]}}};var i1="/nishio-rittai/t0-Q35TC2IU.webp";var s1="/nishio-rittai/t1-2JLJSFSY.webp";var r1="/nishio-rittai/t2-VJDWTSSP.webp";var o1="/nishio-rittai/t3-UVT5CVLJ.webp";var a1="/nishio-rittai/t4-FTF6BIMM.webp";var ju="\u7A32\u8377\u5C71\u8336\u5712\u516C\u5712\uFF08\u897F\u5C3E\u5E02\u4E0A\u753A\uFF09",u1='"Hiragino Mincho ProN","Yu Mincho",serif';function iy(i){let t=[],e=(r,o)=>{let a=(r-.5)*2.5,l=1+.05*Math.sin(o*9);return[Math.sin(a)*.72*l,Math.max(0,.18+Math.cos(a)*.62)*l,o*.5]};t.push(Vn((r,o)=>e(1-r,o),7,3,1));let n=t[0].attributes.position,s=[];for(let r=0;r<i;r++){let o=be(),a=A(-1,1),l=e(o,a),h=(o-.5)*2.5,d=new I(Math.sin(h),Math.cos(h)+.25,A(-.3,.3)).normalize(),m=new Ve(.34,.34).rotateZ(be()*6.3);m.lookAt(new I(d.x+A(-.8,.8),d.y+A(-.5,.8),d.z+A(-.8,.8))),m.translate(l[0]+d.x*.03,l[1]+d.y*.03,l[2]);let c=m.attributes.normal;for(let u=0;u<4;u++)c.setXYZ(u,d.x,d.y,d.z);s.push(m)}return[t[0],jt(s)]}function Ju(i,t,e){let[n,s]=iy(e),r=[];for(let[f,g,p]of t)for(let _=g-.5;_>p;_--)r.push([f,_]);let o=$e(256,256,f=>{for(let g=0;g<150;g++){let p=A(16,240),_=A(16,240),y=be()<.45;f.save(),f.translate(p,_),f.rotate(be()*6.3),f.scale(.62,.72),f.fillStyle=y?`hsl(${A(76,92)},${A(50,66)}%,${A(46,64)}%)`:`hsl(${A(90,118)},${A(34,50)}%,${A(20,38)}%)`,f.beginPath(),f.moveTo(-26,0),f.quadraticCurveTo(-4,-15,26,0),f.quadraticCurveTo(-4,15,-26,0),f.fill(),f.strokeStyle="#ffffff30",f.lineWidth=1.5,f.beginPath(),f.moveTo(-24,0),f.lineTo(22,0),f.stroke(),f.restore()}}),a=new Je(n,me({c:3495196,s:1.6,b:2,ao:.35,side:ye}),r.length),l=new Je(s,Ds(o,16777215,".006"),r.length),h=new Se,d=new je,m=new I(0,1,0),c=new $t,u=[];for(let[f,g,p]of t)for(let[_,y]of[[g,1],[p,-1]])u.push(new En(1,14,8,0,6.3,0,1.6).scale(.74,.8,.42).translate(f,Tn(f,_)-.02,_-y*.02));{let f=new Wt(jt(u),a.material);f.castShadow=f.receiveShadow=!0,i.add(f)}r.forEach(([f,g],p)=>{let _=A(.94,1.08);h.compose(new I(f+A(-.03,.03),Tn(f,g)-.03,g),d.setFromAxisAngle(m,be()<.5?0:Math.PI),new I(_,_,1.03)),a.setMatrixAt(p,h),l.setMatrixAt(p,h),l.setColorAt(p,c.setHSL(A(.2,.27),A(.35,.5),A(.46,.62)))});for(let f of[a,l])f.castShadow=f===a,f.receiveShadow=!0,f.frustumCulled=!1,i.add(f)}var f1=(i,t,e,n,s)=>{let r=new Kt({color:t,alphaMap:$e(256,Math.round(256*n/e),(o,a,l)=>{o.fillStyle="#fff",o.textAlign="center",o.textBaseline="middle";let h=i.length;o.font=`700 ${Math.min(a*.86,l/h*.9)}px ${u1}`,[...i].forEach((d,m)=>o.fillText(d,a/2,l*(m+.5)/h))}),transparent:!0,roughness:1,polygonOffset:!0,polygonOffsetFactor:-3});return new Wt(new Ve(e,n),r)};function c1(i,t,e,n=1){let s=new Ue,r=vn();sh(r,3.3,3.3,1.7,.55,.75);let o=[];[[2.3,.36],[1.95,.34],[1.6,.34],[1.3,.32]].reduce((c,[u,f])=>(o.push(ut(u,f,u,0,c+f/2,0,.03)),c+f),1.68);let l=(c=>ti(c.map(([u,f])=>[u*1.414,f]),4).rotateY(Math.PI/4).toNonIndexed())([[.56,3],[.5,3.12],[.34,3.5],[.33,3.7],[.44,4.02],[.5,4.1],[0,4.1]]);l.computeVertexNormals(),o.push(l,ut(1.12,.3,1.12,0,4.26,0,.03));for(let c of[-1,1])for(let u of[-1,1])o.push(ut(.14,.66,.14,c*.36,4.74,u*.36,.01));o.push(ut(.92,.12,.92,0,5.1,0,.02));let h=Vn((c,u)=>{let f=.3+c*.75;return[f*u,5.72-.5*Math.pow(c,.7)+.2*Math.pow(Math.abs(u),4)*c*c,f]},6,10);for(let c=0;c<4;c++)o.push(h.clone().rotateY(c*Math.PI/2),Vn((u,f)=>{let g=.3+u*.74;return[g*f,5.24+.2*Math.pow(Math.abs(f),4)*u*u-.02,g]},4,10,1).rotateY(c*Math.PI/2),Vn((u,f)=>[1.05*f,5.22+.2*Math.pow(Math.abs(f),4)-u*.12+.02,1.045],1,10).rotateY(c*Math.PI/2));o.push(ti([[.32,5.7],[.4,5.82],[.3,5.9],[.24,5.95],[.36,6.1],[.36,6.24],[.24,6.42],[0,6.54]],20)),ai(s,r),Ae(s,jt(o),Gi());let d=f1("\u5E38\u591C\u71C8",1775378,.42,.92);d.position.set(0,3.56,.42),s.add(d);let m=new Wt(new rn(.5,.5,.5),new cn({color:new $t(.12,.07,.04)}));return m.position.y=4.74,s.add(m),s.scale.setScalar(n),s.position.set(t,0,e),i.add(s),Object.assign([t,e,2.5*n],{hi:m.material,y:4.74*n})}function l1(i,t,e){let n=[],s=[],r=[];for(let h=0;h<6;h++){let d=h/6*6.283+.52;s.push(new oe(.09,.1,2.5,12).translate(Math.cos(d)*2.1,1.3,Math.sin(d)*2.1));let m=new I(Math.cos(d)*3,2.52,Math.sin(d)*3),c=new I(0,3.95,0);r.push(new hn(new er(c,m),2,.085,6));let u=new I(Math.cos(d+1.047)*3,2.52,Math.sin(d+1.047)*3);s.push(new hn(new er(m,u),1,.1,5))}n.push(new Di(3.05,1.45,6,14,!0).rotateY(-.52+Math.PI/2+Math.PI/6*0).translate(0,3.23,0));for(let h=1;h<13;h++){let d=h/13;n.push(new oe(3.05*d+0,3.05*d+.035,.05,6,1,!0).rotateY(-.52+Math.PI/2).translate(0,3.955-1.45*d,0))}let a=Tn?Tn(t,e):0,l=(h,d)=>Ae(i,jt(h),d,t,a,e);l(n,me({c:8145462,s:1.6,b:1.6,lo:.5,hi:1.4,side:ye})),l(r,me({c:12032640,s:1,b:.5})),l(s,me({c:9926506,s:1,b:.4,r:.6})),l([new oe(2.5,2.55,.16,6).rotateY(Math.PI/6).translate(0,.05,0)],me({c:10129544,s:.7,b:1})),l([new oe(.62,.62,.12,24).translate(0,.78,0),new oe(.24,.3,.7,16).translate(0,.4,0),...[0,1,2,3].map(h=>ut(.95,.4,.36,Math.cos(h*1.571)*1.15,.3,Math.sin(h*1.571)*1.15,.05))],me({c:7031092,s:1,b:1}))}function h1(i,t,e,n=0){let s=new yn;s.moveTo(-.5,0),s.lineTo(-.47,2.1),s.quadraticCurveTo(-.42,2.72,0,2.8),s.quadraticCurveTo(.4,2.74,.46,2.1),s.lineTo(.5,0);let r=new Ue;Ae(r,new Hn(s,{depth:.3,bevelEnabled:!0,bevelSize:.05,bevelThickness:.05,bevelSegments:3,curveSegments:12}).translate(0,0,-.15),Gi()),Ae(r,jt([ut(1.5,.34,.95,0,.05,0,.13)]),me({c:7235421,s:.9,b:2,moss:.6}));let o=f1("\u91D1\u77F3\u795E\u793E\u8336\u5712",1841172,.44,2);o.position.set(0,1.42,.206),r.add(o),r.position.set(t,n,e),i.add(r)}function ah(i,t,e,n,s,r={}){let o=[],a=r.h??2.45,l=r.d??4,h=r.y??((p,_)=>Tn(p,_)),d=[],m=[];for(let p=t;p<=e+.01;p+=l)d.push(p);for(let p=n;p>=s-.01;p-=l)m.push(p);for(let p of d)for(let _ of m)o.push(new oe(.034,.034,a,7).translate(p,a/2,_));for(let p of d)o.push(new oe(.022,.022,n-s,6).rotateX(Math.PI/2).translate(p,a,(n+s)/2));for(let p of m)o.push(new oe(.022,.022,e-t,6).rotateZ(Math.PI/2).translate((t+e)/2,a+.03,p));Ae(i,jt(o),new Kt({color:11844288,metalness:.7,roughness:.42}));let c=$e(128,128,(p,_)=>{p.fillStyle="#e6e6e6",p.fillRect(0,0,_,_),p.fillStyle="#a8a8a8";for(let y=0;y<_;y+=4)p.fillRect(y,0,1,_),p.fillRect(0,y,_,1)});c.wrapS=c.wrapT=Ki;let u=new Kt({color:1184790,roughness:.9,side:ye,transparent:!0,alphaMap:c,opacity:1}),f=[],g=[];for(let p=0;p<m.length-1;p++){let _=(r.maki??(()=>!1))(p),y=m[p],w=m[p+1];if(_)for(let v=0;v<1;v++){let E=[];for(let M=0;M<=16;M++)E.push(new I(t+(e-t)*M/16,a-.06-.1*Math.abs(Math.sin(M*Math.PI/4)),y));g.push(new hn(new ln(E),40,.13,7))}else f.push(Vn((v,E)=>[t+(e-t)*(E+1)/2,a-.02-.13*Math.sin(v*Math.PI)*(1+.4*Math.sin(E*9)),y+(w-y)*(0+v*.9)],6,28))}if(f.length){let p=jt(f),_=p.attributes.uv,y=p.attributes.position;for(let v=0;v<y.count;v++)_.setXY(v,y.getX(v)*2,y.getZ(v)*2);let w=new Wt(p,u);w.castShadow=!0,i.add(w)}g.length&&Ae(i,jt(g),me({c:1382170,s:2,b:1.4}))}function sy(i,t,e,n=0,s=1){let r=new Ue,o=new Ue,a=new Kt({color:13028560,metalness:.5,roughness:.4}),l=new Wt(new oe(.07,.09,6,12).translate(0,3,0),a),h=new Wt(new oe(.19,.22,.6,16).rotateX(Math.PI/2).translate(0,6.05,.1),a);l.castShadow=!0;for(let d=0;d<3;d++){let m=new yn;m.moveTo(-.05,.1),m.quadraticCurveTo(-.22,.55,-.1,.95),m.quadraticCurveTo(.02,1.05,.12,.9),m.quadraticCurveTo(.12,.4,.05,.1);let c=new Wt(new Hn(m,{depth:.015,bevelEnabled:!1}).rotateY(.35).rotateZ(d*2.094),a);c.castShadow=!0,o.add(c)}return o.position.set(0,6.05,.45),r.add(l,h,o),r.position.set(t,n,e),r.rotation.y=.4,r.scale.setScalar(s),i.add(r),o}var d1={na:"\u7A32\u8377\u5C71\u8336\u5712",hi:"\u897F\u5C3E\u5E02\u4E0A\u753A",ten:{sun:[-.34,.36,-.8],k0:[.2,.34,.44],k1:[.36,.46,.46],k2:[1.05,.8,.46],k3:[.8,.6,.3],kd:[.003,.012],s0:[.5,.62,.66],s1:[.05,.21,.52],s2:[1.05,.78,.46],m0:[.72,.76,.84],m1:[1.8,1.35,.9],sc:[1,.8,.48],si:5.8,h0:[.52,.66,.8],h1:[.22,.24,.1],hi:1,env:.95,moya:[.42,.46,.4],mo:.5,suji:[.42,.33,.17],ha:10336330,hg:[.03,.07],ex:1},tsukuru(i,t){Un((c,u)=>Math.max(0,Math.abs(c)-26)*.05*(1+.3*Math.sin(u*.1))-.02+(u<-54?.02*Math.sin(c)*0:0)),os(i,{w:150,d:170,z:-40,nw:80,nd:90,ue:`{vec3 tu=mix(vec3(.12,.07,.035),vec3(.30,.19,.105),gA.r);vec3 ku=mix(vec3(.05,.085,.02),vec3(.17,.22,.06),gA.r);float ko=smoothstep(-54.,-56.,vW.z);float q=smoothstep(.40,.62,A.a+.25*(gA.r-.5));float w=abs(vW.x);float fu=smoothstep(1.3,1.55,w+.3*(gA.r-.5))*smoothstep(2.1,1.8,w);vec3 e=mix(tu,ku,max(q*mix(.35,1.,ko),fu*.9));float gr=smoothstep(1.62,1.35,w+.25*(gA.r-.5))*(1.-ko);float pz=ko*smoothstep(4.6,4.4,length(vec2(vW.x*.8,vW.z+62.)))+smoothstep(1.7,1.55,w)*ko*smoothstep(-66.,-65.,vW.z);${_o}e=mix(e,mix(tu*1.35,ja*vec3(1.2,1.05,.86)+.03,.55),max(gr,min(1.,pz)));G+=vec3(j.y-.5,0.,j.z-.5)*max(gr,min(1.,pz))*1.3;diffuseColor.rgb=e;}`});let n=[],s=t?7:9;for(let c=0;c<s;c++)for(let u of[-1,1])n.push([u*(2.72+c*1.78),c<4?26:20,-51]);Ju(i,n,t?30:50),ah(i,-18,-2,10,-50,{maki:c=>!(c>5&&c<11)}),ah(i,2,18,10,-50,{maki:c=>!(c>5&&c<11)}),ah(i,-2,2,-14,-34,{maki:c=>c%3===2});let r=[[-9.2,-6],[8.8,-22],[-11,-42]].map(([c,u])=>sy(i,c,u)),o=[c1(i,-3.6,-68)];l1(i,5.2,-65),h1(i,3.1,-56.5);let a=[[...o[0]],[3.1,-56.5,.75]];for(let c=0;c<6;c++){let u=c/6*6.283+.52;a.push([5.2+Math.cos(u)*2.1,-65+Math.sin(u)*2.1,.12])}a.push([5.2,-65,1]);let l=new si(new $t(1,.5,.16),20,16,1.7);l.position.set(-3.6,4.8,-66.6),i.add(l);let h=[],d=$e(128,512,(c,u,f)=>{c.fillStyle="#1f8a3c",c.fillRect(0,0,u,f),c.fillStyle="#8fcf5a",c.fillRect(0,f-60,u,60),c.fillStyle="#fff",c.textAlign="center",c.textBaseline="middle",c.font=`800 74px ${u1}`,[..."\u897F\u5C3E\u306E\u62B9\u8336"].forEach((g,p)=>c.fillText(g,u/2,54+p*84))});for(let[c,u]of[[-2.6,-54.5],[2.5,-54.2],[-7,-60],[-7.4,-63.4],[8.9,-61]]){let f=new Ve(.55,2.1,8,8),g=new Wt(f,new Kt({map:d,side:ye,roughness:.8,emissive:16777215,emissiveMap:d,emissiveIntensity:.12}));g.position.set(c+.3,1.62,u),g.castShadow=!0,i.add(g),h.push([g,f.attributes.position.array.slice(),c]),Ae(i,new oe(.018,.018,2.8,6).translate(0,1.4,0),new Kt({color:15263968}),c,0,u),a.push([c,u,.1])}let m=[];for(let[c,u,f,g]of[[-8.5,-70,8,3.2],[9.8,-69.5,9,3.6],[1.2,-75,8.5,3.4],[-14,-66,7,3],[14.5,-64,7,3],[-5,-78,9,3.6],[7,-79,9,3.6]])m.push([c,u,f,g]),a.push([c,u,.6]);for(let c=0;c<13;c++)m.push([c%2?A(-13,-6):A(3.8,13),A(-57,-59.5),A(.7,1),A(.7,1),1]);for(let c=0;c<26;c++)m.push([-60+c*4.8,-84-A(0,8),A(4,8),A(2.4,3.6)]);for(let c=0;c<14;c++)m.push([-36+c*5.4,A(34,40),A(5,8),A(2.6,3.4)]);for(let c of[-1,1])for(let u=24;u>-80;u-=9)m.push([c*A(29,36),u,A(4,8),A(2.4,3.4)]);hi(i,m,t?8:11),rs(i,t?9e3:18e3,{z0:20,z1:-78,ok:(c,u)=>u>-52?Math.abs(c)<2.2:Math.abs(c)>1.8&&Math.hypot(c*.8,u+62)>4.7&&Math.hypot(c+3.6,u+68)>2.6});for(let[c,u,f]of[[120,9,2],[150,15,5]]){let g=[],p=[];for(let w=0;w<=90;w++){let v=w/90*6.283,E=u*(.45+.3*Math.sin(v*5+f)+.2*Math.sin(v*11+f*2)+.1*Math.sin(v*23));if(g.push(Math.sin(v)*c,-3,Math.cos(v)*c-30,Math.sin(v)*c,Math.max(.5,E),Math.cos(v)*c-30),w<90){let M=w*2;p.push(M,M+1,M+2,M+1,M+3,M+2)}}let y=new Wt(rh(g,p),new Kt({color:2901040,side:ye,roughness:1}));i.add(y)}return{A:a,TO:o,akari:[{l,b:16,to:o[0]}],suji:1,cho:7,owari:-62,ashi:()=>.02,seigen(c){let u=c.z>-52?1.55:9;c.x=Math.max(-u,Math.min(u,c.x)),c.z=Math.max(-72,Math.min(14.5,c.z))},mae:c=>c.z<-60&&Math.hypot(c.x+3.6,c.z+68)<4.6,ugoku(c,u){for(let f of r)f.rotation.z-=c*2.2;for(let[f,g,p]of h){let _=f.geometry.attributes.position;for(let y=0;y<_.count;y++){let w=g[y*3]+.275;_.setZ(y,Math.sin(u*3+w*6+g[y*3+1]*1.4+p)*.13*w)}_.needsUpdate=!0,f.geometry.computeVertexNormals()}},card:[[i1,"\u8336\u306E \u3046\u306D","\u307E\u308B\u304F \u305D\u308D\u3048\u3066 \u304B\u308B",[0,1,-6],5.4,c=>{let u=Tn;Un(()=>0),Ju(c,[[-1.9,2.5,-2.5],[0,2.5,-2.5],[1.9,2.5,-2.5]],40),Un(u)},"\u897F\u5C3E\u306E\u8336\u7551\uFF08\u897F\u5C3E\u5E02\uFF09","At by At\uFF08CC BY-SA 3.0\uFF09"],[s1,"\u8986\u3044\u306E \u8336\u5712","\u9ED2\u3044 \u5E03\u3067 \u65E5\u3092 \u3055\u3048\u304E\u308B",[0,1,-24],6.4,c=>{let u=Tn;Un(()=>0),Ju(c,[[-1.8,3,-3],[0,3,-3],[1.8,3,-3]],30),ah(c,-2.8,2.8,3,-3,{d:2.8,h:2.3,maki:f=>f==0}),Un(u)},"\u4E0B\u753A\u306E\u8336\u5712\uFF08\u897F\u5C3E\u5E02\uFF09","Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"],[a1,"\u91D1\u77F3\u795E\u793E\u8336\u5712\u306E \u77F3","\u8336\u5712\u306E \u4E2D\u306B \u7ACB\u3064 \u77F3",[1.5,1,-54.8],3.3,c=>{h1(c,0,0)},ju,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"],[o1,"\u6771\u5C4B","\u8336\u7551\u3092 \u898B\u308F\u305F\u3057\u3066 \u4F11\u3081\u308B",[2,1,-61.5],5.8,c=>{let u=Tn;Un(()=>0),l1(c,0,0),Un(u)},ju,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"],[r1,"\u5E38\u591C\u71C8","\u77F3\u3092 \u3064\u3093\u3060 \u53F0\u306B \u7ACB\u3064",[-2.4,1,-63.6],6.4,c=>{c1(c,0,0).hi.color.setRGB(1.25,.66,.24)},ju,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"]]}}};var p1="/nishio-rittai/u0-BPE2OUYS.webp";var m1="/nishio-rittai/u1-Z76AOS3T.webp";var g1="/nishio-rittai/u2-AQP3ZXB5.webp";var _1="/nishio-rittai/u3-NBYCT44Y.webp";var x1="/nishio-rittai/u4-KU77KSXR.webp";var ch="\u4F50\u4E45\u5CF6\uFF08\u897F\u5C3E\u5E02\u4E00\u8272\u753A\uFF09",ei=-52,tf=(i,t,e,n,s,r=-.62)=>{let o=new Kt({color:269352,roughness:.34,metalness:0,envMapIntensity:1.15});o.onBeforeCompile=l=>{l.uniforms.uN=Ge.noi,l.uniforms.uT=Ge.t,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;uniform sampler2D uN;uniform float uT;`).replace("#include <normal_fragment_maps>","{float L=distance(vQ,cameraPosition);vec2 a=(texture2D(uN,vQ.xz*vec2(.05,.09)+uT*vec2(.006,.011)).gb-.5)+(texture2D(uN,vQ.xz*vec2(.13,.21)-uT*vec2(.013,.008)).gb-.5)*.8+(texture2D(uN,vQ.xz*.5+uT*.03).gb-.5)*.5*smoothstep(40.,5.,L);normal=normalize((viewMatrix*vec4(normalize(vec3(a.x*1.1,1.,a.y*1.1)),0.)).xyz);}").replace("#include <opaque_fragment>",`outgoingLight=min(outgoingLight,vec3(1.05,.62,.36));
#include <opaque_fragment>`)};let a=new Wt(new Ve(t,e).rotateX(-Math.PI/2),o);return a.position.set(n,r,s),a.receiveShadow=!0,i.add(a),a};function mr(i,t,e,n,s=1,r=0,o=1){let a=new Ue,l=2.6,h=(_,y)=>{let w=y,v=.78*Math.pow(Math.max(0,1-Math.pow(Math.max(0,w),3.2)),.6)*(w<-.8?.92:1),E=_*Math.PI-Math.PI/2,M=Math.sin(E);return[M*v*(.82+.18*Math.abs(M)),-.36*Math.pow(Math.cos(E),.7)+.42*Math.abs(M)+.32*Math.pow(Math.max(0,w),2)-0,-w*l]},d=new Kt({color:s?3112900:15330278,roughness:.4,side:ye}),m=new Kt({color:15659242,roughness:.5}),c=new Wt(Vn(h,12,26),d),u=[],f=[];for(let _ of[0,1]){let y=[];for(let w=0;w<=20;w++){let v=h(_,-1+w/10);y.push(new I(...v))}u.push(new hn(new ln(y),30,.05,6))}let g=new Wt(jt([...u,ut(1.42,.5,.07,0,.12,l-.02,.02)]),m),p=new Wt(jt([Vn((_,y)=>{let w=h(0,y*.96),v=h(1,y*.96);return[w[0]*.9+(v[0]-w[0])*.9*_,w[1]-.2,w[2]]},2,14,1),ut(1.2,.05,.26,0,.2,-.4,.01),ut(1.2,.05,.26,0,.2,1,.01)]),new Kt({color:12170148,roughness:.8,side:ye}));for(let _ of[c,g,p])_.castShadow=_.receiveShadow=!0;if(a.add(c,g,p),r){let _=new Wt(jt([ut(1,.85,1.2,0,.65,.5,.06),ut(1.12,.07,1.4,0,1.1,.5,.03),new oe(.02,.03,1.5,6).translate(0,1.8,.5)]),m),y=new Wt(ut(1.02,.3,1,0,.82,.45,.01),new Kt({color:1582128,roughness:.15}));_.castShadow=!0,a.add(_,y)}return a.position.set(t,-.52,e),a.rotation.y=n,a.scale.setScalar(o),i.add(a),a}function hy(i,t){let e=me({c:9209984,s:.8,b:.6}),n=[],s=[],r=7.2;for(let[o,a]of t)n.push(new oe(.11,.16,r+.3,12).translate(o,r/2,a),ut(1.5,.08,.08,o,r-.5,a,.01),ut(1.1,.08,.08,o,r-1.1,a,.01),new oe(.2,.2,.6,12).translate(o+.32,r-1.9,a));for(let o=0;o<t.length-1;o++)for(let[a,l]of[[-.65,-.42],[0,-.42],[.65,-.42],[-.5,-1.02],[.5,-1.02]]){let h=t[o],d=t[o+1],m=[];for(let c=0;c<=8;c++){let u=c/8;m.push(new I(h[0]+(d[0]-h[0])*u+a,r+l-Math.sin(u*Math.PI)*.45,h[1]+(d[1]-h[1])*u))}s.push(new hn(new ln(m),10,.012,4))}Ae(i,jt(n),e),Ae(i,jt(s),new Kt({color:1381914}))}function y1(i,t,e,n=0){let s=new Ue,r=new Kt({color:12854044,roughness:.38,emissive:2360322});Ae(s,jt([ut(.4,.56,.32,0,1.22,0,.06),ut(.46,.07,.38,0,1.52,0,.03),new oe(.05,.05,1,10).translate(0,.5,0)]),r),Ae(s,jt([ut(.28,.035,.02,0,1.36,.165,.005)]),new Kt({color:1574918})),Ae(s,jt([ut(.26,.16,.012,0,1.14,.166,.004)]),new Kt({color:15986660})),s.position.set(t,0,e),s.rotation.y=n,i.add(s)}var v1=(i,t,e,n,s=1)=>{let r=ut(.42,2.6,.42,0,.35,0,.06),o=r.attributes.position;for(let l=0;l<o.count;l++)o.setX(l,o.getX(l)*(1-.1*o.getY(l))+(o.getY(l)>1.5?o.getX(l)*0:0));r.rotateZ(.12),Ae(i,r,me({c:11049606,s:.9,b:2.2,moss:.5,lo:.4,hi:1.4}),t,n,e).scale.setScalar(s)},M1={na:"\u4F50\u4E45\u5CF6",hi:"\u9ED2\u3044 \u677F\u306E \u5BB6\u306E \u96C6\u843D",ten:{sun:[.1,.2,-.97],k0:[.1,.13,.27],k1:[.25,.17,.28],k2:[.86,.36,.17],k3:[.55,.28,.1],kd:[.0036,.0065],s0:[.42,.24,.36],s1:[.035,.09,.31],s2:[1.12,.42,.15],m0:[.34,.24,.42],m1:[1.9,.7,.3],sc:[1,.56,.26],si:6.6,h0:[.44,.5,.86],h1:[.24,.17,.12],hi:1.25,env:1.1,moya:[.34,.24,.28],mo:.5,suji:[1,.6,.3],ha:9075274,hg:[.03,.06],ex:.86},tsukuru(i,t){let e=(f,g)=>g<ei+.6?-3:Math.min(1,Math.max(0,Math.abs(f)-9)/8)*(2.2+1.2*Math.sin(g*.12+f*.1))*Math.min(1,Math.max(0,(g-ei-9)/8))-.02;Un(e),os(i,{w:90,d:92,z:-5.2,nw:140,nd:180,ue:"{vec3 tu=mix(vec3(.12,.075,.04),vec3(.30,.21,.12),gA.r);vec3 ku=mix(vec3(.04,.07,.018),vec3(.15,.19,.05),gA.r);vec3 e=mix(tu,ku,smoothstep(.34,.58,A.a+.25*(gA.r-.5)));float w=abs(vW.x+.35*sin(vW.z*.11));float ha=smoothstep(-40.5,-41.5,vW.z);float mi=max(smoothstep(2.1,2.05,w),ha);vec3 co=mix(vec3(.21,.195,.175),vec3(.40,.375,.335),h)*mix(.8,1.1,A.a);co*=1.-.55*smoothstep(.02,.0,abs(fract(vW.z/4.2)-.5)*4.2)*(1.-ha);float mz=smoothstep(1.62,1.65,w)*(1.-ha)*mi;co=mix(co,vec3(.36,.34,.31)*mix(.8,1.15,gA.r),mz);co*=1.-.6*mz*smoothstep(.03,.0,abs(fract(vW.z/.6)-.5)*.6);e=mix(e,co,mi);G=mix(G,G*.45,mi);diffuseColor.rgb=e;}"}),tf(i,260,240,0,ei-119);let n=vn(),s=[],r=[],o=f=>-.35*Math.sin(f*.11),a=[[-1,8,7.4,5.4,1,1],[1,6.5,6.4,5,0,1],[-1,-1.8,6,5,0,0],[1,-3.2,7.6,5.6,1,1],[-1,-10.6,7.4,5.4,1,1],[1,-19,7,5.4,1,0],[-1,-19.4,6.2,5,0,1],[-1,-28,8,5.6,1,1],[1,-28.6,6.6,5.2,0,1],[1,-36.6,6.6,5.2,1,0],[-1,-37,6,4.8,0,0],[-1,18,7,5.4,0,1],[1,17,7,5.4,1,1],[0,26,9,6,1,0]];for(let[f,g,p,_,y,w]of a){let v=w?_:p,E=f*(2.55+v/2+A(0,.35))+o(g);Ze(n,oh({w:p,d:_,ni:y}),E,Math.max(0,e(E,g)*.6),g,w?Math.PI/2:0),r.push([E,g,v/2+.45,(w?p:_)/2+.45])}Ze(n,Ku(5.6),2.75+o(-11.4),0,-11.4,Math.PI/2),r.push([2.75,-11.4,.35,2.9]);for(let f of[-1,1]){for(let g=0;g<5;g++){let p=f*(15+g*7.4),_=-60-g*5.5;Ze(n,oh({w:7,d:5.2,ni:g%2}),p,.05,_,f*.35)}n.I.push(ut(44,2.4,.9,f*31,-1.05,-66,.1).rotateY(0))}for(let f=-10.5;f<10.5;){let g=A(.8,1.5);n.I.push(ut(g*.98,1.5,.7,f+g/2,-.72,ei+.35,.07)),f+=g}for(let f of[-1,1])for(let g=ei;g>-70;){let p=A(.8,1.5);n.I.push(ut(.7,1.5,p*.98,f*10.6,-.72,g-p/2,.07)),g-=p}ai(i,n);for(let f of[-1,1]){let g=new Wt(new Ve(60,46).rotateX(-Math.PI/2),me({c:9077364,s:.4,b:1.2,tint:".7,.85,.6"}));g.position.set(f*40.6,-.02,-73),g.receiveShadow=!0,i.add(g)}let l=[];for(let f=-8;f<=8;f+=4)l.push(new oe(.13,.16,.42,12).translate(f,.2,ei+1.1),new oe(.2,.2,.08,12).translate(f,.42,ei+1.1)),s.push([f,ei+1.1,.2]);Ae(i,jt(l),me({c:3025963,s:1,b:.8,r:.6}));let h=[mr(i,-4.6,ei-2.4,1.5,1),mr(i,3.6,ei-3,-1.45,1,0),mr(i,-1.2,ei-7.5,1.2,0,1,1.25),mr(i,7.4,ei-8,.3,1),mr(i,-8.2,ei-10,.2,0)];v1(i,1.7,ei-5.4,-.8),hy(i,[[2.35,14],[-2.35,-6.3],[2.3,-24],[-2.4,-42.2]]);for(let f of[[2.35,14],[-2.35,-6.3],[2.3,-24],[-2.4,-42.2]])s.push([...f,.2]);y1(i,-2.35+o(-15),-15.3,Math.PI/2),s.push([-2.35,-15.3,.3]);for(let[f,g,p,_]of[[-60,-190,46,9],[48,-215,60,12]]){let y=new En(1,40,16,0,6.3,0,1.57).scale(p,_,14),w=y.attributes.position;for(let E=0;E<w.count;E++)w.setY(E,w.getY(E)*(1+.2*Math.sin(w.getX(E)*.3)));let v=new Wt(y,new Kt({color:1911846,roughness:1}));v.position.set(f,-1,g),i.add(v)}let d=[];for(let f of[-1,1]){for(let g=30;g>-40;g-=4.6)d.push([f*A(12.5,19),g+A(-1.5,1.5),A(5,8.5),A(2.2,3.4)]);for(let g=0;g<9;g++)d.push([f*A(20,50),-86-A(0,8),A(5,8),A(2.6,3.8)]);for(let g of[2.4,-7,-15,-24,-33])d.push([f*A(3.4,4.4),g+f*.8,A(.8,1.6),A(.6,.9),1])}d.push([5.6,-11.6,3.4,1.5],[6.8,-13.4,4,1.8]);for(let f=0;f<8;f++)d.push([-26+f*7,33,A(7,10),A(3,4)]);let m=(f,g,p=0)=>r.some(_=>Math.abs(f-_[0])<_[2]-p&&Math.abs(g-_[1])<_[3]-p);hi(i,d.filter(f=>!m(f[0],f[1],.4)),t?8:11),rs(i,t?7e3:14e3,{z0:24,z1:-41,s:.55,ok:(f,g)=>Math.abs(f-o(g))>2.2&&!m(f,g,.3)});let c=[];for(let f=0;f<26;f++){let g=A(12,-39),p=(f%2?-1:1)*A(2.45,2.8)+o(g);c.push([p,g])}xo(i,t?1300:2600,{K:c,mn:2.2,w:.22,s:.68});let u=[[-1.6,-10.6],[1.6,-19],[-1.6,-28],[1.6,-3.4]].map(([f,g])=>{let p=new si(new $t(1,.55,.2),6,7,1.7);return p.position.set(f,1.7,g),i.add(p),p});return{A:s,akari:u.map(f=>({l:f,b:4.5})),suji:0,cho:0,owari:-49,ashi:()=>.02,seigen(f){if(f.z=Math.max(ei+.95,Math.min(14.5,f.z)),f.z<-41)f.x=Math.max(-9.6,Math.min(9.6,f.x));else{let g=o(f.z),p=f.z<-40?3:1.95;f.x=Math.max(g-p,Math.min(g+p,f.x))}},haba:f=>f>-41?[o(f)-2.05,o(f)+2.05]:null,mae:f=>f.z<ei+2.2,ugoku(f,g){h.forEach((p,_)=>{p.position.y=-.52+Math.sin(g*1.1+_*1.7)*.05,p.rotation.z=Math.sin(g*.9+_)*.035,p.rotation.x=Math.sin(g*.7+_*2)*.02})},card:[[p1,"\u9ED2\u3044 \u677F\u306E \u5BB6","\u6F6E\u98A8\u3088\u3051\u306B \u9ED2\u304F \u306C\u3063\u305F",[0,1,-5.5],8.6,f=>{let g=vn();Ze(g,oh({w:7.4,d:5.4,ni:1})),ai(f,g)},ch,"gundam2345\uFF08CC BY 3.0\uFF09"],[g1,"\u8D64\u3044 \u30DD\u30B9\u30C8","\u9ED2\u3044 \u304B\u3079\u306E \u524D\u306B \u7ACB\u3064",[-1,1,-15.6],3,f=>{let g=vn();Ze(g,Ku(2.7,1.25),0,0,-.55),ai(f,g),y1(f,0,.2)},ch,"gundam2345\uFF08CC BY 3.0\uFF09"],[m1,"\u5CF6\u306E \u6E2F","\u5165\u308A\u6C5F\u306B \u6F01\u306E \u821F\u304C \u306A\u3089\u3076",[.3,1,-44],6.6,f=>{tf(f,5.6,6.6,0,0,.1);let g=mr(f,-1.1,.2,.3,1,1),p=mr(f,1.3,-.6,-.2,1);g.position.y=p.position.y=.22},ch,"gundam2345\uFF08CC BY 3.0\uFF09"],[_1,"\u8239\u3064\u306A\u304E\u306E \u77F3\u67F1","\u6C5F\u6238\u6642\u4EE3\u306B \u8239\u3092 \u3068\u3081\u305F \u77F3",[3.8,1,-49.4],3,f=>{tf(f,2.7,3,0,0,.1),v1(f,0,0,.35)},ch,"gundam2345\uFF08CC BY 3.0\uFF09"],[x1,"\u5F01\u8CA1\u5929\u306E \u9CE5\u5C45","\u7B52\u5CF6\u306E \u5F01\u8CA1\u5929\u306B \u7ACB\u3064",[-5,1,-47.5],6,f=>{ss(f,0),Ae(f,new hn(new ln([-1.9,-1,0,1,1.9].map(g=>new I(g,3.35-.45*(1-g*g/3.6),.34))),24,.09,8),new Kt({color:13214554,roughness:.9}))},"\u7B52\u5CF6\u5F01\u8CA1\u5929\uFF08\u4F50\u4E45\u5CF6\uFF09","Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"]]}}};var w1="/nishio-rittai/v0-U6CLSSQC.webp";var S1="/nishio-rittai/v1-5RARYRMA.webp";var b1="/nishio-rittai/v2-5VCZITD4.webp";var E1="/nishio-rittai/v3-A462VMAV.webp";var T1="/nishio-rittai/v4-NHESAJIU.webp";var Pa="\u4E09\u6CB3\u4E00\u8272\u8ACF\u8A2A\u795E\u793E\uFF08\u897F\u5C3E\u5E02\u4E00\u8272\u753A\uFF09",gy='"Hiragino Mincho ProN","Yu Mincho",serif',Oa=-76,_y=(i,t)=>$e(1024,1024,(e,n,s)=>{let r=n*2;e.fillStyle="#f3dcae",e.fillRect(0,0,r,s);for(let a=0;a<1;a++){let l=a*r/2;e.save(),e.beginPath(),e.rect(l,0,r/2,s),e.clip(),e.translate(l,0);let h=r/2;if(t%3===0){let c=e.createLinearGradient(0,0,0,s);c.addColorStop(0,"#e9a25c"),c.addColorStop(.6,"#f6dfae"),e.fillStyle=c,e.fillRect(0,0,h,s),e.fillStyle="#c8321e",e.beginPath(),e.arc(h*.7,s*.34,150,0,7),e.fill()}if(t%3===1){e.strokeStyle="#4a2c1c",e.lineCap="round";let c=(u,f,g,p,_)=>{if(_<2)return;let y=u+Math.cos(g)*p,w=f+Math.sin(g)*p;if(e.lineWidth=_,e.beginPath(),e.moveTo(u,f),e.lineTo(y,w),e.stroke(),c(y,w,g+A(-.6,.1),p*.8,_*.66),c(y,w,g+A(.1,.8),p*.72,_*.6),_<16)for(let v=0;v<3;v++){let E=y+A(-40,40),M=w+A(-40,40);e.fillStyle=be()<.6?"#c9304a":"#fff4ea";for(let x=0;x<5;x++)e.beginPath(),e.arc(E+Math.cos(x*1.257)*12,M+Math.sin(x*1.257)*12,10,0,7),e.fill();e.fillStyle="#e9b53a",e.beginPath(),e.arc(E,M,6,0,7),e.fill()}};c(h*.98,s*.8,-2.5,170,34),c(h*.56,s*.12,.5,130,24)}if(t%3===2){for(let c=0;c<9;c++){let u=h*A(.5,.98),f=s*A(.16,.6);e.fillStyle=["#2f6b3f","#3f8450","#24573a"][c%3];for(let g=0;g<5;g++)e.beginPath(),e.ellipse(u+A(-60,60),f+A(-16,16),70,24,0,0,7),e.fill()}e.strokeStyle="#5b3622",e.lineWidth=22,e.beginPath(),e.moveTo(h*.9,s*.8),e.quadraticCurveTo(h*.6,s*.5,h*.8,s*.2),e.stroke()}for(let c=0;c<4;c++)for(let u=-60;u<h+60;u+=88){let f=s*.735+c*44,g=u+c%2*44;for(let[p,_]of[[52,"#1f4f86"],[40,"#e8f0ee"],[30,"#3a78ae"],[18,"#e8f0ee"]])e.fillStyle=_,e.beginPath(),e.arc(g,f+40,p,Math.PI,0),e.fill()}e.fillStyle="#b9281c",e.fillRect(0,0,h,s*.075),e.fillRect(0,s*.9,h,s*.1),e.fillStyle="#e7b84a",e.fillRect(0,s*.075,h,10),e.fillRect(0,s*.89,h,10);for(let c=30;c<h;c+=76)e.beginPath(),e.arc(c,s*.95,15,0,7),e.fill();e.textAlign="center",e.textBaseline="middle";let d=i.length,m=Math.min(200,s*.62/d);e.font=`900 ${m}px ${gy}`,[...i].forEach((c,u)=>{let f=h*.25,g=s*.12+(u+.55)*s*.62/d;e.lineWidth=26,e.lineJoin="round",e.strokeStyle="#f3dcae",e.strokeText(c,f,g),e.fillStyle="#17110d",e.fillText(c,f,g)}),e.restore()}for(let a=0;a<s;a+=16)e.fillStyle="#3a1c0a50",e.fillRect(0,a,r,3);let o=e.createLinearGradient(0,0,0,s);o.addColorStop(0,"rgba(70,20,0,.62)"),o.addColorStop(.45,"rgba(120,50,0,.12)"),o.addColorStop(.72,"rgba(255,190,90,.0)"),o.addColorStop(1,"rgba(80,20,0,.45)"),e.fillStyle=o,e.fillRect(0,0,r,s)}),xy=["\u8ACF\u8A2A\u796D\u79AE","\u4E09\u6CB3\u4E00\u8272","\u5927\u63D0\u706F","\u732E\u71C8","\u8ACF\u8A2A\u795E\u793E","\u590F\u796D"],A1=[];function D1(i,t,e,n,s,r,o,a=1){A1[t%6]??=(()=>{let p=_y(xy[t%6],t%6);return p.colorSpace=wn,p.anisotropy=8,p.wrapS=Ki,p.repeat.x=2,p})();let l=[],h=26;for(let p=0;p<=h;p++){let _=p/h;l.push([2.3*Math.pow(Math.max(0,1-Math.pow(Math.abs(_*2-1),3.1)),.5)*.42+1.42,_*6.2])}let d=new Ms(l.map(p=>new At(...p)),48),m=new cn({map:A1[t%6],color:new $t(1.25,1.02,.8).multiplyScalar(a)}),c=new Ue,u=new Wt(d,m);d.rotateY(-Math.PI*.36),c.add(u);let f=me({c:1380622,s:1,b:.4,r:.5}),g=new Kt({color:13081146,metalness:.7,roughness:.35});return Ae(c,jt([ti([[0,-.42],[1.3,-.42],[1.46,-.36],[1.46,.05],[1.4,.1]],40),ti([[1.4,6.1],[1.5,6.16],[1.5,6.5],[1.2,6.62],[0,6.62]],40)]),f),Ae(c,jt([-.38,.02,6.2,6.46].map(p=>new ws(1.475,.028,6,48).rotateX(Math.PI/2).translate(0,p,0))),g),nf(c,0,-.42,0,.9),c.position.set(e,n,s),c.rotation.y=r,c.scale.setScalar(o),i.add(c),m}function nf(i,t,e,n,s,r=11541012){let o=[];for(let h=0;h<46;h++){let d=h*2.4,m=.17*Math.sqrt(h/46);o.push(new oe(.013,.016,1.15,5).translate(Math.cos(d)*m,-1.05,Math.sin(d)*m))}o.push(new oe(.018,.018,.4,6).translate(0,-.12,0),new En(.15,14,10).scale(1,1.15,1).translate(0,-.36,0),ti([[.1,-.5],[.2,-.54],[.2,-.62],[.12,-.66]],16));let l=Ae(i,jt(o),new Kt({color:r,roughness:.7,emissive:r,emissiveIntensity:.12}),t,e,n);return l.scale.setScalar(s),l}var yy=i=>$e(512,256,(t,e,n)=>{t.fillStyle=i?"#1f5fb0":"#c0281c",t.fillRect(0,0,e,n);for(let s=0;s<e;s+=16)t.fillStyle=i?"#123f7e":"#8e160f",t.fillRect(s,0,2,n);for(let s=0;s<n;s+=16)t.fillStyle=i?"#123f7e":"#8e160f",t.fillRect(0,s,e,2);t.fillStyle="#6e4422";for(let s=0;s<=e;s+=64)t.fillRect(s-4,0,8,n);for(let s=0;s<=n;s+=64)t.fillRect(0,s-4,e,8)});function ef(i,t,e,n,s,r,o={}){let a=new Ue,l=[],h=[],d=me({c:10119740,sx:4,sy:.3,sz:4,b:.9,lo:.6,hi:1.35}),m=(g,p,_,y,w)=>new oe(g*.88,g,p,14).translate(_,y,w);for(let g of[-6,0,6]){l.push(m(.3,13,g,6.4,-.2));for(let p of[-1.9,1.9])l.push(new oe(.1,.12,4.6,8).rotateX(p>0?-.62:.62).translate(g,11,-.2+p*.72));l.push(ut(.26,.26,5.8,g,12.35,-.2,.03))}for(let[g,p,_]of[[1.75,.12,.2],[1.75,-.55,.2],[11.6,-.2,.24],[12.6,1.5,.15],[12.6,-1.9,.15],[13.6,-.2,.2]])l.push(new oe(_,_,14.6,12).rotateZ(Math.PI/2).translate(0,g,p));for(let g=0;g<=10;g++)for(let p of[-1,1])l.push(ut(.13,.13,3.7,0,0,0,.01).rotateX(p*.4).translate(-7.2+g*1.44,12.98,-.2+p*1.72));for(let g of[-6.55,6.55]){for(let p of[-.2,.2])l.push(new oe(.035,.035,10.6,6).translate(g+p,5.6,.3));for(let p=.8;p<10.8;p+=.42)l.push(new oe(.022,.022,.4,5).rotateZ(Math.PI/2).translate(g,p,.3))}Ae(a,jt(l),d);let c=yy(r);c.colorSpace=wn;for(let g of[-1,1]){let p=Vn((w,v)=>[7.35*v,13.78-1.55*w-.05*Math.sin(w*Math.PI),-.2+g*3.75*w],4,8,g<0),_=p.attributes.uv;for(let w=0;w<=4;w++)for(let v=0;v<=8;v++)_.setXY(w*9+v,v/8*1,w/4);let y=new Wt(p,new Kt({map:c,side:ye,roughness:.85,emissive:16777215,emissiveMap:c,emissiveIntensity:.34}));y.castShadow=y.receiveShadow=!0,a.add(y)}let u=[];for(let g of[-3,3])for(let p of[-1,1])u.push(new hn(new ln([[g+p*.5,11.5,-.2],[g+p*.9,9.4,-.2],[g+p*1.2,9,-.2]].map(_=>new I(..._))),6,.05,6));for(let g of[-6,0,6])for(let p=0;p<5;p++)u.push(new ws(.33+p*.012,.045,6,18).rotateX(Math.PI/2+.12).translate(g,1.55+p*.1,-.2));Ae(a,jt(u),me({c:13482122,s:3,b:1}));let f=o.nashi?[]:[D1(a,s,-3,2.55,-.2,.12,1,o.lit),D1(a,s+1,3,2.55,-.2,-.12,1,o.lit)];return a.position.set(t,0,e),a.rotation.y=n,i.add(a),f}function vy(i,t,e,n,s,r,o){let a=new Ue,l=$e(512,128,(p,_,y)=>{for(let w=0;w<8;w++)p.fillStyle=w%2?r:o,p.fillRect(w*64,0,64,y);p.textAlign="center",p.textBaseline="middle",p.font='900 84px "Hiragino Maru Gothic ProN",sans-serif',p.lineWidth=18,p.lineJoin="round",p.strokeStyle="#fff",p.strokeText(s,_/2,y/2+4),p.fillStyle="#b3201a",p.fillText(s,_/2,y/2+4)});l.colorSpace=wn;let h=new Kt({map:l,side:ye,emissive:16777215,emissiveMap:l,emissiveIntensity:.42}),d=new Kt({color:r,side:ye,roughness:.8,emissive:r,emissiveIntensity:.25}),m=new Wt(new Ve(3,.62).translate(0,2.25,1.22),h),c=new Wt(Vn((p,_)=>[1.52*_,2.95-.4*p*p,-1.2+2.42*p],4,2),d);m.castShadow=c.castShadow=!0,a.add(m,c);let u=[];for(let p of[-1.42,1.42])for(let _ of[-1.15,1.15])u.push(new oe(.03,.03,2.7,6).translate(p,1.35,_));Ae(a,jt(u),new Kt({color:13225682,metalness:.5,roughness:.4})),Ae(a,jt([ut(2.8,.8,.9,0,.42,.7,.03)]),new Kt({color:15920608,roughness:.8}));let f=[];for(let p=0;p<9;p++)f.push(new En(.11,10,8).translate(-1.1+p*.275,.93,.7+(p%2?.12:-.12)));Ae(a,jt(f),new Kt({color:s==="\u91D1\u9B5A"?14698538:s==="\u6C37"?8177896:14260810,roughness:.4}));let g=new Wt(new En(.12,12,8),new cn({color:new $t(2.2,1.6,.9)}));g.position.set(0,2.1,.3),a.add(g),a.position.set(t,0,e),a.rotation.y=n,i.add(a)}function C1(i,t){let e=[],n=[];for(let s of[0,Math.PI]){let r=[];for(let o=0;o<=40;o++){let a=o/20-1,l=o*1.1+s;r.push(new I(a*2,3.35-.42*(1-a*a)+Math.sin(l)*.05,t+.34+Math.cos(l)*.05))}e.push(new hn(new ln(r),90,.065*1,7))}for(let s=0;s<5;s++){let r=-.8+s*.4,o=3.28-.42*(1-r*r);e.push(new Di(.11,.5,10).translate(r*2,o-.28,t+.34))}Ae(i,jt(e),me({c:14204280,s:4,b:1.4}))}var R1={na:"\u4E00\u8272\u306E \u5927\u63D0\u706F\u307E\u3064\u308A",hi:"\u4E09\u6CB3\u4E00\u8272\u8ACF\u8A2A\u795E\u793E",ten:{sun:[.42,.12,.9],k0:[.055,.075,.17],k1:[.12,.12,.24],k2:[.42,.22,.18],k3:[.3,.15,.1],kd:[.0036,.006],s0:[.3,.19,.3],s1:[.02,.035,.16],s2:[.72,.3,.18],m0:[.16,.14,.3],m1:[.8,.4,.3],sc:[.62,.66,1],si:1.5,h0:[.34,.42,.86],h1:[.4,.22,.1],hi:1,env:.75,moya:[.3,.18,.1],mo:.5,suji:[1,.6,.3],ha:12159564,hg:[.02,.03],ex:1.05},tsukuru(i,t){Un(()=>-.02),os(i,{w:110,d:140,z:-38,ue:"{vec3 su=mix(vec3(.24,.19,.135),vec3(.42,.35,.26),gA.r);vec3 ku=mix(vec3(.04,.07,.02),vec3(.13,.17,.05),gA.r);diffuseColor.rgb=mix(su,ku,smoothstep(17.,21.,abs(vW.x)+3.*(A.a-.5)));G*=.6;}"}),Ea(i,29,Oa-6);let e=[...ss(i,0),...ba(i,0,-99)].filter(c=>c[1]>-90);C1(i,0),go(i,Oa-13);let n=[],s=[];[[-1,-17],[1,-19],[-1,-37],[1,-39],[-1,-57],[1,-59]].forEach(([c,u],f)=>{let g=c*10.2;if(n.push(...ef(i,g,u,-c*.42,f*2,f==2||f==5)),f<(t?4:6)){let p=new si(new $t(1,.5,.18),70,26,1.5);p.position.set(c*6.5,3.6,u+4.2),i.add(p),s.push(p)}for(let p of[-6,0,6])e.push([g+p*Math.cos(.42),u+p*Math.sin(c*.42),.5])});let o=[["\u6C37","#3f9ad8","#f4f4ee"],["\u91D1\u9B5A","#e2b21e","#f6e7a8"],["\u305F\u3053\u3084\u304D","#d8402c","#f6efe2"],["\u308F\u305F\u3042\u3081","#e48ab0","#f8eef2"],["\u3084\u304D\u305D\u3070","#e2b21e","#f6e7a8"],["\u308A\u3093\u3054\u3042\u3081","#d8402c","#f6efe2"]];[[-1,-7.4],[1,-8.6],[-1,-27.4],[1,-29],[-1,-47.4],[1,-49]].forEach(([c,u],f)=>{vy(i,c*4.7,u,-c*Math.PI/2,...o[f]),e.push([c*4.7,u,1.2])});let a=[],l=[],h=[];for(let c of[-1,1]){let u=[];for(let f=5;f>=-70;f-=2.5){let g=3.5-.35*Math.abs(Math.sin(f*Math.PI/10));u.push(new I(c*2.75,g+.3,f)),!(Math.abs(f)<1.3)&&(a.push(new En(.17,14,10).scale(1,1.3,1).translate(c*2.75,g,f)),l.push(new oe(.09,.09,.05,10).translate(c*2.75,g+.22,f),new oe(.09,.09,.05,10).translate(c*2.75,g-.22,f)))}h.push(new hn(new ln(u),90,.012,4));for(let f=5;f>=-70;f-=10)l.push(new oe(.05,.06,3.9,8).translate(c*2.75,1.95,f))}let d=new Wt(jt(a),new cn({color:new $t(1.35,.42,.16)}));i.add(d),Ae(i,jt([...l,...h]),new Kt({color:2759956,roughness:.8}));for(let c of[-1,1])for(let u=5;u>=-70;u-=10)e.push([c*2.75,u,.12]);let m=[];for(let c of[-1,1])for(let u=26;u>-90;u-=6.5)m.push([c*A(22,29),u+A(-2,2),A(7,11),A(2.6,3.8)]);for(let c=0;c<14;c++)m.push([-34+c*5,Oa-26-A(0,5),A(9,13),A(3,4)]);for(let c=0;c<14;c++)m.push([-34+c*5,A(30,36),A(8,12),A(3,4)]);return hi(i,m,t?7:10),{A:e,akari:s.map(c=>({l:c,b:58})),suji:0,cho:0,owari:-70,ashi:(c,u)=>Math.abs(c)<1.8?.065:.02,seigen(c){c.x=Math.max(-3.6,Math.min(3.6,c.x)),c.z=Math.max(Oa-6,Math.min(14.5,c.z))},mae:c=>c.z<Oa-4.6&&Math.abs(c.x)<1.8,ugoku(c,u){n.forEach((f,g)=>{let p=1+.05*Math.sin(u*5.1+g*2)+.035*Math.sin(u*11.3+g);f.color.setRGB(1.25*p,1.02*p,.8*p)})},card:[[w1,"\u8ACF\u8A2A\u795E\u793E\u306E \u9CE5\u5C45","\u307E\u3064\u308A\u306E \u5165\u308A\u53E3",[0,1,-4],5.6,c=>{ss(c,0),C1(c,0)},Pa,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"],[b1,"\u706B\u306E \u5165\u3063\u305F \u5927\u63D0\u706F","6\u7D44\u3067 12\u306F\u308A\u3002\u5927\u304D\u3044 \u7269\u306F \u7D0410m",[0,1,-24],15.5,c=>{ef(c,0,0,0,0,0,{lit:.62})},Pa,"\u897F\u5C3E\u5E02\uFF08CC BY 4.0\uFF09"],[E1,"\u5927\u63D0\u706F\u306E \u8986\u3044","\u306F\u3057\u3054\u3067 \u306E\u307C\u3063\u3066 \u7D44\u307F\u305F\u3066\u308B",[0,1,-40],15.5,c=>{ef(c,0,0,0,0,1,{nashi:1})},Pa,"atsushi masegi\uFF08CC BY-SA 2.0\uFF09"],[T1,"\u8D64\u3044 \u3075\u3055","\u307E\u3064\u308A\u306E \u304B\u3056\u308A",[0,1,-54],2.3,c=>{nf(c,-.36,2.2,0,1.25),nf(c,.36,1.95,0,1.25),Ae(c,ut(1.5,.1,.1,0,2.22,0,.03),me({c:10119740,s:4,b:.8}));for(let u of[-.7,.7])Ae(c,ut(.1,2.25,.1,u,1.12,0,.03),me({c:10119740,s:4,b:.8}))},Pa,"Norio Nomura\uFF08CC BY-SA 2.0\uFF09"],[S1,"\u8ACF\u8A2A\u795E\u793E\u306E \u62DD\u6BBF","\u304B\u308F\u3089\u5C4B\u6839\u306E \u5927\u304D\u306A \u5EFA\u7269",[0,1,-78],10.5,c=>{go(c,0)},Pa,"Asturio Cantabrio\uFF08CC BY-SA 4.0\uFF09"]]}}};var I1="/nishio-rittai/w0-GJCUHU4N.webp";var U1="/nishio-rittai/w1-Q6HOOCLC.webp";var P1="/nishio-rittai/w2-H2VGS46M.webp";var O1="/nishio-rittai/w3-TRKVGE7E.webp";var N1="/nishio-rittai/w4-BHB4MYGU.webp";var F1="\u5E73\u539F\u306E\u6EDD\uFF08\u897F\u5C3E\u5E02\u5E73\u539F\u753A\uFF09",$n=-60,Ln=-1.2,hs=i=>.5*Math.sin(i*.09),Mo=i=>-3.75+.55*Math.sin(i*.21+1)+.3*Math.sin(i*.47),Pn=(i,t,e)=>(e=Math.max(0,Math.min(1,(e-i)/(t-i))),e*e*(3-2*e)),Na=(i,t,e)=>{let n=Math.sin(i*127.1+t*311.7+e*74.7)*43758.5453;return n-Math.floor(n)},Ty=[.2,.29,.36,.58,.3,.56];function of(i,t){let e=i+.22*Math.sin(t*1.7),n=t+.18*Math.sin(i*1.3),s=Math.floor(e),r=Math.floor(n),o=9,a=9,l=0;for(let h=s-1;h<s+2;h++)for(let d=r-1;d<r+2;d++){let m=e-h-.15-.7*Na(h,d,1),c=n-d-.15-.7*Na(h,d,2),u=Math.max(Math.abs(m),Math.abs(c))*.93+Math.hypot(m,c)*.07;u<o?(a=o,o=u,l=Na(h,d,3)-.5+m*(Na(h,d,4)-.5)*1.1+c*(Na(h,d,5)-.5)*.9):u<a&&(a=u)}return l-.3*(1-Pn(0,.1,a-o))}var us=i=>4.9+.55*Math.exp(-Math.pow((i-Ln)/1.1,2))+.45*Math.sin(i*.8+.6)-.9*Pn(-3.5,-8,i)+.5*Pn(3,8,i)-.12*Math.exp(-Math.pow((i-Ln)/.22,2)),di=(i,t)=>$n+of(i*.62,t*.95)*.72+of(i*1.7+7,t*2.6+3)*.27-t*.16+1.7*(1-Pn(.2,2.1,t))+.9*Math.exp(-Math.pow((i-Ln-.25)/1.6,2))*(1-Pn(.4,2.6,t))-.42*Math.exp(-Math.pow((i-Ln)/.55,2))*Pn(1.3,2.6,t)-.035*i*i*.4;function k1(i,t,e=30,n=10.5,s=0){let r=e<9?90:t?170:260,o=e<9?90:t?100:150,a=[],l=[];for(let f=0;f<=o;f++)for(let g=0;g<=r;g++){let p=s-e/2+e*g/r,_=-.9+n*f/o,y=us(p),w=Math.max(0,_-y),v=Math.min(_,y)+w*.1+(w>0?of(p*.8,_*.8)*.25*Pn(0,.8,w):0);a.push(p,v,di(p,Math.min(_,y))-w)}for(let f=0;f<o;f++)for(let g=0;g<r;g++){let p=f*(r+1)+g,_=p+r+1;l.push(p,p+1,_,_,p+1,_+1)}let h=new Re;h.setAttribute("position",new ce(a,3)),h.setIndex(l),h.computeVertexNormals();let d=`(exp(-pow((vW.x-(${Ln.toFixed(2)}))/(.42+1.5*smoothstep(2.6,.3,vW.y)),2.))*smoothstep(6.,5.,vW.y))`,m=me({c:11050123,s:.42,b:1.7,r:.92,lo:.42,hi:1.4,moss:.8,tint:".86,.80,.68",ue:`{float q=${d};float ko=smoothstep(.42,.62,gA.r*.5+A.a*.6)*smoothstep(.05,.45,q)*(1.-smoothstep(.75,1.,q));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.05,.10,.018)*(.6+1.6*gA.r),ko*.85);diffuseColor.rgb*=mix(1.,.34,smoothstep(.1,.7,q));diffuseColor.rgb*=mix(.5,1.,smoothstep(-.3,.6,vW.y));}`}),c=m.onBeforeCompile;m.onBeforeCompile=(f,g)=>{c(f,g),f.fragmentShader=f.fragmentShader.replace("#include <metalnessmap_fragment>",`#include <metalnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.20,smoothstep(.15,.7,${d}));`)};let u=new Wt(h,m);u.castShadow=u.receiveShadow=!0,i.add(u)}var Ay=(i=16,t=30,e=22)=>{let n=[];for(let a=0;a<i;a++){let l=new I(A(-1,1),A(-1,1),A(-1,1)).normalize();n.push([l,A(.62,.98)])}let s=new En(1,t,e),r=s.attributes.position,o=new I;for(let a=0;a<r.count;a++){o.fromBufferAttribute(r,a).normalize();let l=1.05;for(let[h,d]of n){let m=o.dot(h);m>.05&&(l=Math.min(l,d/m))}l+=.03*Math.sin(o.x*9+o.y*7)*Math.sin(o.z*8),r.setXYZ(a,o.x*l,o.y*l,o.z*l)}return s.computeVertexNormals(),s},af=(i={})=>me({c:9998463,s:.7,b:1.6,r:.9,lo:.4,hi:1.45,moss:.85,tint:".86,.84,.7",...i});function sf(i,t,e=af(),n=5){let s=[];for(let l=0;l<n;l++)s.push(Ay());let r=new Se,o=new je,a=new xn;s.forEach((l,h)=>{let d=t.filter((c,u)=>u%n===h);if(!d.length)return;let m=new Je(l,e,d.length);d.forEach(([c,u,f,g,p=.7],_)=>m.setMatrixAt(_,r.compose(new I(c,u,f),o.setFromEuler(a.set(A(-.25,.25),be()*6.3,A(-.25,.25))),new I(g*A(.85,1.25),g*p,g)))),m.castShadow=m.receiveShadow=!0,m.frustumCulled=!1,i.add(m)})}var Dy=(i={})=>new on({transparent:!0,depthWrite:!1,side:ye,uniforms:{uN:Ge.noi,uT:Ge.t,k:{value:i.k??1},a0:{value:i.a??.9},se:{value:i.se??0},sp:{value:i.sp??.42}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform sampler2D uN;uniform float uT,k,a0,se,sp;void main(){float y=u.y*k;float f=y+y*y*.12;float a=texture2D(uN,vec2(u.x*.21+se,f*.10-uT*sp*.55)).r,b=texture2D(uN,vec2(u.x*.63+se*2.,f*.17-uT*sp)).r,c=texture2D(uN,vec2(u.x*1.3-se,f*.42-uT*sp*1.5)).r;float n=a*.45+b*.4+c*.25;float e=smoothstep(0.,.28,u.x)*smoothstep(1.,.72,u.x);float w=smoothstep(.42,.74,n+.22*e-.08);float al=(w*.92+.20)*e*a0*smoothstep(0.,.02,u.y)*smoothstep(1.,.93,u.y);gl_FragColor=vec4(mix(vec3(.20,.34,.40),vec3(1.12,1.20,1.22),w),al);}"});function wo(i,t,e,n,s){let o=[],a=[],l=[],h=0,d=null;for(let u=0;u<=e;u++){let f=u/e,g=t(f);d&&(h+=Math.hypot(g[1]-d[1],g[2]-d[2])),d=g;for(let p=0;p<=8;p++){let _=p/8-.5,y=g[0]+_*n(f);o.push(y,g[1],g[2]+(g[3]?g[3](y,f):0)+.05*Math.cos(_*3.14)),a.push(p/8,f)}}for(let u=0;u<e;u++)for(let f=0;f<8;f++){let g=u*9+f,p=g+8+1;l.push(g,p,g+1,p,p+1,g+1)}let m=new Re;m.setAttribute("position",new ce(o,3)),m.setAttribute("uv",new ce(a,2)),m.setIndex(l);let c=new Wt(m,Dy({k:h,...s}));return c.renderOrder=3,i.add(c),c}var Fa=(i,t,e,n,s,r=[])=>{let o=new Kt({color:1454122,roughness:.12,transparent:!0,opacity:.74,envMapIntensity:.8});o.onBeforeCompile=l=>{l.uniforms.uN=Ge.noi,l.uniforms.uT=Ge.t,l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;uniform sampler2D uN;uniform float uT;float aw;`).replace("#include <normal_fragment_maps>",`{vec2 a=(texture2D(uN,vQ.xz*vec2(.35,.16)+vec2(uT*.01,-uT*.09)).gb-.5)*1.1+(texture2D(uN,vQ.xz*vec2(.9,.45)+vec2(-uT*.02,-uT*.17)).gb-.5)*.8;aw=smoothstep(.66,.86,texture2D(uN,vQ.xz*vec2(.8,.28)-vec2(0.,uT*.12)).r)*.35;${r.map(([h,d,m])=>`{vec2 d=vQ.xz-vec2(${h.toFixed(2)},${d.toFixed(2)});float r=length(d);float e=exp(-r*${(1.1/m).toFixed(2)});a+=d/max(r,.05)*sin(r*13.-uT*8.)*e*.55;aw+=e*1.1*smoothstep(.35,.7,texture2D(uN,vQ.xz*1.4-d/max(r,.1)*uT*.25).r+e*.35);}`).join("")}normal=normalize((viewMatrix*vec4(normalize(vec3(a.x*.8,1.,a.y*.8)),0.)).xyz);}`).replace("#include <opaque_fragment>",`outgoingLight=mix(min(outgoingLight,vec3(1.3)),vec3(.86,.94,.96),clamp(aw,0.,.9));diffuseColor.a=mix(diffuseColor.a,1.,clamp(aw,0.,1.));
#include <opaque_fragment>`)},o.customProgramCacheKey=()=>"ike"+JSON.stringify(r);let a=new Wt(t,o);return a.position.set(e,n,s),a.receiveShadow=!0,a.renderOrder=1,i.add(a),a},Cy=()=>$e(64,64,i=>{let t=i.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgba(255,255,255,1)"),t.addColorStop(.4,"rgba(255,255,255,.4)"),t.addColorStop(1,"rgba(255,255,255,0)"),i.fillStyle=t,i.fillRect(0,0,64,64)});function B1(i,t,e,n,s,r,o){let a=new Float32Array(t*3),l=new Float32Array(t*4);for(let m=0;m<t;m++)a.set([e+A(-r,r),n,s+A(-.2,.3)],m*3),l.set([A(-1,1)*o*.6,A(.7,1.6)*o,A(.1,1)*o*.7,be()],m*4);let h=new Re;h.setAttribute("position",new gn(a,3)),h.setAttribute("q",new gn(l,4));let d=new Fs(h,new on({transparent:!0,depthWrite:!1,uniforms:{uT:Ge.t},vertexShader:"attribute vec4 q;uniform float uT;varying float a;void main(){float t=fract(uT*1.15+q.w)*.85;vec3 p=position+q.xyz*t+vec3(0.,-4.9*t*t,0.);vec4 e=modelViewMatrix*vec4(p,1.);a=smoothstep(.85,.3,t);gl_PointSize=clamp(38./max(.5,-e.z),1.5,9.)*(.6+q.w*.8);gl_Position=projectionMatrix*e;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(1.05,1.15,1.18),smoothstep(1.,.2,d)*a*.75);}"}));d.frustumCulled=!1,d.renderOrder=4,i.add(d)}var Ry=()=>$e(256,64,(i,t,e)=>{i.strokeStyle="#6f8a35",i.lineWidth=3,i.beginPath(),i.moveTo(0,32),i.lineTo(t,32),i.stroke();for(let n=0;n<30;n++){let s=6+n*8.2,r=29*Math.sin(Math.min(1,(1-n/30)*1.35)*1.57)*Math.min(1,.45+n/6);for(let o of[-1,1])i.fillStyle=`hsl(${A(82,104)},${A(42,58)}%,${A(36,58)}%)`,i.beginPath(),i.moveTo(s,32),i.quadraticCurveTo(s+5,32+o*r*.5,s+9,32+o*r),i.quadraticCurveTo(s+9,32+o*r*.4,s+8,32),i.fill()}});function ka(i,t){let e=[];for(let d=0;d<8;d++){let m=d/8*6.283+A(-.2,.2),c=A(.75,1.1),u=A(.5,.95),f=new Ve(1,.26,7,1),g=f.attributes.position;for(let _=0;_<g.count;_++){let y=g.getX(_)+.5,w=g.getY(_),v=y*c*.9,E=u*c*(y*1.25-y*y*1.15)+.02-Math.abs(w)*.25;g.setXYZ(_,Math.cos(m)*v-Math.sin(m)*w,E,Math.sin(m)*v+Math.cos(m)*w)}f.computeVertexNormals();let p=f.attributes.normal;for(let _=0;_<p.count;_++)p.setXYZ(_,g.getX(_)*.5,1,g.getZ(_)*.5);e.push(f)}let s=Ry(),r=new Je(jt(e),Ds(s,16777215,".012"),t.length),o=new Se,a=new je,l=new xn,h=new $t;t.forEach(([d,m,c,u,f=0],g)=>{r.setMatrixAt(g,o.compose(new I(d,m,c),a.setFromEuler(l.set(f,be()*6.3,0,"XYZ")),new I(u,u,u))),r.setColorAt(g,h.setHSL(A(.2,.29),A(.4,.65),A(.32,.55)))}),r.castShadow=r.receiveShadow=!0,r.frustumCulled=!1,i.add(r)}function rf(i,t,e,n,s=1,r=0){let o=new Ue,a=[],l=[],h=[],d=me({c:9067064,sx:5,sy:1,sz:5,b:.9,lo:.55,hi:1.4}),m=ut;a.push(m(1.72,.1,1.3,0,.12,0,.02));for(let u of[-.72,.72])for(let f of[-.5,.5])a.push(m(.11,1.15,.11,u,.68,f,.015));a.push(m(1.75,.1,.12,0,1.2,.5),m(1.75,.1,.12,0,1.2,-.5),m(1.3,.07,.1,0,.3,.36),m(1.3,.07,.1,0,1.04,.36));for(let u=0;u<8;u++)l.push(m(.155,.74,.05,-.56+u*.16,.67,.34,.008));l.push(m(.05,.95,.9,-.68,.66,-.08),m(.05,.95,.9,.68,.66,-.08),m(1.4,.95,.05,0,.66,-.5));for(let u of[-.09,.09])a.push(new ws(.045,.012,6,14).translate(u,.68,.385));for(let u of[-1,1]){let f=u*.52,g=p=>p.rotateX(f).translate(0,1.72-.33,u*.56-0);h.push(g(m(2.25,.07,1.34,0,0,0,.02)));for(let p=0;p<=11;p++)h.push(g(new oe(.052,.052,1.36,8).rotateX(Math.PI/2).translate(-1.08+p*.1965,.05,0)))}h.push(new oe(.1,.1,2.32,12).rotateZ(Math.PI/2).translate(0,1.76,0));for(let u of[-1.16,1.16])h.push(new En(.13,12,8).translate(u,1.78,0));for(let u=0;u<9;u++)for(let f of[-1,1])a.push(m(.05,.05,.5,-.96+u*.24,1.17,f*.86,.01).rotateX(0));let c=new yn;c.moveTo(-.56,0),c.lineTo(0,.36),c.lineTo(.56,0);for(let u of[-.76,.72])l.push(new Hn(c,{depth:.05,bevelEnabled:!1}).rotateY(Math.PI/2).translate(u,1.24,0));Ae(o,jt(a),d),Ae(o,jt(l),me({c:10514762,sx:7,sy:1,sz:7,b:.7,lo:.6,hi:1.3})),Ae(o,jt(h),me({c:10242612,s:2,b:.9,r:.6,lo:.5,hi:1.4,moss:.25})),o.position.set(t,e,n),o.rotation.y=r,o.scale.setScalar(s),i.add(o)}var Iy=i=>$e(256,1024,(e,n,s)=>{e.clearRect(0,0,n,s),e.textAlign="center",e.textBaseline="middle",e.font='600 118px "Hiragino Mincho ProN","Yu Mincho",serif',e.fillStyle="#231f19",[...i].forEach((r,o)=>e.fillText(r,n/2,(o+.5)*s/i.length))});function Uy(i){let t=[ut(.42,1.55,.42,0,.72,0,.05),new En(.21,20,8,0,6.3,0,1.57).scale(1,.5,1).translate(0,1.47,0)];Ae(i,jt(t),af({c:11577492,s:2.4,moss:.35,b:.9}));let e=new Wt(new Ve(.3,1.18).translate(0,.85,.2145),new Kt({map:Iy("\u5E73\u539F\u6751\u9053\u8DEF\u5143\u6A19"),transparent:!0,roughness:.95,polygonOffset:!0,polygonOffsetFactor:-2}));i.add(e)}function Py(i,t,e,n,s,r){let o=[],l=me({c:11117660,sx:6,sy:6,sz:6,b:.4,r:.5,lo:.7,hi:1.25}),h=[];for(let d=0;d<12;d++){let m=e+(n-e)*(d+.5)/12,c=s+A(-.03,.03),u=1.25;o.push(new oe(.052,.048,u,10,1,!0).rotateZ(Math.PI/2+.1).translate(t+.1,c,m));for(let g of[-.25,.2])h.push(new ws(.053,.008,5,12).rotateY(Math.PI/2).translate(t+.1+g,c+g*.1,m));let f=new Ue;wo(f,g=>[0,-g*(c-r-.06),.38*Math.sqrt(g)+.02],14,g=>.055+.05*g,{se:d*.37,a:1,sp:.6}),f.rotation.y=-Math.PI/2,f.position.set(t-.52,c-.06,m),i.add(f)}o.push(new oe(.09,.09,e-n+.7,12).rotateX(Math.PI/2).translate(t+.55,s+.09,(e+n)/2),new oe(.05,.05,e-n+.5,10).rotateX(Math.PI/2).translate(t-.02,s-.1,(e+n)/2));for(let d of[e+.12,(e+n)/2,n-.12])o.push(new oe(.055,.06,s,10).translate(t-.02,s/2,d));l.side=ye,Ae(i,jt(o),l),Ae(i,jt(h),me({c:8157758,s:3,b:.3}))}var V1={na:"\u5E73\u539F\u306E\u6EDD",hi:"\u897F\u5C3E\u5E02\u5E73\u539F\u753A",ten:{sun:[-.5,.74,.36],k0:[.17,.25,.2],k1:[.34,.4,.24],k2:[.8,.76,.44],k3:[.6,.5,.25],kd:[.003,.01],s0:[.62,.74,.62],s1:[.22,.42,.7],s2:[1,.95,.7],m0:[.8,.86,.86],m1:[1.4,1.35,1.2],sc:[1,.9,.66],si:5,h0:[.62,.8,.78],h1:[.18,.22,.09],hi:1,env:.75,moya:[.2,.26,.2],mo:.35,suji:[.5,.52,.28],ha:10467402,hg:[.05,.07],ex:1.02},tsukuru(i,t){let s=(g,p)=>{let _=Math.abs(g-Mo(p)),y=Math.max(0,Math.abs(g+(g<0?1.6:0))-(g<0?5.2:3.6)),w=.12*Math.sin(g*1.3+p*.6)*Math.sin(p*.9-g*.4),v=Math.min(9,Math.pow(y,1.25)*.34)+w*Pn(1.4,3,Math.abs(g-hs(p)))-.02;v-=.72*(1-Pn(.55,1.55,_))*Pn(-59.5,-57.5,p),v+=1.95*Pn(4.1,4.9,g)*(1-Pn(6,9,g))*Pn(-29.200000000000003,-28,p)*(1-Pn(-22,-20.799999999999997,p));let E=Math.hypot((g+1.3)/5.4,(p+55.9)/3);return v-=.62*(1-Pn(.62,1,E)),v+5.1*Pn(-61.6,-63.6,p)*(1-Pn(9,15,Math.abs(g)))};Un(s),os(i,{w:84,d:120,z:-30,nw:t?170:230,nd:t?230:320,ue:`{float d=abs(vW.x-.5*sin(vW.z*.09)+.25*(A.a-.5));vec3 tu=mix(vec3(.055,.036,.020),vec3(.21,.145,.085),gA.r);vec3 ko=mix(vec3(.022,.045,.010),vec3(.115,.175,.035),gA.r);float q=smoothstep(.36,.60,A.a*.7+gA.r*.4);vec3 e=mix(tu,ko,q);${_o}float mi=smoothstep(1.55,1.05,d)*smoothstep(-53.,-50.5,vW.z);ja=mix(ja,ja*vec3(1.1,.94,.74),.8);e=mix(e,ja*.72+tu*.35,mi);G+=vec3(j.y-.5,0.,j.z-.5)*mi*1.3;float nu=smoothstep(-.12,-.38,vW.y);e=mix(e,mix(vec3(.03,.032,.026),vec3(.15,.14,.11),gA.r),nu);diffuseColor.rgb=e;}`}),k1(i,t);let r=us(Ln)+.02,o=g=>p=>{let _=r-(r-0)*p;return[Ln+.06*Math.sin(p*5+g)+g*.05,_,.1+g*.03,y=>Math.max(di(y,_),di(y,_+.12),di(Ln,_))]},a=(g,p)=>_=>g+.16*_+p*Math.pow(Pn(.62,1,_),1.3);wo(i,o(0),t?60:90,a(.42,1.5),{se:.1,sp:.36,a:.72}),wo(i,o(1),t?60:90,a(.24,.9),{se:.55,sp:.5,a:1}),wo(i,o(-1),t?60:90,a(.12,2.1),{se:.83,sp:.44,a:.55});let l=di(Ln,0)+.35;B1(i,t?150:300,Ln,.02,l,.75,1.5),B1(i,t?60:120,Ln,1.9,di(Ln,1.9)+.12,.2,.9),Fa(i,new Ai(1,48).rotateX(-Math.PI/2).scale(5.6,1,3.5),-1.3,-.2,-56.4,[[Ln,l-.1,1]]);{let g=[],p=[];for(let w=0;w<=150;w++){let v=30-w*.56;for(let E of[-1.5,1.5])g.push(Mo(v)+E,-.27+(v<-51?.04*Pn(-51,-54,v):0),v)}for(let w=0;w<150;w++){let v=w*2;p.push(v,v+1,v+2,v+1,v+3,v+2)}let y=new Re;y.setAttribute("position",new ce(g,3)),y.setIndex(p),y.computeVertexNormals(),Fa(i,y,0,0,0)}let h=Cy(),d=[];for(let g=0;g<(t?9:16);g++){let p=new gi(new ci({map:h,color:15267058,transparent:!0,opacity:.1,depthWrite:!1,fog:!1}));p.userData=[be(),A(-1.4,1.4),A(1.2,2.6)],p.renderOrder=5,i.add(p),d.push(p)}rf(i,2.35,us(2.35)+.06,di(2.35,us(2.35))-1.05,.86,-.22);let m=[];for(let g=0;g<46;g++){let p=A(-.15,3.3),_=A(.98,1.12);m.push([-1.3+Math.cos(p)*5.6*_,A(-.22,0),-56.3+Math.sin(p)*3.4*_,A(.28,.72),A(.5,.8)])}for(let g=27;g>-52;g-=.62){let p=be()<.5?-1:1;m.push([Mo(g)+p*A(1.05,1.75),A(-.32,-.05),g,A(.16,.52),A(.5,.8)]),be()<.22&&m.push([Mo(g)+A(-.6,.6),-.36,g,A(.2,.42),.7])}for(let g=0;g<26;g++){let p=A(24,-50),_=be()<.5?-1:1;m.push([_<0?A(-10,-6.4):A(3.6,9),0,p,A(.4,1.3),A(.6,.9)])}for(let g of m.slice(-26))g[1]=s(g[0],g[2])+g[3]*.1;for(let g=0;g<34;g++)m.push([4.35+A(-.15,.55),A(.1,1.75),A(-22.4+.3,-27.6-.3),A(.34,.62),A(.55,.85)]);for(let g=-22.4+.5;g>-27.6-.5;g-=.44)m.push([2.72+A(-.08,.08),.04,g,A(.2,.32),.8]);for(let g of[-22.4+.6,-27.6-.6])for(let p=2.9;p<4.3;p+=.42)m.push([p,.06,g,A(.22,.36),.9]);m.push([4.6,6,$n-3.2,2.5,1],[2.6,6.3,$n-4,2.3,1.05],[6.6,5.8,$n-3.4,2,.9],[Ln-.75,5.35,$n-1.5,.62,.9],[Ln+.8,5.3,$n-1.55,.55,.85],[-6.5,4.6,$n-2.4,1.5,.8],[3.6,.1,$n+3.6,.8,.7],[-6.9,.2,$n+3.2,1.3,.8]),sf(i,m),Ae(i,jt([ut(1.5,.2,.62,1.55,.66,$n+2.75,.06),ut(.26,.72,.42,1.02,.26,$n+2.75,.05),ut(.26,.72,.42,2.1,.26,$n+2.75,.05)]),af({moss:1})),Py(i,3.95,-22.4,-27.6,1.95,.16),Fa(i,new Ve(1.7,-22.4- -27.6+.9).rotateX(-Math.PI/2),3.45,.14,(-22.4+-27.6)/2,[]);let c=[];for(let g=0;g<(t?240:420);g++){let p=A(26,-54),_=be()<.5?A(-10,-5.2):A(2,9);Math.abs(_-Mo(p))<1.2||_<5&&_>2&&p<-22.4+1&&p>-27.6-1||c.push([_,s(_,p),p,A(.45,1.05)])}for(let g=0;g<70;g++){let p=A(-10,11),_=A(1.4,5.4);Math.abs(p-Ln)<1||_>us(p)-.1||c.push([p,_,di(p,_)+.03,A(.25,.6),.75])}for(let g=0;g<60;g++){let p=A(-11,12);Math.abs(p-Ln)<.7||Math.abs(p-2.35)<1.1||c.push([p,us(p)+.05,di(p,us(p))-A(.1,1.4),A(.4,.9)])}for(let g=0;g<40;g++)c.push([A(4.5,6),1.98,A(-22.4,-27.6),A(.4,.8)]);ka(i,c),rs(i,t?9e3:18e3,{z0:27,z1:-52,s:.72,ok:(g,p)=>Math.abs(g-Mo(p))>1.35&&Math.abs(g-hs(p))>1.55&&!(g>2.4&&g<4.7&&p<-22.4+.9&&p>-27.6-.9)});let u=[],f=[];for(let g=27;g>-56;g-=5.2)if(u.push([A(-8.6,-6.6),g+A(-1.4,1.4),A(8,12),A(2.5,3.5)],[A(-15,-11),g+A(-2,2),A(9,13),A(3,4)],[A(10,15),g+A(-2,2),A(8,12),A(3,4)]),g>-22.4+2||g<-27.6-2){let p=A(4.3,6.2),_=g+A(-1,1);u.push([p,_,A(8,11.5),A(2.5,3.4)]),f.push([p,_,.4])}for(let g=0;g<13;g++)u.push([-15+g*2.6+A(-.8,.8),$n-6-g%3*2.4,A(8,12.5),A(2.6,3.6)]);for(let g=0;g<9;g++)u.push([-16+g*4,33+A(-1,2),A(8,12),A(3,4)]);for(let g=0;g<34;g++){let p=A(24,-54);u.push([be()<.55?A(-10,-6):A(5,10),p,A(.9,1.7),A(.7,1.2),1])}for(let g=0;g<12;g++){let p=A(-11,11);Math.abs(p-Ln)>1.2&&Math.abs(p-2.35)>1.4&&u.push([p,$n-3.4,A(1,1.8),A(.7,1.1),1])}return hi(i,u,t?7:10,Ty),{A:f,akari:[],suji:1,cho:5,owari:-49.5,ashi:(g,p)=>Math.max(s(g,p)+.02,-.05),seigen(g){let p=Pn(-42,-48,g.z),_=hs(g.z);g.x=Math.max(_-1.5-p*.6,Math.min(_+1.5+p*1.8,g.x)),g.z=Math.max(-51.3,Math.min(14.5,g.z))},haba:g=>[hs(g)-2.7,hs(g)+2.3],mae:g=>g.z<-50.4,ugoku(g,p){for(let _ of d){let y=(_.userData[0]+p*.11)%1;_.position.set(Ln+_.userData[1]*(.5+y),.25+y*1.7,l+.2+y*1.6),_.scale.setScalar(_.userData[2]*(.6+y*.8)),_.material.opacity=.17*Math.sin(y*3.14)}},card:[[I1,"\u5E73\u539F\u306E \u5927\u6EDD","\u9AD8\u3055 5m\u3002\u85AC\u5E2B\u306E\u6EDD\u3068\u3082 \u3088\u3070\u308C\u308B",[hs(-46),1,-46],7.4,g=>{let p=new Ue;k1(p,1,6.2,8.2,.5),wo(p,o(0),60,a(.42,1.3),{se:.1,sp:.36,a:.8}),wo(p,o(1),60,a(.26,.8),{se:.55,sp:.5,a:1}),Fa(p,new Ai(1,40).rotateX(-Math.PI/2).scale(3,1,1.5),.5,.12,$n+2.9,[]);let _=[];for(let y=0;y<13;y++)_.push([-2.5+y*.5,.12,$n+4.2+A(-.15,.15),A(.25,.45),.7]);sf(p,_),rf(p,2.35,us(2.35)+.06,di(2.35,us(2.35))-1.05,.86,-.22),ka(p,[[-2.2,us(-2.2),di(-2.2,4)-.4,.7],[1.2,3.4,di(1.2,3.4),.5,.7],[2.8,2.2,di(2.8,2.2),.5,.7],[-2.3,2.4,di(-2.3,2.4),.45,.7]]),p.position.set(-.5,0,-$n-1.4),g.add(p)},F1,"Onaonan\uFF08CC BY-SA 3.0\uFF09"],[U1,"\u5CA9\u306E \u4E0A\u306E \u793E","\u6EDD\u306E \u3059\u3050 \u6A2A\u306B \u305F\u3064",[hs(-33)+.4,1,-33],3.1,g=>{sf(g,[[-.8,.1,0,.8,.45],[.7,.1,.1,.85,.45],[0,.05,.7,.7,.4],[0,.05,-.6,.8,.5]]),rf(g,0,.38,0,1,0),ka(g,[[-1.15,.3,.5,.45],[1.2,.3,.5,.4]])},F1,"Onaonan\uFF08CC BY-SA 3.0\uFF09"],[P1,"\u5E73\u539F\u6751\u306E \u9053\u8DEF\u5143\u6A19","\u3080\u304B\u3057\u306E \u6751\u306E \u9053\u306E \u3057\u308B\u3057",[hs(-1),1,-1],1.9,g=>{Uy(g),ka(g,[[-.5,0,-.15,.5],[.52,0,-.1,.45],[-.35,0,.35,.28]])},"\u897F\u5C3E\u5E02\u5E73\u539F\u753A","Charidri\uFF08CC0\uFF09"],[N1,"\u307B\u305F\u308B\u306E \u3068\u3076 \u91CC","6\u6708\u306E \u591C\u3002\u7D75\u306F \u305D\u3046\u305E\u3046\u306E \u3082\u306E",[hs(-18)-.3,1,-18],4.6,g=>{Fa(g,new Ve(1.7,4).rotateX(-Math.PI/2),-.7,.08,0,[]);let p=[];for(let y=0;y<13;y++)p.push(ut(1,.06,.26,1.05,.38,-1.8+y*.3,.01));for(let y=0;y<5;y++)for(let w of[.6,1.5])p.push(ut(.08,.85,.08,w,.42,-1.7+y*.85,.01));for(let y of[.6,1.5])p.push(ut(.06,.06,3.6,y,.82,0,.01));Ae(g,jt(p),me({c:8016948,sx:5,sy:5,sz:.8,b:.8})),ka(g,Array.from({length:12},(y,w)=>[w%2?-1.75+A(-.2,.2):.25,.03,-1.8+w*.33,A(.4,.65)]));let _=new cn({color:new $t(1.9,2.3,.5)});Ae(g,jt(Array.from({length:26},()=>new En(.035,8,6).translate(A(-1.9,1.6),A(.4,2.2),A(-1.8,1.8)))),_,0,0,0,{c:!1})},"\u5E73\u539F\u30B2\u30F3\u30B8\u30DC\u30BF\u30EB\u306E\u91CC\uFF08\u897F\u5C3E\u5E02\uFF09","\u306B\u3057\u304A\u3055\u3093\u307DGO"],[O1,"\u79CB\u306E \u5E73\u539F\u306E \u68EE","\u7A7A\u304B\u3089 \u898B\u305F \u68EE\u3002\u79CB\u306F \u8272\u3065\u304F",[hs(8),1,8-.5],6.4,g=>{let p=[];for(let w=0;w<16;w++)p.push([-2.2+w%4*1.45+A(-.3,.3),-2.2+Math.floor(w/4)*1.45+A(-.3,.3),A(1.6,2.7),A(.62,.85)]);let _=new Ue,y=Tn;Un(()=>0),hi(_,p.filter((w,v)=>v%2),7,[.03,.09,.6,.8,.38,.55]),hi(_,p.filter((w,v)=>!(v%2)),7,[.17,.27,.4,.6,.3,.5]),Un(y),g.add(_)},"\u897F\u5C3E\u5E02\u5E73\u539F\u753A","\u56FD\u571F\u5730\u7406\u9662\u306E \u7A7A\u4E2D\u5199\u771F"]]}}};var cf=[["\u897F\u5C3E\u5E02\u6B74\u53F2\u516C\u5712","f",34.866111,137.0475],["\u897F\u5C3E\u5E02\u5CA9\u702C\u6587\u5EAB","f",34.874389,137.053861],["\u4F0A\u6587\u795E\u793E","j",34.870222,137.057389],["\u5EB7\u5168\u5BFA","t",34.869028,137.054389],["\u76DB\u5DCC\u5BFA","t",34.871944,137.0525],["\u4E45\u9EBB\u4E45\u795E\u793E","j",34.876111,137.073889],["\u516B\u30C4\u9762\u5C71","f",34.877354,137.074539],["\u5B9F\u76F8\u5BFA","t",34.876417,137.036333],["\u9577\u5713\u5BFA","t",34.873415,137.122862],["\u990A\u5BFF\u5BFA","t",34.847806,137.027472],["\u5BFA\u6D25\u516B\u5E61\u793E","j",34.841389,137.013889],["\u9053\u306E\u99C5\u306B\u3057\u304A\u5CA1\u30CE\u5C71","f",34.87678,137.08314],["\u897F\u5C3E\u99C5","e",34.863889,137.057778],["\u7A32\u8377\u5C71\u8336\u5712\u516C\u5712","f",34.88184,137.041995],["\u7D05\u6A39\u9662","t",34.880573,137.035217],["\u71B1\u6C60\u516B\u5E61\u793E","j",34.839443,137.042282],["\u4E00\u8272\u3055\u304B\u306A\u5E83\u5834","f",34.794428,137.014115],["\u4E00\u8272\u6E2F","f",34.794466,137.015547],["\u4E09\u6CB3\u4E00\u8272\u8ACF\u8A2A\u795E\u793E","j",34.8085,137.022806],["\u5B89\u4F11\u5BFA","t",34.811722,137.024417],["\u8863\u5D0E\u6D77\u5CB8","f",34.775954,137.040153],["\u5D07\u904B\u5BFA","t",34.726694,137.033722],["\u5927\u6D66\u6D77\u6C34\u6D74\u5834","f",34.722866,137.04579],["\u516B\u5294\u795E\u793E\u30FB\u795E\u660E\u793E","j",34.722417,137.04875],["\u83EF\u8535\u5BFA","t",34.84275,137.0815],["\u6771\u6761\u57CE\u8DE1","f",34.835,137.090556],["\u6E90\u5FB3\u5BFA","t",34.832855,137.068356],["\u91D1\u84EE\u5BFA","t",34.809367,137.07285],["\u5409\u826F\u5409\u7530\u99C5","e",34.79438,137.071011],["\u6B63\u6CD5\u5BFA\u53E4\u58B3","f",34.789444,137.085556],["\u5409\u826F\u30EF\u30A4\u30AD\u30AD\u30D3\u30FC\u30C1","f",34.781273,137.096084],["\u5E61\u982D\u795E\u793E","j",34.778111,137.087472],["\u897F\u5E61\u8C46\u99C5","e",34.792444,137.121181],["\u5BFA\u90E8\u57CE\u5740","f",34.78905,137.12318],["\u6771\u5E61\u8C46\u99C5","e",34.789444,137.145833],["\u5999\u5584\u5BFA","t",34.78894,137.146029],["\u3053\u3069\u3082\u306E\u56FD\u99C5","e",34.788611,137.163056],["\u9CE5\u7FBD\u795E\u660E\u793E","j",34.80127,137.101974],["\u5B89\u6CF0\u5BFA","t",34.792561,137.129608],["\u798F\u6CC9\u5BFA","t",34.832672,137.069992],["\u5E38\u798F\u5BFA","t",34.830536,137.014816],["\u6D44\u540D\u5BFA","t",34.84185,137.021362],["\u898B\u5F71\u5C71\u7A74\u5F18\u6CD5","f",34.794975,137.120041],["\u4E2D\u7551\u516B\u5E61\u793E","j",34.872265,137.014618],["\u4E0A\u6C38\u826F\u795E\u660E\u793E","j",34.875057,137.11409],["\u52DD\u5C71\u5BFA","t",34.869911,137.054947],["\u897F\u6797\u5BFA","t",34.842724,137.089752],["\u9AD8\u5009\u795E\u793E","j",34.82534,137.045914],["\u3068\u3046\u3066\u3044\u5C71\u53E4\u58B3","f",34.792233,137.148605],["\u5929\u7AF9\u795E\u793E","j",34.830273,137.059875],["\u702C\u9580\u795E\u793E","j",34.84217,137.09014],["\u82B1\u5CB3\u5BFA","t",34.84331,137.082246],["\u5186\u878D\u5BFA","t",34.831657,137.122818],["\u897F\u798F\u5BFA\u9418\u697C","t",34.800183,137.067962],["\u52DD\u697D\u5BFA","t",34.805219,137.083409],["\u6075\u6BD4\u5BFF\u6D77\u6C34\u6D74\u5834","f",34.777023,137.088707],["\u5BFA\u90E8\u6D77\u6C34\u6D74\u5834","f",34.782768,137.129266],["\u6771\u5411\u5BFA","t",34.86388,137.10584],["\u6D44\u8CE2\u5BFA","t",34.86447,137.05167],["\u4E45\u9EBB\u4E45\u795E\u793E","j",34.87201,137.07049],["\u8CB4\u5E03\u5F4C\u795E\u793E","j",34.883675,137.051468],["\u7C73\u6D25\u795E\u793E","j",34.894932,137.057343],["\u666E\u5143\u5BFA","t",34.815262,137.020798]];var gr={sen:[{na:"\u897F\u5C3E\u7DDA",p:[[18.0195,4.6145,10.7],[18.0054,4.6286,10.8],[17.9913,4.6427,10.9],[17.9772,4.6567,11],[17.9631,4.6708,11.1],[17.949,4.6849,11.1],[17.9349,4.699,11.3],[17.9208,4.7131,11.3],[17.9067,4.7271,11.3],[17.8926,4.7412,11.3],[17.8785,4.7553,11.3],[17.8644,4.7694,11.4],[17.8503,4.7834,11.4],[17.8362,4.7975,11.4],[17.8221,4.8116,11.5],[17.808,4.8257,11.5],[17.7939,4.8397,11.6],[17.7798,4.8538,11.7],[17.7657,4.8679,11.7],[17.7516,4.882,11.7],[17.7375,4.8961,11.8],[17.7235,4.9102,11.8],[17.7095,4.9244,11.8],[17.6956,4.9386,11.7],[17.6817,4.9529,11.6],[17.6678,4.9671,11.5],[17.6538,4.9814,11.4],[17.6397,4.9955,11.3],[17.6254,5.0093,11.3],[17.6107,5.0227,11.2],[17.5959,5.036,11.1],[17.5813,5.0495,11.1],[17.567,5.0634,11],[17.5531,5.0776,11],[17.5391,5.0918,11],[17.5251,5.106,11],[17.5111,5.1202,11],[17.497,5.1343,11],[17.4829,5.1483,11],[17.4688,5.1624,10.9],[17.4546,5.1764,10.9],[17.4405,5.1904,10.9],[17.4263,5.2045,10.9],[17.4121,5.2185,11],[17.398,5.2325,11],[17.3838,5.2465,10.9],[17.3696,5.2605,10.8],[17.3555,5.2745,10.8],[17.3413,5.2885,10.8],[17.3273,5.3027,10.8],[17.3134,5.3169,10.8],[17.2995,5.3312,10.8],[17.2856,5.3455,10.9],[17.2719,5.3599,10.9],[17.2584,5.3746,10.9],[17.2452,5.3895,11],[17.2323,5.4047,11],[17.2198,5.4202,11],[17.2078,5.436,11],[17.1962,5.4522,10.9],[17.1851,5.4688,10.9],[17.1747,5.4857,10.8],[17.1648,5.503,10.7],[17.1554,5.5205,10.6],[17.1464,5.5383,10.5],[17.138,5.5563,10.5],[17.13,5.5746,10.4],[17.1225,5.593,10.4],[17.1155,5.6117,10.3],[17.1091,5.6305,10.3],[17.1031,5.6495,10.3],[17.0973,5.6685,10.3],[17.0918,5.6877,10.3],[17.0867,5.7069,10.3],[17.082,5.7263,10.4],[17.0776,5.7457,10.5],[17.0736,5.7652,10.7],[17.07,5.7848,10.8],[17.0669,5.8045,11],[17.0644,5.8242,11.3],[17.0625,5.844,11.6],[17.0611,5.8639,11.9],[17.0603,5.8838,12.2],[17.0599,5.9037,12.5],[17.06,5.9236,12.8],[17.0606,5.9435,13.2],[17.0618,5.9634,13.5],[17.0634,5.9832,13.8],[17.0656,6.003,14.2],[17.0681,6.0228,14.5],[17.071,6.0425,14.8],[17.0741,6.0622,15.1],[17.0773,6.0818,15.5],[17.0807,6.1015,15.8],[17.084,6.1211,16],[17.0874,6.1407,15.8],[17.0909,6.1604,15.5],[17.0943,6.18,15.1],[17.0978,6.1996,14.8],[17.1012,6.2192,14.5],[17.1046,6.2389,14.2],[17.1081,6.2585,13.8],[17.1115,6.2781,13.5],[17.1149,6.2977,13.2],[17.1184,6.3174,12.8],[17.1218,6.337,12.6],[17.1253,6.3566,12.7],[17.1287,6.3762,13],[17.1321,6.3959,13.3],[17.1356,6.4155,13.6],[17.139,6.4351,13.9],[17.1425,6.4547,14.3],[17.1459,6.4744,14.6],[17.1493,6.494,14.9],[17.1528,6.5136,15.3],[17.1562,6.5333,15.6],[17.1596,6.5529,15.9],[17.1631,6.5725,16.3],[17.1665,6.5921,16.6],[17.17,6.6118,16.9],[17.1734,6.6314,17.2],[17.1768,6.651,17.6],[17.1803,6.6706,17.9],[17.1837,6.6903,18.2],[17.1872,6.7099,18.6],[17.1906,6.7295,18.9],[17.194,6.7491,19.1],[17.1973,6.7688,18.9],[17.2005,6.7884,18.6],[17.2037,6.8081,18.2],[17.207,6.8278,17.9],[17.2102,6.8474,17.6],[17.2134,6.8671,17.2],[17.2166,6.8868,16.9],[17.2198,6.9064,16.6],[17.2232,6.9261,16.3],[17.2268,6.9457,15.9],[17.2305,6.9652,15.6],[17.2343,6.9848,15.3],[17.238,7.0044,14.9],[17.2416,7.024,14.6],[17.2451,7.0436,14.3],[17.2485,7.0632,13.9],[17.252,7.0828,13.6],[17.2555,7.1024,13.3],[17.259,7.1221,13],[17.2624,7.1417,12.6],[17.2659,7.1613,12.3],[17.2694,7.1809,12],[17.2729,7.2005,11.7],[17.2764,7.2201,11.4],[17.2799,7.2398,11.4],[17.2833,7.2594,11.3],[17.2868,7.279,11.2],[17.2903,7.2986,11.2],[17.2938,7.3182,11.1],[17.2973,7.3378,11.1],[17.3007,7.3575,11.1],[17.3042,7.3771,11.1],[17.3077,7.3967,11.1],[17.3112,7.4163,11.1],[17.3147,7.4359,11.1],[17.3182,7.4556,11.1],[17.3216,7.4752,11.1],[17.3251,7.4948,11.2],[17.3286,7.5144,11.2],[17.3321,7.534,11.2],[17.3355,7.5536,11.3],[17.339,7.5733,11.4],[17.3424,7.5929,11.4],[17.3458,7.6125,11.3],[17.3491,7.6322,11.3],[17.3525,7.6518,11.2],[17.3558,7.6715,11.2],[17.3592,7.6911,11.1],[17.3625,7.7107,11.1],[17.3659,7.7304,11.1],[17.3692,7.75,11],[17.3726,7.7697,11],[17.3759,7.7893,11],[17.3793,7.8089,11],[17.3826,7.8286,11],[17.386,7.8482,10.9],[17.3893,7.8679,10.9],[17.3927,7.8875,10.9],[17.396,7.9071,10.9],[17.3994,7.9268,11],[17.4027,7.9464,11],[17.4061,7.9661,11],[17.4094,7.9857,11],[17.4128,8.0053,11],[17.4163,8.025,11],[17.4197,8.0446,11],[17.4232,8.0642,11],[17.4267,8.0838,11.1],[17.4302,8.1034,11.1],[17.4336,8.1231,11.3],[17.4371,8.1427,11.3],[17.4406,8.1623,11.3],[17.4441,8.1819,11.3],[17.4477,8.2015,11.2],[17.4512,8.2211,11.2],[17.4548,8.2407,11.2],[17.4583,8.2603,11.1],[17.4619,8.2799,11.1],[17.4655,8.2995,11.1],[17.469,8.3191,11.2],[17.4726,8.3387,11.2],[17.4761,8.3583,11.1],[17.4796,8.378,11],[17.4831,8.3976,11],[17.4865,8.4172,10.9],[17.49,8.4368,10.9],[17.4934,8.4565,10.9],[17.4969,8.4761,10.9],[17.5003,8.4957,10.9],[17.5037,8.5153,10.9],[17.5072,8.535,10.9],[17.5106,8.5546,10.9],[17.5141,8.5742,10.9],[17.5175,8.5938,10.9],[17.5209,8.6135,10.9],[17.5244,8.6331,11],[17.5278,8.6527,11],[17.5313,8.6723,11.1],[17.5347,8.692,11.1],[17.5382,8.7116,11.2],[17.5416,8.7312,11.2],[17.545,8.7508,11.1],[17.5485,8.7704,10.9],[17.5519,8.7901,10.7],[17.5554,8.8097,10.5],[17.5588,8.8293,10.4],[17.5623,8.8489,10.2],[17.5657,8.8686,10],[17.5691,8.8882,9.8],[17.5726,8.9078,9.6],[17.5762,8.9274,9.4],[17.5798,8.947,9.3],[17.5835,8.9666,9.1],[17.5873,8.9862,9],[17.5909,9.0057,8.8],[17.5943,9.0254,8.7],[17.5977,9.045,8.6],[17.6011,9.0646,8.5],[17.6045,9.0843,8.4],[17.6079,9.1039,8.3],[17.6112,9.1235,8.2],[17.6146,9.1432,8.1],[17.6179,9.1628,8],[17.6213,9.1825,7.8],[17.6246,9.2021,7.7],[17.628,9.2217,7.6],[17.6314,9.2414,7.5],[17.6347,9.261,7.3],[17.6381,9.2807,7.2],[17.6414,9.3003,7.1],[17.6448,9.3199,7],[17.6481,9.3396,6.8],[17.6515,9.3592,6.7],[17.6549,9.3789,6.6],[17.6583,9.3985,6.4],[17.6617,9.4181,6.1],[17.6651,9.4377,5.9],[17.6684,9.4574,5.7],[17.6715,9.4771,5.5],[17.6743,9.4968,5.4],[17.6771,9.5165,5.3],[17.6799,9.5362,5.2],[17.6828,9.5559,5.1],[17.6858,9.5756,5.1],[17.6886,9.5953,5.1],[17.6909,9.6151,5.1],[17.6928,9.6349,5.1],[17.6943,9.6548,5.2],[17.6954,9.6747,5.5],[17.6959,9.6946,5.8],[17.6959,9.7145,6.1],[17.6955,9.7344,6.5],[17.695,9.7543,6.8],[17.6943,9.7742,7.1],[17.6933,9.7941,7.5],[17.692,9.814,7.8],[17.6903,9.8338,8.1],[17.6886,9.8537,8.5],[17.6867,9.8735,8.8],[17.6845,9.8933,9.1],[17.6819,9.913,9.4],[17.6789,9.9327,9.8],[17.6756,9.9524,10.1],[17.6718,9.9719,10.4],[17.6677,9.9914,10.8],[17.663,10.0108,11],[17.658,10.03,11.1],[17.6528,10.0493,11.1],[17.6473,10.0684,11.2],[17.6414,10.0874,11.2],[17.6349,10.1062,11.3],[17.628,10.1249,11.3],[17.6209,10.1435,11.4],[17.6138,10.1621,11.4],[17.6065,10.1806,11.5],[17.5986,10.1989,11.5],[17.5902,10.217,11.6],[17.5813,10.2348,11.6],[17.5721,10.2524,11.6],[17.5627,10.27,11.6],[17.5532,10.2875,11.6],[17.5436,10.305,11.6],[17.5339,10.3224,11.6],[17.524,10.3397,11.6],[17.5139,10.3568,11.6],[17.5037,10.3739,11.6],[17.4934,10.391,11.7],[17.4831,10.4081,11.7],[17.4728,10.4251,11.7],[17.4625,10.4422,11.8],[17.4523,10.4593,11.8],[17.442,10.4763,11.8],[17.4317,10.4934,11.8],[17.4213,10.5104,11.8],[17.411,10.5274,11.8],[17.4006,10.5444,11.7],[17.3901,10.5614,11.7],[17.3797,10.5784,11.7],[17.3695,10.5955,11.7],[17.3594,10.6126,11.7],[17.3495,10.6299,11.7],[17.3397,10.6473,11.8],[17.33,10.6647,11.9],[17.3202,10.6821,11.9],[17.3105,10.6995,11.9],[17.3007,10.7168,11.9],[17.2909,10.7341,11.8],[17.2808,10.7513,11.8],[17.2707,10.7685,11.7],[17.2604,10.7856,11.6],[17.2502,10.8026,11.4],[17.2399,10.8197,11.3],[17.2297,10.8368,11.2],[17.2194,10.8539,11.1],[17.2091,10.871,11.1],[17.1989,10.888,11.1],[17.1886,10.9051,11.1],[17.1783,10.9222,11.1],[17.1681,10.9393,11.1],[17.1578,10.9563,11.1],[17.1476,10.9734,11.1],[17.1373,10.9905,11.1],[17.127,11.0076,11.1],[17.1167,11.0246,11.1],[17.1065,11.0417,11.1],[17.0962,11.0588,11.1],[17.0859,11.0759,11.1],[17.0757,11.0929,11],[17.0654,11.11,11],[17.0551,11.1271,11],[17.0449,11.1442,11],[17.0346,11.1612,11],[17.0243,11.1783,11],[17.014,11.1954,10.9],[17.0038,11.2125,10.9],[16.9936,11.2296,10.9],[16.9834,11.2467,10.9],[16.9732,11.2638,10.9],[16.9631,11.281,10.8],[16.9529,11.2981,10.8],[16.9427,11.3152,10.8],[16.9325,11.3323,10.8],[16.9223,11.3495,10.8],[16.9121,11.3666,10.8],[16.902,11.3837,10.8],[16.8918,11.4008,10.8],[16.8816,11.418,10.8],[16.8714,11.4351,10.8],[16.8612,11.4522,10.8],[16.8511,11.4693,10.8],[16.8409,11.4865,10.8],[16.8307,11.5036,10.8],[16.8205,11.5207,10.8],[16.8103,11.5379,10.8],[16.8001,11.555,10.8],[16.79,11.5721,10.8],[16.7798,11.5892,10.8],[16.7696,11.6064,10.8],[16.7594,11.6235,10.8],[16.7492,11.6406,10.8],[16.7391,11.6577,10.8],[16.7289,11.6749,10.8],[16.7187,11.692,10.7],[16.7085,11.7091,10.7],[16.6983,11.7262,10.7],[16.6881,11.7433,10.7],[16.6779,11.7604,10.7],[16.6677,11.7775,10.7],[16.6574,11.7947,10.7],[16.6472,11.8118,10.7],[16.637,11.8289,10.7],[16.6268,11.846,10.7],[16.6166,11.8631,10.7],[16.6064,11.8802,10.7],[16.5962,11.8973,10.7],[16.586,11.9144,10.7],[16.5758,11.9315,10.7],[16.5656,11.9486,10.7],[16.5553,11.9657,10.7],[16.5451,11.9829,10.7],[16.5349,12,10.7],[16.5247,12.017,10.7],[16.5143,12.0341,10.7],[16.504,12.0511,10.7],[16.4936,12.0681,10.7],[16.4831,12.0851,10.7],[16.4727,12.1021,10.6],[16.4623,12.119,10.6],[16.4519,12.136,10.6],[16.4415,12.153,10.6],[16.4311,12.17,10.5],[16.4208,12.1871,10.5],[16.4106,12.2042,10.5],[16.4004,12.2213,10.4],[16.3904,12.2385,10.4],[16.3802,12.2557,10.4],[16.37,12.2727,10.3],[16.3596,12.2898,10.3],[16.3493,12.3068,10.3],[16.3389,12.3238,10.2],[16.3285,12.3408,10.2],[16.3181,12.3578,10.2],[16.3077,12.3748,10.2],[16.2974,12.3918,10.2],[16.287,12.4088,10.2],[16.2766,12.4258,10.1],[16.2662,12.4428,10.1],[16.2558,12.4598,10.1],[16.2455,12.4768,10.1],[16.2351,12.4938,10.1],[16.2247,12.5109,10.1],[16.2143,12.5279,10],[16.2039,12.5449,10],[16.1936,12.5619,10],[16.1832,12.5789,10],[16.1729,12.596,10],[16.1626,12.613,10],[16.1523,12.6301,10],[16.142,12.6471,10],[16.1317,12.6642,10],[16.1214,12.6813,10],[16.1111,12.6983,10],[16.1008,12.7154,10],[16.0906,12.7324,10.1],[16.0803,12.7495,10.1],[16.0702,12.7667,10.1],[16.0602,12.7839,10.1],[16.0503,12.8012,10.1],[16.0405,12.8185,10.1],[16.0307,12.8359,10.1],[16.0208,12.8532,10.1],[16.011,12.8705,10.1],[16.0011,12.8879,10.1],[15.9913,12.9052,10],[15.9813,12.9224,10],[15.9712,12.9396,10],[15.9608,12.9566,9.9],[15.9504,12.9736,9.9],[15.94,12.9905,9.9],[15.9295,13.0075,9.9],[15.9191,13.0245,9.9],[15.9086,13.0414,9.9],[15.8982,13.0584,9.9],[15.8878,13.0754,9.9],[15.8773,13.0924,9.9],[15.8669,13.1094,9.9],[15.8566,13.1264,9.9],[15.8464,13.1435,9.9],[15.8363,13.1607,9.9],[15.8262,13.1779,9.9],[15.8161,13.195,9.9],[15.8059,13.2121,9.9],[15.7956,13.2292,9.9],[15.7854,13.2463,9.9],[15.7751,13.2634,9.9],[15.7648,13.2804,10],[15.7545,13.2975,10],[15.7443,13.3146,10],[15.734,13.3316,10],[15.7237,13.3487,10],[15.7134,13.3658,10],[15.7031,13.3828,10],[15.6929,13.3999,10],[15.6826,13.417,10],[15.6723,13.4341,10],[15.662,13.4511,9.9],[15.6518,13.4682,9.9],[15.6415,13.4853,9.9],[15.6312,13.5023,9.9],[15.6209,13.5194,9.8],[15.6106,13.5365,9.8],[15.6004,13.5535,9.7],[15.5901,13.5706,9.7],[15.5798,13.5877,9.7],[15.5695,13.6047,9.6],[15.5592,13.6218,9.6],[15.549,13.6389,9.6],[15.5387,13.6559,9.5],[15.5284,13.673,9.5],[15.5181,13.6901,9.5],[15.5079,13.7072,9.5],[15.4976,13.7242,9.5],[15.4874,13.7413,9.5],[15.4772,13.7584,9.5],[15.4669,13.7755,9.5],[15.4567,13.7926,9.5],[15.4465,13.8097,9.5],[15.4363,13.8268,9.5],[15.426,13.8439,9.6],[15.4158,13.861,9.7],[15.4056,13.8781,9.8],[15.3953,13.8952,9.9],[15.3851,13.9123,10],[15.3749,13.9294,10],[15.3646,13.9465,9.8],[15.3543,13.9635,9.5],[15.344,13.9806,9.1],[15.3337,13.9977,8.8],[15.3235,14.0148,8.5],[15.3132,14.0319,8.2],[15.303,14.049,7.8],[15.2928,14.0661,7.5],[15.2826,14.0832,7.2],[15.2724,14.1003,6.8],[15.2622,14.1174,6.5],[15.2519,14.1345,6.2],[15.2417,14.1516,5.8],[15.2314,14.1686,5.5],[15.2212,14.1857,5.2],[15.2109,14.2028,4.9],[15.2008,14.22,4.5],[15.1908,14.2372,4.2],[15.1811,14.2546,3.9],[15.1717,14.2721,3.5],[15.1624,14.2898,3.2],[15.1533,14.3075,2.9],[15.1444,14.3253,2.6],[15.1358,14.3433,2.4],[15.1276,14.3615,2.3],[15.1199,14.3798,2.3],[15.1126,14.3983,2.2],[15.1057,14.417,2.3],[15.0992,14.4358,2.3],[15.0933,14.4549,2.3],[15.088,14.474,2.3],[15.0833,14.4934,2.2],[15.0791,14.5128,2.2],[15.0754,14.5324,2.2],[15.0722,14.5521,2.1],[15.0695,14.5718,2.1],[15.0672,14.5916,2.1],[15.0652,14.6114,2.1],[15.0634,14.6312,2.1],[15.0616,14.6511,2.2],[15.06,14.6709,2.2],[15.0584,14.6908,2.1],[15.0568,14.7106,2.1],[15.0552,14.7305,2],[15.0537,14.7504,2],[15.0521,14.7702,2],[15.0505,14.7901,2],[15.0489,14.81,2],[15.0474,14.8298,2],[15.0458,14.8497,2.1],[15.0442,14.8695,2.1],[15.0427,14.8894,2],[15.0411,14.9093,2],[15.0395,14.9291,2],[15.038,14.949,2],[15.0364,14.9689,2],[15.0348,14.9887,2],[15.0332,15.0086,2.2],[15.0315,15.0284,2.3],[15.0299,15.0483,2.4],[15.0282,15.0681,2.3],[15.0266,15.088,2.3],[15.0249,15.1079,2.3],[15.0233,15.1277,2.3],[15.0217,15.1476,2.3],[15.0201,15.1674,2.4],[15.0185,15.1873,2.3],[15.0169,15.2071,2.3],[15.0152,15.227,2.3],[15.0135,15.2468,2.3],[15.0118,15.2667,2.3],[15.0101,15.2866,2.4],[15.0085,15.3064,2.4],[15.0069,15.3263,2.4],[15.0054,15.3461,2.5],[15.0039,15.366,2.6],[15.0024,15.3859,2.6],[15.0008,15.4057,2.6],[14.9993,15.4256,2.6],[14.9977,15.4455,2.6],[14.9962,15.4653,2.7],[14.9946,15.4852,2.7],[14.993,15.5051,2.7],[14.9915,15.5249,2.7],[14.9899,15.5448,2.7],[14.9883,15.5646,2.7],[14.9867,15.5845,2.6],[14.985,15.6044,2.6],[14.9833,15.6242,2.6],[14.9816,15.644,2.6],[14.9798,15.6639,2.6],[14.9781,15.6837,2.5],[14.9763,15.7036,2.5],[14.9745,15.7234,2.4],[14.9728,15.7433,2.4],[14.9711,15.7631,2.3],[14.9695,15.783,2.3],[14.9679,15.8028,2.3],[14.9663,15.8227,2.2],[14.9646,15.8426,2.2],[14.963,15.8624,2.2],[14.9614,15.8823,2.2],[14.9598,15.9021,2.2],[14.9582,15.922,2.2],[14.9566,15.9419,2.2],[14.955,15.9617,2.3],[14.9534,15.9816,2.4],[14.9518,16.0014,2.4],[14.9502,16.0213,2.5],[14.9484,16.0411,2.5],[14.9463,16.061,2.5],[14.9441,16.0808,2.5],[14.9419,16.1006,2.6],[14.9399,16.1204,2.6],[14.938,16.1402,2.7],[14.9363,16.1601,2.9],[14.9346,16.1799,2.9],[14.933,16.1998,2.9],[14.9313,16.2196,2.9],[14.9297,16.2395,2.8],[14.9281,16.2593,2.7],[14.9267,16.2792,2.5],[14.9254,16.2991,2.4],[14.9244,16.319,2.3],[14.9233,16.3389,2.2],[14.9223,16.3588,2.1],[14.9213,16.3787,2.1],[14.9203,16.3986,2.1],[14.9195,16.4185,2.1],[14.9189,16.4384,2.1],[14.9186,16.4583,2.2],[14.9188,16.4782,2.2],[14.9198,16.4981,2.2],[14.9216,16.5179,2.2],[14.9244,16.5376,2.2],[14.9279,16.5571,2.3],[14.9322,16.5766,2.3],[14.9373,16.5958,2.4],[14.9433,16.6147,2.5],[14.95,16.6335,2.5],[14.9575,16.6519,2.6],[14.9656,16.6701,2.7],[14.9745,16.6879,2.8],[14.9842,16.7052,2.9],[14.9947,16.7221,3.1],[15.0058,16.7387,3.3],[15.0175,16.7548,3.3],[15.0298,16.7704,3.3],[15.0428,16.7854,3.3],[15.0565,16.7998,3.1],[15.0708,16.8137,3],[15.0854,16.8272,2.8],[15.1005,16.8402,2.7],[15.1161,16.8524,2.7],[15.1325,16.8637,2.6],[15.1494,16.8742,2.6],[15.1667,16.884,2.6],[15.1843,16.8932,2.6],[15.2023,16.9017,2.6],[15.2206,16.9093,2.6],[15.2393,16.9161,2.7],[15.2583,16.922,2.7],[15.2775,16.9272,2.7],[15.2969,16.932,2.7],[15.3163,16.9365,2.7],[15.3357,16.9408,2.6],[15.3552,16.9451,2.6],[15.3747,16.9493,2.6],[15.3941,16.9534,2.6],[15.4136,16.9576,2.6],[15.4331,16.9618,2.6],[15.4526,16.966,2.7],[15.4721,16.9702,2.7],[15.4916,16.9743,2.6],[15.511,16.9785,2.6],[15.5305,16.9827,2.6],[15.55,16.9869,2.6],[15.5695,16.9911,2.6],[15.589,16.9953,2.5],[15.6084,16.9994,2.6],[15.6279,17.0036,2.6],[15.6474,17.0078,2.6],[15.6669,17.012,2.5],[15.6864,17.0161,2.4],[15.7059,17.0203,2.4],[15.7253,17.0244,2.4],[15.7448,17.0286,2.4],[15.7643,17.0327,2.4],[15.7838,17.0369,2.3],[15.8033,17.041,2.3],[15.8228,17.0452,2.2],[15.8423,17.0493,2.2],[15.8617,17.0535,2.2],[15.8812,17.0577,2.2],[15.9007,17.0618,2.3],[15.9202,17.066,2.3],[15.9397,17.0701,2.2],[15.9592,17.0743,2.2],[15.9787,17.0785,2.2],[15.9981,17.0826,2.2],[16.0176,17.0868,2.2],[16.0371,17.0909,2.3],[16.0566,17.0951,2.3],[16.0761,17.0992,2.3],[16.0956,17.1033,2.2],[16.1151,17.1075,2.2],[16.1346,17.1116,2.2],[16.154,17.1158,2.3],[16.1735,17.1199,2.3],[16.193,17.1241,2.4],[16.2125,17.1282,2.3],[16.232,17.1324,2.3],[16.2515,17.1365,2.3],[16.271,17.1407,2.3],[16.2905,17.1448,2.4],[16.31,17.149,2.4],[16.3294,17.1531,2.4],[16.3489,17.1572,2.4],[16.3684,17.1614,2.4],[16.3879,17.1655,2.4],[16.4074,17.1697,2.4],[16.4269,17.1738,2.4],[16.4464,17.178,2.4],[16.4659,17.1821,2.4],[16.4853,17.1863,2.5],[16.5048,17.1904,2.5],[16.5243,17.1946,2.6],[16.5438,17.1987,2.5],[16.5633,17.2029,2.5],[16.5828,17.207,2.5],[16.6023,17.2111,2.6],[16.6218,17.2153,2.6],[16.6413,17.2194,2.6],[16.6607,17.2236,2.7],[16.6802,17.2277,2.7],[16.6997,17.2319,2.7],[16.7192,17.236,2.7],[16.7387,17.2402,2.8],[16.7582,17.2443,2.8],[16.7777,17.2484,2.8],[16.7972,17.2526,2.8],[16.8167,17.2567,2.8],[16.8361,17.2609,2.9],[16.8556,17.265,2.9],[16.8751,17.2691,3],[16.8946,17.2733,3],[16.9141,17.2774,3],[16.9336,17.2816,3],[16.9531,17.2857,3.1],[16.9726,17.2898,3.1],[16.9921,17.294,3],[17.0115,17.2981,3],[17.031,17.3022,3],[17.0505,17.3064,3],[17.07,17.3105,3],[17.0895,17.3146,3],[17.109,17.3187,3.1],[17.1285,17.3229,3.1],[17.148,17.327,3.1],[17.1675,17.3311,3.1],[17.187,17.3353,3.1],[17.2065,17.3394,3.1],[17.226,17.3435,3.1],[17.2454,17.3477,3],[17.2649,17.3518,3],[17.2844,17.3559,3],[17.3039,17.36,3],[17.3234,17.3642,3],[17.3429,17.3683,3],[17.3624,17.3724,3],[17.3819,17.3766,3],[17.4014,17.3807,2.9],[17.4209,17.3849,2.9],[17.4403,17.3891,3],[17.4598,17.3933,3],[17.4793,17.3975,3],[17.4988,17.4018,3.1],[17.5182,17.406,3.2],[17.5377,17.4102,3.3],[17.5572,17.4144,3.3],[17.5766,17.4186,3.4],[17.5961,17.4228,3.5],[17.6156,17.427,3.5],[17.6351,17.4312,3.6],[17.6545,17.4355,3.6],[17.674,17.4397,3.7],[17.6935,17.4439,3.7],[17.713,17.4481,3.7],[17.7324,17.4523,3.8],[17.7519,17.4565,3.9],[17.7714,17.4607,4.1],[17.7908,17.465,4.3],[17.8103,17.4694,4.5],[17.8297,17.474,4.5],[17.849,17.4788,4.3],[17.8682,17.484,4.1],[17.8874,17.4895,4.1],[17.9064,17.4954,4.1],[17.9253,17.5017,4.1],[17.944,17.5084,4.1],[17.9626,17.5156,4.1],[17.981,17.5232,4.3],[17.9993,17.531,4.5],[18.0175,17.5392,4.4],[18.0355,17.5477,4.3],[18.0533,17.5566,4.5],[18.0709,17.5659,4.6],[18.0883,17.5756,4.7],[18.1053,17.5859,4.9],[18.1222,17.5964,5.3],[18.139,17.6072,5.6],[18.1558,17.6179,5.9],[18.1726,17.6287,6.3],[18.1893,17.6394,6.6],[18.2061,17.6502,6.9],[18.2228,17.661,7.3],[18.2395,17.6719,7.6],[18.2562,17.6829,7.9],[18.2728,17.6938,8.2],[18.2894,17.7048,8.6],[18.3061,17.7158,8.9],[18.3227,17.7267,9.2],[18.3393,17.7377,9.6],[18.356,17.7487,9.9],[18.3726,17.7596,10.2],[18.3892,17.7706,10.6],[18.4059,17.7816,10.9],[18.4225,17.7925,11.1],[18.4391,17.8035,10.9],[18.4558,17.8145,10.6],[18.4724,17.8254,10.2],[18.489,17.8364,9.9],[18.5057,17.8474,9.7],[18.5223,17.8583,9.6],[18.5389,17.8693,9.7],[18.5556,17.8802,9.9],[18.5724,17.891,10],[18.5891,17.9018,10.2],[18.6059,17.9125,10.4],[18.6227,17.9232,10.7],[18.6395,17.9339,10.9],[18.6561,17.9449,11.2],[18.6726,17.9561,11.5],[18.689,17.9674,11.8],[18.7053,17.9789,12.1],[18.7217,17.9902,12.3],[18.7382,18.0014,12.1],[18.7548,18.0124,11.8],[18.7714,18.0234,11.5],[18.788,18.0343,11.1],[18.8047,18.0453,10.8],[18.8213,18.0562,10.5],[18.838,18.0672,10.2],[18.8546,18.0782,9.8],[18.8713,18.0891,9.5],[18.8879,18.1001,9.2],[18.9045,18.111,8.8],[18.9212,18.122,8.5],[18.9378,18.1329,8.2],[18.9545,18.1439,7.8],[18.971,18.1549,7.5],[18.9875,18.1662,7.2],[19.0036,18.1778,6.9],[19.0195,18.1899,6.5],[19.035,18.2023,6.2],[19.0502,18.2152,5.9],[19.0651,18.2284,5.5],[19.0798,18.2419,5.2],[19.0942,18.2556,4.9],[19.1083,18.2696,4.6],[19.1221,18.284,4.3],[19.1356,18.2987,4.1],[19.1486,18.3137,4],[19.1611,18.3292,3.9],[19.1732,18.345,3.8],[19.1849,18.3612,3.8],[19.1961,18.3776,3.7],[19.2068,18.3944,3.7],[19.217,18.4115,3.7],[19.2268,18.4288,3.6],[19.2363,18.4463,3.5],[19.2457,18.4639,3.5],[19.2547,18.4817,3.4],[19.2633,18.4996,3.4],[19.2712,18.5179,3.3],[19.2786,18.5364,3.3],[19.2854,18.5551,3.3],[19.2917,18.574,3.2],[19.2975,18.593,3.2],[19.3027,18.6122,3.2],[19.3075,18.6315,3.2],[19.3121,18.6509,3.2],[19.3164,18.6704,3.2],[19.3203,18.6899,3.2],[19.3235,18.7095,3.2],[19.3261,18.7293,3.2],[19.328,18.7491,3.3],[19.3294,18.7689,3.2],[19.3304,18.7888,3.1],[19.331,18.8087,3],[19.3313,18.8287,2.9],[19.3312,18.8486,2.9],[19.3306,18.8685,2.8],[19.3294,18.8883,2.8],[19.3275,18.9082,2.8],[19.3251,18.9279,2.8],[19.3223,18.9476,2.8],[19.319,18.9673,2.9],[19.3153,18.9868,2.8],[19.3112,19.0063,2.8],[19.3069,19.0258,2.8],[19.3025,19.0452,2.7],[19.298,19.0646,2.7],[19.2934,19.084,2.7],[19.2887,19.1034,2.7],[19.284,19.1227,2.7],[19.2792,19.1421,2.7],[19.2744,19.1614,2.7],[19.2693,19.1807,2.7],[19.2641,19.1999,2.7],[19.2589,19.2191,2.7],[19.2536,19.2383,2.6],[19.2483,19.2575,2.6],[19.2431,19.2768,2.6],[19.2381,19.2961,2.7],[19.2334,19.3154,2.7],[19.2288,19.3348,2.7],[19.2243,19.3542,2.8],[19.2197,19.3736,2.8],[19.2149,19.3929,2.8],[19.2099,19.4122,2.7],[19.2046,19.4314,2.6],[19.1991,19.4506,2.5],[19.1937,19.4697,2.5],[19.1882,19.4889,2.4],[19.1828,19.5081,2.4],[19.1774,19.5272,2.3],[19.172,19.5464,2.3],[19.1667,19.5656,2.3],[19.1616,19.5849,2.2],[19.1564,19.6041,2.2],[19.1514,19.6234,2.2],[19.1464,19.6427,2.2],[19.1414,19.662,2.3],[19.1365,19.6813,2.2],[19.1316,19.7006,2.2],[19.1267,19.7199,2.2],[19.1218,19.7392,2.3],[19.117,19.7586,2.3],[19.1124,19.7779,2.3],[19.1078,19.7973,2.3],[19.1032,19.8167,2.2],[19.0987,19.8361,2.2],[19.0941,19.8555,2.2],[19.0896,19.8749,2.2],[19.085,19.8943,2.3],[19.0803,19.9137,2.3],[19.0756,19.933,2.3],[19.0708,19.9524,2.2],[19.0659,19.9717,2.2],[19.0611,19.991,2.1],[19.0563,20.0103,2.1],[19.0514,20.0297,2],[19.0466,20.049,1.9],[19.0418,20.0683,1.9],[19.037,20.0877,1.9],[19.0322,20.107,1.9],[19.0274,20.1263,1.8],[19.0225,20.1457,1.8],[19.0177,20.165,1.8],[19.0129,20.1843,1.8],[19.0081,20.2037,1.8],[19.0033,20.223,1.9],[18.9984,20.2423,1.9],[18.9936,20.2617,1.9],[18.9888,20.281,1.8],[18.9839,20.3003,1.8],[18.9791,20.3196,1.8],[18.9742,20.339,1.8],[18.9693,20.3583,1.8],[18.9645,20.3776,1.8],[18.9596,20.3969,1.8],[18.9548,20.4163,1.8],[18.9499,20.4356,1.7],[18.9451,20.4549,1.6],[18.9402,20.4742,1.6],[18.9354,20.4936,1.6],[18.9305,20.5129,1.6],[18.9257,20.5322,1.6],[18.9209,20.5516,1.6],[18.9161,20.5709,1.7],[18.9114,20.5902,1.9],[18.9066,20.6096,1.9],[18.9018,20.6289,1.7],[18.897,20.6483,1.6],[18.8922,20.6676,1.6],[18.8874,20.6869,1.5],[18.8826,20.7063,1.5],[18.8777,20.7256,1.5],[18.8728,20.7449,1.4],[18.8679,20.7642,1.4],[18.863,20.7835,1.4],[18.8581,20.8028,1.3],[18.8532,20.8222,1.3],[18.8483,20.8415,1.3],[18.8434,20.8608,1.4],[18.8385,20.8801,1.4],[18.8336,20.8994,1.4],[18.8287,20.9187,1.4],[18.8238,20.938,1.5],[18.8189,20.9573,1.6],[18.814,20.9767,1.6],[18.8091,20.996,1.5],[18.8041,21.0153,1.4],[18.7992,21.0346,1.4],[18.7943,21.0539,1.4],[18.7894,21.0732,1.4],[18.7845,21.0925,1.4],[18.7797,21.1118,1.3],[18.7748,21.1311,1.3],[18.7699,21.1505,1.3],[18.765,21.1698,1.3],[18.7602,21.1891,1.3],[18.7553,21.2084,1.3],[18.7504,21.2277,1.3],[18.7455,21.2471,1.3],[18.7407,21.2664,1.3],[18.7358,21.2857,1.3],[18.7309,21.305,1.3],[18.7261,21.3243,1.3],[18.7212,21.3437,1.4],[18.7163,21.363,1.4],[18.7114,21.3823,1.4],[18.7066,21.4016,1.3],[18.7017,21.4209,1.3],[18.6968,21.4403,1.2],[18.692,21.4596,1.2],[18.6871,21.4789,1.2],[18.6822,21.4982,1.2],[18.6773,21.5175,1.2],[18.6725,21.5369,1.2],[18.6676,21.5562,1.2],[18.6627,21.5755,1.2],[18.6578,21.5948,1.2],[18.653,21.6141,1.2],[18.6481,21.6334,1.2],[18.6432,21.6528,1.2],[18.6384,21.6721,1.2],[18.6335,21.6914,1.2],[18.6286,21.7107,1.3],[18.6238,21.7301,1.3],[18.6189,21.7494,1.4],[18.6142,21.7687,1.5],[18.6094,21.7881,1.5],[18.6047,21.8074,1.5],[18.6,21.8268,1.5],[18.5952,21.8461,1.6],[18.5905,21.8655,1.6],[18.5858,21.8849,1.6],[18.581,21.9042,1.6],[18.5763,21.9236,1.7],[18.5716,21.9429,1.7],[18.5668,21.9623,1.8],[18.5621,21.9816,1.8],[18.5573,22.001,1.8],[18.5525,22.0203,1.8],[18.5477,22.0396,1.9],[18.5429,22.059,1.8],[18.538,22.0783,1.8],[18.5332,22.0976,1.8],[18.5284,22.1169,1.8],[18.5235,22.1363,1.8],[18.5187,22.1556,1.8],[18.5139,22.1749,1.8],[18.509,22.1943,1.9],[18.5042,22.2136,1.8],[18.4993,22.2329,1.7],[18.4945,22.2522,1.6],[18.4897,22.2716,1.6],[18.4848,22.2909,1.5],[18.48,22.3102,1.5],[18.4752,22.3296,1.4],[18.4703,22.3489,1.5],[18.4655,22.3682,1.5],[18.4606,22.3875,1.4],[18.4558,22.4069,1.4],[18.4509,22.4262,1.4],[18.4461,22.4455,1.4],[18.4412,22.4648,1.4],[18.4363,22.4842,1.5],[18.4315,22.5035,1.5],[18.4266,22.5228,1.5],[18.4218,22.5421,1.5],[18.4169,22.5614,1.5],[18.4121,22.5808,1.4],[18.4072,22.6001,1.4],[18.4023,22.6194,1.4],[18.3975,22.6387,1.5],[18.3926,22.6581,1.4],[18.3878,22.6774,1.3],[18.3829,22.6967,1.1],[18.378,22.716,1],[18.3732,22.7354,.9],[18.3683,22.7547,.9],[18.3635,22.774,.8],[18.3586,22.7933,.8],[18.3537,22.8126,.8],[18.3489,22.832,.8],[18.344,22.8513,.8],[18.3392,22.8706,.8],[18.3343,22.8899,.8],[18.3295,22.9093,.7],[18.3246,22.9286,.8],[18.3197,22.9479,.8],[18.3149,22.9672,.8],[18.31,22.9866,.8],[18.3052,23.0059,.7],[18.3004,23.0252,.7],[18.2956,23.0445,.8],[18.2908,23.0639,.8],[18.2859,23.0832,.9],[18.2811,23.1026,.9],[18.2763,23.1219,.9],[18.2715,23.1412,.9],[18.2667,23.1606,.9],[18.2619,23.1799,.9],[18.2571,23.1992,.9],[18.2523,23.2186,.9],[18.2475,23.2379,.9],[18.2427,23.2572,.9],[18.2379,23.2766,.9],[18.233,23.2959,.9],[18.2282,23.3152,.9],[18.2234,23.3346,.9],[18.2185,23.3539,1],[18.2136,23.3732,.9],[18.2088,23.3925,1],[18.2039,23.4118,1],[18.199,23.4312,1],[18.1941,23.4505,1.1],[18.1893,23.4698,1.2],[18.1844,23.4891,1.1],[18.1795,23.5084,1],[18.1746,23.5277,.9],[18.1698,23.5471,.9],[18.1649,23.5664,.9],[18.1601,23.5857,.8],[18.1554,23.6051,.8],[18.1506,23.6244,.9],[18.1459,23.6438,.8],[18.1412,23.6632,.8],[18.1366,23.6825,.8],[18.1321,23.702,.9],[18.1279,23.7214,.9],[18.1241,23.741,.9],[18.1206,23.7606,.9],[18.1173,23.7802,.8],[18.1144,23.7999,.8],[18.1121,23.8197,.8],[18.1103,23.8395,.9],[18.1089,23.8594,.9],[18.1078,23.8793,.8],[18.1071,23.8992,.7],[18.1069,23.9191,.7],[18.1074,23.939,.6],[18.1084,23.9589,.6],[18.1099,23.9787,.7],[18.1119,23.9985,.7],[18.1145,24.0183,.8],[18.1176,24.0379,.9],[18.1211,24.0575,1],[18.1252,24.077,1],[18.1296,24.0964,1],[18.1345,24.1158,1],[18.1395,24.135,1.1],[18.1447,24.1543,1],[18.1498,24.1735,1],[18.155,24.1928,1],[18.1602,24.212,1],[18.1654,24.2312,1.1],[18.1705,24.2505,1.2],[18.1757,24.2697,1.2],[18.1809,24.289,1.2],[18.186,24.3082,1.1],[18.1912,24.3275,1],[18.1964,24.3467,1],[18.2015,24.3659,1],[18.2067,24.3852,1],[18.2118,24.4044,1],[18.217,24.4237,1],[18.2221,24.4429,1.1],[18.2272,24.4622,1.1],[18.2323,24.4815,1.1],[18.2374,24.5007,1.2],[18.2424,24.52,1.2],[18.2475,24.5393,1.2],[18.2526,24.5585,1.2],[18.2576,24.5778,1.2],[18.2627,24.5971,1.2],[18.2678,24.6164,1.1],[18.2728,24.6356,1.1],[18.278,24.6549,1.1],[18.2831,24.6741,1.1],[18.2882,24.6934,1.1],[18.2933,24.7126,1.2],[18.2985,24.7319,1.2],[18.3036,24.7511,1.2],[18.3087,24.7704,1.2],[18.3139,24.7896,1.2],[18.319,24.8089,1.3],[18.3241,24.8282,1.3],[18.3292,24.8474,1.3],[18.3344,24.8667,1.2],[18.3395,24.8859,1.2],[18.3446,24.9052,1.2],[18.3497,24.9244,1.2],[18.3549,24.9437,1.2],[18.36,24.9629,1.2],[18.3651,24.9822,1.2],[18.3702,25.0014,1.2],[18.3754,25.0207,1.2],[18.3805,25.0399,1.2],[18.3857,25.0592,1.2],[18.3908,25.0784,1.2],[18.3959,25.0977,1.2],[18.4011,25.1169,1.2],[18.4062,25.1362,1.3],[18.4113,25.1554,1.3],[18.4165,25.1747,1.4],[18.4216,25.1939,1.4],[18.4268,25.2132,1.4],[18.4319,25.2324,1.4],[18.437,25.2517,1.4],[18.4422,25.2709,1.3],[18.4473,25.2902,1.3],[18.4524,25.3094,1.3],[18.4576,25.3287,1.3],[18.4627,25.3479,1.3],[18.4679,25.3672,1.3],[18.473,25.3864,1.3],[18.4781,25.4057,1.4],[18.4833,25.4249,1.3],[18.4884,25.4442,1.3],[18.4935,25.4634,1.4],[18.4987,25.4827,1.4],[18.5038,25.5019,1.4],[18.509,25.5212,1.4],[18.5141,25.5404,1.4],[18.5192,25.5597,1.4],[18.5244,25.5789,1.4],[18.5295,25.5982,1.4],[18.5346,25.6175,1.5],[18.5398,25.6367,1.5],[18.5449,25.656,1.4],[18.55,25.6752,1.4],[18.5552,25.6945,1.4],[18.5603,25.7137,1.4],[18.5655,25.733,1.3],[18.5706,25.7522,1.2],[18.5757,25.7715,1.1],[18.5809,25.7907,1.1],[18.586,25.81,1.1],[18.5911,25.8292,1],[18.5963,25.8485,1],[18.6014,25.8677,1],[18.6066,25.887,1.1],[18.6117,25.9062,1.1],[18.6168,25.9255,1],[18.622,25.9447,1],[18.6271,25.964,1],[18.6322,25.9832,.9],[18.6374,26.0025,.9],[18.6425,26.0217,.9],[18.6476,26.041,.9],[18.6528,26.0602,.8],[18.6579,26.0795,.8],[18.6631,26.0987,.8],[18.6682,26.118,.8],[18.6734,26.1372,.9],[18.6784,26.1565,.9],[18.6835,26.1758,.9],[18.6885,26.195,1],[18.6934,26.2143,1],[18.6984,26.2336,1],[18.7034,26.2529,.9],[18.7085,26.2722,.9],[18.7136,26.2914,.8],[18.7188,26.3107,.8],[18.724,26.3299,.8],[18.7292,26.3492,.8],[18.7343,26.3684,.8],[18.7395,26.3876,.8],[18.7447,26.4069,.8],[18.7499,26.4261,.9],[18.7551,26.4453,.9],[18.7602,26.4646,.9],[18.7654,26.4838,1],[18.7705,26.5031,1],[18.7756,26.5224,.9],[18.7807,26.5416,.9],[18.7858,26.5609,.9],[18.7909,26.5801,.9],[18.796,26.5994,1],[18.801,26.6187,.9],[18.8061,26.6379,.9],[18.8112,26.6572,.9],[18.8163,26.6765,.9],[18.8214,26.6957,.9],[18.8265,26.715,.9],[18.8316,26.7342,.9],[18.8367,26.7535,.9],[18.8418,26.7728,.9],[18.8469,26.792,.9],[18.852,26.8113,.9],[18.8571,26.8306,.8],[18.8622,26.8498,.9],[18.8674,26.869,.9],[18.8726,26.8883,.9],[18.8778,26.9075,.9],[18.883,26.9267,.9],[18.8882,26.946,.9],[18.8934,26.9652,.9],[18.8986,26.9844,.9],[18.9038,27.0037,.8],[18.9089,27.0229,.8],[18.914,27.0422,.8],[18.919,27.0615,.8],[18.9241,27.0807,.8],[18.9292,27.1,.8],[18.9344,27.1192,.7],[18.9398,27.1384,.7],[18.9457,27.1574,.7],[18.952,27.1763,.8],[18.9585,27.1951,.8],[18.9655,27.2138,.9],[18.9731,27.2322,.9],[18.9815,27.2502,1],[18.9909,27.2677,1.1],[19.0014,27.2846,1.3],[19.0128,27.3008,1.3],[19.0252,27.3163,1.3],[19.0386,27.3309,1.3],[19.0529,27.3446,1.3],[19.0681,27.3574,1.2],[19.0838,27.3695,1.1]],st:"0000000000000000000000000000000000000000000000000000000000000000000000000000000000011001110000111111111111111111111111111111111000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111111100000001100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000011111111111111111110000000000000000110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000",eki:[["\u7C73\u6D25",58],["\u685C\u753A\u524D",203],["\u897F\u5C3E\u53E3",315],["\u897F\u5C3E",401],["\u798F\u5730",637],["\u4E0A\u6A2A\u9808\u8CC0",949],["\u5409\u826F\u5409\u7530",1362]]},{na:"\u84B2\u90E1\u7DDA",p:[[18.916,27.4045,1.4],[18.9359,27.4056,1.5],[18.9558,27.4067,1.5],[18.9757,27.4078,1.6],[18.9956,27.4089,1.5],[19.0155,27.4101,1.5],[19.0354,27.4114,1.4],[19.0552,27.4128,1.3],[19.0751,27.4144,1.2],[19.0949,27.4161,1.2],[19.1148,27.4178,1.2],[19.1346,27.4195,1.2],[19.1545,27.4212,1.2],[19.1743,27.4229,1.3],[19.1942,27.4246,1.3],[19.214,27.4263,1.4],[19.2339,27.4281,1.4],[19.2538,27.4297,1.5],[19.2736,27.4312,1.5],[19.2935,27.4325,1.6],[19.3134,27.4336,1.7],[19.3333,27.4346,1.7],[19.3532,27.4355,1.8],[19.3731,27.4363,1.9],[19.393,27.4369,2],[19.4129,27.4372,2],[19.4328,27.4374,2.2],[19.4528,27.4373,2.3],[19.4727,27.4369,2.3],[19.4926,27.4363,2.3],[19.5125,27.4357,2.1],[19.5324,27.4348,1.9],[19.5523,27.4338,1.8],[19.5722,27.4327,1.8],[19.5921,27.4315,1.8],[19.612,27.4303,1.8],[19.6319,27.4292,1.8],[19.6518,27.4282,1.9],[19.6717,27.4273,2],[19.6916,27.4265,1.9],[19.7115,27.4256,1.6],[19.7314,27.4249,1.5],[19.7513,27.4243,1.4],[19.7712,27.4239,1.2],[19.7911,27.424,1.2],[19.811,27.4246,1.1],[19.8309,27.4256,1.1],[19.8508,27.427,1.1],[19.8706,27.4288,1.1],[19.8904,27.4309,1.2],[19.9102,27.4334,1.2],[19.9299,27.4362,1.2],[19.9496,27.4392,1.2],[19.9693,27.4424,1.2],[19.9889,27.4458,1.2],[20.0085,27.4493,1.2],[20.0281,27.4531,1.2],[20.0476,27.457,1.2],[20.0671,27.4609,1.1],[20.0867,27.4649,.9],[20.1062,27.4688,.8],[20.1257,27.4727,.7],[20.1453,27.4766,.7],[20.1648,27.4805,.6],[20.1844,27.4844,.6],[20.2039,27.4883,.6],[20.2234,27.4922,.6],[20.243,27.4961,.6],[20.2625,27.5,.7],[20.282,27.504,.7],[20.3016,27.5079,.7],[20.3211,27.5118,.7],[20.3407,27.5157,.6],[20.3602,27.5196,.6],[20.3797,27.5235,.5],[20.3993,27.5274,.5],[20.4188,27.5313,.5],[20.4383,27.5352,.6],[20.4579,27.5391,.6],[20.4774,27.543,.5],[20.4969,27.547,.5],[20.5165,27.5509,.5],[20.536,27.5548,.5],[20.5556,27.5587,.4],[20.5751,27.5626,.5],[20.5946,27.5665,.5],[20.6142,27.5704,.4],[20.6337,27.5743,.3],[20.6532,27.5782,.3],[20.6728,27.5821,.3],[20.6923,27.5861,.2],[20.7119,27.59,.2],[20.7314,27.5939,.3],[20.7509,27.5978,.3],[20.7705,27.6017,.3],[20.79,27.6056,.3],[20.8095,27.6095,.3],[20.8291,27.6134,.3],[20.8486,27.6173,.3],[20.8682,27.6211,.3],[20.8877,27.6249,.4],[20.9073,27.6286,.4],[20.9269,27.6324,.5],[20.9464,27.6362,.6],[20.966,27.6399,.6],[20.9856,27.6437,.7],[21.0051,27.6476,.7],[21.0247,27.6514,.8],[21.0442,27.6554,.9],[21.0637,27.6593,1],[21.0833,27.6632,1],[21.1028,27.6671,1],[21.1223,27.671,1],[21.1419,27.6749,1],[21.1614,27.6788,1.2],[21.181,27.6827,1.3],[21.2005,27.6865,1.3],[21.2201,27.6903,1.1],[21.2396,27.6942,.9],[21.2592,27.698,.9],[21.2787,27.7019,.8],[21.2982,27.7058,.7],[21.3178,27.7097,.7],[21.3373,27.7136,.7],[21.3569,27.7175,.7],[21.3764,27.7214,.7],[21.396,27.7252,.6],[21.4155,27.7291,.6],[21.435,27.733,.6],[21.4546,27.7369,.7],[21.4741,27.7408,.9],[21.4937,27.7447,1.2],[21.5132,27.7486,1.5],[21.5327,27.7525,1.7],[21.5523,27.7564,1.5],[21.5718,27.7602,1.3],[21.5914,27.7641,1.3],[21.6109,27.768,1.3],[21.6304,27.7719,1.4],[21.65,27.7758,1.5],[21.6695,27.7797,1.7],[21.6891,27.7836,1.8],[21.7086,27.7875,1.8],[21.7282,27.7914,1.7],[21.7477,27.7952,1.7],[21.7672,27.7991,1.7],[21.7868,27.803,1.7],[21.8063,27.8069,1.8],[21.8259,27.8108,1.9],[21.8454,27.8147,1.8],[21.8649,27.8186,1.6],[21.8845,27.8225,1.4],[21.904,27.8264,1.3],[21.9236,27.8302,1.2],[21.9431,27.8341,1.2],[21.9626,27.838,1],[21.9822,27.8419,.9],[22.0017,27.8458,.9],[22.0213,27.8498,.8],[22.0408,27.8537,.6],[22.0603,27.8577,.6],[22.0798,27.8617,.6],[22.0994,27.8656,.5],[22.1189,27.8696,.5],[22.1384,27.8736,.5],[22.1579,27.8775,.5],[22.1775,27.8815,.5],[22.197,27.8855,.4],[22.2165,27.8894,.5],[22.236,27.8934,.5],[22.2556,27.8974,.5],[22.2751,27.9014,.5],[22.2946,27.9053,.6],[22.3141,27.9093,.6],[22.3337,27.9132,.6],[22.3532,27.9172,.6],[22.3727,27.9212,.7],[22.3922,27.9251,.7],[22.4118,27.9291,.8],[22.4313,27.933,1],[22.4508,27.937,1.1],[22.4703,27.941,1.2],[22.4899,27.9449,1.3],[22.5094,27.9489,1.3],[22.5289,27.9528,1.2],[22.5485,27.9568,1.1],[22.568,27.9607,1.1],[22.5875,27.9646,1],[22.6071,27.9682,.9],[22.6268,27.9715,.9],[22.6465,27.9743,.8],[22.6662,27.9766,.8],[22.6861,27.9784,.8],[22.7059,27.9795,.8],[22.7258,27.9799,.8],[22.7457,27.9796,.8],[22.7656,27.9785,.8],[22.7854,27.9768,.8],[22.8052,27.9745,.8],[22.8249,27.9717,.8],[22.8445,27.9681,.8],[22.8639,27.9638,.8],[22.8832,27.9589,.8],[22.9023,27.9532,.8],[22.9211,27.9469,.8],[22.9398,27.9399,.8],[22.9582,27.9322,.8],[22.9764,27.9242,.8],[22.9945,27.9158,.9],[23.0124,27.9072,.9],[23.0303,27.8984,.9],[23.048,27.8894,.8],[23.0658,27.8803,.8],[23.0835,27.8712,.8],[23.1012,27.8621,.7],[23.1189,27.8529,.7],[23.1366,27.8438,.7],[23.1543,27.8347,.6],[23.1721,27.8256,.6],[23.1898,27.8165,.6],[23.2075,27.8074,.5],[23.2252,27.7982,.5],[23.2429,27.7891,.6],[23.2606,27.78,.6],[23.2784,27.7709,.6],[23.2961,27.7618,.6],[23.3137,27.7526,.6],[23.3314,27.7433,.6],[23.349,27.734,.6],[23.3666,27.7246,.6],[23.3842,27.7153,.7],[23.4018,27.706,.7],[23.4195,27.6968,.8],[23.4372,27.6877,.8],[23.455,27.6788,.9],[23.4729,27.67,1],[23.4908,27.6612,1.2],[23.5086,27.6523,1.3],[23.5265,27.6435,1.4],[23.5444,27.6347,1.4],[23.5622,27.6259,1.5],[23.5801,27.6171,1.6],[23.598,27.6082,1.8],[23.6158,27.5994,2],[23.6336,27.5904,2],[23.6514,27.5814,1.9],[23.6691,27.5722,2],[23.6867,27.563,2.1],[23.7044,27.5538,2.3],[23.7221,27.5447,2.5],[23.7398,27.5355,2.9],[23.7574,27.5263,3.2],[23.7751,27.5171,3.5],[23.7928,27.5079,3.9],[23.8104,27.4987,4.2],[23.8281,27.4895,4.5],[23.8458,27.4803,4.8],[23.8635,27.4711,5.2],[23.8813,27.4621,5.5],[23.8991,27.4532,5.8],[23.917,27.4444,6.2],[23.9349,27.4357,6.5],[23.9529,27.4272,6.8],[23.971,27.4189,7],[23.9894,27.4113,7.1],[24.008,27.4043,7.4],[24.0269,27.3979,7.7],[24.0459,27.392,7.9],[24.0651,27.3867,8],[24.0844,27.382,7.8],[24.1039,27.378,7.5],[24.1235,27.3749,7.3],[24.1433,27.3725,7.2],[24.1631,27.3708,7],[24.183,27.3698,6.9],[24.2029,27.3695,6.8],[24.2228,27.3698,6.7],[24.2427,27.3708,6.6],[24.2625,27.3724,6.4],[24.2823,27.3746,6.1],[24.302,27.3775,5.8],[24.3216,27.3808,5.5],[24.3412,27.3844,5.2],[24.3608,27.3881,5],[24.3804,27.3918,4.8],[24.4,27.3955,4.6],[24.4195,27.3992,4.4],[24.4391,27.4029,4.2],[24.4587,27.4066,4.1],[24.4783,27.4103,4],[24.4978,27.4141,3.8],[24.5174,27.4178,3.8],[24.537,27.4215,3.7],[24.5565,27.4252,3.7],[24.5761,27.429,3.7],[24.5957,27.4328,3.8],[24.6152,27.4367,3.8],[24.6348,27.4405,3.7],[24.6543,27.4443,3.6],[24.6739,27.4481,3.5],[24.6934,27.452,3.5],[24.713,27.4558,3.5],[24.7325,27.4596,3.5],[24.7521,27.4634,3.6],[24.7716,27.4673,3.6],[24.7912,27.4711,3.5],[24.8108,27.4749,3.4],[24.8303,27.4787,3.2],[24.8499,27.4826,3.1],[24.8694,27.4864,3],[24.889,27.4902,3.1],[24.9085,27.494,3.1],[24.9281,27.4978,3.2],[24.9477,27.5015,3.2],[24.9672,27.5053,3.2],[24.9868,27.5091,3.2],[25.0063,27.513,3.3],[25.0259,27.5169,3.3],[25.0454,27.5209,3.4],[25.0649,27.5249,3.4],[25.0844,27.529,3.3],[25.1039,27.533,3.3],[25.1234,27.5371,3.2],[25.1429,27.5411,3.1],[25.1624,27.5451,3.1],[25.182,27.5491,3],[25.2015,27.553,2.9],[25.221,27.5569,2.8],[25.2406,27.5608,2.7],[25.2601,27.5647,2.6],[25.2797,27.5685,2.5],[25.2992,27.5724,2.4],[25.3188,27.5762,2.3],[25.3384,27.5799,2.3],[25.3579,27.5836,2.3],[25.3775,27.5872,2.3],[25.3971,27.5909,2.3],[25.4167,27.5945,2.1],[25.4363,27.5981,2.1],[25.4559,27.6018,2],[25.4755,27.6054,2],[25.4951,27.609,1.9],[25.5147,27.6127,1.9],[25.5342,27.6163,1.9],[25.5538,27.62,1.9],[25.5734,27.6236,1.9],[25.593,27.6272,1.9],[25.6126,27.6309,2],[25.6322,27.6346,2],[25.6517,27.6384,2],[25.6713,27.6422,2.1],[25.6908,27.6461,2.1],[25.7104,27.6499,2.1],[25.7299,27.6538,2],[25.7495,27.6577,2],[25.769,27.6615,2],[25.7886,27.6654,2.1],[25.8081,27.6692,2.1],[25.8277,27.673,2.1],[25.8473,27.6767,2.1],[25.8668,27.6804,2.1],[25.8864,27.6842,2.1],[25.906,27.6879,2.1],[25.9255,27.6916,2.2],[25.9451,27.6954,2.2],[25.9647,27.6991,2.3],[25.9843,27.7028,2.3],[26.0038,27.7065,2.4],[26.0234,27.7102,2.4],[26.043,27.714,2.5],[26.0626,27.7177,2.6],[26.0821,27.7214,2.7],[26.1017,27.7251,2.7],[26.1213,27.7288,2.7],[26.1409,27.7325,2.7],[26.1604,27.7362,2.7],[26.18,27.7399,2.8],[26.1996,27.7436,2.8],[26.2192,27.7474,2.7],[26.2387,27.7511,2.8],[26.2583,27.7548,2.8],[26.2779,27.7585,2.7],[26.2975,27.7622,2.6],[26.317,27.7659,2.6],[26.3366,27.7696,2.7],[26.3562,27.7733,2.7],[26.3758,27.777,2.8],[26.3953,27.7807,2.9],[26.4149,27.7844,3],[26.4345,27.788,3.2],[26.4542,27.7914,3.2],[26.4738,27.7944,3.3],[26.4936,27.7971,3.3],[26.5133,27.7995,3.2],[26.5332,27.8017,2.9],[26.553,27.8034,3],[26.5729,27.8047,3.1],[26.5927,27.8055,3.1],[26.6127,27.806,3.1],[26.6326,27.8063,3.2],[26.6525,27.8063,3.3],[26.6724,27.8058,3.4],[26.6923,27.805,3.6],[26.7122,27.804,3.7],[26.7321,27.8027,3.8],[26.7519,27.801,3.9],[26.7718,27.7992,3.9],[26.7916,27.7972,4],[26.8114,27.7952,4],[26.8312,27.7933,4.1],[26.8511,27.7913,4.2],[26.8709,27.7892,4.4],[26.8907,27.7871,4.6],[26.9105,27.7849,4.9],[26.9303,27.7828,5.3],[26.9501,27.7806,5.6],[26.9699,27.7784,5.9],[26.9897,27.7763,6.3],[27.0095,27.7741,6.6],[27.0293,27.772,6.9],[27.0492,27.77,7.3],[27.069,27.7679,7.6],[27.0888,27.7658,7.9],[27.1086,27.7637,8.2],[27.1284,27.7616,8.5],[27.1482,27.7596,8.7],[27.1681,27.7575,8.9],[27.1879,27.7554,9.2],[27.2077,27.7533,9.4],[27.2275,27.7512,9.7],[27.2473,27.7491,9.9],[27.2671,27.7471,10.2],[27.2869,27.745,10.5],[27.3068,27.7429,10.8],[27.3266,27.7408,11.1],[27.3464,27.7387,11.4],[27.3662,27.7365,11.7],[27.386,27.7344,12],[27.4058,27.7322,12.3],[27.4256,27.7301,12.6],[27.4454,27.728,12.8],[27.4652,27.7258,13],[27.485,27.7237,13.2],[27.5048,27.7215,13.4],[27.5247,27.7194,13.6],[27.5445,27.7172,13.8],[27.5643,27.7151,13.9],[27.5841,27.713,13.9],[27.6039,27.7108,13.9],[27.6237,27.7087,14],[27.6435,27.7065,14],[27.6633,27.7044,14],[27.6831,27.7024,14.1],[27.703,27.7006,14.2],[27.7228,27.6991,14.2],[27.7427,27.6979,14.3],[27.7626,27.6971,14.4],[27.7825,27.6967,14.5],[27.8024,27.6969,14.5],[27.8223,27.6976,14.6],[27.8422,27.6987,14.6],[27.8621,27.7003,14.6],[27.8819,27.7022,14.6],[27.9017,27.7043,14.6],[27.9215,27.7065,14.5],[27.9413,27.7087,14.5],[27.9611,27.7108,14.5],[27.9809,27.713,14.4],[28.0007,27.7153,14.4],[28.0205,27.7177,14.4],[28.0402,27.7204,14.4],[28.0599,27.7234,14.4],[28.0796,27.7265,14.4],[28.0993,27.7294,14.5],[28.1191,27.7319,14.5],[28.1389,27.7341,14.5],[28.1587,27.7362,14.6],[28.1785,27.7381,14.7],[28.1983,27.7401,14.8],[28.2181,27.7422,14.7],[28.2379,27.7443,14.5],[28.2577,27.7468,14.3],[28.2774,27.7497,14.2],[28.2971,27.7526,14],[28.3168,27.7555,13.7],[28.3366,27.7581,13.4],[28.3563,27.7607,13.3],[28.3761,27.7633,13.4],[28.3959,27.7658,13.7],[28.4156,27.7684,14],[28.4354,27.771,14.3],[28.4551,27.7735,14.5],[28.4749,27.7761,14.7],[28.4946,27.7787,14.8],[28.5144,27.7813,14.9],[28.5342,27.7838,14.9],[28.5539,27.7863,15],[28.5737,27.7887,15.1],[28.5935,27.791,15.2],[28.6133,27.7933,15.2],[28.6331,27.7955,15],[28.6529,27.7978,14.7],[28.6727,27.8,14.6],[28.6925,27.8023,14.5],[28.7123,27.8047,14.4],[28.732,27.8072,14.3],[28.7518,27.8097,14.4],[28.7715,27.8123,14.4],[28.7913,27.815,14.5],[28.811,27.8176,14.7],[28.8308,27.8202,14.9],[28.8505,27.8228,15.1],[28.8703,27.8254,15.3],[28.8901,27.8279,15.5],[28.9098,27.8305,15.7],[28.9296,27.833,15.8],[28.9493,27.8355,16],[28.9691,27.8381,16.1],[28.9889,27.8406,16.2],[29.0086,27.8432,16.4],[29.0284,27.8458,16.7],[29.0481,27.8485,17],[29.0678,27.8514,17.3],[29.0875,27.8545,17.7],[29.1072,27.8578,18],[29.1268,27.861,18.3],[29.1465,27.8643,18.6],[29.1661,27.8676,19],[29.1858,27.8707,19.3],[29.2055,27.8736,19.6],[29.2252,27.8765,20],[29.245,27.8792,20.3],[29.2647,27.8819,20.6],[29.2844,27.8846,21],[29.3042,27.8873,21.3],[29.3239,27.89,21.6],[29.3437,27.8927,21.9],[29.3634,27.8954,22.3],[29.3831,27.8983,22.6],[29.4028,27.9015,22.9],[29.4224,27.9049,23.3],[29.442,27.9085,23.6],[29.4616,27.9121,23.9],[29.4812,27.9158,24.3],[29.5007,27.9194,24.6],[29.5203,27.9231,24.9],[29.5399,27.9267,25.2],[29.5595,27.9304,25.6],[29.5791,27.934,25.9],[29.5987,27.9376,26.2],[29.6183,27.9413,26.6],[29.6379,27.9449,26.9],[29.6575,27.9486,27.2],[29.677,27.9522,27.5],[29.6966,27.9558,27.8],[29.7162,27.9595,27.7],[29.7358,27.9631,27.5],[29.7554,27.9668,27.1],[29.775,27.9704,26.8],[29.7946,27.9741,26.5],[29.8142,27.9777,26.4],[29.8338,27.9813,26.3],[29.8534,27.9848,26],[29.873,27.9883,25.7],[29.8926,27.9917,25.4],[29.9122,27.9951,25],[29.9319,27.9986,24.7],[29.9515,28.0022,24.4],[29.971,28.0059,24],[29.9906,28.0096,23.7],[30.0102,28.0134,23.4],[30.0297,28.0172,23.1],[30.0493,28.0211,22.7],[30.0688,28.025,22.4],[30.0883,28.0291,22.1],[30.1078,28.0332,21.7],[30.1272,28.0376,21.4],[30.1466,28.0422,21.1],[30.1658,28.0473,20.7],[30.185,28.0528,20.4],[30.2041,28.0585,20.1],[30.2231,28.0644,19.8],[30.2421,28.0705,19.4],[30.261,28.0767,19.1],[30.2799,28.0829,18.8],[30.2989,28.089,18.4],[30.3179,28.095,18.1],[30.3369,28.1009,17.8],[30.3559,28.1069,17.4],[30.375,28.1128,17.1],[30.394,28.1187,16.8],[30.413,28.1246,16.5],[30.432,28.1305,16.1],[30.4511,28.1364,15.8],[30.4701,28.1424,15.5],[30.4891,28.1483,15.1],[30.5081,28.1543,14.8],[30.5271,28.1604,14.5],[30.5461,28.1664,14.1],[30.5651,28.1725,13.8],[30.584,28.1785,13.5],[30.603,28.1846,13.2],[30.622,28.1906,12.8],[30.641,28.1967,12.5],[30.66,28.2027,12.2],[30.679,28.2088,11.8],[30.6979,28.2148,11.5],[30.7169,28.2208,11.2],[30.7359,28.2269,10.8],[30.7549,28.2329,10.5],[30.7739,28.239,10.2],[30.7929,28.2449,9.9],[30.812,28.2508,9.5],[30.8311,28.2564,9.2],[30.8502,28.2618,8.9],[30.8695,28.2668,8.5],[30.8889,28.2712,8.2],[30.9084,28.2751,7.9],[30.9281,28.2782,7.6],[30.9478,28.2804,7.3],[30.9677,28.2817,7.1],[30.9876,28.2824,7],[31.0075,28.2826,7],[31.0274,28.2825,7],[31.0473,28.2823,7],[31.0672,28.2821,7.1],[31.0872,28.2819,7.2],[31.1071,28.2817,7.4],[31.127,28.2815,7.7],[31.1469,28.2813,8],[31.1669,28.2811,8.4],[31.1868,28.2807,8.7],[31.2067,28.2803,9],[31.2266,28.2799,9.3],[31.2465,28.2794,9.4],[31.2665,28.2789,9.6],[31.2864,28.2784,9.7],[31.3063,28.2779,9.8],[31.3262,28.2775,9.9],[31.3461,28.277,10.1],[31.366,28.2765,10.2],[31.386,28.276,10.5],[31.4059,28.2755,10.8],[31.4258,28.2751,11.1],[31.4457,28.2746,11.4],[31.4656,28.2741,11.7],[31.4856,28.2736,12.1],[31.5055,28.2731,12.4],[31.5254,28.2727,12.7],[31.5453,28.2722,12.9],[31.5652,28.2717,13.1],[31.5852,28.2712,13.1],[31.6051,28.2708,13.2],[31.625,28.2704,13.3],[31.6449,28.27,13.4],[31.6648,28.2697,13.5],[31.6848,28.2694,13.7],[31.7047,28.2691,13.7],[31.7246,28.2688,13.4],[31.7445,28.2684,13.1],[31.7644,28.2679,12.8],[31.7844,28.2675,12.5],[31.8043,28.267,12.1],[31.8242,28.2665,11.8],[31.8441,28.266,11.5],[31.864,28.2657,11.2],[31.8839,28.2655,11],[31.9039,28.2657,10.8],[31.9238,28.2663,10.7],[31.9437,28.2673,10.5],[31.9635,28.2688,10.2],[31.9833,28.2708,9.8],[32.0031,28.2734,9.5],[32.0227,28.2767,9.2],[32.0422,28.2806,8.8],[32.0615,28.2853,8.5],[32.0807,28.2907,8.2],[32.0996,28.2968,7.9],[32.1184,28.3034,7.6],[32.1372,28.31,7.4],[32.156,28.3168,7.2],[32.1747,28.3234,7.1],[32.1935,28.33,7],[32.2124,28.3365,6.8],[32.2313,28.3427,6.8],[32.2504,28.3484,6.8],[32.2696,28.3535,6.8],[32.289,28.358,6.8],[32.3085,28.3619,6.8],[32.3281,28.3653,6.9],[32.3478,28.3681,6.9],[32.3676,28.37,7],[32.3874,28.3709,7],[32.4073,28.371,6.9],[32.4273,28.3706,6.9],[32.4472,28.3701,6.8],[32.4671,28.3696,6.7],[32.487,28.369,6.7],[32.5069,28.3685,6.6],[32.5268,28.368,6.6],[32.5468,28.3674,6.7],[32.5667,28.3668,6.7],[32.5866,28.3662,6.8],[32.6065,28.3656,6.9],[32.6264,28.3649,7],[32.6463,28.3642,7.1],[32.6662,28.3635,7.2],[32.6862,28.3629,7.3],[32.7061,28.3625,7.2],[32.7259,28.3627,7.2],[32.7457,28.3639,7.3],[32.7655,28.3662,7.4],[32.7851,28.3692,7.4],[32.8047,28.3728,7.5],[32.8243,28.3765,7.7],[32.8439,28.3803,7.9],[32.8634,28.3841,7.9],[32.883,28.3879,7.8],[32.9025,28.392,7.7],[32.9219,28.3964,7.7],[32.9412,28.4014,7.6],[32.9602,28.407,7.6],[32.9791,28.4134,7.7],[32.9977,28.4205,7.7],[33.016,28.4284,7.8],[33.0339,28.4369,7.9],[33.0515,28.4462,8],[33.0688,28.456,8.1],[33.0858,28.4665,8.3],[33.1022,28.4776,8.5],[33.1183,28.4894,8.7],[33.1339,28.5018,8.9],[33.149,28.5147,9.1],[33.1636,28.5282,9.2],[33.1777,28.5422,9.3],[33.1912,28.5568,9.3],[33.2041,28.572,9.2],[33.2163,28.5877,9.2],[33.2281,28.6038,9.2],[33.2393,28.6202,9.2],[33.25,28.6369,9.1],[33.2604,28.6539,9.1],[33.2706,28.671,9.1],[33.2807,28.6882,9.1],[33.2908,28.7054,9.1],[33.301,28.7226,9.1],[33.3111,28.7397,9.1],[33.3212,28.7569,9.1],[33.3313,28.7741,9.1],[33.3414,28.7912,9],[33.3515,28.8084,9],[33.3616,28.8256,8.9],[33.3717,28.8428,8.6],[33.3818,28.8599,8.3],[33.3919,28.8771,8],[33.4019,28.8943,7.6],[33.412,28.9115,7.3],[33.4221,28.9287,7],[33.4322,28.9459,6.7],[33.4422,28.9631,6.5],[33.4523,28.9803,6.6],[33.4624,28.9975,6.8],[33.4724,29.0146,7.2],[33.4826,29.0318,7.5],[33.4927,29.049,7.8],[33.5028,29.0661,8.2],[33.5129,29.0833,8.5],[33.5231,29.1004,8.8],[33.5336,29.1174,9.2],[33.5443,29.1341,9.5],[33.5555,29.1506,9.8],[33.567,29.1669,10.1],[33.5788,29.1829,10.5],[33.5909,29.1987,10.8],[33.6034,29.2142,11.1],[33.6164,29.2293,11.5],[33.63,29.2438,11.8],[33.6443,29.2575,12.1],[33.6593,29.2707,12.5],[33.6746,29.2834,12.8],[33.6903,29.2956,13.1],[33.7065,29.3071,13.4],[33.7231,29.3181,13.8],[33.74,29.3287,14.1],[33.757,29.3389,14.4],[33.7744,29.3487,14.8],[33.7921,29.3578,15.1],[33.8101,29.3662,15.4],[33.8284,29.3739,15.8],[33.847,29.3811,16.1],[33.8658,29.3876,16.4],[33.8848,29.3935,16.5],[33.904,29.3987,16.3],[33.9234,29.4032,16],[33.9429,29.4071,15.7],[33.9625,29.4105,15.4],[33.9823,29.4132,15],[34.0021,29.4153,14.7],[34.0219,29.4166,14.4],[34.0418,29.4173,14],[34.0617,29.4174,13.7],[34.0816,29.4168,13.5],[34.1015,29.4157,13.4],[34.1213,29.4142,13.3],[34.1412,29.4123,13.3],[34.161,29.4104,13.4],[34.1808,29.4083,13.4],[34.2006,29.4062,13.3],[34.2205,29.4042,13.2],[34.2403,29.4021,13.3],[34.2601,29.4,13.3],[34.2799,29.398,13.2],[34.2997,29.3959,13],[34.3195,29.3938,13],[34.3393,29.3917,13.1],[34.3592,29.3895,13.3],[34.379,29.3873,13.6],[34.3988,29.3851,13.9],[34.4186,29.3829,13.9],[34.4384,29.3807,13.7],[34.4582,29.3784,13.4],[34.4779,29.376,13],[34.4976,29.3731,12.8],[34.5173,29.3698,12.8],[34.5368,29.3659,13.1],[34.5561,29.3612,13.4],[34.5753,29.3558,13.8],[34.5942,29.3497,14],[34.613,29.3431,14],[34.6315,29.3358,14],[34.6498,29.3279,14],[34.6678,29.3194,14],[34.6855,29.3103,14],[34.7028,29.3005,14],[34.7199,29.2903,14],[34.7366,29.2794,14],[34.7529,29.268,13.9],[34.7688,29.256,13.8],[34.7843,29.2435,13.6],[34.7993,29.2305,13.3],[34.8139,29.217,13],[34.828,29.2029,13],[34.8416,29.1884,13],[34.8547,29.1734,12.9],[34.8675,29.1581,12.9],[34.8798,29.1425,13],[34.8919,29.1267,13.2],[34.9039,29.1107,13.4],[34.9157,29.0947,13.6],[34.9274,29.0786,13.7],[34.9391,29.0624,13.8],[34.9507,29.0462,13.8],[34.9623,29.0301,13.9],[34.9739,29.0139,14.1],[34.9855,28.9977,14.4],[34.9971,28.9815,14.8],[35.0087,28.9653,15.1],[35.0203,28.949,15.4],[35.0318,28.9328,15.7],[35.0435,28.9167,16.1],[35.0554,28.9007,16.4],[35.0676,28.885,16.7],[35.0802,28.8695,17],[35.093,28.8543,17.2],[35.1061,28.8393,17.5],[35.1197,28.8247,17.6],[35.1336,28.8106,17.6],[35.1482,28.7969,17.6],[35.1632,28.7839,17.5],[35.1787,28.7714,17.1],[35.1944,28.7593,16.8],[35.2105,28.7475,16.5],[35.2269,28.7361,16.2],[35.2436,28.7253,15.8],[35.2606,28.715,15.5],[35.2779,28.7051,15.2],[35.2954,28.6957,14.8],[35.3132,28.6869,14.5],[35.3314,28.6789,14.2],[35.3499,28.6716,13.8],[35.3687,28.6648,13.5],[35.3875,28.6585,13.2],[35.4066,28.6526,12.9],[35.4257,28.647,12.5],[35.4448,28.6416,12.2],[35.464,28.6361,11.9],[35.4832,28.6306,11.5],[35.5023,28.6252,11.2],[35.5215,28.6197,10.9],[35.5406,28.6142,10.5],[35.5598,28.6088,10.2],[35.579,28.6034,9.9],[35.5982,28.598,9.6],[35.6173,28.5926,9.3],[35.6365,28.5872,9.4],[35.6557,28.5819,9.7],[35.6749,28.5765,10],[35.6941,28.5712,10.3],[35.7133,28.5658,10.6],[35.7325,28.5604,11],[35.7517,28.5551,11.3],[35.7709,28.5497,11.6],[35.7901,28.5444,12],[35.8092,28.539,12.3],[35.8284,28.5337,12.6],[35.8476,28.5284,13],[35.8669,28.5231,13.3],[35.8861,28.518,13.6],[35.9054,28.513,13.9],[35.9248,28.5083,14.3],[35.9442,28.5042,14.6],[35.9638,28.5007,14.9],[35.9835,28.498,15.3],[36.0033,28.4961,15.6],[36.0232,28.4952,15.9],[36.0431,28.4952,16.3],[36.063,28.496,16.6],[36.0828,28.4977,16.9],[36.1025,28.5003,17.2],[36.1221,28.5038,17.6],[36.1415,28.5081,17.9],[36.1607,28.5132,18.2],[36.1797,28.5192,18.6],[36.1984,28.526,18.9],[36.2168,28.5335,19.2],[36.2349,28.5418,19.6],[36.2528,28.5505,19.9],[36.2705,28.5597,20.2],[36.288,28.5692,20.5],[36.3055,28.5787,20.7],[36.3229,28.5883,20.5],[36.3404,28.5979,20.2],[36.358,28.6072,19.9],[36.3758,28.6163,19.6],[36.3937,28.6248,19.2],[36.412,28.6327,18.9],[36.4306,28.6397,18.6],[36.4495,28.6455,18.2],[36.4688,28.6506,17.9],[36.4882,28.6549,17.6],[36.5077,28.6585,17.2],[36.5274,28.6611,16.9],[36.5473,28.6629,16.6],[36.5671,28.6638,16.3],[36.587,28.664,15.9],[36.6069,28.6636,15.6],[36.6268,28.6629,15.3],[36.6467,28.662,14.9],[36.6666,28.661,14.6],[36.6865,28.6601,14.3],[36.7065,28.6591,13.9],[36.7264,28.6582,13.6],[36.7463,28.6572,13.3],[36.7662,28.6563,13],[36.7861,28.6554,12.6],[36.806,28.6545,12.3],[36.8259,28.6537,12],[36.8458,28.6529,11.6],[36.8657,28.6522,11.3],[36.8856,28.6517,11],[36.9055,28.6517,10.6],[36.9254,28.6522,10.3],[36.9453,28.6533,10],[36.9651,28.6549,9.7],[36.9849,28.657,9.3],[37.0047,28.6593,9]],st:"000000000000000000000000000000001111100000110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111100000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000110000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000111000000000000000000000000000000000000000000000000000000000000000011000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001111100000000000000000000000000000000000000000001100000000000000000000000000000000000000000000000000000000000000011011111111111111000000000000000000000000000000111100000000000000000000000000",eki:[["\u5409\u826F\u5409\u7530",3],["\u4E09\u6CB3\u9CE5\u7FBD",328],["\u897F\u5E61\u8C46",477],["\u6771\u5E61\u8C46",705],["\u3053\u3069\u3082\u306E\u56FD",897]]}],yoko:[[[24.6577,15.8093],[24.6506,15.8223]],[[24.6375,15.8401],[24.6443,15.8323]],[[22.5073,24.0195],[22.5168,24],[22.5281,23.9771]],[[23.0056,23.4976],[23.0195,23.4939]],[[23.0012,23.6084],[23.0195,23.6118]],[[22.9939,23.6313],[23,23.6294],[23.0195,23.6238]],[[22.9954,23.6431],[23,23.6414],[23.0195,23.6345]],[[22.9919,23.6863],[23,23.6831],[23.0195,23.676]],[[22.9976,23.6892],[23,23.6882],[23.0195,23.6814]],[[23.0112,23.7644],[23.0195,23.7615]],[[22.4609,24.1157],[22.5168,24],[22.5264,23.9805]],[[13.4722,6.281],[13.3711,6.2612]],[[30.4861,19.3052],[30.5132,19.3]],[[30.4678,19.8826],[30.4402,19.8823],[30.4373,19.8164]],[[30.4392,19.8589],[30.4666,19.8579]],[[30.5134,19.3062],[30.5454,19.2576]],[[30.5251,19.2776],[30.5522,19.2429]],[[30.5305,19.3276],[30.5125,19.314]],[[30.5596,19.2449],[30.5691,19.2563]],[[30.7629,19.2778],[30.8184,19.2922]],[[30.7866,19.3335],[30.8279,19.3442]],[[30.7891,19.3396],[30.8125,19.3462],[30.8301,19.3472]],[[30.7764,19.3713],[30.8079,19.3547]],[[30.7864,19.4441],[30.8079,19.3618],[30.8235,19.3069],[30.7961,19.2903]],[[30.7898,19.3152],[30.8367,19.3293]],[[30.8113,19.3572],[30.8325,19.3447],[30.8208,19.3877]],[[30.8384,19.325],[30.8682,19.3279]],[[30.8345,19.354],[30.8616,19.3613]],[[30.8386,19.3291],[30.8662,19.3455],[30.8547,19.3755]],[[30.8071,19.4355],[30.8201,19.3896],[30.7781,19.3735]],[[30.8582,19.3201],[30.8267,19.4338]],[[30.9451,19.3491],[30.9497,19.311],[30.9263,19.3008]],[[23.0056,23.4976],[23.0422,23.4885]],[[23.0254,23.5432],[23.0725,23.543]],[[23.0242,23.5759],[23.0369,23.6128]],[[23.0012,23.6084],[23.0344,23.6147]],[[23.0498,23.6038],[23.0498,23.543]],[[23.0767,23.6003],[23.0894,23.5222]],[[22.9939,23.6313],[23,23.6294],[23.03,23.6208]],[[22.9954,23.6431],[23,23.6414],[23.0232,23.6333]],[[23.0337,23.6675],[23.0227,23.6318],[23.0327,23.6287]],[[22.9919,23.6863],[23,23.6831],[23.0208,23.6758]],[[22.9976,23.6892],[23,23.6882],[23.0349,23.676]],[[23.0291,23.7441],[23.0559,23.7183],[23.0315,23.7053],[23.0361,23.6797]],[[23.0615,23.7083],[23.0532,23.6819]],[[23.0793,23.7124],[23.0479,23.6375]],[[23.0823,23.7341],[23.051,23.6729]],[[23.0112,23.7644],[23.0657,23.7466],[23.0955,23.7686]],[[23.0547,23.7532],[23.0513,23.7795]],[[23.052,23.7886],[23.0479,23.8145]],[[23.0867,23.7483],[23.0964,23.7708]],[[23.0642,23.7854],[23.0933,23.7751]],[[23.0667,23.7871],[23.0994,23.792]],[[23.1003,23.7881],[23.1243,23.8513]],[[10.6848,13.332],[10.6755,13.3191]],[[10.7227,13.3511],[10.6938,13.2812]],[[23.4304,29.7847],[23.4241,29.7966],[23.4214,29.8064],[23.4211,29.8164],[23.4248,29.8374]],[[22.2349,15.665],[22.2341,15.6541],[22.2544,15.6516],[22.281,15.6504]],[[22.3718,15.7],[22.3523,15.697]],[[22.3743,15.7097],[22.3723,15.731]],[[22.3689,15.7373],[22.3574,15.7346],[22.3535,15.7571]],[[22.3699,15.7356],[22.3655,15.7502]],[[28.6038,17.3245],[28.6377,17.2947]],[[28.6353,17.2852],[28.6355,17.2695]],[[28.6436,17.2896],[28.6631,17.2725]],[[28.6565,17.2595],[28.6968,17.3411]],[[28.6716,17.335],[28.6389,17.3181],[28.6404,17.2949]],[[28.6877,17.3118],[28.7285,17.2986]],[[28.7371,17.3018],[28.7083,17.3306]],[[28.7175,17.3213],[28.7466,17.3586]],[[28.7156,17.3613],[28.7812,17.3406]],[[28.7026,17.501],[28.6958,17.4797]],[[28.7192,17.5027],[28.7019,17.4844]],[[28.6956,17.4773],[28.7275,17.4934]],[[28.7129,17.4778],[28.738,17.5044]],[[28.7805,17.3362],[28.74,17.3066]],[[28.7898,17.343],[28.7478,17.3801]],[[28.7917,17.3418],[28.8418,17.3616]],[[28.8401,17.3564],[28.8442,17.363]],[[28.8391,17.3655],[28.7686,17.4077]],[[28.8291,17.3743],[28.8442,17.3782]],[[28.8442,17.4194],[28.8223,17.4353]],[[28.8359,17.448],[28.8442,17.4324]],[[28.6523,17.5208],[28.6882,17.4897]],[[28.6921,17.499],[28.655,17.5215]],[[28.6594,17.5376],[28.6633,17.5427],[28.698,17.5112]],[[28.728,17.5125],[28.7795,17.5696]],[[28.7493,17.5435],[28.7961,17.5984]],[[28.8442,17.363],[28.8645,17.394]],[[28.8442,17.3782],[28.8689,17.3845]],[[28.8582,17.4094],[28.8442,17.4194]],[[28.8442,17.4324],[28.855,17.4128]],[[28.948,17.436],[28.9097,17.4949]],[[28.8933,17.4846],[28.9272,17.5056]],[[25.8103,12.269],[25.823,12.2249]],[[25.8096,12.2717],[25.8103,12.269]],[[25.8152,12.283],[25.8167,12.2673]],[[25.8467,12.2898],[25.8123,12.2788]],[[37.5796,26.2271],[37.5889,26.1936]],[[7.5037,16.7437],[7.5198,16.7512]],[[7.5215,16.7388],[7.5132,16.7344]],[[7.4976,16.7646],[7.5059,16.7356]],[[7.5381,16.7471],[7.4861,16.7385],[7.478,16.7673]],[[7.5022,16.7654],[7.5161,16.7581]],[[7.5425,16.7402],[7.5767,16.7466],[7.5737,16.7778]],[[21.8823,16.0398],[21.8645,16.0349],[21.8735,16],[21.8789,15.9805]],[[21.926,16.0581],[21.9414,16],[21.9465,15.9805]],[[21.8684,16.0195],[21.8735,16],[21.8916,15.9329]],[[21.9363,16.0195],[21.9414,16],[21.9487,15.9731]],[[36.3098,24.2371],[36.3232,24.2495]],[[36.3684,24.2126],[36.3699,24.2112],[36.3713,24.2126]],[[36.3342,24.2456],[36.3684,24.2126]],[[36.3276,24.2583],[36.3738,24.2375]],[[36.3713,24.2126],[36.3818,24.2234]],[[36.2588,24.3103],[36.2891,24.2805]],[[36.2886,24.2756],[36.2739,24.2615]],[[36.2827,24.27],[36.3196,24.2568]],[[36.3013,24.2847],[36.3188,24.3025]],[[36.2908,24.3416],[36.2532,24.3047]],[[36.2627,24.3647],[36.3125,24.3149]],[[36.3398,24.2747],[36.3179,24.2783]],[[36.3467,24.2805],[36.3264,24.3005]],[[36.3757,24.2395],[36.3494,24.2666]],[[36.3472,24.3093],[36.3518,24.2834]],[[36.3206,24.3127],[36.3113,24.3521]]],j:[[7.8845,22.2092],[16.9827,19.3042],[5.616,15.3625],[28.0903,26.8555],[11.9641,9.009],[11.4072,15.0164],[27.5408,23.6462],[18.9912,18.6736],[18.179,18.417],[18.8596,18.3806],[14.0044,11.3818],[14.7295,11.3672],[13.7649,17.238],[16.3979,20.0591],[7.4353,21.791],[16.5938,4.9268],[13.998,19.418],[27.78,26.4458],[34.239,29.165],[8.1121,21.7048],[11.6665,13.7219],[16.6375,17.3789],[24.1843,8.4321],[24.5974,4.0522],[20.1377,25.3608],[13.3042,16.5366],[13.5117,10.6506],[28.1917,28.2212],[11.4973,17.238],[34.98,26.2944],[16.9224,14.6357],[16.5378,10.5398],[14.2231,21.9924],[14.8135,21.0354],[11.5193,20.1995],[15.6272,23.0254],[27.6106,28.4561],[18.3838,8.1724],[30.3306,5.552],[18.4893,13.0847],[18.3965,13.7761],[15.9495,24.897],[22.0117,30.8484],[16.8213,2.7427],[13.8674,8.136],[24.8384,6.3506],[16.5271,9.1418],[16.8425,9.9041],[10.1323,9.969],[10.9944,15.5938],[25.2751,10.3391],[21.8564,27.073],[15.0342,12.0208],[4.8889,15.1216],[25.4229,2.7217],[21.7949,28.4211],[6.7249,21.9644],[13.1682,41.5249],[35.3108,28.2625],[35.9089,28.678],[19.3884,18.9807],[14.9329,27.7585],[14.4993,29.4595],[19.2522,6.9343],[19.8557,6.5518],[9.6206,22.2151],[31.2034,7.1526],[31.7776,7.6699],[25.3057,7.8396],[22.5396,21.3401],[4.2375,13.0193],[25.6621,8.2444],[17.7966,17.0754],[19.4944,19.0034],[10.1956,7.189],[19.2151,9.8179],[19.5337,15.157],[14.1577,26.7322],[17.2749,7.6035],[12.1809,10.7275],[4.9253,17.8699],[29.0952,28.373],[29.4302,27.1052],[32.6589,32.384],[19.8506,14.3411],[14.5957,23.3254],[31.2974,5.8579],[17.5154,10.615],[17.0835,16.4729],[25.1782,5.8086],[25.9941,5.7297],[4.0894,19.5198],[12.1487,8.6902],[17.7983,15.2144],[6.8884,12.2129],[10.5574,19.1912],[32.7981,28.0403],[32.9036,28.8386],[32.967,28.9165],[19.6936,12.3518],[9.9187,16.989],[24.499,25.9995],[20.166,18.3943],[22.957,9.3198],[27.5054,13.7329],[27.2834,7.761],[11.2441,25.8235],[22.4988,16.6594],[12.7603,12.7981],[19.282,11.4395],[10.7869,21.811],[9.1199,13.0071],[9.7781,13.1887],[11.8271,23.3779],[27.7415,9.6458],[15.1514,19.1648],[22.8608,7.2324],[9.8755,14.0842],[9.4138,8.3855],[28.0715,7.0283],[37.5247,27.1448],[37.7896,23.1294],[24.6785,33.3352],[17.2708,22.9771],[15.4456,2.9216],[27.7153,5.4143],[15.5635,16.105],[15.3008,10.4453],[22.5295,18.1538],[25.1794,12.5352],[20.0381,9.55],[14.7212,44.9927],[19.8625,21.3948],[37.1958,26.3806],[20.9871,13.021],[13.3572,24.0369],[21.8914,31.0847],[21.959,31.3914],[22.3909,6.8975],[15.6287,14.7834],[18.1104,24.4614],[15.4514,7.4912],[15.7314,13.5059],[22.0186,5.5559],[22.616,5.4084],[20.8367,8.1606],[9.7546,20.6125],[37.9653,25.4009],[19.551,22.3789],[14.9692,43.2063],[28.9219,19.0964],[10.1372,26.3933],[14.2483,17.7656],[14.9961,17.0588],[8.583,16.8582],[12.1055,27.0618],[21.2712,17.6477],[8.7979,9.947],[18.7749,.9871],[14.7014,18.2378],[23.6243,10.8511],[13.6277,12.5806],[31.5393,26.8718],[23.396,14.7007],[26.8169,9.3159],[14.7517,20.4287],[21.4189,19.2837],[12.9539,29.2205],[29.4165,7.8757],[10.1272,24.1997],[7.395,19.6182],[24.5627,11.5757],[31.0183,27.197],[11.3965,12.9358],[8.928,18.1211],[12.7654,25.4224],[21.1809,10.2087],[21.4768,15.9556],[12.5889,26.5413],[14.1558,16.1335],[24.3406,12.5098],[16.0774,21.4639],[7.1113,20.5203],[23.8694,6.2583],[19.4695,23.7695],[26.0103,3.3462],[14.4458,14.7957],[14.0876,8.4116],[8.5657,19.1543],[21.7048,14.0554],[17.5898,26.7244],[36.4902,25.1792],[23.4531,19.9131]],t:[[7.98,22.699],[16.7505,5.8711],[16.958,19.4075],[16.655,19.7573],[13.2273,18.4609],[20.054,27.2097],[28.166,26.9331],[14.1719,12.311],[11.0869,15.4084],[12.1548,42.2986],[27.8904,24.1746],[18.1646,18.7261],[18.5417,18.804],[18.8357,18.8284],[13.9905,17.6873],[24.5735,13.3096],[11.1543,14.9636],[18.1021,20.0325],[8.0981,22.8711],[16.1401,3.4041],[24.5977,8.0085],[9.8726,23.1682],[16.8794,13.3037],[13.125,16.7732],[13.0598,10.1128],[28.1313,28.4988],[28.6873,28.376],[11.4668,17.6604],[8.6541,11.8445],[8.8853,12.179],[8.9561,12.5537],[34.2754,26.6399],[18.8062,10.2039],[22.6907,27.031],[13.2219,9.1096],[16.1189,10.2546],[16.041,10.4595],[16.0107,10.7402],[7.135,11.9006],[18.2654,14.3296],[18.2112,8.4529],[18.1064,8.7783],[30.5173,5.7717],[30.5879,6.5703],[18.3835,7.6909],[18.3499,7.7937],[27.25,27.8652],[27.9207,27.4397],[27.8401,27.5647],[22.1599,30.9026],[22.5344,30.5549],[11.239,19.4172],[11.291,19.1133],[11.8582,19.2263],[11.7793,19.9744],[14.23,22.9583],[14.2935,22.8882],[13.7634,8.8701],[16.6699,15.2378],[24.4312,6.0688],[24.4116,20.5725],[16.6589,9.5818],[10.6152,15.8726],[35.498,27.6162],[17.6941,5.7822],[21.7664,27.1919],[15.2478,11.4561],[15.4932,11.8145],[21.8853,28.521],[14.4395,27.3657],[23.5225,25.6575],[10.6892,14.7249],[19.9026,20.9453],[9.7661,22.1206],[4.0154,13.0869],[29.6375,24.2568],[21.3032,29.4915],[17.5471,17.2021],[9.5525,21.3538],[9.8394,21.616],[10.9475,7.0583],[19.571,9.1174],[19.2146,15.572],[17.1252,13.9478],[17.4014,7.0203],[12.4316,10.4617],[21.3433,25.6602],[29.5574,27.6631],[12.0334,9.2114],[25.8337,3.7173],[17.054,14.2205],[19.0911,10.052],[19.0525,10.928],[10.4971,20.8779],[14.7195,23.4087],[14.502,23.7549],[17.7642,10.8865],[17.4517,16.3535],[25.5977,5.5923],[12.3135,13.3538],[12.8572,13.2776],[21.2124,24.781],[21.27,24.8625],[12.5366,8.1912],[17.1792,9.6985],[26.0813,27.2693],[26.9941,27.6924],[19.6848,7.1458],[10.6375,19.2886],[32.7068,28.1047],[32.7458,28.4983],[19.0867,12.4343],[19.7234,12.7117],[28.376,15.3726],[28.5164,9.7844],[9.5879,16.8003],[9.9553,16.7666],[9.9509,10.0684],[20.3372,18.311],[22.2607,9.6743],[11.5642,26.8674],[27.0176,13.53],[27.3154,13.7676],[27.3091,7.9934],[11.6726,25.0867],[22.3943,16.6428],[13.9487,28.5527],[24.8503,26.5032],[24.9233,26.7014],[9.1677,9.926],[9.6528,9.8225],[9.2332,15.6252],[19.1611,11.3174],[32.1621,27.7231],[9.0264,13.0234],[9.1885,13.6943],[9.0437,13.814],[20.741,19.488],[22.8879,14.7839],[11.5452,23.7329],[15.4414,20.9666],[27.0366,9.1311],[15.8618,5.8384],[10.418,22.5383],[32.9241,26.3979],[9.2441,18.3669],[20.9419,16.5137],[20.8103,10.5544],[25.3931,11.8789],[30.8882,27.9695],[22.6824,17.7114],[15.3416,15.2551],[18.7612,26.2029],[18.5967,26.8564],[18.7112,26.9541],[18.4382,25.9724],[15.4465,10.822],[15.6624,10.0461],[15.7097,10.3435],[15.55,10.6184],[15.7227,10.9468],[15.8799,10.7913],[22.6826,18.0237],[13.3682,26.6418],[28.2212,6.5071],[20.1655,7.6926],[20.8447,13.3296],[22.8762,6.8877],[22.3733,20.7773],[15.3948,8.2449],[15.4919,8.2847],[18.4038,24.4304],[18.1357,24.748],[15.7964,13.4175],[13.1113,23.5835],[13.8303,23.5898],[16.478,26.303],[24.4226,29.4197],[19.718,22.4854],[28.1055,19.3481],[23.9719,9.4441],[26.9551,8.2393],[14.5029,3.679],[8.8049,16.9121],[8.2708,10.6372],[21.281,18.1824],[21.207,17.8748],[25.0845,26.5994],[33.1118,27.8071],[33.6279,27.0752],[13.4395,12.7212],[16.8711,11.2593],[10.5828,23.4626],[10.9507,23.2673],[10.5933,23.6702],[10.5503,23.9331],[26.1536,9.8877],[26.4773,9.7139],[14.8877,20.4573],[11.3333,21.2065],[17.9534,27.2019],[12.3381,29.3723],[12.8389,29.7363],[14.1079,19.6948],[23.0364,7.2405],[23.3518,7.7378],[10.3818,24.45],[16.5667,22.8591],[24.5063,11.3721],[19.2759,26.5977],[19.793,26.8582],[14.2051,15.8848],[11.6021,12.3296],[11.5205,12.9717],[8.8193,18.1885],[21.0669,16.3997],[21.3662,16.5686],[21.6138,16.2285],[21.9827,9.9722],[12.0818,26.6006],[17.7886,23.01],[8.5474,17.1379],[8.6968,17.426],[8.9465,17.0127],[8.5225,17.5266],[8.5308,17.9358],[8.7769,17.5457],[19.9353,25.6694],[23.1128,18.0554],[24.1272,12.5547],[24.8049,12.437],[24.9338,12.8389],[23.9995,20.4756],[19.375,23.9292],[14.8311,14.0142],[29.1292,6.6616],[8.7791,19.2256],[21.0027,7.8337],[21.2393,14.5571],[36.1323,25.1592],[18.0613,22.9004],[15.0452,43.446],[23.9141,5.7061],[23.9106,5.9661],[13.4834,21.2849]],cha:[[11.4897,9.7852],[11.6143,9.9023],[11.6909,9.7671],[11.7786,9.5156],[11.8098,9.7019],[11.8,9.9509],[11.9927,9.856],[11.937,9.9741],[11.2297,10.0078],[11.3608,10.1453],[11.6973,10.0256],[11.9031,10.1433],[24.1467,18.0432],[24.2495,18.0042],[24.4343,18.1436],[24.2625,18.2607],[24.3672,18.4658],[24.4709,18.4475],[13.1475,10.8083],[13.2485,10.7644],[30.1367,18.0327],[18.4417,1.6902],[18.3303,1.7947],[13.3723,9.1541],[24.1157,17.3918],[24.2715,17.4692],[24.3459,17.9741],[16.5339,8.2175],[24.5674,19.0386],[24.9065,5.5967],[13.4487,7.3679],[13.2119,7.6277],[13.0525,7.8682],[13.3413,7.7429],[13.4502,7.6248],[13.2915,7.8682],[13.5283,7.4429],[13.6343,7.2695],[13.5466,7.7703],[13.6992,7.8792],[13.7573,7.75],[13.9148,7.8147],[30.3411,19.0654],[30.0103,19.6553],[30.2009,19.6384],[30.033,19.7913],[30.311,19.7317],[30.5742,19.6248],[30.0425,20.1226],[30.9314,20.0144],[13.0359,8.126],[13.2036,8.126],[13.0559,8.397],[13.4031,8.0342],[13.2517,8.2959],[13.8369,8.0195],[24.9324,6.3501],[24.5715,20.5415],[27.4692,21.4231],[27.3276,21.6614],[27.4644,21.6357],[27.6421,21.562],[27.7561,21.6528],[27.8958,21.5808],[20.0789,12.5208],[28.1255,21.1809],[12.0374,10.0195],[12.0352,10.2263],[12.1277,10.1538],[12.4443,9.4321],[12.1284,9.9087],[19.4797,8.1548],[31.0125,19.7415],[31.2554,19.6614],[31.5159,19.9685],[12.6338,13.2715],[12.6492,13.3943],[12.281,8.3767],[12.0889,8.8071],[12.2249,8.9829],[12.3689,8.9009],[12.7222,8.0017],[12.7141,8.2109],[12.5166,8.4456],[12.8435,8.1343],[12.9712,8.0217],[12.9629,8.2554],[12.6284,8.5808],[25.1353,6.2349],[25.1829,20.0867],[31.5554,20.1475],[31.7234,20.085],[31.9009,20.1375],[15.7102,3.3308],[15.9072,3.1477],[9.4431,9.9639],[20.2407,20.3967],[27.3586,20.1091],[27.7739,20.0144],[27.8645,20.1384],[27.5676,20.8311],[27.6018,20.9951],[27.0034,19.3535],[27.165,19.5193],[27.1606,19.6877],[27.2773,19.5071],[27.3704,19.5107],[27.2798,19.7212],[27.3958,19.7158],[27.4265,19.9043],[27.7437,19.3521],[27.5657,19.7068],[27.6768,19.9885],[27.8547,19.8877],[15.0117,8.0259],[27.8708,18.8999],[27.8943,18.6619],[20.491,8.9292],[28.0137,19.564],[13.4114,11.198],[23.2207,16.7454],[21.9873,6.9207],[23.146,17.8054],[14.2949,9.2729],[14.0361,9.9412],[14.7073,9.0813],[29.384,17.9546],[29.2922,18.1643],[29.4692,18.0684],[29.4724,18.2427],[29.592,18.1567],[29.7932,18.1292],[29.4348,18.7493],[26.2158,19.1941],[26.1946,19.3389],[26.7847,19.3718],[26.5105,19.5525],[26.5808,19.8047],[26.9377,19.5474],[26.9456,19.74],[26.9871,19.9529],[14.0361,10.0645],[23.3398,18.0066],[23.8984,18.0686],[23.8455,6.5652],[14.051,8.1589],[14.2268,8.0398],[14.3232,8.1692],[14.3132,8.353],[14.1472,8.9067],[14.5938,8.2004],[14.6016,8.4326],[14.6746,8.2764],[14.8599,8.0706],[14.7708,8.8625],[29.0991,20.0029],[29.2021,19.2661],[29.5889,19.8303],[29.7319,19.9277],[29.9097,19.5491],[29.8169,19.7932],[29.9241,19.8816],[14.2651,7.4241],[14.2319,7.5674],[14.4143,7.7397],[14.6409,7.4666],[14.8872,7.4724],[14.71,7.6411],[14.668,7.7913],[14.9678,7.6389],[23.9702,5.9075]]};var lh=gr,Fy={\u7C73\u6D25:"\u3088\u306D\u3065",\u685C\u753A\u524D:"\u3055\u304F\u3089\u307E\u3061\u307E\u3048",\u897F\u5C3E\u53E3:"\u306B\u3057\u304A\u3050\u3061",\u897F\u5C3E:"\u306B\u3057\u304A",\u798F\u5730:"\u3075\u304F\u3061",\u4E0A\u6A2A\u9808\u8CC0:"\u304B\u307F\u3088\u3053\u3059\u304B",\u5409\u826F\u5409\u7530:"\u304D\u3089\u3088\u3057\u3060",\u4E09\u6CB3\u9CE5\u7FBD:"\u307F\u304B\u308F\u3068\u3070",\u897F\u5E61\u8C46:"\u306B\u3057\u306F\u305A",\u6771\u5E61\u8C46:"\u3072\u304C\u3057\u306F\u305A",\u3053\u3069\u3082\u306E\u56FD:"\u3053\u3069\u3082\u306E\u304F\u306B"};function L1(i,{M_:t,OX:e,OZ:n,takasa:s,michi:r,naka:o}){let a=gr.sen.map(Z=>{let qt=Z.p.map(([ee,U,Ut])=>new I((ee-e)*t,Ut,(U-n)*t));return{...Z,p:qt,L:(qt.length-1)*10}}),l=(Z,qt,ee)=>{qt=Math.max(0,Math.min(Z.L-.01,qt));let U=Math.floor(qt/10),Ut=qt/10-U;return ee.copy(Z.p[U]).lerp(Z.p[U+1],Ut)},h=(Z,qt=.8,ee=0)=>new Kt({color:Z,roughness:qt,metalness:ee}),d=me({c:8089443,s:1.3,b:1.6,r:.95,lo:.5,hi:1.5}),m=me({c:11052188,s:.4,b:.5,r:.9,lo:.72,hi:1.12}),c=h(9076600,.35,.7),u=h(5722186,.95),f=h(9409172,.6,.3),g=me({c:11841702,s:.7,b:.5,r:.9,lo:.8,hi:1.1}),p=h(14201642,.8),_=h(10134694,.6,.2),y=new Ns({color:2764083,transparent:!0,opacity:.5}),w=(Z,qt,ee,U)=>{let Ut=[],Gt=[],Jt=[];for(let Lt=qt;Lt<=ee;Lt++){let It=Z.p[Lt],kt=Z.p[Math.min(Z.p.length-1,Lt+1)].clone().sub(Z.p[Math.max(0,Lt-1)]).setY(0).normalize(),D=U(Lt,It);if(!D){Jt.push(0);continue}let b=Ut.length/3;for(let[$,mt]of D)Ut.push(It.x-kt.z*$,It.y+mt,It.z+kt.x*$);Jt.push([b,D.length])}for(let Lt=0;Lt<Jt.length-1;Lt++){let It=Jt[Lt],kt=Jt[Lt+1];if(!(!It||!kt))for(let D=0;D<It[1]-1;D++){let b=It[0]+D,$=kt[0]+D;Gt.push(b,b+1,$,$,b+1,$+1)}}if(!Gt.length)return null;let gt=new Re;return gt.setAttribute("position",new ce(Ut,3)),gt.setAttribute("uv",new ce(new Float32Array(Ut.length/3*2),2)),gt.setIndex(Gt),gt=gt.toNonIndexed(),gt.computeVertexNormals(),gt},v=new je,E=new I,M=new I,x=new Se,S=new I(0,1,0),R=new I(1,1,1),C=new rn(2.2,.14,.24),P=jt([ut(.2,6.6,.2,2.5,3,0,.03),ut(2.9,.09,.09,1.2,5.6,0,.02),ut(.07,.07,.07,0,5.2,0,.01)]),z=new rn(1.5,1,1.3),k=me({c:6973540,s:.9,b:.6,r:.9,lo:.7,hi:1.2,side:ye}),q=new cn({color:5901324}),J=$e(32,256,(Z,qt,ee)=>{for(let U=0;U<8;U++)Z.fillStyle=U%2?"#1a1a1a":"#e8b718",Z.fillRect(0,U*32,qt,32)}),ht=[[new oe(.07,.07,3,10).translate(0,1.5,0),new Kt({map:J,roughness:.6})],[jt([ut(1.15,.17,.05,0,0,0,.01).rotateZ(.75).translate(0,2.85,.09),ut(1.15,.17,.05,0,0,0,.01).rotateZ(-.75).translate(0,2.85,.11)]),h(15251224,.6)],[jt([ut(.95,.36,.1,0,2.1,.08,.04)]),h(1842463,.7)],[jt([new oe(.12,.12,.06,14).rotateX(Math.PI/2).translate(-.28,2.1,.15),new oe(.12,.12,.06,14).rotateX(Math.PI/2).translate(.28,2.1,.15)]),q]],Q=40,ot=new Map,W=(Z,qt,ee)=>{let U=new Ue,Ut=ee*Q,Gt=Math.min(Z.p.length-1,Ut+Q),Jt=Y=>Z.p[Y].y-s(Z.p[Y].x,Z.p[Y].z),gt=(Y,_t,Et=1)=>{if(!Y)return;let lt=new Wt(Y,_t);lt.castShadow=!!Et,lt.receiveShadow=!0,U.add(lt)},Lt=Y=>Z.st[Y]==="2",It=Y=>Z.st[Y]==="1"&&Jt(Y)>1.2;gt(w(Z,Ut,Gt,Y=>Lt(Y)?null:[[-1.75,-.02],[1.75,-.02]]),d,0);for(let Y of[-.53,.53])gt(w(Z,Ut,Gt,_t=>Lt(_t)?null:[[Y-.04,.02],[Y-.04,.17],[Y+.04,.17],[Y+.04,.02]]),c,0);gt(w(Z,Ut,Gt,Y=>{let _t=Jt(Y);return Lt(Y)||It(Y)?null:[[-1.7-Math.max(.3,_t*1.3),-Math.max(.35,_t)-.6],[-1.75,-.03],[1.75,-.03],[1.7+Math.max(.3,_t*1.3),-Math.max(.35,_t)-.6]]}),d),gt(w(Z,Ut,Gt,Y=>It(Y)?[[-.9,-1.25],[-2.5,-.5],[-2.5,.75],[-2.3,.75],[-2.3,-.04],[2.3,-.04],[2.3,.75],[2.5,.75],[2.5,-.5],[.9,-1.25],[-.9,-1.25]]:null),m);let kt=[],D=[],b=[];for(let Y=Ut;Y<Gt;Y++){if(Lt(Y))continue;let _t=M.copy(Z.p[Y+1]).sub(Z.p[Y]),Et=Math.atan2(_t.x,_t.z);for(let lt=0;lt<14;lt++)kt.push([Z.p[Y].x+_t.x*lt/14,Z.p[Y].y+_t.y*lt/14-.02,Z.p[Y].z+_t.z*lt/14,Et]);if(Y%5===0&&D.push([Z.p[Y].x,Z.p[Y].y,Z.p[Y].z,Et]),It(Y)&&Y%2===0&&!r(Z.p[Y].x,Z.p[Y].z)){let lt=Jt(Y);lt>1.6&&b.push([Z.p[Y].x,Z.p[Y].y-1.2-lt/2,Z.p[Y].z,Et,lt])}}for(let[Y,_t,Et]of[[C,u,kt],[P,f,D],[z,m,b]])if(Et.length){let lt=new Je(Y,_t,Et.length);Et.forEach((dt,Xt)=>lt.setMatrixAt(Xt,x.compose(E.set(dt[0],dt[1],dt[2]),v.setFromAxisAngle(S,dt[3]),M.set(1,dt[4]??1,1)))),lt.castShadow=Y!==C,lt.receiveShadow=!0,lt.computeBoundingSphere(),U.add(lt)}let $=[];for(let Y=Ut;Y<Gt;Y++)if(!Lt(Y)&&!Lt(Y+1))for(let _t of[5.2,5.9])$.push(Z.p[Y].x,Z.p[Y].y+_t,Z.p[Y].z,Z.p[Y+1].x,Z.p[Y+1].y+_t,Z.p[Y+1].z);if($.length){let Y=new Re;Y.setAttribute("position",new ce($,3)),U.add(new tr(Y,y))}let mt=Y=>Z.st[Y]!=="1"&&!Lt(Y)&&Math.abs(Jt(Y))<1.3&&(r(Z.p[Y].x,Z.p[Y].z)||Y<Z.p.length-1&&r((Z.p[Y].x+Z.p[Y+1].x)/2,(Z.p[Y].z+Z.p[Y+1].z)/2));gt(w(Z,Ut,Gt,Y=>mt(Y)||Y&&mt(Y-1)?[[-2.6,-.12],[-1.7,.165],[1.7,.165],[2.6,-.12]]:null),k,0);{let Y=[];for(let _t=Math.max(1,Ut);_t<Gt;_t++)if(mt(_t)&&!mt(_t-1)){let Et=M.copy(Z.p[_t+1]).sub(Z.p[_t-1]).setY(0).normalize();for(let lt of[-1,1]){let dt=lt<0?-7:13,Xt=_t;for(;Xt<Gt&&mt(Xt);)Xt++;let he=lt<0?_t*10-6:(Xt-1)*10+12,X=l(Z,he,new I),yt=X.x-Et.z*3*lt,Tt=X.z+Et.x*3*lt;r(yt,Tt)||Y.push([yt,s(yt,Tt),Tt,Math.atan2(-Et.z,Et.x)+(lt<0?Math.PI:0)])}}if(Y.length)for(let[_t,Et]of ht){let lt=new Je(_t,Et,Y.length);Y.forEach((dt,Xt)=>lt.setMatrixAt(Xt,x.compose(E.set(dt[0],dt[1],dt[2]),v.setFromAxisAngle(S,dt[3]),R))),lt.castShadow=!0,lt.computeBoundingSphere(),U.add(lt)}}for(let[Y,_t]of Z.eki)if(Math.floor(_t/Q)===ee&&!(qt&&Y==="\u5409\u826F\u5409\u7530")){let Et=_t%2?1:-1,lt=1.55*Et,dt=4.6*Et,Xt=Math.max(1,_t-4),he=Math.min(Z.p.length-2,_t+4),X=(j,K)=>Et>0?[j,K]:[j,K],yt=j=>Et>0?j:j.slice().reverse();gt(w(Z,Xt,he,j=>yt([[lt,-Math.min(2,Jt(j)+.6)],[lt,1.05],[dt,1.05],[dt,-Math.max(.6,Math.min(1.6,Jt(j)+.6))]])),g),gt(w(Z,Xt,he,()=>yt([[lt+.55*Et,1.07],[lt+.85*Et,1.07]])),p,0),gt(w(Z,_t-2,_t+2,()=>yt([[lt-.2*Et,3.95],[dt+.2*Et,3.7],[dt+.2*Et,3.55],[lt-.2*Et,3.8],[lt-.2*Et,3.95]])),_);let Tt=Z.p[_t],Bt=Z.p[_t+1].clone().sub(Z.p[_t-1]).setY(0).normalize();for(let j of[-2,0,2]){let K=Z.p[_t+j],et=new Wt(new oe(.08,.08,2.7,8),f);et.position.set(K.x-Bt.z*(dt-1*Et),K.y+2.4,K.z+Bt.x*(dt-1*Et)),et.castShadow=!0,U.add(et)}let ie=$e(512,256,(j,K,et)=>{j.fillStyle="#fdfdfb",j.fillRect(0,0,K,et),j.fillStyle="#c8202c",j.fillRect(0,176,K,26),j.fillStyle="#1a1a1e",j.textAlign="center",j.font='700 74px "Hiragino Sans","Yu Gothic",sans-serif',j.fillText(Y,K/2,92,K-40),j.font='500 38px "Hiragino Sans","Yu Gothic",sans-serif',j.fillText(Fy[Y]??"",K/2,150,K-40)}),ne=new Wt(new Ve(2.4,1.2),new Kt({map:ie,roughness:.5,side:ye,color:13158600})),F=new Wt(ne.geometry,ne.material);for(let[j,K]of[[ne,0],[F,Math.PI]]){j.position.set(Tt.x-Bt.z*(dt-.35*Et),Tt.y+2.35,Tt.z+Bt.x*(dt-.35*Et));let et=Math.atan2(Bt.x,Bt.z)+Math.PI/2+K;j.rotation.y=et,j.translateZ(.04),U.add(j)}ne.material.side=Ri;let N=new gi(new ci({map:ie,color:12105912,fog:!1}));N.scale.set(3.4,1.7,1),N.position.set(Tt.x,Tt.y+8.2,Tt.z),U.add(N)}return U.traverse(Y=>{Y.matrixAutoUpdate=!1,Y.updateMatrix()}),U},O="#c41f2b",B=$e(2048,320,(Z,qt,ee)=>{Z.fillStyle=O,Z.fillRect(0,0,qt,ee);let U=qt/18.2,Ut=(Gt,Jt)=>{Z.fillStyle="#8d9296",Z.beginPath(),Z.roundRect(Gt*U-5,66,Jt*U+10,112,9),Z.fill();let gt=Z.createLinearGradient(0,70,0,174);gt.addColorStop(0,"#3b4a55"),gt.addColorStop(1,"#161c22"),Z.fillStyle=gt,Z.beginPath(),Z.roundRect(Gt*U,71,Jt*U,102,6),Z.fill(),Z.fillStyle="#8d9296";for(let Lt=1;Lt<Math.round(Jt/.9);Lt++)Z.fillRect(Gt*U+Jt*U*Lt/Math.round(Jt/.9)-2,71,4,102)};for(let Gt of[2.2,8.35,14.5]){Z.fillStyle="#7d1119",Z.fillRect(Gt*U-3,46,1.4*U+6,250),Z.fillStyle="#b81c27",Z.fillRect(Gt*U,48,1.4*U,248),Z.fillStyle="#20272d";for(let Jt of[.12,.78])Z.beginPath(),Z.roundRect((Gt+Jt)*U,71,.5*U,100,6),Z.fill();Z.fillStyle="#7d1119",Z.fillRect((Gt+.69)*U,48,3,248)}Ut(.5,1.3),Ut(4.05,3.9),Ut(10.2,3.9),Ut(16.35,1.3),Z.fillStyle="#00000030",Z.fillRect(0,ee-26,qt,26),Z.fillStyle="#ffffff22",Z.fillRect(0,22,qt,5)}),H=$e(512,640,(Z,qt,ee)=>{Z.fillStyle=O,Z.fillRect(0,0,qt,ee),Z.fillStyle="#15191d",Z.beginPath(),Z.roundRect(24,96,464,210,16),Z.fill();for(let[U,Ut]of[[40,140],[332,140]]){let Gt=Z.createLinearGradient(0,110,0,290);Gt.addColorStop(0,"#5b7180"),Gt.addColorStop(1,"#1d262d"),Z.fillStyle=Gt,Z.fillRect(U,112,Ut,178)}Z.fillStyle="#a81824",Z.fillRect(192,60,128,560),Z.strokeStyle="#6d0e15",Z.lineWidth=5,Z.strokeRect(192,60,128,560),Z.fillStyle="#26323a",Z.fillRect(212,112,88,170),Z.fillStyle="#0b0d10",Z.fillRect(196,28,120,42),Z.fillStyle="#ffe9b0",Z.font='700 30px "Hiragino Sans",sans-serif',Z.textAlign="center",Z.fillText("\u666E \u901A",256,60);for(let U of[78,434])Z.fillStyle="#d8d8d4",Z.beginPath(),Z.arc(U,400,34,0,7),Z.fill(),Z.fillStyle="#fffbe6",Z.beginPath(),Z.arc(U,400,25,0,7),Z.fill(),Z.fillStyle="#6d0e15",Z.fillRect(U-30,452,60,26);Z.fillStyle="#3a3d40",Z.fillRect(0,600,qt,40)}),nt=new Kt({map:B,color:14079702,roughness:.32,envMapIntensity:.9}),V=new Kt({map:H,color:14079702,roughness:.32,envMapIntensity:.9}),ft=h(10229280,.35),wt=h(8159620,.7),bt=h(2500651,.8),Dt=new cn({color:new $t(3.2,2.9,2.2)}),Vt=Z=>{let qt=new Ue,ee=18.2,U=1.36,Ut=1.05,Gt=3.55,Jt=(b,$)=>{let mt=new Wt(b,$);return mt.castShadow=!0,mt.receiveShadow=!0,qt.add(mt),mt};for(let b of[-1,1]){let $=Jt(new Ve(ee,Gt-Ut),nt);$.rotation.y=b*Math.PI/2,$.position.set(b*U,(Ut+Gt)/2,0)}for(let b of[-1,1]){let $=Jt(new Ve(U*2,Gt-Ut+.15),b===1===Z?V:ft);$.position.set(0,(Ut+Gt)/2+.05,b*(ee/2+(b===1===Z?.06:0))),b<0&&($.rotation.y=Math.PI)}let gt=8,Lt=[],It=[];for(let b=0;b<=gt;b++){let $=Math.PI*b/gt,mt=U*Math.sign(Math.cos($))*Math.pow(Math.abs(Math.cos($)),.55),Y=Gt+.48*Math.pow(Math.sin($),.8);Lt.push(mt,Y,-ee/2-.03,mt,Y,ee/2+.03)}for(let b=0;b<gt;b++){let $=b*2;It.push($,$+2,$+1,$+1,$+2,$+3)}for(let b of[0,1]){let $=Lt.length/3;Lt.push(0,Gt,b?ee/2+.03:-ee/2-.03);for(let mt=0;mt<gt;mt++){let Y=mt*2+b;b?It.push($,Y,Y+2):It.push($,Y+2,Y)}}let kt=new Re;kt.setAttribute("position",new ce(Lt,3)),kt.setIndex(It),kt.computeVertexNormals(),wt.side=ye,Jt(kt,wt),Jt(jt([ut(1.7,.32,2.2,0,4.12,-5,.08),ut(1.7,.32,2.2,0,4.12,0,.08),ut(1.7,.32,2.2,0,4.12,5,.08)]),wt);let D=[ut(2.3,.35,ee-1,0,.86,0,.05),ut(1.9,.5,4.4,0,.5,0,.05)];for(let b of[-6.2,6.2]){D.push(ut(2.1,.32,2.9,0,.5,b,.05));for(let $ of[-1.05,1.05])for(let mt of[-.53,.53])D.push(new oe(.42,.42,.13,16).rotateZ(Math.PI/2).translate(mt,.42,b+$))}if(Z)for(let[b,$,mt,Y]of[[-.6,4.25,.6,4.75],[.6,4.75,-.5,5.2]]){let _t=Math.hypot(mt-b,Y-$);D.push(ut(.07,.07,_t,0,0,0,.01).rotateX(-Math.atan2(Y-$,mt-b)).translate(0,($+Y)/2,6.5+(b+mt)/2))}if(Z&&D.push(ut(1.7,.05,.1,0,5.2,6,.01)),Jt(jt(D),bt),Z)for(let b of[-.95,.95]){let $=new Wt(new Ai(.12,14),Dt);$.position.set(b*.99,Ut+.99,ee/2+.075),qt.add($)}return qt},Pt=[];a.forEach((Z,qt)=>{let ee=qt?4:6,U=15.5,Ut=Z.eki.map(Lt=>Lt[1]*10).filter(Lt=>Lt>60&&Lt<Z.L-60),Gt=[[0,0]],Jt=0,gt=0;for(let Lt of[...Ut,Z.L])Jt+=(Lt-gt)/U+6,Gt.push([Jt,Lt]),Lt<Z.L&&(Jt+=14,Gt.push([Jt,Lt])),gt=Lt;Z.T=Jt,Z.W=Gt;for(let Lt=0;Lt<ee;Lt++){let It=Vt(!0),kt=Vt(!1);kt.children,It.visible=kt.visible=!1,i.add(It,kt),Pt.push({l:Z,t:Jt*(Lt+.35)/ee,k:1,a:It,b:kt})}});let te=Z=>Z*Z*(3-2*Z),ue=(Z,qt)=>{for(let ee=1;ee<Z.W.length;ee++)if(qt<=Z.W[ee][0]){let[U,Ut]=Z.W[ee-1],[Gt,Jt]=Z.W[ee];if(Ut===Jt)return Ut;let gt=Gt-U,Lt=(qt-U)/gt,It=6/gt,kt=Lt<It?Lt*Lt/(2*It):Lt>1-It?1-It-(1-Lt)*(1-Lt)/(2*It):Lt-It/2;return Ut+(Jt-Ut)*kt/(1-It)}return Z.L},_e=new I,xt=new I,Nt=new Se,Ft=9,ae=0,Ot=(Z,qt,ee)=>{l(qt,ee+6.2,_e),l(qt,ee-6.2,xt),Z.position.copy(_e).add(xt).multiplyScalar(.5),Z.position.y+=.17,Nt.lookAt(_e,xt,S),Z.quaternion.setFromRotationMatrix(Nt);let U=Math.round(ee/10);Z.visible=qt.st[Math.min(qt.st.length-1,U)]!=="2"&&ee>19&&ee<qt.L-10&&o(Z.position.x,Z.position.z)},Ee=new Map;return a.forEach(Z=>Z.p.forEach((qt,ee)=>{if(Z.st[ee]==="0"&&ee<Z.p.length-1){let U=Math.floor(qt.x/20)+","+Math.floor(qt.z/20);Ee.has(U)||Ee.set(U,[]),Ee.get(U).push([Z,ee])}})),{TR:Pt,LN:a,ashi:(Z,qt)=>{let ee=Math.floor(Z/20),U=Math.floor(qt/20),Ut=-9;for(let Gt=-1;Gt<2;Gt++)for(let Jt=-1;Jt<2;Jt++)for(let[gt,Lt]of Ee.get(ee+Gt+","+(U+Jt))??[]){let It=gt.p[Lt],kt=gt.p[Lt+1],D=kt.x-It.x,b=kt.z-It.z,$=D*D+b*b,mt=((Z-It.x)*D+(qt-It.z)*b)/$;if(mt<-.01||mt>1.01)continue;let Y=Math.abs((Z-It.x)*b-(qt-It.z)*D)/Math.sqrt($),_t=It.y+(kt.y-It.y)*mt;_t-s(Z,qt)>1.4||(Ut=Math.max(Ut,_t+.1-Math.max(0,Y-1.75)*.7))}return Ut},densha:()=>Vt(!0),step(Z,qt,ee){Ft+=Z;let U=0;for(let Ut of Pt){Ut.a.visible&&Math.hypot(qt.x-Ut.a.position.x,qt.z-Ut.a.position.z)<260&&(U=1);let Gt=ue(Ut.l,Ut.t),Jt=Ut.a.position,gt=1,Lt=qt.x-Jt.x,It=qt.z-Jt.z;if(Ut.a.visible&&Lt*Lt+It*It<8100){let D=_e.set(0,0,1).applyQuaternion(Ut.a.quaternion),b=Lt*D.x+It*D.z,$=Math.abs(Lt*D.z-It*D.x);b>0&&$<2.3+b*.02&&Math.abs(ee-Jt.y)<3&&(gt=Math.max(0,Math.min(1,(b-14)/42)))}Ut.k+=(gt-Ut.k)*Math.min(1,Z*(gt<Ut.k?3:.8)),gt===0&&(Ut.k=Math.min(Ut.k,.02)),Ut.k<.021&&gt===0&&(Ut.k=0),Ut.t+=Z*Ut.k,Ut.t>Ut.l.T&&(Ut.t=0);let kt=ue(Ut.l,Ut.t);Ot(Ut.a,Ut.l,kt),Ot(Ut.b,Ut.l,kt-18.7);for(let D of[Ut.a,Ut.b])if(D.visible&&Math.abs(ee-D.position.y)<3){let b=_e.set(0,0,1).applyQuaternion(D.quaternion),$=qt.x-D.position.x,mt=qt.z-D.position.z,Y=$*b.x+mt*b.z,_t=$*b.z-mt*b.x;if(Math.abs(Y)<9.6&&Math.abs(_t)<1.95){let Et=(_t<0?-1.95:1.95)-_t;qt.x+=b.z*Et,qt.z-=b.x*Et}}}if(ae+=Z,q.color.setRGB(U&&ae%1<.5?3.2:.1,.02,.02),Ft>.25){Ft=0;let Ut=0;a.forEach((Gt,Jt)=>{for(let gt=0;gt*Q<Gt.p.length-1;gt++){let Lt=Gt.p[Math.min(Gt.p.length-1,gt*Q+Q/2)],It=Math.hypot(Lt.x-qt.x,Lt.z-qt.z),kt=Jt+"_"+gt,D=ot.get(kt);if(It<900&&!D&&!Ut){let b=W(Gt,Jt,gt);i.add(b),ot.set(kt,b),Ut=It>420?1:0}else D&&It>1100&&(D.traverse(b=>{b.isInstancedMesh?b.dispose():b.geometry&&!b.isSprite&&b.geometry.dispose()}),i.remove(D),ot.delete(kt))}})}},reset(){Ft=9}}}var lf=[["\u5409\u826F\u30EF\u30A4\u30AD\u30AD\u30D3\u30FC\u30C1",34.781273,137.096084],["\u6075\u6BD4\u5BFF\u6D77\u6C34\u6D74\u5834",34.777023,137.088707],["\u5BFA\u90E8\u6D77\u6C34\u6D74\u5834",34.782768,137.129266],["\u5927\u6D66\u6D77\u6C34\u6D74\u5834",34.722866,137.04579]],ky=[[34.7893,137.0159,34],[34.7944,137.0147,14],[34.8261,137.0023,14],[34.78867,137.11514,14],[34.78562,137.10735,12],[34.78522,137.1263,14],[34.78439,137.14102,14],[34.77925,137.08025,18],[34.72509,137.03245,14]];function z1(i,{iti:t,takasa:e,tochi:n,michi:s,uchiKa:r,mizu:o,M_:a,OX:l,OZ:h,lite:d}){let m=new Map,c=new je,u=new I,f=new I,g=new Se,p=new I(0,1,0),_=(Q,ot)=>{let W=Math.sin(Q*12.9898+ot*78.233)*43758.5453;return W-Math.floor(W)},y=(()=>{let ot=[],W=[];for(let B=0;B<=5;B++)for(let H=0;H<=8;H++){let nt=Math.PI*H/8,V=1+.09*(_(H*3.1,B*1.7)-.5);ot.push(Math.cos(nt)*.72*V,Math.pow(Math.sin(nt),.75)*.86*V,(B/5-.5)*3.04)}for(let B=0;B<5;B++)for(let H=0;H<8;H++){let nt=B*9+H;W.push(nt,nt+8+1,nt+1,nt+1,nt+8+1,nt+8+2)}for(let B of[0,5]){let H=ot.length/3;ot.push(0,0,(B/5-.5)*3.2);for(let nt=0;nt<8;nt++){let V=B*9+nt;B?W.push(H,V+1,V):W.push(H,V,V+1)}}let O=new Re;return O.setAttribute("position",new ce(ot,3)),O.setIndex(W),O.computeVertexNormals(),O})(),w=me({c:3097632,s:2.6,b:2.8,r:.85,lo:.35,hi:1.35,tint:"1.,.96,.8",side:ye}),v={bs:0},E=(Q,ot)=>{let W=new Ue,O=[];for(let B=-34;B<=34;B+=1.85)for(let H=-33;H<=33;H+=3){if(B*B+H*H>1156)continue;let nt=Math.round(Q/1.85)*1.85+B,V=Math.round(ot/3)*3+H,ft=Math.round(nt/1.85)+","+Math.round(V/3);if(E.mi.has(ft))continue;let wt=n(nt,V);wt!==2&&wt!==4&&wt!==1||s(nt,V)||s(nt,V+1.5)||s(nt,V-1.5)||r(nt,V)||o(nt,V)||(E.mi.add(ft),O.push([nt,V,ft]))}if(O.length){let B=new Je(y,w,O.length);O.forEach(([H,nt],V)=>{let ft=e(H,nt-1.5),wt=e(H,nt+1.5);c.setFromEuler(new xn(-Math.atan2(wt-ft,3),0,0)),B.setMatrixAt(V,g.compose(u.set(H,(ft+wt)/2-.06,nt),c,f.set(1,.95+_(H,nt)*.12,1)))}),B.castShadow=B.receiveShadow=!0,B.computeBoundingSphere(),W.add(B)}return W.userData=O.map(B=>B[2]),W};E.mi=new Set;let M=new Kt({color:14212314,roughness:.45,side:ye}),x=new Kt({color:2054794,roughness:.5,side:ye}),S=new Kt({color:8364954,roughness:.8}),R=new Kt({color:1581866,roughness:.15}),C=new Kt({color:12172476,roughness:.5}),P=(()=>{let ot=(O,B,H,nt)=>{let V=[],ft=[];for(let bt=0;bt<=12;bt++){let Dt=bt/12,Vt=1.45*Math.pow(Math.sin(Math.min(1,(1-Dt)*1.45)*Math.PI/2),.8),Pt=-5+10.4*Dt,te=Math.pow(Dt,3)*.75;for(let ue of[-1,1])V.push(ue*Vt*H,O+te*(O>0?1:.2),Pt-(1-H)*Dt,ue*Vt*nt,B+te,Pt)}for(let bt=0;bt<12;bt++)for(let Dt of[0,2]){let Vt=bt*4+Dt;ft.push(Vt,Vt+4,Vt+1,Vt+1,Vt+4,Vt+5)}ft.push(0,1,2,2,1,3);let wt=new Re;return wt.setAttribute("position",new ce(V,3)),wt.setIndex(ft),wt.computeVertexNormals(),wt},W=new yn;for(let O=0;O<=12;O++){let B=O/12,H=1.4*Math.pow(Math.sin(Math.min(1,(1-B)*1.45)*Math.PI/2),.8);W[O?"lineTo":"moveTo"](H,-5+10.4*B)}for(let O=12;O>=0;O--){let B=O/12;W.lineTo(-1.4*Math.pow(Math.sin(Math.min(1,(1-B)*1.45)*Math.PI/2),.8),-5+10.4*B)}return[[ot(-.5,.35,.72,.95),x],[ot(.35,.95,.95,1),M],[new Ci(W).rotateX(Math.PI/2).translate(0,.55,0),S],[jt([ut(1.9,1.75,2.3,0,1.4,-1.2,.12),ut(2.2,.12,2.7,0,2.32,-1.2,.05)]),M],[jt([ut(1.6,.6,.06,0,1.75,-.02,.02),ut(.06,.55,1.7,.96,1.75,-1.2,.02),ut(.06,.55,1.7,-.96,1.75,-1.2,.02)]),R],[jt([new oe(.05,.07,3.4,6).translate(0,3.9,-1.7),ut(1.6,.05,.05,0,4.7,-1.7,.01),new oe(.04,.04,3,6).rotateX(1.1).translate(0,2.2,2.2)]),C]]})();S.side=ye;let z=(Q,ot,W)=>{let O=new Ue,B=[];for(let H=0;H<330&&B.length<W;H+=9)for(let nt=0;nt<6.28&&B.length<W;nt+=9/Math.max(9,H)){let V=Q+Math.cos(nt)*H,ft=ot+Math.sin(nt)*H;if(e(V,ft)>-1||!o(V,ft)||s(V,ft))continue;let wt=1,bt=null;for(let Vt=0;Vt<12;Vt++){let Pt=Vt*.5236;if(!o(V+Math.cos(Pt)*3.4,ft+Math.sin(Pt)*3.4)){wt=0;break}bt===null&&!o(V+Math.cos(Pt)*8.5,ft+Math.sin(Pt)*8.5)&&(bt=Pt)}if(!wt||bt===null||B.some(Vt=>Math.hypot(Vt[0]-V,Vt[1]-ft)<7.5))continue;let Dt=-bt;!o(V+Math.cos(bt+1.57)*5,ft+Math.sin(bt+1.57)*5)||!o(V-Math.cos(bt+1.57)*5,ft-Math.sin(bt+1.57)*5)||B.push([V,ft,Dt+(_(V,ft)>.5?Math.PI:0),.8+_(ft,V)*.35])}if(B.length)for(let[H,nt]of P){let V=new Je(H,nt,B.length);V.castShadow=!0,V.receiveShadow=!0,O.add(V)}return O.userData=B,O},k=(()=>{let Q=new ln([[0,-.3,0],[.15,2,0],[.45,4.2,0],[.95,6.4,0]].map(H=>new I(...H))),ot=new hn(Q,8,.17,7),W=[],O=[];for(let H=0;H<15;H++){let nt=H*2.4,V=.5-H%3*.42,ft=2.5+.5*_(H,3),wt=W.length/3;for(let bt=0;bt<=6;bt++){let Dt=bt/6,Vt=ft*Dt,Pt=6.4+Vt*V-1.5*Dt*Dt*1.1,te=.34*Math.sin(Math.PI*Math.min(1,Dt*.86+.12));for(let ue of[-1,0,1])W.push(.95+Math.cos(nt)*Vt-Math.sin(nt)*te*ue,Pt-Math.abs(ue)*te*.55,Math.sin(nt)*Vt+Math.cos(nt)*te*ue);if(bt)for(let ue of[0,1]){let _e=wt+(bt-1)*3+ue,xt=wt+bt*3+ue;O.push(_e,xt,_e+1,_e+1,xt,xt+1)}}}let B=new Re;return B.setAttribute("position",new ce(W,3)),B.setIndex(O),B.computeVertexNormals(),[[ot,new Kt({color:8020296,roughness:.95})],[B,new Kt({color:5208620,roughness:.7,side:ye})]]})(),q=(Q,ot)=>{let W=new Ue,O=[];for(let B=-200;B<=200;B+=5)for(let H=-200;H<=200;H+=5){let nt=Q+B,V=ot+H,ft=e(nt,V);if(ft<.8||ft>4.5||s(nt,V)||r(nt,V)||o(nt,V)||_(nt,V)>.5)continue;let wt=0;for(let bt=0;bt<8;bt++)e(nt+Math.cos(bt*.785)*32,V+Math.sin(bt*.785)*32)<-.4&&wt++;wt<2||O.some(bt=>Math.hypot(bt[0]-nt,bt[1]-V)<11)||O.length>40||O.push([nt,V])}for(let[B,H]of k)if(O.length){let nt=new Je(B,H,O.length);O.forEach(([V,ft],wt)=>nt.setMatrixAt(wt,g.compose(u.set(V,e(V,ft),ft),c.setFromAxisAngle(p,_(V,ft)*20),f.setScalar(.85+_(ft,V)*.35)))),nt.castShadow=nt.receiveShadow=!0,nt.computeBoundingSphere(),W.add(nt)}return W},J=[...gr.cha.map(([Q,ot])=>({x:(Q-l)*a,z:(ot-h)*a,R:d?230:330,f:E})),...ky.map(([Q,ot,W])=>{let[O,B]=t(Q,ot);return{x:O,z:B,R:900,n:W,f:z,u:1}}),...lf.slice(0,2).map(([,Q,ot])=>{let[W,O]=t(Q,ot);return{x:W,z:O,R:600,f:q}})],ht=9;return{step(Q,ot){ht+=Q;{let O=Math.round(ot.x/1.85),B=Math.round(ot.z/3);if(E.mi.has(O+","+B)&&e(ot.x,ot.z)>-9){let H=ot.x-O*1.85;ot.x=O*1.85+(H<0?-.925:.925)}}let W=Ge.t.value;for(let O of J)if(O.u&&O.g&&Math.hypot(O.x-ot.x,O.z-ot.z)<600){O.g.userData.forEach((H,nt)=>{g.compose(u.set(H[0],-.86+.05*Math.sin(W*1.1+nt),H[1]),c.setFromEuler(new xn(.015*Math.sin(W*.9+nt),H[2],.03*Math.sin(W*1.3+nt*2))),f.setScalar(H[3]));for(let V of O.g.children)V.setMatrixAt(nt,g)});for(let H of O.g.children)H.instanceMatrix.needsUpdate=!0,(!H.boundingSphere||!O.k)&&H.computeBoundingSphere();O.k=1}if(ht>.2){ht=0;let O=0;for(let B of J){let H=Math.hypot(B.x-ot.x,B.z-ot.z);if(H<B.R&&!B.g&&O<2)O++,B.g=B.f(B.x,B.z,B.n),i.add(B.g);else if(B.g&&H>B.R*1.35){if(B.f===E)for(let nt of B.g.userData)E.mi.delete(nt);B.g.traverse(nt=>nt.isInstancedMesh&&nt.dispose()),i.remove(B.g),B.g=null,B.k=0}}}}}}var W1="/nishio-rittai/m0-GCCSSPOM.webp";var G1="/nishio-rittai/m1-XKT3W32C.webp";var X1="/nishio-rittai/m2-4LQ6KKIP.webp";var H1="/nishio-rittai/m3-LRRMWZTT.webp";var q1="/nishio-rittai/m4-SU4XMPW4.webp";var Y1="/nishio-rittai/m5-EZNW32MC.webp";var $1="/nishio-rittai/m6-2P3S2ZX3.webp";var Z1="/nishio-rittai/m7-QDBRKMXY.webp";function Q1(i){let t=i.length,e=0,n=0,s=0,r=0,o=0;for(let _=0;_<t;_++){let y=i[_],w=i[(_+1)%t],v=Math.hypot(w[0]-y[0],w[1]-y[1]);e+=y[0]*w[1]-w[0]*y[1],r+=y[0]/t,o+=y[1]/t,v>n&&(n=v,s=Math.atan2(w[1]-y[1],w[0]-y[0]))}if(e=Math.abs(e/2),e<130)return null;let a=Math.cos(s),l=Math.sin(s),h=1e9,d=-1e9,m=1e9,c=-1e9;for(let[_,y]of i){let w=(_-r)*a+(y-o)*l,v=-(_-r)*l+(y-o)*a;h=Math.min(h,w),d=Math.max(d,w),m=Math.min(m,v),c=Math.max(c,v)}let u=d-h,f=c-m;if(Math.min(u,f)<5||e/(u*f)<.8)return null;let g=(h+d)/2,p=(m+c)/2;return{A:e,L:u,W:f,w:(_,y)=>[r+(_+g)*a-(y+p)*l,o+(_+g)*l+(y+p)*a],an:s}}var j1=(i,t,e)=>i.A>480&&t>34.775&&t<34.825&&e>136.99&&e<137.05,qs=(i,t,e,n,s,r,o,a)=>{let l=i.p.length/3;i.p.push(...t,...e,...n,...s);for(let h=0;h<4;h++)i.n.push(...r),i.c.push(...a);i.u.push(...o),i.i.push(l,l+1,l+2,l,l+2,l+3)};function J1(i,t,e,n,s,r,o,a,l){let h=Math.max(1,Math.round(s.W/8)),d=s.W/h,m=o-.3,c=a+2.3,u=c+d*.2,f=s.L/2,g=(v,E,M)=>{let[x,S]=s.w(v,E);return[x,M,S]},p=[Math.cos(s.an),0,Math.sin(s.an)],_=[-p[2],0,p[0]],y=v=>v.map(E=>-E),w=[.8,.86,.88].map(v=>v*(.86+l*.16));for(let v of[-1,1]){let E=v*s.W/2;qs(i,g(-f,E,m),g(-f,E,c),g(f,E,c),g(f,E,m),v>0?_:y(_),[0,0,0,2.6,s.L,2.6,s.L,0],w)}for(let v=0;v<h;v++){let E=-s.W/2+v*d,M=E+d,x=(E+M)/2,S=Math.hypot(d/2,u-c);for(let[R,C]of[[E,-1],[M,1]]){let P=(u-c)/S,z=d/2/S;qs(i,g(-f,R,c),g(-f,x,u),g(f,x,u),g(f,R,c),[_[0]*C*P,z,_[2]*C*P],[0,0,0,S,s.L,S,s.L,0],w)}for(let R of[-1,1]){let C=R>0?p:y(p),P=i.p.length/3;i.p.push(...g(R*f,E,m),...g(R*f,E,c),...g(R*f,x,u),...g(R*f,M,c),...g(R*f,M,m));for(let z=0;z<5;z++)i.n.push(...C),i.c.push(...w);i.u.push(0,0,0,2.6,d/2,2.6+u-c,d,2.6,d,0),i.i.push(P,P+1,P+2,P,P+2,P+3,P,P+3,P+4)}}if(r){let v=Math.max(1,Math.round(s.W/16)),E=s.W/v;for(let M=0;M<v;M++){let x=-s.W/2+M*E+.9,S=x+E-1.8,R=a+.32,C=a+.55,P=f-1.3;qs(e,g(-P,x,R),g(-P,S,R),g(P,S,R),g(P,x,R),[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1]);let z=[.42,.42,.4];for(let[q,J,ht]of[[[-P,x],[P,x],y(_)],[[-P,S],[P,S],_],[[-P,x],[-P,S],y(p)],[[P,x],[P,S],p]]){qs(t,g(...q,m),g(...q,C),g(...J,C),g(...J,m),ht,[0,0,0,0,0,0,0,0],z);let Q=W=>[W[0]+(ht===p?-.3:0),W[1]],ot=(W,O)=>{let[B,H,nt]=g(...W,C);return[B-ht[0]*O,H,nt-ht[2]*O]};qs(t,ot(q,0),ot(q,.28),ot(J,.28),ot(J,0),[0,1,0],[0,0,0,0,0,0,0,0],z)}let k=Math.max(1,Math.round(s.L/18));for(let q=0;q<k;q++){let[J,ht]=s.w(-f+s.L*(q+.5)/k,(x+S)/2);n.push([J,R,ht,-s.an+q%2*0])}}}else for(let v=-s.W/2+1.1,E=0;v<s.W/2-.8&&E<34;v+=1.7,E++){let M=f-1.2,x=a+.75,S=[.1,.17,.045];qs(t,g(-M,v-.42,a),g(-M,v-.18,x),g(M,v-.18,x),g(M,v-.42,a),y(_),[0,0,0,0,0,0,0,0],S),qs(t,g(-M,v+.42,a),g(-M,v+.18,x),g(M,v+.18,x),g(M,v+.42,a),_,[0,0,0,0,0,0,0,0],S),qs(t,g(-M,v-.18,x),g(-M,v+.18,x),g(M,v+.18,x),g(M,v-.18,x),[0,1,0],[0,0,0,0,0,0,0,0],S.map(R=>R*1.4))}}var tp=()=>{let i=new Kt({vertexColors:!0,transparent:!0,opacity:.4,side:ye,depthWrite:!1,roughness:.28,envMapIntensity:1.1});return i.onBeforeCompile=t=>{t.uniforms.uN=Ge.noi,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL,vR;`).replace("#include <project_vertex>",`#include <project_vertex>
vK=uv;vL=-mvPosition.z;vR=abs(normal.y);`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL,vR;uniform sampler2D uN;`).replace("#include <color_fragment>",`#include <color_fragment>
{float aa=.02+vL*.0012;vec2 a=abs(fract(vec2(vK.x/2.5,vK.y/1.3))-.5);float r=max(smoothstep(.5-(.05+aa)/2.5,.5-.02/2.5,a.x),smoothstep(.5-(.035+aa)/1.3,.5-.01,a.y)*.8);float n=texture2D(uN,vK*.07).r;diffuseColor.rgb=mix(diffuseColor.rgb*(.8+.35*n),vec3(.62,.66,.67),r);diffuseColor.a=mix(mix(.30,.50,n)+.30*smoothstep(.35,.8,vR)+.22*smoothstep(30.,140.,vL),.95,r*smoothstep(160.,30.,vL));}`)},i},ep=()=>new Kt({color:3491871,roughness:.12,envMapIntensity:.8,side:ye}),np=()=>new Kt({vertexColors:!0,roughness:.92,side:ye}),ip=()=>{let i=[new oe(.035,.035,2.2,6).rotateZ(Math.PI/2)];for(let t of[-.85,-.35,.35,.85])for(let e=0;e<7;e++)i.push(new rn(.17,.3,.03).translate(0,.25,0).rotateX(e*Math.PI*2/7).translate(t,0,0));return jt(i)},sp=()=>jt([ut(.24,.16,1.5,-1.15,0,.1,.05),ut(.24,.16,1.5,1.15,0,.1,.05),ut(.24,.16,1.5,0,0,.1,.05),ut(.42,.3,.36,0,.28,.45,.06),ut(2.5,.05,.06,0,.12,.6,.01)]),qy=()=>$e(128,128,(i,t)=>{for(let e=0;e<420;e++){let n=Math.pow(Math.random(),.7)*60,s=Math.random()*6.3;i.fillStyle=`rgba(255,255,255,${.75*(1-n/62)})`,i.beginPath(),i.arc(64+Math.cos(s)*n,64+Math.sin(s)*n,1+Math.random()*2.6,0,7),i.fill()}}),rp=()=>new Kt({color:14080987,roughness:.5}),op=()=>new Kt({color:3108774,roughness:.5});function ap(i){let e=[ip(),sp(),new Ve(3.6,2.6).rotateX(-Math.PI/2).translate(0,.015,-1)],n=[rp(),op(),new cn({map:qy(),color:12108980,transparent:!0,depthWrite:!1})],s=e.map((c,u)=>{let f=new Je(c,n[u],60);return f.frustumCulled=!1,f.count=0,f.renderOrder=-1,i.add(f),f}),r=new Se,o=new je,a=new xn(0,0,0,"YXZ"),l=new I,h=new I(1,1,1),d=[],m=9;return(c,u,f)=>{if(m+=c,m>.4){m=0,d=[];for(let p of f())for(let _ of p)Math.abs(_[0]-u.x)<75&&Math.abs(_[2]-u.z)<75&&d.length<60&&d.push(_)}let g=Ge.t.value;d.forEach((p,_)=>{l.set(p[0],p[1]+.16,p[2]),s[0].setMatrixAt(_,r.compose(l,o.setFromEuler(a.set(-g*7-_,p[3],0)),h)),l.y=p[1]+.06,s[1].setMatrixAt(_,r.compose(l,o.setFromEuler(a.set(0,p[3],0)),h)),l.y=p[1]+.01;let y=1+.06*Math.sin(g*5+_);s[2].setMatrixAt(_,r.compose(l,o,new I(y,1,y)))});for(let p of s)p.count=d.length,d.length&&(p.instanceMatrix.needsUpdate=!0)}}var cp=(i,t)=>{let e=[],n=(d,m,c=.09)=>{let u=new I(...d),f=new I(...m),g=f.clone().sub(u),p=new oe(c,c,g.length(),6);p.applyQuaternion(new je().setFromUnitVectors(new I(0,1,0),g.clone().normalize()));let _=u.add(f).multiplyScalar(.5);e.push(p.translate(_.x,_.y,_.z))},s=d=>1.75-d*.045,r=[0,3.2,6.4,9.6,12.8,16],o=[[-1,-1],[1,-1],[1,1],[-1,1]];for(let d=0;d<5;d++)for(let m=0;m<4;m++){let c=o[m],u=o[(m+1)%4],f=r[d],g=r[d+1],p=s(f),_=s(g);n([c[0]*p,f,c[1]*p],[c[0]*_,g,c[1]*_],.14),n([c[0]*p,f,c[1]*p],[u[0]*_,g,u[1]*_],.06),n([u[0]*p,f,u[1]*p],[c[0]*_,g,c[1]*_],.06),n([c[0]*_,g,c[1]*_],[u[0]*_,g,u[1]*_],.07)}n([0,15.8,0],[0,20,0],.12);let a=new Wt(jt(e),t);i.add(a);let l=new Ue,h=[];for(let d=0;d<3;d++){let m=d*2.094;h.push(ut(.07,3,.34,1.15,18.3,0,.02).rotateY(m)),h.push(ut(1.15,.06,.12,.57,19.2,0,.02).rotateY(m)),h.push(ut(1.15,.06,.12,.57,17.4,0,.02).rotateY(m))}return l.add(new Wt(jt(h),t)),i.add(l),l},lp=i=>{let e=d=>2.3*Math.pow(Math.sin(Math.min(1,(1-d)*1.8)*Math.PI/2),.75),n=(d,m,c,u)=>{let f=[],g=[];for(let _=0;_<=16;_++){let y=_/16,w=-10+20*y,v=Math.pow(y,3)*.9;for(let E of[-1,1])f.push(E*e(y)*c,d+v*(d>0?1:0),w-(1-c)*y*2,E*e(y)*u,m+v,w)}for(let _=0;_<16;_++)for(let y of[0,2]){let w=_*4+y;g.push(w,w+4,w+1,w+1,w+4,w+5)}g.push(0,1,2,2,1,3);let p=new Re;return p.setAttribute("position",new ce(f,3)),p.setIndex(g),p.computeVertexNormals(),p},s=new Kt({color:14672867,roughness:.4,side:ye}),r=new Kt({color:1855366,roughness:.5,side:ye}),o=new Kt({color:1450539,roughness:.12}),a=new yn;for(let d=0;d<=16;d++)a[d?"lineTo":"moveTo"](e(d/16),-10+20*d/16);for(let d=16;d>=0;d--)a.lineTo(-e(d/16),-10+20*d/16);let l=(d,m)=>{let c=new Wt(d,m);c.castShadow=c.receiveShadow=!0,i.add(c)};l(n(-.7,.3,.7,.94),r),l(n(.3,1.35,.94,1),s),l(new Ci(a).rotateX(Math.PI/2).translate(0,1,0),s),l(jt([ut(3.7,2,11.5,0,2,-2.2,.25),ut(2.9,1.7,3.6,0,3.8,.6,.2),ut(.12,2.4,.12,0,5.6,-.2,.03),ut(1.6,.1,.1,0,6.2,-.2,.03)]),s);let h=[ut(2.5,.75,.08,0,4.05,2.42,.02)];for(let d of[-1,1]){h.push(ut(.08,.7,2.9,d*1.46,4.05,.6,.02));for(let m=0;m<6;m++)h.push(ut(.08,.8,1.45,d*1.86,2.25,-7.1+m*1.8,.02))}l(jt(h),o)};function hp(i,{iti:t,takasa:e,chikai:n,A:s}){let r=(m,c,u,f)=>{let[g,p]=t(m,c);return{x:g,z:p,R:u,f}},o=new Kt({color:14541282,roughness:.45}),a=null,l=null,h=[r(34.87699,137.08273,800,(m,c)=>{m.position.set(c.x,e(c.x,c.z)-.1,c.z),m.rotation.y=.6,a=cp(m,o)}),r(34.79431,137.01623,900,(m,c)=>{m.position.set(c.x,-.55,c.z),m.rotation.y=-Math.PI/2-.12,lp(m),l=m}),r(34.79446,137.01431,420,(m,c)=>{let u=null,f=0;if(n(c.x,c.z,40,"t",S=>{for(let R=0;R<S.p.length;R++){let C=S.p[R],P=S.p[(R+1)%S.p.length],z=Math.hypot(P[0]-C[0],P[1]-C[1]),k=(C[0]+P[0])/2,q=(C[1]+P[1])/2,J=0;for(let W=0;W<S.p.length;W++){let O=S.p[W],B=S.p[(W+1)%S.p.length];J+=O[0]*B[1]-B[0]*O[1]}if(Math.abs(J)/2<900)continue;let ht=J>0?1:-1,Q=(P[1]-C[1])/z*ht,ot=-(P[0]-C[0])/z*ht;if(ot<-.8&&z>12){let W=z-(q-c.z)*.2;W>f&&(f=W,u=[k,q,Q,ot,z])}}}),!u)return;let[g,p,_,y]=u,w=$e(1024,160,(S,R,C)=>{S.fillStyle="#5a1c1c",S.fillRect(0,0,R,C),S.fillStyle="#fff",S.font='800 104px "Hiragino Sans",sans-serif',S.textAlign="center",S.textBaseline="middle",S.fillText("\u4E00\u8272\u3055\u304B\u306A\u5E83\u5834",R/2,C/2+4,R-80)});m.position.set(g+_*.12,e(g,p),p+y*.12),m.rotation.y=Math.atan2(_,y);let v=new Wt(new Ve(11,1.72).translate(0,5.7,.02),new Kt({map:w,roughness:.6}));m.add(v);let E=new oe(6.6,6.6,3.6,18,1,!0,-.72,1.44).rotateX(-Math.PI/2).translate(0,-3.1,1.9),M=new Wt(E,new Kt({color:14207920,roughness:.6,side:ye}));M.castShadow=!0,m.add(M);let x=[];for(let S of[-1,1])x.push(new oe(.09,.09,2,8).translate(S*4.1,1,3.5));m.add(new Wt(jt(x),o))})],d=9;return(m,c)=>{d+=m;let u=Ge.t.value;if(a&&(a.rotation.y=u*1.3),l&&(l.position.y=-.5+.05*Math.sin(u*.8),l.rotation.z=.012*Math.sin(u*.7)),d>.3){d=0;for(let f of h){let g=Math.hypot(f.x-c.x,f.z-c.z);if(g<f.R&&!f.g){f.g=new Ue,f.f(f.g,f),f.g.traverse(p=>{p.isMesh&&(p.castShadow=!0,p.receiveShadow=!0)}),i.add(f.g);break}f.g&&(f.g.visible=g<f.R*1.3)}}}}var Wn=(i,t=.7,e={})=>new Kt({color:i,roughness:t,...e}),bn=(i,t,e)=>{let n=new Wt(t,e);return n.castShadow=n.receiveShadow=!0,i.add(n),n},K1=(i,t,e,n)=>{let s=i/2,r=t/2,o=Math.max(.01,s-r*n),a=[[-s,0,-r],[s,0,-r],[s,0,r],[-s,0,r],[-o,e,0],[o,e,0]],l=[[3,2,5],[3,5,4],[1,0,4],[1,4,5],[0,3,4],[2,1,5]],h=[];for(let m of l)for(let c of m)h.push(...a[c]);let d=new Re;return d.setAttribute("position",new ce(h,3)),d.computeVertexNormals(),d},up=({densha:i})=>[[W1,"\u8D64\u3044 \u96FB\u8ECA","\u897F\u5C3E\u7DDA\u3068 \u84B2\u90E1\u7DDA\u3092 \u8D70\u308B",[34.86405,137.05745],10,t=>{let e=i();e.scale.setScalar(.5),e.rotation.y=1,t.add(e),bn(t,ut(11,.12,3.2,0,-.06,0,.02).rotateY(1-Math.PI/2),Wn(8089443,.95))},"\u540D\u9244 \u897F\u5C3E\u99C5","NagoyaRailwayCompanyType6000\uFF08CC BY-SA 3.0\uFF09"],[G1,"\u8D64\u308C\u3093\u304C\u306E \u66F8\u5EAB","\u5927\u6B63\u306E \u3053\u308D\u306B \u305F\u3063\u305F",[34.87415,137.05375],9,t=>{let e=$e(512,512,(n,s,r)=>{n.fillStyle="#94422f",n.fillRect(0,0,s,r);for(let o=0;o<44;o++)for(let a=-1;a<18;a++)n.fillStyle=`hsl(${8+Math.random()*7},50%,${31+Math.random()*10}%)`,n.fillRect(a*30+o%2*15,o*11.7,28,10);for(let o=0;o<3;o++)for(let a=0;a<4;a++){let l=42+a*122,h=40+o*165;n.fillStyle="#d8d2c2",n.fillRect(l-7,h-9,72,112),n.fillStyle="#26343c",n.fillRect(l,h,58,94),n.fillStyle="#e8e4da",n.fillRect(l+27,h,4,94),n.fillRect(l,h+44,58,4)}});bn(t,new rn(5.6,5,4.3).translate(0,2.5,0),new Kt({map:e,roughness:.85})),bn(t,K1(6.2,4.9,1.3,1).translate(0,5,0),Wn(4869973,.6)),bn(t,jt([ut(1.7,.2,.9,0,2,2.5,.03),ut(1.7,.5,.08,0,2.3,2.9,.02),ut(.16,1.9,.16,-.7,1,2.8,.03),ut(.16,1.9,.16,.7,1,2.8,.03),ut(1.6,.3,1.2,0,.15,2.8,.03)]),Wn(14011835)),bn(t,ut(.8,1.5,.06,0,1,2.17,.01),Wn(2040612))},"\u897F\u5C3E\u5E02\u5CA9\u702C\u6587\u5EAB","At by At\uFF08CC0\uFF09"],[X1,"\u56FD\u5B9D \u5F25\u9640\u5802","\u3072\u308F\u3060\u3076\u304D\u306E \u3084\u3055\u3057\u3044 \u5C4B\u6839",[34.80925,137.07268],9,t=>{bn(t,ut(5.4,.5,4.8,0,.25,0,.03),Wn(7162416));let e=[];for(let n of[-2.1,-.7,.7,2.1])for(let s of[-1.8,1.8])e.push(new oe(.11,.12,2.2,8).translate(n,1.5,s));bn(t,jt(e),Wn(7620650)),bn(t,ut(4.1,2,3.4,0,1.5,0,.02),Wn(5058332));for(let n=0;n<4;n++){let s=1-n*.23;bn(t,K1(7.6*s+.2,6.6*s,.95,1).translate(0,2.55+n*.36+n*n*.05,0),Wn(8016436,.95))}bn(t,ut(2,.32,.4,0,4.55,0,.04),Wn(5913124))},"\u91D1\u84EE\u5BFA\uFF08\u897F\u5C3E\u5E02\u5409\u826F\u753A\uFF09","\u96EA\u91CE\u6EFE\u6EFE\uFF08CC0\uFF09"],[H1,"\u3046\u306A\u304E\u306E \u30CF\u30A6\u30B9","\u3042\u305F\u305F\u304B\u3044 \u6C60\u3067 \u305D\u3060\u3066\u308B",[34.79843,137.0251],9,t=>{bn(t,ut(7.4,.3,5.4,0,.1,0,.05),Wn(9276292)),bn(t,ut(6.8,.12,4.8,0,.22,0,.02),new Kt({color:3953956,roughness:.1}));for(let[s,r]of[[-1.7,-1.1],[1.6,1.1]]){let o=bn(t,ip(),rp()),a=bn(t,sp(),op());o.position.set(s,.46,r),a.position.set(s,.36,r),o.onBeforeRender=()=>{o.rotation.x=-Ge.t.value*6}}let e=new Kt({color:13624554,transparent:!0,opacity:.28,roughness:.2,side:ye,depthWrite:!1}),n=[];for(let s of[-1,1]){let r=s*1.35;for(let o of[-1,1]){let a=new Wt(new Ve(7.2,1.52).rotateX(-Math.PI/2),e);a.rotation.x=o*.42,a.position.set(0,2.3,r+o*.68),t.add(a)}}for(let s=0;s<6;s++){let r=-3.6+s*1.44;for(let o of[-2.7,0,2.7])n.push(ut(.06,2,.06,r,1,o,.01));for(let o of[-1,1])for(let a of[-1,1])n.push(ut(.05,.05,1.5,0,0,0,.01).rotateX(a*.42).translate(r,2.3,o*1.35+a*.68))}for(let s of[-2.7,0,2.7])n.push(ut(7.2,.06,.06,0,2,s,.01));for(let s of[-1.35,1.35])n.push(ut(7.2,.06,.06,0,2.6,s,.01));bn(t,jt(n),Wn(15001832,.4))},"\u897F\u5C3E\u5E02\u4E00\u8272\u753A","At by At\uFF08CC BY-SA 3.0\uFF09"],[q1,"\u4F50\u4E45\u5CF6\u3078 \u884C\u304F \u8239","\u4E00\u8272\u306E \u6E2F\u304B\u3089 \u5CF6\u3078 \u308F\u305F\u308B",[34.79452,137.01583],22,t=>{let e=new Ue;lp(e),e.position.y=.75,e.rotation.y=.8,t.add(e),bn(t,new oe(10.5,10.5,.3,48).translate(0,0,0),new Kt({color:1924971,roughness:.12}))},"\u4F50\u4E45\u5CF6\u306E \u6E2F\u3068 \u4E00\u8272\u6E2F","gundam2345\uFF08CC BY 3.0\uFF09"],[Y1,"\u30E4\u30B7\u306E \u6728\u306E \u306F\u307E","\u767D\u3044 \u7802\u306E \u6D77\u6C34\u6D74\u5834",[34.78148,137.09595],8,t=>{bn(t,new oe(3.9,4,.35,40).translate(0,.1,0),Wn(14865064,.95));let e=bn(t,new oe(3.92,3.92,.3,40,1,!1,-.75,1.5).translate(0,.16,0),new Kt({color:3116956,roughness:.1}));for(let[n,s,r,o]of[[-1.5,-.8,1,0],[.4,-1.6,1.25,2],[1.9,-.6,.85,4]]){let a=new Ue,l=new ln([[0,0,0],[.08,1.2,0],[.35,2.7,0]].map(m=>new I(...m)));bn(a,new hn(l,8,.09,7),Wn(9071436,.95));let h=[];for(let m=0;m<11;m++){let c=new Ve(1.5,.3,6,1),u=c.attributes.position;for(let f=0;f<u.count;f++){let g=(u.getX(f)+.75)/1.5;u.setXYZ(f,g*1.35,.35*g-.95*g*g,u.getY(f)*Math.sin(Math.PI*Math.min(1,g*.85+.14)))}c.computeVertexNormals(),h.push(c.rotateY(m*.571))}bn(a,jt(h),Wn(5212719,.7,{side:ye})).position.set(.35,2.7,0),a.position.set(n,.25,s),a.scale.setScalar(r),a.rotation.y=o,t.add(a)}},"\u5409\u826F\u30EF\u30A4\u30AD\u30AD\u30D3\u30FC\u30C1","Nryate\uFF08CC BY-SA 4.0\uFF09"],[$1,"\u98A8\u306E\u5854","\u9053\u306E\u99C5\u306E \u76EE\u3058\u308B\u3057\u3002\u9AD8\u3055 20m",[34.8769,137.08262],21,t=>{let e=Wn(15133418,.4),n=cp(t,e);n.children[0].onBeforeRender=()=>{n.rotation.y=Ge.t.value*1.6,n.updateMatrixWorld()},bn(t,new oe(4,4.2,.3,36),Wn(7309898,.95)),t.traverse(s=>{s.castShadow=!0})},"\u9053\u306E\u99C5 \u306B\u3057\u304A\u5CA1\u30CE\u5C71","\u56FD\u571F\u4EA4\u901A\u7701 \u540D\u53E4\u5C4B\u56FD\u9053\u4E8B\u52D9\u6240"],[Z1,"\u3064\u3064\u306E \u5F62\u306E \u306F\u306B\u308F","\u53E4\u3044 \u304A\u306F\u304B\u306B \u306A\u3089\u3093\u3067\u3044\u305F",[34.78905,137.085],6,t=>{bn(t,new oe(3,3.2,.35,40),Wn(8227404,.95));let e=me({c:12614218,s:2.2,b:1.2,r:.95,lo:.7,hi:1.2,side:ye});for(let[n,s,r]of[[-1.5,.3,.85],[0,0,1.1],[1.5,.4,.9]]){let o=new Ue,a=[],l=[[.4,0],[.42,.9],[.5,.92],[.5,1.02],[.43,1.04],[.45,1.9],[.54,1.92],[.54,2.02],[.47,2.04],[.55,2.9],[.6,2.95],[.54,2.95],[.42,2]].map(h=>new At(...h));bn(o,new Ms(l,28),e);for(let h of[0,Math.PI]){let d=new Wt(new Ai(.14,18),Wn(2758416,1));d.position.set(Math.sin(h)*.46,1.5,Math.cos(h)*.46),d.rotation.y=h,o.add(d)}o.position.set(n,.17,s),o.scale.setScalar(r),t.add(o)}},"\u6B63\u6CD5\u5BFA\u53E4\u58B3\uFF08\u7D75\u306F \u3046\u3057\u308D\u306E \u4E38\u3044 \u5C71\uFF09","\u540D\u53E4\u5C4B\u592A\u90CE\uFF08CC BY-SA 3.0\uFF09"]];var hh="/nishio-rittai/machi-LBT22MDW.bin";var uh="/nishio-rittai/machi-LES6J53F.webp";var ve=501.9,pp=57702,mp=25977,dh=65536,fn=20.6,dn=16.5,On=(i,t)=>[((t+180)/360*dh-pp-fn)*ve,((1-Math.log(Math.tan(i*Math.PI/180)+1/Math.cos(i*Math.PI/180))/Math.PI)/2*dh-mp-dn)*ve],Zy=(i,t)=>[Math.atan(Math.sinh(Math.PI*(1-2*(t/ve+dn+mp)/dh)))*180/Math.PI,(i/ve+fn+pp)/dh*360-180],We=null;async function Ky(){if(We)return We;let i=new Uint8Array(await new Response((typeof hh=="string"?await fetch(hh).then(m=>{if(!m.ok)throw Error("\u5730\u56F3\u304C \u8AAD\u3081\u306A\u3044");return m.blob()}):new Blob([hh])).stream().pipeThrough(new DecompressionStream("deflate-raw"))).arrayBuffer()),t=new DataView(i.buffer),e=t.getUint32(0,!0),n=JSON.parse(new TextDecoder().decode(i.subarray(4,4+e))),s=4+e,r=n.nx*n.s+1,o=n.ny*n.s+1,a=new Float32Array(r*o),l=r*o;for(let m=0;m<o;m++){let c=0;for(let u=0;u<r;u++){let f=m*r+u,g=i[s+f]|i[s+l+f]<<8;g>32767&&(g-=65536),c+=g,a[f]=c*.1}}s+=n.nh;let h=i.subarray(s,s+n.nu);s+=n.nu;let d=new Map(n.ix.map(([m,c,u])=>[m+","+c,s+u]));return We={b:i,dv:t,h:n,q:a,W:r,HH:o,lu:h,ix:d}}function en(i,t){let e=We.h.s,n=(i/ve+fn)*e,s=(t/ve+dn)*e;n=Math.max(0,Math.min(We.W-1.001,n)),s=Math.max(0,Math.min(We.HH-1.001,s));let r=n|0,o=s|0,a=n-r,l=s-o,h=We.q,d=o*We.W+r;return a+l<1?h[d]+(h[d+1]-h[d])*a+(h[d+We.W]-h[d])*l:h[d+We.W+1]+(h[d+We.W]-h[d+We.W+1])*(1-a)+(h[d+1]-h[d+We.W+1])*(1-l)}var So=(i,t)=>{let e=We.h.s,n=Math.floor((i/ve+fn)*e),s=Math.floor((t/ve+dn)*e);return n<0||s<0||n>=We.h.nx*e||s>=We.h.ny*e?9:We.lu[s*We.h.nx*e+n]},df=()=>We;function hf(i,t){let e=We.ix.get(i+","+t);if(e===void 0)return null;let n=We.b,s=e+16,r=[0,4,8,12].map(c=>We.dv.getUint32(e+c,!0)),o=ve/2048,a=(i-fn)*ve,l=(t-dn)*ve,h=()=>{let c=0,u=0,f;do f=n[s++],c|=(f&127)<<u,u+=7;while(f>127);return c>>>1^-(c&1)},d=c=>{let u=[],f=0,g=0;for(let p=0;p<c;p++)f+=h(),g+=h(),u.push([a+f*o,l+g*o]);return u},m={t:[],r:[],a:[],s:[]};for(let c=0;c<r[0];c++){let u=n[s++],f=n[s++]<<8|n[s++];m.t.push({k:u&3,c:[((f>>11)/31)**2.2,((f>>5&63)/63)**2.2,((f&31)/31)**2.2],p:d(u>>2)})}for(let c=0;c<r[1];c++){let u=n[s++],f=n[s++],g={w:u&7,ho:u>>3&1,ha:u>>4&1,ko:u>>6&1};g.ha&&(g.y0=We.dv.getInt16(s,!0)*.1,g.y1=We.dv.getInt16(s+2,!0)*.1,s+=4),g.p=d(f),m.r.push(g)}for(let c=0;c<r[2];c++){let u=n[s++],f=[];for(let g=0;g<u;g++)f.push(d(h()));m.a.push(f)}for(let c=0;c<r[3];c++){let u=n[s++],f=n[s++];m.s.push({f:u,p:d(f)})}{let[c,u]=On(34.87444,137.05347);if(Math.floor(c/ve+fn)===i&&Math.floor(u/ve+dn)===t){let f=[.68,-.73],g=[.73,.68];m.t.push({k:0,o:"r",c:[.1,.1,.1],p:[[-1,-1],[1,-1],[1,1],[-1,1]].map(([p,_])=>[c+f[0]*5.5*p+g[0]*4.25*_,u+f[1]*5.5*p+g[1]*4.25*_])})}}return m}var gp=(i,t)=>{let e=We.h.nx+1,n=Math.max(0,Math.min(We.h.nx-.001,i/ve+fn)),s=Math.max(0,Math.min(We.h.ny-.001,t/ve+dn)),r=n|0,o=s|0,a=n-r,l=s-o,h=We.h.wl,d=o*e+r;return((h[d]*(1-a)+h[d+1]*a)*(1-l)+(h[d+e]*(1-a)+h[d+e+1]*a)*l)*.1},Qy=(i,t,e,n)=>{if(!n)return en(i,t)+.03;let s=gp(i,t);return Math.max(-.88,Math.abs(e+1.6-s)<3?s-.1:e+1.5)},Mn=(i,t)=>{let e=Math.sin(i*12.9898+t*78.233)*43758.5453;return e-Math.floor(e)},jy=(i,t)=>{let e=en(i,t);return Math.max(e,Math.min(e+.35,(en(i+2.4,t)+en(i-2.4,t))/2,1e9),Math.min(e+.35,(en(i,t+2.4)+en(i,t-2.4))/2))+.03},Mi=()=>({p:[],n:[],u:[],c:[],i:[]}),bo=i=>{let t=new Re;return t.setAttribute("position",new ce(i.p,3)),i.n.length&&t.setAttribute("normal",new ce(i.n,3)),i.u.length&&t.setAttribute("uv",new ce(i.u,2)),i.c.length&&t.setAttribute("color",new ce(i.c,3)),t.setIndex(i.i),i.n.length||t.computeVertexNormals(),t};function wi(i,t,e,n,s,r,o,a){let l=i.p.length/3;i.p.push(...t,...e,...n,...s);for(let h=0;h<4;h++)i.n.push(...r),i.c.push(...a);i.u.push(...o),i.i.push(l,l+1,l+2,l,l+2,l+3)}function fp(i,t,e,n,s,r,o){let a=i.p.length/3;i.p.push(...t,...e,...n);for(let l=0;l<3;l++)i.n.push(...s),i.c.push(...o);i.u.push(...r),i.i.push(a,a+1,a+2)}var fh=(i,t,e)=>{let n=t[0]-i[0],s=t[1]-i[1],r=t[2]-i[2],o=e[0]-i[0],a=e[1]-i[1],l=e[2]-i[2],h=[s*l-r*a,r*o-n*l,n*a-s*o],d=Math.hypot(...h)||1;return h.map(m=>m/d)},_p=[[.86,.83,.76],[.92,.9,.86],[.78,.73,.64],[.7,.68,.65],[.88,.84,.72],[.62,.56,.48],[.95,.94,.92],[.74,.77,.78]].map(i=>i.map(t=>t**2.2*.8)),Jy=[[34.8094,137.07252,"h"],[34.81547,137.16084,"t"],[34.87683,137.08313,"m"],[34.87663,137.08291,"m"]];function t5(i,t,e){let n=[];for(let[r,o]of[["t","t"],["j","j"]])for(let a of lh[r])Math.floor(a[0])===t&&Math.floor(a[1])===e&&n.push([(a[0]-fn)*ve,(a[1]-dn)*ve,o]);let s=r=>{if(!r.m){let o=0,a=0,l=0,h=r.p,d=h.length;for(let m=0;m<d;m++){let c=h[m],u=h[(m+1)%d];o+=c[0]*u[1]-u[0]*c[1],a+=c[0]/d,l+=c[1]/d}r.m=[a,l,Math.abs(o/2)]}return r.m};for(let[r,o,a]of n){let l=null,h=0;for(let d of i.t){if(d.k===2||d.k===3)continue;let m=s(d),c=Math.hypot(m[0]-r,m[1]-o);if(c>48||m[2]<(a==="t"?70:22)||m[2]>950)continue;let u=Math.min(m[2],420)/(14+c);u>h&&(h=u,l=d)}l&&!l.o&&(l.o=a)}{let[r,o]=On(34.87444,137.05347);if(Math.floor(r/ve+fn)===t&&Math.floor(o/ve+dn)===e)for(let a of i.t){let l=s(a);l[2]>500&&Math.hypot(l[0]-r,l[1]-o)<60&&(a.hi=8.2)}}for(let[r,o,a]of Jy){let[l,h]=On(r,o),d=null,m=11;for(let c of i.t){let u=s(c),f=Math.hypot(u[0]-l,u[1]-h);f<m&&u[2]<(a==="m"?900:260)&&(m=f,d=c)}d&&(d.o=a)}{let[r,o]=On(34.79446,137.01431);if(Math.floor(r/ve+fn)===t&&Math.floor(o/ve+dn)===e)for(let a of i.t){let l=s(a);l[2]>900&&Math.hypot(l[0]-r,l[1]-o)<45&&(a.wc=[.16,.045,.04],a.hi=7)}}}var dp=On(34.7255,137.0355),e5=[On(34.794,137.0147),On(34.864,137.057),On(34.8768,137.0831)],ff=i=>e5.some(t=>Math.hypot(t[0]-i[0][0],t[1]-i[0][1])<260)?null:Q1(i);function n5(i,t,e,n){let s=e.p,r=s.length,o=0,a=0,l=0,h=1e9;for(let W=0;W<r;W++){let O=s[W],B=s[(W+1)%r];o+=O[0]*B[1]-B[0]*O[1],a+=O[0]/r,l+=O[1]/r,h=Math.min(h,en(O[0],O[1]))}o/=2;let d=Math.abs(o),m=Mn(a,l),c=Mn(l,a*.7);o<0&&s.reverse();let u=e.k===2?4.6:e.k===1?d>900?9+m*4.5:8.5+m*5:e.k===3?2.7+m*.6:d<28?2.5:d<55?m<.5?2.9:5.4:d<380?m<.22?3.4:5.7+c*.4:d<900?6.5+m*1.5:8+m*3;if(l>7e3&&u>7?u=6.6:e.k===1&&d<350&&(u=Math.min(u,9.2)),e.k===3){let W=ff(s);if(W){let O=-1e9;for(let H of s)O=Math.max(O,en(H[0],H[1]));let B=Zy(a,l);J1(n.Fi,n.Un,n.Ik,n.WH,W,j1(W,...B),h,O,m);return}}let f=e.k>1&&!e.o;if(f){h=Math.max(h,.5);let W=h+u-.24;for(let H=0;H<r;H++){let nt=s[H],V=s[(H+1)%r],ft=Math.hypot(V[0]-nt[0],V[1]-nt[1]);if(ft<1)continue;let wt=Math.max(1,Math.round(ft/6));for(let bt=0;bt<wt;bt++){let Dt=(bt+.12/ft)/wt,Vt=nt[0]+(V[0]-nt[0])*Dt+(a-nt[0])*.03,Pt=nt[1]+(V[1]-nt[1])*Dt+(l-nt[1])*.03,te=Math.min(en(Vt,Pt)-.2,h),ue=.06,_e=[[-ue,-ue],[ue,-ue],[ue,ue],[-ue,ue]];for(let xt=0;xt<4;xt++){let Nt=_e[xt],Ft=_e[(xt+1)%4],ae=(Ft[1]-Nt[1])/(2*ue),Ot=-(Ft[0]-Nt[0])/(2*ue);wi(i,[Vt+Nt[0],te,Pt+Nt[1]],[Vt+Nt[0],W,Pt+Nt[1]],[Vt+Ft[0],W,Pt+Ft[1]],[Vt+Ft[0],te,Pt+Ft[1]],[ae,0,Ot],[0,0,0,0,0,0,0,0],[.55,.57,.58])}}}let O=ii.triangulateShape(s.map(H=>new At(H[0],H[1])),[]),B=i.p.length/3;for(let H of s)i.p.push(H[0],W,H[1]),i.n.push(0,-1,0),i.u.push(0,0),i.c.push(.36,.38,.39);for(let[H,nt,V]of O){let ft=s[H],wt=s[nt],bt=s[V];(wt[0]-ft[0])*(bt[1]-ft[1])-(wt[1]-ft[1])*(bt[0]-ft[0])>0?i.i.push(B+H,B+nt,B+V):i.i.push(B+H,B+V,B+nt)}}e.hi&&(u=e.hi),e.o&&(u=e.o==="m"?4.2:e.o==="t"?5.2:e.o==="j"?3.7:e.o==="r"?9.6:3.6);let g=e.k===0&&d<420||e.o,p=e.wc??(e.k===3?[.48,.5,.52]:_p[Math.floor(c*8)]),_=e.o?{t:3,j:3,h:3,r:4,m:2}[e.o]:e.k===3?0:e.k===0&&d<380&&Math.hypot(a-dp[0],l-dp[1])<330?5:e.k===0&&d<380&&Mn(a*1.3,l*.9)<.26?6:e.k===0&&d>380?2:1,y=0;for(let W=0;W<r;W++){let O=s[W],B=s[(W+1)%r],H=B[0]-O[0],nt=B[1]-O[1],V=Math.hypot(H,nt);if(V<.05)continue;let ft=nt/V,wt=-H/V,bt=f?h+u-.24:h-.8;wi(i,[O[0],bt,O[1]],[O[0],h+u,O[1]],[B[0],h+u,B[1]],[B[0],bt,B[1]],[ft,0,wt],[y,-.8,y,u,y+V,u,y+V,-.8].map((Dt,Vt)=>Vt%2?Dt+_*100:Dt+m*37),p),y+=V}let w=e.c,v=(w[0]+w[1]+w[2])/3,E=e.o==="h"?[.12,.075,.045]:e.o?[.105,.115,.13].map(W=>W*(e.o==="j"&&m>.6?1.5:1)):w.map(W=>Math.max(.012,Math.min(.6,(v+(W-v)*1.7)*.85)));if(!g){let W=ii.triangulateShape(s.map(B=>new At(B[0],B[1])),[]),O=t.p.length/3;for(let B of s)t.p.push(B[0],h+u,B[1]),t.n.push(0,1,0),t.u.push(B[0],B[1]+(e.k===3?1e3:0)*0),t.c.push(...E);for(let[B,H,nt]of W){let V=s[B],ft=s[H],wt=s[nt];(ft[0]-V[0])*(wt[1]-V[1])-(ft[1]-V[1])*(wt[0]-V[0])>0?t.i.push(O+B,O+nt,O+H):t.i.push(O+B,O+H,O+nt)}if(!f&&d>60)for(let B=0;B<r;B++){let H=s[B],nt=s[(B+1)%r],V=nt[0]-H[0],ft=nt[1]-H[1],wt=Math.hypot(V,ft);if(wt<.3)continue;let bt=ft/wt,Dt=-V/wt;wi(i,[H[0]-bt*.25,h+u+.45,H[1]-Dt*.25],[H[0]-bt*.25,h+u-.1,H[1]-Dt*.25],[nt[0]-bt*.25,h+u-.1,nt[1]-Dt*.25],[nt[0]-bt*.25,h+u+.45,nt[1]-Dt*.25],[-bt,0,-Dt],[0,0,0,0,0,0,0,0],p),wi(i,[H[0],h+u-.05,H[1]],[H[0],h+u+.45,H[1]],[nt[0],h+u+.45,nt[1]],[nt[0],h+u-.05,nt[1]],[bt,0,Dt],[0,0,0,0,0,0,0,0],p),wi(i,[H[0],h+u+.45,H[1]],[H[0]-bt*.25,h+u+.45,H[1]-Dt*.25],[nt[0]-bt*.25,h+u+.45,nt[1]-Dt*.25],[nt[0],h+u+.45,nt[1]],[0,1,0],[0,0,0,0,0,0,0,0],p)}return}let M=0,x=0;for(let W=0;W<r;W++){let O=s[W],B=s[(W+1)%r],H=Math.hypot(B[0]-O[0],B[1]-O[1]);H>M&&(M=H,x=Math.atan2(B[1]-O[1],B[0]-O[0]))}let S=Math.cos(x),R=Math.sin(x),C=s.map(([W,O])=>[(W-a)*S+(O-l)*R,-(W-a)*R+(O-l)*S]),P=W=>{let O=C.map(H=>H[W]).sort((H,nt)=>H-nt),B=[O[0]];for(let H of O)H-B[B.length-1]>.7&&B.push(H);return B[B.length-1]=Math.max(B[B.length-1],O[O.length-1]),B},z=P(0),k=P(1),q=z.length-1,J=k.length-1;if(q<1||J<1)return;let ht=(W,O)=>{let B=!1;for(let H=0,nt=r-1;H<r;nt=H++){let V=C[H],ft=C[nt];V[1]>O!=ft[1]>O&&W<(ft[0]-V[0])*(O-V[1])/(ft[1]-V[1])+V[0]&&(B=!B)}return B},Q=[];for(let W=0;W<J;W++)for(let O=0;O<q;O++)Q.push(ht((z[O]+z[O+1])/2,(k[W]+k[W+1])/2)?1:0);let ot=Q.slice();for(let W=0;W<4;W++){let O=0,B=null;for(let wt=0;wt<J;wt++)for(let bt=0;bt<q;bt++)for(let Dt=wt;Dt<J;Dt++)for(let Vt=bt;Vt<q;Vt++){let Pt=1,te=0;for(let ue=wt;ue<=Dt&&Pt;ue++)for(let _e=bt;_e<=Vt;_e++){if(!ot[ue*q+_e]){Pt=0;break}te+=Q[ue*q+_e]?(z[_e+1]-z[_e])*(k[ue+1]-k[ue]):0}if(!Pt)break;te>O&&(O=te,B=[bt,wt,Vt,Dt])}if(!B||O<4)break;let[H,nt,V,ft]=B;for(let wt=nt;wt<=ft;wt++)for(let bt=H;bt<=V;bt++)Q[wt*q+bt]=0;i5(t,i,z[H],k[nt],z[V+1],k[ft+1],h+u-(W?.25*W:0),m,E,p,(wt,bt,Dt)=>[a+wt*S-Dt*R,bt,l+wt*R+Dt*S],e.o)}}function i5(i,t,e,n,s,r,o,a,l,h,d,m){let c=r-n>s-e,u=(O,B,H)=>c?d(B,H,O):d(O,H,B),[f,g,p,_]=c?[n,e,r,s]:[e,n,s,r],y=m==="t"?1.7:m==="r"?.7:m?1.3:.55;f-=y,g-=y,p+=y,_+=y;let w=(g+_)/2,v=(_-g)/2,E=o-.12,M=E+v*(m==="r"?.55:m==="m"?.42:m?.78:.42+a*.1),x=m==="r"||m==="h"?Math.min(v,(p-f)/2-.2):m==="t"?Math.min(v*.62,(p-f)/2-.2):m?0:a>.45?Math.min(v,(p-f)/2-.2):0,S=u(f,g,E),R=u(p,g,E),C=u(p,_,E),P=u(f,_,E),z=u(f+x,w,M),k=u(p-x,w,M),q=Math.hypot(v,M-E),J=p-f,ht=O=>O[1]<0?O.map(B=>-B):O,Q=(O,B,H,nt,V)=>{let ft=fh(O,B,H);ft[1]<0&&([B,nt]=[nt,B],V=[V[0],V[1],V[6],V[7],V[4],V[5],V[2],V[3]],ft=ft.map(wt=>-wt)),wi(i,O,B,H,nt,ft,V,l)},ot=(O,B,H,nt)=>{let V=fh(O,B,H);V[1]<0&&([B,H]=[H,B],nt=[nt[0],nt[1],nt[4],nt[5],nt[2],nt[3]],V=V.map(ft=>-ft)),fp(i,O,B,H,V,nt,l)};if(Q(S,R,k,z,[0,0,J,0,J-x,q,x,q]),Q(P,C,k,z,[0,0,J,0,J-x,q,x,q]),x)ot(S,P,z,[0,0,2*v,0,v,q]),ot(R,C,k,[0,0,2*v,0,v,q]);else for(let[O,B]of[[f+y,1],[p-y,-1]]){let H=u(O,g+y,E+.1),nt=u(O,_-y,E+.1),V=u(O,w,M-.12);for(let[ft,wt]of[[H,nt],[nt,H]])fp(t,ft,wt,V,fh(ft,wt,V),[0,0,0,0,0,0],h)}let W=.16;for(let[O,B]of[[S,R],[R,C],[C,P],[P,S]]){let H=[O[0],O[1]-W,O[2]],nt=[B[0],B[1]-W,B[2]],V=fh(O,B,nt);wi(t,O,B,nt,H,V,[0,0,0,0,0,0,0,0],[.12,.1,.085]),wi(t,B,O,H,nt,V.map(ft=>-ft),[0,0,0,0,0,0,0,0],[.12,.1,.085])}for(let[O,B]of[[z,k]]){let H=[B[2]-O[2],0,-(B[0]-O[0])],nt=Math.hypot(...H)||1,V=H.map(ft=>ft/nt*.17);wi(i,[O[0]+V[0],O[1]-.02,O[2]+V[2]],[O[0],O[1]+.2,O[2]],[B[0],B[1]+.2,B[2]],[B[0]+V[0],B[1]-.02,B[2]+V[2]],[V[0]*4,.6,V[2]*4],[0,0,0,0,0,0,0,0],l.map(ft=>ft*.8)),wi(i,[B[0]-V[0],B[1]-.02,B[2]-V[2]],[B[0],B[1]+.2,B[2]],[O[0],O[1]+.2,O[2]],[O[0]-V[0],O[1]-.02,O[2]-V[2]],[-V[0]*4,.6,-V[2]*4],[0,0,0,0,0,0,0,0],l.map(ft=>ft*.8))}}var _r=[3,4.6,7.4,15,21,6,6,6];function uf(i,t,e,n,s,r=1){let o=[];for(let h=0;h<t.length-1;h++){let d=t[h],m=t[h+1],c=Math.hypot(m[0]-d[0],m[1]-d[1]),u=Math.max(1,Math.ceil(c/(e>2?4.5:7)));for(let f=0;f<u;f++)o.push([d[0]+(m[0]-d[0])*f/u,d[1]+(m[1]-d[1])*f/u])}o.push(t[t.length-1]);let a=0,l=i.p.length/3;for(let h=0;h<o.length;h++){let d=o[Math.max(0,h-1)],m=o[Math.min(o.length-1,h+1)],c=m[0]-d[0],u=m[1]-d[1],f=Math.hypot(c,u)||1,g=-u/f*e/2,p=c/f*e/2;h&&(a+=Math.hypot(o[h][0]-o[h-1][0],o[h][1]-o[h-1][1]));let _=o[h];for(let y of[-1,0,1]){let w=_[0]+g*y,v=_[1]+p*y;i.p.push(w,n(w,v,_,h/(o.length-1)),v),i.n.push(0,1,0),i.u.push(y*e/2,a*r),i.c.push(...s)}h&&i.i.push(l-3,l-2,l,l,l-2,l+1,l-2,l-1,l+1,l+1,l-1,l+2),l+=3}}var s5=()=>{let i=new Kt({color:2902604,roughness:.16,envMapIntensity:.9,polygonOffset:!0,polygonOffsetFactor:-1});return i.onBeforeCompile=t=>{t.uniforms.uN=Ge.noi,t.uniforms.uT=Ge.t,t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vQ;`).replace("#include <fog_vertex>",`#include <fog_vertex>
vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vQ;uniform sampler2D uN;uniform float uT;`).replace("#include <normal_fragment_maps>","{float L=distance(vQ,cameraPosition);vec2 a=(texture2D(uN,vQ.xz*.021+uT*vec2(.006,.009)).gb-.5)+(texture2D(uN,vQ.xz*.093-uT*vec2(.013,.008)).gb-.5)*.8+(texture2D(uN,vQ.xz*.42+uT*.03).gb-.5)*.6*smoothstep(60.,8.,L);a*=mix(.7,.22,smoothstep(80.,900.,L));normal=normalize((viewMatrix*vec4(normalize(vec3(a.x,1.,a.y)),0.)).xyz);}")},i},pf=[["hazu","\u5E61\u982D\u795E\u793E",34.778111,137.087472],["shiro","\u897F\u5C3E\u57CE",34.866111,137.0475],["cha","\u7A32\u8377\u5C71\u8336\u5712",34.88184,137.041995],["shima","\u4F50\u4E45\u5CF6\u306E \u9ED2\u3044\u5BB6",34.7253,137.0353],["taki","\u5E73\u539F\u306E\u6EDD",34.848264,137.122222],["chochin","\u5927\u63D0\u706F\u307E\u3064\u308A",34.8085,137.022806]];var xp={na:"\u897F\u5C3E\u5E02 \u305C\u3093\u3076",hi:"\u672C\u7269\u306E \u5730\u56F3\u304B\u3089 \u3064\u304F\u3063\u305F \u753A",machi:1,ten:{sun:[-.55,.52,.45],k0:[.5,.6,.7],k1:[.6,.64,.66],k2:[.92,.8,.6],k3:[.6,.42,.25],kd:[12e-5,16e-5],s0:[.5,.66,.82],s1:[.09,.25,.6],s2:[1,.92,.74],m0:[.86,.9,.95],m1:[1.3,1.25,1.15],sc:[1,.88,.68],si:4,h0:[.8,.78,.74],h1:[.42,.35,.24],hi:.8,env:.42,moya:[0,0,0],mo:0,suji:[1,.8,.5],ha:13623456,hg:[.02,.02],ex:1,far:9e3,near:.25,sky:4500,kage:46},junbi:Ky,hajimari:i=>{if(window.__modoru&&!i.has("to"))return[...window.__modoru,0];let t={honten:[34.8916,137.059],shiro:[34.8661,137.0475]}[i.get("to")]??[34.864,137.0567];return[...On(...t),0]},tsukuru(i,t){let e=We.h.s,n=We.h.nx,s=We.h.ny,r=t?2:3,o=t?5:8,a=new rr().load(uh);a.colorSpace=wn,a.anisotropy=8;let l=new ys(We.lu.slice(),n*e,s*e,so);l.magFilter=l.minFilter=_n,l.needsUpdate=!0;let h=me({c:16777215,s:.115,b:.55,r:.96,lo:.84,hi:1.14,tint:"1.,1.,1.",ue:`{vec2 q=vec2(vW.x/${(ve*n).toFixed(2)}+${(fn/n).toFixed(6)},vW.z/${(ve*s).toFixed(2)}+${(dn/s).toFixed(6)});vec3 p=texture2D(uP,vec2(q.x,1.-q.y)).rgb;float L=distance(vW,cameraPosition);float lu=texture2D(uL,q+(A.rg-.5)*.0002).r*255.;float l=dot(p,vec3(.3,.5,.2));p=mix(vec3(l),p,1.35)*.92;float ne=smoothstep(160.,20.,L);vec3 ku=mix(vec3(.075,.10,.03),vec3(.19,.22,.07),gA.r),tu=mix(vec3(.17,.13,.085),vec3(.31,.25,.17),gA.r);vec3 e=p;if(lu>.5&&lu<1.5)e=mix(p,mix(vec3(.62,.43,.10),vec3(.44,.38,.09),smoothstep(.35,.65,A.a))*(.62+l*.9),.80);else if(lu<2.5)e=mix(p,mix(tu,ku,smoothstep(.3,.7,A.a)),.45);else if(lu<3.5)e=mix(p,ku,.55);else if(lu<4.5)e=mix(p,ku,.4);else e=mix(p,mix(tu,vec3(.27,.25,.22),.6)*(.6+gA.r*.7),.6*ne);{float sn=0.;for(int i=0;i<4;i++)sn=max(sn,smoothstep(250.,170.,distance(vW.xz,uH[i])));sn*=smoothstep(3.4,2.2,vW.y)*step(.12,p.r-p.b*.72);e=mix(e,vec3(.74,.66,.50)*(.84+.3*gA.r),sn*.85);}diffuseColor.rgb=e*.82*(.8+.4*gA.r*ne+.2*(1.-ne));G*=mix(.15,1.,ne);}`}),d=h.onBeforeCompile;h.onBeforeCompile=(F,N)=>{d(F,N),F.uniforms.uP={value:a},F.uniforms.uL={value:l},F.uniforms.uH={value:lf.map(j=>new At(...On(j[1],j[2])))},F.fragmentShader=F.fragmentShader.replace("tri(p*3.7+.31,wn);","{vec4 g0=gA;vec3 g1=vec3(0.);tri(vec3(p.x*.8-p.z*.6,p.y,p.x*.6+p.z*.8)*5.3+.31,wn);g1+=gG*.5;vec4 g2=gA;tri(vec3(p.x*.28+p.z*.96,p.y,p.z*.28-p.x*.96)*19.7+.13,wn);gG=g1*.9+gG*.75;gA=mix(gA,g2,.45);}").replace("uniform sampler2D uN;","uniform sampler2D uN,uP,uL;uniform vec2 uH[4];")};let m=(F,N,j)=>{let K=e/j,et=[],pt=[];for(let G=0;G<=K;G++)for(let it=0;it<=K;it++){let rt=F*e+it*j,ct=N*e+G*j;et.push((rt/e-fn)*ve,rt>=0&&ct>=0&&rt<We.W&&ct<We.HH?We.q[ct*We.W+rt]:-3,(ct/e-dn)*ve)}for(let G=0;G<K;G++)for(let it=0;it<K;it++){let rt=G*(K+1)+it,ct=rt+K+1;pt.push(rt,ct,rt+1,ct,ct+1,rt+1)}let Mt=new Re;Mt.setAttribute("position",new ce(et,3)),Mt.setIndex(pt),Mt.computeVertexNormals();let Rt=new Wt(Mt,h);return Rt.receiveShadow=!0,Rt};{let F=[];for(let N=0;N<s;N+=2)for(let j=0;j<n;j+=2){let K=[],pt=2*e/4,Mt=[];for(let it=0;it<=pt;it++)for(let rt=0;rt<=pt;rt++){let ct=j*e+rt*4,Ct=N*e+it*4;K.push((ct/e-fn)*ve,We.q[Math.min(Ct,We.HH-1)*We.W+Math.min(ct,We.W-1)]-0,(Ct/e-dn)*ve)}for(let it=0;it<pt;it++)for(let rt=0;rt<pt;rt++){let ct=it*(pt+1)+rt,Ct=ct+pt+1;Mt.push(ct,Ct,ct+1,Ct,Ct+1,ct+1)}let Rt=new Re;Rt.setAttribute("position",new ce(K,3)),Rt.setIndex(Mt),Rt.computeVertexNormals();let G=new Wt(Rt,h);G.receiveShadow=!1,G.userData={x:j,y:N},i.add(G),F.push(G)}i.userData.toi=F}let c=s5(),u=new Wt(new Ve(6e4,6e4).rotateX(-Math.PI/2),c);u.position.y=-.9,i.add(u);let f=new Kt({vertexColors:!0,roughness:.85,envMapIntensity:.8});f.onBeforeCompile=F=>{F.uniforms.uN=Ge.noi,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL;`).replace("#include <project_vertex>",`#include <project_vertex>
vK=uv;vL=-mvPosition.z;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL;uniform sampler2D uN;float mdo;`).replace("#include <color_fragment>",`#include <color_fragment>
{float ty=floor((vK.y+20.)/100.);vec2 q=vec2(vK.x,vK.y-ty*100.);mdo=0.;vec4 n=texture2D(uN,q*.11);diffuseColor.rgb*=.86+.28*n.r;if(ty>4.5){float fa=smoothstep(45.,10.,vL),b=ty>5.5?fract(q.y*5.):fract(q.x*4.6),n2=texture2D(uN,ty>5.5?vec2(q.x*.3,floor(q.y*5.)*.37):vec2(floor(q.x*4.6)*.37,q.y*.3)).r;vec3 wd=(ty>5.5?vec3(.13,.085,.055):vec3(.030,.028,.027))*(.6+.8*n2)*mix(1.,.45+.55*smoothstep(0.,.16,b),fa);diffuseColor.rgb=ty>5.5?mix(wd,vec3(.70,.67,.60)*(.86+.2*n.r),step(2.62,q.y)):wd;ty=1.;}
if(ty>3.5){float by=q.y*13.,bx=q.x*4.4+floor(by)*.5;vec2 b=abs(vec2(fract(bx),fract(by))-.5);float fa=smoothstep(26.,6.,vL),h=fract(sin(floor(bx)*12.7+floor(by)*47.3)*4375.5);vec3 c=mix(vec3(.30,.085,.05),vec3(.40,.13,.075),mix(.5,h,fa))*(.8+.4*n.r);c=mix(c,vec3(.42,.36,.30),max(step(.47,b.x),step(.42,b.y))*fa*.7);float fl=floor(max(q.y,0.)/3.1),y=q.y-fl*3.1,x=mod(q.x,2.6)-1.3;float w=step(abs(x),.42)*step(.95,y)*step(y,2.35)*step(0.,q.y),se=step(abs(x),.58)*(step(.78,y)*step(y,.95)+step(2.35,y)*step(y,2.6))*step(0.,q.y);c=mix(c,vec3(.52,.49,.43),se);c=mix(c,mix(vec3(.05,.07,.08),vec3(.45),step(.38,abs(x))+step(abs(x),.025)+step(abs(y-1.65),.025)),w);diffuseColor.rgb=c;mdo=w*.7;}else if(ty>2.5){vec3 wd=vec3(.115,.07,.042)*(.7+.6*texture2D(uN,vec2(q.x*2.3,q.y*.35)).r);float x=mod(q.x,1.9)-.95;float ha=step(.84,abs(x)),sh=step(.5,q.y)*step(q.y,2.35);vec3 c=mix(vec3(.60,.56,.48)*(.9+.2*n.r),wd,step(q.y,.5)+step(abs(q.y-2.5),.14));vec3 ko=mix(wd*.45,wd*1.25,step(.62,fract(x*8.)));c=mix(c,ko,sh);c=mix(c,wd*1.1,ha);diffuseColor.rgb=c*(1.-.35*smoothstep(1.2,.0,q.y)*.4);}else if(ty>.5){float fl=floor(max(q.y,0.)/2.8),y=q.y-fl*2.8;float sx=ty>1.5?5.2:2.7,ix=floor(q.x/sx),x=q.x-ix*sx,h=fract(sin(ix*12.7+fl*47.3)*4375.5);float w=ty>1.5?1.3:mix(.55,.95,h),c=sx*.5;float lo=(fl<.5&&h>.6)?.25:1.0,hi=2.12;vec2 a=vec2(abs(x-c),y);float d=max(a.x-w,max(lo-y,y-hi)),aa=max(.012,vL*.0011);float on=step(.22,h)*step(.0,q.y);float wk=smoothstep(.09+aa,.09-aa,d)*on,gl=smoothstep(aa,-aa,d)*on*smoothstep(.02,.02+aa,abs(x-c)-.0);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.80,.80,.78),wk);diffuseColor.rgb=mix(diffuseColor.rgb,mix(vec3(.05,.07,.09),vec3(.30,.33,.34),step(.62,fract(h*7.3))*.8),gl);mdo=gl;diffuseColor.rgb*=1.-.35*smoothstep(.45,.0,q.y);diffuseColor.rgb*=1.-.10*smoothstep(.06,.0,abs(y-.04));}else if(q.y>.05)diffuseColor.rgb*=.92+.10*step(.5,fract(q.x*2.4));}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
roughnessFactor=mix(roughnessFactor,.12,mdo);`)};let g=new Kt({vertexColors:!0,roughness:.62,envMapIntensity:.8});g.onBeforeCompile=F=>{F.uniforms.uN=Ge.noi,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL,vU;`).replace("#include <project_vertex>",`#include <project_vertex>
vK=uv;vL=-mvPosition.z;vU=normal.y;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying float vL,vU;uniform sampler2D uN;`).replace("#include <color_fragment>",`#include <color_fragment>
{vec4 n=texture2D(uN,vK*.09);diffuseColor.rgb*=.80+.42*n.r;if(vU<.985){float f=smoothstep(60.,14.,vL);float a=abs(fract(vK.x*3.6)-.5)*2.,b=fract(vK.y*3.4);diffuseColor.rgb*=mix(1.,(.62+.5*sqrt(max(0.,1.-a*a*.8)))*(.78+.34*smoothstep(0.,.25,b)),f);}}`)};let p=new Kt({vertexColors:!0,roughness:.92,envMapIntensity:.6,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-60});p.onBeforeCompile=F=>{F.uniforms.uN=Ge.noi,F.vertexShader=F.vertexShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vQ;`).replace("#include <project_vertex>",`#include <project_vertex>
vK=uv;vQ=(modelMatrix*vec4(transformed,1.)).xyz;`),F.fragmentShader=F.fragmentShader.replace("#include <common>",`#include <common>
varying vec2 vK;varying vec3 vQ;uniform sampler2D uN;`).replace("#include <color_fragment>",`#include <color_fragment>
{float L=distance(vQ,cameraPosition);vec4 n=texture2D(uN,vQ.xz*.05),m=texture2D(uN,vQ.xz*2.7);float w=vColor.g*24.,aa=max(.02,L*.0016);vec3 c=mix(vec3(.17,.17,.175),vec3(.25,.25,.25),n.r)*(.82+.36*m.r*smoothstep(50.,5.,L)+.18*smoothstep(5.,50.,L));float e=w*.5-abs(vK.x);float si=smoothstep(.07+aa,.07-aa,abs(e-.45))*step(5.5,w);float ce=smoothstep(.07+aa,.07-aa,abs(vK.x))*step(5.5,w)*mix(step(.45,fract(vK.y/10.)),1.,step(.5,vColor.b));c=mix(c,vec3(.78,.78,.75),max(si,ce)*(.55+.35*m.r)*smoothstep(400.,120.,L));if(vColor.r>.5){c=mix(vec3(.30,.27,.24),vec3(.46,.43,.39),m.r);}diffuseColor.rgb=c;}`)};let _=me({c:8089443,s:1.3,b:1.6,r:.95,lo:.5,hi:1.5}),y=new Kt({color:9076600,metalness:.7,roughness:.35}),w=$e(256,256,F=>{for(let N=0;N<900;N++){let j=be()*6.3,K=Math.sqrt(be())*(N%3?112:122);F.fillStyle=`hsl(${A(78,118)},${A(26,42)}%,${A(20,52)}%)`,F.beginPath(),F.ellipse(128+Math.cos(j)*K,128+Math.sin(j)*K,A(4.5,8.5),A(2.4,4.4),be()*3,0,6.3),F.fill()}}),v=(()=>{let F=Aa(t?7:11,2.5,4),N=F.attributes.position;for(let K=0;K<N.count;K++)N.setY(K,N.getY(K)*1.05+5);let j=new oe(.16,.28,4.4,5).translate(0,2,0);return[F,j]})(),E=Ds(w,16777215,".02"),M=new Kt({color:5981750,roughness:.95});for(let F of[E,M]){let N=F.onBeforeCompile;F.onBeforeCompile=(j,K)=>{N?.call(F,j,K),j.fragmentShader=j.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
{float L=length(vViewPosition);if(L<7.6&&fract(52.98*fract(dot(gl_FragCoord.xy,vec2(.0671,.00584))))>smoothstep(4.5,7.6,L))discard;}`)},F.customProgramCacheKey=()=>"chika"+(F===E)}let x=new je,S=new I,R=new I,C=new I(0,1,0),P=new Se,z=new $t,k=new Map,q=tp(),J=np(),ht=ep(),Q=ap(i),ot=lh.sen.flatMap(F=>F.p.filter((N,j)=>j%2===0).map(([N,j,K])=>[(N-fn)*ve,(j-dn)*ve,K])),W=lh.sen.flatMap(F=>F.eki.map(N=>[(F.p[N[1]][0]-fn)*ve,(F.p[N[1]][1]-dn)*ve])),O=F=>{let N=F[F.length>>1];return W.some(j=>Math.hypot(j[0]-N[0],j[1]-N[1])<95)||ot.some(j=>Math.hypot(j[0]-N[0],j[1]-N[1])<60&&j[2]-en(j[0],j[1])>1.5)},B=(F,N,j)=>{let K=new Ue,et=hf(F,N);if(j&&K.add(m(F,N,1)),!et)return K;let pt=Mi(),Mt=Mi(),Rt=Mi(),G=Mi(),it=Mi(),rt=Mi(),ct={Fi:Mi(),Un:Mi(),Ik:Mi(),WH:[]};if(t5(et,F,N),j){for(let vt of et.t)n5(pt,Mt,vt,ct);for(let vt of et.r){let Ht=_r[vt.w];uf(Rt,vt.p,vt.ho?1.6:Ht,vt.ha?(St,fe,ge,Oe)=>Math.max(en(...ge),vt.y0*(1-Oe)+vt.y1*Oe)+.22:(St,fe)=>jy(St,fe)+.07+vt.w*.012,[vt.ho?1:0,(vt.ho?1.6:Ht)/24,vt.ko?1:0])}for(let vt of et.s)if(!(vt.f!==21||O(vt.p))){uf(it,vt.p,3.4,(Ht,St)=>en(Ht,St)+.16,[1,1,1]);for(let Ht of[-.53,.53])uf(rt,vt.p.map((St,fe,ge)=>{let Oe=ge[Math.min(ge.length-1,fe+1)],Pe=ge[Math.max(0,fe-1)],Ne=Math.hypot(Oe[0]-Pe[0],Oe[1]-Pe[1])||1;return[St[0]-(Oe[1]-Pe[1])/Ne*Ht,St[1]+(Oe[0]-Pe[0])/Ne*Ht]}),.09,(St,fe)=>en(St,fe)+.3,[1,1,1])}}else for(let vt of et.t){let Ht=0,St=vt.p,fe=St.length;for(let L=0;L<fe;L++){let at=St[L],tt=St[(L+1)%fe];Ht+=at[0]*tt[1]-tt[0]*at[1]}if(Ht/=2,Math.abs(Ht)<45)continue;Ht<0&&St.reverse();let ge=Math.abs(Ht),Oe=Mn(St[0][0],St[0][1]),Pe=St[0][1]>7e3?6:vt.k===2?4.6:vt.k===1?ge<350?9:12:vt.k===3?3:ge>400?8:6.6,Ne=en(...St[0]),se=_p[Math.floor(Oe*8)];for(let L=0;L<fe;L++){let at=St[L],tt=St[(L+1)%fe],st=tt[0]-at[0],Zt=tt[1]-at[1],de=Math.hypot(st,Zt);de<1.5||wi(pt,[at[0],Ne-1,at[1]],[at[0],Ne+Pe,at[1]],[tt[0],Ne+Pe,tt[1]],[tt[0],Ne-1,tt[1]],[Zt/de,0,-st/de],[0,-1,0,Pe,de,Pe,de,-1],se.map(Yt=>Yt*.86))}let Ie=ii.triangulateShape(St.map(L=>new At(L[0],L[1])),[]),T=Mt.p.length/3;for(let L of St)Mt.p.push(L[0],Ne+Pe,L[1]),Mt.n.push(0,1,0),Mt.u.push(L[0],L[1]),Mt.c.push(...vt.c);for(let[L,at,tt]of Ie){let st=St[L],Zt=St[at],de=St[tt];(Zt[0]-st[0])*(de[1]-st[1])-(Zt[1]-st[1])*(de[0]-st[0])>0?Mt.i.push(T+L,T+tt,T+at):Mt.i.push(T+L,T+at,T+tt)}}for(let vt of et.a){let Ht=1e9;for(let se of vt[0]){let Ie=en(...se);Ie<Ht&&(Ht=Ie)}let St=vt.map(se=>se.map(Ie=>new At(Ie[0],Ie[1]))),fe=0;for(let se=0;se<St[0].length;se++){let Ie=St[0][se],T=St[0][(se+1)%St[0].length];fe+=Ie.x*T.y-T.x*Ie.y}if(!j&&Math.abs(fe)<6e3)continue;let ge=Math.abs(fe)/2>5e3,Oe=ii.triangulateShape(St[0],St.slice(1)),Pe=St.flat(),Ne=G.p.length/3;for(let se of Pe)G.p.push(se.x,Qy(se.x,se.y,Ht,ge),se.y),G.n.push(0,1,0);for(let[se,Ie,T]of Oe){let L=Pe[se],at=Pe[Ie],tt=Pe[T];(at.x-L.x)*(tt.y-L.y)-(at.y-L.y)*(tt.x-L.x)>0?G.i.push(Ne+se,Ne+T,Ne+Ie):G.i.push(Ne+se,Ne+Ie,Ne+T)}}let Ct=(vt,Ht,St,fe=!0)=>{if(!vt.i.length)return;let ge=new Wt(bo(vt),Ht);ge.castShadow=St&&j,ge.receiveShadow=fe&&j,K.add(ge)};if(Ct(pt,f,!0),Ct(Mt,g,!0),Ct(Rt,p,!1),Ct(G,c,!1),Ct(it,_,!1),Ct(rt,y,!1),Ct(ct.Un,J,!1),Ct(ct.Ik,ht,!1),ct.Fi.i.length){let vt=new Wt(bo(ct.Fi),q);vt.renderOrder=3,K.add(vt)}K.userData.wh=ct.WH,j&&bt(K,et,F,N);let Qt=[],zt=j?t?11:8:20;for(let vt=0;vt<ve;vt+=zt)for(let Ht=0;Ht<ve;Ht+=zt){let St=(F-fn)*ve+vt,fe=(N-dn)*ve+Ht,ge=Mn(St*.1,fe*.13),Oe=Mn(fe*.21,St*.17),Pe=So(St,fe);if(Pe===3||j&&Pe===4&&ge<.2){let Ne=St+(ge-.5)*zt*.9,se=fe+(Oe-.5)*zt*.9,Ie=en(Ne,se);Ie>.4&&Qt.push([Ne,Ie-.4,se,j?.75+ge*.7:1.5+ge*.9,Oe])}}let Te=[];if(j){let vt=t?7.5:4.4;for(let Ht=0;Ht<ve;Ht+=vt)for(let St=0;St<ve;St+=vt){let fe=(F-fn)*ve+Ht,ge=(N-dn)*ve+St;if(So(fe,ge)!==8)continue;let Oe=Mn(fe*.31,ge*.27),Pe=Mn(ge*.19,fe*.23),Ne=fe+(Oe-.5)*vt,se=ge+(Pe-.5)*vt,Ie=en(Ne,se),T=Ie-gp(Ne,se);T<.7+.7*Mn(Math.floor(Ne/26),Math.floor(se/26))||T>7||Pe<.14||Te.push([Ne,Ie-.1,se,.75+Oe*.6,Pe])}}if(j&&Qt.length+Te.length)for(let vt of et.r){let Ht=vt.p;for(let St=0;St<Ht.length-1;St++){let fe=Ht[St],ge=Ht[St+1],Oe=(ge[0]-fe[0])**2+(ge[1]-fe[1])**2||1;for(let Pe of[Qt,Te])for(let Ne of Pe){if(!Ne[3])continue;let se=Math.max(0,Math.min(1,((Ne[0]-fe[0])*(ge[0]-fe[0])+(Ne[2]-fe[1])*(ge[1]-fe[1]))/Oe));Math.hypot(Ne[0]-fe[0]-(ge[0]-fe[0])*se,Ne[2]-fe[1]-(ge[1]-fe[1])*se)<_r[vt.w]/2+1.6&&(Ne[3]=0)}}}let Xe=Qt.filter(vt=>vt[3]);if(Xe.length)for(let[vt,Ht]of j?[[0,E],[1,M]]:[[0,E]]){let St=new Je(v[vt],Ht,Xe.length);Xe.forEach(([fe,ge,Oe,Pe,Ne],se)=>{St.setMatrixAt(se,P.compose(S.set(fe,ge,Oe),x.setFromAxisAngle(C,Ne*6.3),R.set(Pe,Pe*(.85+Ne*.4),Pe))),vt||St.setColorAt(se,z.setHSL(.19+Ne*.1,.16+Ne*.14,.26+Ne*.16))}),St.castShadow=j,St.receiveShadow=j,St.computeBoundingSphere(),K.add(St)}let re=Te.filter(vt=>vt[3]);if(re.length){let vt=new Je(ue,xt,re.length);re.forEach(([Ht,St,fe,ge,Oe],Pe)=>vt.setMatrixAt(Pe,P.compose(S.set(Ht,St,fe),x.setFromAxisAngle(C,Oe*6.3),R.set(t?ge*1.5:ge,ge,t?ge*1.5:ge)))),vt.receiveShadow=!0,vt.computeBoundingSphere(),K.add(vt)}return K},H=(()=>{let F=new oe(.11,.17,9.6,7).translate(0,4.6,0),N=new rn(1.7,.09,.09).translate(0,8.9,0),j=new rn(1.2,.08,.08).translate(0,8.1,0),K=new oe(.24,.24,.7,8).translate(.36,7.3,0),et=[F,N,j,K].map(Rt=>Rt.toNonIndexed()),pt=et.reduce((Rt,G)=>Rt+G.attributes.position.count,0),Mt=new Re;for(let Rt of["position","normal"]){let G=new Float32Array(pt*3),it=0;for(let rt of et)G.set(rt.attributes[Rt].array,it),it+=rt.attributes[Rt].array.length;Mt.setAttribute(Rt,new gn(G,3))}return Mt})(),nt=me({c:9276294,s:.9,b:.5,r:.9,lo:.7,hi:1.15}),V=new Ns({color:2764083,transparent:!0,opacity:.55}),ft=me({c:10986394,s:.7,b:.8,r:.95,lo:.7,hi:1.15,ue:"{vec2 q=vec2(abs(wn.x)>.7?vW.z:vW.x,vW.y);vec2 e=abs(fract(q/vec2(.4,.2)+vec2(floor(q.y/.2)*.5,0.))-.5);diffuseColor.rgb*=1.-.35*max(step(.475,e.x),step(.45,e.y))*smoothstep(30.,6.,distance(vW,cameraPosition));}"}),wt=Ds(w,16777215,".01"),bt=(F,N,j,K)=>{let et=(j-fn)*ve,pt=(K-dn)*ve,Mt=(re,vt)=>re>=et&&vt>=pt&&re<et+ve&&vt<pt+ve,Rt=new Map,G=(re,vt)=>Math.floor(re/12)+","+Math.floor(vt/12),it=N.t.map(re=>{let vt=1e9,Ht=1e9,St=-1e9,fe=-1e9;for(let[ge,Oe]of re.p)vt=Math.min(vt,ge),Ht=Math.min(Ht,Oe),St=Math.max(St,ge),fe=Math.max(fe,Oe);return[vt,Ht,St,fe]}),rt=(re,vt,Ht)=>it.some(St=>re>St[0]-Ht&&re<St[2]+Ht&&vt>St[1]-Ht&&vt<St[3]+Ht),ct=[];for(let re of N.r)for(let vt=0;vt<re.p.length-1;vt++)ct.push([re.p[vt],re.p[vt+1],_r[re.w]/2,re]);let Ct=(re,vt,Ht,St)=>ct.some(([fe,ge,Oe,Pe])=>{if(Pe===St)return!1;let Ne=ge[0]-fe[0],se=ge[1]-fe[1],Ie=Ne*Ne+se*se||1,T=Math.max(0,Math.min(1,((re-fe[0])*Ne+(vt-fe[1])*se)/Ie));return Math.hypot(re-fe[0]-Ne*T,vt-fe[1]-se*T)<Oe+Ht}),Qt=[],zt=[],Te=Mi(),Xe=[];for(let re of N.r){if(re.ho||re.ha||re.w>3)continue;let vt=_r[re.w]/2,Ht=Mn(re.p[0][0],re.p[0][1])<.5?-1:1,St=null,fe=14*Mn(re.p[0][1],3.1);for(let ge=0;ge<re.p.length-1;ge++){let Oe=re.p[ge],Pe=re.p[ge+1],Ne=Pe[0]-Oe[0],se=Pe[1]-Oe[1],Ie=Math.hypot(Ne,se);if(Ie<.5)continue;let T=Ne/Ie,L=se/Ie;for(let at=30-fe;at<Ie;at+=30){let tt=Oe[0]+T*at-L*(vt+.35)*Ht,st=Oe[1]+L*at+T*(vt+.35)*Ht,Zt=So(tt,st);if(!Mt(tt,st)||Zt!==5&&Zt!==0&&Zt!==2&&Zt!==1||Ct(tt,st,.1,re)||rt(tt,st,-.1)){St=null;continue}let de=[tt,en(tt,st),st,Math.atan2(-L,T)+Math.PI/2];Qt.push(de),St&&zt.push([St,de]),St=de}fe=(fe+Ie)%30;for(let at of[-1,1])for(let tt=1.5;tt<Ie-6;tt+=7.5){let st=Mn(Oe[0]+tt*at,Oe[1]*1.3);if(st>.62)continue;let Zt=vt+.55,de=st<.44?6.2:4.2,Yt=[Oe[0]+T*tt-L*Zt*at,Oe[1]+L*tt+T*Zt*at],le=[Yt[0]+T*de,Yt[1]+L*de],De=(Yt[0]+le[0])/2,Fe=(Yt[1]+le[1])/2;if(!Mt(De,Fe)||So(De,Fe)!==5||[Yt,le,[De,Fe]].some(Ce=>Ct(Ce[0],Ce[1],.25,re)||rt(Ce[0],Ce[1],.15))||!rt(De-L*7*at,Fe+T*7*at,3))continue;let He=en(...Yt),Me=en(...le);if(st<.4){let Ce=st<.2?1.25:1.6,sn=.07,Ye=[-L,T],nn=[Yt[0]+Ye[0]*sn,Yt[1]+Ye[1]*sn],An=[le[0]+Ye[0]*sn,le[1]+Ye[1]*sn],xe=[le[0]-Ye[0]*sn,le[1]-Ye[1]*sn],Rn=[Yt[0]-Ye[0]*sn,Yt[1]-Ye[1]*sn],Ke=Math.max(He,Me),Si=(Dn,fs,Hi)=>wi(Te,[Dn[0],Math.min(He,Me)-.4,Dn[1]],[Dn[0],Ke+Ce,Dn[1]],[fs[0],Ke+Ce,fs[1]],[fs[0],Math.min(He,Me)-.4,fs[1]],Hi,[0,0,0,0,0,0,0,0],[1,1,1]);Si(An,nn,[Ye[0],0,Ye[1]]),Si(Rn,xe,[-Ye[0],0,-Ye[1]]),Si(nn,Rn,[-T,0,-L]),Si(xe,An,[T,0,L]),wi(Te,[nn[0],Ke+Ce,nn[1]],[An[0],Ke+Ce,An[1]],[xe[0],Ke+Ce,xe[1]],[Rn[0],Ke+Ce,Rn[1]],[0,1,0],[0,0,0,0,0,0,0,0],[1,1,1])}else for(let Ce=.5;Ce<de;Ce+=.85)Xe.push([Yt[0]+T*Ce,en(Yt[0]+T*Ce,Yt[1]+L*Ce),Yt[1]+L*Ce,st*9+Ce])}}}if(Qt.length){let re=new Je(H,nt,Qt.length);Qt.forEach((vt,Ht)=>re.setMatrixAt(Ht,P.compose(S.set(vt[0],vt[1],vt[2]),x.setFromAxisAngle(C,vt[3]),R.set(1,1,1)))),re.castShadow=re.receiveShadow=!0,re.computeBoundingSphere(),F.add(re)}if(zt.length){let re=[];for(let[Ht,St]of zt)for(let[fe,ge]of[[-.75,8.95],[0,8.95],[.75,8.95],[-.5,8.15],[.5,8.15],[.1,6.6]]){let Oe=Pe=>{let Ne=Ht[3]+(St[3]-Ht[3])*0,se=Math.cos(Ne),Ie=-Math.sin(Ne);return[Ht[0]+(St[0]-Ht[0])*Pe+se*fe,Ht[1]+(St[1]-Ht[1])*Pe+ge-Math.sin(Pe*Math.PI)*(ge<7?.7:.45),Ht[2]+(St[2]-Ht[2])*Pe+Ie*fe]};for(let Pe=0;Pe<8;Pe++)re.push(...Oe(Pe/8),...Oe((Pe+1)/8))}let vt=new Re;vt.setAttribute("position",new ce(re,3)),F.add(new tr(vt,V))}if(Te.i.length){let re=new Wt(bo(Te),ft);re.castShadow=re.receiveShadow=!0,F.add(re)}if(Xe.length){let re=new Je(Dt,wt,Xe.length);Xe.forEach((vt,Ht)=>{re.setMatrixAt(Ht,P.compose(S.set(vt[0],vt[1]-.38,vt[2]),x.setFromAxisAngle(C,vt[3]),R.set(1,1.1,1))),re.setColorAt(Ht,z.setHSL(.24,.24,.3))}),re.castShadow=re.receiveShadow=!0,re.computeBoundingSphere(),F.add(re)}},Dt=(()=>{let F=Aa(6,.62,.9),N=F.attributes.position;for(let j=0;j<N.count;j++)N.setY(j,N.getY(j)*.9+.75);return F})(),Vt=(()=>{let F=Mi();for(let N=0;N<11;N++){let j=N*2.4,K=.05+.13*Mn(N,2),et=.18+.22*Mn(N,5),pt=.62+.2*Mn(N,9),Mt=Math.cos(j),Rt=Math.sin(j),G=-Rt*.012,it=Mt*.012,rt=F.p.length/3;for(let ct=0;ct<=4;ct++){let Ct=ct/4,Qt=K+et*Ct*Ct,zt=pt*Ct*(1-.22*Ct*Ct),Te=ct===4?.2:ct===3?1.9:1;F.p.push(Mt*Qt-G*Te,zt,Rt*Qt-it*Te,Mt*Qt+G*Te,zt,Rt*Qt+it*Te);let Xe=Ct>.6?[.8,.55,.14]:[.36+.2*Ct,.36+.08*Ct,.08];F.c.push(...Xe,...Xe),F.n.push(0,1,0,0,1,0),F.u.push(0,Ct,1,Ct),ct&&F.i.push(rt-2,rt-1,rt,rt,rt-1,rt+1),rt+=2}}return bo(F)})(),Pt=(()=>{let F=Mi();for(let N=0;N<9;N++){let j=N*2.4,K=.02+.12*Mn(N,1),et=.1+.12*Mn(N,4),pt=.16+.2*Mn(N,8),Mt=Math.cos(j),Rt=Math.sin(j),G=F.p.length/3;F.p.push(Mt*K+Rt*.012,0,Rt*K-Mt*.012,Mt*K-Rt*.012,0,Rt*K+Mt*.012,Mt*(K+et),pt,Rt*(K+et));for(let it of[[.09,.12,.03],[.09,.12,.03],[.26,.31,.09]])F.c.push(...it);for(let it=0;it<3;it++)F.n.push(0,1,0),F.u.push(0,0);F.i.push(G,G+1,G+2)}return bo(F)})(),te={value:new I},ue=(()=>{let F=Mi();for(let N=0;N<(t?22:30);N++){let j=N*2.4,K=2.1*Math.sqrt(Mn(N,31)),et=.25+.35*Mn(N,33),pt=1.5+.8*Mn(N,35),Mt=Math.cos(j),Rt=Math.sin(j),G=N*1.7,it=.032,rt=Math.cos(G)*it,ct=Math.sin(G)*it,Ct=Mt*K,Qt=Rt*K,zt=Ct+Mt*et,Te=Qt+Rt*et,Xe=F.p.length/3,re=.8+.35*Mn(N,37),vt=(Ht,St,fe,ge)=>{F.p.push(Ht,St,fe),F.n.push(0,1,0),F.u.push(0,0),F.c.push(ge[0]*re,ge[1]*re,ge[2]*re)};if(vt(Ct-rt,0,Qt-ct,[.2,.17,.07]),vt(Ct+rt,0,Qt+ct,[.2,.17,.07]),vt(zt,pt,Te,[.5,.42,.2]),F.i.push(Xe,Xe+1,Xe+2),Xe+=3,N%2){let St=Ct+(zt-Ct)*.86,fe=Qt+(Te-Qt)*.86;vt(St-rt*1.5,pt*.86,fe-ct*1.5,[.5,.4,.29]),vt(St+rt*1.5,pt*.86,fe+ct*1.5,[.5,.4,.29]),vt(zt+Mt*.05,pt*1.07,Te+Rt*.05,[.62,.54,.42]),F.i.push(Xe,Xe+1,Xe+2)}}return bo(F)})(),_e=()=>{let F=new Kt({vertexColors:!0,side:ye,roughness:.8,envMapIntensity:.6});return F.onBeforeCompile=N=>{N.uniforms.uT=Ge.t,N.uniforms.uP=te,N.vertexShader=N.vertexShader.replace("#include <common>",`#include <common>
uniform float uT;uniform vec3 uP;`).replace("#include <begin_vertex>",`#include <begin_vertex>
{vec3 o=instanceMatrix[3].xyz;transformed.xz+=vec2(.09,.05)*position.y*(sin(uT*1.6+o.x*.35+o.z*.22)+.4*sin(uT*3.7+o.x*1.3));vec2 e=o.xz-uP.xz;float L=length(e);transformed.xz+=(L>.01?e/L:vec2(1.,0.))*position.y*1.1*smoothstep(1.5,.2,L);}`).replace("#include <beginnormal_vertex>","vec3 objectNormal=vec3(0.,1.,0.);")},F},xt=_e(),Nt=t?26:38,Ft=.62,ae=[Vt,Pt].map(F=>{let N=new Je(F,_e(),Nt*Nt);return N.frustumCulled=!1,N.receiveShadow=!0,N.count=0,i.add(N),N}),Ot="",Ee=new Map,we=F=>{let N=Math.floor(F.x/Ft),j=Math.floor(F.z/Ft),K=(N>>1)+","+(j>>1);if(K===Ot)return;Ot=K;let et=[0,0];for(let pt=N-(Nt>>1);pt<N+(Nt>>1);pt++)for(let Mt=j-(Nt>>1);Mt<j+(Nt>>1);Mt++){let Rt=pt*100003+Mt,G=Ee.get(Rt);if(G===void 0){let it=Mn(pt*.7,Mt*.9),rt=(pt+.5+(it-.5)*.5)*Ft,ct=(Mt+.5+(Mn(Mt,pt)-.5)*.5)*Ft,Ct=So(rt,ct);G=null,(Ct===1||(Ct===2||Ct===4||Ct===3)&&it<.6||(Ct===5||Ct===0)&&it<.13)&&!$(rt,ct)&&!kt(rt,ct,.3,"t",Qt=>D(Qt.p,rt,ct))&&!mt(rt,ct)&&(G=[Ct===1?0:1,rt,en(rt,ct),ct,it]),Ee.set(Rt,G)}if(G){let it=G[0];ae[it].setMatrixAt(et[it]++,P.compose(S.set(G[1],G[2]-.02,G[3]),x.setFromAxisAngle(C,G[4]*40),R.setScalar(.8+G[4]*.5)))}}Ee.size>9e3&&Ee.clear(),ae.forEach((pt,Mt)=>{pt.count=et[Mt],pt.instanceMatrix.needsUpdate=!0})},Z=F=>{F.traverse(N=>{N.isInstancedMesh?N.dispose():N.geometry&&N.geometry.dispose()}),i.remove(F)},qt=null,ee=(F,N=6)=>{let j=Math.floor(F.x/ve+fn),K=Math.floor(F.z/ve+dn),et=[],pt=F.x/ve+fn-.5,Mt=F.z/ve+dn-.5;for(let it=K-o;it<=K+o;it++)for(let rt=j-o;rt<=j+o;rt++){if(rt<0||it<0||rt>=n||it>=s)continue;let ct=Math.hypot(rt-pt,it-Mt);ct<=o&&et.push([ct,rt,it,ct<r-.4?1:0])}et.sort((it,rt)=>it[0]-rt[0]);let Rt=performance.now(),G=new Set;for(let[it,rt,ct,Ct]of et){let Qt=rt+","+ct;G.add(Qt);let zt=k.get(Qt);if(zt&&(zt.n===Ct||zt.n&&it<r+.3)||performance.now()-Rt>N)continue;let Te=B(rt,ct,Ct);zt&&Z(zt.g),i.add(Te),k.set(Qt,{g:Te,n:Ct})}for(let[it,rt]of k)G.has(it)||(Z(rt.g),k.delete(it));for(let it of i.userData.toi){let rt=1;for(let Ct=0;Ct<2&&rt;Ct++)for(let Qt=0;Qt<2;Qt++){let zt=k.get(it.userData.x+Qt+","+(it.userData.y+Ct));if(!zt||!zt.n){rt=0;break}}it.visible=!rt,it.position.y=-0;let ct=0;for(let Ct=0;Ct<2;Ct++)for(let Qt=0;Qt<2;Qt++){let zt=k.get(it.userData.x+Qt+","+(it.userData.y+Ct));zt&&zt.n&&(ct=1)}it.position.y=ct?-1.2:0}},U=We.h.sak,Ut=(F,N)=>{let j=F/ve+fn,K=N/ve+dn,et=!1;for(let pt of U)for(let Mt=0,Rt=pt.length-1;Mt<pt.length;Rt=Mt++){let G=pt[Mt],it=pt[Rt];G[1]>K!=it[1]>K&&j<(it[0]-G[0])*(K-G[1])/(it[1]-G[1])+G[0]&&(et=!et)}return et},Gt=0,Jt=0,gt=0,Lt=new Map,It=(F,N)=>{let j=F+","+N,K=Lt.get(j);if(K!==void 0)return K;let et=hf(F,N);if(et){let pt=Mt=>{let Rt=1e9,G=1e9,it=-1e9,rt=-1e9;for(let[ct,Ct]of Mt)Rt=Math.min(Rt,ct),G=Math.min(G,Ct),it=Math.max(it,ct),rt=Math.max(rt,Ct);return[Rt,G,it,rt]};K={t:et.t.filter(Mt=>Mt.k<2||Mt.k===3&&ff(Mt.p)).map(Mt=>({p:Mt.p,b:pt(Mt.p)})),r:et.r.map(Mt=>({...Mt,b:pt(Mt.p)})),a:et.a.map(Mt=>({q:Mt,b:pt(Mt[0])}))}}else K=null;return Lt.set(j,K),Lt.size>40&&Lt.delete(Lt.keys().next().value),K},kt=(F,N,j,K,et)=>{let pt=Math.floor((F-j)/ve+fn),Mt=Math.floor((N-j)/ve+dn),Rt=Math.floor((F+j)/ve+fn),G=Math.floor((N+j)/ve+dn);for(let it=pt-(K==="t"?1:0);it<=Rt+(K==="t"?1:0);it++)for(let rt=Mt-(K==="t"?1:0);rt<=G+(K==="t"?1:0);rt++){let ct=It(it,rt);if(ct){for(let Ct of ct[K])if(F>Ct.b[0]-j&&F<Ct.b[2]+j&&N>Ct.b[1]-j&&N<Ct.b[3]+j&&et(Ct))return!0}}return!1},D=(F,N,j)=>{let K=!1;for(let et=0,pt=F.length-1;et<F.length;pt=et++){let Mt=F[et],Rt=F[pt];Mt[1]>j!=Rt[1]>j&&N<(Rt[0]-Mt[0])*(j-Mt[1])/(Rt[1]-Mt[1])+Mt[0]&&(K=!K)}return K},b=(F,N)=>{let j=null;return kt(F,N,12,"r",K=>{if(!K.ha)return;let et=K.p,pt=0,Mt=0;for(let Rt=0;Rt<et.length-1;Rt++)Mt+=Math.hypot(et[Rt+1][0]-et[Rt][0],et[Rt+1][1]-et[Rt][1]);for(let Rt=0;Rt<et.length-1;Rt++){let G=et[Rt],it=et[Rt+1],rt=it[0]-G[0],ct=it[1]-G[1],Ct=Math.hypot(rt,ct)||1,Qt=Math.max(0,Math.min(1,((F-G[0])*rt+(N-G[1])*ct)/Ct/Ct));if(Math.hypot(F-G[0]-rt*Qt,N-G[1]-ct*Qt)<_r[K.w]/2+.3){let Te=K.y0+(K.y1-K.y0)*(pt+Qt*Ct)/Mt+.22;(j===null||Te>j)&&(j=Te)}pt+=Ct}}),j},$=(F,N,j=.4)=>kt(F,N,12,"r",K=>{for(let et=0;et<K.p.length-1;et++){let pt=K.p[et],Mt=K.p[et+1],Rt=Mt[0]-pt[0],G=Mt[1]-pt[1],it=Rt*Rt+G*G||1,rt=Math.max(0,Math.min(1,((F-pt[0])*Rt+(N-pt[1])*G)/it));if(Math.hypot(F-pt[0]-Rt*rt,N-pt[1]-G*rt)<_r[K.w]/2+j)return!0}}),mt=(F,N)=>en(F,N)<-.75||kt(F,N,1,"a",j=>D(j.q[0],F,N)&&!j.q.slice(1).some(K=>D(K,F,N))),Y=F=>{for(let N=0;N<2;N++)kt(F.x,F.z,.5,"t",j=>{let K=j.p,et=D(K,F.x,F.z),pt=1e9,Mt=0,Rt=0;for(let ct=0;ct<K.length;ct++){let Ct=K[ct],Qt=K[(ct+1)%K.length],zt=Qt[0]-Ct[0],Te=Qt[1]-Ct[1],Xe=zt*zt+Te*Te||1,re=Math.max(0,Math.min(1,((F.x-Ct[0])*zt+(F.z-Ct[1])*Te)/Xe)),vt=Ct[0]+zt*re,Ht=Ct[1]+Te*re,St=Math.hypot(F.x-vt,F.z-Ht);St<pt&&(pt=St,Mt=vt,Rt=Ht)}if(!et&&pt>.42||pt<1e-5)return;let G=et?-1:1,it=(F.x-Mt)/pt*G,rt=(F.z-Rt)/pt*G;F.x=Mt+it*.43,F.z=Rt+rt*.43})},_t=(F,N,j=120)=>{let K=null,et=1e9;return kt(F,N,j,"r",pt=>{if(!(pt.ho||pt.ha))for(let Mt=0;Mt<pt.p.length-1;Mt++){let Rt=pt.p[Mt],G=pt.p[Mt+1],it=G[0]-Rt[0],rt=G[1]-Rt[1],ct=it*it+rt*rt;if(ct<100)continue;let Ct=Math.max(.1,Math.min(.9,((F-Rt[0])*it+(N-Rt[1])*rt)/ct)),Qt=Rt[0]+it*Ct,zt=Rt[1]+rt*Ct,Te=Math.hypot(F-Qt,N-zt)-pt.w*2;Te<et&&Ut(Qt,zt)&&(et=Te,K=[Qt,zt,Math.atan2(-it,-rt)])}}),K||j>500?K:_t(F,N,600)},Et=(F,N)=>!Ut(F,N)||mt(F,N)&&!$(F,N,-.3),lt=pf.map(([F,N,j,K])=>{let[et,pt]=On(j,K),Mt=_t(et,pt);Mt&&([et,pt]=Mt);let Rt=new Ue,G=$e(512,160,(ct,Ct,Qt)=>{ct.fillStyle="#fffaf0",ct.strokeStyle="#d9a441",ct.lineWidth=12,ct.beginPath(),ct.roundRect(8,8,Ct-16,Qt-16,34),ct.fill(),ct.stroke(),ct.fillStyle="#2a2a30",ct.font='700 62px "Hiragino Sans","Yu Gothic",sans-serif',ct.textAlign="center",ct.fillText(N,Ct/2,78,Ct-60),ct.font='500 32px "Hiragino Sans","Yu Gothic",sans-serif',ct.fillStyle="#8a5a10",ct.fillText("\u3053\u3053\u304B\u3089 \u5165\u308C\u307E\u3059",Ct/2,126)}),it=new gi(new ci({map:G,fog:!1,color:11579568}));it.scale.set(4.2,1.32,1),it.position.y=3.5;let rt=new Wt(new oe(1.5,1.5,14,32,1,!0).translate(0,7,0),new on({transparent:!0,depthWrite:!1,side:ye,blending:ri,vertexShader:"varying float v;void main(){vec4 q=modelViewMatrix*vec4(position,1.);v=mix(1.,uv.y,smoothstep(6.,14.,length((modelViewMatrix*vec4(0.,1.,0.,1.)).xyz)));gl_Position=projectionMatrix*q;}",fragmentShader:"varying float v;void main(){gl_FragColor=vec4(vec3(1.2,.8,.3)*pow(1.-v,2.)*.55,1.);}"}));return Rt.add(it,rt),Rt.position.set(et,en(et,pt)+.1,pt),i.add(Rt),{id:F,na:N,x:et,z:pt,g:Rt}}),dt=null,Xt=[],he=(F,N,j)=>Ut(F,N)&&!mt(F,N)&&!kt(F,N,j,"t",K=>D(K.p,F,N)||K.p.some((et,pt)=>{let Mt=K.p[(pt+1)%K.p.length],Rt=Mt[0]-et[0],G=Mt[1]-et[1],it=Math.max(0,Math.min(1,((F-et[0])*Rt+(N-et[1])*G)/(Rt*Rt+G*G||1)));return Math.hypot(F-et[0]-Rt*it,N-et[1]-G*it)<j}))&&!kt(F,N,j+4,"r",K=>{for(let et=0;et<K.p.length-1;et++){let pt=K.p[et],Mt=K.p[et+1],Rt=Mt[0]-pt[0],G=Mt[1]-pt[1],it=Math.max(0,Math.min(1,((F-pt[0])*Rt+(N-pt[1])*G)/(Rt*Rt+G*G||1)));if(Math.hypot(F-pt[0]-Rt*it,N-pt[1]-G*it)<_r[K.w]/2+j*.8)return!0}}),X=yp(i,{iti:On,takasa:en,michiHe:_t,aki:he,A:Xt}),yt=(F,N)=>kt(F,N,1.2,"t",j=>D(j.p,F,N)||j.p.some(K=>Math.hypot(K[0]-F,K[1]-N)<1.5)),Tt=L1(i,{M_:ve,OX:fn,OZ:dn,takasa:en,michi:$,naka:Ut}),Bt=z1(i,{iti:On,takasa:en,tochi:So,michi:$,uchiKa:yt,mizu:mt,M_:ve,OX:fn,OZ:dn,lite:t}),ie=hp(i,{iti:On,takasa:en,chikai:kt,A:Xt}),ne=up({densha:Tt.densha}).map(([F,N,j,[K,et],pt,Mt,Rt,G])=>{let[it,rt]=On(K,et);if(!he(it,rt,.7)){let ct=null,Ct=1e9;for(let Qt=1;Qt<40&&!ct;Qt+=1.5)for(let zt=0;zt<6.28;zt+=.3){let Te=it+Math.cos(zt)*Qt,Xe=rt+Math.sin(zt)*Qt;if(he(Te,Xe,.7)){ct=[Te,Xe];break}}ct&&([it,rt]=ct)}return[F,N,j,[it,Math.max(en(it,rt)+.09,Tt.ashi(it,rt))+1,rt],pt,Mt,Rt,G]});return{IR:lt,TE:Tt,tateNaka:(F,N)=>kt(F,N,1,"t",j=>D(j.p,F,N)),unaBa:(F,N)=>{let j=null,K=1e9,et=Math.floor(F/ve+fn),pt=Math.floor(N/ve+dn);for(let Mt=-1;Mt<2;Mt++)for(let Rt=-1;Rt<2;Rt++)for(let G of hf(et+Mt,pt+Rt)?.t??[]){if(G.k!==3)continue;let it=ff(G.p);if(!it||it.A<480)continue;let rt=it.w(0,0),ct=Math.hypot(rt[0]-F,rt[1]-N);ct<K&&(K=ct,j=it)}return j},hashi:b,mizu:mt,A:Xt,akari:[],suji:0,cho:0,owari:-1e9,card:ne,koshin:ee,naka:Ut,D:We,iti:On,ashi:(F,N)=>{let j=b(F,N);return Math.max(-.85,en(F,N)+.09,j??-9,Tt.ashi(F,N))},seigen(F){Y(F),Et(F.x,F.z)&&!Et(Gt,Jt)&&(Et(F.x,Jt)?Et(Gt,F.z)?(F.x=Gt,F.z=Jt):F.x=Gt:F.z=Jt),Gt=F.x,Jt=F.z},cam(F,N){let j=en(F.x,F.z)+.45;F.y<j&&(F.y=j);let K=1;for(let et=1;et<=10;et++){let pt=et/10,Mt=N.x+(F.x-N.x)*pt,Rt=N.z+(F.z-N.z)*pt;if(kt(Mt,Rt,.25,"t",G=>D(G.p,Mt,Rt))){K=(et-1.2)/10,K<.34&&(K=1);break}}K<1&&(F.x=N.x+(F.x-N.x)*K,F.z=N.z+(F.z-N.z)*K,F.y=N.y+(F.y-N.y)*K+.25*(1-K))},hajime(F){Tt.reset(),Tt.step(.001,F,en(F.x,F.z));for(let N of lt)N.ok=0;Gt=F.x,Jt=F.z,ee(F,1e9)},ugoku(F,N,j){gt+=F;for(let K of lt){let et=Math.hypot(j.x-K.x,j.z-K.z);et>9&&(K.ok=1),K.ok&&et<1.7&&!dt&&(dt=1,window.__modoru=[K.x,K.z],window.__iku(K.id))}we(j),X(j),Tt.step(F,j,en(j.x,j.z)+.1),Bt.step(F,j),ie(F,j),Q(F,j,function*(){for(let K of k.values())K.n&&K.g.userData.wh&&(yield K.g.userData.wh)}),te.value.copy(j),gt>.12&&(gt=0,ee(j))},michiHe:_t,na(F,N){let j=null,K=1e9,et=F/ve+fn,pt=N/ve+dn;for(let Mt of We.h.lb){if(Mt[3]!==210)continue;let Rt=Math.hypot(Mt[1]-et,Mt[2]-pt)*ve;Rt<K&&(K=Rt,j=Mt)}return[j[0],K]}}}};var vp=cf;function yp(i,{iti:t,takasa:e,michiHe:n,aki:s,A:r}){let o=cf.map(([d,m,c,u])=>{let[f,g]=t(c,u),p=n(f,g);return{na:d,k:m,x:f,z:g,r:p}});for(let d of["j","t"])for(let[m,c]of gr[d]){let u=(m-20.6)*ve,f=(c-16.5)*ve;o.some(g=>(g.k===d||g.na)&&Math.hypot(g.x-u,g.z-f)<(g.na?110:30))||o.push({na:"",k:d,x:u,z:f,r:null,mada:1})}let a=0,l=(d,m)=>{let c=$e(384,96,(f,g,p)=>{f.fillStyle="#3a2a1c",f.beginPath(),f.roundRect(4,4,g-8,p-8,14),f.fill(),f.strokeStyle="#caa468",f.lineWidth=5,f.stroke(),f.fillStyle="#fff6e2",f.font='700 46px "Hiragino Mincho ProN","Yu Mincho",serif',f.textAlign="center",f.textBaseline="middle",f.fillText(d,g/2,p/2+2,g-40)}),u=new gi(new ci({map:c,color:12105912,fog:!1}));return u.scale.set(2.6,.65,1),u},h=d=>{d.mada&&(d.r=n(d.x,d.z),d.mada=0);let m=new Ue,{x:c,z:u,r:f}=d;if(i.add(m),d.g=m,!f)return;let g=c-f[0],p=u-f[1],_=Math.hypot(g,p);_<4?(g=Math.cos(f[2]),p=-Math.sin(f[2]),_=18):(g/=_,p/=_);let y=Math.atan2(g,p),w=d.k==="j"?2.9:d.k==="t"?4.2:4.8,v=(S,R,C)=>{for(let P=R;P<C;P+=1.2)for(let z of[0,2.5,-2.5,5,-5]){let k=f[0]+g*P-p*z,q=f[1]+p*P+g*z;if(s(k,q,S))return[k,q]}return null},E=(S,R,C=1)=>{let P=new Ue;P.position.set(S[0],e(...S)-.05,S[1]),P.rotation.y=y,P.scale.setScalar(C);let z=R(P);return m.add(P),z},M=(S,R,C=1)=>{for(let[P,z,k]of R)r.push([S[0]+(P*Math.cos(y)+z*Math.sin(y))*C,S[1]+(-P*Math.sin(y)+z*Math.cos(y))*C,k*C])},x=null;if(d.k==="j"){if(x=v(3.4,4,Math.max(16,_)),x){M(x,E(x,R=>ss(R,0)));let S=[x[0]+g*4.5,x[1]+p*4.5];for(let R of[-1,1]){let C=[S[0]-p*2.6*R,S[1]+g*2.6*R];s(...C,.9)&&(E(C,P=>Ta(P,0,0,.7,!1)),r.push([...C,.6]))}}}else d.k==="t"?(x=v(4.3,5,Math.max(18,_)),x&&(E(x,S=>{let R=vn();Ze(R,Ua()),ai(S,R)},.72),M(x,[[-5,0,.6],[-3.3,0,.6],[3.3,0,.6],[5,0,.6]],.72))):d.na==="\u897F\u5C3E\u5E02\u6B74\u53F2\u516C\u5712"&&(x=v(6.5,8,70),x&&(E(x,S=>{let R=vn();Ze(R,vo(3)),ai(S,R)}),M(x,[[0,0,5.4]])));if(d.na){let S=l(d.na),R=x?[x[0]-p*w,x[1]+g*w]:[f[0]+g*4,f[1]+p*4];S.position.set(R[0],e(...R)+1.9,R[1]),m.add(S)}m.traverse(S=>{S.isMesh&&(S.castShadow=S.receiveShadow=!0)}),d.q=x};return d=>{if(!(a++%20))for(let m of o){let c=Math.hypot(d.x-m.x,d.z-m.z);if(c<420&&!m.g){h(m),a=1;return}m.g&&(m.g.visible=c<520)}}}var Eo=.66,Ba=.92,To='"Hiragino Maru Gothic ProN","Hiragino Sans","Yu Gothic",sans-serif',ph=(i,t,e)=>{let n=new yn,s=-i/2,r=-t/2;return n.moveTo(s+e,r),n.lineTo(s+i-e,r),n.quadraticCurveTo(s+i,r,s+i,r+e),n.lineTo(s+i,r+t-e),n.quadraticCurveTo(s+i,r+t,s+i-e,r+t),n.lineTo(s+e,r+t),n.quadraticCurveTo(s,r+t,s,r+t-e),n.lineTo(s,r+e),n.quadraticCurveTo(s,r,s+e,r),n},Mp=(i,t,e)=>{let n=i.attributes.position,s=i.attributes.uv;for(let r=0;r<n.count;r++)s.setXY(r,n.getX(r)/t+.5,n.getY(r)/e+.5);return i},wp=.575,Sp=.43,bp=.155,r5=()=>new Kt({color:14264383,metalness:.95,roughness:.28,emissive:2890244});function Ep(i,t,e,n,s){let r=new rr,o=[],a=$e(512,714,(x,S,R)=>{x.fillStyle="#1d6f78",x.fillRect(0,0,S,R),x.strokeStyle="#ffffff2e",x.lineWidth=3;for(let C=0;C<R+60;C+=34)for(let P=C/34%2*34;P<S+60;P+=68)for(let z of[34,23,12])x.beginPath(),x.arc(P,C,z,Math.PI,0),x.stroke();x.strokeStyle="#f0cf7a",x.lineWidth=8,x.strokeRect(26,26,S-52,R-52),x.fillStyle="#1d6f78",x.beginPath(),x.arc(S/2,R/2,118,0,7),x.fill(),x.stroke(),x.fillStyle="#fff",x.textAlign="center",x.textBaseline="middle",x.font=`800 42px ${To}`,x.fillText("\u306B\u3057\u304A",S/2,R/2-28),x.fillText("\u3055\u3093\u307DGO",S/2,R/2+28)});n.forEach(([x,S,R,C,P,z,k,q],J)=>{let ht=new Ue,Q=ph(Eo,Ba,.045),ot=ph(wp,Sp,.02),W=ot.getPoints(6).map(Pt=>new At(Pt.x,Pt.y+bp)).reverse();Q.holes.push(new ks(W));let O=$e(1024,1428,(Pt,te,ue)=>{let _e=Pt.createLinearGradient(0,0,te,ue);_e.addColorStop(0,"#fffdf3"),_e.addColorStop(1,"#f6e7c4"),Pt.fillStyle=_e,Pt.fillRect(0,0,te,ue),Pt.strokeStyle="#d9a441",Pt.lineWidth=7,Pt.strokeRect(34,34,te-68,ue-68),Pt.fillStyle="#2a2a30",Pt.textAlign="center",Pt.textBaseline="middle";let xt=112;do Pt.font=`800 ${xt}px ${To}`,xt-=4;while(Pt.measureText(S).width>te-150);Pt.fillText(S,te/2,970),Pt.fillStyle="#d9a441",Pt.fillRect(te/2-70,1050,140,9),Pt.fillStyle="#4a4640",Pt.font=`600 58px ${To}`,Pt.fillText(R,te/2,1140),Pt.fillStyle="#1d6f78",Pt.font=`700 46px ${To}`;{let Nt=46;do Pt.font=`700 ${Nt}px ${To}`,Nt-=2;while(Pt.measureText(k).width>te-130)}Pt.fillText(k,te/2,1250),Pt.fillStyle="#7a7468",Pt.font=`500 30px ${To}`,Pt.fillText("\u7D75\u306E \u3082\u3068\u306E \u5199\u771F\u3000"+q,te/2,1336)}),B=new ir({map:O,roughness:.62,clearcoat:.3,clearcoatRoughness:.35,emissive:16777215,emissiveMap:O,emissiveIntensity:.12});B.onBeforeCompile=Pt=>{Pt.uniforms.uT=Ge.t,Pt.vertexShader=Pt.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vL;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vL=position;`),Pt.fragmentShader=Pt.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vL;uniform float uT;`).replace("#include <opaque_fragment>",`{float a=dot(normal,normalize(vViewPosition))*7.+vL.x*5.+vL.y*4.;vec3 r=.5+.5*cos(a*2.+vec3(0.,2.1,4.2));float b=smoothstep(.10,0.,abs(fract(vL.x*.6+vL.y*.35-uT*.16)-.5));outgoingLight+=r*.09+vec3(1.,.95,.8)*b*.16;}
#include <opaque_fragment>`)};let H=new Wt(Mp(new Ci(Q,8),Eo,Ba),B);H.position.z=.0325;let nt=r.load(x);nt.colorSpace=wn,nt.anisotropy=8;let V=new Wt(new Ve(wp*1.09,Sp*1.09),new Kt({map:nt,roughness:.7,emissive:16777215,emissiveMap:nt,emissiveIntensity:.42}));V.position.set(0,bp,-.012);let ft=ph(Eo,Ba,.045);ft.holes.push(new ks(W));let wt=new Wt(new Hn(ft,{depth:.046,bevelEnabled:!0,bevelSize:.006,bevelThickness:.004,bevelSegments:2,curveSegments:8}).translate(0,0,-.024),r5()),bt=new Wt(Mp(new Ci(ph(Eo,Ba,.045),8),Eo,Ba).rotateY(Math.PI),new Kt({map:a,roughness:.4,emissive:16777215,emissiveMap:a,emissiveIntensity:.2}));bt.position.z=-.0335;let Dt=bt.geometry.attributes.uv;for(let Pt=0;Pt<Dt.count;Pt++)Dt.setX(Pt,1-Dt.getX(Pt)*1);let Vt=bt.geometry.attributes.position;for(let Pt=0;Pt<Vt.count;Pt++)Dt.setX(Pt,.5-Vt.getX(Pt)/Eo);for(let Pt of[H,V,wt,bt])Pt.castShadow=Pt!==V,Pt.receiveShadow=!0,ht.add(Pt);o.push({g:ht,na:S,hi:R,p:new I(...C),span:P,mk:z,n:J,got:s.has(x),src:x,mini:null})});let l=new on({transparent:!0,depthWrite:!1,side:ye,blending:ri,uniforms:{uT:Ge.t},vertexShader:"varying vec2 u;varying float vd;void main(){u=uv;vec4 q=modelViewMatrix*vec4(position,1.);vd=-q.z;gl_Position=projectionMatrix*q;}",fragmentShader:"varying vec2 u;varying float vd;uniform float uT;void main(){float a=smoothstep(1.6,5.5,vd)*pow(max(0.,1.-u.y),1.6)*(.55+.45*sin(u.x*44.+uT*1.4)*sin(u.x*19.-uT));gl_FragColor=vec4(vec3(1.,.68,.26)*a*.5,1.);}"}),h=new on({transparent:!0,depthWrite:!1,blending:ri,uniforms:{uT:Ge.t},vertexShader:"varying vec2 u;void main(){u=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 u;uniform float uT;void main(){float r=length(u),q=fract(uT*.5);float a=smoothstep(.06,0.,abs(r-.55))*.8+smoothstep(.09,0.,abs(r-q))*(1.-q)*.7+smoothstep(.55,0.,r)*.35;gl_FragColor=vec4(vec3(1.4,.85,.3)*a,1.);}"});for(let x of o){let S=new Ue;S.add(x.g);let R=new Wt(new oe(.36,.42,2.3,32,1,!0),l);R.position.y=.15;let C=new Wt(new Ve(1.7,1.7).rotateX(-Math.PI/2),h);C.position.y=-.9,S.add(R,C),S.position.copy(x.p),S.visible=!x.got,x.h=S,t.add(S)}let d=new Ps;d.environment=e,d.environmentIntensity=.7;let m=new Ue;d.add(m);let c=new zs(new $t(1,.86,.68),2.7);c.position.set(-1.3,2.1,1.6),c.target.position.set(0,0,-2.4),c.castShadow=!0,c.shadow.mapSize.set(1024,1024),Object.assign(c.shadow.camera,{left:-1,right:1,top:1,bottom:-1,near:.5,far:7}),c.shadow.bias=-8e-4,c.shadow.normalBias=.004;let u=new zs(new $t(.45,.55,1),2.2);u.position.set(2,1,-4.4),u.target.position.set(0,0,-2.4),m.add(c,c.target,u,u.target),d.add(new or(11187455,6965816,.75));let f=new Wt(new Ve(40,40),new cn({color:328719,transparent:!0,opacity:0,depthWrite:!1}));f.position.z=-9,m.add(f);let g=new Ue;m.add(g);let p=x=>(x=Math.max(0,Math.min(1,x)),x*x*(3-2*x)),_=x=>x<=0?0:x>=1?1:1-Math.exp(-5.5*x)*Math.cos(x*9.5)*(1-x*.2),y=null,w=0,v=new I,E=null,M=(x,S,R)=>{if(y=x,w=0,x.got=!0,s.add(x.src),R?(x.g.getWorldPosition(v),S.worldToLocal(v)):v.set(0,-1.6,-2.6),x.h.visible=!1,g.clear(),g.add(x.g),x.g.position.set(0,0,0),x.g.rotation.set(0,0,0),x.g.scale.setScalar(1),!x.mini){ih.v=!0;let C=new Ue;x.mk(C),ih.v=!1;let P=new Ue;P.add(C),C.scale.setScalar(.62/x.span),x.mini=P}g.add(x.mini),x.mini.visible=!1};return{list:o,S2:d,te:m,get now(){return y},get t(){return w},open:M,tojiru(){y&&w>1&&w<9&&(w=Math.max(w,9))},step(x,S,R,C,P){for(let H of o)H.got||(H.g.position.y=Math.sin(S*1.6+H.n)*.07,H.g.rotation.y=S*1.15+H.n,H.g.rotation.z=Math.sin(S*.9+H.n)*.07,!y&&!P&&Math.hypot(R.x-H.p.x,R.z-H.p.z)<.85&&(E=H,M(H,C,!0)));if(!y)return;w+=x;let z=y,k=innerWidth>innerHeight,q=k?-2.1:-2.7;m.position.copy(C.position),m.quaternion.copy(C.quaternion);let J=p(w/.95),ht=p((w-2.5)/.9),Q=p((w-9)/.6),ot=0,W=k?.03:.1;g.position.set(v.x*(1-J)+ot+Q*(k?1.5:.75),v.y*(1-J)+W*J-ht*.27+Q*(k?.95:1.5),v.z*(1-J)+q*J),g.scale.setScalar((1-Q*.92)*(1+ht*.02)),z.g.rotation.set(-1.18*ht,(1-J)*-9.4+Math.sin(w*1.5)*.22*J*(1-ht),0);let O=z.mini,B=(w-2.9)/1.3;if(O.visible=B>0,B>0){let H=_(B);O.scale.set(H,Math.max(.001,_(B-.06)),H),O.position.set(0,.04,.02),O.rotation.set(.37,0,0),O.children[0].rotation.y=Math.sin((w-2.9)*.55)*.62+(1-Math.min(1,B))*1.6,O.children[0].position.y=0}f.material.opacity=.62*J*(1-Q),w>9.6&&(g.clear(),y=null)}}}var Xi={machi:xp,hazu:Q0,shiro:n1,cha:d1,shima:M1,taki:V1,chochin:R1},o5=new Set,mh=null;function a5(i){let t=new AbortController,e={signal:t.signal};window.__ok=0;let n=Xi[i].ten;F0(n);let s=k0;document.getElementById("na").firstChild.textContent=Xi[i].na,document.querySelector("#na small").textContent=Xi[i].hi+"\uFF08\u898B\u672C\uFF09";let r=new URLSearchParams(location.search),o=/iPhone|iPad|Android/i.test(navigator.userAgent)||navigator.maxTouchPoints>1,a=r.get("q")?r.get("q")==="1":o,l=new Kl({antialias:!1,powerPreference:"high-performance"});l.toneMapping=Ii,l.outputColorSpace=Js,l.shadowMap.enabled=!0,l.shadowMap.type=cr,document.body.prepend(l.domElement),l.domElement.id="e";let h=Math.min(devicePixelRatio||1,a?1.35:1.6);N0();let d=new Ps;d.fog=new Ho(2236996,.02);let m=new Qn(52,1,n.near??.1,n.far??260),c=!!Xi[i].machi,u=0,f=new Wt(new En(200,40,24),new on({side:qn,depthWrite:!1,fog:!1,uniforms:{uN:Ge.noi,uT:Ge.t},vertexShader:"varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 d;uniform sampler2D uN;uniform float uT;${eh}
void main(){vec3 v=normalize(d);float s=max(dot(v,vec3(${Ui.x},${Ui.y},${Ui.z})),0.),h=max(v.y,0.);vec3 c=mix(${s(n.s0)},${s(n.s1)},smoothstep(0.,.6,h));c=mix(c,${s(n.s2)},pow(s,3.)*.66);vec2 q=v.xz/(h+.22);float n=texture2D(uN,q*.13+uT*.0012).a*.6+texture2D(uN,q*.31-uT*.002).r*.4;float k=smoothstep(.5,.78,n)*smoothstep(.02,.25,h);c=mix(c,mix(${s(n.m0)},${s(n.m1)},pow(s,2.)),k*.7);c+=vec3(3.,1.7,.8)*pow(s,60.)*.35+vec3(7.,4.6,2.6)*smoothstep(.9988,.9996,s);c=mix(kiriIro(v),c,smoothstep(-.02,.22,v.y));gl_FragColor=vec4(c,1.);}`})),g=new oo(l),p=new Ps;p.add(f),d.environment=g.fromScene(p,.03,.1,300).texture,d.environmentIntensity=n.env,n.sky&&f.scale.setScalar(n.sky/200),d.add(f);let _=new zs(new $t(...n.sc),n.si);_.castShadow=!0;let y=a?1536:2560;_.shadow.mapSize.set(y,y),Object.assign(_.shadow.camera,c?{left:-n.kage,right:n.kage,top:n.kage,bottom:-n.kage,near:1,far:260}:{left:-19,right:19,top:20,bottom:-19,near:1,far:95}),_.shadow.bias=-6e-4,_.shadow.normalBias=c?.09:.035,_.shadow.radius=2.4,d.add(_,_.target),d.add(new or(new $t(...n.h0),new $t(...n.h1),n.hi));let w=Xi[i].tsukuru(d,a),v=w.A,E=w.TO??[],M=-78,x=$e(128,128,(G,it)=>{let rt=G.createRadialGradient(64,64,0,64,64,64);rt.addColorStop(0,"rgba(255,255,255,1)"),rt.addColorStop(.35,"rgba(255,255,255,.45)"),rt.addColorStop(1,"rgba(255,255,255,0)"),G.fillStyle=rt,G.fillRect(0,0,it,it)}),S=[];for(let G=0;G<(a?16:26);G++){let it=new gi(new ci({map:x,color:new $t(...n.moya),transparent:!0,opacity:A(.07,.16)*n.mo,depthWrite:!1,fog:!1,blending:ri}));it.scale.set(A(9,17),A(2.2,4.4),1),it.position.set(A(-11,11),A(.4,1.7),-6-G*(a?4.4:2.8)),it.userData=[it.position.x,A(.03,.09),be()*6],d.add(it),S.push(it)}let R=[];{let G="varying vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}";for(let it=0;it<(w.suji?a?14:22:0);it++){let rt=A(.5,1.9),ct=17,Ct=new Ve(rt,ct),Qt=new Wt(Ct,new on({transparent:!0,depthWrite:!1,blending:ri,side:ye,uniforms:{uT:Ge.t,s:{value:be()*20},k:{value:A(.1,.24)}},vertexShader:G,fragmentShader:"varying vec2 u;uniform float uT,s,k;const vec3 SI="+s(n.suji)+";void main(){float e=sin(u.x*3.1416);float q=.65+.35*sin(u.x*19.+s+uT*.3)*sin(u.x*7.-uT*.2+s);gl_FragColor=vec4(SI*e*e*q*k*smoothstep(0.,.35,u.y)*smoothstep(1.,.55,u.y)*(.8+.2*sin(uT*.5+s)),1.);}"})),zt=A(-5,3.5),Te=6-it*(a?4.9:3.1)+A(-1,1);Qt.position.set(zt,-.4,Te).addScaledVector(Ui,ct*.46),Qt.userData=1,d.add(Qt),R.push(Qt)}}let C=a?170:300,P=new Float32Array(C*3),z=new Float32Array(C);for(let G=0;G<C;G++)P.set([A(-9,9),A(.2,5),A(12,M-6)],G*3),z[G]=be()*30;let k=new Re;k.setAttribute("position",new gn(P,3)),k.setAttribute("s",new gn(z,1));let q=new Fs(k,new on({transparent:!0,depthWrite:!1,blending:ri,uniforms:{uT:Ge.t,px:{value:1}},vertexShader:"attribute float s;uniform float uT,px;varying float a;void main(){vec3 p=position+vec3(sin(uT*.35+s),sin(uT*.5+s*2.)*.5,cos(uT*.3+s*1.7))*.7;vec4 q=modelViewMatrix*vec4(p,1.);a=max(0.,.45+.55*sin(uT*1.3+s*4.))*smoothstep(60.,8.,-q.z);gl_PointSize=px*(mod(s,1.)<.2?34.:15.)/max(1.,-q.z);gl_Position=projectionMatrix*q;}",fragmentShader:"varying float a;void main(){float d=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(vec3(2.6,1.7,.7)*pow(max(0.,1.-d),2.)*a,1.);}"}));if(q.frustumCulled=!1,!c)d.add(q);else for(let G of S)d.remove(G);let J=(G,it,rt)=>{let ct=new Float32Array(G*3),Ct=new Float32Array(G),Qt=new Float32Array(G),zt=new Re;zt.setAttribute("position",new gn(ct,3)),zt.setAttribute("a",new gn(Ct,1)),zt.setAttribute("z",new gn(Qt,1));let Te=new Fs(zt,new on({transparent:!0,depthWrite:!1,blending:rt.add?ri:Ws,uniforms:{c:{value:rt.c},px:q.material.uniforms.px,t:{value:it}},vertexShader:"attribute float a,z;uniform float px;varying float v;void main(){v=a;vec4 q=modelViewMatrix*vec4(position,1.);gl_PointSize=px*z*100./max(.6,-q.z);gl_Position=projectionMatrix*q;}",fragmentShader:"varying float v;uniform vec3 c;uniform sampler2D t;void main(){gl_FragColor=vec4(c,texture2D(t,gl_PointCoord).a*v);}"}));Te.frustumCulled=!1,d.add(Te);let Xe=[],re=0;return{de(vt,Ht,St,fe,ge,Oe,Pe,Ne){let se=re++%G;Xe[se]={x:vt,y:Ht,z:St,vx:fe,vy:ge,vz:Oe,s:Pe,l:Ne,t:0}},step(vt){for(let Ht=0;Ht<G;Ht++){let St=Xe[Ht];if(!St){Ct[Ht]=0;continue}if(St.t+=vt,St.t>St.l){Xe[Ht]=null,Ct[Ht]=0;continue}St.vy+=(rt.g||0)*vt;let fe=Math.exp(-vt*(rt.d||0));St.vx*=fe,St.vy*=fe,St.vz*=fe,St.x+=St.vx*vt,St.y+=St.vy*vt,St.z+=St.vz*vt,ct.set([St.x,St.y,St.z],Ht*3);let ge=St.t/St.l;Ct[Ht]=(rt.al||1)*Math.sin(Math.min(1,ge*4)*1.57)*(1-ge),Qt[Ht]=St.s*(1+ge*(rt.gr||0))}for(let Ht of["position","a","z"])zt.attributes[Ht].needsUpdate=!0}}},ht=J(48,x,{c:new $t(.42,.34,.3),al:.34,g:.1,d:2.6,gr:2.2}),Q=J(160,x,{c:new $t(3.4,1.7,.5),add:1,g:.25,d:.5}),ot=a?90:170,W=new Ve(...n.hg??[.012,.17]),O=new Je(W,new Kt({color:n.ha,side:ye,roughness:.8,emissive:2759176}),ot),B=[];for(let G=0;G<ot;G++)B.push([A(-7,7),A(0,8),A(-14,10),be()*6,A(.35,.75)]);O.frustumCulled=!1,c||d.add(O);let H=[];{let G=new yn;G.moveTo(0,0),G.bezierCurveTo(.02,.1,.14,.15,.15,.06),G.bezierCurveTo(.15,0,.08,-.01,.05,-.01),G.bezierCurveTo(.12,-.03,.11,-.12,.06,-.1),G.bezierCurveTo(.02,-.09,0,-.04,0,0);let it=new Ci(G,6).rotateX(-Math.PI/2);for(let rt=0;rt<(w.cho??0);rt++){let ct=new Ue,Ct=new Kt({color:rt%3?16184292:16045940,side:ye,roughness:.7,emissive:rt%3?4868696:4864528}),Qt=new Wt(it,Ct),zt=new Wt(it,Ct);zt.scale.x=-1,ct.add(Qt,zt),d.add(ct),H.push({o:ct,l:Qt,r:zt,x:(rt%2?-1:1)*A(2.4,4.2),z:4-rt*8+A(-2,2),s:be()*9})}}let nt=new Se,V=new je,ft=new xn,wt=new I,bt=new I(1,1,1);function Dt(G,it){for(let rt=0;rt<ot;rt++){let ct=B[rt];ct[1]-=ct[4]*G,ct[0]+=Math.sin(it*.9+ct[3])*G*.5+G*.12,ct[1]<.03&&(ct[1]=A(6,9),ct[0]=A(-7,7),ct[2]=A(-14,10));let Ct=((ct[2]+it*0-U.z)%24+36)%24-16+U.z;nt.compose(wt.set(ct[0],ct[1],Ct),V.setFromEuler(ft.set(it*1.7+ct[3],it*2.3*ct[4]+ct[3],ct[3])),bt),O.setMatrixAt(rt,nt)}O.instanceMatrix.needsUpdate=!0;for(let rt of H){let ct=it*.45+rt.s;rt.o.position.set(rt.x+Math.sin(ct)*1.1+Math.sin(ct*2.3)*.4,.75+Math.sin(ct*1.7)*.28+Math.sin(it*9+rt.s)*.03,rt.z+Math.cos(ct*.8)*1.5),rt.o.rotation.y=Math.atan2(Math.cos(ct)*1.1+Math.cos(ct*2.3)*.92,-Math.sin(ct*.8)*1.2)+Math.PI;let Ct=Math.sin(it*15+rt.s)*.95+.25;rt.l.rotation.z=Ct,rt.r.rotation.z=-Ct}ht.step(G),Q.step(G),E.forEach((rt,ct)=>{let Ct=Math.hypot(U.x-rt[0],U.z-rt[1]);if(!rt.on&&Ct<(ct<2?15:9)&&!Pt){rt.on=1e-4;for(let Qt=0;Qt<34;Qt++)Q.de(rt[0]+A(-.2,.2),rt.y+A(-.1,.2),rt[1]+A(-.2,.2),A(-.7,.7),A(.2,1.5),A(-.7,.7),A(.03,.09),A(1.2,3))}if(rt.on){rt.on=Math.min(1,rt.on+G*.9);let Qt=rt.on,zt=Qt*Qt*(3-2*Qt)+Math.sin(Qt*3.14)*.7;rt.hi.color.setRGB(.12+2.2*zt,.07+1.02*zt,.04+.33*zt),rt.k=zt,be()<G*1.1&&Q.de(rt[0]+A(-.15,.15),rt.y+.1,rt[1]+A(-.15,.15),A(-.12,.12),A(.2,.5),A(-.12,.12),A(.02,.045),A(1.5,3))}})}let Vt=0,Pt=0,te=0,ue=1,_e=new Ue,xt=new Ue;_e.add(xt),d.add(_e);{let G=new En(1,72,56),it=G.attributes.position,rt=G.attributes.uv;for(let zt=0;zt<it.count;zt++){let Te=it.getX(zt),Xe=it.getY(zt),re=it.getZ(zt),vt=(Xe+1)/2,Ht=1-.17*Math.pow(vt,2.2)-.05*Math.pow(1-vt,3),St=Te*.385*Ht,fe=Xe*.54,ge=re*.33*Ht,Oe=Math.hypot(Te+.6,Xe-.8),Pe=.12*Math.exp(-Oe*Oe/.05);St+=Pe*.75,fe-=Pe*.95,it.setXYZ(zt,St,fe,ge),rt.setXY(zt,re>.05?.5+St/.9:.01,.5+fe/1.2)}G.computeVertexNormals();let ct=$e(1024,1024,(zt,Te)=>{let Xe=zt.createLinearGradient(0,0,0,Te);Xe.addColorStop(0,"#fffdf6"),Xe.addColorStop(1,"#f3ead6"),zt.fillStyle=Xe,zt.fillRect(0,0,Te,Te);let re=Ht=>Te*(.5+Ht/.9),vt=Ht=>Te*(.5-Ht/1.2);zt.lineCap="round",zt.strokeStyle="#33241c",zt.lineWidth=19;for(let Ht of[-1,1]){zt.beginPath(),zt.ellipse(re(Ht*.135),vt(.045),Te*.052,Te*.05,0,Math.PI*1.08,Math.PI*1.92),zt.stroke();let St=zt.createRadialGradient(re(Ht*.225),vt(-.06),2,re(Ht*.225),vt(-.06),58);St.addColorStop(0,"rgba(255,120,130,.75)"),St.addColorStop(1,"rgba(255,120,130,0)"),zt.fillStyle=St,zt.fillRect(0,0,Te,Te)}zt.fillStyle="#8e2a2a",zt.beginPath(),zt.moveTo(re(-.075),vt(-.055)),zt.quadraticCurveTo(re(0),vt(-.07),re(.075),vt(-.055)),zt.bezierCurveTo(re(.07),vt(-.185),re(-.07),vt(-.185),re(-.075),vt(-.055)),zt.fill(),zt.fillStyle="#f0838a",zt.beginPath(),zt.ellipse(re(0),vt(-.135),Te*.038,Te*.018,0,0,7),zt.fill()}),Ct=new ir({map:ct,color:12894396,roughness:.34,clearcoat:.55,clearcoatRoughness:.3,sheen:.6,sheenColor:new $t(1,.86,.7),sheenRoughness:.5,emissive:new $t(.085,.066,.066)});Ct.onBeforeCompile=zt=>{zt.fragmentShader=zt.fragmentShader.replace("#include <opaque_fragment>",`{float f=pow(1.-max(dot(normal,normalize(vViewPosition)),0.),2.6);outgoingLight+=vec3(1.,.72,.5)*f*.30;}
#include <opaque_fragment>`)};let Qt=new Wt(G,Ct);Qt.position.y=.54,Qt.castShadow=!0,Qt.receiveShadow=!0,xt.add(Qt)}let Nt=new Wt(new Ve(1.25,1).rotateX(-Math.PI/2),new cn({map:x,color:0,alphaMap:x,transparent:!0,opacity:.75,depthWrite:!1,fog:!1}));Nt.position.y=.012,_e.add(Nt);let Ft=new Cn(4,4,{type:Fn,samples:a?2:4}),ae=new th(l,Ft);ae.addPass(new Ma(d,m));let Ot=Ep(l,d,d.environment,w.card,o5),Ee=new Ma(Ot.S2,m);Ee.clear=!1,Ee.clearDepth=!0,Ee.enabled=!1,ae.addPass(Ee);let we=new fo(new At(4,4),.3,.7,1.25);ae.addPass(we);let Z=new uo({uniforms:{tDiffuse:{value:null},sp:{value:new I},uT:Ge.t,as:{value:1},fade:{value:0}},vertexShader:"varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 u;uniform sampler2D tDiffuse;uniform vec3 sp;uniform float uT,as,fade;
float hs(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
void main(){vec3 c=texture2D(tDiffuse,u).rgb;if(sp.z>0.){vec2 d=(sp.xy-u)/${a?"14":"22"}.;vec2 q=u+d*hs(gl_FragCoord.xy+fract(uT));float w=1.;vec3 g=vec3(0.);for(int i=0;i<${a?"14":"22"};i++){vec3 s=texture2D(tDiffuse,clamp(q,0.,1.)).rgb;float l=dot(s,vec3(.3,.5,.2));g+=min(s,vec3(3.))*smoothstep(.9,2.6,l)*w;w*=.94;q+=d;}c+=.42*(1.-exp(-g*vec3(1.,.70,.46)*.045))*sp.z;}
c*=${(n.ex??1.12).toFixed(3)};c=mix(c,c*vec3(${c?"1.02,.99,.98":".90,.96,1.12"}),smoothstep(.35,0.,dot(c,vec3(.33))));c=aces(c);float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.14);c=pow(max(c,0.),vec3(1./2.2));vec2 e=(u-.5)*vec2(min(as,1.),min(1./as,1.));c*=1.-dot(e,e)*.95;c+=(hs(gl_FragCoord.xy+fract(uT)*9.)-.5)*.012;gl_FragColor=vec4(c*fade,1.);}`});ae.addPass(Z);function qt(){let G=innerWidth,it=innerHeight;m.aspect=G/it,m.fov=G<it?62:50,m.updateProjectionMatrix(),l.setPixelRatio(h),l.setSize(G,it),ae.setPixelRatio(h),ae.setSize(G,it),we.setSize(G*h/2,it*h/2),Z.uniforms.as.value=G/it,q.material.uniforms.px.value=h*(it/700)*2.2}addEventListener("resize",qt,e),qt();let ee=Xi[i].hajimari?.(r)??[0,11],U=new I(+(r.get("x")??ee[0]),0,+(r.get("z")??ee[1])),Ut=new At,Gt=Math.PI,Jt=+(r.get("y")??ee[2]??0),gt=.17,Lt=Jt,It={},kt={id:null,x:0,y:0,dx:0,dy:0},D={id:null},b=!1;addEventListener("keydown",G=>{It[G.code]=1,b=!0,(G.code.startsWith("Arrow")||G.code==="Space")&&G.preventDefault()},e),addEventListener("keyup",G=>{It[G.code]=0},e),addEventListener("blur",()=>{for(let G in It)It[G]=0},e);let $=l.domElement,mt=document.getElementById("wa"),Y=document.getElementById("ko");$.addEventListener("pointerdown",G=>{if(b=!0,document.body.classList.remove("er"),Ot.now){Ot.tojiru();return}try{$.setPointerCapture(G.pointerId)}catch{}kt.id===null&&G.pointerType!=="mouse"&&G.clientX<innerWidth*.6?(Object.assign(kt,{id:G.pointerId,x:G.clientX,y:G.clientY,dx:0,dy:0}),mt.style.left=G.clientX+"px",mt.style.top=G.clientY+"px"):D.id===null&&Object.assign(D,{id:G.pointerId,x:G.clientX,y:G.clientY})}),$.addEventListener("pointermove",G=>{if(G.pointerId===kt.id){let it=(G.clientX-kt.x)/52,rt=(G.clientY-kt.y)/52,ct=Math.hypot(it,rt);ct>1&&(it/=ct,rt/=ct),kt.dx=it,kt.dy=rt,Y.style.transform=`translate(${it*30}px,${rt*30}px)`}else G.pointerId===D.id&&(Jt-=(G.clientX-D.x)*.0052,gt=Math.max(-.06,Math.min(.75,gt+(G.clientY-D.y)*.003)),D.x=G.clientX,D.y=G.clientY)});let _t=G=>{G.pointerId===kt.id&&(kt.id=null,kt.dx=kt.dy=0,Y.style.transform="",mt.style.left=mt.style.top=""),G.pointerId===D.id&&(D.id=null)};$.addEventListener("pointerup",_t),$.addEventListener("pointercancel",_t),$.addEventListener("contextmenu",G=>G.preventDefault());let Et=document.getElementById("su");function lt(){let G=Ot.list.filter(it=>it.got).length;Et.textContent="\u30AB\u30FC\u30C9 "+G+" / "+Ot.list.length,Et.hidden=!G}lt();let dt=0;Et.addEventListener("click",()=>{let G=Ot.list.filter(it=>it.got);G.length&&!Ot.now&&Ot.open(G[dt++%G.length],m,!1)},e);let Xt=r.has("demo"),he=0,X=0,yt=0,Tt=0,Bt=0,ie=0,ne=new I,F=new I,N=new I,j=0,K=G=>4.6+Math.min(1,Math.max(0,(G-1.2)/1.6))*5.4+Math.min(1,Math.max(0,(G-4)/3))*14;function et(G,it){Pt&&(b=b&&1);let rt=kt.dx+(It.ArrowRight||It.KeyD?1:0)-(It.ArrowLeft||It.KeyA?1:0),ct=kt.dy+(It.ArrowDown||It.KeyS?1:0)-(It.ArrowUp||It.KeyW?1:0);Ot.now?rt=ct=0:Xt&&(ct=U.z>w.owari?-.8:0);let Ct=Math.hypot(rt,ct);Ct>1&&(rt/=Ct,ct/=Ct,Ct=1);let Qt=Math.cos(Jt),zt=Math.sin(Jt),Te=rt*Qt+ct*zt,Xe=-rt*zt+ct*Qt,re=c?K(Ct>.5?j+=G:j=0):4.6;Ut.x+=(Te*re-Ut.x)*Math.min(1,G*9),Ut.y+=(Xe*re-Ut.y)*Math.min(1,G*9),U.x+=Ut.x*G,U.z+=Ut.y*G;for(let[se,Ie,T]of v){let L=U.x-se,at=U.z-Ie,tt=Math.hypot(L,at),st=T+.36;tt<st&&tt>1e-4&&(U.x=se+L/tt*st,U.z=Ie+at/tt*st)}w.seigen(U);let vt=Ut.length();if(vt>.25){let se=Math.atan2(Ut.x,Ut.y)-Gt;se=Math.atan2(Math.sin(se),Math.cos(se)),Gt+=se*Math.min(1,G*10),!D.id&&Math.abs(rt)>.1&&ct<.5&&(Jt-=rt*G*.75)}he+=G*(vt>.25?10.5:2.2);let Ht=vt>.25?Math.abs(Math.sin(he))*.17*Math.min(1,vt/3):0,St=vt>.25?1+.07*Math.sin(he*2-1.2)*Math.min(1,vt/3):1+.018*Math.sin(he);{let se=w.ashi(U.x,U.z);u=c&&!it?Math.max(se-.04,u+(se-u)*Math.min(1,G*16)):se}if(_e.position.set(U.x,u,U.z),_e.rotation.y=Gt,xt.position.y=Ht,xt.scale.set(1/Math.sqrt(St),St,1/Math.sqrt(St)),xt.rotation.set(vt*.028,0,Math.sin(he)*.07*Math.min(1,vt/3)),Vt){Vt+=G/1.1;let se=Vt;if(se>1)Vt=0;else{xt.position.y+=Math.sin(se*Math.PI)*.75,xt.rotation.y=se*se*(3-2*se)*6.283;let Ie=1+.16*Math.sin(se*12.6)*(1-se);xt.scale.set(1/Math.sqrt(Ie),Ie,1/Math.sqrt(Ie))}}Nt.material.opacity=.75-Ht*1.6;let fe=Jt-Lt;if(Lt+=fe*(it?1:Math.min(1,G*7)),vt>.6&&Math.floor(he/Math.PI)!==Math.floor((he-G*10.5)/Math.PI))for(let se=0;se<4;se++)ht.de(U.x+A(-.2,.2),u+.12,U.z+A(-.2,.2),A(-.7,.7)-Ut.x*.1,A(.1,.5),A(-.7,.7)-Ut.y*.1,A(.1,.2),A(.4,.8));let ge=w.mae?w.mae(U):!1;if(ge||(ue=1),ge&&vt<.3&&ue&&!te&&(te=.001,ue=0),te){te+=G/3.2;let se=Math.PI-Gt;se=Math.atan2(Math.sin(se),Math.cos(se)),Gt+=se*Math.min(1,G*6);let Ie=T=>T<0||T>1?0:Math.pow(Math.sin(T*Math.PI),.7);if(xt.rotation.x=.62*(Ie((te-.08)/.36)+Ie((te-.52)/.4)),te>1||vt>.6)te=0;else if(te>.9&&!et.k){et.k=1;for(let T=0;T<60;T++)Q.de(U.x+A(-1.6,1.6),A(.1,.6),U.z+A(-1.6,1.2),A(-.15,.15),A(.5,1.7),A(-.15,.15),A(.03,.08),A(2,4.5))}}else et.k=0;let Oe=innerWidth<innerHeight?4.5:4.1;if(N.set(U.x+Math.sin(Lt)*Math.cos(gt)*Oe,_e.position.y-.05+Math.max(.35,.95+Math.sin(gt)*Oe),U.z+Math.cos(Lt)*Math.cos(gt)*Oe),F.lerp(N,it?1:1-Math.exp(-G*9)),N.set(U.x-Math.sin(Lt)*1.2,_e.position.y+1.07,U.z-Math.cos(Lt)*1.2),ne.lerp(N,it?1:1-Math.exp(-G*11)),m.position.copy(F),w.cam&&w.cam(m.position,ne),m.lookAt(ne),Pt){Pt+=G/7.5;let se=Pt,Ie=T=>(T=Math.max(0,Math.min(1,T)),T*T*T*(T*(T*6-15)+10));if(b||se>=1)b&&F.copy(m.position),Pt=0,document.body.classList.remove("hj");else{let T=Ie((se-.42)/.58),L=Ie(se/.46),at=Math.PI*(1-T)*.86,tt=1.9+(Oe-1.9)*T+(1-L)*7,st=(1-L)*4.6+.62+(N.y*0+.95+Math.sin(gt)*Oe-.62)*T;m.position.set(U.x+Math.sin(at)*tt+(1-L)*1.2,st,U.z+Math.cos(at)*tt),wt.set(U.x-(1-T)*0,.62+.5*T+(1-L)*1.6,U.z-1.2*T),m.lookAt(wt),F.copy(m.position),ne.copy(wt)}}if(w.haba){let se=w.haba(m.position.z);if(se){let Ie=Math.max(se[0],Math.min(se[1],m.position.x));Ie!==m.position.x&&(m.position.x=Ie,m.lookAt(ne))}}let Pe=Math.round(U.x*.5/1)*1,Ne=Math.round((U.z-9)/1)*1;if(c){let se=n.kage,Ie=2*se/y*8,T=Math.round((U.x-Math.sin(Lt)*se*.55)/Ie)*Ie,L=Math.round((U.z-Math.cos(Lt)*se*.55)/Ie)*Ie,at=Math.round(u);_.target.position.set(T,at,L),_.position.set(T,at,L).addScaledVector(Ui,130)}else _.target.position.set(Pe,0,Ne),_.position.set(Pe,0,Ne).addScaledVector(Ui,46)}let pt=new I;function Mt(G){Ge.t.value+=G;let it=Ge.t.value;Dt(G,it),w.ugoku?.(G,it,U),m.updateMatrixWorld();{let ct=Ot.now;if(Ot.step(G,it,U,m,Pt>0),Ot.now&&!ct){Vt=.001;for(let Ct=0;Ct<50;Ct++)Q.de(U.x+A(-.5,.5),A(.4,1.4),U.z+A(-.5,.5),A(-1.4,1.4),A(.3,2.4),A(-1.4,1.4),A(.03,.1),A(1,2.6))}!Ot.now&&ct&&lt(),Ee.enabled=!!Ot.now,document.body.classList.toggle("mi",!!Ot.now)}for(let ct of S)ct.position.x=ct.userData[0]+Math.sin(it*ct.userData[1]+ct.userData[2])*3;(w.akari??[]).forEach((ct,Ct)=>ct.l.intensity=ct.b*(ct.to?ct.to.k||0:1)*(1+.09*Math.sin(it*7+Ct*2)+.05*Math.sin(it*17+Ct))),f.position.copy(m.position);for(let ct of R){let Ct=Ui,Qt=pt.copy(m.position).sub(ct.position);Qt.addScaledVector(Ct,-Qt.dot(Ct)).normalize();let zt=N.crossVectors(Ct,Qt);ct.matrixAutoUpdate=!1,ct.matrix.makeBasis(zt,Ct,Qt).setPosition(ct.position),ct.matrixWorldNeedsUpdate=!0}m.updateMatrixWorld(),m.getWorldDirection(pt);let rt=Math.max(0,pt.dot(Ui));pt.copy(m.position).addScaledVector(Ui,100).project(m),Z.uniforms.sp.value.set(pt.x*.5+.5,pt.y*.5+.5,Math.min(1,Math.max(0,rt*2.2-.6))),ae.render(G)}if(w.michiHe&&!r.has("fix")){let G=w.michiHe(U.x,U.z);G&&(U.x=G[0],U.z=G[1],Jt=Lt=G[2])}w.hajime?.(U),!c&&!r.has("z")&&!r.has("fix")&&(Pt=1e-4,document.body.classList.add("hj")),et(0,!0);let Rt=0;l.setAnimationLoop(G=>{let it=Math.min(.05,Rt?(G-Rt)/1e3:.016),rt=G-Rt;if(Rt=G,et(it),Z.uniforms.fade.value=Math.min(1,Z.uniforms.fade.value+it*1.4),Mt(it),Tt++,Bt+=rt,Bt>1500&&Tt>3){let ct=Tt*1e3/Bt;window.__fps=ct,Tt=Bt=0,ct<40&&h>.8&&Ge.t.value>3&&!r.has("fix")?++ie>1&&(h=Math.max(.8,h*.86),ie=0,qt()):ie=0}window.__ok||(window.__ok=1,document.getElementById("yo").hidden=!0)}),window.__m={K:Ot,cardAt(G,it){let rt=Ot.list[G];Ot.open(rt,m,!1);for(let ct=0;ct<it*20;ct++)Ot.step(.05,1,U,m,!0)},ji(G){Pt=G,b=!1},go(G,it){It[G]=it},tobu(G,it){let rt=w.michiHe(G,it);rt&&this.set(rt[0],rt[1],rt[2],.2)},cam:m,R:l,pos:U,S:d,P:w,id:i,get pr(){return h},set(G,it,rt,ct){U.set(G,0,it),Jt=Lt=rt??0,gt=ct??gt,Ut.set(0,0),w.hajime?.(U),et(0,!0)}},mh=()=>{l.setAnimationLoop(null),t.abort(),ae.dispose(),l.dispose(),l.forceContextLoss(),l.domElement.remove();for(let G of["hj","mi"])document.body.classList.remove(G)}}var c5=document.getElementById("li"),gf=document.getElementById("yo"),_f=i=>{document.body.classList.remove("er"),gf.hidden=!1,setTimeout(async()=>{mh&&mh(),mh=null,await Xi[i].junbi?.(),a5(i)},60)};for(let i in Xi){let t=document.createElement("button");t.textContent=Xi[i].na;let e=document.createElement("small");e.textContent=Xi[i].hi,t.append(e),t.id="b-"+i,t.addEventListener("click",()=>_f(i)),c5.append(t)}document.getElementById("ho").addEventListener("click",()=>document.body.classList.toggle("er"));window.__iku=_f;var Tp=new URLSearchParams(location.search).get("ba")||location.hash.slice(1);_f(Xi[Tp]?Tp:"machi");var Va=document.getElementById("tz"),xr=Va.querySelector("canvas"),Dp=document.getElementById("mb"),gh=new Image;gh.src=uh;var Ap=()=>{let i=df();if(!i)return;let t=Math.min(innerWidth-24,(innerHeight-120)*i.h.nx/i.h.ny),e=t*i.h.ny/i.h.nx,n=Math.min(2,devicePixelRatio||1);xr.width=t*n,xr.height=e*n,xr.style.width=t+"px",xr.style.height=e+"px";let s=xr.getContext("2d");s.scale(n,n),s.drawImage(gh,0,0,t,e);let r=t/i.h.nx,o=(h,d)=>[(h/ve+20.6)*r,(d/ve+16.5)*r];s.fillStyle="#0a1420a8",s.beginPath(),s.rect(0,0,t,e);for(let h of i.h.sak)h.forEach((d,m)=>s[m?"lineTo":"moveTo"](d[0]*r,d[1]*r)),s.closePath();s.fill("evenodd"),s.strokeStyle="#ffe08a",s.lineWidth=1.5,s.beginPath();for(let h of i.h.sak)h.forEach((d,m)=>s[m?"lineTo":"moveTo"](d[0]*r,d[1]*r)),s.closePath();s.stroke(),s.textAlign="center",s.lineJoin="round";let a=(h,d,m,c,u)=>{s.font=c,s.lineWidth=4,s.strokeStyle="#101824d0",d=Math.max(s.measureText(h).width/2+3,Math.min(t-s.measureText(h).width/2-3,d)),s.strokeText(h,d,m),s.fillStyle=u,s.fillText(h,d,m)};for(let[h,d,m]of[["\u897F\u5C3E\u99C5",34.863889,137.057778],["\u7C73\u6D25",34.8917,137.0592],["\u4E00\u8272",34.8128,137.0215],["\u5409\u826F",34.806,137.079],["\u6771\u5E61\u8C46",34.793,137.133]]){let[c,u]=o(...On(d,m));a(h,c,u+18,'600 12px "Hiragino Sans",sans-serif',"#fff")}for(let[,h,d,m]of vp){let[c,u]=o(...On(d,m));s.fillStyle=h==="j"?"#ff7a5c":h==="t"?"#d9b98a":"#9fe0ff",s.beginPath(),s.arc(c,u,2.4,0,7),s.fill()}for(let[h,d,m,c]of pf){let[u,f]=o(...On(m,c));s.fillStyle="#ffb52e",s.strokeStyle="#fff",s.lineWidth=2,s.beginPath(),s.arc(u,f,6,0,7),s.fill(),s.stroke(),a(d,u,f-11,'700 13px "Hiragino Sans",sans-serif',"#ffe9b0")}let l=window.__m;if(l?.id==="machi"){for(let m of l.K.list){if(m.got)continue;let[c,u]=o(m.p.x,m.p.z);s.fillStyle="#fffaf0",s.strokeStyle="#d9a441",s.lineWidth=2,s.beginPath(),s.roundRect(c-4.5,u-6,9,12,2),s.fill(),s.stroke()}let[h,d]=o(l.pos.x,l.pos.z);s.fillStyle="#fff",s.strokeStyle="#e0403a",s.lineWidth=3,s.beginPath(),s.ellipse(h,d,6,8,0,0,7),s.fill(),s.stroke()}},xf=()=>{Va.hidden=!0};Dp.addEventListener("click",()=>{Va.hidden?(Va.hidden=!1,gh.complete?Ap():gh.onload=Ap):xf()});Va.querySelector("button").addEventListener("click",xf);xr.addEventListener("click",i=>{let t=df(),e=xr.getBoundingClientRect(),n=((i.clientX-e.left)/e.width*t.h.nx-20.6)*ve,s=((i.clientY-e.top)/e.height*t.h.ny-16.5)*ve;__m.P.naka(n,s)&&(xf(),gf.hidden=!1,setTimeout(()=>{__m.tobu(n,s),gf.hidden=!0},60))});var mf="";setInterval(()=>{let i=window.__m,t=i?.id==="machi";if(Dp.hidden=!t,document.getElementById("de").hidden=!t,!t)return;let e=i.P.na(i.pos.x,i.pos.z);e[0]&&e[0]!==mf&&(mf=e[0],document.querySelector("#na small").textContent=mf+" \u306E \u8FD1\u304F")},600);
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
