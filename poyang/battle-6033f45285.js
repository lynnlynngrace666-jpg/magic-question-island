/*!
The MIT License

Copyright © 2010-2023 three.js authors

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
(()=>{var Pc=0,ba=1,Lc=2;var ic=1,Ic=2,tn=3,qe=0,me=1,Fe=2;var gn=0,ei=1,Ea=2,Aa=3,Ta=4,Uc=5,wn=100,Dc=101,Nc=102,wa=103,Ra=104,Oc=200,Fc=201,Bc=202,zc=203,Tr=204,wr=205,Vc=206,kc=207,Hc=208,Gc=209,Wc=210,Xc=211,qc=212,Yc=213,Zc=214,Jc=0,$c=1,Kc=2,os=3,Qc=4,jc=5,tl=6,el=7,ua=0,nl=1,il=2,_n=0,sl=1,rl=2,al=3,ol=4,cl=5,ll=6;var sc=300,si=301,ri=302,Rr=303,Cr=304,Vs=306,Pr=1e3,Be=1001,Lr=1002,ye=1003,Ca=1004;var Ys=1005;var Ie=1006,hl=1007;var Si=1008;var xn=1009,ul=1010,dl=1011,da=1012,rc=1013,fn=1014,pn=1015,bi=1016,ac=1017,oc=1018,Cn=1020,fl=1021,ze=1023,pl=1024,ml=1025,Pn=1026,ai=1027,gl=1028,cc=1029,_l=1030,lc=1031,hc=1033,Zs=33776,Js=33777,$s=33778,Ks=33779,Pa=35840,La=35841,Ia=35842,Ua=35843,uc=36196,Da=37492,Na=37496,Oa=37808,Fa=37809,Ba=37810,za=37811,Va=37812,ka=37813,Ha=37814,Ga=37815,Wa=37816,Xa=37817,qa=37818,Ya=37819,Za=37820,Ja=37821,Qs=36492,$a=36494,Ka=36495,xl=36283,Qa=36284,ja=36285,to=36286;var cs=2300,ls=2301,js=2302,eo=2400,no=2401,io=2402;var dc=3e3,Ln=3001,vl=3200,yl=3201,fc=0,Ml=1,Ue="",ue="srgb",sn="srgb-linear",fa="display-p3",ks="display-p3-linear",hs="linear",Zt="srgb",us="rec709",ds="p3";var Nn=7680;var so=519,Sl=512,bl=513,El=514,pc=515,Al=516,Tl=517,wl=518,Rl=519,ro=35044,mc=35048;var ao="300 es",Ir=1035,nn=2e3,fs=2001,vn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tr=Math.PI/180,Ur=180/Math.PI;function Li(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fe[i&255]+fe[i>>8&255]+fe[i>>16&255]+fe[i>>24&255]+"-"+fe[t&255]+fe[t>>8&255]+"-"+fe[t>>16&15|64]+fe[t>>24&255]+"-"+fe[e&63|128]+fe[e>>8&255]+"-"+fe[e>>16&255]+fe[e>>24&255]+fe[n&255]+fe[n>>8&255]+fe[n>>16&255]+fe[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function Cl(i,t){return(i%t+t)%t}function er(i,t,e){return(1-e)*i+e*t}function oo(i){return(i&i-1)===0&&i!==0}function Dr(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function fi(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ee(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Vt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Bt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],f=n[2],m=n[5],_=n[8],x=s[0],p=s[3],u=s[6],S=s[1],g=s[4],A=s[7],C=s[2],T=s[5],w=s[8];return r[0]=o*x+a*S+c*C,r[3]=o*p+a*g+c*T,r[6]=o*u+a*A+c*w,r[1]=l*x+h*S+d*C,r[4]=l*p+h*g+d*T,r[7]=l*u+h*A+d*w,r[2]=f*x+m*S+_*C,r[5]=f*p+m*g+_*T,r[8]=f*u+m*A+_*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*r*h+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,f=a*c-h*r,m=l*r-o*c,_=e*d+n*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/_;return t[0]=d*x,t[1]=(s*l-h*n)*x,t[2]=(a*n-s*o)*x,t[3]=f*x,t[4]=(h*e-s*c)*x,t[5]=(s*r-a*e)*x,t[6]=m*x,t[7]=(n*c-l*e)*x,t[8]=(o*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(nr.makeScale(t,e)),this}rotate(t){return this.premultiply(nr.makeRotation(-t)),this}translate(t,e){return this.premultiply(nr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},nr=new Bt;function gc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function ps(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Pl(){let i=ps("canvas");return i.style.display="block",i}var co={};function yi(i){i in co||(co[i]=!0,console.warn(i))}var lo=new Bt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ho=new Bt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Di={[sn]:{transfer:hs,primaries:us,toReference:i=>i,fromReference:i=>i},[ue]:{transfer:Zt,primaries:us,toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[ks]:{transfer:hs,primaries:ds,toReference:i=>i.applyMatrix3(ho),fromReference:i=>i.applyMatrix3(lo)},[fa]:{transfer:Zt,primaries:ds,toReference:i=>i.convertSRGBToLinear().applyMatrix3(ho),fromReference:i=>i.applyMatrix3(lo).convertLinearToSRGB()}},Ll=new Set([sn,ks]),Wt={enabled:!0,_workingColorSpace:sn,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!Ll.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;let n=Di[t].toReference,s=Di[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Di[i].primaries},getTransfer:function(i){return i===Ue?hs:Di[i].transfer}};function ni(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ir(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var On,ms=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{On===void 0&&(On=ps("canvas")),On.width=t.width,On.height=t.height;let n=On.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=On}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ps("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=ni(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(ni(e[n]/255)*255):e[n]=ni(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Il=0,gs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Il++}),this.uuid=Li(),this.data=t,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(sr(s[o].image)):r.push(sr(s[o]))}else r=sr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function sr(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?ms.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Ul=0,Ve=class i extends vn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Be,s=Be,r=Ie,o=Si,a=ze,c=xn,l=i.DEFAULT_ANISOTROPY,h=Ue){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ul++}),this.uuid=Li(),this.name="",this.source=new gs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Bt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof h=="string"?this.colorSpace=h:(yi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=h===Ln?ue:Ue),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pr:t.x=t.x-Math.floor(t.x);break;case Be:t.x=t.x<0?0:1;break;case Lr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pr:t.y=t.y-Math.floor(t.y);break;case Be:t.y=t.y<0?0:1;break;case Lr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return yi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===ue?Ln:dc}set encoding(t){yi("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=t===Ln?ue:Ue}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=sc;Ve.DEFAULT_ANISOTROPY=1;var he=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],h=c[4],d=c[8],f=c[1],m=c[5],_=c[9],x=c[2],p=c[6],u=c[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(_-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(_+p)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let g=(l+1)/2,A=(m+1)/2,C=(u+1)/2,T=(h+f)/4,w=(d+x)/4,z=(_+p)/4;return g>A&&g>C?g<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(g),s=T/n,r=w/n):A>C?A<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),n=T/s,r=z/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=w/r,s=z/r),this.set(n,s,r,e),this}let S=Math.sqrt((p-_)*(p-_)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(S)<.001&&(S=1),this.x=(p-_)/S,this.y=(d-x)/S,this.z=(f-h)/S,this.w=Math.acos((l+m+u-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Nr=class extends vn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:1};n.encoding!==void 0&&(yi("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===Ln?ue:Ue),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ie,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new Ve(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(t,e,n=1){(this.width!==t||this.height!==e||this.depth!==n)&&(this.width=t,this.height=e,this.depth=n,this.texture.image.width=t,this.texture.image.height=e,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.texture=t.texture.clone(),this.texture.isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new gs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ke=class extends Nr{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},_s=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Be,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Or=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=ye,this.minFilter=ye,this.wrapR=Be,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ye=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],h=n[s+2],d=n[s+3],f=r[o+0],m=r[o+1],_=r[o+2],x=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=x;return}if(d!==x||c!==f||l!==m||h!==_){let p=1-a,u=c*f+l*m+h*_+d*x,S=u>=0?1:-1,g=1-u*u;if(g>Number.EPSILON){let C=Math.sqrt(g),T=Math.atan2(C,u*S);p=Math.sin(p*T)/C,a=Math.sin(a*T)/C}let A=a*S;if(c=c*p+f*A,l=l*p+m*A,h=h*p+_*A,d=d*p+x*A,p===1-a){let C=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=C,l*=C,h*=C,d*=C}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],h=n[s+3],d=r[o],f=r[o+1],m=r[o+2],_=r[o+3];return t[e]=a*_+h*d+c*m-l*f,t[e+1]=c*_+h*f+l*d-a*m,t[e+2]=l*_+h*m+a*f-c*d,t[e+3]=h*_-a*d-c*f-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(s/2),d=a(r/2),f=c(n/2),m=c(s/2),_=c(r/2);switch(o){case"XYZ":this._x=f*h*d+l*m*_,this._y=l*m*d-f*h*_,this._z=l*h*_+f*m*d,this._w=l*h*d-f*m*_;break;case"YXZ":this._x=f*h*d+l*m*_,this._y=l*m*d-f*h*_,this._z=l*h*_-f*m*d,this._w=l*h*d+f*m*_;break;case"ZXY":this._x=f*h*d-l*m*_,this._y=l*m*d+f*h*_,this._z=l*h*_+f*m*d,this._w=l*h*d-f*m*_;break;case"ZYX":this._x=f*h*d-l*m*_,this._y=l*m*d+f*h*_,this._z=l*h*_-f*m*d,this._w=l*h*d+f*m*_;break;case"YZX":this._x=f*h*d+l*m*_,this._y=l*m*d+f*h*_,this._z=l*h*_-f*m*d,this._w=l*h*d-f*m*_;break;case"XZY":this._x=f*h*d-l*m*_,this._y=l*m*d-f*h*_,this._z=l*h*_+f*m*d,this._w=l*h*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],f=n+a+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(h-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>d){let m=2*Math.sqrt(1+n-a-d);this._w=(h-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>d){let m=2*Math.sqrt(1+a-n-d);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+h)/m}else{let m=2*Math.sqrt(1+d-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+h)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-n*l,this._z=r*h+o*l+n*c-s*a,this._w=o*h-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,f=Math.sin(e*h)/l;return this._w=o*d+this._w*f,this._x=n*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=Math.random(),e=Math.sqrt(1-t),n=Math.sqrt(t),s=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(e*Math.cos(s),n*Math.sin(r),n*Math.cos(r),e*Math.sin(s))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),h=2*(a*e-r*s),d=2*(r*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return rr.copy(this).projectOnVector(t),this.sub(rr)}reflect(t){return this.sub(rr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=(Math.random()-.5)*2,e=Math.random()*Math.PI*2,n=Math.sqrt(1-t**2);return this.x=n*Math.cos(e),this.y=n*Math.sin(e),this.z=t,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rr=new L,uo=new Ye,rn=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(De.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(De.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=De.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,De):De.fromBufferAttribute(r,o),De.applyMatrix4(t.matrixWorld),this.expandByPoint(De);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ni.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ni.copy(n.boundingBox)),Ni.applyMatrix4(t.matrixWorld),this.union(Ni)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,De),De.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(pi),Oi.subVectors(this.max,pi),Fn.subVectors(t.a,pi),Bn.subVectors(t.b,pi),zn.subVectors(t.c,pi),cn.subVectors(Bn,Fn),ln.subVectors(zn,Bn),Sn.subVectors(Fn,zn);let e=[0,-cn.z,cn.y,0,-ln.z,ln.y,0,-Sn.z,Sn.y,cn.z,0,-cn.x,ln.z,0,-ln.x,Sn.z,0,-Sn.x,-cn.y,cn.x,0,-ln.y,ln.x,0,-Sn.y,Sn.x,0];return!ar(e,Fn,Bn,zn,Oi)||(e=[1,0,0,0,1,0,0,0,1],!ar(e,Fn,Bn,zn,Oi))?!1:(Fi.crossVectors(cn,ln),e=[Fi.x,Fi.y,Fi.z],ar(e,Fn,Bn,zn,Oi))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,De).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(De).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Je[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Je[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Je[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Je[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Je[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Je[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Je[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Je[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Je),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Je=[new L,new L,new L,new L,new L,new L,new L,new L],De=new L,Ni=new rn,Fn=new L,Bn=new L,zn=new L,cn=new L,ln=new L,Sn=new L,pi=new L,Oi=new L,Fi=new L,bn=new L;function ar(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){bn.fromArray(i,r);let a=s.x*Math.abs(bn.x)+s.y*Math.abs(bn.y)+s.z*Math.abs(bn.z),c=t.dot(bn),l=e.dot(bn),h=n.dot(bn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var Dl=new rn,mi=new L,or=new L,an=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dl.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;mi.subVectors(t,this.center);let e=mi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(mi,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(or.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(mi.copy(t.center).add(or)),this.expandByPoint(mi.copy(t.center).sub(or))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},$e=new L,cr=new L,Bi=new L,hn=new L,lr=new L,zi=new L,hr=new L,Ei=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,$e)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=$e.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):($e.copy(this.origin).addScaledVector(this.direction,e),$e.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){cr.copy(t).add(e).multiplyScalar(.5),Bi.copy(e).sub(t).normalize(),hn.copy(this.origin).sub(cr);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Bi),a=hn.dot(this.direction),c=-hn.dot(Bi),l=hn.lengthSq(),h=Math.abs(1-o*o),d,f,m,_;if(h>0)if(d=o*c-a,f=o*a-c,_=r*h,d>=0)if(f>=-_)if(f<=_){let x=1/h;d*=x,f*=x,m=d*(d+o*f+2*a)+f*(o*d+f+2*c)+l}else f=r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+l;else f=-r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+l;else f<=-_?(d=Math.max(0,-(-o*r+a)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l):f<=_?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+l):(d=Math.max(0,-(o*r+a)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+l);else f=o>0?-r:r,d=Math.max(0,-(o*f+a)),m=-d*d+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(cr).addScaledVector(Bi,f),m}intersectSphere(t,e){$e.subVectors(t.center,this.origin);let n=$e.dot(this.direction),s=$e.dot($e)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return l>=0?(n=(t.min.x-f.x)*l,s=(t.max.x-f.x)*l):(n=(t.max.x-f.x)*l,s=(t.min.x-f.x)*l),h>=0?(r=(t.min.y-f.y)*h,o=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,o=(t.min.y-f.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(a=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,$e)!==null}intersectTriangle(t,e,n,s,r){lr.subVectors(e,t),zi.subVectors(n,t),hr.crossVectors(lr,zi);let o=this.direction.dot(hr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hn.subVectors(this.origin,t);let c=a*this.direction.dot(zi.crossVectors(hn,zi));if(c<0)return null;let l=a*this.direction.dot(lr.cross(hn));if(l<0||c+l>o)return null;let h=-a*hn.dot(hr);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Jt=class i{constructor(t,e,n,s,r,o,a,c,l,h,d,f,m,_,x,p){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,h,d,f,m,_,x,p)}set(t,e,n,s,r,o,a,c,l,h,d,f,m,_,x,p){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=h,u[10]=d,u[14]=f,u[3]=m,u[7]=_,u[11]=x,u[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Vn.setFromMatrixColumn(t,0).length(),r=1/Vn.setFromMatrixColumn(t,1).length(),o=1/Vn.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=o*h,m=o*d,_=a*h,x=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=m+_*l,e[5]=f-x*l,e[9]=-a*c,e[2]=x-f*l,e[6]=_+m*l,e[10]=o*c}else if(t.order==="YXZ"){let f=c*h,m=c*d,_=l*h,x=l*d;e[0]=f+x*a,e[4]=_*a-m,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=m*a-_,e[6]=x+f*a,e[10]=o*c}else if(t.order==="ZXY"){let f=c*h,m=c*d,_=l*h,x=l*d;e[0]=f-x*a,e[4]=-o*d,e[8]=_+m*a,e[1]=m+_*a,e[5]=o*h,e[9]=x-f*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let f=o*h,m=o*d,_=a*h,x=a*d;e[0]=c*h,e[4]=_*l-m,e[8]=f*l+x,e[1]=c*d,e[5]=x*l+f,e[9]=m*l-_,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let f=o*c,m=o*l,_=a*c,x=a*l;e[0]=c*h,e[4]=x-f*d,e[8]=_*d+m,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=m*d+_,e[10]=f-x*d}else if(t.order==="XZY"){let f=o*c,m=o*l,_=a*c,x=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=f*d+x,e[5]=o*h,e[9]=m*d-_,e[2]=_*d-m,e[6]=a*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Nl,t,Ol)}lookAt(t,e,n){let s=this.elements;return Re.subVectors(t,e),Re.lengthSq()===0&&(Re.z=1),Re.normalize(),un.crossVectors(n,Re),un.lengthSq()===0&&(Math.abs(n.z)===1?Re.x+=1e-4:Re.z+=1e-4,Re.normalize(),un.crossVectors(n,Re)),un.normalize(),Vi.crossVectors(Re,un),s[0]=un.x,s[4]=Vi.x,s[8]=Re.x,s[1]=un.y,s[5]=Vi.y,s[9]=Re.y,s[2]=un.z,s[6]=Vi.z,s[10]=Re.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],f=n[9],m=n[13],_=n[2],x=n[6],p=n[10],u=n[14],S=n[3],g=n[7],A=n[11],C=n[15],T=s[0],w=s[4],z=s[8],y=s[12],E=s[1],B=s[5],H=s[9],tt=s[13],P=s[2],U=s[6],G=s[10],q=s[14],X=s[3],W=s[7],$=s[11],j=s[15];return r[0]=o*T+a*E+c*P+l*X,r[4]=o*w+a*B+c*U+l*W,r[8]=o*z+a*H+c*G+l*$,r[12]=o*y+a*tt+c*q+l*j,r[1]=h*T+d*E+f*P+m*X,r[5]=h*w+d*B+f*U+m*W,r[9]=h*z+d*H+f*G+m*$,r[13]=h*y+d*tt+f*q+m*j,r[2]=_*T+x*E+p*P+u*X,r[6]=_*w+x*B+p*U+u*W,r[10]=_*z+x*H+p*G+u*$,r[14]=_*y+x*tt+p*q+u*j,r[3]=S*T+g*E+A*P+C*X,r[7]=S*w+g*B+A*U+C*W,r[11]=S*z+g*H+A*G+C*$,r[15]=S*y+g*tt+A*q+C*j,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],f=t[10],m=t[14],_=t[3],x=t[7],p=t[11],u=t[15];return _*(+r*c*d-s*l*d-r*a*f+n*l*f+s*a*m-n*c*m)+x*(+e*c*m-e*l*f+r*o*f-s*o*m+s*l*h-r*c*h)+p*(+e*l*d-e*a*m-r*o*d+n*o*m+r*a*h-n*l*h)+u*(-s*a*h-e*c*d+e*a*f+s*o*d-n*o*f+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],f=t[10],m=t[11],_=t[12],x=t[13],p=t[14],u=t[15],S=d*p*l-x*f*l+x*c*m-a*p*m-d*c*u+a*f*u,g=_*f*l-h*p*l-_*c*m+o*p*m+h*c*u-o*f*u,A=h*x*l-_*d*l+_*a*m-o*x*m-h*a*u+o*d*u,C=_*d*c-h*x*c-_*a*f+o*x*f+h*a*p-o*d*p,T=e*S+n*g+s*A+r*C;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/T;return t[0]=S*w,t[1]=(x*f*r-d*p*r-x*s*m+n*p*m+d*s*u-n*f*u)*w,t[2]=(a*p*r-x*c*r+x*s*l-n*p*l-a*s*u+n*c*u)*w,t[3]=(d*c*r-a*f*r-d*s*l+n*f*l+a*s*m-n*c*m)*w,t[4]=g*w,t[5]=(h*p*r-_*f*r+_*s*m-e*p*m-h*s*u+e*f*u)*w,t[6]=(_*c*r-o*p*r-_*s*l+e*p*l+o*s*u-e*c*u)*w,t[7]=(o*f*r-h*c*r+h*s*l-e*f*l-o*s*m+e*c*m)*w,t[8]=A*w,t[9]=(_*d*r-h*x*r-_*n*m+e*x*m+h*n*u-e*d*u)*w,t[10]=(o*x*r-_*a*r+_*n*l-e*x*l-o*n*u+e*a*u)*w,t[11]=(h*a*r-o*d*r-h*n*l+e*d*l+o*n*m-e*a*m)*w,t[12]=C*w,t[13]=(h*x*s-_*d*s+_*n*f-e*x*f-h*n*p+e*d*p)*w,t[14]=(_*a*s-o*x*s-_*n*c+e*x*c+o*n*p-e*a*p)*w,t[15]=(o*d*s-h*a*s+h*n*c-e*d*c-o*n*f+e*a*f)*w,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+n,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,f=r*l,m=r*h,_=r*d,x=o*h,p=o*d,u=a*d,S=c*l,g=c*h,A=c*d,C=n.x,T=n.y,w=n.z;return s[0]=(1-(x+u))*C,s[1]=(m+A)*C,s[2]=(_-g)*C,s[3]=0,s[4]=(m-A)*T,s[5]=(1-(f+u))*T,s[6]=(p+S)*T,s[7]=0,s[8]=(_+g)*w,s[9]=(p-S)*w,s[10]=(1-(f+x))*w,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Vn.set(s[0],s[1],s[2]).length(),o=Vn.set(s[4],s[5],s[6]).length(),a=Vn.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ne.copy(this);let l=1/r,h=1/o,d=1/a;return Ne.elements[0]*=l,Ne.elements[1]*=l,Ne.elements[2]*=l,Ne.elements[4]*=h,Ne.elements[5]*=h,Ne.elements[6]*=h,Ne.elements[8]*=d,Ne.elements[9]*=d,Ne.elements[10]*=d,e.setFromRotationMatrix(Ne),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=nn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),m,_;if(a===nn)m=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===fs)m=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=nn){let c=this.elements,l=1/(e-t),h=1/(n-s),d=1/(o-r),f=(e+t)*l,m=(n+s)*h,_,x;if(a===nn)_=(o+r)*d,x=-2*d;else if(a===fs)_=r*d,x=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=x,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Vn=new L,Ne=new Jt,Nl=new L(0,0,0),Ol=new L(1,1,1),un=new L,Vi=new L,Re=new L,fo=new Jt,po=new Ye,oi=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ae(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Ae(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return fo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return po.setFromEuler(this),this.setFromQuaternion(po,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};oi.DEFAULT_ORDER="XYZ";var xs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Fl=0,mo=new L,kn=new Ye,Ke=new Jt,ki=new L,gi=new L,Bl=new L,zl=new Ye,go=new L(1,0,0),_o=new L(0,1,0),xo=new L(0,0,1),Vl={type:"added"},kl={type:"removed"},se=class i extends vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Fl++}),this.uuid=Li(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new oi,n=new Ye,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Jt},normalMatrix:{value:new Bt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.multiply(kn),this}rotateOnWorldAxis(t,e){return kn.setFromAxisAngle(t,e),this.quaternion.premultiply(kn),this}rotateX(t){return this.rotateOnAxis(go,t)}rotateY(t){return this.rotateOnAxis(_o,t)}rotateZ(t){return this.rotateOnAxis(xo,t)}translateOnAxis(t,e){return mo.copy(t).applyQuaternion(this.quaternion),this.position.add(mo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(go,t)}translateY(t){return this.translateOnAxis(_o,t)}translateZ(t){return this.translateOnAxis(xo,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ke.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ki.copy(t):ki.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ke.lookAt(gi,ki,this.up):Ke.lookAt(ki,gi,this.up),this.quaternion.setFromRotationMatrix(Ke),s&&(Ke.extractRotation(s.matrixWorld),kn.setFromRotationMatrix(Ke),this.quaternion.premultiply(kn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Vl)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(kl)),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ke.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ke.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ke),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gi,t,Bl),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gi,zl,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++){let r=e[n];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++){let a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),f=o(t.skeletons),m=o(t.animations),_=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),f.length>0&&(n.skeletons=f),m.length>0&&(n.animations=m),_.length>0&&(n.nodes=_)}return n.object=s,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};se.DEFAULT_UP=new L(0,1,0);se.DEFAULT_MATRIX_AUTO_UPDATE=!0;se.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Oe=new L,Qe=new L,ur=new L,je=new L,Hn=new L,Gn=new L,vo=new L,dr=new L,fr=new L,pr=new L,Hi=!1,Qn=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Oe.subVectors(t,e),s.cross(Oe);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Oe.subVectors(s,e),Qe.subVectors(n,e),ur.subVectors(t,e);let o=Oe.dot(Oe),a=Oe.dot(Qe),c=Oe.dot(ur),l=Qe.dot(Qe),h=Qe.dot(ur),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(l*c-a*h)*f,_=(o*h-a*c)*f;return r.set(1-m-_,_,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,je)===null?!1:je.x>=0&&je.y>=0&&je.x+je.y<=1}static getUV(t,e,n,s,r,o,a,c){return Hi===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hi=!0),this.getInterpolation(t,e,n,s,r,o,a,c)}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,je)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,je.x),c.addScaledVector(o,je.y),c.addScaledVector(a,je.z),c)}static isFrontFacing(t,e,n,s){return Oe.subVectors(n,e),Qe.subVectors(t,e),Oe.cross(Qe).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Oe.subVectors(this.c,this.b),Qe.subVectors(this.a,this.b),Oe.cross(Qe).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getUV(t,e,n,s,r){return Hi===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Hi=!0),i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;Hn.subVectors(s,n),Gn.subVectors(r,n),dr.subVectors(t,n);let c=Hn.dot(dr),l=Gn.dot(dr);if(c<=0&&l<=0)return e.copy(n);fr.subVectors(t,s);let h=Hn.dot(fr),d=Gn.dot(fr);if(h>=0&&d<=h)return e.copy(s);let f=c*d-h*l;if(f<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(n).addScaledVector(Hn,o);pr.subVectors(t,r);let m=Hn.dot(pr),_=Gn.dot(pr);if(_>=0&&m<=_)return e.copy(r);let x=m*l-c*_;if(x<=0&&l>=0&&_<=0)return a=l/(l-_),e.copy(n).addScaledVector(Gn,a);let p=h*_-m*d;if(p<=0&&d-h>=0&&m-_>=0)return vo.subVectors(r,s),a=(d-h)/(d-h+(m-_)),e.copy(s).addScaledVector(vo,a);let u=1/(p+x+f);return o=x*u,a=f*u,e.copy(n).addScaledVector(Hn,o).addScaledVector(Gn,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},_c={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},dn={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function mr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ue){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=Cl(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=mr(o,r,t+1/3),this.g=mr(o,r,t),this.b=mr(o,r,t-1/3)}return Wt.toWorkingColorSpace(this,s),this}setStyle(t,e=ue){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ue){let n=_c[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ni(t.r),this.g=ni(t.g),this.b=ni(t.b),this}copyLinearToSRGB(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ue){return Wt.fromWorkingColorSpace(pe.copy(this),t),Math.round(Ae(pe.r*255,0,255))*65536+Math.round(Ae(pe.g*255,0,255))*256+Math.round(Ae(pe.b*255,0,255))}getHexString(t=ue){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(pe.copy(this),e);let n=pe.r,s=pe.g,r=pe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-n)/d+2;break;case r:c=(n-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(pe.copy(this),e),t.r=pe.r,t.g=pe.g,t.b=pe.b,t}getStyle(t=ue){Wt.fromWorkingColorSpace(pe.copy(this),t);let e=pe.r,n=pe.g,s=pe.b;return t!==ue?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(dn),this.setHSL(dn.h+t,dn.s+e,dn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(dn),t.getHSL(Gi);let n=er(dn.h,Gi.h,e),s=er(dn.s,Gi.s,e),r=er(dn.l,Gi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pe=new Nt;Nt.NAMES=_c;var Hl=0,on=class extends vn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hl++}),this.uuid=Li(),this.name="",this.type="Material",this.blending=ei,this.side=qe,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tr,this.blendDst=wr,this.blendEquation=wn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=so,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nn,this.stencilZFail=Nn,this.stencilZPass=Nn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ei&&(n.blending=this.blending),this.side!==qe&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tr&&(n.blendSrc=this.blendSrc),this.blendDst!==wr&&(n.blendDst=this.blendDst),this.blendEquation!==wn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==so&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Nn&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Nn&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Nn&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ci=class extends on{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var ie=new L,Wi=new Vt,Se=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=ro,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=pn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Wi.fromBufferAttribute(this,e),Wi.applyMatrix3(t),this.setXY(e,Wi.x,Wi.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.applyMatrix3(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.applyMatrix4(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.applyNormalMatrix(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ie.fromBufferAttribute(this,e),ie.transformDirection(t),this.setXYZ(e,ie.x,ie.y,ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=fi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),n=Ee(n,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ro&&(t.usage=this.usage),t}};var vs=class extends Se{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ys=class extends Se{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Se{constructor(t,e,n){super(new Float32Array(t),e,n)}};var Gl=0,Le=new Jt,gr=new se,Wn=new L,Ce=new rn,_i=new rn,le=new L,be=class i extends vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Gl++}),this.uuid=Li(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(gc(t)?ys:vs)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Bt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Le.makeRotationFromQuaternion(t),this.applyMatrix4(Le),this}rotateX(t){return Le.makeRotationX(t),this.applyMatrix4(Le),this}rotateY(t){return Le.makeRotationY(t),this.applyMatrix4(Le),this}rotateZ(t){return Le.makeRotationZ(t),this.applyMatrix4(Le),this}translate(t,e,n){return Le.makeTranslation(t,e,n),this.applyMatrix4(Le),this}scale(t,e,n){return Le.makeScale(t,e,n),this.applyMatrix4(Le),this}lookAt(t){return gr.lookAt(t),gr.updateMatrix(),this.applyMatrix4(gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wn).negate(),this.translate(Wn.x,Wn.y,Wn.z),this}setFromPoints(t){let e=[];for(let n=0,s=t.length;n<s;n++){let r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new $t(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ce.setFromBufferAttribute(r),this.morphTargetsRelative?(le.addVectors(this.boundingBox.min,Ce.min),this.boundingBox.expandByPoint(le),le.addVectors(this.boundingBox.max,Ce.max),this.boundingBox.expandByPoint(le)):(this.boundingBox.expandByPoint(Ce.min),this.boundingBox.expandByPoint(Ce.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new an);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ce.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];_i.setFromBufferAttribute(a),this.morphTargetsRelative?(le.addVectors(Ce.min,_i.min),Ce.expandByPoint(le),le.addVectors(Ce.max,_i.max),Ce.expandByPoint(le)):(Ce.expandByPoint(_i.min),Ce.expandByPoint(_i.max))}Ce.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)le.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(le));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)le.fromBufferAttribute(a,l),c&&(Wn.fromBufferAttribute(t,l),le.add(Wn)),s=Math.max(s,n.distanceToSquared(le))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.array,s=e.position.array,r=e.normal.array,o=e.uv.array,a=s.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*a),4));let c=this.getAttribute("tangent").array,l=[],h=[];for(let E=0;E<a;E++)l[E]=new L,h[E]=new L;let d=new L,f=new L,m=new L,_=new Vt,x=new Vt,p=new Vt,u=new L,S=new L;function g(E,B,H){d.fromArray(s,E*3),f.fromArray(s,B*3),m.fromArray(s,H*3),_.fromArray(o,E*2),x.fromArray(o,B*2),p.fromArray(o,H*2),f.sub(d),m.sub(d),x.sub(_),p.sub(_);let tt=1/(x.x*p.y-p.x*x.y);isFinite(tt)&&(u.copy(f).multiplyScalar(p.y).addScaledVector(m,-x.y).multiplyScalar(tt),S.copy(m).multiplyScalar(x.x).addScaledVector(f,-p.x).multiplyScalar(tt),l[E].add(u),l[B].add(u),l[H].add(u),h[E].add(S),h[B].add(S),h[H].add(S))}let A=this.groups;A.length===0&&(A=[{start:0,count:n.length}]);for(let E=0,B=A.length;E<B;++E){let H=A[E],tt=H.start,P=H.count;for(let U=tt,G=tt+P;U<G;U+=3)g(n[U+0],n[U+1],n[U+2])}let C=new L,T=new L,w=new L,z=new L;function y(E){w.fromArray(r,E*3),z.copy(w);let B=l[E];C.copy(B),C.sub(w.multiplyScalar(w.dot(B))).normalize(),T.crossVectors(z,B);let tt=T.dot(h[E])<0?-1:1;c[E*4]=C.x,c[E*4+1]=C.y,c[E*4+2]=C.z,c[E*4+3]=tt}for(let E=0,B=A.length;E<B;++E){let H=A[E],tt=H.start,P=H.count;for(let U=tt,G=tt+P;U<G;U+=3)y(n[U+0]),y(n[U+1]),y(n[U+2])}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,m=n.count;f<m;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,d=new L;if(t)for(let f=0,m=t.count;f<m;f+=3){let _=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,x),o.fromBufferAttribute(e,p),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(n,_),c.fromBufferAttribute(n,x),l.fromBufferAttribute(n,p),a.add(h),c.add(h),l.add(h),n.setXYZ(_,a.x,a.y,a.z),n.setXYZ(x,c.x,c.y,c.z),n.setXYZ(p,l.x,l.y,l.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)le.fromBufferAttribute(t,e),le.normalize(),t.setXYZ(e,le.x,le.y,le.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,f=new l.constructor(c.length*h),m=0,_=0;for(let x=0,p=c.length;x<p;x++){a.isInterleavedBufferAttribute?m=c[x]*a.data.stride+a.offset:m=c[x]*h;for(let u=0;u<h;u++)f[_++]=l[m++]}return new Se(f,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){let f=l[h],m=t(f,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,f=l.length;d<f;d++){let m=l[d];h.push(m.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],d=r[l];for(let f=0,m=d.length;f<m;f++)h.push(d[f].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yo=new Jt,En=new Ei,Xi=new an,Mo=new L,Xn=new L,qn=new L,Yn=new L,_r=new L,qi=new L,Yi=new Vt,Zi=new Vt,Ji=new Vt,So=new L,bo=new L,Eo=new L,$i=new L,Ki=new L,Te=class extends se{constructor(t=new be,e=new ci){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){qi.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=a[c],d=r[c];h!==0&&(_r.fromBufferAttribute(d,t),o?qi.addScaledVector(_r,h):qi.addScaledVector(_r.sub(e),h))}e.add(qi)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Xi.copy(n.boundingSphere),Xi.applyMatrix4(r),En.copy(t.ray).recast(t.near),!(Xi.containsPoint(En.origin)===!1&&(En.intersectSphere(Xi,Mo)===null||En.origin.distanceToSquared(Mo)>(t.far-t.near)**2))&&(yo.copy(r).invert(),En.copy(t.ray).applyMatrix4(yo),!(n.boundingBox!==null&&En.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,En)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let p=f[_],u=o[p.materialIndex],S=Math.max(p.start,m.start),g=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let A=S,C=g;A<C;A+=3){let T=a.getX(A),w=a.getX(A+1),z=a.getX(A+2);s=Qi(this,u,t,n,l,h,d,T,w,z),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(a.count,m.start+m.count);for(let p=_,u=x;p<u;p+=3){let S=a.getX(p),g=a.getX(p+1),A=a.getX(p+2);s=Qi(this,o,t,n,l,h,d,S,g,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let _=0,x=f.length;_<x;_++){let p=f[_],u=o[p.materialIndex],S=Math.max(p.start,m.start),g=Math.min(c.count,Math.min(p.start+p.count,m.start+m.count));for(let A=S,C=g;A<C;A+=3){let T=A,w=A+1,z=A+2;s=Qi(this,u,t,n,l,h,d,T,w,z),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),x=Math.min(c.count,m.start+m.count);for(let p=_,u=x;p<u;p+=3){let S=p,g=p+1,A=p+2;s=Qi(this,o,t,n,l,h,d,S,g,A),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function Wl(i,t,e,n,s,r,o,a){let c;if(t.side===me?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===qe,a),c===null)return null;Ki.copy(a),Ki.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(Ki);return l<e.near||l>e.far?null:{distance:l,point:Ki.clone(),object:i}}function Qi(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,Xn),i.getVertexPosition(c,qn),i.getVertexPosition(l,Yn);let h=Wl(i,t,e,n,Xn,qn,Yn,$i);if(h){s&&(Yi.fromBufferAttribute(s,a),Zi.fromBufferAttribute(s,c),Ji.fromBufferAttribute(s,l),h.uv=Qn.getInterpolation($i,Xn,qn,Yn,Yi,Zi,Ji,new Vt)),r&&(Yi.fromBufferAttribute(r,a),Zi.fromBufferAttribute(r,c),Ji.fromBufferAttribute(r,l),h.uv1=Qn.getInterpolation($i,Xn,qn,Yn,Yi,Zi,Ji,new Vt),h.uv2=h.uv1),o&&(So.fromBufferAttribute(o,a),bo.fromBufferAttribute(o,c),Eo.fromBufferAttribute(o,l),h.normal=Qn.getInterpolation($i,Xn,qn,Yn,So,bo,Eo,new L),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a,b:c,c:l,normal:new L,materialIndex:0};Qn.getNormal(Xn,qn,Yn,d.normal),h.face=d}return h}var In=class i extends be{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],h=[],d=[],f=0,m=0;_("z","y","x",-1,-1,n,e,t,o,r,0),_("z","y","x",1,-1,n,e,-t,o,r,1),_("x","z","y",1,1,t,n,e,s,o,2),_("x","z","y",1,-1,t,n,-e,s,o,3),_("x","y","z",1,-1,t,e,n,s,r,4),_("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(d,2));function _(x,p,u,S,g,A,C,T,w,z,y){let E=A/w,B=C/z,H=A/2,tt=C/2,P=T/2,U=w+1,G=z+1,q=0,X=0,W=new L;for(let $=0;$<G;$++){let j=$*B-tt;for(let ct=0;ct<U;ct++){let k=ct*E-H;W[x]=k*S,W[p]=j*g,W[u]=P,l.push(W.x,W.y,W.z),W[x]=0,W[p]=0,W[u]=T>0?1:-1,h.push(W.x,W.y,W.z),d.push(ct/w),d.push(1-$/z),q+=1}}for(let $=0;$<z;$++)for(let j=0;j<w;j++){let ct=f+j+U*$,k=f+j+U*($+1),Y=f+(j+1)+U*($+1),at=f+(j+1)+U*$;c.push(ct,k,at),c.push(k,Y,at),X+=6}a.addGroup(m,X,y),m+=X,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function li(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function ve(i){let t={};for(let e=0;e<i.length;e++){let n=li(i[e]);for(let s in n)t[s]=n[s]}return t}function Xl(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function xc(i){return i.getRenderTarget()===null?i.outputColorSpace:Wt.workingColorSpace}var ql={clone:li,merge:ve},Yl=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Zl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,He=class extends on{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yl,this.fragmentShader=Zl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=li(t.uniforms),this.uniformsGroups=Xl(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ms=class extends se{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=nn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Me=class extends Ms{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ur*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(tr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ur*2*Math.atan(Math.tan(tr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(tr*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Zn=-90,Jn=1,Fr=class extends se{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Me(Zn,Jn,t,e);s.layers=this.layers,this.add(s);let r=new Me(Zn,Jn,t,e);r.layers=this.layers,this.add(r);let o=new Me(Zn,Jn,t,e);o.layers=this.layers,this.add(o);let a=new Me(Zn,Jn,t,e);a.layers=this.layers,this.add(a);let c=new Me(Zn,Jn,t,e);c.layers=this.layers,this.add(c);let l=new Me(Zn,Jn,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===nn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===fs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(d,f,m),t.xr.enabled=_,n.texture.needsPMREMUpdate=!0}},Ss=class extends Ve{constructor(t,e,n,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:si,super(t,e,n,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Br=class extends ke{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];e.encoding!==void 0&&(yi("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),e.colorSpace=e.encoding===Ln?ue:Ue),this.texture=new Ss(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ie}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new In(5,5,5),r=new He({name:"CubemapFromEquirect",uniforms:li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:me,blending:gn});r.uniforms.tEquirect.value=e;let o=new Te(s,r),a=e.minFilter;return e.minFilter===Si&&(e.minFilter=Ie),new Fr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},xr=new L,Jl=new L,$l=new Bt,en=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=xr.subVectors(n,e).cross(Jl.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(xr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||$l.getNormalMatrix(t),s=this.coplanarPoint(xr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},An=new an,ji=new L,Ai=class{constructor(t=new en,e=new en,n=new en,s=new en,r=new en,o=new en){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=nn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],f=s[7],m=s[8],_=s[9],x=s[10],p=s[11],u=s[12],S=s[13],g=s[14],A=s[15];if(n[0].setComponents(c-r,f-l,p-m,A-u).normalize(),n[1].setComponents(c+r,f+l,p+m,A+u).normalize(),n[2].setComponents(c+o,f+h,p+_,A+S).normalize(),n[3].setComponents(c-o,f-h,p-_,A-S).normalize(),n[4].setComponents(c-a,f-d,p-x,A-g).normalize(),e===nn)n[5].setComponents(c+a,f+d,p+x,A+g).normalize();else if(e===fs)n[5].setComponents(a,d,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),An.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),An.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(An)}intersectsSprite(t){return An.center.set(0,0,0),An.radius=.7071067811865476,An.applyMatrix4(t.matrixWorld),this.intersectsSphere(An)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ji.x=s.normal.x>0?t.max.x:t.min.x,ji.y=s.normal.y>0?t.max.y:t.min.y,ji.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ji)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function vc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Kl(i,t){let e=t.isWebGL2,n=new WeakMap;function s(l,h){let d=l.array,f=l.usage,m=d.byteLength,_=i.createBuffer();i.bindBuffer(h,_),i.bufferData(h,d,f),l.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(d instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(e)x=i.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:l.version,size:m}}function r(l,h,d){let f=h.array,m=h._updateRange,_=h.updateRanges;if(i.bindBuffer(d,l),m.count===-1&&_.length===0&&i.bufferSubData(d,0,f),_.length!==0){for(let x=0,p=_.length;x<p;x++){let u=_[x];e?i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f,u.start,u.count):i.bufferSubData(d,u.start*f.BYTES_PER_ELEMENT,f.subarray(u.start,u.start+u.count))}h.clearUpdateRanges()}m.count!==-1&&(e?i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):i.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),h.onUploadCallback()}function o(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=n.get(l);h&&(i.deleteBuffer(h.buffer),n.delete(l))}function c(l,h){if(l.isGLBufferAttribute){let f=n.get(l);(!f||f.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let d=n.get(l);if(d===void 0)n.set(l,s(l,h));else if(d.version<l.version){if(d.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,l,h),d.version=l.version}}return{get:o,remove:a,update:c}}var Ti=class i extends be{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,h=c+1,d=t/a,f=e/c,m=[],_=[],x=[],p=[];for(let u=0;u<h;u++){let S=u*f-o;for(let g=0;g<l;g++){let A=g*d-r;_.push(A,-S,0),x.push(0,0,1),p.push(g/a),p.push(1-u/c)}}for(let u=0;u<c;u++)for(let S=0;S<a;S++){let g=S+l*u,A=S+l*(u+1),C=S+1+l*(u+1),T=S+1+l*u;m.push(g,A,T),m.push(A,C,T)}this.setIndex(m),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Ql=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jl=`#ifdef USE_ALPHAHASH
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
#endif`,th=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eh=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nh=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,ih=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,sh=`#ifdef USE_AOMAP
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
#endif`,rh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ah=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,oh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,ch=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uh=`#ifdef USE_IRIDESCENCE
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
#endif`,dh=`#ifdef USE_BUMPMAP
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
#endif`,fh=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,ph=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,mh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,gh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,_h=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,yh=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Mh=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Sh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,bh=`vec3 transformedNormal = objectNormal;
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
#endif`,Eh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ah=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Th=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,wh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ch=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,Ph=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Lh=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Ih=`#ifdef USE_ENVMAP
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
#endif`,Uh=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Dh=`#ifdef USE_ENVMAP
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
#endif`,Nh=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Oh=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Fh=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bh=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zh=`#ifdef USE_GRADIENTMAP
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
}`,Vh=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,kh=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Hh=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Gh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wh=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,Xh=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,qh=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Yh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Zh=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Jh=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,$h=`PhysicalMaterial material;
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
#endif`,Kh=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Qh=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,jh=`#if defined( RE_IndirectDiffuse )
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
#endif`,tu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,eu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nu=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,iu=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,su=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,ru=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,au=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ou=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cu=`#if defined( USE_POINTS_UV )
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
#endif`,lu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,hu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,uu=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,du=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,fu=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,pu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,mu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,gu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,_u=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,yu=`#ifdef USE_NORMALMAP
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
#endif`,Mu=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Su=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,bu=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Eu=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Au=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Tu=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,wu=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ru=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cu=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Pu=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Lu=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Iu=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uu=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Du=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Nu=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Ou=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Fu=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bu=`#ifdef USE_SKINNING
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
#endif`,zu=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vu=`#ifdef USE_SKINNING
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
#endif`,ku=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Hu=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Gu=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Wu=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Xu=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,qu=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Yu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zu=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ju=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$u=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ku=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qu=`uniform sampler2D t2D;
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
}`,ju=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,td=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ed=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nd=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,id=`#include <common>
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
}`,sd=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,rd=`#define DISTANCE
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
}`,ad=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,cd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ld=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,hd=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ud=`#include <common>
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
}`,dd=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,fd=`#define LAMBERT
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
}`,pd=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,md=`#define MATCAP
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
}`,gd=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,_d=`#define NORMAL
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
}`,xd=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,vd=`#define PHONG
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
}`,yd=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Md=`#define STANDARD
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
}`,Sd=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,bd=`#define TOON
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
}`,Ed=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Ad=`uniform float size;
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
}`,Td=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,wd=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,Rd=`uniform vec3 color;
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
}`,Cd=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Pd=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Lt={alphahash_fragment:Ql,alphahash_pars_fragment:jl,alphamap_fragment:th,alphamap_pars_fragment:eh,alphatest_fragment:nh,alphatest_pars_fragment:ih,aomap_fragment:sh,aomap_pars_fragment:rh,batching_pars_vertex:ah,batching_vertex:oh,begin_vertex:ch,beginnormal_vertex:lh,bsdfs:hh,iridescence_fragment:uh,bumpmap_pars_fragment:dh,clipping_planes_fragment:fh,clipping_planes_pars_fragment:ph,clipping_planes_pars_vertex:mh,clipping_planes_vertex:gh,color_fragment:_h,color_pars_fragment:xh,color_pars_vertex:vh,color_vertex:yh,common:Mh,cube_uv_reflection_fragment:Sh,defaultnormal_vertex:bh,displacementmap_pars_vertex:Eh,displacementmap_vertex:Ah,emissivemap_fragment:Th,emissivemap_pars_fragment:wh,colorspace_fragment:Rh,colorspace_pars_fragment:Ch,envmap_fragment:Ph,envmap_common_pars_fragment:Lh,envmap_pars_fragment:Ih,envmap_pars_vertex:Uh,envmap_physical_pars_fragment:Xh,envmap_vertex:Dh,fog_vertex:Nh,fog_pars_vertex:Oh,fog_fragment:Fh,fog_pars_fragment:Bh,gradientmap_pars_fragment:zh,lightmap_fragment:Vh,lightmap_pars_fragment:kh,lights_lambert_fragment:Hh,lights_lambert_pars_fragment:Gh,lights_pars_begin:Wh,lights_toon_fragment:qh,lights_toon_pars_fragment:Yh,lights_phong_fragment:Zh,lights_phong_pars_fragment:Jh,lights_physical_fragment:$h,lights_physical_pars_fragment:Kh,lights_fragment_begin:Qh,lights_fragment_maps:jh,lights_fragment_end:tu,logdepthbuf_fragment:eu,logdepthbuf_pars_fragment:nu,logdepthbuf_pars_vertex:iu,logdepthbuf_vertex:su,map_fragment:ru,map_pars_fragment:au,map_particle_fragment:ou,map_particle_pars_fragment:cu,metalnessmap_fragment:lu,metalnessmap_pars_fragment:hu,morphcolor_vertex:uu,morphnormal_vertex:du,morphtarget_pars_vertex:fu,morphtarget_vertex:pu,normal_fragment_begin:mu,normal_fragment_maps:gu,normal_pars_fragment:_u,normal_pars_vertex:xu,normal_vertex:vu,normalmap_pars_fragment:yu,clearcoat_normal_fragment_begin:Mu,clearcoat_normal_fragment_maps:Su,clearcoat_pars_fragment:bu,iridescence_pars_fragment:Eu,opaque_fragment:Au,packing:Tu,premultiplied_alpha_fragment:wu,project_vertex:Ru,dithering_fragment:Cu,dithering_pars_fragment:Pu,roughnessmap_fragment:Lu,roughnessmap_pars_fragment:Iu,shadowmap_pars_fragment:Uu,shadowmap_pars_vertex:Du,shadowmap_vertex:Nu,shadowmask_pars_fragment:Ou,skinbase_vertex:Fu,skinning_pars_vertex:Bu,skinning_vertex:zu,skinnormal_vertex:Vu,specularmap_fragment:ku,specularmap_pars_fragment:Hu,tonemapping_fragment:Gu,tonemapping_pars_fragment:Wu,transmission_fragment:Xu,transmission_pars_fragment:qu,uv_pars_fragment:Yu,uv_pars_vertex:Zu,uv_vertex:Ju,worldpos_vertex:$u,background_vert:Ku,background_frag:Qu,backgroundCube_vert:ju,backgroundCube_frag:td,cube_vert:ed,cube_frag:nd,depth_vert:id,depth_frag:sd,distanceRGBA_vert:rd,distanceRGBA_frag:ad,equirect_vert:od,equirect_frag:cd,linedashed_vert:ld,linedashed_frag:hd,meshbasic_vert:ud,meshbasic_frag:dd,meshlambert_vert:fd,meshlambert_frag:pd,meshmatcap_vert:md,meshmatcap_frag:gd,meshnormal_vert:_d,meshnormal_frag:xd,meshphong_vert:vd,meshphong_frag:yd,meshphysical_vert:Md,meshphysical_frag:Sd,meshtoon_vert:bd,meshtoon_frag:Ed,points_vert:Ad,points_frag:Td,shadow_vert:wd,shadow_frag:Rd,sprite_vert:Cd,sprite_frag:Pd},nt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Bt}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Bt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Bt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Bt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Bt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Bt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Bt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Bt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Bt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0},uvTransform:{value:new Bt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Bt},alphaMap:{value:null},alphaMapTransform:{value:new Bt},alphaTest:{value:0}}},Xe={basic:{uniforms:ve([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:Lt.meshbasic_vert,fragmentShader:Lt.meshbasic_frag},lambert:{uniforms:ve([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Lt.meshlambert_vert,fragmentShader:Lt.meshlambert_frag},phong:{uniforms:ve([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:Lt.meshphong_vert,fragmentShader:Lt.meshphong_frag},standard:{uniforms:ve([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag},toon:{uniforms:ve([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Lt.meshtoon_vert,fragmentShader:Lt.meshtoon_frag},matcap:{uniforms:ve([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:Lt.meshmatcap_vert,fragmentShader:Lt.meshmatcap_frag},points:{uniforms:ve([nt.points,nt.fog]),vertexShader:Lt.points_vert,fragmentShader:Lt.points_frag},dashed:{uniforms:ve([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Lt.linedashed_vert,fragmentShader:Lt.linedashed_frag},depth:{uniforms:ve([nt.common,nt.displacementmap]),vertexShader:Lt.depth_vert,fragmentShader:Lt.depth_frag},normal:{uniforms:ve([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:Lt.meshnormal_vert,fragmentShader:Lt.meshnormal_frag},sprite:{uniforms:ve([nt.sprite,nt.fog]),vertexShader:Lt.sprite_vert,fragmentShader:Lt.sprite_frag},background:{uniforms:{uvTransform:{value:new Bt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Lt.background_vert,fragmentShader:Lt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:Lt.backgroundCube_vert,fragmentShader:Lt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Lt.cube_vert,fragmentShader:Lt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Lt.equirect_vert,fragmentShader:Lt.equirect_frag},distanceRGBA:{uniforms:ve([nt.common,nt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Lt.distanceRGBA_vert,fragmentShader:Lt.distanceRGBA_frag},shadow:{uniforms:ve([nt.lights,nt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Lt.shadow_vert,fragmentShader:Lt.shadow_frag}};Xe.physical={uniforms:ve([Xe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Bt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Bt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Bt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Bt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Bt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Bt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Bt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Bt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Bt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Bt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Bt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Bt}}]),vertexShader:Lt.meshphysical_vert,fragmentShader:Lt.meshphysical_frag};var ts={r:0,b:0,g:0};function Ld(i,t,e,n,s,r,o){let a=new Nt(0),c=r===!0?0:1,l,h,d=null,f=0,m=null;function _(p,u){let S=!1,g=u.isScene===!0?u.background:null;g&&g.isTexture&&(g=(u.backgroundBlurriness>0?e:t).get(g)),g===null?x(a,c):g&&g.isColor&&(x(g,1),S=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil),g&&(g.isCubeTexture||g.mapping===Vs)?(h===void 0&&(h=new Te(new In(1,1,1),new He({name:"BackgroundCubeMaterial",uniforms:li(Xe.backgroundCube.uniforms),vertexShader:Xe.backgroundCube.vertexShader,fragmentShader:Xe.backgroundCube.fragmentShader,side:me,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,T,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),h.material.uniforms.envMap.value=g,h.material.uniforms.flipEnvMap.value=g.isCubeTexture&&g.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=u.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,h.material.toneMapped=Wt.getTransfer(g.colorSpace)!==Zt,(d!==g||f!==g.version||m!==i.toneMapping)&&(h.material.needsUpdate=!0,d=g,f=g.version,m=i.toneMapping),h.layers.enableAll(),p.unshift(h,h.geometry,h.material,0,0,null)):g&&g.isTexture&&(l===void 0&&(l=new Te(new Ti(2,2),new He({name:"BackgroundMaterial",uniforms:li(Xe.background.uniforms),vertexShader:Xe.background.vertexShader,fragmentShader:Xe.background.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=g,l.material.uniforms.backgroundIntensity.value=u.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(g.colorSpace)!==Zt,g.matrixAutoUpdate===!0&&g.updateMatrix(),l.material.uniforms.uvTransform.value.copy(g.matrix),(d!==g||f!==g.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,d=g,f=g.version,m=i.toneMapping),l.layers.enableAll(),p.unshift(l,l.geometry,l.material,0,0,null))}function x(p,u){p.getRGB(ts,xc(i)),n.buffers.color.setClear(ts.r,ts.g,ts.b,u,o)}return{getClearColor:function(){return a},setClearColor:function(p,u=1){a.set(p),c=u,x(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(p){c=p,x(a,c)},render:_}}function Id(i,t,e,n){let s=i.getParameter(i.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:t.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},c=p(null),l=c,h=!1;function d(P,U,G,q,X){let W=!1;if(o){let $=x(q,G,U);l!==$&&(l=$,m(l.object)),W=u(P,q,G,X),W&&S(P,q,G,X)}else{let $=U.wireframe===!0;(l.geometry!==q.id||l.program!==G.id||l.wireframe!==$)&&(l.geometry=q.id,l.program=G.id,l.wireframe=$,W=!0)}X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,z(P,U,G,q),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function f(){return n.isWebGL2?i.createVertexArray():r.createVertexArrayOES()}function m(P){return n.isWebGL2?i.bindVertexArray(P):r.bindVertexArrayOES(P)}function _(P){return n.isWebGL2?i.deleteVertexArray(P):r.deleteVertexArrayOES(P)}function x(P,U,G){let q=G.wireframe===!0,X=a[P.id];X===void 0&&(X={},a[P.id]=X);let W=X[U.id];W===void 0&&(W={},X[U.id]=W);let $=W[q];return $===void 0&&($=p(f()),W[q]=$),$}function p(P){let U=[],G=[],q=[];for(let X=0;X<s;X++)U[X]=0,G[X]=0,q[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:G,attributeDivisors:q,object:P,attributes:{},index:null}}function u(P,U,G,q){let X=l.attributes,W=U.attributes,$=0,j=G.getAttributes();for(let ct in j)if(j[ct].location>=0){let Y=X[ct],at=W[ct];if(at===void 0&&(ct==="instanceMatrix"&&P.instanceMatrix&&(at=P.instanceMatrix),ct==="instanceColor"&&P.instanceColor&&(at=P.instanceColor)),Y===void 0||Y.attribute!==at||at&&Y.data!==at.data)return!0;$++}return l.attributesNum!==$||l.index!==q}function S(P,U,G,q){let X={},W=U.attributes,$=0,j=G.getAttributes();for(let ct in j)if(j[ct].location>=0){let Y=W[ct];Y===void 0&&(ct==="instanceMatrix"&&P.instanceMatrix&&(Y=P.instanceMatrix),ct==="instanceColor"&&P.instanceColor&&(Y=P.instanceColor));let at={};at.attribute=Y,Y&&Y.data&&(at.data=Y.data),X[ct]=at,$++}l.attributes=X,l.attributesNum=$,l.index=q}function g(){let P=l.newAttributes;for(let U=0,G=P.length;U<G;U++)P[U]=0}function A(P){C(P,0)}function C(P,U){let G=l.newAttributes,q=l.enabledAttributes,X=l.attributeDivisors;G[P]=1,q[P]===0&&(i.enableVertexAttribArray(P),q[P]=1),X[P]!==U&&((n.isWebGL2?i:t.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](P,U),X[P]=U)}function T(){let P=l.newAttributes,U=l.enabledAttributes;for(let G=0,q=U.length;G<q;G++)U[G]!==P[G]&&(i.disableVertexAttribArray(G),U[G]=0)}function w(P,U,G,q,X,W,$){$===!0?i.vertexAttribIPointer(P,U,G,X,W):i.vertexAttribPointer(P,U,G,q,X,W)}function z(P,U,G,q){if(n.isWebGL2===!1&&(P.isInstancedMesh||q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;g();let X=q.attributes,W=G.getAttributes(),$=U.defaultAttributeValues;for(let j in W){let ct=W[j];if(ct.location>=0){let k=X[j];if(k===void 0&&(j==="instanceMatrix"&&P.instanceMatrix&&(k=P.instanceMatrix),j==="instanceColor"&&P.instanceColor&&(k=P.instanceColor)),k!==void 0){let Y=k.normalized,at=k.itemSize,mt=e.get(k);if(mt===void 0)continue;let pt=mt.buffer,wt=mt.type,Ct=mt.bytesPerElement,Mt=n.isWebGL2===!0&&(wt===i.INT||wt===i.UNSIGNED_INT||k.gpuType===rc);if(k.isInterleavedBufferAttribute){let kt=k.data,D=kt.stride,ge=k.offset;if(kt.isInstancedInterleavedBuffer){for(let _t=0;_t<ct.locationSize;_t++)C(ct.location+_t,kt.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let _t=0;_t<ct.locationSize;_t++)A(ct.location+_t);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let _t=0;_t<ct.locationSize;_t++)w(ct.location+_t,at/ct.locationSize,wt,Y,D*Ct,(ge+at/ct.locationSize*_t)*Ct,Mt)}else{if(k.isInstancedBufferAttribute){for(let kt=0;kt<ct.locationSize;kt++)C(ct.location+kt,k.meshPerAttribute);P.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let kt=0;kt<ct.locationSize;kt++)A(ct.location+kt);i.bindBuffer(i.ARRAY_BUFFER,pt);for(let kt=0;kt<ct.locationSize;kt++)w(ct.location+kt,at/ct.locationSize,wt,Y,at*Ct,at/ct.locationSize*kt*Ct,Mt)}}else if($!==void 0){let Y=$[j];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(ct.location,Y);break;case 3:i.vertexAttrib3fv(ct.location,Y);break;case 4:i.vertexAttrib4fv(ct.location,Y);break;default:i.vertexAttrib1fv(ct.location,Y)}}}}T()}function y(){H();for(let P in a){let U=a[P];for(let G in U){let q=U[G];for(let X in q)_(q[X].object),delete q[X];delete U[G]}delete a[P]}}function E(P){if(a[P.id]===void 0)return;let U=a[P.id];for(let G in U){let q=U[G];for(let X in q)_(q[X].object),delete q[X];delete U[G]}delete a[P.id]}function B(P){for(let U in a){let G=a[U];if(G[P.id]===void 0)continue;let q=G[P.id];for(let X in q)_(q[X].object),delete q[X];delete G[P.id]}}function H(){tt(),h=!0,l!==c&&(l=c,m(l.object))}function tt(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:H,resetDefaultState:tt,dispose:y,releaseStatesOfGeometry:E,releaseStatesOfProgram:B,initAttributes:g,enableAttribute:A,disableUnusedAttributes:T}}function Ud(i,t,e,n){let s=n.isWebGL2,r;function o(h){r=h}function a(h,d){i.drawArrays(r,h,d),e.update(d,r,1)}function c(h,d,f){if(f===0)return;let m,_;if(s)m=i,_="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[_](r,h,d,f),e.update(d,r,f)}function l(h,d,f){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<f;_++)this.render(h[_],d[_]);else{m.multiDrawArraysWEBGL(r,h,0,d,0,f);let _=0;for(let x=0;x<f;x++)_+=d[x];e.update(_,r,1)}}this.setMode=o,this.render=a,this.renderInstances=c,this.renderMultiDraw=l}function Dd(i,t,e){let n;function s(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");n=i.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(w){if(w==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext!="undefined"&&i.constructor.name==="WebGL2RenderingContext",a=e.precision!==void 0?e.precision:"highp",c=r(a);c!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",c,"instead."),a=c);let l=o||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),f=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),x=i.getParameter(i.MAX_VERTEX_ATTRIBS),p=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),u=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),g=f>0,A=o||t.has("OES_texture_float"),C=g&&A,T=o?i.getParameter(i.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:l,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:_,maxAttributes:x,maxVertexUniforms:p,maxVaryings:u,maxFragmentUniforms:S,vertexTextures:g,floatFragmentTextures:A,floatVertexTextures:C,maxSamples:T}}function Nd(i){let t=this,e=null,n=0,s=!1,r=!1,o=new en,a=new Bt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||n!==0||s;return s=f,n=d.length,m},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,m){let _=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,u=i.get(d);if(!s||_===null||_.length===0||r&&!p)r?h(null):l();else{let S=r?0:n,g=S*4,A=u.clippingState||null;c.value=A,A=h(_,f,g,m);for(let C=0;C!==g;++C)A[C]=e[C];u.clippingState=A,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=S}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,f,m,_){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=c.value,_!==!0||p===null){let u=m+x*4,S=f.matrixWorldInverse;a.getNormalMatrix(S),(p===null||p.length<u)&&(p=new Float32Array(u));for(let g=0,A=m;g!==x;++g,A+=4)o.copy(d[g]).applyMatrix4(S,a),o.normal.toArray(p,A),p[A+3]=o.constant}c.value=p,c.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}function Od(i){let t=new WeakMap;function e(o,a){return a===Rr?o.mapping=si:a===Cr&&(o.mapping=ri),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rr||a===Cr)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Br(c.height/2);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var bs=class extends Ms{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},jn=4,Ao=[.125,.215,.35,.446,.526,.582],Rn=20,vr=new bs,To=new Nt,yr=null,Mr=0,Sr=0,Tn=(1+Math.sqrt(5))/2,$n=1/Tn,wo=[new L(1,1,1),new L(-1,1,1),new L(1,1,-1),new L(-1,1,-1),new L(0,Tn,$n),new L(0,Tn,-$n),new L($n,0,Tn),new L(-$n,0,Tn),new L(Tn,$n,0),new L(-Tn,$n,0)],Es=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){yr=this._renderer.getRenderTarget(),Mr=this._renderer.getActiveCubeFace(),Sr=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Po(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Co(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(yr,Mr,Sr),t.scissorTest=!1,es(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===si||t.mapping===ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),yr=this._renderer.getRenderTarget(),Mr=this._renderer.getActiveCubeFace(),Sr=this._renderer.getActiveMipmapLevel();let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ie,minFilter:Ie,generateMipmaps:!1,type:bi,format:ze,colorSpace:sn,depthBuffer:!1},s=Ro(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ro(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Fd(r)),this._blurMaterial=Bd(r,t,e)}return s}_compileMaterial(t){let e=new Te(this._lodPlanes[0],t);this._renderer.compile(e,vr)}_sceneToCubeUV(t,e,n,s){let a=new Me(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,f=h.toneMapping;h.getClearColor(To),h.toneMapping=_n,h.autoClear=!1;let m=new ci({name:"PMREM.Background",side:me,depthWrite:!1,depthTest:!1}),_=new Te(new In,m),x=!1,p=t.background;p?p.isColor&&(m.color.copy(p),t.background=null,x=!0):(m.color.copy(To),x=!0);for(let u=0;u<6;u++){let S=u%3;S===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):S===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let g=this._cubeSize;es(s,S*g,u>2?g:0,g,g),h.setRenderTarget(s),x&&h.render(_,a),h.render(t,a)}_.geometry.dispose(),_.material.dispose(),h.toneMapping=f,h.autoClear=d,t.background=p}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===si||t.mapping===ri;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Po()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Co());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Te(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;es(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,vr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=wo[(s-1)%wo.length];this._blur(t,s-1,s,r,o)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Te(this._lodPlanes[s],l),f=l.uniforms,m=this._sizeLods[n]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Rn-1),x=r/_,p=isFinite(r)?1+Math.floor(h*x):Rn;p>Rn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Rn}`);let u=[],S=0;for(let w=0;w<Rn;++w){let z=w/x,y=Math.exp(-z*z/2);u.push(y),w===0?S+=y:w<p&&(S+=2*y)}for(let w=0;w<u.length;w++)u[w]=u[w]/S;f.envMap.value=t.texture,f.samples.value=p,f.weights.value=u,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:g}=this;f.dTheta.value=_,f.mipInt.value=g-n;let A=this._sizeLods[s],C=3*A*(s>g-jn?s-g+jn:0),T=4*(this._cubeSize-A);es(e,C,T,3*A,2*A),c.setRenderTarget(e),c.render(d,vr)}};function Fd(i){let t=[],e=[],n=[],s=i,r=i-jn+1+Ao.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-jn?c=Ao[o-i+jn-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),h=-l,d=1+l,f=[h,h,d,h,d,d,h,h,d,d,h,d],m=6,_=6,x=3,p=2,u=1,S=new Float32Array(x*_*m),g=new Float32Array(p*_*m),A=new Float32Array(u*_*m);for(let T=0;T<m;T++){let w=T%3*2/3-1,z=T>2?0:-1,y=[w,z,0,w+2/3,z,0,w+2/3,z+1,0,w,z,0,w+2/3,z+1,0,w,z+1,0];S.set(y,x*_*T),g.set(f,p*_*T);let E=[T,T,T,T,T,T];A.set(E,u*_*T)}let C=new be;C.setAttribute("position",new Se(S,x)),C.setAttribute("uv",new Se(g,p)),C.setAttribute("faceIndex",new Se(A,u)),t.push(C),s>jn&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ro(i,t,e){let n=new ke(i,t,e);return n.texture.mapping=Vs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function es(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Bd(i,t,e){let n=new Float32Array(Rn),s=new L(0,1,0);return new He({name:"SphericalGaussianBlur",defines:{n:Rn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:pa(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function Co(){return new He({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pa(),fragmentShader:`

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
		`,blending:gn,depthTest:!1,depthWrite:!1})}function Po(){return new He({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:gn,depthTest:!1,depthWrite:!1})}function pa(){return`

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
	`}function zd(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Rr||c===Cr,h=c===si||c===ri;if(l||h)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let d=t.get(a);return e===null&&(e=new Es(i)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),t.set(a,d),d.texture}else{if(t.has(a))return t.get(a).texture;{let d=a.image;if(l&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new Es(i));let f=l?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let c=0,l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Vd(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(n){n.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(n){let s=e(n);return s===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function kd(i,t,e,n){let s={},r=new WeakMap;function o(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);for(let _ in f.morphAttributes){let x=f.morphAttributes[_];for(let p=0,u=x.length;p<u;p++)t.remove(x[p])}f.removeEventListener("dispose",o),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(d,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let _ in f)t.update(f[_],i.ARRAY_BUFFER);let m=d.morphAttributes;for(let _ in m){let x=m[_];for(let p=0,u=x.length;p<u;p++)t.update(x[p],i.ARRAY_BUFFER)}}function l(d){let f=[],m=d.index,_=d.attributes.position,x=0;if(m!==null){let S=m.array;x=m.version;for(let g=0,A=S.length;g<A;g+=3){let C=S[g+0],T=S[g+1],w=S[g+2];f.push(C,T,T,w,w,C)}}else if(_!==void 0){let S=_.array;x=_.version;for(let g=0,A=S.length/3-1;g<A;g+=3){let C=g+0,T=g+1,w=g+2;f.push(C,T,T,w,w,C)}}else return;let p=new(gc(f)?ys:vs)(f,1);p.version=x;let u=r.get(d);u&&t.remove(u),r.set(d,p)}function h(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Hd(i,t,e,n){let s=n.isWebGL2,r;function o(m){r=m}let a,c;function l(m){a=m.type,c=m.bytesPerElement}function h(m,_){i.drawElements(r,_,a,m*c),e.update(_,r,1)}function d(m,_,x){if(x===0)return;let p,u;if(s)p=i,u="drawElementsInstanced";else if(p=t.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",p===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[u](r,_,a,m*c,x),e.update(_,r,x)}function f(m,_,x){if(x===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let u=0;u<x;u++)this.render(m[u]/c,_[u]);else{p.multiDrawElementsWEBGL(r,_,0,a,m,0,x);let u=0;for(let S=0;S<x;S++)u+=_[S];e.update(u,r,1)}}this.setMode=o,this.setIndex=l,this.render=h,this.renderInstances=d,this.renderMultiDraw=f}function Gd(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function Wd(i,t){return i[0]-t[0]}function Xd(i,t){return Math.abs(t[1])-Math.abs(i[1])}function qd(i,t,e){let n={},s=new Float32Array(8),r=new WeakMap,o=new he,a=[];for(let l=0;l<8;l++)a[l]=[l,0];function c(l,h,d){let f=l.morphTargetInfluences;if(t.isWebGL2===!0){let m=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=m!==void 0?m.length:0,x=r.get(h);if(x===void 0||x.count!==_){let P=function(){H.dispose(),r.delete(h),h.removeEventListener("dispose",P)};x!==void 0&&x.texture.dispose();let S=h.morphAttributes.position!==void 0,g=h.morphAttributes.normal!==void 0,A=h.morphAttributes.color!==void 0,C=h.morphAttributes.position||[],T=h.morphAttributes.normal||[],w=h.morphAttributes.color||[],z=0;S===!0&&(z=1),g===!0&&(z=2),A===!0&&(z=3);let y=h.attributes.position.count*z,E=1;y>t.maxTextureSize&&(E=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let B=new Float32Array(y*E*4*_),H=new _s(B,y,E,_);H.type=pn,H.needsUpdate=!0;let tt=z*4;for(let U=0;U<_;U++){let G=C[U],q=T[U],X=w[U],W=y*E*4*U;for(let $=0;$<G.count;$++){let j=$*tt;S===!0&&(o.fromBufferAttribute(G,$),B[W+j+0]=o.x,B[W+j+1]=o.y,B[W+j+2]=o.z,B[W+j+3]=0),g===!0&&(o.fromBufferAttribute(q,$),B[W+j+4]=o.x,B[W+j+5]=o.y,B[W+j+6]=o.z,B[W+j+7]=0),A===!0&&(o.fromBufferAttribute(X,$),B[W+j+8]=o.x,B[W+j+9]=o.y,B[W+j+10]=o.z,B[W+j+11]=X.itemSize===4?o.w:1)}}x={count:_,texture:H,size:new Vt(y,E)},r.set(h,x),h.addEventListener("dispose",P)}let p=0;for(let S=0;S<f.length;S++)p+=f[S];let u=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(i,"morphTargetBaseInfluence",u),d.getUniforms().setValue(i,"morphTargetInfluences",f),d.getUniforms().setValue(i,"morphTargetsTexture",x.texture,e),d.getUniforms().setValue(i,"morphTargetsTextureSize",x.size)}else{let m=f===void 0?0:f.length,_=n[h.id];if(_===void 0||_.length!==m){_=[];for(let g=0;g<m;g++)_[g]=[g,0];n[h.id]=_}for(let g=0;g<m;g++){let A=_[g];A[0]=g,A[1]=f[g]}_.sort(Xd);for(let g=0;g<8;g++)g<m&&_[g][1]?(a[g][0]=_[g][0],a[g][1]=_[g][1]):(a[g][0]=Number.MAX_SAFE_INTEGER,a[g][1]=0);a.sort(Wd);let x=h.morphAttributes.position,p=h.morphAttributes.normal,u=0;for(let g=0;g<8;g++){let A=a[g],C=A[0],T=A[1];C!==Number.MAX_SAFE_INTEGER&&T?(x&&h.getAttribute("morphTarget"+g)!==x[C]&&h.setAttribute("morphTarget"+g,x[C]),p&&h.getAttribute("morphNormal"+g)!==p[C]&&h.setAttribute("morphNormal"+g,p[C]),s[g]=T,u+=T):(x&&h.hasAttribute("morphTarget"+g)===!0&&h.deleteAttribute("morphTarget"+g),p&&h.hasAttribute("morphNormal"+g)===!0&&h.deleteAttribute("morphNormal"+g),s[g]=0)}let S=h.morphTargetsRelative?1:1-u;d.getUniforms().setValue(i,"morphTargetBaseInfluence",S),d.getUniforms().setValue(i,"morphTargetInfluences",s)}}return{update:c}}function Yd(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return d}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var As=class extends Ve{constructor(t,e,n,s,r,o,a,c,l,h){if(h=h!==void 0?h:Pn,h!==Pn&&h!==ai)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Pn&&(n=fn),n===void 0&&h===ai&&(n=Cn),super(null,s,r,o,a,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:ye,this.minFilter=c!==void 0?c:ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yc=new Ve,Mc=new As(1,1);Mc.compareFunction=pc;var Sc=new _s,bc=new Or,Ec=new Ss,Lo=[],Io=[],Uo=new Float32Array(16),Do=new Float32Array(9),No=new Float32Array(4);function ui(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Lo[s];if(r===void 0&&(r=new Float32Array(s),Lo[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function re(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ae(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Hs(i,t){let e=Io[t];e===void 0&&(e=new Int32Array(t),Io[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Zd(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Jd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(re(e,t))return;i.uniform2fv(this.addr,t),ae(e,t)}}function $d(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(re(e,t))return;i.uniform3fv(this.addr,t),ae(e,t)}}function Kd(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(re(e,t))return;i.uniform4fv(this.addr,t),ae(e,t)}}function Qd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(re(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ae(e,t)}else{if(re(e,n))return;No.set(n),i.uniformMatrix2fv(this.addr,!1,No),ae(e,n)}}function jd(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(re(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ae(e,t)}else{if(re(e,n))return;Do.set(n),i.uniformMatrix3fv(this.addr,!1,Do),ae(e,n)}}function tf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(re(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ae(e,t)}else{if(re(e,n))return;Uo.set(n),i.uniformMatrix4fv(this.addr,!1,Uo),ae(e,n)}}function ef(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function nf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(re(e,t))return;i.uniform2iv(this.addr,t),ae(e,t)}}function sf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(re(e,t))return;i.uniform3iv(this.addr,t),ae(e,t)}}function rf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(re(e,t))return;i.uniform4iv(this.addr,t),ae(e,t)}}function af(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function of(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(re(e,t))return;i.uniform2uiv(this.addr,t),ae(e,t)}}function cf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(re(e,t))return;i.uniform3uiv(this.addr,t),ae(e,t)}}function lf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(re(e,t))return;i.uniform4uiv(this.addr,t),ae(e,t)}}function hf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r=this.type===i.SAMPLER_2D_SHADOW?Mc:yc;e.setTexture2D(t||r,s)}function uf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||bc,s)}function df(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ec,s)}function ff(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Sc,s)}function pf(i){switch(i){case 5126:return Zd;case 35664:return Jd;case 35665:return $d;case 35666:return Kd;case 35674:return Qd;case 35675:return jd;case 35676:return tf;case 5124:case 35670:return ef;case 35667:case 35671:return nf;case 35668:case 35672:return sf;case 35669:case 35673:return rf;case 5125:return af;case 36294:return of;case 36295:return cf;case 36296:return lf;case 35678:case 36198:case 36298:case 36306:case 35682:return hf;case 35679:case 36299:case 36307:return uf;case 35680:case 36300:case 36308:case 36293:return df;case 36289:case 36303:case 36311:case 36292:return ff}}function mf(i,t){i.uniform1fv(this.addr,t)}function gf(i,t){let e=ui(t,this.size,2);i.uniform2fv(this.addr,e)}function _f(i,t){let e=ui(t,this.size,3);i.uniform3fv(this.addr,e)}function xf(i,t){let e=ui(t,this.size,4);i.uniform4fv(this.addr,e)}function vf(i,t){let e=ui(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function yf(i,t){let e=ui(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Mf(i,t){let e=ui(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Sf(i,t){i.uniform1iv(this.addr,t)}function bf(i,t){i.uniform2iv(this.addr,t)}function Ef(i,t){i.uniform3iv(this.addr,t)}function Af(i,t){i.uniform4iv(this.addr,t)}function Tf(i,t){i.uniform1uiv(this.addr,t)}function wf(i,t){i.uniform2uiv(this.addr,t)}function Rf(i,t){i.uniform3uiv(this.addr,t)}function Cf(i,t){i.uniform4uiv(this.addr,t)}function Pf(i,t,e){let n=this.cache,s=t.length,r=Hs(e,s);re(n,r)||(i.uniform1iv(this.addr,r),ae(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||yc,r[o])}function Lf(i,t,e){let n=this.cache,s=t.length,r=Hs(e,s);re(n,r)||(i.uniform1iv(this.addr,r),ae(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||bc,r[o])}function If(i,t,e){let n=this.cache,s=t.length,r=Hs(e,s);re(n,r)||(i.uniform1iv(this.addr,r),ae(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Ec,r[o])}function Uf(i,t,e){let n=this.cache,s=t.length,r=Hs(e,s);re(n,r)||(i.uniform1iv(this.addr,r),ae(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Sc,r[o])}function Df(i){switch(i){case 5126:return mf;case 35664:return gf;case 35665:return _f;case 35666:return xf;case 35674:return vf;case 35675:return yf;case 35676:return Mf;case 5124:case 35670:return Sf;case 35667:case 35671:return bf;case 35668:case 35672:return Ef;case 35669:case 35673:return Af;case 5125:return Tf;case 36294:return wf;case 36295:return Rf;case 36296:return Cf;case 35678:case 36198:case 36298:case 36306:case 35682:return Pf;case 35679:case 36299:case 36307:return Lf;case 35680:case 36300:case 36308:case 36293:return If;case 36289:case 36303:case 36311:case 36292:return Uf}}var zr=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=pf(e.type)}},Vr=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Df(e.type)}},kr=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},br=/(\w+)(\])?(\[|\.)?/g;function Oo(i,t){i.seq.push(t),i.map[t.id]=t}function Nf(i,t,e){let n=i.name,s=n.length;for(br.lastIndex=0;;){let r=br.exec(n),o=br.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Oo(e,l===void 0?new zr(a,i,t):new Vr(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new kr(a),Oo(e,d)),e=d}}}var ii=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Nf(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Fo(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Of=37297,Ff=0;function Bf(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function zf(i){let t=Wt.getPrimaries(Wt.workingColorSpace),e=Wt.getPrimaries(i),n;switch(t===e?n="":t===ds&&e===us?n="LinearDisplayP3ToLinearSRGB":t===us&&e===ds&&(n="LinearSRGBToLinearDisplayP3"),i){case sn:case ks:return[n,"LinearTransferOETF"];case ue:case fa:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Bo(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Bf(i.getShaderSource(t),o)}else return s}function Vf(i,t){let e=zf(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function kf(i,t){let e;switch(t){case sl:e="Linear";break;case rl:e="Reinhard";break;case al:e="OptimizedCineon";break;case ol:e="ACESFilmic";break;case ll:e="AgX";break;case cl:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Hf(i){return[i.extensionDerivatives||i.envMapCubeUVHeight||i.bumpMap||i.normalMapTangentSpace||i.clearcoatNormalMap||i.flatShading||i.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(i.extensionFragDepth||i.logarithmicDepthBuffer)&&i.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",i.extensionDrawBuffers&&i.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(i.extensionShaderTextureLOD||i.envMap||i.transmission)&&i.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ti).join(`
`)}function Gf(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(ti).join(`
`)}function Wf(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Xf(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ti(i){return i!==""}function zo(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Vo(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qf=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hr(i){return i.replace(qf,Zf)}var Yf=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Zf(i,t){let e=Lt[t];if(e===void 0){let n=Yf.get(t);if(n!==void 0)e=Lt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Hr(e)}var Jf=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ko(i){return i.replace(Jf,$f)}function $f(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ho(i){let t="precision "+i.precision+` float;
precision `+i.precision+" int;";return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Kf(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ic?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ic?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===tn&&(t="SHADOWMAP_TYPE_VSM"),t}function Qf(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case si:case ri:t="ENVMAP_TYPE_CUBE";break;case Vs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function jf(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ri:t="ENVMAP_MODE_REFRACTION";break}return t}function tp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ua:t="ENVMAP_BLENDING_MULTIPLY";break;case nl:t="ENVMAP_BLENDING_MIX";break;case il:t="ENVMAP_BLENDING_ADD";break}return t}function ep(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function np(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Kf(e),l=Qf(e),h=jf(e),d=tp(e),f=ep(e),m=e.isWebGL2?"":Hf(e),_=Gf(e),x=Wf(r),p=s.createProgram(),u,S,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ti).join(`
`),u.length>0&&(u+=`
`),S=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x].filter(ti).join(`
`),S.length>0&&(S+=`
`)):(u=[Ho(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ti).join(`
`),S=[m,Ho(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,x,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==_n?"#define TONE_MAPPING":"",e.toneMapping!==_n?Lt.tonemapping_pars_fragment:"",e.toneMapping!==_n?kf("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Lt.colorspace_pars_fragment,Vf("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ti).join(`
`)),o=Hr(o),o=zo(o,e),o=Vo(o,e),a=Hr(a),a=zo(a,e),a=Vo(a,e),o=ko(o),a=ko(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,u=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,S=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===ao?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ao?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);let A=g+u+o,C=g+S+a,T=Fo(s,s.VERTEX_SHADER,A),w=Fo(s,s.FRAGMENT_SHADER,C);s.attachShader(p,T),s.attachShader(p,w),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function z(H){if(i.debug.checkShaderErrors){let tt=s.getProgramInfoLog(p).trim(),P=s.getShaderInfoLog(T).trim(),U=s.getShaderInfoLog(w).trim(),G=!0,q=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,w);else{let X=Bo(s,T,"vertex"),W=Bo(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Program Info Log: `+tt+`
`+X+`
`+W)}else tt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",tt):(P===""||U==="")&&(q=!1);q&&(H.diagnostics={runnable:G,programLog:tt,vertexShader:{log:P,prefix:u},fragmentShader:{log:U,prefix:S}})}s.deleteShader(T),s.deleteShader(w),y=new ii(s,p),E=Xf(s,p)}let y;this.getUniforms=function(){return y===void 0&&z(this),y};let E;this.getAttributes=function(){return E===void 0&&z(this),E};let B=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=s.getProgramParameter(p,Of)),B},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ff++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=w,this}var ip=0,Gr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Wr(t),e.set(t,n)),n}},Wr=class{constructor(t){this.id=ip++,this.code=t,this.usedTimes=0}};function sp(i,t,e,n,s,r,o){let a=new xs,c=new Gr,l=[],h=s.isWebGL2,d=s.logarithmicDepthBuffer,f=s.vertexTextures,m=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(y){return y===0?"uv":`uv${y}`}function p(y,E,B,H,tt){let P=H.fog,U=tt.geometry,G=y.isMeshStandardMaterial?H.environment:null,q=(y.isMeshStandardMaterial?e:t).get(y.envMap||G),X=q&&q.mapping===Vs?q.image.height:null,W=_[y.type];y.precision!==null&&(m=s.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let $=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,j=$!==void 0?$.length:0,ct=0;U.morphAttributes.position!==void 0&&(ct=1),U.morphAttributes.normal!==void 0&&(ct=2),U.morphAttributes.color!==void 0&&(ct=3);let k,Y,at,mt;if(W){let _e=Xe[W];k=_e.vertexShader,Y=_e.fragmentShader}else k=y.vertexShader,Y=y.fragmentShader,c.update(y),at=c.getVertexShaderID(y),mt=c.getFragmentShaderID(y);let pt=i.getRenderTarget(),wt=tt.isInstancedMesh===!0,Ct=tt.isBatchedMesh===!0,Mt=!!y.map,kt=!!y.matcap,D=!!q,ge=!!y.aoMap,_t=!!y.lightMap,At=!!y.bumpMap,ut=!!y.normalMap,Qt=!!y.displacementMap,It=!!y.emissiveMap,b=!!y.metalnessMap,v=!!y.roughnessMap,O=y.anisotropy>0,K=y.clearcoat>0,J=y.iridescence>0,Q=y.sheen>0,dt=y.transmission>0,rt=O&&!!y.anisotropyMap,lt=K&&!!y.clearcoatMap,yt=K&&!!y.clearcoatNormalMap,Ut=K&&!!y.clearcoatRoughnessMap,Z=J&&!!y.iridescenceMap,Gt=J&&!!y.iridescenceThicknessMap,zt=Q&&!!y.sheenColorMap,Et=Q&&!!y.sheenRoughnessMap,gt=!!y.specularMap,ht=!!y.specularColorMap,Pt=!!y.specularIntensityMap,Ht=dt&&!!y.transmissionMap,te=dt&&!!y.thicknessMap,Ot=!!y.gradientMap,et=!!y.alphaMap,R=y.alphaTest>0,it=!!y.alphaHash,st=!!y.extensions,St=!!U.attributes.uv1,xt=!!U.attributes.uv2,Xt=!!U.attributes.uv3,qt=_n;return y.toneMapped&&(pt===null||pt.isXRRenderTarget===!0)&&(qt=i.toneMapping),{isWebGL2:h,shaderID:W,shaderType:y.type,shaderName:y.name,vertexShader:k,fragmentShader:Y,defines:y.defines,customVertexShaderID:at,customFragmentShaderID:mt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:Ct,instancing:wt,instancingColor:wt&&tt.instanceColor!==null,supportsVertexTextures:f,outputColorSpace:pt===null?i.outputColorSpace:pt.isXRRenderTarget===!0?pt.texture.colorSpace:sn,map:Mt,matcap:kt,envMap:D,envMapMode:D&&q.mapping,envMapCubeUVHeight:X,aoMap:ge,lightMap:_t,bumpMap:At,normalMap:ut,displacementMap:f&&Qt,emissiveMap:It,normalMapObjectSpace:ut&&y.normalMapType===Ml,normalMapTangentSpace:ut&&y.normalMapType===fc,metalnessMap:b,roughnessMap:v,anisotropy:O,anisotropyMap:rt,clearcoat:K,clearcoatMap:lt,clearcoatNormalMap:yt,clearcoatRoughnessMap:Ut,iridescence:J,iridescenceMap:Z,iridescenceThicknessMap:Gt,sheen:Q,sheenColorMap:zt,sheenRoughnessMap:Et,specularMap:gt,specularColorMap:ht,specularIntensityMap:Pt,transmission:dt,transmissionMap:Ht,thicknessMap:te,gradientMap:Ot,opaque:y.transparent===!1&&y.blending===ei,alphaMap:et,alphaTest:R,alphaHash:it,combine:y.combine,mapUv:Mt&&x(y.map.channel),aoMapUv:ge&&x(y.aoMap.channel),lightMapUv:_t&&x(y.lightMap.channel),bumpMapUv:At&&x(y.bumpMap.channel),normalMapUv:ut&&x(y.normalMap.channel),displacementMapUv:Qt&&x(y.displacementMap.channel),emissiveMapUv:It&&x(y.emissiveMap.channel),metalnessMapUv:b&&x(y.metalnessMap.channel),roughnessMapUv:v&&x(y.roughnessMap.channel),anisotropyMapUv:rt&&x(y.anisotropyMap.channel),clearcoatMapUv:lt&&x(y.clearcoatMap.channel),clearcoatNormalMapUv:yt&&x(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ut&&x(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Z&&x(y.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&x(y.iridescenceThicknessMap.channel),sheenColorMapUv:zt&&x(y.sheenColorMap.channel),sheenRoughnessMapUv:Et&&x(y.sheenRoughnessMap.channel),specularMapUv:gt&&x(y.specularMap.channel),specularColorMapUv:ht&&x(y.specularColorMap.channel),specularIntensityMapUv:Pt&&x(y.specularIntensityMap.channel),transmissionMapUv:Ht&&x(y.transmissionMap.channel),thicknessMapUv:te&&x(y.thicknessMap.channel),alphaMapUv:et&&x(y.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(ut||O),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,vertexUv1s:St,vertexUv2s:xt,vertexUv3s:Xt,pointsUvs:tt.isPoints===!0&&!!U.attributes.uv&&(Mt||et),fog:!!P,useFog:y.fog===!0,fogExp2:P&&P.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:tt.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:ct,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:qt,useLegacyLights:i._useLegacyLights,decodeVideoTexture:Mt&&y.map.isVideoTexture===!0&&Wt.getTransfer(y.map.colorSpace)===Zt,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Fe,flipSided:y.side===me,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:st&&y.extensions.derivatives===!0,extensionFragDepth:st&&y.extensions.fragDepth===!0,extensionDrawBuffers:st&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:st&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:st&&y.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:h||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()}}function u(y){let E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(let B in y.defines)E.push(B),E.push(y.defines[B]);return y.isRawShaderMaterial===!1&&(S(E,y),g(E,y),E.push(i.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function S(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function g(y,E){a.disableAll(),E.isWebGL2&&a.enable(0),E.supportsVertexTextures&&a.enable(1),E.instancing&&a.enable(2),E.instancingColor&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),y.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.skinning&&a.enable(4),E.morphTargets&&a.enable(5),E.morphNormals&&a.enable(6),E.morphColors&&a.enable(7),E.premultipliedAlpha&&a.enable(8),E.shadowMapEnabled&&a.enable(9),E.useLegacyLights&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),y.push(a.mask)}function A(y){let E=_[y.type],B;if(E){let H=Xe[E];B=ql.clone(H.uniforms)}else B=y.uniforms;return B}function C(y,E){let B;for(let H=0,tt=l.length;H<tt;H++){let P=l[H];if(P.cacheKey===E){B=P,++B.usedTimes;break}}return B===void 0&&(B=new np(i,E,y,r),l.push(B)),B}function T(y){if(--y.usedTimes===0){let E=l.indexOf(y);l[E]=l[l.length-1],l.pop(),y.destroy()}}function w(y){c.remove(y)}function z(){c.dispose()}return{getParameters:p,getProgramCacheKey:u,getUniforms:A,acquireProgram:C,releaseProgram:T,releaseShaderCache:w,programs:l,dispose:z}}function rp(){let i=new WeakMap;function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function e(r){i.delete(r)}function n(r,o,a){i.get(r)[o]=a}function s(){i=new WeakMap}return{get:t,remove:e,update:n,dispose:s}}function ap(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Go(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Wo(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(d,f,m,_,x,p){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:x,group:p},i[t]=u):(u.id=d.id,u.object=d,u.geometry=f,u.material=m,u.groupOrder=_,u.renderOrder=d.renderOrder,u.z=x,u.group=p),t++,u}function a(d,f,m,_,x,p){let u=o(d,f,m,_,x,p);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function c(d,f,m,_,x,p){let u=o(d,f,m,_,x,p);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function l(d,f){e.length>1&&e.sort(d||ap),n.length>1&&n.sort(f||Go),s.length>1&&s.sort(f||Go)}function h(){for(let d=t,f=i.length;d<f;d++){let m=i[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function op(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Wo,i.set(n,[o])):s>=r.length?(o=new Wo,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function cp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Nt};break;case"SpotLight":e={position:new L,direction:new L,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function lp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var hp=0;function up(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function dp(i,t){let e=new cp,n=lp(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new L);let r=new L,o=new Jt,a=new Jt;function c(h,d){let f=0,m=0,_=0;for(let H=0;H<9;H++)s.probe[H].set(0,0,0);let x=0,p=0,u=0,S=0,g=0,A=0,C=0,T=0,w=0,z=0,y=0;h.sort(up);let E=d===!0?Math.PI:1;for(let H=0,tt=h.length;H<tt;H++){let P=h[H],U=P.color,G=P.intensity,q=P.distance,X=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)f+=U.r*G*E,m+=U.g*G*E,_+=U.b*G*E;else if(P.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(P.sh.coefficients[W],G);y++}else if(P.isDirectionalLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*E),P.castShadow){let $=P.shadow,j=n.get(P);j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,s.directionalShadow[x]=j,s.directionalShadowMap[x]=X,s.directionalShadowMatrix[x]=P.shadow.matrix,A++}s.directional[x]=W,x++}else if(P.isSpotLight){let W=e.get(P);W.position.setFromMatrixPosition(P.matrixWorld),W.color.copy(U).multiplyScalar(G*E),W.distance=q,W.coneCos=Math.cos(P.angle),W.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),W.decay=P.decay,s.spot[u]=W;let $=P.shadow;if(P.map&&(s.spotLightMap[w]=P.map,w++,$.updateMatrices(P),P.castShadow&&z++),s.spotLightMatrix[u]=$.matrix,P.castShadow){let j=n.get(P);j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,s.spotShadow[u]=j,s.spotShadowMap[u]=X,T++}u++}else if(P.isRectAreaLight){let W=e.get(P);W.color.copy(U).multiplyScalar(G),W.halfWidth.set(P.width*.5,0,0),W.halfHeight.set(0,P.height*.5,0),s.rectArea[S]=W,S++}else if(P.isPointLight){let W=e.get(P);if(W.color.copy(P.color).multiplyScalar(P.intensity*E),W.distance=P.distance,W.decay=P.decay,P.castShadow){let $=P.shadow,j=n.get(P);j.shadowBias=$.bias,j.shadowNormalBias=$.normalBias,j.shadowRadius=$.radius,j.shadowMapSize=$.mapSize,j.shadowCameraNear=$.camera.near,j.shadowCameraFar=$.camera.far,s.pointShadow[p]=j,s.pointShadowMap[p]=X,s.pointShadowMatrix[p]=P.shadow.matrix,C++}s.point[p]=W,p++}else if(P.isHemisphereLight){let W=e.get(P);W.skyColor.copy(P.color).multiplyScalar(G*E),W.groundColor.copy(P.groundColor).multiplyScalar(G*E),s.hemi[g]=W,g++}}S>0&&(t.isWebGL2?i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=nt.LTC_FLOAT_1,s.rectAreaLTC2=nt.LTC_FLOAT_2):(s.rectAreaLTC1=nt.LTC_HALF_1,s.rectAreaLTC2=nt.LTC_HALF_2):i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=nt.LTC_FLOAT_1,s.rectAreaLTC2=nt.LTC_FLOAT_2):i.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=nt.LTC_HALF_1,s.rectAreaLTC2=nt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=_;let B=s.hash;(B.directionalLength!==x||B.pointLength!==p||B.spotLength!==u||B.rectAreaLength!==S||B.hemiLength!==g||B.numDirectionalShadows!==A||B.numPointShadows!==C||B.numSpotShadows!==T||B.numSpotMaps!==w||B.numLightProbes!==y)&&(s.directional.length=x,s.spot.length=u,s.rectArea.length=S,s.point.length=p,s.hemi.length=g,s.directionalShadow.length=A,s.directionalShadowMap.length=A,s.pointShadow.length=C,s.pointShadowMap.length=C,s.spotShadow.length=T,s.spotShadowMap.length=T,s.directionalShadowMatrix.length=A,s.pointShadowMatrix.length=C,s.spotLightMatrix.length=T+w-z,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=z,s.numLightProbes=y,B.directionalLength=x,B.pointLength=p,B.spotLength=u,B.rectAreaLength=S,B.hemiLength=g,B.numDirectionalShadows=A,B.numPointShadows=C,B.numSpotShadows=T,B.numSpotMaps=w,B.numLightProbes=y,s.version=hp++)}function l(h,d){let f=0,m=0,_=0,x=0,p=0,u=d.matrixWorldInverse;for(let S=0,g=h.length;S<g;S++){let A=h[S];if(A.isDirectionalLight){let C=s.directional[f];C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(u),f++}else if(A.isSpotLight){let C=s.spot[_];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(u),C.direction.setFromMatrixPosition(A.matrixWorld),r.setFromMatrixPosition(A.target.matrixWorld),C.direction.sub(r),C.direction.transformDirection(u),_++}else if(A.isRectAreaLight){let C=s.rectArea[x];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(u),a.identity(),o.copy(A.matrixWorld),o.premultiply(u),a.extractRotation(o),C.halfWidth.set(A.width*.5,0,0),C.halfHeight.set(0,A.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),x++}else if(A.isPointLight){let C=s.point[m];C.position.setFromMatrixPosition(A.matrixWorld),C.position.applyMatrix4(u),m++}else if(A.isHemisphereLight){let C=s.hemi[p];C.direction.setFromMatrixPosition(A.matrixWorld),C.direction.transformDirection(u),p++}}}return{setup:c,setupView:l,state:s}}function Xo(i,t){let e=new dp(i,t),n=[],s=[];function r(){n.length=0,s.length=0}function o(d){n.push(d)}function a(d){s.push(d)}function c(d){e.setup(n,d)}function l(d){e.setupView(n,d)}return{init:r,state:{lightsArray:n,shadowsArray:s,lights:e},setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function fp(i,t){let e=new WeakMap;function n(r,o=0){let a=e.get(r),c;return a===void 0?(c=new Xo(i,t),e.set(r,[c])):o>=a.length?(c=new Xo(i,t),a.push(c)):c=a[o],c}function s(){e=new WeakMap}return{get:n,dispose:s}}var Xr=class extends on{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},qr=class extends on{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},pp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,mp=`uniform sampler2D shadow_pass;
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
}`;function gp(i,t,e){let n=new Ai,s=new Vt,r=new Vt,o=new he,a=new Xr({depthPacking:yl}),c=new qr,l={},h=e.maxTextureSize,d={[qe]:me,[me]:qe,[Fe]:Fe},f=new He({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:pp,fragmentShader:mp}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new be;_.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Te(_,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ic;let u=this.type;this.render=function(T,w,z){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||T.length===0)return;let y=i.getRenderTarget(),E=i.getActiveCubeFace(),B=i.getActiveMipmapLevel(),H=i.state;H.setBlending(gn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let tt=u!==tn&&this.type===tn,P=u===tn&&this.type!==tn;for(let U=0,G=T.length;U<G;U++){let q=T[U],X=q.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let W=X.getFrameExtents();if(s.multiply(W),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,X.mapSize.y=r.y)),X.map===null||tt===!0||P===!0){let j=this.type!==tn?{minFilter:ye,magFilter:ye}:{};X.map!==null&&X.map.dispose(),X.map=new ke(s.x,s.y,j),X.map.texture.name=q.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let $=X.getViewportCount();for(let j=0;j<$;j++){let ct=X.getViewport(j);o.set(r.x*ct.x,r.y*ct.y,r.x*ct.z,r.y*ct.w),H.viewport(o),X.updateMatrices(q,j),n=X.getFrustum(),A(w,z,X.camera,q,this.type)}X.isPointLightShadow!==!0&&this.type===tn&&S(X,z),X.needsUpdate=!1}u=this.type,p.needsUpdate=!1,i.setRenderTarget(y,E,B)};function S(T,w){let z=t.update(x);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,m.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ke(s.x,s.y)),f.uniforms.shadow_pass.value=T.map.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(w,null,z,f,x,null),m.uniforms.shadow_pass.value=T.mapPass.texture,m.uniforms.resolution.value=T.mapSize,m.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(w,null,z,m,x,null)}function g(T,w,z,y){let E=null,B=z.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(B!==void 0)E=B;else if(E=z.isPointLight===!0?c:a,i.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let H=E.uuid,tt=w.uuid,P=l[H];P===void 0&&(P={},l[H]=P);let U=P[tt];U===void 0&&(U=E.clone(),P[tt]=U,w.addEventListener("dispose",C)),E=U}if(E.visible=w.visible,E.wireframe=w.wireframe,y===tn?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:d[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,z.isPointLight===!0&&E.isMeshDistanceMaterial===!0){let H=i.properties.get(E);H.light=z}return E}function A(T,w,z,y,E){if(T.visible===!1)return;if(T.layers.test(w.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&E===tn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,T.matrixWorld);let tt=t.update(T),P=T.material;if(Array.isArray(P)){let U=tt.groups;for(let G=0,q=U.length;G<q;G++){let X=U[G],W=P[X.materialIndex];if(W&&W.visible){let $=g(T,W,y,E);T.onBeforeShadow(i,T,w,z,tt,$,X),i.renderBufferDirect(z,null,tt,$,T,X),T.onAfterShadow(i,T,w,z,tt,$,X)}}}else if(P.visible){let U=g(T,P,y,E);T.onBeforeShadow(i,T,w,z,tt,U,null),i.renderBufferDirect(z,null,tt,U,T,null),T.onAfterShadow(i,T,w,z,tt,U,null)}}let H=T.children;for(let tt=0,P=H.length;tt<P;tt++)A(H[tt],w,z,y,E)}function C(T){T.target.removeEventListener("dispose",C);for(let z in l){let y=l[z],E=T.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}function _p(i,t,e){let n=e.isWebGL2;function s(){let R=!1,it=new he,st=null,St=new he(0,0,0,0);return{setMask:function(xt){st!==xt&&!R&&(i.colorMask(xt,xt,xt,xt),st=xt)},setLocked:function(xt){R=xt},setClear:function(xt,Xt,qt,oe,_e){_e===!0&&(xt*=oe,Xt*=oe,qt*=oe),it.set(xt,Xt,qt,oe),St.equals(it)===!1&&(i.clearColor(xt,Xt,qt,oe),St.copy(it))},reset:function(){R=!1,st=null,St.set(-1,0,0,0)}}}function r(){let R=!1,it=null,st=null,St=null;return{setTest:function(xt){xt?Ct(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(xt){it!==xt&&!R&&(i.depthMask(xt),it=xt)},setFunc:function(xt){if(st!==xt){switch(xt){case Jc:i.depthFunc(i.NEVER);break;case $c:i.depthFunc(i.ALWAYS);break;case Kc:i.depthFunc(i.LESS);break;case os:i.depthFunc(i.LEQUAL);break;case Qc:i.depthFunc(i.EQUAL);break;case jc:i.depthFunc(i.GEQUAL);break;case tl:i.depthFunc(i.GREATER);break;case el:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=xt}},setLocked:function(xt){R=xt},setClear:function(xt){St!==xt&&(i.clearDepth(xt),St=xt)},reset:function(){R=!1,it=null,st=null,St=null}}}function o(){let R=!1,it=null,st=null,St=null,xt=null,Xt=null,qt=null,oe=null,_e=null;return{setTest:function(Yt){R||(Yt?Ct(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(Yt){it!==Yt&&!R&&(i.stencilMask(Yt),it=Yt)},setFunc:function(Yt,xe,We){(st!==Yt||St!==xe||xt!==We)&&(i.stencilFunc(Yt,xe,We),st=Yt,St=xe,xt=We)},setOp:function(Yt,xe,We){(Xt!==Yt||qt!==xe||oe!==We)&&(i.stencilOp(Yt,xe,We),Xt=Yt,qt=xe,oe=We)},setLocked:function(Yt){R=Yt},setClear:function(Yt){_e!==Yt&&(i.clearStencil(Yt),_e=Yt)},reset:function(){R=!1,it=null,st=null,St=null,xt=null,Xt=null,qt=null,oe=null,_e=null}}}let a=new s,c=new r,l=new o,h=new WeakMap,d=new WeakMap,f={},m={},_=new WeakMap,x=[],p=null,u=!1,S=null,g=null,A=null,C=null,T=null,w=null,z=null,y=new Nt(0,0,0),E=0,B=!1,H=null,tt=null,P=null,U=null,G=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),X=!1,W=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec($)[1]),X=W>=1):$.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),X=W>=2);let j=null,ct={},k=i.getParameter(i.SCISSOR_BOX),Y=i.getParameter(i.VIEWPORT),at=new he().fromArray(k),mt=new he().fromArray(Y);function pt(R,it,st,St){let xt=new Uint8Array(4),Xt=i.createTexture();i.bindTexture(R,Xt),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let qt=0;qt<st;qt++)n&&(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)?i.texImage3D(it,0,i.RGBA,1,1,St,0,i.RGBA,i.UNSIGNED_BYTE,xt):i.texImage2D(it+qt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,xt);return Xt}let wt={};wt[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),wt[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(wt[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),wt[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),c.setClear(1),l.setClear(0),Ct(i.DEPTH_TEST),c.setFunc(os),It(!1),b(ba),Ct(i.CULL_FACE),ut(gn);function Ct(R){f[R]!==!0&&(i.enable(R),f[R]=!0)}function Mt(R){f[R]!==!1&&(i.disable(R),f[R]=!1)}function kt(R,it){return m[R]!==it?(i.bindFramebuffer(R,it),m[R]=it,n&&(R===i.DRAW_FRAMEBUFFER&&(m[i.FRAMEBUFFER]=it),R===i.FRAMEBUFFER&&(m[i.DRAW_FRAMEBUFFER]=it)),!0):!1}function D(R,it){let st=x,St=!1;if(R)if(st=_.get(it),st===void 0&&(st=[],_.set(it,st)),R.isWebGLMultipleRenderTargets){let xt=R.texture;if(st.length!==xt.length||st[0]!==i.COLOR_ATTACHMENT0){for(let Xt=0,qt=xt.length;Xt<qt;Xt++)st[Xt]=i.COLOR_ATTACHMENT0+Xt;st.length=xt.length,St=!0}}else st[0]!==i.COLOR_ATTACHMENT0&&(st[0]=i.COLOR_ATTACHMENT0,St=!0);else st[0]!==i.BACK&&(st[0]=i.BACK,St=!0);St&&(e.isWebGL2?i.drawBuffers(st):t.get("WEBGL_draw_buffers").drawBuffersWEBGL(st))}function ge(R){return p!==R?(i.useProgram(R),p=R,!0):!1}let _t={[wn]:i.FUNC_ADD,[Dc]:i.FUNC_SUBTRACT,[Nc]:i.FUNC_REVERSE_SUBTRACT};if(n)_t[wa]=i.MIN,_t[Ra]=i.MAX;else{let R=t.get("EXT_blend_minmax");R!==null&&(_t[wa]=R.MIN_EXT,_t[Ra]=R.MAX_EXT)}let At={[Oc]:i.ZERO,[Fc]:i.ONE,[Bc]:i.SRC_COLOR,[Tr]:i.SRC_ALPHA,[Wc]:i.SRC_ALPHA_SATURATE,[Hc]:i.DST_COLOR,[Vc]:i.DST_ALPHA,[zc]:i.ONE_MINUS_SRC_COLOR,[wr]:i.ONE_MINUS_SRC_ALPHA,[Gc]:i.ONE_MINUS_DST_COLOR,[kc]:i.ONE_MINUS_DST_ALPHA,[Xc]:i.CONSTANT_COLOR,[qc]:i.ONE_MINUS_CONSTANT_COLOR,[Yc]:i.CONSTANT_ALPHA,[Zc]:i.ONE_MINUS_CONSTANT_ALPHA};function ut(R,it,st,St,xt,Xt,qt,oe,_e,Yt){if(R===gn){u===!0&&(Mt(i.BLEND),u=!1);return}if(u===!1&&(Ct(i.BLEND),u=!0),R!==Uc){if(R!==S||Yt!==B){if((g!==wn||T!==wn)&&(i.blendEquation(i.FUNC_ADD),g=wn,T=wn),Yt)switch(R){case ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFunc(i.ONE,i.ONE);break;case Aa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ta:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ea:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Aa:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Ta:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}A=null,C=null,w=null,z=null,y.set(0,0,0),E=0,S=R,B=Yt}return}xt=xt||it,Xt=Xt||st,qt=qt||St,(it!==g||xt!==T)&&(i.blendEquationSeparate(_t[it],_t[xt]),g=it,T=xt),(st!==A||St!==C||Xt!==w||qt!==z)&&(i.blendFuncSeparate(At[st],At[St],At[Xt],At[qt]),A=st,C=St,w=Xt,z=qt),(oe.equals(y)===!1||_e!==E)&&(i.blendColor(oe.r,oe.g,oe.b,_e),y.copy(oe),E=_e),S=R,B=!1}function Qt(R,it){R.side===Fe?Mt(i.CULL_FACE):Ct(i.CULL_FACE);let st=R.side===me;it&&(st=!st),It(st),R.blending===ei&&R.transparent===!1?ut(gn):ut(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),c.setFunc(R.depthFunc),c.setTest(R.depthTest),c.setMask(R.depthWrite),a.setMask(R.colorWrite);let St=R.stencilWrite;l.setTest(St),St&&(l.setMask(R.stencilWriteMask),l.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),l.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),O(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?Ct(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function It(R){H!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),H=R)}function b(R){R!==Pc?(Ct(i.CULL_FACE),R!==tt&&(R===ba?i.cullFace(i.BACK):R===Lc?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),tt=R}function v(R){R!==P&&(X&&i.lineWidth(R),P=R)}function O(R,it,st){R?(Ct(i.POLYGON_OFFSET_FILL),(U!==it||G!==st)&&(i.polygonOffset(it,st),U=it,G=st)):Mt(i.POLYGON_OFFSET_FILL)}function K(R){R?Ct(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function J(R){R===void 0&&(R=i.TEXTURE0+q-1),j!==R&&(i.activeTexture(R),j=R)}function Q(R,it,st){st===void 0&&(j===null?st=i.TEXTURE0+q-1:st=j);let St=ct[st];St===void 0&&(St={type:void 0,texture:void 0},ct[st]=St),(St.type!==R||St.texture!==it)&&(j!==st&&(i.activeTexture(st),j=st),i.bindTexture(R,it||wt[R]),St.type=R,St.texture=it)}function dt(){let R=ct[j];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function rt(){try{i.compressedTexImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function lt(){try{i.compressedTexImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function yt(){try{i.texSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ut(){try{i.texSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Z(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Gt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function zt(){try{i.texStorage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Et(){try{i.texStorage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function gt(){try{i.texImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ht(){try{i.texImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Pt(R){at.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),at.copy(R))}function Ht(R){mt.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),mt.copy(R))}function te(R,it){let st=d.get(it);st===void 0&&(st=new WeakMap,d.set(it,st));let St=st.get(R);St===void 0&&(St=i.getUniformBlockIndex(it,R.name),st.set(R,St))}function Ot(R,it){let St=d.get(it).get(R);h.get(it)!==St&&(i.uniformBlockBinding(it,St,R.__bindingPointIndex),h.set(it,St))}function et(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),n===!0&&(i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null)),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},j=null,ct={},m={},_=new WeakMap,x=[],p=null,u=!1,S=null,g=null,A=null,C=null,T=null,w=null,z=null,y=new Nt(0,0,0),E=0,B=!1,H=null,tt=null,P=null,U=null,G=null,at.set(0,0,i.canvas.width,i.canvas.height),mt.set(0,0,i.canvas.width,i.canvas.height),a.reset(),c.reset(),l.reset()}return{buffers:{color:a,depth:c,stencil:l},enable:Ct,disable:Mt,bindFramebuffer:kt,drawBuffers:D,useProgram:ge,setBlending:ut,setMaterial:Qt,setFlipSided:It,setCullFace:b,setLineWidth:v,setPolygonOffset:O,setScissorTest:K,activeTexture:J,bindTexture:Q,unbindTexture:dt,compressedTexImage2D:rt,compressedTexImage3D:lt,texImage2D:gt,texImage3D:ht,updateUBOMapping:te,uniformBlockBinding:Ot,texStorage2D:zt,texStorage3D:Et,texSubImage2D:yt,texSubImage3D:Ut,compressedTexSubImage2D:Z,compressedTexSubImage3D:Gt,scissor:Pt,viewport:Ht,reset:et}}function xp(i,t,e,n,s,r,o){let a=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new WeakMap,d,f=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function _(b,v){return m?new OffscreenCanvas(b,v):ps("canvas")}function x(b,v,O,K){let J=1;if((b.width>K||b.height>K)&&(J=K/Math.max(b.width,b.height)),J<1||v===!0)if(typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&b instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&b instanceof ImageBitmap){let Q=v?Dr:Math.floor,dt=Q(J*b.width),rt=Q(J*b.height);d===void 0&&(d=_(dt,rt));let lt=O?_(dt,rt):d;return lt.width=dt,lt.height=rt,lt.getContext("2d").drawImage(b,0,0,dt,rt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+dt+"x"+rt+")."),lt}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function p(b){return oo(b.width)&&oo(b.height)}function u(b){return a?!1:b.wrapS!==Be||b.wrapT!==Be||b.minFilter!==ye&&b.minFilter!==Ie}function S(b,v){return b.generateMipmaps&&v&&b.minFilter!==ye&&b.minFilter!==Ie}function g(b){i.generateMipmap(b)}function A(b,v,O,K,J=!1){if(a===!1)return v;if(b!==null){if(i[b]!==void 0)return i[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let Q=v;if(v===i.RED&&(O===i.FLOAT&&(Q=i.R32F),O===i.HALF_FLOAT&&(Q=i.R16F),O===i.UNSIGNED_BYTE&&(Q=i.R8)),v===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(Q=i.R8UI),O===i.UNSIGNED_SHORT&&(Q=i.R16UI),O===i.UNSIGNED_INT&&(Q=i.R32UI),O===i.BYTE&&(Q=i.R8I),O===i.SHORT&&(Q=i.R16I),O===i.INT&&(Q=i.R32I)),v===i.RG&&(O===i.FLOAT&&(Q=i.RG32F),O===i.HALF_FLOAT&&(Q=i.RG16F),O===i.UNSIGNED_BYTE&&(Q=i.RG8)),v===i.RGBA){let dt=J?hs:Wt.getTransfer(K);O===i.FLOAT&&(Q=i.RGBA32F),O===i.HALF_FLOAT&&(Q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(Q=dt===Zt?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(Q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(Q=i.RGB5_A1)}return(Q===i.R16F||Q===i.R32F||Q===i.RG16F||Q===i.RG32F||Q===i.RGBA16F||Q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Q}function C(b,v,O){return S(b,O)===!0||b.isFramebufferTexture&&b.minFilter!==ye&&b.minFilter!==Ie?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function T(b){return b===ye||b===Ca||b===Ys?i.NEAREST:i.LINEAR}function w(b){let v=b.target;v.removeEventListener("dispose",w),y(v),v.isVideoTexture&&h.delete(v)}function z(b){let v=b.target;v.removeEventListener("dispose",z),B(v)}function y(b){let v=n.get(b);if(v.__webglInit===void 0)return;let O=b.source,K=f.get(O);if(K){let J=K[v.__cacheKey];J.usedTimes--,J.usedTimes===0&&E(b),Object.keys(K).length===0&&f.delete(O)}n.remove(b)}function E(b){let v=n.get(b);i.deleteTexture(v.__webglTexture);let O=b.source,K=f.get(O);delete K[v.__cacheKey],o.memory.textures--}function B(b){let v=b.texture,O=n.get(b),K=n.get(v);if(K.__webglTexture!==void 0&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(O.__webglFramebuffer[J]))for(let Q=0;Q<O.__webglFramebuffer[J].length;Q++)i.deleteFramebuffer(O.__webglFramebuffer[J][Q]);else i.deleteFramebuffer(O.__webglFramebuffer[J]);O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer[J])}else{if(Array.isArray(O.__webglFramebuffer))for(let J=0;J<O.__webglFramebuffer.length;J++)i.deleteFramebuffer(O.__webglFramebuffer[J]);else i.deleteFramebuffer(O.__webglFramebuffer);if(O.__webglDepthbuffer&&i.deleteRenderbuffer(O.__webglDepthbuffer),O.__webglMultisampledFramebuffer&&i.deleteFramebuffer(O.__webglMultisampledFramebuffer),O.__webglColorRenderbuffer)for(let J=0;J<O.__webglColorRenderbuffer.length;J++)O.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(O.__webglColorRenderbuffer[J]);O.__webglDepthRenderbuffer&&i.deleteRenderbuffer(O.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let J=0,Q=v.length;J<Q;J++){let dt=n.get(v[J]);dt.__webglTexture&&(i.deleteTexture(dt.__webglTexture),o.memory.textures--),n.remove(v[J])}n.remove(v),n.remove(b)}let H=0;function tt(){H=0}function P(){let b=H;return b>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+s.maxTextures),H+=1,b}function U(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function G(b,v){let O=n.get(b);if(b.isVideoTexture&&Qt(b),b.isRenderTargetTexture===!1&&b.version>0&&O.__version!==b.version){let K=b.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{at(O,b,v);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+v)}function q(b,v){let O=n.get(b);if(b.version>0&&O.__version!==b.version){at(O,b,v);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+v)}function X(b,v){let O=n.get(b);if(b.version>0&&O.__version!==b.version){at(O,b,v);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+v)}function W(b,v){let O=n.get(b);if(b.version>0&&O.__version!==b.version){mt(O,b,v);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+v)}let $={[Pr]:i.REPEAT,[Be]:i.CLAMP_TO_EDGE,[Lr]:i.MIRRORED_REPEAT},j={[ye]:i.NEAREST,[Ca]:i.NEAREST_MIPMAP_NEAREST,[Ys]:i.NEAREST_MIPMAP_LINEAR,[Ie]:i.LINEAR,[hl]:i.LINEAR_MIPMAP_NEAREST,[Si]:i.LINEAR_MIPMAP_LINEAR},ct={[Sl]:i.NEVER,[Rl]:i.ALWAYS,[bl]:i.LESS,[pc]:i.LEQUAL,[El]:i.EQUAL,[wl]:i.GEQUAL,[Al]:i.GREATER,[Tl]:i.NOTEQUAL};function k(b,v,O){if(O?(i.texParameteri(b,i.TEXTURE_WRAP_S,$[v.wrapS]),i.texParameteri(b,i.TEXTURE_WRAP_T,$[v.wrapT]),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,$[v.wrapR]),i.texParameteri(b,i.TEXTURE_MAG_FILTER,j[v.magFilter]),i.texParameteri(b,i.TEXTURE_MIN_FILTER,j[v.minFilter])):(i.texParameteri(b,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(b,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE),(b===i.TEXTURE_3D||b===i.TEXTURE_2D_ARRAY)&&i.texParameteri(b,i.TEXTURE_WRAP_R,i.CLAMP_TO_EDGE),(v.wrapS!==Be||v.wrapT!==Be)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),i.texParameteri(b,i.TEXTURE_MAG_FILTER,T(v.magFilter)),i.texParameteri(b,i.TEXTURE_MIN_FILTER,T(v.minFilter)),v.minFilter!==ye&&v.minFilter!==Ie&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(i.texParameteri(b,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(b,i.TEXTURE_COMPARE_FUNC,ct[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){let K=t.get("EXT_texture_filter_anisotropic");if(v.magFilter===ye||v.minFilter!==Ys&&v.minFilter!==Si||v.type===pn&&t.has("OES_texture_float_linear")===!1||a===!1&&v.type===bi&&t.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||n.get(v).__currentAnisotropy)&&(i.texParameterf(b,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy)}}function Y(b,v){let O=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",w));let K=v.source,J=f.get(K);J===void 0&&(J={},f.set(K,J));let Q=U(v);if(Q!==b.__cacheKey){J[Q]===void 0&&(J[Q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),J[Q].usedTimes++;let dt=J[b.__cacheKey];dt!==void 0&&(J[b.__cacheKey].usedTimes--,dt.usedTimes===0&&E(v)),b.__cacheKey=Q,b.__webglTexture=J[Q].texture}return O}function at(b,v,O){let K=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=i.TEXTURE_3D);let J=Y(b,v),Q=v.source;e.bindTexture(K,b.__webglTexture,i.TEXTURE0+O);let dt=n.get(Q);if(Q.version!==dt.__version||J===!0){e.activeTexture(i.TEXTURE0+O);let rt=Wt.getPrimaries(Wt.workingColorSpace),lt=v.colorSpace===Ue?null:Wt.getPrimaries(v.colorSpace),yt=v.colorSpace===Ue||rt===lt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Ut=u(v)&&p(v.image)===!1,Z=x(v.image,Ut,!1,s.maxTextureSize);Z=It(v,Z);let Gt=p(Z)||a,zt=r.convert(v.format,v.colorSpace),Et=r.convert(v.type),gt=A(v.internalFormat,zt,Et,v.colorSpace,v.isVideoTexture);k(K,v,Gt);let ht,Pt=v.mipmaps,Ht=a&&v.isVideoTexture!==!0&&gt!==uc,te=dt.__version===void 0||J===!0,Ot=C(v,Z,Gt);if(v.isDepthTexture)gt=i.DEPTH_COMPONENT,a?v.type===pn?gt=i.DEPTH_COMPONENT32F:v.type===fn?gt=i.DEPTH_COMPONENT24:v.type===Cn?gt=i.DEPTH24_STENCIL8:gt=i.DEPTH_COMPONENT16:v.type===pn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===Pn&&gt===i.DEPTH_COMPONENT&&v.type!==da&&v.type!==fn&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=fn,Et=r.convert(v.type)),v.format===ai&&gt===i.DEPTH_COMPONENT&&(gt=i.DEPTH_STENCIL,v.type!==Cn&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=Cn,Et=r.convert(v.type))),te&&(Ht?e.texStorage2D(i.TEXTURE_2D,1,gt,Z.width,Z.height):e.texImage2D(i.TEXTURE_2D,0,gt,Z.width,Z.height,0,zt,Et,null));else if(v.isDataTexture)if(Pt.length>0&&Gt){Ht&&te&&e.texStorage2D(i.TEXTURE_2D,Ot,gt,Pt[0].width,Pt[0].height);for(let et=0,R=Pt.length;et<R;et++)ht=Pt[et],Ht?e.texSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,zt,Et,ht.data):e.texImage2D(i.TEXTURE_2D,et,gt,ht.width,ht.height,0,zt,Et,ht.data);v.generateMipmaps=!1}else Ht?(te&&e.texStorage2D(i.TEXTURE_2D,Ot,gt,Z.width,Z.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,Z.width,Z.height,zt,Et,Z.data)):e.texImage2D(i.TEXTURE_2D,0,gt,Z.width,Z.height,0,zt,Et,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ht&&te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,gt,Pt[0].width,Pt[0].height,Z.depth);for(let et=0,R=Pt.length;et<R;et++)ht=Pt[et],v.format!==ze?zt!==null?Ht?e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,Z.depth,zt,ht.data,0,0):e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,et,gt,ht.width,ht.height,Z.depth,0,ht.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?e.texSubImage3D(i.TEXTURE_2D_ARRAY,et,0,0,0,ht.width,ht.height,Z.depth,zt,Et,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,et,gt,ht.width,ht.height,Z.depth,0,zt,Et,ht.data)}else{Ht&&te&&e.texStorage2D(i.TEXTURE_2D,Ot,gt,Pt[0].width,Pt[0].height);for(let et=0,R=Pt.length;et<R;et++)ht=Pt[et],v.format!==ze?zt!==null?Ht?e.compressedTexSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,zt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,et,gt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?e.texSubImage2D(i.TEXTURE_2D,et,0,0,ht.width,ht.height,zt,Et,ht.data):e.texImage2D(i.TEXTURE_2D,et,gt,ht.width,ht.height,0,zt,Et,ht.data)}else if(v.isDataArrayTexture)Ht?(te&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Ot,gt,Z.width,Z.height,Z.depth),e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,zt,Et,Z.data)):e.texImage3D(i.TEXTURE_2D_ARRAY,0,gt,Z.width,Z.height,Z.depth,0,zt,Et,Z.data);else if(v.isData3DTexture)Ht?(te&&e.texStorage3D(i.TEXTURE_3D,Ot,gt,Z.width,Z.height,Z.depth),e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,zt,Et,Z.data)):e.texImage3D(i.TEXTURE_3D,0,gt,Z.width,Z.height,Z.depth,0,zt,Et,Z.data);else if(v.isFramebufferTexture){if(te)if(Ht)e.texStorage2D(i.TEXTURE_2D,Ot,gt,Z.width,Z.height);else{let et=Z.width,R=Z.height;for(let it=0;it<Ot;it++)e.texImage2D(i.TEXTURE_2D,it,gt,et,R,0,zt,Et,null),et>>=1,R>>=1}}else if(Pt.length>0&&Gt){Ht&&te&&e.texStorage2D(i.TEXTURE_2D,Ot,gt,Pt[0].width,Pt[0].height);for(let et=0,R=Pt.length;et<R;et++)ht=Pt[et],Ht?e.texSubImage2D(i.TEXTURE_2D,et,0,0,zt,Et,ht):e.texImage2D(i.TEXTURE_2D,et,gt,zt,Et,ht);v.generateMipmaps=!1}else Ht?(te&&e.texStorage2D(i.TEXTURE_2D,Ot,gt,Z.width,Z.height),e.texSubImage2D(i.TEXTURE_2D,0,0,0,zt,Et,Z)):e.texImage2D(i.TEXTURE_2D,0,gt,zt,Et,Z);S(v,Gt)&&g(K),dt.__version=Q.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function mt(b,v,O){if(v.image.length!==6)return;let K=Y(b,v),J=v.source;e.bindTexture(i.TEXTURE_CUBE_MAP,b.__webglTexture,i.TEXTURE0+O);let Q=n.get(J);if(J.version!==Q.__version||K===!0){e.activeTexture(i.TEXTURE0+O);let dt=Wt.getPrimaries(Wt.workingColorSpace),rt=v.colorSpace===Ue?null:Wt.getPrimaries(v.colorSpace),lt=v.colorSpace===Ue||dt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,lt);let yt=v.isCompressedTexture||v.image[0].isCompressedTexture,Ut=v.image[0]&&v.image[0].isDataTexture,Z=[];for(let et=0;et<6;et++)!yt&&!Ut?Z[et]=x(v.image[et],!1,!0,s.maxCubemapSize):Z[et]=Ut?v.image[et].image:v.image[et],Z[et]=It(v,Z[et]);let Gt=Z[0],zt=p(Gt)||a,Et=r.convert(v.format,v.colorSpace),gt=r.convert(v.type),ht=A(v.internalFormat,Et,gt,v.colorSpace),Pt=a&&v.isVideoTexture!==!0,Ht=Q.__version===void 0||K===!0,te=C(v,Gt,zt);k(i.TEXTURE_CUBE_MAP,v,zt);let Ot;if(yt){Pt&&Ht&&e.texStorage2D(i.TEXTURE_CUBE_MAP,te,ht,Gt.width,Gt.height);for(let et=0;et<6;et++){Ot=Z[et].mipmaps;for(let R=0;R<Ot.length;R++){let it=Ot[R];v.format!==ze?Et!==null?Pt?e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R,0,0,it.width,it.height,Et,it.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R,ht,it.width,it.height,0,it.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R,0,0,it.width,it.height,Et,gt,it.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R,ht,it.width,it.height,0,Et,gt,it.data)}}}else{Ot=v.mipmaps,Pt&&Ht&&(Ot.length>0&&te++,e.texStorage2D(i.TEXTURE_CUBE_MAP,te,ht,Z[0].width,Z[0].height));for(let et=0;et<6;et++)if(Ut){Pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Z[et].width,Z[et].height,Et,gt,Z[et].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ht,Z[et].width,Z[et].height,0,Et,gt,Z[et].data);for(let R=0;R<Ot.length;R++){let st=Ot[R].image[et].image;Pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R+1,0,0,st.width,st.height,Et,gt,st.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R+1,ht,st.width,st.height,0,Et,gt,st.data)}}else{Pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,Et,gt,Z[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,ht,Et,gt,Z[et]);for(let R=0;R<Ot.length;R++){let it=Ot[R];Pt?e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R+1,0,0,Et,gt,it.image[et]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+et,R+1,ht,Et,gt,it.image[et])}}}S(v,zt)&&g(i.TEXTURE_CUBE_MAP),Q.__version=J.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function pt(b,v,O,K,J,Q){let dt=r.convert(O.format,O.colorSpace),rt=r.convert(O.type),lt=A(O.internalFormat,dt,rt,O.colorSpace);if(!n.get(v).__hasExternalTextures){let Ut=Math.max(1,v.width>>Q),Z=Math.max(1,v.height>>Q);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,Q,lt,Ut,Z,v.depth,0,dt,rt,null):e.texImage2D(J,Q,lt,Ut,Z,0,dt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,b),ut(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,J,n.get(O).__webglTexture,0,At(v)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,J,n.get(O).__webglTexture,Q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function wt(b,v,O){if(i.bindRenderbuffer(i.RENDERBUFFER,b),v.depthBuffer&&!v.stencilBuffer){let K=a===!0?i.DEPTH_COMPONENT24:i.DEPTH_COMPONENT16;if(O||ut(v)){let J=v.depthTexture;J&&J.isDepthTexture&&(J.type===pn?K=i.DEPTH_COMPONENT32F:J.type===fn&&(K=i.DEPTH_COMPONENT24));let Q=At(v);ut(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Q,K,v.width,v.height):i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,K,v.width,v.height)}else i.renderbufferStorage(i.RENDERBUFFER,K,v.width,v.height);i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.RENDERBUFFER,b)}else if(v.depthBuffer&&v.stencilBuffer){let K=At(v);O&&ut(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,K,i.DEPTH24_STENCIL8,v.width,v.height):ut(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K,i.DEPTH24_STENCIL8,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,i.DEPTH_STENCIL,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.RENDERBUFFER,b)}else{let K=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let J=0;J<K.length;J++){let Q=K[J],dt=r.convert(Q.format,Q.colorSpace),rt=r.convert(Q.type),lt=A(Q.internalFormat,dt,rt,Q.colorSpace),yt=At(v);O&&ut(v)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,yt,lt,v.width,v.height):ut(v)?c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,yt,lt,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,lt,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ct(b,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),G(v.depthTexture,0);let K=n.get(v.depthTexture).__webglTexture,J=At(v);if(v.depthTexture.format===Pn)ut(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(v.depthTexture.format===ai)ut(v)?c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Mt(b){let v=n.get(b),O=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!v.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Ct(v.__webglFramebuffer,b)}else if(O){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]=i.createRenderbuffer(),wt(v.__webglDepthbuffer[K],b,!1)}else e.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=i.createRenderbuffer(),wt(v.__webglDepthbuffer,b,!1);e.bindFramebuffer(i.FRAMEBUFFER,null)}function kt(b,v,O){let K=n.get(b);v!==void 0&&pt(K.__webglFramebuffer,b,b.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Mt(b)}function D(b){let v=b.texture,O=n.get(b),K=n.get(v);b.addEventListener("dispose",z),b.isWebGLMultipleRenderTargets!==!0&&(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=v.version,o.memory.textures++);let J=b.isWebGLCubeRenderTarget===!0,Q=b.isWebGLMultipleRenderTargets===!0,dt=p(b)||a;if(J){O.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(a&&v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer[rt]=[];for(let lt=0;lt<v.mipmaps.length;lt++)O.__webglFramebuffer[rt][lt]=i.createFramebuffer()}else O.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(a&&v.mipmaps&&v.mipmaps.length>0){O.__webglFramebuffer=[];for(let rt=0;rt<v.mipmaps.length;rt++)O.__webglFramebuffer[rt]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Q)if(s.drawBuffers){let rt=b.texture;for(let lt=0,yt=rt.length;lt<yt;lt++){let Ut=n.get(rt[lt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=i.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&ut(b)===!1){let rt=Q?v:[v];O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let lt=0;lt<rt.length;lt++){let yt=rt[lt];O.__webglColorRenderbuffer[lt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[lt]);let Ut=r.convert(yt.format,yt.colorSpace),Z=r.convert(yt.type),Gt=A(yt.internalFormat,Ut,Z,yt.colorSpace,b.isXRRenderTarget===!0),zt=At(b);i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,Gt,b.width,b.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+lt,i.RENDERBUFFER,O.__webglColorRenderbuffer[lt])}i.bindRenderbuffer(i.RENDERBUFFER,null),b.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),wt(O.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),k(i.TEXTURE_CUBE_MAP,v,dt);for(let rt=0;rt<6;rt++)if(a&&v.mipmaps&&v.mipmaps.length>0)for(let lt=0;lt<v.mipmaps.length;lt++)pt(O.__webglFramebuffer[rt][lt],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,lt);else pt(O.__webglFramebuffer[rt],b,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);S(v,dt)&&g(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Q){let rt=b.texture;for(let lt=0,yt=rt.length;lt<yt;lt++){let Ut=rt[lt],Z=n.get(Ut);e.bindTexture(i.TEXTURE_2D,Z.__webglTexture),k(i.TEXTURE_2D,Ut,dt),pt(O.__webglFramebuffer,b,Ut,i.COLOR_ATTACHMENT0+lt,i.TEXTURE_2D,0),S(Ut,dt)&&g(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?rt=b.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(rt,K.__webglTexture),k(rt,v,dt),a&&v.mipmaps&&v.mipmaps.length>0)for(let lt=0;lt<v.mipmaps.length;lt++)pt(O.__webglFramebuffer[lt],b,v,i.COLOR_ATTACHMENT0,rt,lt);else pt(O.__webglFramebuffer,b,v,i.COLOR_ATTACHMENT0,rt,0);S(v,dt)&&g(rt),e.unbindTexture()}b.depthBuffer&&Mt(b)}function ge(b){let v=p(b)||a,O=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let K=0,J=O.length;K<J;K++){let Q=O[K];if(S(Q,v)){let dt=b.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,rt=n.get(Q).__webglTexture;e.bindTexture(dt,rt),g(dt),e.unbindTexture()}}}function _t(b){if(a&&b.samples>0&&ut(b)===!1){let v=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],O=b.width,K=b.height,J=i.COLOR_BUFFER_BIT,Q=[],dt=b.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=n.get(b),lt=b.isWebGLMultipleRenderTargets===!0;if(lt)for(let yt=0;yt<v.length;yt++)e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,rt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let yt=0;yt<v.length;yt++){Q.push(i.COLOR_ATTACHMENT0+yt),b.depthBuffer&&Q.push(dt);let Ut=rt.__ignoreDepthValues!==void 0?rt.__ignoreDepthValues:!1;if(Ut===!1&&(b.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),b.stencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),lt&&i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,rt.__webglColorRenderbuffer[yt]),Ut===!0&&(i.invalidateFramebuffer(i.READ_FRAMEBUFFER,[dt]),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[dt])),lt){let Z=n.get(v[yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Z,0)}i.blitFramebuffer(0,0,O,K,0,0,O,K,J,i.NEAREST),l&&i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Q)}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),lt)for(let yt=0;yt<v.length;yt++){e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.RENDERBUFFER,rt.__webglColorRenderbuffer[yt]);let Ut=n.get(v[yt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,rt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+yt,i.TEXTURE_2D,Ut,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,rt.__webglMultisampledFramebuffer)}}function At(b){return Math.min(s.maxSamples,b.samples)}function ut(b){let v=n.get(b);return a&&b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Qt(b){let v=o.render.frame;h.get(b)!==v&&(h.set(b,v),b.update())}function It(b,v){let O=b.colorSpace,K=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Ir||O!==sn&&O!==Ue&&(Wt.getTransfer(O)===Zt?a===!1?t.has("EXT_sRGB")===!0&&K===ze?(b.format=Ir,b.minFilter=Ie,b.generateMipmaps=!1):v=ms.sRGBToLinear(v):(K!==ze||J!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),v}this.allocateTextureUnit=P,this.resetTextureUnits=tt,this.setTexture2D=G,this.setTexture2DArray=q,this.setTexture3D=X,this.setTextureCube=W,this.rebindTextures=kt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ge,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ut}function vp(i,t,e){let n=e.isWebGL2;function s(r,o=Ue){let a,c=Wt.getTransfer(o);if(r===xn)return i.UNSIGNED_BYTE;if(r===ac)return i.UNSIGNED_SHORT_4_4_4_4;if(r===oc)return i.UNSIGNED_SHORT_5_5_5_1;if(r===ul)return i.BYTE;if(r===dl)return i.SHORT;if(r===da)return i.UNSIGNED_SHORT;if(r===rc)return i.INT;if(r===fn)return i.UNSIGNED_INT;if(r===pn)return i.FLOAT;if(r===bi)return n?i.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===fl)return i.ALPHA;if(r===ze)return i.RGBA;if(r===pl)return i.LUMINANCE;if(r===ml)return i.LUMINANCE_ALPHA;if(r===Pn)return i.DEPTH_COMPONENT;if(r===ai)return i.DEPTH_STENCIL;if(r===Ir)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===gl)return i.RED;if(r===cc)return i.RED_INTEGER;if(r===_l)return i.RG;if(r===lc)return i.RG_INTEGER;if(r===hc)return i.RGBA_INTEGER;if(r===Zs||r===Js||r===$s||r===Ks)if(c===Zt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===Zs)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Js)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===$s)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ks)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===Zs)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Js)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===$s)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ks)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Pa||r===La||r===Ia||r===Ua)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Pa)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===La)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ia)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ua)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===uc)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Da||r===Na)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Da)return c===Zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Na)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Oa||r===Fa||r===Ba||r===za||r===Va||r===ka||r===Ha||r===Ga||r===Wa||r===Xa||r===qa||r===Ya||r===Za||r===Ja)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Oa)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Fa)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ba)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===za)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Va)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ka)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Ha)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ga)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Wa)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Xa)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===qa)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ya)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Za)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ja)return c===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Qs||r===$a||r===Ka)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Qs)return c===Zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===$a)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ka)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===xl||r===Qa||r===ja||r===to)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Qs)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Qa)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ja)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===to)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Cn?n?i.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):i[r]!==void 0?i[r]:null}return{convert:s}}var Yr=class extends Me{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},mn=class extends se{constructor(){super(),this.isGroup=!0,this.type="Group"}},yp={type:"move"},Mi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,n),u=this._getHandJoint(l,x);p!==null&&(u.matrix.fromArray(p.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=p.radius),u.visible=p!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],f=h.position.distanceTo(d.position),m=.02,_=.005;l.inputState.pinching&&f>m+_?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&f<=m-_&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(yp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new mn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Zr=class extends vn{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,f=null,m=null,_=null,x=e.getContextAttributes(),p=null,u=null,S=[],g=[],A=new Vt,C=null,T=new Me;T.layers.enable(1),T.viewport=new he;let w=new Me;w.layers.enable(2),w.viewport=new he;let z=[T,w],y=new Yr;y.layers.enable(1),y.layers.enable(2);let E=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(k){let Y=S[k];return Y===void 0&&(Y=new Mi,S[k]=Y),Y.getTargetRaySpace()},this.getControllerGrip=function(k){let Y=S[k];return Y===void 0&&(Y=new Mi,S[k]=Y),Y.getGripSpace()},this.getHand=function(k){let Y=S[k];return Y===void 0&&(Y=new Mi,S[k]=Y),Y.getHandSpace()};function H(k){let Y=g.indexOf(k.inputSource);if(Y===-1)return;let at=S[Y];at!==void 0&&(at.update(k.inputSource,k.frame,l||o),at.dispatchEvent({type:k.type,data:k.inputSource}))}function tt(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",tt),s.removeEventListener("inputsourceschange",P);for(let k=0;k<S.length;k++){let Y=g[k];Y!==null&&(g[k]=null,S[k].disconnect(Y))}E=null,B=null,t.setRenderTarget(p),m=null,f=null,d=null,s=null,u=null,ct.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(k){r=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(k){a=k,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(k){l=k},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(k){if(s=k,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",tt),s.addEventListener("inputsourceschange",P),x.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(A),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let Y={antialias:s.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,Y),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),u=new ke(m.framebufferWidth,m.framebufferHeight,{format:ze,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil})}else{let Y=null,at=null,mt=null;x.depth&&(mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Y=x.stencil?ai:Pn,at=x.stencil?Cn:fn);let pt={colorFormat:e.RGBA8,depthFormat:mt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(pt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),u=new ke(f.textureWidth,f.textureHeight,{format:ze,type:xn,depthTexture:new As(f.textureWidth,f.textureHeight,at,void 0,void 0,void 0,void 0,void 0,void 0,Y),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0});let wt=t.properties.get(u);wt.__ignoreDepthValues=f.ignoreDepthValues}u.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),ct.setContext(s),ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function P(k){for(let Y=0;Y<k.removed.length;Y++){let at=k.removed[Y],mt=g.indexOf(at);mt>=0&&(g[mt]=null,S[mt].disconnect(at))}for(let Y=0;Y<k.added.length;Y++){let at=k.added[Y],mt=g.indexOf(at);if(mt===-1){for(let wt=0;wt<S.length;wt++)if(wt>=g.length){g.push(at),mt=wt;break}else if(g[wt]===null){g[wt]=at,mt=wt;break}if(mt===-1)break}let pt=S[mt];pt&&pt.connect(at)}}let U=new L,G=new L;function q(k,Y,at){U.setFromMatrixPosition(Y.matrixWorld),G.setFromMatrixPosition(at.matrixWorld);let mt=U.distanceTo(G),pt=Y.projectionMatrix.elements,wt=at.projectionMatrix.elements,Ct=pt[14]/(pt[10]-1),Mt=pt[14]/(pt[10]+1),kt=(pt[9]+1)/pt[5],D=(pt[9]-1)/pt[5],ge=(pt[8]-1)/pt[0],_t=(wt[8]+1)/wt[0],At=Ct*ge,ut=Ct*_t,Qt=mt/(-ge+_t),It=Qt*-ge;Y.matrixWorld.decompose(k.position,k.quaternion,k.scale),k.translateX(It),k.translateZ(Qt),k.matrixWorld.compose(k.position,k.quaternion,k.scale),k.matrixWorldInverse.copy(k.matrixWorld).invert();let b=Ct+Qt,v=Mt+Qt,O=At-It,K=ut+(mt-It),J=kt*Mt/v*b,Q=D*Mt/v*b;k.projectionMatrix.makePerspective(O,K,J,Q,b,v),k.projectionMatrixInverse.copy(k.projectionMatrix).invert()}function X(k,Y){Y===null?k.matrixWorld.copy(k.matrix):k.matrixWorld.multiplyMatrices(Y.matrixWorld,k.matrix),k.matrixWorldInverse.copy(k.matrixWorld).invert()}this.updateCamera=function(k){if(s===null)return;y.near=w.near=T.near=k.near,y.far=w.far=T.far=k.far,(E!==y.near||B!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),E=y.near,B=y.far);let Y=k.parent,at=y.cameras;X(y,Y);for(let mt=0;mt<at.length;mt++)X(at[mt],Y);at.length===2?q(y,T,w):y.projectionMatrix.copy(T.projectionMatrix),W(k,y,Y)};function W(k,Y,at){at===null?k.matrix.copy(Y.matrixWorld):(k.matrix.copy(at.matrixWorld),k.matrix.invert(),k.matrix.multiply(Y.matrixWorld)),k.matrix.decompose(k.position,k.quaternion,k.scale),k.updateMatrixWorld(!0),k.projectionMatrix.copy(Y.projectionMatrix),k.projectionMatrixInverse.copy(Y.projectionMatrixInverse),k.isPerspectiveCamera&&(k.fov=Ur*2*Math.atan(1/k.projectionMatrix.elements[5]),k.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(k){c=k,f!==null&&(f.fixedFoveation=k),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=k)};let $=null;function j(k,Y){if(h=Y.getViewerPose(l||o),_=Y,h!==null){let at=h.views;m!==null&&(t.setRenderTargetFramebuffer(u,m.framebuffer),t.setRenderTarget(u));let mt=!1;at.length!==y.cameras.length&&(y.cameras.length=0,mt=!0);for(let pt=0;pt<at.length;pt++){let wt=at[pt],Ct=null;if(m!==null)Ct=m.getViewport(wt);else{let kt=d.getViewSubImage(f,wt);Ct=kt.viewport,pt===0&&(t.setRenderTargetTextures(u,kt.colorTexture,f.ignoreDepthValues?void 0:kt.depthStencilTexture),t.setRenderTarget(u))}let Mt=z[pt];Mt===void 0&&(Mt=new Me,Mt.layers.enable(pt),Mt.viewport=new he,z[pt]=Mt),Mt.matrix.fromArray(wt.transform.matrix),Mt.matrix.decompose(Mt.position,Mt.quaternion,Mt.scale),Mt.projectionMatrix.fromArray(wt.projectionMatrix),Mt.projectionMatrixInverse.copy(Mt.projectionMatrix).invert(),Mt.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),pt===0&&(y.matrix.copy(Mt.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),mt===!0&&y.cameras.push(Mt)}}for(let at=0;at<S.length;at++){let mt=g[at],pt=S[at];mt!==null&&pt!==void 0&&pt.update(mt,Y,l||o)}$&&$(k,Y),Y.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Y}),_=null}let ct=new vc;ct.setAnimationLoop(j),this.setAnimationLoop=function(k){$=k},this.dispose=function(){}}};function Mp(i,t){function e(p,u){p.matrixAutoUpdate===!0&&p.updateMatrix(),u.value.copy(p.matrix)}function n(p,u){u.color.getRGB(p.fogColor.value,xc(i)),u.isFog?(p.fogNear.value=u.near,p.fogFar.value=u.far):u.isFogExp2&&(p.fogDensity.value=u.density)}function s(p,u,S,g,A){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(p,u):u.isMeshToonMaterial?(r(p,u),d(p,u)):u.isMeshPhongMaterial?(r(p,u),h(p,u)):u.isMeshStandardMaterial?(r(p,u),f(p,u),u.isMeshPhysicalMaterial&&m(p,u,A)):u.isMeshMatcapMaterial?(r(p,u),_(p,u)):u.isMeshDepthMaterial?r(p,u):u.isMeshDistanceMaterial?(r(p,u),x(p,u)):u.isMeshNormalMaterial?r(p,u):u.isLineBasicMaterial?(o(p,u),u.isLineDashedMaterial&&a(p,u)):u.isPointsMaterial?c(p,u,S,g):u.isSpriteMaterial?l(p,u):u.isShadowMaterial?(p.color.value.copy(u.color),p.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(p,u){p.opacity.value=u.opacity,u.color&&p.diffuse.value.copy(u.color),u.emissive&&p.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.bumpMap&&(p.bumpMap.value=u.bumpMap,e(u.bumpMap,p.bumpMapTransform),p.bumpScale.value=u.bumpScale,u.side===me&&(p.bumpScale.value*=-1)),u.normalMap&&(p.normalMap.value=u.normalMap,e(u.normalMap,p.normalMapTransform),p.normalScale.value.copy(u.normalScale),u.side===me&&p.normalScale.value.negate()),u.displacementMap&&(p.displacementMap.value=u.displacementMap,e(u.displacementMap,p.displacementMapTransform),p.displacementScale.value=u.displacementScale,p.displacementBias.value=u.displacementBias),u.emissiveMap&&(p.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,p.emissiveMapTransform)),u.specularMap&&(p.specularMap.value=u.specularMap,e(u.specularMap,p.specularMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest);let S=t.get(u).envMap;if(S&&(p.envMap.value=S,p.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=u.reflectivity,p.ior.value=u.ior,p.refractionRatio.value=u.refractionRatio),u.lightMap){p.lightMap.value=u.lightMap;let g=i._useLegacyLights===!0?Math.PI:1;p.lightMapIntensity.value=u.lightMapIntensity*g,e(u.lightMap,p.lightMapTransform)}u.aoMap&&(p.aoMap.value=u.aoMap,p.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,p.aoMapTransform))}function o(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform))}function a(p,u){p.dashSize.value=u.dashSize,p.totalSize.value=u.dashSize+u.gapSize,p.scale.value=u.scale}function c(p,u,S,g){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.size.value=u.size*S,p.scale.value=g*.5,u.map&&(p.map.value=u.map,e(u.map,p.uvTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function l(p,u){p.diffuse.value.copy(u.color),p.opacity.value=u.opacity,p.rotation.value=u.rotation,u.map&&(p.map.value=u.map,e(u.map,p.mapTransform)),u.alphaMap&&(p.alphaMap.value=u.alphaMap,e(u.alphaMap,p.alphaMapTransform)),u.alphaTest>0&&(p.alphaTest.value=u.alphaTest)}function h(p,u){p.specular.value.copy(u.specular),p.shininess.value=Math.max(u.shininess,1e-4)}function d(p,u){u.gradientMap&&(p.gradientMap.value=u.gradientMap)}function f(p,u){p.metalness.value=u.metalness,u.metalnessMap&&(p.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,p.metalnessMapTransform)),p.roughness.value=u.roughness,u.roughnessMap&&(p.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,p.roughnessMapTransform)),t.get(u).envMap&&(p.envMapIntensity.value=u.envMapIntensity)}function m(p,u,S){p.ior.value=u.ior,u.sheen>0&&(p.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),p.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(p.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,p.sheenColorMapTransform)),u.sheenRoughnessMap&&(p.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,p.sheenRoughnessMapTransform))),u.clearcoat>0&&(p.clearcoat.value=u.clearcoat,p.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(p.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,p.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(p.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===me&&p.clearcoatNormalScale.value.negate())),u.iridescence>0&&(p.iridescence.value=u.iridescence,p.iridescenceIOR.value=u.iridescenceIOR,p.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(p.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,p.iridescenceMapTransform)),u.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),u.transmission>0&&(p.transmission.value=u.transmission,p.transmissionSamplerMap.value=S.texture,p.transmissionSamplerSize.value.set(S.width,S.height),u.transmissionMap&&(p.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,p.transmissionMapTransform)),p.thickness.value=u.thickness,u.thicknessMap&&(p.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=u.attenuationDistance,p.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(p.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(p.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=u.specularIntensity,p.specularColor.value.copy(u.specularColor),u.specularColorMap&&(p.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,p.specularColorMapTransform)),u.specularIntensityMap&&(p.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,p.specularIntensityMapTransform))}function _(p,u){u.matcap&&(p.matcap.value=u.matcap)}function x(p,u){let S=t.get(u).light;p.referencePosition.value.setFromMatrixPosition(S.matrixWorld),p.nearDistance.value=S.shadow.camera.near,p.farDistance.value=S.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Sp(i,t,e,n){let s={},r={},o=[],a=e.isWebGL2?i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(S,g){let A=g.program;n.uniformBlockBinding(S,A)}function l(S,g){let A=s[S.id];A===void 0&&(_(S),A=h(S),s[S.id]=A,S.addEventListener("dispose",p));let C=g.program;n.updateUBOMapping(S,C);let T=t.render.frame;r[S.id]!==T&&(f(S),r[S.id]=T)}function h(S){let g=d();S.__bindingPointIndex=g;let A=i.createBuffer(),C=S.__size,T=S.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,C,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,g,A),A}function d(){for(let S=0;S<a;S++)if(o.indexOf(S)===-1)return o.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(S){let g=s[S.id],A=S.uniforms,C=S.__cache;i.bindBuffer(i.UNIFORM_BUFFER,g);for(let T=0,w=A.length;T<w;T++){let z=Array.isArray(A[T])?A[T]:[A[T]];for(let y=0,E=z.length;y<E;y++){let B=z[y];if(m(B,T,y,C)===!0){let H=B.__offset,tt=Array.isArray(B.value)?B.value:[B.value],P=0;for(let U=0;U<tt.length;U++){let G=tt[U],q=x(G);typeof G=="number"||typeof G=="boolean"?(B.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,H+P,B.__data)):G.isMatrix3?(B.__data[0]=G.elements[0],B.__data[1]=G.elements[1],B.__data[2]=G.elements[2],B.__data[3]=0,B.__data[4]=G.elements[3],B.__data[5]=G.elements[4],B.__data[6]=G.elements[5],B.__data[7]=0,B.__data[8]=G.elements[6],B.__data[9]=G.elements[7],B.__data[10]=G.elements[8],B.__data[11]=0):(G.toArray(B.__data,P),P+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,B.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(S,g,A,C){let T=S.value,w=g+"_"+A;if(C[w]===void 0)return typeof T=="number"||typeof T=="boolean"?C[w]=T:C[w]=T.clone(),!0;{let z=C[w];if(typeof T=="number"||typeof T=="boolean"){if(z!==T)return C[w]=T,!0}else if(z.equals(T)===!1)return z.copy(T),!0}return!1}function _(S){let g=S.uniforms,A=0,C=16;for(let w=0,z=g.length;w<z;w++){let y=Array.isArray(g[w])?g[w]:[g[w]];for(let E=0,B=y.length;E<B;E++){let H=y[E],tt=Array.isArray(H.value)?H.value:[H.value];for(let P=0,U=tt.length;P<U;P++){let G=tt[P],q=x(G),X=A%C;X!==0&&C-X<q.boundary&&(A+=C-X),H.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=A,A+=q.storage}}}let T=A%C;return T>0&&(A+=C-T),S.__size=A,S.__cache={},this}function x(S){let g={boundary:0,storage:0};return typeof S=="number"||typeof S=="boolean"?(g.boundary=4,g.storage=4):S.isVector2?(g.boundary=8,g.storage=8):S.isVector3||S.isColor?(g.boundary=16,g.storage=12):S.isVector4?(g.boundary=16,g.storage=16):S.isMatrix3?(g.boundary=48,g.storage=48):S.isMatrix4?(g.boundary=64,g.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),g}function p(S){let g=S.target;g.removeEventListener("dispose",p);let A=o.indexOf(g.__bindingPointIndex);o.splice(A,1),i.deleteBuffer(s[g.id]),delete s[g.id],delete r[g.id]}function u(){for(let S in s)i.deleteBuffer(s[S]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var wi=class{constructor(t={}){let{canvas:e=Pl(),context:n=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;n!==null?f=n.getContextAttributes().alpha:f=o;let m=new Uint32Array(4),_=new Int32Array(4),x=null,p=null,u=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ue,this._useLegacyLights=!1,this.toneMapping=_n,this.toneMappingExposure=1;let g=this,A=!1,C=0,T=0,w=null,z=-1,y=null,E=new he,B=new he,H=null,tt=new Nt(0),P=0,U=e.width,G=e.height,q=1,X=null,W=null,$=new he(0,0,U,G),j=new he(0,0,U,G),ct=!1,k=new Ai,Y=!1,at=!1,mt=null,pt=new Jt,wt=new Vt,Ct=new L,Mt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function kt(){return w===null?q:1}let D=n;function ge(M,I){for(let F=0;F<M.length;F++){let V=M[F],N=e.getContext(V,I);if(N!==null)return N}return null}try{let M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine","three.js r160"),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",R,!1),e.addEventListener("webglcontextcreationerror",it,!1),D===null){let I=["webgl2","webgl","experimental-webgl"];if(g.isWebGL1Renderer===!0&&I.shift(),D=ge(I,M),D===null)throw ge(I)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&D instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),D.getShaderPrecisionFormat===void 0&&(D.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let _t,At,ut,Qt,It,b,v,O,K,J,Q,dt,rt,lt,yt,Ut,Z,Gt,zt,Et,gt,ht,Pt,Ht;function te(){_t=new Vd(D),At=new Dd(D,_t,t),_t.init(At),ht=new vp(D,_t,At),ut=new _p(D,_t,At),Qt=new Gd(D),It=new rp,b=new xp(D,_t,ut,It,At,ht,Qt),v=new Od(g),O=new zd(g),K=new Kl(D,At),Pt=new Id(D,_t,K,At),J=new kd(D,K,Qt,Pt),Q=new Yd(D,J,K,Qt),zt=new qd(D,At,b),Ut=new Nd(It),dt=new sp(g,v,O,_t,At,Pt,Ut),rt=new Mp(g,It),lt=new op,yt=new fp(_t,At),Gt=new Ld(g,v,O,ut,Q,f,c),Z=new gp(g,Q,At),Ht=new Sp(D,Qt,At,ut),Et=new Ud(D,_t,Qt,At),gt=new Hd(D,_t,Qt,At),Qt.programs=dt.programs,g.capabilities=At,g.extensions=_t,g.properties=It,g.renderLists=lt,g.shadowMap=Z,g.state=ut,g.info=Qt}te();let Ot=new Zr(g,D);this.xr=Ot,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let M=_t.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=_t.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(M){M!==void 0&&(q=M,this.setSize(U,G,!1))},this.getSize=function(M){return M.set(U,G)},this.setSize=function(M,I,F=!0){if(Ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=M,G=I,e.width=Math.floor(M*q),e.height=Math.floor(I*q),F===!0&&(e.style.width=M+"px",e.style.height=I+"px"),this.setViewport(0,0,M,I)},this.getDrawingBufferSize=function(M){return M.set(U*q,G*q).floor()},this.setDrawingBufferSize=function(M,I,F){U=M,G=I,q=F,e.width=Math.floor(M*F),e.height=Math.floor(I*F),this.setViewport(0,0,M,I)},this.getCurrentViewport=function(M){return M.copy(E)},this.getViewport=function(M){return M.copy($)},this.setViewport=function(M,I,F,V){M.isVector4?$.set(M.x,M.y,M.z,M.w):$.set(M,I,F,V),ut.viewport(E.copy($).multiplyScalar(q).floor())},this.getScissor=function(M){return M.copy(j)},this.setScissor=function(M,I,F,V){M.isVector4?j.set(M.x,M.y,M.z,M.w):j.set(M,I,F,V),ut.scissor(B.copy(j).multiplyScalar(q).floor())},this.getScissorTest=function(){return ct},this.setScissorTest=function(M){ut.setScissorTest(ct=M)},this.setOpaqueSort=function(M){X=M},this.setTransparentSort=function(M){W=M},this.getClearColor=function(M){return M.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(M=!0,I=!0,F=!0){let V=0;if(M){let N=!1;if(w!==null){let ot=w.texture.format;N=ot===hc||ot===lc||ot===cc}if(N){let ot=w.texture.type,ft=ot===xn||ot===fn||ot===da||ot===Cn||ot===ac||ot===oc,vt=Gt.getClearColor(),bt=Gt.getClearAlpha(),Dt=vt.r,Tt=vt.g,Rt=vt.b;ft?(m[0]=Dt,m[1]=Tt,m[2]=Rt,m[3]=bt,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Dt,_[1]=Tt,_[2]=Rt,_[3]=bt,D.clearBufferiv(D.COLOR,0,_))}else V|=D.COLOR_BUFFER_BIT}I&&(V|=D.DEPTH_BUFFER_BIT),F&&(V|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",R,!1),e.removeEventListener("webglcontextcreationerror",it,!1),lt.dispose(),yt.dispose(),It.dispose(),v.dispose(),O.dispose(),Q.dispose(),Pt.dispose(),Ht.dispose(),dt.dispose(),Ot.dispose(),Ot.removeEventListener("sessionstart",_e),Ot.removeEventListener("sessionend",Yt),mt&&(mt.dispose(),mt=null),xe.stop()};function et(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function R(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let M=Qt.autoReset,I=Z.enabled,F=Z.autoUpdate,V=Z.needsUpdate,N=Z.type;te(),Qt.autoReset=M,Z.enabled=I,Z.autoUpdate=F,Z.needsUpdate=V,Z.type=N}function it(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function st(M){let I=M.target;I.removeEventListener("dispose",st),St(I)}function St(M){xt(M),It.remove(M)}function xt(M){let I=It.get(M).programs;I!==void 0&&(I.forEach(function(F){dt.releaseProgram(F)}),M.isShaderMaterial&&dt.releaseShaderCache(M))}this.renderBufferDirect=function(M,I,F,V,N,ot){I===null&&(I=Mt);let ft=N.isMesh&&N.matrixWorld.determinant()<0,vt=Tc(M,I,F,V,N);ut.setMaterial(V,ft);let bt=F.index,Dt=1;if(V.wireframe===!0){if(bt=J.getWireframeAttribute(F),bt===void 0)return;Dt=2}let Tt=F.drawRange,Rt=F.attributes.position,ne=Tt.start*Dt,we=(Tt.start+Tt.count)*Dt;ot!==null&&(ne=Math.max(ne,ot.start*Dt),we=Math.min(we,(ot.start+ot.count)*Dt)),bt!==null?(ne=Math.max(ne,0),we=Math.min(we,bt.count)):Rt!=null&&(ne=Math.max(ne,0),we=Math.min(we,Rt.count));let ce=we-ne;if(ce<0||ce===1/0)return;Pt.setup(N,V,vt,F,bt);let Ze,jt=Et;if(bt!==null&&(Ze=K.get(bt),jt=gt,jt.setIndex(Ze)),N.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*kt()),jt.setMode(D.LINES)):jt.setMode(D.TRIANGLES);else if(N.isLine){let Ft=V.linewidth;Ft===void 0&&(Ft=1),ut.setLineWidth(Ft*kt()),N.isLineSegments?jt.setMode(D.LINES):N.isLineLoop?jt.setMode(D.LINE_LOOP):jt.setMode(D.LINE_STRIP)}else N.isPoints?jt.setMode(D.POINTS):N.isSprite&&jt.setMode(D.TRIANGLES);if(N.isBatchedMesh)jt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else if(N.isInstancedMesh)jt.renderInstances(ne,ce,N.count);else if(F.isInstancedBufferGeometry){let Ft=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,Gs=Math.min(F.instanceCount,Ft);jt.renderInstances(ne,ce,Gs)}else jt.render(ne,ce)};function Xt(M,I,F){M.transparent===!0&&M.side===Fe&&M.forceSinglePass===!1?(M.side=me,M.needsUpdate=!0,Ui(M,I,F),M.side=qe,M.needsUpdate=!0,Ui(M,I,F),M.side=Fe):Ui(M,I,F)}this.compile=function(M,I,F=null){F===null&&(F=M),p=yt.get(F),p.init(),S.push(p),F.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),M!==F&&M.traverseVisible(function(N){N.isLight&&N.layers.test(I.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights(g._useLegacyLights);let V=new Set;return M.traverse(function(N){let ot=N.material;if(ot)if(Array.isArray(ot))for(let ft=0;ft<ot.length;ft++){let vt=ot[ft];Xt(vt,F,N),V.add(vt)}else Xt(ot,F,N),V.add(ot)}),S.pop(),p=null,V},this.compileAsync=function(M,I,F=null){let V=this.compile(M,I,F);return new Promise(N=>{function ot(){if(V.forEach(function(ft){It.get(ft).currentProgram.isReady()&&V.delete(ft)}),V.size===0){N(M);return}setTimeout(ot,10)}_t.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let qt=null;function oe(M){qt&&qt(M)}function _e(){xe.stop()}function Yt(){xe.start()}let xe=new vc;xe.setAnimationLoop(oe),typeof self!="undefined"&&xe.setContext(self),this.setAnimationLoop=function(M){qt=M,Ot.setAnimationLoop(M),M===null?xe.stop():xe.start()},Ot.addEventListener("sessionstart",_e),Ot.addEventListener("sessionend",Yt),this.render=function(M,I){if(I!==void 0&&I.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),Ot.enabled===!0&&Ot.isPresenting===!0&&(Ot.cameraAutoUpdate===!0&&Ot.updateCamera(I),I=Ot.getCamera()),M.isScene===!0&&M.onBeforeRender(g,M,I,w),p=yt.get(M,S.length),p.init(),S.push(p),pt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),k.setFromProjectionMatrix(pt),at=this.localClippingEnabled,Y=Ut.init(this.clippingPlanes,at),x=lt.get(M,u.length),x.init(),u.push(x),We(M,I,0,g.sortObjects),x.finish(),g.sortObjects===!0&&x.sort(X,W),this.info.render.frame++,Y===!0&&Ut.beginShadows();let F=p.state.shadowsArray;if(Z.render(F,M,I),Y===!0&&Ut.endShadows(),this.info.autoReset===!0&&this.info.reset(),Gt.render(x,M),p.setupLights(g._useLegacyLights),I.isArrayCamera){let V=I.cameras;for(let N=0,ot=V.length;N<ot;N++){let ft=V[N];_a(x,M,ft,ft.viewport)}}else _a(x,M,I);w!==null&&(b.updateMultisampleRenderTarget(w),b.updateRenderTargetMipmap(w)),M.isScene===!0&&M.onAfterRender(g,M,I),Pt.resetDefaultState(),z=-1,y=null,S.pop(),S.length>0?p=S[S.length-1]:p=null,u.pop(),u.length>0?x=u[u.length-1]:x=null};function We(M,I,F,V){if(M.visible===!1)return;if(M.layers.test(I.layers)){if(M.isGroup)F=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(I);else if(M.isLight)p.pushLight(M),M.castShadow&&p.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||k.intersectsSprite(M)){V&&Ct.setFromMatrixPosition(M.matrixWorld).applyMatrix4(pt);let ft=Q.update(M),vt=M.material;vt.visible&&x.push(M,ft,vt,F,Ct.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||k.intersectsObject(M))){let ft=Q.update(M),vt=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Ct.copy(M.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Ct.copy(ft.boundingSphere.center)),Ct.applyMatrix4(M.matrixWorld).applyMatrix4(pt)),Array.isArray(vt)){let bt=ft.groups;for(let Dt=0,Tt=bt.length;Dt<Tt;Dt++){let Rt=bt[Dt],ne=vt[Rt.materialIndex];ne&&ne.visible&&x.push(M,ft,ne,F,Ct.z,Rt)}}else vt.visible&&x.push(M,ft,vt,F,Ct.z,null)}}let ot=M.children;for(let ft=0,vt=ot.length;ft<vt;ft++)We(ot[ft],I,F,V)}function _a(M,I,F,V){let N=M.opaque,ot=M.transmissive,ft=M.transparent;p.setupLightsView(F),Y===!0&&Ut.setGlobalState(g.clippingPlanes,F),ot.length>0&&Ac(N,ot,I,F),V&&ut.viewport(E.copy(V)),N.length>0&&Ii(N,I,F),ot.length>0&&Ii(ot,I,F),ft.length>0&&Ii(ft,I,F),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Ac(M,I,F,V){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;let ot=At.isWebGL2;mt===null&&(mt=new ke(1,1,{generateMipmaps:!0,type:_t.has("EXT_color_buffer_half_float")?bi:xn,minFilter:Si,samples:ot?4:0})),g.getDrawingBufferSize(wt),ot?mt.setSize(wt.x,wt.y):mt.setSize(Dr(wt.x),Dr(wt.y));let ft=g.getRenderTarget();g.setRenderTarget(mt),g.getClearColor(tt),P=g.getClearAlpha(),P<1&&g.setClearColor(16777215,.5),g.clear();let vt=g.toneMapping;g.toneMapping=_n,Ii(M,F,V),b.updateMultisampleRenderTarget(mt),b.updateRenderTargetMipmap(mt);let bt=!1;for(let Dt=0,Tt=I.length;Dt<Tt;Dt++){let Rt=I[Dt],ne=Rt.object,we=Rt.geometry,ce=Rt.material,Ze=Rt.group;if(ce.side===Fe&&ne.layers.test(V.layers)){let jt=ce.side;ce.side=me,ce.needsUpdate=!0,xa(ne,F,V,we,ce,Ze),ce.side=jt,ce.needsUpdate=!0,bt=!0}}bt===!0&&(b.updateMultisampleRenderTarget(mt),b.updateRenderTargetMipmap(mt)),g.setRenderTarget(ft),g.setClearColor(tt,P),g.toneMapping=vt}function Ii(M,I,F){let V=I.isScene===!0?I.overrideMaterial:null;for(let N=0,ot=M.length;N<ot;N++){let ft=M[N],vt=ft.object,bt=ft.geometry,Dt=V===null?ft.material:V,Tt=ft.group;vt.layers.test(F.layers)&&xa(vt,I,F,bt,Dt,Tt)}}function xa(M,I,F,V,N,ot){M.onBeforeRender(g,I,F,V,N,ot),M.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),N.onBeforeRender(g,I,F,V,M,ot),N.transparent===!0&&N.side===Fe&&N.forceSinglePass===!1?(N.side=me,N.needsUpdate=!0,g.renderBufferDirect(F,I,V,N,M,ot),N.side=qe,N.needsUpdate=!0,g.renderBufferDirect(F,I,V,N,M,ot),N.side=Fe):g.renderBufferDirect(F,I,V,N,M,ot),M.onAfterRender(g,I,F,V,N,ot)}function Ui(M,I,F){I.isScene!==!0&&(I=Mt);let V=It.get(M),N=p.state.lights,ot=p.state.shadowsArray,ft=N.state.version,vt=dt.getParameters(M,N.state,ot,I,F),bt=dt.getProgramCacheKey(vt),Dt=V.programs;V.environment=M.isMeshStandardMaterial?I.environment:null,V.fog=I.fog,V.envMap=(M.isMeshStandardMaterial?O:v).get(M.envMap||V.environment),Dt===void 0&&(M.addEventListener("dispose",st),Dt=new Map,V.programs=Dt);let Tt=Dt.get(bt);if(Tt!==void 0){if(V.currentProgram===Tt&&V.lightsStateVersion===ft)return ya(M,vt),Tt}else vt.uniforms=dt.getUniforms(M),M.onBuild(F,vt,g),M.onBeforeCompile(vt,g),Tt=dt.acquireProgram(vt,bt),Dt.set(bt,Tt),V.uniforms=vt.uniforms;let Rt=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Rt.clippingPlanes=Ut.uniform),ya(M,vt),V.needsLights=Rc(M),V.lightsStateVersion=ft,V.needsLights&&(Rt.ambientLightColor.value=N.state.ambient,Rt.lightProbe.value=N.state.probe,Rt.directionalLights.value=N.state.directional,Rt.directionalLightShadows.value=N.state.directionalShadow,Rt.spotLights.value=N.state.spot,Rt.spotLightShadows.value=N.state.spotShadow,Rt.rectAreaLights.value=N.state.rectArea,Rt.ltc_1.value=N.state.rectAreaLTC1,Rt.ltc_2.value=N.state.rectAreaLTC2,Rt.pointLights.value=N.state.point,Rt.pointLightShadows.value=N.state.pointShadow,Rt.hemisphereLights.value=N.state.hemi,Rt.directionalShadowMap.value=N.state.directionalShadowMap,Rt.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Rt.spotShadowMap.value=N.state.spotShadowMap,Rt.spotLightMatrix.value=N.state.spotLightMatrix,Rt.spotLightMap.value=N.state.spotLightMap,Rt.pointShadowMap.value=N.state.pointShadowMap,Rt.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=Tt,V.uniformsList=null,Tt}function va(M){if(M.uniformsList===null){let I=M.currentProgram.getUniforms();M.uniformsList=ii.seqWithValue(I.seq,M.uniforms)}return M.uniformsList}function ya(M,I){let F=It.get(M);F.outputColorSpace=I.outputColorSpace,F.batching=I.batching,F.instancing=I.instancing,F.instancingColor=I.instancingColor,F.skinning=I.skinning,F.morphTargets=I.morphTargets,F.morphNormals=I.morphNormals,F.morphColors=I.morphColors,F.morphTargetsCount=I.morphTargetsCount,F.numClippingPlanes=I.numClippingPlanes,F.numIntersection=I.numClipIntersection,F.vertexAlphas=I.vertexAlphas,F.vertexTangents=I.vertexTangents,F.toneMapping=I.toneMapping}function Tc(M,I,F,V,N){I.isScene!==!0&&(I=Mt),b.resetTextureUnits();let ot=I.fog,ft=V.isMeshStandardMaterial?I.environment:null,vt=w===null?g.outputColorSpace:w.isXRRenderTarget===!0?w.texture.colorSpace:sn,bt=(V.isMeshStandardMaterial?O:v).get(V.envMap||ft),Dt=V.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Tt=!!F.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Rt=!!F.morphAttributes.position,ne=!!F.morphAttributes.normal,we=!!F.morphAttributes.color,ce=_n;V.toneMapped&&(w===null||w.isXRRenderTarget===!0)&&(ce=g.toneMapping);let Ze=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,jt=Ze!==void 0?Ze.length:0,Ft=It.get(V),Gs=p.state.lights;if(Y===!0&&(at===!0||M!==y)){let Pe=M===y&&V.id===z;Ut.setState(V,M,Pe)}let ee=!1;V.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Gs.state.version||Ft.outputColorSpace!==vt||N.isBatchedMesh&&Ft.batching===!1||!N.isBatchedMesh&&Ft.batching===!0||N.isInstancedMesh&&Ft.instancing===!1||!N.isInstancedMesh&&Ft.instancing===!0||N.isSkinnedMesh&&Ft.skinning===!1||!N.isSkinnedMesh&&Ft.skinning===!0||N.isInstancedMesh&&Ft.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ft.instancingColor===!1&&N.instanceColor!==null||Ft.envMap!==bt||V.fog===!0&&Ft.fog!==ot||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==Ut.numPlanes||Ft.numIntersection!==Ut.numIntersection)||Ft.vertexAlphas!==Dt||Ft.vertexTangents!==Tt||Ft.morphTargets!==Rt||Ft.morphNormals!==ne||Ft.morphColors!==we||Ft.toneMapping!==ce||At.isWebGL2===!0&&Ft.morphTargetsCount!==jt)&&(ee=!0):(ee=!0,Ft.__version=V.version);let yn=Ft.currentProgram;ee===!0&&(yn=Ui(V,I,N));let Ma=!1,di=!1,Ws=!1,de=yn.getUniforms(),Mn=Ft.uniforms;if(ut.useProgram(yn.program)&&(Ma=!0,di=!0,Ws=!0),V.id!==z&&(z=V.id,di=!0),Ma||y!==M){de.setValue(D,"projectionMatrix",M.projectionMatrix),de.setValue(D,"viewMatrix",M.matrixWorldInverse);let Pe=de.map.cameraPosition;Pe!==void 0&&Pe.setValue(D,Ct.setFromMatrixPosition(M.matrixWorld)),At.logarithmicDepthBuffer&&de.setValue(D,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&de.setValue(D,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,di=!0,Ws=!0)}if(N.isSkinnedMesh){de.setOptional(D,N,"bindMatrix"),de.setOptional(D,N,"bindMatrixInverse");let Pe=N.skeleton;Pe&&(At.floatVertexTextures?(Pe.boneTexture===null&&Pe.computeBoneTexture(),de.setValue(D,"boneTexture",Pe.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}N.isBatchedMesh&&(de.setOptional(D,N,"batchingTexture"),de.setValue(D,"batchingTexture",N._matricesTexture,b));let Xs=F.morphAttributes;if((Xs.position!==void 0||Xs.normal!==void 0||Xs.color!==void 0&&At.isWebGL2===!0)&&zt.update(N,F,yn),(di||Ft.receiveShadow!==N.receiveShadow)&&(Ft.receiveShadow=N.receiveShadow,de.setValue(D,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(Mn.envMap.value=bt,Mn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),di&&(de.setValue(D,"toneMappingExposure",g.toneMappingExposure),Ft.needsLights&&wc(Mn,Ws),ot&&V.fog===!0&&rt.refreshFogUniforms(Mn,ot),rt.refreshMaterialUniforms(Mn,V,q,G,mt),ii.upload(D,va(Ft),Mn,b)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(ii.upload(D,va(Ft),Mn,b),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&de.setValue(D,"center",N.center),de.setValue(D,"modelViewMatrix",N.modelViewMatrix),de.setValue(D,"normalMatrix",N.normalMatrix),de.setValue(D,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Pe=V.uniformsGroups;for(let qs=0,Cc=Pe.length;qs<Cc;qs++)if(At.isWebGL2){let Sa=Pe[qs];Ht.update(Sa,yn),Ht.bind(Sa,yn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return yn}function wc(M,I){M.ambientLightColor.needsUpdate=I,M.lightProbe.needsUpdate=I,M.directionalLights.needsUpdate=I,M.directionalLightShadows.needsUpdate=I,M.pointLights.needsUpdate=I,M.pointLightShadows.needsUpdate=I,M.spotLights.needsUpdate=I,M.spotLightShadows.needsUpdate=I,M.rectAreaLights.needsUpdate=I,M.hemisphereLights.needsUpdate=I}function Rc(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return w},this.setRenderTargetTextures=function(M,I,F){It.get(M.texture).__webglTexture=I,It.get(M.depthTexture).__webglTexture=F;let V=It.get(M);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=F===void 0,V.__autoAllocateDepthBuffer||_t.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(M,I){let F=It.get(M);F.__webglFramebuffer=I,F.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(M,I=0,F=0){w=M,C=I,T=F;let V=!0,N=null,ot=!1,ft=!1;if(M){let bt=It.get(M);bt.__useDefaultFramebuffer!==void 0?(ut.bindFramebuffer(D.FRAMEBUFFER,null),V=!1):bt.__webglFramebuffer===void 0?b.setupRenderTarget(M):bt.__hasExternalTextures&&b.rebindTextures(M,It.get(M.texture).__webglTexture,It.get(M.depthTexture).__webglTexture);let Dt=M.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ft=!0);let Tt=It.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Tt[I])?N=Tt[I][F]:N=Tt[I],ot=!0):At.isWebGL2&&M.samples>0&&b.useMultisampledRTT(M)===!1?N=It.get(M).__webglMultisampledFramebuffer:Array.isArray(Tt)?N=Tt[F]:N=Tt,E.copy(M.viewport),B.copy(M.scissor),H=M.scissorTest}else E.copy($).multiplyScalar(q).floor(),B.copy(j).multiplyScalar(q).floor(),H=ct;if(ut.bindFramebuffer(D.FRAMEBUFFER,N)&&At.drawBuffers&&V&&ut.drawBuffers(M,N),ut.viewport(E),ut.scissor(B),ut.setScissorTest(H),ot){let bt=It.get(M.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+I,bt.__webglTexture,F)}else if(ft){let bt=It.get(M.texture),Dt=I||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,bt.__webglTexture,F||0,Dt)}z=-1},this.readRenderTargetPixels=function(M,I,F,V,N,ot,ft){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=It.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ft!==void 0&&(vt=vt[ft]),vt){ut.bindFramebuffer(D.FRAMEBUFFER,vt);try{let bt=M.texture,Dt=bt.format,Tt=bt.type;if(Dt!==ze&&ht.convert(Dt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Rt=Tt===bi&&(_t.has("EXT_color_buffer_half_float")||At.isWebGL2&&_t.has("EXT_color_buffer_float"));if(Tt!==xn&&ht.convert(Tt)!==D.getParameter(D.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Tt===pn&&(At.isWebGL2||_t.has("OES_texture_float")||_t.has("WEBGL_color_buffer_float")))&&!Rt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=M.width-V&&F>=0&&F<=M.height-N&&D.readPixels(I,F,V,N,ht.convert(Dt),ht.convert(Tt),ot)}finally{let bt=w!==null?It.get(w).__webglFramebuffer:null;ut.bindFramebuffer(D.FRAMEBUFFER,bt)}}},this.copyFramebufferToTexture=function(M,I,F=0){let V=Math.pow(2,-F),N=Math.floor(I.image.width*V),ot=Math.floor(I.image.height*V);b.setTexture2D(I,0),D.copyTexSubImage2D(D.TEXTURE_2D,F,0,0,M.x,M.y,N,ot),ut.unbindTexture()},this.copyTextureToTexture=function(M,I,F,V=0){let N=I.image.width,ot=I.image.height,ft=ht.convert(F.format),vt=ht.convert(F.type);b.setTexture2D(F,0),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,F.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,F.unpackAlignment),I.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,V,M.x,M.y,N,ot,ft,vt,I.image.data):I.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,V,M.x,M.y,I.mipmaps[0].width,I.mipmaps[0].height,ft,I.mipmaps[0].data):D.texSubImage2D(D.TEXTURE_2D,V,M.x,M.y,ft,vt,I.image),V===0&&F.generateMipmaps&&D.generateMipmap(D.TEXTURE_2D),ut.unbindTexture()},this.copyTextureToTexture3D=function(M,I,F,V,N=0){if(g.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let ot=M.max.x-M.min.x+1,ft=M.max.y-M.min.y+1,vt=M.max.z-M.min.z+1,bt=ht.convert(V.format),Dt=ht.convert(V.type),Tt;if(V.isData3DTexture)b.setTexture3D(V,0),Tt=D.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)b.setTexture2DArray(V,0),Tt=D.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,V.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,V.unpackAlignment);let Rt=D.getParameter(D.UNPACK_ROW_LENGTH),ne=D.getParameter(D.UNPACK_IMAGE_HEIGHT),we=D.getParameter(D.UNPACK_SKIP_PIXELS),ce=D.getParameter(D.UNPACK_SKIP_ROWS),Ze=D.getParameter(D.UNPACK_SKIP_IMAGES),jt=F.isCompressedTexture?F.mipmaps[N]:F.image;D.pixelStorei(D.UNPACK_ROW_LENGTH,jt.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,jt.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,M.min.x),D.pixelStorei(D.UNPACK_SKIP_ROWS,M.min.y),D.pixelStorei(D.UNPACK_SKIP_IMAGES,M.min.z),F.isDataTexture||F.isData3DTexture?D.texSubImage3D(Tt,N,I.x,I.y,I.z,ot,ft,vt,bt,Dt,jt.data):F.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),D.compressedTexSubImage3D(Tt,N,I.x,I.y,I.z,ot,ft,vt,bt,jt.data)):D.texSubImage3D(Tt,N,I.x,I.y,I.z,ot,ft,vt,bt,Dt,jt),D.pixelStorei(D.UNPACK_ROW_LENGTH,Rt),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ne),D.pixelStorei(D.UNPACK_SKIP_PIXELS,we),D.pixelStorei(D.UNPACK_SKIP_ROWS,ce),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ze),N===0&&V.generateMipmaps&&D.generateMipmap(Tt),ut.unbindTexture()},this.initTexture=function(M){M.isCubeTexture?b.setTextureCube(M,0):M.isData3DTexture?b.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?b.setTexture2DArray(M,0):b.setTexture2D(M,0),ut.unbindTexture()},this.resetState=function(){C=0,T=0,w=null,ut.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return nn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===fa?"display-p3":"srgb",e.unpackColorSpace=Wt.workingColorSpace===ks?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===ue?Ln:dc}set outputEncoding(t){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=t===Ln?ue:sn}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Jr=class extends wi{};Jr.prototype.isWebGL1Renderer=!0;var Ts=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Nt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ws=class extends se{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e}};var Rs=class extends Se{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Kn=new Jt,qo=new Jt,ns=[],Yo=new rn,bp=new Jt,xi=new Te,vi=new an,Cs=class extends Te{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Rs(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,bp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new rn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kn),Yo.copy(t.boundingBox).applyMatrix4(Kn),this.boundingBox.union(Yo)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new an),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Kn),vi.copy(t.boundingSphere).applyMatrix4(Kn),this.boundingSphere.union(vi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}raycast(t,e){let n=this.matrixWorld,s=this.count;if(xi.geometry=this.geometry,xi.material=this.material,xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),vi.copy(this.boundingSphere),vi.applyMatrix4(n),t.ray.intersectsSphere(vi)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Kn),qo.multiplyMatrices(n,Kn),xi.matrixWorld=qo,xi.raycast(t,ns);for(let o=0,a=ns.length;o<a;o++){let c=ns[o];c.instanceId=r,c.object=this,e.push(c)}ns.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Rs(new Float32Array(this.instanceMatrix.count*3),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ri=class extends on{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Zo=new L,Jo=new L,$o=new Jt,Er=new Ei,is=new an,Ci=class extends se{constructor(t=new be,e=new Ri){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Zo.fromBufferAttribute(e,s-1),Jo.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Zo.distanceTo(Jo);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),is.copy(n.boundingSphere),is.applyMatrix4(s),is.radius+=r,t.ray.intersectsSphere(is)===!1)return;$o.copy(s).invert(),Er.copy(t.ray).applyMatrix4($o);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=new L,h=new L,d=new L,f=new L,m=this.isLineSegments?2:1,_=n.index,p=n.attributes.position;if(_!==null){let u=Math.max(0,o.start),S=Math.min(_.count,o.start+o.count);for(let g=u,A=S-1;g<A;g+=m){let C=_.getX(g),T=_.getX(g+1);if(l.fromBufferAttribute(p,C),h.fromBufferAttribute(p,T),Er.distanceSqToSegment(l,h,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let z=t.ray.origin.distanceTo(f);z<t.near||z>t.far||e.push({distance:z,point:d.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}else{let u=Math.max(0,o.start),S=Math.min(p.count,o.start+o.count);for(let g=u,A=S-1;g<A;g+=m){if(l.fromBufferAttribute(p,g),h.fromBufferAttribute(p,g+1),Er.distanceSqToSegment(l,h,f,d)>c)continue;f.applyMatrix4(this.matrixWorld);let T=t.ray.origin.distanceTo(f);T<t.near||T>t.far||e.push({distance:T,point:d.clone().applyMatrix4(this.matrixWorld),index:g,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Ko=new L,Qo=new L,Ps=class extends Ci{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)Ko.fromBufferAttribute(e,s),Qo.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Ko.distanceTo(Qo);t.setAttribute("lineDistance",new $t(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var $r=class extends on{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jo=new Jt,Kr=new Ei,ss=new an,rs=new L,Ls=class extends se{constructor(t=new be,e=new $r){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ss.copy(n.boundingSphere),ss.applyMatrix4(s),ss.radius+=r,t.ray.intersectsSphere(ss)===!1)return;jo.copy(s).invert(),Kr.copy(t.ray).applyMatrix4(jo);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),m=Math.min(l.count,o.start+o.count);for(let _=f,x=m;_<x;_++){let p=l.getX(_);rs.fromBufferAttribute(d,p),tc(rs,p,c,s,t,e,this)}}else{let f=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=f,x=m;_<x;_++)rs.fromBufferAttribute(d,_),tc(rs,_,c,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function tc(i,t,e,n,s,r,o){let a=Kr.distanceSqToPoint(i);if(a<e){let c=new L;Kr.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,object:o})}}var Is=class i extends be{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],d=[],f=[],m=[],_=0,x=[],p=n/2,u=0;S(),o===!1&&(t>0&&g(!0),e>0&&g(!1)),this.setIndex(h),this.setAttribute("position",new $t(d,3)),this.setAttribute("normal",new $t(f,3)),this.setAttribute("uv",new $t(m,2));function S(){let A=new L,C=new L,T=0,w=(e-t)/n;for(let z=0;z<=r;z++){let y=[],E=z/r,B=E*(e-t)+t;for(let H=0;H<=s;H++){let tt=H/s,P=tt*c+a,U=Math.sin(P),G=Math.cos(P);C.x=B*U,C.y=-E*n+p,C.z=B*G,d.push(C.x,C.y,C.z),A.set(U,w,G).normalize(),f.push(A.x,A.y,A.z),m.push(tt,1-E),y.push(_++)}x.push(y)}for(let z=0;z<s;z++)for(let y=0;y<r;y++){let E=x[y][z],B=x[y+1][z],H=x[y+1][z+1],tt=x[y][z+1];h.push(E,B,tt),h.push(B,H,tt),T+=6}l.addGroup(u,T,0),u+=T}function g(A){let C=_,T=new Vt,w=new L,z=0,y=A===!0?t:e,E=A===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,p*E,0),f.push(0,E,0),m.push(.5,.5),_++;let B=_;for(let H=0;H<=s;H++){let P=H/s*c+a,U=Math.cos(P),G=Math.sin(P);w.x=y*G,w.y=p*E,w.z=y*U,d.push(w.x,w.y,w.z),f.push(0,E,0),T.x=U*.5+.5,T.y=G*.5*E+.5,m.push(T.x,T.y),_++}for(let H=0;H<s;H++){let tt=C+H,P=B+H;A===!0?h.push(P,P+1,tt):h.push(P+1,P,tt),z+=3}l.addGroup(u,z,A===!0?1:2),u+=z}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Qr=class i extends be{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],o=[];a(s),l(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(S){let g=new L,A=new L,C=new L;for(let T=0;T<e.length;T+=3)m(e[T+0],g),m(e[T+1],A),m(e[T+2],C),c(g,A,C,S)}function c(S,g,A,C){let T=C+1,w=[];for(let z=0;z<=T;z++){w[z]=[];let y=S.clone().lerp(A,z/T),E=g.clone().lerp(A,z/T),B=T-z;for(let H=0;H<=B;H++)H===0&&z===T?w[z][H]=y:w[z][H]=y.clone().lerp(E,H/B)}for(let z=0;z<T;z++)for(let y=0;y<2*(T-z)-1;y++){let E=Math.floor(y/2);y%2===0?(f(w[z][E+1]),f(w[z+1][E]),f(w[z][E])):(f(w[z][E+1]),f(w[z+1][E+1]),f(w[z+1][E]))}}function l(S){let g=new L;for(let A=0;A<r.length;A+=3)g.x=r[A+0],g.y=r[A+1],g.z=r[A+2],g.normalize().multiplyScalar(S),r[A+0]=g.x,r[A+1]=g.y,r[A+2]=g.z}function h(){let S=new L;for(let g=0;g<r.length;g+=3){S.x=r[g+0],S.y=r[g+1],S.z=r[g+2];let A=p(S)/2/Math.PI+.5,C=u(S)/Math.PI+.5;o.push(A,1-C)}_(),d()}function d(){for(let S=0;S<o.length;S+=6){let g=o[S+0],A=o[S+2],C=o[S+4],T=Math.max(g,A,C),w=Math.min(g,A,C);T>.9&&w<.1&&(g<.2&&(o[S+0]+=1),A<.2&&(o[S+2]+=1),C<.2&&(o[S+4]+=1))}}function f(S){r.push(S.x,S.y,S.z)}function m(S,g){let A=S*3;g.x=t[A+0],g.y=t[A+1],g.z=t[A+2]}function _(){let S=new L,g=new L,A=new L,C=new L,T=new Vt,w=new Vt,z=new Vt;for(let y=0,E=0;y<r.length;y+=9,E+=6){S.set(r[y+0],r[y+1],r[y+2]),g.set(r[y+3],r[y+4],r[y+5]),A.set(r[y+6],r[y+7],r[y+8]),T.set(o[E+0],o[E+1]),w.set(o[E+2],o[E+3]),z.set(o[E+4],o[E+5]),C.copy(S).add(g).add(A).divideScalar(3);let B=p(C);x(T,E+0,S,B),x(w,E+2,g,B),x(z,E+4,A,B)}}function x(S,g,A,C){C<0&&S.x===1&&(o[g]=S.x-1),A.x===0&&A.z===0&&(o[g]=C/2/Math.PI+.5)}function p(S){return Math.atan2(S.z,-S.x)}function u(S){return Math.atan2(-S.y,Math.sqrt(S.x*S.x+S.z*S.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}},Us=class i extends Qr{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ds=class i extends be{constructor(t=.5,e=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);let a=[],c=[],l=[],h=[],d=t,f=(e-t)/s,m=new L,_=new Vt;for(let x=0;x<=s;x++){for(let p=0;p<=n;p++){let u=r+p/n*o;m.x=d*Math.cos(u),m.y=d*Math.sin(u),c.push(m.x,m.y,m.z),l.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,h.push(_.x,_.y)}d+=f}for(let x=0;x<s;x++){let p=x*(n+1);for(let u=0;u<n;u++){let S=u+p,g=S,A=S+n+1,C=S+n+2,T=S+1;a.push(g,A,T),a.push(A,C,T)}}this.setIndex(a),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ns=class i extends be{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,h=[],d=new L,f=new L,m=[],_=[],x=[],p=[];for(let u=0;u<=n;u++){let S=[],g=u/n,A=0;u===0&&o===0?A=.5/e:u===n&&c===Math.PI&&(A=-.5/e);for(let C=0;C<=e;C++){let T=C/e;d.x=-t*Math.cos(s+T*r)*Math.sin(o+g*a),d.y=t*Math.cos(o+g*a),d.z=t*Math.sin(s+T*r)*Math.sin(o+g*a),_.push(d.x,d.y,d.z),f.copy(d).normalize(),x.push(f.x,f.y,f.z),p.push(T+A,1-g),S.push(l++)}h.push(S)}for(let u=0;u<n;u++)for(let S=0;S<e;S++){let g=h[u][S+1],A=h[u][S],C=h[u+1][S],T=h[u+1][S+1];(u!==0||o>0)&&m.push(g,A,T),(u!==n-1||c<Math.PI)&&m.push(A,C,T)}this.setIndex(m),this.setAttribute("position",new $t(_,3)),this.setAttribute("normal",new $t(x,3)),this.setAttribute("uv",new $t(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Os=class extends on{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=ua,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function as(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ep(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var hi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},jr=class extends hi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eo,endingEnd:eo}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case no:r=t,a=2*e-n;break;case io:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case no:o=t,c=2*n-e;break;case io:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(n-e)/(s-e),x=_*_,p=x*_,u=-f*p+2*f*x-f*_,S=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*_+1,g=(-1-m)*p+(1.5+m)*x+.5*_,A=m*p-m*x;for(let C=0;C!==a;++C)r[C]=u*o[h+C]+S*o[l+C]+g*o[c+C]+A*o[d+C];return r}},ta=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(s-e),d=1-h;for(let f=0;f!==a;++f)r[f]=o[l+f]*d+o[c+f]*h;return r}},ea=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Ge=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=as(e,this.TimeBufferType),this.values=as(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:as(t.times,Array),values:as(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ea(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ta(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new jr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case cs:e=this.InterpolantFactoryMethodDiscrete;break;case ls:e=this.InterpolantFactoryMethodLinear;break;case js:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return cs;case this.InterpolantFactoryMethodLinear:return ls;case this.InterpolantFactoryMethodSmooth:return js}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&Ep(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===js,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(s)c=!0;else{let d=a*n,f=d-n,m=d+n;for(let _=0;_!==n;++_){let x=e[d+_];if(x!==e[f+_]||x!==e[m+_]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,f=o*n;for(let m=0;m!==n;++m)e[f+m]=e[d+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Ge.prototype.TimeBufferType=Float32Array;Ge.prototype.ValueBufferType=Float32Array;Ge.prototype.DefaultInterpolation=ls;var Un=class extends Ge{};Un.prototype.ValueTypeName="bool";Un.prototype.ValueBufferType=Array;Un.prototype.DefaultInterpolation=cs;Un.prototype.InterpolantFactoryMethodLinear=void 0;Un.prototype.InterpolantFactoryMethodSmooth=void 0;var na=class extends Ge{};na.prototype.ValueTypeName="color";var ia=class extends Ge{};ia.prototype.ValueTypeName="number";var sa=class extends hi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let h=l+a;l!==h;l+=4)Ye.slerpFlat(r,0,o,l-a,o,l,c);return r}},Pi=class extends Ge{InterpolantFactoryMethodLinear(t){return new sa(this.times,this.values,this.getValueSize(),t)}};Pi.prototype.ValueTypeName="quaternion";Pi.prototype.DefaultInterpolation=ls;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Dn=class extends Ge{};Dn.prototype.ValueTypeName="string";Dn.prototype.ValueBufferType=Array;Dn.prototype.DefaultInterpolation=cs;Dn.prototype.InterpolantFactoryMethodLinear=void 0;Dn.prototype.InterpolantFactoryMethodSmooth=void 0;var ra=class extends Ge{};ra.prototype.ValueTypeName="vector";var aa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=l.length;d<f;d+=2){let m=l[d],_=l[d+1];if(m.global&&(m.lastIndex=0),m.test(h))return _}return null}}},Ap=new aa,oa=class{constructor(t){this.manager=t!==void 0?t:Ap,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};oa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fs=class extends se{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Bs=class extends Fs{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(se.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ar=new Jt,ec=new L,nc=new L,ca=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ai,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;ec.setFromMatrixPosition(t.matrixWorld),e.position.copy(ec),nc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(nc),e.updateMatrixWorld(),Ar.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ar),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ar)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var la=class extends ca{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},zs=class extends Fs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(se.DEFAULT_UP),this.updateMatrix(),this.target=new se,this.shadow=new la}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ma="\\[\\]\\.:\\/",Tp=new RegExp("["+ma+"]","g"),ga="[^"+ma+"]",wp="[^"+ma.replace("\\.","")+"]",Rp=/((?:WC+[\/:])*)/.source.replace("WC",ga),Cp=/(WCOD+)?/.source.replace("WCOD",wp),Pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ga),Lp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ga),Ip=new RegExp("^"+Rp+Cp+Pp+Lp+"$"),Up=["material","materials","bones","map"],ha=class{constructor(t,e,n){let s=n||Kt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Kt=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Tp,"")}static parseTrackName(t){let e=Ip.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Up.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Kt.Composite=ha;Kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Kt.prototype.GetterByBindingType=[Kt.prototype._getValue_direct,Kt.prototype._getValue_array,Kt.prototype._getValue_arrayElement,Kt.prototype._getValue_toArray];Kt.prototype.SetterByBindingTypeAndVersioning=[[Kt.prototype._setValue_direct,Kt.prototype._setValue_direct_setNeedsUpdate,Kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_array,Kt.prototype._setValue_array_setNeedsUpdate,Kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_arrayElement,Kt.prototype._setValue_arrayElement_setNeedsUpdate,Kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Kt.prototype._setValue_fromArray,Kt.prototype._setValue_fromArray_setNeedsUpdate,Kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Np=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="160");window.THREE={BackSide:me,BoxGeometry:In,BufferAttribute:Se,BufferGeometry:be,Color:Nt,CylinderGeometry:Is,DirectionalLight:zs,DodecahedronGeometry:Us,DoubleSide:Fe,DynamicDrawUsage:mc,Euler:oi,Float32BufferAttribute:$t,FogExp2:Ts,FrontSide:qe,Group:mn,HemisphereLight:Bs,InstancedMesh:Cs,Line:Ci,LineBasicMaterial:Ri,LineSegments:Ps,Matrix4:Jt,Mesh:Te,MeshBasicMaterial:ci,MeshLambertMaterial:Os,Object3D:se,PerspectiveCamera:Me,PlaneGeometry:Ti,Points:Ls,Quaternion:Ye,REVISION:"160",RingGeometry:Ds,Scene:ws,ShaderMaterial:He,SphereGeometry:Ns,Vector3:L,WebGLRenderTarget:ke,WebGLRenderer:wi};})();
;
(()=>{try{let _n=function(){const Y=document.createElement("script");Y.src="fx-557ce25bba.js",Y.async=!0,Y.onload=()=>{"serviceWorker"in navigator&&navigator.serviceWorker.ready.then(n=>n.active?.postMessage("audioReady")).catch(()=>{})},Y.onerror=()=>{++ko<3&&setTimeout(_n,900*ko)},document.head.appendChild(Y)};var Vi=_n;(()=>{const Y=THREE,n=new Map,E=new Y.MeshLambertMaterial({vertexColors:!0,side:Y.DoubleSide}),K={value:0};E.onBeforeRender=()=>{K.value=performance.now()*.004},E.onBeforeCompile=Z=>{Z.uniforms.sailT=K,Z.vertexShader=`attribute float furl; uniform float sailT;
`+Z.vertexShader.replace("#include <begin_vertex>",["#include <begin_vertex>","float fl = sailT + modelMatrix[3].x*.18 - furl*5. + position.y*.27;","if(furl>1.8){transformed.z-=(furl-2.)*.142*sin(sailT*.62+position.y*.59+modelMatrix[3].x*.13);}else transformed += max(0.,furl)*vec3(.15*sin(fl),.096*cos(fl*1.4),-.126*sin(fl));","if (furl < 0.) { float stroke = sailT*1.18 + modelMatrix[3].x*.17; transformed.yz += (-furl)*vec2(.14+.25*cos(stroke),.69*sin(stroke)); }"].join(`
`))};const fe=new WeakMap;window.setCrew=function(Z,q){const X=Z?.children?.[0],I=X&&fe.get(X.geometry);if(!I||!Number.isFinite(q))return;const V=Math.max(0,Math.min(I.cuts.length-1,Math.round(q)));if(!I.views[V]){const J=I.geo,$=new Y.BufferGeometry;for(const Ae in J.attributes)$.setAttribute(Ae,J.attributes[Ae]);$.setIndex(J.index),$.boundingSphere=J.boundingSphere,$.boundingBox=J.boundingBox,$.setDrawRange(0,I.cuts[V]),I.views[V]=$,fe.set($,I)}X.geometry=I.views[V],Z.userData.crew=V},window.makeShip=function(Z,q=!1,X){const I=Z==="chen",V=Z==="reinforce",J=Z==="mail"||V,$=Z==="fire";$||J?X=Z:["light","tower","assault","swift","skiff"].includes(X)||(X=I?"tower":"light");const Ae=Z+"-"+X+"-"+Number(q);if(n.has(Ae))return n.get(Ae).clone();const pe=new Y.Group,ce=[],Re=[],be=[],Ce={},oe=[],m=[];pe.userData.crew=0;const z=X==="skiff",v=X==="tower",i=X==="swift",Q=X==="assault",[j,de,h]=z?[11.5,1.58,.89]:J?[9.65,1.46,.94]:$?[11,1.45,.77]:i?[13.5,1.85,1.05]:Q?[20.5,3.15,2.05]:v?[26,4.46,2.95]:[16,2.31,1.48];Object.assign(pe.userData,{kind:X,side:Z,length:j,width:de*2,deck:h});const b=3940381,N=v?9316379:Q?5713698:8930089,ae=z?11957303:v?13058858:Q?8868146:i?12811073:11429689,ue=14524507,T=16104794,_e=13076818,Pe=V?16225303:J?16768889:I?1140095:11872795,Se=V?16761665:J?16774060:I?2598576:16075555,_=Q?2439481:v?1587525:4925728;function W(f,u,l,x){const C=Ce[x]||(Ce[x]=new Y.Color(x).toArray()),k=ce.length/3;Re.push(k,k+1,k+2),ce.push(...f,...u,...l),be.push(...C,...C,...C)}function xe(f,u,l,x,C){const k=Ce[C]||(Ce[C]=new Y.Color(C).toArray()),S=ce.length/3;ce.push(...f,...u,...l,...x),be.push(...k,...k,...k,...k),Re.push(S,S+1,S+2,S+2,S+3,S)}function Ze(f,u,l,x,C){return[[f-x,u,l-C],[f+x,u,l-C],[f+x,u,l+C],[f-x,u,l+C]]}function H(f,u,l){for(let x=0;x<f.length;x++){let C=(x+1)%f.length;xe(f[x],f[C],u[C],u[x],l)}}function B(f,u,l,x,C,k,S){const A=Ze(f,u-C/2,l,x/2,k/2),ge=Ze(f,u+C/2,l,x/2,k/2);H(A,ge,S),xe(...A,S),xe(...ge,S)}function c(f,u,l,x,C=l){let k=new Y.Vector3().fromArray(u).sub(new Y.Vector3().fromArray(f)).normalize(),S=new Y.Vector3(0,1,0);Math.abs(k.y)>.95&&S.set(1,0,0);let A=S.cross(k).normalize(),ge=k.clone().cross(A);const R=(U,me)=>[[1,1],[1,-1],[-1,-1],[-1,1]].map(([Fe,Ve])=>new Y.Vector3().fromArray(U).addScaledVector(A,me*Fe).addScaledVector(ge,me*Ve).toArray());let he=R(f,l),ye=R(u,C);H(he,ye,x),l>.065&&xe(...he,x),C>.065&&xe(...ye,x)}const M=[[-.5,.18,.48],[-.436,.65,.21],[-.31,.94,.04],[-.13,1,0],[.17,1,.02],[.35,.93,.15],[.468,.79,.33],[.5,.73,.42]];function p(f,u,l=1,x=0){let[C,k,S]=M[f];return[de*u*k*(.68+l*.32),h*(l+S*(.26+.74*l))+x,j*C*(.89+l*.11)]}const y=[[-.62,.04,3153954],[.04,.28,5843485],[.28,.33,2498598],[.33,.58,N],[.58,.64,ue],[.64,.92,ae],[.92,1,b]];for(let f=0;f<M.length-1;f++){let u=f+1;for(let l of[-1,1]){for(const[R,he,ye]of y)xe(p(f,l,R),p(u,l,R),p(u,l,he),p(f,l,he),ye);let x=p(f,l),C=p(u,l),k=v?.93:$?.22:.53;const S=(R,he)=>[R[0],R[1]+he,R[2]],A=R=>x.map((he,ye)=>he+R*(C[ye]-he));c(x,C,v?.1:.065,ue),c(S(x,k),S(C,k),v?.075:.05,ae),$||xe(S(x,.12),S(C,.12),S(C,k*.68),S(x,k*.68),Pe);let ge=Math.max(1,Math.round((C[2]-x[2])/1.35));for(let R=0;R<ge;R++){let he=A(R/ge);c(he,S(he,k+.12),v?.065:.046,b)}!$&&f>0&&f<6&&c(p(f,l,.16),p(f,l),.063,b)}for(let l=0;l<8;l++){let x=l*.25-1,C=x+.25;xe(p(f,x),p(u,x),p(u,C),p(f,C),[_e,12682321,13865813,_e][l%4])}}for(let f of[0,7]){for(let[l,x,C]of y)xe(p(f,-1,l),p(f,1,l),p(f,1,x),p(f,-1,x),C);let u=v?.93:$?.22:.53;xe(p(f,-1),p(f,1),p(f,1,1,u),p(f,-1,1,u),N),c(p(f,-1,1,u),p(f,1,1,u),.072,ue)}c([0,h*1.52,j*.425],[0,-.7,j*.535],.115,b),B(0,.1,j*.51,.22,h,.77,ae),c([0,h*.66,-j*.47],[0,h*1.92,-j*.53],.16,N,.09);function D(f,u,l,x,C){B(0,f+C*.47,u,l,C,x,ae),B(0,f+C*.68,u,l+.05,C*.35,x+.05,b);for(let k of[-1,1]){let S=Math.ceil(x/.8);for(let A=0;A<=S;A++)B(k*l/2,f+C*.5,u+x*(A/S-.5),.12,C,.1,N);S=Math.ceil(l/.76);for(let A=0;A<=S;A++)B(l*(A/S-.5),f+C*.5,u+k*x/2,.1,C,.13,N)}for(const k of[-1,1]){const S=k*(l/2+.055),A=u+k*(x/2+.055);B(S,f+C*.681,u,.052,.051,x,ue),B(0,f+C*.681,A,l,.051,.052,ue),B(S,f+C*.875,u,.096,.077,x+.17,Pe),B(0,f+C*.875,A,l+.17,.077,.096,Pe);for(const ge of[-1,1]){const R=[S,f+C*.658,u+ge*x*.47];c(R,[S+k*.23,f+C*.919,R[2]+ge*.228],.076,T),B(S,f+C*.94,u+ge*x*.49,.27,.105,.28,ae)}}B(0,f+C*.46,u,l+.19,.095,x+.19,ue),B(0,f+C,u,l+.8,.21,x+.88,b),B(0,f+C+.14,u,l+.85,.09,x+.92,T)}function G(f,u,l,x){for(let C of[-1,1]){const k=(S,A)=>[C*S*l*.5,f+(1-S)**2*l*.16+Math.pow(Math.abs(A),4)*S*.38,u+A*x*.5*(1-.24*(1-S))];for(let S=0;S<4;S++)for(let A=-5;A<5;A++){let ge=S/4,R=A/5;xe(k(ge,R),k(ge+.25,R),k(ge+.25,R+.2),k(ge,R+.2),A%2===0?_:3688010),S===3&&c(k(1,R),k(1,R+.2),.067,N),(A===-5||A===4)&&c(k(ge,A<0?-1:1),k(ge+.25,A<0?-1:1),.069,ue)}}for(const C of[-1,1]){const k=[0,f+l*.16,u+C*x*.405];c(k,[0,k[1]+.233,k[2]+C*.176],.107,T,.047);for(const S of[-1,1]){const A=[S*l*.5,f+.385,u+C*x*.5];c(A,[A[0]+S*.105,f+.602,A[2]+C*.144],.068,T,.015)}}c([0,f+l*.16,u-x*.41],[0,f+l*.16,u+x*.41],.11,_)}function ie(f,u,l,x,C=0){const k=ce.length,S=(A,ge)=>[C+l*(A*.69+.063*Math.sin(A*9)),u-x*ge+l*(.043*Math.sin(A*7)-.07*A),f+l*A*.77];for(let A=0;A<8;A++){const ge=A/8,R=ge+.125;for(let[he,ye,U]of[[0,.09,T],[.09,.91,A%4===0?Se:Pe],[.91,1,T]])xe(S(ge,he),S(R,he),S(R,ye),S(ge,ye),U)}for(let A=0;A<3;A++)W(S(1,A/3),S(1,(A+1)/3),S(1.28,(A+.5)/3),Se);for(let A=k;A<ce.length;A+=3)oe[A/3]=(ce[A+2]-f)/l}function le(f,u,l,x,C){const k=h+u,S=k-x-(C?2.65:1.57);if(c([0,h,f],[0,k,f],v?.17:.138,N,.073),B(0,k,f,.25,.24,.25,T),ie(f,k-.18,(C?3.4:2.25)*(q?1.54:1),C?q?1.95:1.56:1.04),q&&C){c([0,k,f],[0,k+1.05,f],.22,T,.01);for(const R of[-1,1])c([0,k+.11,f],[R*.59,k+.56,f],.125,ue,.018)}const A=(R,he)=>[(R-.5)*l*(1-.29*he*he)+he*l*.1,S+x*he+R*.11*l*he,f+l*(.28*(R-.5)-.139*Math.sin(R*Math.PI))],ge=ce.length;for(let R=0;R<7;R++){const he=R/7;for(let ye=0;ye<6;ye++){let U=ye/6;xe(A(U,he),A(U+1/6,he),A(U+1/6,he+1/7),A(U,he+1/7),q&&R===5?T:R===6?Pe:R%2?15519378:16770224),c(A(U,he),A(U+1/6,he),.037,ae)}for(let ye of[0,1])c(A(ye,he),A(ye,he+1/7),.053,N)}for(let R=0;R<7;R++){const he=R/7,ye=(R+1)/7;for(const U of[1,3,5]){const me=U/6;c(A(me,he),A(me,ye),.018,R===6?T:13016680)}for(const U of[0,1]){const me=A(U,he);B(...me,.124,.114,.133,R%2===0?T:N)}}for(let R=ge;R<ce.length;R+=3){const he=Math.max(0,1-Math.abs(ce[R]/(l*.51)));he>.05&&(oe[R/3]=2+he)}for(const R of[-1,1]){const he=(R+1)*.5,ye=A(he,1),U=A(he,0);c(ye,[0,k-.47,f],.028,7227690);const me=Math.min(f+j*.09,j*.44),Fe=[R*de*(me>j*.36?.8:.92),w(me)+.52,me];if(c(U,Fe,.033,6767660),B(...U,.183,.192,.176,T),R>0)for(let Ve=0;Ve<3;Ve++)B(0,h+1.18+Ve*.179,f,.397,.084,.39,14327906)}c(A(0,1),A(1,1),.054,b);for(let R of[-1,1])c([0,k-1,f],[de*(f>j*.3?.81:.86)*R,w(Math.min(f+j*.13,j*.446))+.42,Math.min(f+j*.13,j*.446)],.025,b)}function w(f){let u=1;for(;u<7&&f>j*M[u][0];)u++;const l=M[u-1],x=M[u];return h*(1+l[2]+(x[2]-l[2])*(f/j-l[0])/(x[0]-l[0]))}function P(f,u,l,x=0,C=w(u)){const k=Re.length;pe.userData.crew++;const S=l==="chief",A=l==="bow",ge=l==="helm",R=l==="oar",he=15182448,ye=3424586,U=2236455,me=J?8669492:I?1338250:11741213,Fe=S?16763479:I?6931914:16547920,Ve=z?S?1.037:.965:S?1.15:J?.96:1.07,ht=Math.cos(x)*Ve,nt=Math.sin(x)*Ve,Oe=(Be,$e,ot)=>[f+Be*ht+ot*nt,C+$e*Ve,u-Be*nt+ot*ht],tt=(Be,$e,ot,Pt,Dt=ot)=>c(Oe(...Be),Oe(...$e),ot*Ve,Pt,Dt*Ve),Xt=(Be,$e,ot=$e)=>Array.from({length:6},(Pt,Dt)=>Oe(Math.cos(Dt*6.283/6)*$e,Be,Math.sin(Dt*6.283/6)*ot)),ft=(Be,$e,ot,Pt,Dt,an=1)=>H(Xt(Be,$e,$e*an),Xt(ot,Pt,Pt*an),Dt);for(const Be of[-1,1])tt([Be*.189,.07,Be*.094],[Be*.13,.73,0],.094,U,.112),tt([Be*.19,.082,Be*.094],[Be*.19,.082,Be*.094-.15],.081,b);ft(.53,.33,.91,.223,me,.78),ft(.54,.33,.61,.316,Fe,.78),ft(.85,.219,1.31,.342,R||ge?me:ye,.69),ft(.84,.235,.935,.251,S?T:5583140,.77),ft(1.27,.335,1.35,.19,me,.71),tt([0,1.36,-.015],[0,1.654,-.015],.166,he),tt([0,1.34,.128],[0,1.6,.131],.109,U),R||ge||A?(ft(1.57,.251,1.72,.186,U),ft(1.71,.19,1.81,.028,U),tt([0,1.66,.13],[.146,1.46,.41],.065,me,.015),ft(1.57,.257,1.625,.25,me)):(ft(1.55,.279,1.628,.254,S?T:ye),ft(1.626,.253,1.838,.064,ye),tt([0,1.82,0],[0,1.94,0],.061,T,.043),tt([0,1.94,0],[.022,2.024,.161],.052,Se,.076),tt([.022,2.024,.161],[.08,1.83,.34],.074,Se,.008));for(const Be of[-1,1]){const $e=[Be*.39,A?1.15:1.012,A&&Be===1?.16:-.153];let ot=[Be*.3,1.16,-.364];A&&(ot=Be===1?[.056,1.36,-.236]:[-.12,1.31,-.66]),(ge||R)&&(ot=[Be*.218,.936,-.41]),S&&(ot=Be===1?[.32,1.56,-.78]:[-.295,.875,-.27]),tt([Be*.264,1.26,0],$e,.114,me,.09),tt($e,ot,.088,Fe,.073),tt(ot,[ot[0],ot[1],ot[2]-.1],.069,he),!R&&!ge&&tt([Be*.25,1.27,0],[Be*.372,1.196,0],.128,S?T:ye,.116)}if(A){const Be=[[-.094,.595,-.46],[-.13,.88,-.671],[-.12,1.31,-.712],[-.115,1.73,-.67],[-.092,2.03,-.468]];for(let $e=0;$e<4;$e++)tt(Be[$e],Be[$e+1],.033,7749926);for(let $e of[0,4])tt(Be[$e],[.056,1.36,-.26],.009,16244656);tt([.056,1.36,-.26],[-.26,1.306,-1.12],.018,N),tt([-.26,1.306,-1.12],[-.304,1.29,-1.23],.047,12964559,.001),tt([-.186,.79,.25],[.235,1.5,.277],.099,6896162)}else if(l==="guard"){tt([.31,.12,-.23],[.3,2.72,-.58],.029,5583399),tt([.3,2.7,-.58],[.3,3.06,-.63],.079,12965592,.001),tt([.3,2.68,-.58],[.32,2.47,-.464],.045,Se,.097);const Be=($e,ot)=>Array.from({length:9},(Pt,Dt)=>Oe(-.31+$e*Math.cos(Dt*.698),1+$e*Math.sin(Dt*.698),ot));H(Be(.374,-.49),Be(.318,-.528),T),H(Be(.318,-.528),Be(.048,-.635),10707763),tt([-.31,1,-.62],[-.31,1,-.68],.082,T,.041)}else if(l==="flag"){const Be=Oe(.3,3.68,-.388);c(Oe(.3,.028,-.388),Be,.041,b),ie(Be[2],Be[1],J?3.43:q?2.1:1.58,J?1.55:1.04,Be[0])}else if(ge)tt([-.39,.926,-.43],[.39,.926,-.43],.06,ae),c(Oe(0,.926,-.43),[0,h*1.48,j*.43],.06,N);else if(R){const Be=f<0?-1:1;if(z){const $e=Oe(0,.91,-.353),ot=ce.length,Pt=[Be*1.523,w(u)+.539,u+.072],Dt=[Be*3.051,.211,u+.652],an=[Be*3.609,.006,u+.871];c($e,Pt,.052,ae),c(Pt,Dt,.048,N);const yn=(ct,Vt,Jt)=>[[ct[0],ct[1]-Jt,ct[2]-Vt],[ct[0],ct[1]+Jt,ct[2]-Vt],[ct[0],ct[1]+Jt,ct[2]+Vt],[ct[0],ct[1]-Jt,ct[2]+Vt]],tn=yn(Dt,.076,.052),et=yn(an,.168,.037);H(tn,et,ae),xe(...et,T);for(let ct=ot;ct<ce.length;ct+=3)oe[ct/3]=-Math.max(0,(Math.abs(ce[ct])-1.523)/2.086)}else if(i){const $e=Oe(0,.946,-.358),ot=ce.length,Pt=[Be*3.5,.37,u+.42],Dt=[Be*4.54,.025,u+.82];c($e,Pt,.056,7814944);const an=(et,ct,Vt)=>[[et[0],et[1]-Vt,et[2]-ct],[et[0],et[1]-Vt,et[2]+ct],[et[0],et[1]+Vt,et[2]+ct],[et[0],et[1]+Vt,et[2]-ct]],yn=an(Pt,.07,.054),tn=an(Dt,.165,.041);H(yn,tn,ae),xe(...tn,T),c([Be*4.25,.125,u+.706],[Be*4.285,.105,u+.714],.133,T);for(let et=ot;et<ce.length;et+=3)oe[et/3]=-Math.max(0,(Math.abs(ce[et])-1.59)/2.95)}else c(Oe(-.24,.91,-.35),[Be*3.34,0,u+.67],.054,ae)}else if(S){const Be=[Oe(-.24,1.34,.18),Oe(.24,1.34,.18)],$e=[Oe(-.45,.19,.46),Oe(.45,.19,.46)];xe(Be[0],Be[1],$e[1],$e[0],Se),c($e[0],$e[1],.04,T)}const zt=S?1e3:ge?950:R?900:l==="flag"?620:0;m.push({start:k,end:Re.length,order:zt+pe.userData.crew*23%31})}function re(f,u,l,x,C){c([f,w(u),u],[f,l,u],.096,N,.057),c([f,l-.025,u],[f,l+.344,u],.125,T,.008),ie(u,l-.073,x,C,f)}function je(){const u=q?7.72:7.1;re(0,-3.74,u,q?3.69:3.07,q?1.43:1.21);const l=4.88;c([-2.31,l-.24,-3.74],[2.31,l+.24,-3.74],.068,N),c([-2.13,l-.38,-3.74],[2.13,l+.055,-3.74],.134,15255439);for(let x=-3;x<=3;x++){const C=x*.608,k=l+C*.103;c([C-.03,k-.108,-3.74],[C+.03,k-.106,-3.74],.188,x===0?Pe:6504739)}for(const x of[-1,1]){c([0,u-1.53,-3.74],[x*de*.883,h+.37,.25],.021,4731168),c([x*de*.96,h+.35,-3.46],[x*de*.96,h+.447,3.37],.054,T);for(let S=0;S<4;S++){const A=-2.35+1.513*S,ge=x*1.04;P(ge,A,"oar",-x*1.545);const R=w(A);c([x*1.73,R+.444,A+.122],[x*1.73,R+.812,A+.122],.061,pt),c([x*1.735,R+.748,A+.122],[x*1.885,R+.748,A+.122],.079,T)}P(x*.665,-4.78,"bow",-x*.7);const C=p(1,x,.69),k=p(1,x,.69);C[0]+=x*.09,k[0]+=x*.23,c(C,k,.223,T,.165),c(k,[k[0]+x*.075,k[1],k[2]],.101,_)}for(let x=0;x<4;x++){const C=-2.35+1.513*x;B(0,w(C)+.166,C,3.32,.114,.307,ae)}P(.096,3.738,q?"chief":"guard",0),P(-.134,5.535,"helm",-.35),re(-.976,4.7,q?5.69:4.94,q?2.19:1.84,.948),c([0,h*1.477,-j*.501],[0,2.54,-j*.56],.123,Pe,.052),c([0,2.47,-j*.556],[0,2.77,-j*.573],.082,T,.008)}function we(f,u,l){const x=de*(1-.075*Math.pow(Math.abs(u/7.5),2)),C=w(u)+.626,k=(S,A)=>Array.from({length:10},(ge,R)=>[f*(x+A),C+S*Math.sin(R*Math.PI*.2),u+S*Math.cos(R*Math.PI*.2)]);for(let S=0;S<4;S++){const A=S*Math.PI*.5,ge=(R,he,ye)=>[f*(x+ye),C+R*Math.sin(A+he),u+R*Math.cos(A+he)];xe(ge(.146,0,.319),ge(.228,.304,.297),ge(.36,0,.272),ge(.228,-.304,.297),T)}H(k(.65,.058),k(.65,.14),4074275),H(k(.65,.14),k(.568,.182),T),H(k(.568,.182),k(.428,.226),l%2?_:Pe),H(k(.428,.226),k(.373,.239),ue),H(k(.373,.239),k(.125,.3),l%2?Pe:_),H(k(.125,.3),k(.009,.424),T),H(k(.65,.058),k(.001,.042),6370846)}function ze(){const l=(x,C,k=0)=>[Math.sin(x)*(1.85+k),h+.577+Math.cos(x)*(1.83+k),C];for(let x=0;x<8;x++){const C=-4.3+10.219999999999999*x/8,k=-4.3+(5.92- -4.3)*(x+1)/8;for(let S=0;S<8;S++){const A=(S-4)*Math.PI/8,ge=(S-3)*Math.PI/8,R=[5915184,7427385,9200186,9924418][x%2*2+Math.abs((S+1)%2)];xe(l(A,C),l(A,k),l(ge,k),l(ge,C),R),c(l(A,C,.025),l(ge,C,.025),.052,x===0?T:3549218),x===7&&c(l(A,k,.025),l(ge,k,.025),.058,T)}}for(const x of[-1,1]){for(let C=0;C<9;C++){const k=-4.3+10.219999999999999*C/8;c([x*1.845,h,k],[x*1.845,h+.681,k],.082,N)}for(const C of[.344,1.038,1.552])c(l(C*x,-4.3,.06),l(C*x,5.92,.06),.053,C<.4?ue:N);for(let C=0;C<10;C++)we(x,-6.33+C*1.42,C);for(let C=0;C<10;C++){const k=-7.95+C*1.745,S=["guard","flag","bow","guard","bow","guard","bow","bow","flag","guard"][C];P(x*(C===0?1.79:C===9?1.876:2.378),k,S,-x*(C===0?.45:1.275))}for(let C=0;C<7;C++){const k=-5.013+C*1.7,S=ce.length;c([x*2.926,h*.668,k],[x*4.51,.319,k+1.006],.059,6962464),c([x*4.51,.319,k+1.006],[x*4.87,.016,k+1.302],.078,ae,.124);for(let A=S;A<ce.length;A+=3)oe[A/3]=-Math.max(0,Math.abs(ce[A])-2.926)/1.944}c([x*2.245,h+.238,-7.843],[x*.45,h+.679,-10.22],.132,_)}le(-5.016,9.077,6.12,3.316,!0),re(0,6.32,q?8.886:8.27,q?2.872:2.322,1.063),P(0,-7.252,q?"chief":"guard",0),P(.1,8.931,"helm",-.43),c([0,h*1.251,-j*.495],[0,h*1.635,-j*.548],.207,_,.116),c([0,h*1.635,-j*.548],[0,h*1.86,-j*.564],.128,T,.015);for(const x of[-1,1])c([x*de*.6,h*1.25,j*.488],[x*de*.6,h*1.87,j*.488],.099,T)}const pt=5387039;function kt(){const u=q?6.79:6.15,l=w(1.57),x=q?.46:.32;c([0,l,1.57],[0,u,1.57],.103,N,.05),c([0,u-.05,1.57],[0,u+x,1.57],.126,T,.005);for(const k of[.2,.33,u-l-.14,u-l-2.26])B(0,l+k,1.57,.221,.068,.219,T);const C=(k,S,A,ge,R)=>{const he=ce.length,ye=(U,me)=>[k+ge*(.756*U+.064*Math.sin(7*U)),A-R*(me*(1-U)+U*.41)+.118*Math.sin(7*U),S+ge*.665*U];for(let U=0;U<7;U++){const me=U/7,Fe=(U+1)/7;for(const[Ve,ht,nt]of[[0,.083,T],[.083,.917,U===0||U===4?Se:Pe],[.917,1,T]])U===6?W(ye(me,Ve),ye(1,.5),ye(me,ht),nt):xe(ye(me,Ve),ye(Fe,Ve),ye(Fe,ht),ye(me,ht),nt)}for(let U=he;U<ce.length;U+=3)oe[U/3]=(ce[U+2]-S)/ge*1.48};C(0,1.57,u-.11,q?4.046:3.716,2.18),q&&C(0,1.57,u-2.37,2.596,.682);for(const k of[-1,1]){c([0,u-2.39,1.57],[k*1.438,w(2.69)+.485,2.69],.022,6701090),c([k*1.45,w(-2.825)+.2,-2.825],[k*1.5,w(1.93)+.21,1.93],.055,T);for(const S of[-1.759,.439]){P(.854*k,S,"oar",-k*1.568);const A=w(S);c([k*1.5,A+.382,S+.075],[k*1.5,A+.688,S+.075],.064,b),B(k*1.5,A+.63,S+.075,.168,.078,.168,T)}for(const S of[-2.754,-.633,1.546]){const A=w(S)+.443,ge=S<-2?1.534:1.575,R=(he,ye)=>Array.from({length:8},(U,me)=>{const Fe=(me+.5)*Math.PI/4;return[k*(ge+ye),A+he*Math.cos(Fe),S+he*Math.sin(Fe)]});H(R(.51,.036),R(.435,.084),T),H(R(.435,.084),R(.251,.127),Pe),H(R(.251,.127),R(.143,.154),4334874),H(R(.143,.154),R(0,.244),T),H(R(.51,.036),R(0,.007),6636837)}}for(const k of[-1.759,.439])B(0,w(k)+.119,k,2.746,.126,.286,ae);P(-.606,-3.8,"guard",.638),P(.609,-3.59,"bow",-.795),P(.154,2.886,q?"chief":"guard",0),P(-.087,4.604,"helm",-.243),B(.857,w(3.979)+.187,3.979,.487,.375,.824,N);for(const k of[3.767,4.184])B(.857,w(3.979)+.209,k,.508,.381,.073,T);c([0,h*1.706,-j*.511],[0,h*2.314,-j*.548],.115,Pe,.083),c([0,h*2.314,-j*.548],[0,h*2.532,-j*.553],.112,T,.009)}if(z)kt();else if(i)je();else if(Q)ze();else if(V){P(-.61,-.58,"oar",1.12),P(.61,-.58,"oar",-1.12),P(-.63,-3.15,"flag"),P(.5,3.43,"helm",-.22);for(const f of[-2.66,-1.06,.46,2.35])B(0,h+.052,f,2.37,.104,.18,ae);for(const f of[-1,1])c([f*1.28,h+.36,-2.27],[f*1.28,h+.36,2.27],.062,T)}else if(J){P(-.61,-.58,"oar",1.12),P(.61,-.58,"oar",-1.12),P(-.32,-2.58,"flag"),P(.37,3.09,"helm",-.22);for(const f of[-1.56,1.12])B(0,h+.27,f,2.48,.14,.42,ae);B(0,h+.27,2,.92,.48,.56,10838060),B(0,h+.43,2,.16,.24,.59,T)}else if($){for(let f=-1;f<=1;f++)for(let u=-2;u<=2;u++){let l=f*.73,x=u*1.28,C=h+.48+Math.abs(f)*.07;B(l,C,x,.69,.91,1.17,(f+u)%2?14065991:11170101);for(let k of[-.31,.31])B(l,C,x+k,.72,.95,.06,b)}for(const[f,u]of[[-.68,-2.51],[.68,-1.34],[-.68,0],[.68,1.29],[-.68,2.5]]){const l=h+.95,x=14791507,C=3489863;B(f,l+.39,u,.46,.77,.33,C),c([f-.426,l+.61,u],[f+.426,l+.61,u],.086,x),c([f,l+.75,u],[f,l+1.051,u],.156,x),c([f,l+1,u],[f,l+1.28,u],.236,C,.025),B(f,l+.2,u,.485,.09,.356,N),c([f+.38,l-.41,u],[f+.38,l+1.91,u-.16],.037,b),c([f+.38,l+1.91,u-.16],[f+.38,l+2.28,u-.2],.08,14083818,.005),W([f+.38,l+1.89,u-.16],[f+.38,l+1.74,u-.16],[f+.597,l+2.03,u-.16],13621719)}c([0,h,3.6],[0,3.2,3.6],.068,N),ie(3.6,3.2,1.55,.66)}else{if(v?(D(h,4.47,6.8,10.3,2.28),D(h+2.4,5.44,5.3,6.85,1.92),D(h+4.48,5.48,4.17,4.78,1.79),G(h+6.5,5.48,5.94,6.39),D(h,-8.45,5.22,3.7,1.44),G(h+1.73,-8.45,6.66,5),le(-3.48,16.6,10.35,10.88,!0),le(9.89,13.62,6.68,5.73,!1)):(D(h,3.74,2.92,4.12,1.41),G(h+1.68,3.74,3.91,5.07),le(-1.49,11.36,7.08,7.29,!0)),v){for(const f of[-1,1]){const u=-f*1.19;for(let l=0;l<5;l++)P(f*3.59,-5.61+l*1.09,["guard","bow","flag","bow","guard"][l],u);for(let l=0;l<4;l++)P(f*3.845,.49+l*1.945,["bow","guard","bow","guard"][l],u);for(let l=0;l<3;l++)P(f*3.192,1.03+l*2.9,["guard","bow","flag"][l],u,h+2.51);P(f*2.57,10.85,"guard",u),P(f*1.55,11.5,"flag",u)}P(-.74,11.4,"helm",-.6),P(0,.67,q?"chief":"bow",0,h+2.51)}else{for(const f of[-1,1]){const u=-f*1.15;for(let l=0;l<6;l++){const x=-5.6+l*1.245;P(f*(l===0?1.255:1.59),x,["guard","bow","guard","bow","guard","bow"][l],l===0?u*.5:u);const C=ce.length,k=(S,A)=>[f*(1.81+1.95*S),h+.49+(.025-h-.49)*S,x+.38+1.21*S+A];xe(k(.745,-.066),k(.745,.066),k(.998,.155),k(.998,-.155),ae),xe(k(.881,-.123),k(.881,.123),k(.933,.142),k(.933,-.142),T),c([f*1.81,h+.49,x+.38],[f*3.76,.025,x+1.59],.048,ae);for(let S=C;S<ce.length;S+=3)oe[S/3]=-Math.max(0,Math.abs(ce[S])-1.81)/1.95}P(f*1.11,6.68,"flag",u)}P(.085,7.23,"helm",-.34),P(0,.59,q?"chief":"guard",0)}if(q){const f=v?5.47:3.76,u=v?h+7.53:h+2.32;for(const l of[-1,1]){const x=l*(v?1.75:1.22);c([x,u-.89,f],[x,u+2.81,f],.062,N),c([x,u+2.81,f],[x,u+3.17,f],.126,T,.004),ie(f,u+2.74,1.94,1.17,x)}for(const l of[-1,1])c(p(7,l,1,.12),p(7,l,1,v?.96:.55),.111,T);c(p(7,-1,1,.09),p(7,1,1,.09),.079,T)}}function bt(){if(J||$)return;const f=16764530,u=10969133,l=2502965,x=2242616,C=(U,me,Fe)=>[U[0]+(me[0]-U[0])*Fe,U[1]+(me[1]-U[1])*Fe,U[2]+(me[2]-U[2])*Fe],k=Math.PI*2;for(const U of[-1,1]){const me=(nt,Oe,tt)=>{let Xt=p(nt,U,Oe);return Xt[0]+=U*tt,Xt};for(let nt=0;nt<7;nt++){for(const[Oe,tt,Xt]of[[.353,.034,u],[.559,.025,b],[.739,.019,N],[.876,.04,T]]){const ft=(zt,Be)=>me(zt,Oe+Be,tt);xe(ft(nt,-.017),ft(nt+1,-.017),ft(nt+1,.017),ft(nt,.017),Xt)}if(c(me(nt,.92,.036),me(nt+1,.92,.036),v?.082:.054,l),nt!==0){const Oe=me(nt,.565,.102);c([Oe[0],Oe[1]-.025,Oe[2]],[Oe[0]+U*.043,Oe[1]-.025,Oe[2]],.062,f)}}if(!i){const nt=me(1,.704,.144),Oe=(Xt,ft)=>Array.from({length:12},(zt,Be)=>{const $e=Be*k/12,ot=Xt*Math.cos($e),Pt=Xt*Math.sin($e);return[nt[0]+U*(ft+.49*ot+.24*Pt),nt[1]+Pt-.175*ot,nt[2]+ot*1.24]}),tt=v?.482:Q?.365:.28;H(Oe(tt,.015),Oe(tt*.849,.073),l),H(Oe(tt*.849,.073),Oe(tt*.483,.16),f),H(Oe(tt*.483,.16),Oe(.002,.206),1645600)}const Fe=p(7,U),Ve=p(7,U,1,v?1.22:.862);c(Fe,Ve,.082,N),B(Ve[0],Ve[1],Ve[2],.225,.138,.225,f);const ht=p(1,U,1,.32);c(ht,[ht[0],ht[1]+.432,ht[2]],.092,b);for(const nt of[.257,.357])B(ht[0],ht[1]+nt,ht[2],.242,.05,.242,ue)}const S=j*.5+.074,A=h*1.42+(v?.43:.28),ge=de*.724,R=v?.735:.45;B(0,A,S,ge*2,R,.122,Pe);for(const U of[-1,1])B(0,A+U*R*.505,S+.021,ge*2+.074,.078,.166,f);const he=(U,me,Fe=0)=>[U,A+me*R,S+.081+Fe];for(const U of[-1,1]){for(let me=0;me<3;me++){const Fe=U*ge*(.31+me*.226),Ve=ge*.104,ht=(nt,Oe)=>c(nt,Oe,v?.036:.023,T);ht(he(Fe-Ve,0),he(Fe,.269)),ht(he(Fe,.269),he(Fe+Ve,0)),ht(he(Fe+Ve,0),he(Fe,-.269)),ht(he(Fe,-.269),he(Fe-Ve,0))}B(U*ge*.929,A,S+.118,.088,R,.082,u)}const ye=(U,me)=>Array.from({length:12},(Fe,Ve)=>he(R*U*Math.sin(Ve*k/12),U*Math.cos(Ve*k/12),me));H(ye(.656,.02),ye(.526,.057),f),H(ye(.526,.057),ye(.23,.085),x),H(ye(.23,.085),ye(0,.119),f);for(const U of[.27,.59])B(0,h*U-.14,j*.51,.246,.076,.792,u);for(const U of[-1,1]){const me=p(6,U,1,.46),Fe=[0,h*1.53,j*.432];c(me,C(me,Fe,.57),.024,11172166),c(C(me,Fe,.57),Fe,.024,11172166)}}bt();const Ge=new Y.BufferGeometry;Ge.setAttribute("furl",new Y.BufferAttribute(Float32Array.from({length:ce.length/3},(f,u)=>oe[u]||0),1)),Ge.setAttribute("position",new Y.Float32BufferAttribute(ce,3)),Ge.setAttribute("color",new Y.Float32BufferAttribute(be,3)),Ge.computeBoundingSphere(),Ge.computeBoundingBox();const ut=Ge.boundingBox.getSize(new Y.Vector3);if(Object.assign(pe.userData,{maxCrew:m.length,height:Ge.boundingBox.max.y,bounds:{length:ut.z,width:ut.x,height:ut.y}}),m.length){const f=[],u=(k,S)=>{for(let A=k;A<S;A++)f.push(Re[A])};let l=0;for(const k of m)u(l,k.start),l=k.end;u(l,Re.length);const x=[f.length];for(const k of m.sort((S,A)=>A.order-S.order))u(k.start,k.end),x.push(f.length);Ge.setIndex(f),Ge.setDrawRange(0,f.length);const C={geo:Ge,cuts:x,views:[]};C.views[m.length]=Ge,fe.set(Ge,C)}else Ge.setIndex(Re);Ge.computeVertexNormals();const St=new Y.Mesh(Ge,E);return St.castShadow=St.receiveShadow=!0,pe.add(St),n.set(Ae,pe),pe.clone()};const ne=new Map,se=window.makeShip;window.makeShip=function(Z,q=!1,X){if(X!=="sea"&&X!=="courier"||!["chen","zhu"].includes(Z))return se.apply(this,arguments);const I=X+"_"+Z+"_"+Number(q);if(ne.has(I))return ne.get(I).clone();const V=X==="sea",J=se(Z,q,V?"assault":"swift"),$=J.children[0],Ae=$.geometry,pe=fe.get(Ae),ce=[],Re=[],be=[],Ce=[],oe=new Map,m=6765859,z=3679260,v=16103761,i=7951415,Q=Z==="chen"?1139066:10168347,j=Z==="chen"?3257268:15291170;function de(H,B,c=0){oe.has(H)||oe.set(H,new Y.Color(H).toArray());const M=ce.length/3;for(const p of B)ce.push(...p),Re.push(...oe.get(H)),be.push(c?c(p):0);for(let p=2;p<B.length;p++)Ce.push(M,M+p-1,M+p)}function h(H,B,c,M,p=c){const y=new Y.Vector3().fromArray(B).sub(new Y.Vector3().fromArray(H)).normalize(),D=new Y.Vector3(Math.abs(y.y)>.8?1:0,Math.abs(y.y)>.8?0:1,0).cross(y).normalize(),G=y.clone().cross(D),ie=(P,re)=>[[1,1],[1,-1],[-1,-1],[-1,1]].map(([je,we])=>new Y.Vector3().fromArray(P).addScaledVector(D,je*re).addScaledVector(G,we*re).toArray()),le=ie(H,c),w=ie(B,p);for(let P=0;P<4;P++){let re=(P+1)%4;de(M,[le[P],w[P],w[re],le[re]])}de(M,le),de(M,w)}const b=V?1.46:-.32,N=V?16.72:10.74,ae=V?8.62:4.98,ue=V?9:6;h([0,V?4.29:1.08,b],[0,N,b],V?.165:.108,m,.065);for(let H=0;H<3;H++)h([0,N-.18*H,b],[0,N-.18*H+.085,b],.127,v);h([0,N+.08,b],[0,N+.7,b],.134,v,.006);const T=(H,B)=>[ae*((H-.5)*(1-(V?.25:.78)*B*B)+(V?.095:.135)*B),(V?5.94:3.58)+(V?8.14:4.59)*B+H*(V?.72:1.03)*B,b+ae*((V?.43:.31)*(H-.5)-.135*Math.sin(Math.PI*H))-.05],_e=H=>2+Math.max(0,1-2*Math.abs(H[0])/ae)*.81;for(let H=0;H<ue;H++){const B=H/ue,c=(H+1)/ue;for(let M=0;M<8;M++){const p=M/8,y=(M+1)/8,D=H===ue-1||H===0?Q:H===ue-2?v:V?M===0||M===7?j:H%2?16768929:16771777:M===H||M===H+1?j:H%2?16764778:16768401;de(D,[T(p,B),T(y,B),T(y,c),T(p,c)],_e),h(T(p,B),T(y,B),.036,m),H===ue-1&&h(T(p,c),T(y,c),.049,z)}for(const M of[0,.25,.75,1])h(T(M,B),T(M,c),M===0||M===1?.041:.016,i)}for(const H of[-1,1]){const B=[H*(V?2.72:1.62),V?2.76:1.65,V?5.36:2.35];h([0,N-1.35,b],B,.024,z),h(T((H+1)/2,0),B,.029,i),h(T((H+1)/2,1),[0,N-.45,b],.024,z),V&&h([0,N-2,b],[H*2.55,2.65,-6.42],.022,i)}function Pe(H,B,c,M){const p=(y,D)=>[B*y*.67,H-.27*y+.11*Math.sin(y*8)-c*D*(1-.95*y),b+B*y*.79+.09*Math.sin(7*y)];for(let y=0;y<10;y++){const D=y/10,G=(y+1)/10;de(y===1||y===2?v:M,[p(D,0),p(G,0),p(G,1),p(D,1)],ie=>ie[0]/B*1.44)}}V?Pe(N-.12,q?5.2:4.35,1.44,Q):(Pe(N-.08,4.16,.79,Q),Pe(N-.98,3.42,.67,j));const Se=new Y.BufferGeometry,_=ce.length/3;for(const[H,B]of Object.entries({position:ce,color:Re,furl:be})){const c=Ae.getAttribute(H),M=new Float32Array(B.length+c.array.length);M.set(B),M.set(c.array,B.length),Se.setAttribute(H,new Y.BufferAttribute(M,c.itemSize))}const W=Ce.length;for(const H of Ae.index.array)Ce.push(H+_);Se.setIndex(Ce),Se.setDrawRange(0,Ce.length),Se.computeVertexNormals(),Se.computeBoundingBox(),Se.computeBoundingSphere();const xe={geo:Se,cuts:pe.cuts.map(H=>H+W),views:[]};xe.views[J.userData.maxCrew]=Se,fe.set(Se,xe),$.geometry=Se;const Ze=Se.boundingBox.getSize(new Y.Vector3);return Object.assign(J.userData,{kind:X,height:Se.boundingBox.max.y,bounds:{length:Ze.z,width:Ze.x,height:Ze.y}}),ne.set(I,J),J.clone()}})(),window.addHills=function(Y){const n=THREE,E=Math.PI*2,{sin:K,cos:fe,pow:ne,max:se,min:Z}=Math;let q=1363;const X=()=>(q=Math.imul(1664525,q)+1013904223>>>0)/4294967296,I=[],V=[],J={};function $(oe,m,z,v,i=1){const Q=J[v]||(J[v]=new n.Color(v));I.push(...oe,...m,...z);for(let j=0;j<3;j++)V.push(Q.r*i,Q.g*i,Q.b*i)}function Ae(oe,m,z,v,i,Q,j,de,h=0){const b=(N,ae,ue)=>[oe+fe(N*E/j)*ae,ue+h*(N%2),z+K(N*E/j)*ae];for(let N=0;N<j;N++){const ae=b(N,v,m),ue=b(N+1,v,m),T=b(N,i,m+Q),_e=b(N+1,i,m+Q);$(ae,T,ue,de),i>0&&$(ue,T,_e,de)}}function pe(oe,m,z){Ae(oe,m-4,z,5.5,4.25,5,8,10983028);for(let v=0;v<5;v++){let i=3.4-v*.36;Ae(oe,m+1,z,i,i,2.2,8,9061162),Ae(oe,m+1.35,z,i+.045,i+.045,1.2,8,15717026),Ae(oe,m+3.2,z,i,i+1.7,.5,16,7093545,.25),Ae(oe,m+3.7,z,i+1.7,v===4?.2:i-.3,v===4?2.6:1.15,16,2242875,.25),m+=3.75}Ae(oe,m+1,z,.55,.01,5,8,5453604)}function ce([oe,m,z]){const v=2.5+X()*4.4,i=[2377785,2509632,4281656,3427638,4676669][Math.floor(X()*5)];Ae(oe,m-v*.38,z,.23,.08,v*.9,4,5521971),Ae(oe,m+v*.17,z,v*.38,.02,v*.57,5,i),Ae(oe+.1,m+v*.44,z,v*.29,0,v*.56,5,i)}function Re(oe,m,z,v,i,Q,j){const de=fe(oe),h=K(oe),b=E*X(),N=E*X(),ae=Q?28:38,ue=Q?8:10,T=(_,W)=>{let xe=1+.093*K(W*3+b)+.067*fe(W*5+N)+.056*K(W*8+b),Ze=_*fe(W)*xe,H=_*K(W)*xe,B=i*ne(se(0,1-ne(_,1.17)),1.45)*(1+Z(1,_*5)*(.19*K(10*Ze+N)+.135*fe(8*H+b)+.095*K(13*Ze+9*H)+.063*fe(31*Ze-11*H))),c=z*(Ze+.14*K(b)*(1-_)),M=v*(H+.15*fe(N)*(1-_));return[de*(m+M)-h*c,B-.22,h*(m+M)+de*c]},_e=[];let Pe,Se=T(0,0);for(let _=0;_<=ue;_++){let W=[];for(let xe=0;xe<ae;xe++){let Ze=(_+(_>0&&_<ue-1?(X()-.5)*.52:0))/ue;const H=T(Ze,(xe+.27*K(xe*7+_))*E/ae);H[1]>Se[1]&&(Se=H),!Q&&H[1]>.6&&_>1&&X()<.23+.14*fe(xe*2+_)&&_e.push(H),W.push(H)}if(Pe)for(let xe=0;xe<ae;xe++){const Ze=Pe[xe],H=Pe[(xe+1)%ae],B=W[xe],c=W[(xe+1)%ae];let M=Q===2?4151646:Q===1?_<ue*.45?3561306:3561553:_===ue?12496260:_===ue-1?7961684:_<ue*.34?5466181:4480574;const p=.88+X()*.23;_>1&&$(Ze,H,B,M,p),$(B,H,c,M,p*(.95+.1*X()))}Pe=W}for(let _ of _e)(!j||Math.hypot(_[0]-Se[0],_[2]-Se[2])>5)&&ce(_);j&&pe(...Se)}for(let oe=0;oe<19;oe++)Re(E*oe/19,486+X()*78,130+X()*90,115+X()*44,60+X()*104,2);for(let oe=0;oe<15;oe++)Re(E*(oe+.21)/15,350+X()*55,82+X()*74,65+X()*32,25+X()*72,1);for(const oe of[[-3.05,248,92,37,16],[-2.61,239,64,32,19,0,!0],[-2.3,221,33,19,5],[-1.75,274,78,47,24],[-1.42,239,52,25,9],[-.76,251,107,49,24],[-.21,232,48,28,6],[.27,280,89,61,27],[.65,245,71,39,13],[1.32,225,55,24,9],[1.59,275,90,54,26],[2.18,246,66,33,10],[2.84,279,105,49,21]])Re(...oe);const be=new n.BufferGeometry;be.setAttribute("position",new n.Float32BufferAttribute(I,3)),be.setAttribute("color",new n.Float32BufferAttribute(V,3)),be.computeVertexNormals();const Ce=new n.Mesh(be,new n.MeshLambertMaterial({vertexColors:!0,side:n.DoubleSide}));return Ce.name="湖岸与远山",Y.add(Ce),Ce},window.makeWater=function(Y,n,E){const K=THREE,fe=new K.PerspectiveCamera,ne=new K.WebGLRenderTarget(...document.documentElement.classList.contains("touch15")?[420,260]:[800,450]),se={clockSec:{value:0},mirrorVP:{value:new K.Matrix4},reflected:{value:ne.texture}},Z=`
 uniform float clockSec;
 const vec3 sun=vec3(.059394,.128687,-.989895);
 float hash21(vec2 p){
   vec3 v=fract(p.xyx*vec3(.1031,.1030,.0973));
   v+=dot(v,v.yzx+33.33);
   return fract((v.x+v.y)*v.z);
 }
 float n2(vec2 p){
   vec2 a=floor(p),b=fract(p);b=b*b*(3.-2.*b);
   return mix(mix(hash21(a),hash21(a+vec2(1.,0.)),b.x),mix(hash21(a+vec2(0.,1.)),hash21(a+vec2(1.,1.)),b.x),b.y);
 }
 `,q=new K.Mesh(new K.SphereGeometry(20,32,20),new K.ShaderMaterial({uniforms:se,side:K.BackSide,depthWrite:!1,vertexShader:"varying vec3 ray;void main(){ray=position;gl_Position=(projectionMatrix*vec4(mat3(viewMatrix)*position,1.)).xyww;}",fragmentShader:Z+`
   varying vec3 ray;
   void main(){
     vec3 d=normalize(ray);
     float q=length(sun-d);
     float h=max(.0,d.y);
     vec3 c=mix(vec3(1.,.745,.475),vec3(.46,.665,.768),smoothstep(.0,.46,h));
     c=mix(c,vec3(.108,.337,.486),smoothstep(.38,.95,h));
     vec2 x=d.xz*3.1/(h+.075)+vec2(clockSec*.008,0.);
     float clouds=n2(x)*.54+n2(x*2.1)*.29+n2(x*5.8)*.17;
     c=mix(c,vec3(1.,.812,.644),.57*smoothstep(.43,.75,clouds)*smoothstep(.025,.15,h));
     c+=vec3(.76,.34,.093)*exp(-q*5.)+vec3(.68,.54,.17)*exp(-q*18.);
     c=mix(c,vec3(1.,1.,.899),1.-smoothstep(.033,.035,q));
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`}));q.frustumCulled=!1,q.renderOrder=-1e3,Y.add(q);const X=new K.Mesh(new K.PlaneGeometry(7500,7500),new K.ShaderMaterial({uniforms:se,vertexShader:`uniform mat4 mirrorVP;varying vec4 uvw; varying vec3 world;
   void main(){vec4 p=modelMatrix*vec4(position,1.);world=p.xyz;uvw=mirrorVP*p;gl_Position=projectionMatrix*viewMatrix*p;}`,fragmentShader:Z+`
   varying vec4 uvw; varying vec3 world;uniform sampler2D reflected;
   void main(){
     vec3 v=cameraPosition-world;float r=length(v);v/=r;
     vec2 p=world.xz;float t=clockSec;
     float swell=n2(p*vec2(.28,.64)+vec2(.08,.32)*t);
     float ripple=n2(p*vec2(.9,3.2)+vec2(.18,.75)*t+swell*2.);
     float fleck=n2(p*vec2(2.5,8.)+vec2(.45,1.95)*t);
     float mid=1.-smoothstep(48.,245.,r);
     float wakeBand=sin(dot(p,vec2(.51,.84))+t*1.58+.48*swell)*.56+
                    sin(dot(p,vec2(-.35,1.47))+t*1.96+1.15*ripple)*.31+
                    sin(dot(p,vec2(.05,2.38))+t*2.1)*.13;
     float cloudShadow=n2(p*.014+vec2(.018,-.022)*t);
     vec2 distort=vec2(swell-.5,ripple-.5)+vec2(fleck-.5,swell-.5)*.65;
     distort.y+=.145*wakeBand*mid;
     vec2 uv=uvw.xy/uvw.w*.5+.5+distort*vec2(.011,.034)*(.32+.68*mid);
     vec3 reflection=texture2D(reflected,clamp(uv,.002,.998)).rgb;
     vec3 c=mix(vec3(.018,.104,.14),vec3(.073,.255,.254),clamp(.6*swell+.23*ripple+.17*fleck,0.,1.));
     float fres=pow(1.-clamp(v.y,0.,1.),3.);
     c=mix(c,reflection,.165+.61*fres);
     c*=mix(vec3(.78,.91,.94),vec3(1.08,1.08,1.025),cloudShadow);
     c+=vec3(.009,.023,.025)*wakeBand*mid;
     c+=vec3(.19,.28,.26)*smoothstep(.97,1.23,wakeBand+.34*fleck)*mid;
     vec3 normal=normalize(vec3(distort.x*.15,1.,distort.y*.24));
     vec3 l=reflect(-v,normal);
     float q=length(l-sun);
     float beam=exp(-abs(l.x-sun.x)*11.)*smoothstep(.55,1.,-l.z);
     c+=vec3(1.,.59,.255)*(exp(-q*q*750.)*2.3+.34*exp(-q*q*51.)+.085*beam);
     c+=vec3(.24,.34,.28)*smoothstep(.77,.97,.6*ripple+.4*fleck)*mid;
     c=mix(c,vec3(.77,.73,.58),smoothstep(510.,1840.,r)*.43);
     gl_FragColor=vec4(c,1.);
     #include <colorspace_fragment>
   }`}));X.rotation.x=-Math.PI/2,X.frustumCulled=!1,Y.add(X);const I=new K.Vector3,V=new K.Vector3;return function($){se.clockSec.value=$,E.getWorldDirection(I),I.y*=-1,fe.position.copy(E.position),fe.position.y*=-1,fe.up.copy(E.up),fe.up.y*=-1,fe.lookAt(V.copy(fe.position).add(I)),fe.projectionMatrix.copy(E.projectionMatrix),fe.projectionMatrixInverse.copy(E.projectionMatrixInverse),fe.updateMatrixWorld(),se.mirrorVP.value.multiplyMatrices(fe.projectionMatrix,fe.matrixWorldInverse);const Ae=n.getRenderTarget();X.visible=!1,n.setRenderTarget(ne),n.render(Y,fe),n.setRenderTarget(Ae),X.visible=!0}},window.effects=function(Y){const n=THREE,E=[],K=[],fe=[],ne=1250,se=new n.BufferGeometry,Z=new Float32Array(ne*3),q=new Float32Array(ne*4),X=new Float32Array(ne);se.setAttribute("position",new n.BufferAttribute(Z,3)),se.setAttribute("tint",new n.BufferAttribute(q,4)),se.setAttribute("size",new n.BufferAttribute(X,1)),se.setDrawRange(0,0);const I=new n.Points(se,new n.ShaderMaterial({transparent:!0,depthWrite:!1,vertexShader:"attribute vec4 tint;attribute float size;varying vec4 c;void main(){c=tint;vec4 p=modelViewMatrix*vec4(position,1.);gl_Position=projectionMatrix*p;gl_PointSize=clamp(size*960./max(1.,-p.z),1.,150.);}",fragmentShader:"varying vec4 c;void main(){float d=length(gl_PointCoord-.5);gl_FragColor=vec4(c.rgb,c.a*(1.-smoothstep(.16,.5,d)));}"}));I.frustumCulled=!1,I.renderOrder=5,Y.add(I);const V=new n.BufferGeometry,J=new Float32Array(600*6),$=new Float32Array(600*6);V.setAttribute("position",new n.BufferAttribute(J,3)),V.setAttribute("color",new n.BufferAttribute($,3)),V.setDrawRange(0,0);const Ae=new n.LineSegments(V,new n.LineBasicMaterial({transparent:!0,opacity:.94,vertexColors:!0,depthWrite:!1}));Ae.frustumCulled=!1,Y.add(Ae);const pe=Math.random;function ce(oe,m,z,v,i,Q,j){const de=Math.hypot(v-oe,Q-z);for(let h=0;h<7&&K.length<300;h++)K.push({flight:j,x:oe+(pe()-.5)*2,y:m,z:z+(pe()-.5)*2,dx:v-oe+(pe()-.5)*4,dy:i-m,dz:Q-z+(pe()-.5)*4,t:-h*.026,duration:Math.min(1.65,.37+de/95)+pe()*.08,h:Math.min(21,1.7+de*.14)*(.84+pe()*.4)})}function Re(oe,m,z=4){E.push({x:oe,z:m,t:z,n:0})}function be(oe){let m=0;for(let z=K.length-1;z>=0;z--){const v=K[z],i=(v.t+=oe)/v.duration;if(i<0)continue;if(v.flight?.blocked||i>=1){K.splice(z,1);continue}const Q=b=>[v.x+v.dx*b,v.y+v.dy*b+v.h*4*b*(1-b),v.z+v.dz*b],j=Q(i),de=Q(Math.max(0,i-.026)),h=Q(Math.max(0,i-.107));J.set([...j,...de,...de,...h],m*3),$.set([1,1,.71,1,.74,.24,1,.58,.08,.32,.19,.076],m*3),m+=4}V.setDrawRange(0,m),m&&(V.attributes.position.needsUpdate=V.attributes.color.needsUpdate=!0);for(let z=E.length-1;z>=0;z--){const v=E[z];if((v.t-=oe)<0){E.splice(z,1);continue}for(v.n+=Math.min(.12,oe)*43;v.n>=1&&fe.length<ne;){v.n--;const i=pe()<.32;fe.push({x:v.x+(pe()-.5)*3.3,z:v.z+(pe()-.5)*5,y:i?4:1.4,t:0,d:i?2.35+pe():.52+pe()*.45,vx:pe()*1.8-.9,vy:i?3+pe()*2:4+pe()*3,vz:i?-4-pe()*3:-1.4-pe(),smoke:i,size:1.64+pe()*1.58})}v.n%=1}m=0;for(let z=fe.length-1;z>=0;z--){const v=fe[z],i=(v.t+=oe)/v.d;if(i>=1){fe.splice(z,1);continue}Z[m*3]=v.x+v.vx*v.t,Z[m*3+1]=v.y+v.vy*v.t,Z[m*3+2]=v.z+v.vz*v.t,v.smoke?(X[m]=v.size*(.81+i*2.8),q.set([.19+i*.18,.161+i*.17,.15+i*.16,.49*(1-i)*Math.min(1,i*8)],m*4)):(X[m]=v.size*(1.19-i),q.set([1,1-i*.93,.06+.4*Math.max(0,1-i*3),1-i*i],m*4)),m++}if(se.setDrawRange(0,m),m)for(const z of Object.values(se.attributes))z.needsUpdate=!0}function Ce(){E.length=fe.length=K.length=0,se.setDrawRange(0,0),V.setDrawRange(0,0)}return{update:be,burn:Re,shoot:ce,clear:Ce}},window.makeTrails=function(Y){const n=THREE,{sin:E,cos:K,min:fe,max:ne,hypot:se,abs:Z}=Math,q=254*256,X=new n.BufferGeometry,I=new Float32Array(q*3),V=new Float32Array(q*3),J=new Uint16Array(q*3);X.setAttribute("position",new n.BufferAttribute(I,3).setUsage(n.DynamicDrawUsage)),X.setAttribute("wake",new n.BufferAttribute(V,3).setUsage(n.DynamicDrawUsage));for(let Q=0;Q<q-2;Q+=2)J.set([Q,Q+1,Q+2,Q+2,Q+1,Q+3],Q*3);X.setIndex(new n.BufferAttribute(J,1)),X.setDrawRange(0,0);const $=new n.ShaderMaterial({transparent:!0,depthWrite:!1,side:n.DoubleSide,forceSinglePass:!0,uniforms:{tm:{value:0}},vertexShader:`
 attribute vec3 wake;
 varying vec3 w;varying vec2 p;
 void main(){
   w=wake;p=position.xz;
   vec4 q=modelViewMatrix*vec4(position,1.);
   w.y*=1.-smoothstep(125.,340.,-q.z);
   gl_Position=projectionMatrix*q;
   if(cameraPosition.y<0.) gl_Position=vec4(3.,3.,3.,1.);
 }`,fragmentShader:`
 varying vec3 w;varying vec2 p;
 uniform float tm;
 float hash(vec2 a){
  vec3 z=fract(a.xyx*vec3(.1031,.103,.0973));
  z+=dot(z,z.yzx+33.33);
  return fract((z.x+z.y)*z.z);
 }
 float noise2(vec2 p){
  vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.)),f.x),f.y);
 }
 void main(){
   float t=tm;
   float a=noise2(p*1.24+vec2(.22,-.46)*t);
   float b=noise2(p*vec2(4.,6.)+a*1.8+t*.55);
   float c=noise2(p*vec2(9.,14.)+b*1.9-t);
   float offset=w.x+.47*(a-.5)+.28*(b-.5);
   float ridge=abs(offset);
   float rim=1.-smoothstep(.025,.44,ridge);
   float broken=smoothstep(.28,.77,.51*b+.32*a+.17*c);
   float froth=(.16+.71*rim+.38*smoothstep(.53,.92,c))*broken;
   float spread=1.-smoothstep(.45,1.,abs(w.x));
   float wave=sin(offset*16.-t*3.8+.46*a);
   float crest=smoothstep(.58,1.,wave)*(.26+.31*b);
   float alpha=w.y*spread*(froth+.142+crest*(.46+.65*w.z));
   gl_FragColor=vec4(mix(vec3(.43,.86,.88),vec3(1.,.99,.92),min(1.,broken+.2)),min(.91,alpha));
   #include <colorspace_fragment>
 }`}),Ae=new n.Mesh(X,$);Ae.frustumCulled=!1,Ae.renderOrder=2,Y.add(Ae);let pe=0,ce=new WeakMap;function Re(Q,j,de,h,b,N=0){let ae=pe*3;I[ae]=Q-de,I[ae+1]=.048,I[ae+2]=j-h,I[ae+3]=Q+de,I[ae+4]=.048,I[ae+5]=j+h,V[ae]=-1,V[ae+1]=b,V[ae+2]=N,V[ae+3]=1,V[ae+4]=b,V[ae+5]=N,pe+=2}const be=[[-.445,0,0,-1],[-.437,.16,.56,-.83],[-.388,.65,.88,-.46],[-.275,.94,.99,-.12],[-.116,1,1,0],[.15,1,1,0],[.312,.93,.99,.07],[.41,.81,.96,.27],[.436,.74,.66,.75],[.44,0,0,1]],Ce={chen:[26,3.03],zhu:[16,1.57],fire:[11,.98],mail:[10,.93]},oe=new n.BufferGeometry,m=new Float32Array(270);oe.setAttribute("position",new n.BufferAttribute(m,3).setUsage(n.DynamicDrawUsage));const z=new n.Mesh(oe,new n.MeshBasicMaterial({color:2699830,side:n.DoubleSide}));z.frustumCulled=!1,Y.add(z);function v(Q){let j=0;function de(h,b,N){m[j++]=h,m[j++]=b,m[j++]=N}for(let h=0;h<5;h++){const b=Q*.027-.574-h*.041,N=45+E(Q*.75+h*3)*.74+h%3*1.5,ae=158+Z(h-2)*6+h*1.3,ue=E(b)*ae,T=-K(b)*ae,_e=E(Q*6.7+h*2.5)*(.47+.31*E(Q*1.32+h*2))+.07;for(let Pe of[-1,1]){const Se=Pe*(1.68-.42*Z(_e)),_=N+_e;de(ue-.56,N,T),de(ue+.61,N+.053,T),de(ue-.12,_+.26,T+Se*.54),de(ue-.56,N,T),de(ue-.12,_+.26,T+Se*.54),de(ue-.68,_+.09,T+Se*.47),de(ue-.68,_+.09,T+Se*.47),de(ue-.12,_+.26,T+Se*.54),de(ue-1.07,N+_e*1.65,T+Se)}}oe.attributes.position.needsUpdate=!0}function i(Q,j,de){v(Q),pe=0,$.uniforms.tm.value=Q;for(const h of de){if(pe>q-256)break;const[b,N]=[h.o.userData.length,h.o.userData.width*.34],ae=E(h.a),ue=K(h.a);let T=ce.get(h);T||(T={x:h.x,z:h.z,speed:0,pts:[]},ce.set(h,T));const _e=j>0&&h.hp>0?ne(0,((T.x-h.x)*ae+(T.z-h.z)*ue)/j):0;T.speed+=(fe(1,_e/8.8)-T.speed)*fe(1,j*6),T.x=h.x,T.z=h.z;let Pe=T.speed,Se=T.pts;for(;Se.length&&Q-Se[Se.length-1].t>4.25;)Se.pop();const _=h.x+ae*b*.41,W=h.z+ue*b*.41;if(h.hp>0&&h.o.visible!==!1){const xe=1.07+N*.31+Pe*.91;for(let Ze of[-1,1]){pe&&Re(h.x,h.z,0,0,0);for(let H=-1;H<=be.length;H++){const B=ne(0,fe(H,be.length-1)),[c,M,p,y]=be[B],D=Ze*p*ue+y*ae,G=y*ue-Ze*p*ae,ie=h.x+ae*b*c+Ze*N*M*ue,le=h.z+ue*b*c-Ze*N*M*ae,w=.24+.12*E(Q*1.9+h.x*.35+Ze)+Pe*.32,P=H===-1||H===be.length?0:1;Re(ie+w*D,le+w*G,P*D*xe,P*G*xe,P*(.38+Pe*(.64-.47*c)),1)}}Pe>.085&&(!Se.length||Q-Se[0].t>.113)&&Se.unshift({t:Q,x:_,z:W,s:ae,c:ue,v:Pe})}if(Se.length)for(let xe of[-1,1]){let Ze=0;const H=(M,p,y,D,G,ie,le)=>{const w=xe*(N*.72+ie*(1.1+G*1.35)),P=(.85+N*.19+ie*.6)*le;Re(M+w*D,p-w*y,D*P,-y*P,le*G*(1-ie/4.25)*1.13)},B=h.hp>0&&Pe>.085&&Q-Se[0].t<.21&&h.o.visible!==!1;B&&(H(_,W,ae,ue,Pe,0,0),H(_,W,ae,ue,Pe,0,1));for(let M of Se){const p=Q-M.t;!Ze&&!B&&H(M.x,M.z,M.s,M.c,M.v,p,0),H(M.x,M.z,M.s,M.c,M.v,p,1),Ze++}const c=Se[Se.length-1];H(c.x,c.z,c.s,c.c,c.v,Q-c.t,0)}}X.setDrawRange(0,ne(0,(pe-2)*3));for(let h of[X.attributes.position,X.attributes.wake])h.clearUpdateRanges(),h.addUpdateRange(0,pe*3),h.needsUpdate=!0}return{update:i,clear(){ce=new WeakMap,X.setDrawRange(0,0)}}};const Nn=window.poyangFX18={};(()=>{const Y=`
#roster {touch-action:pan-y;z-index:12;background:#031416ac;backdrop-filter:blur(3px)}
#roster article{width:min(990px,97vw);height:min(870px,95dvh);max-height:97dvh;display:flex;flex-direction:column;align-items:stretch;overflow:hidden;padding:clamp(12px,2.6vh,24px) clamp(12px,2.5vw,30px);background:linear-gradient(155deg,#17383a,#0e252b 60%,#10282b);box-shadow:0 16px 70px #03141bc2;gap:6px}
#roster article>*{flex:none}
#roster h2{font-size:clamp(19px,3.2vh,29px);margin:0;color:#ffe6af}
#roster #comm{color:#ddd3b4}
#roster #orders3{display:flex;justify-content:center;gap:6px}
#roster #orders3 button{padding:6px clamp(5px,1.2vw,16px);margin:0;font-size:clamp(12px,2.5vw,15px)}
#roster #exitRoster{align-self:center;margin:0;padding:7px 36px;color:#ffebbe;background:#78412d;border-color:#d8ae71}
#roster article>p{font-size:12px;line-height:1.5;color:#bcbeaa;margin:0;max-height:9vh;overflow:auto;touch-action:pan-y}
#roster #rosterBody{flex:1;min-height:0;display:flex;flex-direction:column;gap:7px;color:#f6e7c1;text-align:left;font-size:14px}
#rosterBody .rb-tools{display:flex;align-items:center;gap:9px;flex:none;padding-top:4px}
#rosterBody input,#rosterBody select{font:14px/1.2 system-ui;color:#ffe6b6;border:1px solid #a68b5e9c;background:#091e22;height:34px;margin:0;padding:0 9px;border-radius:2px;outline-color:#e9c177;min-width:0}
#rosterBody input{user-select:text;-webkit-user-select:text;flex:1;max-width:310px;width:auto}
#rosterBody input::placeholder{color:#a9bcb7}
#rosterBody .rb-note{margin-left:auto;font:12px system-ui;color:#c6cebc}
#rosterBody .rb-lists{flex:1;min-height:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:minmax(0,1fr);gap:14px}
#rosterBody .rb-army{min-width:0;display:flex;flex-direction:column;background:#071b206b;border-top:2px solid var(--army)}
#rosterBody .rb-title{flex:none;display:flex;align-items:center;gap:8px;color:var(--army);font-size:17px;font-weight:700;padding:9px 10px;background:#30535845;border-bottom:1px solid #d7bc8238}
#rosterBody .rb-tot{margin-left:auto;color:#ebddb5;font:13px/1.55 system-ui;text-align:right;font-variant-numeric:tabular-nums}
#rosterBody .rb-tot small{display:block;font-size:12px;color:#b8ccc4}
#rosterBody .rb-seal{font:700 13px serif;writing-mode:vertical-rl;letter-spacing:.16em;padding:3px 1px;border:1px solid currentColor}
#rosterBody .rb-roll{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;touch-action:pan-y;scrollbar-width:thin;scrollbar-color:#b99b64a6 transparent}
#rosterBody .rb-row{display:grid;grid-template-columns:minmax(82px,1fr) minmax(75px,1fr) minmax(93px,1fr);align-items:center;gap:9px;padding:9px 10px;border-bottom:1px solid #f5cc8724}
#rosterBody .rb-row:hover{background:#efc3790c}
#rosterBody .rb-main{box-shadow:inset 3px 0 #efc379;background:#f2c27019}
#rosterBody .rb-dead{opacity:.63;filter:grayscale(.7)}
#rosterBody .rb-n{font-weight:700;font-size:16px}
#rosterBody .rb-rank10{display:inline-block;vertical-align:middle;margin-left:5px;padding:0 3px;border-radius:2px;font:600 11px/1.45 system-ui;color:#f5ce92;border:1px solid #dbb776ab;white-space:nowrap;letter-spacing:0}
#rosterBody .rb-chief10{color:#32231a;background:#f2ce8d;border-color:#ffe1a2}
@media(max-width:920px){#rosterBody .rb-rank10{padding:0 2px;margin-left:3px;font-size:10px}}
#rosterBody .rb-sub{display:block;font:12px/1.4 system-ui;color:#a9c2b9;margin-top:3px}
#rosterBody .rb-man{font:13px/1.3 system-ui;font-variant-numeric:tabular-nums}
#rosterBody .rb-bar{height:4px;background:#f7ecdb22;margin:5px 0}
#rosterBody .rb-bar i{display:block;height:100%;background:var(--army)}
#rosterBody .rb-bad{color:#ff9c76}
#rosterBody .rb-tip{text-align:center;font-size:13px;color:#d6bf98}
#rosterBody .rb-aid{display:flex;align-items:center;gap:4px;justify-content:flex-end}
#rosterBody .rb-aid select{height:31px;padding:0 2px;font-size:13px;width:51px}
#rosterBody .rb-btn{font:600 13px serif;color:#ffe2aa;background:#9c633842;border-color:#e2bd7999;letter-spacing:0;padding:0 4px;height:31px;min-width:38px;margin:0}
#rosterBody .rb-btn:disabled{opacity:.5;cursor:default}
#rosterBody .rb-switch{display:none}
#rosterBody .rb-none{text-align:center;padding:18px 0;color:#b6c9be}
@media(max-width:740px){
#rosterBody .rb-note{display:none}
#rosterBody .rb-switch{display:block;max-width:29vw}
#rosterBody .rb-lists{display:flex;flex-direction:column;gap:0}
#rosterBody .rb-army{flex:1;min-height:0}
#rosterBody .rb-army:not(.rb-picked){display:none}
#rosterBody .rb-row{padding:7px 6px;gap:5px;grid-template-columns:minmax(72px,1fr) minmax(69px,1fr) 96px}
#rosterBody .rb-n{font-size:14px}
#rosterBody .rb-tools{gap:4px}
#rosterBody input,#rosterBody select{padding:0 4px;font-size:13px}
}
@media(max-height:560px){
#roster article{padding:10px 14px;gap:3px;height:98dvh}
#roster h2,#roster article>p{display:none}
#roster #comm{font-size:11px}
#roster #orders3 button,#roster #exitRoster{padding:4px 12px;font-size:12px}
#rosterBody .rb-tools{padding:0}
#rosterBody .rb-title{padding:3px 7px;font-size:14px}
#rosterBody .rb-tot{font-size:12px}
#rosterBody .rb-row{padding:5px 6px}
#roster #rosterBody{gap:3px}
}`,n={sea:"海船",courier:"风斗快船",skiff:"走舸",swift:"飞舸",light:"轻舟",assault:"艨艟",tower:"楼船"};function E(fe,ne,se="",Z){const q=document.createElement(ne);return q.className=se,Z!=null&&(q.textContent=Z),fe.appendChild(q),q}function K(fe,ne,se,Z){const q=E(fe,"select",ne);q.setAttribute("aria-label",se);for(const X of Z)E(q,"option","",X);return q}window.paintRoster=function({units:fe,me:ne,transfers:se=[],send:Z,ended:q,rank9:X}){const I=document.getElementById("rosterBody");if(!I||!ne)return;document.getElementById("rosterRules")||(E(document.head,"style","",Y).id="rosterRules"),I.replaceChildren();const V=E(I,"div","rb-tools"),J=E(V,"input");J.type="search",J.placeholder="搜索将领姓名",J.setAttribute("aria-label",J.placeholder),J.autocomplete="off",J.onkeydown=be=>{(be.key!=="Escape"||be.isComposing||J.value)&&be.stopPropagation()};const $=K(V,"","筛选军情",["全部军情","负伤","阵亡","缺员","可增援","高级将领"]);$.options[$.options.length-1].title="查看双方主帅和高级将领，包括已阵亡者";const Ae=K(V,"rb-switch","查看阵营",["本阵","敌阵"]);E(V,"span","rb-note","人数为全军在船兵力 · 增援可选 1 至 4 人");const pe=E(I,"div","rb-lists"),ce=[];for(const be of[ne.s,ne.s==="chen"?"zhu":"chen"]){const Ce=be===ne.s,oe=fe.filter(b=>b.s===be),m=oe.filter(b=>b.hp>0),z=oe.filter(b=>b.name).sort((b,N)=>+(N===ne)-+(b===ne)||+!!N.hero-+!!b.hero),v=E(pe,"div","rb-army");v.style.setProperty("--army",be==="chen"?"#75d3d5":"#ff9777");const i=E(v,"div","rb-title");E(i,"span","rb-seal",Ce?"本阵":"敌阵"),E(i,"span","",be==="chen"?"陈汉水师":"朱军水师");const Q=E(i,"div","rb-tot","全军 "+m.length+" 船 · "+m.reduce((b,N)=>b+(N.n||0),0)+" 人");E(Q,"small","","将领在阵 "+z.filter(b=>b.hp>0).length+" / "+z.length+" · 待命 "+m.filter(b=>b.reserve).length+" 艘");const j=E(v,"div","rb-roll");j.tabIndex=0;const de=[];for(const b of z){const N=b.hp<=0,ae=N?0:Math.max(1,Math.round(100*b.hp/b.maxHp)),ue=!N&&b.hp/b.maxHp<.55,T=b.cap||1,_e=N?0:b.n||0,Pe=!N&&_e<T,Se=se.filter(D=>(D.target||D.to||D.dest)===b).reduce((D,G)=>D+(G.n||0),0),_=Math.min(4,T-_e,(ne.n||0)-3),W=Ce&&b!==ne,xe=W&&!q&&!N&&ne.hp>0&&!Se&&_>0,Ze=E(j,"div","rb-row"+(N?" rb-dead":"")+(b===ne?" rb-main":"")),H=E(Ze,"div","rb-n",b.name),B=X(be,b.name);if(B){const D=B==="主帅",G=D?"主帅":"高级将领",ie=E(H,"span","rb-rank10"+(D?" rb-chief10":""),D?"主帅":"高级");ie.setAttribute("aria-label",G),ie.title="本局"+G+" · 可发全军号令",Ze.dataset.rank=B}const c=n[b.kind]||"战船",M=b.shipName||b.boatName||b.title||"第"+(oe.indexOf(b)+1)+"号";E(H,"span","rb-sub",c+" · "+(b.vessel||M)+(b.kills?" · 击沉 "+b.kills:"")+(b.errors14?" · 误伤 "+b.errors14:""));const p=E(Ze,"div","rb-man"+(_e/T<.4?" rb-bad":""),_e+" / "+T+" 人"),y=E(E(p,"div","rb-bar"),"i");if(y.style.width=Math.min(100,100*_e/T)+"%",_e/T<.4&&(y.style.background="#ff9164"),E(p,"span","rb-sub"+(ue?" rb-bad":""),N?"阵亡":(ue?"负伤":"在阵")+" · 船体 "+ae+"%"),xe){const D=E(Ze,"div","rb-aid"),G=K(D,"","增援"+b.name+"的人数",Array.from({length:_},(le,w)=>w+1+"人"));G.selectedIndex=_-1;const ie=E(D,"button","rb-btn","增援");ie.title="从座船增援"+b.name,ie.setAttribute("aria-label",ie.title),ie.onclick=()=>Z(b,G.selectedIndex+1)}else E(Ze,"div","rb-tip",N?b.killer?"败于 "+(b.killer.name||b.killer.shipName):"—":b.aidSlot?b.aidArrived?"随船护卫":"正在来援":b.retiring?"撤离中":b.mission13?b.mission13.label:Se?Se+" 人在途":b===ne?"我的座船":Pe?W&&!q?"留守 3 人":"缺 "+(T-_e)+" 人":"满员");de.push({row:Ze,name:b.name,flags:[!0,ue,N,Pe,xe,!!B]})}const h=E(j,"div","rb-none","暂无符合条件的将领");ce.push({army:v,roll:j,rows:de,blank:h})}function Re(){const be=J.value.trim();ce.forEach(({army:Ce,roll:oe,rows:m,blank:z},v)=>{Ce.classList.toggle("rb-picked",v===Ae.selectedIndex);let i=0;for(const Q of m)Q.row.hidden=!Q.name.includes(be)||!Q.flags[$.selectedIndex],Q.row.hidden||i++;z.hidden=!!i,Ae.options[v].textContent=(v?"敌阵":"本阵")+" "+i,oe.scrollTop=0})}J.oninput=Ae.onchange=$.onchange=Re,Re()}})(),window.bindDictation=function(){const n=document.getElementById("micBtn"),E=document.getElementById("micHint"),K=document.getElementById("bodyText"),fe=document.getElementById("send");if(n.dictation)return n.dictation;const ne=window.SpeechRecognition||window.webkitSpeechRecognition,se=document.documentElement.classList.contains("touch15")?"可点输入框，使用键盘上的听写按钮。":"可用 Mac 自带听写。",Z=ne?"浏览器语音可能联网。选中文字可重写。":"浏览器不支持语音。"+se,q=n.textContent.trim()||"语音输入";let X=null;function I(ce){n.setAttribute("aria-pressed",String(!!X)),n.classList.toggle("listening",!!X),n.textContent=X?X.stopping?"收尾中…":"停止听写":q,n.disabled=!ne||!!X?.stopping,E.textContent=ce}function V(ce,Re,be=!1){if(X!==ce)return;X=null,clearTimeout(ce.timer);const Ce=ce.rec;if(Ce.onstart=Ce.onresult=Ce.onend=Ce.onerror=null,be)try{Ce.abort()}catch{}I(Re),K.oninput?.()}function J(){X?V(X,Z,!0):I(Z)}function $(ce){return ce!==X?!1:document.hidden||!K.isConnected||K.closest("[hidden]")||K.value!==ce.value?(J(),!1):!0}function Ae(){if(X){const Q=X;if(Q.stopping)return;Q.stopping=!0,I("正在整理最后一句…"),Q.timer=setTimeout(()=>V(Q,"听写超时，已保留写入的文字。"+se,!0),5e3);try{Q.rec.stop()}catch{J()}return}if(!ne||K.closest("[hidden]")||document.hidden)return;const ce=K.selectionStart,Re=K.selectionEnd,be=K.maxLength>0?K.maxLength:160;if(K.value.length-(Re-ce)>=be){I("已到字数上限，请先删减或选中文字。");return}let Ce;try{Ce=new ne}catch{I("无法开启语音。"+se);return}const oe=X={rec:Ce,value:K.value,stopping:!1};let m=ce,z=Re,v=0,i=!1;Ce.lang="zh-CN",Ce.continuous=!0,Ce.interimResults=!0,Ce.onstart=()=>{$(oe)&&!oe.stopping&&I("请说普通话，说完点「停止听写」。")},Ce.onresult=Q=>{if(!$(oe))return;let j="",de="";for(let h=v;h<Q.results.length;h++){const b=Q.results[h],N=b[0].transcript.trim();b.isFinal?(j+=N,v=h+1):de+=N}if(j){const h=be-K.value.length+z-m,b=j.slice(0,h).replace(/[\uD800-\uDBFF]$/,"");if(b&&(K.setRangeText(b,m,z,"end"),m=z=K.selectionEnd,oe.value=K.value,i=!0,K.oninput?.(),fe.disabled=!0),j.length>=h){V(oe,"已到字数上限，听写已停止。",!0);return}}oe.stopping||I(de?"听写中…"+Array.from(de).slice(-18).join(""):"正在听，可继续说下一句。")},Ce.onend=()=>{$(oe)&&V(oe,i?"请核对文字后再发信。语音可能联网。":"没听清，请重试。"+se)},Ce.onerror=Q=>{if(!$(oe))return;const j={"no-speech":"没听清，请重试。","audio-capture":"请检查麦克风。","not-allowed":"未获麦克风权限。","service-not-allowed":"浏览器限制了语音服务。",network:"语音服务连接失败。","language-not-supported":"浏览器不支持普通话听写。",aborted:"听写已中断。"}[Q.error]||"听写暂不可用。";V(oe,j+se,!0)},fe.disabled=!0,I("等待麦克风授权，浏览器语音可能联网。");try{Ce.start()}catch{V(oe,"无法开始听写。"+se,!0)}}n.type="button",E.setAttribute("role","status"),n.addEventListener("click",Ae),K.addEventListener("input",()=>{X&&J()}),document.querySelectorAll("[data-draft]").forEach(ce=>ce.addEventListener("click",J,!0)),document.addEventListener("visibilitychange",()=>{document.hidden&&J()}),window.addEventListener("pagehide",J);const pe=new MutationObserver(()=>{X&&K.closest("[hidden]")&&J()});for(let ce=K;ce;ce=ce.parentElement)pe.observe(ce,{attributes:!0,attributeFilter:["hidden"]});return I(Z),n.dictation={cancel:J}},(()=>{const Y=THREE,{sin:n,cos:E,PI:K,hypot:fe,min:ne,max:se,abs:Z}=Math,q=(J,$=0,Ae=1)=>Math.max($,Math.min(Ae,J)),X=J=>(J=q(J),J*J*(3-2*J)),I=[[-.5,.18,.48],[-.436,.65,.21],[-.31,.94,.04],[-.13,1,0],[.17,1,.02],[.35,.93,.15],[.468,.79,.33],[.5,.73,.42]];function V(J,$,Ae){const pe=J.kind==="tower",ce=J.o.userData.length,Re=J.o.userData.width*.5,be=J.o.userData.deck,Ce=E(J.a),oe=n(J.a),m=Ce*$-oe*Ae,z=oe*$+Ce*Ae;let v=ne(ce*.494/(Z(z)+1e-6),Re/(Z(m)+1e-6)),i=0;for(let j=0;j<4;j++){let de=q(z*v/ce,-.5,.5),h=1;for(;h<7&&I[h][0]<de;)h++;const b=I[h-1],N=I[h],ae=(de-b[0])/(N[0]-b[0]),ue=Re*(b[1]+ae*(N[1]-b[1]));i=b[2]+ae*(N[2]-b[2]);const T=ne(ce*.494/(Z(z)+1e-6),ue/(Z(m)+1e-6));v=v*.61+T*.39}const Q=be*(1+i)+(pe?1.03:.63)+(J.o?.position.y||0);return{r:v-.27,y:Q}}window.makeMelee=function(J){const $=new Y.Group;$.name="Boarding";const Ae=new Y.Matrix4,pe=new Y.Vector3,ce=new Y.Vector3,Re=new Y.Quaternion,be=new Y.Vector3(0,1,0),Ce=new Y.Vector3,oe=new Y.Color,m=new Y.Euler,z=new Map,v=[];let i;function Q(){i||(i=new Y.MeshLambertMaterial,v.push({geo:new Y.BoxGeometry(1,1,1),chunks:[]},{geo:new Y.CylinderGeometry(.5,.5,1,9),chunks:[]},{geo:new Y.CylinderGeometry(.083,.5,1,9),chunks:[]},{geo:new Y.CylinderGeometry(.5,.35,1,9),chunks:[]}),J.add($));for(const B of v)B.n=0}function j(B,c,M,p,y){const D=v[B],G=D.n++,ie=G>>9,le=G&511;let w=D.chunks[ie];w||(w=D.chunks[ie]=new Y.InstancedMesh(D.geo,i,512),w.instanceMatrix.setUsage(Y.DynamicDrawUsage),w.frustumCulled=!1,$.add(w)),Ae.compose(pe,Re,ce.set(M,p,y)),w.setMatrixAt(le,Ae);let P=z.get(c);P||(P=oe.clone().setHex(c),z.set(c,P)),w.setColorAt(le,P)}function de(){for(const B of v)for(let c=0;c<B.chunks.length;c++){const M=B.chunks[c];M.count=q(B.n-(c<<9),0,512),M.visible=!!M.count,M.count&&(M.instanceMatrix.needsUpdate=M.instanceColor.needsUpdate=!0)}}function h(B,c,M,p,y=1,D=M){Ce.subVectors(c,B);const G=Ce.length();G<1e-4||(pe.lerpVectors(B,c,.5),Re.setFromUnitVectors(be,Ce.multiplyScalar(1/G)),j(y,p,M,G,D))}const b=2897216,N=16105315,ae=7947304,ue=4861478,T=13953e3,_e=15116407,Pe=Array.from({length:112},()=>new Y.Vector3);function Se(B,c,M,p,y,D,G,ie,le,w=!1,P=0){const re=y==="chen",je=re?1343125:12528155,we=re?4576994:16733478,ze=w?.9:1.14,pt=E(p)*ze,kt=n(p)*ze,bt=n(G)*le,Ge=ie*se(0,E(D))**3,ut=ie*se(0,-E(D))**2,St=.057*Z(bt)-.09*ut+.022*n(D*2),f=Ge*.16-ut*.09;let u=0;const l=(U,me,Fe)=>Pe[u++].set(B+pt*U+kt*Fe,c+ze*(me+St),M+pt*Fe-kt*U),x=(U,me,Fe,Ve,ht,nt,Oe,tt=1)=>{pe.copy(l(U,me,Fe)),Re.setFromAxisAngle(be,p),j(tt,Oe,Ve*ze,ht*ze,nt*ze)};for(const U of[-1,1]){const me=bt*U*.29+U*.107,Fe=.11+me*.54,Ve=se(0,U*E(G))*.14*le,ht=l(U*.19,.115+Ve-St,me),nt=l(U*.176,.405+Ve*.65,Fe);h(ht,nt,.17*ze,b),h(nt,l(U*.123,.74,.04),.217*ze,je),x(U*.19,.082+Ve-St,me+.043,.18,.153,.288,2695977,0)}x(0,.712,.011,.73,.37,.5,je,3),x(0,.574,.011,.671,.081,.485,N),h(l(0,.882,.018),l(0,1.344,f),.654*ze,b,3,.5*ze),x(0,.919,.02,.568,.103,.484,ue),x(0,1.324,f,.563,.112,.444,je),x(0,1.538,f+.04,.383,.343,.399,_e),x(0,1.506,f-.113,.412,.365,.226,b,0),x(0,1.673,f,.564,.082,.539,N),x(0,1.841,f,.545,.286,.542,b,2),h(l(0,1.932,f),l(.014,2.106,f-.073),.131*ze,we),h(l(.014,2.106,f-.073),l(.12,1.945,f-.365),.158*ze,we,2);const C=l(-.351,1.095+ut*.188,.388+ut*.15),k=l(-.5,1.02,.137),S=l(.48,1.145+.22*ie+Ge*.091,.138+.14*Ge),A=l(.32,1.265+.267*ie-.19*Ge,.437+.238*Ge);for(const U of[-1,1]){const me=U===-1?k:S,Fe=U===-1?C:A;h(l(U*.246,1.307,f),me,.208*ze,je),h(me,Fe,.16*ze,ue),x(U*.305,1.287,f,.268,.18,.294,we)}const ge=l(-.351,1.092+.188*ut,.48+.15*ut),R=l(-.351,1.092+.188*ut,.566+.15*ut);h(C,ge,.841*ze,N),h(ge,R,.754*ze,je),h(R,l(-.351,1.092+.188*ut,.68+.15*ut),.27*ze,N,2);const he=.19-.82*ie+(2.06-P)*Ge+.038*n(D),ye=(U,me=0)=>l(.32-U*(ie*.24+.039),1.265+.267*ie-.19*Ge+E(he)*U-n(he)*me,.437+.238*Ge+n(he)*U+E(he)*me);h(ye(-.23),ye(.16),.093*ze,ue),h(ye(.125,-.164),ye(.125,.164),.082*ze,N),h(ye(.16),ye(.88),.096*ze,T,0),h(ye(.88),ye(1.148,-.049),.115*ze,T,2),h(A,ye(.084),.162*ze,_e)}function _(B,c){const{a:M,b:p}=B,y=se(0,B.age??c);if(!M||!p||M.hp<=0||p.hp<=0||M.o?.visible===!1||p.o?.visible===!1)return;let D=p.x-M.x,G=p.z-M.z,ie=fe(D,G);if(ie<1)return;D/=ie,G/=ie;const le=V(M,D,G),w=V(p,-D,-G),P=se(1,ie-3.52),re=ne(1,P/(le.r+w.r)),je=re*le.r,we=ie-je-re*w.r,ze=w.y-le.y,pt=M.x+D*je,kt=M.z+G*je,bt=le.y,Ge=Math.atan2(D,G),ut=Math.atan2(ze,we),St=fe(ze,we),f=.16+.84*X(y/.52);function u(S,A,ge,R,he,ye,U){pe.set(pt+D*S+G*he,bt+ze*S/we+ye,kt+G*S-D*he),Re.setFromEuler(m.set(-ut,Ge,0,"YXZ")),j(0,U,A,ge,R)}const l=we*f*.5;for(let S=-2;S<=2;S++)u(l,.512,.154,St*f+.34,S*.526,-.085,S%2===0?12749131:14263648);for(const S of[-1,1])u(l,.134,.234,St*f+.47,S*1.319,-.072,ae);const x=se(2,Math.ceil(we/.78));for(let S=0;S<=x*f;S++)u(we*S/x,2.71,.062,.104,0,.021,8999471);if(y<.35)return;const C=we>6.8?2:1,k=q((y-.5)/se(.55,(we*.5-.8)/4.8));for(let S=0;S<2;S++){const A=(S?1:-1)*.659,ge=y*4.59+S*2.08,R=we*.5+q(we*.092,.1,.85)*n(ge*.47);for(let ye=0;ye<C;ye++)for(const U of[1,-1]){const me=U>0?M:p;if((me.o?.userData?.crew??99)<=ye*2+S)continue;const Fe=ye*1.58+1.053-.216*se(0,E(ge+(U<0?K:0)))**2,Ve=X((y-.35-ye*.27-S*.126)/se(.57,(we*.5-.76)/4.8));if(Ve===0)continue;const ht=q((U>0?.05:we-.05)*(1-Ve)+(R-U*Fe)*Ve,.05,we-.05),nt=bt+ze*ht/we+.052;Se(pt+D*ht+G*A,nt,kt+G*ht-D*A,Ge+(U<0?K:0),me.s,ge+(U<0?K:0)+ye*.72,y*10+S+ye*2,Ve*(ye?.33:1),1-.73*Ve,!1,ut*U)}const he=Z(n(ge));if(k>=1&&he<.34)for(let ye=0;ye<4;ye++){const U=ye*1.571+ge,me=.05+he*.52,Fe=Pe[109].set(pt+D*R+G*A,bt+ze*R/we+1.64,kt+G*R-D*A),Ve=Pe[110].copy(Fe).addScaledVector(Ce.set(G*E(U),n(U),-D*E(U)),me+.14);h(Fe,Ve,.046,16770203,2)}}}const W=[[-.6,.45],[.6,.45],[-.61,-1.65],[.61,-1.65],[-.57,1.47],[.57,1.47],[-.54,2.48],[.56,2.48],[.57,-2.69],[-.56,3.48]];function xe(B,c){if(!B||!B.o||!B.o.visible)return;const M=E(B.a),p=n(B.a),y=B.side||B.from?.s||B.source?.s||B.owner||B.faction||B.target?.s||B.to?.s||B.s,D=ne(W.length,se(0,Math.floor(B.n||0)));for(let G=0;G<D;G++){const[ie,le]=W[G],w=B.o.position.y+.966+se(0,le-1.5)*.075+se(0,-le-1.55)*.055;Se(B.x+M*ie+p*le,w,B.z+M*le-p*ie,B.a+K+(ie<0?.4:-.4),y,c*2+G*.75,0,0,0,!0)}}function Ze(B,c,M=[],p=[]){if(!M.length&&!p.length){$.visible=!1;return}Q(),$.visible=!0;for(const y of M)_(y,B);for(const y of p)xe(y,B);de()}function H(){$.removeFromParent(),$.clear();for(const B of v){for(const c of B.chunks)c.dispose();B.geo.dispose()}v.length=0,i?.dispose(),i=null,z.clear()}return{update:Ze,clear:H}}})(),window.makeBarrage=function(Y){const n=THREE,{sin:E,cos:K,PI:fe,random:ne,max:se,min:Z,hypot:q}=Math,X=[],I=[],V=[],J=[],$=[],Ae=1250,pe=()=>ne()*2-1,ce=new n.Object3D,Re=new n.Color;function be(c,M,p){const y=new n.InstancedMesh(c,M,p);return y.count=0,y.frustumCulled=!1,y.instanceMatrix.setUsage(n.DynamicDrawUsage),y.setColorAt(0,Re),y.instanceColor.setUsage(n.DynamicDrawUsage),Y.add(y),y}const Ce=be(new n.DodecahedronGeometry(1,0),new n.MeshLambertMaterial({flatShading:!0}),192),oe=be(new n.BoxGeometry(1,1,1),new n.MeshLambertMaterial,240),m=be(new n.RingGeometry(.915,1,88).rotateX(-fe/2),new n.ShaderMaterial({transparent:!0,depthWrite:!1,side:n.FrontSide,vertexShader:`
      varying vec3 shade;varying vec2 p;
      void main(){
        p=position.xz;shade=instanceColor;
        gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
      }`,fragmentShader:`
      varying vec3 shade;varying vec2 p;
      void main(){
        float k=(length(p)-.915)/.085;
        float curve=1.-smoothstep(.02,.33,abs(k-.66));
        float glint=.18+.82*smoothstep(-.85,.3,sin(p.x*50.+p.y*74.));
        float shape=curve+(.24+.15*glint)*smoothstep(.0,.12,k)*(1.-smoothstep(.25,.72,k));
        vec3 c=mix(vec3(.52,.87,.95),vec3(1.,.63,.13),shade.r);
        gl_FragColor=vec4(c,shade.g*shape*(.65+.35*glint));
        #include <colorspace_fragment>
      }`}),80);m.renderOrder=3;function z(c,M,p,y,D,G,ie,le,w,P,re){c.count>=c.instanceMatrix.count||(ce.position.set(M,p,y),ce.rotation.set(D,G,ie),ce.scale.set(le,w,P),ce.updateMatrix(),c.setMatrixAt(c.count,ce.matrix),c.setColorAt(c.count++,typeof re=="number"?Re.setHex(re):re))}const v=new n.BufferGeometry,i=new Float32Array(Ae*3),Q=new Float32Array(Ae*4),j=new Float32Array(Ae*2);for(let[c,M,p]of[["position",i,3],["ink",Q,4],["scaleKind",j,2]])v.setAttribute(c,new n.BufferAttribute(M,p).setUsage(n.DynamicDrawUsage));v.setDrawRange(0,0);const de=new n.Points(v,new n.ShaderMaterial({transparent:!0,depthWrite:!1,vertexShader:`
    attribute vec4 ink;attribute vec2 scaleKind;
    varying vec4 vColor;varying float sharp;
    void main(){
      vec4 v=modelViewMatrix*vec4(position,1.);
      vColor=ink;sharp=scaleKind.y;
      gl_Position=projectionMatrix*v;
      gl_PointSize=clamp(scaleKind.x*1050./max(1.,-v.z),1.,136.);
    }`,fragmentShader:`
    varying vec4 vColor;varying float sharp;
    void main(){
      vec2 p=gl_PointCoord*2.-1.;
      float r=dot(p,p);
      float f=1.-smoothstep(sharp*.67,1.,r);
      gl_FragColor=vec4(vColor.rgb,vColor.a*f);
      #include <colorspace_fragment>
    }`}));de.frustumCulled=!1,de.renderOrder=6,Y.add(de);function h(c,M,p,y,D,G,ie,le,w,P=0){V.length<Ae&&V.push({type:c,x:M,y:p,z:y,vx:D,vy:G,vz:ie,size:le,life:w,gravity:P,t:0})}function b(c,M,p,y,D=!1,G=0){J.length<80&&J.push({x:c,z:M,r:p,life:y,gold:D,t:-G})}function N(c,M,p){b(c,M,3.6*p,.85);for(let y=0;y<24;y++){const D=y*2.4,G=.5+3.15*ne(),ie=ne();h(1,c+.33*K(D),.2,M+.33*E(D),p*G*K(D),p*(3+ie*8),p*G*E(D),p*(.08+.26*ne()),.35+.72*ne(),22),y<6&&h(2,c+.4*pe(),.2,M+.4*pe(),p*pe(),p*4*ne(),p*pe(),p*(.7+.8*ne()),.45)}}function ae(c,M,p,y,D,G){for(let ie=0;ie<12;ie++){const le=ne()*14*G;h(3,c,M,p,y*le+2*pe(),ne()*5,D*le+2*pe(),G*(1.5+ne()*2.8),.08+.18*ne())}for(let ie=0;ie<14;ie++){const le=G*ne()*3.3;h(4,c+pe()*.65,M+pe()*.45,p+pe()*.65,y*le+pe(),1.55+ne()*2.3,D*le+pe()-1.6,G*(1.25+ne()*1.45),1.14+ne()*1.52)}ue(c,M,p,18)}function ue(c,M,p,y){for(let D=0;D<y;D++)h(5,c+pe(),M,p+pe(),pe()*7,2+ne()*10,pe()*7,.08+ne()*.2,.18+ne()*.56,21)}function T(c,M,p,y,D){const G=c==="gun",ie=M.kind==="tower",le=M.a||0,w=E(le),P=K(le),re=q(p.x-M.x,p.z-M.z)||1,je=(p.x-M.x)/re,we=(p.z-M.z)/re,ze=G?1:8,pt=se(.12,y||(G?.58:1.32)),kt=M.o.userData.width*.42;for(let bt=0;bt<ze&&X.length<192;bt++){const Ge=bt%2?1:-1,ut=G?0:(bt*.105-.4)*(ie?19:12),St=M.x+(G?je*kt*1.55:P*kt*Ge+w*ut),f=(ie?4.7:3.02)+ne()*.45,u=M.z+(G?we*kt*1.55:-w*kt*Ge+P*ut),l=!G&&(bt===1||bt===4||bt===7),x=p.a||0,C=l?Ge*((p.s==="chen"?4.65:2.58)+ne()*2.4):pe()*.85,k=pe()*(p.s==="chen"?6:3.5),S=p.x+K(x)*C+E(x)*k,A=p.z-E(x)*C+K(x)*k,ge=l?0:p.s==="chen"?3.75:p.s==="zhu"?2.24:1,R=G?0:bt*.026*Z(1,pt);X.push({flight:D,x:St,y:f,z:u,tx:S,ty:ge,tz:A,gun:G,miss:l,t:-R,life:pt-R,h:G?Z(6,1.5+re*.039):Z(23,5+re*.23)*(.68+.47*ne()),size:G?.378:.23+.132*ne(),seed:ne()*6}),G&&ae(St,f,u,je,we,1)}}function _e(c,M){const p=M.kind==="tower",y=M.x,D=M.z,G=p?3.85:M.s==="zhu"?2.45:1.1,ie=c==="ram",le=c==="board",w=c==="gun",P=p?4:2.25,re=K(M.a||0),je=E(M.a||0);w&&ae(y,G+.65,D,0,0,1.35);for(let we of[-1,1]){const ze=y+re*we*P,pt=D-je*we*P;if((ie||w)&&N(ze,pt,ie?1.45:.92),(le||ie||w)&&ue(ze,G+.5,pt,le?20:10),le&&ue(ze-je*3,G,pt-re*3,15),!le)for(let kt=0;kt<(ie?12:w?8:4)&&I.length<240;kt++)I.push({x:ze+pe(),y:G+ne(),z:pt+pe(),vx:pe()*4+we*re*3,vy:3+ne()*(ie?10:6),vz:pe()*4-we*je*3,size:.2+ne()*(ie?.96:.63),t:0,seed:ne()*9,col:kt%2?12221498:5845795})}}const Pe=new n.CylinderGeometry(.057,.085,5.75,6),Se=new n.MeshLambertMaterial({color:9982251}),_=new n.PlaneGeometry(1,1,20,5),W=new n.ShaderMaterial({uniforms:{age:{value:0}},side:n.DoubleSide,vertexShader:`
     uniform float age;varying vec2 v;
     void main(){
       v=uv;float a=uv.x;
       vec3 p=vec3(a*3.9,1.57+position.y*2.,0.);
       p.z=.51*a*sin(a*8.-age*9.);
       p.y+=.16*a*cos(a*8.-age*9.);
       gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
     }`,fragmentShader:`
     varying vec2 v;
     void main(){
       float cut=v.x-.78-.44*abs(v.y-.5);if(cut>0.)discard;
       float crest=length((v-vec2(.36,.5))*vec2(1.95,1.));
       float edge=min(min(v.y,1.-v.y),min(v.x*2.,-cut));
       vec3 c=vec3(1.,.56,.047);
       if((edge>.03&&edge<.083)||crest<.23)c=vec3(.65,.042,.009);
       if(crest<.129)c=vec3(1.,.8,.29);
       gl_FragColor=vec4(c,1.);
       #include <colorspace_fragment>
     }`});let xe=0;function Ze(c){for(let G=0;G<3;G++)b(c.x,c.z,24,1.57,!0,.33*G);if($.length>=8||!c.o)return;const M=new n.Group,p=c.kind==="tower";M.position.set(p?3.33:1.84,p?4.25:2.69,p?8.1:5.24);const y=new n.Mesh(Pe,Se),D=new n.Mesh(_,W);y.position.y=2.875,D.position.y=2.875,M.add(y,D),c.o.add(M),$.push({sw:M,t:0})}function H(c){W.uniforms.age.value=xe+=c,Ce.count=oe.count=m.count=0;for(let p=$.length-1;p>=0;p--){const y=$[p],D=y.t+=c;if(D>=2.4){y.sw.removeFromParent(),$.splice(p,1);continue}y.sw.rotation.z=-.23+.47*E(8*D),y.sw.rotation.y=.29*E(10*D),y.sw.scale.setScalar(Z(1,D*8,(2.4-D)*5))}for(let p=X.length-1;p>=0;p--){const y=X[p],D=(y.t+=c)/y.life;if(D<0)continue;if(y.flight?.blocked){X.splice(p,1);continue}if(D>=1){y.miss&&N(y.tx,y.tz,.86),X.splice(p,1);continue}const G=y.x+(y.tx-y.x)*D,ie=y.y+(y.ty-y.y)*D+4*y.h*D*(1-D),le=y.z+(y.tz-y.z)*D,w=y.size;z(Ce,G,ie,le,y.t*8,y.seed,y.t*6,w,w*(y.gun?1:.83),w,y.gun?2826267:5984580),y.gun&&y.t<.18&&h(3,G,ie,le,0,.8,0,.74,.081)}for(let p=I.length-1;p>=0;p--){const y=I[p],D=y.t+=c,G=y.y+y.vy*D-11*D*D;if(G<0){I.splice(p,1);continue}z(oe,y.x+y.vx*D,G,y.z+y.vz*D,y.seed+D*9,D*8,y.seed+D*4,.1,y.size,.13,y.col)}for(let p=J.length-1;p>=0;p--){const y=J[p],D=(y.t+=c)/y.life;if(D>=1){J.splice(p,1);continue}if(D<0)continue;const G=(y.gold?3:.18)+y.r*D*(1.38-.38*D);z(m,y.x,.084,y.z,0,0,0,G,1,G,Re.setRGB(y.gold?1:0,(1-D*D)*(y.gold?.93:.68),0))}for(let p of[Ce,oe,m])p.visible=!!p.count,p.count&&(p.instanceMatrix.needsUpdate=p.instanceColor.needsUpdate=!0);let M=0;for(let p=V.length-1;p>=0;p--){const y=V[p],D=y.t+=c,G=D/y.life,ie=y.y+y.vy*D-.5*y.gravity*D*D;if(G>=1||ie<0){V.splice(p,1);continue}const le=1-G;let w,P,re,je,we,ze=0;y.type===1?(w=.71,P=.93,re=1,je=le*.95,we=y.size,ze=.82):y.type===2?(w=.78,P=.94,re=.97,je=le*.5,we=y.size*(1+G)):y.type===3?(w=1,P=.08+.74*le,re=.01+.27*le,je=le,we=y.size*(1.14-G)):y.type===4?(w=.015+.09*G,P=.012+.078*G,re=.011+.069*G,je=le*.44,we=y.size*(.78+1.45*G)):(w=1,P=.16+.65*le,re=.045+.35*le,je=1-G*G,we=y.size,ze=.81),i[M*3]=y.x+y.vx*D,i[M*3+1]=ie,i[M*3+2]=y.z+y.vz*D,Q[M*4]=w,Q[M*4+1]=P,Q[M*4+2]=re,Q[M*4+3]=je,j[M*2]=we,j[M*2+1]=ze,M++}if(v.setDrawRange(0,M),de.visible=M>0,M)for(const p of Object.values(v.attributes))p.clearUpdateRanges(),p.addUpdateRange(0,M*p.itemSize),p.needsUpdate=!0}function B(){X.length=I.length=J.length=V.length=0;for(const c of $)c.sw.removeFromParent();$.length=0,Ce.count=oe.count=m.count=0,v.setDrawRange(0,0)}return{launch:T,hit:_e,signal:Ze,update:H,clear:B}},window.makeShore=function(Y){const n=THREE,{sin:E,cos:K,PI:fe,hypot:ne,min:se,max:Z,atan2:q}=Math,X=w=>{const P=new n.Group;return w.add(P),P},I=X(Y),V=X(I),J=X(V),$=X(J),Ae=X(J);I.visible=!1;const pe=new n.MeshLambertMaterial({vertexColors:!0,side:n.DoubleSide});let ce=1363;const Re=()=>(ce=Math.imul(1664525,ce)+1013904223>>>0)/4294967296,be=new n.BoxGeometry,Ce=new n.DodecahedronGeometry(1),oe=new n.CylinderGeometry(1,1,1,10),m=new n.Vector3(0,1,0),z=new n.Object3D,v=new n.Vector3,i=new n.Color,Q=new Map;function j(w,P,re,je,we,ze,pt,kt,bt,Ge){let ut=Q.get(w);ut||(ut=[[],[]],Q.set(w,ut)),z.position.set(je,we,ze),z.scale.set(pt,kt,bt),typeof Ge=="object"?z.quaternion.copy(Ge):z.rotation.set(0,Ge||0,0),z.updateMatrix(),i.setHex(re);const St=P.attributes.position,f=P.index;for(let u=0;u<(f?f.count:St.count);u++)v.fromBufferAttribute(St,f?f.getX(u):u).applyMatrix4(z.matrix),ut[0].push(v.x,v.y,v.z),ut[1].push(i.r,i.g,i.b)}function de(w,P,re,je,we,ze=!1){const pt=new n.Vector3(je[0]-re[0],je[1]-re[1],je[2]-re[2]),kt=pt.length(),bt=new n.Quaternion().setFromUnitVectors(m,pt.normalize());j(w,ze?oe:be,P,(re[0]+je[0])/2,(re[1]+je[1])/2,(re[2]+je[2])/2,we,kt,we,bt)}const h=8406052,b=12876088,N=4469546,ae=13672811,ue=5591115;for(let[w,P,re,je]of[[-.12,13.3,15.3,11378038],[.48,11.74,13.6,13744259],[.85,10.4,11.9,8749900]])j(I,new n.CylinderGeometry(P,re,1,19),je,0,w,0,1,1,.95,.11);for(let w=0;w<76;w++){let P=w*2.4,re=10.1+Re()*3.8,je=.33+Re()*1.34;j(I,Ce,[8683111,6907988,10787451,9209197][w%4],K(P)*re,.3,E(P)*re*.93,je,je*(.49+Re()*.47),je*.69,P)}for(let w=0;w<85;w++){let P=w*2.37,re=8.6+Re()*2.85,je=K(P)*re,we=E(P)*re;for(let ze=0;ze<4;ze++)de(I,ze%2?6843446:9540681,[je,1.05,we],[je+.42*K(ze*3),1.62+Re()*.83,we+.45*E(ze*2)],.086)}for(let w=-6;w<=6;w++)j(V,be,w%2?11167026:10246444,0,1.45,w*.74,15.8,.33,.72);for(let w of[-1,1]){const P=w*2.19;j(V,be,h,0,1.98,P,14,.68,.71);for(let re of[-1,1])de(V,b,[re*5.16,2,P],[0,10.25,P],.51),de(V,h,[re*5.8,2,P],[re*2.7,6.23,P],.22),j(V,be,N,re*5.1,2.13,P,.36,.69,.8),w===1&&j(V,be,h,re*6.1,1.88,0,.57,.48,7.55);j(V,be,h,0,5.07,P,7.35,.31,.42),j(V,be,h,0,9.78,P,2.28,.49,.63);for(let re of[9.53,9.74,9.95])j(V,be,ae,0,re,P,1.64,.116,.84);for(let re=0;re<5;re++)j(V,Ce,ue,-3.45+re*1.28,2.13,w*3.56,.56,.54,.58,re*3)}de(V,N,[0,10.15,-3],[0,10.15,3],.34,!0),J.position.y=10.15,j(J,be,b,-3.6,0,0,14.2,.55,.49),j(J,be,h,.05,-.36,0,7.24,.25,.49);for(let w of[-10.47,-10.2,-3,-2.8,-.59,.59,2.98,3.24])j(J,be,N,w,0,0,.14,.64,.61);de(J,N,[3.23,0,-1.32],[3.23,0,1.32],.15,!0),$.position.x=3.23;for(let w of[-1.11,1.11])de($,h,[0,0,w],[0,-3.21,w],.32);for(let w=0;w<4;w++)j($,be,w%2?9390628:b,0,-2.02-w*.41,0,2.49,.395,2.77);for(let w of[-.86,.86])j($,be,N,w,-2.625,0,.19,1.76,2.93);for(let w=0;w<8;w++)j($,Ce,ue,(w%4-1.5)*.54,-1.84,w<4?-.57:.57,.51,.41,.51,w);Ae.position.x=-10.68;for(let w of[-1,1])de(Ae,ae,[0,0,w*.13],[-3.45,0,w*.51],.047,!0);j(Ae,Ce,6632481,-3.38,-.21,0,.72,.24,.68);const T=new n.Mesh(new n.PlaneGeometry(3.6,1.97,10,3),new n.MeshLambertMaterial({side:n.DoubleSide}));T.position.set(-5.15,7.12,6.95),I.add(T),de(I,h,[-6.95,1,6.95],[-6.95,8.6,6.95],.1,!0);for(let w=0;w<4;w++){let P=w%2?4.9:-4.4,re=w<2?-3.4:3.4;j(V,be,3948865,P,2.19,re,.58,1.2,.49),j(V,Ce,12746831,P,2.98,re,.25,.29,.24),j(V,Ce,N,P,3.15,re,.34,.19,.34)}for(let[w,[P,re]]of Q){const je=new n.BufferGeometry;je.setAttribute("position",new n.Float32BufferAttribute(P,3)),je.setAttribute("color",new n.Float32BufferAttribute(re,3)),je.computeVertexNormals(),w.add(new n.Mesh(je,pe))}Q.clear();const _e=new n.Mesh(Ce,new n.MeshLambertMaterial({color:5327939,flatShading:!0}));_e.scale.set(.84,.79,.92),I.add(_e);const Pe=.47,Se=.679,_=-1.21;let W=-1,xe=0,Ze=0,H=0,B=0,c=0;const M=new n.Vector3,p=new n.Vector3;function y(w,P,re){J.rotation.z=w,$.rotation.z=-w+re,Ae.rotation.z=P-w}function D(){y(Se,.39,0),Ae.visible=_e.visible=!0,_e.position.set(-3.38,.16,0).applyQuaternion(Ae.quaternion).add(Ae.position).applyQuaternion(J.quaternion).add(J.position).applyQuaternion(V.quaternion)}function G(w,P){I.visible=!!w,W=-1;const re=P==="zhu";I.position.set(-755,0,re?510:-510),T.material.color.setHex(re?12397852:877690),V.rotation.y=re?.614:-.614,D()}function ie(w){if(!I.visible||!w||W>=0&&W<2.3)return!1;W=0,B=w.x-I.position.x,c=w.z-I.position.z,Ze=V.rotation.y;const P=q(-c,B)-Ze;return H=q(E(P),K(P)),p.set(B,1.5,c),D(),!0}function le(w){if(!I.visible)return;xe+=w;const P=T.geometry.attributes.position;for(let we=0;we<P.count;we++){const ze=P.getX(we)+1.8;P.setZ(we,ze*.13*E(ze*1.8-xe*5))}if(P.needsUpdate=!0,W<0)return;const re=W;W+=w;const je=se(1,W/.21);if(V.rotation.y=Ze+H*je*je*(3-2*je),re<Pe){let we=se(1,W/Pe),ze=we*we*we;y(Se+(_-Se)*ze,.39-1.86*ze*ze,-.42*E(we*fe)),_e.position.set(-3.38,.16,0).applyQuaternion(Ae.quaternion).add(Ae.position).applyQuaternion(J.quaternion).add(J.position).applyQuaternion(V.quaternion),W>=Pe&&M.copy(_e.position)}if(W>=Pe){const we=W-Pe,ze=se(1,Z(0,(we-.48)/2.75));y(_-.54*E(we*7)*Math.exp(-we*3)+(Se-_)*ze*ze*(3-2*ze),-1.47+1.86*ze,.41*E(we*9)*Math.exp(-we*2.5)),Ae.visible=!1;const pt=se(1,we/(2.3-Pe));_e.position.lerpVectors(M,p,pt),_e.position.y+=4*pt*(1-pt)*se(44,8+ne(B,c)*.16),_e.rotation.set(we*6,we*2.4,we*3.9),_e.visible=W<2.3,ze>=1&&(W=-1,D())}}return{show:G,fire:ie,update:le}},(()=>{const Y=THREE,n=e=>document.getElementById(e),{sin:E,cos:K,PI:fe,hypot:ne,abs:se,min:Z,max:q,atan2:X}=Math,I=document.documentElement.classList.contains("touch15"),V=new Y.Scene,J=new Y.WebGLRenderer({canvas:n("lake"),antialias:!0}),$=new Y.PerspectiveCamera(49,1,.25,5e3);function Ae(){J.setPixelRatio(Z(devicePixelRatio,I?1.27:1.6)),J.setSize(innerWidth,innerHeight),$.aspect=innerWidth/innerHeight,$.updateProjectionMatrix()}Ae(),onresize=Ae,V.background=new Y.Color(16769981),V.fog=new Y.FogExp2(16770757,814e-6),V.add(new Y.HemisphereLight(16775139,11124686,1.95));const pe=new Y.DirectionalLight(16767915,2.1);pe.position.set(55,65,-36),V.add(pe),addHills(V).scale.set(5.005,3.575,5.005);const ce=makeWater(V,J,$),Re=effects(V),be=new Y.Group;V.add(be);const Ce=makeTrails(V),oe=(()=>{const e=new Y.InstancedMesh(new Y.PlaneGeometry(1,1).rotateX(-fe/2),new Y.ShaderMaterial({depthWrite:!1,transparent:!0,vertexShader:`
   varying vec2 q;
   void main(){
    q=uv*2.-1.;
    gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    if(cameraPosition.y<0.)gl_Position=vec4(3.,3.,3.,1.);
   }`,fragmentShader:`varying vec2 q;
    void main(){
      float a=pow(abs(q.x),1.6)+pow(abs(q.y),2.75);
      gl_FragColor=vec4(.022,.088,.082,.49*(1.-smoothstep(.12,.99,a)));
    }`}),280);e.frustumCulled=!1,e.renderOrder=-3,V.add(e);const t=new Y.Object3D,o=new WeakMap,r=4800,a=new Float32Array(r*3),d=new Float32Array(r),s=new Y.BufferGeometry;s.setAttribute("position",new Y.BufferAttribute(a,3).setUsage(Y.DynamicDrawUsage)),s.setAttribute("power",new Y.BufferAttribute(d,1).setUsage(Y.DynamicDrawUsage));const g=new Y.Points(s,new Y.ShaderMaterial({transparent:!0,depthWrite:!1,vertexShader:`
   attribute float power;
   varying float fade;
   void main(){
    vec4 view=modelViewMatrix*vec4(position,1.);
    fade=power*(1.-smoothstep(68.,182.,-view.z));
    gl_Position=projectionMatrix*view;
    gl_PointSize=clamp(120.*(.55+power)/max(1.,-view.z),1.1,7.);
    if(cameraPosition.y<0.)gl_Position=vec4(3.,3.,3.,1.);
   }`,fragmentShader:`
   varying float fade;
   void main(){
     vec2 d=gl_PointCoord-.5;
     gl_FragColor=vec4(.86,.99,1.,fade*(1.-smoothstep(.02,.25,dot(d,d))));
   }`}));return g.frustumCulled=!1,g.renderOrder=2,V.add(g),function(F,O,Ie){let He=0,L=0;for(const ee of Ie){const te=ee.o;if(!te.visible||ee.hp<=0||He>=280)continue;const{width:Te,length:ve}=te.userData,Me=E(ee.a),De=K(ee.a);t.position.set(ee.x-.34,.023,ee.z+.65),t.rotation.y=ee.a,t.scale.set(Te*1.91,1,ve*1.26),t.updateMatrix(),e.setMatrixAt(He++,t.matrix);let Ee=o.get(te);Ee||(Ee={x:ee.x,z:ee.z,speed:0},o.set(te,Ee));const rt=-((ee.x-Ee.x)*Me+(ee.z-Ee.z)*De)/q(.001,O);if(Ee.speed+=(Z(1,q(0,rt)/13)-Ee.speed)*Z(1,O*7),Ee.x=ee.x,Ee.z=ee.z,Ee.speed<.14||ne(ee.x-$.position.x,ee.z-$.position.z)>175)continue;const Le=Ee.speed;for(let ke=0;ke<22&&L<r;ke++){const Ye=ke+ee.seed*.91,st=(F*(1.37+.26*E(Ye*8.13))+Ye*.618)%1,Mt=4*st*(1-st),Qe=(ke%2?1:-1)*(.089*Te+(.24*Te+2.6*Le)*st+.25*K(53*Ye)),Ne=-ve*.43+st*(ve*.23+2.6*Le)+.16*E(Ye*38);a[3*L]=ee.x+Qe*De+Ne*Me,a[3*L+1]=.08+Le*Mt*(.63+.35*K(Ye*14.1)),a[3*L+2]=ee.z-Qe*Me+Ne*De,d[L++]=Le*(1-st*.73)*.94}}e.count=He,e.instanceMatrix.needsUpdate=!0,s.setDrawRange(0,L),s.attributes.position.needsUpdate=s.attributes.power.needsUpdate=!0}})();let m="menu",z,v=[],i,Q=0,j=0,de,h,b=0,N={},ae=1,ue=0,T=null,_e=0,Pe=0,Se=[];const _=(e,t)=>ne(e.x-t.x,e.z-t.z),W=e=>e.hp>0,xe=(e,t)=>{let o,r=1/0;for(const a of t){if(!W(a))continue;let d=a.x-e.x,s=a.z-e.z,g=d*d+s*s;g<r&&(r=g,o=a)}return o},Ze=new Y.LineBasicMaterial({color:3153946}),H=12,B=212*Math.sqrt(10)*1.3,c=1.86,M=1.13,p=202,y=263,D=87,G={shoot:p,fan:p,stone:D,gun:y,board:30,shore:400};let ie=0,le=null,w=null,P=!1;const re=e=>Math.max(0,Math.ceil(e.hp))+" / "+e.maxHp;function je(){le=v.find(e=>e.command&&e.s===z),w=v.find(e=>e.command&&e.s!==z),P=!1,n("panel").classList.remove("settled","victory"),n("goal").textContent="击败"+w.name+"　守护"+le.name,n("chiefFocus").setAttribute("aria-pressed","false"),n("chiefFocus").textContent="锁定敌帅",n("rules").textContent="击败敌方主帅即胜。我方主帅或你扮演的"+i.name+"阵亡即败。战斗不限时。",i===le&&(n("rules").textContent="你是本军主帅。击败"+w.name+"即胜，自己阵亡即败。战斗不限时。"),we()}function we(){if(!le||!w)return;const e=re(w)+"|"+re(le);if(n("progress").dataset.key!==e){n("progress").dataset.key=e;for(const[t,o]of[w,le].entries()){const r=n("chief"+t);r.textContent=o.name+" "+Math.max(0,Math.ceil(o.hp/o.maxHp*100))+"%",r.dataset.team=o.s,r.title=o.vessel+" · 帅船耐久 "+re(o)+" · 接舷减员降低 80%",r.style.setProperty("--health",Math.max(0,o.hp/o.maxHp*100)+"%")}}}function ze(){m==="play"&&(P=!P,n("chiefFocus").setAttribute("aria-pressed",String(P)),n("chiefFocus").textContent=P?"取消锁定":"锁定敌帅",u(P?"已锁定"+w.name+"，进入射程后优先攻击":"恢复就近攻击",2))}n("chiefFocus").onclick=ze;function pt(){if(m!=="play")return m==="end";const e=W(i)?W(le)?W(w)?null:w:le:i;if(!e)return!1;const t=e===w;et&&(be.remove(et.o),et=null),n("mailTag").hidden=n("mailStatus").hidden=!0,n("msg").textContent="",n("marks").replaceChildren(),we();const o=t?"敌军主帅":e===i&&e!==le?"你扮演的将领":"我军主帅";n("hint").textContent=o+" "+e.name+" 阵亡"+(e.killer?(e.killer.s===e.s?"　友军误击 · ":"　最后一击 · ")+Wt(e.killer):"");const r=Math.floor(b);return n("rules").textContent=i.name+" · "+Bt[Lt].label+"　交战 "+Math.floor(r/60)+" 分 "+r%60+" 秒",n("panel").classList.add("settled"),n("panel").classList.toggle("victory",t),nn=t?"胜利":"战败",me(nn),io(),Rt(t?"bell":"drum",.45),!0}function kt(e,t,o){!W(e)||e.n<=0||(e.attrition=(e.attrition||0)+t*(e.hero?Z(.45,103*e.cap/e.maxHp):1)*(e.s===z&&o?.s!==z?Number(n("power").value):1),e.attrition>=H&&(Vn(e,e.n-Math.floor(e.attrition/H),o),e.attrition%=H))}function bt(e){const t=e.userData;e.scale.setScalar(M);for(const o of["length","width","height","deck"])t[o]*=M;if(t.bounds)for(const o of["width","length","height"])t.bounds[o]*=M;return e}function Ge(e,t,o,r,a=!1,d){const s=makeShip(e,a,d);m==="play"&&bt(s),d=s.userData.kind;const g=H*(a?e==="zhu"?290:420:{tower:174,assault:132,swift:78,light:96,skiff:64,sea:146,courier:82,fire:36}[d]);be.add(s),s.position.set(t,0,o),s.rotation.y=r;let F={s:e,kind:d,o:s,a:r,x:t,z:o,hp:g,maxHp:g,pace:0,timer:Math.random()*3,seed:v.length,hero:a};return F.aidSlot=0,F.aidArrived=!1,F.origin=o,F.cap=F.n=s.userData.crew,v.push(F),F}function ut(){hi(),mi(),si(),Ce.clear(),Re.clear();for(let e of Se)e.line.geometry.dispose();Se=[],be.clear(),v=[],n("marks").innerHTML="",N={},Yt(),T=null}function St(){ut(),Et=null,n("pick4").hidden=!0,m="menu",n("menu").hidden=!1,n("hud").hidden=n("panel").hidden=!0,Ge("zhu",-16,17,-1.15,!0),Ge("chen",22,4,1.05,!0);for(let e=0;e<16;e++)Ge("zhu",-11-e*8,-14-e%4*22,-.9+e*.04),Ge("chen",16+e*10,-47-e%4*24,1.15)}function f(e){en[e].includes(vt)||(vt=en[e][0],Lt=e==="chen"?"tower":"light"),ut(),z=e,m="play",pn(),ae=I&&innerWidth<innerHeight?1.43:1.15,ie=0,ft=!1,zt=!1,n("topView").setAttribute("aria-pressed","false"),n("topView").textContent=I?"俯瞰":"俯瞰 B",n("mapKey").textContent="近阵",n("map").setAttribute("aria-pressed","false"),b=Q=h=ue=Pe=0,de=7,n("panel").hidden=n("menu").hidden=!0,n("hud").hidden=!1,n("pick4").hidden=!0,Et=null,Ni(),je(),pn(),I?(n("skill").classList.toggle("chen15",e==="chen"),n("hint").textContent=n("hint").dataset.base+"。轻点前进起航，按住加速，松手保持航速。按住减速可倒船，点中间停船。拖动湖面环视，双指缩放，长按弓弩连射。"+(e==="zhu"?"点火舟放出火船。":"点拦截齐射，阻击火舟。")):n("hint").textContent=n("hint").dataset.base+"。"+(e==="zhu"?"让楼船位于下风处，按 F 放火舟。拉近距离能减少火舟被拦截的机会。按住空格齐射，点击“锁定敌帅”可集中攻击。":"火舟靠近后才会点燃。未锁定敌帅时，按住空格优先拦截火舟，按 F 同时射击射程内的所有火舟。"),u(I?"点前进起航，按住加速，松手巡航":e==="zhu"?"东北风起！按 F 放火舟，空格齐射":"守住楼船！按住空格拦截，F 集中齐射",5),nt()}function u(e,t=2){I&&(e=e.replace("按空格或 F 拦截","点弓弩或拦截").replace("按 G","点军情").replace("按 L","点来信").replace("按 J","点援船")),n("msg").textContent=e,_e=t}function l(e,t,o){!e||!W(e)||m!=="play"||(e.hp-=t*(e.s===z&&o?.s!==z?Number(n("power").value):1),W(e)||(e.hp=0,e.dead=0,e.n=0,Mi(o,e),e.aidSlot&&(e.aidSlot=0,e.aidArrived=!1,u((e.name||e.shipName)+"的援船沉没，可按 J 再请援船",3)),e.s!=="fire"&&Re.burn(e.x,e.z,6),(e===i||e.command)&&pt()))}const x=e=>v.filter(t=>W(t)&&e.s==="chen"!=(t.s==="chen"));function C(e){if(e===i&&P&&_(i,w)<=p)return w;let t=x(e),o=t.filter(r=>r.s==="fire"&&_(e,r)<=p);return xe(e,o.length?o:t)}function k(e,t,o,r,a){const d=o==="shore"?-755:e.x,s=o==="shore"?e.s==="zhu"?510:-510:e.z,g=t.x-d,F=t.z-s,O=ne(g,F)||.01;return{u:e,b:t,k:o,timer:r,duration:r,x:d,z:s,dx:g,dz:F,len:O,dmg:a,height:o==="gun"?Z(6,1.5+O*.039):o==="arrow"?Z(21,1.7+O*.14):o==="shore"?100:Z(23,5+O*.23)}}function S(e,t,o){const{u:r,b:a,k:d,x:s,z:g,dx:F,dz:O,len:Ie}=e,He=s+F*t,L=g+O*t,ee=s+F*o,te=g+O*o,Te=Z(He,ee)-20,ve=q(He,ee)+20,Me=Z(L,te)-20,De=q(L,te)+20;let Ee=null,rt=2;for(const Le of v){if(Le===r||Le.s!==r.s||!W(Le)||Le.x<Te||Le.x>ve||Le.z<Me||Le.z>De)continue;const ke=Le.o.userData,Ye=K(Le.a),st=E(Le.a),Mt=s-Le.x,Qe=g-Le.z,Ne=d==="arrow"?1.15:d==="gun"?.28:1.6,dt=ke.width*.48+Ne,at=ke.length*.47+Ne,wt=(Mt*Ye-Qe*st)/dt,xt=(Qe*Ye+Mt*st)/at,mt=(F*Ye-O*st)/dt,Ct=(O*Ye+F*st)/at,Xe=Zt(-(wt*mt+xt*Ct)/(mt*mt+Ct*Ct||1),t,o);if(Xe>=rt||(wt+Xe*mt)**2+(xt+Xe*Ct)**2>1)continue;const rn=(1-Xe)*(d==="gun"?3.4:r.o.userData.deck*1.6+1)+Xe*(a.o.userData.deck+1)+4*e.height*Xe*(1-Xe),Nt=ke.deck+(Le.kind==="tower"?5.5:2.3),Gt=se(xt+Xe*Ct)<.24&&rn<ke.height*.88;rn>Nt&&!Gt||(Ee=Le,rt=Xe)}return Ee}function A(e,t,o=1){const{u:r,k:a,dmg:d}=e;if(!W(t)||m!=="play")return;const s=r.s===t.s;if(s&&(e.blocked=!0,r.errors14=(r.errors14||0)+1,r===i||t===i||t===le)){const g=n("report12");g.hidden=!1,g.until=b+3,g.dataset.team=r.s,g.textContent=(r===i?"我船":Wt(r))+" 误伤 "+(t===i?"我船":Wt(t))+" · "+{arrow:"弓箭",gun:"火炮",stone:"投石",shore:"襄阳砲"}[a]}(a!=="arrow"||s)&&dn.hit(a==="gun"?"gun":"stone",t),a!=="gun"&&a!=="arrow"&&(r===i||t===i||_(t,i)<36)&&Rt("stone",r===i?.48:.16),l(t,d*o,r),W(t)&&t.n&&kt(t,(a==="arrow"?r===i?2:1.1:r===i?4:2.1)*o,r)}function ge(e){for(const t of wn){const o=1-t.timer/t.duration;t.timer-=e;const r=Z(1,1-t.timer/t.duration),a=S(t,o,r);if(a)A(t,a),t.timer=0;else if(t.timer<=0&&(A(t,t.b),t.k==="shore"||t.k==="stone")){const d={x:t.x+t.dx,z:t.z+t.dz};for(const s of v)s!==t.u&&s.s===t.u.s&&W(s)&&_(s,d)<(t.k==="shore"?12:5)+s.o.userData.width*.45&&A(t,s,.35)}if(m==="end")break}wn=wn.filter(t=>t.timer>0)}function R(e,t,o,r=!1){if(m!=="play")return;No(e,t),e===i&&!r&&Rt("bow");const a=k(e,t,"arrow",Z(1.65,.37+_(e,t)/95),o);wn.push(a),Re.shoot(e.x,e.o.userData.deck*1.6+1,e.z,t.x,t.o.userData.deck+1,t.z,a)}function he(){if(It("peace")||nn||m!=="play"||Q>0)return;let e=C(i);if(!e||_(i,e)>p){u("敌船尚在射程外，继续靠近",1);return}R(i,e,z==="chen"?36:17),Q=vt[2]==="archer"?1.104:1.2}function ye(e){let t=x(e).filter(a=>a.z<e.z-10&&se(a.x-e.x)<(e.z-a.z)*1.35),o=e===i&&P&&t.includes(w)?w:xe(e,t.filter(a=>a.kind==="tower"))||xe(e,t);if(!o)return e===i&&u("请驶到楼船上风处，沿小地图风向进攻"),!1;let r=Ge("fire",e.x+(e.x>0?-6:6),e.z-5,0);return r.source=e,r.target=o,r.a=X(r.x-o.x,r.z-o.z),de--,!0}function U(){if(!(It("peace")||nn)&&!(m!=="play"||h>0))if(z==="zhu"){if(!de)return u("七艘火舟已用尽");ye(i)&&(h=5,u("火舟已出，靠近楼船时点火！"))}else{let e=v.filter(t=>W(t)&&t.s==="fire"&&_(t,i)<182);if(!e.length)return u("射程内暂无火舟");for(let t of e)R(i,t,48);u("拦截齐射！"),h=10}}function me(e){m!=="end"&&(m=e?"end":"paused",N={},Yt(),n("panel").hidden=!1,I&&(n("panel").querySelector("article").scrollTop=0),n("result").textContent=e||"战局暂停",n("resume").hidden=!!e,pn())}function Fe(){m==="paused"&&(m="play",n("panel").hidden=!0,pn())}function Ve(e,t){e.x-=E(e.a)*t,e.z-=K(e.a)*t}function ht(e){if(m!=="play"||pt()||(ui(e),m!=="play"||nn)||(b+=e,Pi(e),m!=="play"))return;Q-=e,h-=e,_e-=e,_e<0&&(n("msg").textContent="");let t=(s,g)=>+(!!N[s]||!!N[g]);if(!qt.some(s=>s.a===i||s.b===i)){if(i.a+=Zt(t("KeyA","ArrowLeft")-t("KeyD","ArrowRight")+bo,-1,1)*e*xo(),i.pace=q(-.4,Z(1,i.pace+e*Zt(t("KeyW","ArrowUp")-t("KeyS","ArrowDown")+yo,-1,1)*1.1)),(N.KeyX||wo)&&(i.pace=0),(N.Space||Sn.size)&&he(),m!=="play")return;Ve(i,e*i.pace*Gn()*n("boost").value)}const o=ne(i.x,i.z);if(o>B&&(i.x*=B/o,i.z*=B/o,i.pace=0,u("已到交战水域边缘，请转向",1)),!It("peace")&&!It("rest")&&z==="chen"&&de&&b>9+12*(7-de)){let s=v.filter(g=>g.s==="zhu"&&W(g));s.length&&ye(s[de%s.length])&&u("来袭火舟！按空格或 F 拦截")}const r=Bi();for(let s of v){if(m!=="play")return;if(!(!W(s)||s===i)){if(s.s==="fire"){let g=s.target;if(W(g)||(g=s.target=xe(s,x(s).filter(O=>O.z<s.z))),!g||s.z<g.z-6){s.hp=0,s.dead=0;continue}let F=_(s,g);s.a=X(s.x-g.x,s.z-g.z),Ve(s,e*11.2),F<27&&!s.lit&&(s.lit=!0,Rt("fire"),Re.burn(s.x,s.z,.45)),F<26&&F>10&&Math.floor(b*6)!==Math.floor((b-e)*6)&&Re.burn(s.x,s.z,.45),F<10&&(s.hp=0,s.dead=0,l(g,190,s.source),Re.burn(g.x,g.z,3),u("火舟命中"+Bt[g.kind].label+"！"));continue}Ti(s,r[s.s],e)}}if(m!=="play"||(Di(r.hulls),m!=="play"||pt()))return;let a=v.filter(s=>s.s===z&&W(s));n("fleetInfo").textContent=(I?"":"本阵 ")+a.length+(I?" 艘 · ":" 艘　船员 ")+a.reduce((s,g)=>s+g.n,0)+" 人",b>n("report12").until&&(n("report12").hidden=!0);const d=a.reduce((s,g)=>s+ +!!g.aidSlot,0);n("call12").textContent=d?I?"护航"+d:"护航 "+d+"/2":I?"援船":"援船 J",n("bar").style.width=q(0,i.hp/i.maxHp*100)+"%",n("speed").textContent="船体 "+q(0,Math.ceil(i.hp/i.maxHp*100))+(I?"%  航速 ":"%　航速 ")+Math.round(i.pace*100)+"%",we(),I?(n("skill").textContent=z==="zhu"?"火舟 ×"+de:"拦截",Zo(n("skill"),h)):n("skill").textContent="F　"+(z==="zhu"?"火舟 × "+de:"拦截齐射")+(h>0?"　"+Math.ceil(h)+"s":""),n("shoot").style.opacity=Q>0?.6:1}function nt(){if(V.fog.density=m==="play"&&zt?13e-5:814e-6,m==="menu"||m==="pick"){$.position.set(E(j*.12)*2,10,48),$.lookAt(0,6,0);return}if(zt){const o=q(447,ne(i.x,i.z)+75)/.4/Z(1,$.aspect);$.position.set(0,o,z==="zhu"?o*.2:-o*.2),$.lookAt(0,0,0);return}T||(ue*=.975);let e=Bt[Lt].dist*ae,t=i.a+ue;$.position.set(i.x+E(t)*e,e*((Lt==="tower"?.68:.55)+q(0,ae-1.3)*.23)+Pe,i.z+K(t)*e),$.lookAt(i.x-13*E(t),4,i.z-13*K(t))}let Oe=!0;function tt(){Oe=!Oe,n("nameToggle").textContent=I?Oe?"名牌":"隐名":Oe?"名牌开":"名牌关",n("nameToggle").setAttribute("aria-pressed",String(Oe))}n("nameToggle").onclick=tt;function Xt(e){const t=n("marks"),o=innerWidth,r=innerHeight,a=o<780,d=[],s=new Y.Vector3,g=[];for(const ee of["status","cutout15","helm15","report12","orders","rightTools","mailStatus","mailTag","map","wind","actions","tips","msg"]){const te=n(ee);if(te.hidden||ee==="msg"&&!te.textContent)continue;const Te=te.getBoundingClientRect();Te.width>0&&d.push([Te.left-3,Te.top-4,Te.right+3,Te.bottom+4])}const F=(ee,te,Te,ve)=>d.some(Me=>ee<Me[2]&&ee+Te>Me[0]&&te<Me[3]&&te+ve>Me[1]);let O=null,Ie=1e7;for(let ee of v){if(!W(ee)||!ee.o.visible)continue;const te=ee.o.userData;if(s.set(ee.x,te.deck+1,ee.z).project($),s.z>1||s.z<0||se(s.x)>1.07||s.y>1.07||s.y<-1.2)continue;const Te=(s.x+1)*o/2,ve=(1-s.y)*r/2;s.set(ee.x,te.height+.35,ee.z).project($);const Me=(1-s.y)*r/2,De=_(ee,i),Ee={u:ee,x:Te,base:ve,mast:Me,range:De};if(g.push(Ee),!zt&&!T&&tn&&ee!==i){const rt=tn.x-Te,Le=tn.y-q(Me,Z(ve,tn.y)),ke=ne(rt,Le)+.04*De;ke<Ie&&ke<q(24,Z(60,(ve-Me)*.44))&&(O=ee,Ie=ke)}}function He(ee){const te=ee.u;return(te===i?5e3:te===O?4400:te.command?4250:te===e?4e3:te.aidSlot?3800:te.s==="fire"?3e3:te.command?2600:te.rank?2200:te.name?1e3:0)-ee.range}g.sort((ee,te)=>He(te)-He(ee));let L=0;for(let ee of g){const{u:te,x:Te,mast:ve,range:Me,base:De}=ee,Ee=te===i,rt=te===e,Le=te===O,ke=te.s==="fire";if(zt&&!te.rank&&!Ee&&!ke&&!te.aidSlot&&!te.mission13||!Oe&&!rt&&!Le&&!ke)continue;const Ye=Ee||rt||Le||ke||!!te.rank||!!te.aidSlot||!!te.mission13;if(I&&!Ye&&(L>=7||Me>108)||!Ye&&(!te.name&&Me>155||Me>(a?144:230))||!Ye&&Me>65&&g.some(Qt=>Qt.u!==te&&Qt.range<ee.range-12&&Qt.range>42&&se(Te-Qt.x)<36&&se(ve-Qt.mast)<56))continue;const st=I||zt||!Ye&&(a||Me>84),Mt=te.s==="chen"?"chen":"zhu";let Qe=ke?"火舟":te.name||te.shipName;const Ne=[Ee?"我":te.aidSlot?te.aidArrived?"护航":"来援":te.mission13?{joint:"合击",guard:"回援",back:"回阵"}[te.mission13.type]:rt?"目标":"",te.rank].filter(Boolean).join("·"),dt=Le&&!ke?(te.vessel?te.vessel+" ":"")+Bt[te.kind].label+" ":"",at=rt||Le?dt+Math.ceil(te.hp/te.maxHp*100)+"%":"",wt=st||a?12:14,xt=Math.ceil(Qe.length*wt+18+(Ne?12*Ne.length+12:0)+(at?at.length*7.6+8+(dt?dt.length*5:0):0)),mt=st?22:Ye?28:25;let Ct=Math.round(Z(o-xt-4,q(4,Te-xt/2)));if(se(Ct+xt/2-Te)>xt/2-5)continue;let Xe=Math.round(ve-(Ee?-6:9)),rn=Xe-mt;const Nt=Math.min(De-5,r-8);if(Nt<mt+3)continue;let Gt=-1;for(let Qt of Ye?[0,-mt-5,8,19,32,45,60,76,95,115,-2*mt-10,-3*mt-15]:[0,-mt-5,9,18,28,38]){let Ht=Math.round(q(5,Z(Nt-mt,rn+Qt)));if(!(Ht+mt>Nt||F(Ct,Ht,xt,mt))){Gt=Ht;break}}if(Gt<0&&Ye){const Qt=Ct,Ht=Math.max(0,xt/2-6);e:for(let Ut of[0,15,30,45,60,-15,-30,-45,-60,-75,-90,76,92,109]){const We=Math.round(q(5,Z(Nt-mt,rn+Ut)));if(!(We+mt>Nt))for(const Ue of[0,Ht/2,-Ht/2,Ht,-Ht]){const Ke=Math.round(Qt+Ue);if(!(Ke<4||Ke+xt>o-4||Te-Ke<4||Te-Ke>xt-4||F(Ke,We,xt,mt))){Gt=We,Ct=Ke;break e}}}}if(Gt<0)continue;const bn=Gt+mt;let hn=q(4,Z(32,Xe-bn+5));F(Te-1,bn,2,hn)&&(hn=3),d.push([Ct-4,Gt-4,Ct+xt+4,bn+q(4,hn)]);let Ft=t.children[L++]||t.appendChild(document.createElement("div"));const En=[Qe,Mt,Ne,at,st,Ee,xt,mt].join("/");Ft.key!==En&&(Ft.key=En,Ft.dataset.side=Mt,Ft.dataset.ship=te.shipName||"fire",Ft.dataset.name=Qe,Ft.dataset.rank=te.rank||"",Ft.className="shipTag"+(st?" far":"")+(Ee?" own":"")+(rt?" target":""),Ft.style.width=xt+"px",Ft.style.height=mt+"px",Ft.innerHTML=(Ne?'<span class="rank">'+Ne+"</span>":"")+"<span>"+Qe+"</span>"+(at?'<span class="hp">'+at+"</span>":"")+'<i class="pin"></i>'),Ft.style.transform="translate3d("+Ct+"px,"+Gt+"px,0)",Ft.lastChild.style.left=Math.round(Te-Ct-3)+"px",Ft.lastChild.style.height=hn+"px"}for(;t.children.length>L;)t.lastChild.remove()}let ft=!1,zt=!1;function Be(){m==="play"&&(zt=!zt,ue=0,T=null,n("topView").setAttribute("aria-pressed",String(zt)),n("topView").textContent=zt?I?"回舰":"回座船 B":I?"俯瞰":"俯瞰 B")}n("topView").onclick=Be;function $e(){m==="play"&&(ft=!ft,n("map").setAttribute("aria-pressed",String(ft)),n("mapKey").textContent=ft?"全湖":"近阵")}n("map").onclick=n("mapMode").onclick=$e,n("map").onkeydown=e=>{e.code==="Enter"&&(e.preventDefault(),$e())};const ot=n("skyPins"),Pt=ot.getContext("2d"),Dt=new Y.Vector3;function an(){if(ot.hidden===zt&&(ot.hidden=!zt),!zt)return;const e=innerWidth,t=innerHeight;(ot.width!==e||ot.height!==t)&&(ot.width=e,ot.height=t);const o=Pt;o.clearRect(0,0,e,t);for(const r of v){if(!W(r)||!r.o.visible)continue;Dt.set(r.x,r.o.userData.height+4,r.z).project($);const a=(Dt.x+1)*e/2,d=(1-Dt.y)*t/2;o.fillStyle=r===i?"#fffadc":r.s==="zhu"?"#ff6645":r.s==="chen"?"#4fdaff":"#ffc344",o.strokeStyle=r.rank?"#ffde8a":"#142c35",o.lineWidth=r.rank?1.4:.8,o.beginPath(),o.arc(a,d,r.rank?4:2.4,0,2*fe),o.fill(),o.stroke()}}function yn(){an();const e=n("map").getContext("2d"),t=ft?B:642,o=148/t,r=ft?0:i.x,a=ft?0:i.z,d=L=>160+(L.x-r)*o,s=L=>160+(L.z-a)*o;e.save(),e.fillStyle="#08212b",e.fillRect(0,0,320,320),e.beginPath(),e.arc(160,160,153,0,fe*2),e.clip(),e.fillStyle="#0d343e",e.beginPath(),e.arc(160-r*o,160-a*o,B*o,0,fe*2),e.fill(),e.lineWidth=2,e.strokeStyle="#e6cb91aa",e.stroke();for(let L=0;L<2*fe;L+=fe/12){const ee=Math.round(L*12/fe)%6?5:11;e.lineWidth=2,e.beginPath(),e.moveTo(160+E(L)*153,160+K(L)*153),e.lineTo(160+E(L)*(153-ee),160+K(L)*(153-ee)),e.stroke()}const g=d(i),F=s(i),O=-fe/2-i.a-ue;e.lineWidth=1,e.strokeStyle="#bdedee35";for(let L of[50,99,148])e.beginPath(),e.arc(160,160,L,0,fe*2),e.stroke();const Ie=e.createRadialGradient(g,F,3,g,F,98);Ie.addColorStop(0,"#f2c47f45"),Ie.addColorStop(1,"#f2c47f00"),e.fillStyle=Ie,e.beginPath(),e.moveTo(g,F),e.arc(g,F,98,O-.58,O+.58),e.closePath(),e.fill(),ie&&(e.save(),e.setLineDash([6,5]),e.lineWidth=2,e.strokeStyle="#ffdda4",e.fillStyle="#ffdc8615",e.beginPath(),e.arc(g,F,ie*o,0,fe*2),e.fill(),e.stroke(),e.restore()),e.save(),e.translate(160-r*o,160-a*o),e.scale(o,o),e.translate(-160,-160),Li(e),pi(e),e.restore();const He=L=>L.s==="fire"?"#ffce36":L.s==="chen"?"#66e2fc":"#ff7855";for(const L of v)if(W(L)&&L!==i&&!L.command&&(e.fillStyle=He(L),e.beginPath(),e.arc(d(L),s(L),L.s==="fire"?4.3:ft?2.2:3.6,0,fe*2),e.fill(),L.aidSlot&&(e.save(),e.strokeStyle="#a5ffaf",e.lineWidth=2,e.beginPath(),e.arc(d(L),s(L),6,0,2*fe),e.stroke(),e.setLineDash([3,3]),e.beginPath(),e.moveTo(g,F),e.lineTo(d(L),s(L)),e.stroke(),e.restore()),L.rank)){e.save(),e.translate(d(L),s(L)),e.rotate(fe*.25),e.strokeStyle="#ffe29b",e.lineWidth=ft?1.6:2;const ee=ft?3.1:4.6;e.strokeRect(-ee,-ee,2*ee,2*ee),e.restore()}for(const L of _t)e.save(),e.strokeStyle="#9cfdd5",e.lineWidth=2.5,e.setLineDash([4,5]),e.beginPath(),e.moveTo(d(L),s(L)),e.lineTo(d(L.target),s(L.target)),e.stroke(),e.fillStyle="#acffd6",e.fillRect(d(L)-4,s(L)-4,8,8),e.restore();for(const L of[le,w]){const ee=d(L)-160,te=s(L)-160,Te=ne(ee,te);e.save(),e.translate(160+ee*Z(1,139/q(1,Te)),160+te*Z(1,139/q(1,Te))),e.fillStyle=He(L),e.strokeStyle="#ffe3a6",e.lineWidth=2,Te>146?(e.rotate(X(te,ee)),e.beginPath(),e.moveTo(9,0),e.lineTo(-7,7),e.lineTo(-3,0),e.lineTo(-7,-7),e.closePath(),e.fill(),e.stroke()):(e.beginPath(),e.arc(0,0,ft?6:9,0,fe*2),e.stroke(),e.beginPath(),e.arc(0,0,ft?3.8:5.5,0,fe*2),e.fill()),e.restore()}i.rank&&!i.command&&(e.save(),e.translate(g,F),e.rotate(fe*.25),e.strokeStyle="#ffe29b",e.lineWidth=2,e.strokeRect(-7,-7,14,14),e.restore()),e.save(),e.translate(g,F),e.rotate(-i.a),e.strokeStyle="#4b392a",e.fillStyle="#fff9db",e.lineWidth=1.8,e.beginPath(),e.moveTo(0,-14),e.lineTo(7,8),e.lineTo(0,5),e.lineTo(-7,8),e.closePath(),e.fill(),e.stroke(),e.restore(),e.restore(),Xt(C(i))}n("zhu").onclick=()=>Pn("zhu"),n("chen").onclick=()=>Pn("chen"),n("pause").onclick=()=>me(),n("back").onclick=St,n("again").onclick=()=>f(z),n("resume").onclick=Fe,n("shoot").onclick=he,n("skill").onclick=U,n("power").oninput=()=>{n("ps").textContent=n("power").value+"×"},n("boost").oninput=()=>{n("bs").textContent=n("boost").value+"×"},onkeydown=e=>{if(!e.isComposing){if(["pick","dock"].includes(m)){!e.repeat&&e.code==="Escape"&&n("setupBack").click();return}if(m==="roster"){if(e.code==="KeyJ"&&!e.repeat&&!e.ctrlKey&&!e.metaKey&&!e.altKey)return vn();if(e.code==="KeyH"&&!e.repeat&&!e.ctrlKey&&!e.metaKey)return qn();["Escape","KeyG"].includes(e.code)&&!e.repeat&&zn();return}if(m==="play"&&!e.repeat&&!e.metaKey&&!e.ctrlKey){if(e.code==="KeyB")return Be();if(e.code==="KeyM")return $e();if(e.code==="KeyJ"&&!e.altKey)return vn();if(e.code==="KeyH")return qn();if(e.code==="KeyN")return tt();if(e.code==="KeyG")return lo();for(let t in xn)if(e.code==="Key"+xn[t][1])return Ro(t)}if(m==="letter"){e.code==="Escape"&&Jn();return}if(m==="play"&&!e.ctrlKey&&!e.metaKey&&e.code==="KeyL"&&!e.repeat){e.preventDefault(),Zn();return}e.code==="Escape"&&!e.repeat&&(m==="play"?me():Fe()),m==="play"&&(N[e.code]=!0,e.code==="KeyF"&&!e.repeat&&U(),e.code==="Space"&&(e.preventDefault(),he()))}},onkeyup=e=>N[e.code]=!1,onblur=()=>{N={},Yt(),T=null,m==="play"&&me()},document.addEventListener("visibilitychange",()=>{document.hidden&&m==="play"&&me()}),n("lake").onpointerdown=e=>{T=[e.clientX,e.clientY]};let tn=null;onpointermove=e=>{if(tn={x:e.clientX,y:e.clientY},T){if(m==="dock"){Wn+=(e.clientX-T[0])*.01,T=[e.clientX,e.clientY];return}ue-=(e.clientX-T[0])*.009,Pe=q(-6,Z(30,Pe+(e.clientY-T[1])*.12)),T=[e.clientX,e.clientY]}},onpointerup=()=>T=null,onwheel=e=>{m==="play"&&!zt&&(ae=Z(4.3,q(.62,ae*Math.exp(e.deltaY*.0012))))};let et=null,ct=[],Vt="",Jt=0,On=!1,nn="";const ri=()=>vt[0],Ii=()=>z==="zhu"?"陈友谅":"朱元璋",It=e=>Vt===e&&Jt>b;function si(){Kn=32+Math.random()*16,An=!1,Bn=0,Rn=fn="",n("letterBtn").removeAttribute("data-new"),et=null,ct=[],Vt="",Jt=0,On=!1,nn="",n("letters").hidden=n("mailTag").hidden=n("mailStatus").hidden=!0,n("bodyText").value="",n("letterLabel").textContent=I?"写信":"写信 L"}let Kn=0,An=!1,zo=1,fn="",Rn="",Bn=0;const Mo=()=>v.filter(e=>e.s===z&&e!==i&&e.name&&W(e)),cn=e=>Math.ceil(100*e.hp/e.maxHp)+"%",$t=()=>v.filter(e=>e.s===w.s&&W(e)),Xn=()=>v.find(e=>e.shipName===n("to13").value)||w,So=()=>$t().find(e=>e.shipName===n("target13").value)||xe(i,$t()),Tn=e=>qt.some(t=>t.a===e||t.b===e),ai=e=>W(e)?Tn(e)?"接舷中":e.retiring?"撤离中":e.aidSlot?"随船护卫":e.mission13?.label||"在阵":"阵亡";function Co(){const e=Xn(),t=e.s===z;n("letterTitle").textContent="致"+e.name,n("allies13").hidden=n("targetLine13").hidden=!t,n("enemyDraft13").hidden=t,n("friends13").setAttribute("aria-pressed",t),n("enemyTab13").setAttribute("aria-pressed",!t),n("condition13").textContent=(e.rank?e.rank+" · ":"")+Bt[e.kind].label+" · "+ai(e)+" · 船体 "+cn(e)+" · "+e.n+"/"+e.cap+" 人 · 相距 "+Math.round(_(i,e)),n("bodyText").placeholder=t?"写下军情或请求，例如“请来我船旁护航，一起合击敌帅”。":"写给敌方主帅，或选上方文稿再修改。",n("bodyText").oninput()}function Zn(e){if(!["play","letter"].includes(m))return;if(m==="play"&&An)return eo();if(et){u("金旗小舟正在传信，请稍候。");return}m="letter",N={},Yt(),T=null,n("letters").hidden=n("compose").hidden=!1,n("read").hidden=!0;const t=n("to13"),o=Mo(),r=n("target13");t.replaceChildren(),r.replaceChildren(),t.add(new Option("敌方 · "+w.name,w.shipName));for(const g of o)t.add(new Option("我方 · "+g.name+(g.rank?" 〔"+g.rank+"〕":"")+"　"+cn(g),g.shipName));n("friends13").disabled=!o.length;const a=v.find(g=>g.shipName===Rn&&W(g)),d=e?.shipName&&W(e)&&e!==i?e:n("bodyText").value&&a||w;t.value=d.shipName;const s=xe(i,$t());for(const g of[...new Set([P?w:s,w,...$t().filter(F=>F.name),...$t().sort((F,O)=>_(F,i)-_(O,i))])])r.add(new Option(Wt(g)+(g===s?" · 最近":"")+(g.command?" · 敌帅":"")+"　"+Bt[g.kind].label+" "+cn(g),g.shipName));n("signed").textContent=ri()+"　书",n("history").hidden=!ct.length,Co(),n("letters").querySelector("article").scrollTop=0}function Yn(){n("bodyText").value===fn&&(n("bodyText").value=""),Rn=n("to13").value,Co()}n("to13").onchange=Yn,n("friends13").onclick=()=>{if(Xn().s===z)return;const e=Mo().find(t=>!t.command)||le;n("to13").value=e.shipName,Yn()},n("enemyTab13").onclick=()=>{n("to13").value=w.shipName,Yn()};function Qn(e){const t=So(),o=Wt(t),r=$t().filter(d=>_(i,d)<=p).length,a={escort:"请开船到我这里，护住侧翼，随我迎敌！",joint:"请驾船过来，与我一同合击"+o+"，集中火力攻其座船！",supply:"我船尚缺 "+(i.cap-i.n)+" 人，请派兵补员。",guard:"请回援主帅，在帅船旁护卫，拦截来敌。",report:"军情急报！我船弓程内有敌船 "+r+" 艘，"+o+"船体尚余 "+cn(t)+"。请留意此船动向。",status:"你部战况如何？尚有多少兵力，附近可有敌船？",back:"请解除护航，撤回本阵休整。"};fn=n("bodyText").value=a[e],n("bodyText").oninput(),I?n("bodyText").scrollIntoView({block:"nearest"}):n("bodyText").focus()}document.querySelectorAll("[data-ally13]").forEach(e=>e.onclick=()=>Qn(e.dataset.ally13)),n("target13").onchange=()=>{fn===n("bodyText").value&&fn&&(fn.includes("合击")?Qn("joint"):fn.includes("军情急报")&&Qn("report"))};function Jn(){oo.cancel(),$n(),n("letters").hidden=!0,n("bodyText").blur(),N={},Yt(),m="play",nn&&me(nn)}function $n(){window.speechSynthesis?.speaking&&speechSynthesis.cancel()}function Ao(e){return e?e.command?"chief":["张定边","丁普郎","常遇春","傅友德"].includes(e.name)?"bold":["徐达","陈友仁","俞通海","廖永忠"].includes(e.name)?"steady":["brief","steady","bold"][e.seed%3]:"brief"}function eo(){if(!ct.length)return;oo.cancel(),Rt("bell"),An=!1,n("letterBtn").removeAttribute("data-new"),n("letterLabel").textContent=I?"写信":"写信 L",m="letter",N={},Yt(),T=null,n("letters").hidden=n("read").hidden=!1,n("compose").hidden=!0;const e=ct.at(-1),t=e.from;n("letterTitle").textContent=t+(e.initiated?"来信":"复书"),n("answer").hidden=!!nn,n("answer").textContent=e.unit&&W(e.unit)?"回信给"+t:"另写一封";let o=n("record");o.replaceChildren();for(let a of ct){let O=function(Ie,He,L){let ee=document.createElement(Ie);ee.className=He,ee.textContent=L,d.append(ee)};var r=O;const d=document.createElement("div");d.className="letterPair";const s=a.initiated?"chief":a.unit?a.ally?a.kind==="decline"?"urgent":Ao(a.unit):"rival":"courier",g={chief:a.initiated?"中军手谕":"中军批复",urgent:"阵前急报",courier:"信使短报",brief:"舟上短札",bold:"阵前快信",steady:"水师回书",rival:"敌阵来书"}[s];d.dataset.style=s;const F={chief:a.from+"　亲笔",urgent:a.from+"　急报",courier:"传信舟　报",brief:a.from,bold:a.from+"　阵前手书",steady:a.from+"　谨复",rival:a.from+"　答书"}[s];O("div","stamp13",g+" · "+a.from+"　"+Math.floor(a.time/60)+"分"+Math.floor(a.time%60)+"秒"),a.body&&O("blockquote","lineText","去信　"+a.body),O("div","response lineText",a.reply),O("div","sign",F),o.append(d)}n("actionText").textContent=e.effect,n("letters").querySelector("article").scrollTop=0,n("done").focus({preventScroll:!0}),o.scrollTop=o.scrollHeight}n("speak13").hidden=!("speechSynthesis"in window),n("speak13").onclick=()=>{if(speechSynthesis.speaking){$n();return}const e=new SpeechSynthesisUtterance(ct.at(-1).reply);e.lang="zh-CN",e.rate=.98,speechSynthesis.speak(e)};function to(e,t,o,r,a){e.aidSlot=0,e.aidArrived=!1,e.mission13={type:t,target:o,label:r,until:b+a,join:t==="joint"&&_(i,e)>46}}function ci(e){const t=e.to,o=e.body,r=o.replace(/\s/g,""),a=e.target,d=(Qe,Ne,dt="reply",at=null)=>({body:o,reply:Qe,effect:Ne,kind:dt,actor:at,ally:!0,unit:t,from:t.name});if(!W(t))return{...d("未能送达。"+t.name+"座船已沉，信使带原信折返。","未执行请求。","decline"),from:"信使",unit:null};const s=$t().filter(Qe=>_(t,Qe)<p).length,g=Ao(t),F=g==="bold",O=g==="brief",Ie=ct.filter(Qe=>Qe.unit===t&&!Qe.initiated).length,He=(...Qe)=>Qe[Ie%Qe.length],L=s?"弓程内有敌船"+s+"艘。":"弓程内暂不见敌船。",ee=O?"兵员"+t.n+"人，船体余"+cn(t)+"。"+L:F?"我手下还有"+t.n+"人，船体尚余"+cn(t)+"。"+L:"方才清点，"+(t.command?"帅船":"本船")+"尚有"+t.n+"人，船体余"+cn(t)+"。"+L,te={徐达:"已看过你的信。",张定边:"好，来得正巧！",常遇春:"弓手已齐！",俞通海:"炮手都在船头候着。",丁普郎:"算我一船！",陈友仁:"你我两船正可相应。",廖永忠:"我来替你照应侧舷。"}[t.name],Te=Qe=>d((F?"这回怕是赶不上了。":t.command?"来书已悉。":"")+Qe+" "+ee,"未能应请，原任务不变。","decline"),ve=/撤回|休整|退回|解除|撤退|归队|回阵|不用来|无需支援|不要来/.test(r),Me=/补员|补兵|人手|派.{0,3}(兵|人)|给.{0,3}(兵|人)|增兵|调兵|支援.{0,3}(人|兵)/.test(r)&&!/不要派兵|不用派兵/.test(r),De=/回援主帅|守卫中军|保护主帅|护卫主帅|护住主帅|护驾|保卫主帅|守住中军|救援主帅|保卫帅船/.test(r),Ee=/合击|夹击|齐射|干掉|消灭|攻打|围攻|协攻|进攻|击沉|拿下|打掉|打击|集火|杀掉|攻击|打他|打它|打敌|打对面|一起.{0,6}打|打(?:朱元璋|陈友谅)|歼灭|包抄|围剿/.test(r),rt=/来援|增援|救我|支援|帮我|助我|来救|护航|护卫|过来|来我|救援|跟随|掩护|会合|汇合|靠拢|助战|跟我|帮忙|靠近我/.test(r),Le=/军情|发现|敌情|敌船|小心|留意|提防|注意|情报|有敌|来袭|偷袭|埋伏|当心|危险/.test(r);if(!ve&&!Me&&!De&&!Ee&&!rt)return Le&&a&&W(a)&&!t.aidSlot&&!t.mission13&&!Tn(t)&&!t.retiring?(t.watch13={target:a,until:b+48},d(He(F?"看见了！":"军情已悉。","多谢示警。","又得你报，已嘱船头细看。")+ee+"我已让弓手盯住"+Wt(a)+"，一入射程便放箭。",t.name+"将在 48 秒内优先攻击"+Wt(a)+"。")):d((Le?"军情收到，我会提醒船头瞭望。":He(O?"":F?"问我这边么？":"来书已阅。","再报我船近况。","刚从船头回来。"))+ee+(Tn(t)?"我正与敌军接舷。":t.retiring?"正在撤往后阵。":t.aidSlot?"我正护卫你的座船。":t.mission13?"眼下正奉命"+t.mission13.label+"。":"我部仍在原阵迎敌。"),"军情按收信时的战况回报。");if(Tn(t))return Te("敌船已经接舷，一时脱不开身。");if(ve)return t.command?Te("中军不可擅离，我须在此督战。"):(to(t,"back",null,"回阵",50),t.watch13=null,d(He(F?"知道了！转舵回阵。":"得信，已令水手转舵，撤回原阵。","我船正往本阵撤，后会有期。"),t.name+"正在回阵。","reply",t));if(t.retiring||t.hp/t.maxHp<.34)return Te("船舷已破，须先自保，另请援船吧。");if(t.n<4||t.n/t.cap<.25)return Te("水手不足，勉强能守住本船。");if(Me){if(i.n>=i.cap)return Te("你船眼下已经满员，无须再派兵。");if(_t.some(dt=>dt.target===i))return Te("已有援舟前去，且等它靠船。");const Qe=Number(r.match(/(\d+)\s*(?:人|名|兵)/)?.[1])||4,Ne=Z(4,Qe,i.cap-i.n,t.n-3);return ao(t,i,Ne)?d(F?Ne+"名弟兄已经上了小舟！接住他们。":O?"拨兵"+Ne+"人，小舟已发。":"已拨"+Ne+"人乘小舟前往接应，请留心靠船。",t.name+"已派出 "+Ne+" 人。"):Te("暂时调不出人手。")}if(Ee&&(!a||!W(a)))return Te("所指的敌船已经沉没，毋须再追。");if(on==="回撤"||on==="鸣金停阵")return Te("全军已有军令，待重新进军再来会合。");let ke=t;if(t.command&&(ke=so().find(Qe=>Qe.name&&Qe.n>=4&&Qe.hp>Qe.maxHp*.5&&!Qe.mission13),!ke))return Te("我须坐镇中军，眼下无将可调。");const Ye=t.command?(z==="zhu"?"我留中军。已命":"中军由我照看，遣")+ke.name:He(te||(F?"好！":"")+"我","得信。我","船头已传下话去。我"),st=ke.name,Mt=t.command||Ye.endsWith("我")?Ye:Ye+"我";return De?(to(ke,"guard",le,"护卫中军",80),d(t.command?Ye+"回护帅船。":F?"谁敢犯中军！我这便回去迎敌。":"我即刻回护帅船，替中军挡住来敌。",st+"正在回援"+le.name+"。","reply",ke)):Ee?(to(ke,"joint",a,"合击"+Wt(a),q(90,_(ke,i)/10+_(i,a)/10+42)),d(Mt+(F?"来与你会合，一起拿下":O?"来会合，合击":"先向你靠拢，再合击")+Wt(a)+"。"+(_(ke,i)>190?"相距尚远，请先稳住阵脚。":"请留出侧舷，好让弓手齐射。"),st+"将靠拢你，随后追击并瞄准"+Wt(a)+"。","attack",ke)):!ke.aidSlot&&!vn(ke)?Te("护航位置已满或暂时无法离阵，可在军情中先撤回援船。"):(ke.mission13=null,d(Mt+(F?"带船赶来，你的侧翼交给我！":O?"已动身，来护侧翼。":"这就驾船赶来，护住你的侧翼。")+(_(ke,i)>180?"湖面辽阔，还需些时候。":"请看我船上的旗号。"),st+"正前来护航，在军情中可撤回。","reply",ke))}function li(e,t,o){const r=e.mission13;if(r.type==="back"){Ln(e,e.home,e.origin,13,t,o>0?0:fe)<16&&(e.mission13=null);return}const a=r.join?i:r.target;r.join&&_(e,i)<46&&(r.join=!1);const d=r.type==="guard"||r.join,s=a.x+(e.seed%2?1:-1)*(d?23:43),g=a.z+o*(d?-10:96);Ln(e,s,g,q(14,Bt[e.kind].speed*1.4),t,o>0?0:fe)}n("bodyText").oninput=()=>{let e=n("bodyText").value;n("send").disabled=!e.trim(),n("count").textContent=e.length+" / 160"},document.querySelectorAll("[data-draft]").forEach(e=>e.onclick=()=>{const t={parley:"两军将士皆有家人。可否暂且休战，各派小舟救起落水之人？",duel:z==="zhu"?"公有楼船，我有轻舟。既已相逢于湖上，何不堂堂正正，决一胜负？":"我军楼船横列，旌旗蔽日。你可敢来阵前，与我决一胜负？",yield:"两军相争，徒增伤亡。若肯放下兵器，归降我军，定当善待将士。"};fn=n("bodyText").value=t[e.dataset.draft],n("bodyText").oninput(),I?n("bodyText").scrollIntoView({block:"nearest"}):n("bodyText").focus()}),n("letterBtn").onclick=Zn,n("fold").onclick=n("done").onclick=Jn,n("history").onclick=eo,n("answer").onclick=()=>{$n(),Zn(ct.at(-1)?.unit)};function fi(e){let t=e.replace(/\s/g,""),o=z==="zhu",r=v.filter(s=>!W(s)&&s.s===(o?"chen":"zhu")).length;const a=(s,g,F="watch",O=8)=>({body:e,reply:s,effect:g,act:F,duration:O});if(/休战|停战|停火|罢战|救人|伤兵|落水|和谈|言和|议和|讲和|和平|和解|休兵|收兵|别打|不要打|停手|放下弓|暂缓|救治|救援|和好|结盟|盟友|合作|truce|peace/i.test(t)&&!/(不准|拒绝|不愿|不可|不肯|不想|不许|不要)(休战|停战|议和|停火)/.test(t))return On?a("已允过一次休兵。如今两军对垒，不可再缓。","对方拒绝再次休战，弓手继续戒备。"):(On=!0,a(o?"救人要紧。我已传令楼船暂且收弓。你也须信守约定，不得趁机发火舟。":"好。两军各救落水将士，暂收弓弩。待鼓声再起，各凭本领。","双方停射 10 秒，可趁机调整船位。已放出的火舟仍会前行。","peace",10));if(/归降|投降|降我|劝降|降了|降吧|弃械|退兵|投诚|放下兵器|认输|撤军|surrender/i.test(t))return r>=(o?2:4)?a("此番虽折了几艘战船，余部尚在。容我收拢队伍，再决胜负。","对方暂缓进攻，整队 6 秒。","rest",6):a(o?"我的楼船尚连成一片，阵脚未乱。你凭一纸书信，便要我降么？":"洪都守军尚能坚守，眼下我已亲率水军来援，岂有退兵之理？","劝降未成，敌军加强戒备，接下来 8 秒射击更频繁。","watch");if(/挑战|决战|决一|一战|战书|来战|出战|单挑|进攻|攻打|胆小|胆敢|可敢|敢不敢|打你|打败|打仗|迎战|开战|不服|来打|fight|battle/i.test(t))return a(o?"我已令前军弓手候在楼船之上。你若敢来，就请到阵前相见！":"既要一战，我便命轻舟向你座船靠拢。湖面虽阔，且看谁能占先！","对方应战，射程内的敌船将优先瞄准你的座船 10 秒。","duel",10);if(/火|风|烧|焚|烟/.test(t))return a(o?"风从东北来，我自然知道。楼船上的弓手已在等你的火舟了。":"湖上风急，楼船相连，转舵可还方便？我已命各队备战。","敌军警觉起来，接下来 8 秒射击更频繁。");if(/粮|吃|补给|军需/.test(t))return a(o?"我军粮草多寡，恕不奉告。若想封住去路，且看我水师答不答应。":"粮船自有将士照管。湖口的去路，恐怕才是你眼下最该担心的事。","对方不肯透露军情，下令弓手戒备 8 秒。");const d=Array.from(e).slice(0,14).join("").replace(/[，。！？,.!?]+$/,"");return a("来信所言“"+d+(e.length>14?"……":"")+"”，我已知晓。"+(o?"眼下两军相对，我须先与诸将商议。请使者带回此信。":"你若有意商谈，不妨明说是要休战，还是要在湖上一决高下。"),"对方已收信，命弓手加强戒备 8 秒。")}function no(e,t,o){e.phase=o?"back":"out",e.time=0,e.b=t,e.from={x:e.x,z:e.z},e.duration=q(3.7,Z(18,_(e,t)/44)),e.shift=(z==="zhu"?1:-1)*(t.s==="chen"?9:7)}function Bo(e){const t=bt(makeShip("mail"));return be.add(t),{o:t,x:e.x+(z==="zhu"?8:-10),z:e.z,a:e.a,hp:1,s:"mail"}}n("send").onclick=()=>{const e=n("bodyText").value.trim();if(!e||et||m!=="letter")return;const t=Xn();if(!t||!W(t))return;const o=$t().find(r=>e.includes(r.name||r.shipName))||(/敌帅|敌主将|对方主帅|敌军主帅|老朱/.test(e)?w:So());et={...Bo(i),body:e,to:t,target:o,ally:t.s===z},no(et,t,!1),n("bodyText").value="",Rn="",Jn(),n("letterLabel").textContent="传信中",u("信使已出发，前往"+t.name+"座船。",2)};function di(){const e=le,t=xe(e,$t()),o=xe(i,$t()),r=$t().filter(d=>_(d,e)<p).length;let a;i.n<=i.cap*.5||i.hp<i.maxHp*.46?a="你船只剩"+i.n+"人，船体尚余"+cn(i)+"。先撤出箭阵，派人找邻船补兵，切莫孤军深入！":r>=6||_(e,t)<70?a=Wt(t)+"正逼近中军，弓程内已有"+r+"艘敌船。速来护住帅船，也可写信请别将回援。":_(e,i)>310?a="你已离中军甚远。敌阵有变，切莫独追。若一时难以回转，速召两艘友船护航。":Bn%3===0?a="斥候报，"+Wt(o)+"离你最近，相距约"+Math.round(_(i,o))+"。先看清敌势，再邀友船合击。若有新军情，随时回书。":Bn%3===1?a="敌帅"+w.name+"的座船尚余"+cn(w)+"耐久。"+(z==="zhu"?"各船须留出水路，便于火舟趁风突进。":"留心上风处的火舟，待其靠近便放箭拦截。"):a="你部战况如何？我军尚有"+v.filter(d=>d.s===z&&W(d)).length+"艘战船。速将你所见敌情报来，有何难处也一并告我。",Bn++,et={...Bo(e),initiated:!0,response:{body:"",unit:e,from:e.name,ally:!0,initiated:!0,reply:(z==="zhu"?[i.name+"，听我一句。",i.name+"将军，","接信后切记。"]:[i.name+"听令。","中军传令。",i.name+"，此事交给你。"])[Bn%3]+a,effect:"主帅来信 · 你可以直接回信或返回战场。"}},no(et,i,!0),Kn=b+85+Math.random()*48}function ui(e){!et&&!An&&i!==le&&b>=Kn&&!It("peace")&&di();const t=et,o=n("mailTag");let r="",a=1;if(t){t.time+=e;let d=Z(1,t.time/t.duration);if(t.phase==="wait")r=t.to.name+"正在阅信",a=.43+.14*d,d>=1&&(t.response=t.ally?ci(t):{...fi(t.body),from:t.to.name,unit:t.to},no(t,i,!0));else{const s=t.phase==="back";let g=t.from.x+(t.b.x+t.shift-t.from.x)*d+E(fe*d)*(s?-4:4),F=t.from.z+(t.b.z-t.from.z)*d;if(t.a=X(t.x-g,t.z-F),t.x=g,t.z=F,r=(t.initiated?"主帅信使来报":s?"信使携回信返航":"送往"+t.to.name)+" · "+Math.ceil(t.duration-t.time)+" 秒",a=t.initiated?d:(s?.57:0)+.43*d,d>=1)if(!s)t.phase="wait",t.duration=1.9,t.time=0;else{const O=t.response;O.time=b,O.unit&&!W(O.unit)&&(O.effect="回信途中，"+O.from+"已阵亡。"+(O.actor&&O.actor!==O.unit?O.effect:"")),O.actor&&!W(O.actor)?O.effect=O.actor.name+"已阵亡，任务中断。":O.actor&&O.actor.mission13?.target&&!W(O.actor.mission13.target)&&(O.effect="目标已沉，友船恢复自行接战。"),ct.push(O),O.ally||(Vt=O.act,zo=O.duration,Jt=b+O.duration),be.remove(t.o),et=null,o.hidden=!0,n("mailStatus").hidden=!0,n("letterLabel").textContent=I?"写信":"写信 L",O.initiated?(An=!0,n("letterBtn").dataset.new="1",n("letterLabel").textContent=I?"来信":"主帅来信 L",u(O.from+"来信，按 L 查阅",5)):eo();return}}t.o.position.set(t.x,.1*E(j*2),t.z),t.o.rotation.y=t.a}else b<Jt&&(r={peace:"双方停射",watch:"敌军戒备",duel:"敌军瞄准座船",rest:"敌军整队"}[Vt]+" · "+Math.ceil(Jt-b)+" 秒",a=(Jt-b)/zo);n("mailStatus").hidden=!r,n("phase").textContent=r,n("meter").style.width=a*100+"%"}function pi(e){if(!et)return;let t=et;e.save(),e.lineWidth=3,e.setLineDash([5,5]),e.strokeStyle="#fdd277",e.beginPath(),e.moveTo(160+t.x,160+t.z),e.lineTo(160+t.b.x,160+t.b.z),e.stroke(),e.setLineDash([]),e.translate(160+t.x,160+t.z),e.fillStyle="#ffc94b",e.fillRect(-12,-8,24,16),e.strokeStyle="#60280d",e.beginPath(),e.moveTo(-11,-7),e.lineTo(0,1),e.lineTo(11,-7),e.stroke(),e.restore();const o=new Y.Vector3(t.x,6,t.z).project($),r=n("mailTag");r.hidden=o.z>1||o.z<0||se(o.y)>.92||se(o.x)>.92,r.style.left=(1+o.x)*50+"%",r.style.top=(1-o.y)*50+"%",r.textContent=t.phase==="out"?"送信":t.phase==="wait"?"递交军书":"回信"}const dn=makeBarrage(V),To=makeMelee(V),Fn=makeShore(V),oo=bindDictation();let qt=[],_t=[],wn=[],Ot={},on="",Kt="play",un=!1,Dn=new Set;const Do=window.audioBank13||{},Tt=Do.music13?new Audio:null;Tt?(Tt.loop=!0,Tt.volume=.15,Tt.preload="none",Tt.src=Do.music13):n("music13").parentElement.hidden=!0;let Hn=!1;function io(){Dn.forEach(e=>e.pause()),Dn.clear()}function hi(){io(),Hn=!1,Tt&&(Tt.pause(),Tt.currentTime=0)}function pn(){const e=document.hidden,t=!un&&!e,o=t&&m==="play"&&n("music13").checked;Tt&&o!==Hn&&(Hn=o,o?Tt.play().catch(()=>{}):Tt.pause()),(!t||m==="paused"||m==="roster")&&io()}n("music13").onchange=pn,document.addEventListener("visibilitychange",pn);function Rt(e,t=.5){if(un||document.hidden||!Nn[e])return;let o=new Audio(Nn[e]);o.volume=t,Dn.add(o),o.onended=()=>Dn.delete(o),o.play().catch(()=>Dn.delete(o))}n("mute").onclick=()=>{un=!un,n("mute").textContent=un?"静音":"音效",n("mute").setAttribute("aria-pressed",String(un)),pn(),un||Rt("bell")};function mi(){uo=0,n("report12").hidden=!0,fo=-1,qt=[],_t=[],wn=[],Ot={},on="",dn.clear(),To.update(0,0,[],[]),Fn.show(!1,"zhu"),n("roster").hidden=!0,oo.cancel()}function Vn(e,t,o){!W(e)||m==="end"||(e.n=q(0,t),setCrew(e.o,Z(e.cap,e.n)),!e.n&&W(e)&&l(e,1e7,o))}function ro(){return i&&W(i)&&(m==="play"||m==="roster"&&(Kt==="play"||Kt==="paused"))}function In(){return v.filter(e=>e.aidSlot&&e.s===z&&W(e)).sort((e,t)=>e.aidSlot-t.aidSlot)}function so(){return v.filter(e=>e!==i&&e.s===z&&W(e)&&e.n>0&&!e.command&&!e.aidSlot&&!e.retiring&&!e.reserve&&!e.relief&&!qt.some(t=>t.a===e||t.b===e)).sort((e,t)=>_(i,e)-_(i,t))}function xi(e,t){if(!(!e.aidSlot||!W(e))&&(e.aidArrived=!!t,t&&!e.aidNotified)){e.aidNotified=!0;const o=In().filter(r=>r.aidArrived).map(r=>r.name||r.shipName);u(o.join("、")+"已到达，随船护卫",2.6)}}function Lo(){m==="roster"&&zn(),m==="paused"&&Fe(),Rt("bell",.4)}function vn(e=null){if(!ro())return!1;const t=In(),o=[1,2].filter(s=>!t.some(g=>g.aidSlot===s)),r=so(),a=e===null?r.slice(0,o.length):o.length&&r.includes(e)?[e]:[];if(!a.length)return m==="play"&&u(o.length?e?"这艘船无法来援":"暂无可来援的友船":"已有两艘援船，按 G 可撤回"),!1;const d=s=>(s.x-i.x)*K(i.a)-(s.z-i.z)*E(i.a);return a.length===2&&a.sort((s,g)=>d(s)-d(g)),a.length===1&&o.length===2&&d(a[0])>0&&o.reverse(),a.forEach((s,g)=>{s.mission13=null,s.watch13=null,s.aidSlot=o[g],s.aidArrived=!1,s.aidNotified=!1}),Lo(),u(a.map(s=>s.name||s.shipName).join("、")+"正在赶来支援",3),!0}function gi(){if(!ro())return!1;const e=In();if(!e.length)return!1;for(const t of e)t.aidSlot=0,t.aidArrived=!1,t.aidNotified=!1;return Lo(),u("援船已解除护卫，恢复原有军令",2.5),!0}function bi(){const e=n("aidBar12");if(e.hidden=!ro(),e.hidden)return;const t=In(),o=so(),r=n("shipAid12"),a=n("aidText12"),d=t.length>=2||!o.length;if(r.replaceChildren(),d)r.add(new Option(t.length===2?"两艘援船已齐":"暂无可用友船",""));else for(const s of o)r.add(new Option((s.name?s.name+" · ":"")+s.shipName+" "+Bt[s.kind].label+" · 距 "+Math.round(_(i,s)),s.shipName));n("nearAid12").disabled=n("oneAid12").disabled=r.disabled=d,n("nearAid12").textContent=(d?"就近呼援":"召 "+Z(2-t.length,o.length)+" 艘援船")+(I?"":" J"),n("recallAid12").disabled=!t.length,a.replaceChildren(),t.length||(a.textContent="整船来援 · 最多两艘");for(const[s,g]of t.entries()){s&&a.append("　");const F=document.createElement("b");F.textContent=g.name||g.shipName,a.append(F,g.aidArrived?" 已到达":" 正在赶来")}}n("nearAid12").onclick=()=>vn(),n("oneAid12").onclick=()=>{const e=v.find(t=>t.s===z&&t.shipName===n("shipAid12").value);e&&vn(e)},n("recallAid12").onclick=()=>gi();function Po(){const e=_t.find(o=>o.target===i);if(e)return{reason:(e.from===i?"援兵返航":(e.from.name||e.from.shipName)+"派兵")+" · "+e.n+" 人在途"};if(i.n>=i.cap)return{reason:"座船已满员"};const t=xe(i,v.filter(o=>o!==i&&o.s===z&&W(o)&&o.n>3&&!qt.some(r=>r.a===o||r.b===o)&&!_t.some(r=>r.target===o)));return t?{from:t,n:Z(4,i.cap-i.n,t.n-3)}:{reason:"暂时没有可调兵的友船"}}function ao(e,t,o){if(!o||o<1||o>4||e.n-o<3||t.n+o>t.cap||!W(e)||!W(t)||e.s!==z||t.s!==z)return!1;const r=bt(makeShip("reinforce")),a=X(e.x-t.x,e.z-t.z),d=e.x-3*E(a),s=e.z-3*K(a);return be.add(r),r.position.set(d,0,s),r.rotation.y=a,Vn(e,e.n-o),_t.push({o:r,n:o,x:d,z:s,a,from:e,target:t,side:z,s:"mail",hp:1}),m==="roster"&&zn(),m==="paused"&&Fe(),Rt("bell"),!0}function qn(){if(m!=="play"&&!(m==="roster"&&Kt!=="end"))return;const{from:e,n:t,reason:o}=Po();if(o){m==="play"&&u(o);return}ao(e,i,t)&&u((e.name||e.shipName)+"已派 "+t+" 人来援，援舟正在赶来",3)}n("requestAid").onclick=qn;function yi(e,t=4){if(e===i||_t.some(r=>r.target===e)||m==="end"||m==="roster"&&Kt==="end")return;const o=Z(t,4,i.n-3,e.cap-e.n);ao(i,e,o)&&u("已派"+o+"人增援"+e.name)}function wi(e,t){if(m==="end")return!0;if(!W(e.target)||e.target.n>=e.target.cap){const d=v.filter(g=>g.s===z&&W(g)&&g.n<g.cap&&!_t.some(F=>F!==e&&F.target===g)),s=d.includes(e.from)?e.from:xe(e,d);if(!s)return!0;e.target=s,u("援舟改往"+(s===i?"你的座船":s.name||s.shipName))}const o=e.target;e.a=X(e.x-o.x,e.z-o.z);const r=o===i?q(19,Gn()*i.pace*Number(n("boost").value)+6):19;if(Ve(e,Z(_(e,o),t*r)),e.o.position.set(e.x,0,e.z),e.o.rotation.y=e.a,_(e,o)>6)return!0;const a=Z(e.n,o.cap-o.n);return Vn(o,o.n+a),e.n-=a,Rt("bell"),u(a+" 名援兵已登上"+(o===i?"你的座船":(o.name||o.shipName)+"的船"),2.5),e.n?!0:(be.remove(e.o),!1)}const jo={zhu:["朱元璋","徐达","常遇春","俞通海","廖永忠"],chen:["陈友谅","张定边","陈友贵","陈友仁"]},vi=["擂鼓进攻","两翼包抄","鸣金停阵","回撤"];function kn(e,t){const o=jo[e]?.indexOf(t)??-1;return o===0?"主帅":o>0?"高级":""}function co(){return!!(i&&W(i)&&i.s===z&&kn(z,i.name)&&(m==="play"||m==="roster"&&(Kt==="play"||Kt==="paused")))}function ki(){const e=co(),t=n("orderHint9");t.hidden=e||Kt==="end",t.textContent="全军号令仅限主帅和高级将领。你仍可请求援船、调派兵力。";const o="本阵可发全军号令的将领有"+jo[z].join("、")+"。";t.title=o;for(const r of n("orders3").querySelectorAll("[data-order]"))r.disabled=!e,r.title=e?"向全军下令"+r.textContent:o,e?r.removeAttribute("aria-describedby"):r.setAttribute("aria-describedby","orderHint9")}function lo(){if(m==="roster")return zn();if(!["play","end","paused"].includes(m))return;Kt=m,m="roster",N={},Yt(),T=null,n("roster").hidden=!1,I&&(n("roster").querySelector("article").scrollTop=0),paintRoster({units:v,me:i,transfers:_t,rank9:kn,send:yi,order:Eo,ended:Kt==="end"}),n("orders3").hidden=Kt==="end",ki(),bi();const{from:e,n:t,reason:o}=Po(),r=n("requestAid");r.disabled=!!o||Kt==="end",r.title=o||"请求"+(e.name||e.shipName)+"派来 "+t+" 人",n("comm").textContent="座船 "+i.n+" / "+i.cap+" 人 · "+(on==="回撤"?"鸣金收兵":on||"自行接战")+(Kt==="end"?"":" · "+r.title+" · 至少留守 3 人")}function zn(){m=Kt,n("roster").hidden=!0}function Eo(e){if(!co()||!vi.includes(e))return!1;on=e,m==="roster"&&zn(),m==="paused"&&Fe(),Rt(e==="鸣金停阵"||e==="回撤"?"bell":"drum"),dn.signal(i),u((e==="回撤"?"鸣金收兵":e)+"！各船听令");for(let t of v)t.s===z&&(t.hold={x:t.x,z:t.z})}n("info").onclick=lo,n("exitRoster").onclick=zn,n("after").onclick=lo,document.querySelectorAll("[data-order]").forEach(e=>e.onclick=()=>{!e.disabled&&co()&&Eo(e.dataset.order)});let fo=-1;const Zt=(e,t,o)=>Z(o,q(t,e));function zi(e,t,o){const r=e.find(L=>L.command),a=ne(i.x,i.z);if(a<345||o==="回撤"||o==="鸣金停阵")return new Map;const d=r.s===z;if(d&&e.some(L=>L.aidSlot))return new Map;const s=i.x>=0?1:-1,g=e.filter(L=>L!==i&&!L.command&&!L.aidSlot&&!L.reserve&&!L.relief&&!L.retiring&&L.kind!=="tower"&&L.name!=="张定边"&&L.name!=="丁普郎"),F=L=>L.home*s-(L.kind==="swift"?0:33);g.sort((L,ee)=>F(ee)-F(L));const O=new Map,Ie=i.x/a,He=i.z/a;for(const[L,ee]of g.slice(0,d?2:3).entries()){const te=d?46:100,Te=d?L?33:-33:(L-1)*45,ve={x:i.x-Ie*te+He*Te,z:i.z-He*te-Ie*Te};O.set(ee,ve)}return O}let uo=0;const Wt=e=>e.name||e.shipName||"火舟";function Mi(e,t){if(t.s==="fire"||!e)return;t.killer=e,t.s!==e.s&&(e.kills=(e.kills||0)+1);const o=n("report12");o.textContent=Wt(e)+(e.s===t.s?" 误沉 ":" 击沉 ")+Wt(t)+(t.name?"座船":""),o.dataset.team=e.s,o.hidden=!1,o.until=b+4.5}function Si(e){if(!(b<uo||It("peace"))){uo=b+.55;for(const t of["zhu","chen"]){if(t===z?on==="回撤"||on==="鸣金停阵":It("rest"))continue;const o=v.filter(r=>r.s===t&&W(r)&&r.reserve&&!e.has(r));for(const r of v){if(!o.length)break;if(r.s!==t||r===i||r.command||r.reserve||r.replacedBy||r.aidSlot||e.has(r)||r.hp>r.maxHp*.3)continue;const a=xe(r,o);o.splice(o.indexOf(a),1),a.reserve=!1,a.relieves=r,a.relief={x:r.x,z:r.z},a.home=r.home,a.row=r.row,a.origin=r.origin,r.replacedBy=a,r.retiring=W(r)}}}}function Ln(e,t,o,r,a,d){const s=ne(t,o)/(B-4);s>1&&(t/=s,o/=s);const g=ne(t-e.x,o-e.z),F=g>3?X(e.x-t,e.z-o):d;return e.a+=Zt(X(E(F-e.a),K(F-e.a)),-a*2.2,a*2.2),g>1.4&&Ve(e,Z(g,a*r)*q(0,K(F-e.a))),g}function Ci(e,t){const o=e.aidSlot===1?-23:23,r=i.x+K(i.a)*o-8*E(i.a),a=i.z-E(i.a)*o-8*K(i.a),d=q(16,Bt[e.kind].speed*1.5,se(i.pace)*Gn()*Number(n("boost").value)+5),s=(e.x-i.x)*K(i.a)-(e.z-i.z)*E(i.a),g=-(e.x-i.x)*E(i.a)-(e.z-i.z)*K(i.a);if(s*o<0&&se(g)<24&&se(s)<50){const F=g>0?1:-1;Ln(e,i.x-F*30*E(i.a),i.z-F*30*K(i.a),d,t,i.a)}else Ln(e,r,a,d,t,i.a);xi(e,_(e,i)<40&&s*o>0)}function Ai(e,t,o){const r=new Map;if(b<14||t==="回撤"||t==="鸣金停阵")return r;let a=0;for(const d of e)if(!(d===i||d.command||d.retiring||d.reserve||d.aidSlot||d.mission13||d.relief||d.n<3||d.name==="丁普郎"||d.name==="张定边")&&!(!d.name&&b<52)){if(a>=Z(t==="擂鼓进攻"?14:e[0].s==="zhu"?11:8,1+Math.floor((b-14)/4)))break;r.set(d,a++)}return r}n("call12").onclick=()=>vn();function Bi(){const e=[],t=[],o=[],r=[],a=new Set;for(const s of qt)a.add(s.a),a.add(s.b);for(const s of v)if(W(s)){if(s.s==="fire"){t.push(s);continue}e.push(s),(s.s==="zhu"?o:r).push(s)}Si(a);function d(s,g,F){const O=s.find(De=>De.command),Ie=g.find(De=>De.command),He=g.filter(De=>se(De.x)<100*c).map(De=>De.z*F).sort((De,Ee)=>Ee-De),L=He[Math.floor(He.length*.16)]??Ie.z*F,ee=z===O.s?on:"",te=Zt(L+(ee==="擂鼓进攻"?55:59)*c,-110,46*c)*F,ve=s.filter(De=>De.row<2&&!De.command&&De!==i&&se(De.home)<91*c&&De.name!=="张定边"&&De.name!=="丁普郎").map(De=>De.z-F*28.5*c*De.row).sort((De,Ee)=>De-Ee),Me=ve.length?ve[ve.length>>1]:te;return{dir:F,targets:g,boss:Ie,order:ee,center:te,centerZ:Me,wave:Ai(s,ee,a),patrol:zi(s,F,ee),locked:a,fire:F<0?t:[]}}return{hulls:e,zhu:d(o,r,1),chen:d(r,o,-1)}}function mn(e,t,o,r,a,d){let s=t-e.x,g=o-e.z,F=ne(s,g);const O=Z(1,a*r*1.3/q(.001,F));e.x+=s*O,e.z+=g*O;const Ie=X(-s*d,q(6,se(g))),He=(d<0?fe:0)+Zt(Ie,-.85,.85);e.a+=Zt(X(E(He-e.a),K(He-e.a)),-a*.84,a*.84)}function Ti(e,t,o){const{dir:r,order:a,targets:d,boss:s,center:g,fire:F,locked:O}=t;if(O.has(e))return;const Ie=It("peace"),He=e.s!==z&&It("rest"),L=xe(e,d);if(!L)return;const ee=e.name==="张定边"||e.name==="丁普郎",te=e.mission13;te&&(b>=te.until||e.retiring||te.target&&!W(te.target))&&(te.target&&!W(te.target)&&u(e.name+"报，合击目标已沉！",2),e.mission13=null);const Te=e.mission13,ve=Te?.type==="joint"?Te.target:Te?.type==="guard"?xe(le,d):e.watch13?.until>b?e.watch13.target:null,Me=t.wave.get(e),De=Me!==void 0,Ee=ee&&!e.aidSlot&&!e.retiring&&!e.raided&&b>8&&(!a||a==="擂鼓进攻"),rt=se(e.home)>=112*c&&!e.command;if(e.aidSlot)Ci(e,o);else if(!Ie&&!He&&a!=="鸣金停阵"){const Qe=e.row>=2?Bt[e.kind].speed*.86:e.kind==="tower"?2.6:e.kind==="swift"?4.5:3.4;if(a==="回撤")mn(e,e.home,e.origin,Qe,o,r);else if(Te)li(e,o,r);else if(e.retiring)mn(e,e.home,r*378,8,o,r);else if(e.relief)Ln(e,e.relief.x,e.relief.z,15,o,r>0?0:fe)<21&&(e.relief=null);else if(e.reserve)mn(e,e.home*.76,r*(155+(e.row-3)*39),Qe,o,r);else if(t.patrol.has(e)){const Ne=t.patrol.get(e),dt=Ne.x-e.x,at=Ne.z-e.z,wt=X(-dt,-at),xt=ne(dt,at);xt>3&&(e.a+=Zt(X(E(wt-e.a),K(wt-e.a)),-o*1.45,o*1.45),Ve(e,Z(xt,o*(e.kind==="swift"?17:14.6)*q(.05,K(wt-e.a)))))}else if(De){const Ne=(Me%2?1:-1)*(.18+Math.floor(Me/2)*.32),dt=92+Me%3*27;mn(e,s.x+E(Ne)*dt,s.z+r*K(Ne)*dt,6.3,o,r)}else if(e.row>=2){const Ne=Math.sign(e.home),dt=e.row-2;let at=e.home,wt=r*(170-11*dt);if(dt&&(at+=Ne*(dt%2?13:-4),se(e.home)>180&&(at+=Ne*(a==="两翼包抄"?104:38),wt-=r*(a==="两翼包抄"?85:28))),a==="擂鼓进攻"&&(wt-=r*(e.command?18:54)),_(e,L)>y-8&&se(e.z)<182){const xt=_(e,L);at=L.x+(e.x-L.x)*192/xt,wt=L.z+(e.z-L.z)*192/xt}mn(e,at,wt,Qe,o,r)}else if(Ee){if(_(e,s)>23)mn(e,s.x,s.z,5.4,o,r);else if(!O.has(s)&&e.n>=3){e.raided=!0,po(e,s),O.add(e),O.add(s),e.attacks++;return}}else{const Ne=E(b*.35+e.seed*2.4);let dt=e.home,at=e.command?t.centerZ:g+r*(28.5*c*e.row);if(!e.command)if(at+=r*(e.row===0?2.1:3.3)*Ne,dt+=2.1*E(.24*b+e.seed),rt){const xt=Math.sign(e.home),mt=se(e.home)>140*c,Ct=a==="两翼包抄",Xe=xt===r;dt=e.home+xt*(mt?19:12)*c,at-=r*Z(Ct?159:Xe?70:37,q(0,b-4)*3.15)*(mt?1:.55)*(e.row===1&&!Ct?.23:1)}else a==="擂鼓进攻"&&(at-=r*(13+e.row*4));const wt=_(e,L);wt>y-9&&(!e.command||wt>y)&&(dt=L.x+(e.x-L.x)*153/wt,at=L.z+(e.z-L.z)*153/wt),mn(e,dt,at,Qe*(a==="擂鼓进攻"?1.38:1),o,r)}}if(Ie||He)return;if(!Te&&!e.reserve&&!e.retiring&&!e.aidSlot&&!e.command&&a!=="回撤"&&a!=="鸣金停阵"&&b>18&&b>(e.boardAfter||0)&&qt.length<7&&e.n>=5&&W(L)&&!O.has(L)&&_(e,L)<25&&(L.n<=e.n*1.3||L.hp<L.maxHp*.28)){po(e,L),O.add(e),O.add(L),e.boardAfter=b+25,e.attacks++;return}if(e.timer-=o*(e.s!==z&&It("watch")?1.45:1)*(e.s==="zhu"?1.23:1),e.timer>0)return;let Le=xe(e,F);if(!Le||_(e,Le)>67)if(Le=null,e.s!==z&&It("duel")&&_(e,i)<147)Le=i;else if(ve&&W(ve)&&_(e,ve)<y)Le=ve;else if(!Te&&(Ee||De||e.aidSlot&&P)&&_(e,s)<y)Le=s;else{let Qe=1/0;for(const Ne of d){if(!W(Ne))continue;const dt=_(e,Ne);if(dt>y)continue;const at=(e.aidSlot?.48*dt+.52*_(i,Ne):dt)+Math.random()*36+(Ne.incoming||0)*16-(Ne.command&&Ne.hp/Ne.maxHp<.14?75:Ne.name?9:0)-12*(1-Ne.hp/Ne.maxHp);at<Qe&&(Qe=at,Le=Ne)}}if(!Le)return;Le.incoming=(Le.incoming||0)+1;const ke=_(e,Le),Ye=Le.s==="fire",st=!Ye&&(ke>p||e.name==="俞通海"||e.row>=1&&(e.attacks+e.seed)%3===0),Mt=!Ye&&!st&&ke<=D&&(e.seed+e.attacks)%3===0;st||Mt?Fo(st?"gun":"stone",e,Le):R(e,Le,Ye?4:12),e.attacks++,e.timer=st?7+Math.random()*2:3.1+Math.random()*2.5}function Di(e){for(const o of e)o.incoming=0,o.fz=K(o.a),o.fx=E(o.a),o.halfL=o.o.userData.length*.47,o.halfW=o.o.userData.width*.5;for(let o=0;o<e.length;o++)for(let r=o+1;r<e.length;r++){let ee=function(Ee,rt,Le){const ke=Ee*s+rt*g,Ye=Le+.4-se(ke);return Ye<=0?!1:(Ye<L&&(L=Ye,Ie=ke<0?-Ee:Ee,He=ke<0?-rt:rt),!0)};var t=ee;const a=e[o],d=e[r];if(!W(a)||!W(d))continue;const s=a.x-d.x,g=a.z-d.z;if(se(s)>34||se(g)>34||s*s+g*g>1156)continue;const F=se(a.fx*d.fx+a.fz*d.fz),O=se(a.fx*d.fz-a.fz*d.fx);let Ie,He,L=1/0;if(!ee(a.fz,-a.fx,a.halfW+d.halfW*F+d.halfL*O)||!ee(a.fx,a.fz,a.halfL+d.halfL*F+d.halfW*O)||!ee(d.fz,-d.fx,d.halfW+a.halfW*F+a.halfL*O)||!ee(d.fx,d.fz,d.halfL+a.halfL*F+a.halfW*O))continue;const te=a===i?d:d===i?a:null;if(te&&te.s!==z&&i.pace>.65&&!It("peace")&&!(Ot.ram>b)&&(Ot.ram=b+3,l(te,39,i),l(i,Lt==="assault"?6:12,te),i.pace=0,dn.hit("ram",te),Rt("ram"),u("撞击！两船均有损伤"),m!=="play"))return;const Te=Ee=>Ee===i?0:Ee.command?.14:Ee.aidSlot||Ee.mission13?.join?.19:Ee.s===z&&on==="鸣金停阵"?.1:1,ve=Te(a),Me=Te(d),De=L/(ve+Me);a.x+=Ie*De*ve,a.z+=He*De*ve,d.x-=Ie*De*Me,d.z-=He*De*Me}}function No(e,t){(!e.firing||e.firing[0].time!==b)&&(e.firing=[]),e.firing.push({x:e.x,z:e.z,tx:t.x,tz:t.z,time:b})}function Li(e){e.save();for(const t of v)if(t.firing)for(const o of t.firing){const r=(b-o.time)/.83;if(r<0||r>1)continue;const a=o.tx-o.x,d=o.tz-o.z,s=160+o.x+r*a,g=160+o.z+r*d,F=Z(.33,r);e.strokeStyle=t.s==="zhu"?"#ff9772":"#75eaff",e.globalAlpha=.66,e.lineWidth=2.4,e.beginPath(),e.moveTo(s-a*F,g-d*F),e.lineTo(s,g),e.stroke(),e.globalAlpha=.9,e.fillStyle="#fff6cb",e.beginPath(),e.arc(s,g,2.4,0,fe*2),e.fill()}e.restore()}function po(e,t){!W(e)||!W(t)||e.n<3||qt.some(o=>[o.a,o.b].includes(e)||[o.a,o.b].includes(t))||(qt.push({a:e,b:t,age:0}),e.pace=t.pace=0,dn.hit("board",t),(e===i||t===i||_(i,t)<70)&&Rt("board"),(e===i||t===i||t.command)&&u((e.name||"水军")+"接舷！双方短兵交战",3))}const xn={fan:["箭雨","V",p,7],stone:["投石","Q",D,4],gun:["火炮","E",y,8],board:["登船","R",30,9],shore:["襄阳砲","T",400,15]};for(const[e,t]of Object.entries(G)){const o=n(e);o.title=(e==="fan"?"向目标及附近两艘敌船齐射 · ":"")+"射程 "+t,o.onpointerenter=()=>ie=t,o.onpointerleave=()=>ie=0}function Ro(e){if(m!=="play"||Ot[e]>0||It("peace")||nn||e==="shore"&&!n("siege").checked)return;let t=xn[e],o=P&&_(i,w)<=t[2]?w:xe(i,x(i).filter(r=>r.s!=="fire"));if(!o||_(i,o)>t[2])return u("再靠近些，"+t[0]+"距离须在 "+t[2]+" 以内");if(e==="fan"){const r=x(i).filter(d=>d!==o&&d.s!=="fire"&&_(i,d)<=p&&_(o,d)<=79);r.sort((d,s)=>_(d,o)-_(s,o));const a=[o,...r.slice(0,2)];u("箭雨齐发　瞄准 "+a.length+" 艘敌船",1.8);for(const d of a){if(m!=="play")return;d===o?R(i,d,23):R(i,d,19,!0)}}else if(e==="board"){if(i.n<3||qt.some(r=>[r.a,r.b].includes(i)||[r.a,r.b].includes(o)))return u("接舷需至少三人，交战中的船不能再次接舷");po(i,o)}else Fo(e,i,o);Ot[e]=t[3]*(e==="gun"&&vt[2]==="art"?.92:1)}function Fo(e,t,o){let r=e==="shore"?2.3:e==="gun"?.95:1.15;const a=k(t,o,e,r,t===i?e==="gun"?52:e==="stone"?20:78:e==="gun"?24:19);e==="shore"?Fn.fire(o):(No(t,o),dn.launch(e,t,o,r,a)),wn.push(a),e!=="stone"&&(t===i||_(i,t)<68&&b-fo>.5)&&(Rt(e==="gun"?"gun":"ram",t===i?.68:.11),fo=b)}for(let e in xn)n(e).onclick=()=>Ro(e);function Ho(){Fn.show(n("siege").checked,z),n("shore").hidden=!n("siege").checked}n("siege").onchange=Ho;function Vo(e,t,o){e.command&&(e.meleeHits=(e.meleeHits||0)+t,t=Math.floor(e.meleeHits/5),e.meleeHits%=5),t>0&&Vn(e,e.n-t,o)}function Pi(e){for(let t in xn){Ot[t]=q(0,(Ot[t]||0)-e);const[o,r]=xn[t];I?(n(t).textContent!==o&&(n(t).textContent=o),Zo(n(t),Ot[t])):(n(t).textContent=r+" "+o+(Ot[t]?" "+Math.ceil(Ot[t]):""),n(t).style.opacity=Ot[t]?.55:1)}if(ge(e),m!=="end"){for(let t of qt){const{a:o,b:r}=t;if(m==="end")return;if(!W(o)||!W(r)||It("peace")){t.age=9;continue}let a=t.age;if(t.age+=e,Math.floor(a)<Math.floor(t.age)){_(i,r)<80&&Rt("board",.26),dn.hit("board",r);let d=o.n,s=r.n;Vo(o,s>d*2?2:1,r),Vo(r,d>=s*.45?2:1,o),l(o,4,r),l(r,o===i&&vt[2]==="rush"?15.4:14,o),[o,r].includes(i)&&u("接舷中　我方 "+i.n+" 人　敌方 "+(o===i?r:o).n+" 人",1.1)}}qt=qt.filter(t=>W(t.a)&&W(t.b)&&t.age<5),_t=_t.filter(t=>wi(t,e))}}const{persons:en,ships4:Bt,sources:Io,perks:qo}=window.harbour18.info;let vt=en.zhu[0],Lt="light",Et=null,Wn=0,Wo=0;function Pn(e,t=!1){m="pick",z=e,N={},Yt(),T=null,n("pick4").hidden=n("officers").hidden=!1,n("menu").hidden=n("hud").hidden=n("panel").hidden=n("dock").hidden=!0,n("pick4").classList.toggle("chenside",e==="chen"),n("armyName").textContent=e==="chen"?"陈友谅 · 汉军":"朱元璋 · 朱军",n("setupBack").textContent="‹　重选阵营",n("stepName").className="active4",n("stepBoat").className="",Et&&(be.remove(Et),Et=null),t||(n("leadersOnly").setAttribute("aria-pressed","false"),vt=en[e][0],Lt=e==="chen"?"tower":"light",n("findName").value=""),v.length===0&&(Ge("zhu",-23,11,-1.3,!0),Ge("chen",24,1,1.3,!0)),ho(),mo()}n("leadersOnly").onclick=()=>{const e=n("leadersOnly"),t=e.getAttribute("aria-pressed")!=="true";e.setAttribute("aria-pressed",String(t)),n("findName").value="",ho()};function ho(){const e=n("findName").value.trim(),t=n("leadersOnly").getAttribute("aria-pressed")==="true";n("names").replaceChildren();let o=en[z].filter(r=>r.slice(0,2).join(" ").includes(e)||({冯胜:"冯国胜",丁国珍:"丁玉",张兴祖:"汪兴祖",刘基:"刘伯温"}[r[0]]||"").includes(e));t&&(o=o.filter(r=>kn(z,r[0])));for(const r of o){const a=document.createElement("button");a.innerHTML="<b>"+r[0]+"</b><small>"+r[1]+"</small>",a.dataset.name=r[0];const d=kn(z,r[0]);if(d){const s=document.createElement("i");s.className="seal9"+(d==="主帅"?" chief9":""),s.textContent=d,a.dataset.rank9=d,a.title="本局可发全军号令",a.querySelector("b").append(s)}a.onclick=()=>{vt=r,Lt=Go(r[0],z==="chen"?"tower":"light"),mo()},n("names").append(a)}n("found").textContent=t?"可发全军号令　"+o.length+" 人 · 含主帅":e?"找到 "+o.length+" 人 · 本阵共 "+en[z].length+" 人":"本阵 "+en[z].length+" 人　·　点选查看事迹",o.length&&!o.includes(vt)&&(vt=o[0]),n("toBoats").disabled=!o.length,n("toBoats").style.opacity=o.length?1:.4,mo(),n("names").scrollTop=0,n("names").querySelector("[aria-pressed=true]")?.scrollIntoView({block:"nearest"})}function mo(){let[e,t,o,r,a]=vt;for(let g of n("names").children)g.setAttribute("aria-pressed",g.dataset.name===e);n("family").textContent=e[0],n("bioName").textContent=e,n("bioRole").textContent=t,n("bioInfo").textContent=r,n("bioSource").textContent=Io[a][0]+" ↗",n("bioSource").href=Io[a][1],n("bonus").textContent="本局加成　"+qo[o];const d=document.createElement("span"),s=kn(z,e);d.id="perms9",d.textContent=s?"本局"+(s==="主帅"?s:"高级将领")+" · 可发全军号令":"本局可调兵、求援 · 无全军号令权",n("bonus").append(d)}function Go(e,t){return{傅友德:"light",廖永忠:"swift",俞通海:"swift",朱元璋:"light",陈友谅:"tower"}[e]||t}function Uo(e){Lt=e,Wn=1.14,Wo=j,Et&&be.remove(Et),Et=bt(makeShip(z,!0,e)),be.add(Et);for(let o of n("boatList").children)o.setAttribute("aria-pressed",o.dataset.kind===e);let t=Bt[e];n("boatName").textContent=t.label,n("boatTag").textContent=t.tag,n("shipDesc").textContent=t.desc,n("stats4").innerHTML=[["载兵",t.crew+" 人"],["耐久",Oo()],["航速",+Gn().toFixed(1)],["转向",Math.round(xo()*180/fe)+"°/秒"]].map(([o,r])=>"<span>"+o+"<b>"+r+"</b></span>").join("")}const _o=e=>H*2*Math.round(Bt[e].hp*1.06),Oo=()=>vt===en[z][0]?_o(Lt):H*Math.round(Bt[Lt].hp*(vt[2]==="guard"?1.06:1)),Gn=()=>Bt[Lt].speed*1.43*(vt[2]==="sail"?1.06:1),xo=()=>Bt[Lt].turn*1.15*(vt[2]==="helm"?1.08:1);function Ko(){Tt&&Tt.preload==="none"&&n("music13").checked&&!un&&(Tt.preload="auto",Tt.load()),ut(),m="dock",n("menu").hidden=n("hud").hidden=n("panel").hidden=n("officers").hidden=!0,n("pick4").hidden=n("dock").hidden=!1,n("setupBack").textContent="‹　重选将领",n("stepName").className="",n("stepBoat").className="active4",n("acting").textContent=vt[0]+" · "+(z==="chen"?"汉军":"朱军")+(vt===en[z][0]?z==="chen"?" · 赤龙":" · 白海":""),n("boatList").replaceChildren();for(let e of["skiff","swift","courier","light","assault","sea","tower"]){const t=document.createElement("button");t.dataset.kind=e,t.innerHTML="<b>"+Bt[e].label+"</b><small>"+Bt[e].tag+"</small>",t.onclick=()=>Uo(e),n("boatList").append(t)}Uo(Lt)}function ji(e){const t=innerWidth<=660,o=Et.userData.length,r=Et.userData.height||14;let a=q(o*.87,r*1.37,o/($.aspect*(t?.77:.52)));t?a=q(a,r*2.1):a=q(a*1.13,r*2.04),I&&innerWidth>innerHeight&&innerHeight<400&&(a*=1.25);let d=t?0:a*.112*$.aspect;Et.position.set(d,.09*E(j),0),Et.rotation.set(.012*E(j),Wn+.2*E((j-Wo)*.38),.012*K(j),"YXZ"),$.position.set(0,a*.37+r*.28,a),$.lookAt(0,r*.38-a*(t?.12:I&&innerHeight<400?.1:.075),0),oe(j,e,[{o:Et,x:Et.position.x,z:0,a:Et.rotation.y,hp:1}]),ce(j),J.render(V,$)}n("findName").oninput=ho,n("toBoats").onclick=Ko,n("setupBack").onclick=()=>{m==="dock"?Pn(z,!0):St()},n("sail4").onclick=()=>f(z),n("swap4").onclick=()=>{St(),Pn(z,!0)};const Ei=[40,93,146,192,230,268,306,344];function Ni(){const e={zhu:{mid:[0,-17,26,-33,50,-49,-65,74,-82,96,-110,110,-126,126,-142,142,-158,158,-174,174],pairs:11},chen:{mid:[0,-18,32,-35,63,-54,87,-75,105,-105,126,-126,147,-147],pairs:9}},t=[0,-17,26,-33,50,-49,-65,74,-82,96,-110,110];for(const r of["zhu","chen"]){let te=function(ve,Me,De,Ee){const rt=ve===vt&&r===z,Le=ve===Ie;!rt&&ve&&(Ee=Go(ve[0],Ee)),Me*=c;const ke=Ge(r,Me,d*Ei[De+1],a?0:fe,rt||Le,rt?Lt:Ee);return ke.name=ve?.[0],ke.rank=kn(r,ke.name),ke.command=Le,ke.home=Me,ke.row=De,ke.shipName=(a?"朱":"汉")+String(++ee).padStart(3,"0"),Le&&(ke.vessel=a?"白海":"赤龙"),ke.attacks=0,ke.timer=.25+Math.random()*3.4+(De+1)*.65,rt?(i=ke,ke.hp=ke.maxHp=Oo()):Le&&(ke.hp=ke.maxHp=_o(ke.kind)),ke};var o=te;const a=r==="zhu",d=a?1:-1,{mid:s,pairs:g}=e[r],F=en[r].slice(1),O=ve=>F.splice(F.indexOf(ve),1)[0],Ie=en[r][0],He=r===z&&vt!==Ie?O(vt):null,L=F.find(ve=>ve[0]===(a?"丁普郎":"张定边"));L&&O(L);let ee=0;te(Ie,0,2,a?"light":"tower");for(const[ve,Me]of t.entries()){if(!ve)continue;te(ve===1&&He?He:null,Me,2,a?["skiff","swift","courier","light"][ve%4]:["skiff","sea","swift","tower"][ve%4])}const Te=s.map((ve,Me)=>te(F.shift(),ve,0,a?Me%3===1?"assault":"light":Me%4===3?"assault":"tower"));for(const ve of[-1,1])for(let Me=0;Me<g;Me++)for(const De of[-1,1]){const Ee=De*(a?8+Me*14:11+Me*18.8),rt=L&&ve<0&&Me===0&&De===d,Le=rt?"swift":a?["light","assault","swift","courier"][(Me+ve+1)%4]:ve<0?"tower":["skiff","assault","light","tower"][Me%4],ke=te(rt?L:F.shift(),Ee,ve,Le);if(a||ke.kind!=="tower"||ve>0)continue;const Ye=xe(ke,Te.filter(Mt=>Mt.kind==="tower"&&!Mt.command&&Mt!==i&&!Mt.linked));if(!Ye||se(Ye.home-Ee)>12*c)continue;Ye.linked=!0;const st=new Y.Line(new Y.BufferGeometry().setFromPoints([new Y.Vector3,new Y.Vector3,new Y.Vector3]),Ze);st.frustumCulled=!1,be.add(st),Se.push({line:st,a:ke,b:Ye})}for(let ve=3;ve<=6;ve++)for(let Me=0;Me<8;Me++)for(const De of[-1,1]){const Ee=De*(14+27*Me+(ve%2?6:-4)),rt=(a?["skiff","swift","skiff","courier","light","sea"]:["skiff","swift","skiff","light","sea","skiff"])[(Me+ve)%6],Le=te(F.shift(),Ee,ve,Me>=6?Me===6?"swift":"skiff":rt);Le.reserve=Me>=6}}Rt("drum"),Ho(),n("who").textContent=vt[0]+" · "+Bt[Lt].label,n("hint").dataset.base=vt[0]+" · "+Bt[Lt].label+"　"+qo[vt[2]]}function Ri(){for(const{a:e,b:t,line:o}of Se){if(o.visible=W(e)&&W(t)&&e.o.visible&&t.o.visible&&_(e,t)<37*c&&e.z>t.z+19,!o.visible)continue;const r=e.x+E(e.a)*12.5,a=e.z+K(e.a)*12.5,d=t.x-E(t.a)*12.5,s=t.z-K(t.a)*12.5,g=o.geometry.attributes.position;g.setXYZ(0,r,4.3,a),g.setXYZ(1,(r+d)/2,1.6,(a+s)/2),g.setXYZ(2,d,4.3,s),g.needsUpdate=!0}}function go(e,t,o){const r=e.o,a=r.children[0];if(!r.visible||!a||!a.geometry||e.s==="fire")return;const d=r.position.distanceToSquared(o.position);if(!(t||d>(e.far15?.visible?10609:13924))){e.far15&&(a.visible=!0,e.far15.visible=!1);return}const g=a.geometry;if(!e.far15||e.far15.source15!==g){const O=go.cache||(go.cache=new WeakMap),Ie=g.attributes.position;let He=O.get(Ie);He||(He=F(r,g),O.set(Ie,He));const L=He[r.userData.crew]||He[0];e.far15||(e.far15=new THREE.Mesh(L,a.material),e.far15.name="远景船",r.add(e.far15)),e.far15.geometry=L,e.far15.source15=g}a.visible=!1,e.far15.visible=!0;function F(O,Ie){const He=THREE,L=O.userData,ee=O.scale.x||1,te=L.length/ee,Te=L.width/(2*ee),ve=L.deck/ee,Me=L.kind,De=Me==="tower",Ee=Me==="assault"||Me==="sea",rt=L.side==="chen"?1140095:11872795,Le=De?13058858:Ee?8868146:11429689,ke=[],Ye=[],st=[],Mt=[],Qe=new Map;function Ne(We,Ue,Ke,lt,qe){let it=Qe.get(qe);it||(it=new He.Color(qe).toArray(),Qe.set(qe,it));const yt=st.length;ke.push(...We,...Ue,...Ke,...lt),Ye.push(...it,...it,...it,...it),st.push(0,0,0,0),Mt.push(yt,yt+1,yt+2,yt,yt+2,yt+3)}const dt=[[-.5,.18,.48],[-.436,.65,.21],[-.31,.94,.04],[-.13,1,0],[.17,1,.02],[.35,.93,.15],[.468,.79,.33],[.5,.73,.42]];function at(We,Ue,Ke=1,lt=0){const[qe,it,yt]=dt[We];return[Te*Ue*it*(.68+Ke*.32),ve*(Ke+yt*(.26+.74*Ke))+lt,te*qe*(.89+Ke*.11)]}const wt=De?.93:.53;function xt(We,Ue,Ke,lt){const qe=(yt,Je)=>at(We,Ue,yt,Je),it=(yt,Je)=>at(Ke,lt,yt,Je);Ne(qe(-.62),it(-.62),it(.55),qe(.55),De?9316379:5713698),Ne(qe(.55),it(.55),it(1),qe(1),Le),Ne(qe(1),it(1),it(1,wt*.79),qe(1,wt*.79),rt),Ne(qe(1,wt*.79),it(1,wt*.79),it(1,wt),qe(1,wt),14524507)}for(let We=0;We<7;We++){for(const Ue of[-1,1])xt(We,Ue,We+1,Ue);Ne(at(We,-1),at(We+1,-1),at(We+1,1),at(We,1),13076818)}for(const We of[0,7])xt(We,-1,We,1);if(Ee){const We=(Ue,Ke)=>[1.85*Math.sin(Ue),ve+.577+1.83*Math.cos(Ue),Ke];for(let Ue=-3;Ue<3;Ue++){const Ke=Ue*Math.PI/6,lt=(Ue+1)*Math.PI/6;Ne(We(Ke,-4.3),We(Ke,5.92),We(lt,5.92),We(lt,-4.3),Ue%2?7427385:9924418)}for(const Ue of[-1,1])for(let Ke=0;Ke<10;Ke++){const lt=-6.33+Ke*1.42,qe=Ue*(Te+.18),it=ve+.8;Ne([qe,it-.66,lt],[qe,it,lt-.66],[qe,it+.66,lt],[qe,it,lt+.66],Ke%2?2439481:rt)}}function mt(We,Ue,Ke,lt,qe,it,yt){const Je=(gt,jt,At)=>[gt*Ke/2,We+At,Ue+jt*lt/2];for(const gt of[-1,1])for(const[jt,At,sn]of[[0,qe*.45,Le],[qe*.45,qe*.86,3940381],[qe*.86,qe,rt],[qe,qe+.11,16104794]])Ne(Je(gt,-1,jt),Je(gt,1,jt),Je(gt,1,At),Je(gt,-1,At),sn),Ne(Je(-1,gt,jt),Je(1,gt,jt),Je(1,gt,At),Je(-1,gt,At),sn);if(Ne(Je(-1,-1,qe),Je(1,-1,qe),Je(1,1,qe),Je(-1,1,qe),4925728),it)for(const gt of[-1,1]){const jt=(At,sn)=>[gt*At*it*.5,We+qe+.25+(1-At)**2*it*.16+Math.pow(Math.abs(sn),4)*At*.38,Ue+sn*yt*.5*(1-.24*(1-At))];for(let At=-2;At<2;At++)Ne(jt(0,At*.5),jt(1,At*.5),jt(1,(At+1)*.5),jt(0,(At+1)*.5),At%2?3688010:1587525)}}De?(mt(ve,4.47,6.8,10.3,2.28),mt(ve+2.4,5.44,5.3,6.85,1.92),mt(ve+4.48,5.48,4.17,4.78,1.79,5.94,6.39),mt(ve,-8.45,5.22,3.7,1.44,6.66,5)):Me==="light"&&mt(ve,3.74,2.92,4.12,1.41,3.91,5.07);const Ct=Ie.attributes,Xe=Ct.position.array,rn=Ct.color.array,Nt=Ct.furl.array,Gt=Ie.index.array,bn=new Uint32Array(Nt.length);function hn(We){if(!bn[We]){const Ue=We*3;ke.push(Xe[Ue],Xe[Ue+1],Xe[Ue+2]),Ye.push(rn[Ue],rn[Ue+1],rn[Ue+2]),st.push(Nt[We]),bn[We]=st.length}Mt.push(bn[We]-1)}function Ft(We,Ue,Ke){for(let lt=We;lt<Ue;lt+=3){const qe=Gt[lt],it=Gt[lt+1],yt=Gt[lt+2],Je=qe*3,gt=it*3,jt=yt*3,At=Math.min(Nt[qe],Nt[it],Nt[yt]),sn=Math.max(Nt[qe],Nt[it],Nt[yt]);if(At>=0&&!(sn>0&&sn<1.8)){const vo=Math.max(Xe[Je+1],Xe[gt+1],Xe[jt+1])-Math.min(Xe[Je+1],Xe[gt+1],Xe[jt+1])>2.4;if(Ke&&!vo)continue;const Hi=(Me==="swift"||Me==="courier")&&Math.abs(Xe[Je+2]+3.74)<.21&&Xe[Je+1]>4&&Xe[Je+1]<5.5;if(!vo&&sn===0&&!Hi)continue;const $o=Xe[gt]-Xe[Je],ei=Xe[gt+1]-Xe[Je+1],ti=Xe[gt+2]-Xe[Je+2],ni=Xe[jt]-Xe[Je],oi=Xe[jt+1]-Xe[Je+1],ii=Xe[jt+2]-Xe[Je+2];if((ei*ii-ti*oi)**2+(ti*ni-$o*ii)**2+($o*oi-ei*ni)**2<(vo?.05:sn>1.8?.015:.15))continue}hn(qe),hn(it),hn(yt)}}const En={children:[{geometry:Ie}],userData:{}},Qt=[];let Ht=0;for(let We=0;We<=L.maxCrew;We++){setCrew(En,We);const Ue=En.children[0].geometry.drawRange.count;if(We){let Ke=0,lt=1/0,qe=0;const it=Math.min(Ht+144,Ue);for(let yt=Ht;yt<it;yt++){const Je=3*Gt[yt];Ke+=Xe[Je],lt=Math.min(lt,Xe[Je+1]),qe+=Xe[Je+2]}Ke/=it-Ht,qe/=it-Ht;for(const yt of[0,1]){const Je=yt?0:.34,gt=yt?.34:0;Ne([Ke-Je,lt,qe-gt],[Ke+Je,lt,qe+gt],[Ke+Je,lt+1.39,qe+gt],[Ke-Je,lt+1.39,qe-gt],rt),Ne([Ke-Je*.7,lt+1.39,qe-gt*.7],[Ke+Je*.7,lt+1.39,qe+gt*.7],[Ke+Je*.52,lt+1.89,qe+gt*.52],[Ke-Je*.52,lt+1.89,qe-gt*.52],2699578)}}Ft(Ht,Ue,We>0),Qt.push(Mt.length),Ht=Ue}const Ut=new He.BufferGeometry;return Ut.setAttribute("position",new He.Float32BufferAttribute(ke,3)),Ut.setAttribute("color",new He.Float32BufferAttribute(Ye,3)),Ut.setAttribute("furl",new He.Float32BufferAttribute(st,1)),Ut.setIndex(Mt),Ut.computeVertexNormals(),Ut.boundingSphere=Ie.boundingSphere,Ut.boundingBox=Ie.boundingBox,Qt.map(We=>{const Ue=new He.BufferGeometry;for(const Ke in Ut.attributes)Ue.setAttribute(Ke,Ut.attributes[Ke]);return Ue.setIndex(Ut.index),Ue.setDrawRange(0,We),Ue.boundingSphere=Ut.boundingSphere,Ue.boundingBox=Ut.boundingBox,Ue})}}const Mn=new Map,ln=new Map,Sn=new Set;let bo=0,yo=0,Cn=null,jn,wo=!1;function Un(){const e=[...Mn.values()],t=o=>Zt(e.reduce((r,a)=>r+a[o],0),-1,1);bo=t("x"),yo=t("y"),wo=e.some(o=>o.stop);for(const o of n("helm15").querySelectorAll("button")){const[r,a]=o.dataset.axis.split(",").map(Number);o.classList.toggle("pushed",!r&&!a?wo:r?bo===r:yo===a)}}function Yt(){I&&(Mn.clear(),ln.clear(),Sn.clear(),Cn=null,T=null,ie=0,Un(),n("shoot").classList.remove("pushed"))}function Xo(e){if(!(m!=="play"||!i||Tn(i))){if(e.stop){i.pace=0;return}if(e.x&&(i.a+=e.x*xo()*.12),e.y){const t=i.pace;i.pace=t*e.y<0&&se(t)<=.27?0:Zt(t+e.y*.27,-.4,1)}}}function Fi(){const e=n("helm15"),t=n("hud"),o=n("lake"),r=()=>{const s=window.visualViewport,g=document.documentElement;g.style.setProperty("--vh15",(s?.height||innerHeight)+"px"),g.style.setProperty("--vt15",(s?.offsetTop||0)+"px")};r(),window.visualViewport?.addEventListener("resize",r),window.visualViewport?.addEventListener("scroll",r),addEventListener("resize",()=>{r(),Yt()}),addEventListener("orientationchange",Yt),addEventListener("pagehide",Yt),document.addEventListener("visibilitychange",Yt),t.addEventListener("contextmenu",s=>s.preventDefault()),o.addEventListener("contextmenu",s=>s.preventDefault()),n("info").textContent="军情",n("pause").textContent="暂停",n("letterLabel").textContent="写信",n("requestAid").textContent="请求补兵",n("exitRoster").textContent="返回",n("nameToggle").textContent="名牌",n("topView").textContent="俯瞰",n("shoot").textContent="弓弩",n("shoot").title="按住连续射击",n("supply15").onclick=qn,n("rightTools").append(n("info"),n("letterBtn"),n("call12"),n("pause"),n("topView"),n("nameToggle"),n("supply15"),n("mute"));for(const s of[n("shoot"),...Object.keys(xn).map(n),n("skill")]){s.onpointerenter=s.onpointerleave=null;const g=s.onclick;let F=-1e3;s.onpointerdown=O=>{if(!(m!=="play"||O.button!==0)){O.preventDefault(),F=performance.now();try{s.setPointerCapture(O.pointerId)}catch{}s===n("shoot")&&(Sn.add(O.pointerId),s.classList.add("pushed")),ie=G[s.id]||0,s===n("skill")&&h>0?u("还需 "+Math.ceil(h)+" 秒才能再次使用",1):Ot[s.id]>0?u("装填中，还需 "+Math.ceil(Ot[s.id])+" 秒",1):g()}},s.onclick=O=>{!O.detail&&performance.now()-F>500&&g()}}e.onpointerdown=s=>{if(m!=="play"||s.button!==0)return;const g=s.target.closest("button");if(!g)return;s.preventDefault(),jn=e.getBoundingClientRect();const[F,O]=g.dataset.axis.split(",").map(Number),Ie={x:F,y:O,stop:!F&&!O,startX:s.clientX,startY:s.clientY};try{e.setPointerCapture(s.pointerId)}catch{}Ie.stop&&Mn.clear(),Mn.set(s.pointerId,Ie),Xo(Ie),Un()},e.onpointermove=s=>{const g=Mn.get(s.pointerId);if(!g||g.stop||ne(s.clientX-g.startX,s.clientY-g.startY)<6)return;const F=(s.clientX-jn.left)/jn.width-.5,O=.5-(s.clientY-jn.top)/jn.height,Ie=ee=>se(ee)<.16?0:Math.sign(ee),He=Ie(-F),L=Ie(O);(g.x!==He||g.y!==L)&&(g.x=He,g.y=L,Un())};for(const s of e.querySelectorAll("button"))s.onclick=g=>{if(!g.detail){const[F,O]=s.dataset.axis.split(",").map(Number);Xo({x:F,y:O,stop:!F&&!O})}};const a=()=>{const[s,g]=ln.values();return q(6,ne(g.x-s.x,g.y-s.y))};o.onpointerdown=s=>{if(!(m!=="play"&&m!=="dock"||ln.size>=2)){try{o.setPointerCapture(s.pointerId)}catch{}ln.set(s.pointerId,{x:s.clientX,y:s.clientY}),T=[s.clientX,s.clientY],ln.size===2&&(Cn={d:a(),zoom:ae})}},window.onpointermove=s=>{const g=ln.get(s.pointerId);if(!g)return;const F=s.clientX-g.x,O=s.clientY-g.y;if(g.x=s.clientX,g.y=s.clientY,m==="dock"){Wn+=F*.012;return}if(!(m!=="play"||zt)){if(ln.size===2&&Cn){ae=Zt(Cn.zoom*Cn.d/a(),.74,4.3);return}ue-=F*.009,Pe=Zt(Pe+O*.07,-6,30)}};const d=s=>{const g=s.pointerId;Mn.delete(g)&&Un(),ln.delete(g)&&(Cn=null,ln.size||(T=null)),Sn.delete(g)&&!Sn.size&&n("shoot").classList.remove("pushed"),Sn.size||(ie=0)};window.onpointerup=d,window.addEventListener("pointercancel",d,!0),window.addEventListener("lostpointercapture",d,!0)}I&&Fi();function Zo(e,t){const o=t>0?String(Math.ceil(t))+"s":"";o?o!==e.dataset.cd&&(e.dataset.cd=o):e.hasAttribute("data-cd")&&delete e.dataset.cd}if(I){const e=n("siege");e.nextSibling&&(e.nextSibling.nodeValue="启用岸置襄阳砲（假设推演）");const t=n("panel").querySelector("article > p:not([id])");t&&(t.textContent=t.textContent.replace("按 L 写信","点写信联系").replace("H 请求补兵，J 请求两艘友船护航，G 可点名或撤回","点补兵可请求兵力，点援船可召两艘友船，军情中可点名或撤回").replace("B 俯瞰全阵，M 切换地图","点俯瞰查看全阵，点小地图切换范围"));const o=n("roster").querySelector("article > p:last-of-type");o&&(o.textContent=o.textContent.replace("按 H 补兵","点补兵").replace("按 J 请友船","点援船请友船"))}const Yo=window.harbour18,gn=Yo.snapshot();gn.mode!=="menu"?(z=gn.side,vt=gn.captain,Lt=gn.boat,gn.mode==="dock"?gn.queued&&!document.hidden?f(z):Ko():(Pn(z,!0),n("names").scrollTop=gn.top)):St(),Yo.finish(),delete window.harbour18;let Qo=performance.now();function Jo(e){requestAnimationFrame(Jo),pn();const t=Z(.1,(e-Qo)/1e3);if(Qo=e,!(m==="roster"||m==="paused"||m==="end"||m==="letter")){if(j+=t,m==="dock"){ji(t);return}if(m==="play"&&ht(t),!(m==="letter"||m==="end")){for(let o of v){if(m!=="menu"&&m!=="pick"&&o!==i){const r=o.x-i.x,a=o.z-i.z,d=i.a+ue,s=r*E(d)+a*K(d);o.o.visible=zt||!(s>12&&s<(Bt[Lt].dist+4)*ae&&se(r*K(d)-a*E(d))<11&&s<59)}if(!W(o)&&(o.dead+=t,o.dead>5||o.s==="fire")){o.o.visible=!1;continue}o.o.position.set(o.x,.16*E(j*1.4+o.seed)-(o.dead||0)*2.75,o.z),o.o.rotation.set(.012*E(j+o.seed),o.a,.019*K(j*1.4+o.seed)+(o.dead||0)*.22,"YXZ")}if(Ri(),Re.update(t),nt(),$.updateMatrixWorld(),I&&m==="play")for(const o of v)o!==i&&go(o,zt,$);m==="play"&&yn(),dn.update(t),Fn.update(t),To.update(j,t,qt,_t),Ce.update(j,t,[...v,..._t,...et?[et]:[]]),oe(j,t,v),ce(j),J.render(V,$)}}}requestAnimationFrame(Jo),Tt&&document.addEventListener("pointerdown",()=>{Hn&&Tt.paused&&!Tt.error&&Tt.play().catch(()=>{})},{passive:!0})})();let ko=0;_n(),"serviceWorker"in navigator&&window.isSecureContext&&navigator.serviceWorker.register("./sw.js",{scope:"./",updateViaCache:"none"}).catch(()=>{})}catch(Nn){throw window.battleFailure18(),Nn}})();
