/*!
The MIT License

Copyright © 2010-2024 three.js authors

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
var Tu=0,wc=1,wu=2;var Gl=1,Eu=2,gn=3,sn=0,Pt=1,It=2,Bn=0,Ei=1,Ec=2,Pc=3,Rc=4,Pu=5,ni=100,Ru=101,Cu=102,Lu=103,Uu=104,Iu=200,Nu=201,Du=202,Ou=203,Ao=204,xo=205,Fu=206,zu=207,Bu=208,Hu=209,Vu=210,ku=211,Xu=212,Wu=213,Gu=214,yo=0,Mo=1,bo=2,Li=3,So=4,_o=5,To=6,wo=7,ql=0,qu=1,ju=2,Hn=0,Yu=1,Zu=2,Ku=3,Ju=4,Qu=5,$u=6,eh=7,Cc="attached",th="detached",jl=300,Ui=301,Ii=302,Eo=303,Po=304,Ur=306,ri=1e3,An=1001,us=1002,bt=1003,Ca=1004;var Ti=1005;var Mt=1006,os=1007;var tn=1008;var Mn=1009,Yl=1010,Zl=1011,hs=1012,La=1013,oi=1014,Kt=1015,bs=1016,Ua=1017,Ia=1018,Ni=1020,Kl=35902,Jl=1021,Ql=1022,Ht=1023,$l=1024,eu=1025,Pi=1026,Di=1027,Na=1028,Da=1029,tu=1030,Oa=1031;var Fa=1033,er=33776,tr=33777,nr=33778,ir=33779,Ro=35840,Co=35841,Lo=35842,Uo=35843,Io=36196,No=37492,Do=37496,Oo=37808,Fo=37809,zo=37810,Bo=37811,Ho=37812,Vo=37813,ko=37814,Xo=37815,Wo=37816,Go=37817,qo=37818,jo=37819,Yo=37820,Zo=37821,sr=36492,Ko=36494,Jo=36495,nu=36283,Qo=36284,$o=36285,ea=36286;var Oi=2300,Fi=2301,Br=2302,Lc=2400,Uc=2401,Ic=2402,nh=2500;var iu=0,Ir=1,Ss=2,ih=3200,sh=3201;var su=0,rh=1,Fn="",lt="srgb",St="srgb-linear",Nr="linear",Je="srgb";var ui=7680;var Nc=519,oh=512,ah=513,ch=514,ru=515,lh=516,uh=517,hh=518,fh=519,ta=35044;var Dc="300 es",xn=2e3,rr=2001,Vn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let s=this._listeners[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}},At=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Oc=1234567,as=Math.PI/180,zi=180/Math.PI;function Jt(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(At[i&255]+At[i>>8&255]+At[i>>16&255]+At[i>>24&255]+"-"+At[e&255]+At[e>>8&255]+"-"+At[e>>16&15|64]+At[e>>24&255]+"-"+At[t&63|128]+At[t>>8&255]+"-"+At[t>>16&255]+At[t>>24&255]+At[n&255]+At[n>>8&255]+At[n>>16&255]+At[n>>24&255]).toLowerCase()}function yt(i,e,t){return Math.max(e,Math.min(t,i))}function za(i,e){return(i%e+e)%e}function dh(i,e,t,n,s){return n+(i-e)*(s-n)/(t-e)}function ph(i,e,t){return i!==e?(t-i)/(e-i):0}function cs(i,e,t){return(1-t)*i+t*e}function mh(i,e,t,n){return cs(i,e,1-Math.exp(-t*n))}function gh(i,e=1){return e-Math.abs(za(i,e*2)-e)}function vh(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*(3-2*i))}function Ah(i,e,t){return i<=e?0:i>=t?1:(i=(i-e)/(t-e),i*i*i*(i*(i*6-15)+10))}function xh(i,e){return i+Math.floor(Math.random()*(e-i+1))}function yh(i,e){return i+Math.random()*(e-i)}function Mh(i){return i*(.5-Math.random())}function bh(i){i!==void 0&&(Oc=i);let e=Oc+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Sh(i){return i*as}function _h(i){return i*zi}function Th(i){return(i&i-1)===0&&i!==0}function wh(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Eh(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Ph(i,e,t,n,s){let r=Math.cos,o=Math.sin,a=r(t/2),c=o(t/2),l=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),f=o((e-n)/2),p=r((n-e)/2),g=o((n-e)/2);switch(s){case"XYX":i.set(a*u,c*h,c*f,a*l);break;case"YZY":i.set(c*f,a*u,c*h,a*l);break;case"ZXZ":i.set(c*h,c*f,a*u,a*l);break;case"XZX":i.set(a*u,c*g,c*p,a*l);break;case"YXY":i.set(c*p,a*u,c*g,a*l);break;case"ZYZ":i.set(c*g,c*p,a*u,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Zt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ou={DEG2RAD:as,RAD2DEG:zi,generateUUID:Jt,clamp:yt,euclideanModulo:za,mapLinear:dh,inverseLerp:ph,lerp:cs,damp:mh,pingpong:gh,smoothstep:vh,smootherstep:Ah,randInt:xh,randFloat:yh,randFloatSpread:Mh,seededRandom:bh,degToRad:Sh,radToDeg:_h,isPowerOfTwo:Th,ceilPowerOfTwo:wh,floorPowerOfTwo:Eh,setQuaternionFromProperEuler:Ph,normalize:Ke,denormalize:Zt},ze=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ce=class i{constructor(e,t,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l)}set(e,t,n,s,r,o,a,c,l){let u=this.elements;return u[0]=e,u[1]=s,u[2]=a,u[3]=t,u[4]=r,u[5]=c,u[6]=n,u[7]=o,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],u=n[4],h=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],T=s[1],S=s[4],b=s[7],D=s[2],P=s[5],E=s[8];return r[0]=o*v+a*T+c*D,r[3]=o*m+a*S+c*P,r[6]=o*d+a*b+c*E,r[1]=l*v+u*T+h*D,r[4]=l*m+u*S+h*P,r[7]=l*d+u*b+h*E,r[2]=f*v+p*T+g*D,r[5]=f*m+p*S+g*P,r[8]=f*d+p*b+g*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8];return t*o*u-t*a*l-n*r*u+n*a*c+s*r*l-s*o*c}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=u*o-a*l,f=a*c-u*r,p=l*r-o*c,g=t*h+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(s*l-u*n)*v,e[2]=(a*n-s*o)*v,e[3]=f*v,e[4]=(u*t-s*c)*v,e[5]=(s*r-a*t)*v,e[6]=p*v,e[7]=(n*c-l*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+e,-s*l,s*c,-s*(-l*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Hr.makeScale(e,t)),this}rotate(e){return this.premultiply(Hr.makeRotation(-e)),this}translate(e,t){return this.premultiply(Hr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Hr=new Ce;function au(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function fs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Rh(){let i=fs("canvas");return i.style.display="block",i}var Fc={};function ss(i){i in Fc||(Fc[i]=!0,console.warn(i))}function Ch(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Lh(i){let e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Uh(i){let e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}var Fe={enabled:!0,workingColorSpace:St,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Je&&(i.r=yn(i.r),i.g=yn(i.g),i.b=yn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Je&&(i.r=Ri(i.r),i.g=Ri(i.g),i.b=Ri(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Fn?Nr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ri(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var zc=[.64,.33,.3,.6,.15,.06],Bc=[.2126,.7152,.0722],Hc=[.3127,.329],Vc=new Ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new Ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Fe.define({[St]:{primaries:zc,whitePoint:Hc,transfer:Nr,toXYZ:Vc,fromXYZ:kc,luminanceCoefficients:Bc,workingColorSpaceConfig:{unpackColorSpace:lt},outputColorSpaceConfig:{drawingBufferColorSpace:lt}},[lt]:{primaries:zc,whitePoint:Hc,transfer:Je,toXYZ:Vc,fromXYZ:kc,luminanceCoefficients:Bc,outputColorSpaceConfig:{drawingBufferColorSpace:lt}}});var hi,na=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{hi===void 0&&(hi=fs("canvas")),hi.width=e.width,hi.height=e.height;let n=hi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=hi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=fs("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yn(t[n]/255)*255):t[n]=yn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ih=0,or=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ih++}),this.uuid=Jt(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Vr(s[o].image)):r.push(Vr(s[o]))}else r=Vr(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Vr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?na.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Nh=0,gt=class i extends Vn{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=An,s=An,r=Mt,o=tn,a=Ht,c=Mn,l=i.DEFAULT_ANISOTROPY,u=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Nh++}),this.uuid=Jt(),this.name="",this.source=new or(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ze(0,0),this.repeat=new ze(1,1),this.center=new ze(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ri:e.x=e.x-Math.floor(e.x);break;case An:e.x=e.x<0?0:1;break;case us:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ri:e.y=e.y-Math.floor(e.y);break;case An:e.y=e.y<0?0:1;break;case us:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};gt.DEFAULT_IMAGE=null;gt.DEFAULT_MAPPING=jl;gt.DEFAULT_ANISOTROPY=1;var Ge=class i{constructor(e=0,t=0,n=0,s=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,c=e.elements,l=c[0],u=c[4],h=c[8],f=c[1],p=c[5],g=c[9],v=c[2],m=c[6],d=c[10];if(Math.abs(u-f)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let S=(l+1)/2,b=(p+1)/2,D=(d+1)/2,P=(u+f)/4,E=(h+v)/4,N=(g+m)/4;return S>b&&S>D?S<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(S),s=P/n,r=E/n):b>D?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=P/s,r=N/s):D<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),n=E/r,s=N/r),this.set(n,s,r,t),this}let T=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(f-u)*(f-u));return Math.abs(T)<.001&&(T=1),this.x=(m-g)/T,this.y=(h-v)/T,this.z=(f-u)/T,this.w=Math.acos((l+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ia=class extends Vn{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new Ge(0,0,e,t),this.scissorTest=!1,this.viewport=new Ge(0,0,e,t);let s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new gt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new or(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends ia{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ar=class extends gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends gt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=bt,this.minFilter=bt,this.wrapR=An,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qt=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],l=n[s+1],u=n[s+2],h=n[s+3],f=r[o+0],p=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=v;return}if(h!==v||c!==f||l!==p||u!==g){let m=1-a,d=c*f+l*p+u*g+h*v,T=d>=0?1:-1,S=1-d*d;if(S>Number.EPSILON){let D=Math.sqrt(S),P=Math.atan2(D,d*T);m=Math.sin(m*P)/D,a=Math.sin(a*P)/D}let b=a*T;if(c=c*m+f*b,l=l*m+p*b,u=u*m+g*b,h=h*m+v*b,m===1-a){let D=1/Math.sqrt(c*c+l*l+u*u+h*h);c*=D,l*=D,u*=D,h*=D}}e[t]=c,e[t+1]=l,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],u=n[s+3],h=r[o],f=r[o+1],p=r[o+2],g=r[o+3];return e[t]=a*g+u*h+c*p-l*f,e[t+1]=c*g+u*f+l*h-a*p,e[t+2]=l*g+u*p+a*f-c*h,e[t+3]=u*g-a*h-c*f-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,l=a(n/2),u=a(s/2),h=a(r/2),f=c(n/2),p=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h+f*p*g;break;case"YZX":this._x=f*u*h+l*p*g,this._y=l*p*h+f*u*g,this._z=l*u*g-f*p*h,this._w=l*u*h-f*p*g;break;case"XZY":this._x=f*u*h-l*p*g,this._y=l*p*h-f*u*g,this._z=l*u*g+f*p*h,this._w=l*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],l=t[2],u=t[6],h=t[10],f=n+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(o-s)*p}else if(n>a&&n>h){let p=2*Math.sqrt(1+n-a-h);this._w=(u-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+l)/p}else if(a>h){let p=2*Math.sqrt(1+a-n-h);this._w=(r-l)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+h-n-a);this._w=(o-s)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(yt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,l=t._z,u=t._w;return this._x=n*u+o*a+s*l-r*c,this._y=s*u+o*c+r*a-n*l,this._z=r*u+o*l+n*c-s*a,this._w=o*u-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,a),h=Math.sin((1-t)*u)/l,f=Math.sin(t*u)/l;return this._w=o*h+this._w*f,this._x=n*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Xc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Xc.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,l=2*(o*s-a*n),u=2*(a*t-r*s),h=2*(r*n-o*t);return this.x=t+c*l+o*h-a*u,this.y=n+c*u+a*l-r*h,this.z=s+c*h+r*u-o*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return kr.copy(this).projectOnVector(e),this.sub(kr)}reflect(e){return this.sub(kr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(yt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},kr=new U,Xc=new Qt,Vt=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qt):qt.fromBufferAttribute(r,o),qt.applyMatrix4(e.matrixWorld),this.expandByPoint(qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Es.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Es.copy(n.boundingBox)),Es.applyMatrix4(e.matrixWorld),this.union(Es)}let s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qt),qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ki),Ps.subVectors(this.max,Ki),fi.subVectors(e.a,Ki),di.subVectors(e.b,Ki),pi.subVectors(e.c,Ki),Ln.subVectors(di,fi),Un.subVectors(pi,di),Zn.subVectors(fi,pi);let t=[0,-Ln.z,Ln.y,0,-Un.z,Un.y,0,-Zn.z,Zn.y,Ln.z,0,-Ln.x,Un.z,0,-Un.x,Zn.z,0,-Zn.x,-Ln.y,Ln.x,0,-Un.y,Un.x,0,-Zn.y,Zn.x,0];return!Xr(t,fi,di,pi,Ps)||(t=[1,0,0,0,1,0,0,0,1],!Xr(t,fi,di,pi,Ps))?!1:(Rs.crossVectors(Ln,Un),t=[Rs.x,Rs.y,Rs.z],Xr(t,fi,di,pi,Ps))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(un),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},un=[new U,new U,new U,new U,new U,new U,new U,new U],qt=new U,Es=new Vt,fi=new U,di=new U,pi=new U,Ln=new U,Un=new U,Zn=new U,Ki=new U,Ps=new U,Rs=new U,Kn=new U;function Xr(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Kn.fromArray(i,r);let a=s.x*Math.abs(Kn.x)+s.y*Math.abs(Kn.y)+s.z*Math.abs(Kn.z),c=e.dot(Kn),l=t.dot(Kn),u=n.dot(Kn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>a)return!1}return!0}var Dh=new Vt,Ji=new U,Wr=new U,Nt=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Dh.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ji.subVectors(e,this.center);let t=Ji.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ji,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Wr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ji.copy(e.center).add(Wr)),this.expandByPoint(Ji.copy(e.center).sub(Wr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},hn=new U,Gr=new U,Cs=new U,In=new U,qr=new U,Ls=new U,jr=new U,Bi=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,hn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=hn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(hn.copy(this.origin).addScaledVector(this.direction,t),hn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Gr.copy(e).add(t).multiplyScalar(.5),Cs.copy(t).sub(e).normalize(),In.copy(this.origin).sub(Gr);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Cs),a=In.dot(this.direction),c=-In.dot(Cs),l=In.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*c-a,f=o*a-c,g=r*u,h>=0)if(f>=-g)if(f<=g){let v=1/u;h*=v,f*=v,p=h*(h+o*f+2*a)+f*(o*h+f+2*c)+l}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;else f<=-g?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l):f<=g?(h=0,f=Math.min(Math.max(-r,-c),r),p=f*(f+2*c)+l):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-c),r),p=-h*h+f*(f+2*c)+l);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Gr).addScaledVector(Cs,f),p}intersectSphere(e,t){hn.subVectors(e.center,this.origin);let n=hn.dot(this.direction),s=hn.dot(hn)-n*n,r=e.radius*e.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c,l=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return l>=0?(n=(e.min.x-f.x)*l,s=(e.max.x-f.x)*l):(n=(e.max.x-f.x)*l,s=(e.min.x-f.x)*l),u>=0?(r=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(r=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(e.min.z-f.z)*h,c=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,c=(e.min.z-f.z)*h),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,hn)!==null}intersectTriangle(e,t,n,s,r){qr.subVectors(t,e),Ls.subVectors(n,e),jr.crossVectors(qr,Ls);let o=this.direction.dot(jr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;In.subVectors(this.origin,e);let c=a*this.direction.dot(Ls.crossVectors(In,Ls));if(c<0)return null;let l=a*this.direction.dot(qr.cross(In));if(l<0||c+l>o)return null;let u=-a*In.dot(jr);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Le=class i{constructor(e,t,n,s,r,o,a,c,l,u,h,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,l,u,h,f,p,g,v,m)}set(e,t,n,s,r,o,a,c,l,u,h,f,p,g,v,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=r,d[5]=o,d[9]=a,d[13]=c,d[2]=l,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,s=1/mi.setFromMatrixColumn(e,0).length(),r=1/mi.setFromMatrixColumn(e,1).length(),o=1/mi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let f=o*u,p=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=f-v*l,t[9]=-a*c,t[2]=v-f*l,t[6]=g+p*l,t[10]=o*c}else if(e.order==="YXZ"){let f=c*u,p=c*h,g=l*u,v=l*h;t[0]=f+v*a,t[4]=g*a-p,t[8]=o*l,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=v+f*a,t[10]=o*c}else if(e.order==="ZXY"){let f=c*u,p=c*h,g=l*u,v=l*h;t[0]=f-v*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=v-f*a,t[2]=-o*l,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){let f=o*u,p=o*h,g=a*u,v=a*h;t[0]=c*u,t[4]=g*l-p,t[8]=f*l+v,t[1]=c*h,t[5]=v*l+f,t[9]=p*l-g,t[2]=-l,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){let f=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=v-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-l*u,t[6]=p*h+g,t[10]=f-v*h}else if(e.order==="XZY"){let f=o*c,p=o*l,g=a*c,v=a*l;t[0]=c*u,t[4]=-h,t[8]=l*u,t[1]=f*h+v,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=v*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Oh,e,Fh)}lookAt(e,t,n){let s=this.elements;return Lt.subVectors(e,t),Lt.lengthSq()===0&&(Lt.z=1),Lt.normalize(),Nn.crossVectors(n,Lt),Nn.lengthSq()===0&&(Math.abs(n.z)===1?Lt.x+=1e-4:Lt.z+=1e-4,Lt.normalize(),Nn.crossVectors(n,Lt)),Nn.normalize(),Us.crossVectors(Lt,Nn),s[0]=Nn.x,s[4]=Us.x,s[8]=Lt.x,s[1]=Nn.y,s[5]=Us.y,s[9]=Lt.y,s[2]=Nn.z,s[6]=Us.z,s[10]=Lt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],u=n[1],h=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],T=n[3],S=n[7],b=n[11],D=n[15],P=s[0],E=s[4],N=s[8],y=s[12],M=s[1],w=s[5],W=s[9],B=s[13],X=s[2],Z=s[6],k=s[10],Q=s[14],H=s[3],ne=s[7],le=s[11],ve=s[15];return r[0]=o*P+a*M+c*X+l*H,r[4]=o*E+a*w+c*Z+l*ne,r[8]=o*N+a*W+c*k+l*le,r[12]=o*y+a*B+c*Q+l*ve,r[1]=u*P+h*M+f*X+p*H,r[5]=u*E+h*w+f*Z+p*ne,r[9]=u*N+h*W+f*k+p*le,r[13]=u*y+h*B+f*Q+p*ve,r[2]=g*P+v*M+m*X+d*H,r[6]=g*E+v*w+m*Z+d*ne,r[10]=g*N+v*W+m*k+d*le,r[14]=g*y+v*B+m*Q+d*ve,r[3]=T*P+S*M+b*X+D*H,r[7]=T*E+S*w+b*Z+D*ne,r[11]=T*N+S*W+b*k+D*le,r[15]=T*y+S*B+b*Q+D*ve,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],l=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],v=e[7],m=e[11],d=e[15];return g*(+r*c*h-s*l*h-r*a*f+n*l*f+s*a*p-n*c*p)+v*(+t*c*p-t*l*f+r*o*f-s*o*p+s*l*u-r*c*u)+m*(+t*l*h-t*a*p-r*o*h+n*o*p+r*a*u-n*l*u)+d*(-s*a*u-t*c*h+t*a*f+s*o*h-n*o*f+n*c*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],l=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],v=e[13],m=e[14],d=e[15],T=h*m*l-v*f*l+v*c*p-a*m*p-h*c*d+a*f*d,S=g*f*l-u*m*l-g*c*p+o*m*p+u*c*d-o*f*d,b=u*v*l-g*h*l+g*a*p-o*v*p-u*a*d+o*h*d,D=g*h*c-u*v*c-g*a*f+o*v*f+u*a*m-o*h*m,P=t*T+n*S+s*b+r*D;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/P;return e[0]=T*E,e[1]=(v*f*r-h*m*r-v*s*p+n*m*p+h*s*d-n*f*d)*E,e[2]=(a*m*r-v*c*r+v*s*l-n*m*l-a*s*d+n*c*d)*E,e[3]=(h*c*r-a*f*r-h*s*l+n*f*l+a*s*p-n*c*p)*E,e[4]=S*E,e[5]=(u*m*r-g*f*r+g*s*p-t*m*p-u*s*d+t*f*d)*E,e[6]=(g*c*r-o*m*r-g*s*l+t*m*l+o*s*d-t*c*d)*E,e[7]=(o*f*r-u*c*r+u*s*l-t*f*l-o*s*p+t*c*p)*E,e[8]=b*E,e[9]=(g*h*r-u*v*r-g*n*p+t*v*p+u*n*d-t*h*d)*E,e[10]=(o*v*r-g*a*r+g*n*l-t*v*l-o*n*d+t*a*d)*E,e[11]=(u*a*r-o*h*r-u*n*l+t*h*l+o*n*p-t*a*p)*E,e[12]=D*E,e[13]=(u*v*s-g*h*s+g*n*f-t*v*f-u*n*m+t*h*m)*E,e[14]=(g*a*s-o*v*s-g*n*c+t*v*c+o*n*m-t*a*m)*E,e[15]=(o*h*s-u*a*s+u*n*c-t*h*c-o*n*f+t*a*f)*E,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,l=r*o,u=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,u*a+n,u*c-s*o,0,l*c-s*a,u*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,l=r+r,u=o+o,h=a+a,f=r*l,p=r*u,g=r*h,v=o*u,m=o*h,d=a*h,T=c*l,S=c*u,b=c*h,D=n.x,P=n.y,E=n.z;return s[0]=(1-(v+d))*D,s[1]=(p+b)*D,s[2]=(g-S)*D,s[3]=0,s[4]=(p-b)*P,s[5]=(1-(f+d))*P,s[6]=(m+T)*P,s[7]=0,s[8]=(g+S)*E,s[9]=(m-T)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements,r=mi.set(s[0],s[1],s[2]).length(),o=mi.set(s[4],s[5],s[6]).length(),a=mi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jt.copy(this);let l=1/r,u=1/o,h=1/a;return jt.elements[0]*=l,jt.elements[1]*=l,jt.elements[2]*=l,jt.elements[4]*=u,jt.elements[5]*=u,jt.elements[6]*=u,jt.elements[8]*=h,jt.elements[9]*=h,jt.elements[10]*=h,t.setFromRotationMatrix(jt),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=xn){let c=this.elements,l=2*r/(t-e),u=2*r/(n-s),h=(t+e)/(t-e),f=(n+s)/(n-s),p,g;if(a===xn)p=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===rr)p=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=xn){let c=this.elements,l=1/(t-e),u=1/(n-s),h=1/(o-r),f=(t+e)*l,p=(n+s)*u,g,v;if(a===xn)g=(o+r)*h,v=-2*h;else if(a===rr)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},mi=new U,jt=new Le,Oh=new U(0,0,0),Fh=new U(1,1,1),Nn=new U,Us=new U,Lt=new U,Wc=new Le,Gc=new Qt,rn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(yt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,l),this._z=0);break;case"YXZ":this._x=Math.asin(-yt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(yt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-yt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(yt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-yt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wc,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gc.setFromEuler(this),this.setFromQuaternion(Gc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};rn.DEFAULT_ORDER="XYZ";var cr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zh=0,qc=new U,gi=new Qt,fn=new Le,Is=new U,Qi=new U,Bh=new U,Hh=new Qt,jc=new U(1,0,0),Yc=new U(0,1,0),Zc=new U(0,0,1),Kc={type:"added"},Vh={type:"removed"},vi={type:"childadded",child:null},Yr={type:"childremoved",child:null},rt=class i extends Vn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=Jt(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new U,t=new rn,n=new Qt,s=new U(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Le},normalMatrix:{value:new Ce}}),this.matrix=new Le,this.matrixWorld=new Le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new cr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return gi.setFromAxisAngle(e,t),this.quaternion.multiply(gi),this}rotateOnWorldAxis(e,t){return gi.setFromAxisAngle(e,t),this.quaternion.premultiply(gi),this}rotateX(e){return this.rotateOnAxis(jc,e)}rotateY(e){return this.rotateOnAxis(Yc,e)}rotateZ(e){return this.rotateOnAxis(Zc,e)}translateOnAxis(e,t){return qc.copy(e).applyQuaternion(this.quaternion),this.position.add(qc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jc,e)}translateY(e){return this.translateOnAxis(Yc,e)}translateZ(e){return this.translateOnAxis(Zc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Is.copy(e):Is.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Qi,Is,this.up):fn.lookAt(Is,Qi,this.up),this.quaternion.setFromRotationMatrix(fn),s&&(fn.extractRotation(s.matrixWorld),gi.setFromRotationMatrix(fn),this.quaternion.premultiply(gi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kc),vi.child=e,this.dispatchEvent(vi),vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Vh),Yr.child=e,this.dispatchEvent(Yr),Yr.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fn.multiply(e.parent.matrixWorld)),e.applyMatrix4(fn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kc),vi.child=e,this.dispatchEvent(vi),vi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,e,Bh),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,Hh,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let h=c[l];r(e.shapes,h)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){let a=o(e.geometries),c=o(e.materials),l=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){let c=[];for(let l in a){let u=a[l];delete u.metadata,c.push(u)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}};rt.DEFAULT_UP=new U(0,1,0);rt.DEFAULT_MATRIX_AUTO_UPDATE=!0;rt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yt=new U,dn=new U,Zr=new U,pn=new U,Ai=new U,xi=new U,Jc=new U,Kr=new U,Jr=new U,Qr=new U,$r=new Ge,eo=new Ge,to=new Ge,ii=class i{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yt.subVectors(e,t),s.cross(Yt);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Yt.subVectors(s,t),dn.subVectors(n,t),Zr.subVectors(e,t);let o=Yt.dot(Yt),a=Yt.dot(dn),c=Yt.dot(Zr),l=dn.dot(dn),u=dn.dot(Zr),h=o*l-a*a;if(h===0)return r.set(0,0,0),null;let f=1/h,p=(l*c-a*u)*f,g=(o*u-a*c)*f;return r.set(1-p-g,g,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pn.x),c.addScaledVector(o,pn.y),c.addScaledVector(a,pn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return $r.setScalar(0),eo.setScalar(0),to.setScalar(0),$r.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,n),to.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector($r,r.x),o.addScaledVector(eo,r.y),o.addScaledVector(to,r.z),o}static isFrontFacing(e,t,n,s){return Yt.subVectors(n,t),dn.subVectors(e,t),Yt.cross(dn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yt.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),Yt.cross(dn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,o,a;Ai.subVectors(s,n),xi.subVectors(r,n),Kr.subVectors(e,n);let c=Ai.dot(Kr),l=xi.dot(Kr);if(c<=0&&l<=0)return t.copy(n);Jr.subVectors(e,s);let u=Ai.dot(Jr),h=xi.dot(Jr);if(u>=0&&h<=u)return t.copy(s);let f=c*h-u*l;if(f<=0&&c>=0&&u<=0)return o=c/(c-u),t.copy(n).addScaledVector(Ai,o);Qr.subVectors(e,r);let p=Ai.dot(Qr),g=xi.dot(Qr);if(g>=0&&p<=g)return t.copy(r);let v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),t.copy(n).addScaledVector(xi,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Jc.subVectors(r,s),a=(h-u)/(h-u+(p-g)),t.copy(s).addScaledVector(Jc,a);let d=1/(m+v+f);return o=v*d,a=f*d,t.copy(n).addScaledVector(Ai,o).addScaledVector(xi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function no(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var _e=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Fe.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=Fe.workingColorSpace){return this.r=e,this.g=t,this.b=n,Fe.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=Fe.workingColorSpace){if(e=za(e,1),t=yt(t,0,1),n=yt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=no(o,r,e+1/3),this.g=no(o,r,e),this.b=no(o,r,e-1/3)}return Fe.toWorkingColorSpace(this,s),this}setStyle(e,t=lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=lt){let n=cu[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=Ri(e.r),this.g=Ri(e.g),this.b=Ri(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=lt){return Fe.fromWorkingColorSpace(xt.copy(this),e),Math.round(yt(xt.r*255,0,255))*65536+Math.round(yt(xt.g*255,0,255))*256+Math.round(yt(xt.b*255,0,255))}getHexString(e=lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Fe.workingColorSpace){Fe.fromWorkingColorSpace(xt.copy(this),t);let n=xt.r,s=xt.g,r=xt.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,u=(a+o)/2;if(a===o)c=0,l=0;else{let h=o-a;switch(l=u<=.5?h/(o+a):h/(2-o-a),o){case n:c=(s-r)/h+(s<r?6:0);break;case s:c=(r-n)/h+2;break;case r:c=(n-s)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=u,e}getRGB(e,t=Fe.workingColorSpace){return Fe.fromWorkingColorSpace(xt.copy(this),t),e.r=xt.r,e.g=xt.g,e.b=xt.b,e}getStyle(e=lt){Fe.fromWorkingColorSpace(xt.copy(this),e);let t=xt.r,n=xt.g,s=xt.b;return e!==lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Dn),this.setHSL(Dn.h+e,Dn.s+t,Dn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Dn),e.getHSL(Ns);let n=cs(Dn.h,Ns.h,t),s=cs(Dn.s,Ns.s,t),r=cs(Dn.l,Ns.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xt=new _e;_e.NAMES=cu;var kh=0,Dt=class extends Vn{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:kh++}),this.uuid=Jt(),this.name="",this.blending=Ei,this.side=sn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ao,this.blendDst=xo,this.blendEquation=ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new _e(0,0,0),this.blendAlpha=0,this.depthFunc=Li,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ei&&(n.blending=this.blending),this.side!==sn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ao&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==ni&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Li&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(t){let r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},on=class extends Dt{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.combine=ql,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var ct=new U,Ds=new ze,ut=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ta,this.updateRanges=[],this.gpuType=Kt,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ds.fromBufferAttribute(this,t),Ds.applyMatrix3(e),this.setXY(t,Ds.x,Ds.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix3(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyMatrix4(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.applyNormalMatrix(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ct.fromBufferAttribute(this,t),ct.transformDirection(e),this.setXYZ(t,ct.x,ct.y,ct.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Zt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Zt(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Zt(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Zt(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Zt(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ta&&(e.usage=this.usage),e}};var lr=class extends ut{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ur=class extends ut{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var wt=class extends ut{constructor(e,t,n){super(new Float32Array(e),t,n)}},Xh=0,Bt=new Le,io=new rt,yi=new U,Ut=new Vt,$i=new Vt,dt=new U,Rt=class i extends Vn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=Jt(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(au(e)?ur:lr)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ce().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Bt.makeRotationFromQuaternion(e),this.applyMatrix4(Bt),this}rotateX(e){return Bt.makeRotationX(e),this.applyMatrix4(Bt),this}rotateY(e){return Bt.makeRotationY(e),this.applyMatrix4(Bt),this}rotateZ(e){return Bt.makeRotationZ(e),this.applyMatrix4(Bt),this}translate(e,t,n){return Bt.makeTranslation(e,t,n),this.applyMatrix4(Bt),this}scale(e,t,n){return Bt.makeScale(e,t,n),this.applyMatrix4(Bt),this}lookAt(e){return io.lookAt(e),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yi).negate(),this.translate(yi.x,yi.y,yi.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new wt(n,3))}else{for(let n=0,s=t.count;n<s;n++){let r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Ut.setFromBufferAttribute(r),this.morphTargetsRelative?(dt.addVectors(this.boundingBox.min,Ut.min),this.boundingBox.expandByPoint(dt),dt.addVectors(this.boundingBox.max,Ut.max),this.boundingBox.expandByPoint(dt)):(this.boundingBox.expandByPoint(Ut.min),this.boundingBox.expandByPoint(Ut.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(e){let n=this.boundingSphere.center;if(Ut.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];$i.setFromBufferAttribute(a),this.morphTargetsRelative?(dt.addVectors(Ut.min,$i.min),Ut.expandByPoint(dt),dt.addVectors(Ut.max,$i.max),Ut.expandByPoint(dt)):(Ut.expandByPoint($i.min),Ut.expandByPoint($i.max))}Ut.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)dt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(dt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],c=this.morphTargetsRelative;for(let l=0,u=a.count;l<u;l++)dt.fromBufferAttribute(a,l),c&&(yi.fromBufferAttribute(e,l),dt.add(yi)),s=Math.max(s,n.distanceToSquared(dt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let N=0;N<n.count;N++)a[N]=new U,c[N]=new U;let l=new U,u=new U,h=new U,f=new ze,p=new ze,g=new ze,v=new U,m=new U;function d(N,y,M){l.fromBufferAttribute(n,N),u.fromBufferAttribute(n,y),h.fromBufferAttribute(n,M),f.fromBufferAttribute(r,N),p.fromBufferAttribute(r,y),g.fromBufferAttribute(r,M),u.sub(l),h.sub(l),p.sub(f),g.sub(f);let w=1/(p.x*g.y-g.x*p.y);isFinite(w)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(w),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(w),a[N].add(v),a[y].add(v),a[M].add(v),c[N].add(m),c[y].add(m),c[M].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:e.count}]);for(let N=0,y=T.length;N<y;++N){let M=T[N],w=M.start,W=M.count;for(let B=w,X=w+W;B<X;B+=3)d(e.getX(B+0),e.getX(B+1),e.getX(B+2))}let S=new U,b=new U,D=new U,P=new U;function E(N){D.fromBufferAttribute(s,N),P.copy(D);let y=a[N];S.copy(y),S.sub(D.multiplyScalar(D.dot(y))).normalize(),b.crossVectors(P,y);let w=b.dot(c[N])<0?-1:1;o.setXYZW(N,S.x,S.y,S.z,w)}for(let N=0,y=T.length;N<y;++N){let M=T[N],w=M.start,W=M.count;for(let B=w,X=w+W;B<X;B+=3)E(e.getX(B+0)),E(e.getX(B+1)),E(e.getX(B+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new U,r=new U,o=new U,a=new U,c=new U,l=new U,u=new U,h=new U;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),v=e.getX(f+1),m=e.getX(f+2);s.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,v),l.fromBufferAttribute(n,m),a.add(u),c.add(u),l.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,c.x,c.y,c.z),n.setXYZ(m,l.x,l.y,l.z)}else for(let f=0,p=t.count;f<p;f+=3)s.fromBufferAttribute(t,f+0),r.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),n.setXYZ(f+0,u.x,u.y,u.z),n.setXYZ(f+1,u.x,u.y,u.z),n.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)dt.fromBufferAttribute(e,t),dt.normalize(),e.setXYZ(t,dt.x,dt.y,dt.z)}toNonIndexed(){function e(a,c){let l=a.array,u=a.itemSize,h=a.normalized,f=new l.constructor(c.length*u),p=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?p=c[v]*a.data.stride+a.offset:p=c[v]*u;for(let d=0;d<u;d++)f[g++]=l[p++]}return new ut(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=e(c,n);t.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let u=0,h=l.length;u<h;u++){let f=l[u],p=e(f,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let c in n){let l=n[c];e.data.attributes[c]=l.toJSON(e.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let h=0,f=l.length;h<f;h++){let p=l[h];u.push(p.toJSON(e.data))}u.length>0&&(s[c]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let s=e.attributes;for(let l in s){let u=s[l];this.setAttribute(l,u.clone(t))}let r=e.morphAttributes;for(let l in r){let u=[],h=r[l];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[l]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let l=0,u=o.length;l<u;l++){let h=o[l];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qc=new Le,Jn=new Bi,Os=new Nt,$c=new U,Fs=new U,zs=new U,Bs=new U,so=new U,Hs=new U,el=new U,Vs=new U,pt=class extends rt{constructor(e=new Rt,t=new on){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);let a=this.morphTargetInfluences;if(r&&a){Hs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=a[c],h=r[c];u!==0&&(so.fromBufferAttribute(h,e),o?Hs.addScaledVector(so,u):Hs.addScaledVector(so.sub(t),u))}t.add(Hs)}return t}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Os.copy(n.boundingSphere),Os.applyMatrix4(r),Jn.copy(e.ray).recast(e.near),!(Os.containsPoint(Jn.origin)===!1&&(Jn.intersectSphere(Os,$c)===null||Jn.origin.distanceToSquared($c)>(e.far-e.near)**2))&&(Qc.copy(r).invert(),Jn.copy(e.ray).applyMatrix4(Qc),!(n.boundingBox!==null&&Jn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Jn)))}_computeIntersections(e,t,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=T,D=S;b<D;b+=3){let P=a.getX(b),E=a.getX(b+1),N=a.getX(b+2);s=ks(this,d,e,n,l,u,h,P,E,N),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(a.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let T=a.getX(m),S=a.getX(m+1),b=a.getX(m+2);s=ks(this,o,e,n,l,u,h,T,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=o[m.materialIndex],T=Math.max(m.start,p.start),S=Math.min(c.count,Math.min(m.start+m.count,p.start+p.count));for(let b=T,D=S;b<D;b+=3){let P=b,E=b+1,N=b+2;s=ks(this,d,e,n,l,u,h,P,E,N),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let T=m,S=m+1,b=m+2;s=ks(this,o,e,n,l,u,h,T,S,b),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}};function Wh(i,e,t,n,s,r,o,a){let c;if(e.side===Pt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===sn,a),c===null)return null;Vs.copy(a),Vs.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Vs);return l<t.near||l>t.far?null:{distance:l,point:Vs.clone(),object:i}}function ks(i,e,t,n,s,r,o,a,c,l){i.getVertexPosition(a,Fs),i.getVertexPosition(c,zs),i.getVertexPosition(l,Bs);let u=Wh(i,e,t,n,Fs,zs,Bs,el);if(u){let h=new U;ii.getBarycoord(el,Fs,zs,Bs,h),s&&(u.uv=ii.getInterpolatedAttribute(s,a,c,l,h,new ze)),r&&(u.uv1=ii.getInterpolatedAttribute(r,a,c,l,h,new ze)),o&&(u.normal=ii.getInterpolatedAttribute(o,a,c,l,h,new U),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:c,c:l,normal:new U,materialIndex:0};ii.getNormal(Fs,zs,Bs,f.normal),u.face=f,u.barycoord=h}return u}var ds=class i extends Rt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,s,o,2),g("x","z","y",1,-1,e,n,-t,s,o,3),g("x","y","z",1,-1,e,t,n,s,r,4),g("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new wt(l,3)),this.setAttribute("normal",new wt(u,3)),this.setAttribute("uv",new wt(h,2));function g(v,m,d,T,S,b,D,P,E,N,y){let M=b/E,w=D/N,W=b/2,B=D/2,X=P/2,Z=E+1,k=N+1,Q=0,H=0,ne=new U;for(let le=0;le<k;le++){let ve=le*w-B;for(let Ne=0;Ne<Z;Ne++){let Ye=Ne*M-W;ne[v]=Ye*T,ne[m]=ve*S,ne[d]=X,l.push(ne.x,ne.y,ne.z),ne[v]=0,ne[m]=0,ne[d]=P>0?1:-1,u.push(ne.x,ne.y,ne.z),h.push(Ne/E),h.push(1-le/N),Q+=1}}for(let le=0;le<N;le++)for(let ve=0;ve<E;ve++){let Ne=f+ve+Z*le,Ye=f+ve+Z*(le+1),G=f+(ve+1)+Z*(le+1),J=f+(ve+1)+Z*le;c.push(Ne,Ye,J),c.push(Ye,G,J),H+=6}a.addGroup(p,H,y),p+=H,f+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function Hi(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function Tt(i){let e={};for(let t=0;t<i.length;t++){let n=Hi(i[t]);for(let s in n)e[s]=n[s]}return e}function Gh(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function lu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Fe.workingColorSpace}var qh={clone:Hi,merge:Tt},jh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,an=class extends Dt{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jh,this.fragmentShader=Yh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Hi(e.uniforms),this.uniformsGroups=Gh(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},hr=class extends rt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Le,this.projectionMatrix=new Le,this.projectionMatrixInverse=new Le,this.coordinateSystem=xn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},On=new U,tl=new ze,nl=new ze,mt=class extends hr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zi*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(as*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zi*2*Math.atan(Math.tan(as*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){On.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(On.x,On.y).multiplyScalar(-e/On.z),On.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(On.x,On.y).multiplyScalar(-e/On.z)}getViewSize(e,t){return this.getViewBounds(e,tl,nl),t.subVectors(nl,tl)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(as*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Mi=-90,bi=1,ra=class extends rt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mt(Mi,bi,e,t);s.layers=this.layers,this.add(s);let r=new mt(Mi,bi,e,t);r.layers=this.layers,this.add(r);let o=new mt(Mi,bi,e,t);o.layers=this.layers,this.add(o);let a=new mt(Mi,bi,e,t);a.layers=this.layers,this.add(a);let c=new mt(Mi,bi,e,t);c.layers=this.layers,this.add(c);let l=new mt(Mi,bi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(let l of t)this.remove(l);if(e===xn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,l),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,s),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},fr=class extends gt{constructor(e,t,n,s,r,o,a,c,l,u){e=e!==void 0?e:[],t=t!==void 0?t:Ui,super(e,t,n,s,r,o,a,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},oa=class extends bn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new fr(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Mt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ds(5,5,5),r=new an({name:"CubemapFromEquirect",uniforms:Hi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Pt,blending:Bn});r.uniforms.tEquirect.value=t;let o=new pt(s,r),a=t.minFilter;return t.minFilter===tn&&(t.minFilter=Mt),new ra(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}},ro=new U,Zh=new U,Kh=new Ce,vn=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=ro.subVectors(n,t).cross(Zh.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ro),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Kh.getNormalMatrix(e),s=this.coplanarPoint(ro).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qn=new Nt,Xs=new U,ps=class{constructor(e=new vn,t=new vn,n=new vn,s=new vn,r=new vn,o=new vn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=xn){let n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],u=s[5],h=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],T=s[13],S=s[14],b=s[15];if(n[0].setComponents(c-r,f-l,m-p,b-d).normalize(),n[1].setComponents(c+r,f+l,m+p,b+d).normalize(),n[2].setComponents(c+o,f+u,m+g,b+T).normalize(),n[3].setComponents(c-o,f-u,m-g,b-T).normalize(),n[4].setComponents(c-a,f-h,m-v,b-S).normalize(),t===xn)n[5].setComponents(c+a,f+h,m+v,b+S).normalize();else if(t===rr)n[5].setComponents(a,h,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qn)}intersectsSprite(e){return Qn.center.set(0,0,0),Qn.radius=.7071067811865476,Qn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qn)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(Xs.x=s.normal.x>0?e.max.x:e.min.x,Xs.y=s.normal.y>0?e.max.y:e.min.y,Xs.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function uu(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Jh(i){let e=new WeakMap;function t(a,c){let l=a.array,u=a.usage,h=l.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,l,u),a.onUploadCallback();let p;if(l instanceof Float32Array)p=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=i.SHORT;else if(l instanceof Uint32Array)p=i.UNSIGNED_INT;else if(l instanceof Int32Array)p=i.INT;else if(l instanceof Int8Array)p=i.BYTE;else if(l instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:f,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:h}}function n(a,c,l){let u=c.array,h=c.updateRanges;if(i.bindBuffer(l,a),h.length===0)i.bufferSubData(l,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,h[f]=v)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let v=h[p];i.bufferSubData(l,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=e.get(a);if(l===void 0)e.set(a,t(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var dr=class i extends Rt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),l=a+1,u=c+1,h=e/a,f=t/c,p=[],g=[],v=[],m=[];for(let d=0;d<u;d++){let T=d*f-o;for(let S=0;S<l;S++){let b=S*h-r;g.push(b,-T,0),v.push(0,0,1),m.push(S/a),m.push(1-d/c)}}for(let d=0;d<c;d++)for(let T=0;T<a;T++){let S=T+l*d,b=T+l*(d+1),D=T+1+l*(d+1),P=T+1+l*d;p.push(S,b,P),p.push(b,D,P)}this.setIndex(p),this.setAttribute("position",new wt(g,3)),this.setAttribute("normal",new wt(v,3)),this.setAttribute("uv",new wt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Qh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$h=`#ifdef USE_ALPHAHASH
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
#endif`,ef=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,tf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,sf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,rf=`#ifdef USE_AOMAP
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
#endif`,of=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,af=`#ifdef USE_BATCHING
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
#endif`,cf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,lf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,uf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ff=`#ifdef USE_IRIDESCENCE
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
#endif`,df=`#ifdef USE_BUMPMAP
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
#endif`,pf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,mf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Af=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,yf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Mf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,bf=`#define PI 3.141592653589793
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
} // validated`,Sf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_f=`vec3 transformedNormal = objectNormal;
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
#endif`,Tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ef=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Rf="gl_FragColor = linearToOutputTexel( gl_FragColor );",Cf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Lf=`#ifdef USE_ENVMAP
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
#endif`,Uf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,If=`#ifdef USE_ENVMAP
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
#endif`,Nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Df=`#ifdef USE_ENVMAP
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
#endif`,Of=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,zf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Bf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Hf=`#ifdef USE_GRADIENTMAP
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
}`,Vf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,kf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Wf=`uniform bool receiveShadow;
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
#endif`,Gf=`#ifdef USE_ENVMAP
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
#endif`,qf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Kf=`PhysicalMaterial material;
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
#endif`,Jf=`struct PhysicalMaterial {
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
}`,Qf=`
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
#endif`,$f=`#if defined( RE_IndirectDiffuse )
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
#endif`,ed=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,td=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,nd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,id=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,sd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,rd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,od=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ad=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,cd=`#if defined( USE_POINTS_UV )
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
#endif`,ld=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ud=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,fd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,pd=`#ifdef USE_MORPHTARGETS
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
#endif`,md=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,vd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,yd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Md=`#ifdef USE_NORMALMAP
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
#endif`,bd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Sd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,_d=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Td=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,wd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ed=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Pd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Rd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ld=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ud=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Id=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Nd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Od=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Fd=`float getShadowMask() {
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
}`,zd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Bd=`#ifdef USE_SKINNING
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
#endif`,Hd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vd=`#ifdef USE_SKINNING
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
#endif`,kd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Xd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Wd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,qd=`#ifdef USE_TRANSMISSION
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
#endif`,jd=`#ifdef USE_TRANSMISSION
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
#endif`,Yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Qd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$d=`uniform sampler2D t2D;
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
}`,ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ip=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`#include <common>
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
}`,rp=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,op=`#define DISTANCE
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
}`,ap=`#define DISTANCE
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
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,up=`uniform float scale;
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
}`,hp=`uniform vec3 diffuse;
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
}`,fp=`#include <common>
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
}`,dp=`uniform vec3 diffuse;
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
}`,pp=`#define LAMBERT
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
}`,mp=`#define LAMBERT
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
}`,gp=`#define MATCAP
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
}`,vp=`#define MATCAP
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
}`,Ap=`#define NORMAL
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
}`,xp=`#define NORMAL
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
}`,yp=`#define PHONG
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
}`,Mp=`#define PHONG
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
}`,bp=`#define STANDARD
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
}`,Sp=`#define STANDARD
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
}`,_p=`#define TOON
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
}`,Tp=`#define TOON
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
}`,wp=`uniform float size;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Pp=`#include <common>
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
}`,Rp=`uniform vec3 color;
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
}`,Cp=`uniform float rotation;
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
}`,Lp=`uniform vec3 diffuse;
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
}`,Ie={alphahash_fragment:Qh,alphahash_pars_fragment:$h,alphamap_fragment:ef,alphamap_pars_fragment:tf,alphatest_fragment:nf,alphatest_pars_fragment:sf,aomap_fragment:rf,aomap_pars_fragment:of,batching_pars_vertex:af,batching_vertex:cf,begin_vertex:lf,beginnormal_vertex:uf,bsdfs:hf,iridescence_fragment:ff,bumpmap_pars_fragment:df,clipping_planes_fragment:pf,clipping_planes_pars_fragment:mf,clipping_planes_pars_vertex:gf,clipping_planes_vertex:vf,color_fragment:Af,color_pars_fragment:xf,color_pars_vertex:yf,color_vertex:Mf,common:bf,cube_uv_reflection_fragment:Sf,defaultnormal_vertex:_f,displacementmap_pars_vertex:Tf,displacementmap_vertex:wf,emissivemap_fragment:Ef,emissivemap_pars_fragment:Pf,colorspace_fragment:Rf,colorspace_pars_fragment:Cf,envmap_fragment:Lf,envmap_common_pars_fragment:Uf,envmap_pars_fragment:If,envmap_pars_vertex:Nf,envmap_physical_pars_fragment:Gf,envmap_vertex:Df,fog_vertex:Of,fog_pars_vertex:Ff,fog_fragment:zf,fog_pars_fragment:Bf,gradientmap_pars_fragment:Hf,lightmap_pars_fragment:Vf,lights_lambert_fragment:kf,lights_lambert_pars_fragment:Xf,lights_pars_begin:Wf,lights_toon_fragment:qf,lights_toon_pars_fragment:jf,lights_phong_fragment:Yf,lights_phong_pars_fragment:Zf,lights_physical_fragment:Kf,lights_physical_pars_fragment:Jf,lights_fragment_begin:Qf,lights_fragment_maps:$f,lights_fragment_end:ed,logdepthbuf_fragment:td,logdepthbuf_pars_fragment:nd,logdepthbuf_pars_vertex:id,logdepthbuf_vertex:sd,map_fragment:rd,map_pars_fragment:od,map_particle_fragment:ad,map_particle_pars_fragment:cd,metalnessmap_fragment:ld,metalnessmap_pars_fragment:ud,morphinstance_vertex:hd,morphcolor_vertex:fd,morphnormal_vertex:dd,morphtarget_pars_vertex:pd,morphtarget_vertex:md,normal_fragment_begin:gd,normal_fragment_maps:vd,normal_pars_fragment:Ad,normal_pars_vertex:xd,normal_vertex:yd,normalmap_pars_fragment:Md,clearcoat_normal_fragment_begin:bd,clearcoat_normal_fragment_maps:Sd,clearcoat_pars_fragment:_d,iridescence_pars_fragment:Td,opaque_fragment:wd,packing:Ed,premultiplied_alpha_fragment:Pd,project_vertex:Rd,dithering_fragment:Cd,dithering_pars_fragment:Ld,roughnessmap_fragment:Ud,roughnessmap_pars_fragment:Id,shadowmap_pars_fragment:Nd,shadowmap_pars_vertex:Dd,shadowmap_vertex:Od,shadowmask_pars_fragment:Fd,skinbase_vertex:zd,skinning_pars_vertex:Bd,skinning_vertex:Hd,skinnormal_vertex:Vd,specularmap_fragment:kd,specularmap_pars_fragment:Xd,tonemapping_fragment:Wd,tonemapping_pars_fragment:Gd,transmission_fragment:qd,transmission_pars_fragment:jd,uv_pars_fragment:Yd,uv_pars_vertex:Zd,uv_vertex:Kd,worldpos_vertex:Jd,background_vert:Qd,background_frag:$d,backgroundCube_vert:ep,backgroundCube_frag:tp,cube_vert:np,cube_frag:ip,depth_vert:sp,depth_frag:rp,distanceRGBA_vert:op,distanceRGBA_frag:ap,equirect_vert:cp,equirect_frag:lp,linedashed_vert:up,linedashed_frag:hp,meshbasic_vert:fp,meshbasic_frag:dp,meshlambert_vert:pp,meshlambert_frag:mp,meshmatcap_vert:gp,meshmatcap_frag:vp,meshnormal_vert:Ap,meshnormal_frag:xp,meshphong_vert:yp,meshphong_frag:Mp,meshphysical_vert:bp,meshphysical_frag:Sp,meshtoon_vert:_p,meshtoon_frag:Tp,points_vert:wp,points_frag:Ep,shadow_vert:Pp,shadow_frag:Rp,sprite_vert:Cp,sprite_frag:Lp},te={common:{diffuse:{value:new _e(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ce}},envmap:{envMap:{value:null},envMapRotation:{value:new Ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ce},normalScale:{value:new ze(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new _e(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new _e(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0},uvTransform:{value:new Ce}},sprite:{diffuse:{value:new _e(16777215)},opacity:{value:1},center:{value:new ze(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ce},alphaMap:{value:null},alphaMapTransform:{value:new Ce},alphaTest:{value:0}}},en={basic:{uniforms:Tt([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.fog]),vertexShader:Ie.meshbasic_vert,fragmentShader:Ie.meshbasic_frag},lambert:{uniforms:Tt([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ie.meshlambert_vert,fragmentShader:Ie.meshlambert_frag},phong:{uniforms:Tt([te.common,te.specularmap,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.fog,te.lights,{emissive:{value:new _e(0)},specular:{value:new _e(1118481)},shininess:{value:30}}]),vertexShader:Ie.meshphong_vert,fragmentShader:Ie.meshphong_frag},standard:{uniforms:Tt([te.common,te.envmap,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.roughnessmap,te.metalnessmap,te.fog,te.lights,{emissive:{value:new _e(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag},toon:{uniforms:Tt([te.common,te.aomap,te.lightmap,te.emissivemap,te.bumpmap,te.normalmap,te.displacementmap,te.gradientmap,te.fog,te.lights,{emissive:{value:new _e(0)}}]),vertexShader:Ie.meshtoon_vert,fragmentShader:Ie.meshtoon_frag},matcap:{uniforms:Tt([te.common,te.bumpmap,te.normalmap,te.displacementmap,te.fog,{matcap:{value:null}}]),vertexShader:Ie.meshmatcap_vert,fragmentShader:Ie.meshmatcap_frag},points:{uniforms:Tt([te.points,te.fog]),vertexShader:Ie.points_vert,fragmentShader:Ie.points_frag},dashed:{uniforms:Tt([te.common,te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ie.linedashed_vert,fragmentShader:Ie.linedashed_frag},depth:{uniforms:Tt([te.common,te.displacementmap]),vertexShader:Ie.depth_vert,fragmentShader:Ie.depth_frag},normal:{uniforms:Tt([te.common,te.bumpmap,te.normalmap,te.displacementmap,{opacity:{value:1}}]),vertexShader:Ie.meshnormal_vert,fragmentShader:Ie.meshnormal_frag},sprite:{uniforms:Tt([te.sprite,te.fog]),vertexShader:Ie.sprite_vert,fragmentShader:Ie.sprite_frag},background:{uniforms:{uvTransform:{value:new Ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ie.background_vert,fragmentShader:Ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ce}},vertexShader:Ie.backgroundCube_vert,fragmentShader:Ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ie.cube_vert,fragmentShader:Ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ie.equirect_vert,fragmentShader:Ie.equirect_frag},distanceRGBA:{uniforms:Tt([te.common,te.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ie.distanceRGBA_vert,fragmentShader:Ie.distanceRGBA_frag},shadow:{uniforms:Tt([te.lights,te.fog,{color:{value:new _e(0)},opacity:{value:1}}]),vertexShader:Ie.shadow_vert,fragmentShader:Ie.shadow_frag}};en.physical={uniforms:Tt([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ce},clearcoatNormalScale:{value:new ze(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ce},sheen:{value:0},sheenColor:{value:new _e(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ce},transmissionSamplerSize:{value:new ze},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ce},attenuationDistance:{value:0},attenuationColor:{value:new _e(0)},specularColor:{value:new _e(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ce},anisotropyVector:{value:new ze},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ce}}]),vertexShader:Ie.meshphysical_vert,fragmentShader:Ie.meshphysical_frag};var Ws={r:0,b:0,g:0},$n=new rn,Up=new Le;function Ip(i,e,t,n,s,r,o){let a=new _e(0),c=r===!0?0:1,l,u,h=null,f=0,p=null;function g(T){let S=T.isScene===!0?T.background:null;return S&&S.isTexture&&(S=(T.backgroundBlurriness>0?t:e).get(S)),S}function v(T){let S=!1,b=g(T);b===null?d(a,c):b&&b.isColor&&(d(b,1),S=!0);let D=i.xr.getEnvironmentBlendMode();D==="additive"?n.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(T,S){let b=g(S);b&&(b.isCubeTexture||b.mapping===Ur)?(u===void 0&&(u=new pt(new ds(1,1,1),new an({name:"BackgroundCubeMaterial",uniforms:Hi(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Pt,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(D,P,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),$n.copy(S.backgroundRotation),$n.x*=-1,$n.y*=-1,$n.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($n.y*=-1,$n.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Up.makeRotationFromEuler($n)),u.material.toneMapped=Fe.getTransfer(b.colorSpace)!==Je,(h!==b||f!==b.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,h=b,f=b.version,p=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new pt(new dr(2,2),new an({name:"BackgroundMaterial",uniforms:Hi(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:sn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Fe.getTransfer(b.colorSpace)!==Je,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||f!==b.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=b,f=b.version,p=i.toneMapping),l.layers.enableAll(),T.unshift(l,l.geometry,l.material,0,0,null))}function d(T,S){T.getRGB(Ws,lu(i)),n.buffers.color.setClear(Ws.r,Ws.g,Ws.b,S,o)}return{getClearColor:function(){return a},setClearColor:function(T,S=1){a.set(T),c=S,d(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(T){c=T,d(a,c)},render:v,addToRenderList:m}}function Np(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,o=!1;function a(M,w,W,B,X){let Z=!1,k=h(B,W,w);r!==k&&(r=k,l(r.object)),Z=p(M,B,W,X),Z&&g(M,B,W,X),X!==null&&e.update(X,i.ELEMENT_ARRAY_BUFFER),(Z||o)&&(o=!1,b(M,w,W,B),X!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return i.createVertexArray()}function l(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function h(M,w,W){let B=W.wireframe===!0,X=n[M.id];X===void 0&&(X={},n[M.id]=X);let Z=X[w.id];Z===void 0&&(Z={},X[w.id]=Z);let k=Z[B];return k===void 0&&(k=f(c()),Z[B]=k),k}function f(M){let w=[],W=[],B=[];for(let X=0;X<t;X++)w[X]=0,W[X]=0,B[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:W,attributeDivisors:B,object:M,attributes:{},index:null}}function p(M,w,W,B){let X=r.attributes,Z=w.attributes,k=0,Q=W.getAttributes();for(let H in Q)if(Q[H].location>=0){let le=X[H],ve=Z[H];if(ve===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ve=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ve=M.instanceColor)),le===void 0||le.attribute!==ve||ve&&le.data!==ve.data)return!0;k++}return r.attributesNum!==k||r.index!==B}function g(M,w,W,B){let X={},Z=w.attributes,k=0,Q=W.getAttributes();for(let H in Q)if(Q[H].location>=0){let le=Z[H];le===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(le=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(le=M.instanceColor));let ve={};ve.attribute=le,le&&le.data&&(ve.data=le.data),X[H]=ve,k++}r.attributes=X,r.attributesNum=k,r.index=B}function v(){let M=r.newAttributes;for(let w=0,W=M.length;w<W;w++)M[w]=0}function m(M){d(M,0)}function d(M,w){let W=r.newAttributes,B=r.enabledAttributes,X=r.attributeDivisors;W[M]=1,B[M]===0&&(i.enableVertexAttribArray(M),B[M]=1),X[M]!==w&&(i.vertexAttribDivisor(M,w),X[M]=w)}function T(){let M=r.newAttributes,w=r.enabledAttributes;for(let W=0,B=w.length;W<B;W++)w[W]!==M[W]&&(i.disableVertexAttribArray(W),w[W]=0)}function S(M,w,W,B,X,Z,k){k===!0?i.vertexAttribIPointer(M,w,W,X,Z):i.vertexAttribPointer(M,w,W,B,X,Z)}function b(M,w,W,B){v();let X=B.attributes,Z=W.getAttributes(),k=w.defaultAttributeValues;for(let Q in Z){let H=Z[Q];if(H.location>=0){let ne=X[Q];if(ne===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor)),ne!==void 0){let le=ne.normalized,ve=ne.itemSize,Ne=e.get(ne);if(Ne===void 0)continue;let Ye=Ne.buffer,G=Ne.type,J=Ne.bytesPerElement,ue=G===i.INT||G===i.UNSIGNED_INT||ne.gpuType===La;if(ne.isInterleavedBufferAttribute){let se=ne.data,Se=se.stride,Ee=ne.offset;if(se.isInstancedInterleavedBuffer){for(let De=0;De<H.locationSize;De++)d(H.location+De,se.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let De=0;De<H.locationSize;De++)m(H.location+De);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let De=0;De<H.locationSize;De++)S(H.location+De,ve/H.locationSize,G,le,Se*J,(Ee+ve/H.locationSize*De)*J,ue)}else{if(ne.isInstancedBufferAttribute){for(let se=0;se<H.locationSize;se++)d(H.location+se,ne.meshPerAttribute);M.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let se=0;se<H.locationSize;se++)m(H.location+se);i.bindBuffer(i.ARRAY_BUFFER,Ye);for(let se=0;se<H.locationSize;se++)S(H.location+se,ve/H.locationSize,G,le,ve*J,ve/H.locationSize*se*J,ue)}}else if(k!==void 0){let le=k[Q];if(le!==void 0)switch(le.length){case 2:i.vertexAttrib2fv(H.location,le);break;case 3:i.vertexAttrib3fv(H.location,le);break;case 4:i.vertexAttrib4fv(H.location,le);break;default:i.vertexAttrib1fv(H.location,le)}}}}T()}function D(){N();for(let M in n){let w=n[M];for(let W in w){let B=w[W];for(let X in B)u(B[X].object),delete B[X];delete w[W]}delete n[M]}}function P(M){if(n[M.id]===void 0)return;let w=n[M.id];for(let W in w){let B=w[W];for(let X in B)u(B[X].object),delete B[X];delete w[W]}delete n[M.id]}function E(M){for(let w in n){let W=n[w];if(W[M.id]===void 0)continue;let B=W[M.id];for(let X in B)u(B[X].object),delete B[X];delete W[M.id]}}function N(){y(),o=!0,r!==s&&(r=s,l(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:N,resetDefaultState:y,dispose:D,releaseStatesOfGeometry:P,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:T}}function Dp(i,e,t){let n;function s(l){n=l}function r(l,u){i.drawArrays(n,l,u),t.update(u,n,1)}function o(l,u,h){h!==0&&(i.drawArraysInstanced(n,l,u,h),t.update(u,n,h))}function a(l,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,n,1)}function c(l,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<l.length;g++)o(l[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,f,0,h);let g=0;for(let v=0;v<h;v++)g+=u[v]*f[v];t.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Op(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Ht&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let N=E===bs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Mn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Kt&&!N)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let h=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),T=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),S=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),D=g>0,P=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:h,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:T,maxVaryings:S,maxFragmentUniforms:b,vertexTextures:D,maxSamples:P}}function Fp(i){let e=this,t=null,n=0,s=!1,r=!1,o=new vn,a=new Ce,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||n!==0||s;return s=f,n=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,d=i.get(h);if(!s||g===null||g.length===0||r&&!m)r?u(null):l();else{let T=r?0:n,S=T*4,b=d.clippingState||null;c.value=b,b=u(g,f,S,p);for(let D=0;D!==S;++D)b[D]=t[D];d.clippingState=b,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=T}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,f,p,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=c.value,g!==!0||m===null){let d=p+v*4,T=f.matrixWorldInverse;a.getNormalMatrix(T),(m===null||m.length<d)&&(m=new Float32Array(d));for(let S=0,b=p;S!==v;++S,b+=4)o.copy(h[S]).applyMatrix4(T,a),o.normal.toArray(m,b),m[b+3]=o.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function zp(i){let e=new WeakMap;function t(o,a){return a===Eo?o.mapping=Ui:a===Po&&(o.mapping=Ii),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Eo||a===Po)if(e.has(o)){let c=e.get(o).texture;return t(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new oa(c.height);return l.fromEquirectangularTexture(i,o),e.set(o,l),o.addEventListener("dispose",s),t(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var kn=class extends hr{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=u*this.view.offsetY,c=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},wi=4,il=[.125,.215,.35,.446,.526,.582],si=20,oo=new kn,sl=new _e,ao=null,co=0,lo=0,uo=!1,ti=(1+Math.sqrt(5))/2,Si=1/ti,rl=[new U(-ti,Si,0),new U(ti,Si,0),new U(-Si,0,ti),new U(Si,0,ti),new U(0,ti,-Si),new U(0,ti,Si),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],pr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){ao=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=al(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ao,co,lo),this._renderer.xr.enabled=uo,e.scissorTest=!1,Gs(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ui||e.mapping===Ii?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ao=this._renderer.getRenderTarget(),co=this._renderer.getActiveCubeFace(),lo=this._renderer.getActiveMipmapLevel(),uo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Mt,minFilter:Mt,generateMipmaps:!1,type:bs,format:Ht,colorSpace:St,depthBuffer:!1},s=ol(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ol(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Bp(r)),this._blurMaterial=Hp(r,e,t)}return s}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,oo)}_sceneToCubeUV(e,t,n,s){let a=new mt(90,1,t,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor(sl),u.toneMapping=Hn,u.autoClear=!1;let p=new on({name:"PMREM.Background",side:Pt,depthWrite:!1,depthTest:!1}),g=new pt(new ds,p),v=!1,m=e.background;m?m.isColor&&(p.color.copy(m),e.background=null,v=!0):(p.color.copy(sl),v=!0);for(let d=0;d<6;d++){let T=d%3;T===0?(a.up.set(0,c[d],0),a.lookAt(l[d],0,0)):T===1?(a.up.set(0,0,c[d]),a.lookAt(0,l[d],0)):(a.up.set(0,c[d],0),a.lookAt(0,0,l[d]));let S=this._cubeSize;Gs(s,T*S,d>2?S:0,S,S),u.setRenderTarget(s),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=f,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,s=e.mapping===Ui||e.mapping===Ii;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=cl()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=al());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let c=this._cubeSize;Gs(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,oo)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rl[(s-r-1)%rl.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new pt(this._lodPlanes[s],l),f=l.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*si-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):si;m>si&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${si}`);let d=[],T=0;for(let E=0;E<si;++E){let N=E/v,y=Math.exp(-N*N/2);d.push(y),E===0?T+=y:E<m&&(T+=2*y)}for(let E=0;E<d.length;E++)d[E]=d[E]/T;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-n;let b=this._sizeLods[s],D=3*b*(s>S-wi?s-S+wi:0),P=4*(this._cubeSize-b);Gs(t,D,P,3*b,2*b),c.setRenderTarget(t),c.render(h,oo)}};function Bp(i){let e=[],t=[],n=[],s=i,r=i-wi+1+il.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);t.push(a);let c=1/a;o>i-wi?c=il[o-i+wi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),u=-l,h=1+l,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,v=3,m=2,d=1,T=new Float32Array(v*g*p),S=new Float32Array(m*g*p),b=new Float32Array(d*g*p);for(let P=0;P<p;P++){let E=P%3*2/3-1,N=P>2?0:-1,y=[E,N,0,E+2/3,N,0,E+2/3,N+1,0,E,N,0,E+2/3,N+1,0,E,N+1,0];T.set(y,v*g*P),S.set(f,m*g*P);let M=[P,P,P,P,P,P];b.set(M,d*g*P)}let D=new Rt;D.setAttribute("position",new ut(T,v)),D.setAttribute("uv",new ut(S,m)),D.setAttribute("faceIndex",new ut(b,d)),e.push(D),s>wi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function ol(i,e,t){let n=new bn(i,e,t);return n.texture.mapping=Ur,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gs(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Hp(i,e,t){let n=new Float32Array(si),s=new U(0,1,0);return new an({name:"SphericalGaussianBlur",defines:{n:si,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function al(){return new an({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ba(),fragmentShader:`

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
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function cl(){return new an({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ba(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function Ba(){return`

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
	`}function Vp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Eo||c===Po,u=c===Ui||c===Ii;if(l||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new pr(i)),h=l?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return l&&p&&p.height>0||u&&p&&s(p)?(t===null&&(t=new pr(i)),h=l?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",r),h.texture):null}}}return a}function s(a){let c=0,l=6;for(let u=0;u<l;u++)a[u]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function kp(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ss("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Xp(i,e,t,n){let s={},r=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)e.remove(v[m])}f.removeEventListener("dispose",o),delete s[f.id];let p=r.get(f);p&&(e.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,t.memory.geometries++),f}function c(h){let f=h.attributes;for(let g in f)e.update(f[g],i.ARRAY_BUFFER);let p=h.morphAttributes;for(let g in p){let v=p[g];for(let m=0,d=v.length;m<d;m++)e.update(v[m],i.ARRAY_BUFFER)}}function l(h){let f=[],p=h.index,g=h.attributes.position,v=0;if(p!==null){let T=p.array;v=p.version;for(let S=0,b=T.length;S<b;S+=3){let D=T[S+0],P=T[S+1],E=T[S+2];f.push(D,P,P,E,E,D)}}else if(g!==void 0){let T=g.array;v=g.version;for(let S=0,b=T.length/3-1;S<b;S+=3){let D=S+0,P=S+1,E=S+2;f.push(D,P,P,E,E,D)}}else return;let m=new(au(f)?ur:lr)(f,1);m.version=v;let d=r.get(h);d&&e.remove(d),r.set(h,m)}function u(h){let f=r.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&l(h)}else l(h);return r.get(h)}return{get:a,update:c,getWireframeAttribute:u}}function Wp(i,e,t){let n;function s(f){n=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function c(f,p){i.drawElements(n,p,r,f*o),t.update(p,n,1)}function l(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*o,g),t.update(p,n,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,n,1)}function h(f,p,g,v){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)l(f[d]/o,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let d=0;for(let T=0;T<g;T++)d+=p[T]*v[T];t.update(d,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Gp(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function qp(i,e,t){let n=new WeakMap,s=new Ge;function r(o,a,c){let l=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=n.get(a);if(f===void 0||f.count!==h){let y=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",y)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],T=a.morphAttributes.color||[],S=0;p===!0&&(S=1),g===!0&&(S=2),v===!0&&(S=3);let b=a.attributes.position.count*S,D=1;b>e.maxTextureSize&&(D=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let P=new Float32Array(b*D*4*h),E=new ar(P,b,D,h);E.type=Kt,E.needsUpdate=!0;let N=S*4;for(let M=0;M<h;M++){let w=m[M],W=d[M],B=T[M],X=b*D*4*M;for(let Z=0;Z<w.count;Z++){let k=Z*N;p===!0&&(s.fromBufferAttribute(w,Z),P[X+k+0]=s.x,P[X+k+1]=s.y,P[X+k+2]=s.z,P[X+k+3]=0),g===!0&&(s.fromBufferAttribute(W,Z),P[X+k+4]=s.x,P[X+k+5]=s.y,P[X+k+6]=s.z,P[X+k+7]=0),v===!0&&(s.fromBufferAttribute(B,Z),P[X+k+8]=s.x,P[X+k+9]=s.y,P[X+k+10]=s.z,P[X+k+11]=B.itemSize===4?s.w:1)}}f={count:h,texture:E,size:new ze(b,D)},n.set(a,f),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];let g=a.morphTargetsRelative?1:1-p;c.getUniforms().setValue(i,"morphTargetBaseInfluence",g),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",f.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function jp(i,e,t,n){let s=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,h=e.get(c,u);if(s.get(h)!==l&&(e.update(h),s.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==l&&(f.update(),s.set(f,l))}return h}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:o}}var mr=class extends gt{constructor(e,t,n,s,r,o,a,c,l,u=Pi){if(u!==Pi&&u!==Di)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Pi&&(n=oi),n===void 0&&u===Di&&(n=Ni),super(null,s,r,o,a,c,u,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:bt,this.minFilter=c!==void 0?c:bt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},hu=new gt,ll=new mr(1,1),fu=new ar,du=new sa,pu=new fr,ul=[],hl=[],fl=new Float32Array(16),dl=new Float32Array(9),pl=new Float32Array(4);function qi(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=ul[s];if(r===void 0&&(r=new Float32Array(s),ul[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function ht(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ft(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Dr(i,e){let t=hl[e];t===void 0&&(t=new Int32Array(e),hl[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Yp(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Zp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;i.uniform2fv(this.addr,e),ft(t,e)}}function Kp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(ht(t,e))return;i.uniform3fv(this.addr,e),ft(t,e)}}function Jp(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;i.uniform4fv(this.addr,e),ft(t,e)}}function Qp(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ft(t,e)}else{if(ht(t,n))return;pl.set(n),i.uniformMatrix2fv(this.addr,!1,pl),ft(t,n)}}function $p(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ft(t,e)}else{if(ht(t,n))return;dl.set(n),i.uniformMatrix3fv(this.addr,!1,dl),ft(t,n)}}function em(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(ht(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ft(t,e)}else{if(ht(t,n))return;fl.set(n),i.uniformMatrix4fv(this.addr,!1,fl),ft(t,n)}}function tm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function nm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;i.uniform2iv(this.addr,e),ft(t,e)}}function im(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;i.uniform3iv(this.addr,e),ft(t,e)}}function sm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;i.uniform4iv(this.addr,e),ft(t,e)}}function rm(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function om(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(ht(t,e))return;i.uniform2uiv(this.addr,e),ft(t,e)}}function am(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(ht(t,e))return;i.uniform3uiv(this.addr,e),ft(t,e)}}function cm(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(ht(t,e))return;i.uniform4uiv(this.addr,e),ft(t,e)}}function lm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ll.compareFunction=ru,r=ll):r=hu,t.setTexture2D(e||r,s)}function um(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||du,s)}function hm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||pu,s)}function fm(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||fu,s)}function dm(i){switch(i){case 5126:return Yp;case 35664:return Zp;case 35665:return Kp;case 35666:return Jp;case 35674:return Qp;case 35675:return $p;case 35676:return em;case 5124:case 35670:return tm;case 35667:case 35671:return nm;case 35668:case 35672:return im;case 35669:case 35673:return sm;case 5125:return rm;case 36294:return om;case 36295:return am;case 36296:return cm;case 35678:case 36198:case 36298:case 36306:case 35682:return lm;case 35679:case 36299:case 36307:return um;case 35680:case 36300:case 36308:case 36293:return hm;case 36289:case 36303:case 36311:case 36292:return fm}}function pm(i,e){i.uniform1fv(this.addr,e)}function mm(i,e){let t=qi(e,this.size,2);i.uniform2fv(this.addr,t)}function gm(i,e){let t=qi(e,this.size,3);i.uniform3fv(this.addr,t)}function vm(i,e){let t=qi(e,this.size,4);i.uniform4fv(this.addr,t)}function Am(i,e){let t=qi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function xm(i,e){let t=qi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ym(i,e){let t=qi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function Mm(i,e){i.uniform1iv(this.addr,e)}function bm(i,e){i.uniform2iv(this.addr,e)}function Sm(i,e){i.uniform3iv(this.addr,e)}function _m(i,e){i.uniform4iv(this.addr,e)}function Tm(i,e){i.uniform1uiv(this.addr,e)}function wm(i,e){i.uniform2uiv(this.addr,e)}function Em(i,e){i.uniform3uiv(this.addr,e)}function Pm(i,e){i.uniform4uiv(this.addr,e)}function Rm(i,e,t){let n=this.cache,s=e.length,r=Dr(t,s);ht(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||hu,r[o])}function Cm(i,e,t){let n=this.cache,s=e.length,r=Dr(t,s);ht(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||du,r[o])}function Lm(i,e,t){let n=this.cache,s=e.length,r=Dr(t,s);ht(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||pu,r[o])}function Um(i,e,t){let n=this.cache,s=e.length,r=Dr(t,s);ht(n,r)||(i.uniform1iv(this.addr,r),ft(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||fu,r[o])}function Im(i){switch(i){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return vm;case 35674:return Am;case 35675:return xm;case 35676:return ym;case 5124:case 35670:return Mm;case 35667:case 35671:return bm;case 35668:case 35672:return Sm;case 35669:case 35673:return _m;case 5125:return Tm;case 36294:return wm;case 36295:return Em;case 36296:return Pm;case 35678:case 36198:case 36298:case 36306:case 35682:return Rm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return Lm;case 36289:case 36303:case 36311:case 36292:return Um}}var aa=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dm(t.type)}},ca=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Im(t.type)}},la=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(e,t[a.id],n)}}},ho=/(\w+)(\])?(\[|\.)?/g;function ml(i,e){i.seq.push(e),i.map[e.id]=e}function Nm(i,e,t){let n=i.name,s=n.length;for(ho.lastIndex=0;;){let r=ho.exec(n),o=ho.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){ml(t,l===void 0?new aa(a,i,e):new ca(a,i,e));break}else{let h=t.map[a];h===void 0&&(h=new la(a),ml(t,h)),t=h}}}var Ci=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Nm(r,o,this)}}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){let a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let o=e[s];o.id in t&&n.push(o)}return n}};function gl(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Dm=37297,Om=0;function Fm(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var vl=new Ce;function zm(i){Fe._getMatrix(vl,Fe.workingColorSpace,i);let e=`mat3( ${vl.elements.map(t=>t.toFixed(4))} )`;switch(Fe.getTransfer(i)){case Nr:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function Al(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Fm(i.getShaderSource(e),o)}else return s}function Bm(i,e){let t=zm(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Hm(i,e){let t;switch(e){case Yu:t="Linear";break;case Zu:t="Reinhard";break;case Ku:t="Cineon";break;case Ju:t="ACESFilmic";break;case $u:t="AgX";break;case eh:t="Neutral";break;case Qu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var qs=new U;function Vm(){Fe.getLuminanceCoefficients(qs);let i=qs.x.toFixed(4),e=qs.y.toFixed(4),t=qs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function km(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(rs).join(`
`)}function Xm(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Wm(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function rs(i){return i!==""}function xl(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function yl(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Gm=/^[ \t]*#include +<([\w\d./]+)>/gm;function ua(i){return i.replace(Gm,jm)}var qm=new Map;function jm(i,e){let t=Ie[e];if(t===void 0){let n=qm.get(e);if(n!==void 0)t=Ie[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return ua(t)}var Ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ml(i){return i.replace(Ym,Zm)}function Zm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bl(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Km(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gl?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Eu?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gn&&(e="SHADOWMAP_TYPE_VSM"),e}function Jm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ui:case Ii:e="ENVMAP_TYPE_CUBE";break;case Ur:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Qm(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ii&&(e="ENVMAP_MODE_REFRACTION"),e}function $m(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ql:e="ENVMAP_BLENDING_MULTIPLY";break;case qu:e="ENVMAP_BLENDING_MIX";break;case ju:e="ENVMAP_BLENDING_ADD";break}return e}function eg(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function tg(i,e,t,n){let s=i.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,c=Km(t),l=Jm(t),u=Qm(t),h=$m(t),f=eg(t),p=km(t),g=Xm(r),v=s.createProgram(),m,d,T=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(rs).join(`
`),d.length>0&&(d+=`
`)):(m=[bl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(rs).join(`
`),d=[bl(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Hn?"#define TONE_MAPPING":"",t.toneMapping!==Hn?Ie.tonemapping_pars_fragment:"",t.toneMapping!==Hn?Hm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ie.colorspace_pars_fragment,Bm("linearToOutputTexel",t.outputColorSpace),Vm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(rs).join(`
`)),o=ua(o),o=xl(o,t),o=yl(o,t),a=ua(a),a=xl(a,t),a=yl(a,t),o=Ml(o),a=Ml(a),t.isRawShaderMaterial!==!0&&(T=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Dc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let S=T+m+o,b=T+d+a,D=gl(s,s.VERTEX_SHADER,S),P=gl(s,s.FRAGMENT_SHADER,b);s.attachShader(v,D),s.attachShader(v,P),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(w){if(i.debug.checkShaderErrors){let W=s.getProgramInfoLog(v).trim(),B=s.getShaderInfoLog(D).trim(),X=s.getShaderInfoLog(P).trim(),Z=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(Z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,D,P);else{let Q=Al(s,D,"vertex"),H=Al(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+W+`
`+Q+`
`+H)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(B===""||X==="")&&(k=!1);k&&(w.diagnostics={runnable:Z,programLog:W,vertexShader:{log:B,prefix:m},fragmentShader:{log:X,prefix:d}})}s.deleteShader(D),s.deleteShader(P),N=new Ci(s,v),y=Wm(s,v)}let N;this.getUniforms=function(){return N===void 0&&E(this),N};let y;this.getAttributes=function(){return y===void 0&&E(this),y};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,Dm)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Om++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=D,this.fragmentShader=P,this}var ng=0,ha=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new fa(e),t.set(e,n)),n}},fa=class{constructor(e){this.id=ng++,this.code=e,this.usedTimes=0}};function ig(i,e,t,n,s,r,o){let a=new cr,c=new ha,l=new Set,u=[],h=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return l.add(y),y===0?"uv":`uv${y}`}function m(y,M,w,W,B){let X=W.fog,Z=B.geometry,k=y.isMeshStandardMaterial?W.environment:null,Q=(y.isMeshStandardMaterial?t:e).get(y.envMap||k),H=Q&&Q.mapping===Ur?Q.image.height:null,ne=g[y.type];y.precision!==null&&(p=s.getMaxPrecision(y.precision),p!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",p,"instead."));let le=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ve=le!==void 0?le.length:0,Ne=0;Z.morphAttributes.position!==void 0&&(Ne=1),Z.morphAttributes.normal!==void 0&&(Ne=2),Z.morphAttributes.color!==void 0&&(Ne=3);let Ye,G,J,ue;if(ne){let Ze=en[ne];Ye=Ze.vertexShader,G=Ze.fragmentShader}else Ye=y.vertexShader,G=y.fragmentShader,c.update(y),J=c.getVertexShaderID(y),ue=c.getFragmentShaderID(y);let se=i.getRenderTarget(),Se=i.state.buffers.depth.getReversed(),Ee=B.isInstancedMesh===!0,De=B.isBatchedMesh===!0,st=!!y.map,ke=!!y.matcap,at=!!Q,I=!!y.aoMap,Ft=!!y.lightMap,Be=!!y.bumpMap,He=!!y.normalMap,Me=!!y.displacementMap,tt=!!y.emissiveMap,ye=!!y.metalnessMap,_=!!y.roughnessMap,A=y.anisotropy>0,O=y.clearcoat>0,j=y.dispersion>0,K=y.iridescence>0,q=y.sheen>0,Ae=y.transmission>0,re=A&&!!y.anisotropyMap,he=O&&!!y.clearcoatMap,Xe=O&&!!y.clearcoatNormalMap,$=O&&!!y.clearcoatRoughnessMap,fe=K&&!!y.iridescenceMap,be=K&&!!y.iridescenceThicknessMap,Te=q&&!!y.sheenColorMap,de=q&&!!y.sheenRoughnessMap,Ve=!!y.specularMap,Ue=!!y.specularColorMap,Qe=!!y.specularIntensityMap,R=Ae&&!!y.transmissionMap,ie=Ae&&!!y.thicknessMap,V=!!y.gradientMap,Y=!!y.alphaMap,ce=y.alphaTest>0,oe=!!y.alphaHash,Pe=!!y.extensions,ot=Hn;y.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ot=i.toneMapping);let vt={shaderID:ne,shaderType:y.type,shaderName:y.name,vertexShader:Ye,fragmentShader:G,defines:y.defines,customVertexShaderID:J,customFragmentShaderID:ue,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:p,batching:De,batchingColor:De&&B._colorsTexture!==null,instancing:Ee,instancingColor:Ee&&B.instanceColor!==null,instancingMorph:Ee&&B.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:se===null?i.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:St,alphaToCoverage:!!y.alphaToCoverage,map:st,matcap:ke,envMap:at,envMapMode:at&&Q.mapping,envMapCubeUVHeight:H,aoMap:I,lightMap:Ft,bumpMap:Be,normalMap:He,displacementMap:f&&Me,emissiveMap:tt,normalMapObjectSpace:He&&y.normalMapType===rh,normalMapTangentSpace:He&&y.normalMapType===su,metalnessMap:ye,roughnessMap:_,anisotropy:A,anisotropyMap:re,clearcoat:O,clearcoatMap:he,clearcoatNormalMap:Xe,clearcoatRoughnessMap:$,dispersion:j,iridescence:K,iridescenceMap:fe,iridescenceThicknessMap:be,sheen:q,sheenColorMap:Te,sheenRoughnessMap:de,specularMap:Ve,specularColorMap:Ue,specularIntensityMap:Qe,transmission:Ae,transmissionMap:R,thicknessMap:ie,gradientMap:V,opaque:y.transparent===!1&&y.blending===Ei&&y.alphaToCoverage===!1,alphaMap:Y,alphaTest:ce,alphaHash:oe,combine:y.combine,mapUv:st&&v(y.map.channel),aoMapUv:I&&v(y.aoMap.channel),lightMapUv:Ft&&v(y.lightMap.channel),bumpMapUv:Be&&v(y.bumpMap.channel),normalMapUv:He&&v(y.normalMap.channel),displacementMapUv:Me&&v(y.displacementMap.channel),emissiveMapUv:tt&&v(y.emissiveMap.channel),metalnessMapUv:ye&&v(y.metalnessMap.channel),roughnessMapUv:_&&v(y.roughnessMap.channel),anisotropyMapUv:re&&v(y.anisotropyMap.channel),clearcoatMapUv:he&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:fe&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:be&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:de&&v(y.sheenRoughnessMap.channel),specularMapUv:Ve&&v(y.specularMap.channel),specularColorMapUv:Ue&&v(y.specularColorMap.channel),specularIntensityMapUv:Qe&&v(y.specularIntensityMap.channel),transmissionMapUv:R&&v(y.transmissionMap.channel),thicknessMapUv:ie&&v(y.thicknessMap.channel),alphaMapUv:Y&&v(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(He||A),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Z.attributes.uv&&(st||Y),fog:!!X,useFog:y.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:h,reverseDepthBuffer:Se,skinning:B.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:Ne,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:i.shadowMap.enabled&&w.length>0,shadowMapType:i.shadowMap.type,toneMapping:ot,decodeVideoTexture:st&&y.map.isVideoTexture===!0&&Fe.getTransfer(y.map.colorSpace)===Je,decodeVideoTextureEmissive:tt&&y.emissiveMap.isVideoTexture===!0&&Fe.getTransfer(y.emissiveMap.colorSpace)===Je,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===It,flipSided:y.side===Pt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Pe&&y.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pe&&y.extensions.multiDraw===!0||De)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return vt.vertexUv1s=l.has(1),vt.vertexUv2s=l.has(2),vt.vertexUv3s=l.has(3),l.clear(),vt}function d(y){let M=[];if(y.shaderID?M.push(y.shaderID):(M.push(y.customVertexShaderID),M.push(y.customFragmentShaderID)),y.defines!==void 0)for(let w in y.defines)M.push(w),M.push(y.defines[w]);return y.isRawShaderMaterial===!1&&(T(M,y),S(M,y),M.push(i.outputColorSpace)),M.push(y.customProgramCacheKey),M.join()}function T(y,M){y.push(M.precision),y.push(M.outputColorSpace),y.push(M.envMapMode),y.push(M.envMapCubeUVHeight),y.push(M.mapUv),y.push(M.alphaMapUv),y.push(M.lightMapUv),y.push(M.aoMapUv),y.push(M.bumpMapUv),y.push(M.normalMapUv),y.push(M.displacementMapUv),y.push(M.emissiveMapUv),y.push(M.metalnessMapUv),y.push(M.roughnessMapUv),y.push(M.anisotropyMapUv),y.push(M.clearcoatMapUv),y.push(M.clearcoatNormalMapUv),y.push(M.clearcoatRoughnessMapUv),y.push(M.iridescenceMapUv),y.push(M.iridescenceThicknessMapUv),y.push(M.sheenColorMapUv),y.push(M.sheenRoughnessMapUv),y.push(M.specularMapUv),y.push(M.specularColorMapUv),y.push(M.specularIntensityMapUv),y.push(M.transmissionMapUv),y.push(M.thicknessMapUv),y.push(M.combine),y.push(M.fogExp2),y.push(M.sizeAttenuation),y.push(M.morphTargetsCount),y.push(M.morphAttributeCount),y.push(M.numDirLights),y.push(M.numPointLights),y.push(M.numSpotLights),y.push(M.numSpotLightMaps),y.push(M.numHemiLights),y.push(M.numRectAreaLights),y.push(M.numDirLightShadows),y.push(M.numPointLightShadows),y.push(M.numSpotLightShadows),y.push(M.numSpotLightShadowsWithMaps),y.push(M.numLightProbes),y.push(M.shadowMapType),y.push(M.toneMapping),y.push(M.numClippingPlanes),y.push(M.numClipIntersection),y.push(M.depthPacking)}function S(y,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),y.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reverseDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),y.push(a.mask)}function b(y){let M=g[y.type],w;if(M){let W=en[M];w=qh.clone(W.uniforms)}else w=y.uniforms;return w}function D(y,M){let w;for(let W=0,B=u.length;W<B;W++){let X=u[W];if(X.cacheKey===M){w=X,++w.usedTimes;break}}return w===void 0&&(w=new tg(i,M,y,r),u.push(w)),w}function P(y){if(--y.usedTimes===0){let M=u.indexOf(y);u[M]=u[u.length-1],u.pop(),y.destroy()}}function E(y){c.remove(y)}function N(){c.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:b,acquireProgram:D,releaseProgram:P,releaseShaderCache:E,programs:u,dispose:N}}function sg(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function rg(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Sl(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function _l(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(h,f,p,g,v,m){let d=i[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},i[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=v,d.group=m),e++,d}function a(h,f,p,g,v,m){let d=o(h,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):t.push(d)}function c(h,f,p,g,v,m){let d=o(h,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):t.unshift(d)}function l(h,f){t.length>1&&t.sort(h||rg),n.length>1&&n.sort(f||Sl),s.length>1&&s.sort(f||Sl)}function u(){for(let h=e,f=i.length;h<f;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:u,sort:l}}function og(){let i=new WeakMap;function e(n,s){let r=i.get(n),o;return r===void 0?(o=new _l,i.set(n,[o])):s>=r.length?(o=new _l,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ag(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new U,color:new _e};break;case"SpotLight":t={position:new U,direction:new U,color:new _e,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new U,color:new _e,distance:0,decay:0};break;case"HemisphereLight":t={direction:new U,skyColor:new _e,groundColor:new _e};break;case"RectAreaLight":t={color:new _e,position:new U,halfWidth:new U,halfHeight:new U};break}return i[e.id]=t,t}}}function cg(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ze,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var lg=0;function ug(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function hg(i){let e=new ag,t=cg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new U);let s=new U,r=new Le,o=new Le;function a(l){let u=0,h=0,f=0;for(let y=0;y<9;y++)n.probe[y].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,T=0,S=0,b=0,D=0,P=0,E=0;l.sort(ug);for(let y=0,M=l.length;y<M;y++){let w=l[y],W=w.color,B=w.intensity,X=w.distance,Z=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)u+=W.r*B,h+=W.g*B,f+=W.b*B;else if(w.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(w.sh.coefficients[k],B);E++}else if(w.isDirectionalLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Q=w.shadow,H=t.get(w);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=w.shadow.matrix,T++}n.directional[p]=k,p++}else if(w.isSpotLight){let k=e.get(w);k.position.setFromMatrixPosition(w.matrixWorld),k.color.copy(W).multiplyScalar(B),k.distance=X,k.coneCos=Math.cos(w.angle),k.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),k.decay=w.decay,n.spot[v]=k;let Q=w.shadow;if(w.map&&(n.spotLightMap[D]=w.map,D++,Q.updateMatrices(w),w.castShadow&&P++),n.spotLightMatrix[v]=Q.matrix,w.castShadow){let H=t.get(w);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=Z,b++}v++}else if(w.isRectAreaLight){let k=e.get(w);k.color.copy(W).multiplyScalar(B),k.halfWidth.set(w.width*.5,0,0),k.halfHeight.set(0,w.height*.5,0),n.rectArea[m]=k,m++}else if(w.isPointLight){let k=e.get(w);if(k.color.copy(w.color).multiplyScalar(w.intensity),k.distance=w.distance,k.decay=w.decay,w.castShadow){let Q=w.shadow,H=t.get(w);H.shadowIntensity=Q.intensity,H.shadowBias=Q.bias,H.shadowNormalBias=Q.normalBias,H.shadowRadius=Q.radius,H.shadowMapSize=Q.mapSize,H.shadowCameraNear=Q.camera.near,H.shadowCameraFar=Q.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=Z,n.pointShadowMatrix[g]=w.shadow.matrix,S++}n.point[g]=k,g++}else if(w.isHemisphereLight){let k=e.get(w);k.skyColor.copy(w.color).multiplyScalar(B),k.groundColor.copy(w.groundColor).multiplyScalar(B),n.hemi[d]=k,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=te.LTC_FLOAT_1,n.rectAreaLTC2=te.LTC_FLOAT_2):(n.rectAreaLTC1=te.LTC_HALF_1,n.rectAreaLTC2=te.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=h,n.ambient[2]=f;let N=n.hash;(N.directionalLength!==p||N.pointLength!==g||N.spotLength!==v||N.rectAreaLength!==m||N.hemiLength!==d||N.numDirectionalShadows!==T||N.numPointShadows!==S||N.numSpotShadows!==b||N.numSpotMaps!==D||N.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=T,n.directionalShadowMap.length=T,n.pointShadow.length=S,n.pointShadowMap.length=S,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=T,n.pointShadowMatrix.length=S,n.spotLightMatrix.length=b+D-P,n.spotLightMap.length=D,n.numSpotLightShadowsWithMaps=P,n.numLightProbes=E,N.directionalLength=p,N.pointLength=g,N.spotLength=v,N.rectAreaLength=m,N.hemiLength=d,N.numDirectionalShadows=T,N.numPointShadows=S,N.numSpotShadows=b,N.numSpotMaps=D,N.numLightProbes=E,n.version=lg++)}function c(l,u){let h=0,f=0,p=0,g=0,v=0,m=u.matrixWorldInverse;for(let d=0,T=l.length;d<T;d++){let S=l[d];if(S.isDirectionalLight){let b=n.directional[h];b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),h++}else if(S.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(S.isRectAreaLight){let b=n.rectArea[g];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(S.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(S.width*.5,0,0),b.halfHeight.set(0,S.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(S.isPointLight){let b=n.point[f];b.position.setFromMatrixPosition(S.matrixWorld),b.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){let b=n.hemi[v];b.direction.setFromMatrixPosition(S.matrixWorld),b.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:n}}function Tl(i){let e=new hg(i),t=[],n=[];function s(u){l.camera=u,t.length=0,n.length=0}function r(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function c(u){e.setupView(t,u)}let l={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function fg(i){let e=new WeakMap;function t(s,r=0){let o=e.get(s),a;return o===void 0?(a=new Tl(i),e.set(s,[a])):r>=o.length?(a=new Tl(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var da=class extends Dt{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ih,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},pa=class extends Dt{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pg=`uniform sampler2D shadow_pass;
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
}`;function mg(i,e,t){let n=new ps,s=new ze,r=new ze,o=new Ge,a=new da({depthPacking:sh}),c=new pa,l={},u=t.maxTextureSize,h={[sn]:Pt,[Pt]:sn,[It]:It},f=new an({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ze},radius:{value:4}},vertexShader:dg,fragmentShader:pg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Rt;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new pt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gl;let d=this.type;this.render=function(P,E,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;let y=i.getRenderTarget(),M=i.getActiveCubeFace(),w=i.getActiveMipmapLevel(),W=i.state;W.setBlending(Bn),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let B=d!==gn&&this.type===gn,X=d===gn&&this.type!==gn;for(let Z=0,k=P.length;Z<k;Z++){let Q=P[Z],H=Q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let ne=H.getFrameExtents();if(s.multiply(ne),r.copy(H.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ne.x),s.x=r.x*ne.x,H.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ne.y),s.y=r.y*ne.y,H.mapSize.y=r.y)),H.map===null||B===!0||X===!0){let ve=this.type!==gn?{minFilter:bt,magFilter:bt}:{};H.map!==null&&H.map.dispose(),H.map=new bn(s.x,s.y,ve),H.map.texture.name=Q.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let le=H.getViewportCount();for(let ve=0;ve<le;ve++){let Ne=H.getViewport(ve);o.set(r.x*Ne.x,r.y*Ne.y,r.x*Ne.z,r.y*Ne.w),W.viewport(o),H.updateMatrices(Q,ve),n=H.getFrustum(),b(E,N,H.camera,Q,this.type)}H.isPointLightShadow!==!0&&this.type===gn&&T(H,N),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(y,M,w)};function T(P,E){let N=e.update(v);f.defines.VSM_SAMPLES!==P.blurSamples&&(f.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new bn(s.x,s.y)),f.uniforms.shadow_pass.value=P.map.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,i.setRenderTarget(P.mapPass),i.clear(),i.renderBufferDirect(E,null,N,f,v,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,i.setRenderTarget(P.map),i.clear(),i.renderBufferDirect(E,null,N,p,v,null)}function S(P,E,N,y){let M=null,w=N.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(w!==void 0)M=w;else if(M=N.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let W=M.uuid,B=E.uuid,X=l[W];X===void 0&&(X={},l[W]=X);let Z=X[B];Z===void 0&&(Z=M.clone(),X[B]=Z,E.addEventListener("dispose",D)),M=Z}if(M.visible=E.visible,M.wireframe=E.wireframe,y===gn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:h[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,N.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let W=i.properties.get(M);W.light=N}return M}function b(P,E,N,y,M){if(P.visible===!1)return;if(P.layers.test(E.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&M===gn)&&(!P.frustumCulled||n.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,P.matrixWorld);let B=e.update(P),X=P.material;if(Array.isArray(X)){let Z=B.groups;for(let k=0,Q=Z.length;k<Q;k++){let H=Z[k],ne=X[H.materialIndex];if(ne&&ne.visible){let le=S(P,ne,y,M);P.onBeforeShadow(i,P,E,N,B,le,H),i.renderBufferDirect(N,null,B,le,P,H),P.onAfterShadow(i,P,E,N,B,le,H)}}}else if(X.visible){let Z=S(P,X,y,M);P.onBeforeShadow(i,P,E,N,B,Z,null),i.renderBufferDirect(N,null,B,Z,P,null),P.onAfterShadow(i,P,E,N,B,Z,null)}}let W=P.children;for(let B=0,X=W.length;B<X;B++)b(W[B],E,N,y,M)}function D(P){P.target.removeEventListener("dispose",D);for(let N in l){let y=l[N],M=P.target.uuid;M in y&&(y[M].dispose(),delete y[M])}}}var gg={[yo]:Mo,[bo]:To,[So]:wo,[Li]:_o,[Mo]:yo,[To]:bo,[wo]:So,[_o]:Li};function vg(i,e){function t(){let R=!1,ie=new Ge,V=null,Y=new Ge(0,0,0,0);return{setMask:function(ce){V!==ce&&!R&&(i.colorMask(ce,ce,ce,ce),V=ce)},setLocked:function(ce){R=ce},setClear:function(ce,oe,Pe,ot,vt){vt===!0&&(ce*=ot,oe*=ot,Pe*=ot),ie.set(ce,oe,Pe,ot),Y.equals(ie)===!1&&(i.clearColor(ce,oe,Pe,ot),Y.copy(ie))},reset:function(){R=!1,V=null,Y.set(-1,0,0,0)}}}function n(){let R=!1,ie=!1,V=null,Y=null,ce=null;return{setReversed:function(oe){if(ie!==oe){let Pe=e.get("EXT_clip_control");ie?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT);let ot=ce;ce=null,this.setClear(ot)}ie=oe},getReversed:function(){return ie},setTest:function(oe){oe?se(i.DEPTH_TEST):Se(i.DEPTH_TEST)},setMask:function(oe){V!==oe&&!R&&(i.depthMask(oe),V=oe)},setFunc:function(oe){if(ie&&(oe=gg[oe]),Y!==oe){switch(oe){case yo:i.depthFunc(i.NEVER);break;case Mo:i.depthFunc(i.ALWAYS);break;case bo:i.depthFunc(i.LESS);break;case Li:i.depthFunc(i.LEQUAL);break;case So:i.depthFunc(i.EQUAL);break;case _o:i.depthFunc(i.GEQUAL);break;case To:i.depthFunc(i.GREATER);break;case wo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Y=oe}},setLocked:function(oe){R=oe},setClear:function(oe){ce!==oe&&(ie&&(oe=1-oe),i.clearDepth(oe),ce=oe)},reset:function(){R=!1,V=null,Y=null,ce=null,ie=!1}}}function s(){let R=!1,ie=null,V=null,Y=null,ce=null,oe=null,Pe=null,ot=null,vt=null;return{setTest:function(Ze){R||(Ze?se(i.STENCIL_TEST):Se(i.STENCIL_TEST))},setMask:function(Ze){ie!==Ze&&!R&&(i.stencilMask(Ze),ie=Ze)},setFunc:function(Ze,Wt,cn){(V!==Ze||Y!==Wt||ce!==cn)&&(i.stencilFunc(Ze,Wt,cn),V=Ze,Y=Wt,ce=cn)},setOp:function(Ze,Wt,cn){(oe!==Ze||Pe!==Wt||ot!==cn)&&(i.stencilOp(Ze,Wt,cn),oe=Ze,Pe=Wt,ot=cn)},setLocked:function(Ze){R=Ze},setClear:function(Ze){vt!==Ze&&(i.clearStencil(Ze),vt=Ze)},reset:function(){R=!1,ie=null,V=null,Y=null,ce=null,oe=null,Pe=null,ot=null,vt=null}}}let r=new t,o=new n,a=new s,c=new WeakMap,l=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,T=null,S=null,b=null,D=null,P=null,E=new _e(0,0,0),N=0,y=!1,M=null,w=null,W=null,B=null,X=null,Z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Q=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=Q>=1):H.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=Q>=2);let ne=null,le={},ve=i.getParameter(i.SCISSOR_BOX),Ne=i.getParameter(i.VIEWPORT),Ye=new Ge().fromArray(ve),G=new Ge().fromArray(Ne);function J(R,ie,V,Y){let ce=new Uint8Array(4),oe=i.createTexture();i.bindTexture(R,oe),i.texParameteri(R,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(R,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Pe=0;Pe<V;Pe++)R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY?i.texImage3D(ie,0,i.RGBA,1,1,Y,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D(ie+Pe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return oe}let ue={};ue[i.TEXTURE_2D]=J(i.TEXTURE_2D,i.TEXTURE_2D,1),ue[i.TEXTURE_CUBE_MAP]=J(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[i.TEXTURE_2D_ARRAY]=J(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ue[i.TEXTURE_3D]=J(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),se(i.DEPTH_TEST),o.setFunc(Li),Be(!1),He(wc),se(i.CULL_FACE),I(Bn);function se(R){u[R]!==!0&&(i.enable(R),u[R]=!0)}function Se(R){u[R]!==!1&&(i.disable(R),u[R]=!1)}function Ee(R,ie){return h[R]!==ie?(i.bindFramebuffer(R,ie),h[R]=ie,R===i.DRAW_FRAMEBUFFER&&(h[i.FRAMEBUFFER]=ie),R===i.FRAMEBUFFER&&(h[i.DRAW_FRAMEBUFFER]=ie),!0):!1}function De(R,ie){let V=p,Y=!1;if(R){V=f.get(ie),V===void 0&&(V=[],f.set(ie,V));let ce=R.textures;if(V.length!==ce.length||V[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Pe=ce.length;oe<Pe;oe++)V[oe]=i.COLOR_ATTACHMENT0+oe;V.length=ce.length,Y=!0}}else V[0]!==i.BACK&&(V[0]=i.BACK,Y=!0);Y&&i.drawBuffers(V)}function st(R){return g!==R?(i.useProgram(R),g=R,!0):!1}let ke={[ni]:i.FUNC_ADD,[Ru]:i.FUNC_SUBTRACT,[Cu]:i.FUNC_REVERSE_SUBTRACT};ke[Lu]=i.MIN,ke[Uu]=i.MAX;let at={[Iu]:i.ZERO,[Nu]:i.ONE,[Du]:i.SRC_COLOR,[Ao]:i.SRC_ALPHA,[Vu]:i.SRC_ALPHA_SATURATE,[Bu]:i.DST_COLOR,[Fu]:i.DST_ALPHA,[Ou]:i.ONE_MINUS_SRC_COLOR,[xo]:i.ONE_MINUS_SRC_ALPHA,[Hu]:i.ONE_MINUS_DST_COLOR,[zu]:i.ONE_MINUS_DST_ALPHA,[ku]:i.CONSTANT_COLOR,[Xu]:i.ONE_MINUS_CONSTANT_COLOR,[Wu]:i.CONSTANT_ALPHA,[Gu]:i.ONE_MINUS_CONSTANT_ALPHA};function I(R,ie,V,Y,ce,oe,Pe,ot,vt,Ze){if(R===Bn){v===!0&&(Se(i.BLEND),v=!1);return}if(v===!1&&(se(i.BLEND),v=!0),R!==Pu){if(R!==m||Ze!==y){if((d!==ni||b!==ni)&&(i.blendEquation(i.FUNC_ADD),d=ni,b=ni),Ze)switch(R){case Ei:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ec:i.blendFunc(i.ONE,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case Ei:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ec:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Pc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Rc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}T=null,S=null,D=null,P=null,E.set(0,0,0),N=0,m=R,y=Ze}return}ce=ce||ie,oe=oe||V,Pe=Pe||Y,(ie!==d||ce!==b)&&(i.blendEquationSeparate(ke[ie],ke[ce]),d=ie,b=ce),(V!==T||Y!==S||oe!==D||Pe!==P)&&(i.blendFuncSeparate(at[V],at[Y],at[oe],at[Pe]),T=V,S=Y,D=oe,P=Pe),(ot.equals(E)===!1||vt!==N)&&(i.blendColor(ot.r,ot.g,ot.b,vt),E.copy(ot),N=vt),m=R,y=!1}function Ft(R,ie){R.side===It?Se(i.CULL_FACE):se(i.CULL_FACE);let V=R.side===Pt;ie&&(V=!V),Be(V),R.blending===Ei&&R.transparent===!1?I(Bn):I(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),o.setFunc(R.depthFunc),o.setTest(R.depthTest),o.setMask(R.depthWrite),r.setMask(R.colorWrite);let Y=R.stencilWrite;a.setTest(Y),Y&&(a.setMask(R.stencilWriteMask),a.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),a.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),tt(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?se(i.SAMPLE_ALPHA_TO_COVERAGE):Se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Be(R){M!==R&&(R?i.frontFace(i.CW):i.frontFace(i.CCW),M=R)}function He(R){R!==Tu?(se(i.CULL_FACE),R!==w&&(R===wc?i.cullFace(i.BACK):R===wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Se(i.CULL_FACE),w=R}function Me(R){R!==W&&(k&&i.lineWidth(R),W=R)}function tt(R,ie,V){R?(se(i.POLYGON_OFFSET_FILL),(B!==ie||X!==V)&&(i.polygonOffset(ie,V),B=ie,X=V)):Se(i.POLYGON_OFFSET_FILL)}function ye(R){R?se(i.SCISSOR_TEST):Se(i.SCISSOR_TEST)}function _(R){R===void 0&&(R=i.TEXTURE0+Z-1),ne!==R&&(i.activeTexture(R),ne=R)}function A(R,ie,V){V===void 0&&(ne===null?V=i.TEXTURE0+Z-1:V=ne);let Y=le[V];Y===void 0&&(Y={type:void 0,texture:void 0},le[V]=Y),(Y.type!==R||Y.texture!==ie)&&(ne!==V&&(i.activeTexture(V),ne=V),i.bindTexture(R,ie||ue[R]),Y.type=R,Y.texture=ie)}function O(){let R=le[ne];R!==void 0&&R.type!==void 0&&(i.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function j(){try{i.compressedTexImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Ae(){try{i.texSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function re(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function he(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Xe(){try{i.texStorage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function $(){try{i.texStorage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function fe(){try{i.texImage2D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function be(){try{i.texImage3D.apply(i,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Te(R){Ye.equals(R)===!1&&(i.scissor(R.x,R.y,R.z,R.w),Ye.copy(R))}function de(R){G.equals(R)===!1&&(i.viewport(R.x,R.y,R.z,R.w),G.copy(R))}function Ve(R,ie){let V=l.get(ie);V===void 0&&(V=new WeakMap,l.set(ie,V));let Y=V.get(R);Y===void 0&&(Y=i.getUniformBlockIndex(ie,R.name),V.set(R,Y))}function Ue(R,ie){let Y=l.get(ie).get(R);c.get(ie)!==Y&&(i.uniformBlockBinding(ie,Y,R.__bindingPointIndex),c.set(ie,Y))}function Qe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ne=null,le={},h={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,T=null,S=null,b=null,D=null,P=null,E=new _e(0,0,0),N=0,y=!1,M=null,w=null,W=null,B=null,X=null,Ye.set(0,0,i.canvas.width,i.canvas.height),G.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:se,disable:Se,bindFramebuffer:Ee,drawBuffers:De,useProgram:st,setBlending:I,setMaterial:Ft,setFlipSided:Be,setCullFace:He,setLineWidth:Me,setPolygonOffset:tt,setScissorTest:ye,activeTexture:_,bindTexture:A,unbindTexture:O,compressedTexImage2D:j,compressedTexImage3D:K,texImage2D:fe,texImage3D:be,updateUBOMapping:Ve,uniformBlockBinding:Ue,texStorage2D:Xe,texStorage3D:$,texSubImage2D:q,texSubImage3D:Ae,compressedTexSubImage2D:re,compressedTexSubImage3D:he,scissor:Te,viewport:de,reset:Qe}}function wl(i,e,t,n){let s=Ag(n);switch(t){case Jl:return i*e;case $l:return i*e;case eu:return i*e*2;case Na:return i*e/s.components*s.byteLength;case Da:return i*e/s.components*s.byteLength;case tu:return i*e*2/s.components*s.byteLength;case Oa:return i*e*2/s.components*s.byteLength;case Ql:return i*e*3/s.components*s.byteLength;case Ht:return i*e*4/s.components*s.byteLength;case Fa:return i*e*4/s.components*s.byteLength;case er:case tr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case nr:case ir:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Co:case Uo:return Math.max(i,16)*Math.max(e,8)/4;case Ro:case Lo:return Math.max(i,8)*Math.max(e,8)/2;case Io:case No:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Do:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Oo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Fo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ho:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Vo:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ko:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Xo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Go:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case qo:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Yo:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sr:case Ko:case Jo:return Math.ceil(i/4)*Math.ceil(e/4)*16;case nu:case Qo:return Math.ceil(i/4)*Math.ceil(e/4)*8;case $o:case ea:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ag(i){switch(i){case Mn:case Yl:return{byteLength:1,components:1};case hs:case Zl:case bs:return{byteLength:2,components:1};case Ua:case Ia:return{byteLength:2,components:4};case oi:case La:case Kt:return{byteLength:4,components:1};case Kl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function xg(i,e,t,n,s,r,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ze,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(_,A){return p?new OffscreenCanvas(_,A):fs("canvas")}function v(_,A,O){let j=1,K=ye(_);if((K.width>O||K.height>O)&&(j=O/Math.max(K.width,K.height)),j<1)if(typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&_ instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&_ instanceof ImageBitmap||typeof VideoFrame<"u"&&_ instanceof VideoFrame){let q=Math.floor(j*K.width),Ae=Math.floor(j*K.height);h===void 0&&(h=g(q,Ae));let re=A?g(q,Ae):h;return re.width=q,re.height=Ae,re.getContext("2d").drawImage(_,0,0,q,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+Ae+")."),re}else return"data"in _&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),_;return _}function m(_){return _.generateMipmaps}function d(_){i.generateMipmap(_)}function T(_){return _.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:_.isWebGL3DRenderTarget?i.TEXTURE_3D:_.isWebGLArrayRenderTarget||_.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(_,A,O,j,K=!1){if(_!==null){if(i[_]!==void 0)return i[_];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+_+"'")}let q=A;if(A===i.RED&&(O===i.FLOAT&&(q=i.R32F),O===i.HALF_FLOAT&&(q=i.R16F),O===i.UNSIGNED_BYTE&&(q=i.R8)),A===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.R8UI),O===i.UNSIGNED_SHORT&&(q=i.R16UI),O===i.UNSIGNED_INT&&(q=i.R32UI),O===i.BYTE&&(q=i.R8I),O===i.SHORT&&(q=i.R16I),O===i.INT&&(q=i.R32I)),A===i.RG&&(O===i.FLOAT&&(q=i.RG32F),O===i.HALF_FLOAT&&(q=i.RG16F),O===i.UNSIGNED_BYTE&&(q=i.RG8)),A===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RG8UI),O===i.UNSIGNED_SHORT&&(q=i.RG16UI),O===i.UNSIGNED_INT&&(q=i.RG32UI),O===i.BYTE&&(q=i.RG8I),O===i.SHORT&&(q=i.RG16I),O===i.INT&&(q=i.RG32I)),A===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGB8UI),O===i.UNSIGNED_SHORT&&(q=i.RGB16UI),O===i.UNSIGNED_INT&&(q=i.RGB32UI),O===i.BYTE&&(q=i.RGB8I),O===i.SHORT&&(q=i.RGB16I),O===i.INT&&(q=i.RGB32I)),A===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),O===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),O===i.UNSIGNED_INT&&(q=i.RGBA32UI),O===i.BYTE&&(q=i.RGBA8I),O===i.SHORT&&(q=i.RGBA16I),O===i.INT&&(q=i.RGBA32I)),A===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),A===i.RGBA){let Ae=K?Nr:Fe.getTransfer(j);O===i.FLOAT&&(q=i.RGBA32F),O===i.HALF_FLOAT&&(q=i.RGBA16F),O===i.UNSIGNED_BYTE&&(q=Ae===Je?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function b(_,A){let O;return _?A===null||A===oi||A===Ni?O=i.DEPTH24_STENCIL8:A===Kt?O=i.DEPTH32F_STENCIL8:A===hs&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===oi||A===Ni?O=i.DEPTH_COMPONENT24:A===Kt?O=i.DEPTH_COMPONENT32F:A===hs&&(O=i.DEPTH_COMPONENT16),O}function D(_,A){return m(_)===!0||_.isFramebufferTexture&&_.minFilter!==bt&&_.minFilter!==Mt?Math.log2(Math.max(A.width,A.height))+1:_.mipmaps!==void 0&&_.mipmaps.length>0?_.mipmaps.length:_.isCompressedTexture&&Array.isArray(_.image)?A.mipmaps.length:1}function P(_){let A=_.target;A.removeEventListener("dispose",P),N(A),A.isVideoTexture&&u.delete(A)}function E(_){let A=_.target;A.removeEventListener("dispose",E),M(A)}function N(_){let A=n.get(_);if(A.__webglInit===void 0)return;let O=_.source,j=f.get(O);if(j){let K=j[A.__cacheKey];K.usedTimes--,K.usedTimes===0&&y(_),Object.keys(j).length===0&&f.delete(O)}n.remove(_)}function y(_){let A=n.get(_);i.deleteTexture(A.__webglTexture);let O=_.source,j=f.get(O);delete j[A.__cacheKey],o.memory.textures--}function M(_){let A=n.get(_);if(_.depthTexture&&(_.depthTexture.dispose(),n.remove(_.depthTexture)),_.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let K=0;K<A.__webglFramebuffer[j].length;K++)i.deleteFramebuffer(A.__webglFramebuffer[j][K]);else i.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)i.deleteFramebuffer(A.__webglFramebuffer[j]);else i.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&i.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&i.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&i.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let O=_.textures;for(let j=0,K=O.length;j<K;j++){let q=n.get(O[j]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(O[j])}n.remove(_)}let w=0;function W(){w=0}function B(){let _=w;return _>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+_+" texture units while this GPU supports only "+s.maxTextures),w+=1,_}function X(_){let A=[];return A.push(_.wrapS),A.push(_.wrapT),A.push(_.wrapR||0),A.push(_.magFilter),A.push(_.minFilter),A.push(_.anisotropy),A.push(_.internalFormat),A.push(_.format),A.push(_.type),A.push(_.generateMipmaps),A.push(_.premultiplyAlpha),A.push(_.flipY),A.push(_.unpackAlignment),A.push(_.colorSpace),A.join()}function Z(_,A){let O=n.get(_);if(_.isVideoTexture&&Me(_),_.isRenderTargetTexture===!1&&_.version>0&&O.__version!==_.version){let j=_.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{G(O,_,A);return}}t.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+A)}function k(_,A){let O=n.get(_);if(_.version>0&&O.__version!==_.version){G(O,_,A);return}t.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+A)}function Q(_,A){let O=n.get(_);if(_.version>0&&O.__version!==_.version){G(O,_,A);return}t.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+A)}function H(_,A){let O=n.get(_);if(_.version>0&&O.__version!==_.version){J(O,_,A);return}t.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+A)}let ne={[ri]:i.REPEAT,[An]:i.CLAMP_TO_EDGE,[us]:i.MIRRORED_REPEAT},le={[bt]:i.NEAREST,[Ca]:i.NEAREST_MIPMAP_NEAREST,[Ti]:i.NEAREST_MIPMAP_LINEAR,[Mt]:i.LINEAR,[os]:i.LINEAR_MIPMAP_NEAREST,[tn]:i.LINEAR_MIPMAP_LINEAR},ve={[oh]:i.NEVER,[fh]:i.ALWAYS,[ah]:i.LESS,[ru]:i.LEQUAL,[ch]:i.EQUAL,[hh]:i.GEQUAL,[lh]:i.GREATER,[uh]:i.NOTEQUAL};function Ne(_,A){if(A.type===Kt&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Mt||A.magFilter===os||A.magFilter===Ti||A.magFilter===tn||A.minFilter===Mt||A.minFilter===os||A.minFilter===Ti||A.minFilter===tn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(_,i.TEXTURE_WRAP_S,ne[A.wrapS]),i.texParameteri(_,i.TEXTURE_WRAP_T,ne[A.wrapT]),(_===i.TEXTURE_3D||_===i.TEXTURE_2D_ARRAY)&&i.texParameteri(_,i.TEXTURE_WRAP_R,ne[A.wrapR]),i.texParameteri(_,i.TEXTURE_MAG_FILTER,le[A.magFilter]),i.texParameteri(_,i.TEXTURE_MIN_FILTER,le[A.minFilter]),A.compareFunction&&(i.texParameteri(_,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(_,i.TEXTURE_COMPARE_FUNC,ve[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===bt||A.minFilter!==Ti&&A.minFilter!==tn||A.type===Kt&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||n.get(A).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(_,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),n.get(A).__currentAnisotropy=A.anisotropy}}}function Ye(_,A){let O=!1;_.__webglInit===void 0&&(_.__webglInit=!0,A.addEventListener("dispose",P));let j=A.source,K=f.get(j);K===void 0&&(K={},f.set(j,K));let q=X(A);if(q!==_.__cacheKey){K[q]===void 0&&(K[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,O=!0),K[q].usedTimes++;let Ae=K[_.__cacheKey];Ae!==void 0&&(K[_.__cacheKey].usedTimes--,Ae.usedTimes===0&&y(A)),_.__cacheKey=q,_.__webglTexture=K[q].texture}return O}function G(_,A,O){let j=i.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(j=i.TEXTURE_2D_ARRAY),A.isData3DTexture&&(j=i.TEXTURE_3D);let K=Ye(_,A),q=A.source;t.bindTexture(j,_.__webglTexture,i.TEXTURE0+O);let Ae=n.get(q);if(q.version!==Ae.__version||K===!0){t.activeTexture(i.TEXTURE0+O);let re=Fe.getPrimaries(Fe.workingColorSpace),he=A.colorSpace===Fn?null:Fe.getPrimaries(A.colorSpace),Xe=A.colorSpace===Fn||re===he?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let $=v(A.image,!1,s.maxTextureSize);$=tt(A,$);let fe=r.convert(A.format,A.colorSpace),be=r.convert(A.type),Te=S(A.internalFormat,fe,be,A.colorSpace,A.isVideoTexture);Ne(j,A);let de,Ve=A.mipmaps,Ue=A.isVideoTexture!==!0,Qe=Ae.__version===void 0||K===!0,R=q.dataReady,ie=D(A,$);if(A.isDepthTexture)Te=b(A.format===Di,A.type),Qe&&(Ue?t.texStorage2D(i.TEXTURE_2D,1,Te,$.width,$.height):t.texImage2D(i.TEXTURE_2D,0,Te,$.width,$.height,0,fe,be,null));else if(A.isDataTexture)if(Ve.length>0){Ue&&Qe&&t.texStorage2D(i.TEXTURE_2D,ie,Te,Ve[0].width,Ve[0].height);for(let V=0,Y=Ve.length;V<Y;V++)de=Ve[V],Ue?R&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,de.width,de.height,fe,be,de.data):t.texImage2D(i.TEXTURE_2D,V,Te,de.width,de.height,0,fe,be,de.data);A.generateMipmaps=!1}else Ue?(Qe&&t.texStorage2D(i.TEXTURE_2D,ie,Te,$.width,$.height),R&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,$.width,$.height,fe,be,$.data)):t.texImage2D(i.TEXTURE_2D,0,Te,$.width,$.height,0,fe,be,$.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){Ue&&Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ie,Te,Ve[0].width,Ve[0].height,$.depth);for(let V=0,Y=Ve.length;V<Y;V++)if(de=Ve[V],A.format!==Ht)if(fe!==null)if(Ue){if(R)if(A.layerUpdates.size>0){let ce=wl(de.width,de.height,A.format,A.type);for(let oe of A.layerUpdates){let Pe=de.data.subarray(oe*ce/de.data.BYTES_PER_ELEMENT,(oe+1)*ce/de.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,oe,de.width,de.height,1,fe,Pe)}A.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,de.width,de.height,$.depth,fe,de.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,V,Te,de.width,de.height,$.depth,0,de.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ue?R&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,V,0,0,0,de.width,de.height,$.depth,fe,be,de.data):t.texImage3D(i.TEXTURE_2D_ARRAY,V,Te,de.width,de.height,$.depth,0,fe,be,de.data)}else{Ue&&Qe&&t.texStorage2D(i.TEXTURE_2D,ie,Te,Ve[0].width,Ve[0].height);for(let V=0,Y=Ve.length;V<Y;V++)de=Ve[V],A.format!==Ht?fe!==null?Ue?R&&t.compressedTexSubImage2D(i.TEXTURE_2D,V,0,0,de.width,de.height,fe,de.data):t.compressedTexImage2D(i.TEXTURE_2D,V,Te,de.width,de.height,0,de.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ue?R&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,de.width,de.height,fe,be,de.data):t.texImage2D(i.TEXTURE_2D,V,Te,de.width,de.height,0,fe,be,de.data)}else if(A.isDataArrayTexture)if(Ue){if(Qe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,ie,Te,$.width,$.height,$.depth),R)if(A.layerUpdates.size>0){let V=wl($.width,$.height,A.format,A.type);for(let Y of A.layerUpdates){let ce=$.data.subarray(Y*V/$.data.BYTES_PER_ELEMENT,(Y+1)*V/$.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Y,$.width,$.height,1,fe,be,ce)}A.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,fe,be,$.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Te,$.width,$.height,$.depth,0,fe,be,$.data);else if(A.isData3DTexture)Ue?(Qe&&t.texStorage3D(i.TEXTURE_3D,ie,Te,$.width,$.height,$.depth),R&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,fe,be,$.data)):t.texImage3D(i.TEXTURE_3D,0,Te,$.width,$.height,$.depth,0,fe,be,$.data);else if(A.isFramebufferTexture){if(Qe)if(Ue)t.texStorage2D(i.TEXTURE_2D,ie,Te,$.width,$.height);else{let V=$.width,Y=$.height;for(let ce=0;ce<ie;ce++)t.texImage2D(i.TEXTURE_2D,ce,Te,V,Y,0,fe,be,null),V>>=1,Y>>=1}}else if(Ve.length>0){if(Ue&&Qe){let V=ye(Ve[0]);t.texStorage2D(i.TEXTURE_2D,ie,Te,V.width,V.height)}for(let V=0,Y=Ve.length;V<Y;V++)de=Ve[V],Ue?R&&t.texSubImage2D(i.TEXTURE_2D,V,0,0,fe,be,de):t.texImage2D(i.TEXTURE_2D,V,Te,fe,be,de);A.generateMipmaps=!1}else if(Ue){if(Qe){let V=ye($);t.texStorage2D(i.TEXTURE_2D,ie,Te,V.width,V.height)}R&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,fe,be,$)}else t.texImage2D(i.TEXTURE_2D,0,Te,fe,be,$);m(A)&&d(j),Ae.__version=q.version,A.onUpdate&&A.onUpdate(A)}_.__version=A.version}function J(_,A,O){if(A.image.length!==6)return;let j=Ye(_,A),K=A.source;t.bindTexture(i.TEXTURE_CUBE_MAP,_.__webglTexture,i.TEXTURE0+O);let q=n.get(K);if(K.version!==q.__version||j===!0){t.activeTexture(i.TEXTURE0+O);let Ae=Fe.getPrimaries(Fe.workingColorSpace),re=A.colorSpace===Fn?null:Fe.getPrimaries(A.colorSpace),he=A.colorSpace===Fn||Ae===re?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,A.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,A.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);let Xe=A.isCompressedTexture||A.image[0].isCompressedTexture,$=A.image[0]&&A.image[0].isDataTexture,fe=[];for(let Y=0;Y<6;Y++)!Xe&&!$?fe[Y]=v(A.image[Y],!0,s.maxCubemapSize):fe[Y]=$?A.image[Y].image:A.image[Y],fe[Y]=tt(A,fe[Y]);let be=fe[0],Te=r.convert(A.format,A.colorSpace),de=r.convert(A.type),Ve=S(A.internalFormat,Te,de,A.colorSpace),Ue=A.isVideoTexture!==!0,Qe=q.__version===void 0||j===!0,R=K.dataReady,ie=D(A,be);Ne(i.TEXTURE_CUBE_MAP,A);let V;if(Xe){Ue&&Qe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Ve,be.width,be.height);for(let Y=0;Y<6;Y++){V=fe[Y].mipmaps;for(let ce=0;ce<V.length;ce++){let oe=V[ce];A.format!==Ht?Te!==null?Ue?R&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce,0,0,oe.width,oe.height,Te,oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce,Ve,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ue?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce,0,0,oe.width,oe.height,Te,de,oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce,Ve,oe.width,oe.height,0,Te,de,oe.data)}}}else{if(V=A.mipmaps,Ue&&Qe){V.length>0&&ie++;let Y=ye(fe[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,ie,Ve,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if($){Ue?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,fe[Y].width,fe[Y].height,Te,de,fe[Y].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ve,fe[Y].width,fe[Y].height,0,Te,de,fe[Y].data);for(let ce=0;ce<V.length;ce++){let Pe=V[ce].image[Y].image;Ue?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce+1,0,0,Pe.width,Pe.height,Te,de,Pe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce+1,Ve,Pe.width,Pe.height,0,Te,de,Pe.data)}}else{Ue?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Te,de,fe[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,Ve,Te,de,fe[Y]);for(let ce=0;ce<V.length;ce++){let oe=V[ce];Ue?R&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce+1,0,0,Te,de,oe.image[Y]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ce+1,Ve,Te,de,oe.image[Y])}}}m(A)&&d(i.TEXTURE_CUBE_MAP),q.__version=K.version,A.onUpdate&&A.onUpdate(A)}_.__version=A.version}function ue(_,A,O,j,K,q){let Ae=r.convert(O.format,O.colorSpace),re=r.convert(O.type),he=S(O.internalFormat,Ae,re,O.colorSpace),Xe=n.get(A),$=n.get(O);if($.__renderTarget=A,!Xe.__hasExternalTextures){let fe=Math.max(1,A.width>>q),be=Math.max(1,A.height>>q);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?t.texImage3D(K,q,he,fe,be,A.depth,0,Ae,re,null):t.texImage2D(K,q,he,fe,be,0,Ae,re,null)}t.bindFramebuffer(i.FRAMEBUFFER,_),He(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,j,K,$.__webglTexture,0,Be(A)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,j,K,$.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function se(_,A,O){if(i.bindRenderbuffer(i.RENDERBUFFER,_),A.depthBuffer){let j=A.depthTexture,K=j&&j.isDepthTexture?j.type:null,q=b(A.stencilBuffer,K),Ae=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=Be(A);He(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,re,q,A.width,A.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,re,q,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,q,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,_)}else{let j=A.textures;for(let K=0;K<j.length;K++){let q=j[K],Ae=r.convert(q.format,q.colorSpace),re=r.convert(q.type),he=S(q.internalFormat,Ae,re,q.colorSpace),Xe=Be(A);O&&He(A)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,he,A.width,A.height):He(A)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,he,A.width,A.height):i.renderbufferStorage(i.RENDERBUFFER,he,A.width,A.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(_,A){if(A&&A.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,_),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let j=n.get(A.depthTexture);j.__renderTarget=A,(!j.__webglTexture||A.depthTexture.image.width!==A.width||A.depthTexture.image.height!==A.height)&&(A.depthTexture.image.width=A.width,A.depthTexture.image.height=A.height,A.depthTexture.needsUpdate=!0),Z(A.depthTexture,0);let K=j.__webglTexture,q=Be(A);if(A.depthTexture.format===Pi)He(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(A.depthTexture.format===Di)He(A)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Ee(_){let A=n.get(_),O=_.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==_.depthTexture){let j=_.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),j){let K=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,j.removeEventListener("dispose",K)};j.addEventListener("dispose",K),A.__depthDisposeCallback=K}A.__boundDepthTexture=j}if(_.depthTexture&&!A.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Se(A.__webglFramebuffer,_)}else if(O){A.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer[j]),A.__webglDepthbuffer[j]===void 0)A.__webglDepthbuffer[j]=i.createRenderbuffer(),se(A.__webglDepthbuffer[j],_,!1);else{let K=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=A.__webglDepthbuffer[j];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=i.createRenderbuffer(),se(A.__webglDepthbuffer,_,!1);else{let j=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=A.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,K)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function De(_,A,O){let j=n.get(_);A!==void 0&&ue(j.__webglFramebuffer,_,_.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&Ee(_)}function st(_){let A=_.texture,O=n.get(_),j=n.get(A);_.addEventListener("dispose",E);let K=_.textures,q=_.isWebGLCubeRenderTarget===!0,Ae=K.length>1;if(Ae||(j.__webglTexture===void 0&&(j.__webglTexture=i.createTexture()),j.__version=A.version,o.memory.textures++),q){O.__webglFramebuffer=[];for(let re=0;re<6;re++)if(A.mipmaps&&A.mipmaps.length>0){O.__webglFramebuffer[re]=[];for(let he=0;he<A.mipmaps.length;he++)O.__webglFramebuffer[re][he]=i.createFramebuffer()}else O.__webglFramebuffer[re]=i.createFramebuffer()}else{if(A.mipmaps&&A.mipmaps.length>0){O.__webglFramebuffer=[];for(let re=0;re<A.mipmaps.length;re++)O.__webglFramebuffer[re]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let re=0,he=K.length;re<he;re++){let Xe=n.get(K[re]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(_.samples>0&&He(_)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let re=0;re<K.length;re++){let he=K[re];O.__webglColorRenderbuffer[re]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[re]);let Xe=r.convert(he.format,he.colorSpace),$=r.convert(he.type),fe=S(he.internalFormat,Xe,$,he.colorSpace,_.isXRRenderTarget===!0),be=Be(_);i.renderbufferStorageMultisample(i.RENDERBUFFER,be,fe,_.width,_.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+re,i.RENDERBUFFER,O.__webglColorRenderbuffer[re])}i.bindRenderbuffer(i.RENDERBUFFER,null),_.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),se(O.__webglDepthRenderbuffer,_,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,j.__webglTexture),Ne(i.TEXTURE_CUBE_MAP,A);for(let re=0;re<6;re++)if(A.mipmaps&&A.mipmaps.length>0)for(let he=0;he<A.mipmaps.length;he++)ue(O.__webglFramebuffer[re][he],_,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,he);else ue(O.__webglFramebuffer[re],_,A,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+re,0);m(A)&&d(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let re=0,he=K.length;re<he;re++){let Xe=K[re],$=n.get(Xe);t.bindTexture(i.TEXTURE_2D,$.__webglTexture),Ne(i.TEXTURE_2D,Xe),ue(O.__webglFramebuffer,_,Xe,i.COLOR_ATTACHMENT0+re,i.TEXTURE_2D,0),m(Xe)&&d(i.TEXTURE_2D)}t.unbindTexture()}else{let re=i.TEXTURE_2D;if((_.isWebGL3DRenderTarget||_.isWebGLArrayRenderTarget)&&(re=_.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(re,j.__webglTexture),Ne(re,A),A.mipmaps&&A.mipmaps.length>0)for(let he=0;he<A.mipmaps.length;he++)ue(O.__webglFramebuffer[he],_,A,i.COLOR_ATTACHMENT0,re,he);else ue(O.__webglFramebuffer,_,A,i.COLOR_ATTACHMENT0,re,0);m(A)&&d(re),t.unbindTexture()}_.depthBuffer&&Ee(_)}function ke(_){let A=_.textures;for(let O=0,j=A.length;O<j;O++){let K=A[O];if(m(K)){let q=T(_),Ae=n.get(K).__webglTexture;t.bindTexture(q,Ae),d(q),t.unbindTexture()}}}let at=[],I=[];function Ft(_){if(_.samples>0){if(He(_)===!1){let A=_.textures,O=_.width,j=_.height,K=i.COLOR_BUFFER_BIT,q=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(_),re=A.length>1;if(re)for(let he=0;he<A.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let he=0;he<A.length;he++){if(_.resolveDepthBuffer&&(_.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),_.stencilBuffer&&_.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),re){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[he]);let Xe=n.get(A[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,O,j,0,0,O,j,K,i.NEAREST),c===!0&&(at.length=0,I.length=0,at.push(i.COLOR_ATTACHMENT0+he),_.depthBuffer&&_.resolveDepthBuffer===!1&&(at.push(q),I.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,at))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),re)for(let he=0;he<A.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[he]);let Xe=n.get(A[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(_.depthBuffer&&_.resolveDepthBuffer===!1&&c){let A=_.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[A])}}}function Be(_){return Math.min(s.maxSamples,_.samples)}function He(_){let A=n.get(_);return _.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Me(_){let A=o.render.frame;u.get(_)!==A&&(u.set(_,A),_.update())}function tt(_,A){let O=_.colorSpace,j=_.format,K=_.type;return _.isCompressedTexture===!0||_.isVideoTexture===!0||O!==St&&O!==Fn&&(Fe.getTransfer(O)===Je?(j!==Ht||K!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),A}function ye(_){return typeof HTMLImageElement<"u"&&_ instanceof HTMLImageElement?(l.width=_.naturalWidth||_.width,l.height=_.naturalHeight||_.height):typeof VideoFrame<"u"&&_ instanceof VideoFrame?(l.width=_.displayWidth,l.height=_.displayHeight):(l.width=_.width,l.height=_.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=W,this.setTexture2D=Z,this.setTexture2DArray=k,this.setTexture3D=Q,this.setTextureCube=H,this.rebindTextures=De,this.setupRenderTarget=st,this.updateRenderTargetMipmap=ke,this.updateMultisampleRenderTarget=Ft,this.setupDepthRenderbuffer=Ee,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=He}function yg(i,e){function t(n,s=Fn){let r,o=Fe.getTransfer(s);if(n===Mn)return i.UNSIGNED_BYTE;if(n===Ua)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ia)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Kl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Yl)return i.BYTE;if(n===Zl)return i.SHORT;if(n===hs)return i.UNSIGNED_SHORT;if(n===La)return i.INT;if(n===oi)return i.UNSIGNED_INT;if(n===Kt)return i.FLOAT;if(n===bs)return i.HALF_FLOAT;if(n===Jl)return i.ALPHA;if(n===Ql)return i.RGB;if(n===Ht)return i.RGBA;if(n===$l)return i.LUMINANCE;if(n===eu)return i.LUMINANCE_ALPHA;if(n===Pi)return i.DEPTH_COMPONENT;if(n===Di)return i.DEPTH_STENCIL;if(n===Na)return i.RED;if(n===Da)return i.RED_INTEGER;if(n===tu)return i.RG;if(n===Oa)return i.RG_INTEGER;if(n===Fa)return i.RGBA_INTEGER;if(n===er||n===tr||n===nr||n===ir)if(o===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===er)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===er)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===tr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===nr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ir)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ro||n===Co||n===Lo||n===Uo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ro)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Io||n===No||n===Do)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Io||n===No)return o===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Do)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Oo||n===Fo||n===zo||n===Bo||n===Ho||n===Vo||n===ko||n===Xo||n===Wo||n===Go||n===qo||n===jo||n===Yo||n===Zo)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Oo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Fo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===zo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ho)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Vo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ko)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Xo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Wo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Go)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===qo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===jo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Yo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sr||n===Ko||n===Jo)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sr)return o===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nu||n===Qo||n===$o||n===ea)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===sr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===ea)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ni?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ma=class extends mt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},nn=class extends rt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Mg={type:"move"},ls=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),d=this._getHandJoint(l,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&f>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&f<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Mg)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},bg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sg=`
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

}`,ga=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){let s=new gt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new an({vertexShader:bg,fragmentShader:Sg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new dr(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},va=class extends Vn{constructor(e,t){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,u=null,h=null,f=null,p=null,g=null,v=new ga,m=t.getContextAttributes(),d=null,T=null,S=[],b=[],D=new ze,P=null,E=new mt;E.viewport=new Ge;let N=new mt;N.viewport=new Ge;let y=[E,N],M=new ma,w=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(G){let J=S[G];return J===void 0&&(J=new ls,S[G]=J),J.getTargetRaySpace()},this.getControllerGrip=function(G){let J=S[G];return J===void 0&&(J=new ls,S[G]=J),J.getGripSpace()},this.getHand=function(G){let J=S[G];return J===void 0&&(J=new ls,S[G]=J),J.getHandSpace()};function B(G){let J=b.indexOf(G.inputSource);if(J===-1)return;let ue=S[J];ue!==void 0&&(ue.update(G.inputSource,G.frame,l||o),ue.dispatchEvent({type:G.type,data:G.inputSource}))}function X(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",X),s.removeEventListener("inputsourceschange",Z);for(let G=0;G<S.length;G++){let J=b[G];J!==null&&(b[G]=null,S[G].disconnect(J))}w=null,W=null,v.reset(),e.setRenderTarget(d),p=null,f=null,h=null,s=null,T=null,Ye.stop(),n.isPresenting=!1,e.setPixelRatio(P),e.setSize(D.width,D.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(G){r=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(G){a=G,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(G){l=G},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(G){if(s=G,s!==null){if(d=e.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",X),s.addEventListener("inputsourceschange",Z),m.xrCompatible!==!0&&await t.makeXRCompatible(),P=e.getPixelRatio(),e.getSize(D),s.renderState.layers===void 0){let J={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,J),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),T=new bn(p.framebufferWidth,p.framebufferHeight,{format:Ht,type:Mn,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil})}else{let J=null,ue=null,se=null;m.depth&&(se=m.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,J=m.stencil?Di:Pi,ue=m.stencil?Ni:oi);let Se={colorFormat:t.RGBA8,depthFormat:se,scaleFactor:r};h=new XRWebGLBinding(s,t),f=h.createProjectionLayer(Se),s.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),T=new bn(f.textureWidth,f.textureHeight,{format:Ht,type:Mn,depthTexture:new mr(f.textureWidth,f.textureHeight,ue,void 0,void 0,void 0,void 0,void 0,void 0,J),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Ye.setContext(s),Ye.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Z(G){for(let J=0;J<G.removed.length;J++){let ue=G.removed[J],se=b.indexOf(ue);se>=0&&(b[se]=null,S[se].disconnect(ue))}for(let J=0;J<G.added.length;J++){let ue=G.added[J],se=b.indexOf(ue);if(se===-1){for(let Ee=0;Ee<S.length;Ee++)if(Ee>=b.length){b.push(ue),se=Ee;break}else if(b[Ee]===null){b[Ee]=ue,se=Ee;break}if(se===-1)break}let Se=S[se];Se&&Se.connect(ue)}}let k=new U,Q=new U;function H(G,J,ue){k.setFromMatrixPosition(J.matrixWorld),Q.setFromMatrixPosition(ue.matrixWorld);let se=k.distanceTo(Q),Se=J.projectionMatrix.elements,Ee=ue.projectionMatrix.elements,De=Se[14]/(Se[10]-1),st=Se[14]/(Se[10]+1),ke=(Se[9]+1)/Se[5],at=(Se[9]-1)/Se[5],I=(Se[8]-1)/Se[0],Ft=(Ee[8]+1)/Ee[0],Be=De*I,He=De*Ft,Me=se/(-I+Ft),tt=Me*-I;if(J.matrixWorld.decompose(G.position,G.quaternion,G.scale),G.translateX(tt),G.translateZ(Me),G.matrixWorld.compose(G.position,G.quaternion,G.scale),G.matrixWorldInverse.copy(G.matrixWorld).invert(),Se[10]===-1)G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse);else{let ye=De+Me,_=st+Me,A=Be-tt,O=He+(se-tt),j=ke*st/_*ye,K=at*st/_*ye;G.projectionMatrix.makePerspective(A,O,j,K,ye,_),G.projectionMatrixInverse.copy(G.projectionMatrix).invert()}}function ne(G,J){J===null?G.matrixWorld.copy(G.matrix):G.matrixWorld.multiplyMatrices(J.matrixWorld,G.matrix),G.matrixWorldInverse.copy(G.matrixWorld).invert()}this.updateCamera=function(G){if(s===null)return;let J=G.near,ue=G.far;v.texture!==null&&(v.depthNear>0&&(J=v.depthNear),v.depthFar>0&&(ue=v.depthFar)),M.near=N.near=E.near=J,M.far=N.far=E.far=ue,(w!==M.near||W!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),w=M.near,W=M.far),E.layers.mask=G.layers.mask|2,N.layers.mask=G.layers.mask|4,M.layers.mask=E.layers.mask|N.layers.mask;let se=G.parent,Se=M.cameras;ne(M,se);for(let Ee=0;Ee<Se.length;Ee++)ne(Se[Ee],se);Se.length===2?H(M,E,N):M.projectionMatrix.copy(E.projectionMatrix),le(G,M,se)};function le(G,J,ue){ue===null?G.matrix.copy(J.matrixWorld):(G.matrix.copy(ue.matrixWorld),G.matrix.invert(),G.matrix.multiply(J.matrixWorld)),G.matrix.decompose(G.position,G.quaternion,G.scale),G.updateMatrixWorld(!0),G.projectionMatrix.copy(J.projectionMatrix),G.projectionMatrixInverse.copy(J.projectionMatrixInverse),G.isPerspectiveCamera&&(G.fov=zi*2*Math.atan(1/G.projectionMatrix.elements[5]),G.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(G){c=G,f!==null&&(f.fixedFoveation=G),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=G)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let ve=null;function Ne(G,J){if(u=J.getViewerPose(l||o),g=J,u!==null){let ue=u.views;p!==null&&(e.setRenderTargetFramebuffer(T,p.framebuffer),e.setRenderTarget(T));let se=!1;ue.length!==M.cameras.length&&(M.cameras.length=0,se=!0);for(let Ee=0;Ee<ue.length;Ee++){let De=ue[Ee],st=null;if(p!==null)st=p.getViewport(De);else{let at=h.getViewSubImage(f,De);st=at.viewport,Ee===0&&(e.setRenderTargetTextures(T,at.colorTexture,f.ignoreDepthValues?void 0:at.depthStencilTexture),e.setRenderTarget(T))}let ke=y[Ee];ke===void 0&&(ke=new mt,ke.layers.enable(Ee),ke.viewport=new Ge,y[Ee]=ke),ke.matrix.fromArray(De.transform.matrix),ke.matrix.decompose(ke.position,ke.quaternion,ke.scale),ke.projectionMatrix.fromArray(De.projectionMatrix),ke.projectionMatrixInverse.copy(ke.projectionMatrix).invert(),ke.viewport.set(st.x,st.y,st.width,st.height),Ee===0&&(M.matrix.copy(ke.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),se===!0&&M.cameras.push(ke)}let Se=s.enabledFeatures;if(Se&&Se.includes("depth-sensing")){let Ee=h.getDepthInformation(ue[0]);Ee&&Ee.isValid&&Ee.texture&&v.init(e,Ee,s.renderState)}}for(let ue=0;ue<S.length;ue++){let se=b[ue],Se=S[ue];se!==null&&Se!==void 0&&Se.update(se,J,l||o)}ve&&ve(G,J),J.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:J}),g=null}let Ye=new uu;Ye.setAnimationLoop(Ne),this.setAnimationLoop=function(G){ve=G},this.dispose=function(){}}},ei=new rn,_g=new Le;function Tg(i,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,lu(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,T,S,b){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),h(m,d)):d.isMeshPhongMaterial?(r(m,d),u(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,b)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?c(m,d,T,S):d.isSpriteMaterial?l(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Pt&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Pt&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let T=e.get(d),S=T.envMap,b=T.envMapRotation;S&&(m.envMap.value=S,ei.copy(b),ei.x*=-1,ei.y*=-1,ei.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(ei.y*=-1,ei.z*=-1),m.envMapRotation.value.setFromMatrix4(_g.makeRotationFromEuler(ei)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function c(m,d,T,S){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*T,m.scale.value=S*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function l(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,T){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Pt&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=T.texture,m.transmissionSamplerSize.value.set(T.width,T.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let T=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(T.matrixWorld),m.nearDistance.value=T.shadow.camera.near,m.farDistance.value=T.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function wg(i,e,t,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(T,S){let b=S.program;n.uniformBlockBinding(T,b)}function l(T,S){let b=s[T.id];b===void 0&&(g(T),b=u(T),s[T.id]=b,T.addEventListener("dispose",m));let D=S.program;n.updateUBOMapping(T,D);let P=e.render.frame;r[T.id]!==P&&(f(T),r[T.id]=P)}function u(T){let S=h();T.__bindingPointIndex=S;let b=i.createBuffer(),D=T.__size,P=T.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,D,P),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,S,b),b}function h(){for(let T=0;T<a;T++)if(o.indexOf(T)===-1)return o.push(T),T;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(T){let S=s[T.id],b=T.uniforms,D=T.__cache;i.bindBuffer(i.UNIFORM_BUFFER,S);for(let P=0,E=b.length;P<E;P++){let N=Array.isArray(b[P])?b[P]:[b[P]];for(let y=0,M=N.length;y<M;y++){let w=N[y];if(p(w,P,y,D)===!0){let W=w.__offset,B=Array.isArray(w.value)?w.value:[w.value],X=0;for(let Z=0;Z<B.length;Z++){let k=B[Z],Q=v(k);typeof k=="number"||typeof k=="boolean"?(w.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,W+X,w.__data)):k.isMatrix3?(w.__data[0]=k.elements[0],w.__data[1]=k.elements[1],w.__data[2]=k.elements[2],w.__data[3]=0,w.__data[4]=k.elements[3],w.__data[5]=k.elements[4],w.__data[6]=k.elements[5],w.__data[7]=0,w.__data[8]=k.elements[6],w.__data[9]=k.elements[7],w.__data[10]=k.elements[8],w.__data[11]=0):(k.toArray(w.__data,X),X+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,W,w.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(T,S,b,D){let P=T.value,E=S+"_"+b;if(D[E]===void 0)return typeof P=="number"||typeof P=="boolean"?D[E]=P:D[E]=P.clone(),!0;{let N=D[E];if(typeof P=="number"||typeof P=="boolean"){if(N!==P)return D[E]=P,!0}else if(N.equals(P)===!1)return N.copy(P),!0}return!1}function g(T){let S=T.uniforms,b=0,D=16;for(let E=0,N=S.length;E<N;E++){let y=Array.isArray(S[E])?S[E]:[S[E]];for(let M=0,w=y.length;M<w;M++){let W=y[M],B=Array.isArray(W.value)?W.value:[W.value];for(let X=0,Z=B.length;X<Z;X++){let k=B[X],Q=v(k),H=b%D,ne=H%Q.boundary,le=H+ne;b+=ne,le!==0&&D-le<Q.storage&&(b+=D-le),W.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=b,b+=Q.storage}}}let P=b%D;return P>0&&(b+=D-P),T.__size=b,T.__cache={},this}function v(T){let S={boundary:0,storage:0};return typeof T=="number"||typeof T=="boolean"?(S.boundary=4,S.storage=4):T.isVector2?(S.boundary=8,S.storage=8):T.isVector3||T.isColor?(S.boundary=16,S.storage=12):T.isVector4?(S.boundary=16,S.storage=16):T.isMatrix3?(S.boundary=48,S.storage=48):T.isMatrix4?(S.boundary=64,S.storage=64):T.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",T),S}function m(T){let S=T.target;S.removeEventListener("dispose",m);let b=o.indexOf(S.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function d(){for(let T in s)i.deleteBuffer(s[T]);o=[],s={},r={}}return{bind:c,update:l,dispose:d}}var gr=class{constructor(e={}){let{canvas:t=Rh(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reverseDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,T=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=lt,this.toneMapping=Hn,this.toneMappingExposure=1;let b=this,D=!1,P=0,E=0,N=null,y=-1,M=null,w=new Ge,W=new Ge,B=null,X=new _e(0),Z=0,k=t.width,Q=t.height,H=1,ne=null,le=null,ve=new Ge(0,0,k,Q),Ne=new Ge(0,0,k,Q),Ye=!1,G=new ps,J=!1,ue=!1,se=new Le,Se=new Le,Ee=new U,De=new Ge,st={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function at(){return N===null?H:1}let I=n;function Ft(x,C){return t.getContext(x,C)}try{let x={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",Y,!1),t.addEventListener("webglcontextrestored",ce,!1),t.addEventListener("webglcontextcreationerror",oe,!1),I===null){let C="webgl2";if(I=Ft(C,x),I===null)throw Ft(C)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let Be,He,Me,tt,ye,_,A,O,j,K,q,Ae,re,he,Xe,$,fe,be,Te,de,Ve,Ue,Qe,R;function ie(){Be=new kp(I),Be.init(),Ue=new yg(I,Be),He=new Op(I,Be,e,Ue),Me=new vg(I,Be),He.reverseDepthBuffer&&f&&Me.buffers.depth.setReversed(!0),tt=new Gp(I),ye=new sg,_=new xg(I,Be,Me,ye,He,Ue,tt),A=new zp(b),O=new Vp(b),j=new Jh(I),Qe=new Np(I,j),K=new Xp(I,j,tt,Qe),q=new jp(I,K,j,tt),Te=new qp(I,He,_),$=new Fp(ye),Ae=new ig(b,A,O,Be,He,Qe,$),re=new Tg(b,ye),he=new og,Xe=new fg(Be),be=new Ip(b,A,O,Me,q,p,c),fe=new mg(b,q,He),R=new wg(I,tt,He,Me),de=new Dp(I,Be,tt),Ve=new Wp(I,Be,tt),tt.programs=Ae.programs,b.capabilities=He,b.extensions=Be,b.properties=ye,b.renderLists=he,b.shadowMap=fe,b.state=Me,b.info=tt}ie();let V=new va(b,I);this.xr=V,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let x=Be.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=Be.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(x){x!==void 0&&(H=x,this.setSize(k,Q,!1))},this.getSize=function(x){return x.set(k,Q)},this.setSize=function(x,C,F=!0){if(V.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=x,Q=C,t.width=Math.floor(x*H),t.height=Math.floor(C*H),F===!0&&(t.style.width=x+"px",t.style.height=C+"px"),this.setViewport(0,0,x,C)},this.getDrawingBufferSize=function(x){return x.set(k*H,Q*H).floor()},this.setDrawingBufferSize=function(x,C,F){k=x,Q=C,H=F,t.width=Math.floor(x*F),t.height=Math.floor(C*F),this.setViewport(0,0,x,C)},this.getCurrentViewport=function(x){return x.copy(w)},this.getViewport=function(x){return x.copy(ve)},this.setViewport=function(x,C,F,z){x.isVector4?ve.set(x.x,x.y,x.z,x.w):ve.set(x,C,F,z),Me.viewport(w.copy(ve).multiplyScalar(H).round())},this.getScissor=function(x){return x.copy(Ne)},this.setScissor=function(x,C,F,z){x.isVector4?Ne.set(x.x,x.y,x.z,x.w):Ne.set(x,C,F,z),Me.scissor(W.copy(Ne).multiplyScalar(H).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(x){Me.setScissorTest(Ye=x)},this.setOpaqueSort=function(x){ne=x},this.setTransparentSort=function(x){le=x},this.getClearColor=function(x){return x.copy(be.getClearColor())},this.setClearColor=function(){be.setClearColor.apply(be,arguments)},this.getClearAlpha=function(){return be.getClearAlpha()},this.setClearAlpha=function(){be.setClearAlpha.apply(be,arguments)},this.clear=function(x=!0,C=!0,F=!0){let z=0;if(x){let L=!1;if(N!==null){let ee=N.texture.format;L=ee===Fa||ee===Oa||ee===Da}if(L){let ee=N.texture.type,ae=ee===Mn||ee===oi||ee===hs||ee===Ni||ee===Ua||ee===Ia,pe=be.getClearColor(),me=be.getClearAlpha(),we=pe.r,Re=pe.g,ge=pe.b;ae?(g[0]=we,g[1]=Re,g[2]=ge,g[3]=me,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=we,v[1]=Re,v[2]=ge,v[3]=me,I.clearBufferiv(I.COLOR,0,v))}else z|=I.COLOR_BUFFER_BIT}C&&(z|=I.DEPTH_BUFFER_BIT),F&&(z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Y,!1),t.removeEventListener("webglcontextrestored",ce,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),he.dispose(),Xe.dispose(),ye.dispose(),A.dispose(),O.dispose(),q.dispose(),Qe.dispose(),R.dispose(),Ae.dispose(),V.dispose(),V.removeEventListener("sessionstart",Ac),V.removeEventListener("sessionend",xc),Yn.stop()};function Y(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function ce(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let x=tt.autoReset,C=fe.enabled,F=fe.autoUpdate,z=fe.needsUpdate,L=fe.type;ie(),tt.autoReset=x,fe.enabled=C,fe.autoUpdate=F,fe.needsUpdate=z,fe.type=L}function oe(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function Pe(x){let C=x.target;C.removeEventListener("dispose",Pe),ot(C)}function ot(x){vt(x),ye.remove(x)}function vt(x){let C=ye.get(x).programs;C!==void 0&&(C.forEach(function(F){Ae.releaseProgram(F)}),x.isShaderMaterial&&Ae.releaseShaderCache(x))}this.renderBufferDirect=function(x,C,F,z,L,ee){C===null&&(C=st);let ae=L.isMesh&&L.matrixWorld.determinant()<0,pe=bu(x,C,F,z,L);Me.setMaterial(z,ae);let me=F.index,we=1;if(z.wireframe===!0){if(me=K.getWireframeAttribute(F),me===void 0)return;we=2}let Re=F.drawRange,ge=F.attributes.position,We=Re.start*we,$e=(Re.start+Re.count)*we;ee!==null&&(We=Math.max(We,ee.start*we),$e=Math.min($e,(ee.start+ee.count)*we)),me!==null?(We=Math.max(We,0),$e=Math.min($e,me.count)):ge!=null&&(We=Math.max(We,0),$e=Math.min($e,ge.count));let nt=$e-We;if(nt<0||nt===1/0)return;Qe.setup(L,z,pe,F,me);let Et,qe=de;if(me!==null&&(Et=j.get(me),qe=Ve,qe.setIndex(Et)),L.isMesh)z.wireframe===!0?(Me.setLineWidth(z.wireframeLinewidth*at()),qe.setMode(I.LINES)):qe.setMode(I.TRIANGLES);else if(L.isLine){let xe=z.linewidth;xe===void 0&&(xe=1),Me.setLineWidth(xe*at()),L.isLineSegments?qe.setMode(I.LINES):L.isLineLoop?qe.setMode(I.LINE_LOOP):qe.setMode(I.LINE_STRIP)}else L.isPoints?qe.setMode(I.POINTS):L.isSprite&&qe.setMode(I.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)qe.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Be.get("WEBGL_multi_draw"))qe.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let xe=L._multiDrawStarts,ln=L._multiDrawCounts,je=L._multiDrawCount,Gt=me?j.get(me).bytesPerElement:1,li=ye.get(z).currentProgram.getUniforms();for(let Ct=0;Ct<je;Ct++)li.setValue(I,"_gl_DrawID",Ct),qe.render(xe[Ct]/Gt,ln[Ct])}else if(L.isInstancedMesh)qe.renderInstances(We,nt,L.count);else if(F.isInstancedBufferGeometry){let xe=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,ln=Math.min(F.instanceCount,xe);qe.renderInstances(We,nt,ln)}else qe.render(We,nt)};function Ze(x,C,F){x.transparent===!0&&x.side===It&&x.forceSinglePass===!1?(x.side=Pt,x.needsUpdate=!0,ws(x,C,F),x.side=sn,x.needsUpdate=!0,ws(x,C,F),x.side=It):ws(x,C,F)}this.compile=function(x,C,F=null){F===null&&(F=x),d=Xe.get(F),d.init(C),S.push(d),F.traverseVisible(function(L){L.isLight&&L.layers.test(C.layers)&&(d.pushLight(L),L.castShadow&&d.pushShadow(L))}),x!==F&&x.traverseVisible(function(L){L.isLight&&L.layers.test(C.layers)&&(d.pushLight(L),L.castShadow&&d.pushShadow(L))}),d.setupLights();let z=new Set;return x.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let ee=L.material;if(ee)if(Array.isArray(ee))for(let ae=0;ae<ee.length;ae++){let pe=ee[ae];Ze(pe,F,L),z.add(pe)}else Ze(ee,F,L),z.add(ee)}),S.pop(),d=null,z},this.compileAsync=function(x,C,F=null){let z=this.compile(x,C,F);return new Promise(L=>{function ee(){if(z.forEach(function(ae){ye.get(ae).currentProgram.isReady()&&z.delete(ae)}),z.size===0){L(x);return}setTimeout(ee,10)}Be.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let Wt=null;function cn(x){Wt&&Wt(x)}function Ac(){Yn.stop()}function xc(){Yn.start()}let Yn=new uu;Yn.setAnimationLoop(cn),typeof self<"u"&&Yn.setContext(self),this.setAnimationLoop=function(x){Wt=x,V.setAnimationLoop(x),x===null?Yn.stop():Yn.start()},V.addEventListener("sessionstart",Ac),V.addEventListener("sessionend",xc),this.render=function(x,C){if(C!==void 0&&C.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),C.parent===null&&C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.enabled===!0&&V.isPresenting===!0&&(V.cameraAutoUpdate===!0&&V.updateCamera(C),C=V.getCamera()),x.isScene===!0&&x.onBeforeRender(b,x,C,N),d=Xe.get(x,S.length),d.init(C),S.push(d),Se.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),G.setFromProjectionMatrix(Se),ue=this.localClippingEnabled,J=$.init(this.clippingPlanes,ue),m=he.get(x,T.length),m.init(),T.push(m),V.enabled===!0&&V.isPresenting===!0){let ee=b.xr.getDepthSensingMesh();ee!==null&&zr(ee,C,-1/0,b.sortObjects)}zr(x,C,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(ne,le),ke=V.enabled===!1||V.isPresenting===!1||V.hasDepthSensing()===!1,ke&&be.addToRenderList(m,x),this.info.render.frame++,J===!0&&$.beginShadows();let F=d.state.shadowsArray;fe.render(F,x,C),J===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,L=m.transmissive;if(d.setupLights(),C.isArrayCamera){let ee=C.cameras;if(L.length>0)for(let ae=0,pe=ee.length;ae<pe;ae++){let me=ee[ae];Mc(z,L,x,me)}ke&&be.render(x);for(let ae=0,pe=ee.length;ae<pe;ae++){let me=ee[ae];yc(m,x,me,me.viewport)}}else L.length>0&&Mc(z,L,x,C),ke&&be.render(x),yc(m,x,C);N!==null&&(_.updateMultisampleRenderTarget(N),_.updateRenderTargetMipmap(N)),x.isScene===!0&&x.onAfterRender(b,x,C),Qe.resetDefaultState(),y=-1,M=null,S.pop(),S.length>0?(d=S[S.length-1],J===!0&&$.setGlobalState(b.clippingPlanes,d.state.camera)):d=null,T.pop(),T.length>0?m=T[T.length-1]:m=null};function zr(x,C,F,z){if(x.visible===!1)return;if(x.layers.test(C.layers)){if(x.isGroup)F=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(C);else if(x.isLight)d.pushLight(x),x.castShadow&&d.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||G.intersectsSprite(x)){z&&De.setFromMatrixPosition(x.matrixWorld).applyMatrix4(Se);let ae=q.update(x),pe=x.material;pe.visible&&m.push(x,ae,pe,F,De.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||G.intersectsObject(x))){let ae=q.update(x),pe=x.material;if(z&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),De.copy(x.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),De.copy(ae.boundingSphere.center)),De.applyMatrix4(x.matrixWorld).applyMatrix4(Se)),Array.isArray(pe)){let me=ae.groups;for(let we=0,Re=me.length;we<Re;we++){let ge=me[we],We=pe[ge.materialIndex];We&&We.visible&&m.push(x,ae,We,F,De.z,ge)}}else pe.visible&&m.push(x,ae,pe,F,De.z,null)}}let ee=x.children;for(let ae=0,pe=ee.length;ae<pe;ae++)zr(ee[ae],C,F,z)}function yc(x,C,F,z){let L=x.opaque,ee=x.transmissive,ae=x.transparent;d.setupLightsView(F),J===!0&&$.setGlobalState(b.clippingPlanes,F),z&&Me.viewport(w.copy(z)),L.length>0&&Ts(L,C,F),ee.length>0&&Ts(ee,C,F),ae.length>0&&Ts(ae,C,F),Me.buffers.depth.setTest(!0),Me.buffers.depth.setMask(!0),Me.buffers.color.setMask(!0),Me.setPolygonOffset(!1)}function Mc(x,C,F,z){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[z.id]===void 0&&(d.state.transmissionRenderTarget[z.id]=new bn(1,1,{generateMipmaps:!0,type:Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float")?bs:Mn,minFilter:tn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Fe.workingColorSpace}));let ee=d.state.transmissionRenderTarget[z.id],ae=z.viewport||w;ee.setSize(ae.z,ae.w);let pe=b.getRenderTarget();b.setRenderTarget(ee),b.getClearColor(X),Z=b.getClearAlpha(),Z<1&&b.setClearColor(16777215,.5),b.clear(),ke&&be.render(F);let me=b.toneMapping;b.toneMapping=Hn;let we=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),d.setupLightsView(z),J===!0&&$.setGlobalState(b.clippingPlanes,z),Ts(x,F,z),_.updateMultisampleRenderTarget(ee),_.updateRenderTargetMipmap(ee),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let ge=0,We=C.length;ge<We;ge++){let $e=C[ge],nt=$e.object,Et=$e.geometry,qe=$e.material,xe=$e.group;if(qe.side===It&&nt.layers.test(z.layers)){let ln=qe.side;qe.side=Pt,qe.needsUpdate=!0,bc(nt,F,z,Et,qe,xe),qe.side=ln,qe.needsUpdate=!0,Re=!0}}Re===!0&&(_.updateMultisampleRenderTarget(ee),_.updateRenderTargetMipmap(ee))}b.setRenderTarget(pe),b.setClearColor(X,Z),we!==void 0&&(z.viewport=we),b.toneMapping=me}function Ts(x,C,F){let z=C.isScene===!0?C.overrideMaterial:null;for(let L=0,ee=x.length;L<ee;L++){let ae=x[L],pe=ae.object,me=ae.geometry,we=z===null?ae.material:z,Re=ae.group;pe.layers.test(F.layers)&&bc(pe,C,F,me,we,Re)}}function bc(x,C,F,z,L,ee){x.onBeforeRender(b,C,F,z,L,ee),x.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),L.onBeforeRender(b,C,F,z,x,ee),L.transparent===!0&&L.side===It&&L.forceSinglePass===!1?(L.side=Pt,L.needsUpdate=!0,b.renderBufferDirect(F,C,z,L,x,ee),L.side=sn,L.needsUpdate=!0,b.renderBufferDirect(F,C,z,L,x,ee),L.side=It):b.renderBufferDirect(F,C,z,L,x,ee),x.onAfterRender(b,C,F,z,L,ee)}function ws(x,C,F){C.isScene!==!0&&(C=st);let z=ye.get(x),L=d.state.lights,ee=d.state.shadowsArray,ae=L.state.version,pe=Ae.getParameters(x,L.state,ee,C,F),me=Ae.getProgramCacheKey(pe),we=z.programs;z.environment=x.isMeshStandardMaterial?C.environment:null,z.fog=C.fog,z.envMap=(x.isMeshStandardMaterial?O:A).get(x.envMap||z.environment),z.envMapRotation=z.environment!==null&&x.envMap===null?C.environmentRotation:x.envMapRotation,we===void 0&&(x.addEventListener("dispose",Pe),we=new Map,z.programs=we);let Re=we.get(me);if(Re!==void 0){if(z.currentProgram===Re&&z.lightsStateVersion===ae)return _c(x,pe),Re}else pe.uniforms=Ae.getUniforms(x),x.onBeforeCompile(pe,b),Re=Ae.acquireProgram(pe,me),we.set(me,Re),z.uniforms=pe.uniforms;let ge=z.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(ge.clippingPlanes=$.uniform),_c(x,pe),z.needsLights=_u(x),z.lightsStateVersion=ae,z.needsLights&&(ge.ambientLightColor.value=L.state.ambient,ge.lightProbe.value=L.state.probe,ge.directionalLights.value=L.state.directional,ge.directionalLightShadows.value=L.state.directionalShadow,ge.spotLights.value=L.state.spot,ge.spotLightShadows.value=L.state.spotShadow,ge.rectAreaLights.value=L.state.rectArea,ge.ltc_1.value=L.state.rectAreaLTC1,ge.ltc_2.value=L.state.rectAreaLTC2,ge.pointLights.value=L.state.point,ge.pointLightShadows.value=L.state.pointShadow,ge.hemisphereLights.value=L.state.hemi,ge.directionalShadowMap.value=L.state.directionalShadowMap,ge.directionalShadowMatrix.value=L.state.directionalShadowMatrix,ge.spotShadowMap.value=L.state.spotShadowMap,ge.spotLightMatrix.value=L.state.spotLightMatrix,ge.spotLightMap.value=L.state.spotLightMap,ge.pointShadowMap.value=L.state.pointShadowMap,ge.pointShadowMatrix.value=L.state.pointShadowMatrix),z.currentProgram=Re,z.uniformsList=null,Re}function Sc(x){if(x.uniformsList===null){let C=x.currentProgram.getUniforms();x.uniformsList=Ci.seqWithValue(C.seq,x.uniforms)}return x.uniformsList}function _c(x,C){let F=ye.get(x);F.outputColorSpace=C.outputColorSpace,F.batching=C.batching,F.batchingColor=C.batchingColor,F.instancing=C.instancing,F.instancingColor=C.instancingColor,F.instancingMorph=C.instancingMorph,F.skinning=C.skinning,F.morphTargets=C.morphTargets,F.morphNormals=C.morphNormals,F.morphColors=C.morphColors,F.morphTargetsCount=C.morphTargetsCount,F.numClippingPlanes=C.numClippingPlanes,F.numIntersection=C.numClipIntersection,F.vertexAlphas=C.vertexAlphas,F.vertexTangents=C.vertexTangents,F.toneMapping=C.toneMapping}function bu(x,C,F,z,L){C.isScene!==!0&&(C=st),_.resetTextureUnits();let ee=C.fog,ae=z.isMeshStandardMaterial?C.environment:null,pe=N===null?b.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:St,me=(z.isMeshStandardMaterial?O:A).get(z.envMap||ae),we=z.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Re=!!F.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ge=!!F.morphAttributes.position,We=!!F.morphAttributes.normal,$e=!!F.morphAttributes.color,nt=Hn;z.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(nt=b.toneMapping);let Et=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,qe=Et!==void 0?Et.length:0,xe=ye.get(z),ln=d.state.lights;if(J===!0&&(ue===!0||x!==M)){let zt=x===M&&z.id===y;$.setState(z,x,zt)}let je=!1;z.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==ln.state.version||xe.outputColorSpace!==pe||L.isBatchedMesh&&xe.batching===!1||!L.isBatchedMesh&&xe.batching===!0||L.isBatchedMesh&&xe.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&xe.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&xe.instancing===!1||!L.isInstancedMesh&&xe.instancing===!0||L.isSkinnedMesh&&xe.skinning===!1||!L.isSkinnedMesh&&xe.skinning===!0||L.isInstancedMesh&&xe.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&xe.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&xe.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&xe.instancingMorph===!1&&L.morphTexture!==null||xe.envMap!==me||z.fog===!0&&xe.fog!==ee||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==$.numPlanes||xe.numIntersection!==$.numIntersection)||xe.vertexAlphas!==we||xe.vertexTangents!==Re||xe.morphTargets!==ge||xe.morphNormals!==We||xe.morphColors!==$e||xe.toneMapping!==nt||xe.morphTargetsCount!==qe)&&(je=!0):(je=!0,xe.__version=z.version);let Gt=xe.currentProgram;je===!0&&(Gt=ws(z,C,L));let li=!1,Ct=!1,Yi=!1,it=Gt.getUniforms(),$t=xe.uniforms;if(Me.useProgram(Gt.program)&&(li=!0,Ct=!0,Yi=!0),z.id!==y&&(y=z.id,Ct=!0),li||M!==x){Me.buffers.depth.getReversed()?(se.copy(x.projectionMatrix),Lh(se),Uh(se),it.setValue(I,"projectionMatrix",se)):it.setValue(I,"projectionMatrix",x.projectionMatrix),it.setValue(I,"viewMatrix",x.matrixWorldInverse);let Rn=it.map.cameraPosition;Rn!==void 0&&Rn.setValue(I,Ee.setFromMatrixPosition(x.matrixWorld)),He.logarithmicDepthBuffer&&it.setValue(I,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&it.setValue(I,"isOrthographic",x.isOrthographicCamera===!0),M!==x&&(M=x,Ct=!0,Yi=!0)}if(L.isSkinnedMesh){it.setOptional(I,L,"bindMatrix"),it.setOptional(I,L,"bindMatrixInverse");let zt=L.skeleton;zt&&(zt.boneTexture===null&&zt.computeBoneTexture(),it.setValue(I,"boneTexture",zt.boneTexture,_))}L.isBatchedMesh&&(it.setOptional(I,L,"batchingTexture"),it.setValue(I,"batchingTexture",L._matricesTexture,_),it.setOptional(I,L,"batchingIdTexture"),it.setValue(I,"batchingIdTexture",L._indirectTexture,_),it.setOptional(I,L,"batchingColorTexture"),L._colorsTexture!==null&&it.setValue(I,"batchingColorTexture",L._colorsTexture,_));let Zi=F.morphAttributes;if((Zi.position!==void 0||Zi.normal!==void 0||Zi.color!==void 0)&&Te.update(L,F,Gt),(Ct||xe.receiveShadow!==L.receiveShadow)&&(xe.receiveShadow=L.receiveShadow,it.setValue(I,"receiveShadow",L.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&($t.envMap.value=me,$t.flipEnvMap.value=me.isCubeTexture&&me.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&C.environment!==null&&($t.envMapIntensity.value=C.environmentIntensity),Ct&&(it.setValue(I,"toneMappingExposure",b.toneMappingExposure),xe.needsLights&&Su($t,Yi),ee&&z.fog===!0&&re.refreshFogUniforms($t,ee),re.refreshMaterialUniforms($t,z,H,Q,d.state.transmissionRenderTarget[x.id]),Ci.upload(I,Sc(xe),$t,_)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(Ci.upload(I,Sc(xe),$t,_),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&it.setValue(I,"center",L.center),it.setValue(I,"modelViewMatrix",L.modelViewMatrix),it.setValue(I,"normalMatrix",L.normalMatrix),it.setValue(I,"modelMatrix",L.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let zt=z.uniformsGroups;for(let Rn=0,Cn=zt.length;Rn<Cn;Rn++){let Tc=zt[Rn];R.update(Tc,Gt),R.bind(Tc,Gt)}}return Gt}function Su(x,C){x.ambientLightColor.needsUpdate=C,x.lightProbe.needsUpdate=C,x.directionalLights.needsUpdate=C,x.directionalLightShadows.needsUpdate=C,x.pointLights.needsUpdate=C,x.pointLightShadows.needsUpdate=C,x.spotLights.needsUpdate=C,x.spotLightShadows.needsUpdate=C,x.rectAreaLights.needsUpdate=C,x.hemisphereLights.needsUpdate=C}function _u(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(x,C,F){ye.get(x.texture).__webglTexture=C,ye.get(x.depthTexture).__webglTexture=F;let z=ye.get(x);z.__hasExternalTextures=!0,z.__autoAllocateDepthBuffer=F===void 0,z.__autoAllocateDepthBuffer||Be.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,C){let F=ye.get(x);F.__webglFramebuffer=C,F.__useDefaultFramebuffer=C===void 0},this.setRenderTarget=function(x,C=0,F=0){N=x,P=C,E=F;let z=!0,L=null,ee=!1,ae=!1;if(x){let me=ye.get(x);if(me.__useDefaultFramebuffer!==void 0)Me.bindFramebuffer(I.FRAMEBUFFER,null),z=!1;else if(me.__webglFramebuffer===void 0)_.setupRenderTarget(x);else if(me.__hasExternalTextures)_.rebindTextures(x,ye.get(x.texture).__webglTexture,ye.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let ge=x.depthTexture;if(me.__boundDepthTexture!==ge){if(ge!==null&&ye.has(ge)&&(x.width!==ge.image.width||x.height!==ge.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");_.setupDepthRenderbuffer(x)}}let we=x.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(ae=!0);let Re=ye.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Re[C])?L=Re[C][F]:L=Re[C],ee=!0):x.samples>0&&_.useMultisampledRTT(x)===!1?L=ye.get(x).__webglMultisampledFramebuffer:Array.isArray(Re)?L=Re[F]:L=Re,w.copy(x.viewport),W.copy(x.scissor),B=x.scissorTest}else w.copy(ve).multiplyScalar(H).floor(),W.copy(Ne).multiplyScalar(H).floor(),B=Ye;if(Me.bindFramebuffer(I.FRAMEBUFFER,L)&&z&&Me.drawBuffers(x,L),Me.viewport(w),Me.scissor(W),Me.setScissorTest(B),ee){let me=ye.get(x.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+C,me.__webglTexture,F)}else if(ae){let me=ye.get(x.texture),we=C||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,me.__webglTexture,F||0,we)}y=-1},this.readRenderTargetPixels=function(x,C,F,z,L,ee,ae){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pe=ye.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ae!==void 0&&(pe=pe[ae]),pe){Me.bindFramebuffer(I.FRAMEBUFFER,pe);try{let me=x.texture,we=me.format,Re=me.type;if(!He.textureFormatReadable(we)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}C>=0&&C<=x.width-z&&F>=0&&F<=x.height-L&&I.readPixels(C,F,z,L,Ue.convert(we),Ue.convert(Re),ee)}finally{let me=N!==null?ye.get(N).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,me)}}},this.readRenderTargetPixelsAsync=async function(x,C,F,z,L,ee,ae){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pe=ye.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&ae!==void 0&&(pe=pe[ae]),pe){let me=x.texture,we=me.format,Re=me.type;if(!He.textureFormatReadable(we))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(C>=0&&C<=x.width-z&&F>=0&&F<=x.height-L){Me.bindFramebuffer(I.FRAMEBUFFER,pe);let ge=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,ge),I.bufferData(I.PIXEL_PACK_BUFFER,ee.byteLength,I.STREAM_READ),I.readPixels(C,F,z,L,Ue.convert(we),Ue.convert(Re),0);let We=N!==null?ye.get(N).__webglFramebuffer:null;Me.bindFramebuffer(I.FRAMEBUFFER,We);let $e=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Ch(I,$e,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,ge),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,ee),I.deleteBuffer(ge),I.deleteSync($e),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,C=null,F=0){x.isTexture!==!0&&(ss("WebGLRenderer: copyFramebufferToTexture function signature has changed."),C=arguments[0]||null,x=arguments[1]);let z=Math.pow(2,-F),L=Math.floor(x.image.width*z),ee=Math.floor(x.image.height*z),ae=C!==null?C.x:0,pe=C!==null?C.y:0;_.setTexture2D(x,0),I.copyTexSubImage2D(I.TEXTURE_2D,F,0,0,ae,pe,L,ee),Me.unbindTexture()},this.copyTextureToTexture=function(x,C,F=null,z=null,L=0){x.isTexture!==!0&&(ss("WebGLRenderer: copyTextureToTexture function signature has changed."),z=arguments[0]||null,x=arguments[1],C=arguments[2],L=arguments[3]||0,F=null);let ee,ae,pe,me,we,Re,ge,We,$e,nt=x.isCompressedTexture?x.mipmaps[L]:x.image;F!==null?(ee=F.max.x-F.min.x,ae=F.max.y-F.min.y,pe=F.isBox3?F.max.z-F.min.z:1,me=F.min.x,we=F.min.y,Re=F.isBox3?F.min.z:0):(ee=nt.width,ae=nt.height,pe=nt.depth||1,me=0,we=0,Re=0),z!==null?(ge=z.x,We=z.y,$e=z.z):(ge=0,We=0,$e=0);let Et=Ue.convert(C.format),qe=Ue.convert(C.type),xe;C.isData3DTexture?(_.setTexture3D(C,0),xe=I.TEXTURE_3D):C.isDataArrayTexture||C.isCompressedArrayTexture?(_.setTexture2DArray(C,0),xe=I.TEXTURE_2D_ARRAY):(_.setTexture2D(C,0),xe=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,C.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,C.unpackAlignment);let ln=I.getParameter(I.UNPACK_ROW_LENGTH),je=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Gt=I.getParameter(I.UNPACK_SKIP_PIXELS),li=I.getParameter(I.UNPACK_SKIP_ROWS),Ct=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,nt.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,nt.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,me),I.pixelStorei(I.UNPACK_SKIP_ROWS,we),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Re);let Yi=x.isDataArrayTexture||x.isData3DTexture,it=C.isDataArrayTexture||C.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){let $t=ye.get(x),Zi=ye.get(C),zt=ye.get($t.__renderTarget),Rn=ye.get(Zi.__renderTarget);Me.bindFramebuffer(I.READ_FRAMEBUFFER,zt.__webglFramebuffer),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,Rn.__webglFramebuffer);for(let Cn=0;Cn<pe;Cn++)Yi&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(x).__webglTexture,L,Re+Cn),x.isDepthTexture?(it&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ye.get(C).__webglTexture,L,$e+Cn),I.blitFramebuffer(me,we,ee,ae,ge,We,ee,ae,I.DEPTH_BUFFER_BIT,I.NEAREST)):it?I.copyTexSubImage3D(xe,L,ge,We,$e+Cn,me,we,ee,ae):I.copyTexSubImage2D(xe,L,ge,We,$e+Cn,me,we,ee,ae);Me.bindFramebuffer(I.READ_FRAMEBUFFER,null),Me.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else it?x.isDataTexture||x.isData3DTexture?I.texSubImage3D(xe,L,ge,We,$e,ee,ae,pe,Et,qe,nt.data):C.isCompressedArrayTexture?I.compressedTexSubImage3D(xe,L,ge,We,$e,ee,ae,pe,Et,nt.data):I.texSubImage3D(xe,L,ge,We,$e,ee,ae,pe,Et,qe,nt):x.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,L,ge,We,ee,ae,Et,qe,nt.data):x.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,L,ge,We,nt.width,nt.height,Et,nt.data):I.texSubImage2D(I.TEXTURE_2D,L,ge,We,ee,ae,Et,qe,nt);I.pixelStorei(I.UNPACK_ROW_LENGTH,ln),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,je),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Gt),I.pixelStorei(I.UNPACK_SKIP_ROWS,li),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ct),L===0&&C.generateMipmaps&&I.generateMipmap(xe),Me.unbindTexture()},this.copyTextureToTexture3D=function(x,C,F=null,z=null,L=0){return x.isTexture!==!0&&(ss("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,z=arguments[1]||null,x=arguments[2],C=arguments[3],L=arguments[4]||0),ss('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,C,F,z,L)},this.initRenderTarget=function(x){ye.get(x).__webglFramebuffer===void 0&&_.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?_.setTextureCube(x,0):x.isData3DTexture?_.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?_.setTexture2DArray(x,0):_.setTexture2D(x,0),Me.unbindTexture()},this.resetState=function(){P=0,E=0,N=null,Me.reset(),Qe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorspace=Fe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Fe._getUnpackColorSpace()}};var vr=class extends rt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new rn,this.environmentIntensity=1,this.environmentRotation=new rn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ms=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ta,this.updateRanges=[],this.version=0,this.uuid=Jt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Jt()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_t=new U,gs=class i{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Zt(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ke(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ke(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Zt(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Zt(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Zt(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Zt(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ke(t,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new ut(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var El=new U,Pl=new Ge,Rl=new Ge,Eg=new U,Cl=new Le,js=new U,fo=new Nt,Ll=new Le,po=new Bi,Ar=class extends pt{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Cc,this.bindMatrix=new Le,this.bindMatrixInverse=new Le,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Vt),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,js),this.boundingBox.expandByPoint(js)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Nt),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,js),this.boundingSphere.expandByPoint(js)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(s),e.ray.intersectsSphere(fo)!==!1&&(Ll.copy(s).invert(),po.copy(e.ray).applyMatrix4(Ll),!(this.boundingBox!==null&&po.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,po)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Ge,t=this.geometry.attributes.skinWeight;for(let n=0,s=t.count;n<s;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Cc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===th?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,s=this.geometry;Pl.fromBufferAttribute(s.attributes.skinIndex,e),Rl.fromBufferAttribute(s.attributes.skinWeight,e),El.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=Rl.getComponent(r);if(o!==0){let a=Pl.getComponent(r);Cl.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Eg.copy(El).applyMatrix4(Cl),o)}}return t.applyMatrix4(this.bindMatrixInverse)}},vs=class extends rt{constructor(){super(),this.isBone=!0,this.type="Bone"}},Vi=class extends gt{constructor(e=null,t=1,n=1,s,r,o,a,c,l=bt,u=bt,h,f){super(null,o,a,c,l,u,s,r,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Ul=new Le,Pg=new Le,xr=class i{constructor(e=[],t=[]){this.uuid=Jt(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Le)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Le;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Pg;Ul.multiplyMatrices(a,t[r]),Ul.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new Vi(t,e,e,Ht,Kt);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let s=this.bones[t];if(s.name===e)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,s=e.bones.length;n<s;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new vs),this.bones.push(o),this.boneInverses.push(new Le().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let s=0,r=t.length;s<r;s++){let o=t[s];e.bones.push(o.uuid);let a=n[s];e.boneInverses.push(a.toArray())}return e}},ai=class extends ut{constructor(e,t,n,s=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},_i=new Le,Il=new Le,Ys=[],Nl=new Vt,Rg=new Le,es=new pt,ts=new Nt,yr=class extends pt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ai(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Rg)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vt),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_i),Nl.copy(e.boundingBox).applyMatrix4(_i),this.boundingBox.union(Nl)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Nt),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,_i),ts.copy(e.boundingSphere).applyMatrix4(_i),this.boundingSphere.union(ts)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=e*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(e,t){let n=this.matrixWorld,s=this.count;if(es.geometry=this.geometry,es.material=this.material,es.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ts.copy(this.boundingSphere),ts.applyMatrix4(n),e.ray.intersectsSphere(ts)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,_i),Il.multiplyMatrices(n,_i),es.matrixWorld=Il,es.raycast(e,Ys);for(let o=0,a=Ys.length;o<a;o++){let c=Ys[o];c.instanceId=r,c.object=this,t.push(c)}Ys.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ai(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new Vi(new Float32Array(s*this.count),s,this.count,Na,Kt));let r=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=s*e;r[c]=a,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var As=class extends Dt{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new _e(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Mr=new U,br=new U,Dl=new Le,ns=new Bi,Zs=new Nt,mo=new U,Ol=new U,ki=class extends rt{constructor(e=new Rt,t=new As){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)Mr.fromBufferAttribute(t,s-1),br.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=Mr.distanceTo(br);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Zs.copy(n.boundingSphere),Zs.applyMatrix4(s),Zs.radius+=r,e.ray.intersectsSphere(Zs)===!1)return;Dl.copy(s).invert(),ns.copy(e.ray).applyMatrix4(Dl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,u=n.index,f=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let d=u.getX(v),T=u.getX(v+1),S=Ks(this,e,ns,c,d,T);S&&t.push(S)}if(this.isLineLoop){let v=u.getX(g-1),m=u.getX(p),d=Ks(this,e,ns,c,v,m);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let v=p,m=g-1;v<m;v+=l){let d=Ks(this,e,ns,c,v,v+1);d&&t.push(d)}if(this.isLineLoop){let v=Ks(this,e,ns,c,g-1,p);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Ks(i,e,t,n,s,r){let o=i.geometry.attributes.position;if(Mr.fromBufferAttribute(o,s),br.fromBufferAttribute(o,r),t.distanceSqToSegment(Mr,br,mo,Ol)>n)return;mo.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mo);if(!(c<e.near||c>e.far))return{distance:c,point:Ol.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}var Fl=new U,zl=new U,Sr=class extends ki{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let s=0,r=t.count;s<r;s+=2)Fl.fromBufferAttribute(t,s),zl.fromBufferAttribute(t,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+Fl.distanceTo(zl);e.setAttribute("lineDistance",new wt(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},_r=class extends ki{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},xs=class extends Dt{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new _e(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Bl=new Le,Aa=new Bi,Js=new Nt,Qs=new U,Tr=class extends rt{constructor(e=new Rt,t=new xs){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(s),Js.radius+=r,e.ray.intersectsSphere(Js)===!1)return;Bl.copy(s).invert(),Aa.copy(e.ray).applyMatrix4(Bl);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,h=n.attributes.position;if(l!==null){let f=Math.max(0,o.start),p=Math.min(l.count,o.start+o.count);for(let g=f,v=p;g<v;g++){let m=l.getX(g);Qs.fromBufferAttribute(h,m),Hl(Qs,m,c,s,e,t,this)}}else{let f=Math.max(0,o.start),p=Math.min(h.count,o.start+o.count);for(let g=f,v=p;g<v;g++)Qs.fromBufferAttribute(h,g),Hl(Qs,g,c,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Hl(i,e,t,n,s,r,o){let a=Aa.distanceSqToPoint(i);if(a<t){let c=new U;Aa.closestPointToPoint(i,c),c.applyMatrix4(n);let l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var Sn=class extends Dt{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new _e(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new _e(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=su,this.normalScale=new ze(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new rn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ot=class extends Sn{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ze(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return yt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new _e(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new _e(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new _e(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function $s(i,e,t){return!i||!t&&i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Cg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Lg(i){function e(s,r){return i[s]-i[r]}let t=i.length,n=new Array(t);for(let s=0;s!==t;++s)n[s]=s;return n.sort(e),n}function Vl(i,e,t){let n=i.length,s=new i.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let c=0;c!==e;++c)s[o++]=i[a+c]}return s}function mu(i,e,t,n){let s=1,r=i[0];for(;r!==void 0&&r[n]===void 0;)r=i[s++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=i[s++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=i[s++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=i[s++];while(r!==void 0)}var Xn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<s)){for(let a=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=t[++n],e<s)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let o=0;o!==s;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xa=class extends Xn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lc,endingEnd:Lc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,o=e+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uc:r=e,a=2*t-n;break;case Ic:r=s.length-2,a=t+s[r]-s[r+1];break;default:r=e,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Uc:o=e,c=2*n-t;break;case Ic:o=1,c=n+s[1]-s[0];break;default:o=e-1,c=t}let l=(n-t)*.5,u=this.valueSize;this._weightPrev=l/(t-a),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-t)/(s-t),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,T=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,S=(-1-p)*m+(1.5+p)*v+.5*g,b=p*m-p*v;for(let D=0;D!==a;++D)r[D]=d*o[u+D]+T*o[l+D]+S*o[c+D]+b*o[h+D];return r}},ya=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=e*a,l=c-a,u=(n-t)/(s-t),h=1-u;for(let f=0;f!==a;++f)r[f]=o[l+f]*h+o[c+f]*u;return r}},Ma=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},kt=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Ma(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ya(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new xa(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Oi:t=this.InterpolantFactoryMethodDiscrete;break;case Fi:t=this.InterpolantFactoryMethodLinear;break;case Br:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Oi;case this.InterpolantFactoryMethodLinear:return Fi;case this.InterpolantFactoryMethodSmooth:return Br}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e}return this}trim(e,t){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),e=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),e=!1;break}o=c}if(s!==void 0&&Cg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Br,r=e.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=e[a],u=e[a+1];if(l!==u&&(a!==1||l!==e[0]))if(s)c=!0;else{let h=a*n,f=h-n,p=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[f+g]||v!==t[p+g]){c=!0;break}}}if(c){if(a!==o){e[o]=e[a];let h=a*n,f=o*n;for(let p=0;p!==n;++p)t[f+p]=t[h+p]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)t[c+l]=t[a+l];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,s}};kt.prototype.TimeBufferType=Float32Array;kt.prototype.ValueBufferType=Float32Array;kt.prototype.DefaultInterpolation=Fi;var Wn=class extends kt{constructor(e,t,n){super(e,t,n)}};Wn.prototype.ValueTypeName="bool";Wn.prototype.ValueBufferType=Array;Wn.prototype.DefaultInterpolation=Oi;Wn.prototype.InterpolantFactoryMethodLinear=void 0;Wn.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends kt{};wr.prototype.ValueTypeName="color";var _n=class extends kt{};_n.prototype.ValueTypeName="number";var ba=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-t)/(s-t),l=e*a;for(let u=l+a;l!==u;l+=4)Qt.slerpFlat(r,0,o,l-a,o,l,c);return r}},Tn=class extends kt{InterpolantFactoryMethodLinear(e){return new ba(this.times,this.values,this.getValueSize(),e)}};Tn.prototype.ValueTypeName="quaternion";Tn.prototype.InterpolantFactoryMethodSmooth=void 0;var Gn=class extends kt{constructor(e,t,n){super(e,t,n)}};Gn.prototype.ValueTypeName="string";Gn.prototype.ValueBufferType=Array;Gn.prototype.DefaultInterpolation=Oi;Gn.prototype.InterpolantFactoryMethodLinear=void 0;Gn.prototype.InterpolantFactoryMethodSmooth=void 0;var wn=class extends kt{};wn.prototype.ValueTypeName="vector";var Er=class{constructor(e="",t=-1,n=[],s=nh){this.name=e,this.tracks=n,this.duration=t,this.blendMode=s,this.uuid=Jt(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,s=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Ig(n[o]).scale(s));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,s={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(kt.toJSON(n[r]));return s}static CreateFromMorphTargetSequence(e,t,n,s){let r=t.length,o=[];for(let a=0;a<r;a++){let c=[],l=[];c.push((a+r-1)%r,a,(a+1)%r),l.push(0,1,0);let u=Lg(c);c=Vl(c,1,u),l=Vl(l,1,u),!s&&c[0]===0&&(c.push(r),l.push(l[0])),o.push(new _n(".morphTargetInfluences["+t[a].name+"]",c,l).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let s=e;n=s.geometry&&s.geometry.animations||s.animations}for(let s=0;s<n.length;s++)if(n[s].name===t)return n[s];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let s={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,c=e.length;a<c;a++){let l=e[a],u=l.name.match(r);if(u&&u.length>1){let h=u[1],f=s[h];f||(s[h]=f=[]),f.push(l)}}let o=[];for(let a in s)o.push(this.CreateFromMorphTargetSequence(a,s[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,f,p,g,v){if(p.length!==0){let m=[],d=[];mu(p,m,d,g),m.length!==0&&v.push(new h(f,m,d))}},s=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,c=e.length||-1,l=e.hierarchy||[];for(let h=0;h<l.length;h++){let f=l[h].keys;if(!(!f||f.length===0))if(f[0].morphTargets){let p={},g;for(g=0;g<f.length;g++)if(f[g].morphTargets)for(let v=0;v<f[g].morphTargets.length;v++)p[f[g].morphTargets[v]]=-1;for(let v in p){let m=[],d=[];for(let T=0;T!==f[g].morphTargets.length;++T){let S=f[g];m.push(S.time),d.push(S.morphTarget===v?1:0)}s.push(new _n(".morphTargetInfluence["+v+"]",m,d))}c=p.length*o}else{let p=".bones["+t[h].name+"]";n(wn,p+".position",f,"pos",s),n(Tn,p+".quaternion",f,"rot",s),n(wn,p+".scale",f,"scl",s)}}return s.length===0?null:new this(r,c,s,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,s=e.length;n!==s;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Ug(i){switch(i.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return _n;case"vector":case"vector2":case"vector3":case"vector4":return wn;case"color":return wr;case"quaternion":return Tn;case"bool":case"boolean":return Wn;case"string":return Gn}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+i)}function Ig(i){if(i.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Ug(i.type);if(i.times===void 0){let t=[],n=[];mu(i.keys,t,n,"value"),i.times=t,i.values=n}return e.parse!==void 0?e.parse(i):new e(i.name,i.times,i.values,i.interpolation)}var zn={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Sa=class{constructor(e,t,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&s.onStart!==void 0&&s.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,s.onProgress!==void 0&&s.onProgress(u,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,h){return l.push(u,h),this},this.removeHandler=function(u){let h=l.indexOf(u);return h!==-1&&l.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=l.length;h<f;h+=2){let p=l[h],g=l[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null}}},Ng=new Sa,En=class{constructor(e){this.manager=e!==void 0?e:Ng,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};En.DEFAULT_MATERIAL_NAME="__DEFAULT";var mn={},_a=class extends Error{constructor(e,t){super(e),this.response=t}},ys=class extends En{constructor(e){super(e)}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=zn.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(mn[e]!==void 0){mn[e].push({onLoad:t,onProgress:n,onError:s});return}mn[e]=[],mn[e].push({onLoad:t,onProgress:n,onError:s});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,c=this.responseType;fetch(o).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;let u=mn[e],h=l.body.getReader(),f=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),p=f?parseInt(f):0,g=p!==0,v=0,m=new ReadableStream({start(d){T();function T(){h.read().then(({done:S,value:b})=>{if(S)d.close();else{v+=b.byteLength;let D=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:p});for(let P=0,E=u.length;P<E;P++){let N=u[P];N.onProgress&&N.onProgress(D)}d.enqueue(b),T()}},S=>{d.error(S)})}}});return new Response(m)}else throw new _a(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return l.json();default:if(a===void 0)return l.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),f=h&&h[1]?h[1].toLowerCase():void 0,p=new TextDecoder(f);return l.arrayBuffer().then(g=>p.decode(g))}}}).then(l=>{zn.add(e,l);let u=mn[e];delete mn[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onLoad&&p.onLoad(l)}}).catch(l=>{let u=mn[e];if(u===void 0)throw this.manager.itemError(e),l;delete mn[e];for(let h=0,f=u.length;h<f;h++){let p=u[h];p.onError&&p.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Ta=class extends En{constructor(e){super(e)}load(e,t,n,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zn.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=fs("img");function c(){u(),zn.add(e,this),t&&t(this),r.manager.itemEnd(e)}function l(h){u(),s&&s(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",c,!1),a.removeEventListener("error",l,!1)}return a.addEventListener("load",c,!1),a.addEventListener("error",l,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var Xi=class extends En{constructor(e){super(e)}load(e,t,n,s){let r=new gt,o=new Ta(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,s),r}},Wi=class extends rt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new _e(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Pr=class extends Wi{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new _e(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},go=new Le,kl=new U,Xl=new U,Ms=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ze(512,512),this.map=null,this.mapPass=null,this.matrix=new Le,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ps,this._frameExtents=new ze(1,1),this._viewportCount=1,this._viewports=[new Ge(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;kl.setFromMatrixPosition(e.matrixWorld),t.position.copy(kl),Xl.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Xl),t.updateMatrixWorld(),go.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(go),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(go)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},wa=class extends Ms{constructor(){super(new mt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=zi*2*e.angle*this.focus,s=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||s!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=s,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Rr=class extends Wi{constructor(e,t,n=0,s=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.target=new rt,this.distance=n,this.angle=s,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new wa}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Wl=new Le,is=new U,vo=new U,Ea=class extends Ms{constructor(){super(new mt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ze(4,2),this._viewportCount=6,this._viewports=[new Ge(2,1,1,1),new Ge(0,1,1,1),new Ge(3,1,1,1),new Ge(1,1,1,1),new Ge(3,0,1,1),new Ge(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),is.setFromMatrixPosition(e.matrixWorld),n.position.copy(is),vo.copy(n.position),vo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(vo),n.updateMatrixWorld(),s.makeTranslation(-is.x,-is.y,-is.z),Wl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wl)}},Cr=class extends Wi{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ea}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Pa=class extends Ms{constructor(){super(new kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Gi=class extends Wi{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(rt.DEFAULT_UP),this.updateMatrix(),this.target=new rt,this.shadow=new Pa}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var qn=class{static decodeText(e){if(console.warn("THREE.LoaderUtils: decodeText() has been deprecated with r165 and will be removed with r175. Use TextDecoder instead."),typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,s=e.length;n<s;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}};var Lr=class extends En{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=zn.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(l=>{t&&t(l),r.manager.itemEnd(e)}).catch(l=>{s&&s(l)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let c=fetch(e,a).then(function(l){return l.blob()}).then(function(l){return createImageBitmap(l,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(l){return zn.add(e,l),t&&t(l),r.manager.itemEnd(e),l}).catch(function(l){s&&s(l),zn.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});zn.add(e,c),r.manager.itemStart(e)}};var Ha="\\[\\]\\.:\\/",Dg=new RegExp("["+Ha+"]","g"),Va="[^"+Ha+"]",Og="[^"+Ha.replace("\\.","")+"]",Fg=/((?:WC+[\/:])*)/.source.replace("WC",Va),zg=/(WCOD+)?/.source.replace("WCOD",Og),Bg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Va),Hg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Va),Vg=new RegExp("^"+Fg+zg+Bg+Hg+"$"),kg=["material","materials","bones","map"],Ra=class{constructor(e,t,n){let s=n||et.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},et=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dg,"")}static parseTrackName(e){let t=Vg.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let c=n(a.children);if(c)return c}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===l){l=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let o=e[s];if(o===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};et.Composite=Ra;et.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};et.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};et.prototype.GetterByBindingType=[et.prototype._getValue_direct,et.prototype._getValue_array,et.prototype._getValue_arrayElement,et.prototype._getValue_toArray];et.prototype.SetterByBindingTypeAndVersioning=[[et.prototype._setValue_direct,et.prototype._setValue_direct_setNeedsUpdate,et.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[et.prototype._setValue_array,et.prototype._setValue_array_setNeedsUpdate,et.prototype._setValue_array_setMatrixWorldNeedsUpdate],[et.prototype._setValue_arrayElement,et.prototype._setValue_arrayElement_setNeedsUpdate,et.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[et.prototype._setValue_fromArray,et.prototype._setValue_fromArray_setNeedsUpdate,et.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");function ka(i,e){if(e===iu)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),i;if(e===Ss||e===Ir){let t=i.getIndex();if(t===null){let o=[],a=i.getAttribute("position");if(a!==void 0){for(let c=0;c<a.count;c++)o.push(c);i.setIndex(o),t=i.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),i}let n=t.count-2,s=[];if(e===Ss)for(let o=1;o<=n;o++)s.push(t.getX(0)),s.push(t.getX(o)),s.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(s.push(t.getX(o)),s.push(t.getX(o+1)),s.push(t.getX(o+2))):(s.push(t.getX(o+2)),s.push(t.getX(o+1)),s.push(t.getX(o)));s.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=i.clone();return r.setIndex(s),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),i}var Or=class extends En{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new Za(t)}),this.register(function(t){return new Ka(t)}),this.register(function(t){return new rc(t)}),this.register(function(t){return new oc(t)}),this.register(function(t){return new ac(t)}),this.register(function(t){return new Qa(t)}),this.register(function(t){return new $a(t)}),this.register(function(t){return new ec(t)}),this.register(function(t){return new tc(t)}),this.register(function(t){return new Ya(t)}),this.register(function(t){return new nc(t)}),this.register(function(t){return new Ja(t)}),this.register(function(t){return new sc(t)}),this.register(function(t){return new ic(t)}),this.register(function(t){return new qa(t)}),this.register(function(t){return new cc(t)}),this.register(function(t){return new lc(t)})}load(e,t,n,s){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let l=qn.extractUrlBase(e);o=qn.resolveURL(l,this.path)}else o=qn.extractUrlBase(e);this.manager.itemStart(e);let a=function(l){s?s(l):console.error(l),r.manager.itemError(e),r.manager.itemEnd(e)},c=new ys(this.manager);c.setPath(this.path),c.setResponseType("arraybuffer"),c.setRequestHeader(this.requestHeader),c.setWithCredentials(this.withCredentials),c.load(e,function(l){try{r.parse(l,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,s){let r,o={},a={},c=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(c.decode(new Uint8Array(e,0,4))===yu){try{o[Oe.KHR_BINARY_GLTF]=new uc(e)}catch(h){s&&s(h);return}r=JSON.parse(o[Oe.KHR_BINARY_GLTF].content)}else r=JSON.parse(c.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){s&&s(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let l=new vc(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});l.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](l);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],f=r.extensionsRequired||[];switch(h){case Oe.KHR_MATERIALS_UNLIT:o[h]=new ja;break;case Oe.KHR_DRACO_MESH_COMPRESSION:o[h]=new hc(r,this.dracoLoader);break;case Oe.KHR_TEXTURE_TRANSFORM:o[h]=new fc;break;case Oe.KHR_MESH_QUANTIZATION:o[h]=new dc;break;default:f.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}l.setExtensions(o),l.setPlugins(a),l.parse(n,s)}parseAsync(e,t){let n=this;return new Promise(function(s,r){n.parse(e,t,s,r)})}};function Wg(){let i={};return{get:function(e){return i[e]},add:function(e,t){i[e]=t},remove:function(e){delete i[e]},removeAll:function(){i={}}}}var Oe={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},qa=class{constructor(e){this.parser=e,this.name=Oe.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,s=t.length;n<s;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,s=t.cache.get(n);if(s)return s;let r=t.json,c=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],l,u=new _e(16777215);c.color!==void 0&&u.setRGB(c.color[0],c.color[1],c.color[2],St);let h=c.range!==void 0?c.range:0;switch(c.type){case"directional":l=new Gi(u),l.target.position.set(0,0,-1),l.add(l.target);break;case"point":l=new Cr(u),l.distance=h;break;case"spot":l=new Rr(u),l.distance=h,c.spot=c.spot||{},c.spot.innerConeAngle=c.spot.innerConeAngle!==void 0?c.spot.innerConeAngle:0,c.spot.outerConeAngle=c.spot.outerConeAngle!==void 0?c.spot.outerConeAngle:Math.PI/4,l.angle=c.spot.outerConeAngle,l.penumbra=1-c.spot.innerConeAngle/c.spot.outerConeAngle,l.target.position.set(0,0,-1),l.add(l.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+c.type)}return l.position.set(0,0,0),l.decay=2,Pn(l,c),c.intensity!==void 0&&(l.intensity=c.intensity),l.name=t.createUniqueName(c.name||"light_"+e),s=Promise.resolve(l),t.cache.add(n,s),s}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(c){return n._getNodeRef(t.cache,a,c)})}},ja=class{constructor(){this.name=Oe.KHR_MATERIALS_UNLIT}getMaterialType(){return on}extendParams(e,t,n){let s=[];e.color=new _e(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],St),e.opacity=o[3]}r.baseColorTexture!==void 0&&s.push(n.assignTexture(e,"map",r.baseColorTexture,lt))}return Promise.all(s)}},Ya=class{constructor(e){this.parser=e,this.name=Oe.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},Za=class{constructor(e){this.parser=e,this.name=Oe.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new ze(a,a)}return Promise.all(r)}},Ka=class{constructor(e){this.parser=e,this.name=Oe.KHR_MATERIALS_DISPERSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.dispersion=r.dispersion!==void 0?r.dispersion:0,Promise.resolve()}},Ja=class{constructor(e){this.parser=e,this.name=Oe.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Qa=class{constructor(e){this.parser=e,this.name=Oe.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new _e(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=s.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],St)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,lt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},$a=class{constructor(e){this.parser=e,this.name=Oe.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},ec=class{constructor(e){this.parser=e,this.name=Oe.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new _e().setRGB(a[0],a[1],a[2],St),Promise.all(r)}},tc=class{constructor(e){this.parser=e,this.name=Oe.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let s=this.parser.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=s.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},nc=class{constructor(e){this.parser=e,this.name=Oe.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new _e().setRGB(a[0],a[1],a[2],St),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,lt)),Promise.all(r)}},ic=class{constructor(e){this.parser=e,this.name=Oe.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},sc=class{constructor(e){this.parser=e,this.name=Oe.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,s=n.json.materials[e];if(!s.extensions||!s.extensions[this.name])return Promise.resolve();let r=[],o=s.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},rc=class{constructor(e){this.parser=e,this.name=Oe.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,s=n.textures[e];if(!s.extensions||!s.extensions[this.name])return null;let r=s.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},oc=class{constructor(e){this.parser=e,this.name=Oe.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},ac=class{constructor(e){this.parser=e,this.name=Oe.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,s=n.json,r=s.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=s.images[o.source],c=n.textureLoader;if(a.uri){let l=n.options.manager.getHandler(a.uri);l!==null&&(c=l)}return this.detectSupport().then(function(l){if(l)return n.loadTextureImage(e,o.source,c);if(s.extensionsRequired&&s.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},cc=class{constructor(e){this.name=Oe.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let s=n.extensions[this.name],r=this.parser.getDependency("buffer",s.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let c=s.byteOffset||0,l=s.byteLength||0,u=s.count,h=s.byteStride,f=new Uint8Array(a,c,l);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,f,s.mode,s.filter).then(function(p){return p.buffer}):o.ready.then(function(){let p=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(p),u,h,f,s.mode,s.filter),p})})}else return null}},lc=class{constructor(e){this.name=Oe.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let s=t.meshes[n.mesh];for(let l of s.primitives)if(l.mode!==Xt.TRIANGLES&&l.mode!==Xt.TRIANGLE_STRIP&&l.mode!==Xt.TRIANGLE_FAN&&l.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],c={};for(let l in o)a.push(this.parser.getDependency("accessor",o[l]).then(u=>(c[l]=u,c[l])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(l=>{let u=l.pop(),h=u.isGroup?u.children:[u],f=l[0].count,p=[];for(let g of h){let v=new Le,m=new U,d=new Qt,T=new U(1,1,1),S=new yr(g.geometry,g.material,f);for(let b=0;b<f;b++)c.TRANSLATION&&m.fromBufferAttribute(c.TRANSLATION,b),c.ROTATION&&d.fromBufferAttribute(c.ROTATION,b),c.SCALE&&T.fromBufferAttribute(c.SCALE,b),S.setMatrixAt(b,v.compose(m,d,T));for(let b in c)if(b==="_COLOR_0"){let D=c[b];S.instanceColor=new ai(D.array,D.itemSize,D.normalized)}else b!=="TRANSLATION"&&b!=="ROTATION"&&b!=="SCALE"&&g.geometry.setAttribute(b,c[b]);rt.prototype.copy.call(S,g),this.parser.assignFinalMaterial(S),p.push(S)}return u.isGroup?(u.clear(),u.add(...p),u):p[0]}))}},yu="glTF",_s=12,gu={JSON:1313821514,BIN:5130562},uc=class{constructor(e){this.name=Oe.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_s),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==yu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let s=this.header.length-_s,r=new DataView(e,_s),o=0;for(;o<s;){let a=r.getUint32(o,!0);o+=4;let c=r.getUint32(o,!0);if(o+=4,c===gu.JSON){let l=new Uint8Array(e,_s+o,a);this.content=n.decode(l)}else if(c===gu.BIN){let l=_s+o;this.body=e.slice(l,l+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},hc=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Oe.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,s=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},c={},l={};for(let u in o){let h=mc[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=mc[u]||u.toLowerCase();if(o[u]!==void 0){let f=n.accessors[e.attributes[u]],p=ji[f.componentType];l[h]=p.name,c[h]=f.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,f){s.decodeDracoFile(u,function(p){for(let g in p.attributes){let v=p.attributes[g],m=c[g];m!==void 0&&(v.normalized=m)}h(p)},a,l,St,f)})})}},fc=class{constructor(){this.name=Oe.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},dc=class{constructor(){this.name=Oe.KHR_MESH_QUANTIZATION}},Fr=class extends Xn{constructor(e,t,n,s){super(e,t,n,s)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s*3+s;for(let o=0;o!==s;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=a*2,l=a*3,u=s-t,h=(n-t)/u,f=h*h,p=f*h,g=e*l,v=g-l,m=-2*p+3*f,d=p-f,T=1-m,S=d-f+h;for(let b=0;b!==a;b++){let D=o[v+b+a],P=o[v+b+c]*u,E=o[g+b+a],N=o[g+b]*u;r[b]=T*D+S*P+m*E+d*N}return r}},Gg=new Qt,pc=class extends Fr{interpolate_(e,t,n,s){let r=super.interpolate_(e,t,n,s);return Gg.fromArray(r).normalize().toArray(r),r}},Xt={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},ji={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},vu={9728:bt,9729:Mt,9984:Ca,9985:os,9986:Ti,9987:tn},Au={33071:An,33648:us,10497:ri},Xa={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},mc={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},jn={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},qg={CUBICSPLINE:void 0,LINEAR:Fi,STEP:Oi},Wa={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function jg(i){return i.DefaultMaterial===void 0&&(i.DefaultMaterial=new Sn({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:sn})),i.DefaultMaterial}function ci(i,e,t){for(let n in t.extensions)i[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Pn(i,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(i.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function Yg(i,e,t){let n=!1,s=!1,r=!1;for(let l=0,u=e.length;l<u;l++){let h=e[l];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(s=!0),h.COLOR_0!==void 0&&(r=!0),n&&s&&r)break}if(!n&&!s&&!r)return Promise.resolve(i);let o=[],a=[],c=[];for(let l=0,u=e.length;l<u;l++){let h=e[l];if(n){let f=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):i.attributes.position;o.push(f)}if(s){let f=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):i.attributes.normal;a.push(f)}if(r){let f=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):i.attributes.color;c.push(f)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c)]).then(function(l){let u=l[0],h=l[1],f=l[2];return n&&(i.morphAttributes.position=u),s&&(i.morphAttributes.normal=h),r&&(i.morphAttributes.color=f),i.morphTargetsRelative=!0,i})}function Zg(i,e){if(i.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)i.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(i.morphTargetInfluences.length===t.length){i.morphTargetDictionary={};for(let n=0,s=t.length;n<s;n++)i.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function Kg(i){let e,t=i.extensions&&i.extensions[Oe.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Ga(t.attributes):e=i.indices+":"+Ga(i.attributes)+":"+i.mode,i.targets!==void 0)for(let n=0,s=i.targets.length;n<s;n++)e+=":"+Ga(i.targets[n]);return e}function Ga(i){let e="",t=Object.keys(i).sort();for(let n=0,s=t.length;n<s;n++)e+=t[n]+":"+i[t[n]]+";";return e}function gc(i){switch(i){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Jg(i){return i.search(/\.jpe?g($|\?)/i)>0||i.search(/^data\:image\/jpeg/)===0?"image/jpeg":i.search(/\.webp($|\?)/i)>0||i.search(/^data\:image\/webp/)===0?"image/webp":i.search(/\.ktx2($|\?)/i)>0||i.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}var Qg=new Le,vc=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Wg,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,s=-1,r=!1,o=-1;if(typeof navigator<"u"){let a=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(a)===!0;let c=a.match(/Version\/(\d+)/);s=n&&c?parseInt(c[1],10):-1,r=a.indexOf("Firefox")>-1,o=r?a.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||n&&s<17||r&&o<98?this.textureLoader=new Xi(this.options.manager):this.textureLoader=new Lr(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new ys(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,s=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][s.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:s.asset,parser:n,userData:{}};return ci(r,a,s),Pn(a,s),Promise.all(n._invokeAll(function(c){return c.afterRoot&&c.afterRoot(a)})).then(function(){for(let c of a.scenes)c.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let s=0,r=t.length;s<r;s++){let o=t[s].joints;for(let a=0,c=o.length;a<c;a++)e[o[a]].isBone=!0}for(let s=0,r=e.length;s<r;s++){let o=e[s];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let s=n.clone(),r=(o,a)=>{let c=this.associations.get(o);c!=null&&this.associations.set(a,c);for(let[l,u]of o.children.entries())r(u,a.children[l])};return r(n,s),s.name+="_instance_"+e.uses[t]++,s}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let s=e(t[n]);if(s)return s}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let s=0;s<t.length;s++){let r=e(t[s]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,s=this.cache.get(n);if(!s){switch(e){case"scene":s=this.loadScene(t);break;case"node":s=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":s=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":s=this.loadAccessor(t);break;case"bufferView":s=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":s=this.loadBuffer(t);break;case"material":s=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":s=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":s=this.loadSkin(t);break;case"animation":s=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":s=this.loadCamera(t);break;default:if(s=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!s)throw new Error("Unknown type: "+e);break}this.cache.add(n,s)}return s}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,s=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(s.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[Oe.KHR_BINARY_GLTF].body);let s=this.options;return new Promise(function(r,o){n.load(qn.resolveURL(t.uri,s.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let s=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+s)})}loadAccessor(e){let t=this,n=this.json,s=this.json.accessors[e];if(s.bufferView===void 0&&s.sparse===void 0){let o=Xa[s.type],a=ji[s.componentType],c=s.normalized===!0,l=new a(s.count*o);return Promise.resolve(new ut(l,o,c))}let r=[];return s.bufferView!==void 0?r.push(this.getDependency("bufferView",s.bufferView)):r.push(null),s.sparse!==void 0&&(r.push(this.getDependency("bufferView",s.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",s.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],c=Xa[s.type],l=ji[s.componentType],u=l.BYTES_PER_ELEMENT,h=u*c,f=s.byteOffset||0,p=s.bufferView!==void 0?n.bufferViews[s.bufferView].byteStride:void 0,g=s.normalized===!0,v,m;if(p&&p!==h){let d=Math.floor(f/p),T="InterleavedBuffer:"+s.bufferView+":"+s.componentType+":"+d+":"+s.count,S=t.cache.get(T);S||(v=new l(a,d*p,s.count*p/u),S=new ms(v,p/u),t.cache.add(T,S)),m=new gs(S,c,f%p/u,g)}else a===null?v=new l(s.count*c):v=new l(a,f,s.count*c),m=new ut(v,c,g);if(s.sparse!==void 0){let d=Xa.SCALAR,T=ji[s.sparse.indices.componentType],S=s.sparse.indices.byteOffset||0,b=s.sparse.values.byteOffset||0,D=new T(o[1],S,s.sparse.count*d),P=new l(o[2],b,s.sparse.count*c);a!==null&&(m=new ut(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let E=0,N=D.length;E<N;E++){let y=D[E];if(m.setX(y,P[E*c]),c>=2&&m.setY(y,P[E*c+1]),c>=3&&m.setZ(y,P[E*c+2]),c>=4&&m.setW(y,P[E*c+3]),c>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let c=n.manager.getHandler(o.uri);c!==null&&(a=c)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let s=this,r=this.json,o=r.textures[e],a=r.images[t],c=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[c])return this.textureCache[c];let l=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let f=(r.samplers||{})[o.sampler]||{};return u.magFilter=vu[f.magFilter]||Mt,u.minFilter=vu[f.minFilter]||tn,u.wrapS=Au[f.wrapS]||ri,u.wrapT=Au[f.wrapT]||ri,u.generateMipmaps=!u.isCompressedTexture&&u.minFilter!==bt&&u.minFilter!==Mt,s.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[c]=l,l}loadImageSource(e,t){let n=this,s=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=s.images[e],a=self.URL||self.webkitURL,c=o.uri||"",l=!1;if(o.bufferView!==void 0)c=n.getDependency("bufferView",o.bufferView).then(function(h){l=!0;let f=new Blob([h],{type:o.mimeType});return c=a.createObjectURL(f),c});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(c).then(function(h){return new Promise(function(f,p){let g=f;t.isImageBitmapLoader===!0&&(g=function(v){let m=new gt(v);m.needsUpdate=!0,f(m)}),t.load(qn.resolveURL(h,r.path),g,void 0,p)})}).then(function(h){return l===!0&&a.revokeObjectURL(c),Pn(h,o),h.userData.mimeType=o.mimeType||Jg(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",c),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,s){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[Oe.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[Oe.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let c=r.associations.get(o);o=r.extensions[Oe.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,c)}}return s!==void 0&&(o.colorSpace=s),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,s=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new xs,Dt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,c.sizeAttenuation=!1,this.cache.add(a,c)),n=c}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,c=this.cache.get(a);c||(c=new As,Dt.prototype.copy.call(c,n),c.color.copy(n.color),c.map=n.map,this.cache.add(a,c)),n=c}if(s||r||o){let a="ClonedMaterial:"+n.uuid+":";s&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let c=this.cache.get(a);c||(c=n.clone(),r&&(c.vertexColors=!0),o&&(c.flatShading=!0),s&&(c.normalScale&&(c.normalScale.y*=-1),c.clearcoatNormalScale&&(c.clearcoatNormalScale.y*=-1)),this.cache.add(a,c),this.associations.set(c,this.associations.get(n))),n=c}e.material=n}getMaterialType(){return Sn}loadMaterial(e){let t=this,n=this.json,s=this.extensions,r=n.materials[e],o,a={},c=r.extensions||{},l=[];if(c[Oe.KHR_MATERIALS_UNLIT]){let h=s[Oe.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),l.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new _e(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let f=h.baseColorFactor;a.color.setRGB(f[0],f[1],f[2],St),a.opacity=f[3]}h.baseColorTexture!==void 0&&l.push(t.assignTexture(a,"map",h.baseColorTexture,lt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(l.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),l.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(f){return f.getMaterialType&&f.getMaterialType(e)}),l.push(Promise.all(this._invokeAll(function(f){return f.extendMaterialParams&&f.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=It);let u=r.alphaMode||Wa.OPAQUE;if(u===Wa.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Wa.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==on&&(l.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new ze(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==on&&(l.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==on){let h=r.emissiveFactor;a.emissive=new _e().setRGB(h[0],h[1],h[2],St)}return r.emissiveTexture!==void 0&&o!==on&&l.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,lt)),Promise.all(l).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Pn(h,r),t.associations.set(h,{materials:e}),r.extensions&&ci(s,h,r),h})}createUniqueName(e){let t=et.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,s=this.primitiveCache;function r(a){return n[Oe.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(c){return xu(c,a,t)})}let o=[];for(let a=0,c=e.length;a<c;a++){let l=e[a],u=Kg(l),h=s[u];if(h)o.push(h.promise);else{let f;l.extensions&&l.extensions[Oe.KHR_DRACO_MESH_COMPRESSION]?f=r(l):f=xu(new Rt,l,t),s[u]={primitive:l,promise:f},o.push(f)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,s=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let c=0,l=o.length;c<l;c++){let u=o[c].material===void 0?jg(this.cache):this.getDependency("material",o[c].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(c){let l=c.slice(0,c.length-1),u=c[c.length-1],h=[];for(let p=0,g=u.length;p<g;p++){let v=u[p],m=o[p],d,T=l[p];if(m.mode===Xt.TRIANGLES||m.mode===Xt.TRIANGLE_STRIP||m.mode===Xt.TRIANGLE_FAN||m.mode===void 0)d=r.isSkinnedMesh===!0?new Ar(v,T):new pt(v,T),d.isSkinnedMesh===!0&&d.normalizeSkinWeights(),m.mode===Xt.TRIANGLE_STRIP?d.geometry=ka(d.geometry,Ir):m.mode===Xt.TRIANGLE_FAN&&(d.geometry=ka(d.geometry,Ss));else if(m.mode===Xt.LINES)d=new Sr(v,T);else if(m.mode===Xt.LINE_STRIP)d=new ki(v,T);else if(m.mode===Xt.LINE_LOOP)d=new _r(v,T);else if(m.mode===Xt.POINTS)d=new Tr(v,T);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(d.geometry.morphAttributes).length>0&&Zg(d,r),d.name=t.createUniqueName(r.name||"mesh_"+e),Pn(d,r),m.extensions&&ci(s,d,m),t.assignFinalMaterial(d),h.push(d)}for(let p=0,g=h.length;p<g;p++)t.associations.set(h[p],{meshes:e,primitives:p});if(h.length===1)return r.extensions&&ci(s,h[0],r),h[0];let f=new nn;r.extensions&&ci(s,f,r),t.associations.set(f,{meshes:e});for(let p=0,g=h.length;p<g;p++)f.add(h[p]);return f})}loadCamera(e){let t,n=this.json.cameras[e],s=n[n.type];if(!s){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new mt(ou.radToDeg(s.yfov),s.aspectRatio||1,s.znear||1,s.zfar||2e6):n.type==="orthographic"&&(t=new kn(-s.xmag,s.xmag,s.ymag,-s.ymag,s.znear,s.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Pn(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let s=0,r=t.joints.length;s<r;s++)n.push(this._loadNodeShallow(t.joints[s]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(s){let r=s.pop(),o=s,a=[],c=[];for(let l=0,u=o.length;l<u;l++){let h=o[l];if(h){a.push(h);let f=new Le;r!==null&&f.fromArray(r.array,l*16),c.push(f)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[l])}return new xr(a,c)})}loadAnimation(e){let t=this.json,n=this,s=t.animations[e],r=s.name?s.name:"animation_"+e,o=[],a=[],c=[],l=[],u=[];for(let h=0,f=s.channels.length;h<f;h++){let p=s.channels[h],g=s.samplers[p.sampler],v=p.target,m=v.node,d=s.parameters!==void 0?s.parameters[g.input]:g.input,T=s.parameters!==void 0?s.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",d)),c.push(this.getDependency("accessor",T)),l.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(c),Promise.all(l),Promise.all(u)]).then(function(h){let f=h[0],p=h[1],g=h[2],v=h[3],m=h[4],d=[];for(let T=0,S=f.length;T<S;T++){let b=f[T],D=p[T],P=g[T],E=v[T],N=m[T];if(b===void 0)continue;b.updateMatrix&&b.updateMatrix();let y=n._createAnimationTracks(b,D,P,E,N);if(y)for(let M=0;M<y.length;M++)d.push(y[M])}return new Er(r,void 0,d)})}createNodeMesh(e){let t=this.json,n=this,s=t.nodes[e];return s.mesh===void 0?null:n.getDependency("mesh",s.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,s.mesh,r);return s.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let c=0,l=s.weights.length;c<l;c++)a.morphTargetInfluences[c]=s.weights[c]}),o})}loadNode(e){let t=this.json,n=this,s=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=s.children||[];for(let l=0,u=a.length;l<u;l++)o.push(n.getDependency("node",a[l]));let c=s.skin===void 0?Promise.resolve(null):n.getDependency("skin",s.skin);return Promise.all([r,Promise.all(o),c]).then(function(l){let u=l[0],h=l[1],f=l[2];f!==null&&u.traverse(function(p){p.isSkinnedMesh&&p.bind(f,Qg)});for(let p=0,g=h.length;p<g;p++)u.add(h[p]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,s=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?s.createUniqueName(r.name):"",a=[],c=s._invokeOne(function(l){return l.createNodeMesh&&l.createNodeMesh(e)});return c&&a.push(c),r.camera!==void 0&&a.push(s.getDependency("camera",r.camera).then(function(l){return s._getNodeRef(s.cameraCache,r.camera,l)})),s._invokeAll(function(l){return l.createNodeAttachment&&l.createNodeAttachment(e)}).forEach(function(l){a.push(l)}),this.nodeCache[e]=Promise.all(a).then(function(l){let u;if(r.isBone===!0?u=new vs:l.length>1?u=new nn:l.length===1?u=l[0]:u=new rt,u!==l[0])for(let h=0,f=l.length;h<f;h++)u.add(l[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Pn(u,r),r.extensions&&ci(n,u,r),r.matrix!==void 0){let h=new Le;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return s.associations.has(u)||s.associations.set(u,{}),s.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],s=this,r=new nn;n.name&&(r.name=s.createUniqueName(n.name)),Pn(r,n),n.extensions&&ci(t,r,n);let o=n.nodes||[],a=[];for(let c=0,l=o.length;c<l;c++)a.push(s.getDependency("node",o[c]));return Promise.all(a).then(function(c){for(let u=0,h=c.length;u<h;u++)r.add(c[u]);let l=u=>{let h=new Map;for(let[f,p]of s.associations)(f instanceof Dt||f instanceof gt)&&h.set(f,p);return u.traverse(f=>{let p=s.associations.get(f);p!=null&&h.set(f,p)}),h};return s.associations=l(r),r})}_createAnimationTracks(e,t,n,s,r){let o=[],a=e.name?e.name:e.uuid,c=[];jn[r.path]===jn.weights?e.traverse(function(f){f.morphTargetInfluences&&c.push(f.name?f.name:f.uuid)}):c.push(a);let l;switch(jn[r.path]){case jn.weights:l=_n;break;case jn.rotation:l=Tn;break;case jn.position:case jn.scale:l=wn;break;default:n.itemSize===1?l=_n:l=wn;break}let u=s.interpolation!==void 0?qg[s.interpolation]:Fi,h=this._getArrayFromAccessor(n);for(let f=0,p=c.length;f<p;f++){let g=new l(c[f]+"."+jn[r.path],t.array,h,u);s.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=gc(t.constructor),s=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)s[r]=t[r]*n;t=s}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let s=this instanceof Tn?pc:Fr;return new s(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function $g(i,e,t){let n=e.attributes,s=new Vt;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],c=a.min,l=a.max;if(c!==void 0&&l!==void 0){if(s.set(new U(c[0],c[1],c[2]),new U(l[0],l[1],l[2])),a.normalized){let u=gc(ji[a.componentType]);s.min.multiplyScalar(u),s.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new U,c=new U;for(let l=0,u=r.length;l<u;l++){let h=r[l];if(h.POSITION!==void 0){let f=t.json.accessors[h.POSITION],p=f.min,g=f.max;if(p!==void 0&&g!==void 0){if(c.setX(Math.max(Math.abs(p[0]),Math.abs(g[0]))),c.setY(Math.max(Math.abs(p[1]),Math.abs(g[1]))),c.setZ(Math.max(Math.abs(p[2]),Math.abs(g[2]))),f.normalized){let v=gc(ji[f.componentType]);c.multiplyScalar(v)}a.max(c)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}s.expandByVector(a)}i.boundingBox=s;let o=new Nt;s.getCenter(o.center),o.radius=s.min.distanceTo(s.max)/2,i.boundingSphere=o}function xu(i,e,t){let n=e.attributes,s=[];function r(o,a){return t.getDependency("accessor",o).then(function(c){i.setAttribute(a,c)})}for(let o in n){let a=mc[o]||o.toLowerCase();a in i.attributes||s.push(r(n[o],a))}if(e.indices!==void 0&&!i.index){let o=t.getDependency("accessor",e.indices).then(function(a){i.setIndex(a)});s.push(o)}return Fe.workingColorSpace!==St&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Fe.workingColorSpace}" not supported.`),Pn(i,e),$g(i,e,t),Promise.all(s).then(function(){return e.targets!==void 0?Yg(i,e.targets,t):i})}var Mu;async function ev(i){let e=await Promise.all(Array.from({length:7},async(c,l)=>{let u=await fetch("./mesh7-"+l+".txt");if(!u.ok)throw Error("mesh");return u.text()})),t=c=>Uint8Array.from(atob(c),l=>l.charCodeAt(0)),n=t(e.join("")),s=await crypto.subtle.importKey("raw",t(i),"AES-GCM",!1,["decrypt"]),r=await crypto.subtle.decrypt({name:"AES-GCM",iv:n.slice(0,12)},s,n.slice(12)),o=await new Response(new Blob([r]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),a=new DataView(o).getUint32(8,!0);return[o.slice(0,a),"data:image/png;base64,"+new TextDecoder().decode(o.slice(a))]}// Keep UV coordinates and original facing direction unchanged for the muscle layers.
function deformProgressGeometry(geo,delta){
 const position=geo.getAttribute("position"),normal=geo.getAttribute("normal");
 geo.setAttribute("formaPosition",position.clone());
 geo.setAttribute("formaNormal",normal.clone());
 if(!Number.isFinite(delta)||Math.abs(delta)<1e-8)return;
 const smooth=(a,b,x)=>{const t=Math.max(0,Math.min(1,(x-a)/(b-a)));return t*t*(3-2*t)};
 const factor=Math.max(-.25,Math.min(.25,delta)),scale=956.023;
 for(let i=0;i<position.count;i++){
  const x=position.getX(i)*scale,y=position.getY(i)*scale,z=position.getZ(i)*scale;
  const w=smooth(730,930,y)*(1-smooth(1120,1390,y))*(1-smooth(205,265,Math.abs(x)));
  position.setXYZ(i,x*(1+factor*w)/scale,y/scale,(40+(z-40)*(1+factor*w))/scale);
 }
 position.needsUpdate=true;geo.computeVertexNormals();const updatedNormal=geo.getAttribute('normal'),baseNormal=geo.getAttribute('formaNormal'),basePosition=geo.getAttribute('formaPosition');for(let i=0;i<position.count;i++){const y=basePosition.getY(i)*956.023,x=Math.abs(basePosition.getX(i)*956.023);if(y<=730||y>=1390||x>=265)updatedNormal.setXYZ(i,baseNormal.getX(i),baseNormal.getY(i),baseNormal.getZ(i));}updatedNormal.needsUpdate=true;geo.computeBoundingBox();geo.computeBoundingSphere();
}
async function cv(i,e,t,sideSrc=null,shape=null){let[n,s]=await(Mu??=ev(t).catch(y=>{throw Mu=null,y}));if(!i.isConnected)return;let r=["","klatka","brzuch","czworoboczny","najszerszy grzbietu","prostowniki grzbietu","po\u015Bladki","barki","triceps","biceps","przedramiona","ty\u0142 ud","uda","przywodziciele","\u0142ydki","piszczelowy przedni"].map(y=>e.primary.includes(y)?3:e.secondary.includes(y)?2:1),o=new gr({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:!0}),a=new vr,c=new kn(-1,1,1,-1,.1,15);c.position.z=5;let l=(await new Or().parseAsync(n,"")).scene;l.rotation.y=0,l.position.y=-.899,a.add(l),a.add(new Pr(15004415,8557499,.92));for(let[y,M,w,W,B]of[[-60,80,74,16774371,2.3],[50,20,-42,9296639,2.4],[45,-20,50,12442111,.5],[-40,0,-34,8495103,1.75]]){let X=new Gi(W,B);X.position.set(y,M,w),a.add(X)}let u=await new Xi().loadAsync(s);u.colorSpace=lt;let sideTexture=u,sideReady=0;if(sideSrc){try{sideTexture=await new Xi().loadAsync(sideSrc);sideTexture.colorSpace=lt;sideReady=1}catch{sideTexture=u}}let h={value:1},f=Uint8Array.from(atob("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4vel2f1/EucDAAAAmNji93+m7ujyEecDAAAAmKjil5qeOtLlw/oAAAAAJqb4GYe/EAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYL/4/b1PpbYBBPgA="),y=>y.charCodeAt(0)),p=new Uint8Array(await new Response(new Blob([f]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()),g=new Uint8Array(850*1600*4);for(let y=0;y<850*1600;y++)g[y*4]=r[p[3*y]]*80,g[y*4+1]=p[y*3+1],g[y*4+2]=p[y*3+2],g[y*4+3]=255;let v=new Vi(g,850,1600);v.magFilter=v.minFilter=Mt,v.needsUpdate=!0,l.traverse(y=>{if(!y.isMesh)return;deformProgressGeometry(y.geometry,shape?.delta??0);let M=new Sn({roughness:.65,metalness:.09,color:16777215});y.material=M,M.onBeforeCompile=w=>{w.uniforms.layers={value:v},w.uniforms.avatar={value:u},w.uniforms.sideBeard={value:sideTexture},w.uniforms.sideReady={value:sideReady},w.uniforms.uShowMap=h,w.vertexShader=`attribute vec3 formaPosition;attribute vec3 formaNormal;varying vec3 orig;varying float nz;
`+w.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 orig=formaPosition*956.023;nz=formaNormal.z;`),w.fragmentShader=`varying vec3 orig;varying float nz;
 uniform sampler2D avatar;uniform sampler2D layers;uniform sampler2D sideBeard;uniform float sideReady;
 uniform float uShowMap;
 float zone(vec2 p,float a,float b,float w,float h,float slope){
 vec2 v=p-vec2(a,b);v.x-=v.y*slope;v/=vec2(w,h);return 1.-smoothstep(.55,1.14,dot(v,v));
 }
 `+w.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float x=abs(orig.x),y=orig.y,z=orig.z;
 vec2 p=vec2(x,y);
 float faceMix=smoothstep(1483.,1516.,y)*smoothstep(-31.,31.,z);
 vec2 uv=vec2(.495+orig.x/193.,.046+(y-1486.)/249.);
 vec3 face=texture2D(avatar,uv).rgb;
 vec2 texel=vec2(1./162.,1./227.);
 vec3 neighbors=texture2D(avatar,uv+vec2(texel.x,0.)).rgb+texture2D(avatar,uv-vec2(texel.x,0.)).rgb+texture2D(avatar,uv+vec2(0.,texel.y)).rgb+texture2D(avatar,uv-vec2(0.,texel.y)).rgb;
 face=clamp(face+.13*(face*4.-neighbors),0.,1.)*vec3(.91,1.12,1.18);
 faceMix*=(1.-smoothstep(.88,1.02,abs(uv.x-.5)*2.))*smoothstep(.002,.06,uv.y)*(1.-smoothstep(.925,.996,uv.y))*smoothstep(.06,.68,nz);
 float head=smoothstep(1445.,1495.,y);
 vec3 skinTone=mix(vec3(.44,.245,.199),texture2D(avatar,vec2(.52,.78)).rgb*vec3(.91,1.12,1.18),.40);
 float beardTop=1565.+24.*smoothstep(38.,88.,x)-10.*smoothstep(15.,70.,z);
 float backEdge=-16.+.014*(y-1555.)*(y-1555.)+9.*smoothstep(77.,92.,x);
 float low=1498.+20.*(1.-smoothstep(0.,68.,z));
 float beard=smoothstep(low-6.,low+13.,y)*(1.-smoothstep(beardTop-8.,beardTop+9.,y))*smoothstep(backEdge-10.,backEdge+8.,z);
 float sideburn=smoothstep(68.,84.,x)*smoothstep(1555.,1570.,y)*(1.-smoothstep(1590.,1604.,y))*smoothstep(-14.,-3.,z)*(1.-smoothstep(12.,25.,z));
 beard=max(beard,sideburn*.85);
 float hair=fract(sin(dot(orig,vec3(12.9898,78.233,31.416)))*43758.5453);
 float bu=.22+.055*smoothstep(-15.,65.,z),bv=.13+.135*smoothstep(1510.,1570.,y);if(orig.x>0.)bu=1.-bu;
 vec3 beardDetail=texture2D(avatar,vec2(bu,bv)).rgb*vec3(.91,1.12,1.18);
 vec3 beardBase=mix(vec3(.066,.045,.036),beardDetail,.62);
 vec3 refBeard=texture2D(sideBeard,vec2(.12+.50*smoothstep(-18.,70.,z),.22+.66*smoothstep(1510.,1595.,y))).rgb*vec3(1.45,1.58,1.65);
 vec3 beardColor=mix(beardBase,refBeard,.75*sideReady)*(.94+.12*hair);
 vec3 skin=mix(skinTone,beardColor,beard);
 vec3 base=mix(vec3(.015,.043,.082),skin,head);
 vec3 layer=texture2D(layers,vec2((x+.5+step(nz,0.)*425.)/850.,(y+.5)/1600.)).rgb;
 float coverage=smoothstep(.04,.18,layer.b)*smoothstep(.06,.32,abs(nz));
 vec3 pigment=vec3(.046,.22,.52);
 if(layer.r>.47) pigment=mix(pigment,vec3(1.,.61,.045),uShowMap);
 if(layer.r>.78) pigment=mix(pigment,vec3(.99,.034,.027),uShowMap);
 float bevel=.47+.59*layer.g+.14*layer.b;
 vec3 raised=pigment*bevel+vec3(.145,.185,.21)*(1.-smoothstep(.14,.37,layer.b));
 diffuseColor.rgb=mix(base,raised,coverage);
  `).replace("#include <opaque_fragment>",`
 outgoingLight+=vec3(.12,.23,.33)*pow(1.-abs(dot(normal,normalize(vViewPosition))),3.)*(1.-head);outgoingLight=mix(outgoingLight,face*vec3(.98,1.01,1.03),faceMix*.86);
 #include <opaque_fragment>`)}});// Asymmetric auricle: curved helix and antihelix, recessed concha, tragus, and lobule.
 const curve=(a,b,x)=>{const u=Math.max(0,Math.min(1,(x-a)/(b-a)));return u*u*(3-2*u)};
 const sq=x=>x*x;
 for(const sign of [-1,1]){
  const vertices=[],faces=[],colors=[],R=30,S=64;
  for(let i=0;i<=R;i++)for(let j=0;j<=S;j++){
   const k=i/R,q=j/S*Math.PI*2,v=k*Math.sin(q),u=k*Math.cos(q);
   const Y=1589+34*v+2*u,Z=-28+17.5*u*(1+.14*v)+4*v-2.5*v*v;
   const helix=Math.exp(-sq((k-.80)/.13))*(.48+.52*curve(-.86,-.25,v))*(.74+.26*curve(.85,0,u));
   const anti=Math.exp(-sq((u+.14-.24*v)/.19)-sq((v-.12)/.58));
   const concha=Math.exp(-sq((u-.22)/.34)-sq((v+.13)/.37));
   const tragus=Math.exp(-sq((u-.59)/.22)-sq((v+.17)/.23));
   const lobe=Math.exp(-sq((v+.69)/.27)-sq((u+.01)/.52));
   const X=85.2+.085*(Y-1589)+5*(1-k*k)+9.3*helix+4.5*anti-3.1*concha+4.2*tragus+5.8*lobe-6*k**10;
   vertices.push(sign*X/956.023,Y/956.023,Z/956.023);
   const tone=.90+.10*helix+.06*lobe-.13*concha;colors.push(.43*tone,.235*tone,.185*tone);
   const index=(S+1)*i+j;if(j&&i){if(sign>0)faces.push(index-S-2,index-S-1,index,index-S-2,index,index-1);else faces.push(index-S-2,index,index-S-1,index-S-2,index-1,index)}
  }
  const geo=new Rt();geo.setIndex(faces);geo.setAttribute("position",new wt(vertices,3));geo.setAttribute("color",new wt(colors,3));geo.computeVertexNormals();
  l.add(new pt(geo,new Sn({vertexColors:true,side:It,roughness:.72,metalness:0})));
 }
 let m=1,d=0,T=0,S=null;
const viewports=(width,height)=>{let gap=6,left=Math.floor((width-gap)/2),right=width-gap-left;return {width,height,left,right,gap,second:left+gap}};
const viewName=angle=>{const z=Math.cos(angle),x=Math.abs(Math.sin(angle));return z>.87?'Przód':z<-.87?'Tył':x>.87?'Profil':z>=0?'¾ przód':'¾ tył'};
function b(){
 T=0;const V=viewports(i.clientWidth,i.clientHeight);if(V.left<1||V.right<1||V.height<1)return;
 c.zoom=m;c.position.y=d;c.updateProjectionMatrix();const rotation=l.rotation.y;
 // One scene, one renderer and one WebGL context. Only the viewport and relative rotation change.
 o.setScissorTest(false);o.setViewport(0,0,V.width,V.height);o.clear();
 o.setScissorTest(true);
 try{
  o.setViewport(0,0,V.left,V.height);o.setScissor(0,0,V.left,V.height);o.render(a,c);
  l.rotation.y=rotation+Math.PI;
  o.setViewport(V.second,0,V.right,V.height);o.setScissor(V.second,0,V.right,V.height);o.render(a,c);
 }finally{l.rotation.y=rotation;o.setScissorTest(false);o.setViewport(0,0,V.width,V.height)}
 const labels=i.parentNode.querySelectorAll('[data-atlas-label]');
 if(labels.length>=2){labels[0].textContent=viewName(rotation);labels[1].textContent=viewName(rotation+Math.PI)}
}
function D(){T||(T=requestAnimationFrame(b))}
function P(){
 const V=viewports(i.clientWidth,i.clientHeight);if(V.left<1||V.height<1)return;
 let w=Math.max(.954,.438*V.height/V.left);o.setPixelRatio(Math.min(2,devicePixelRatio));o.setSize(V.width,V.height,!1);
 c.top=w;c.bottom=-w;c.right=w*V.left/V.height;c.left=-c.right;b()
}
let E=new ResizeObserver(P);E.observe(i),i.onpointerdown=y=>{y.isPrimary&&(S=[y.clientX,y.clientY,l.rotation.y,d],i.setPointerCapture(y.pointerId))},i.onpointermove=y=>{S&&y.isPrimary&&(l.rotation.y=S[2]+(y.clientX-S[0])*Math.PI*2/i.clientWidth,d=Math.max(-.49,Math.min(.49,S[3]+(y.clientY-S[1])*1.9/i.clientHeight/m))*(m>1),D())},i.onpointerup=i.onpointercancel=()=>S=null;let N=()=>{m=m===1?2:1,d=m===1?0:.46,i.parentNode.querySelector("button").textContent=m===1?"+":"\u2212",D()};return i.onkeydown=y=>{["ArrowLeft","ArrowRight"].includes(y.key)&&(l.rotation.y+=y.key==="ArrowLeft"?-.13:.13,D())},P(),{move:N,close(){E.disconnect(),cancelAnimationFrame(T),l.traverse(y=>{y.geometry?.dispose(),y.material?.dispose()}),v.dispose(),sideTexture!==u&&sideTexture.dispose(),u.dispose(),o.dispose(),o.forceContextLoss()}}}export{cv as mount};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
