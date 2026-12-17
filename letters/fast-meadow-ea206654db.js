/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */var ph=0,Tl=1,mh=2;var ur=1,gh=2,os=3,ii=0,Pe=1,Tn=2,gi=0,ls=1,wl=2,Al=3,El=4,_h=5;var _i=100,xh=101,vh=102,yh=103,Mh=104,Sh=200,bh=201,Th=202,wh=203,Cl=204,Rl=205,Ah=206,Eh=207,Ch=208,Rh=209,Ih=210,Ph=211,Lh=212,Dh=213,Nh=214,sa=0,ra=1,aa=2,Hi=3,oa=4,la=5,ca=6,ha=7,dr=0,Uh=1,Fh=2,wn=0,Il=1,Pl=2,Ll=3,Dl=4,Nl=5,Ul=6,Fl=7;var Ol=300,xi=301,cs=302,Ga=303,Va=304,Wi=1e3,xn=1001,ua=1002,Re=1003,Oh=1004;var fr=1005;var qe=1006,Ha=1007;var zn=1008;var Ye=1009,Bl=1010,zl=1011,hs=1012,Wa=1013,fn=1014,rn=1015,pn=1016,Xa=1017,qa=1018,vi=1020,kl=35902,Gl=35899,Vl=1021,Hl=1022,mn=1023,On=1026,kn=1027,Ya=1028,Za=1029,si=1030,Ja=1031;var $a=1033,pr=33776,mr=33777,gr=33778,_r=33779,Ka=35840,Qa=35841,ja=35842,to=35843,eo=36196,no=37492,io=37496,so=37488,ro=37489,xr=37490,ao=37491,oo=37808,lo=37809,co=37810,ho=37811,uo=37812,fo=37813,po=37814,mo=37815,go=37816,_o=37817,xo=37818,vo=37819,yo=37820,Mo=37821,So=36492,bo=36494,To=36495,wo=36283,Ao=36284,vr=36285,Eo=36286;var Cs=2300,da=2301,ea=2302,dl=2303,fl=2400,pl=2401,ml=2402;var Bh=3200;var yr=0,zh=1,Gn="",Ce="srgb",Rs="srgb-linear",Is="linear",oe="srgb";var na=7680;var kh=519,Gh=512,Vh=513,Hh=514,Wl=515,Wh=516,Xh=517,Xl=518,ql=519,Yl=35044;var Zl="300 es",nn=2e3,Xi=2001;function Zu(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ju(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qi(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function qh(){let i=qi("canvas");return i.style.display="block",i}var Rc={},Yi=null;function Ps(...i){let t="THREE."+i.shift();Yi?Yi("log",t,...i):console.log(t,...i)}function Yh(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Bt(...i){i=Yh(i);let t="THREE."+i.shift();if(Yi)Yi("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function zt(...i){i=Yh(i);let t="THREE."+i.shift();if(Yi)Yi("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function ws(...i){let t=i.join(" ");t in Rc||(Rc[t]=!0,Bt(...i))}function Zh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Jh={[sa]:sa,[aa]:ca,[oa]:oa,[Hi]:la,[ra]:ra,[ca]:aa,[ha]:ha,[la]:Hi},vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Oe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var zo=Math.PI/180,fa=180/Math.PI;function ri(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Oe[i&255]+Oe[i>>8&255]+Oe[i>>16&255]+Oe[i>>24&255]+"-"+Oe[t&255]+Oe[t>>8&255]+"-"+Oe[t>>16&15|64]+Oe[t>>24&255]+"-"+Oe[e&63|128]+Oe[e>>8&255]+"-"+Oe[e>>16&255]+Oe[e>>24&255]+Oe[n&255]+Oe[n>>8&255]+Oe[n>>16&255]+Oe[n>>24&255]).toLowerCase()}function Xt(i,t,e){return Math.max(t,Math.min(e,i))}function $u(i,t){return(i%t+t)%t}function ko(i,t,e){return(1-e)*i+e*t}function $h(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Co(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kh(i,t){if(t.constructor===Float32Array)return i;let e=Co(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Qh(i,t){if(t.constructor===Float32Array)return i;let e=Co(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var tc=class tc{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};tc.prototype.isVector2=!0;var rt=tc,yn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],S=r[a+3];if(u!==S||l!==d||c!==f||h!==g){let m=l*d+c*f+h*g+u*S;m<0&&(d=-d,f=-f,g=-g,S=-S,m=-m);let p=1-o;if(m<.9995){let y=Math.acos(m),b=Math.sin(y);p=Math.sin(p*y)/b,o=Math.sin(o*y)/b,l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+S*o}else{l=l*p+d*o,c=c*p+f*o,h=h*p+g*o,u=u*p+S*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Bt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Xt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ec=class ec{constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ic.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ic.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Go.copy(this).projectOnVector(t),this.sub(Go)}reflect(t){return this.sub(Go.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Xt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ec.prototype.isVector3=!0;var U=ec,Go=new U,Ic=new yn,nc=class nc{constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],S=s[0],m=s[3],p=s[6],y=s[1],b=s[4],x=s[7],A=s[2],w=s[5],_=s[8];return r[0]=a*S+o*y+l*A,r[3]=a*m+o*b+l*w,r[6]=a*p+o*x+l*_,r[1]=c*S+h*y+u*A,r[4]=c*m+h*b+u*w,r[7]=c*p+h*x+u*_,r[2]=d*S+f*y+g*A,r[5]=d*m+f*b+g*w,r[8]=d*p+f*x+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/g;return t[0]=u*S,t[1]=(s*c-h*n)*S,t[2]=(o*n-s*a)*S,t[3]=d*S,t[4]=(h*e-s*l)*S,t[5]=(s*r-o*e)*S,t[6]=f*S,t[7]=(n*l-c*e)*S,t[8]=(a*e-n*r)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return ws("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vo.makeScale(t,e)),this}rotate(t){return ws("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vo.makeRotation(-t)),this}translate(t,e){return ws("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}};nc.prototype.isMatrix3=!0;var Vt=nc,Vo=new Vt,Pc=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lc=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ku(){let i={enabled:!0,workingColorSpace:Rs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===oe&&(s.r=Fn(s.r),s.g=Fn(s.g),s.b=Fn(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===oe&&(s.r=Vi(s.r),s.g=Vi(s.g),s.b=Vi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gn?Is:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Rs]:{primaries:t,whitePoint:n,transfer:Is,toXYZ:Pc,fromXYZ:Lc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:t,whitePoint:n,transfer:oe,toXYZ:Pc,fromXYZ:Lc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}}),i}var ne=Ku();function Fn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Vi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mi,pa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Mi===void 0&&(Mi=qi("canvas")),Mi.width=t.width,Mi.height=t.height;let s=Mi.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Mi}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=qi("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Fn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Fn(e[n]/255)*255):e[n]=Fn(e[n]);return{data:e,width:t.width,height:t.height}}else return Bt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Qu=0,Zi=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qu++}),this.uuid=ri(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ho(s[a].image)):r.push(Ho(s[a]))}else r=Ho(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ho(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?pa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Bt("Texture: Unable to serialize Texture."),{})}var ju=0,Wo=new U,ze=class i extends vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=xn,s=xn,r=qe,a=zn,o=mn,l=Ye,c=i.DEFAULT_ANISOTROPY,h=Gn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=ri(),this.name="",this.source=new Zi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new rt(0,0),this.repeat=new rt(1,1),this.center=new rt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wo).x}get height(){return this.source.getSize(Wo).y}get depth(){return this.source.getSize(Wo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){Bt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ol)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wi:t.x=t.x-Math.floor(t.x);break;case xn:t.x=t.x<0?0:1;break;case ua:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wi:t.y=t.y-Math.floor(t.y);break;case xn:t.y=t.y<0?0:1;break;case ua:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ze.DEFAULT_IMAGE=null;ze.DEFAULT_MAPPING=Ol;ze.DEFAULT_ANISOTROPY=1;var ic=class ic{constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],S=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+S)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,x=(f+1)/2,A=(p+1)/2,w=(h+d)/4,_=(u+S)/4,T=(g+m)/4;return b>x&&b>A?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=_/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=w/s,r=T/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=_/r,s=T/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-S)*(u-S)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-S)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Xt(this.x,t.x,e.x),this.y=Xt(this.y,t.y,e.y),this.z=Xt(this.z,t.z,e.z),this.w=Xt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Xt(this.x,t,e),this.y=Xt(this.y,t,e),this.z=Xt(this.z,t,e),this.w=Xt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Xt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};ic.prototype.isVector4=!0;var me=ic,ma=class extends vn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new ze({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:qe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zi(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ke=class extends ma{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ls=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ga=class extends ze{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Re,this.minFilter=Re,this.wrapR=xn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ka=class ka{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,S,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,S,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ka().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/Si.setFromMatrixColumn(t,0).length(),r=1/Si.setFromMatrixColumn(t,1).length(),a=1/Si.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,S=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-S*c,e[9]=-o*l,e[2]=S-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,S=c*u;e[0]=d+S*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=S+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,S=c*u;e[0]=d-S*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=S-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,S=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+S,e[1]=l*u,e[5]=S*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,S=o*c;e[0]=l*h,e[4]=S-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-S*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,S=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+S,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=S*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(td,t,ed)}lookAt(t,e,n){let s=this.elements;return Ze.subVectors(t,e),Ze.lengthSq()===0&&(Ze.z=1),Ze.normalize(),Wn.crossVectors(n,Ze),Wn.lengthSq()===0&&(Math.abs(n.z)===1?Ze.x+=1e-4:Ze.z+=1e-4,Ze.normalize(),Wn.crossVectors(n,Ze)),Wn.normalize(),Cr.crossVectors(Ze,Wn),s[0]=Wn.x,s[4]=Cr.x,s[8]=Ze.x,s[1]=Wn.y,s[5]=Cr.y,s[9]=Ze.y,s[2]=Wn.z,s[6]=Cr.z,s[10]=Ze.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],S=n[6],m=n[10],p=n[14],y=n[3],b=n[7],x=n[11],A=n[15],w=s[0],_=s[4],T=s[8],F=s[12],R=s[1],N=s[5],k=s[9],q=s[13],I=s[2],H=s[6],Y=s[10],G=s[14],nt=s[3],W=s[7],j=s[11],et=s[15];return r[0]=a*w+o*R+l*I+c*nt,r[4]=a*_+o*N+l*H+c*W,r[8]=a*T+o*k+l*Y+c*j,r[12]=a*F+o*q+l*G+c*et,r[1]=h*w+u*R+d*I+f*nt,r[5]=h*_+u*N+d*H+f*W,r[9]=h*T+u*k+d*Y+f*j,r[13]=h*F+u*q+d*G+f*et,r[2]=g*w+S*R+m*I+p*nt,r[6]=g*_+S*N+m*H+p*W,r[10]=g*T+S*k+m*Y+p*j,r[14]=g*F+S*q+m*G+p*et,r[3]=y*w+b*R+x*I+A*nt,r[7]=y*_+b*N+x*H+A*W,r[11]=y*T+b*k+x*Y+A*j,r[15]=y*F+b*q+x*G+A*et,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],S=t[7],m=t[11],p=t[15],y=l*f-c*d,b=o*f-c*u,x=o*d-l*u,A=a*f-c*h,w=a*d-l*h,_=a*u-o*h;return e*(S*y-m*b+p*x)-n*(g*y-m*A+p*w)+s*(g*b-S*A+p*_)-r*(g*x-S*w+m*_)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],S=t[13],m=t[14],p=t[15],y=e*o-n*a,b=e*l-s*a,x=e*c-r*a,A=n*l-s*o,w=n*c-r*o,_=s*c-r*l,T=h*S-u*g,F=h*m-d*g,R=h*p-f*g,N=u*m-d*S,k=u*p-f*S,q=d*p-f*m,I=y*q-b*k+x*N+A*R-w*F+_*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let H=1/I;return t[0]=(o*q-l*k+c*N)*H,t[1]=(s*k-n*q-r*N)*H,t[2]=(S*_-m*w+p*A)*H,t[3]=(d*w-u*_-f*A)*H,t[4]=(l*R-a*q-c*F)*H,t[5]=(e*q-s*R+r*F)*H,t[6]=(m*x-g*_-p*b)*H,t[7]=(h*_-d*x+f*b)*H,t[8]=(a*k-o*R+c*T)*H,t[9]=(n*R-e*k-r*T)*H,t[10]=(g*w-S*x+p*y)*H,t[11]=(u*x-h*w-f*y)*H,t[12]=(o*F-a*N-l*T)*H,t[13]=(e*N-n*F+s*T)*H,t[14]=(S*b-g*A-m*y)*H,t[15]=(h*A-u*b+d*y)*H,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,S=a*h,m=a*u,p=o*u,y=l*c,b=l*h,x=l*u,A=n.x,w=n.y,_=n.z;return s[0]=(1-(S+p))*A,s[1]=(f+x)*A,s[2]=(g-b)*A,s[3]=0,s[4]=(f-x)*w,s[5]=(1-(d+p))*w,s[6]=(m+y)*w,s[7]=0,s[8]=(g+b)*_,s[9]=(m-y)*_,s[10]=(1-(d+S))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=Si.set(s[0],s[1],s[2]).length(),o=Si.set(s[4],s[5],s[6]).length(),l=Si.set(s[8],s[9],s[10]).length();r<0&&(a=-a),cn.copy(this);let c=1/a,h=1/o,u=1/l;return cn.elements[0]*=c,cn.elements[1]*=c,cn.elements[2]*=c,cn.elements[4]*=h,cn.elements[5]*=h,cn.elements[6]*=h,cn.elements[8]*=u,cn.elements[9]*=u,cn.elements[10]*=u,e.setFromRotationMatrix(cn),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=nn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,S;if(l)g=r/(a-r),S=a*r/(a-r);else if(o===nn)g=-(a+r)/(a-r),S=-2*a*r/(a-r);else if(o===Xi)g=-a/(a-r),S=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=nn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,S;if(l)g=1/(a-r),S=a/(a-r);else if(o===nn)g=-2/(a-r),S=-(a+r)/(a-r);else if(o===Xi)g=-1/(a-r),S=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=S,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}};ka.prototype.isMatrix4=!0;var le=ka,Si=new U,cn=new le,td=new U(0,0,0),ed=new U(1,1,1),Wn=new U,Cr=new U,Ze=new U,Dc=new le,Nc=new yn,Mn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Xt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Xt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Xt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Xt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Xt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Xt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Bt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Dc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Dc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Nc.setFromEuler(this),this.setFromQuaternion(Nc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Mn.DEFAULT_ORDER="XYZ";var Ji=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nd=0,Uc=new U,bi=new yn,Rn=new le,Rr=new U,ms=new U,id=new U,sd=new yn,Fc=new U(1,0,0),Oc=new U(0,1,0),Bc=new U(0,0,1),zc={type:"added"},rd={type:"removed"},Ti={type:"childadded",child:null},Xo={type:"childremoved",child:null},Se=class i extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nd++}),this.uuid=ri(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new Mn,n=new yn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new Vt}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ji,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.multiply(bi),this}rotateOnWorldAxis(t,e){return bi.setFromAxisAngle(t,e),this.quaternion.premultiply(bi),this}rotateX(t){return this.rotateOnAxis(Fc,t)}rotateY(t){return this.rotateOnAxis(Oc,t)}rotateZ(t){return this.rotateOnAxis(Bc,t)}translateOnAxis(t,e){return Uc.copy(t).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Fc,t)}translateY(t){return this.translateOnAxis(Oc,t)}translateZ(t){return this.translateOnAxis(Bc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rr.copy(t):Rr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(ms,Rr,this.up):Rn.lookAt(Rr,ms,this.up),this.quaternion.setFromRotationMatrix(Rn),s&&(Rn.extractRotation(s.matrixWorld),bi.setFromRotationMatrix(Rn),this.quaternion.premultiply(bi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(zc),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(rd),Xo.child=t,this.dispatchEvent(Xo),Xo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Rn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Rn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(zc),Ti.child=t,this.dispatchEvent(Ti),Ti.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,id),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Se.DEFAULT_UP=new U(0,1,0);Se.DEFAULT_MATRIX_AUTO_UPDATE=!0;Se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Un=class extends Se{constructor(){super(),this.isGroup=!0,this.type="Group"}},ad={type:"move"},$i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let S of t.hand.values()){let m=e.getJointPose(S,n),p=this._getHandJoint(c,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ad)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},jh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},Ir={h:0,s:0,l:0};function qo(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var kt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=$u(t,1),e=Xt(e,0,1),n=Xt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qo(a,r,t+1/3),this.g=qo(a,r,t),this.b=qo(a,r,t-1/3)}return ne.colorSpaceToWorking(this,s),this}setStyle(t,e=Ce){function n(r){r!==void 0&&parseFloat(r)<1&&Bt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Bt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Bt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){let n=jh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):Bt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Fn(t.r),this.g=Fn(t.g),this.b=Fn(t.b),this}copyLinearToSRGB(t){return this.r=Vi(t.r),this.g=Vi(t.g),this.b=Vi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return ne.workingToColorSpace(Be.copy(this),t),Math.round(Xt(Be.r*255,0,255))*65536+Math.round(Xt(Be.g*255,0,255))*256+Math.round(Xt(Be.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.workingToColorSpace(Be.copy(this),e);let n=Be.r,s=Be.g,r=Be.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ne.workingColorSpace){return ne.workingToColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=Ce){ne.workingToColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,s=Be.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Xn),this.setHSL(Xn.h+t,Xn.s+e,Xn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Xn),t.getHSL(Ir);let n=ko(Xn.h,Ir.h,e),s=ko(Xn.s,Ir.s,e),r=ko(Xn.l,Ir.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new kt;kt.NAMES=jh;var Ds=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new kt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ns=class extends Se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Mn,this.environmentIntensity=1,this.environmentRotation=new Mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},hn=new U,In=new U,Yo=new U,Pn=new U,wi=new U,Ai=new U,kc=new U,Zo=new U,Jo=new U,$o=new U,Ko=new me,Qo=new me,jo=new me,Nn=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),hn.subVectors(t,e),s.cross(hn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){hn.subVectors(s,e),In.subVectors(n,e),Yo.subVectors(t,e);let a=hn.dot(hn),o=hn.dot(In),l=hn.dot(Yo),c=In.dot(In),h=In.dot(Yo),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Pn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pn.x),l.addScaledVector(a,Pn.y),l.addScaledVector(o,Pn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ko.setScalar(0),Qo.setScalar(0),jo.setScalar(0),Ko.fromBufferAttribute(t,e),Qo.fromBufferAttribute(t,n),jo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ko,r.x),a.addScaledVector(Qo,r.y),a.addScaledVector(jo,r.z),a}static isFrontFacing(t,e,n,s){return hn.subVectors(n,e),In.subVectors(t,e),hn.cross(In).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return hn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),hn.cross(In).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;wi.subVectors(s,n),Ai.subVectors(r,n),Zo.subVectors(t,n);let l=wi.dot(Zo),c=Ai.dot(Zo);if(l<=0&&c<=0)return e.copy(n);Jo.subVectors(t,s);let h=wi.dot(Jo),u=Ai.dot(Jo);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(n).addScaledVector(wi,a);$o.subVectors(t,r);let f=wi.dot($o),g=Ai.dot($o);if(g>=0&&f<=g)return e.copy(r);let S=f*c-l*g;if(S<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Ai,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return kc.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(kc,o);let p=1/(m+S+d);return a=S*p,o=d*p,e.copy(n).addScaledVector(wi,a).addScaledVector(Ai,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Sn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(un.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(un.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=un.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,un):un.fromBufferAttribute(r,a),un.applyMatrix4(t.matrixWorld),this.expandByPoint(un);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Pr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Pr.copy(n.boundingBox)),Pr.applyMatrix4(t.matrixWorld),this.union(Pr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,un),un.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(gs),Lr.subVectors(this.max,gs),Ei.subVectors(t.a,gs),Ci.subVectors(t.b,gs),Ri.subVectors(t.c,gs),qn.subVectors(Ci,Ei),Yn.subVectors(Ri,Ci),ci.subVectors(Ei,Ri);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-ci.z,ci.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,ci.z,0,-ci.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-ci.y,ci.x,0];return!tl(e,Ei,Ci,Ri,Lr)||(e=[1,0,0,0,1,0,0,0,1],!tl(e,Ei,Ci,Ri,Lr))?!1:(Dr.crossVectors(qn,Yn),e=[Dr.x,Dr.y,Dr.z],tl(e,Ei,Ci,Ri,Lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,un).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(un).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ln[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ln[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ln[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ln[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ln[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ln[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ln[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ln[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ln),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ln=[new U,new U,new U,new U,new U,new U,new U,new U],un=new U,Pr=new Sn,Ei=new U,Ci=new U,Ri=new U,qn=new U,Yn=new U,ci=new U,gs=new U,Lr=new U,Dr=new U,hi=new U;function tl(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){hi.fromArray(i,r);let o=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),l=t.dot(hi),c=e.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Me=new U,Nr=new rt,od=0,Xe=class extends vn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:od++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Yl,this.updateRanges=[],this.gpuType=rn,this.version=0,this._normalizationScale=t!==void 0?Co(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Nr.fromBufferAttribute(this,e),Nr.applyMatrix3(t),this.setXY(e,Nr.x,Nr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qh(t,this.array)}};var Us=class extends Xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Fs=class extends Xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends Xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},ld=new Sn,_s=new U,el=new U,$n=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):ld.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_s.subVectors(t,this.center);let e=_s.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(_s,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(el.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_s.copy(t.center).add(el)),this.expandByPoint(_s.copy(t.center).sub(el))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},cd=0,en=new le,nl=new Se,Ii=new U,Je=new Sn,xs=new Sn,Ee=new U,dn=class i extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=ri(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zu(t)?Fs:Us)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return en.makeRotationFromQuaternion(t),this.applyMatrix4(en),this}rotateX(t){return en.makeRotationX(t),this.applyMatrix4(en),this}rotateY(t){return en.makeRotationY(t),this.applyMatrix4(en),this}rotateZ(t){return en.makeRotationZ(t),this.applyMatrix4(en),this}translate(t,e,n){return en.makeTranslation(t,e,n),this.applyMatrix4(en),this}scale(t,e,n){return en.makeScale(t,e,n),this.applyMatrix4(en),this}lookAt(t){return nl.lookAt(t),nl.updateMatrix(),this.applyMatrix4(nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Bt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Sn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Je.setFromBufferAttribute(r),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Je.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Je.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Je.min),this.boundingBox.expandByPoint(Je.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if(Je.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];xs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Je.min,xs.min),Je.expandByPoint(Ee),Ee.addVectors(Je.max,xs.max),Je.expandByPoint(Ee)):(Je.expandByPoint(xs.min),Je.expandByPoint(xs.max))}Je.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ee.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ee));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ee.fromBufferAttribute(o,c),l&&(Ii.fromBufferAttribute(t,c),Ee.add(Ii)),s=Math.max(s,n.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Xe(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let F=0;F<n.count;F++)o[F]=new U,l[F]=new U;let h=new U,u=new U,d=new U,f=new rt,g=new rt,S=new rt,m=new U,p=new U;function y(F,R,N){c[F]=c[R]=c[N]=1,h.fromBufferAttribute(n,F),u.fromBufferAttribute(n,R),d.fromBufferAttribute(n,N),f.fromBufferAttribute(r,F),g.fromBufferAttribute(r,R),S.fromBufferAttribute(r,N),u.sub(h),d.sub(h),g.sub(f),S.sub(f);let k=1/(g.x*S.y-S.x*g.y);isFinite(k)&&(m.copy(u).multiplyScalar(S.y).addScaledVector(d,-g.y).multiplyScalar(k),p.copy(d).multiplyScalar(g.x).addScaledVector(u,-S.x).multiplyScalar(k),o[F].add(m),o[R].add(m),o[N].add(m),l[F].add(p),l[R].add(p),l[N].add(p))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let F=0,R=b.length;F<R;++F){let N=b[F],k=N.start,q=N.count;for(let I=k,H=k+q;I<H;I+=3)y(t.getX(I+0),t.getX(I+1),t.getX(I+2))}let x=new U,A=new U,w=new U,_=new U;function T(F){w.fromBufferAttribute(s,F),_.copy(w);let R=o[F];x.copy(R),x.sub(w.multiplyScalar(w.dot(R))).normalize(),A.crossVectors(_,R);let k=A.dot(l[F])<0?-1:1;a.setXYZW(F,x.x,x.y,x.z,k)}for(let F=0,R=n.count;F<R;++F)c[F]&&T(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new Xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),S=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,S),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,S),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(S,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let S=0,m=l.length;S<m;S++){o.isInterleavedBufferAttribute?f=l[S]*o.data.stride+o.offset:f=l[S]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Xe(d,h,u)}if(this.index===null)return Bt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},_a=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Yl,this.updateRanges=[],this.version=0,this.uuid=ri()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Gc(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Gc(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ri()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var He=new U,Os=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Co(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){Ps("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Xe(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){Ps("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Kh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qh(t,this.data.array)}},il=new U,hd=new U,ud=new Vt,$e=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=il.subVectors(n,e).cross(hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(il),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ud.getNormalMatrix(t),s=this.coplanarPoint(il).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},dd=0,bn=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=ri(),this.name="",this.type="Material",this.blending=ls,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cl,this.blendDst=Rl,this.blendEquation=_i,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new kt(0,0,0),this.blendAlpha=0,this.depthFunc=Hi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=na,this.stencilZFail=na,this.stencilZPass=na,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){Bt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Bt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new kt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new $e().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new rt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new rt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Ki=class extends bn{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Pi,vs=new U,Li=new U,Di=new U,Ni=new rt,ys=new rt,tu=new le,Ur=new U,Ms=new U,Fr=new U,Vc=new rt,sl=new rt,Hc=new rt,Bs=class extends Se{constructor(t=new Ki){if(super(),this.isSprite=!0,this.type="Sprite",Pi===void 0){Pi=new dn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new _a(e,5);Pi.setIndex([0,1,2,0,2,3]),Pi.setAttribute("position",new Os(n,3,0,!1)),Pi.setAttribute("uv",new Os(n,2,3,!1))}this.geometry=Pi,this.material=t,this.center=new rt(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&zt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Li.setFromMatrixScale(this.matrixWorld),tu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Di.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Li.multiplyScalar(-Di.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;Or(Ur.set(-.5,-.5,0),Di,a,Li,s,r),Or(Ms.set(.5,-.5,0),Di,a,Li,s,r),Or(Fr.set(.5,.5,0),Di,a,Li,s,r),Vc.set(0,0),sl.set(1,0),Hc.set(1,1);let o=t.ray.intersectTriangle(Ur,Ms,Fr,!1,vs);if(o===null&&(Or(Ms.set(-.5,.5,0),Di,a,Li,s,r),sl.set(0,1),o=t.ray.intersectTriangle(Ur,Fr,Ms,!1,vs),o===null))return;let l=t.ray.origin.distanceTo(vs);l<t.near||l>t.far||e.push({distance:l,point:vs.clone(),uv:Nn.getInterpolation(vs,Ur,Ms,Fr,Vc,sl,Hc,new rt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Or(i,t,e,n,s,r){Ni.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ys.x=r*Ni.x-s*Ni.y,ys.y=s*Ni.x+r*Ni.y):ys.copy(Ni),i.copy(t),i.x+=ys.x,i.y+=ys.y,i.applyMatrix4(tu)}var Dn=new U,rl=new U,Br=new U,zr=new U,zs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Dn.copy(this.origin).addScaledVector(this.direction,e),Dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){rl.copy(t).add(e).multiplyScalar(.5),Br.copy(e).sub(t).normalize(),zr.copy(this.origin).sub(rl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Br),o=zr.dot(this.direction),l=-zr.dot(Br),c=zr.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let S=1/h;u*=S,d*=S,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(rl).addScaledVector(Br,d),f}intersectSphere(t,e){if(t.radius<0)return null;Dn.subVectors(t.center,this.origin);let n=Dn.dot(this.direction),s=Dn.dot(Dn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Dn)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,S=e.y-a.y,m=e.z-a.z,p=n.x-a.x,y=n.y-a.y,b=n.z-a.z,x=Math.abs(l),A=Math.abs(c),w=Math.abs(h),_,T,F,R,N,k,q,I,H,Y,G,nt;if(x>=A&&x>=w?(F=l,k=u,H=g,nt=p,l>=0?(_=c,T=h,R=d,N=f,q=S,I=m,Y=y,G=b):(_=h,T=c,R=f,N=d,q=m,I=S,Y=b,G=y)):A>=w?(F=c,k=d,H=S,nt=y,c>=0?(_=h,T=l,R=f,N=u,q=m,I=g,Y=b,G=p):(_=l,T=h,R=u,N=f,q=g,I=m,Y=p,G=b)):(F=h,k=f,H=m,nt=b,h>=0?(_=l,T=c,R=u,N=d,q=g,I=S,Y=p,G=y):(_=c,T=l,R=d,N=u,q=S,I=g,Y=y,G=p)),F===0)return null;let W=_/F,j=T/F,et=1/F,Tt=R-W*k,Ft=N-j*k,Z=q-W*H,xt=I-j*H,wt=Y-W*nt,Dt=G-j*nt,vt=wt*xt-Dt*Z,Nt=Tt*Dt-Ft*wt,fe=Z*Ft-xt*Tt;if(s){if(vt<0||Nt<0||fe<0)return null}else if((vt<0||Nt<0||fe<0)&&(vt>0||Nt>0||fe>0))return null;let Ot=vt+Nt+fe;if(Ot===0)return null;let Jt=et*(vt*k+Nt*H+fe*nt);return(Ot>0?Jt<0:Jt>0)?null:this.at(Jt/Ot,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Kn=class extends bn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=dr,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Wc=new le,ui=new zs,kr=new $n,Xc=new U,Gr=new U,Vr=new U,Hr=new U,al=new U,Wr=new U,qc=new U,Xr=new U,Ie=class extends Se{constructor(t=new dn,e=new Kn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Wr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(al.fromBufferAttribute(u,t),a?Wr.addScaledVector(al,h):Wr.addScaledVector(al.sub(e),h))}e.add(Wr)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),kr.copy(n.boundingSphere),kr.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(kr.containsPoint(ui.origin)===!1&&(ui.intersectSphere(kr,Xc)===null||ui.origin.distanceToSquared(Xc)>(t.far-t.near)**2))&&(Wc.copy(r).invert(),ui.copy(t.ray).applyMatrix4(Wc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=d.length;g<S;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,A=b;x<A;x+=3){let w=o.getX(x),_=o.getX(x+1),T=o.getX(x+2);s=qr(this,p,t,n,c,h,u,w,_,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let m=g,p=S;m<p;m+=3){let y=o.getX(m),b=o.getX(m+1),x=o.getX(m+2);s=qr(this,a,t,n,c,h,u,y,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,S=d.length;g<S;g++){let m=d[g],p=a[m.materialIndex],y=Math.max(m.start,f.start),b=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=y,A=b;x<A;x+=3){let w=x,_=x+1,T=x+2;s=qr(this,p,t,n,c,h,u,w,_,T),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),S=Math.min(l.count,f.start+f.count);for(let m=g,p=S;m<p;m+=3){let y=m,b=m+1,x=m+2;s=qr(this,a,t,n,c,h,u,y,b,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function fd(i,t,e,n,s,r,a,o){let l;if(t.side===Pe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ii,o),l===null)return null;Xr.copy(o),Xr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Xr);return c<e.near||c>e.far?null:{distance:c,point:Xr.clone(),object:i}}function qr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Gr),i.getVertexPosition(l,Vr),i.getVertexPosition(c,Hr);let h=fd(i,t,e,n,Gr,Vr,Hr,qc);if(h){let u=new U;Nn.getBarycoord(qc,Gr,Vr,Hr,u),s&&(h.uv=Nn.getInterpolatedAttribute(s,o,l,c,u,new rt)),r&&(h.uv1=Nn.getInterpolatedAttribute(r,o,l,c,u,new rt)),a&&(h.normal=Nn.getInterpolatedAttribute(a,o,l,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new U,materialIndex:0};Nn.getNormal(Gr,Vr,Hr,d.normal),h.face=d,h.barycoord=u}return h}var ks=class extends ze{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Re,h=Re,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gs=class extends Xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Ui=new le,Yc=new le,Yr=[],Zc=new Sn,pd=new le,Ss=new Ie,bs=new $n,Qi=class extends Ie{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Gs(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,pd)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Sn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ui),Zc.copy(t.boundingBox).applyMatrix4(Ui),this.boundingBox.union(Zc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new $n),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Ui),bs.copy(t.boundingSphere).applyMatrix4(Ui),this.boundingSphere.union(bs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(Ss.geometry=this.geometry,Ss.material=this.material,Ss.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(n),t.ray.intersectsSphere(bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Ui),Yc.multiplyMatrices(n,Ui),Ss.matrixWorld=Yc,Ss.raycast(t,Yr);for(let a=0,o=Yr.length;a<o;a++){let l=Yr[a];l.instanceId=r,l.object=this,e.push(l)}Yr.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Gs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new ks(new Float32Array(s*this.count),s,this.count,Ya,rn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(n,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},di=new $n,md=new rt(.5,.5),Zr=new U,Qn=class{constructor(t=new $e,e=new $e,n=new $e,s=new $e,r=new $e,a=new $e){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=nn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],S=r[9],m=r[10],p=r[11],y=r[12],b=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,p-g,A-y).normalize(),s[1].setComponents(c+a,f+h,p+g,A+y).normalize(),s[2].setComponents(c+o,f+u,p+S,A+b).normalize(),s[3].setComponents(c-o,f-u,p-S,A-b).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,A-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-x).normalize(),e===nn)s[5].setComponents(c+l,f+d,p+m,A+x).normalize();else if(e===Xi)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){di.center.set(0,0,0);let e=md.distanceTo(t.center);return di.radius=.7071067811865476+e,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Zr.x=s.normal.x>0?t.max.x:t.min.x,Zr.y=s.normal.y>0?t.max.y:t.min.y,Zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Jc=new le,xa=class i{constructor(){this.coordinateSystem=nn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Jc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Qn),n[s].setFromProjectionMatrix(Jc,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Qn),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Vs=class extends ze{constructor(t=[],e=xi,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Hs=class extends ze{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Bn=class extends ze{constructor(t,e,n=fn,s,r,a,o=Re,l=Re,c,h=On,u=1){if(h!==On&&h!==kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ws=class extends Bn{constructor(t,e=fn,n=xi,s,r,a=Re,o=Re,l,c=On){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,n,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Xs=class extends ze{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},ji=class i extends dn{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2));function g(S,m,p,y,b,x,A,w,_,T,F){let R=x/_,N=A/T,k=x/2,q=A/2,I=w/2,H=_+1,Y=T+1,G=0,nt=0,W=new U;for(let j=0;j<Y;j++){let et=j*N-q;for(let Tt=0;Tt<H;Tt++){let Ft=Tt*R-k;W[S]=Ft*y,W[m]=et*b,W[p]=I,c.push(W.x,W.y,W.z),W[S]=0,W[m]=0,W[p]=w>0?1:-1,h.push(W.x,W.y,W.z),u.push(Tt/_),u.push(1-j/T),G+=1}}for(let j=0;j<T;j++)for(let et=0;et<_;et++){let Tt=d+et+H*j,Ft=d+et+H*(j+1),Z=d+(et+1)+H*(j+1),xt=d+(et+1)+H*j;l.push(Tt,Ft,xt),l.push(Ft,Z,xt),nt+=6}o.addGroup(f,nt,F),f+=nt,d+=G}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qe=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Bt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new rt:new U);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new U,s=[],r=[],a=[],o=new U,l=new le;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new U)}r[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Xt(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Xt(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ts=class extends Qe{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new rt){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},va=class extends ts{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jl(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var $c=new U,Kc=new U,ol=new Jl,ll=new Jl,cl=new Jl,ya=class extends Qe{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new U){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Kc.subVectors(s[0],s[1]).add(s[0]),c=Kc);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:($c.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=$c),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),S=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);S<1e-4&&(S=1),g<1e-4&&(g=S),m<1e-4&&(m=S),ol.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,S,m),ll.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,S,m),cl.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,S,m)}else this.curveType==="catmullrom"&&(ol.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ll.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),cl.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(ol.calc(l),ll.calc(l),cl.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Qc(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function gd(i,t){let e=1-i;return e*e*t}function _d(i,t){return 2*(1-i)*i*t}function xd(i,t){return i*i*t}function As(i,t,e,n){return gd(i,t)+_d(i,e)+xd(i,n)}function vd(i,t){let e=1-i;return e*e*e*t}function yd(i,t){let e=1-i;return 3*e*e*i*t}function Md(i,t){return 3*(1-i)*i*i*t}function Sd(i,t){return i*i*i*t}function Es(i,t,e,n,s){return vd(i,t)+yd(i,e)+Md(i,n)+Sd(i,s)}var qs=class extends Qe{constructor(t=new rt,e=new rt,n=new rt,s=new rt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,s.x,r.x,a.x,o.x),Es(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ma=class extends Qe{constructor(t=new U,e=new U,n=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(Es(t,s.x,r.x,a.x,o.x),Es(t,s.y,r.y,a.y,o.y),Es(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ys=class extends Qe{constructor(t=new rt,e=new rt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new rt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new rt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Sa=class extends Qe{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Zs=class extends Qe{constructor(t=new rt,e=new rt,n=new rt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new rt){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(As(t,s.x,r.x,a.x),As(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ba=class extends Qe{constructor(t=new U,e=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new U){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(As(t,s.x,r.x,a.x),As(t,s.y,r.y,a.y),As(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Js=class extends Qe{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new rt){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(Qc(o,l.x,c.x,h.x,u.x),Qc(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new rt().fromArray(s))}return this}},gl=Object.freeze({__proto__:null,ArcCurve:va,CatmullRomCurve3:ya,CubicBezierCurve:qs,CubicBezierCurve3:Ma,EllipseCurve:ts,LineCurve:Ys,LineCurve3:Sa,QuadraticBezierCurve:Zs,QuadraticBezierCurve3:ba,SplineCurve:Js}),Ta=class extends Qe{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new gl[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new gl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},fi=class extends Ta{constructor(t){super(),this.type="Path",this.currentPoint=new rt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ys(this.currentPoint.clone(),new rt(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new Zs(this.currentPoint.clone(),new rt(t,e),new rt(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new qs(this.currentPoint.clone(),new rt(t,e),new rt(n,s),new rt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Js(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ts(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$s=class extends fi{constructor(t){super(t),this.uuid=ri(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new fi().fromJSON(s))}return this}};function bd(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=eu(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=Cd(i,t,r,e)),i.length>80*e){o=i[0],l=i[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return Ks(r,a,e,o,l,c,0),a}function eu(i,t,e,n,s){let r;if(s===zd(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=jc(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=jc(a/n|0,i[a],i[a+1],r);return r&&es(r,r.next)&&(js(r),r=r.next),r}function pi(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(es(e,e.next)||_e(e.prev,e,e.next)===0)){if(js(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Ks(i,t,e,n,s,r,a){if(!i)return;!a&&r&&Dd(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?wd(i,n,s,r):Td(i)){t.push(l.i,i.i,c.i),js(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=Ad(pi(i),t),Ks(i,t,e,n,s,r,2)):a===2&&Ed(i,t,e,n,s,r):Ks(pi(i),t,e,n,s,r,1);break}}}function Td(i){let t=i.prev,e=i,n=i.next;if(_e(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Ts(s,o,r,l,a,c,g.x,g.y)&&_e(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function wd(i,t,e,n){let s=i.prev,r=i,a=i.next;if(_e(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),S=Math.max(o,l,c),m=Math.max(h,u,d),p=_l(f,g,t,e,n),y=_l(S,m,t,e,n),b=i.prevZ,x=i.nextZ;for(;b&&b.z>=p&&x&&x.z<=y;){if(b.x>=f&&b.x<=S&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ts(o,h,l,u,c,d,b.x,b.y)&&_e(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=f&&x.x<=S&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ts(o,h,l,u,c,d,x.x,x.y)&&_e(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=p;){if(b.x>=f&&b.x<=S&&b.y>=g&&b.y<=m&&b!==s&&b!==a&&Ts(o,h,l,u,c,d,b.x,b.y)&&_e(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=y;){if(x.x>=f&&x.x<=S&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Ts(o,h,l,u,c,d,x.x,x.y)&&_e(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Ad(i,t){let e=i;do{let n=e.prev,s=e.next.next;!es(n,s)&&iu(n,e,e.next,s)&&Qs(n,s)&&Qs(s,n)&&(t.push(n.i,e.i,s.i),js(e),js(e.next),e=i=s),e=e.next}while(e!==i);return pi(e)}function Ed(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Fd(a,o)){let l=su(a,o);a=pi(a,a.next),l=pi(l,l.next),Ks(a,t,e,n,s,r,0),Ks(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function Cd(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=eu(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(Ud(c))}s.sort(Rd);for(let r=0;r<s.length;r++)e=Id(s[r],e);return e}function Rd(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function Id(i,t){let e=Pd(i,t);if(!e)return t;let n=su(e,i);return pi(n,n.next),pi(e,e.next)}function Pd(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(es(i,e))return e;do{if(es(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&nu(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);Qs(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&Ld(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function Ld(i,t){return _e(i.prev,i,t.prev)<0&&_e(t.next,i,i.next)<0}function Dd(i,t,e,n){let s=i;do s.z===0&&(s.z=_l(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,Nd(s)}function Nd(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function _l(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function Ud(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function nu(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Ts(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&nu(i,t,e,n,s,r,a,o)}function Fd(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!Od(i,t)&&(Qs(i,t)&&Qs(t,i)&&Bd(i,t)&&(_e(i.prev,i,t.prev)||_e(i,t.prev,t))||es(i,t)&&_e(i.prev,i,i.next)>0&&_e(t.prev,t,t.next)>0)}function _e(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function es(i,t){return i.x===t.x&&i.y===t.y}function iu(i,t,e,n){let s=$r(_e(i,t,e)),r=$r(_e(i,t,n)),a=$r(_e(e,n,i)),o=$r(_e(e,n,t));return!!(s!==r&&a!==o||s===0&&Jr(i,e,t)||r===0&&Jr(i,n,t)||a===0&&Jr(e,i,n)||o===0&&Jr(e,t,n))}function Jr(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function $r(i){return i>0?1:i<0?-1:0}function Od(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&iu(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function Qs(i,t){return _e(i.prev,i,i.next)<0?_e(i,t,i.next)>=0&&_e(i,i.prev,t)>=0:_e(i,t,i.prev)<0||_e(i,i.next,t)<0}function Bd(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function su(i,t){let e=xl(i.i,i.x,i.y),n=xl(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function jc(i,t,e,n){let s=xl(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function js(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function xl(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function zd(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var vl=class{static triangulate(t,e,n=2){return bd(t,e,n)}},Jn=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];th(t),eh(n,t);let a=t.length;e.forEach(th);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,eh(n,e[l]);let o=vl.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function th(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function eh(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var tr=class i extends dn{constructor(t=new $s([new rt(.5,.5),new rt(-.5,.5),new rt(-.5,-.5),new rt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new Ne(s,3)),this.setAttribute("uv",new Ne(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:kd,b,x=!1,A,w,_,T;if(p){b=p.getSpacedPoints(h),x=!0,d=!1;let tt=p.isCatmullRomCurve3?p.closed:!1;A=p.computeFrenetFrames(h,tt),w=new U,_=new U,T=new U}d||(m=0,f=0,g=0,S=0);let F=o.extractPoints(c),R=F.shape,N=F.holes;if(!Jn.isClockWise(R)){R=R.reverse();for(let tt=0,ht=N.length;tt<ht;tt++){let ot=N[tt];Jn.isClockWise(ot)&&(N[tt]=ot.reverse())}}function q(tt){let ot=10000000000000001e-36,bt=tt[0];for(let _t=1;_t<=tt.length;_t++){let Wt=_t%tt.length,It=tt[Wt],Qt=It.x-bt.x,jt=It.y-bt.y,re=Qt*Qt+jt*jt,L=Math.max(Math.abs(It.x),Math.abs(It.y),Math.abs(bt.x),Math.abs(bt.y)),ve=ot*L*L;if(re<=ve){tt.splice(Wt,1),_t--;continue}bt=It}}q(R),N.forEach(q);let I=N.length,H=R;for(let tt=0;tt<I;tt++){let ht=N[tt];R=R.concat(ht)}function Y(tt,ht,ot){return ht||zt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(ht,ot)}let G=R.length;function nt(tt,ht,ot){let bt,_t,Wt,It=tt.x-ht.x,Qt=tt.y-ht.y,jt=ot.x-tt.x,re=ot.y-tt.y,L=It*It+Qt*Qt,ve=It*re-Qt*jt;if(Math.abs(ve)>Number.EPSILON){let $t=Math.sqrt(L),he=Math.sqrt(jt*jt+re*re),pt=ht.x-Qt/$t,xe=ht.y+It/$t,Ut=ot.x-re/he,Gt=ot.y+jt/he,E=((Ut-pt)*re-(Gt-xe)*jt)/(It*re-Qt*jt);bt=pt+It*E-tt.x,_t=xe+Qt*E-tt.y;let v=bt*bt+_t*_t;if(v<=2)return new rt(bt,_t);Wt=Math.sqrt(v/2)}else{let $t=!1;It>Number.EPSILON?jt>Number.EPSILON&&($t=!0):It<-Number.EPSILON?jt<-Number.EPSILON&&($t=!0):Math.sign(Qt)===Math.sign(re)&&($t=!0),$t?(bt=-Qt,_t=It,Wt=Math.sqrt(L)):(bt=It,_t=Qt,Wt=Math.sqrt(L/2))}return new rt(bt/Wt,_t/Wt)}let W=[];for(let tt=0,ht=H.length,ot=ht-1,bt=tt+1;tt<ht;tt++,ot++,bt++)ot===ht&&(ot=0),bt===ht&&(bt=0),W[tt]=nt(H[tt],H[ot],H[bt]);let j=[],et,Tt=W.concat();for(let tt=0,ht=I;tt<ht;tt++){let ot=N[tt];et=[];for(let bt=0,_t=ot.length,Wt=_t-1,It=bt+1;bt<_t;bt++,Wt++,It++)Wt===_t&&(Wt=0),It===_t&&(It=0),et[bt]=nt(ot[bt],ot[Wt],ot[It]);j.push(et),Tt=Tt.concat(et)}let Ft;if(m===0)Ft=Jn.triangulateShape(H,N);else{let tt=[],ht=[];for(let ot=0;ot<m;ot++){let bt=ot/m,_t=f*Math.cos(bt*Math.PI/2),Wt=g*Math.sin(bt*Math.PI/2)+S;for(let It=0,Qt=H.length;It<Qt;It++){let jt=Y(H[It],W[It],Wt);Nt(jt.x,jt.y,-_t),bt===0&&tt.push(jt)}for(let It=0,Qt=I;It<Qt;It++){let jt=N[It];et=j[It];let re=[];for(let L=0,ve=jt.length;L<ve;L++){let $t=Y(jt[L],et[L],Wt);Nt($t.x,$t.y,-_t),bt===0&&re.push($t)}bt===0&&ht.push(re)}}Ft=Jn.triangulateShape(tt,ht)}let Z=Ft.length,xt=g+S;for(let tt=0;tt<G;tt++){let ht=d?Y(R[tt],Tt[tt],xt):R[tt];x?(_.copy(A.normals[0]).multiplyScalar(ht.x),w.copy(A.binormals[0]).multiplyScalar(ht.y),T.copy(b[0]).add(_).add(w),Nt(T.x,T.y,T.z)):Nt(ht.x,ht.y,0)}for(let tt=1;tt<=h;tt++)for(let ht=0;ht<G;ht++){let ot=d?Y(R[ht],Tt[ht],xt):R[ht];x?(_.copy(A.normals[tt]).multiplyScalar(ot.x),w.copy(A.binormals[tt]).multiplyScalar(ot.y),T.copy(b[tt]).add(_).add(w),Nt(T.x,T.y,T.z)):Nt(ot.x,ot.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){let ht=tt/m,ot=f*Math.cos(ht*Math.PI/2),bt=g*Math.sin(ht*Math.PI/2)+S;for(let _t=0,Wt=H.length;_t<Wt;_t++){let It=Y(H[_t],W[_t],bt);Nt(It.x,It.y,u+ot)}for(let _t=0,Wt=N.length;_t<Wt;_t++){let It=N[_t];et=j[_t];for(let Qt=0,jt=It.length;Qt<jt;Qt++){let re=Y(It[Qt],et[Qt],bt);x?Nt(re.x,re.y+b[h-1].y,b[h-1].x+ot):Nt(re.x,re.y,u+ot)}}}wt(),Dt();function wt(){let tt=s.length/3;if(d){let ht=0,ot=G*ht;for(let bt=0;bt<Z;bt++){let _t=Ft[bt];fe(_t[2]+ot,_t[1]+ot,_t[0]+ot)}ht=h+m*2,ot=G*ht;for(let bt=0;bt<Z;bt++){let _t=Ft[bt];fe(_t[0]+ot,_t[1]+ot,_t[2]+ot)}}else{for(let ht=0;ht<Z;ht++){let ot=Ft[ht];fe(ot[2],ot[1],ot[0])}for(let ht=0;ht<Z;ht++){let ot=Ft[ht];fe(ot[0]+G*h,ot[1]+G*h,ot[2]+G*h)}}n.addGroup(tt,s.length/3-tt,0)}function Dt(){let tt=s.length/3,ht=0;vt(H,ht),ht+=H.length;for(let ot=0,bt=N.length;ot<bt;ot++){let _t=N[ot];vt(_t,ht),ht+=_t.length}n.addGroup(tt,s.length/3-tt,1)}function vt(tt,ht){let ot=tt.length;for(;--ot>=0;){let bt=ot,_t=ot-1;_t<0&&(_t=tt.length-1);for(let Wt=0,It=h+m*2;Wt<It;Wt++){let Qt=G*Wt,jt=G*(Wt+1),re=ht+bt+Qt,L=ht+_t+Qt,ve=ht+_t+jt,$t=ht+bt+jt;Ot(re,L,ve,$t)}}}function Nt(tt,ht,ot){l.push(tt),l.push(ht),l.push(ot)}function fe(tt,ht,ot){Jt(tt),Jt(ht),Jt(ot);let bt=s.length/3,_t=y.generateTopUV(n,s,bt-3,bt-2,bt-1);Kt(_t[0]),Kt(_t[1]),Kt(_t[2])}function Ot(tt,ht,ot,bt){Jt(tt),Jt(ht),Jt(bt),Jt(ht),Jt(ot),Jt(bt);let _t=s.length/3,Wt=y.generateSideWallUV(n,s,_t-6,_t-3,_t-2,_t-1);Kt(Wt[0]),Kt(Wt[1]),Kt(Wt[3]),Kt(Wt[1]),Kt(Wt[2]),Kt(Wt[3])}function Jt(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function Kt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Gd(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new gl[s.type]().fromJSON(s)),new i(n,t.options)}},kd={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new rt(r,a),new rt(o,l),new rt(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],S=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new rt(a,1-l),new rt(c,1-u),new rt(d,1-g),new rt(S,1-p)]:[new rt(o,1-l),new rt(h,1-u),new rt(f,1-g),new rt(m,1-p)]}};function Gd(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var jn=class i extends dn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],S=[],m=[];for(let p=0;p<h;p++){let y=p*d-a;for(let b=0;b<c;b++){let x=b*u-r;g.push(x,-y,0),S.push(0,0,1),m.push(b/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<o;y++){let b=y+c*p,x=y+c*(p+1),A=y+1+c*(p+1),w=y+1+c*p;f.push(b,x,w),f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(S,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var mi=class i extends dn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new U,d=new U,f=[],g=[],S=[],m=[];for(let p=0;p<=n;p++){let y=[],b=p/n,x=a+b*o,A=t*Math.cos(x),w=Math.sqrt(t*t-A*A),_=0;p===0&&a===0?_=.5/e:p===n&&l===Math.PI&&(_=-.5/e);for(let T=0;T<=e;T++){let F=T/e,R=s+F*r;u.x=-w*Math.cos(R),u.y=A,u.z=w*Math.sin(R),g.push(u.x,u.y,u.z),d.copy(u).normalize(),S.push(d.x,d.y,d.z),m.push(F+_,1-b),y.push(c++)}h.push(y)}for(let p=0;p<n;p++)for(let y=0;y<e;y++){let b=h[p][y+1],x=h[p][y],A=h[p+1][y],w=h[p+1][y+1];(p!==0||a>0)&&f.push(b,x,w),(p!==n-1||l<Math.PI)&&f.push(x,A,w)}this.setIndex(f),this.setAttribute("position",new Ne(g,3)),this.setAttribute("normal",new Ne(S,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(nh(s))s.isRenderTargetTexture?(Bt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(nh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function ke(i){let t={};for(let e=0;e<i.length;e++){let n=yi(i[e]);for(let s in n)t[s]=n[s]}return t}function nh(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Vd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function $l(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var ru={clone:yi,merge:ke},Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sn=class extends bn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Wd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yi(t.uniforms),this.uniformsGroups=Vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new kt().setHex(s.value);break;case"v2":this.uniforms[n].value=new rt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new U().fromArray(s.value);break;case"v4":this.uniforms[n].value=new me().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new le().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},wa=class extends sn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ns=class extends bn{constructor(t){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new kt(16777215),this.specular=new kt(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=dr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.specular.copy(t.specular),this.shininess=t.shininess,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var er=class extends bn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=yr,this.normalScale=new rt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Mn,this.combine=dr,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Aa=class extends bn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Bh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ea=class extends bn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Fi(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Kr(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Ca=class extends ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fl,endingEnd:fl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pl:r=t,o=2*e-n;break;case ml:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pl:a=t,l=2*n-e;break;case ml:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),S=g*g,m=S*g,p=-d*m+2*d*S-d*g,y=(1+d)*m+(-1.5-2*d)*S+(-.5+d)*g+1,b=(-1-f)*m+(1.5+f)*S+.5*g,x=f*m-f*S;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+y*a[c+A]+b*a[l+A]+x*a[u+A];return r}},Ra=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Ia=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Pa=class extends ti{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(n-e)/(s-e),S=1-g;for(let m=0;m!==o;++m)r[m]=a[c+m]*S+a[l+m]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let S=a[c+g],m=a[l+g],p=f*d+g*2,y=u[p],b=u[p+1],x=t*d+g*2,A=h[x],w=h[x+1],_=qd(n,e,y,A,s);r[g]=au(_,S,b,w,m)}return r}};function au(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Xd(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function qd(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=au(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Xd(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fi(e,this.TimeBufferType),this.values=Fi(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Fi(t.times,Array),values:Fi(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Kr(t.settings)&&(n.settings={inTangents:Fi(t.settings.inTangents,Array),outTangents:Fi(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ia(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ra(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ca(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Pa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Cs:e=this.InterpolantFactoryMethodDiscrete;break;case da:e=this.InterpolantFactoryMethodLinear;break;case ea:e=this.InterpolantFactoryMethodSmooth;break;case dl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Bt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Cs;case this.InterpolantFactoryMethodLinear:return da;case this.InterpolantFactoryMethodSmooth:return ea;case this.InterpolantFactoryMethodBezier:return dl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Kr(this.settings)&&(ih(this.settings.inTangents,t),ih(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Kr(this.settings)&&(sh(this.settings.inTangents,t),sh(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ju(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){zt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===ea,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let S=e[u+g];if(S!==e[d+g]||S!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Kr(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function ih(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function sh(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}je.prototype.ValueTypeName="";je.prototype.TimeBufferType=Float32Array;je.prototype.ValueBufferType=Float32Array;je.prototype.DefaultInterpolation=da;var ei=class extends je{constructor(t,e,n){super(t,e,n)}};ei.prototype.ValueTypeName="bool";ei.prototype.ValueBufferType=Array;ei.prototype.DefaultInterpolation=Cs;ei.prototype.InterpolantFactoryMethodLinear=void 0;ei.prototype.InterpolantFactoryMethodSmooth=void 0;var La=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};La.prototype.ValueTypeName="color";var Da=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};Da.prototype.ValueTypeName="number";var Na=class extends ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)yn.slerpFlat(r,0,a,c-o,a,c,l);return r}},nr=class extends je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Na(this.times,this.values,this.getValueSize(),t)}};nr.prototype.ValueTypeName="quaternion";nr.prototype.InterpolantFactoryMethodSmooth=void 0;var ni=class extends je{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="string";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=Cs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Ua=class extends je{constructor(t,e,n,s){super(t,e,n,s)}};Ua.prototype.ValueTypeName="vector";var ia={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(rh(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!rh(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function rh(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var is=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},ou=new is,ss=class{constructor(t){this.manager=t!==void 0?t:ou,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};ss.DEFAULT_MATERIAL_NAME="__DEFAULT";var Oi=new WeakMap,Fa=class extends ss{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=ia.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let u=Oi.get(a);u===void 0&&(u=[],Oi.set(a,u)),u.push({onLoad:e,onError:s})}return a}let o=qi("img");function l(){h(),e&&e(this);let u=Oi.get(this)||[];for(let d=0;d<u.length;d++){let f=u[d];f.onLoad&&f.onLoad(this)}Oi.delete(this),r.manager.itemEnd(t)}function c(u){h(),s&&s(u),ia.remove(`image:${t}`);let d=Oi.get(this)||[];for(let f=0;f<d.length;f++){let g=d[f];g.onError&&g.onError(u)}Oi.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),ia.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var ir=class extends ss{constructor(t){super(t)}load(t,e,n,s){let r=new ze,a=new Fa(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}},sr=class extends Se{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new kt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},rr=class extends sr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},hl=new le,ah=new U,oh=new U,Oa=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new rt(512,512),this.mapType=Ye,this.map=null,this.mapPass=null,this.matrix=new le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qn,this._frameExtents=new rt(1,1),this._viewportCount=1,this._viewports=[new me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;ah.setFromMatrixPosition(t.matrixWorld),e.position.copy(ah),oh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(oh),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,s){hl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(hl,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Xi||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(hl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Qr=new U,jr=new yn,_n=new U,ar=class extends Se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=nn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Qr,jr,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,jr,_n.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Qr,jr,_n),_n.x===1&&_n.y===1&&_n.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Qr,jr,_n.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Zn=new U,lh=new rt,ch=new rt,We=class extends ar{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(zo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return fa*2*Math.atan(Math.tan(zo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Zn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z),Zn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Zn.x,Zn.y).multiplyScalar(-t/Zn.z)}getViewSize(t,e){return this.getViewBounds(t,lh,ch),e.subVectors(ch,lh)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(zo*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var or=class extends ar{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},yl=class extends Oa{constructor(){super(new or(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},rs=class extends sr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Se.DEFAULT_UP),this.updateMatrix(),this.target=new Se,this.shadow=new yl}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Bi=-90,zi=1,as=class extends Se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(Bi,zi,t,e);s.layers=this.layers,this.add(s);let r=new We(Bi,zi,t,e);r.layers=this.layers,this.add(r);let a=new We(Bi,zi,t,e);a.layers=this.layers,this.add(a);let o=new We(Bi,zi,t,e);o.layers=this.layers,this.add(o);let l=new We(Bi,zi,t,e);l.layers=this.layers,this.add(l);let c=new We(Bi,zi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Xi)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Ba=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Kl="\\[\\]\\.:\\/",Yd=new RegExp("["+Kl+"]","g"),Ql="[^"+Kl+"]",Zd="[^"+Kl.replace("\\.","")+"]",Jd=/((?:WC+[\/:])*)/.source.replace("WC",Ql),$d=/(WCOD+)?/.source.replace("WCOD",Zd),Kd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),Qd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),jd=new RegExp("^"+Jd+$d+Kd+Qd+"$"),tf=["material","materials","bones","map"],Ml=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Yd,"")}static parseTrackName(t){let e=jd.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tf.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Bt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=Ml;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jg=new Float32Array(1);var hh=new le,lr=class{constructor(t,e,n=0,s=1/0){this.ray=new zs(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new Ji,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):zt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return hh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hh),this}intersectObject(t,e=!0,n=[]){return Sl(t,this,n,e),n.sort(uh),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Sl(t[s],this,n,e);return n.sort(uh),n}};function uh(i,t){return i.distance-t.distance}function Sl(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){let r=i.children;for(let a=0,o=r.length;a<o;a++)Sl(r[a],t,e,!0)}}var sc=class sc{constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};sc.prototype.isMatrix2=!0;var bl=sc,dh=new rt,za=class{constructor(t=new rt(1/0,1/0),e=new rt(-1/0,-1/0)){this.isBox2=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=dh.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(t){return this.isEmpty()?t.set(0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,dh).distanceTo(t)}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fh=new U,ta=new U,ki=new U,Gi=new U,ul=new U,ef=new U,nf=new U,cr=class{constructor(t=new U,e=new U){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){fh.subVectors(t,this.start),ta.subVectors(this.end,this.start);let n=ta.dot(ta);if(n===0)return 0;let r=ta.dot(fh)/n;return e&&(r=Xt(r,0,1)),r}closestPointToPoint(t,e,n){let s=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(s).add(this.start)}distanceSqToLine3(t,e=ef,n=nf){let s=10000000000000001e-32,r,a,o=this.start,l=t.start,c=this.end,h=t.end;ki.subVectors(c,o),Gi.subVectors(h,l),ul.subVectors(o,l);let u=ki.dot(ki),d=Gi.dot(Gi),f=Gi.dot(ul);if(u<=s&&d<=s)return e.copy(o),n.copy(l),e.distanceToSquared(n);if(u<=s)r=0,a=f/d,a=Xt(a,0,1);else{let g=ki.dot(ul);if(d<=s)a=0,r=Xt(-g/u,0,1);else{let S=ki.dot(Gi),m=u*d-S*S;m!==0?r=Xt((S*f-g*d)/m,0,1):r=0,a=(S*r+f)/d,a<0?(a=0,r=Xt(-g/u,0,1)):a>1&&(a=1,r=Xt((S-g)/u,0,1))}}return e.copy(o).addScaledVector(ki,r),n.copy(l).addScaledVector(Gi,a),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var hr=class{constructor(){this.type="ShapePath",this.color=new kt,this.subPaths=[],this.currentPath=null,this.userData={}}moveTo(t,e){return this.currentPath=new fi,this.subPaths.push(this.currentPath),this.currentPath.moveTo(t,e),this}lineTo(t,e){return this.currentPath.lineTo(t,e),this}quadraticCurveTo(t,e,n,s){return this.currentPath.quadraticCurveTo(t,e,n,s),this}bezierCurveTo(t,e,n,s,r,a){return this.currentPath.bezierCurveTo(t,e,n,s,r,a),this}splineThru(t){return this.currentPath.splineThru(t),this}toShapes(){function t(l,c){let h=!1,u=c.length;for(let d=0,f=u-1;d<u;f=d++){let g=c[d],S=c[f];g.y>l.y!=S.y>l.y&&l.x<(S.x-g.x)*(l.y-g.y)/(S.y-g.y)+g.x&&(h=!h)}return h}function e(l,c){let h=c.getCenter(new rt);if(t(h,l))return h;let u=h.y,d=[],f=l.length;for(let g=0;g<f;g++){let S=l[g],m=l[(g+1)%f];if(S.y>u!=m.y>u){let p=S.x+(u-S.y)*(m.x-S.x)/(m.y-S.y);d.push(p)}}return d.length>1&&(d.sort((g,S)=>g-S),h.x=(d[0]+d[1])/2),h}let n=this.userData.style&&this.userData.style.fillRule||"nonzero";n!=="nonzero"&&n!=="evenodd"&&(Bt('Fill-rule "'+n+'" is not supported, falling back to "nonzero".'),n="nonzero");let s=n==="nonzero"?(l=>l!==0):(l=>(l&1)!==0),r=[];for(let l of this.subPaths){let c=l.getPoints();if(c.length<3)continue;let h=Jn.area(c);if(h===0)continue;let u=new za;for(let d=0;d<c.length;d++)u.expandByPoint(c[d]);r.push({subPath:l,points:c,boundingBox:u,interiorPoint:e(c,u),absArea:Math.abs(h),winding:h<0?-1:1,container:null,exclude:!1,role:null})}r.sort((l,c)=>c.absArea-l.absArea);for(let l=0;l<r.length;l++){let c=r[l],h=0;for(let u=l-1;u>=0;u--){let d=r[u];if(d.boundingBox.containsBox(c.boundingBox)&&t(c.interiorPoint,d.points)){c.container=d.exclude?d.container:d,h=d.winding,c.winding+=h;break}}s(c.winding)===s(h)&&(c.exclude=!0)}for(let l of r)l.exclude||(l.role=l.container===null||l.container.role==="hole"?"outer":"hole");let a=[],o=new Map;for(let l of r){if(l.exclude||l.role!=="outer")continue;let c=new $s;c.curves=l.subPath.curves,a.push(c),o.set(l,c)}for(let l of r){if(l.exclude||l.role!=="hole")continue;let c=o.get(l.container);if(!c)continue;let h=new fi;h.curves=l.subPath.curves,c.holes.push(h)}return a}};function jl(i,t,e,n){let s=sf(n);switch(e){case Vl:return i*t;case Ya:return i*t/s.components*s.byteLength;case Za:return i*t/s.components*s.byteLength;case si:return i*t*2/s.components*s.byteLength;case Ja:return i*t*2/s.components*s.byteLength;case Hl:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case $a:return i*t*4/s.components*s.byteLength;case pr:case mr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case gr:case _r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Qa:case to:return Math.max(i,16)*Math.max(t,8)/4;case Ka:case ja:return Math.max(i,8)*Math.max(t,8)/2;case eo:case no:case so:case ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case io:case xr:case ao:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case oo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case lo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case co:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ho:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case fo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case po:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case mo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case go:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case _o:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case xo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case vo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case yo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Mo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case So:case bo:case To:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wo:case Ao:return Math.ceil(i/4)*Math.ceil(t/4)*8;case vr:case Eo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function sf(i){switch(i){case Ye:case Bl:return{byteLength:1,components:1};case hs:case zl:case pn:return{byteLength:2,components:1};case Xa:case qa:return{byteLength:2,components:4};case fn:case Wa:case rn:return{byteLength:4,components:1};case kl:case Gl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Bt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ru(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function af(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],S=u[f];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++d,u[d]=S)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let S=u[f];i.bufferSubData(c,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var of=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,lf=`#ifdef USE_ALPHAHASH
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
#endif`,cf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,uf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,df=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ff=`#ifdef USE_AOMAP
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
#endif`,pf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,mf=`#ifdef USE_BATCHING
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
#endif`,gf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,_f=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yf=`#ifdef USE_IRIDESCENCE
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
#endif`,Mf=`#ifdef USE_BUMPMAP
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
#endif`,Sf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Tf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Af=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Ef=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Cf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Rf=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,If=`#define PI 3.141592653589793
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
} // validated`,Pf=`vec3 transformedNormal = objectNormal;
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
#endif`,Lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Df=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ff="gl_FragColor = linearToOutputTexel( gl_FragColor );",Of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Bf=`#ifdef USE_ENVMAP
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
#endif`,zf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,kf=`#ifdef USE_ENVMAP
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
#endif`,Gf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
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
#endif`,Hf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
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
}`,Zf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$f=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Kf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Qf=`#ifdef USE_ENVMAP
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
#endif`,jf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,tp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ep=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ip=`PhysicalMaterial material;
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
#endif`,sp=`uniform sampler2D dfgLUT;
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
}`,rp=`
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
#endif`,ap=`#if defined( RE_IndirectDiffuse )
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
#endif`,op=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,cp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,up=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,fp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gp=`#if defined( USE_POINTS_UV )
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
#endif`,_p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yp=`#if defined( USE_MORPHCOLORS )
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
#endif`,Mp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sp=`#ifdef USE_MORPHTARGETS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ap=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ep=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Rp=`#ifdef USE_NORMALMAP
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
#endif`,Ip=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Np=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Fp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,kp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yp=`#ifdef USE_SKINNING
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
#endif`,Zp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jp=`#ifdef USE_SKINNING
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
#endif`,$p=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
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
#endif`,em=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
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
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`uniform float backgroundBlurriness;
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
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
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
}`,fm=`#if DEPTH_PACKING == 3200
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
}`,pm=`#define DISTANCE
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
}`,mm=`#define DISTANCE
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
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`uniform float scale;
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
}`,vm=`uniform vec3 diffuse;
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
}`,ym=`#include <common>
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
}`,Mm=`uniform vec3 diffuse;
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
}`,Sm=`#define LAMBERT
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
}`,bm=`#define LAMBERT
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
}`,Tm=`#define MATCAP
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
}`,wm=`#define MATCAP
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
}`,Am=`#define NORMAL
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
}`,Em=`#define NORMAL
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
}`,Cm=`#define PHONG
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
}`,Rm=`#define PHONG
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
}`,Im=`#define STANDARD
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
}`,Pm=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Dm=`#define TOON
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
}`,Nm=`uniform float size;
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
}`,Um=`uniform vec3 diffuse;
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
}`,Fm=`#include <common>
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
}`,Om=`uniform vec3 color;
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
}`,Bm=`uniform float rotation;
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
}`,zm=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:of,alphahash_pars_fragment:lf,alphamap_fragment:cf,alphamap_pars_fragment:hf,alphatest_fragment:uf,alphatest_pars_fragment:df,aomap_fragment:ff,aomap_pars_fragment:pf,batching_pars_vertex:mf,batching_vertex:gf,begin_vertex:_f,beginnormal_vertex:xf,bsdfs:vf,iridescence_fragment:yf,bumpmap_pars_fragment:Mf,clipping_planes_fragment:Sf,clipping_planes_pars_fragment:bf,clipping_planes_pars_vertex:Tf,clipping_planes_vertex:wf,color_fragment:Af,color_pars_fragment:Ef,color_pars_vertex:Cf,color_vertex:Rf,common:If,defaultnormal_vertex:Pf,displacementmap_pars_vertex:Lf,displacementmap_vertex:Df,emissivemap_fragment:Nf,emissivemap_pars_fragment:Uf,colorspace_fragment:Ff,colorspace_pars_fragment:Of,envmap_fragment:Bf,envmap_common_pars_fragment:zf,envmap_pars_fragment:kf,envmap_pars_vertex:Gf,envmap_physical_pars_fragment:Qf,envmap_vertex:Vf,fog_vertex:Hf,fog_pars_vertex:Wf,fog_fragment:Xf,fog_pars_fragment:qf,gradientmap_pars_fragment:Yf,lightmap_pars_fragment:Zf,lights_lambert_fragment:Jf,lights_lambert_pars_fragment:$f,lights_pars_begin:Kf,lights_toon_fragment:jf,lights_toon_pars_fragment:tp,lights_phong_fragment:ep,lights_phong_pars_fragment:np,lights_physical_fragment:ip,lights_physical_pars_fragment:sp,lights_fragment_begin:rp,lights_fragment_maps:ap,lights_fragment_end:op,lightprobes_pars_fragment:lp,logdepthbuf_fragment:cp,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:up,logdepthbuf_vertex:dp,map_fragment:fp,map_pars_fragment:pp,map_particle_fragment:mp,map_particle_pars_fragment:gp,metalnessmap_fragment:_p,metalnessmap_pars_fragment:xp,morphinstance_vertex:vp,morphcolor_vertex:yp,morphnormal_vertex:Mp,morphtarget_pars_vertex:Sp,morphtarget_vertex:bp,normal_fragment_begin:Tp,normal_fragment_maps:wp,normal_pars_fragment:Ap,normal_pars_vertex:Ep,normal_vertex:Cp,normalmap_pars_fragment:Rp,clearcoat_normal_fragment_begin:Ip,clearcoat_normal_fragment_maps:Pp,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Dp,opaque_fragment:Np,packing:Up,premultiplied_alpha_fragment:Fp,project_vertex:Op,dithering_fragment:Bp,dithering_pars_fragment:zp,roughnessmap_fragment:kp,roughnessmap_pars_fragment:Gp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Hp,shadowmap_vertex:Wp,shadowmask_pars_fragment:Xp,skinbase_vertex:qp,skinning_pars_vertex:Yp,skinning_vertex:Zp,skinnormal_vertex:Jp,specularmap_fragment:$p,specularmap_pars_fragment:Kp,tonemapping_fragment:Qp,tonemapping_pars_fragment:jp,transmission_fragment:tm,transmission_pars_fragment:em,uv_pars_fragment:nm,uv_pars_vertex:im,uv_vertex:sm,worldpos_vertex:rm,background_vert:am,background_frag:om,backgroundCube_vert:lm,backgroundCube_frag:cm,cube_vert:hm,cube_frag:um,depth_vert:dm,depth_frag:fm,distance_vert:pm,distance_frag:mm,equirect_vert:gm,equirect_frag:_m,linedashed_vert:xm,linedashed_frag:vm,meshbasic_vert:ym,meshbasic_frag:Mm,meshlambert_vert:Sm,meshlambert_frag:bm,meshmatcap_vert:Tm,meshmatcap_frag:wm,meshnormal_vert:Am,meshnormal_frag:Em,meshphong_vert:Cm,meshphong_frag:Rm,meshphysical_vert:Im,meshphysical_frag:Pm,meshtoon_vert:Lm,meshtoon_frag:Dm,points_vert:Nm,points_frag:Um,shadow_vert:Fm,shadow_frag:Om,sprite_vert:Bm,sprite_frag:zm},Mt={common:{diffuse:{value:new kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new rt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new kt(16777215)},opacity:{value:1},center:{value:new rt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},En={basic:{uniforms:ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new kt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:ke([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new kt(0)},specular:{value:new kt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:ke([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:ke([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new kt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:ke([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:ke([Mt.points,Mt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:ke([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:ke([Mt.common,Mt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:ke([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:ke([Mt.sprite,Mt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:ke([Mt.common,Mt.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:ke([Mt.lights,Mt.fog,{color:{value:new kt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};En.physical={uniforms:ke([En.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new rt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new rt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new kt(0)},specularColor:{value:new kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new rt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Ro={r:0,b:0,g:0},km=new le,Iu=new Vt;Iu.set(-1,0,0,0,1,0,0,0,1);function Gm(i,t,e,n,s,r){let a=new kt(0),o=s===!0?0:1,l,c,h=null,u=0,d=null;function f(y){let b=y.isScene===!0?y.background:null;if(b&&b.isTexture){let x=y.backgroundBlurriness>0;b=t.get(b,x)}return b}function g(y){let b=!1,x=f(y);x===null?m(a,o):x&&x.isColor&&(m(x,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,r):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(y,b){let x=f(b);x&&x.isCubeTexture?(c===void 0&&(c=new Ie(new ji(1,1,1),new sn({name:"BackgroundCubeMaterial",uniforms:yi(En.backgroundCube.uniforms),vertexShader:En.backgroundCube.vertexShader,fragmentShader:En.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(A,w,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(km.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Iu),c.material.toneMapped=ne.getTransfer(x.colorSpace)!==oe,(h!==x||u!==x.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ie(new jn(2,2),new sn({name:"BackgroundMaterial",uniforms:yi(En.background.uniforms),vertexShader:En.background.vertexShader,fragmentShader:En.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=ne.getTransfer(x.colorSpace)!==oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==i.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=i.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function m(y,b){y.getRGB(Ro,$l(i)),e.buffers.color.setClear(Ro.r,Ro.g,Ro.b,b,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(y,b=1){a.set(y),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,m(a,o)},render:g,addToRenderList:S,dispose:p}}function Vm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(N,k,q,I,H){let Y=!1,G=u(N,I,q,k);r!==G&&(r=G,c(r.object)),Y=f(N,I,q,H),Y&&g(N,I,q,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(N,k,q,I),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function l(){return i.createVertexArray()}function c(N){return i.bindVertexArray(N)}function h(N){return i.deleteVertexArray(N)}function u(N,k,q,I){let H=I.wireframe===!0,Y=n[k.id];Y===void 0&&(Y={},n[k.id]=Y);let G=N.isInstancedMesh===!0?N.id:0,nt=Y[G];nt===void 0&&(nt={},Y[G]=nt);let W=nt[q.id];W===void 0&&(W={},nt[q.id]=W);let j=W[H];return j===void 0&&(j=d(l()),W[H]=j),j}function d(N){let k=[],q=[],I=[];for(let H=0;H<e;H++)k[H]=0,q[H]=0,I[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:I,object:N,attributes:{},index:null}}function f(N,k,q,I){let H=r.attributes,Y=k.attributes,G=0,nt=q.getAttributes();for(let W in nt)if(nt[W].location>=0){let et=H[W],Tt=Y[W];if(Tt===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(Tt=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(Tt=N.instanceColor)),et===void 0||et.attribute!==Tt||Tt&&et.data!==Tt.data)return!0;G++}return r.attributesNum!==G||r.index!==I}function g(N,k,q,I){let H={},Y=k.attributes,G=0,nt=q.getAttributes();for(let W in nt)if(nt[W].location>=0){let et=Y[W];et===void 0&&(W==="instanceMatrix"&&N.instanceMatrix&&(et=N.instanceMatrix),W==="instanceColor"&&N.instanceColor&&(et=N.instanceColor));let Tt={};Tt.attribute=et,et&&et.data&&(Tt.data=et.data),H[W]=Tt,G++}r.attributes=H,r.attributesNum=G,r.index=I}function S(){let N=r.newAttributes;for(let k=0,q=N.length;k<q;k++)N[k]=0}function m(N){p(N,0)}function p(N,k){let q=r.newAttributes,I=r.enabledAttributes,H=r.attributeDivisors;q[N]=1,I[N]===0&&(i.enableVertexAttribArray(N),I[N]=1),H[N]!==k&&(i.vertexAttribDivisor(N,k),H[N]=k)}function y(){let N=r.newAttributes,k=r.enabledAttributes;for(let q=0,I=k.length;q<I;q++)k[q]!==N[q]&&(i.disableVertexAttribArray(q),k[q]=0)}function b(N,k,q,I,H,Y,G){G===!0?i.vertexAttribIPointer(N,k,q,H,Y):i.vertexAttribPointer(N,k,q,I,H,Y)}function x(N,k,q,I){S();let H=I.attributes,Y=q.getAttributes(),G=k.defaultAttributeValues;for(let nt in Y){let W=Y[nt];if(W.location>=0){let j=H[nt];if(j===void 0&&(nt==="instanceMatrix"&&N.instanceMatrix&&(j=N.instanceMatrix),nt==="instanceColor"&&N.instanceColor&&(j=N.instanceColor)),j!==void 0){let et=j.normalized,Tt=j.itemSize,Ft=t.get(j);if(Ft===void 0)continue;let Z=Ft.buffer,xt=Ft.type,wt=Ft.bytesPerElement,Dt=xt===i.INT||xt===i.UNSIGNED_INT||j.gpuType===Wa;if(j.isInterleavedBufferAttribute){let vt=j.data,Nt=vt.isInterleavedBuffer===!0?vt.stride:vt.itemSize,fe=j.offset;if(vt.isInstancedInterleavedBuffer||vt.isInstancedBufferAttribute){for(let Ot=0;Ot<W.locationSize;Ot++)p(W.location+Ot,vt.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=vt.meshPerAttribute*vt.count)}else for(let Ot=0;Ot<W.locationSize;Ot++)m(W.location+Ot);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let Ot=0;Ot<W.locationSize;Ot++)b(W.location+Ot,Tt/W.locationSize,xt,et,Nt*wt,(fe+Tt/W.locationSize*Ot)*wt,Dt)}else{if(j.isInstancedBufferAttribute){for(let vt=0;vt<W.locationSize;vt++)p(W.location+vt,j.meshPerAttribute);N.isInstancedMesh!==!0&&I._maxInstanceCount===void 0&&(I._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let vt=0;vt<W.locationSize;vt++)m(W.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Z);for(let vt=0;vt<W.locationSize;vt++)b(W.location+vt,Tt/W.locationSize,xt,et,Tt*wt,Tt/W.locationSize*vt*wt,Dt)}}else if(G!==void 0){let et=G[nt];if(et!==void 0)switch(et.length){case 2:i.vertexAttrib2fv(W.location,et);break;case 3:i.vertexAttrib3fv(W.location,et);break;case 4:i.vertexAttrib4fv(W.location,et);break;default:i.vertexAttrib1fv(W.location,et)}}}}y()}function A(){F();for(let N in n){let k=n[N];for(let q in k){let I=k[q];for(let H in I){let Y=I[H];for(let G in Y)h(Y[G].object),delete Y[G];delete I[H]}}delete n[N]}}function w(N){if(n[N.id]===void 0)return;let k=n[N.id];for(let q in k){let I=k[q];for(let H in I){let Y=I[H];for(let G in Y)h(Y[G].object),delete Y[G];delete I[H]}}delete n[N.id]}function _(N){for(let k in n){let q=n[k];for(let I in q){let H=q[I];if(H[N.id]===void 0)continue;let Y=H[N.id];for(let G in Y)h(Y[G].object),delete Y[G];delete H[N.id]}}}function T(N){for(let k in n){let q=n[k],I=N.isInstancedMesh===!0?N.id:0,H=q[I];if(H!==void 0){for(let Y in H){let G=H[Y];for(let nt in G)h(G[nt].object),delete G[nt];delete H[Y]}delete q[I],Object.keys(q).length===0&&delete n[k]}}}function F(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:F,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:_,initAttributes:S,enableAttribute:m,disableUnusedAttributes:y}}function Hm(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),e.update(c,n,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Wm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(_){return!(_!==mn&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(_){let T=_===pn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==Ye&&_!==rn&&!T&&n.convert(_)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Bt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Bt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Bt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:y,maxVaryings:b,maxFragmentUniforms:x,maxSamples:A,samples:w}}function Xm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new $e,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,S=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,b=y*4,x=p.clippingState||null;l.value=x,x=h(g,d,b,f);for(let A=0;A!==b;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let S=u!==null?u.length:0,m=null;if(S!==0){if(m=l.value,g!==!0||m===null){let p=f+S*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let b=0,x=f;b!==S;++b,x+=4)a.copy(u[b]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,m}}var br=class extends Ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Vs(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ji(5,5,5),r=new sn({name:"CubemapFromEquirect",uniforms:yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pe,blending:gi});r.uniforms.tEquirect.value=e;let a=new Ie(s,r),o=e.minFilter;return e.minFilter===zn&&(e.minFilter=qe),new as(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},lu=256,qm=3,Ym=20,Pu=256,Lu=16,Zm=3,Jm=new U,$m=new kt,Po=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new as(1,10,null),this._boxMesh=new Ie(new ji(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=Jm}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,S=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,S===null&&(t.background=l.getClearColor($m));let m=new as(n,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=hu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(lu,$h(t))}_fromTexture(t,e){t.mapping===xi||t.mapping===cs?this._setSize(t.image.length===0?lu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=cu(t,!1,!1),n=Math.log2(t)-qm;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cu(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===xi||t.mapping===cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=uu()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=hu()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Km(),this._integrationMaterial=Qm());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Lu);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Zm)r.roughness.value=o,this._renderCube(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Pu*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=jm());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,n),s.envMap.value=t.texture,this._renderCube(r,0,n)}};function cu(i,t,e){return new br(i,{minFilter:zn,generateMipmaps:t,type:pn,colorSpace:Rs,depthBuffer:e})}function Tr(i,t,e){return new sn({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:Pe,blending:gi,depthTest:!1,depthWrite:!1})}function Km(){return Tr("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Pu}u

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
	`)}function Qm(){return Tr("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Lu}},`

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
	`)}function jm(){return Tr("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ym}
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
	`)}function hu(){return Tr("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function uu(){return Tr("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function t0(i){let t=new WeakMap,e=new WeakMap,n=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Ga||f===Va)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let S=new br(g.height);return S.fromEquirectangularTexture(i,d),t.set(d,S),d.addEventListener("dispose",c),o(S.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===Ga||f===Va,S=f===xi||f===cs;if(g||S){let m=e.get(d),p=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==p)return n===null&&(n=new Po(i)),m=g?n.fromEquirectangular(d,m):n.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let y=d.image;return g&&y&&y.height>0||S&&y&&l(y)?(n===null&&(n=new Po(i)),m=g?n.fromEquirectangular(d):n.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Ga?d.mapping=xi:f===Va&&(d.mapping=cs),d}function l(d){let f=0,g=6;for(let S=0;S<g;S++)d[S]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:u}}function e0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ws("WebGLRenderer: "+n+" extension not supported."),s}}}function n0(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let m in g.attributes)t.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let S=r.get(g);S&&(t.remove(S),r.delete(g)),n.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,S){return s[S.id]!==void 0||(S.addEventListener("dispose",o),s[S.id]=new WeakRef(S),a.register(S,S.id,S),e.memory.geometries++),S}function h(g){let S=g.attributes;for(let m in S)t.update(S[m],i.ARRAY_BUFFER)}function u(g){let S=g.index,m=g.attributes.position,p=0;if(m===void 0)return;let y=S!==null?S.array.length:m.array.length/3-1,b=m.count>=65535?Fs:Us,x=new b(Math.ceil(y/3)*6,1),A=x.array;if(S!==null){let _=S.array;p=S.version;for(let T=0,F=0;T<y;T+=3){let R=_[T+0],N=_[T+1],k=_[T+2];A[F++]=R,A[F++]=N,A[F++]=N,A[F++]=k,A[F++]=k,A[F++]=R}}else{p=m.version;for(let _=0,T=0;_<y;_+=3){let F=_+0,R=_+1,N=_+2;A[T++]=F,A[T++]=R,A[T++]=R,A[T++]=N,A[T++]=N,A[T++]=F}}x.version=p;let w=r.get(g);w&&t.remove(w),r.set(g,x)}function d(g){let S=r.get(g);if(S){let m=g.index;m!==null&&S.version<m.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let S=s[g].deref();S!==void 0&&l(S)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function i0(i,t,e){let n;function s(u){n=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){i.drawElements(n,d,r,u*a),e.update(d,n,1)}function c(u,d,f){f!==0&&(i.drawElementsInstanced(n,d,r,u*a,f),e.update(d,n,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,u,0,f);let S=0;for(let m=0;m<f;m++)S+=d[m];e.update(S,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function s0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function r0(i,t,e){let n=new WeakMap,s=new me;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let F=function(){_.dispose(),n.delete(o),o.removeEventListener("dispose",F)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,S=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],b=0;f===!0&&(b=1),g===!0&&(b=2),S===!0&&(b=3);let x=o.attributes.position.count*b,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let w=new Float32Array(x*A*4*u),_=new Ls(w,x,A,u);_.type=rn,_.needsUpdate=!0;let T=b*4;for(let R=0;R<u;R++){let N=m[R],k=p[R],q=y[R],I=x*A*4*R;for(let H=0;H<N.count;H++){let Y=H*T;f===!0&&(s.fromBufferAttribute(N,H),w[I+Y+0]=s.x,w[I+Y+1]=s.y,w[I+Y+2]=s.z,w[I+Y+3]=0),g===!0&&(s.fromBufferAttribute(k,H),w[I+Y+4]=s.x,w[I+Y+5]=s.y,w[I+Y+6]=s.z,w[I+Y+7]=0),S===!0&&(s.fromBufferAttribute(q,H),w[I+Y+8]=s.x,w[I+Y+9]=s.y,w[I+Y+10]=s.z,w[I+Y+11]=q.itemSize===4?s.w:1)}}d={count:u,texture:_,size:new rt(x,A)},n.set(o,d),o.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let S=0;S<c.length;S++)f+=c[S];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function a0(i,t,e,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var o0={[Il]:"LINEAR_TONE_MAPPING",[Pl]:"REINHARD_TONE_MAPPING",[Ll]:"CINEON_TONE_MAPPING",[Dl]:"ACES_FILMIC_TONE_MAPPING",[Ul]:"AGX_TONE_MAPPING",[Fl]:"NEUTRAL_TONE_MAPPING",[Nl]:"CUSTOM_TONE_MAPPING"};function l0(i,t,e,n,s,r){let a=new Ke(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new dn;h.setAttribute("position",new Ne([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ne([0,2,0,0,2,0],2));let u=new wa({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new Ie(h,u),f=new or(-1,1,1,-1,0,1),g=null,S=null,m=!1,p,y=null,b=[],x=!1;this.setSize=function(A,w){a.setSize(A,w),o!==null&&o.setSize(A,w),l!==null&&l.setSize(A,w);for(let _=0;_<b.length;_++){let T=b[_];T.setSize&&T.setSize(A,w)}},this.setEffects=function(A){b=A,x=b.length>0&&b[0].isRenderPass===!0;let w=a.width,_=a.height;b.length>0&&o===null&&(o=new Ke(w,_,{type:pn,depthBuffer:!1,stencilBuffer:!1}),l=new Ke(w,_,{type:pn,depthBuffer:!1,stencilBuffer:!1}));let T=s===!0&&b.some(F=>F.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Bn(w,_),r===!0&&(c.format=kn,c.type=vi)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let F=0;F<b.length;F++){let R=b[F];R.setSize&&R.setSize(w,_),T&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(c)}},this.begin=function(A,w){if(m||A.toneMapping===wn&&b.length===0)return!1;if(y=w,w!==null){let _=w.width,T=w.height;(a.width!==_||a.height!==T)&&this.setSize(_,T)}return x===!1&&A.setRenderTarget(a),p=A.toneMapping,A.toneMapping=wn,!0},this.hasRenderPass=function(){return x},this.end=function(A,w){A.toneMapping=p,m=!0;let _=a,T=o;for(let F=0;F<b.length;F++){let R=b[F];R.enabled!==!1&&(R.render(A,T,_,w),R.needsSwap!==!1&&(_=T,T=T===o?l:o))}if(g!==A.outputColorSpace||S!==A.toneMapping){g=A.outputColorSpace,S=A.toneMapping,u.defines={},ne.getTransfer(g)===oe&&(u.defines.SRGB_TRANSFER="");let F=o0[S];F&&(u.defines[F]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=_.texture,A.setRenderTarget(y),A.render(d,f),y=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}var Du=new ze,Nu=new Bn(1,1),Uu=new Ws(1),Fu=new Ls,Ou=new ga,Bu=new Vs,du=[],fu=[],pu=new Float32Array(16),mu=new Float32Array(9),gu=new Float32Array(4);function ds(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=du[s];if(r===void 0&&(r=new Float32Array(s),du[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Te(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Do(i,t){let e=fu[t];e===void 0&&(e=new Int32Array(t),fu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function c0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function h0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Te(e,t)}}function u0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Te(e,t)}}function d0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Te(e,t)}}function f0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;gu.set(n),i.uniformMatrix2fv(this.addr,!1,gu),Te(e,n)}}function p0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;mu.set(n),i.uniformMatrix3fv(this.addr,!1,mu),Te(e,n)}}function m0(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(be(e,n))return;pu.set(n),i.uniformMatrix4fv(this.addr,!1,pu),Te(e,n)}}function g0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function _0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Te(e,t)}}function x0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Te(e,t)}}function v0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Te(e,t)}}function y0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function M0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Te(e,t)}}function S0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Te(e,t)}}function b0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Te(e,t)}}function No(i){return i.version===0&&(i.compareFunction=ql,i.needsUpdate=!0),i}function T0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=No(Nu):r=Du,e.setTexture2D(t||r,s)}function w0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ou,s)}function A0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=No(Uu):r=Bu,e.setTextureCube(t||r,s)}function E0(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Fu,s)}function C0(i){switch(i){case 5126:return c0;case 35664:return h0;case 35665:return u0;case 35666:return d0;case 35674:return f0;case 35675:return p0;case 35676:return m0;case 5124:case 35670:return g0;case 35667:case 35671:return _0;case 35668:case 35672:return x0;case 35669:case 35673:return v0;case 5125:return y0;case 36294:return M0;case 36295:return S0;case 36296:return b0;case 35678:case 36198:case 36298:case 36306:case 35682:return T0;case 35679:case 36299:case 36307:return w0;case 35680:case 36300:case 36308:case 36293:return A0;case 36289:case 36303:case 36311:case 36292:return E0}}function R0(i,t){i.uniform1fv(this.addr,t)}function I0(i,t){let e=ds(t,this.size,2);i.uniform2fv(this.addr,e)}function P0(i,t){let e=ds(t,this.size,3);i.uniform3fv(this.addr,e)}function L0(i,t){let e=ds(t,this.size,4);i.uniform4fv(this.addr,e)}function D0(i,t){let e=ds(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function N0(i,t){let e=ds(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function U0(i,t){let e=ds(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function F0(i,t){i.uniform1iv(this.addr,t)}function O0(i,t){i.uniform2iv(this.addr,t)}function B0(i,t){i.uniform3iv(this.addr,t)}function z0(i,t){i.uniform4iv(this.addr,t)}function k0(i,t){i.uniform1uiv(this.addr,t)}function G0(i,t){i.uniform2uiv(this.addr,t)}function V0(i,t){i.uniform3uiv(this.addr,t)}function H0(i,t){i.uniform4uiv(this.addr,t)}function W0(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=No(Nu):a=Du;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function X0(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ou,r[a])}function q0(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=No(Uu):a=Bu;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Y0(i,t,e){let n=this.cache,s=t.length,r=Do(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Te(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Fu,r[a])}function Z0(i){switch(i){case 5126:return R0;case 35664:return I0;case 35665:return P0;case 35666:return L0;case 35674:return D0;case 35675:return N0;case 35676:return U0;case 5124:case 35670:return F0;case 35667:case 35671:return O0;case 35668:case 35672:return B0;case 35669:case 35673:return z0;case 5125:return k0;case 36294:return G0;case 36295:return V0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return W0;case 35679:case 36299:case 36307:return X0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return Y0}}var oc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=C0(e.type)}},lc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Z0(e.type)}},cc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},rc=/(\w+)(\])?(\[|\.)?/g;function _u(i,t){i.seq.push(t),i.map[t.id]=t}function J0(i,t,e){let n=i.name,s=n.length;for(rc.lastIndex=0;;){let r=rc.exec(n),a=rc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){_u(e,c===void 0?new oc(o,i,t):new lc(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new cc(o),_u(e,u)),e=u}}}var us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);J0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function xu(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $0=37297,K0=0;function Q0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var vu=new Vt;function j0(i){ne._getMatrix(vu,ne.workingColorSpace,i);let t=`mat3( ${vu.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case Is:return[t,"LinearTransferOETF"];case oe:return[t,"sRGBTransferOETF"];default:return Bt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function yu(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Q0(i.getShaderSource(t),o)}else return r}function tg(i,t){let e=j0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var eg={[Il]:"Linear",[Pl]:"Reinhard",[Ll]:"Cineon",[Dl]:"ACESFilmic",[Ul]:"AgX",[Fl]:"Neutral",[Nl]:"Custom"};function ng(i,t){let e=eg[t];return e===void 0?(Bt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Io=new U;function ig(){ne.getLuminanceCoefficients(Io);let i=Io.x.toFixed(4),t=Io.y.toFixed(4),e=Io.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function sg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Sr).join(`
`)}function rg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function ag(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Sr(i){return i!==""}function Mu(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Su(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var og=/^[ \t]*#include +<([\w\d./]+)>/gm;function hc(i){return i.replace(og,lg)}function lg(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hc(e)}var cg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bu(i){return i.replace(cg,hg)}function hg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Tu(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}var ug={[ur]:"SHADOWMAP_TYPE_PCF",[os]:"SHADOWMAP_TYPE_VSM"};function dg(i){return ug[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var fg={[cs]:"ENVMAP_MODE_REFRACTION"};function pg(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":fg[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var mg={[dr]:"ENVMAP_BLENDING_MULTIPLY",[Uh]:"ENVMAP_BLENDING_MIX",[Fh]:"ENVMAP_BLENDING_ADD"};function gg(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":mg[i.combine]||"ENVMAP_BLENDING_NONE"}function _g(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=dg(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=pg(e),u=gg(e),d=sg(e),f=rg(r),g=s.createProgram(),S,m,p=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Sr).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Sr).join(`
`),m.length>0&&(m+=`
`)):(S=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Sr).join(`
`),m=[Tu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wn?"#define TONE_MAPPING":"",e.toneMapping!==wn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==wn?ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,tg("linearToOutputTexel",e.outputColorSpace),ig(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Sr).join(`
`)),a=hc(a),a=Mu(a,e),a=Su(a,e),o=hc(o),o=Mu(o,e),o=Su(o,e),a=bu(a),o=bu(o),e.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",e.glslVersion===Zl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Zl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let y=p+S+a,b=p+m+o,x=xu(s,s.VERTEX_SHADER,y),A=xu(s,s.FRAGMENT_SHADER,b);s.attachShader(g,x),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function w(R){if(i.debug.checkShaderErrors){let N=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(x)||"",q=s.getShaderInfoLog(A)||"",I=N.trim(),H=k.trim(),Y=q.trim(),G=!0,nt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,x,A);else{let W=yu(s,x,"vertex"),j=yu(s,A,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+I+`
`+W+`
`+j)}else I!==""?Bt("WebGLProgram: Program Info Log:",I):(H===""||Y==="")&&(nt=!1);nt&&(R.diagnostics={runnable:G,programLog:I,vertexShader:{log:H,prefix:S},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(x),s.deleteShader(A),_=new us(s,g),T=ag(s,g)}let _;this.getUniforms=function(){return _===void 0&&w(this),_};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=s.getProgramParameter(g,$0)),F},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=K0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=x,this.fragmentShader=A,this}var xg=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new dc(t),e.set(t,n)),n}},dc=class{constructor(t){this.id=xg++,this.code=t,this.usedTimes=0}};function vg(i){return i===si||i===xr||i===vr}function yg(i,t,e,n,s,r){let a=new Ji,o=new uc,l=new Set,c=[],h=new Map,u=n.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,T,F,R,N,k){let q=R.fog,I=N.geometry,H=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?R.environment:null,Y=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,G=t.get(_.envMap||H,Y),nt=d[_.type],W=n.precision;_.precision!==null&&(W=n.getMaxPrecision(_.precision),W!==_.precision&&Bt("WebGLProgram.getParameters:",_.precision,"not supported, using",W,"instead."));let j=I.morphAttributes.position||I.morphAttributes.normal||I.morphAttributes.color,et=j!==void 0?j.length:0,Tt=0;I.morphAttributes.position!==void 0&&(Tt=1),I.morphAttributes.normal!==void 0&&(Tt=2),I.morphAttributes.color!==void 0&&(Tt=3);let Ft,Z,xt,wt;if(nt){let yt=En[nt];Ft=yt.vertexShader,Z=yt.fragmentShader}else{Ft=_.vertexShader,Z=_.fragmentShader;let yt=o.getVertexShaderStage(_),ce=o.getFragmentShaderStage(_);o.update(_,yt,ce),xt=yt.id,wt=ce.id}let Dt=i.getRenderTarget(),vt=i.state.buffers.depth.getReversed(),Nt=N.isInstancedMesh===!0,fe=N.isBatchedMesh===!0,Ot=!!_.map,Jt=!!_.matcap,Kt=!!G,tt=Kt&&G.isPMREMTexture===!0,ht=!!_.aoMap,ot=!!_.lightMap,bt=!!_.bumpMap&&_.wireframe===!1,_t=!!_.normalMap,Wt=!!_.displacementMap,It=!!_.emissiveMap,Qt=!!_.metalnessMap,jt=!!_.roughnessMap,re=_.anisotropy>0,L=_.clearcoat>0,ve=_.diffuseRoughness>0,$t=_.dispersion>0,he=_.retroreflectivity>0,pt=_.iridescence>0,xe=_.sheen>0,Ut=_.transmission>0,Gt=re&&!!_.anisotropyMap,E=L&&!!_.clearcoatMap,v=L&&!!_.clearcoatNormalMap,B=L&&!!_.clearcoatRoughnessMap,it=ve&&!!_.diffuseRoughnessMap,Q=pt&&!!_.iridescenceMap,lt=pt&&!!_.iridescenceThicknessMap,mt=xe&&!!_.sheenColorMap,J=xe&&!!_.sheenRoughnessMap,$=!!_.specularMap,ut=!!_.specularColorMap,C=!!_.specularIntensityMap,K=Ut&&!!_.transmissionMap,X=Ut&&!!_.thicknessMap,dt=!!_.gradientMap,at=!!_.alphaMap,ct=_.alphaTest>0,Pt=!!_.alphaHash,Yt=!!_.extensions,st=wn;_.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(st=i.toneMapping);let Lt=tt?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,qt={shaderID:nt,shaderType:_.type,shaderName:_.name,vertexShader:Ft,fragmentShader:Z,defines:_.defines,customVertexShaderID:xt,customFragmentShaderID:wt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:W,batching:fe,batchingColor:fe&&N._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&N.instanceColor!==null,instancingMorph:Nt&&N.morphTexture!==null,outputColorSpace:Dt===null?i.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ne.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ot,matcap:Jt,envMap:Kt,envMapMode:Kt&&G.mapping,envMapPMREM:tt,envMapMaxLod:tt?Lt.length-1:null,envMapSize:tt?Lt[0].width:null,aoMap:ht,lightMap:ot,bumpMap:bt,normalMap:_t,displacementMap:Wt,emissiveMap:It,normalMapObjectSpace:_t&&_.normalMapType===zh,normalMapTangentSpace:_t&&_.normalMapType===yr,packedNormalMap:_t&&_.normalMapType===yr&&vg(_.normalMap.format),metalnessMap:Qt,roughnessMap:jt,anisotropy:re,anisotropyMap:Gt,clearcoat:L,clearcoatMap:E,clearcoatNormalMap:v,clearcoatRoughnessMap:B,diffuseRoughness:ve,diffuseRoughnessMap:it,dispersion:$t,retroreflection:he,iridescence:pt,iridescenceMap:Q,iridescenceThicknessMap:lt,sheen:xe,sheenColorMap:mt,sheenRoughnessMap:J,specularMap:$,specularColorMap:ut,specularIntensityMap:C,transmission:Ut,transmissionMap:K,thicknessMap:X,gradientMap:dt,opaque:_.transparent===!1&&_.blending===ls&&_.alphaToCoverage===!1,alphaMap:at,alphaTest:ct,alphaHash:Pt,combine:_.combine,mapUv:Ot&&f(_.map.channel),aoMapUv:ht&&f(_.aoMap.channel),lightMapUv:ot&&f(_.lightMap.channel),bumpMapUv:bt&&f(_.bumpMap.channel),normalMapUv:_t&&f(_.normalMap.channel),displacementMapUv:Wt&&f(_.displacementMap.channel),emissiveMapUv:It&&f(_.emissiveMap.channel),metalnessMapUv:Qt&&f(_.metalnessMap.channel),roughnessMapUv:jt&&f(_.roughnessMap.channel),anisotropyMapUv:Gt&&f(_.anisotropyMap.channel),clearcoatMapUv:E&&f(_.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(_.diffuseRoughnessMap.channel),iridescenceMapUv:Q&&f(_.iridescenceMap.channel),iridescenceThicknessMapUv:lt&&f(_.iridescenceThicknessMap.channel),sheenColorMapUv:mt&&f(_.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(_.sheenRoughnessMap.channel),specularMapUv:$&&f(_.specularMap.channel),specularColorMapUv:ut&&f(_.specularColorMap.channel),specularIntensityMapUv:C&&f(_.specularIntensityMap.channel),transmissionMapUv:K&&f(_.transmissionMap.channel),thicknessMapUv:X&&f(_.thicknessMap.channel),alphaMapUv:at&&f(_.alphaMap.channel),vertexTangents:!!I.attributes.tangent&&(_t||re),vertexNormals:!!I.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!I.attributes.color&&I.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!I.attributes.uv&&(Ot||at),fog:!!q,useFog:_.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||I.attributes.normal===void 0&&_t===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:vt,skinning:N.isSkinnedMesh===!0,hasPositionAttribute:I.attributes.position!==void 0,morphTargets:I.morphAttributes.position!==void 0,morphNormals:I.morphAttributes.normal!==void 0,morphColors:I.morphAttributes.color!==void 0,morphTargetsCount:et,morphTextureStride:Tt,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:k.filter(yt=>yt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&F.length>0,shadowMapType:i.shadowMap.type,toneMapping:st,decodeVideoTexture:Ot&&_.map.isVideoTexture===!0&&ne.getTransfer(_.map.colorSpace)===oe,decodeVideoTextureEmissive:It&&_.emissiveMap.isVideoTexture===!0&&ne.getTransfer(_.emissiveMap.colorSpace)===oe,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Tn,flipSided:_.side===Pe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:Yt&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&_.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return qt.vertexUv1s=l.has(1),qt.vertexUv2s=l.has(2),qt.vertexUv3s=l.has(3),l.clear(),qt}function S(_){let T=[];if(_.shaderID?T.push(_.shaderID):(T.push(_.customVertexShaderID),T.push(_.customFragmentShaderID)),_.defines!==void 0)for(let F in _.defines)T.push(F),T.push(_.defines[F]);return _.isRawShaderMaterial===!1&&(m(T,_),p(T,_),T.push(i.outputColorSpace)),T.push(_.customProgramCacheKey),T.join()}function m(_,T){_.push(T.precision),_.push(T.outputColorSpace),_.push(T.envMapMode),_.push(T.envMapPMREM),_.push(T.envMapMaxLod),_.push(T.envMapSize),_.push(T.mapUv),_.push(T.alphaMapUv),_.push(T.lightMapUv),_.push(T.aoMapUv),_.push(T.bumpMapUv),_.push(T.normalMapUv),_.push(T.displacementMapUv),_.push(T.emissiveMapUv),_.push(T.metalnessMapUv),_.push(T.roughnessMapUv),_.push(T.anisotropyMapUv),_.push(T.clearcoatMapUv),_.push(T.clearcoatNormalMapUv),_.push(T.clearcoatRoughnessMapUv),_.push(T.diffuseRoughnessMapUv),_.push(T.iridescenceMapUv),_.push(T.iridescenceThicknessMapUv),_.push(T.sheenColorMapUv),_.push(T.sheenRoughnessMapUv),_.push(T.specularMapUv),_.push(T.specularColorMapUv),_.push(T.specularIntensityMapUv),_.push(T.transmissionMapUv),_.push(T.thicknessMapUv),_.push(T.combine),_.push(T.fogExp2),_.push(T.sizeAttenuation),_.push(T.morphTargetsCount),_.push(T.numSunLights),_.push(T.numDirLights),_.push(T.numPointLights),_.push(T.numSpotLights),_.push(T.numSpotLightMaps),_.push(T.numHemiLights),_.push(T.numRectAreaLights),_.push(T.numSunLightShadows),_.push(T.numDirLightShadows),_.push(T.numPointLightShadows),_.push(T.numSpotLightShadows),_.push(T.numSpotLightShadowsWithMaps),_.push(T.numLightProbes),_.push(T.numLightProbeGrids),_.push(T.shadowMapType),_.push(T.toneMapping),_.push(T.numClippingPlanes),_.push(T.numClipIntersection),_.push(T.depthPacking)}function p(_,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),_.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),_.push(a.mask)}function y(_){let T=d[_.type],F;if(T){let R=En[T];F=ru.clone(R.uniforms)}else F=_.uniforms;return F}function b(_,T){let F=h.get(T);return F!==void 0?++F.usedTimes:(F=new _g(i,T,_,s),c.push(F),h.set(T,F)),F}function x(_){if(--_.usedTimes===0){let T=c.indexOf(_);c[T]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function A(_){o.remove(_)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:A,programs:c,dispose:w}}function Mg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Sg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function wu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Au(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,S,m,p){let y=i[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:S,renderOrder:d.renderOrder,z:m,group:p},i[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=a(d),y.groupOrder=S,y.renderOrder=d.renderOrder,y.z=m,y.group=p),t++,y}function l(d,f,g,S,m,p,y){y.reversedDepth===!0&&(m=-m);let b=o(d,f,g,S,m,p);g.transmission>0?n.push(b):g.transparent===!0?s.push(b):e.push(b)}function c(d,f,g,S,m,p){let y=o(d,f,g,S,m,p);g.transmission>0?n.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||Sg),n.length>1&&n.sort(f||wu),s.length>1&&s.sort(f||wu)}function u(){for(let d=t,f=i.length;d<f;d++){let g=i[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function bg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Au,i.set(n,[a])):s>=r.length?(a=new Au,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Tg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new kt};break;case"SpotLight":e={position:new U,direction:new U,color:new kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new kt,groundColor:new kt};break;case"RectAreaLight":e={color:new kt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new rt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ag=0;function Eg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Cg(i){let t=new Tg,e=wg(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new le,a=new le;function o(c){let h=0,u=0,d=0;for(let k=0;k<9;k++)n.probe[k].set(0,0,0);let f=0,g=0,S=0,m=0,p=0,y=0,b=0,x=0,A=0,w=0,_=0,T=0,F=0,R=0;c.sort(Eg);for(let k=0,q=c.length;k<q;k++){let I=c[k],H=I.color,Y=I.intensity,G=I.distance,nt=null;if(I.shadow&&I.shadow.map&&(I.shadow.map.texture.format===si?nt=I.shadow.map.texture:nt=I.shadow.map.depthTexture||I.shadow.map.texture),I.isAmbientLight)h+=H.r*Y,u+=H.g*Y,d+=H.b*Y;else if(I.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(I.sh.coefficients[W],Y);R++}else if(I.isSunLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,et=e.get(I);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),n.sunShadow[g]=et,n.sunShadowMap[g]=nt;let Tt=j.getViewportCount();for(let Ft=0;Ft<Tt;Ft++)n.sunShadowMatrix[S+Ft]=j.getMatrix(Ft),n.sunShadowCascade[S+Ft]=j._cascadeData[Ft];S+=Tt,g++}n.sun[f]=W,f++}else if(I.isDirectionalLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let j=I.shadow,et=e.get(I);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.directionalShadow[m]=et,n.directionalShadowMap[m]=nt,n.directionalShadowMatrix[m]=I.shadow.matrix,A++}n.directional[m]=W,m++}else if(I.isSpotLight){let W=t.get(I);W.position.setFromMatrixPosition(I.matrixWorld),W.color.copy(H).multiplyScalar(Y),W.distance=G,W.coneCos=Math.cos(I.angle),W.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),W.decay=I.decay,n.spot[y]=W;let j=I.shadow;if(I.map&&(n.spotLightMap[T]=I.map,T++,j.updateMatrices(I),I.castShadow&&F++),n.spotLightMatrix[y]=j.matrix,I.castShadow){let et=e.get(I);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,n.spotShadow[y]=et,n.spotShadowMap[y]=nt,_++}y++}else if(I.isRectAreaLight){let W=t.get(I);W.color.copy(H).multiplyScalar(Y),W.halfWidth.set(I.width*.5,0,0),W.halfHeight.set(0,I.height*.5,0),n.rectArea[b]=W,b++}else if(I.isPointLight){let W=t.get(I);if(W.color.copy(I.color).multiplyScalar(I.intensity),W.distance=I.distance,W.decay=I.decay,I.castShadow){let j=I.shadow,et=e.get(I);et.shadowIntensity=j.intensity,et.shadowBias=j.bias,et.shadowNormalBias=j.normalBias,et.shadowRadius=j.radius,et.shadowMapSize=j.mapSize,et.shadowCameraNear=j.camera.near,et.shadowCameraFar=j.camera.far,n.pointShadow[p]=et,n.pointShadowMap[p]=nt,n.pointShadowMatrix[p]=I.shadow.matrix,w++}n.point[p]=W,p++}else if(I.isHemisphereLight){let W=t.get(I);W.skyColor.copy(I.color).multiplyScalar(Y),W.groundColor.copy(I.groundColor).multiplyScalar(Y),n.hemi[x]=W,x++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Mt.LTC_FLOAT_1,n.rectAreaLTC2=Mt.LTC_FLOAT_2):(n.rectAreaLTC1=Mt.LTC_HALF_1,n.rectAreaLTC2=Mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.sunLength!==f||N.directionalLength!==m||N.pointLength!==p||N.spotLength!==y||N.rectAreaLength!==b||N.hemiLength!==x||N.numSunShadows!==g||N.numDirectionalShadows!==A||N.numPointShadows!==w||N.numSpotShadows!==_||N.numSpotMaps!==T||N.numLightProbes!==R)&&(n.sun.length=f,n.directional.length=m,n.spot.length=y,n.rectArea.length=b,n.point.length=p,n.hemi.length=x,n.sunShadow.length=g,n.sunShadowMap.length=g,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=_,n.spotShadowMap.length=_,n.spotLightMatrix.length=_+T-F,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=F,n.numLightProbes=R,N.sunLength=f,N.directionalLength=m,N.pointLength=p,N.spotLength=y,N.rectAreaLength=b,N.hemiLength=x,N.numSunShadows=g,N.numDirectionalShadows=A,N.numPointShadows=w,N.numSpotShadows=_,N.numSpotMaps=T,N.numLightProbes=R,n.version=Ag++)}function l(c,h){let u=0,d=0,f=0,g=0,S=0,m=0,p=h.matrixWorldInverse;for(let y=0,b=c.length;y<b;y++){let x=c[y];if(x.isSunLight){let A=n.sun[u];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(p),u++}else if(x.isDirectionalLight){let A=n.directional[d];A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),d++}else if(x.isSpotLight){let A=n.spot[g];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(p),A.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(p),g++}else if(x.isRectAreaLight){let A=n.rectArea[S];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(p),a.identity(),r.copy(x.matrixWorld),r.premultiply(p),a.extractRotation(r),A.halfWidth.set(x.width*.5,0,0),A.halfHeight.set(0,x.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),S++}else if(x.isPointLight){let A=n.point[f];A.position.setFromMatrixPosition(x.matrixWorld),A.position.applyMatrix4(p),f++}else if(x.isHemisphereLight){let A=n.hemi[m];A.direction.setFromMatrixPosition(x.matrixWorld),A.direction.transformDirection(p),m++}}}return{setup:o,setupView:l,state:n}}function Eu(i){let t=new Cg(i),e=[],n=[],s=[];function r(u){h.camera=u,e.length=0,n.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){n.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Rg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Eu(i),t.set(s,[o])):r>=a.length?(o=new Eu(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ig=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pg=`uniform sampler2D shadow_pass;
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
}`,Lg=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Dg=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],Cu=new le,Mr=new U,ac=new U;function Ng(i,t,e){let n=new Qn,s=new rt,r=new rt,a=new me,o=new Aa,l=new Ea,c={},h=e.maxTextureSize,u={[ii]:Pe,[Pe]:ii,[Tn]:Tn},d=new sn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new rt},radius:{value:4}},vertexShader:Ig,fragmentShader:Pg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new dn;g.setAttribute("position",new Xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new Ie(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ur;let p=this.type;this.render=function(w,_,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===gh&&(Bt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ur);let F=i.getRenderTarget(),R=i.getActiveCubeFace(),N=i.getActiveMipmapLevel(),k=i.state;k.setBlending(gi),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let q=p!==this.type;q&&_.traverse(function(I){I.material&&(Array.isArray(I.material)?I.material.forEach(H=>H.needsUpdate=!0):I.material.needsUpdate=!0)});for(let I=0,H=w.length;I<H;I++){let Y=w[I],G=Y.shadow;if(G===void 0){Bt("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let nt=G.getFrameExtents();s.multiply(nt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/nt.x),s.x=r.x*nt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/nt.y),s.y=r.y*nt.y,G.mapSize.y=r.y));let W=i.state.buffers.depth.getReversed();if(G.camera._reversedDepth=W,G.map===null||q===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===os){if(Y.isPointLight){Bt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Ke(s.x,s.y,{format:si,type:pn,minFilter:qe,magFilter:qe,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new Bn(s.x,s.y,rn),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=On,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Re,G.map.depthTexture.magFilter=Re}else Y.isPointLight?(G.map=new br(s.x),G.map.depthTexture=new Ws(s.x,fn)):(G.map=new Ke(s.x,s.y),G.map.depthTexture=new Bn(s.x,s.y,fn)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=On,this.type===ur?(G.map.depthTexture.compareFunction=W?Xl:Wl,G.map.depthTexture.minFilter=qe,G.map.depthTexture.magFilter=qe):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Re,G.map.depthTexture.magFilter=Re);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);let j=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,T);let et=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:T.layers;for(let Tt=0;Tt<j;Tt++){let Ft=G.getCamera(Tt);if(Y.isPointLight){let Z=G.camera,xt=G.matrix,wt=Y.distance||Z.far;wt!==Z.far&&(Z.far=wt,Z.updateProjectionMatrix()),Mr.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(Mr),ac.copy(Z.position),ac.add(Lg[Tt]),Z.up.copy(Dg[Tt]),Z.lookAt(ac),Z.updateMatrixWorld(),xt.makeTranslation(-Mr.x,-Mr.y,-Mr.z),Cu.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),G._frustum.setFromProjectionMatrix(Cu,Z.coordinateSystem,Z.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)i.setRenderTarget(G.map,Tt),i.clear();else{Tt===0&&(i.setRenderTarget(G.map),i.clear());let Z=G.getViewport(Tt);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),k.viewport(a)}n=G.getFrustum(Tt),x(_,T,Ft,Y,et,this.type)}G.isPointLightShadow!==!0&&this.type===os&&y(G,T),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(F,R,N)};function y(w,_){let T=t.update(S);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ke(s.x,s.y,{format:si,type:pn}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),d.uniforms.shadow_pass.value=w.map.depthTexture,d.uniforms.resolution.value.set(w.map.width,w.map.height),d.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(_,null,T,d,S,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(_,null,T,f,S,null)}function b(w,_,T,F){let R=null,N=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(N!==void 0)R=N;else if(R=T.isPointLight===!0?l:o,i.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let k=R.uuid,q=_.uuid,I=c[k];I===void 0&&(I={},c[k]=I);let H=I[q];H===void 0&&(H=R.clone(),I[q]=H,_.addEventListener("dispose",A)),R=H}if(R.visible=_.visible,R.wireframe=_.wireframe,F===os?R.side=_.shadowSide!==null?_.shadowSide:_.side:R.side=_.shadowSide!==null?_.shadowSide:u[_.side],R.alphaMap=_.alphaMap,R.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,R.map=_.map,R.clipShadows=_.clipShadows,R.clippingPlanes=_.clippingPlanes,R.clipIntersection=_.clipIntersection,R.displacementMap=_.displacementMap,R.displacementScale=_.displacementScale,R.displacementBias=_.displacementBias,R.wireframeLinewidth=_.wireframeLinewidth,R.linewidth=_.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let k=i.properties.get(R);k.light=T}return R}function x(w,_,T,F,R,N){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&N===os)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);let I=t.update(w),H=w.material;if(Array.isArray(H)){let Y=I.groups;for(let G=0,nt=Y.length;G<nt;G++){let W=Y[G],j=H[W.materialIndex];if(j&&j.visible){let et=b(w,j,F,N);w.onBeforeShadow(i,w,_,T,I,et,W),i.renderBufferDirect(T,null,I,et,w,W),w.onAfterShadow(i,w,_,T,I,et,W)}}}else if(H.visible){let Y=b(w,H,F,N);w.onBeforeShadow(i,w,_,T,I,Y,null),i.renderBufferDirect(T,null,I,Y,w,null),w.onAfterShadow(i,w,_,T,I,Y,null)}}let q=w.children;for(let I=0,H=q.length;I<H;I++)x(q[I],_,T,F,R,N)}function A(w){w.target.removeEventListener("dispose",A);for(let T in c){let F=c[T],R=w.target.uuid;R in F&&(F[R].dispose(),delete F[R])}}}function Ug(i,t){function e(){let C=!1,K=new me,X=null,dt=new me(0,0,0,0);return{setMask:function(at){X!==at&&!C&&(i.colorMask(at,at,at,at),X=at)},setLocked:function(at){C=at},setClear:function(at,ct,Pt,Yt,st){st===!0&&(at*=Yt,ct*=Yt,Pt*=Yt),K.set(at,ct,Pt,Yt),dt.equals(K)===!1&&(i.clearColor(at,ct,Pt,Yt),dt.copy(K))},reset:function(){C=!1,X=null,dt.set(-1,0,0,0)}}}function n(){let C=!1,K=!1,X=null,dt=null,at=null;return{setReversed:function(ct){if(K!==ct){let Pt=t.get("EXT_clip_control");ct?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT),K=ct;let Yt=at;at=null,this.setClear(Yt)}},getReversed:function(){return K},setTest:function(ct){ct?vt(i.DEPTH_TEST):Nt(i.DEPTH_TEST)},setMask:function(ct){X!==ct&&!C&&(i.depthMask(ct),X=ct)},setFunc:function(ct){if(K&&(ct=Jh[ct]),dt!==ct){switch(ct){case sa:i.depthFunc(i.NEVER);break;case ra:i.depthFunc(i.ALWAYS);break;case aa:i.depthFunc(i.LESS);break;case Hi:i.depthFunc(i.LEQUAL);break;case oa:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ca:i.depthFunc(i.GREATER);break;case ha:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=ct}},setLocked:function(ct){C=ct},setClear:function(ct){at!==ct&&(at=ct,K&&(ct=1-ct),i.clearDepth(ct))},reset:function(){C=!1,X=null,dt=null,at=null,K=!1}}}function s(){let C=!1,K=null,X=null,dt=null,at=null,ct=null,Pt=null,Yt=null,st=null;return{setTest:function(Lt){C||(Lt?vt(i.STENCIL_TEST):Nt(i.STENCIL_TEST))},setMask:function(Lt){K!==Lt&&!C&&(i.stencilMask(Lt),K=Lt)},setFunc:function(Lt,qt,yt){(X!==Lt||dt!==qt||at!==yt)&&(i.stencilFunc(Lt,qt,yt),X=Lt,dt=qt,at=yt)},setOp:function(Lt,qt,yt){(ct!==Lt||Pt!==qt||Yt!==yt)&&(i.stencilOp(Lt,qt,yt),ct=Lt,Pt=qt,Yt=yt)},setLocked:function(Lt){C=Lt},setClear:function(Lt){st!==Lt&&(i.clearStencil(Lt),st=Lt)},reset:function(){C=!1,K=null,X=null,dt=null,at=null,ct=null,Pt=null,Yt=null,st=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],S=null,m=!1,p=null,y=null,b=null,x=null,A=null,w=null,_=null,T=new kt(0,0,0),F=0,R=!1,N=null,k=null,q=null,I=null,H=null,Y=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,nt=0,W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(W)[1]),G=nt>=1):W.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),G=nt>=2);let j=null,et={},Tt=i.getParameter(i.SCISSOR_BOX),Ft=i.getParameter(i.VIEWPORT),Z=new me().fromArray(Tt),xt=new me().fromArray(Ft);function wt(C,K,X,dt){let at=new Uint8Array(4),ct=i.createTexture();i.bindTexture(C,ct),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pt=0;Pt<X;Pt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(K,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(K+Pt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return ct}let Dt={};Dt[i.TEXTURE_2D]=wt(i.TEXTURE_2D,i.TEXTURE_2D,1),Dt[i.TEXTURE_CUBE_MAP]=wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Dt[i.TEXTURE_2D_ARRAY]=wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Dt[i.TEXTURE_3D]=wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),vt(i.DEPTH_TEST),a.setFunc(Hi),bt(!1),_t(Tl),vt(i.CULL_FACE),ht(gi);function vt(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Nt(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function fe(C,K){return d[C]!==K?(i.bindFramebuffer(C,K),d[C]=K,C===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=K),C===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=K),!0):!1}function Ot(C,K){let X=g,dt=!1;if(C){X=f.get(K),X===void 0&&(X=[],f.set(K,X));let at=C.textures;if(X.length!==at.length||X[0]!==i.COLOR_ATTACHMENT0){for(let ct=0,Pt=at.length;ct<Pt;ct++)X[ct]=i.COLOR_ATTACHMENT0+ct;X.length=at.length,dt=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,dt=!0);dt&&i.drawBuffers(X)}function Jt(C){return S!==C?(i.useProgram(C),S=C,!0):!1}let Kt={[_i]:i.FUNC_ADD,[xh]:i.FUNC_SUBTRACT,[vh]:i.FUNC_REVERSE_SUBTRACT};Kt[yh]=i.MIN,Kt[Mh]=i.MAX;let tt={[Sh]:i.ZERO,[bh]:i.ONE,[Th]:i.SRC_COLOR,[Cl]:i.SRC_ALPHA,[Ih]:i.SRC_ALPHA_SATURATE,[Ch]:i.DST_COLOR,[Ah]:i.DST_ALPHA,[wh]:i.ONE_MINUS_SRC_COLOR,[Rl]:i.ONE_MINUS_SRC_ALPHA,[Rh]:i.ONE_MINUS_DST_COLOR,[Eh]:i.ONE_MINUS_DST_ALPHA,[Ph]:i.CONSTANT_COLOR,[Lh]:i.ONE_MINUS_CONSTANT_COLOR,[Dh]:i.CONSTANT_ALPHA,[Nh]:i.ONE_MINUS_CONSTANT_ALPHA};function ht(C,K,X,dt,at,ct,Pt,Yt,st,Lt){if(C===gi){m===!0&&(Nt(i.BLEND),m=!1);return}if(m===!1&&(vt(i.BLEND),m=!0),C!==_h){if(C!==p||Lt!==R){if((y!==_i||A!==_i)&&(i.blendEquation(i.FUNC_ADD),y=_i,A=_i),Lt)switch(C){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wl:i.blendFunc(i.ONE,i.ONE);break;case Al:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case El:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:zt("WebGLState: Invalid blending: ",C);break}else switch(C){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case wl:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Al:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case El:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",C);break}b=null,x=null,w=null,_=null,T.set(0,0,0),F=0,p=C,R=Lt}return}at=at||K,ct=ct||X,Pt=Pt||dt,(K!==y||at!==A)&&(i.blendEquationSeparate(Kt[K],Kt[at]),y=K,A=at),(X!==b||dt!==x||ct!==w||Pt!==_)&&(i.blendFuncSeparate(tt[X],tt[dt],tt[ct],tt[Pt]),b=X,x=dt,w=ct,_=Pt),(Yt.equals(T)===!1||st!==F)&&(i.blendColor(Yt.r,Yt.g,Yt.b,st),T.copy(Yt),F=st),p=C,R=!1}function ot(C,K){C.side===Tn?Nt(i.CULL_FACE):vt(i.CULL_FACE);let X=C.side===Pe;K&&(X=!X),bt(X),C.blending===ls&&C.transparent===!1?ht(gi):ht(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let dt=C.stencilWrite;o.setTest(dt),dt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),It(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?vt(i.SAMPLE_ALPHA_TO_COVERAGE):Nt(i.SAMPLE_ALPHA_TO_COVERAGE)}function bt(C){N!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),N=C)}function _t(C){C!==ph?(vt(i.CULL_FACE),C!==k&&(C===Tl?i.cullFace(i.BACK):C===mh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Nt(i.CULL_FACE),k=C}function Wt(C){C!==q&&(G&&i.lineWidth(C),q=C)}function It(C,K,X){C?(vt(i.POLYGON_OFFSET_FILL),(I!==K||H!==X)&&(I=K,H=X,a.getReversed()&&(K=-K,X=-X),i.polygonOffset(K,X))):Nt(i.POLYGON_OFFSET_FILL)}function Qt(C){C?vt(i.SCISSOR_TEST):Nt(i.SCISSOR_TEST)}function jt(C){C===void 0&&(C=i.TEXTURE0+Y-1),j!==C&&(i.activeTexture(C),j=C)}function re(C,K,X){X===void 0&&(j===null?X=i.TEXTURE0+Y-1:X=j);let dt=et[X];dt===void 0&&(dt={type:void 0,texture:void 0},et[X]=dt),(dt.type!==C||dt.texture!==K)&&(j!==X&&(i.activeTexture(X),j=X),i.bindTexture(C,K||Dt[C]),dt.type=C,dt.texture=K)}function L(){let C=et[j];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ve(){try{i.compressedTexImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function $t(){try{i.compressedTexImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function he(){try{i.texSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function pt(){try{i.texSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function xe(){try{i.compressedTexSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Ut(){try{i.compressedTexSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function Gt(){try{i.texStorage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function E(){try{i.texStorage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function v(){try{i.texImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function B(){try{i.texImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function it(C){return u[C]!==void 0?u[C]:i.getParameter(C)}function Q(C,K){u[C]!==K&&(i.pixelStorei(C,K),u[C]=K)}function lt(C){Z.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function mt(C){xt.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),xt.copy(C))}function J(C,K){let X=c.get(K);X===void 0&&(X=new WeakMap,c.set(K,X));let dt=X.get(C);dt===void 0&&(dt=i.getUniformBlockIndex(K,C.name),i.uniformBlockBinding(K,dt,dt),X.set(C,dt))}function $(C,K,X){let at=c.get(K).get(C);l[at]!==X&&(i.bindBufferBase(i.UNIFORM_BUFFER,at,X),l[at]=X)}function ut(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},u={},j=null,et={},d={},l={},f=new WeakMap,g=[],S=null,m=!1,p=null,y=null,b=null,x=null,A=null,w=null,_=null,T=new kt(0,0,0),F=0,R=!1,N=null,k=null,q=null,I=null,H=null,Z.set(0,0,i.canvas.width,i.canvas.height),xt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:vt,disable:Nt,bindFramebuffer:fe,drawBuffers:Ot,useProgram:Jt,setBlending:ht,setMaterial:ot,setFlipSided:bt,setCullFace:_t,setLineWidth:Wt,setPolygonOffset:It,setScissorTest:Qt,activeTexture:jt,bindTexture:re,unbindTexture:L,compressedTexImage2D:ve,compressedTexImage3D:$t,texImage2D:v,texImage3D:B,pixelStorei:Q,getParameter:it,updateUBOMapping:J,uniformBlockBinding:$,texStorage2D:Gt,texStorage3D:E,texSubImage2D:he,texSubImage3D:pt,compressedTexSubImage2D:xe,compressedTexSubImage3D:Ut,scissor:lt,viewport:mt,reset:ut}}function Fg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new rt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,S=new FinalizationRegistry(E=>g.delete(E)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(E,v){return m?new OffscreenCanvas(E,v):qi("canvas")}function y(E,v,B){let it=1,Q=Gt(E);if((Q.width>B||Q.height>B)&&(it=B/Math.max(Q.width,Q.height)),it<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let lt=Math.floor(it*Q.width),mt=Math.floor(it*Q.height);d===void 0&&(d=p(lt,mt));let J=v?p(lt,mt):d;return J.width=lt,J.height=mt,J.getContext("2d").drawImage(E,0,0,lt,mt),Bt("WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+lt+"x"+mt+")."),J}else return"data"in E&&Bt("WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),E;return E}function b(E){return E.generateMipmaps}function x(E){i.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(E,v,B,it,Q,lt=!1){if(E!==null){if(i[E]!==void 0)return i[E];Bt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let mt;it&&(mt=t.get("EXT_texture_norm16"),mt||Bt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=v;if(v===i.RED&&(B===i.FLOAT&&(J=i.R32F),B===i.HALF_FLOAT&&(J=i.R16F),B===i.UNSIGNED_BYTE&&(J=i.R8),B===i.UNSIGNED_SHORT&&mt&&(J=mt.R16_EXT),B===i.SHORT&&mt&&(J=mt.R16_SNORM_EXT)),v===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.R8UI),B===i.UNSIGNED_SHORT&&(J=i.R16UI),B===i.UNSIGNED_INT&&(J=i.R32UI),B===i.BYTE&&(J=i.R8I),B===i.SHORT&&(J=i.R16I),B===i.INT&&(J=i.R32I)),v===i.RG&&(B===i.FLOAT&&(J=i.RG32F),B===i.HALF_FLOAT&&(J=i.RG16F),B===i.UNSIGNED_BYTE&&(J=i.RG8),B===i.UNSIGNED_SHORT&&mt&&(J=mt.RG16_EXT),B===i.SHORT&&mt&&(J=mt.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RG8UI),B===i.UNSIGNED_SHORT&&(J=i.RG16UI),B===i.UNSIGNED_INT&&(J=i.RG32UI),B===i.BYTE&&(J=i.RG8I),B===i.SHORT&&(J=i.RG16I),B===i.INT&&(J=i.RG32I)),v===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGB8UI),B===i.UNSIGNED_SHORT&&(J=i.RGB16UI),B===i.UNSIGNED_INT&&(J=i.RGB32UI),B===i.BYTE&&(J=i.RGB8I),B===i.SHORT&&(J=i.RGB16I),B===i.INT&&(J=i.RGB32I)),v===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),B===i.UNSIGNED_INT&&(J=i.RGBA32UI),B===i.BYTE&&(J=i.RGBA8I),B===i.SHORT&&(J=i.RGBA16I),B===i.INT&&(J=i.RGBA32I)),v===i.RGB&&(B===i.UNSIGNED_SHORT&&mt&&(J=mt.RGB16_EXT),B===i.SHORT&&mt&&(J=mt.RGB16_SNORM_EXT),B===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),B===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),v===i.RGBA){let $=lt?Is:ne.getTransfer(Q);B===i.FLOAT&&(J=i.RGBA32F),B===i.HALF_FLOAT&&(J=i.RGBA16F),B===i.UNSIGNED_BYTE&&(J=$===oe?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT&&mt&&(J=mt.RGBA16_EXT),B===i.SHORT&&mt&&(J=mt.RGBA16_SNORM_EXT),B===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function _(E,v){let B;return E?v===null||v===fn||v===vi?B=i.DEPTH24_STENCIL8:v===rn?B=i.DEPTH32F_STENCIL8:v===hs&&(B=i.DEPTH24_STENCIL8,Bt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===fn||v===vi?B=i.DEPTH_COMPONENT24:v===rn?B=i.DEPTH_COMPONENT32F:v===hs&&(B=i.DEPTH_COMPONENT16),B}function T(E,v){return b(E)===!0||E.isFramebufferTexture&&E.minFilter!==Re&&E.minFilter!==qe?Math.log2(Math.max(v.width,v.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?v.mipmaps.length:1}function F(E){let v=new WeakRef(E);n.get(E).__ref=v,g.add(v),S.register(E,v,v)}function R(E){let v=n.get(E).__ref;v!==void 0&&(g.delete(v),S.unregister(v))}function N(E){q(E.target)}function k(E){I(E.target)}function q(E){E.removeEventListener("dispose",N),R(E),Y(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function I(E){E.removeEventListener("dispose",k),R(E),nt(E)}function H(){for(let E of g){let v=E.deref();v!==void 0&&(v.isRenderTarget===!0?I(v):q(v))}g.clear(),u.clear()}function Y(E){let v=n.get(E);if(v.__webglInit===void 0)return;let B=E.source,it=f.get(B);if(it){let Q=it[v.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&G(E),Object.keys(it).length===0&&f.delete(B)}n.remove(E)}function G(E){let v=n.get(E);i.deleteTexture(v.__webglTexture);let B=E.source,it=f.get(B);delete it[v.__cacheKey],a.memory.textures--}function nt(E){let v=n.get(E);v.__depthDisposeCallback&&v.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&q(B),E.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(v.__webglFramebuffer[Q]))for(let lt=0;lt<v.__webglFramebuffer[Q].length;lt++)i.deleteFramebuffer(v.__webglFramebuffer[Q][lt]);else i.deleteFramebuffer(v.__webglFramebuffer[Q]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[Q])}else{if(Array.isArray(v.__webglFramebuffer))for(let Q=0;Q<v.__webglFramebuffer.length;Q++)i.deleteFramebuffer(v.__webglFramebuffer[Q]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let Q=0;Q<v.__webglColorRenderbuffer.length;Q++)v.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[Q]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let it=E.textures;for(let Q=0,lt=it.length;Q<lt;Q++){let mt=n.get(it[Q]);mt.__webglTexture&&(i.deleteTexture(mt.__webglTexture),a.memory.textures--),n.remove(it[Q])}n.remove(E)}let W=0;function j(){W=0}function et(){return W}function Tt(E){W=E}function Ft(){let E=W;return E>=s.maxTextures&&Bt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),W+=1,E}function Z(E){let v=[];return v.push(E.wrapS),v.push(E.wrapT),v.push(E.wrapR||0),v.push(E.magFilter),v.push(E.minFilter),v.push(E.anisotropy),v.push(E.internalFormat),v.push(E.format),v.push(E.type),v.push(E.generateMipmaps),v.push(E.mipmapsAutoUpdate),v.push(E.premultiplyAlpha),v.push(E.flipY),v.push(E.unpackAlignment),v.push(E.colorSpace),v.join()}function xt(E,v){let B=n.get(E);if(E.isVideoTexture&&xe(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let it=E.image;if(it===null)Bt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Bt("WebGLRenderer: Texture marked for update but image is incomplete");else{ot(B,E,v);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+v)}function wt(E,v){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){ot(B,E,v);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+v)}function Dt(E,v){let B=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){ot(B,E,v);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+v)}function vt(E,v){let B=n.get(E);if(E.version>0&&B.__version!==E.version){bt(B,E,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+v)}let Nt={[Wi]:i.REPEAT,[xn]:i.CLAMP_TO_EDGE,[ua]:i.MIRRORED_REPEAT},fe={[Re]:i.NEAREST,[Oh]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[qe]:i.LINEAR,[Ha]:i.LINEAR_MIPMAP_NEAREST,[zn]:i.LINEAR_MIPMAP_LINEAR},Ot={[Gh]:i.NEVER,[ql]:i.ALWAYS,[Vh]:i.LESS,[Wl]:i.LEQUAL,[Hh]:i.EQUAL,[Xl]:i.GEQUAL,[Wh]:i.GREATER,[Xh]:i.NOTEQUAL};function Jt(E,v){if(v.type===rn&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===qe||v.magFilter===Ha||v.magFilter===fr||v.magFilter===zn||v.minFilter===qe||v.minFilter===Ha||v.minFilter===fr||v.minFilter===zn)&&Bt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,Nt[v.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,Nt[v.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,Nt[v.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,fe[v.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,fe[v.minFilter]),v.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,Ot[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Re||v.minFilter!==fr&&v.minFilter!==zn||v.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function Kt(E,v){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,v.addEventListener("dispose",N),F(v));let it=v.source,Q=f.get(it);Q===void 0&&(Q={},f.set(it,Q));let lt=Z(v);if(lt!==E.__cacheKey){Q[lt]===void 0&&(Q[lt]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),Q[lt].usedTimes++;let mt=Q[E.__cacheKey];mt!==void 0&&(Q[E.__cacheKey].usedTimes--,mt.usedTimes===0&&G(v)),E.__cacheKey=lt,E.__webglTexture=Q[lt].texture}return B}function tt(E,v,B){return Math.floor(Math.floor(E/B)/v)}function ht(E,v,B,it){let lt=E.updateRanges;if(lt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,B,it,v.data);else{lt.sort((C,K)=>C.start-K.start);let mt=0;for(let C=1;C<lt.length;C++){let K=lt[mt],X=lt[C],dt=K.start+K.count,at=tt(X.start,v.width,4),ct=tt(K.start,v.width,4);X.start<=dt+1&&at===ct&&tt(X.start+X.count-1,v.width,4)===at?K.count=Math.max(K.count,X.start+X.count-K.start):(++mt,lt[mt]=X)}lt.length=mt+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),$=e.getParameter(i.UNPACK_SKIP_PIXELS),ut=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let C=0,K=lt.length;C<K;C++){let X=lt[C],dt=Math.floor(X.start/4),at=Math.ceil(X.count/4),ct=dt%v.width,Pt=Math.floor(dt/v.width),Yt=at,st=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ct),e.pixelStorei(i.UNPACK_SKIP_ROWS,Pt),e.texSubImage2D(i.TEXTURE_2D,0,ct,Pt,Yt,st,B,it,v.data)}E.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,$),e.pixelStorei(i.UNPACK_SKIP_ROWS,ut)}}function ot(E,v,B){let it=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(it=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(it=i.TEXTURE_3D);let Q=Kt(E,v),lt=v.source;e.bindTexture(it,E.__webglTexture,i.TEXTURE0+B);let mt=n.get(lt);if(lt.version!==mt.__version||Q===!0){if(e.activeTexture(i.TEXTURE0+B),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let st=ne.getPrimaries(ne.workingColorSpace),Lt=v.colorSpace===Gn?null:ne.getPrimaries(v.colorSpace),qt=v.colorSpace===Gn||st===Lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,qt)}e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let $=y(v.image,!1,s.maxTextureSize);$=Ut(v,$);let ut=r.convert(v.format,v.colorSpace),C=r.convert(v.type),K=w(v.internalFormat,ut,C,v.normalized,v.colorSpace,v.isVideoTexture);Jt(it,v);let X,dt=v.mipmaps,at=v.isVideoTexture!==!0,ct=mt.__version===void 0||Q===!0,Pt=lt.dataReady,Yt=T(v,$);if(v.isDepthTexture)K=_(v.format===kn,v.type),ct&&(at?e.texStorage2D(i.TEXTURE_2D,1,K,$.width,$.height):e.texImage2D(i.TEXTURE_2D,0,K,$.width,$.height,0,ut,C,null));else if(v.isDataTexture)if(dt.length>0){at&&ct&&e.texStorage2D(i.TEXTURE_2D,Yt,K,dt[0].width,dt[0].height);for(let st=0,Lt=dt.length;st<Lt;st++)X=dt[st],at?Pt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,X.width,X.height,ut,C,X.data):e.texImage2D(i.TEXTURE_2D,st,K,X.width,X.height,0,ut,C,X.data);v.generateMipmaps=!1}else at?(ct&&e.texStorage2D(i.TEXTURE_2D,Yt,K,$.width,$.height),Pt&&ht(v,$,ut,C)):e.texImage2D(i.TEXTURE_2D,0,K,$.width,$.height,0,ut,C,$.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){at&&ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,K,dt[0].width,dt[0].height,$.depth);for(let st=0,Lt=dt.length;st<Lt;st++)if(X=dt[st],v.format!==mn)if(ut!==null)if(at){if(Pt)if(v.layerUpdates.size>0){let qt=jl(X.width,X.height,v.format,v.type);for(let yt of v.layerUpdates){let ce=X.data.subarray(yt*qt/X.data.BYTES_PER_ELEMENT,(yt+1)*qt/X.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,yt,X.width,X.height,1,ut,ce)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,X.width,X.height,$.depth,ut,X.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,st,K,X.width,X.height,$.depth,0,X.data,0,0);else Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else at?Pt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,st,0,0,0,X.width,X.height,$.depth,ut,C,X.data):e.texImage3D(i.TEXTURE_2D_ARRAY,st,K,X.width,X.height,$.depth,0,ut,C,X.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{at&&ct&&e.texStorage2D(i.TEXTURE_2D,Yt,K,dt[0].width,dt[0].height);for(let st=0,Lt=dt.length;st<Lt;st++)X=dt[st],v.format!==mn?ut!==null?at?Pt&&e.compressedTexSubImage2D(i.TEXTURE_2D,st,0,0,X.width,X.height,ut,X.data):e.compressedTexImage2D(i.TEXTURE_2D,st,K,X.width,X.height,0,X.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):at?Pt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,X.width,X.height,ut,C,X.data):e.texImage2D(i.TEXTURE_2D,st,K,X.width,X.height,0,ut,C,X.data)}else if(v.isDataArrayTexture)if(at){if(ct&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Yt,K,$.width,$.height,$.depth),Pt)if(v.layerUpdates.size>0){let st=jl($.width,$.height,v.format,v.type);for(let Lt of v.layerUpdates){let qt=$.data.subarray(Lt*st/$.data.BYTES_PER_ELEMENT,(Lt+1)*st/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Lt,$.width,$.height,1,ut,C,qt)}v.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,ut,C,$.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,K,$.width,$.height,$.depth,0,ut,C,$.data);else if(v.isData3DTexture)at?(ct&&e.texStorage3D(i.TEXTURE_3D,Yt,K,$.width,$.height,$.depth),Pt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,ut,C,$.data)):e.texImage3D(i.TEXTURE_3D,0,K,$.width,$.height,$.depth,0,ut,C,$.data);else if(v.isFramebufferTexture){if(ct)if(at)e.texStorage2D(i.TEXTURE_2D,Yt,K,$.width,$.height);else{let st=$.width,Lt=$.height;for(let qt=0;qt<Yt;qt++)e.texImage2D(i.TEXTURE_2D,qt,K,st,Lt,0,ut,C,null),st>>=1,Lt>>=1}}else if(v.isHTMLTexture){if("texElementImage2D"in i){let st=i.canvas;if(st.hasAttribute("layoutsubtree")||st.setAttribute("layoutsubtree","true"),$.parentNode!==st){st.appendChild($),u.add(v),st.onpaint=Lt=>{let qt=Lt.changedElements;for(let yt of u)qt.includes(yt.image)&&(yt.needsUpdate=!0)},st.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,$);else{let qt=i.RGBA,yt=i.RGBA,ce=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,qt,yt,ce,$)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(dt.length>0){if(at&&ct){let st=Gt(dt[0]);e.texStorage2D(i.TEXTURE_2D,Yt,K,st.width,st.height)}for(let st=0,Lt=dt.length;st<Lt;st++)X=dt[st],at?Pt&&e.texSubImage2D(i.TEXTURE_2D,st,0,0,ut,C,X):e.texImage2D(i.TEXTURE_2D,st,K,ut,C,X);v.generateMipmaps=!1}else if(at){if(ct){let st=Gt($);e.texStorage2D(i.TEXTURE_2D,Yt,K,st.width,st.height)}Pt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,C,$)}else e.texImage2D(i.TEXTURE_2D,0,K,ut,C,$);b(v)&&v.mipmapsAutoUpdate===!0&&x(it),mt.__version=lt.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function bt(E,v,B){if(v.image.length!==6)return;let it=Kt(E,v),Q=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+B);let lt=n.get(Q);if(Q.version!==lt.__version||it===!0){e.activeTexture(i.TEXTURE0+B);let mt=ne.getPrimaries(ne.workingColorSpace),J=v.colorSpace===Gn?null:ne.getPrimaries(v.colorSpace),$=v.colorSpace===Gn||mt===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let ut=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,K=[];for(let yt=0;yt<6;yt++)!ut&&!C?K[yt]=y(v.image[yt],!0,s.maxCubemapSize):K[yt]=C?v.image[yt].image:v.image[yt],K[yt]=Ut(v,K[yt]);let X=K[0],dt=r.convert(v.format,v.colorSpace),at=r.convert(v.type),ct=w(v.internalFormat,dt,at,v.normalized,v.colorSpace),Pt=v.isVideoTexture!==!0,Yt=lt.__version===void 0||it===!0,st=Q.dataReady,Lt=T(v,X);Jt(i.TEXTURE_CUBE_MAP,v);let qt;if(v.isDepthTexture){if(ct=_(v.format===kn,v.type),Yt)if(Pt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ct,X.width,X.height);else for(let yt=0;yt<6;yt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ct,X.width,X.height,0,dt,at,null)}else if(ut){Pt&&Yt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ct,X.width,X.height);for(let yt=0;yt<6;yt++){qt=K[yt].mipmaps;for(let ce=0;ce<qt.length;ce++){let we=qt[ce];v.format!==mn?dt!==null?Pt?st&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,0,0,we.width,we.height,dt,we.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,ct,we.width,we.height,0,we.data):Bt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,0,0,we.width,we.height,dt,at,we.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce,ct,we.width,we.height,0,dt,at,we.data)}}}else{if(qt=v.mipmaps,Pt&&Yt){qt.length>0&&Lt++;let yt=Gt(K[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Lt,ct,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(C){Pt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,K[yt].width,K[yt].height,dt,at,K[yt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ct,K[yt].width,K[yt].height,0,dt,at,K[yt].data);for(let ce=0;ce<qt.length;ce++){let Vn=qt[ce].image[yt].image;Pt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,0,0,Vn.width,Vn.height,dt,at,Vn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,ct,Vn.width,Vn.height,0,dt,at,Vn.data)}}else{Pt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,dt,at,K[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ct,dt,at,K[yt]);for(let ce=0;ce<qt.length;ce++){let we=qt[ce];Pt?st&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,0,0,dt,at,we.image[yt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,ce+1,ct,dt,at,we.image[yt])}}}b(v)&&v.mipmapsAutoUpdate===!0&&x(i.TEXTURE_CUBE_MAP),lt.__version=Q.version,v.onUpdate&&v.onUpdate(v)}E.__version=v.version}function _t(E,v,B,it,Q,lt){let mt=r.convert(B.format,B.colorSpace),J=r.convert(B.type),$=w(B.internalFormat,mt,J,B.normalized,B.colorSpace),ut=n.get(v),C=n.get(B);if(C.__renderTarget=v,!ut.__hasExternalTextures){let K=Math.max(1,v.width>>lt),X=Math.max(1,v.height>>lt);Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?e.texImage3D(Q,lt,$,K,X,v.depth,0,mt,J,null):e.texImage2D(Q,lt,$,K,X,0,mt,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,it,Q,C.__webglTexture,0,he(v)):(Q===i.TEXTURE_2D||Q>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,it,Q,C.__webglTexture,lt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Wt(E,v,B){if(i.bindRenderbuffer(i.RENDERBUFFER,E),v.depthBuffer){let it=v.depthTexture,Q=it&&it.isDepthTexture?it.type:null,lt=_(v.stencilBuffer,Q),mt=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(v),lt,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(v),lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,mt,i.RENDERBUFFER,E)}else{let it=v.textures;for(let Q=0;Q<it.length;Q++){let lt=it[Q],mt=r.convert(lt.format,lt.colorSpace),J=r.convert(lt.type),$=w(lt.internalFormat,mt,J,lt.normalized,lt.colorSpace);pt(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,he(v),$,v.width,v.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,he(v),$,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,$,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function It(E,v,B){let it=v.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let Q=n.get(v.depthTexture);Q.__renderTarget=v;let lt=it?v.depthTexture.image[0]:v.depthTexture.image;(!Q.__webglTexture||lt.width!==v.width||lt.height!==v.height)&&(lt.width=v.width,lt.height=v.height,v.depthTexture.needsUpdate=!0),it?vt(v.depthTexture,0):xt(v.depthTexture,0);let mt=Q.__webglTexture,J=he(v),$=it?i.TEXTURE_CUBE_MAP_POSITIVE_X+B:i.TEXTURE_2D,ut=v.depthTexture.format===kn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===On)pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,$,mt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ut,$,mt,0);else if(v.depthTexture.format===kn)pt(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ut,$,mt,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ut,$,mt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Qt(E){let v=n.get(E),B=E.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==E.depthTexture){let it=E.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),it){let Q=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,it.removeEventListener("dispose",Q)};it.addEventListener("dispose",Q),v.__depthDisposeCallback=Q}v.__boundDepthTexture=it}if(E.depthTexture&&!v.__autoAllocateDepthBuffer)if(B)for(let it=0;it<6;it++)It(v.__webglFramebuffer[it],E,it);else E.texture.mipmaps.length>0?It(v.__webglFramebuffer[0],E,0):It(v.__webglFramebuffer,E,0);else if(B){v.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[it]),v.__webglDepthbuffer[it]===void 0)v.__webglDepthbuffer[it]=i.createRenderbuffer(),Wt(v.__webglDepthbuffer[it],E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer[it];i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),Wt(v.__webglDepthbuffer,E,!1);else{let Q=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,lt=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,lt),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,lt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function jt(E,v,B){let it=n.get(E);v!==void 0&&_t(it.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&Qt(E)}function re(E){let v=E.texture,B=n.get(E),it=n.get(v);E.addEventListener("dispose",k),F(E);let Q=E.textures,lt=E.isWebGLCubeRenderTarget===!0,mt=Q.length>1;if(mt||(it.__webglTexture===void 0&&(it.__webglTexture=i.createTexture()),it.__version=v.version,a.memory.textures++),lt){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(v.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let $=0;$<v.mipmaps.length;$++)B.__webglFramebuffer[J][$]=i.createFramebuffer()}else B.__webglFramebuffer[J]=i.createFramebuffer()}else{if(v.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<v.mipmaps.length;J++)B.__webglFramebuffer[J]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(mt)for(let J=0,$=Q.length;J<$;J++){let ut=n.get(Q[J]);ut.__webglTexture===void 0&&(ut.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&pt(E)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<Q.length;J++){let $=Q[J];B.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let ut=r.convert($.format,$.colorSpace),C=r.convert($.type),K=w($.internalFormat,ut,C,$.normalized,$.colorSpace,E.isXRRenderTarget===!0),X=he(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,X,K,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,B.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),Wt(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(lt){e.bindTexture(i.TEXTURE_CUBE_MAP,it.__webglTexture),Jt(i.TEXTURE_CUBE_MAP,v);for(let J=0;J<6;J++)if(v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)_t(B.__webglFramebuffer[J][$],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,$);else _t(B.__webglFramebuffer[J],E,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(v)?x(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}else if(mt){for(let J=0,$=Q.length;J<$;J++){let ut=Q[J],C=n.get(ut),K=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(K,C.__webglTexture),Jt(K,ut),_t(B.__webglFramebuffer,E,ut,i.COLOR_ATTACHMENT0+J,K,0),b(ut)&&x(K)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,it.__webglTexture),Jt(J,v),v.mipmaps.length>0)for(let $=0;$<v.mipmaps.length;$++)_t(B.__webglFramebuffer[$],E,v,i.COLOR_ATTACHMENT0,J,$);else _t(B.__webglFramebuffer,E,v,i.COLOR_ATTACHMENT0,J,0);b(v)?x(J):v.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&Qt(E)}function L(E){let v=E.textures;for(let B=0,it=v.length;B<it;B++){let Q=v[B];if(b(Q)&&Q.mipmapsAutoUpdate===!0){let lt=A(E),mt=n.get(Q).__webglTexture;e.bindTexture(lt,mt),x(lt),e.unbindTexture()}}}let ve=[];function $t(E){if(E.samples>0){if(pt(E)===!1){let v=E.textures,B=E.width,it=E.height,Q=i.COLOR_BUFFER_BIT,lt=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,mt=n.get(E),J=v.length>1;if(J)for(let ut=0;ut<v.length;ut++)e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,mt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglFramebuffer);for(let ut=0;ut<v.length;ut++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(Q|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(Q|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ut]);let C=n.get(v[ut]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,C,0)}i.blitFramebuffer(0,0,B,it,0,0,B,it,Q,i.NEAREST),l===!0&&(ve.length=0,ve.push(i.COLOR_ATTACHMENT0+ut),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&ve.push(lt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ve))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ut=0;ut<v.length;ut++){e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,mt.__webglColorRenderbuffer[ut]);let C=n.get(v[ut]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,mt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,C,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,mt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let v=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function he(E){return Math.min(s.maxSamples,E.samples)}function pt(E){let v=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function xe(E){let v=a.render.frame;h.get(E)!==v&&(h.set(E,v),E.update())}function Ut(E,v){let B=E.colorSpace,it=E.format,Q=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==Rs&&B!==Gn&&(ne.getTransfer(B)===oe?(it!==mn||Q!==Ye)&&Bt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",B)),v}function Gt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=Ft,this.resetTextureUnits=j,this.getTextureUnits=et,this.setTextureUnits=Tt,this.setTexture2D=xt,this.setTexture2DArray=wt,this.setTexture3D=Dt,this.setTextureCube=vt,this.rebindTextures=jt,this.setupRenderTarget=re,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=$t,this.setupDepthRenderbuffer=Qt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=pt,this.dispose=H}function Og(i,t){function e(n,s=Gn){let r,a=ne.getTransfer(s);if(n===Ye)return i.UNSIGNED_BYTE;if(n===Xa)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qa)return i.UNSIGNED_SHORT_5_5_5_1;if(n===kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Gl)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Bl)return i.BYTE;if(n===zl)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===Wa)return i.INT;if(n===fn)return i.UNSIGNED_INT;if(n===rn)return i.FLOAT;if(n===pn)return i.HALF_FLOAT;if(n===Vl)return i.ALPHA;if(n===Hl)return i.RGB;if(n===mn)return i.RGBA;if(n===On)return i.DEPTH_COMPONENT;if(n===kn)return i.DEPTH_STENCIL;if(n===Ya)return i.RED;if(n===Za)return i.RED_INTEGER;if(n===si)return i.RG;if(n===Ja)return i.RG_INTEGER;if(n===$a)return i.RGBA_INTEGER;if(n===pr||n===mr||n===gr||n===_r)if(a===oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===mr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===gr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===_r)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ka||n===Qa||n===ja||n===to)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ka)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Qa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===to)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===eo||n===no||n===io||n===so||n===ro||n===xr||n===ao)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===eo||n===no)return a===oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===io)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===so)return r.COMPRESSED_R11_EAC;if(n===ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===xr)return r.COMPRESSED_RG11_EAC;if(n===ao)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go||n===_o||n===xo||n===vo||n===yo||n===Mo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===oo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===co)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ho)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===uo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===fo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===po)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===mo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===go)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===_o)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Mo)return a===oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===So||n===bo||n===To)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===So)return a===oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===bo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===To)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wo||n===Ao||n===vr||n===Eo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===wo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Ao)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===vr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zg=`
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

}`,fc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Xs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new sn({vertexShader:Bg,fragmentShader:zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ie(new jn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pc=class extends vn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,S=typeof XRWebGLBinding<"u",m=new fc,p={},y=e.getContextAttributes(),b=null,x=null,A=[],w=[],_=new rt,T=null,F=null,R=new We;R.viewport=new me;let N=new We;N.viewport=new me;let k=[R,N],q=new Ba,I=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let xt=A[Z];return xt===void 0&&(xt=new $i,A[Z]=xt),xt.getTargetRaySpace()},this.getControllerGrip=function(Z){let xt=A[Z];return xt===void 0&&(xt=new $i,A[Z]=xt),xt.getGripSpace()},this.getHand=function(Z){let xt=A[Z];return xt===void 0&&(xt=new $i,A[Z]=xt),xt.getHandSpace()};function Y(Z){let xt=w.indexOf(Z.inputSource);if(xt===-1)return;let wt=A[xt];wt!==void 0&&(wt.update(Z.inputSource,Z.frame,c||a),wt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function G(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",nt);for(let Z=0;Z<A.length;Z++){let xt=w[Z];xt!==null&&(w[Z]=null,A[Z].disconnect(xt))}I=null,H=null,m.reset();for(let Z in p)delete p[Z];if(t.setRenderTarget(b),f=null,d=null,u=null,s=null,x=null,Ft.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(_.width,_.height,!1),F!==null){let Z=F.camera;Z.fov=F.fov,Z.zoom=F.zoom,Z.updateProjectionMatrix(),F=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,n.isPresenting===!0&&Bt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,n.isPresenting===!0&&Bt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&S&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",G),s.addEventListener("inputsourceschange",nt),y.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(_),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let wt=null,Dt=null,vt=null;y.depth&&(vt=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,wt=y.stencil?kn:On,Dt=y.stencil?vi:fn);let Nt={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Nt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ke(d.textureWidth,d.textureHeight,{format:mn,type:Ye,depthTexture:new Bn(d.textureWidth,d.textureHeight,Dt,void 0,void 0,void 0,void 0,void 0,void 0,wt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let wt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,wt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ke(f.framebufferWidth,f.framebufferHeight,{format:mn,type:Ye,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ft.setContext(s),Ft.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(Z){for(let xt=0;xt<Z.removed.length;xt++){let wt=Z.removed[xt],Dt=w.indexOf(wt);Dt>=0&&(w[Dt]=null,A[Dt].disconnect(wt))}for(let xt=0;xt<Z.added.length;xt++){let wt=Z.added[xt],Dt=w.indexOf(wt);if(Dt===-1){for(let Nt=0;Nt<A.length;Nt++)if(Nt>=w.length){w.push(wt),Dt=Nt;break}else if(w[Nt]===null){w[Nt]=wt,Dt=Nt;break}if(Dt===-1)break}let vt=A[Dt];vt&&vt.connect(wt)}}function W(Z,xt){xt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(xt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let xt=Z.near,wt=Z.far;m.texture!==null&&(m.depthNear>0&&(xt=m.depthNear),m.depthFar>0&&(wt=m.depthFar)),q.near=N.near=R.near=xt,q.far=N.far=R.far=wt,(I!==q.near||H!==q.far)&&(s.updateRenderState({depthNear:q.near,depthFar:q.far}),I=q.near,H=q.far),q.layers.mask=Z.layers.mask|6,R.layers.mask=q.layers.mask&-5,N.layers.mask=q.layers.mask&-3;let Dt=Z.parent,vt=q.cameras;W(q,Dt);for(let Nt=0;Nt<vt.length;Nt++)W(vt[Nt],Dt);q.projectionMatrix.copy(R.projectionMatrix),q.projectionMatrixInverse.copy(R.projectionMatrixInverse),F===null&&Z.isPerspectiveCamera&&(F={camera:Z,fov:Z.fov,zoom:Z.zoom}),j(Z,q,Dt)};function j(Z,xt,wt){wt===null?Z.matrix.copy(xt.matrixWorld):(Z.matrix.copy(wt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(xt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(xt.projectionMatrix),Z.projectionMatrixInverse.copy(xt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=fa*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(q)},this.getCameraTexture=function(Z){return p[Z]};let et=null;function Tt(Z,xt){if(h=xt.getViewerPose(c||a),g=xt,h!==null){let wt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Dt=!1;wt.length!==q.cameras.length&&(q.cameras.length=0,Dt=!0);for(let Ot=0;Ot<wt.length;Ot++){let Jt=wt[Ot],Kt=null;if(f!==null)Kt=f.getViewport(Jt);else{let ht=u.getViewSubImage(d,Jt);Kt=ht.viewport,Ot===0&&(t.setRenderTargetTextures(x,ht.colorTexture,ht.depthStencilTexture),t.setRenderTarget(x))}let tt=k[Ot];tt===void 0&&(tt=new We,tt.layers.enable(Ot),tt.viewport=new me,k[Ot]=tt),tt.matrix.fromArray(Jt.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Jt.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),Ot===0&&(q.matrix.copy(tt.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Dt===!0&&q.cameras.push(tt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&S){u=n.getBinding();let Ot=u.getDepthInformation(wt[0]);Ot&&Ot.isValid&&Ot.texture&&m.init(Ot,s.renderState)}if(vt&&vt.includes("camera-access")&&S){t.state.unbindTexture(),u=n.getBinding();for(let Ot=0;Ot<wt.length;Ot++){let Jt=wt[Ot].camera;if(Jt){let Kt=p[Jt];Kt||(Kt=new Xs,p[Jt]=Kt);let tt=u.getCameraImage(Jt);Kt.sourceTexture=tt}}}}for(let wt=0;wt<A.length;wt++){let Dt=w[wt],vt=A[wt];Dt!==null&&vt!==void 0&&vt.update(Dt,xt,c||a)}et&&et(Z,xt),xt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:xt}),g=null}let Ft=new Ru;Ft.setAnimationLoop(Tt),this.setAnimationLoop=function(Z){et=Z},this.dispose=function(){}}},kg=new le,zu=new Vt;zu.set(-1,0,0,0,1,0,0,0,1);function Gg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,$l(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,y,b,x){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(m,p):p.isMeshLambertMaterial?(r(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),S(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,y,b):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Pe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Pe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=t.get(p),b=y.envMap,x=y.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(kg.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(zu),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,b){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=b*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,e(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){let y=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Vg(i,t,e,n){let s={},r={};function a(y,b){let x=b.program;n.uniformBlockBinding(y,x,s[y.id])}function o(y,b){let x=s[y.id];x===void 0&&(g(y),x=l(y),s[y.id]=x,y.addEventListener("dispose",m));let A=b.program;n.updateUBOMapping(y,A);let w=t.render.frame;r[y.id]!==w&&(c(y),r[y.id]=w)}function l(y){let b=i.createBuffer(),x=y.__size,A=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,x,A),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(y){let b=s[y.id],x=y.uniforms,A=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,_=x.length;w<_;w++){let T=x[w];if(Array.isArray(T))for(let F=0,R=T.length;F<R;F++)h(T[F],w,F,A);else h(T,w,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(y,b,x,A){if(d(y,b,x,A)===!0){let w=y.__offset,_=y.value;if(Array.isArray(_)){let T=0;for(let F=0;F<_.length;F++){let R=_[F],N=S(R,!0);u(R,y.__data,T),T+=N.storage/Float32Array.BYTES_PER_ELEMENT}}else u(_,y.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,y.__data)}}function u(y,b,x){typeof y=="number"||typeof y=="boolean"?b[x]=y:y.isMatrix3?(b[x]=y.elements[0],b[x+1]=y.elements[1],b[x+2]=y.elements[2],b[x+3]=0,b[x+4]=y.elements[3],b[x+5]=y.elements[4],b[x+6]=y.elements[5],b[x+7]=0,b[x+8]=y.elements[6],b[x+9]=y.elements[7],b[x+10]=y.elements[8],b[x+11]=0):ArrayBuffer.isView(y)?b.set(y.subarray(0,b.length-x),x):y.toArray(b,x)}function d(y,b,x,A){let w=y.value,_=b+"_"+x;if(Array.isArray(w)){A[_]===void 0&&(A[_]=[]);let T=A[_],F=!1;for(let R=0;R<w.length;R++)f(w[R],T,R)===!0&&(F=!0);return F}return f(w,A,_)}function f(y,b,x){if(b[x]===void 0)return typeof y=="number"||typeof y=="boolean"?b[x]=y:ArrayBuffer.isView(y)?b[x]=y.slice():b[x]=y.clone(),!0;{let A=b[x];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return b[x]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function g(y){let b=y.uniforms,x=0,A=16;for(let _=0,T=b.length;_<T;_++){let F=Array.isArray(b[_])?b[_]:[b[_]];for(let R=0,N=F.length;R<N;R++){let k=F[R],q=Array.isArray(k.value)?k.value:[k.value],I=Array.isArray(b[_])||Array.isArray(k.value),H=x;for(let G=0,nt=q.length;G<nt;G++){let W=q[G],j=S(W,I),et=x%A,Tt=et%j.boundary,Ft=et+Tt;x+=Tt,Ft!==0&&A-Ft<j.storage&&(x+=A-Ft),G===0&&(H=x),x+=j.storage}let Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((x-H)/Float32Array.BYTES_PER_ELEMENT),k.__offset=H}}let w=x%A;return w>0&&(x+=A-w),y.__size=x,y.__cache={},this}function S(y,b){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=16,x.storage=48):y.isMatrix4?(x.boundary=16,x.storage=64):y.isTexture?Bt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(x.boundary=16,x.storage=y.byteLength):Bt("WebGLRenderer: Unsupported uniform value type.",y),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(y){let b=y.target;b.removeEventListener("dispose",m),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let y in s)i.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:p}}var Hg=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),An=null;function Wg(){return An===null&&(An=new ks(Hg,16,16,si,pn),An.name="DFG_LUT",An.minFilter=qe,An.magFilter=qe,An.wrapS=xn,An.wrapT=xn,An.generateMipmaps=!1,An.needsUpdate=!0),An}var Lo=class{constructor(t={}){let{canvas:e=qh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Ye}=t;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=n.getContextAttributes().alpha}else g=a;let S=f,m=new Set([$a,Ja,Za]),p=new Set([Ye,fn,hs,vi,Xa,qa]),y=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},A=null,w=null,_=[],T=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,N=!1,k=null,q=null,I=null,H=null;this._outputColorSpace=Ce;let Y=0,G=0,nt=null,W=-1,j=null,et=new me,Tt=new me,Ft=null,Z=new kt(0),xt=0,wt=e.width,Dt=e.height,vt=1,Nt=null,fe=null,Ot=new me(0,0,wt,Dt),Jt=new me(0,0,wt,Dt),Kt=!1,tt=new Qn,ht=new xa,ot=!1,bt=!1,_t=new le,Wt=new U,It=new me,Qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},jt=!1;function re(){return nt===null?vt:1}let L=n;function ve(M,P){return e.getContext(M,P)}let $t,he,pt,xe,Ut,Gt,E,v,B,it,Q,lt,mt,J,$,ut,C,K,X,dt,at,ct,Pt;try{let M={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",qt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),L===null){let P="webgl2";if(L=ve(P,M),L===null)throw ve(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Yt()}catch(M){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),zt("WebGLRenderer: "+M.message),M}function Yt(){$t=new e0(L),$t.init(),at=new Og(L,$t),he=new Wm(L,$t,t,at),pt=new Ug(L,$t),he.reversedDepthBuffer&&d&&pt.buffers.depth.setReversed(!0),q=L.createFramebuffer(),I=L.createFramebuffer(),H=L.createFramebuffer(),xe=new s0(L),Ut=new Mg,Gt=new Fg(L,$t,pt,Ut,he,at,xe),E=new t0(R),v=new af(L),ct=new Vm(L,v),B=new n0(L,v,xe,ct),it=new a0(L,B,v,ct,xe),K=new r0(L,he,Gt),$=new Xm(Ut),Q=new yg(R,E,$t,he,ct,$),lt=new Gg(R,Ut),mt=new bg,J=new Rg($t),C=new Gm(R,E,pt,it,g,l),ut=new Ng(R,it,he),Pt=new Vg(L,xe,he,pt),X=new Hm(L,$t,xe),dt=new i0(L,$t,xe),xe.programs=Q.programs,R.capabilities=he,R.extensions=$t,R.properties=Ut,R.renderLists=mt,R.shadowMap=ut,R.state=pt,R.info=xe}S!==Ye&&(F=new l0(S,e.width,e.height,o,s,r));let st=new pc(R,L);this.xr=st,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let M=$t.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=$t.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return vt},this.setPixelRatio=function(M){M!==void 0&&(vt=M,this.setSize(wt,Dt,!1))},this.getSize=function(M){return M.set(wt,Dt)},this.setSize=function(M,P,V=!0){if(st.isPresenting){Bt("WebGLRenderer: Can't change size while VR device is presenting.");return}wt=M,Dt=P,e.width=Math.floor(M*vt),e.height=Math.floor(P*vt),V===!0&&(e.style.width=M+"px",e.style.height=P+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,M,P)},this.getDrawingBufferSize=function(M){return M.set(wt*vt,Dt*vt).floor()},this.setDrawingBufferSize=function(M,P,V){wt=M,Dt=P,vt=V,e.width=Math.floor(M*V),e.height=Math.floor(P*V),this.setViewport(0,0,M,P)},this.setEffects=function(M){if(S===Ye){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let P=0;P<M.length;P++)if(M[P].isOutputPass===!0){Bt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(et)},this.getViewport=function(M){return M.copy(Ot)},this.setViewport=function(M,P,V,O){M.isVector4?Ot.set(M.x,M.y,M.z,M.w):Ot.set(M,P,V,O),pt.viewport(et.copy(Ot).multiplyScalar(re()).round())},this.getScissor=function(M){return M.copy(Jt)},this.setScissor=function(M,P,V,O){M.isVector4?Jt.set(M.x,M.y,M.z,M.w):Jt.set(M,P,V,O),pt.scissor(Tt.copy(Jt).multiplyScalar(re()).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(M){pt.setScissorTest(Kt=M)},this.setOpaqueSort=function(M){Nt=M},this.setTransparentSort=function(M){fe=M},this.getClearColor=function(M){return M.copy(C.getClearColor())},this.setClearColor=function(){C.setClearColor(...arguments)},this.getClearAlpha=function(){return C.getClearAlpha()},this.setClearAlpha=function(){C.setClearAlpha(...arguments)},this.clear=function(M=!0,P=!0,V=!0){let O=0;if(M){let z=!1;if(nt!==null){let gt=nt.texture.format;z=m.has(gt)}if(z){let gt=nt.texture.type,At=p.has(gt),ft=C.getClearColor(),St=C.getClearAlpha(),Rt=ft.r,Ht=ft.g,te=ft.b;At?(y[0]=Rt,y[1]=Ht,y[2]=te,y[3]=St,L.clearBufferuiv(L.COLOR,0,y)):(b[0]=Rt,b[1]=Ht,b[2]=te,b[3]=St,L.clearBufferiv(L.COLOR,0,b))}else O|=L.COLOR_BUFFER_BIT}P&&(O|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),V&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),k=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",qt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),C.dispose(),mt.dispose(),J.dispose(),Gt.dispose(),Ut.dispose(),E.dispose(),it.dispose(),B.dispose(),ct.dispose(),Pt.dispose(),Q.dispose(),st.dispose(),st.removeEventListener("sessionstart",vc),st.removeEventListener("sessionend",yc),ai.stop()};function Lt(M){M.preventDefault(),Ps("WebGLRenderer: Context Lost."),N=!0}function qt(){Ps("WebGLRenderer: Context Restored."),N=!1;let M=xe.autoReset,P=ut.enabled,V=ut.autoUpdate,O=ut.needsUpdate,z=ut.type;Yt(),xe.autoReset=M,ut.enabled=P,ut.autoUpdate=V,ut.needsUpdate=O,ut.type=z}function yt(M){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function ce(M){let P=M.target;P.removeEventListener("dispose",ce),we(P)}function we(M){Vn(M),Ut.remove(M)}function Vn(M){let P=Ut.get(M).programs;P!==void 0&&(P.forEach(function(V){Q.releaseProgram(V)}),M.isShaderMaterial&&Q.releaseShaderCache(M))}this.renderBufferDirect=function(M,P,V,O,z,gt){P===null&&(P=Qt);let At=z.isMesh&&z.matrixWorld.determinantAffine()<0,ft=Xu(M,P,V,O,z);pt.setMaterial(O,At);let St=V.index,Rt=1;if(O.wireframe===!0){if(St=B.getWireframeAttribute(V),St===void 0)return;Rt=2}let Ht=V.drawRange,te=V.attributes.position,Et=Ht.start*Rt,ee=(Ht.start+Ht.count)*Rt;gt!==null&&(Et=Math.max(Et,gt.start*Rt),ee=Math.min(ee,(gt.start+gt.count)*Rt)),St!==null?(Et=Math.max(Et,0),ee=Math.min(ee,St.count)):te!=null&&(Et=Math.max(Et,0),ee=Math.min(ee,te.count));let ye=ee-Et;if(ye<0||ye===1/0)return;ct.setup(z,O,ft,V,St);let de,ue=X;if(St!==null&&(de=v.get(St),ue=dt,ue.setIndex(de)),z.isMesh)O.wireframe===!0?(pt.setLineWidth(O.wireframeLinewidth*re()),ue.setMode(L.LINES)):ue.setMode(L.TRIANGLES);else if(z.isLine){let Ue=O.linewidth;Ue===void 0&&(Ue=1),pt.setLineWidth(Ue*re()),z.isLineSegments?ue.setMode(L.LINES):z.isLineLoop?ue.setMode(L.LINE_LOOP):ue.setMode(L.LINE_STRIP)}else z.isPoints?ue.setMode(L.POINTS):z.isSprite&&ue.setMode(L.TRIANGLES);if(z.isBatchedMesh)if($t.get("WEBGL_multi_draw"))ue.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Ue=z._multiDrawStarts,Ct=z._multiDrawCounts,Ve=z._multiDrawCount,ae=St?v.get(St).bytesPerElement:1,oi=Ut.get(O).currentProgram.getUniforms();for(let Fe=0;Fe<Ve;Fe++)oi.setValue(L,"_gl_DrawID",Fe),ue.render(Ue[Fe]/ae,Ct[Fe])}else if(z.isInstancedMesh)ue.renderInstances(Et,ye,z.count);else if(V.isInstancedBufferGeometry){let Ue=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ct=Math.min(V.instanceCount,Ue);ue.renderInstances(Et,ye,Ct)}else ue.render(Et,ye)};function xc(M,P,V,O){k!==null&&M.isNodeMaterial&&k.setObject(O,M),ot===!0&&$.setState(M,V,!1),M.transparent===!0&&M.side===Tn&&M.forceSinglePass===!1?(M.side=Pe,M.needsUpdate=!0,ps(M,P,O),M.side=ii,M.needsUpdate=!0,ps(M,P,O),M.side=Tn):ps(M,P,O)}this.compile=function(M,P,V=null){V===null&&(V=M),k!==null&&k.renderStart(M,P,V),w=J.get(V),w.init(P),T.push(w),V.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),M!==V&&M.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(w.pushLight(z),z.castShadow&&w.pushShadow(z))}),w.setupLights(),k!==null&&k.updateLights(w.state.lightsArray),bt=this.localClippingEnabled,ot=$.init(this.clippingPlanes,bt),ot===!0&&$.setGlobalState(this.clippingPlanes,P),k!==null&&ut.render(w.state.shadowsArray,V,P);let O=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let gt=z.material;if(gt)if(Array.isArray(gt))for(let At=0;At<gt.length;At++){let ft=gt[At];xc(ft,V,P,z),O.add(ft)}else xc(gt,V,P,z),O.add(gt)}),w=T.pop(),k!==null&&k.renderEnd(),O},this.compileAsync=function(M,P,V=null){let O=this.compile(M,P,V);return new Promise(z=>{function gt(){if(O.forEach(function(At){let St=Ut.get(At).currentProgram;(St===void 0||St.isReady())&&O.delete(At)}),O.size===0){z(M);return}setTimeout(gt,10)}$t.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let Oo=null;function Hu(M){Oo&&Oo(M)}function vc(){ai.stop()}function yc(){ai.start()}let ai=new Ru;ai.setAnimationLoop(Hu),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(M){Oo=M,st.setAnimationLoop(M),M===null?ai.stop():ai.start()},st.addEventListener("sessionstart",vc),st.addEventListener("sessionend",yc),this.render=function(M,P){if(P!==void 0&&P.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(N===!0)return;k!==null&&k.renderStart(M,P);let V=st.enabled===!0&&st.isPresenting===!0,O=F!==null&&(nt===null||V)&&F.begin(R,nt);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),st.enabled===!0&&st.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(st.cameraAutoUpdate===!0&&st.updateCamera(P),P=st.getCamera()),M.isScene===!0&&M.onBeforeRender(R,M,P,nt),w=J.get(M,T.length),w.init(P),w.state.textureUnits=Gt.getTextureUnits(),T.push(w),_t.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?ht.setFromArrayCamera(P):tt.setFromProjectionMatrix(_t,nn,P.reversedDepth),bt=this.localClippingEnabled,ot=$.init(this.clippingPlanes,bt),A=mt.get(M,_.length),A.init(),_.push(A),this.info.render.frame++,st.enabled===!0&&st.isPresenting===!0){let At=R.xr.getDepthSensingMesh();At!==null&&Bo(At,P,-1/0,R.sortObjects)}Bo(M,P,0,R.sortObjects),A.finish(),k!==null&&k.updateLights(w.state.lightsArray),R.sortObjects===!0&&A.sort(Nt,fe),jt=st.enabled===!1||st.isPresenting===!1||st.hasDepthSensing()===!1,jt&&C.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),ot===!0&&$.beginShadows();let z=w.state.shadowsArray;if(ut.render(z,M,P),ot===!0&&$.endShadows(),(O&&F.hasRenderPass())===!1){let At=A.opaque,ft=A.transmissive;if(w.setupLights(),P.isArrayCamera){let St=P.cameras;if(ft.length>0)for(let Rt=0,Ht=St.length;Rt<Ht;Rt++){let te=St[Rt];Sc(At,ft,M,te)}jt&&C.render(M);for(let Rt=0,Ht=St.length;Rt<Ht;Rt++){let te=St[Rt];Mc(A,M,te,te.viewport)}}else ft.length>0&&Sc(At,ft,M,P),jt&&C.render(M),Mc(A,M,P)}nt!==null&&G===0&&(Gt.updateMultisampleRenderTarget(nt),Gt.updateRenderTargetMipmap(nt)),O&&F.end(R),M.isScene===!0&&M.onAfterRender(R,M,P),ct.resetDefaultState(),W=-1,j=null,T.pop(),T.length>0?(w=T[T.length-1],Gt.setTextureUnits(w.state.textureUnits),ot===!0&&$.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,_.pop(),_.length>0?A=_[_.length-1]:A=null,k!==null&&k.renderEnd()};function Bo(M,P,V,O){if(M.visible===!1)return;if(M.layers.test(P.layers)){if(M.isGroup)V=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(P);else if(M.isLight)w.pushLight(M),M.castShadow&&w.pushShadow(M);else if(M.isSprite){let At=P.isArrayCamera?ht:tt;if(!M.frustumCulled||M.intersectsFrustum(At)){O&&It.setFromMatrixPosition(M.matrixWorld).applyMatrix4(_t);let ft=it.update(M),St=M.material;St.visible&&A.push(M,ft,St,V,It.z,null,P)}}else if(M.isMesh||M.isLine||M.isPoints){let At=P.isArrayCamera?ht:tt;if(!M.frustumCulled||M.intersectsFrustum(At)){let ft=it.update(M),St=M.material;if(O&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),It.copy(M.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),It.copy(ft.boundingSphere.center)),It.applyMatrix4(M.matrixWorld).applyMatrix4(_t)),Array.isArray(St)){let Rt=ft.groups;for(let Ht=0,te=Rt.length;Ht<te;Ht++){let Et=Rt[Ht],ee=St[Et.materialIndex];ee&&ee.visible&&A.push(M,ft,ee,V,It.z,Et,P)}}else St.visible&&A.push(M,ft,St,V,It.z,null,P)}}}let gt=M.children;for(let At=0,ft=gt.length;At<ft;At++)Bo(gt[At],P,V,O)}function Mc(M,P,V,O){let{opaque:z,transmissive:gt,transparent:At}=M;w.setupLightsView(V),ot===!0&&$.setGlobalState(R.clippingPlanes,V),O&&pt.viewport(et.copy(O)),z.length>0&&Ar(z,P,V),gt.length>0&&Ar(gt,P,V),At.length>0&&Ar(At,P,V),pt.buffers.depth.setTest(!0),pt.buffers.depth.setMask(!0),pt.buffers.color.setMask(!0),pt.setPolygonOffset(!1)}function Sc(M,P,V,O){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[O.id]===void 0){let Et=$t.has("EXT_color_buffer_half_float")||$t.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[O.id]=new Ke(1,1,{generateMipmaps:!0,type:Et?pn:Ye,minFilter:zn,samples:Math.max(4,he.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ne.workingColorSpace})}let gt=w.state.transmissionRenderTarget[O.id],At=O.viewport||et;gt.setSize(At.z*R.transmissionResolutionScale,At.w*R.transmissionResolutionScale);let ft=R.getRenderTarget(),St=R.getActiveCubeFace(),Rt=R.getActiveMipmapLevel();R.setRenderTarget(gt),R.getClearColor(Z),xt=R.getClearAlpha(),xt<1&&R.setClearColor(16777215,.5),R.clear(),jt&&C.render(V);let Ht=R.toneMapping;R.toneMapping=wn;let te=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),w.setupLightsView(O),ot===!0&&$.setGlobalState(R.clippingPlanes,O),Ar(M,V,O),Gt.updateMultisampleRenderTarget(gt),Gt.updateRenderTargetMipmap(gt),$t.has("WEBGL_multisampled_render_to_texture")===!1){let Et=!1;for(let ee=0,ye=P.length;ee<ye;ee++){let de=P[ee],{object:ue,geometry:Ue,material:Ct,group:Ve}=de;if(Ct.side===Tn&&ue.layers.test(O.layers)){let ae=Ct.side;Ct.side=Pe,Ct.needsUpdate=!0,bc(ue,V,O,Ue,Ct,Ve),Ct.side=ae,Ct.needsUpdate=!0,Et=!0}}Et===!0&&(Gt.updateMultisampleRenderTarget(gt),Gt.updateRenderTargetMipmap(gt))}R.setRenderTarget(ft,St,Rt),R.setClearColor(Z,xt),te!==void 0&&(O.viewport=te),R.toneMapping=Ht}function Ar(M,P,V){let O=P.isScene===!0?P.overrideMaterial:null;for(let z=0,gt=M.length;z<gt;z++){let At=M[z],{object:ft,geometry:St,group:Rt}=At,Ht=At.material;Ht.allowOverride===!0&&O!==null&&(Ht=O),ft.layers.test(V.layers)&&bc(ft,P,V,St,Ht,Rt)}}function bc(M,P,V,O,z,gt){k!==null&&z.isNodeMaterial&&k.setObject(M,z),M.onBeforeRender(R,P,V,O,z,gt),M.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(R,P,V,O,M,gt),z.transparent===!0&&z.side===Tn&&z.forceSinglePass===!1?(z.side=Pe,z.needsUpdate=!0,R.renderBufferDirect(V,P,O,z,M,gt),z.side=ii,z.needsUpdate=!0,R.renderBufferDirect(V,P,O,z,M,gt),z.side=Tn):R.renderBufferDirect(V,P,O,z,M,gt),M.onAfterRender(R,P,V,O,z,gt)}function Tc(M){let P=0;for(let V of M)V.texture!==null&&P++;return P}function ps(M,P,V){P.isScene!==!0&&(P=Qt);let O=Ut.get(M),z=w.state.lights,gt=w.state.shadowsArray,At=z.state.version,ft=Q.getParameters(M,z.state,gt,P,V,w.state.lightProbeGridArray),St=Q.getProgramCacheKey(ft),Rt=O.programs;O.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let Ht=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;O.envMap=E.get(M.envMap||O.environment,Ht),O.envMapRotation=O.environment!==null&&M.envMap===null?P.environmentRotation:M.envMapRotation,Rt===void 0&&(M.addEventListener("dispose",ce),Rt=new Map,O.programs=Rt,O.programVariants=new Map);let te=Rt.get(St);if(te!==void 0){if(O.currentProgram===te&&O.lightsStateVersion===At)return Ac(M,ft),te}else ft.uniforms=Q.getUniforms(M),k!==null&&M.isNodeMaterial&&k.build(M,V,ft),M.onBeforeCompile(ft,R),te=Q.acquireProgram(ft,St),Rt.set(St,te),O.uniforms=ft.uniforms;let Et=O.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Et.clippingPlanes=$.uniform),Ac(M,ft),O.needsLights=Yu(M),O.lightsStateVersion=At,O.needsLights&&(Et.ambientLightColor.value=z.state.ambient,Et.lightProbe.value=z.state.probe,Et.sunLights.value=z.state.sun,Et.sunLightShadows.value=z.state.sunShadow,Et.directionalLights.value=z.state.directional,Et.directionalLightShadows.value=z.state.directionalShadow,Et.spotLights.value=z.state.spot,Et.spotLightShadows.value=z.state.spotShadow,Et.rectAreaLights.value=z.state.rectArea,Et.ltc_1.value=z.state.rectAreaLTC1,Et.ltc_2.value=z.state.rectAreaLTC2,Et.pointLights.value=z.state.point,Et.pointLightShadows.value=z.state.pointShadow,Et.hemisphereLights.value=z.state.hemi,Et.sunShadowMatrix.value=z.state.sunShadowMatrix,Et.sunShadowCascade.value=z.state.sunShadowCascade,Et.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Et.spotLightMatrix.value=z.state.spotLightMatrix,Et.spotLightMap.value=z.state.spotLightMap,Et.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=Tc(w.state.lightProbeGridArray),O.currentProgram=te,O.uniformsList=null,te}function Wu(M,P,V,O,z){let gt=Ut.get(M),At=gt.currentProgram.id+","+O+","+z,ft=gt.programVariants.get(At);return ft===void 0?(ft=ps(M,P,V),gt.programVariants.set(At,ft)):(gt.currentProgram=ft,gt.uniformsList=null,gt.outputColorSpace=O,gt.toneMapping=z),ft}function wc(M){if(M.uniformsList===null){let P=M.currentProgram.getUniforms();M.uniformsList=us.seqWithValue(P.seq,M.uniforms)}return M.uniformsList}function Ac(M,P){let V=Ut.get(M);V.outputColorSpace=P.outputColorSpace,V.batching=P.batching,V.batchingColor=P.batchingColor,V.instancing=P.instancing,V.instancingColor=P.instancingColor,V.instancingMorph=P.instancingMorph,V.skinning=P.skinning,V.morphTargets=P.morphTargets,V.morphNormals=P.morphNormals,V.morphColors=P.morphColors,V.morphTargetsCount=P.morphTargetsCount,V.numClippingPlanes=P.numClippingPlanes,V.numIntersection=P.numClipIntersection,V.vertexAlphas=P.vertexAlphas,V.vertexTangents=P.vertexTangents,V.toneMapping=P.toneMapping}function Xu(M,P,V,O,z){P.isScene!==!0&&(P=Qt),Gt.resetTextureUnits();let gt=P.fog,At=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,ft=nt===null?R.outputColorSpace:nt.isXRRenderTarget===!0?nt.texture.colorSpace:ne.workingColorSpace,St=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Rt=E.get(O.envMap||At,St),Ht=O.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,te=!!V.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Et=!!V.morphAttributes.position,ee=!!V.morphAttributes.normal,ye=!!V.morphAttributes.color,de=wn;O.toneMapped&&(nt===null||nt.isXRRenderTarget===!0)&&(de=R.toneMapping);let ue=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Ue=ue!==void 0?ue.length:0,Ct=Ut.get(O),Ve=w.state.lights;if(ot===!0&&(bt===!0||M!==j)){let ge=M===j&&O.id===W;$.setState(O,M,ge)}let ae=!1,oi=!1;O.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==Ve.state.version||z.isBatchedMesh&&Ct.batching===!1||!z.isBatchedMesh&&Ct.batching===!0||z.isBatchedMesh&&Ct.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ct.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ct.instancing===!1||!z.isInstancedMesh&&Ct.instancing===!0||z.isSkinnedMesh&&Ct.skinning===!1||!z.isSkinnedMesh&&Ct.skinning===!0||z.isInstancedMesh&&Ct.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ct.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ct.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ct.instancingMorph===!1&&z.morphTexture!==null||Ct.envMap!==Rt||O.fog===!0&&Ct.fog!==gt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==$.numPlanes||Ct.numIntersection!==$.numIntersection)||Ct.vertexAlphas!==Ht||Ct.vertexTangents!==te||Ct.morphTargets!==Et||Ct.morphNormals!==ee||Ct.morphColors!==ye||Ct.morphTargetsCount!==Ue||Ct.numLightProbeGrids!==Tc(w.state.lightProbeGridArray)?ae=!0:(Ct.outputColorSpace!==ft||Ct.toneMapping!==de)&&(oi=!0):(ae=!0,Ct.__version=O.version);let Fe=Ct.currentProgram;(ae===!0||oi===!0)&&(Fe=oi===!0?Wu(O,P,z,ft,de):ps(O,P,z),k&&O.isNodeMaterial&&k.onUpdateProgram(O,Fe,Ct));let Er=!1,Hn=!1,li=!1,se=Fe.getUniforms(),De=Ct.uniforms;if(pt.useProgram(Fe.program)&&(Er=!0,Hn=!0,li=!0),O.id!==W&&(W=O.id,Hn=!0),Er||j!==M){pt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),se.setValue(L,"projectionMatrix",M.projectionMatrix),se.setValue(L,"viewMatrix",M.matrixWorldInverse);let Ae=se.map.cameraPosition;Ae!==void 0&&Ae.setValue(L,Wt.setFromMatrixPosition(M.matrixWorld)),he.logarithmicDepthBuffer&&se.setValue(L,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&se.setValue(L,"isOrthographic",M.isOrthographicCamera===!0),j!==M&&(j=M,Hn=!0,li=!0)}if(Ct.needsLights&&(Ve.state.sunShadowMap.length>0&&se.setValue(L,"sunShadowMap",Ve.state.sunShadowMap,Gt),Ve.state.directionalShadowMap.length>0&&se.setValue(L,"directionalShadowMap",Ve.state.directionalShadowMap,Gt),Ve.state.spotShadowMap.length>0&&se.setValue(L,"spotShadowMap",Ve.state.spotShadowMap,Gt),Ve.state.pointShadowMap.length>0&&se.setValue(L,"pointShadowMap",Ve.state.pointShadowMap,Gt)),z.isSkinnedMesh){se.setOptional(L,z,"bindMatrix"),se.setOptional(L,z,"bindMatrixInverse");let ge=z.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),se.setValue(L,"boneTexture",ge.boneTexture,Gt))}z.isBatchedMesh&&(se.setOptional(L,z,"batchingTexture"),se.setValue(L,"batchingTexture",z._matricesTexture,Gt),se.setOptional(L,z,"batchingIdTexture"),se.setValue(L,"batchingIdTexture",z._indirectTexture,Gt),se.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&se.setValue(L,"batchingColorTexture",z._colorsTexture,Gt));let ln=V.morphAttributes;if((ln.position!==void 0||ln.normal!==void 0||ln.color!==void 0)&&K.update(z,V,Fe),(Hn||Ct.receiveShadow!==z.receiveShadow)&&(Ct.receiveShadow=z.receiveShadow,se.setValue(L,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(De.envMapIntensity.value=P.environmentIntensity),De.dfgLUT!==void 0&&(De.dfgLUT.value=Wg()),Hn){if(se.setValue(L,"toneMappingExposure",R.toneMappingExposure),Ct.needsLights&&qu(De,li),gt&&O.fog===!0&&lt.refreshFogUniforms(De,gt),lt.refreshMaterialUniforms(De,O,vt,Dt,w.state.transmissionRenderTarget[M.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let ge=x,Ae=0;for(let Cn of w.state.lightProbeGridArray)Cn.texture!==null&&(ge.textures[Ae]=Cn.texture,ge.min[Ae]=Cn.boundingBox.min,ge.max[Ae]=Cn.boundingBox.max,ge.resolution[Ae]=Cn.resolution,Ae++);for(let Cn in ge)ge[Cn].length=Ae;De.probesSH.value=ge.textures,De.probesMin.value=ge.min,De.probesMax.value=ge.max,De.probesResolution.value=ge.resolution}us.upload(L,wc(Ct),De,Gt)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(us.upload(L,wc(Ct),De,Gt),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&se.setValue(L,"center",z.center),se.setValue(L,"modelViewMatrix",z.modelViewMatrix),se.setValue(L,"normalMatrix",z.normalMatrix),se.setValue(L,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let ge=O.uniformsGroups;for(let Ae=0,Cn=ge.length;Ae<Cn;Ae++){let Cc=ge[Ae];Pt.update(Cc,Fe),Pt.bind(Cc,Fe)}}return Fe}function qu(M,P){M.ambientLightColor.needsUpdate=P,M.lightProbe.needsUpdate=P,M.sunLights.needsUpdate=P,M.sunLightShadows.needsUpdate=P,M.directionalLights.needsUpdate=P,M.directionalLightShadows.needsUpdate=P,M.pointLights.needsUpdate=P,M.pointLightShadows.needsUpdate=P,M.spotLights.needsUpdate=P,M.spotLightShadows.needsUpdate=P,M.rectAreaLights.needsUpdate=P,M.hemisphereLights.needsUpdate=P}function Yu(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return nt},this.setRenderTargetTextures=function(M,P,V){let O=Ut.get(M);O.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),Ut.get(M.texture).__webglTexture=P,Ut.get(M.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:V,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,P){let V=Ut.get(M);V.__webglFramebuffer=P,V.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(M,P=0,V=0){nt=M,Y=P,G=V;let O=null,z=!1,gt=!1;if(M){let ft=Ut.get(M);if(ft.__useDefaultFramebuffer!==void 0){pt.bindFramebuffer(L.FRAMEBUFFER,ft.__webglFramebuffer),et.copy(M.viewport),Tt.copy(M.scissor),Ft=M.scissorTest,pt.viewport(et),pt.scissor(Tt),pt.setScissorTest(Ft),W=-1;return}else if(ft.__webglFramebuffer===void 0)Gt.setupRenderTarget(M);else if(ft.__hasExternalTextures)Gt.rebindTextures(M,Ut.get(M.texture).__webglTexture,Ut.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Ht=M.depthTexture;if(ft.__boundDepthTexture!==Ht){if(Ht!==null&&Ut.has(Ht)&&(M.width!==Ht.image.width||M.height!==Ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Gt.setupDepthRenderbuffer(M)}}let St=M.texture;(St.isData3DTexture||St.isDataArrayTexture||St.isCompressedArrayTexture)&&(gt=!0);let Rt=Ut.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Rt[P])?O=Rt[P][V]:O=Rt[P],z=!0):M.samples>0&&Gt.useMultisampledRTT(M)===!1?O=Ut.get(M).__webglMultisampledFramebuffer:Array.isArray(Rt)?O=Rt[V]:O=Rt,et.copy(M.viewport),Tt.copy(M.scissor),Ft=M.scissorTest}else et.copy(Ot).multiplyScalar(vt).floor(),Tt.copy(Jt).multiplyScalar(vt).floor(),Ft=Kt;if(V!==0&&(O=q),pt.bindFramebuffer(L.FRAMEBUFFER,O)&&pt.drawBuffers(M,O),pt.viewport(et),pt.scissor(Tt),pt.setScissorTest(Ft),z){let ft=Ut.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+P,ft.__webglTexture,V)}else if(gt){let ft=P;for(let St=0;St<M.textures.length;St++){let Rt=Ut.get(M.textures[St]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+St,Rt.__webglTexture,V,ft)}}else if(M!==null&&V!==0){let ft=Ut.get(M.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ft.__webglTexture,V)}W=-1};function Ec(M){let P=Ut.get(M);return(P.__readFormat!==M.format||P.__readType!==M.type)&&(P.__readFormat=M.format,P.__readType=M.type,P.__formatReadable=he.textureFormatReadable(M.format),P.__typeReadable=he.textureTypeReadable(M.type)),P}this.readRenderTargetPixels=function(M,P,V,O,z,gt,At,ft=0){if(!(M&&M.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At],Array.isArray(St)&&(St=St[0])),St){pt.bindFramebuffer(L.FRAMEBUFFER,St);try{let Rt=M.textures[ft],Ht=Rt.format,te=Rt.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ft);let Et=Ec(Rt);if(Et.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Et.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=M.width-O&&V>=0&&V<=M.height-z&&L.readPixels(P,V,O,z,at.convert(Ht),at.convert(te),gt)}finally{let Rt=nt!==null?Ut.get(nt).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,Rt)}}},this.readRenderTargetPixelsAsync=async function(M,P,V,O,z,gt,At,ft=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Ut.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&At!==void 0&&(St=St[At],Array.isArray(St)&&(St=St[0])),St)if(P>=0&&P<=M.width-O&&V>=0&&V<=M.height-z){pt.bindFramebuffer(L.FRAMEBUFFER,St);let Rt=M.textures[ft],Ht=Rt.format,te=Rt.type;M.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ft);let Et=Ec(Rt);if(Et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ee=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,ee),L.bufferData(L.PIXEL_PACK_BUFFER,gt.byteLength,L.STREAM_READ),L.readPixels(P,V,O,z,at.convert(Ht),at.convert(te),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null);let ye=nt!==null?Ut.get(nt).__webglFramebuffer:null;pt.bindFramebuffer(L.FRAMEBUFFER,ye);let de=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Zh(L,de,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,ee),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,gt),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(ee),L.deleteSync(de),gt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,P=null,V=0){let O=Math.pow(2,-V),z=Math.floor(M.image.width*O),gt=Math.floor(M.image.height*O),At=P!==null?P.x:0,ft=P!==null?P.y:0;Gt.setTexture2D(M,0),L.copyTexSubImage2D(L.TEXTURE_2D,V,0,0,At,ft,z,gt),pt.unbindTexture()},this.copyTextureToTexture=function(M,P,V=null,O=null,z=0,gt=0){let At,ft,St,Rt,Ht,te,Et,ee,ye,de=M.isCompressedTexture?M.mipmaps[gt]:M.image;if(V!==null)At=V.max.x-V.min.x,ft=V.max.y-V.min.y,St=V.isBox3?V.max.z-V.min.z:1,Rt=V.min.x,Ht=V.min.y,te=V.isBox3?V.min.z:0;else{let se=Math.pow(2,-z);At=Math.floor(de.width*se),ft=Math.floor(de.height*se),M.isDataArrayTexture?St=de.depth:M.isData3DTexture?St=Math.floor(de.depth*se):St=1,Rt=0,Ht=0,te=0}O!==null?(Et=O.x,ee=O.y,ye=O.z):(Et=0,ee=0,ye=0);let ue=at.convert(P.format),Ue=at.convert(P.type),Ct;P.isData3DTexture?(Gt.setTexture3D(P,0),Ct=L.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Gt.setTexture2DArray(P,0),Ct=L.TEXTURE_2D_ARRAY):(Gt.setTexture2D(P,0),Ct=L.TEXTURE_2D),pt.activeTexture(L.TEXTURE0),pt.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,P.flipY),pt.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),pt.pixelStorei(L.UNPACK_ALIGNMENT,P.unpackAlignment);let Ve=pt.getParameter(L.UNPACK_ROW_LENGTH),ae=pt.getParameter(L.UNPACK_IMAGE_HEIGHT),oi=pt.getParameter(L.UNPACK_SKIP_PIXELS),Fe=pt.getParameter(L.UNPACK_SKIP_ROWS),Er=pt.getParameter(L.UNPACK_SKIP_IMAGES);pt.pixelStorei(L.UNPACK_ROW_LENGTH,de.width),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de.height),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,Rt),pt.pixelStorei(L.UNPACK_SKIP_ROWS,Ht),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,te);let Hn=M.isDataArrayTexture||M.isData3DTexture,li=P.isDataArrayTexture||P.isData3DTexture;if(M.isDepthTexture){let se=Ut.get(M),De=Ut.get(P),ln=Ut.get(se.__renderTarget),ge=Ut.get(De.__renderTarget);pt.bindFramebuffer(L.READ_FRAMEBUFFER,ln.__webglFramebuffer),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ae=0;Ae<St;Ae++)Hn&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.get(M).__webglTexture,z,te+Ae),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ut.get(P).__webglTexture,gt,ye+Ae)),L.blitFramebuffer(Rt,Ht,Rt+At,Ht+ft,Et,ee,Et+At,ee+ft,L.DEPTH_BUFFER_BIT,L.NEAREST);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||M.isRenderTargetTexture||Ut.has(M)){let se=Ut.get(M),De=Ut.get(P);pt.bindFramebuffer(L.READ_FRAMEBUFFER,I),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,H);for(let ln=0;ln<St;ln++)Hn?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,se.__webglTexture,z,te+ln):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,se.__webglTexture,z),li?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,De.__webglTexture,gt,ye+ln):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,De.__webglTexture,gt),z!==0?L.blitFramebuffer(Rt,Ht,Rt+At,Ht+ft,Et,ee,Et+At,ee+ft,L.COLOR_BUFFER_BIT,L.NEAREST):li?L.copyTexSubImage3D(Ct,gt,Et,ee,ye+ln,Rt,Ht,At,ft):L.copyTexSubImage2D(Ct,gt,Et,ee,Rt,Ht,At,ft);pt.bindFramebuffer(L.READ_FRAMEBUFFER,null),pt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else li?M.isDataTexture||M.isData3DTexture?L.texSubImage3D(Ct,gt,Et,ee,ye,At,ft,St,ue,Ue,de.data):P.isCompressedArrayTexture?L.compressedTexSubImage3D(Ct,gt,Et,ee,ye,At,ft,St,ue,de.data):L.texSubImage3D(Ct,gt,Et,ee,ye,At,ft,St,ue,Ue,de):M.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,gt,Et,ee,At,ft,ue,Ue,de.data):M.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,gt,Et,ee,de.width,de.height,ue,de.data):L.texSubImage2D(L.TEXTURE_2D,gt,Et,ee,At,ft,ue,Ue,de);pt.pixelStorei(L.UNPACK_ROW_LENGTH,Ve),pt.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ae),pt.pixelStorei(L.UNPACK_SKIP_PIXELS,oi),pt.pixelStorei(L.UNPACK_SKIP_ROWS,Fe),pt.pixelStorei(L.UNPACK_SKIP_IMAGES,Er),gt===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&L.generateMipmap(Ct),pt.unbindTexture()},this.initRenderTarget=function(M){Ut.get(M).__webglFramebuffer===void 0&&Gt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?Gt.setTextureCube(M,0):M.isData3DTexture?Gt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?Gt.setTexture2DArray(M,0):Gt.setTexture2D(M,0),pt.unbindTexture()},this.resetState=function(){Y=0,G=0,nt=null,pt.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var Ge=matchMedia("(pointer:coarse)").matches||innerWidth<820,qg={a:[[0,406,63],[2,357,25,312,7],[2,267,-12,211,-12],[2,160,-12,121,8],[2,82,28,61,63],[2,40,98,40,138],[2,40,193,75,231],[2,109,270,170,283],[2,183,286,233,296],[2,283,307,319,315],[2,355,324,397,336],[2,395,389,376,413],[2,357,438,298,438],[2,247,438,221,424],[2,196,410,177,381],[2,159,353,152,344],[2,144,335,119,335],[2,97,335,80,349],[2,64,364,64,386],[2,64,421,89,455],[2,114,488,167,509],[2,219,531,298,531],[2,386,531,436,510],[2,486,489,507,444],[2,528,399,528,325],[2,528,278,528,246],[2,527,213,527,173],[2,527,135,539,94],[2,552,54,552,42],[2,552,21,532,5],[2,513,-12,489,-12],[2,468,-12,448,7],[2,428,26,406,63],[4],[0,397,256],[2,368,245,312,233],[2,256,221,234,216],[2,213,210,193,194],[2,174,177,174,148],[2,174,118,197,96],[2,220,75,257,75],[2,296,75,330,93],[2,363,110,379,137],[2,397,167,397,237],[4]],A:[[0,536,81],[1,502,171],[1,211,171],[1,177,79],[2,157,25,143,7],[2,128,-12,96,-12],[2,69,-12,48,8],[2,27,28,27,53],[2,27,68,32,83],[2,37,99,48,127],[1,231,592],[2,239,612,250,640],[2,261,668,273,687],[2,286,705,306,717],[2,326,728,356,728],[2,386,728,406,717],[2,427,705,439,687],[2,452,669,460,648],[2,469,627,482,593],[1,669,131],[2,691,78,691,54],[2,691,29,670,9],[2,649,-12,620,-12],[2,603,-12,591,-6],[2,579,0,570,10],[2,562,21,552,43],[2,543,64,536,81],[4],[0,249,280],[1,463,280],[1,355,575],[4]],b:[[0,192,652],[1,192,448],[2,229,487,269,508],[2,308,529,365,529],[2,432,529,482,497],[2,532,466,559,406],[2,587,346,587,264],[2,587,204,572,153],[2,556,103,527,65],[2,498,28,456,8],[2,414,-12,364,-12],[2,333,-12,306,-5],[2,279,2,260,14],[2,241,26,227,39],[2,214,52,192,77],[1,192,64],[2,192,26,174,7],[2,156,-12,128,-12],[2,100,-12,83,7],[2,66,26,66,64],[1,66,646],[2,66,687,82,707],[2,99,728,128,728],[2,159,728,175,708],[2,192,688,192,652],[4],[0,198,256],[2,198,176,235,134],[2,271,91,330,91],[2,380,91,417,135],[2,453,178,453,260],[2,453,313,438,351],[2,423,389,395,409],[2,367,430,330,430],[2,292,430,262,409],[2,232,389,215,349],[2,198,310,198,256],[4]],B:[[0,384,0],[1,165,0],[2,118,0,97,21],[2,77,42,77,89],[1,77,627],[2,77,674,98,695],[2,119,716,165,716],[1,397,716],[2,448,716,486,709],[2,523,703,553,685],[2,579,670,598,647],[2,618,624,628,595],[2,638,567,638,536],[2,638,429,531,379],[2,672,334,672,204],[2,672,144,641,96],[2,610,48,558,25],[2,525,11,483,6],[2,440,0,384,0],[4],[0,373,318],[1,222,318],[1,222,109],[1,378,109],[2,525,109,525,215],[2,525,269,487,293],[2,449,318,373,318],[4],[0,222,607],[1,222,422],[1,355,422],[2,409,422,439,432],[2,468,442,484,471],[2,496,492,496,517],[2,496,571,458,589],[2,419,607,340,607],[4]],c:[[0,547,153],[2,547,128,532,100],[2,517,71,487,46],[2,456,20,410,4],[2,363,-11,305,-11],[2,182,-11,112,61],[2,43,133,43,254],[2,43,336,75,399],[2,106,462,167,496],[2,227,531,310,531],[2,362,531,405,516],[2,448,500,478,477],[2,508,453,524,426],[2,540,398,540,375],[2,540,351,522,334],[2,504,318,479,318],[2,462,318,451,326],[2,440,335,427,354],[2,402,391,376,410],[2,349,428,308,428],[2,249,428,213,382],[2,177,336,177,256],[2,177,218,186,187],[2,195,155,213,133],[2,230,111,255,99],[2,280,88,310,88],[2,350,88,379,106],[2,407,125,429,163],[2,441,186,456,198],[2,470,211,490,211],[2,515,211,531,192],[2,547,174,547,153],[4]],C:[[0,688,226],[2,688,192,671,152],[2,654,112,618,74],[2,582,36,526,12],[2,470,-12,395,-12],[2,338,-12,292,-1],[2,246,9,208,32],[2,170,55,138,92],[2,110,125,90,167],[2,70,209,60,256],[2,50,304,50,357],[2,50,443,75,512],[2,100,580,147,629],[2,194,677,257,703],[2,320,728,391,728],[2,478,728,546,693],[2,614,659,650,608],[2,686,557,686,511],[2,686,486,668,467],[2,651,448,626,448],[2,598,448,584,461],[2,570,475,553,507],[2,525,560,487,586],[2,448,613,392,613],[2,303,613,250,545],[2,197,477,197,352],[2,197,269,220,213],[2,244,158,287,130],[2,330,103,387,103],[2,450,103,493,134],[2,536,165,558,225],[2,567,253,581,271],[2,595,289,625,289],[2,651,289,669,271],[2,688,253,688,226],[4]],d:[[0,434,64],[1,434,77],[2,407,46,381,27],[2,355,8,324,-2],[2,294,-12,258,-12],[2,210,-12,169,8],[2,128,28,99,66],[2,69,104,53,154],[2,38,205,38,264],[2,38,389,99,459],[2,160,529,260,529],[2,317,529,357,509],[2,396,489,434,448],[1,434,645],[2,434,686,450,707],[2,467,728,497,728],[2,527,728,544,709],[2,560,689,560,652],[1,560,64],[2,560,26,542,7],[2,525,-12,497,-12],[2,470,-12,452,8],[2,434,27,434,64],[4],[0,172,260],[2,172,206,189,167],[2,206,129,235,110],[2,264,91,299,91],[2,334,91,363,109],[2,392,127,409,165],[2,427,203,427,260],[2,427,313,409,351],[2,392,390,363,410],[2,333,430,298,430],[2,261,430,232,409],[2,204,389,188,350],[2,172,311,172,260],[4]],D:[[0,168,716],[1,357,716],[2,431,716,483,702],[2,536,688,579,651],[2,691,555,691,360],[2,691,295,680,242],[2,668,189,645,146],[2,622,104,585,70],[2,556,44,522,28],[2,488,13,448,6],[2,409,0,360,0],[1,171,0],[2,131,0,111,12],[2,91,24,85,46],[2,79,67,79,102],[1,79,627],[2,79,674,100,695],[2,121,716,168,716],[4],[0,224,601],[1,224,115],[1,334,115],[2,370,115,391,117],[2,411,119,433,127],[2,455,135,471,149],[2,544,210,544,361],[2,544,467,512,520],[2,480,572,433,587],[2,386,601,320,601],[4]],e:[[0,441,226],[1,180,226],[2,181,181,198,146],[2,216,111,246,94],[2,275,76,311,76],[2,335,76,355,82],[2,375,87,393,99],[2,412,111,427,125],[2,443,139,468,162],[2,478,171,497,171],[2,518,171,530,160],[2,543,148,543,128],[2,543,110,529,86],[2,515,62,486,39],[2,458,17,414,2],[2,371,-12,315,-12],[2,187,-12,115,61],[2,44,134,44,260],[2,44,319,62,369],[2,79,420,113,456],[2,146,492,196,511],[2,245,531,305,531],[2,383,531,439,498],[2,495,465,523,413],[2,551,360,551,306],[2,551,256,522,241],[2,493,226,441,226],[4],[0,180,302],[1,422,302],[2,417,370,385,404],[2,353,438,301,438],[2,251,438,219,404],[2,187,369,180,302],[4]],E:[[0,550,604],[1,223,604],[1,223,428],[1,524,428],[2,557,428,573,413],[2,590,398,590,374],[2,590,350,574,334],[2,558,319,524,319],[1,223,319],[1,223,115],[1,561,115],[2,595,115,613,99],[2,630,83,630,57],[2,630,32,613,16],[2,595,0,561,0],[1,167,0],[2,120,0,99,21],[2,78,42,78,89],[1,78,627],[2,78,658,87,678],[2,97,698,116,707],[2,136,716,167,716],[1,550,716],[2,584,716,601,700],[2,618,685,618,660],[2,618,635,601,619],[2,584,604,550,604],[4]],f:[[0,58,518],[1,90,518],[1,90,558],[2,90,621,106,657],[2,122,694,159,711],[2,197,728,263,728],[2,380,728,380,671],[2,380,652,368,639],[2,355,626,339,626],[2,331,626,312,629],[2,293,632,280,632],[2,244,632,233,611],[2,223,589,223,550],[1,223,518],[1,256,518],[2,332,518,332,472],[2,332,439,312,431],[2,292,422,256,422],[1,223,422],[1,223,69],[2,223,29,204,9],[2,186,-12,156,-12],[2,127,-12,109,9],[2,90,29,90,69],[1,90,422],[1,53,422],[2,23,422,7,435],[2,-9,449,-9,470],[2,-9,518,58,518],[4]],F:[[0,506,604],[1,220,604],[1,220,421],[1,459,421],[2,492,421,509,406],[2,525,391,525,366],[2,525,341,508,327],[2,492,312,459,312],[1,220,312],[1,220,76],[2,220,31,200,10],[2,180,-12,148,-12],[2,116,-12,95,10],[2,75,32,75,76],[1,75,627],[2,75,658,84,678],[2,94,698,114,707],[2,133,716,164,716],[1,506,716],[2,541,716,557,700],[2,574,685,574,660],[2,574,635,557,619],[2,541,604,506,604],[4]],g:[[0,559,432],[1,559,45],[2,559,-21,545,-69],[2,531,-117,500,-148],[2,468,-180,418,-195],[2,367,-210,292,-210],[2,223,-210,169,-191],[2,115,-171,85,-141],[2,56,-110,56,-78],[2,56,-54,73,-38],[2,89,-23,113,-23],[2,142,-23,164,-49],[2,175,-62,186,-75],[2,198,-89,212,-98],[2,226,-108,245,-113],[2,265,-117,290,-117],[2,342,-117,370,-103],[2,399,-88,410,-63],[2,422,-37,424,-7],[2,426,22,427,88],[2,396,45,356,22],[2,315,0,260,0],[2,193,0,143,34],[2,93,68,66,130],[2,39,191,39,272],[2,39,332,55,380],[2,72,429,102,462],[2,132,495,172,512],[2,211,529,259,529],[2,315,529,357,507],[2,398,485,434,439],[1,434,457],[2,434,492,451,511],[2,468,530,495,530],[2,534,530,546,505],[2,559,479,559,432],[4],[0,173,263],[2,173,182,208,141],[2,244,99,300,99],[2,333,99,363,117],[2,392,135,411,171],[2,429,207,429,258],[2,429,339,393,385],[2,357,430,299,430],[2,242,430,207,387],[2,173,343,173,263],[4]],G:[[0,732,291],[1,732,154],[2,732,126,727,110],[2,721,94,707,81],[2,692,67,670,55],[2,605,20,545,4],[2,485,-12,414,-12],[2,332,-12,264,13],[2,196,39,148,87],[2,100,135,74,204],[2,49,273,49,358],[2,49,441,74,511],[2,99,580,147,628],[2,195,677,265,702],[2,334,728,422,728],[2,494,728,550,709],[2,605,689,640,660],[2,675,631,692,598],[2,710,565,710,540],[2,710,513,690,493],[2,669,474,641,474],[2,625,474,611,481],[2,597,489,587,502],[2,560,544,542,565],[2,523,587,491,602],[2,460,616,411,616],[2,361,616,321,599],[2,282,582,254,549],[2,226,516,211,468],[2,196,420,196,362],[2,196,236,254,168],[2,312,100,415,100],[2,465,100,510,113],[2,554,126,599,151],[1,599,267],[1,487,267],[2,446,267,426,279],[2,405,292,405,321],[2,405,345,422,360],[2,439,376,469,376],[1,634,376],[2,664,376,685,371],[2,706,365,719,347],[2,732,328,732,291],[4]],h:[[0,199,647],[1,199,449],[2,225,479,249,496],[2,273,513,302,521],[2,332,530,365,530],[2,416,530,455,508],[2,495,487,517,446],[2,531,422,536,392],[2,541,363,541,324],[1,541,69],[2,541,29,523,8],[2,504,-12,474,-12],[2,408,-12,408,69],[1,408,294],[2,408,358,389,392],[2,370,427,317,427],[2,281,427,253,406],[2,224,386,210,351],[2,199,321,199,245],[1,199,69],[2,199,29,181,9],[2,164,-12,132,-12],[2,66,-12,66,69],[1,66,647],[2,66,688,83,708],[2,101,728,132,728],[2,164,728,181,708],[2,199,687,199,647],[4]],H:[[0,224,640],[1,224,435],[1,537,435],[1,537,640],[2,537,684,557,706],[2,577,728,609,728],[2,642,728,662,706],[2,682,685,682,640],[1,682,76],[2,682,32,662,10],[2,641,-12,609,-12],[2,576,-12,557,10],[2,537,32,537,76],[1,537,317],[1,224,317],[1,224,76],[2,224,32,204,10],[2,183,-12,151,-12],[2,118,-12,99,10],[2,79,32,79,76],[1,79,640],[2,79,684,98,706],[2,118,728,151,728],[2,184,728,204,706],[2,224,685,224,640],[4]],i:[[0,202,454],[1,202,69],[2,202,29,183,8],[2,164,-12,135,-12],[2,105,-12,87,9],[2,69,30,69,69],[1,69,450],[2,69,490,87,510],[2,105,530,135,530],[2,164,530,183,510],[2,202,490,202,454],[4],[0,136,592],[2,108,592,89,609],[2,69,626,69,657],[2,69,686,89,704],[2,109,722,136,722],[2,162,722,182,706],[2,202,689,202,657],[2,202,626,183,609],[2,163,592,136,592],[4]],I:[[0,84,76],[1,84,640],[2,84,684,104,706],[2,124,728,156,728],[2,188,728,209,706],[2,229,685,229,640],[1,229,76],[2,229,32,209,10],[2,188,-12,156,-12],[2,125,-12,104,10],[2,84,32,84,76],[4]],j:[[0,203,450],[1,203,-2],[2,203,-50,200,-81],[2,197,-111,191,-125],[2,158,-210,50,-210],[2,-11,-210,-42,-193],[2,-73,-177,-73,-145],[2,-73,-122,-59,-107],[2,-45,-92,-22,-92],[2,-19,-92,-12,-93],[2,-6,-93,7,-94],[2,20,-95,25,-95],[2,52,-95,61,-74],[2,70,-53,70,1],[1,70,450],[2,70,490,88,510],[2,107,530,137,530],[2,167,530,185,510],[2,203,490,203,450],[4],[0,137,592],[2,109,592,90,609],[2,70,626,70,657],[2,70,686,90,704],[2,110,722,137,722],[2,163,722,183,706],[2,203,689,203,657],[2,203,626,184,609],[2,164,592,137,592],[4]],J:[[0,494,640],[1,494,265],[2,494,216,490,182],[2,486,148,471,113],[2,447,54,391,21],[2,334,-12,254,-12],[2,181,-12,133,11],[2,84,34,54,85],[2,39,112,29,148],[2,19,184,19,216],[2,19,250,38,268],[2,57,286,87,286],[2,116,286,130,270],[2,145,253,153,218],[2,161,180,169,158],[2,178,135,197,119],[2,217,103,253,103],[2,349,103,349,244],[1,349,640],[2,349,684,368,706],[2,388,728,421,728],[2,455,728,474,706],[2,494,684,494,640],[4]],k:[[0,401,49],[1,283,242],[1,211,174],[1,211,68],[2,211,29,191,9],[2,170,-12,144,-12],[2,113,-12,96,8],[2,78,29,78,69],[1,78,637],[2,78,682,95,705],[2,112,728,144,728],[2,175,728,193,707],[2,211,686,211,645],[1,211,322],[1,361,479],[2,389,508,403,519],[2,418,530,439,530],[2,464,530,480,514],[2,497,498,497,474],[2,497,445,443,396],[1,372,331],[1,509,116],[2,524,92,531,80],[2,537,67,537,56],[2,537,24,520,6],[2,502,-12,474,-12],[2,450,-12,437,1],[2,423,14,401,49],[4]],K:[[0,224,640],[1,224,389],[1,509,686],[2,529,708,544,718],[2,558,728,582,728],[2,613,728,633,710],[2,652,691,652,665],[2,652,633,619,602],[1,443,435],[1,646,144],[2,667,114,678,91],[2,689,68,689,47],[2,689,23,670,5],[2,651,-12,619,-12],[2,589,-12,570,1],[2,551,14,538,35],[2,524,57,514,74],[1,343,338],[1,224,224],[1,224,76],[2,224,31,204,10],[2,183,-12,151,-12],[2,132,-12,115,-2],[2,98,7,89,24],[2,82,38,81,56],[2,79,74,79,108],[1,79,640],[2,79,684,98,706],[2,118,728,151,728],[2,184,728,204,706],[2,224,685,224,640],[4]],l:[[0,69,69],[1,69,647],[2,69,687,87,708],[2,104,728,135,728],[2,165,728,184,708],[2,202,688,202,647],[1,202,69],[2,202,28,183,8],[2,165,-12,135,-12],[2,105,-12,87,9],[2,69,30,69,69],[4]],L:[[0,220,640],[1,220,119],[1,514,119],[2,549,119,568,102],[2,587,85,587,59],[2,587,33,568,16],[2,550,0,514,0],[1,164,0],[2,117,0,96,21],[2,75,42,75,89],[1,75,640],[2,75,684,95,706],[2,115,728,147,728],[2,180,728,200,706],[2,220,685,220,640],[4]],m:[[0,512,249],[1,512,72],[2,512,30,493,9],[2,474,-12,443,-12],[2,413,-12,394,9],[2,375,30,375,72],[1,375,284],[2,375,334,372,362],[2,368,390,353,408],[2,338,426,305,426],[2,240,426,219,381],[2,198,336,198,252],[1,198,72],[2,198,30,179,9],[2,161,-12,130,-12],[2,100,-12,80,9],[2,61,30,61,72],[1,61,453],[2,61,491,78,510],[2,96,530,124,530],[2,151,530,170,511],[2,188,493,188,461],[1,188,448],[2,223,490,262,509],[2,302,529,350,529],[2,400,529,437,509],[2,473,489,496,448],[2,530,489,568,509],[2,607,529,654,529],[2,708,529,748,507],[2,788,486,807,446],[2,824,410,824,332],[1,824,72],[2,824,30,805,9],[2,786,-12,755,-12],[2,725,-12,705,9],[2,686,30,686,72],[1,686,296],[2,686,339,682,365],[2,679,391,663,408],[2,646,426,614,426],[2,587,426,564,410],[2,540,395,527,368],[2,512,334,512,249],[4]],M:[[0,320,108],[1,205,564],[1,205,70],[2,205,29,187,8],[2,168,-12,138,-12],[2,109,-12,90,8],[2,72,28,72,70],[1,72,636],[2,72,683,96,699],[2,121,716,162,716],[1,207,716],[2,248,716,266,708],[2,284,701,293,682],[2,302,663,313,620],[1,417,228],[1,521,620],[2,532,663,541,682],[2,550,701,568,708],[2,586,716,627,716],[1,672,716],[2,713,716,738,699],[2,762,683,762,636],[1,762,70],[2,762,29,744,8],[2,726,-12,695,-12],[2,666,-12,647,8],[2,629,29,629,70],[1,629,564],[1,514,108],[2,503,63,496,43],[2,489,22,470,5],[2,451,-12,417,-12],[2,392,-12,374,-1],[2,356,10,347,27],[2,337,44,331,65],[2,326,85,320,108],[4]],n:[[0,190,456],[1,190,440],[2,225,486,267,508],[2,309,530,363,530],[2,416,530,457,507],[2,499,484,519,442],[2,532,417,536,389],[2,540,361,540,317],[1,540,69],[2,540,29,522,8],[2,503,-12,474,-12],[2,444,-12,426,9],[2,407,30,407,69],[1,407,291],[2,407,357,389,392],[2,371,427,316,427],[2,280,427,251,406],[2,222,384,208,347],[2,198,317,198,236],[1,198,69],[2,198,28,179,8],[2,161,-12,131,-12],[2,102,-12,83,9],[2,65,30,65,69],[1,65,454],[2,65,492,82,511],[2,98,530,127,530],[2,145,530,159,521],[2,173,513,181,497],[2,190,480,190,456],[4]],N:[[0,267,641],[1,546,219],[1,546,645],[2,546,687,564,707],[2,582,728,612,728],[2,643,728,661,707],[2,679,687,679,645],[1,679,82],[2,679,-12,601,-12],[2,582,-12,566,-7],[2,550,-1,537,11],[2,523,23,511,40],[2,500,56,488,73],[1,216,490],[1,216,71],[2,216,30,197,9],[2,178,-12,148,-12],[2,117,-12,99,9],[2,80,30,80,71],[1,80,623],[2,80,658,88,678],[2,97,700,119,714],[2,140,728,165,728],[2,185,728,198,722],[2,212,715,223,705],[2,233,694,244,677],[2,255,660,267,641],[4]],o:[[0,568,259],[2,568,199,549,149],[2,531,99,496,63],[2,460,26,412,7],[2,363,-12,302,-12],[2,241,-12,193,7],[2,145,27,109,63],[2,74,100,55,149],[2,37,199,37,259],[2,37,319,56,370],[2,74,420,109,456],[2,144,491,193,510],[2,242,530,302,530],[2,362,530,412,510],[2,461,491,496,455],[2,531,418,550,369],[2,568,319,568,259],[4],[0,434,259],[2,434,340,398,386],[2,362,431,302,431],[2,263,431,233,411],[2,203,391,187,351],[2,171,312,171,259],[2,171,207,187,167],[2,203,128,232,108],[2,262,87,302,87],[2,362,87,398,133],[2,434,178,434,259],[4]],O:[[0,393,728],[2,504,728,584,683],[2,664,638,705,554],[2,746,471,746,359],[2,746,276,724,208],[2,701,140,656,90],[2,611,41,546,14],[2,480,-12,396,-12],[2,312,-12,246,15],[2,179,42,135,91],[2,90,141,68,210],[2,45,279,45,360],[2,45,442,69,511],[2,92,580,137,628],[2,182,677,247,702],[2,311,728,393,728],[4],[0,599,360],[2,599,438,574,496],[2,548,554,501,583],[2,454,613,393,613],[2,350,613,313,596],[2,276,580,249,549],[2,223,518,207,469],[2,192,420,192,360],[2,192,299,207,250],[2,223,200,251,168],[2,279,135,315,119],[2,352,103,395,103],[2,451,103,497,131],[2,544,159,572,217],[2,599,275,599,360],[4]],p:[[0,192,455],[1,192,439],[2,229,485,270,507],[2,311,529,362,529],[2,423,529,475,497],[2,527,465,557,404],[2,587,343,587,260],[2,587,198,570,147],[2,552,95,522,60],[2,492,25,450,7],[2,409,-12,362,-12],[2,305,-12,266,11],[2,227,34,192,78],[1,192,-122],[2,192,-210,128,-210],[2,90,-210,78,-187],[2,66,-165,66,-121],[1,66,454],[2,66,492,83,511],[2,99,530,128,530],[2,156,530,174,510],[2,192,491,192,455],[4],[0,453,261],[2,453,314,437,352],[2,421,390,392,410],[2,364,430,329,430],[2,274,430,236,387],[2,198,343,198,259],[2,198,179,236,135],[2,273,91,329,91],[2,362,91,391,110],[2,419,129,436,168],[2,453,207,453,261],[4]],P:[[0,356,279],[1,223,279],[1,223,76],[2,223,33,203,10],[2,182,-12,151,-12],[2,118,-12,98,10],[2,78,32,78,75],[1,78,627],[2,78,675,100,695],[2,122,716,170,716],[1,356,716],[2,438,716,483,703],[2,527,691,559,663],[2,591,634,607,593],[2,624,552,624,501],[2,624,392,557,335],[2,489,279,356,279],[4],[0,321,607],[1,223,607],[1,223,388],[1,321,388],[2,372,388,406,399],[2,441,410,459,434],[2,477,458,477,498],[2,477,545,449,575],[2,418,607,321,607],[4]],q:[[0,434,-121],[1,434,67],[2,396,28,354,8],[2,312,-12,261,-12],[2,199,-12,148,21],[2,97,53,68,115],[2,39,176,39,259],[2,39,344,68,405],[2,98,465,150,497],[2,202,529,265,529],[2,319,529,361,507],[2,404,484,434,439],[1,434,455],[2,434,492,452,511],[2,469,530,497,530],[2,525,530,542,511],[2,560,492,560,455],[1,560,-121],[2,560,-210,497,-210],[2,458,-210,446,-186],[2,434,-162,434,-121],[4],[0,173,260],[2,173,206,190,167],[2,208,128,236,110],[2,264,91,297,91],[2,333,91,362,110],[2,392,128,410,167],[2,428,206,428,262],[2,428,302,418,334],[2,407,367,389,388],[2,371,409,348,420],[2,324,430,298,430],[2,244,430,208,386],[2,173,341,173,260],[4]],Q:[[0,654,89],[2,686,67,723,47],[2,761,27,773,15],[2,785,3,785,-19],[2,785,-35,771,-50],[2,756,-66,736,-66],[2,719,-66,696,-55],[2,672,-44,640,-24],[2,608,-3,570,24],[2,499,-12,396,-12],[2,313,-12,246,14],[2,180,41,135,91],[2,90,141,68,210],[2,45,279,45,360],[2,45,442,69,511],[2,92,580,137,628],[2,182,677,247,702],[2,311,728,393,728],[2,504,728,584,683],[2,664,638,705,554],[2,746,471,746,359],[2,746,188,654,89],[4],[0,540,168],[2,570,203,585,250],[2,599,297,599,360],[2,599,438,574,496],[2,548,554,501,583],[2,454,613,393,613],[2,350,613,313,596],[2,276,580,249,549],[2,223,518,207,469],[2,192,420,192,360],[2,192,236,250,170],[2,307,103,395,103],[2,431,103,469,118],[2,446,135,412,152],[2,377,169,365,179],[2,352,188,352,205],[2,352,220,364,231],[2,376,242,391,242],[2,436,242,540,168],[4]],r:[[0,201,180],[1,201,69],[2,201,28,182,8],[2,163,-12,134,-12],[2,105,-12,86,8],[2,68,29,68,69],[1,68,440],[2,68,530,133,530],[2,166,530,181,509],[2,195,488,197,447],[2,221,488,246,509],[2,271,530,313,530],[2,355,530,395,509],[2,434,488,434,453],[2,434,429,417,413],[2,400,397,381,397],[2,374,397,345,406],[2,317,415,296,415],[2,267,415,248,400],[2,229,384,219,354],[2,209,324,205,282],[2,201,240,201,180],[4]],R:[[0,273,306],[1,222,306],[1,222,76],[2,222,31,202,9],[2,182,-12,150,-12],[2,115,-12,96,10],[2,77,33,77,76],[1,77,627],[2,77,674,98,695],[2,119,716,166,716],[1,402,716],[2,451,716,485,712],[2,520,708,548,695],[2,582,681,607,654],[2,633,628,647,593],[2,660,558,660,519],[2,660,439,615,391],[2,570,343,478,323],[2,517,303,552,263],[2,587,223,615,177],[2,642,132,657,96],[2,673,60,673,46],[2,673,32,664,18],[2,655,4,639,-4],[2,624,-12,603,-12],[2,579,-12,562,-1],[2,545,11,533,28],[2,521,46,501,80],[1,443,177],[2,412,230,387,258],[2,362,286,337,296],[2,312,306,273,306],[4],[0,356,607],[1,222,607],[1,222,410],[1,352,410],[2,404,410,440,419],[2,476,428,494,450],[2,513,472,513,510],[2,513,540,498,562],[2,483,585,456,596],[2,431,607,356,607],[4]],s:[[0,498,162],[2,498,107,471,68],[2,444,28,392,8],[2,339,-12,264,-12],[2,192,-12,141,10],[2,90,32,65,65],[2,41,98,41,131],[2,41,153,57,168],[2,72,184,96,184],[2,117,184,128,174],[2,140,164,150,145],[2,170,109,199,92],[2,228,74,277,74],[2,317,74,343,92],[2,368,110,368,133],[2,368,168,342,184],[2,315,200,254,215],[2,185,232,142,251],[2,99,270,73,300],[2,47,331,47,376],[2,47,416,71,452],[2,95,487,141,509],[2,188,530,254,530],[2,306,530,347,519],[2,388,508,416,490],[2,443,472,458,450],[2,472,428,472,407],[2,472,384,457,370],[2,441,355,413,355],[2,393,355,378,367],[2,364,378,345,402],[2,330,421,310,433],[2,289,445,254,445],[2,218,445,194,429],[2,170,414,170,391],[2,170,370,188,357],[2,205,343,235,334],[2,265,326,317,313],[2,379,298,418,277],[2,458,256,478,227],[2,498,199,498,162],[4]],S:[[0,622,215],[2,622,150,589,98],[2,555,46,491,17],[2,426,-12,338,-12],[2,232,-12,163,28],[2,114,57,84,105],[2,53,153,53,198],[2,53,225,72,243],[2,90,262,118,262],[2,141,262,157,248],[2,173,233,184,204],[2,198,170,214,147],[2,229,124,258,109],[2,287,94,334,94],[2,398,94,439,124],[2,479,154,479,199],[2,479,235,457,257],[2,436,279,401,291],[2,367,303,309,316],[2,232,334,180,358],[2,128,382,97,424],[2,67,466,67,528],[2,67,587,99,633],[2,131,679,192,703],[2,253,728,336,728],[2,402,728,450,712],[2,498,695,530,668],[2,562,641,576,611],[2,591,582,591,553],[2,591,527,573,507],[2,554,486,527,486],[2,502,486,489,498],[2,476,511,461,539],[2,441,580,414,602],[2,387,625,326,625],[2,270,625,236,600],[2,201,576,201,541],[2,201,520,213,504],[2,225,488,245,477],[2,266,466,287,459],[2,308,453,356,441],[2,417,427,466,410],[2,515,393,549,368],[2,583,344,603,306],[2,622,269,622,215],[4]],t:[[0,76,518],[1,91,518],[1,91,598],[2,91,630,93,649],[2,94,667,102,680],[2,110,694,125,702],[2,139,711,157,711],[2,183,711,203,692],[2,217,679,220,661],[2,224,643,224,609],[1,224,518],[1,273,518],[2,301,518,316,505],[2,331,491,331,470],[2,331,443,310,433],[2,289,422,249,422],[1,224,422],[1,224,177],[2,224,146,226,129],[2,229,112,238,101],[2,248,91,269,91],[2,281,91,301,95],[2,321,99,332,99],[2,348,99,361,86],[2,374,73,374,54],[2,374,22,339,5],[2,304,-12,238,-12],[2,175,-12,143,9],[2,111,30,101,67],[2,91,104,91,166],[1,91,422],[1,73,422],[2,44,422,29,436],[2,14,449,14,470],[2,14,491,30,505],[2,46,518,76,518],[4]],T:[[0,543,596],[1,385,596],[1,385,76],[2,385,31,365,10],[2,345,-12,313,-12],[2,281,-12,260,10],[2,240,32,240,76],[1,240,596],[1,82,596],[2,45,596,27,613],[2,9,629,9,656],[2,9,684,28,700],[2,46,716,82,716],[1,543,716],[2,581,716,599,699],[2,617,683,617,656],[2,617,629,599,613],[2,580,596,543,596],[4]],u:[[0,415,63],[1,415,80],[2,391,50,365,29],[2,338,9,307,-1],[2,276,-11,236,-11],[2,188,-11,149,9],[2,111,29,90,64],[2,65,106,65,186],[1,65,450],[2,65,490,83,510],[2,101,530,131,530],[2,161,530,180,510],[2,198,490,198,450],[1,198,237],[2,198,190,206,159],[2,214,127,234,110],[2,254,92,289,92],[2,323,92,353,112],[2,382,132,396,164],[2,407,192,407,288],[1,407,450],[2,407,490,426,510],[2,444,530,474,530],[2,504,530,522,510],[2,540,490,540,450],[1,540,64],[2,540,26,523,7],[2,505,-12,478,-12],[2,451,-12,433,8],[2,415,27,415,63],[4]],U:[[0,79,296],[1,79,640],[2,79,684,99,706],[2,119,728,151,728],[2,185,728,204,706],[2,224,684,224,640],[1,224,288],[2,224,228,238,188],[2,251,147,285,125],[2,319,103,381,103],[2,466,103,501,148],[2,536,193,536,285],[1,536,640],[2,536,685,556,706],[2,575,728,608,728],[2,641,728,661,706],[2,681,685,681,640],[1,681,296],[2,681,212,665,156],[2,648,100,603,57],[2,564,21,512,4],[2,460,-12,391,-12],[2,309,-12,249,6],[2,189,23,152,61],[2,114,98,97,156],[2,79,215,79,296],[4]],v:[[0,163,447],[1,271,144],[1,387,460],[2,401,498,414,514],[2,427,530,454,530],[2,479,530,497,513],[2,515,496,515,473],[2,515,464,512,453],[2,509,441,505,431],[2,500,420,495,407],[1,367,90],[2,362,76,353,55],[2,345,34,334,19],[2,324,4,308,-4],[2,293,-12,271,-12],[2,243,-12,226,1],[2,209,14,201,29],[2,193,44,174,90],[1,47,404],[2,42,416,38,427],[2,33,439,30,451],[2,27,463,27,472],[2,27,486,35,499],[2,43,513,58,521],[2,73,530,90,530],[2,123,530,135,511],[2,148,492,163,447],[4]],V:[[0,184,633],[1,346,153],[1,509,636],[2,521,674,528,689],[2,534,704,549,716],[2,563,728,589,728],[2,607,728,623,719],[2,639,709,648,694],[2,657,679,657,663],[2,657,652,654,640],[2,651,627,647,615],[2,643,604,638,591],[1,465,123],[2,456,96,446,72],[2,437,48,425,30],[2,413,11,392,0],[2,372,-12,343,-12],[2,313,-12,293,-1],[2,273,11,260,30],[2,248,48,239,72],[2,229,96,220,123],[1,50,587],[2,45,600,41,612],[2,36,624,33,638],[2,30,652,30,662],[2,30,687,50,708],[2,70,728,100,728],[2,137,728,153,705],[2,168,683,184,633],[4]],w:[[0,152,447],[1,239,149],[1,318,426],[2,331,469,337,485],[2,343,501,360,515],[2,376,530,406,530],[2,436,530,452,515],[2,469,501,476,484],[2,483,467,495,426],[1,574,149],[1,662,447],[2,671,479,676,493],[2,682,508,694,519],[2,707,530,731,530],[2,755,530,772,513],[2,790,497,790,474],[2,790,454,775,412],[1,666,93],[2,652,52,644,34],[2,636,16,619,2],[2,603,-12,573,-12],[2,543,-12,526,3],[2,508,18,500,40],[2,492,62,482,97],[1,406,357],[1,332,97],[2,317,43,300,15],[2,283,-12,240,-12],[2,218,-12,203,-4],[2,188,5,177,21],[2,167,37,159,58],[2,151,80,147,93],[1,39,412],[2,23,457,23,474],[2,23,496,40,513],[2,57,530,82,530],[2,115,530,127,511],[2,139,492,152,447],[4]],W:[[0,585,113],[1,469,542],[1,352,113],[2,338,64,330,43],[2,322,21,302,5],[2,282,-12,249,-12],[2,222,-12,205,-2],[2,188,8,177,26],[2,166,44,159,70],[2,152,95,147,116],[1,28,598],[2,17,640,17,662],[2,17,690,37,709],[2,56,728,85,728],[2,125,728,138,703],[2,152,677,162,629],[1,256,211],[1,361,602],[2,373,647,382,670],[2,391,694,412,711],[2,433,728,469,728],[2,506,728,526,710],[2,546,692,554,671],[2,562,650,575,602],[1,681,211],[1,775,629],[2,782,662,788,680],[2,794,699,809,713],[2,824,728,852,728],[2,880,728,900,709],[2,920,690,920,662],[2,920,642,909,598],[1,790,116],[2,778,67,770,45],[2,762,22,742,5],[2,723,-12,688,-12],[2,655,-12,635,4],[2,615,21,607,42],[2,599,63,585,113],[4]],x:[[0,358,43],[1,261,185],[1,162,43],[2,141,13,126,0],[2,111,-12,88,-12],[2,63,-12,45,4],[2,27,20,27,40],[2,27,61,54,100],[1,175,273],[1,68,417],[2,40,453,40,479],[2,40,500,57,515],[2,73,530,100,530],[2,124,530,139,517],[2,154,503,175,475],[1,261,357],[1,345,475],[2,366,504,382,517],[2,397,530,420,530],[2,446,530,464,515],[2,481,500,481,479],[2,481,464,474,450],[2,467,436,452,417],[1,345,273],[1,466,100],[2,494,60,494,39],[2,494,18,477,3],[2,459,-12,433,-12],[2,410,-12,394,1],[2,378,14,358,43],[4]],X:[[0,52,139],[1,212,373],[1,77,581],[2,58,611,49,633],[2,39,655,39,675],[2,39,695,57,712],[2,76,728,102,728],[2,132,728,149,710],[2,166,692,196,644],[1,303,470],[1,418,644],[2,432,666,442,682],[2,452,697,461,708],[2,471,718,482,723],[2,494,728,509,728],[2,536,728,553,712],[2,571,695,571,673],[2,571,640,533,584],[1,392,373],[1,544,139],[2,564,108,574,88],[2,583,68,583,50],[2,583,33,575,19],[2,566,4,551,-4],[2,536,-12,517,-12],[2,497,-12,482,-4],[2,468,5,459,18],[2,451,30,427,67],[1,301,265],[1,167,61],[2,151,37,145,27],[2,138,17,129,8],[2,120,-1,107,-7],[2,94,-12,77,-12],[2,51,-12,33,4],[2,16,20,16,51],[2,16,87,52,139],[4]],y:[[0,192,-29],[1,204,1],[1,40,414],[2,25,450,25,466],[2,25,483,34,498],[2,42,512,58,521],[2,73,530,90,530],[2,119,530,133,511],[2,148,493,159,459],[1,272,131],[1,379,436],[2,392,473,402,494],[2,412,515,424,522],[2,435,530,456,530],[2,471,530,485,522],[2,499,514,507,500],[2,514,486,514,471],[2,512,462,508,445],[2,503,428,497,410],[1,323,-45],[2,301,-105,279,-139],[2,258,-173,222,-192],[2,187,-210,127,-210],[2,68,-210,39,-197],[2,10,-185,10,-151],[2,10,-128,24,-115],[2,38,-103,65,-103],[2,76,-103,86,-106],[2,99,-109,108,-109],[2,131,-109,144,-102],[2,157,-95,168,-78],[2,178,-62,192,-29],[4]],Y:[[0,238,76],[1,238,303],[1,63,574],[2,40,611,31,631],[2,21,652,21,667],[2,21,692,40,710],[2,60,728,88,728],[2,118,728,133,711],[2,148,694,179,644],[1,313,427],[1,448,644],[2,460,664,469,678],[2,477,691,487,703],[2,497,715,509,722],[2,521,728,539,728],[2,566,728,585,710],[2,603,692,603,669],[2,603,650,594,631],[2,584,612,562,578],[1,383,303],[1,383,76],[2,383,32,362,10],[2,342,-12,310,-12],[2,278,-12,258,10],[2,238,31,238,76],[4]],z:[[0,431,377],[1,187,104],[1,448,104],[2,480,104,496,89],[2,512,74,512,51],[2,512,28,496,14],[2,480,0,448,0],[1,87,0],[2,49,0,30,17],[2,11,33,11,62],[2,11,79,24,96],[2,38,114,79,160],[2,123,209,159,249],[2,195,288,226,323],[2,256,357,277,381],[2,297,405,309,422],[1,111,422],[2,70,422,49,429],[2,28,437,28,468],[2,28,491,44,504],[2,60,518,89,518],[1,395,518],[2,438,518,460,506],[2,483,493,483,461],[2,483,450,479,439],[2,474,427,469,420],[2,463,413,454,402],[2,445,392,431,377],[4]],Z:[[0,59,167],[1,427,607],[1,111,607],[2,78,607,61,622],[2,44,636,44,660],[2,44,685,61,700],[2,78,716,111,716],[1,518,716],[2,597,716,597,642],[2,597,607,584,586],[2,571,565,531,518],[1,187,109],[1,566,109],[2,600,109,616,95],[2,633,81,633,56],[2,633,30,616,15],[2,600,0,566,0],[1,101,0],[2,54,0,30,21],[2,6,42,6,78],[2,6,90,10,101],[2,14,111,20,120],[2,27,129,39,143],[2,50,157,59,167],[4]]},on=(i=0,t=0,e=0)=>new U(i,t,e),tn=Math.PI,Le=(i,t,e)=>Math.max(t,Math.min(e,i)),fs=i=>i*i*(3-2*i),mc=["#fa494a","#09add1","#ffac0f","#9162ee","#0eb993","#fa539e","#3882f4","#ff7132"],ie=i=>document.querySelector(i),an=(i,t)=>(i.add(t),t),Fo=window.EXPLORE_SCENES=[["The Cloud Meadow","\u4E91\u6735\u8349\u5730","Walk with me. Find the floating letters. Let\u2019s make a cloud!","\u8DDF\u7740\u6211\u8D70\uFF0C\u627E\u5230\u6F02\u6D6E\u7684\u5B57\u6BCD\u3002\u4E00\u8D77\u53D8\u51FA\u4E00\u6735\u4E91\uFF01","cloud"],["A Magical Picnic","\u9B54\u6CD5\u91CE\u9910","Look on the ground. Find the letters for snack. What will appear?","\u770B\u770B\u5730\u9762\uFF0C\u627E\u5230 snack \u7684\u5B57\u6BCD\u3002\u4F1A\u53D8\u51FA\u4EC0\u4E48\u5462\uFF1F","snack"],["A Surprising Change","\u610F\u5916\u7684\u53D8\u5316","Biff takes away c. A letter e floats down. Watch what happens!","Biff \u62FF\u8D70 c\uFF0C\u4E00\u4E2A e \u98D8\u4E0B\u6765\u3002\u770B\u770B\u4F1A\u53D1\u751F\u4EC0\u4E48\uFF01","change"],["Around the Snake","\u7ED5\u8FC7\u5C0F\u86C7","Go around the snake. Find k, e, and y. Can this key take us home?","\u7ED5\u8FC7\u5C0F\u86C7\uFF0C\u627E\u5230 k\u3001e\u3001y\u3002\u8FD9\u628A\u94A5\u5319\u80FD\u5E26\u6211\u4EEC\u56DE\u5BB6\u5417\uFF1F","key"],["The Orange Grove","\u6A59\u5B50\u6811\u6797","We need the letter g. Walk to the orange. Open it and look inside.","\u6211\u4EEC\u9700\u8981 g\u3002\u8D70\u5411\u6A59\u5B50\uFF0C\u6253\u5F00\u5B83\u770B\u770B\u3002","orange"],["The Way Home","\u56DE\u5BB6\u7684\u9B54\u6CD5","We found g! Bring the letters together to make a magic key.","\u627E\u5230 g \u4E86\uFF01\u8BA9\u5B57\u6BCD\u6C47\u5408\uFF0C\u53D8\u51FA\u9B54\u6CD5\u94A5\u5319\u3002","magickey"]],Yg=["cloud","snack","snack","key","orange","magic key"],Vu=["\u4E91\u6735\u8349\u5730","\u9B54\u6CD5\u70B9\u5FC3","\u70B9\u5FC3\u53D8\u5C0F\u86C7","\u7ED5\u8FC7\u5C0F\u86C7","\u6A59\u5B50\u91CC\u7684\u79D8\u5BC6","\u9B54\u6CD5\u94A5\u5319"],Zg="This is a key, but it is not the magic key.",wr=i=>on(-Math.sin(i),0,-Math.cos(i)),gc=i=>on(Math.cos(i),0,-Math.sin(i)),ku=(i,t)=>Math.atan2(Math.sin(i-t),Math.cos(i-t));function Uo(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Hs(e);return n.colorSpace=Ce,n}function Gu(i=!1){return Uo(128,(t,e)=>{let n=t.createRadialGradient(64,64,0,64,64,64),s=i?["#283837bc","#26303672","#22253100"]:["#fffddff5","#ffed7988","#ffca1200"];n.addColorStop(0,s[0]),n.addColorStop(.5,s[1]),n.addColorStop(1,s[2]),t.fillStyle=n,t.fillRect(0,0,e,e)})}function Jg(i,t=!1){let e=new hr;e.userData.style={fillRule:"evenodd"};for(let[l,...c]of qg[i]){let h=c.map(u=>u*.001);l===0&&e.moveTo(...h),l===1&&e.lineTo(...h),l===2&&e.quadraticCurveTo(...h),l===3&&e.bezierCurveTo(...h),l===4&&e.currentPath.closePath()}let n=new tr(e.toShapes(),{curveSegments:t?2:4,depth:.124,bevelEnabled:!0,bevelThickness:.038,bevelSize:.023,bevelSegments:t?1:Ge?2:4});n.computeBoundingBox();let s=n.boundingBox.getSize(on()),r=n.boundingBox.getCenter(on());n.translate(-r.x,-r.y,-r.z),n.userData={height:s.y,width:s.x,base:r.y};let a=n.attributes.position,o=new Float32Array(a.count*3);for(let l=0;l<a.count;l++){let c=Le(.5+a.getY(l)/s.y,0,1),h=Le((a.getZ(l)+.1)*5,0,1);o[3*l]=.69+.34*c+.1*h,o[3*l+1]=.54+.42*c+.14*h,o[3*l+2]=.68+.32*c+.08*h}return n.setAttribute("color",new Xe(o,3)),n}function $g(i){let t=new Set;i.traverse(e=>{e.geometry&&t.add(e.geometry);for(let n of[e.material].flat())n&&(t.add(n),n.map&&t.add(n.map))}),t.forEach(e=>e.dispose())}var _c=class{constructor(t){this.el=t,this.rand=8786,this.cache={},this.shapes={},this.paint={},this.tex={},this.t=0,this.floating=[],this.sparks=[],this.scenery=[],this.decor=[],this.scene=new Ns,this.camera=new We(50,1,.08,165),this.renderer=new Lo({antialias:!Ge,alpha:!1,powerPreference:Ge?"low-power":"high-performance"}),this.renderer.outputColorSpace=Ce,this.renderer.setClearColor(10280950),this.el.append(this.renderer.domElement),this.scene.fog=new Ds(12708851,.021),this.load=new ir(new is),this.propMaps={},this.glow=Gu(),this.ao=Gu(!0),this.ground=new $e(new U(0,1,0),0),this.ray=new lr,this.pos=on(),this.yaw=0,this.heading=0,this.keys={},this.running=!0,this.timeouts=[],this.resize=()=>{let e=this.el.clientWidth,n=this.el.clientHeight;if(!e||!n||e===this.w&&n===this.h)return;let s=e/n;this.portrait=s<1,this.renderer.setPixelRatio(Math.min(devicePixelRatio||1,Ge?1.6:2,Math.sqrt((Ge?74e4:19e5)/(e*n)))),this.renderer.setSize(e,n,!1),this.camera.aspect=s,this.camera.fov=s<.85?56:50,this.camera.updateProjectionMatrix(),this.w=e,this.h=n},this.resize(),this.ro=new ResizeObserver(this.resize),this.ro.observe(t),this.landscape(),this.party(),this.bind(),this.fixedCount=this.scene.children.length,this.floatCount=this.floating.length,this.starTex=null,this.fixedKeys=null,this.last=performance.now(),this.frame=this.frame.bind(this),this.req=requestAnimationFrame(this.frame),this.fixedKeys=new Set(Object.keys(this))}switchView(t){for(this.timeouts.forEach(clearTimeout),this.timeouts.length=0,window.removeEventListener("keydown",this.down),window.removeEventListener("keyup",this.up),window.removeEventListener("blur",this.blur),this.ro.disconnect();this.scene.children.length>this.fixedCount;){let e=this.scene.children[this.scene.children.length-1];e.traverse(n=>{n.isInstancedMesh&&(n.geometry.dispose(),n.dispose()),n.material?.dispose()}),e.removeFromParent()}for(let e of Object.keys(this))this.fixedKeys.has(e)||delete this[e];this.floating.length=this.floatCount,this.sparks.length=0,this.pointer.visible=!1,this.t=0,this.keys={},this.walkPhase=0,this.el=t,t.append(this.renderer.domElement),this.resize(),this.ro.observe(t),this.bind(),this.last=performance.now()-33}random(){return this.rand=Math.imul(this.rand,1664525)+1013904223>>>0,this.rand/4294967296}texFor(t){if(!this.tex[t]){let e=this.tex[t]=this.load.load(IMG[t],()=>{if(t==="props"&&this.running)for(let n of Object.values(this.propMaps))n.needsUpdate=!0});e.colorSpace=Ce}return this.tex[t]}sprite(t,e,n=e,s=!0,r=this.scene){let a=new Ki({map:t,transparent:!0,depthWrite:!1,depthTest:s,alphaTest:.007,fog:!1}),o=an(r,new Bs(a));return o.scale.set(e,n,1),o}shadow(t,e,n,s=n*.58,r=.53,a=this.scene){let o=an(a,new Ie(this.quad??=new jn(1,1),new Kn({map:this.ao,transparent:!0,opacity:r,depthWrite:!1})));return o.scale.set(n,s,1),o.rotation.x=-tn/2,o.position.set(t,.012,e),o}letter(t,e,n,s=!1,r=this.scene){let a=!s&&n<3.1,o=this.shapes[t+(a?"far":"")]??=Jg(t,a),l=e%mc.length,c=this.paint[l]??=new ns({color:mc[l],vertexColors:!0,specular:8416853,shininess:39}),h=an(r,new Ie(o,s?c.clone():c));return h.scale.setScalar(n/o.userData.height),s&&(h.material.transparent=!0,h.material.depthTest=!1,h.material.depthWrite=!1,h.material.fog=!1,h.renderOrder=4),h.userData={ch:t,height:n,normal:h.scale.x},h}landscape(){an(this.scene,new rs(16774360,2.14)).position.set(-8,12,7),an(this.scene,new rs(16773861,1.26)).position.set(5,7,-6),an(this.scene,new rr(16775935,12896444,1.74));let n=an(this.scene,new Ie(new mi(110,Ge?26:48,Ge?14:24),new sn({side:Pe,depthWrite:!1,uniforms:{bot:{value:new kt("#fffbe6")},mid:{value:new kt("#8ae2ff")},top:{value:new kt("#2e9df4")}},vertexShader:"varying vec3 v;void main(){v=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 v;uniform vec3 bot,mid,top;void main(){vec3 d=normalize(v);float h=max(0.,d.y);
      vec3 color=mix(mix(bot,mid,smoothstep(-.05,.16,h)),top,smoothstep(.05,.48,h));
      color+=vec3(.35,.24,.14)*pow(max(0.,dot(d,normalize(vec3(-.65,.4,-1.)))),12.);
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
     }`})));this.sky=n;let s=()=>this.random(),r=Uo(Ge?768:1536,(y,b)=>{y.fillStyle="#a6d95e",y.fillRect(0,0,b,b);for(let x=0;x<1800;x++){let A=b*s(),w=b*s(),_=12+65*s();y.fillStyle=["#f4eb6544","#79bd5766","#61b45744","#fff09e3b"][x%4];for(let T of[0,A<_?b:-b])for(let F of[0,w<_?b:-b])y.beginPath(),y.ellipse(A+T,w+F,_,_*.63,-.2,0,2*tn),y.fill()}for(let x=0;x<(Ge?11250:45e3);x++){let A=b*s(),w=b*s(),_=2+6*s();y.fillStyle=["#439d5055","#ffffb15b","#fff2ba61","#68a34042"][x%4],y.beginPath(),y.moveTo(A,w),y.quadraticCurveTo(A+1,w-_*.8,A+_*.75,w-_),y.lineTo(A+_*.45,w),y.fill()}});r.wrapS=r.wrapT=Wi,r.repeat.set(12,12),r.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());let a=new jn(140,140,Ge?70:160,Ge?70:160);a.rotateX(-tn/2);let o=a.attributes.position,l=new Float32Array(o.count*3);for(let y=0;y<o.count;y++){let b=o.getX(y),x=o.getZ(y),A=Math.hypot(b,x+7),w=fs(Le((A-24)/16,0,1));o.setY(y,o.getY(y)+w*(1.8+1.6*Math.sin(.29*b)*Math.cos(x*.4)+1.6*Math.sin(x*.24+b*.19)));let _=1-fs(Le((Math.abs(b-1.6*Math.sin(x*.48))-1.15)/2.2,0,1)),T=.92+.05*Math.sin(b*.82+x*.6)+.05*Math.cos(b*.5-x*.9);l[3*y]=(.82+_*.74)*T,l[3*y+1]=(.99+_*.17)*T,l[3*y+2]=(.94+_*.32)*T}a.setAttribute("color",new Xe(l,3)),an(this.scene,new Ie(a,new Kn({map:r,vertexColors:!0})));let c=[],h=[],u=[],d=[],f=(y,b,x,A,w,_,T,F=0,R=c)=>R.push([y,b,x,A,w,_,T,F]);for(let y=0;y<52;y++){let b=y*2.4,x=40+12*s(),A=4+8*s();f(Math.sin(b)*x,-2,Math.cos(b)*x-7,8+9*s(),A,9+s()*7,["#5dbfa3","#88c960","#9ed658","#7dc680"][y%4])}for(let y=0;y<47;y++){let b=y*2.399,x=22+15*s(),A=Math.sin(b)*x,w=-7+Math.cos(b)*x,_=1+2*s();f(A,.5,w,_,_*.7,_,["#488e5e","#60b94a","#88cb44"][y%3]),f(A+_*.7,.48,w-.6,_*.8,_,_*.9,"#72b858")}let g=(y,b,x)=>{f(y,1.85*x,b,.38*x,2.75*x,.37*x,"#9c5932");for(let A=0;A<9;A++){let w=A*2.4,_=y+Math.sin(w)*1.58*x,T=b+Math.cos(w)*1.5*x;f(_,4.23*x+.65*Math.sin(w)*x,T,1.78*x,(1.55+.4*s())*x,1.64*x,["#54a340","#79bc37","#429a41","#8cc73d"][A%4])}f(y,5.6*x,b,2.35*x,1.72*x,2.3*x,"#79bb35");for(let A=0;A<25;A++){let w=A*2.4,_=Math.sin(w)*2.97,T=Math.cos(w)*2.97;f(y+_*x,(3.55+s()*1.8)*x,b+T*x,.24*x,.24*x,.24*x,"#ff930f",0,h)}for(let A=0;A<215;A++){let w=A*2.399,_=Math.acos(1-2*(A+.5)/215),T=2.9+.26*s(),F=Math.cos(w)*Math.sin(_),R=Math.cos(_),N=Math.sin(w)*Math.sin(_),k=(.15+.21*s())*x;f(y+T*F*x,x*(4.57+2.25*R),b+T*N*x,k,k*1.54,k*.47,["#88cf39","#6fb52a","#9bce46","#4e9f39","#add947"][A%5],w,d)}this.shadow(y+.32*x,b,8*x,5.5*x,.65)};for(let[y,b,x]of[[-12,-9,1.2],[10,-14,1.4],[-10,6,.91],[13,3,1.1],[-13,-24,1],[8,-26,.85],[18,-9,.94]])g(y,b,x);for(let y=0;y<1120;y++){let b=40*s()-20,x=35*s()-25,A=Math.abs(b-1.6*Math.sin(x*.48));if(A<2.5&&s()<.95)continue;let w=(.048+.118*s())*(A<3?.64:1),_=["#fffada","#ffd03e","#fff6e4","#fca8ce","#ff7b56","#a984f2"][y%6];for(let T=0;T<3;T++)f(b+(T-1)*w,.38*w,x+.03*T,w*.44,w*(1.18+s()),w*.44,["#66ae3a","#92cf32","#449648"][T],(1-T)*.64,u);if(y%3===0){for(let T=0;T<5;T++){let F=T*2*tn/5;f(b+w*Math.sin(F)*.88,w*(2.1+.78*Math.cos(F)),x,w*.54,w*.76,w*.52,_,-F,u)}f(b,2.1*w,x+w*.4,w*.55,w*.55,w*.55,"#ffbf2b",0,u)}}let S=(y,b)=>{let x=an(this.scene,new Qi(this.cache[b]??=new mi(1,b,Math.max(3,Math.floor(b*.65))),this.greenMat??=new er,y.length)),A=new Se;return y.forEach(([w,_,T,F,R,N,k,q],I)=>{A.position.set(w,_,T),A.rotation.z=q,A.scale.set(F,R,N),A.updateMatrix(),x.setMatrixAt(I,A.matrix),x.setColorAt(I,new kt(k))}),x};S(c,Ge?10:16);let m=(y,b,x)=>{let A=new Map;for(let w of y){let _=Math.floor(w[0]/x)+","+Math.floor(w[2]/x);A.has(_)||A.set(_,[]),A.get(_).push(w)}A.forEach(w=>S(w,b))};m(h,Ge?6:10,18),m(u,Ge?4:5,10),m(d,Ge?4:5,14);for(let y=0;y<19;y++){let b=y*2.4,x=41+16*s(),A=6+s()*6,w=this.prop(0,A,!0);w.position.set(Math.sin(b)*x,6+s()*12,Math.cos(b)*x-7),w.material.opacity=.69,w.material.fog=!0,w.material.depthTest=!0,w.renderOrder=-3,this.floating.push([w,w.position.y,y,.35])}let p=(y,b,x,A,w,_,T=0,F=0)=>{let R=this.letter(y,w,A);if(R.position.set(b,A/2+F,x),R.rotation.set(0,_,T),this.scenery.push(R),F<.5){let N=this.shadow(b+A*.11,x+.04,A*1.55,A*.57,.75);R.userData.sh=N}else this.floating.push([R,R.position.y,s()*6,.15])};for(let y of[["B",-5.8,-1.9,4.65,0,.45,-.12],["A",6.12,-3.25,5.35,1,-.49,.12],["J",-6,-9,4.7,3,.26,-.16],["R",5.65,-12.2,4.5,5,-.51,.19],["M",-4.6,-17.4,3.75,2,.48,.13],["T",5.55,-19,5,4,-.32,-.2],["K",-5.1,4.5,4.1,2,1.55],["W",6.8,6.7,3.1,5,-1.4],["F",-3,8.5,4,1,tn],["H",2.8,8,3.15,0,tn],["P",1.2,-23.4,3,3,.12],["L",12,-5.6,6,2,-1.3],["V",-11,-15,6,0,.56],["E",-10.5,-2,3.8,4,.98],["p",-4.2,-6.45,1.18,4,.45,-.17],["t",4,-7.6,1.85,2,-.35,.24],["N",-3.4,-12.8,1.3,1,.45,.02],["Z",4.55,-15,1.6,0,-.7,-.05]])p(...y);for(let y=0;y<40;y++){let b=2*tn*y/40,x=Math.sin(b)*(20+s()*10),A=-7+Math.cos(b)*(20+s()*10);p("GfVjNAxbPSzWmYiqHRBUTEF"[y%23],x,A,1.8+3*s(),y%8,Math.atan2(-x,-A-7),s()*.38-.19)}for(let y=0;y<39;y++){let b=y*2.39996,x=18+s()*15;p("twZrVjPSxfTBiEvYF"[y%17],Math.sin(b)*x,Math.cos(b)*x-7,1.13+1.36*s(),(y+2)%8,b+tn+s()*.5-.25,.8*(s()-.5),5.5+s()*6.5)}p("Y",-2.8,-9,1.52,2,.32,-.25,5.12),p("S",4,-11.5,1.7,5,-.42,.4,5.9)}prop(t,e,n=!1){let s=this.propMaps[t];s||(s=this.propMaps[t]=this.texFor("props").clone(),s.repeat.set(1/3,.5),s.offset.set(t%3/3,t<3?.5:0),s.colorSpace=Ce);let r=this.sprite(s,e,e,n);return r.renderOrder=2,r}party(){this.bear=this.sprite(this.texFor("bear-front"),1.22,2.4,!1),this.kids=this.sprite(this.texFor("kids-front"),1.82,1.95,!1),this.texFor("bear-back"),this.texFor("kids-back"),this.bear.renderOrder=16,this.kids.renderOrder=15,this.bearShadow=this.shadow(0,0,1.65,.67,.86),this.kidsShadow=this.shadow(0,0,2.16,.89,.84),this.pointer=this.shadow(0,0,1.4,.74),this.pointer.material.map=this.glow,this.pointer.visible=!1,this.walkPhase=0}episode(t,e){this.n=t,state={n:t},this.word=Yg[t],this.busy=!1,this.done=!1,this.tasks=[],this.parts=[],this.bits=[],this.collected=[],this.props=[],this.target=null,this.cinematic=null,this.angleGoal=null,this.focus=null,this.tip(Fo[t][2],Fo[t][3],e),this.pos.set(0,0,0),this.heading=this.yaw=0,this.pitch=.145;let n=[[-2.18,2.83,-2.5],[1.4,2.59,-5.55],[-1.12,4.37,-8.6],[3.24,3.68,-10.8],[-1.36,2.85,-14.3],[2.8,2.5,-16.3],[-3.2,1.33,-18.5],[1.2,3.85,-21.15]];if(t>0){let s=this.prop(0,6,!0);s.position.set(-6,7.6,-17),this.floating.push([s,7.6,1,.21]),this.props.push(s)}if((t===3||t===4)&&(this.snake=this.prop(2,3.8,!0),this.snake.position.set(t===3?0:-1.4,1.47,-4.4),this.props.push(this.snake),this.shadow(this.snake.position.x,-4.4,3.6,1.25,.85)),t===2)this.cake=this.prop(1,3.18,!0),this.cake.position.set(0,1.24,-4.9),this.props.push(this.cake),this.shadow(0,-4.9,3.45,1.5,.74),this.row("snack",on(0,3.55,-5),1.28,"c"),this.phase="remove";else if(t===4){let s=this.prop(3,2.6,!0);s.position.set(4,2.94,-12.7),this.props.push(s),this.makeTask("orange",s,"fruit"),this.phase="fruit"}else{let s=t===5?"magickey":this.word;for(let[r,a]of[...s].entries()){if(t===5&&(r===2||r>=5)){this.collected.push(r);continue}let[o,l,c]=n[r];t===1&&(l=[1.38,1.47,1.57,1.29,1.41][r],o=[-2.55,2.69,.32,-3.35,3.2][r]),t===3&&([o,l,c]=[[-2.86,1.25,-3.35],[-2,3,-8],[2.55,1.4,-12]][r]),t===5&&([o,l,c]=[n[0],n[1],null,n[2],n[3]][r]);let h=(a==="l"||a==="d"||a==="i"?1.42:1.15)*Math.min(1.48,1+(-c-2.5)*.036),u=this.letter(a,[0,1,3,2,4,5,6,7][r],h,!0);u.position.set(o,l,c),this.makeTask(a,u,"find",r)}}this.refresh()}makeTask(t,e,n,s=0){if(e.renderOrder=4,e.material.depthTest=!1,e.material.depthWrite=!1,e.isMesh){let o=an(e,new Ie(e.geometry,new Kn({color:16776418,transparent:!0,depthTest:!1,depthWrite:!1,side:Pe,fog:!1})));o.renderOrder=3,o.scale.setScalar(1.075),o.scale.x*=e.userData.ch==="l"?1.25:1,e.userData.rim=o}let r=this.sprite(this.glow,3,3,!1);r.renderOrder=1;let a={ch:t,obj:e,kind:n,i:s,halo:r,base:e.position.clone(),height:e.userData.height||2,original:e.scale.x,done:!1};return n==="find"&&(a.sh=this.shadow(a.base.x,a.base.z,1.75,.77,.35)),this.tasks.push(a),a}row(t,e,n,s){this.parts=[];let r=0,a=[...t].map((o,l)=>{let c=this.letter(o,[0,1,3,2,4,5][l],1,!0),h=c.geometry.userData.width*n/.72,u={obj:c,w:h,x:r+h/2};return r+=h+n*.14,u});r-=n*.14,a.forEach(({obj:o,w:l,x:c},h)=>{let u=o.geometry.userData;o.scale.setScalar(n/.72),o.position.copy(e).add(on(c-r/2,(u.base-.29)*n/.72,0)),o.userData.height=o.scale.y*u.height,this.parts.push(o),t[h]===s&&this.makeTask(s,o,s==="g"?"seed":"take",h)})}tip(t,e,n=!0){ie("#scene-en").textContent=t,ie("#scene-zh").textContent=e,this.speech=t,n&&AUDIO[t]&&say(t)}nextItem(){return this.tasks.find(t=>!t.done)}refresh(){let t=this.nextItem();this.active=t;let e=this.done?"\u2713":t?t.kind==="take"?"\u2212 c":t.kind==="add"?"+ e":t.kind==="fruit"?"orange":t.kind==="try"?"Try it":t.kind==="door"?"Go home":t.ch:"\u2726",n=this.word.replaceAll(" ","");ie("#runes").innerHTML=[...n].map((s,r)=>{let a=this.done||this.collected.includes(r),o=!this.done&&t&&t.i===r&&t.ch===s;return(r===5&&this.word==="magic key"?"<em></em>":"")+'<b class="'+(a?"got":o?"wanted":"")+'">'+s+"</b>"}).join(""),ie("#seek").innerHTML='<svg viewBox="0 0 32 32" aria-hidden="true"><circle cx="14" cy="14" r="9"/><path d="M21 21l7 7M10 14h8m-4-4v8"/></svg><span>'+e+"</span>",ie("#seek").setAttribute("aria-label","Find "+e+" \xB7 \u5B9A\u4F4D\u76EE\u6807"),ie("#seek").hidden=!t,ie("#beacon").hidden=!t,ie("#beacon").textContent=e,ie("#beacon").setAttribute("aria-label","Go to "+e+" \xB7 \u8D70\u8FD1\u76EE\u6807"),ie("#world-note").textContent=this.done?"":this.n===2?this.phase==="remove"?"Take away c":"Add e":this.n===4?this.phase==="fruit"?"Open the orange":"Find g":t?.kind==="door"?"Tap the magic key":t?.kind==="try"?"Try the key":"",ie("#world-note").hidden=!ie("#world-note").textContent,this.focused=!1}bind(){let t=this.renderer.domElement,e=["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","w","s","a","d"],n=r=>{this.busy||this.done||ie(".modalback")||(this.keys[r]=!0,this.cancel(),this.autoAt=null)};this.down=r=>{e.includes(r.key)&&!ie(".modalback")&&(r.preventDefault(),n(r.key))},this.up=r=>{this.keys[r.key]=!1},this.blur=()=>this.keys={},window.addEventListener("keydown",this.down),window.addEventListener("keyup",this.up),window.addEventListener("blur",this.blur),document.querySelectorAll("[data-move]").forEach(r=>{let a=0,o=r.dataset.move;r.onpointerdown=l=>{l.preventDefault(),a=performance.now(),r.setPointerCapture(l.pointerId),n(o)},r.onpointercancel=r.onlostpointercapture=()=>{this.keys[o]=!1},r.onpointerup=()=>{performance.now()-a<150&&!this.busy&&!this.done&&(o==="ArrowUp"?this.go(this.pos.clone().addScaledVector(wr(this.heading),1.52)):this.heading+=(o==="ArrowLeft"?1:-1)*.38),this.keys[o]=!1},r.onclick=l=>{l.detail===0&&!this.busy&&!this.done&&(o==="ArrowUp"?this.go(this.pos.clone().addScaledVector(wr(this.heading),1.7)):this.heading+=(o==="ArrowLeft"?1:-1)*.48)}}),ie("#seek").onclick=()=>this.locate(),ie("#beacon").onclick=()=>{this.active&&!this.busy&&(this.outside?this.locate():this.pursue(this.active))};let s=null;t.onpointerdown=r=>{this.busy||this.done||(s={x:r.clientX,y:r.clientY,angle:this.yaw,id:r.pointerId},t.setPointerCapture(r.pointerId))},t.onpointermove=r=>{if(!s||r.pointerId!==s.id||this.busy||this.done)return;let a=r.clientX-s.x;(Math.abs(a)>7||s.moved)&&(s.moved=!0,this.cancel(),this.autoAt=null,this.heading=s.angle+a/this.w*2.8)},t.onpointercancel=()=>s=null,t.onpointerup=r=>{s&&!s.moved&&!this.busy&&!this.done&&this.click(r),s=null}}cancel(){this.target=null,this.pointer.visible=!1,this.pending=null}point(t){let e=t.clone().project(this.camera);return{x:(e.x+1)*this.w*.5,y:(1-e.y)*this.h*.5,front:e.z<1&&e.z>=-1}}click(t){let e=this.el.getBoundingClientRect(),n=t.clientX-e.left,s=t.clientY-e.top,r=1/0,a;for(let l of this.tasks){if(l.done)continue;let c=this.point(l.obj.position);if(!c.front)continue;let h=c.x-n,u=c.y-s,d=Math.hypot(h,u);d<Math.max(29,this.projected(l)*.74)&&d<r&&(a=l,r=d)}if(a){this.pursue(a);return}this.ray.setFromCamera(new rt(2*n/e.width-1,1-2*s/e.height),this.camera);let o=on();this.ray.ray.intersectPlane(this.ground,o)&&o.distanceTo(this.pos)<45&&this.go(o)}projected(t){return this.h*t.height/(2*Math.tan(this.camera.fov*tn/360)*Math.max(2,-t.obj.position.clone().applyMatrix4(this.camera.matrixWorldInverse).z))}locate(){let t=this.active;if(!t||this.busy)return;if(this.lockRow||this.cinematic){this.pursue(t);return}this.cancel(),this.autoAt=null,this.focused=!0;let e=t.base.clone().sub(this.pos);Math.hypot(e.x,e.z)<.9?this.pursue(t):(this.heading=Math.atan2(-e.x,-e.z),Math.hypot(e.x,e.z)>13&&this.pursue(t,6))}pursue(t,e=0){if(!t||t.done||this.busy)return;if(this.autoAt=null,["take","add","seed","door","try"].includes(t.kind)){this.pick(t);return}let n=t.base.clone();n.y=0;let s=n.clone().sub(this.pos),r=s.length();if(r<1.2&&!e){this.pick(t);return}n.addScaledVector(s.normalize(),-Math.min(r,e||1.15)),this.go(n,e?null:t),this.heading=Math.atan2(-s.x,-s.z)}go(t,e=null){this.autoAt=null;let n=this.target=on(Le(t.x,-8,8),0,Le(t.z,-24,5));if(this.pending=e,this.pointer.position.set(n.x,.04,n.z),this.pointer.visible=!0,this.n===3||this.n===4){let s=this.snake.position.clone();s.y=0;let a=new cr(this.pos,n).closestPointToPoint(s,!0,on());s.distanceTo(a)<1.22&&this.pos.distanceTo(s)>1.45&&n.distanceTo(s)>1.5?this.detour=s.add(on((this.pos.x+n.x<2*s.x?-1:1)*2,0,0)):this.detour=null}}pick(t){if(!(t.done||this.busy)){if(this.cancel(),t.done=!0,t.halo.visible=!1,t.sh&&(t.sh.visible=!1),this.burst(t.obj.position,13),this.chime(1+this.collected.length*.094),t.kind==="take"){this.phase="add",t.obj.visible=!1;let e=this.letter("e",4,1.06,!0);e.position.set(2.72,5,-5);let n=this.makeTask("e",e,"add",4);n.toY=3.56,this.word="snak",this.refresh(),this.heading=Math.atan2(this.pos.x-e.position.x,this.pos.z-e.position.z);return}if(t.kind==="fruit"){t.obj.visible=!1,this.phase="seed",this.heading=this.yaw,this.word="orange",this.lockRow=!0,this.keys={},ie(".walk-pad").hidden=!0;let e=this.inFront(6,3.46);this.row("orange",e,this.portrait?1.05:1.32,"g"),this.parts.forEach(n=>{let s=n.position.x-e.x;n.position.x=e.x+Math.cos(this.yaw)*s,n.position.z=e.z-Math.sin(this.yaw)*s,n.rotation.y=this.yaw}),this.refresh();return}if(t.kind==="seed"){t.obj.visible=!1,this.parts.forEach(e=>e.visible=!1),this.word="g",this.showWord("g",null);return}if(t.kind==="add"){this.parts.forEach(e=>e.visible=!1),t.obj.visible=!1,this.word="snake",this.showWord("snake",2);return}if(t.kind==="try"){this.result.material.rotation=-.28,this.finish("It is not the right key.","\u8FD9\u628A\u666E\u901A\u94A5\u5319\u4E0D\u80FD\u5E26\u6211\u4EEC\u56DE\u5BB6\uFF0C\u8FD8\u8981\u62FC\u51FA magic\u3002",Zg);return}if(t.kind==="door"){this.homeMagic();return}this.collected.push(t.i),t.flight={time:this.t,from:t.obj.position.clone()},this.refresh(),this.autoAt=this.t+.48,this.active||this.showWord(this.word,[0,1,2,4,3,5][this.n])}}inFront(t,e){return this.pos.clone().addScaledVector(wr(this.yaw),t).setY(e)}chime(t=1){if(sound)try{let e=window.magicAudio??=new(window.AudioContext||window.webkitAudioContext);e.resume(),[1,1.5,2].forEach((n,s)=>{let r=e.currentTime+s*.062,a=e.createOscillator(),o=e.createGain();a.frequency.value=523.25*n*t,o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(.05/(s+1),r+.008),o.gain.exponentialRampToValueAtTime(1e-4,r+.49),a.connect(o).connect(e.destination),a.start(r),a.stop(r+.5)})}catch{}}burst(t,e=34){this.starTex??=Uo(64,(n,s)=>{n.beginPath(),n.moveTo(32,0),n.quadraticCurveTo(35,30,64,32),n.quadraticCurveTo(36,33,32,64),n.quadraticCurveTo(28,33,0,32),n.quadraticCurveTo(29,30,32,0),n.fillStyle="#fff",n.fill()});for(let n=0;n<e;n++){let s=this.sprite(this.starTex,.22,.22,!1),r=this.random()*tn*2;s.position.copy(t),s.renderOrder=10,s.material.color.set(n%3===0?"#ffdf42":"#fffde8"),this.sparks.push({p:s,start:this.t,speed:on(Math.sin(r),Math.cos(r),this.random()-.5).multiplyScalar((1+this.random()*4)*(e>20?1.4:.45))})}}showWord(t,e){this.cancel(),this.keys={},this.busy=!0,this.autoAt=null,this.heading=this.yaw,this.active=null,this.word=t,this.collected=[...t].map((a,o)=>o),this.refresh(),this.cinematic={begin:this.t,kind:e,word:t},this.build=an(this.scene,new Un),this.build.rotation.y=this.yaw;let n=0,s=[];for(let[a,o]of[...t].entries()){if(o===" "){n+=.39;continue}let l=this.letter(o,a,1,!0,this.build);l.material.depthTest=!1,l.material.depthWrite=!1,l.material.transparent=!0,l.renderOrder=12;let c=l.geometry.userData;s.push({m:l,x:n+c.width/2,y:c.base-.28}),n+=c.width+.096}let r=Math.min(3.1,12.8*Math.min(1.21,this.camera.aspect)*.76/n);this.build.position.copy(this.inFront(5,e===0?5.59:3.26)),s.forEach(({m:a,x:o,y:l},c)=>{a.position.set(r*(o-n*.5+.048),r*l,0),a.userData.local=a.position.clone(),a.scale.setScalar(r),a.userData.zoom=r}),this.wordCenter=this.build.position.clone(),this.cinematic.base=this.wordCenter.clone(),this.cameraPitchGoal=e===0?.008:.154,ie(".walk-pad").hidden=!0,ie("#beacon").hidden=!0,ie("#world-note").hidden=!0,this.snake&&(this.snake.visible=!1),this.cake&&(this.cake.visible=!1),this.persistent&&(this.persistent.visible=!1)}animateReveal(){let t=this.cinematic,e=this.t-t.begin;if(e<2.18&&this.build.children.forEach((s,r)=>{let a=Le((e-.13-r*.07)/.65,0,1),o=1-Math.pow(1-a,3);s.position.copy(s.userData.local),s.position.x*=.45+.55*o,s.position.y-=2.45*(1-o),s.rotation.z=(r%2?1:-1)*(1-o)*.96,s.scale.setScalar(s.userData.zoom*(o+.13*Math.sin(a*tn))),s.material.opacity=o}),t.kind===0&&e>1.55){let s=fs(Le((e-1.55)/.65,0,1));for(let r of this.build.children)r.material.color.lerpColors(new kt(mc[this.build.children.indexOf(r)]),new kt(16580351),s),r.material.emissive.setRGB(.28*s,.34*s,.43*s);if(!this.whisps){let r=[];for(let o of this.build.children){let l=o.geometry,c=l.attributes.position,h=new Set,u=.043*o.userData.zoom;for(let d=0;d<c.count;d+=2){if(c.getZ(d)<.09)continue;let f=o.userData.local.x+o.userData.zoom*c.getX(d),g=o.userData.local.y+o.userData.zoom*c.getY(d),S=Math.round(f/u/1.48)+"-"+Math.round(g/u/1.48);h.has(S)||(h.add(S),r.push([f,g,.086*o.userData.zoom,u*(.84+this.random()*.44)]))}}this.whisps=an(this.scene,new Qi(new mi(1,9,6),new ns({color:16448255,emissive:6778493,transparent:!0,depthWrite:!1,depthTest:!1}),r.length)),this.whisps.renderOrder=13,this.whisps.rotation.copy(this.build.rotation),this.whisps.position.copy(this.build.position);let a=new Se;r.forEach(([o,l,c,h],u)=>{a.position.set(o,l,c),a.scale.setScalar(h),a.updateMatrix(),this.whisps.setMatrixAt(u,a.matrix)})}this.whisps.material.opacity=s,this.whisps.visible=e<3.12}let n=t.kind===0?3.12:2.18;if(e>=n&&!t.fire&&(t.fire=!0,this.build.visible=!1,this.flash=.72,this.chime(1.56),this.burst(this.wordCenter,51),t.kind!==null?(this.result=this.prop(t.kind,1),this.result.position.copy(this.wordCenter),this.result.renderOrder=9,this.result.material.depthTest=!1,this.result.frustumCulled=!1,(t.kind===1||t.kind===2)&&(this.result.position.y=t.kind===1?1.84:1.93,this.shadow(this.result.position.x,this.result.position.z,5,1.76,.86))):this.build.visible=!0),!!t.fire){if(this.result){let s=Le((e-n)/.84,0,1),a=Math.min(t.kind===0?7.25:t.kind===1||t.kind===2?4.68:5.25,this.camera.aspect*10.6)*(1-(1-s)**3+.14*Math.sin(tn*s));this.result.scale.set(a,a,1),t.kind===0&&(this.result.position.y=this.wordCenter.y+.36*Math.sin((e-n)*.74))}if(!(e<n+.9||t.set)&&(t.set=!0,this.n===0&&this.finish("Look! A cloud!","\u770B\uFF0C\u4E00\u6735\u4E91\uFF01"),this.n===1&&this.finish("A snack! Try some cake.","\u70B9\u5FC3\u53D8\u51FA\u6765\u5566\uFF01\u5C1D\u5C1D\u86CB\u7CD5\u5427\u3002"),this.n===2&&this.finish("Oh! A snake!","\u62FF\u8D70 c\uFF0C\u52A0\u4E0A e\uFF0C\u518D\u6392\u4E00\u6392\u3002\u70B9\u5FC3\u53D8\u6210\u5C0F\u86C7\u4E86\uFF01"),this.n===4&&this.finish("We found g!","\u6211\u4EEC\u5728 orange \u91CC\u9762\u627E\u5230 g \u5566\uFF01"),this.n===3||this.n===5)){let s=this.n===5;this.busy=!1;let r=this.result;this.makeTask(s?"magic key":"key",r,s?"door":"try"),this.tip(s?"The magic key glows. Let\u2019s go home!":"Try the key.",s?"\u9B54\u6CD5\u94A5\u5319\u53D1\u5149\u4E86\u3002\u70B9\u5B83\u56DE\u5BB6\u5427\uFF01":"\u70B9\u4E00\u4E0B\uFF0C\u8BD5\u8BD5\u8FD9\u628A\u94A5\u5319\u3002"),this.refresh()}}}finish(t,e,n=t){this.done=!0,this.busy=!1,this.active=null,this.tip(t,e,!1),this.speech=n,AUDIO[n]&&say(n),this.refresh(),ie("#beacon").hidden=!0,ie("#seek").hidden=!0,ie("#explore-next").hidden=!1,ie("#explore-next").classList.add("shine"),ie("#again-magic").hidden=!1,ie("#skip-scene").hidden=!0,mark("explore"+this.n)}homeMagic(){this.busy=!0,this.active=null,this.flash=.83,this.burst(this.result.position,48),this.timeouts.push(setTimeout(()=>{this.running&&(mark("tour"),this.finish("Home again!","\u6211\u4EEC\u5E26\u7740\u9B54\u6CD5\u94A5\u5319\u56DE\u5BB6\u4E86\uFF01"),modal('<h2>Home again!<small>\u4E00\u8D77\u56DE\u5BB6\u5199\u6545\u4E8B</small></h2><img class="storyimg" src="'+IMG.story8+'" alt="Kipper \u56DE\u5230\u5BB6\u5199\u6545\u4E8B"><p>Can you spell orange now?</p><button class="primary" id="go-to-map">Adventure Map \u2192<small>\u56DE\u5230\u5730\u56FE</small></button>'),ie("#go-to-map").onclick=()=>{ie(".modalback").remove(),home()})},1100))}motion(t){let e=0;if(!this.busy&&!this.done&&!this.cinematic&&!this.lockRow){let g=this.keys,S=!!(g.ArrowLeft||g.a)-!!(g.ArrowRight||g.d);if(this.heading+=S*1.55*t,e=!!(g.ArrowUp||g.w)-!!(g.ArrowDown||g.s),e&&this.pos.addScaledVector(wr(this.heading),e*4.65*t),this.target){let m=(this.detour||this.target).clone().sub(this.pos),p=m.length();if(p<=.07)if(this.detour)this.detour=null;else{let y=this.pending;this.cancel(),y&&this.pick(y)}else this.heading=Math.atan2(-m.x,-m.z),Math.abs(ku(this.heading,this.yaw))<.91&&(this.pos.addScaledVector(m.normalize(),Math.min(p,t*Le(p*1.6+3.2,3.5,8.8))),e=1)}if(this.pos.x=Le(this.pos.x,-8,8),this.pos.z=Le(this.pos.z,-24,5),e&&!this.pending){let m=this.tasks.find(p=>!p.done&&["find","fruit"].includes(p.kind)&&Math.hypot(p.base.x-this.pos.x,p.base.z-this.pos.z)<.9);m&&this.pick(m)}if(this.autoAt&&this.t>=this.autoAt&&this.active&&!this.target){this.autoAt=null;let m=this.active.base.clone().sub(this.pos);this.heading=Math.atan2(-m.x,-m.z)}}this.yaw+=ku(this.heading,this.yaw)*(1-Math.exp(-6*t));let n=wr(this.yaw),s=gc(this.yaw);this.pitch+=((this.cameraPitchGoal??.145)-this.pitch)*(1-Math.exp(-4*t));let r=this.portrait?Math.max(7.84,4.85/this.camera.aspect):7.85,a=this.cinematic?fs(Le((this.t-this.cinematic.begin)*1.85,0,1)):0,o=(this.portrait?.445:.405)*r+a*(this.n===0?-.43:.42);this.camera.position.copy(this.pos).addScaledVector(n,-r),this.camera.position.y=o,this.camera.rotation.order="YXZ",this.camera.rotation.set(-this.pitch,this.yaw,0,"YXZ"),this.camera.updateMatrixWorld(),this.sky.position.copy(this.camera.position),e&&(this.walkPhase+=t*10);let l=e?this.walkPhase:0,c=!!this.cinematic,h=e>0||c,u=(g,S,m,p,y,b,x)=>{let A=this.texFor(m+(h?"-back":"-front"));g.material.map=A;let w=p*(A.image?A.image.width/A.image.height:m==="bear"?.51:.9),_=e?.065*Math.abs(Math.sin(l+x)):0;g.scale.set(w,p,1),g.material.rotation=e?.032*Math.sin(l+x):0,g.position.copy(this.pos).addScaledVector(s,y).addScaledVector(n,b),S.position.set(g.position.x,.017,g.position.z),g.position.y=p*.478+_,S.material.opacity=.78-_};u(this.bear,this.bearShadow,"bear",2.28,c?1.56:.79,.03,0),u(this.kids,this.kidsShadow,"kids",1.83,c?-1.54:-.9,.26,.87),this.cinematic&&this.animateReveal();let d=this.pos.clone(),f=this.active?this.active.base.clone().sub(this.pos):null;this.scenery.forEach(g=>{let S=d.subVectors(g.position,this.pos),m=S.dot(n),p=Math.abs(S.dot(s)),y=g.userData.height;if(g.visible=!(m<1.1&&p<y*.55+1.75)&&!(m<0&&m>-r-1&&p<y*.62+.88),this.cinematic&&m>0&&p<y*.7+2.65+m*.16&&(g.visible=!1),(this.lockRow||this.n===2||this.n===4)&&m>0&&m<17&&p<y*.6+1.75+m*.12&&(g.visible=!1),this.active&&g.visible&&m>0&&y>1.75){let b=f;m<b.dot(n)+.65&&Math.abs(S.dot(s)-b.dot(s))<y*.46+.68&&(g.visible=!1)}g.userData.sh&&(g.userData.sh.visible=g.visible)})}renderTasks(){let t=this.t,e=this.active;this.floating.forEach(([h,u,d,f])=>{h.position.y=u+Math.sin(t*.85+d)*f,h.isMesh&&(h.rotation.x=.1*Math.sin(t*.71+d))});for(let h of this.tasks){let{obj:u,base:d,halo:f,kind:g}=h;if(h.done){if(h.flight&&u.visible){let p=Le((t-h.flight.time)/.52,0,1);u.position.copy(h.flight.from).lerp(this.inFront(1,3.8),fs(p)),u.scale.setScalar((1-p)*h.original),u.rotation.y+=.17,p>=1&&(u.visible=!1)}continue}let S=h===e;if(!["door","try"].includes(g)){let p=g==="find"&&this.n!==1?.14:.035;h.toY&&(d.y+=(h.toY-d.y)*.09);let y=g==="find"&&S&&this.n===1?Math.max(0,2.45-d.y)*fs(Le((7-this.pos.distanceTo(d))/3,0,1)):0;u.position.y=d.y+Math.sin(t*1.8+h.i)*p+y,u.isMesh&&(u.rotation.y=this.yaw+.175*Math.sin(.96*t+h.i),u.userData.rim&&(u.userData.rim.visible=S),u.material.emissive.set(S?"#442008":"#160b03"),u.scale.setScalar(h.original*(S?1.08+.05*Math.sin(t*4.2):1)))}f.position.copy(u.position);let m=(h.height*1.99+.22)*(1+.08*Math.sin(4*t));f.scale.set(m,m,1),f.material.opacity=S?.83:.19,h.sh&&(h.sh.material.opacity=.5-n(u.position.y))}function n(h){return Math.min(.35,.085*h)}if(e&&!this.target&&!this.busy){let h=e.obj.position;this.shimmer||(this.shimmer=Array.from({length:5},(u,d)=>{let f=this.sprite(this.starTex??=Uo(64,(g,S)=>{g.beginPath(),g.moveTo(32,0),g.quadraticCurveTo(35,30,64,32),g.quadraticCurveTo(36,33,32,64),g.quadraticCurveTo(28,33,0,32),g.quadraticCurveTo(29,30,32,0),g.fillStyle="#fff",g.fill()}),.18,.18,!1);return f.renderOrder=7,f})),this.shimmer.forEach((u,d)=>{let f=t*.86+d*2*tn/5;u.visible=!0,u.position.copy(h).addScaledVector(gc(this.yaw),Math.cos(f)*e.height*.64),u.position.y+=Math.sin(f)*e.height*.56,u.scale.setScalar((.13+.07*Math.sin(d*2+t*6))*e.height),u.material.color.set(d%2===0?"#fff794":"#ffffff")})}else this.shimmer?.forEach(h=>h.visible=!1);let s=ie("#beacon");if(!e||this.done||this.busy||this.target){s.hidden=!0;return}s.hidden=!1;let r=this.point(e.obj.position),a=this.projected(e),o=31,c=!r.front||r.x<o||r.x>this.w-o||r.y<75||r.y>this.h-102;if(this.outside=c,c){let h=e.obj.position.clone().sub(this.pos),u=h.dot(gc(this.yaw))>=0;s.style.left=(u?this.w-(e.ch.length>2?62:41):e.ch.length>2?62:41)+"px",s.style.top=Le(r.front?r.y:this.h*.45,104,this.h-149)+"px",s.className=u?"sideR":"sideL"}else s.style.left=Le(r.x,37,this.w-37)+"px",s.style.top=Math.max(74,r.y-a*.55-26)+"px",s.className="above"}frame(t){if(!this.running)return;if(!this.el.isConnected){this.destroy();return}if(this.req=requestAnimationFrame(this.frame),Ge&&t-this.last<22)return;let e=Le((t-this.last)/1e3,0,.085);if(this.last=t,ie(".modalback")||document.hidden){this.keys={};return}this.t+=e,this.motion(e),this.renderTasks(),this.sparks=this.sparks.filter(({p:n,start:s,speed:r})=>{let a=this.t-s;return n.position.addScaledVector(r,e),n.material.opacity=Math.max(0,1-a),n.material.rotation+=e*2,n.scale.setScalar(.26+.14*Math.sin(7*a)),a>=1?(n.removeFromParent(),n.material.dispose(),!1):!0}),this.flash=Math.max(0,(this.flash||0)-e*1.94),ie("#world-flash").style.opacity=this.flash,this.renderer.render(this.scene,this.camera)}destroy(){this.running&&(this.running=!1,cancelAnimationFrame(this.req),this.ro.disconnect(),window.removeEventListener("keydown",this.down),window.removeEventListener("keyup",this.up),window.removeEventListener("blur",this.blur),this.timeouts.forEach(clearTimeout),$g(this.scene),Object.values(this.tex).forEach(t=>t.dispose()),this.renderer.dispose(),this.renderer.forceContextLoss())}},gn,Kg=home;function Qg(){gn&&(gn.destroy(),gn=null,window.LETTER_GAME=null),document.body.classList.remove("in-field")}home=function(){Qg(),Kg(),scrollTo(0,0)};window.exploreBook=i=>modal('<h2>In the story<small>\u770B\u770B\u4F5C\u4E1A\u5355\u4E0A\u7684\u6545\u4E8B\u753B\u9762</small></h2><img class="storyimg" src="'+IMG[["bookCloud","story2","story3","story5","story7","bookMagic"][i]]+'" alt="\u539F\u4E66\u6545\u4E8B\u753B\u9762">');window.exploreRoute=()=>modal('<h2>Our Letter Adventure<small>\u6211\u4EEC\u7684\u5B57\u6BCD\u5192\u9669</small></h2><div class="route">'+Fo.map((i,t)=>'<button class="'+(t===gn?.n?"primary":"")+`" onclick="document.querySelector('.modalback').remove();tour(`+t+')">'+(done.has("explore"+t)?"\u2713 ":"")+(t+1)+". "+i[0]+"<small>"+Vu[t]+"</small></button>").join("")+"</div>");tour=function(i=0,t=!0){let e=!t&&mode==="home"&&audio?.getAttribute("src")===AUDIO[D.opening]?audio:null;e&&(audio=null),stop(),e&&(audio=e),mode="explore",document.body.classList.add("in-field"),scrollTo(0,0);let n=Fo[i];app.innerHTML=`<div class="fieldbar"><button onclick="home()" class="fieldhome">\u2039 Map<small>\u5192\u9669\u5730\u56FE</small></button>
 <div><b>${n[0]}</b><small>${Vu[i]}</small></div>
 <button onclick="exploreRoute()" class="routeBtn">${i+1} / 6<small>\u884C\u7A0B  \u2630</small></button></div>
 <section class="world-shell">
 <div id="world" aria-label="\u5728\u7ACB\u4F53\u5B57\u6BCD\u4E4B\u95F4\u6F2B\u6E38\uFF0C\u70B9\u51FB\u53D1\u5149\u5B57\u6BCD\u62FE\u53D6"></div>
 <div id="world-flash"></div>
 <div class="findrow"><div id="runes" aria-live="polite"></div><button id="seek" aria-label="Find the letter"></button></div>
 <button id="beacon" hidden></button><div id="world-note" hidden></div>
 <section class="walk-pad">
 <button data-move="ArrowLeft" aria-label="Turn left"><span>\u21B6</span>Turn left</button>
 <button data-move="ArrowUp" aria-label="Go straight"><span>\u2191</span>Go straight</button>
 <button data-move="ArrowRight" aria-label="Turn right"><span>\u21B7</span>Turn right</button></section>
 <button id="explore-next" hidden onclick="${i<5?"tour("+(i+1)+")":"home()"}">${i<5?"Continue \u2192":"Adventure Map \u2192"}<small>${i<5?"\u7EE7\u7EED\u5192\u9669":"\u56DE\u5230\u5730\u56FE"}</small></button></section>
 <section class="explore-guide"><div><strong id="scene-en"></strong><p id="scene-zh" hidden></p></div><button aria-label="\u91CD\u542C" class="soundbtn" onclick="say(LETTER_GAME.speech)">\u{1F50A}</button><button class="soundbtn" onclick="document.querySelector('#scene-zh').hidden=!document.querySelector('#scene-zh').hidden">\u8BD1</button></section>
 <div class="field-actions"><button onclick="tour(${Math.max(0,i-1)})">\u2190 Back<small>\u4E0A\u4E00\u6B65</small></button><button onclick="exploreBook(${i})">Book<small>\u770B\u539F\u56FE</small></button><button id="again-magic" hidden onclick="tour(${i})">\u21BB Replay<small>\u518D\u73A9\u4E00\u6B21</small></button><button id="skip-scene" onclick="${i<5?"tour("+(i+1)+")":"home()"}">Skip \u2192<small>\u8DF3\u8FC7</small></button></div>`;try{gn?.running?gn.switchView(ie("#world")):gn=new _c(ie("#world")),window.LETTER_GAME=gn,gn.episode(i,t)}catch(s){gn?.destroy(),gn=null,window.LETTER_GAME=null,console.error(s),ie("#world").innerHTML='<div class="webgl-error">\u4E09\u7EF4\u753B\u9762\u6682\u65F6\u65E0\u6CD5\u542F\u52A8\u3002\u53EF\u4EE5\u5728 Chrome \u6216 Safari \u91CD\u65B0\u6253\u5F00\u3002<button onclick="home()">\u8FD4\u56DE\u5730\u56FE</button></div>'}};window.EXPLORE_READY=!0;

Object.assign(IMG,{"bear-front":"data:image/webp;base64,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","kids-front":"data:image/webp;base64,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","bear-back":"data:image/webp;base64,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","kids-back":"data:image/webp;base64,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","props":"data:image/webp;base64,UklGRvh6AABXRUJQVlA4WAoAAAAQAAAAfwIAqgEAQUxQSIwoAAARZ6CgbRs2VwjtTraICNVy7MJjCoO2bQTF/GHf/W//CCJiAvq/lU+tFDP93gyt8+DNHQvRHEaIWbVwLtQGOw3tlUm6eyoPeunpvSrP//8/UqJtX1U1GM5VkRQ8U2M80E0zyRmOBJhhFjh51EWOuMAwCY6gE0xMAhPavTEidJ/JMNBdtTxGpb/fv6pD1ffz+by/TZ85ov8QJdmqGg0agihZXWPukw/ApO2fEEdySvP4ACLtC4gsH8AJNQcYAvkABai9HgFZ3roEZO9bgHo/IqgDjAi8d1dGXsBP6lTx//0jSErl0c4R/Zdo20rYSkcp0RjbmeY1iuAHOP8/ROn+4MO1bh2H/20hCILRlvqNbwKlS2W4bnt7INAVJXynTiM5r3XVsqE+Y1JVo3OJeozUgo4qPfXYiA9UJGmvDvusqrX6kDpM4tQxJd1cb63lz4qpdrr1FH3T2qCM1000Of65it3iq8b6iM5zly8/VtqsbKyL2D0TaPMyVhetecqqw0Q9pGgrTSrt9Q/XKGt9ZD7rLWgi4dv1zvJAa/Ky2a1v+hfo6OyGuobTigGdrmsGfKo5CHvqGcptjk11TJVSPOiO+oXzmolT9Qv3uMi5sLg1n+fR2Kd9N72+5cOtbzTXdkv3KzYaIc/5tc9nZmdn7xxfW9MpcqGXQNo6pwpBULolZq+0WnB5bzae91avZGMpoJPiVqH6nMPRlqbVTS6sQX8XBfcvWit1KLM0fnO/UvsZAV2rlxNHvzi2zYN8Mm25OGmTzuzfp7W+8+WbUBsmta0kL5bWqBLMFmZv72xGG7ep+2YhMLovg9lPmptcnBglWzefKcRfzCDMftwCdWOcm5ktUPS42RNrXRCjBR8NcB5asxPOngDq9KfJVzTIYnjUn/GtIdZDsdJFa7Zsdq2w5Vc/g0dbAY4u8pFB658zvpZXW1FEsm+ZLmj6o1ZpJjQf+8DqQ0VtvOyCoD/iNxHeIu2/ZGQjFv23CNd1PIETO8RmT2gQZUgx9mAd2fntDOU6boYYk7f0YNl8KJfTg9rpgxlFuUFOuNIMca86k5DkF0b+hCVyzgS035JWeTsWe9njCt6ARUY2QdWPAqqXG1WSIX3TWsS4wNoDNSI5TGDMk70pHmqJkt2M/xXLuECkbinyI369aLrgtOYt0vk1yTwjg1gxZppcRgWr92KuJP7n9SpGliK1vwkqwNz5TEHLlWFXpsfKUZMPKxRizJ1T9PdwwYFPNR8DUAafOWBJZkKJ8r0nwAs7lZ6+fBRouqM/p2XLOwLnucB4T7hInC2y3CdCB1/TwuQSwHv+Fsric0NFgmX86S1Ko7vYGeE8Goo5PprY/Zz3NTMICUoT7CZvq/w8e1x/y5EPj6xjfTNEqHF/XZ7YabNIMTG8+v1bhezs1W0tLkTwM+zj8YV1Ngu/c3WT281E+ujjsr8zuHO8lW3x8wh8z80rPpaD0H340pfHtn3AdH3D2SrlKPhqHdtUGwqBMAEacBM2YPDexUJQjt0osl/L0QSbBRWiLAM1Ov7JxYjfmC47Q4BtWr0Kg03cAUtW2XwOXYxa2aurPNUFjcG7zHKusslo0V/haIGunoKwj5chzVc6UEy1ctVJj0WGsZH9XIxvYtx5tqBFS7aNxYEEQsYDIAyyqu+G6ajZTef/L8CBqZtKWJzZhRA8yRcbDcA7zU3wnPZ2SdV25UeYz3ZJcyavhTnpMkSvaZTSLk+YMPODDwOYeoTLsEc/s3kYBuX53lC+DxLC7TktzViCQeqsHbxr+JsaCB/ctyBOuoG+Jw4b5eNTNpnJdGFeuHmwKE6ujeFIGDbJy+0dRtzNnhFufqPkWc/lwLTNcpZSbCae89nmRx0wPahRCfe0lS/JIhtDWTd1QvLos0UAVtCjd3FYxez2Y2v0pl3nTIOgo2Ba1QBQHUxzZv94M0ZL/2RP1s+Mv8t+GMIG+aivQTMGhHVuhaAON4ibAFkddL6032rcNdrcIaz0IDDe0tTkUp0uKOS2XLx9+9jnl48zpUTdZfvmjDQKpx9pBD48emTbmmYwr4Gx0YY3/2qETfIfcWWVxjwC2dkge+fKjmbaUHjlpMsiuHOZ3pLSUZo4t+TsJx5rCIcVTny/yBb+JMuBgoYpwZ0drrThAi8d5aVp2gIYB4HQwdX1zD5gC8LAnpo6ej3AF5zOEwnKLQhYOhiYML08YJt2I6HDNKF6isgpuQyr3Aas/GwRRHLKfkYk58oFvoaEX9imcvmxHeFacIcQ0Y2SSe+jRplUZU/W5du3b19usnCzqp8c2L24gcVyi2QEknSXpde5sXEzh8tz7ISqcoaJ8W57tV6QncZq7uIJYkNywkj6K+ZfNo4divKBirmA2eMtXHrjQ4UFIaPiVzyYwhV+ocULWSqThx8HyuRHeB2o10Asp/EuIqEnnOly0gc0f5RC3gyDtoLNrlAqHGgMyQgkCfEk3dNsDq7/K2/+zw0+9Vg6vgNr/oZgekSkEWHamdPTy5lm0WplqRY0VBlwOZKQkLwIKAE/0kv3HFiHyzVdgDVhxL68vEHX0ju3fDiNxbgnnwWiweItJxAkGeJ6eGo2ACNhk+a4ikeuln9eBStp67mZINCWMKSwgTa5pxOUp9LhinhrNMHTJs1xo8NUIW96z0xogI1BTAHCFm45CSwLJm9WXktLBnqOrfigO20znrnKoyBhmmzLrjDsr5X8+bUTXPaAjJra7A6anaI1ibTJOVRhOjWPeS2vbPeM/H4FjVm6uExbCFUjg8sZyvu3DjPuQdKD4m9BiGwb5LaYiadRtBjYn5UYCDPgdB7GkG3CBkOLN+zduNMziQDEXVZQ332WV7BRAv57edxrebWVM+oBezILvyRX456e3z8FfDWzbxuEvSJX7aSI6OqYBMhm941YfRva/fwcGj1MWL8NoG+PQ3mNXK4mCCZbyPgbJocc3MH+TQVNui3WZYDdXGqJUpJ248JF5jU02RUUi5ktAXT+9cqTxe04Q1RE0BJ5RtDJeEYroky9LPa2sInz6IQdZtGA6EbO5LQG522r0HuNJg+DP7vUvFVc0OhkXLw8SYaM7748OntcgsUWM/7BpMYMc6SmGgN7rw4ofBoMbMT4d8c3Cp1sQ7TNzAIsMXIuieS6TaSUBXhxPNAVQA/lP4In1xAd8GXbLr1FVDqi0RZxr4RlA93XqKyK1unxaeWJXAOdjMHPw7LJLhoJAcP48cP7lRU8gCfdED3jm2Vy53M7vl4PFDpX7UIvjQlPWRwY9SL4mw2silEZ7eCbwCK98akd2KElbALNlmVIrZywjGTRElJ5i+w++5UFdFhiYx+Mc+qAH7ki2mtl1y73oGXBNosMFyejJZl7NtgtuPLDsaK/zmITbnZjJBmb9O4k+O3Ybg3ZuPT3X+AZjJ6gCjxEwBbC2KzoC/DtJYxCBlL44RkQuNLyz5dAfxzaI+QORIVcF6GPXmeUsWNL5NxzdHIeluOKlG1q1cue+Cw78J0tCNp8Pe3XOhVQLN/AeX7Joj0mYv9b3I6n0I2f8wN8W1yAqAUiGr7mffoPzyC/QNnjc9lvk4qQmlaox/yZeSHYojmeipMwLCDK+XeoAB70TzJFI4dT/qyqFiuMP92gkZvzsr0yJiKAT/28a5ePse9mAfD9fPenC0JXkYMRCD5a9Oil/s9mApzxNKV5vN1cFjlowdxlT6Kw4kT9/iOXCihXdO4GKft6sTj+nMLuifRR2Baj0tn/Ocryn9soiUP/ghia3jxszLqFJGJz+m7enlUQfoKra29ZABK8neR710IaYr/Rr314cSZQ8k8ju6Hx8rhttGQa/l0AM2ibVm/9fKr0JgiC2UAu0e6f1ohefQYpxLix3NUWlCVGl7Rzy5HLXx49uv31bwtC3NnuykygAzGhia2YbVjd1NTk9E0rGWFzR7PDwZBC9MPF87MVUOeAKyiBVZ1oYZr9oIjq3InLELKARuoccNMC+8x3ax2m8hzVtxNjN7OBBurNeW6GHf1l63JxQKFal2LstlbIncTSTRLkT+q8qPd/vUxgc9U+NX/Qz1uh95CXzx7rxY+nQ24Pw9eKZto93YB8y/tzMP5fl+PZhKzok0vT+4+u99MwrNfj/uPNZ9s8fd6nRV3emrOrpvP40x3ds8XuQz0gerbnuekmpeY+M1+Rt/v6ctSUvjX/YgZajom2RZ8w4BAYwWefw1FuPlvf53TY7pK6Lj9tcJqZ1INSY3/30d3Wok8Y8yiklAV2b57l/vn7GY2J88GMiryNv7myTDM/p4n46K0sWEkU40QpFz9Ir4PrFyZ6kCZ1XXf7z0s+1PrnsOJFw9EE9cawQGznWvwoFWEQbL0Pby31PVZhIPnuzg6PrN1bEDhiffFfe/2gkur78iPjh71NQY7DjrUFIBBxnE0/eI7eUyPoLQglgjNxAVzrabAYk1lbgiuMRqbQeDX00YJL7TWjdB+eKoWHdZ7jctxmjSxzlqo+G52aU5q2XKRtmJt6kPJ4jHLKsTN2uxaVzi2Pi3+GNdzu3vpDt3vQR9eq8m9f2dKjHu9EUn3XaGZyTk1rQHe4skZRpc9XdRlvrtiHKNJw0VqO4CBA5rpFsvhzuPViVqyY+WPAWZyKRXFm44nFFL+Uqobo5V7cCv7MZeEGZ5EtqdgFITBr0S19BSjSbc4iXHbncQhGW51FufTBLPMO11lkC1hu4QlqF+3lhpJ/9/Tp6sNiXvz3hPeanxZ5xSy6n8ue3XW2tZ/3FsPTIr/x8VoH2pHm8W7z4b2Q/L9Oiw/s93gsRJLGwqRYBFGw/cfZnisO5kVfuKJ9d8HX9H5o8JfH6QJ3SuOS9S5K3l8eBnV2nhub2/dMjVHE1U7kdTtIOcquq7PQ9z68+9L/+8//CMDzvHfekeHq/ca1qYEdn7z32hHJLvA3niV9uHpP/VyA+EkcmrwkuXXNFqvsHop4a/LCVNesvo8Std1d6FvTG2/udy4C36drlGC7Maf84H6QzafAX5je3mH3d1Mzs3eOrVkM1pudCHySKH+RTRwEW2IXULLmzdvKnd8VIvJZa/w26C8Ot+a6QORD38QigBQJSqHlI4Tbt5T99yNDSLOba3rts1t8ayRK8rYpM0EpSdOiLIoiNanIWynll3D7dk76cSHM4Qmvdtc3fmBJkUiKui6zFL6rou5Mauq6bpt2os3FsnDz4zpIXjzu0ULo97i1e1sgRMgQIi2quiwgkUOTUkp23WBaHDXtbffJ/3Gd31NhT9T7h8ogXu9tay51WcLB2raL0hgPIiOpeanhyMikyGPYnNImwZ5tt9sf96YvtE671dw3C3hcb0nE6lQhCO5c+bgFZ9suyum3VUCCHwuWumE6aks6vxLf7tiQXoJXpWS9anYrw6yCBgt+ZM7lVdVNkt7hQdTUKKm6ui5ikJxL26Gc0YHd8l+7D33MMmRc6mRt4x46yUcV90v1m3UQtb9LHqWSfZOaZASulbKXUpqzS27N/lPwo7K/EDHLj0+YyqoHPW9uPvZBtdNFqKMH+iFSfZFCbdsNpj+lTP0iedXjLQ1PKwZjp/Typ0omFWUeG8vSDsN3IPofJ4gqKYsCxBxhOupFnMYyDjC7Ei/7GOYR2osJ5WEVrpAfJUie4eE0NvCoB7E8qhbGo6QieL3CMslO6b81GDui2YW0be6TdEJ6b+Rsig0+6pWRi3idm4yecK8LVMky1XOQWFldMz5P0X08jiYWjJQWhqXoHiZFJQWcnZSqmmaq8hi7uml3S7hSWuOOkkcF1Q2cPbr6XXaiMfnINgGGVOVAB8gpa79FhHi3ZDxZlXEXJZVUGiaHnVTue92sQzZFmoqtvzoXKgSV5n76HGDfu4gQ75aNkusNMExGaHK9QAybSu4zU/BXb/is8ltTYLgxlmBCmnYnI3Wj4FJBYGilSb3Rx1XkFYYIP4KhyJmrbGwO0R5WS+Ws3T5QtIMELY/ndTYO0LO5RJhOV+aJ5iMD2XymSQwK+uf9XSDSou4knJ/0+XU1VcbE1fpkmU4MsZks0si5Ip4+rgFzBNPshfe5wUIqDlZfQZgon0Lb+0VLmxfIN4pQeAOJ0XlFmJNqYTk0VL6bWzqxruqtHOuZpc3ncZrvh59PBaIHe3DMpahao0mW6kAZfUJ/B3jrDtsr1O67djaTKtpB5lZkrc+rKE7JuJn9nZGkKCxaL8aw+sWwWVcNldjkOPt52IjczrZFTOMm1+GxOlomMGdr1NPRdYOHBi+Ov709Wc/WZURr3VEeloV9eEebuSb6ipG6KrexYsN6hzW+DvWkXUT8FYE2tP6IYO1F/LtVEvlLFnIemsVnIYIBJ6pMSkme19Q/9p7kVQdJLilHqUCGfCHr47od/62EV5Y/bezoVYY6tv8qgr/jNfYgO+odpzwkk3KWgyCgcYjDAE6vc6O8//nl26rEl9s854CNHed1NV1xolwEm5hdLUwSI7CsLIHzq5uABniWrHLaPztTiJz07IuPiiycAuNplInHWJp/lz/KhnpPq0EqSzo6oZrP9K/gWRKsoN6bjtTlrVUdX5grBL9G/FByq9vgXpMWLY019cxw7rlF5imLkzQL/Uvpu2yqynPYfkD3XBpDpBCcaWW29uxguli1bIkACNgpaMKUbS/DP5tXWqqsAiJSVAs9wgM53cpZ80b1wFdYlqNJlEXV9fuPF13sX2c9KnMkRpUbhGJIV/G9yV8UtbSxxsiRruqOrbHAyQIzJ6KWY/PJvwD/Bu/WXKKp/1YBtGOE8HRNqciFR9a1WitokYW+GlAGhAF5oKe6bqexJ5Yfc++2pKwM34z4ijci8XOEPYmmj+sBNj9zEEAdLTATJywEBihNoyevMAkvy49lnrQH8wqw4z+q+XsTuD3eEJMDrq1Va+TIUAvRVBqar5ehv1nKN/zj/7Y6FLtYwTASTyJuDSJ6zOOob3bg3VWQR6GVyEaoWNDz2HVt1xi8hZwtaDYMflTOFCqfw4hi+yYqYReLyB6lAuuUwswHnnForclIcijOiKUz3RiYbRW7H+uyjQiRQbI7IeexBMmBexfVKWUfds4GzHK1VmPfNfVy7jOK6ma2q+5psOYTgkfbj9VhuziibPKa3JMGq2+XGqUsP0Q0+yL7plzMgaLmLEZKif9toIMGHO5StKk53pCBa6M/t7Kra6pDgwVch4sumnuZlWyKpRNHf15W1an62KAdh/OUmKjJeHsdmeC3aR4lyCglGGz7rgFfzYJmX2D5fiGTSobfxiaUNeIwpLW5NJvMK06PI/m4/p0eU3I6wu9mXdatOUJ3w1nNv8xLIIRlCjgLwPRuimjUd2smiCTjEgmSP9gonQY+TVlAiAks/U3NaP4yH4jNAh5oIb4HDthcoOUGdR6ODodtJKarRPffrdQFhIWht/rlGcVDtDqk+xJYVXNEH8DHLIW7TB5zfQuRD39azy6piJmTpSanQsACAgGCN+HUlxnx498iwqqFy73os7u6vZkUU7ePyGcErLUjBiemAidC9bAKLgPH6akBVtc2hvzvj7uk2fUGnxjZQRM7o/yFjDxAXxdxGESCBdtVw/G8isOSlMpSdRqRt6K1XgrcMU++Q/yIJ0uYoLFLnhWLolPk+2YN9sxbpc+XP+jHvu6s6/tzX4ZbJweUIB0OcJN+hiNRkifRaBY9kovrxAgDnwd7irydjvpirWRT08fTLhb0YruvgMUM8FuKaLCcqHYHD8MogZnY+j4KFFeha4dJ25DlJyd+XoB4568VUcOnSLYhqtXxvpVdJ4GaXnxYw4qFSKpBXc4In9nKaPAd9Aq1xwsVvhYwaE+zP1F0y986xObniiaLCi7L4oBttJDF5sQKzCOt72sbety7mdAy/KnvlgJUfEiPs+8putEpKlFe1zXsADD2ZRzCNUlVZiIlzpeiuHOihSYOHPhzUp+V8EuG3mFoUq/iVASTjijti3iwKIqigkBPoyCLh67J0rRYAZgwne3/3QvoEzt6ZelPftzlQJdJsorwMkrzpu5Mc51WaZZFQH1SIM4a1TTgPzu9b1wk2Q1mMQatZDln2xrRs5EQWZxz6ZVIYIykZ+o4pjfqgDU6MmkBjssmFIzOiB+4vszkQDb8MBJJhdtRjB2FIOaGMsvX4LQA1bh4qeVKIzwv4/gtDWoTHlQDLFmpvishVpv2SVmD10V8spNUgmwEhXBF/iQK7Aw1GWDxrqa0GicnmvxGrAxpOWBHNLgiFPX614iAFYaYYaMehwlX/CjcrmuIllgju9g77N4jFcgNWg4pWAPLfk3WvP1XXLBgp7wdLGvOsuvqmrF21k93jnW/85LoryoS7rMfH2mFHZXaTCou6zvz+0qq1ih2IGFjLWTlqrnPHNHbdzVACfXY64fxNvjfKoPzazB+sPyJJ2p4F+XVi6Js67KVaxFEO15uHbzQGCUbpI+tdcFmXFAMP5QTlTAorx4P1i6wE+oSu+ikWp9vrr6SRS54zu5EizAcptBcwjQC+3ccca+eKYq8RQvOCapk1zGL9rpDz9/LeOt5LpsPzoZ0m/A2DlvAgKmz4+8dpipIKFvagEVHHVfnV5fbwwUotE6vg2FEmV7CNkNnxzKHXNm3C7CcnPlGR+ty+gJuNy7rPNTGDSg81aYl02r2ZGl0OBY2+CxwW0FrBU1s1qw+lXFobzlXAuxtqywcl2O8JWI+Ll4DAA+aFWnl2qZnXp1vdyKwkhRtQ8+i5y9QzqvVYDqz73kzd3JwANO2tDa/Z+HWypDGI+zAgCSNZI9ve33Ld9ERW4OcmA6h6uhgzXH7qY8dq34jgOhMKwa8poQOXsh9fZCOvIbpJ8Zoa+c8IjrbisArvNgLgtz/BeROqhXLOm76B+HgLiQhwj69RbzYs2siCoKIeSwNEtxgL9Om8+eJ0D5sf6oxlz3yddQsc0AztrCXKAzQZantugHDUBa5yVHqNHbwXIMujThKI1K+PQ08Ecjg94ojgEXTbHMOmUgdw/ZXoOi9iEpjUTz08ZohAug+zU1uh2llvu1jkX7a2vCLqIQNeBMe5a7JT7hEA0/AmmEWuWSldDH6iZwWQ/9nQPfgjTKQXKA8oxgrnxOZzGJRFqAWc6IRb+C4MqUgkc8gm1SG5zEp/4jCfXtM2rGcwhh+Bewem8HWpzPWaU8NqnrzRvLKSnNZNBf1hOIyXmCi940TyksY1ZH/AFtH7Pqppn0HjVgZwQMhh9t/aFBntq6pCK+Svz88W96R3yG1qoYlTIhWOLrHr3DcpwI3nfGcHl+wAyN9xG8pmVnp0vOJufI8N+5/5yyn4xm+q7HDXQaYv46As6St0x7g0oX0ER2Ef2n4G+aTIvgilkgvQCJz39QdxjqOfVPGIQnpn+NFj0txWpGEsGsqXsFyZbgh0jS+AEWQl3ZRDbDHVFcXWRgw+VkIWQ82DUIz8Yr6j+IY9RwZPCQFXtz3AgBlQ1FRkB4FS8GWbygrF2zLCDCTztsj/60xy0nPkSRP44VoBdvBgZNxQa6dBf2FiJDJlYOn0AzCKNxjbow3vxDx/d7pOqIkWO0OHYPVLHQQk+SZmNJMh0brTBbsi2f5oIRUnKj5ENKxgmV/5ZxgwVdrJU7Lhm8uWwY5REgGvcQxiE8JZAHQgyIc09W91TO4+v0ffv7F9jUicq1nJyJyJyetJMTDQ6EvM9IgrJGTZxq7A+AjxumRKBJCJ09BAFSDAz1LNEdqXowv5Ck2v+Xn6/if4JVQ71zi70jRKvTxbNdjQ+HwE1ONUXauFuyugc33LjepBS7rpeTYN26M1g5NQyVaWMXcN2UaW/mw6MVyyZOY/ZdLwK30bVHCQgC+7NpeNhp82ltWNfZ1xggW8gIbvZSZIYUa1n3NW8BoiUZBPIn08ehoPVNQihC0rDVZOibIu3cZL8FZxcyzeLnLg9p6g/d6UuAPKbPd5o/auSxFd7lI6OTx/AqdGCiFgW8hv5Wtwy6U91aJRF7XRRazA3Pl89nOfICo7gi2ODOcINAb/lBouUBssyV5Ad2vvzRQd8BWvM9b2PeJBkPY64vj/BMFNYJzU14BGChKJFm8NTpsApyMy2muCOLrNqht9LsZQZg2WMCKlKbSqWvSo/V8SMGwTaoaaHMgc5pxXy5kPxcWJJY9NHJ8IYGj9DQFv3+T68Ik2AjuaA1nGvs7sMySSqruu34ldShiQS9pvKwwhE4jp7ER9SOumZUxiJKUtunRZz2Tw3pNqbWv+c1dXcYkNz46GMOI6jSzhtHS6l5w9DJBY2MXSs0E3OXqDuyJtA1KB8kec3z6VqZg2GZGDQB/i1MaaS3uKKnQh5JzlI57KLXFxpNUdYfrKSclWZq0PtuX5Ek23s1izEdyjeJLwdkoFiQcrkDptzQib9dhUk7s/oT9bQiNWIgUoTnsExnhvLBZ8CSlvux1kPrZOKjrJKIVFAzKqtUhZtNrH6oL+wt8IihbJ3gOSimMYQNUvQNXV/CSgyAnc2HXQT5a9djQNZZF/aRiTZAt4BrxxEoYhLcerBpc1VsIsuvkUesZOiLHzaOt9diV4dZqErqvu++g556xwbJtgvterpf4j/CwaiOmtikotbSBFK0GpDnNrO2bCcaB1aQb5fVwfCWtEDTaGvFzbQDa3uMHgq4A+6FIi2dzBX6EaphszM1dbNV0JaA1bLQXWLR1gvuwjL0xg1anBa0cZyLEvRe6GtZS0sdhcgw6Q4vA5+smYCZiWrBfjF+sAS+9KtZZgFRDsHZNXgv0VNrR/VyDZRECGF2DTmudSB8lQzYFfGYqG5aX4LgsPI/9rrgwYKwxNoLbmn6D6zITpPPn6cg56V/J3rOxSJKzKaVWZOUwI1KGfUPlPnEZ2B1b40zGAjpKKzobC3Pnwni8QO3YME9DMA6C5kjYYgWGU31d13eCY+GB4S6X3Vc64GDVSdXig2eDvyJRmqK0R6vJYoSeNzRjBPNagfszoI2oHZr4IoYU+tJIN/nE+2qwiB7MFSh8CgR1LovZ3GSh5RpBBiLcH4TqyDrUQ6T21VKSgLDexybBwOESpLbR7dCVcWiEE+E1gzrbeLINOrl9jYBeiqqdni7DWUAn53G76htggCnP/SA7i2Zu/2zMeXbEgm0tzhAkUjFdQ2jAIQ4u4pm2upkqGoRrY7UrKTuyJrK1P2b/hh3gXINOYEc9QFCo0ha/m7xo9zHZHC8JkrHadnsPdyqvayg/yn4fGm0D16TswU6nX9GhOsA3BDkyt5ssNaky5c0CHZl6gs4gb6RILoED6bzt4ZHEfW4AXH2xlg8xrOSzPwk5KXbN2JUpLA/GW9+qrfM961Mk7puEoSP1mJ67poy3XBi501Vp3BtYbd0OSrOjvsYVq4CsFpfxFB7W/jEXCdO67cvM0ssu2CLDZGfuSyKCZehOMpm5x03APb4uYT863/MZLL7/YLvnQBE9DH2JQ274GCIAHmCrMsfVAlZVycdfHS0DdnMcWh0OLyFZBGeML8h6JdakZ1RuJePKsEtS+HlIHs01jmC6Ah2wabipuH6i2RLau602H0sHHWYLsv6TC8e9IRM45Lk2ZMjfjtpaBsMOucrVHbwlijqU4C+HR6QvYwScdxlrOL4O8nALMxYkRZ61o4xeEFUrLW+pyTZOUq6bTFbrnKebzM92PtZZgIYPQBl+h/0ghCbJ3x23C1km2AYCKLM56kwPIT+q2EYt97BZzqYvdMERPAzj3rJHEXQE/M+riw4d1Xn70RyVTJqrYLA8g4nuPIYIoyzi7z00ogdpMP/3fBq+jNMou852lWJuYUuPLRXdcx7BYAFdeYbfJsLz7B4kuyVIEsXfpKdYJwFvuDHZw0rd+0+MwlrGg0OpLw5u3C/MiYQHilGzBla1LJpNFkkuWBc6YjiJQg8afwNMtZ0o/8PFOCmexr6rC3DLhkaOY4t3XkbSGA2MFoiQxcvhguNGQjJIU1saCZeJxTuHCVZVYQ8WgSnYLK4e9yGpvtvRpglLTV1k1AebamMdY7mP28N7m4QroNj9NqknNFtcMR8In6w+R/s/dO47GncWRV3A8wr7Z727zBOtobKRWVMdc6H4argTzGwG7MjxwY6ee6op0JGd+bfaa2tAtYTZ1xguxdIbpRrLGK3evJy309lBU0MNjpUCwD1XtHuQnMeQnR1rvICyWwyKdiraWlf9xMNwdDA2RZFBC4Ht/YBZKn7IhhuYRlv+WfG6kNwuf302lDGMwPmi6OPkDJMtjcTCFpztc/kR6SFmD8eseLhBX/7naiLrNbMewppzPhy1q2WZsT63DrkiasGmXEJAyepBEjzzZykpbo5HKYp0QZhsX5JYTWTW2h9SZUfcXPIV+V+N5Ld6lKPswFHOlBKKE4tNk0Wof4fIlWtwS9huOisetQLCqIlyQSkrii/KwazRqBEKInRo0af9Q7y2yNMp5+HsGBilpMl1DfWXp2ZUHEqynRVgcCA3pn1bIQva1ziSzYDiHqJqmJQkyyxGmswU4tCz6iGHHFf+dG9gdbYLORn/Hinu5r4dpC2V0xRjAOeQrsxiDsT5ni1CCe1CYaKroOLmKshkGgPbdsVNabCxzBggSkPfNM7G30pZ2JejACop2k5KhSnQZkWbHCMwOsPhmQDF48LbHruBFvl6DUqkEO8JOBrFKY8sMsKBKZ3v3yoEqirv56Yc4y5rmkvYmFwAzHryffDDHC7lNB5uARfL8fPaB0ePfrRtdZNkWEk7b4zPvgjbe48DljdBMYsSy+bMPQe03Bfcm/Vlb9mXUD1ZElqVV4O8mH9/08hVPeQgUZNpPu5XpYqCVVTFfFm1MXq8C7ZvGeeBmMnCrLzSFJN3Ml+y+5R9V4ibTBt9wcPYgF1xg+7UGuQPEm0vGU6CACx6BN01BYuEOBN4uguDN43zHClcZESRZtnzH42jRS/Z4rYvY+6zMNi+EYByo4ZdcoxZ5qGRkaiv1cHlkvLJIPCEndXqK6CT1dmxBgagij3sBPfWIuysVl+BTy5U/0x9rQ1T7uA6KqiY8YiI4B4mNUL2zCTI1vWwzShyrgOQ6pdLJcw+lZ2pie3bJjnPvI0YA3xdVUkF+1WsooT78vml2wWjdyadQcPi1RvH2R0ATbfg3wjGE2aP8yWARAQ7GNXkIkxZP9VFFierYYdPJkvP3VztmT3OwwZcLk7NKjPQ27UvC/J6wCY1YVO4gfFk5mJTPgEPrOJ2wQwNzAdYOQhWBN+rusvlPJdqxorlPYEpHW22eQZv18aUQxh3Otj4D7g4yXv3/FLNGZXxgLllavI+YZTE3uj15j02OAX3MF7+6EHCFTc2OJClCmObD8QnNiUunBLwyxzHEXtcdptSVL42Kp0lpglC+0zrphCgCGfgS4o+QPCpy38qxcjwdshmFdoc8FQPSf8UON3EJUxvljj1Z+A4ZcMZiRO4qgeWZSsL3j4mrSdahIyaEQ3YjnKqHYXC4ND4gxlfg/nwZ6kTfx4xWxTwjhT+2/ScGTZ2jf6hh/Kxtw5E+t1u4LaRq4YdWCq894+CaGXbzjeactOYnWlLNj7Y3aeyn3jyGmllDV39ZrlsltK+AHh6gjgn36Kt2cGs659h5hWcaEG4D/IlZx84X4+af0+0D9l0tFi8D7A7AOqfLN1EaXbkozeaQTTSOxUWC+RB718Yc1MURTtYGPe2Xv5PT6WLBl59ftSWLaLIe/g7K+qxjEM25XnHJM+o/A++wAcbpDxrPuu5C0lvvKv3Dd4uejzCU34fC3Jgr5h6KrN3kP5wjSEA38963GcihPiJx4nyaZ/xIfs/FICdB0UaCxaBggE8v7NGpN83ijmA8YjsXRAEpvI4/yICvqvROyjf+BiXyELIaDGwjo2wuvdRdqSA/g4oyg7q3kfZY6ElnscbbHmM4vsoO9IND/F06Xrnc5wVC6Wu+grYjt5xB1cf3nEJ5f95KQ5WUDggRlIAADCpAZ0BKoACqwE+qUydTCYkP7Kodls78BUJTdo0kk3aMmMtE6lrEMfxrjI4X55+nfgznD2x3mdK+ehjlonlNc+/nX+U/s37f+Sf7R/b/59+1/9P/ZX3BvE/5R/lfyc+gL+N/yf+4f2H9xf75s93ND6aflf25f8Z/s/7v/k/9x/U/dl7bk3XInjSq8i+VMZHMR6U0D/fO+J6W/63vHvOL5y3qV/x+/Pb03/gMG4/0HpM9Qscrk36Xu0//vq/7V+Avif3xgtuYP9KM5dAjyc//HzIfdH71K1MNW4hzqtyiuZNIYKYhyvnVpREoqHtjq6bl0rN83tqp7DBOUPE8N5RqSDqA19TjT69IepsJoT1lfpMthRKH85T4Q/FHmdxZdCwrkyS7bAktE1RGtTmcBz9gnM0jok2XJg71mbDUEQxl/cSGSxtA59aMCVY8XJOrTb7CW8GpHhsPE2Frh9y+asosAdCAPnaN6+mwKjpWqLEKur1+opmkJK8fMeWFsyE8AnegbZsXleV7HMpFaneV6subGNFG9XTwkG3zMyouc1Ci9EWIC987Y+a2q44ZBbVxMtXMn+1dUwGDJtPio73l3NcdJzfEZ4dlDZE0R5bdrpY8/Dw3wyE2/cRVkynL/9TZP2PNFKftMr8lVZTqO3AneNI3vhvZUkiOIaZpQ3LhdLs/qt/h60fKNM/XrUID0W1P+e+35xHzalKm44Sxk+o0DSQ3Q4VkhCwqD+InKjYVou2a2nJCAy5ufTDl6LStoUB9KIeYwn1fDHHYw4RQ7BC75jk+HQXPRAyhM4nTHU0EjobRh7RU4Ri8970gWAsPHIa1CYOXytHu5uYtDLrXYgXNI/sZJKvI+NpQ4xA6THKsHjdhRdMP+Ni9HcfnjXaIkcvTAIaVKPTiUWyZNHGf2ECd7qc0w1OqFB5UdObeLHiI7Cbti1nDIkCclLNcG1GQ5exjvKE44NlPy03kn4MJjek4KZ5FI0lGRI7acE2hc1NxFn02IbT3LqMTS9hlQKiSB33kJ1P/HziKImnOaprzrfhKtkXZbmqoP3k07prvfoRhzsqlRLLrHBPHX46EfNjy5Tx7RmP2TZaA/26c4M+p6Hj4HSUVnPalujWDi1Ot6Wz0qJvG/+ocOlMUSYyfJQdyBcpQTby3PHH9AbNZNgaVNlRmihEBXtDpEwxK3SBVMYhkc1DAZdfNw+kX/VTqzH0iuVk1cLSn2Udk0ZgcYScmlGu1MRnKj350c/FyLykbq34NowUyKRo5+xz5bebAqqlo2nFn3wPaPWpjsUYn2pY5WnxVFMPk6fwdb9MOPajnq9Wd5l06DkPWTsepxlrzy66nKKpY/y32ljLkWGz9eSMzvxVtv0ABgo+SqipZfBcsAKsrRz6X+blp/TenP1f8E5L36sV+ax+PFMcBdHAsJkngCyiUijnMJQ7oUBD+Z0rsYnwEid83oGx6LOZUM5vujCq82EJarbd4TTnCr3S9BGG3AjPRQJnbz8DpTheveGqQWnTFUvo2v6t+RhtLYK7+Ita6mhLg5UjS8eH4Xtar6Y0ftcWo+bmuMQYn1qxhVeHAtj0ccVzSRvP8rxH2SkJeZGe9u79YTJRUuQXDXGLU/uJVyxypoJB9FNhNzTefibZaahR0erMulIgPc5SxUfWFWfjB2IgQqiW2YJ/yc71y9koDtCT9D6LZgZY/cC9D77l4POEQHQeakhqwiG0K8Bv55LdkMnE8WhWduh57yK4nk18xzfdqUSt3n8GX3fb7rBETIQLw44mWw2+hF95xkGVXKfHPYNVWvJ1lygC53YWdiLn6ECkQwh1tHP/NPQT5zZMga201/uvNZ+Zt05jorGqf/Ks/xe0I06swFYxOzPMyCPfBMH52datp5clm5PuEIEWbhh23nWZZ++zgXp1VVgv0NK/eq9IqBubKudr7b9W+p6M27BWpPEiAl2as7fHBbSfi4X+VKIVCBqm4IssQmyitKbWKX9W45T9FvPyXL+Ctapt8XI60/WIcgPTeQ9exffCaE/PbvGi49eXc3XQil4av+J5Av//bup9RA6zq0oSeOh1bf8uGVBk6QAgLwacHNNqXIReLUKPpoteiCD3zwhQA5BIjl7OpcvbszeHzDtayPgt6wBTWhCM5ij1UF5hNa2qhQBF3C7xnYFVb4bZmlWJtJ3CBZoTTCwmXuGJYvfwp/WTU9Nx7CILKDzCjRm/15AL7W4zhox+D+dfzk10Nbj0eEKY5rnrA4sgS98XJmAJIczmyxajcnIwFC7WxVoDJeu5x4bpTCJLgZgL6bIY8GNVLMWXHP/ZSN1ucIMtH1Q8zLvnugBZorRhZhV+lWy+7q+AREXejogspHxBpxABq0bGucGEqho0x8/iRnTfhXnC5PAvTCr0HatlwOq02fPT4wztC4k8BWLZQEnzGPInKpI+2v+5/eXxDMW/SkDYPEacvnPDKtyVv4b20tiOIIgqO0b7zXPcd/p5MpGXTjWAtrrNaOwNFLUFTkSng3e9A7Q/mzP84ra8WkvRbQ8x64URViidvMY9NVYHwzePFCrLPyiQ5o+rPZKhmDaRl97/B1zdfCdC7mKOC/hTot6br7SEJn1sOwOBLqzyeP9nE8y8FBsqQkRr4e858sGr1mbKLfNQ7RcLruuMmx1NaX9riezhKTEfKMoUKMgVdRJemXtpqoJ6jgaMJAtgOMRC0l5XgRecexfuamfX8nAct40y2TSpa3NtbE9dUSMsWRI+Tf1JWH2E8rswv8aUO2DY3s6P2Jwh2lZcbd6+g4mNcMqcqUzm5DkReimkq4HgAIPVcFvg14IJKAZh4tX3/dBExoLcrqmIOxarWiTVYfFx81g7Rfyo3JRvjRwtSu6mo53nnQ11N6wETYDM6CpU7kTq9duLx5cgIq77qdlHNuTR59iiyJLIiG3rAy+Ef6B0SszJHI+uh0/FokC69ptKBw0yAm28uq0w0LK4snqmXfj8m/n3uZ94DmE9SHJ5JKwqNxPMuCKdv3zRIAsCRdy+tf/reuAvGKZRLQXSX/tBO/0VpsQONo/fIOZM6pTIn7JHVkWWyXUmXqZO2huhcKMS7UxYY8JWpFzvc3P+HnKa2HFFe4PZqWHV5DHiA7KegIffo4YNsYcNZEBrSxiPwwgJZgB9ht/73I/4uxrF5USoMbYlj32bYKymy3wYTfxVeLoFnz8R3UzlwscnPdDV9KgRNAwYflXrQ+rQrlJrtHMex46GGXsL62S0sYHU6GLXC+z255BBE6XPvVLJ/pcy/yB7oxq9a5lgYUKYPzQfMgsyejybJ+c+9yKSLTuBlVURkHKxzAWr3Usf1L98QB7sX7iZIs53PmdFP8ztWvDM03Scyawc/uKh+GABNL4sILSsRNQMNmeUznEbV7P8lyvpqWZiUJVU4hnGt/Yd9cKw4+PpAlxTK02f7PN12qp1JB889I6dkxNCRSCOJRF7Cmke5DxS50Yo1mPmMdaqu1sheYo0ZmeoAeKa9ofMxvnK9spJ3cXpkO27dyI/37GDo1k2sOO+bkibBunQ/2rqD79A3QIyRYMg09TFTfMPMsqeN3xDi8iYSWRQpfKgYgfNhDaOZSCtgiQHe8/TxlXz9Rkxg0I2narHvWfU3guhwWaW2RfvUlXR//323cNEhuatzYgrmFR3C4l32G/4fmkdYwGKU3BdGbs9bT3urMP8AiyZyo5L3mG/lMXzqEtZQICZBDIKtTsPnzZBkslicWFzHINPc7T0pdgRtB/MK9se3YzxDmdM6dWJSdgcEwKijGM2Yazi8VFikMhSDdWQVAPwuNzCvYyTMpdCZmmwzpOjTibCreG//zYc7An0fsvITsCruv4bUtClXsZBrB+2Pbdka793x+WFhuqmcNLhvniJ76E7HPeZkoO4cT1/4a5gSkuzspy+pOfjPm26x6POXwz5yubhyko0bawCv7AzMMwSAH2zx3W6SJmrC0NzplUm3Mq5u3SvWMe4cwAnmis68mN+yD5t3OrXxeVU4Kh6iBP/7S0ORZxAL+me5Hytqc9e8Px0LNfRm8ClDxkhJTeQ9MZA3JPY8jDok9bGiN/bk/yXfi8fjd4lmCz/MIzpeLaJfIxxatAAdXtGVF0Pe5CFk3sOH1b/+1v9rfaq/tpSN5jhZ4f8WjTjtDXhNWhdy55hA1VGx+byp1h8s5ZwhGVU1GRuvlnLRH7BDRy64XEsuXnmn7QYuTLlhLE0FlqJs7Juv8zw0gEuA1uvx+bkQhda2Imx6mak3sY2wbxQ1l/AG1v4mPeFI0wmUJLVC8hFwuzNdykYBxh/3+mzKuAFw1U7wK5aIZVH/PCzX4AlFPuYHwafCJ9fHvZwBg5di41muqvrWQ2w9vOwZXAlbBIj/CMfeR0Apm/yCtwu2W0Yc2ffgVX1o7CkbPkjZfXDH0GvLDVFmrclR67B/D9tSWt0ekRGMivYcGijw++liJGPZYleDwd+sNAgRc8oPCt4KwLx/V1WrWWO69Wa1UdgzDxiM/RvSnvGn2GqSDET85D33fbEoH52RmA6ZaJZ16Xxb266UdatHO9Xw+ZiZEmnvlSeeRpCAP0CY+myCFBwAAAAAIPAmJ/EJdAcTDQ3JVOJa/aACRNtM9/vE3BiV1k+Xf3pwqJeIsGi5qTtGiaA0qu8thW7vPuXXNxabz84XQH/HeD5n6t+wSORsuJSak7Po/wQ3gUWV48qeD8dJvy/Wqw3YpVqB3+rOM64hAHmKIqJAhdBPxP2wjaV8+5mDZnZ9mS01Lnd8DMdLSj0O9zTRq52h0ccSWVZ+VOqN8RTMcGorv0pySqcHzPzTH1gj63UC5zfVWjZ3cOzCmxIBGyUBeVGgQJkJ2/+D0uFSygiu/osGKteEv2yUwd1XFcM15gzgL7npRvfgDv5A2HS2kKeMxOVA09RMEbMvFosuI5sKL9Dk+MzgfbMl7/NcDzwy+kYFIW+k3knPKtl5l1xEsuwnZJ0M4CXxiotvbfx3Tlz6VmoHSAndXwgTUM9qaKyCbRtZbxkkNj77DegxkEwPNkK6APIQxwr4mTTrwNfaAC4sSluhNxXei64nNFVo63PaGsXVHTLT08f4SxApVQQ+iAfoHbOom/+GxnflqTiETaLHy7a9vH0LbBiC2yP9vBszSoAof/CCYIs09usELki/vZr+2oD7rvQULm4YB6GoNsy11LVHK+gnuG0zAIZ7K6ZZvt0oX5bp2gXXB5jGryjBcSBYvb3OzGjsHQsN+J8mT07Y6QX5Usqm/JSW5iFBnYJjv8kzK0k/Css3OnDllUSUu+aHwAVHpQ7ZIfvIeTn81ylKkkfW8MJuOXK/4NuDu0muZAEwYEzKw3K/6koblUEfrSWCtmE7lwAA4gbCyHAhPaQuChgG+PFuDyB1zNhREs9dzW8bpLPL/l2EtxBuABt5e3kIFNLMGWNXQXKo28wCys+HxCx3VmrzXkIwBh7Vz7Lxd2DrNoVQr8XXJtH0t1iOV0c9pwblFfS/hgGzzq/B9GgX8YeZYiHK1HVwzE2iBDtsuUpNTe3bWXpN2CkM21AksElm1rbpffJoT3SD03IslyTBcCU2c1jZKPG8/Fp+VtqzKCzqNhahNDArV5UtiFxrfP45bcDetNdGaFbZiNnwGE9pMymv9jiyT/LzwhFMQnXrM+VZO3lIk8CpY8Y7SFeegcS20Ni19hDbSWcIHPMhf/6qrBqBkcYo9+vUSHuDtsMngdJhOeygGA2wt0ihaQh4e0Xx0XSlMWpFSZ69eBUfK8MHzCaTKaJ/0JfGcPg5X+JFfumio3HU2guEkKW/3PlwFfa9JvXb+bTd8Vvqgbk5fI9EehxNnXp8vhYqXYbOdl9dTCFIB58zGVOxTgvB/N00YM0T1ed+st/4GqK4yKLuAeK/TBOMglOSWX+uzt4AiWWn100/4H8Fmvkr0dXn/NMtSpw1jJvIwpd4twYepss0GR77BWWHxWSrmac0QDB8r+8FKgQ5CrHDXWqeYnbdoUgZunIjfBmdaE0QHvjA9M3ROKOblOleeYiZDAKuZeOnnBEPxR9/KLZTT5Dp4QkURHkdlwNMbdSZDeaKYD57IkgREyQL2wQMBe1EfFLECjQzcL3FNqRwDzbPhsif2aqTGJzxuoiRIiH/X3vTRoFPbjGqC5kAIV/5d2NZ7ufZtRkkp0qGCfooA6IU0ocUAxhjGj0KkdnipZjGWTmuDZyN6k1FNiPScArhsPS9KylK5Xuqro6dgBBCLz1mZnysEffnE0yBaeN3S7F1eKiVpfPx5CdVQLUuQqUG+Gj6kMg56vqnAKdwW2zQ7PfMfDqmLn9LcMipSXZwIRUuGdT8WKUVyM4x5mi2HpGlMCPTgXF1DKL0D8XiYHCafOW3z6kcmt8T79KEBfp5Cd9lGjdUrMcsHkeFhEQ237WtnxFC7j4k0ytD9nEbaOGWy55NxV5vnUuc64VM4ixayC1CHM7M3tIW/Pi3l+WDGQSS0Dtsn7LMHtQ0a14saGmQxFgOB2kUFaeCFubJ0ZO7aDhfde8zmfpIUJF3X5ScTxtIzQcBqkXvNsGb0YZ9kiss1Elf/cPYKCoD1e7q1CBxjnd5y9LDRoxT4pqOPh8NmMNaqUgpw/Nh3yHEz8iDFTyljMrkqHpxxltTDqJb+BDkMcVMV3cmEKKbqU46ueE1zyoQ8FGE+UaMb4T1l88yTmzEDSymy2fq3YIULR+OVpv3MEFuixvieh8bly6i21WOL1IkmZGMF4cNwI9nAqSNGO2/kegPjVOe6PqJVTWKrlUOKTc+RImAY2OMdJccslAYgPOavkwdG9SAjuGgAz0VTuV8GJBkKuh9K3tVETXvO0O5pucoOC8joFyeoh63dLZTiDe1hXqFQWGrDqKCCR33/C7JN8lD8ypyVsK8FlLvttmnUoNZqB0B/OZXzNWzk/y23MQ2SGnfwGLZ/oSFxNKk7Rb6+v2ERmQ+ii+sjo9R+QGMvQ1zkwCUMUUXc0eXHwX3ht6beNeQ9B2hgOV88AI4ft8pu0MP5nCeAPxnjlKdv1m3YSYLmkWL3tuc/XpYAj2f4e+qvJLXtpE5eOgcxhnVa85GHMAzBvIMOrM4gkjyuRZZowpXh0Mp3Ki+rczjUhMmrYe5je76jgLU7yPSDYGciXsRLszGSLXD5VUYOXFyS2843gOL66fNdoFfspSQakWlJnN63H2I7wj3doq8/nlgxCFmLxT767Yt/xfl20O/kyuFBvpYC7p6n3cFSpZrrn/qVXcp/SpTwFmgNOX/sXQxmYLxQsmhmJHdsUgbU+mW2uymYkAeV6jc3f+tYK4DK0RxKSEHfg4pmPev7s7MmAofJfgqgcBAECvsnDVmeCzpFSsDP2mo2v/R0o7QVCYgebmfiKkM38xqVBlgGS96eS4wJwSm/77laCr9Sf1hSblLfOruwH+jpgWxw1RuthhPhPu3nGX/IsLHnYJsLjvp+xjafqePOx3+vi3v8jSIXBh3r8HjraeiN4GHXDRuQrrnp4r2jd6wgFnfj4pdSN6mtHeMQNJjgYvsqwZId0Inrm0n25Nk3lUzbROBABJ1So1ZO75sk7xtk6DOrZX8Kitf/utTxhF+pbhyO2FNLwBEKW9NmZJG6vAEw65A9ndtkt3AWJLl0XkSSIfn/uR1UE1iR8/LnqHUEUiBw0sd6IFp0EkJdKTLuoZc5PqHDWQss2jZtUt4nsmp07Wtoz90nr1pvTigAGB6t4wpNxj452MzWWvKbzEgdyvOgsWsAsAuA1fAJL7lfX5VYCJ9/Llo3AHXmzI24m/ST6dNjJLXNTjaRy16hQOCDipiGD3gpsSoicoRFEHigMshSzjnS3+1jI4/2pWyBI5n05JXDtq2mz17DriU/fzUcjVJo45nqBvZGOyjjPSHqaFFfEuJ8QaGpJ4oM62s+lILZQqa763puYATNJqyRW2o3YSDMuPIh5iARgW+iaDlE/iJyk9vRieSZAbt4hzu1jlwEQ7jYbAo8LzV043IwWRBSKyRV3IVzh0gzZoqdKuY8nXfGeUhGhKtoxwg0IPIRTTPUQqSh5sSnEKkOLAbQ3+aeZ0TYxB6TGel8l1XpB4lHMTM1TZJNFxbKdzDfcamnL5bF8+RtfBprfAvBGT6HJDYUhEEuNIQpsagHEAYWri6oQ4UzraKPgzroEjXWgAb++SfKW4esqE8ZcLVPV6Z1fZTabgcsKf+8421KQqpTfL8kiNui/fmdnJuIB5C4ttkxDbfQY7kQbwz08f/uWOAhNNsRljpGClRrQ/A4w0XAxtEmgIw8c0hMOcWKwzojJkekRS3GJVrD8a8aQlwOThpopOw2G5X/plJKVtk2eMWDYjfIEeQz7v3eywfH3CnXkVvrU1TWGgagBnwjJaPk0THSpNG1478RXdduuvKC3V75pg42xwlqJ1PIBWlExlkybPo2/zS6sRyo+uCScgwKDcfujGpeqDHfwpFXItfZXDEMpbxhCLLcpYWyhmjxdPd4j62hG5RanW3PBnONQzK3g6sJSLHbiM9ylwjqEcQXIplOqTiOPxB1rwZxv0UTQAIrNW/SassSEUe4uKI9IscMTNz9h80bKYnoOsBMR6MufdPjqHCFzT7pxNdMOdEUVyupieml2nHyp8nw6wZu/JgrVZEe1xIpiL43f1WFtLPtnz0Xb+3Lf7Qpn/KQEAVv1H2r5WJCqybGX+I/QpayBeJYCUvGV6c2LgOffP+9VlnCrqWXzzXnKRn3ELA8L9zy1gCwczDZa6r/5DWVIkSlPyix9l7u1zck5RG7Vjp0TRg92W+9bWXfCdjtowuMRqDACDAjd920/LZz/Nz06CJ/diNL8IgHpqOkQFVGOv1KCKiZIEopPUeU2vapLLTqCfcoYd1xMm2mkTYOa4AGUggA3KT2I4cEE7Gta+T2GFqOxl+sko+W+JNgbmRUKGixK15QRgFSkC2t1yB0ChtYH+s5QmIpSazB38hZmCu/u9XDzWmgkFC8NG6vx090B49ThTqYf/PkKmiCZ8AohLJwtE8/alECpTLxVo7vpt3KaDtm/fd2JUCvdGDwW6fSNHQCTCn9eZbWR9lViFwSJsloUHSshDDtsXa27RUnHrxBIksFufECmcdJYGoY85dB0F7sRmnOaENbCRBr8bbvYHnjW0QFtUaUHt/gn1eR8MMfu5zZhUbYb6hfUJBG09ir9V1uWEO0Y3PZ7haLwpf43Pg8RI8oLcEANLJqTrl0PkIct5BPffeXJO+9uCJwund0YFIiB5mfbyet7Scfse+t6TZ3PgeJhRY+GYMayNSdcRG3Bmjt83KMmBqrXXvfv4Wwj7FckR6uAliKVcRo5w5i4Vz7aGJM/J3szmDMt2rco7M9yWCeOeBOBm6ne8yUMyN84Vz046KD76ukOebKr8AveJVai3U2446vySaKAx08PPf0Md7CuvfEQkX3TIOFW6klGTYruNpU8abDMxHWBr8iOlMRIVKs2NJEXpC+C68tql3Jb+3Zr8qktyyfpTgd6mVFc3lK2/4gvyHz5UhPHomcu/9RUxA+JnS0gFL+XJYT4Dn50K00T/vLoYnUlfGQj/LwU1m1bvxZOXfHErj8IiQwfax4Dyd5pl3WSI3V9/ecOdEU+x6BcMtg29UsuOhAQgH4zotljwch9zFRN4nY9xV0vYAv3+roTv9O+4r1NAcKk3j9JZkYLIW0mv8T4kYbL9o9LWC7fxuj2jCHUSDWxfsxXfm4NuDPQGD/HM/jN4uRNkgSmcJ/q5lNU1lgbS2GWhiq21UXNIYXBrpVwBjS2FviXbRcbopKmV4Q3b7rLXMb14CBq2QRG58+sRQqaQXlQyQKGzeFi2++dVevKswEkZZqm5L80s0Vg8o9VhBBexGaCNnmCCJlJdfGq7DyqWg6bXcIppfr3IdudqPeyuObqrTnioLqBo6o5Ggga2WE2lhFo6wkdGUvnc8YOb0qM8Tmd2adAPsTkg45zGPA1F62muHNAQD4HLC9zFcCN+h22mULdZfM5t2VvqBJ5u2XYaFkpD8gN2RREVu7+6MbwiJlPmroQO6ZH7XHJBnjrABOYMm7xxirj15PEkbc5acC/CGSqyaWgfEOtwhp2ziPGSUC3t5/l9amIzwZe+Vosnobp8byMUGFyf14ol0237VHAhxyBBTdcvu10UWFspz3odr0kZ1OcSVD1tB5Yvz+je4gg64eZDW5a8KK2uL2ue+KQtHrm4eTg+36i616B5lLvcSEylHw01hfciOe8WBs6DCRknvo/VSrnBaSjIQ/H/Na65jTx8MmmcPuxSFXv2+ANp+QwrqdK5brYap+4TJy8vqZn1zeXtTl10tr9uZkP6oPcYiCEFuymCi1lWQ5d+H4ukI1jepTZuQeD6OKBXill2bnIXFKPRVQ5x6ObEtS/r9Q1isrVsELmNtr4NEkG32vkooLLuYUWup5Qe/H6XG6Hs0izbVznLLvk9rBILDnnyxiD0t5c1HqTbDVOweH/2dw7PWiW8dLueF4R8kkwX9wb7CqrEROh/iUEpvFmBNwkern7uCJkUs+LjREIKD/406bW7b1pTDriSGKKB/tHadCLm22785HnthIW6RFEYoKgRE6/FBb8x2wdFu2x01fSJA5ZfGZ8Jv1gd/xfC9vjJXI+kTlv6cIWaKra562xWSCgQpX5o9gsR5AUxvBlpTNTpZdtYq0EQ6uL1L4Ei2oNjzDBVV/amtZLI/n3N1mI2WnZnC8KY12MJDapwMT3XkJzYzId6+eoYrCUQu5y09cF1PnaQ2xtfylPvcToKh+HvSaPGEm7/wQ+3obnU1swL1/ApIKl3Qq47YQxpscGV/0uBU1FMuXwgIByDHg2HZ+rpQwn69w2tIY7mnfDGSEXzGMDB7mK9okaz4kFD3PLNR77cQQUQMOaesqkElLwICPnhQfQ5wnxLMdeuy9CB+yqZzaegnaxy8SDX5ZthU3qrT5QtDeKDtO+47TesYrDt1wLwc3xQ8i/ggT+4DNRYPm4H8t3PFYa/KKZqE6LaiD9PmSYY//TyynEXcIiSuLEA8Mn0ut0dtYVzYxY0cLd8+Yq37/gQlPjkstD6tef2o/lIUdf6sPMb8EGiM+Gj3cv/kGQ8oa0ubVrwnRVW6d8AQNrFEXwwx7Jw3Hod2zSuJ037WqM6pkVtU+JI0zIlZfGxTYIS3760tWrDssBVCl+nCtZuldONuCOcht7NghDhOEp6UUq8xpovYUwoMCiV2rn3Bp3qAM51fvtICBlfPM3p9AdWP0VzoGlxPMbqvW8Xp4c3uJI4RpbS8s1B/MjHUdl/gXRn5h9DIUuiUgN1b34qjOSQhidPJaV2vU7yf9Hn9iMgBBanVtJn2JgCTUpXWw0FQ4cjxV2kvC9dyMKLSP03lGv0uTJ54ytRPOBAQEtyL+1C3D4gh8omsMICdN6YaqvUiidViwAGgncgwTRMcRBcl7QmhJq4VVWq7DqEahuOHJDHD+tlmFrmcwRRB/rU5KJQa3LwAwBtGjmyo+9eTyOQ9wQBxBRSw7YVLCMopBBZU6zjFWc31JPOwieoWBQltd9Ucyd4diqS0EZQMvrnLFzOS8xbvd1BlBJ6DhjXZpMsXloUgMklVkvXXAB3VzcwnOQR1QQsejt2WOzxJ+lL/xS+USULbPTXePon2EyUypIlEswk3tkwDuLBLg2Ke+WO3pKfGBgmyaWNsofJaUJVCCXzOcsyuOBIChbVSnEdEuh4RVJGpWn4xjCcnwxzdO3Q4M3kd8m9cI3BfvYGzh24XAx99XV/9Z2qJeusRtDRcydg7xAojoRmw6gx66Oy6eXpUawJN8N3sOCvkyDIYlTNHHFF1oSF4s0ppxzvnrUwkNzxyFVDiDPaWU8A2HIErnF2N8WwxXBcm/wJ+KWhcbsMhCKCO63svMhivMXSz7HIimN6wwtCNPRY0wF3IJFd5yyK3u2OPbTdj/xejM4cwdzvzXai2McUOgiq6G/+TboLvn0M4XTiI7W2E7ekOhBWuc7Unxdl94YVPv1MOmipRtXrtl4JcQVoodQYFT+GDkHqoFGRLI50lCwql1I9a9LSGk9Yx20Px/qk4L1Ed4Lzpig9gJ8xL+ICwStM9OZ+qwnBMYC6ofGvhsPLfCDstAe6t3ajiSl73NN9i69Z1e8SS58nQ1EtVJVittTQl9f6qSdv2GlyV5rKPCO8KSUBjtHCo9cO2+f6PlgMqOT9x34B/B64TK/Ch4w6pp46WaSy82dQBc5wSkHEOeyJKkexKtbIKmMve1eidmGSrlZp5zRr2THxbIaSbQ3F7s2bSk4CKfE+SvjyuUnHren3+V4ZjsEOQCmpo5UrFT40XonKCCtJyjGxDUD9tYeht07L6xIpDAshjZb0Hjk4ZnakgbZVewk9DJwJ8raM4iS+xxVvOdShZw0Cg9FCHE7zNotESWU3zlRWV8R+SRthKKHSOxASSmeJJ5n7XObefz/Qg+O+vYm7pAz235T2E5G+Ul0kL7IgbmFZDPCNHhTAnId0vq6w8eySjdP/LgFwggCZv6Adlnftuw5kqzD4MMAU6cHNYIUwVV0bCfJYFi76NMIrpTQUq4PubwcCWzMzD4/y+/opbo1CYzbgezWfqxqoaJiIEMkmlJfiH4IhbYQTio3Q2GuwYRlRuYHj47QXe2sTYk+V7KO1A+8GebPb0WxlH5hdziQGBKTiRnI1rXPPpWgnaAuxUj5bFMNrp/evrOw2b6m+qCODSf3NBgMRB9LbFlqgVAvdnkrJTnSsvkR/gTgnUsfWeI1d6g86PxWejUtOowY6xpYHkeOTySWTsPqdto0XvL1otKOFGnj5LQ/iuNjN1DU/ysgKOAJRkQM5FAcE71L6xopcsR6M4UMDWi7p6Eu5qKMMfcxR1t8nEf82xKbroZLpe2kYb7VZahWD0PMDeN2EXUV9dWuN7lXM4gPztArzTQjVUcsJyFPFYXm2G+xSFUwSCx+ic2IMmKDicurRvm9L5JGB5+95TzsqAkZ3UXBt4CSzq11oDN55KUNqET+yDeehqhDTkRu4l0MZchMs1IIwtcqMlJdNVsWX0iv3wyTSuvHt5/n2QBhoAsbpfMi5HF9pmcZEyg0MFiaR3iaOjiScueDd3zYNW8eq5dlfU4lYaYn+ckqC9CtWOJJGrPc9aK8YCAqgLp1x84gQv2C42oOyOZ9SUcExRFeMtpo8NXzlTcFkoXM1sr24vZrcojfPu9VDCH3EFuXyFc7KYYOMoEGcUhEtNnxIkhYDQKp42/rot/uhLpdlFlQhZxek4rFdPXu7lrqNy+oncTWNjzNUerpHDbnNokjPrFrUnW0X6AGkqyCyRcLvzk14dcU7ElBN6mX6iyze0L7iNw4fA/xn0FAMTy+sUhYmeIFGpCn8Ms7pthrTFGZ+OsMODsJqzqRjs+Zsx5PNRaecxdpB4su8GxbziV0ZR2sHHHZmdtIC6z3qztsjJV7h4KLdpPKNSTZrZv81XWFkld2rjVegP42V4y/WP39XW5Rbhk5Bk+BDWDqhtjpjvU8gkSc2eas3Bj9xbr7pbUHetgKIS6W9uB3RGeqhgPTVCJkYF2Dn3EkKrbnY7Y4otbOWvH8U2AN+I8F9+ZIATi/pa9LTlirfpIRJcH2C1g5X0CKXfFLORvJIgIOEQyX5fqvBdfQmH2szFb4oKEOljJ5IgrA5UFE4nKkRsTYp3Ip0iszyXjl0p6kxsOfHqetBVNGYYDSOAfh4pTpf1zN6HuT87QnDNlo7ZhbCc9CefkthG3r1bq0Rf5w6PF+0iUtt5pTgGNkm116QVy9KX3jGHA9rmoC+z1tfRIFJXq88Z0egp6URSKghvTr8cwxfCMY7YAV6UCJejHUsBV78XTvjc5xQCZ8XIZLM4RG+IRFOg4k6uH0lMGu0d/Qsk+yLqpXHYjYYlUhEASkSy8QqwUcJOnJkvVksngeaKA4T7AqFO9HnBtmVESfOFWFjyZ7BOJpQds7i+4TDq1VGvHjsJo91UVE385WIkX+W76x3pVBQSNPyLb9hXSSDqZiqd1yJRcbM/+1afU1rXZoGknq+Ryv6SRZ/i8lfbCp40FR6hd+OUY5VuBml5z6SEgqIqjmh9hEnjfpLURVj0YLdgwCmHQL7dZuVks0vKvWmVhjAjgw2OO2ODhI3Y/Dn10lr+NHFlBiQAUJ4TgfVARg96dWmEfFKDG8u+pYnGD0BAicIeRN1VmmAve1VG6+khIgNYlqiYMrXiz3x9USXK7YdUuLVQLgX9iUDjyWmJhob8Qr8ITvEr+NYAGCDA0wv4e/7w95q3U4AVHb/YTeoVc4n5Soya9kUwx/k3tvIistqQYLv1x4UoyjQ22w1WNA8e6HYv34I4FaE423qP3GxpRwib+54kAcNbvEU4hcvTV6Vhhl/RQRL/QptmSwbFGg8i5FNWCs08SUwGD9MeUduwEbnrtOuO+wgExsoq42Lj3Ur7bQgVtFVOI2h9jcx0NUjuv8Rn5rj2W/8pzf6EUxza/STQWSwHx9KX7PLXuoDcB8WMKuh/ZMn2GRIC9gH29W6bQTPyg3PFnXLrcBTEZ1xG4VKPaDxfBaPWHHrZyRFCMpMdi2uWOOo7Xi7fWebu25apUOiBiTyqTKUWMss8Vnq3plctPVqTOkiku+Y1BR2EtqqZsgi9x+fMi81gpW8fpvlpEQwyvFkfCXFd92cuRcMaNS3XgDWJrE0xz/nB9T5PoG+G7ZdoQvpSfTJ7OhDokPKWBMQCMnIZGegYeDCaDQKvcQsMCddX4PZuLXiKtgepLO1GfkpurG1HQOBh0gi3RjhIaYNH7J16zigSj8OnUZhz5W1hOtEF86o0oBVvr55gH20sL5k0aFGuoIkjKQIUTjW4vs42z7BZ/F1C7StkP0dJ1SUrQ672xknp9Mp9Xtn6g0Ij3eJJv6fz9Jkk08nhEScqn5MFQBSyRXhDo/Nkh7j3F0LuptUv7Jn9iHp5PQZHmq3DlFKkVoqV4v/3EWs+HpCbrmGlh6D1u2mfuKlcAxVx74yd+oJPhVWUcvfcejnoHKcIHNxFBm0azsyi4IM/lbI+EVgriCSOqXBjys0+9Od4RdV+MG8g87xAWMovoPlCrFzOSBKqpKbczElQY0uhUx/mpJjLzP8J2DWun2Y0Wiqra9LnCXwMEmnyv/WcXSsxKDBPIWSGP04hVgAh+Lu0FBuIsKNsZe8EQGL5l6MHGH/X8Hmn9od6IWm+szxCW8HQGDMn3HFBimm1OtG2eXVV0H3TW9rGUOMKZZntqPz1kONcSoHz+fwvFuEkfKb3p05ExG2thYFFQIVMyZLZ1E3RlG6s7mXvCBir1+g5V9pYQzUU4oAfdftlKAn7yj/zgUk8lb5uN/UN3dM2VAIN8b8s2lrVbRFXNvR/4eCrclESfQkuqKhgYFAxyOmNGipS5+VwDIK+0gvH4dr2QLUtr3MrXOZk3rQVJRfp7RfZoeoUT7CZfyIPvnokQfia7zLfNXlM8y9r3+gm029Z8W/HGCCt/izpUP0E6O6DxB9jwhK0YGEu3FQX8jni4s1C/N/FyLpTovlRx8dw5k5QMqd5dofyl/9Rzp0inWyUzMs4UYBD1iIGPviYX03Xxs+IuLSPKWwZxhCu8fJ3fYSn8Sh+VnGGS6fCuqEp8TjIOyLeDjm0qCkXzBzZMWYBQl3zjtaPsWYEjT961Hfmq5fdAX48Vqbx2kpL+BsCaVANEBW+YGZRqlMqC18ouO3fa6bdQj4YoR7u98tgAs2eCfhKAHF8NZQDTmwUWE4Ogg2e7OCmt5lWMW+r7R8E1ncuzF7bpGw3dgPx7TqmBgEYkIeqWMC0zGovYUMW7N11bEPrcM4xO1ZmRToctY4OigVJC2ksAddlHTUtOSUtf37cjJHSkCtXZIOKAwr1SQ59qoxW7AM0JDFFew5sYBnhnBnLG2eVQ6w/G03NmmGrqLZhVGn+XSJVl/PLqWpiyEIk0N+Dl0yq5Q86yqD9oTr93NyyD/RoX5HFBPfsVyfrEbuokaxGf6Wt+vNoSxqdzQswZA8TYOLh0IQBVy0hnIcunqNJorXuTgGaxRI6Hfb+owQkqAabOHNX+0vDXVbYTf8C6O7ov9m5XqolqjTqyDF3atWWQxnURbmQSF/PM3psh+nU2WfITnlNY8wPOaRbsgQz1pWExIIPabmGQ6eZE25chQQZkL/4MY0QzRhDZVX7JwULcwtXHlFqZhCoimmwlc4FjZ+LHY5Dw54ix3R6XKbPC/t6zX1/abi0aB+eCucgJooebKuqvqLKhGhugMwrcYykrTHSLhyHgtnPLn0/vgfwwiZ4+d2ft+6p31HkjBXMvb/5urDPH5Ft3YNl5DHAptrN8e8xt8kJGbFZtb5ftlH6HHI6OnYelEIE+ckvHZjDC6NDSyaqkls/ICYAWn8/BmdGSFYuOTlgjmkAAE9wGm/4J6DIzuSZnpSBYVy1IHKcxidoEXZbzoJoHDrAtzTfBAotXvpyf3gcO/bLvpLPYrUAzAI4xM2D6g8p920RLFPUMAn4yJKmznHzaVeTw15cvj/pTmjjnSiJEh/YQBOlwYfjV+ailQBI+P/NfW+USYXKqyfCnvF4+z2514nngPyIDfL7MarLrmEVzJNUooeGYWL7FfbXE7Bc3s2AAAFQ7zYQlUgze/tTFYCL4hB6QoqTNyjrpWAvMy4DMpORNH26VdOuTdg8ei6S9Ry3LrgXrrIAtvvwsYhqdymtzmJ3GJ0Xo15x4oeQS+1vR+OzDmaZ6r822o99GgdCmBl6MV3CfNcz0Lgw8EFDk7wk1fymxOQAB2hSap1eIsp2ke4dwGa57P20sj/cPUuh8GCDVk/ImTqvxKpseizdl62nEec+DtAw0SUlo4DXLSkffEZvMVIBb+gNU3FeIr78FYkjoqBFeN0WtDi071P7NSMHk93pQRD2Vdo3Nu3bu47eqWgsVOQU0RCyKh1KqReW+qmCyThk2rG+idqJbuvRg1t9vLD3CqeBzrNBw230pFtdzyijyD9a61cS5AjgKtI9/o+as4/7rGXZil8oSli5mTBDdRDLGpXBSwZxG6gxgwjiDIitPN1xxoD/gmg4c4X7k2Rpvcgoq88USA//Nfa5fjcjJxCE36SOAAB2UuTxNzLf3cw0b2qE0EKg+K/F5gcomntU9eUF7JgkxkhZksSIuu4kTE+1ihF+BLy6Ozcy7CWqook4Lle8JzB/jgWyDrM6R24pGhY1ZrRM/9CqjvDNajgAiUOAK/sAhJ8SjEwCYHbSEzepQ6Z2n6kV/ds472YDPZiHXXzTczbH5v3nLUeCSwYV1r5OpekuBn9afc7Bjoz1MVqN9YE+NwRPOjxcKiYVejb9gO+6nVCSnOlS9avfxR6tPEvIA4FUG1hRDMi+u6A7faae56XT8eF4AXwk0YF8CrN7vtqb9e+3uTOmZaKIGNmwo7Cld4+52oJh/d27sGwDeOtcyvkxrD/y06NA5iPgm0npEGWHrafu2o1oSwqM1S4s+PB9MOg20l/nz/lmR+GwxhNWj1/ae36OH4EMe31GQBcRTmopDWxo02qPiIAB1C4JQCw4QPj6wwgn68M7arYU2M3h6buFs4VC8uWgVxXv1zRnlzE6GbyztKuQ3Hx+HPa/13btkOAdc+tuNI9f7h6Ct6q/cdsD6xMk65Xvzvixkcfw1qesP0n3XSjpqOGMlehbCDTK7IPcUJrip39eh2NURYMXml8uoV3NnmzbwQJSec15CqOy3LgIf0htmIUKYmYiLgb14zV+kEwDzYeIS1OTgnffjKf6jTrPrLTcsYpAAbTysR4yOrGB9WYl/SS3IpayswVu60ZkgcMMLLm7rOwgkFXOTy66JFkqnrOG7N3ViF/TJKPQYsV87hJQsZGx+u9UzGHRgTUW67g8a6KSPqEDCysJoVdh1glNKPEQUQA6BTeITcjOJejnDoneMU3cxBHiFroUewr4ictqZl/EL7mQmOwY0pahO4TMLdtlICh3C8gWu6cnjS5NrlZfUPD1FXgeQxtLP2lOrHrY1OROvX/21uPXYPYmY68TdH54atVuo2PQI8+OcSvC+ZaxGN/LX9ltsdtk6zt+ZfYeBmuj6QVxUD/tDOsfRCtXDtxqLYkA3kpYj/DjFobXghNzhTu4jwO4vSW2RgXK/lpfTY7WH1xcLxzspLZPJHXLlqzg7CSCR/0+6FLOj1UjlLe56UkOdWM/+a6p/atjFIwfuJ40wu6e5blYGKxU4eR0XwvaC9KD+kHDRl4DCxtuIPAvkn2vmYGkYxbz6aON2ayWDg2Hmo3ew0/pcPpzMieBbOWfGS0G32TKP2femhzDp8XrdN84HBbeaSPJMqwzo+8xCVm5uOjzhBsrhdWdKFw/bp0AfCTa7d4qioAq6pl313ryHOzMv0lNov/G2ND8K5ZTRhAp+RqhchqC4yTT0L4x7iiiuZ7FrUE5/u9vvHJ5FYk3jX8utp2AYysfFUHUeEM8KqVBH9ZH2vpDkJkvhvhq/dqo64V41O4JAkN5tRVgZLNCfSBMa7tVtPXBRErVW9sqS2mLypQg0TvicUbqmpipB03TOJS1WHSYT9VBPcyHw45h6WQQNec2EnI/EXzl+oqvd2HuuFzJ98Ehjb/Bq8VK2eCaRhtEWRSARa0wtz5B7lUaI3URELyUYbDdUn3HjGOdh7NmjcDGz04e+5KWnKPNLaHPVfXvow+XjQhb69y0KABxkCiurDrRi7Ns5Ci5AcbFndtWQPz80MY/VqAICEw+DrP5//CE00rfxZxh6gEvndc54KEQ6hMqdp8sdElPgSrgLzcAkP+TcCMNSvAieBC74P2nekjXNea5ov3ps6+A6FMkBfwM9VDdK7Tr3CT2DNXMu3BlaSDfWTJEkaxRQ+0RvvcJIHwAZgfWacemHa+EEUtppzH8WPFOtF0AA0OOvhy5emDURd7PYd9KemzXpaIUsL272zW8HWjFLWwNSBs0uQETccLcprTvhvYDKCOgPYtJGchGp2qJm/gZ7E6ZS0E5pBj8eHTq3EN81JEGUrfbmIPMPe8B1e4TS7Whw9RdMUR2FJRZ9EUZkHCi28WY3cZLGXYuRGrRDb3rUjfZnVT+hXxPhKBo7SVsB1XuQdFvTsXUbkdXoG7F2YENl/GgNmN6xN8Z6TktjyaBsRLrTI/oHWCzpNElFLdIMVbXSgde27k3d6x110DPMN2qzm5ccX8BgA4aisRW3zd0tQJWD/KOqGj34wUv8vaqMd9XeRaSVCCdYGykuAIe2T4oEdLsjOoVVhDbJDsR0GD0LBv1Evst3oNJMqe0ki/wWXUMAsBLbUqVN/8h6xBC3x89Ctz5z0mhEp4AK2lLUGFxX4i3cmzES/qFwQ/myEPejVoX320khJeDwjepoGdhd1uVtejGoONCiJeMrYflGdGVrAaJvmceOyFE+M/cCMQClYXOyZkGCMBJfDRk0QD2XWD24h2itNEWywPHe//hldwqFMln/C+WMOTK3hibDkwvD7BAYPZSG5Si3nIehqeL75AxveoOcE2zbIEWYJ35WM0mvpxxuzMwQrm+2C29LPfXWDpb1ZTKJn7jErS9qZMAbCKO+irdtSkZw63EkPV1/fFjRK0mgRjNHlhxapMMGN94DkzLVaghscmzWLz32vwfnNT1/gnuJDyyujL/eszNDsUFyR/z2pbwZeK+b69OK6u+k5ufHQv1grpT+yhOtPUygX4KXyWK5N7En5VfebG2XfEu1tZ1gyKFt/svMbjQOLryLOIjFnhZ50vND2w7J993BR+gAg6rphNaAgm9BWeY0lvOzXwq5wxMFZpO4cJ0By5nOZg2gExxcaOp3W4AMKLYcxxTJUjTdeyqf+R+aosyMHIcJRvBajE5iEkreEsn1egiwjb0HcJ/Ro91csOuGqIlPurF5gYgiXHgfJdYkQptTL9hPqSckyGy9Qw9FpGXZv+CGvZgLS5SH17Leqjvash1QFkE9ujpNVRboeB6X6X59CdOYGNzO2rsnORNtfOzzyMCMvBvtxL4YnjaCdbuy1JK+GygDror+JDThiqyfoZJraBplG2/xhjPf4niTkh7o7Nuf1mH5TPeZP0uwGbbf+c8ek79H8T0NYOlCfyPsKmgrjtOPzYSk26ON5YNHCGJtPLQxgUQsACIziSQgel4ZDBMNCfguCLFbIG19cY96sPZHfl1weAaACeKCQf0maJn3BUbgdfMu20YSzlBYLZtWtHse+lC8cjqj3Ql9vowDVR3HNXns3UHdbnHi1JiZzVMbrZ7xF7X8GwYmw4NQguYcrE5AX3qs84pJpoJPPRSQos+2uGP6NBhGU74OgzgynTB87QSJfsg2giUcW6L7mArzwX7H+OtTqdRP4uEpkpRPw2BIIPguqmyZ4nc/SQehk/lCHdA4Y0nWaRD27N4aAdkQi88RccpYLPZ1k8AwWDy66QIMKV5f48+9Z6OZ92h9zG9rxvMBfngzVrdSuiszbKPobGe4n5xDjo/rjuftt6iOa+Pubg8merDy723yCboIFn8ipPXrtMXxsk0K2+C1ZPH/sjhW1i0BZuYzpe5ATRMOz6LFzwDEiCZSkK1FaiMlJZFNKQfcKRTSK693CCxpS3dDVasCD8c34ebdjGFp3RJGxa1vgpIByGBG6jlJNWdpgpHA0N7oOKn4Mv6iAZDCEjkM7HeocYEwimUdf0Kthy0p4w2+W9wRRhLJmaiu9p9LPihg2UQEX0c6kpPukfXRVLAMBsCII4WTgcZGgoKcNd1OQdu+bVgahFcM85/83OFNQY6UcgteXJtgFWZ2HPE14bGx59WAOM8HMx5ALebjweg5gOv9GQzXSZ2QdzApCmMzhjk9Ax3J8L2FWp1AEKgp+FZ6GtaKeHYFLxrHmFr56+yetDeald9ECSpv4UHh0TshbjfkGkYMWg3g8GdiZeAbmodNBkhcdEhvHzImZRMfurQKYGgRAPzkDEl0eiu8LC9azZBvnRX0mDrHdhRyqfWSThGSxI0fR//K0VFmP51goWGCJWTewSE7rkap23PUOSx7Vmxj7ceLPlk4G+U36VUP494VH1NfZMEL7aFMz+auOYHuly0O3yJR/BsYQPSMzF2cYaQa2tJDIBn2nPrcx2CuO3L/JQvvxX61H3p4bsgCzOmaSsb5Z4ImHMLrdV7ECW4KMBcrh4CPtYSK4gaYA5/XVYA5Og2NQdGg9xEkq3swGzmAUlLPi81dDipwTK680BR95tLKSXDm5UVSKxW09wYUgudvMex9EY4CxSFQ0bGgyT07t50lQVPqKTF9x+IGrks1ZGQS0TG1N7XPhyvnZQg1aJLPGzUwyf1TPyCqWn2ZubIHXN83kI94Q9nSQkCD5oveCDQkwpUz8zWPcC/q940kchqeSxdRqGFG56wn32UmXTsW+eYl5c6i+H6bNgt3NIbCuVRCx9rPPjcmA/+Ice9BypAledSaTpwHNH9sfa0QOuL1jfCcjJrec/zPBAYDk0Rr3800ANjFnxJPt8S+DBeraq5FwLCwAU8oKFICyvgJgGapJf2JdpqQdJdX8RFBXqMmhGeDTnsXhzl49qwq+vte+ioeN4K1h+7yTaCYa77quhdOJETc0DPysygyPqFrRIfplVkDOlfWoZpu+QPZT3h37FEuGQUhCI3DZ/4P8/qzyBYB/YYIv3UVSGlwujeHNJwl2YcYqihjnYeF7kNAZM8X8OCD/nduDoEQbsjpw/k8XkQtPo2A6fQiV4PcwwljMVMajG1XGbWo3nY6+W2Nq/VpOgnLKND1nEPKa826f0hLEAah+BNz6BeNhtOrbZ597vF+Idi7g9LImDdBypxJezQWEeOJ6vAdyRIDWkCJ9YoO1mpYrDdT4WPv8rkdROs1TonVSXI76EurLPnUgOP1NFUxX58lLPMwBWK3UiesFZ+NzjcDrzKBVJrWF3uNqJKUujXS4JSX+ZS8+ypLX2bymGwsFDTsimsb4lzvmbhREf+deIqAmDXR6/7zLMLTesycGvusAvGx9V1AMO+1TbGjwHvvuXIpnN7DQBq4Hl9v7YD+txJ+J+WkvsNtOiEiGwCgKEK+rvcKTYfLIYgXjFiJEB2eRE9Z4PanBoZYifervdIKC+pmGr3RdMNyhcPuK8IkHxu0loaYjnBuxmfnnqzWeNxGDfQ1MNGhYPD1lBEUBOUvDN64Zzd3C991fZlhX9/jD4lU7KZf4P/sTiZU9oQm1rzhrQhWqQCNs7Mg36IQG5wzAQSZn8QYGhCWCBya9uYnkTjM0SVVq/ESq5YQKvC1BHVlqa03UOsevQS4DbaqkvwMKZfO2xwnFQY3cMFsqCfvbi+DHnHHYOTFkDcx5qMrNO9HYJq0L/94hmuyHfJ4ka5UZvaYBMCGPEhcwmSUImHt0jbhNe/lV0sS6/NaKakWIFjYlK9I3P5Pl+HDi+hLqTVBL5iOYMb/PBMCBDXncd5ktIL8eB6RTolNKFCAsnjF6IJAJ5joY5iRohcAouEfm9VSA49MqVNL3junC52GF+UZqkxlKeDcDmRAlBWXoD/zhcSySTRVTmKAlHaCUQANOxxmy3Haslr18P78Ubt1TZkhb3cRrshnNQ8Ew0WSIijOhD+SfQ/4wHPxZebAXuBypc0t1wQuMwFblxpIcWDVaKDjXRXdX/wUlwbW8pFBsv/vI5jCRvDcew9a1GFHKF53jga4HZis8VkYdhKFY4swxmTBeKeKxfyhG4UHWbHJXUzzdf4He2C703h0YXhONSHF6qLz+eh4miKsojMQOedG+uq3jZP3vhoc95CNiBX0LaBQ6ffaAyjcOzYW2Yhp42sqHQmvd8ModZ0CR6kAj5GexSGFxoMhQWUfAL5SOMBpOPjQs5JwR3EjrD3fBbDg3Jhf0e3nkZD5KO7DnEzmHgxPMBiZtcFgY8erCbXosd6h3ix7yAAbjdD/hzdnWFgb8+7BVlol7MgOT1hyOltHBIFmpuxFMTgBe9XVLd7B3ay+tTCggt2uvRPWN8XxVM/9XYwkSdM7jzQjzG6Q/Iq3D0G6HVTHmBHYp+19pqGJk5csw7o0ag2UNqpeDAUMhTnd6hR3LYU4uT7BlvoqNo03OCCL45LvRkbSPXjihoBlgqE2f112u5AEPHQo+1KRLE6nqEhWZpGCwXVy6uH4AfyDGfPCiQUl5Vd/yi9F/DAslL3Bu2V0fHtBRSlAf+aQGtzhOHGyc2B5TqnTwcbTMju9s9n83sKLZ3fW+r657jK+m/ISViPF9EnQCDUqZ9caNxfNVzpOKlZ2tLOeVhrcBKsWW3m4WnFei2qb9p7IBrti+wNREtbchhVbsEKpdQQ2+qwg54btlUI4Gnw2Hvi5TebjGBpFfeJAr3ctk1ksbKEfnxcm2zB4u7pumDk8SlG532wNUuvMqQc4fTU+DW3XD/jar/buPJATKvvZQ6c6f8aIP0/sbGll4eBC2pprV0SVpgvfYxQpuBEZpppXBUaoYcPpM9NiqWSwp2WVcPpUMO1uyFFAtCAtzy11lf/EX/J3nwd2nPBWZuu2L9hb6pFtC7tQhUKE1FaR/tVmluRZKHOQcMAo8SMHvRz89hh6l6Kmta3HHt2ekzZtUpt6GhSGsNxdCdtIp8VSt3ec/ulV6/EWBOQQAycKgdPRLa19j6yeuvH3C0HUFxASxxp/wWBDDtbuOELH1+rf/4JZLDEXNNX0c9v7JUp4g6oIu351uWo9nFk4X7N6TWMp9RGCLlSWQNKDkhL6Wi9dKFHcXzbNUYVlOXivjdbCfCQ+OXajHwpPSFCvr82mReIfnBJ4K5ij6u9EIe9ajTngAGBoLvOclt8I5MmkfaQfEE9xFDAs0fhDwdRYAt28Mtv/BFReLUMfdMy50QHq5TaYsDZOFdnw7ZbbztGzv6nQfASbZooFxYz5wGvTPCT57BV6mgpsaiCDhWdclp0b/o7fxaBTxioQ/c0iK7wikyiEHtDxLD9OmvQzTtvJ9xAu/7UFwOxnITsQbX6HBe4qOuUgJMBr0IroSpG02FtfUi/2pVhRxobxPvYtpzH0kr+2mnJDVnqfPdasrDyRjmZxFQHboYXI0KkBgwepfBHlHgfP2ELNdsnAFkH1m2lW+xpTCLTTZRCtU8BpEytjVJOT1mvQEGezpoaNDklIGYaPdnuzOYnVQh5qLgKGLZ0bqxj3uidS5BKaC0WO/H6pGM0CWP1YD7KBnpcvr4q1w5BAzcDW27WZMi+s45X773H587l2Zz5P0yhmkQH1fCT8Da9k6Ozt+9/h2j1kdz6vJYC+MALEb+42HCPCXJRhsFtiK50+lHHYdfnHECchpL0vtwyIoFCx/Z9psHFrhq6DhAUFUG/H4ehy1TU+cWBPSIYapMqz/QI3jNj65ErmfM4KoYO4Z9U10hR8/DXVyuQb3/aIiSRrVhq/CHTZwztUjQBQaHLyX+IJYVeMchLsyRuIa2ap3xKMo7lBy/k+rDfEPyXBmmHvEwKoN2rq/S4Sh6ZMu4g9gxC21KH1u+ElyMC0I/T8chd7vM2kPL+MBsT6qrDZB6UUXma3YZAkMngPtmUsdAj/lCAqPirAtJyTYkgkf3iSJVmNaaePrJZ5unCF+YEnyNC1aw0DXQDzhOXP1ky6oAv2DBNc3L0z2IfRfpHo45ndkSw+eG+mFg010ncUDf76Vo8x5IXCBv/GKAxqxmSJwG8HtVW0hnaS6EPh2tPg0BhIM2i1ICX9EzcoUMGQKtcnDkvRoY95+fdSYFfkB/m3mVStVoNtlK1MTgV+sFSyimbwlLS8k5i/k6TYAGtArxzsJGUB+iqZPKv/UPFwMunVLbWxOaeMMmO2ndgXCLLdJaGv4qlGWYfiBo89wcRaMpY/VeXdhCl8xfJvZzKZum9ETOFigka5UQJtCnwmZ6fjHjgjKDA7dLBAoKnxsXda+2ra8afaShQ48lIeSXcqdF0M9LDEFcICBKR2WxWoMU1qlBJ+nPUqjt6NBE/tBLBP7Azooxw3iCU9yeYIrm8kvJEszMr21YeIDLlNMkB+tGfuDcnsnw+flfaHuvLYCr2kpH8o0TtomDFb8um676hi3G+rBt/GrwixfR36YeWfH7w+FwpynhGq97gPmrgKEWkiggSLVGaOv6D09koBbwDttJ+y3jHaOI+O0GAxVRTmrbKaW1Z6iAt2RRYYvW9SnxycV8LKmEauxS9PpgxkzXE13mtdy24Zbd/Tp+alSsRpO7xILFojprLrN0Tb56ioODmJL0SUQKEJTOt9aTcz4KLoiGRO0v7Qy3VgINSjYjsk9M6i25DPlYfvYbEogIsdBuVEfL9nNP5n9DXB44FSejcQSGRgiwImdC1+e3o/WW43GbGdMdQ7lLQGWAvWo5xd4cYL6vJPDYfNsDr0vA830zRklMKUl1u6jdBgCyUfx++6pujHHsRstUHcx0N5KOqvVokcBrz16yYh4e1ej3KV8UMDzWcbwicr0yp43ra0ibdUS9Uvx6pFZjtHEomEce7tWyeIOBMIMP85N09W+SDWwrZlUmAeMIkWU4DJgxlLqpBdVyljDqftfGIQ/TpE2Uzz+q4cbJIEjI3g4uEG9cn2I+KgkHpIl04R2jIK8qeEJuQb2U7sfWMmycDxmcMjmilaC5090+3a92wnpkjxGko7lFVuK6Nz0m3JEQOSwPIcN2ONCJplDxZcm/GDGHgGAGUnSAxrglk7mTmnpW+yzJHbKif+4oDgqfvvtMwnd2XkQTfrL2eqRD1+6kb+xCCas2Uv6jJRmFVHEEneHkdkpGqwYAnt5XDgxaazpae9e9r2Z86TABVOton1O08rIvVRNlmu25r71Mk9dusbyLnGj6Om2and3A2Bo0u7KddqHEfIL8M+v//3UN7p4R5y7iiCQFyXHch/zmzemX5NkD+9Io6a2PZOuDQWlryOgxBTA4iXf5G8T0W7pUz+qJpekrUH6msMxTolvhQpigTsT+pLascEzs29Ly5vR4jeQp0aaLUjBWGtSwYhrxFDxuQSIKjVfpQzbbu0waR0RjPdcouWsUpk+veuFyqj+YWT21yqUIoxEjX4yaa5JIMJRssLnf/Cobh9Ouem/qgkKyXZhoTX/UzY5vpqqTgnk4Ck3X1REtxunmXZB+ahpiPLHxUoQI8VcSK2ytSoaxLElVPNsF4UlSandIjFiuybItujPbbThqMmk+4qL1uQdvc0feW8CVtgcc506u5rULEGLnCILpsc3lPqq8UUTRQIoyaEE5PucbBxFvgfW3pKLdyxP+xA1z4Vlr/vTK++qkTCmNstW335Lw2y155OOdlRGaNavt1Vw9afBaaSE0IIJmelcPrGURAI1tlFfyYSGzkzoaukmcINu6A514n4lQ95rghtG4eDpA/EtUE+xDnUsWeoPpE735aZpLrMpGSIaeyTUIVfRQG0HwDVUjD1nQ8LOl/sPZAmfXi2QI4lUkrE9vjxu4u29lVg03gIiB4V7cl7WNE8hKfQjprq13SnAgrN0/vx/FqenoIWeqYXByR4zsoYzRbzrBF4LZRMDBGA17iSKvpffLM9+EnL4C3cjZb26DDmuC8V5dqOKNPleq4z1ibC9aRYBMwQCayF/w4Y8oeDGJ1SKkmyE803uKqEm7Y6Uo90Yb15i0xWxZAdFGmZd4Ocokm6gZJc1/HEgsBTUu3BhYa8ck5IcikwLDSHYS/M/LHGOc0KY2IMoEkzyuPCcWP4q5iS8Bl0iLdp8FZYA4NqaUJSLYfHK0/KjkTvLUR+pkMdRDqLnzRdHYokdpy2FgUbmh6DeB8tenohxFfsJR8YMCYXOLtQGszJ2HcNvS/Y7UptIsUgEXUe7Az5ijRh//4e5e4AKzVYTafei5dsrx6YeFR0Fgz+AQAO8aQpt6eaDluh6MCbDFQlLcylRdUgDa86SNaspFWSZCozWZn5CmHGLEmFc4tMUzsXQaY3SiST4FCMWPBCi4cZ+YVdH6sbSRyd4QIDIBKqzWxr1ilQeOj6XaIjpQdQgxK7jWYOFpnVlTHyP1lD2Yr5WR0F+TGOIzbdKkSB+xKRSQyWVZWD8mdZ3FFnUeHtA2iNG+j4vv/xjf3wkEcDZAYMqEqAhrrmE721qmPHG6Fk4OuX/KYQM80qiuWzTlGwHx2g0+wKw1tDB5Nb+An35u4evsjiQTFKdoUxCmlbzQDBOFtg42z2kyoS0UQQHndYwri3lcoOZFgsNFBo/6hBeSZK5KVxkJ7AAcPMJqjo10BgP3SISx4yvYmGpfAuj59vRU3Bk4tJ+MFCforZK1PJBDIdAEUDzrC3v8UzTrtrw427DIc3L1W0eXvxAO4XEPu94Z1NFWKZxpWvgSZPBIIcCOXY4L5qieLWaa+jUx3fXAJiOGa6fqsj0GrvMSSbvbYfdMXCSxYIFvCwmyavoEW6RSmIHDEtI2pXe6YP251gdE9wQ+JyPKiO9yrO3x59VK3jmIscc0kQZl59qidMq8zIVSTAdCC+QsJXPW4OoosxUXLXPng2xCeLmOVGbB/fbAOSSFD5HZYPsPTd6vgf3kRlPeKYhJYlvgpOEZvR+vlPHdm+SR53q4FixQMQl26t1t0Q/54vYkrza6AYknb8+2Q6eyKQXNttQL0gbdetw+qImXlvUUtLwSFtXlrVcVI+CxjGhxz3NiSf3S4kSpgD92EGvmowDIgJ5yUL14SIcwcRCxL14Y2MpaTk1MtvA0vcmyR8VCjV4ZmXnOUTi1axgmHQv/7RHUvB/tzKYT5PvDQnSI55iqE0iwJ4LiARNwbWbLsiCDD67UkADcNIOS+53yCixjExhoomdp8VIUFh6YkYoV9kShPyLhaaQ+IDH7rVyijKM/sTXUiQqxqNE56ClpKtVtVbYBg96WO/REjmxVV++ISR6bRxZgJV5Ch7/cMTxeB91h9vfxcT0+tnUcjFgmghcp8xNg5UtCNfR0ETs+Y/GjtNpmr5mTiDCca+HTO8p1ObHjtjAbQajR6QjdTs6DdmgKF6bh+HYKOTzSNaQd4a6zMLwR7Dn31aBjohCmWOIuDQrU97GnQpuMnDv9N/CVjxbVQOvHrqBv4/6TaLpFialgMw4txuaF5qsxNf+QF6wNhJsgADerWnzjdMOSnix5hXAGgJBsCKOYlB+kaT+friXiAtFcndpMgB8YfWm4/l8VB3Yn2yFB8LmQ6PFqY77r/i83anN1QSl+VCLejadGWb1k8waTVHgAJ49NADooZvaaU4Hv17HYytuyCQJ0aRF6Z0hlanno6of9BAfRYvJWqFVE0Uc/LkzWhXlGui0i2oAAAAAA"});