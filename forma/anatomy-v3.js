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
var Ua=0,to=1,Pa=2;var aa=1,Fa=2,Ae=3,Ht=0,ht=1,Pt=2,ge=0,en=1,eo=2,no=3,io=4,La=5,Ie=100,Na=101,Oa=102,ka=103,za=104,Ha=200,Ga=201,Va=202,Wa=203,xs=204,_s=205,Ya=206,Xa=207,Ja=208,qa=209,Ka=210,ja=211,$a=212,Ac=213,tc=214,Ms=0,vs=1,ys=2,on=3,Bs=4,ws=5,Cs=6,Ss=7,ca=0,ec=1,nc=2,Ee=0,ic=1,sc=2,rc=3,oc=4,ac=5,cc=6,lc=7;var la=300,an=301,cn=302,bs=303,Is=304,Fi=306,Ts=1e3,Qe=1001,Zs=1002,Lt=1003,dc=1004;var kn=1005;var zt=1006,ki=1007;var De=1008;var se=1009,da=1010,ha=1011,In=1012,Ur=1013,Re=1014,ee=1015,Ln=1016,Pr=1017,Fr=1018,ln=1020,ua=35902,fa=1021,pa=1022,Ft=1023,ma=1024,ga=1025,nn=1026,dn=1027,Ea=1028,Lr=1029,xa=1030,Nr=1031;var Or=1033,li=33776,di=33777,hi=33778,ui=33779,Qs=35840,Ds=35841,Rs=35842,Us=35843,Ps=36196,Fs=37492,Ls=37496,Ns=37808,Os=37809,ks=37810,zs=37811,Hs=37812,Gs=37813,Vs=37814,Ws=37815,Ys=37816,Xs=37817,Js=37818,qs=37819,Ks=37820,js=37821,fi=36492,$s=36494,Ar=36495,_a=36283,tr=36284,er=36285,nr=36286;var pi=2300,ir=2301,zi=2302,so=2400,ro=2401,oo=2402;var hc=3200,uc=3201;var Ma=0,fc=1,pe="",Mt="srgb",pn="srgb-linear",Li="linear",YA="srgb";var Oe=7680;var ao=519,pc=512,mc=513,gc=514,va=515,Ec=516,xc=517,_c=518,Mc=519,co=35044;var lo="300 es",ne=2e3,mi=2001,xe=class{addEventListener(A,t){this._listeners===void 0&&(this._listeners={});let e=this._listeners;e[A]===void 0&&(e[A]=[]),e[A].indexOf(t)===-1&&e[A].push(t)}hasEventListener(A,t){if(this._listeners===void 0)return!1;let e=this._listeners;return e[A]!==void 0&&e[A].indexOf(t)!==-1}removeEventListener(A,t){if(this._listeners===void 0)return;let i=this._listeners[A];if(i!==void 0){let s=i.indexOf(t);s!==-1&&i.splice(s,1)}}dispatchEvent(A){if(this._listeners===void 0)return;let e=this._listeners[A.type];if(e!==void 0){A.target=this;let i=e.slice(0);for(let s=0,o=i.length;s<o;s++)i[s].call(this,A);A.target=null}}},ft=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ho=1234567,Cn=Math.PI/180,Tn=180/Math.PI;function mn(){let n=Math.random()*4294967295|0,A=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0;return(ft[n&255]+ft[n>>8&255]+ft[n>>16&255]+ft[n>>24&255]+"-"+ft[A&255]+ft[A>>8&255]+"-"+ft[A>>16&15|64]+ft[A>>24&255]+"-"+ft[t&63|128]+ft[t>>8&255]+"-"+ft[t>>16&255]+ft[t>>24&255]+ft[e&255]+ft[e>>8&255]+ft[e>>16&255]+ft[e>>24&255]).toLowerCase()}function dt(n,A,t){return Math.max(A,Math.min(t,n))}function kr(n,A){return(n%A+A)%A}function vc(n,A,t,e,i){return e+(n-A)*(i-e)/(t-A)}function yc(n,A,t){return n!==A?(t-n)/(A-n):0}function Sn(n,A,t){return(1-t)*n+t*A}function Bc(n,A,t,e){return Sn(n,A,1-Math.exp(-t*e))}function wc(n,A=1){return A-Math.abs(kr(n,A*2)-A)}function Cc(n,A,t){return n<=A?0:n>=t?1:(n=(n-A)/(t-A),n*n*(3-2*n))}function Sc(n,A,t){return n<=A?0:n>=t?1:(n=(n-A)/(t-A),n*n*n*(n*(n*6-15)+10))}function bc(n,A){return n+Math.floor(Math.random()*(A-n+1))}function Ic(n,A){return n+Math.random()*(A-n)}function Tc(n){return n*(.5-Math.random())}function Zc(n){n!==void 0&&(ho=n);let A=ho+=1831565813;return A=Math.imul(A^A>>>15,A|1),A^=A+Math.imul(A^A>>>7,A|61),((A^A>>>14)>>>0)/4294967296}function Qc(n){return n*Cn}function Dc(n){return n*Tn}function Rc(n){return(n&n-1)===0&&n!==0}function Uc(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Pc(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Fc(n,A,t,e,i){let s=Math.cos,o=Math.sin,r=s(t/2),a=o(t/2),c=s((A+e)/2),l=o((A+e)/2),u=s((A-e)/2),f=o((A-e)/2),h=s((e-A)/2),m=o((e-A)/2);switch(i){case"XYX":n.set(r*l,a*u,a*f,r*c);break;case"YZY":n.set(a*f,r*l,a*u,r*c);break;case"ZXZ":n.set(a*u,a*f,r*l,r*c);break;case"XZX":n.set(r*l,a*m,a*h,r*c);break;case"YXY":n.set(a*h,r*l,a*m,r*c);break;case"ZYZ":n.set(a*m,a*h,r*l,r*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function An(n,A){switch(A.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function mt(n,A){switch(A.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Wt={DEG2RAD:Cn,RAD2DEG:Tn,generateUUID:mn,clamp:dt,euclideanModulo:kr,mapLinear:vc,inverseLerp:yc,lerp:Sn,damp:Bc,pingpong:wc,smoothstep:Cc,smootherstep:Sc,randInt:bc,randFloat:Ic,randFloatSpread:Tc,seededRandom:Zc,degToRad:Qc,radToDeg:Dc,isPowerOfTwo:Rc,ceilPowerOfTwo:Uc,floorPowerOfTwo:Pc,setQuaternionFromProperEuler:Fc,normalize:mt,denormalize:An},HA=class n{constructor(A=0,t=0){n.prototype.isVector2=!0,this.x=A,this.y=t}get width(){return this.x}set width(A){this.x=A}get height(){return this.y}set height(A){this.y=A}set(A,t){return this.x=A,this.y=t,this}setScalar(A){return this.x=A,this.y=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y)}copy(A){return this.x=A.x,this.y=A.y,this}add(A){return this.x+=A.x,this.y+=A.y,this}addScalar(A){return this.x+=A,this.y+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this}subScalar(A){return this.x-=A,this.y-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this}multiply(A){return this.x*=A.x,this.y*=A.y,this}multiplyScalar(A){return this.x*=A,this.y*=A,this}divide(A){return this.x/=A.x,this.y/=A.y,this}divideScalar(A){return this.multiplyScalar(1/A)}applyMatrix3(A){let t=this.x,e=this.y,i=A.elements;return this.x=i[0]*t+i[3]*e+i[6],this.y=i[1]*t+i[4]*e+i[7],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this}clamp(A,t){return this.x=Math.max(A.x,Math.min(t.x,this.x)),this.y=Math.max(A.y,Math.min(t.y,this.y)),this}clampScalar(A,t){return this.x=Math.max(A,Math.min(t,this.x)),this.y=Math.max(A,Math.min(t,this.y)),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(Math.max(A,Math.min(t,e)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(A){return this.x*A.x+this.y*A.y}cross(A){return this.x*A.y-this.y*A.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(A){let t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;let e=this.dot(A)/t;return Math.acos(dt(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let t=this.x-A.x,e=this.y-A.y;return t*t+e*e}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this}equals(A){return A.x===this.x&&A.y===this.y}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this}rotateAround(A,t){let e=Math.cos(t),i=Math.sin(t),s=this.x-A.x,o=this.y-A.y;return this.x=s*e-o*i+A.x,this.y=s*i+o*e+A.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ZA=class n{constructor(A,t,e,i,s,o,r,a,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],A!==void 0&&this.set(A,t,e,i,s,o,r,a,c)}set(A,t,e,i,s,o,r,a,c){let l=this.elements;return l[0]=A,l[1]=i,l[2]=r,l[3]=t,l[4]=s,l[5]=a,l[6]=e,l[7]=o,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(A){let t=this.elements,e=A.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],this}extractBasis(A,t,e){return A.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),e.setFromMatrix3Column(this,2),this}setFromMatrix4(A){let t=A.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){let e=A.elements,i=t.elements,s=this.elements,o=e[0],r=e[3],a=e[6],c=e[1],l=e[4],u=e[7],f=e[2],h=e[5],m=e[8],E=i[0],p=i[3],d=i[6],w=i[1],B=i[4],v=i[7],D=i[2],C=i[5],S=i[8];return s[0]=o*E+r*w+a*D,s[3]=o*p+r*B+a*C,s[6]=o*d+r*v+a*S,s[1]=c*E+l*w+u*D,s[4]=c*p+l*B+u*C,s[7]=c*d+l*v+u*S,s[2]=f*E+h*w+m*D,s[5]=f*p+h*B+m*C,s[8]=f*d+h*v+m*S,this}multiplyScalar(A){let t=this.elements;return t[0]*=A,t[3]*=A,t[6]*=A,t[1]*=A,t[4]*=A,t[7]*=A,t[2]*=A,t[5]*=A,t[8]*=A,this}determinant(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],o=A[4],r=A[5],a=A[6],c=A[7],l=A[8];return t*o*l-t*r*c-e*s*l+e*r*a+i*s*c-i*o*a}invert(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],o=A[4],r=A[5],a=A[6],c=A[7],l=A[8],u=l*o-r*c,f=r*a-l*s,h=c*s-o*a,m=t*u+e*f+i*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let E=1/m;return A[0]=u*E,A[1]=(i*c-l*e)*E,A[2]=(r*e-i*o)*E,A[3]=f*E,A[4]=(l*t-i*a)*E,A[5]=(i*s-r*t)*E,A[6]=h*E,A[7]=(e*a-c*t)*E,A[8]=(o*t-e*s)*E,this}transpose(){let A,t=this.elements;return A=t[1],t[1]=t[3],t[3]=A,A=t[2],t[2]=t[6],t[6]=A,A=t[5],t[5]=t[7],t[7]=A,this}getNormalMatrix(A){return this.setFromMatrix4(A).invert().transpose()}transposeIntoArray(A){let t=this.elements;return A[0]=t[0],A[1]=t[3],A[2]=t[6],A[3]=t[1],A[4]=t[4],A[5]=t[7],A[6]=t[2],A[7]=t[5],A[8]=t[8],this}setUvTransform(A,t,e,i,s,o,r){let a=Math.cos(s),c=Math.sin(s);return this.set(e*a,e*c,-e*(a*o+c*r)+o+A,-i*c,i*a,-i*(-c*o+a*r)+r+t,0,0,1),this}scale(A,t){return this.premultiply(Hi.makeScale(A,t)),this}rotate(A){return this.premultiply(Hi.makeRotation(-A)),this}translate(A,t){return this.premultiply(Hi.makeTranslation(A,t)),this}makeTranslation(A,t){return A.isVector2?this.set(1,0,A.x,0,1,A.y,0,0,1):this.set(1,0,A,0,1,t,0,0,1),this}makeRotation(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,-e,0,e,t,0,0,0,1),this}makeScale(A,t){return this.set(A,0,0,0,t,0,0,0,1),this}equals(A){let t=this.elements,e=A.elements;for(let i=0;i<9;i++)if(t[i]!==e[i])return!1;return!0}fromArray(A,t=0){for(let e=0;e<9;e++)this.elements[e]=A[e+t];return this}toArray(A=[],t=0){let e=this.elements;return A[t]=e[0],A[t+1]=e[1],A[t+2]=e[2],A[t+3]=e[3],A[t+4]=e[4],A[t+5]=e[5],A[t+6]=e[6],A[t+7]=e[7],A[t+8]=e[8],A}clone(){return new this.constructor().fromArray(this.elements)}},Hi=new ZA;function ya(n){for(let A=n.length-1;A>=0;--A)if(n[A]>=65535)return!0;return!1}function Zn(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Lc(){let n=Zn("canvas");return n.style.display="block",n}var uo={};function Bn(n){n in uo||(uo[n]=!0,console.warn(n))}function Nc(n,A,t){return new Promise(function(e,i){function s(){switch(n.clientWaitSync(A,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:i();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:e()}}setTimeout(s,t)})}function Oc(n){let A=n.elements;A[2]=.5*A[2]+.5*A[3],A[6]=.5*A[6]+.5*A[7],A[10]=.5*A[10]+.5*A[11],A[14]=.5*A[14]+.5*A[15]}function kc(n){let A=n.elements;A[11]===-1?(A[10]=-A[10]-1,A[14]=-A[14]):(A[10]=-A[10],A[14]=-A[14]+1)}var kA={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(n,A,t){return this.enabled===!1||A===t||!A||!t||(this.spaces[A].transfer===YA&&(n.r=ie(n.r),n.g=ie(n.g),n.b=ie(n.b)),this.spaces[A].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[A].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===YA&&(n.r=sn(n.r),n.g=sn(n.g),n.b=sn(n.b))),n},fromWorkingColorSpace:function(n,A){return this.convert(n,this.workingColorSpace,A)},toWorkingColorSpace:function(n,A){return this.convert(n,A,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===pe?Li:this.spaces[n].transfer},getLuminanceCoefficients:function(n,A=this.workingColorSpace){return n.fromArray(this.spaces[A].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,A,t){return n.copy(this.spaces[A].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ie(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var fo=[.64,.33,.3,.6,.15,.06],po=[.2126,.7152,.0722],mo=[.3127,.329],go=new ZA().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Eo=new ZA().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);kA.define({[pn]:{primaries:fo,whitePoint:mo,transfer:Li,toXYZ:go,fromXYZ:Eo,luminanceCoefficients:po,workingColorSpaceConfig:{unpackColorSpace:Mt},outputColorSpaceConfig:{drawingBufferColorSpace:Mt}},[Mt]:{primaries:fo,whitePoint:mo,transfer:YA,toXYZ:go,fromXYZ:Eo,luminanceCoefficients:po,outputColorSpaceConfig:{drawingBufferColorSpace:Mt}}});var ke,sr=class{static getDataURL(A){if(/^data:/i.test(A.src)||typeof HTMLCanvasElement>"u")return A.src;let t;if(A instanceof HTMLCanvasElement)t=A;else{ke===void 0&&(ke=Zn("canvas")),ke.width=A.width,ke.height=A.height;let e=ke.getContext("2d");A instanceof ImageData?e.putImageData(A,0,0):e.drawImage(A,0,0,A.width,A.height),t=ke}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",A),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(A){if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap){let t=Zn("canvas");t.width=A.width,t.height=A.height;let e=t.getContext("2d");e.drawImage(A,0,0,A.width,A.height);let i=e.getImageData(0,0,A.width,A.height),s=i.data;for(let o=0;o<s.length;o++)s[o]=ie(s[o]/255)*255;return e.putImageData(i,0,0),t}else if(A.data){let t=A.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(ie(t[e]/255)*255):t[e]=ie(t[e]);return{data:t,width:A.width,height:A.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),A}},zc=0,gi=class{constructor(A=null){this.isSource=!0,Object.defineProperty(this,"id",{value:zc++}),this.uuid=mn(),this.data=A,this.dataReady=!0,this.version=0}set needsUpdate(A){A===!0&&this.version++}toJSON(A){let t=A===void 0||typeof A=="string";if(!t&&A.images[this.uuid]!==void 0)return A.images[this.uuid];let e={uuid:this.uuid,url:""},i=this.data;if(i!==null){let s;if(Array.isArray(i)){s=[];for(let o=0,r=i.length;o<r;o++)i[o].isDataTexture?s.push(Gi(i[o].image)):s.push(Gi(i[o]))}else s=Gi(i);e.url=s}return t||(A.images[this.uuid]=e),e}};function Gi(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sr.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hc=0,St=class n extends xe{constructor(A=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,e=Qe,i=Qe,s=zt,o=De,r=Ft,a=se,c=n.DEFAULT_ANISOTROPY,l=pe){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hc++}),this.uuid=mn(),this.name="",this.source=new gi(A),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=e,this.wrapT=i,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=a,this.offset=new HA(0,0),this.repeat=new HA(1,1),this.center=new HA(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ZA,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=l,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(A=null){this.source.data=A}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(A){return this.name=A.name,this.source=A.source,this.mipmaps=A.mipmaps.slice(0),this.mapping=A.mapping,this.channel=A.channel,this.wrapS=A.wrapS,this.wrapT=A.wrapT,this.magFilter=A.magFilter,this.minFilter=A.minFilter,this.anisotropy=A.anisotropy,this.format=A.format,this.internalFormat=A.internalFormat,this.type=A.type,this.offset.copy(A.offset),this.repeat.copy(A.repeat),this.center.copy(A.center),this.rotation=A.rotation,this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrix.copy(A.matrix),this.generateMipmaps=A.generateMipmaps,this.premultiplyAlpha=A.premultiplyAlpha,this.flipY=A.flipY,this.unpackAlignment=A.unpackAlignment,this.colorSpace=A.colorSpace,this.userData=JSON.parse(JSON.stringify(A.userData)),this.needsUpdate=!0,this}toJSON(A){let t=A===void 0||typeof A=="string";if(!t&&A.textures[this.uuid]!==void 0)return A.textures[this.uuid];let e={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(A).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(e.userData=this.userData),t||(A.textures[this.uuid]=e),e}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(A){if(this.mapping!==la)return A;if(A.applyMatrix3(this.matrix),A.x<0||A.x>1)switch(this.wrapS){case Ts:A.x=A.x-Math.floor(A.x);break;case Qe:A.x=A.x<0?0:1;break;case Zs:Math.abs(Math.floor(A.x)%2)===1?A.x=Math.ceil(A.x)-A.x:A.x=A.x-Math.floor(A.x);break}if(A.y<0||A.y>1)switch(this.wrapT){case Ts:A.y=A.y-Math.floor(A.y);break;case Qe:A.y=A.y<0?0:1;break;case Zs:Math.abs(Math.floor(A.y)%2)===1?A.y=Math.ceil(A.y)-A.y:A.y=A.y-Math.floor(A.y);break}return this.flipY&&(A.y=1-A.y),A}set needsUpdate(A){A===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(A){A===!0&&this.pmremVersion++}};St.DEFAULT_IMAGE=null;St.DEFAULT_MAPPING=la;St.DEFAULT_ANISOTROPY=1;var it=class n{constructor(A=0,t=0,e=0,i=1){n.prototype.isVector4=!0,this.x=A,this.y=t,this.z=e,this.w=i}get width(){return this.z}set width(A){this.z=A}get height(){return this.w}set height(A){this.w=A}set(A,t,e,i){return this.x=A,this.y=t,this.z=e,this.w=i,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this.w=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setW(A){return this.w=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this.w=A.w!==void 0?A.w:1,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this.w+=A.w,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this.w+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this.w=A.w+t.w,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this.w+=A.w*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this.w-=A.w,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this.w-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this.w=A.w-t.w,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this.w*=A.w,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this.w*=A,this}applyMatrix4(A){let t=this.x,e=this.y,i=this.z,s=this.w,o=A.elements;return this.x=o[0]*t+o[4]*e+o[8]*i+o[12]*s,this.y=o[1]*t+o[5]*e+o[9]*i+o[13]*s,this.z=o[2]*t+o[6]*e+o[10]*i+o[14]*s,this.w=o[3]*t+o[7]*e+o[11]*i+o[15]*s,this}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this.w/=A.w,this}divideScalar(A){return this.multiplyScalar(1/A)}setAxisAngleFromQuaternion(A){this.w=2*Math.acos(A.w);let t=Math.sqrt(1-A.w*A.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=A.x/t,this.y=A.y/t,this.z=A.z/t),this}setAxisAngleFromRotationMatrix(A){let t,e,i,s,a=A.elements,c=a[0],l=a[4],u=a[8],f=a[1],h=a[5],m=a[9],E=a[2],p=a[6],d=a[10];if(Math.abs(l-f)<.01&&Math.abs(u-E)<.01&&Math.abs(m-p)<.01){if(Math.abs(l+f)<.1&&Math.abs(u+E)<.1&&Math.abs(m+p)<.1&&Math.abs(c+h+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let B=(c+1)/2,v=(h+1)/2,D=(d+1)/2,C=(l+f)/4,S=(u+E)/4,R=(m+p)/4;return B>v&&B>D?B<.01?(e=0,i=.707106781,s=.707106781):(e=Math.sqrt(B),i=C/e,s=S/e):v>D?v<.01?(e=.707106781,i=0,s=.707106781):(i=Math.sqrt(v),e=C/i,s=R/i):D<.01?(e=.707106781,i=.707106781,s=0):(s=Math.sqrt(D),e=S/s,i=R/s),this.set(e,i,s,t),this}let w=Math.sqrt((p-m)*(p-m)+(u-E)*(u-E)+(f-l)*(f-l));return Math.abs(w)<.001&&(w=1),this.x=(p-m)/w,this.y=(u-E)/w,this.z=(f-l)/w,this.w=Math.acos((c+h+d-1)/2),this}setFromMatrixPosition(A){let t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this.w=Math.min(this.w,A.w),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this.w=Math.max(this.w,A.w),this}clamp(A,t){return this.x=Math.max(A.x,Math.min(t.x,this.x)),this.y=Math.max(A.y,Math.min(t.y,this.y)),this.z=Math.max(A.z,Math.min(t.z,this.z)),this.w=Math.max(A.w,Math.min(t.w,this.w)),this}clampScalar(A,t){return this.x=Math.max(A,Math.min(t,this.x)),this.y=Math.max(A,Math.min(t,this.y)),this.z=Math.max(A,Math.min(t,this.z)),this.w=Math.max(A,Math.min(t,this.w)),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(Math.max(A,Math.min(t,e)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z+this.w*A.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this.w+=(A.w-this.w)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this.z=A.z+(t.z-A.z)*e,this.w=A.w+(t.w-A.w)*e,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z&&A.w===this.w}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this.w=A[t+3],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A[t+3]=this.w,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this.w=A.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rr=class extends xe{constructor(A=1,t=1,e={}){super(),this.isRenderTarget=!0,this.width=A,this.height=t,this.depth=1,this.scissor=new it(0,0,A,t),this.scissorTest=!1,this.viewport=new it(0,0,A,t);let i={width:A,height:t,depth:1};e=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:zt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},e);let s=new St(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace);s.flipY=!1,s.generateMipmaps=e.generateMipmaps,s.internalFormat=e.internalFormat,this.textures=[];let o=e.count;for(let r=0;r<o;r++)this.textures[r]=s.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.depthTexture=e.depthTexture,this.samples=e.samples}get texture(){return this.textures[0]}set texture(A){this.textures[0]=A}setSize(A,t,e=1){if(this.width!==A||this.height!==t||this.depth!==e){this.width=A,this.height=t,this.depth=e;for(let i=0,s=this.textures.length;i<s;i++)this.textures[i].image.width=A,this.textures[i].image.height=t,this.textures[i].image.depth=e;this.dispose()}this.viewport.set(0,0,A,t),this.scissor.set(0,0,A,t)}clone(){return new this.constructor().copy(this)}copy(A){this.width=A.width,this.height=A.height,this.depth=A.depth,this.scissor.copy(A.scissor),this.scissorTest=A.scissorTest,this.viewport.copy(A.viewport),this.textures.length=0;for(let e=0,i=A.textures.length;e<i;e++)this.textures[e]=A.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0;let t=Object.assign({},A.texture.image);return this.texture.source=new gi(t),this.depthBuffer=A.depthBuffer,this.stencilBuffer=A.stencilBuffer,this.resolveDepthBuffer=A.resolveDepthBuffer,this.resolveStencilBuffer=A.resolveStencilBuffer,A.depthTexture!==null&&(this.depthTexture=A.depthTexture.clone()),this.samples=A.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},re=class extends rr{constructor(A=1,t=1,e={}){super(A,t,e),this.isWebGLRenderTarget=!0}},Ei=class extends St{constructor(A=null,t=1,e=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:A,width:t,height:e,depth:i},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(A){this.layerUpdates.add(A)}clearLayerUpdates(){this.layerUpdates.clear()}};var or=class extends St{constructor(A=null,t=1,e=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:A,width:t,height:e,depth:i},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Qe,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var _e=class{constructor(A=0,t=0,e=0,i=1){this.isQuaternion=!0,this._x=A,this._y=t,this._z=e,this._w=i}static slerpFlat(A,t,e,i,s,o,r){let a=e[i+0],c=e[i+1],l=e[i+2],u=e[i+3],f=s[o+0],h=s[o+1],m=s[o+2],E=s[o+3];if(r===0){A[t+0]=a,A[t+1]=c,A[t+2]=l,A[t+3]=u;return}if(r===1){A[t+0]=f,A[t+1]=h,A[t+2]=m,A[t+3]=E;return}if(u!==E||a!==f||c!==h||l!==m){let p=1-r,d=a*f+c*h+l*m+u*E,w=d>=0?1:-1,B=1-d*d;if(B>Number.EPSILON){let D=Math.sqrt(B),C=Math.atan2(D,d*w);p=Math.sin(p*C)/D,r=Math.sin(r*C)/D}let v=r*w;if(a=a*p+f*v,c=c*p+h*v,l=l*p+m*v,u=u*p+E*v,p===1-r){let D=1/Math.sqrt(a*a+c*c+l*l+u*u);a*=D,c*=D,l*=D,u*=D}}A[t]=a,A[t+1]=c,A[t+2]=l,A[t+3]=u}static multiplyQuaternionsFlat(A,t,e,i,s,o){let r=e[i],a=e[i+1],c=e[i+2],l=e[i+3],u=s[o],f=s[o+1],h=s[o+2],m=s[o+3];return A[t]=r*m+l*u+a*h-c*f,A[t+1]=a*m+l*f+c*u-r*h,A[t+2]=c*m+l*h+r*f-a*u,A[t+3]=l*m-r*u-a*f-c*h,A}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get w(){return this._w}set w(A){this._w=A,this._onChangeCallback()}set(A,t,e,i){return this._x=A,this._y=t,this._z=e,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(A){return this._x=A.x,this._y=A.y,this._z=A.z,this._w=A.w,this._onChangeCallback(),this}setFromEuler(A,t=!0){let e=A._x,i=A._y,s=A._z,o=A._order,r=Math.cos,a=Math.sin,c=r(e/2),l=r(i/2),u=r(s/2),f=a(e/2),h=a(i/2),m=a(s/2);switch(o){case"XYZ":this._x=f*l*u+c*h*m,this._y=c*h*u-f*l*m,this._z=c*l*m+f*h*u,this._w=c*l*u-f*h*m;break;case"YXZ":this._x=f*l*u+c*h*m,this._y=c*h*u-f*l*m,this._z=c*l*m-f*h*u,this._w=c*l*u+f*h*m;break;case"ZXY":this._x=f*l*u-c*h*m,this._y=c*h*u+f*l*m,this._z=c*l*m+f*h*u,this._w=c*l*u-f*h*m;break;case"ZYX":this._x=f*l*u-c*h*m,this._y=c*h*u+f*l*m,this._z=c*l*m-f*h*u,this._w=c*l*u+f*h*m;break;case"YZX":this._x=f*l*u+c*h*m,this._y=c*h*u+f*l*m,this._z=c*l*m-f*h*u,this._w=c*l*u-f*h*m;break;case"XZY":this._x=f*l*u-c*h*m,this._y=c*h*u-f*l*m,this._z=c*l*m+f*h*u,this._w=c*l*u+f*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(A,t){let e=t/2,i=Math.sin(e);return this._x=A.x*i,this._y=A.y*i,this._z=A.z*i,this._w=Math.cos(e),this._onChangeCallback(),this}setFromRotationMatrix(A){let t=A.elements,e=t[0],i=t[4],s=t[8],o=t[1],r=t[5],a=t[9],c=t[2],l=t[6],u=t[10],f=e+r+u;if(f>0){let h=.5/Math.sqrt(f+1);this._w=.25/h,this._x=(l-a)*h,this._y=(s-c)*h,this._z=(o-i)*h}else if(e>r&&e>u){let h=2*Math.sqrt(1+e-r-u);this._w=(l-a)/h,this._x=.25*h,this._y=(i+o)/h,this._z=(s+c)/h}else if(r>u){let h=2*Math.sqrt(1+r-e-u);this._w=(s-c)/h,this._x=(i+o)/h,this._y=.25*h,this._z=(a+l)/h}else{let h=2*Math.sqrt(1+u-e-r);this._w=(o-i)/h,this._x=(s+c)/h,this._y=(a+l)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(A,t){let e=A.dot(t)+1;return e<Number.EPSILON?(e=0,Math.abs(A.x)>Math.abs(A.z)?(this._x=-A.y,this._y=A.x,this._z=0,this._w=e):(this._x=0,this._y=-A.z,this._z=A.y,this._w=e)):(this._x=A.y*t.z-A.z*t.y,this._y=A.z*t.x-A.x*t.z,this._z=A.x*t.y-A.y*t.x,this._w=e),this.normalize()}angleTo(A){return 2*Math.acos(Math.abs(dt(this.dot(A),-1,1)))}rotateTowards(A,t){let e=this.angleTo(A);if(e===0)return this;let i=Math.min(1,t/e);return this.slerp(A,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(A){return this._x*A._x+this._y*A._y+this._z*A._z+this._w*A._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let A=this.length();return A===0?(this._x=0,this._y=0,this._z=0,this._w=1):(A=1/A,this._x=this._x*A,this._y=this._y*A,this._z=this._z*A,this._w=this._w*A),this._onChangeCallback(),this}multiply(A){return this.multiplyQuaternions(this,A)}premultiply(A){return this.multiplyQuaternions(A,this)}multiplyQuaternions(A,t){let e=A._x,i=A._y,s=A._z,o=A._w,r=t._x,a=t._y,c=t._z,l=t._w;return this._x=e*l+o*r+i*c-s*a,this._y=i*l+o*a+s*r-e*c,this._z=s*l+o*c+e*a-i*r,this._w=o*l-e*r-i*a-s*c,this._onChangeCallback(),this}slerp(A,t){if(t===0)return this;if(t===1)return this.copy(A);let e=this._x,i=this._y,s=this._z,o=this._w,r=o*A._w+e*A._x+i*A._y+s*A._z;if(r<0?(this._w=-A._w,this._x=-A._x,this._y=-A._y,this._z=-A._z,r=-r):this.copy(A),r>=1)return this._w=o,this._x=e,this._y=i,this._z=s,this;let a=1-r*r;if(a<=Number.EPSILON){let h=1-t;return this._w=h*o+t*this._w,this._x=h*e+t*this._x,this._y=h*i+t*this._y,this._z=h*s+t*this._z,this.normalize(),this}let c=Math.sqrt(a),l=Math.atan2(c,r),u=Math.sin((1-t)*l)/c,f=Math.sin(t*l)/c;return this._w=o*u+this._w*f,this._x=e*u+this._x*f,this._y=i*u+this._y*f,this._z=s*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(A,t,e){return this.copy(A).slerp(t,e)}random(){let A=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),e=Math.random(),i=Math.sqrt(1-e),s=Math.sqrt(e);return this.set(i*Math.sin(A),i*Math.cos(A),s*Math.sin(t),s*Math.cos(t))}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._w===this._w}fromArray(A,t=0){return this._x=A[t],this._y=A[t+1],this._z=A[t+2],this._w=A[t+3],this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._w,A}fromBufferAttribute(A,t){return this._x=A.getX(t),this._y=A.getY(t),this._z=A.getZ(t),this._w=A.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(A=0,t=0,e=0){n.prototype.isVector3=!0,this.x=A,this.y=t,this.z=e}set(A,t,e){return e===void 0&&(e=this.z),this.x=A,this.y=t,this.z=e,this}setScalar(A){return this.x=A,this.y=A,this.z=A,this}setX(A){return this.x=A,this}setY(A){return this.y=A,this}setZ(A){return this.z=A,this}setComponent(A,t){switch(A){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+A)}return this}getComponent(A){switch(A){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+A)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(A){return this.x=A.x,this.y=A.y,this.z=A.z,this}add(A){return this.x+=A.x,this.y+=A.y,this.z+=A.z,this}addScalar(A){return this.x+=A,this.y+=A,this.z+=A,this}addVectors(A,t){return this.x=A.x+t.x,this.y=A.y+t.y,this.z=A.z+t.z,this}addScaledVector(A,t){return this.x+=A.x*t,this.y+=A.y*t,this.z+=A.z*t,this}sub(A){return this.x-=A.x,this.y-=A.y,this.z-=A.z,this}subScalar(A){return this.x-=A,this.y-=A,this.z-=A,this}subVectors(A,t){return this.x=A.x-t.x,this.y=A.y-t.y,this.z=A.z-t.z,this}multiply(A){return this.x*=A.x,this.y*=A.y,this.z*=A.z,this}multiplyScalar(A){return this.x*=A,this.y*=A,this.z*=A,this}multiplyVectors(A,t){return this.x=A.x*t.x,this.y=A.y*t.y,this.z=A.z*t.z,this}applyEuler(A){return this.applyQuaternion(xo.setFromEuler(A))}applyAxisAngle(A,t){return this.applyQuaternion(xo.setFromAxisAngle(A,t))}applyMatrix3(A){let t=this.x,e=this.y,i=this.z,s=A.elements;return this.x=s[0]*t+s[3]*e+s[6]*i,this.y=s[1]*t+s[4]*e+s[7]*i,this.z=s[2]*t+s[5]*e+s[8]*i,this}applyNormalMatrix(A){return this.applyMatrix3(A).normalize()}applyMatrix4(A){let t=this.x,e=this.y,i=this.z,s=A.elements,o=1/(s[3]*t+s[7]*e+s[11]*i+s[15]);return this.x=(s[0]*t+s[4]*e+s[8]*i+s[12])*o,this.y=(s[1]*t+s[5]*e+s[9]*i+s[13])*o,this.z=(s[2]*t+s[6]*e+s[10]*i+s[14])*o,this}applyQuaternion(A){let t=this.x,e=this.y,i=this.z,s=A.x,o=A.y,r=A.z,a=A.w,c=2*(o*i-r*e),l=2*(r*t-s*i),u=2*(s*e-o*t);return this.x=t+a*c+o*u-r*l,this.y=e+a*l+r*c-s*u,this.z=i+a*u+s*l-o*c,this}project(A){return this.applyMatrix4(A.matrixWorldInverse).applyMatrix4(A.projectionMatrix)}unproject(A){return this.applyMatrix4(A.projectionMatrixInverse).applyMatrix4(A.matrixWorld)}transformDirection(A){let t=this.x,e=this.y,i=this.z,s=A.elements;return this.x=s[0]*t+s[4]*e+s[8]*i,this.y=s[1]*t+s[5]*e+s[9]*i,this.z=s[2]*t+s[6]*e+s[10]*i,this.normalize()}divide(A){return this.x/=A.x,this.y/=A.y,this.z/=A.z,this}divideScalar(A){return this.multiplyScalar(1/A)}min(A){return this.x=Math.min(this.x,A.x),this.y=Math.min(this.y,A.y),this.z=Math.min(this.z,A.z),this}max(A){return this.x=Math.max(this.x,A.x),this.y=Math.max(this.y,A.y),this.z=Math.max(this.z,A.z),this}clamp(A,t){return this.x=Math.max(A.x,Math.min(t.x,this.x)),this.y=Math.max(A.y,Math.min(t.y,this.y)),this.z=Math.max(A.z,Math.min(t.z,this.z)),this}clampScalar(A,t){return this.x=Math.max(A,Math.min(t,this.x)),this.y=Math.max(A,Math.min(t,this.y)),this.z=Math.max(A,Math.min(t,this.z)),this}clampLength(A,t){let e=this.length();return this.divideScalar(e||1).multiplyScalar(Math.max(A,Math.min(t,e)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(A){return this.x*A.x+this.y*A.y+this.z*A.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(A){return this.normalize().multiplyScalar(A)}lerp(A,t){return this.x+=(A.x-this.x)*t,this.y+=(A.y-this.y)*t,this.z+=(A.z-this.z)*t,this}lerpVectors(A,t,e){return this.x=A.x+(t.x-A.x)*e,this.y=A.y+(t.y-A.y)*e,this.z=A.z+(t.z-A.z)*e,this}cross(A){return this.crossVectors(this,A)}crossVectors(A,t){let e=A.x,i=A.y,s=A.z,o=t.x,r=t.y,a=t.z;return this.x=i*a-s*r,this.y=s*o-e*a,this.z=e*r-i*o,this}projectOnVector(A){let t=A.lengthSq();if(t===0)return this.set(0,0,0);let e=A.dot(this)/t;return this.copy(A).multiplyScalar(e)}projectOnPlane(A){return Vi.copy(this).projectOnVector(A),this.sub(Vi)}reflect(A){return this.sub(Vi.copy(A).multiplyScalar(2*this.dot(A)))}angleTo(A){let t=Math.sqrt(this.lengthSq()*A.lengthSq());if(t===0)return Math.PI/2;let e=this.dot(A)/t;return Math.acos(dt(e,-1,1))}distanceTo(A){return Math.sqrt(this.distanceToSquared(A))}distanceToSquared(A){let t=this.x-A.x,e=this.y-A.y,i=this.z-A.z;return t*t+e*e+i*i}manhattanDistanceTo(A){return Math.abs(this.x-A.x)+Math.abs(this.y-A.y)+Math.abs(this.z-A.z)}setFromSpherical(A){return this.setFromSphericalCoords(A.radius,A.phi,A.theta)}setFromSphericalCoords(A,t,e){let i=Math.sin(t)*A;return this.x=i*Math.sin(e),this.y=Math.cos(t)*A,this.z=i*Math.cos(e),this}setFromCylindrical(A){return this.setFromCylindricalCoords(A.radius,A.theta,A.y)}setFromCylindricalCoords(A,t,e){return this.x=A*Math.sin(t),this.y=e,this.z=A*Math.cos(t),this}setFromMatrixPosition(A){let t=A.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(A){let t=this.setFromMatrixColumn(A,0).length(),e=this.setFromMatrixColumn(A,1).length(),i=this.setFromMatrixColumn(A,2).length();return this.x=t,this.y=e,this.z=i,this}setFromMatrixColumn(A,t){return this.fromArray(A.elements,t*4)}setFromMatrix3Column(A,t){return this.fromArray(A.elements,t*3)}setFromEuler(A){return this.x=A._x,this.y=A._y,this.z=A._z,this}setFromColor(A){return this.x=A.r,this.y=A.g,this.z=A.b,this}equals(A){return A.x===this.x&&A.y===this.y&&A.z===this.z}fromArray(A,t=0){return this.x=A[t],this.y=A[t+1],this.z=A[t+2],this}toArray(A=[],t=0){return A[t]=this.x,A[t+1]=this.y,A[t+2]=this.z,A}fromBufferAttribute(A,t){return this.x=A.getX(t),this.y=A.getY(t),this.z=A.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let A=Math.random()*Math.PI*2,t=Math.random()*2-1,e=Math.sqrt(1-t*t);return this.x=e*Math.cos(A),this.y=t,this.z=e*Math.sin(A),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vi=new P,xo=new _e,Ue=class{constructor(A=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=A,this.max=t}set(A,t){return this.min.copy(A),this.max.copy(t),this}setFromArray(A){this.makeEmpty();for(let t=0,e=A.length;t<e;t+=3)this.expandByPoint(Dt.fromArray(A,t));return this}setFromBufferAttribute(A){this.makeEmpty();for(let t=0,e=A.count;t<e;t++)this.expandByPoint(Dt.fromBufferAttribute(A,t));return this}setFromPoints(A){this.makeEmpty();for(let t=0,e=A.length;t<e;t++)this.expandByPoint(A[t]);return this}setFromCenterAndSize(A,t){let e=Dt.copy(t).multiplyScalar(.5);return this.min.copy(A).sub(e),this.max.copy(A).add(e),this}setFromObject(A,t=!1){return this.makeEmpty(),this.expandByObject(A,t)}clone(){return new this.constructor().copy(this)}copy(A){return this.min.copy(A.min),this.max.copy(A.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(A){return this.isEmpty()?A.set(0,0,0):A.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(A){return this.isEmpty()?A.set(0,0,0):A.subVectors(this.max,this.min)}expandByPoint(A){return this.min.min(A),this.max.max(A),this}expandByVector(A){return this.min.sub(A),this.max.add(A),this}expandByScalar(A){return this.min.addScalar(-A),this.max.addScalar(A),this}expandByObject(A,t=!1){A.updateWorldMatrix(!1,!1);let e=A.geometry;if(e!==void 0){let s=e.getAttribute("position");if(t===!0&&s!==void 0&&A.isInstancedMesh!==!0)for(let o=0,r=s.count;o<r;o++)A.isMesh===!0?A.getVertexPosition(o,Dt):Dt.fromBufferAttribute(s,o),Dt.applyMatrix4(A.matrixWorld),this.expandByPoint(Dt);else A.boundingBox!==void 0?(A.boundingBox===null&&A.computeBoundingBox(),zn.copy(A.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),zn.copy(e.boundingBox)),zn.applyMatrix4(A.matrixWorld),this.union(zn)}let i=A.children;for(let s=0,o=i.length;s<o;s++)this.expandByObject(i[s],t);return this}containsPoint(A){return A.x>=this.min.x&&A.x<=this.max.x&&A.y>=this.min.y&&A.y<=this.max.y&&A.z>=this.min.z&&A.z<=this.max.z}containsBox(A){return this.min.x<=A.min.x&&A.max.x<=this.max.x&&this.min.y<=A.min.y&&A.max.y<=this.max.y&&this.min.z<=A.min.z&&A.max.z<=this.max.z}getParameter(A,t){return t.set((A.x-this.min.x)/(this.max.x-this.min.x),(A.y-this.min.y)/(this.max.y-this.min.y),(A.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(A){return A.max.x>=this.min.x&&A.min.x<=this.max.x&&A.max.y>=this.min.y&&A.min.y<=this.max.y&&A.max.z>=this.min.z&&A.min.z<=this.max.z}intersectsSphere(A){return this.clampPoint(A.center,Dt),Dt.distanceToSquared(A.center)<=A.radius*A.radius}intersectsPlane(A){let t,e;return A.normal.x>0?(t=A.normal.x*this.min.x,e=A.normal.x*this.max.x):(t=A.normal.x*this.max.x,e=A.normal.x*this.min.x),A.normal.y>0?(t+=A.normal.y*this.min.y,e+=A.normal.y*this.max.y):(t+=A.normal.y*this.max.y,e+=A.normal.y*this.min.y),A.normal.z>0?(t+=A.normal.z*this.min.z,e+=A.normal.z*this.max.z):(t+=A.normal.z*this.max.z,e+=A.normal.z*this.min.z),t<=-A.constant&&e>=-A.constant}intersectsTriangle(A){if(this.isEmpty())return!1;this.getCenter(_n),Hn.subVectors(this.max,_n),ze.subVectors(A.a,_n),He.subVectors(A.b,_n),Ge.subVectors(A.c,_n),ce.subVectors(He,ze),le.subVectors(Ge,He),ve.subVectors(ze,Ge);let t=[0,-ce.z,ce.y,0,-le.z,le.y,0,-ve.z,ve.y,ce.z,0,-ce.x,le.z,0,-le.x,ve.z,0,-ve.x,-ce.y,ce.x,0,-le.y,le.x,0,-ve.y,ve.x,0];return!Wi(t,ze,He,Ge,Hn)||(t=[1,0,0,0,1,0,0,0,1],!Wi(t,ze,He,Ge,Hn))?!1:(Gn.crossVectors(ce,le),t=[Gn.x,Gn.y,Gn.z],Wi(t,ze,He,Ge,Hn))}clampPoint(A,t){return t.copy(A).clamp(this.min,this.max)}distanceToPoint(A){return this.clampPoint(A,Dt).distanceTo(A)}getBoundingSphere(A){return this.isEmpty()?A.makeEmpty():(this.getCenter(A.center),A.radius=this.getSize(Dt).length()*.5),A}intersect(A){return this.min.max(A.min),this.max.min(A.max),this.isEmpty()&&this.makeEmpty(),this}union(A){return this.min.min(A.min),this.max.max(A.max),this}applyMatrix4(A){return this.isEmpty()?this:(Jt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(A),Jt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(A),Jt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(A),Jt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(A),Jt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(A),Jt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(A),Jt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(A),Jt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(A),this.setFromPoints(Jt),this)}translate(A){return this.min.add(A),this.max.add(A),this}equals(A){return A.min.equals(this.min)&&A.max.equals(this.max)}},Jt=[new P,new P,new P,new P,new P,new P,new P,new P],Dt=new P,zn=new Ue,ze=new P,He=new P,Ge=new P,ce=new P,le=new P,ve=new P,_n=new P,Hn=new P,Gn=new P,ye=new P;function Wi(n,A,t,e,i){for(let s=0,o=n.length-3;s<=o;s+=3){ye.fromArray(n,s);let r=i.x*Math.abs(ye.x)+i.y*Math.abs(ye.y)+i.z*Math.abs(ye.z),a=A.dot(ye),c=t.dot(ye),l=e.dot(ye);if(Math.max(-Math.max(a,c,l),Math.min(a,c,l))>r)return!1}return!0}var Gc=new Ue,Mn=new P,Yi=new P,Qn=class{constructor(A=new P,t=-1){this.isSphere=!0,this.center=A,this.radius=t}set(A,t){return this.center.copy(A),this.radius=t,this}setFromPoints(A,t){let e=this.center;t!==void 0?e.copy(t):Gc.setFromPoints(A).getCenter(e);let i=0;for(let s=0,o=A.length;s<o;s++)i=Math.max(i,e.distanceToSquared(A[s]));return this.radius=Math.sqrt(i),this}copy(A){return this.center.copy(A.center),this.radius=A.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(A){return A.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(A){return A.distanceTo(this.center)-this.radius}intersectsSphere(A){let t=this.radius+A.radius;return A.center.distanceToSquared(this.center)<=t*t}intersectsBox(A){return A.intersectsSphere(this)}intersectsPlane(A){return Math.abs(A.distanceToPoint(this.center))<=this.radius}clampPoint(A,t){let e=this.center.distanceToSquared(A);return t.copy(A),e>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(A){return this.isEmpty()?(A.makeEmpty(),A):(A.set(this.center,this.center),A.expandByScalar(this.radius),A)}applyMatrix4(A){return this.center.applyMatrix4(A),this.radius=this.radius*A.getMaxScaleOnAxis(),this}translate(A){return this.center.add(A),this}expandByPoint(A){if(this.isEmpty())return this.center.copy(A),this.radius=0,this;Mn.subVectors(A,this.center);let t=Mn.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),i=(e-this.radius)*.5;this.center.addScaledVector(Mn,i/e),this.radius+=i}return this}union(A){return A.isEmpty()?this:this.isEmpty()?(this.copy(A),this):(this.center.equals(A.center)===!0?this.radius=Math.max(this.radius,A.radius):(Yi.subVectors(A.center,this.center).setLength(A.radius),this.expandByPoint(Mn.copy(A.center).add(Yi)),this.expandByPoint(Mn.copy(A.center).sub(Yi))),this)}equals(A){return A.center.equals(this.center)&&A.radius===this.radius}clone(){return new this.constructor().copy(this)}},qt=new P,Xi=new P,Vn=new P,de=new P,Ji=new P,Wn=new P,qi=new P,xi=class{constructor(A=new P,t=new P(0,0,-1)){this.origin=A,this.direction=t}set(A,t){return this.origin.copy(A),this.direction.copy(t),this}copy(A){return this.origin.copy(A.origin),this.direction.copy(A.direction),this}at(A,t){return t.copy(this.origin).addScaledVector(this.direction,A)}lookAt(A){return this.direction.copy(A).sub(this.origin).normalize(),this}recast(A){return this.origin.copy(this.at(A,qt)),this}closestPointToPoint(A,t){t.subVectors(A,this.origin);let e=t.dot(this.direction);return e<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,e)}distanceToPoint(A){return Math.sqrt(this.distanceSqToPoint(A))}distanceSqToPoint(A){let t=qt.subVectors(A,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(A):(qt.copy(this.origin).addScaledVector(this.direction,t),qt.distanceToSquared(A))}distanceSqToSegment(A,t,e,i){Xi.copy(A).add(t).multiplyScalar(.5),Vn.copy(t).sub(A).normalize(),de.copy(this.origin).sub(Xi);let s=A.distanceTo(t)*.5,o=-this.direction.dot(Vn),r=de.dot(this.direction),a=-de.dot(Vn),c=de.lengthSq(),l=Math.abs(1-o*o),u,f,h,m;if(l>0)if(u=o*a-r,f=o*r-a,m=s*l,u>=0)if(f>=-m)if(f<=m){let E=1/l;u*=E,f*=E,h=u*(u+o*f+2*r)+f*(o*u+f+2*a)+c}else f=s,u=Math.max(0,-(o*f+r)),h=-u*u+f*(f+2*a)+c;else f=-s,u=Math.max(0,-(o*f+r)),h=-u*u+f*(f+2*a)+c;else f<=-m?(u=Math.max(0,-(-o*s+r)),f=u>0?-s:Math.min(Math.max(-s,-a),s),h=-u*u+f*(f+2*a)+c):f<=m?(u=0,f=Math.min(Math.max(-s,-a),s),h=f*(f+2*a)+c):(u=Math.max(0,-(o*s+r)),f=u>0?s:Math.min(Math.max(-s,-a),s),h=-u*u+f*(f+2*a)+c);else f=o>0?-s:s,u=Math.max(0,-(o*f+r)),h=-u*u+f*(f+2*a)+c;return e&&e.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Xi).addScaledVector(Vn,f),h}intersectSphere(A,t){qt.subVectors(A.center,this.origin);let e=qt.dot(this.direction),i=qt.dot(qt)-e*e,s=A.radius*A.radius;if(i>s)return null;let o=Math.sqrt(s-i),r=e-o,a=e+o;return a<0?null:r<0?this.at(a,t):this.at(r,t)}intersectsSphere(A){return this.distanceSqToPoint(A.center)<=A.radius*A.radius}distanceToPlane(A){let t=A.normal.dot(this.direction);if(t===0)return A.distanceToPoint(this.origin)===0?0:null;let e=-(this.origin.dot(A.normal)+A.constant)/t;return e>=0?e:null}intersectPlane(A,t){let e=this.distanceToPlane(A);return e===null?null:this.at(e,t)}intersectsPlane(A){let t=A.distanceToPoint(this.origin);return t===0||A.normal.dot(this.direction)*t<0}intersectBox(A,t){let e,i,s,o,r,a,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(e=(A.min.x-f.x)*c,i=(A.max.x-f.x)*c):(e=(A.max.x-f.x)*c,i=(A.min.x-f.x)*c),l>=0?(s=(A.min.y-f.y)*l,o=(A.max.y-f.y)*l):(s=(A.max.y-f.y)*l,o=(A.min.y-f.y)*l),e>o||s>i||((s>e||isNaN(e))&&(e=s),(o<i||isNaN(i))&&(i=o),u>=0?(r=(A.min.z-f.z)*u,a=(A.max.z-f.z)*u):(r=(A.max.z-f.z)*u,a=(A.min.z-f.z)*u),e>a||r>i)||((r>e||e!==e)&&(e=r),(a<i||i!==i)&&(i=a),i<0)?null:this.at(e>=0?e:i,t)}intersectsBox(A){return this.intersectBox(A,qt)!==null}intersectTriangle(A,t,e,i,s){Ji.subVectors(t,A),Wn.subVectors(e,A),qi.crossVectors(Ji,Wn);let o=this.direction.dot(qi),r;if(o>0){if(i)return null;r=1}else if(o<0)r=-1,o=-o;else return null;de.subVectors(this.origin,A);let a=r*this.direction.dot(Wn.crossVectors(de,Wn));if(a<0)return null;let c=r*this.direction.dot(Ji.cross(de));if(c<0||a+c>o)return null;let l=-r*de.dot(qi);return l<0?null:this.at(l/o,s)}applyMatrix4(A){return this.origin.applyMatrix4(A),this.direction.transformDirection(A),this}equals(A){return A.origin.equals(this.origin)&&A.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},et=class n{constructor(A,t,e,i,s,o,r,a,c,l,u,f,h,m,E,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],A!==void 0&&this.set(A,t,e,i,s,o,r,a,c,l,u,f,h,m,E,p)}set(A,t,e,i,s,o,r,a,c,l,u,f,h,m,E,p){let d=this.elements;return d[0]=A,d[4]=t,d[8]=e,d[12]=i,d[1]=s,d[5]=o,d[9]=r,d[13]=a,d[2]=c,d[6]=l,d[10]=u,d[14]=f,d[3]=h,d[7]=m,d[11]=E,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(A){let t=this.elements,e=A.elements;return t[0]=e[0],t[1]=e[1],t[2]=e[2],t[3]=e[3],t[4]=e[4],t[5]=e[5],t[6]=e[6],t[7]=e[7],t[8]=e[8],t[9]=e[9],t[10]=e[10],t[11]=e[11],t[12]=e[12],t[13]=e[13],t[14]=e[14],t[15]=e[15],this}copyPosition(A){let t=this.elements,e=A.elements;return t[12]=e[12],t[13]=e[13],t[14]=e[14],this}setFromMatrix3(A){let t=A.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(A,t,e){return A.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),e.setFromMatrixColumn(this,2),this}makeBasis(A,t,e){return this.set(A.x,t.x,e.x,0,A.y,t.y,e.y,0,A.z,t.z,e.z,0,0,0,0,1),this}extractRotation(A){let t=this.elements,e=A.elements,i=1/Ve.setFromMatrixColumn(A,0).length(),s=1/Ve.setFromMatrixColumn(A,1).length(),o=1/Ve.setFromMatrixColumn(A,2).length();return t[0]=e[0]*i,t[1]=e[1]*i,t[2]=e[2]*i,t[3]=0,t[4]=e[4]*s,t[5]=e[5]*s,t[6]=e[6]*s,t[7]=0,t[8]=e[8]*o,t[9]=e[9]*o,t[10]=e[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(A){let t=this.elements,e=A.x,i=A.y,s=A.z,o=Math.cos(e),r=Math.sin(e),a=Math.cos(i),c=Math.sin(i),l=Math.cos(s),u=Math.sin(s);if(A.order==="XYZ"){let f=o*l,h=o*u,m=r*l,E=r*u;t[0]=a*l,t[4]=-a*u,t[8]=c,t[1]=h+m*c,t[5]=f-E*c,t[9]=-r*a,t[2]=E-f*c,t[6]=m+h*c,t[10]=o*a}else if(A.order==="YXZ"){let f=a*l,h=a*u,m=c*l,E=c*u;t[0]=f+E*r,t[4]=m*r-h,t[8]=o*c,t[1]=o*u,t[5]=o*l,t[9]=-r,t[2]=h*r-m,t[6]=E+f*r,t[10]=o*a}else if(A.order==="ZXY"){let f=a*l,h=a*u,m=c*l,E=c*u;t[0]=f-E*r,t[4]=-o*u,t[8]=m+h*r,t[1]=h+m*r,t[5]=o*l,t[9]=E-f*r,t[2]=-o*c,t[6]=r,t[10]=o*a}else if(A.order==="ZYX"){let f=o*l,h=o*u,m=r*l,E=r*u;t[0]=a*l,t[4]=m*c-h,t[8]=f*c+E,t[1]=a*u,t[5]=E*c+f,t[9]=h*c-m,t[2]=-c,t[6]=r*a,t[10]=o*a}else if(A.order==="YZX"){let f=o*a,h=o*c,m=r*a,E=r*c;t[0]=a*l,t[4]=E-f*u,t[8]=m*u+h,t[1]=u,t[5]=o*l,t[9]=-r*l,t[2]=-c*l,t[6]=h*u+m,t[10]=f-E*u}else if(A.order==="XZY"){let f=o*a,h=o*c,m=r*a,E=r*c;t[0]=a*l,t[4]=-u,t[8]=c*l,t[1]=f*u+E,t[5]=o*l,t[9]=h*u-m,t[2]=m*u-h,t[6]=r*l,t[10]=E*u+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(A){return this.compose(Vc,A,Wc)}lookAt(A,t,e){let i=this.elements;return Bt.subVectors(A,t),Bt.lengthSq()===0&&(Bt.z=1),Bt.normalize(),he.crossVectors(e,Bt),he.lengthSq()===0&&(Math.abs(e.z)===1?Bt.x+=1e-4:Bt.z+=1e-4,Bt.normalize(),he.crossVectors(e,Bt)),he.normalize(),Yn.crossVectors(Bt,he),i[0]=he.x,i[4]=Yn.x,i[8]=Bt.x,i[1]=he.y,i[5]=Yn.y,i[9]=Bt.y,i[2]=he.z,i[6]=Yn.z,i[10]=Bt.z,this}multiply(A){return this.multiplyMatrices(this,A)}premultiply(A){return this.multiplyMatrices(A,this)}multiplyMatrices(A,t){let e=A.elements,i=t.elements,s=this.elements,o=e[0],r=e[4],a=e[8],c=e[12],l=e[1],u=e[5],f=e[9],h=e[13],m=e[2],E=e[6],p=e[10],d=e[14],w=e[3],B=e[7],v=e[11],D=e[15],C=i[0],S=i[4],R=i[8],M=i[12],_=i[1],b=i[5],W=i[9],z=i[13],Y=i[2],U=i[6],k=i[10],V=i[14],L=i[3],$=i[7],eA=i[11],dA=i[15];return s[0]=o*C+r*_+a*Y+c*L,s[4]=o*S+r*b+a*U+c*$,s[8]=o*R+r*W+a*k+c*eA,s[12]=o*M+r*z+a*V+c*dA,s[1]=l*C+u*_+f*Y+h*L,s[5]=l*S+u*b+f*U+h*$,s[9]=l*R+u*W+f*k+h*eA,s[13]=l*M+u*z+f*V+h*dA,s[2]=m*C+E*_+p*Y+d*L,s[6]=m*S+E*b+p*U+d*$,s[10]=m*R+E*W+p*k+d*eA,s[14]=m*M+E*z+p*V+d*dA,s[3]=w*C+B*_+v*Y+D*L,s[7]=w*S+B*b+v*U+D*$,s[11]=w*R+B*W+v*k+D*eA,s[15]=w*M+B*z+v*V+D*dA,this}multiplyScalar(A){let t=this.elements;return t[0]*=A,t[4]*=A,t[8]*=A,t[12]*=A,t[1]*=A,t[5]*=A,t[9]*=A,t[13]*=A,t[2]*=A,t[6]*=A,t[10]*=A,t[14]*=A,t[3]*=A,t[7]*=A,t[11]*=A,t[15]*=A,this}determinant(){let A=this.elements,t=A[0],e=A[4],i=A[8],s=A[12],o=A[1],r=A[5],a=A[9],c=A[13],l=A[2],u=A[6],f=A[10],h=A[14],m=A[3],E=A[7],p=A[11],d=A[15];return m*(+s*a*u-i*c*u-s*r*f+e*c*f+i*r*h-e*a*h)+E*(+t*a*h-t*c*f+s*o*f-i*o*h+i*c*l-s*a*l)+p*(+t*c*u-t*r*h-s*o*u+e*o*h+s*r*l-e*c*l)+d*(-i*r*l-t*a*u+t*r*f+i*o*u-e*o*f+e*a*l)}transpose(){let A=this.elements,t;return t=A[1],A[1]=A[4],A[4]=t,t=A[2],A[2]=A[8],A[8]=t,t=A[6],A[6]=A[9],A[9]=t,t=A[3],A[3]=A[12],A[12]=t,t=A[7],A[7]=A[13],A[13]=t,t=A[11],A[11]=A[14],A[14]=t,this}setPosition(A,t,e){let i=this.elements;return A.isVector3?(i[12]=A.x,i[13]=A.y,i[14]=A.z):(i[12]=A,i[13]=t,i[14]=e),this}invert(){let A=this.elements,t=A[0],e=A[1],i=A[2],s=A[3],o=A[4],r=A[5],a=A[6],c=A[7],l=A[8],u=A[9],f=A[10],h=A[11],m=A[12],E=A[13],p=A[14],d=A[15],w=u*p*c-E*f*c+E*a*h-r*p*h-u*a*d+r*f*d,B=m*f*c-l*p*c-m*a*h+o*p*h+l*a*d-o*f*d,v=l*E*c-m*u*c+m*r*h-o*E*h-l*r*d+o*u*d,D=m*u*a-l*E*a-m*r*f+o*E*f+l*r*p-o*u*p,C=t*w+e*B+i*v+s*D;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/C;return A[0]=w*S,A[1]=(E*f*s-u*p*s-E*i*h+e*p*h+u*i*d-e*f*d)*S,A[2]=(r*p*s-E*a*s+E*i*c-e*p*c-r*i*d+e*a*d)*S,A[3]=(u*a*s-r*f*s-u*i*c+e*f*c+r*i*h-e*a*h)*S,A[4]=B*S,A[5]=(l*p*s-m*f*s+m*i*h-t*p*h-l*i*d+t*f*d)*S,A[6]=(m*a*s-o*p*s-m*i*c+t*p*c+o*i*d-t*a*d)*S,A[7]=(o*f*s-l*a*s+l*i*c-t*f*c-o*i*h+t*a*h)*S,A[8]=v*S,A[9]=(m*u*s-l*E*s-m*e*h+t*E*h+l*e*d-t*u*d)*S,A[10]=(o*E*s-m*r*s+m*e*c-t*E*c-o*e*d+t*r*d)*S,A[11]=(l*r*s-o*u*s-l*e*c+t*u*c+o*e*h-t*r*h)*S,A[12]=D*S,A[13]=(l*E*i-m*u*i+m*e*f-t*E*f-l*e*p+t*u*p)*S,A[14]=(m*r*i-o*E*i-m*e*a+t*E*a+o*e*p-t*r*p)*S,A[15]=(o*u*i-l*r*i+l*e*a-t*u*a-o*e*f+t*r*f)*S,this}scale(A){let t=this.elements,e=A.x,i=A.y,s=A.z;return t[0]*=e,t[4]*=i,t[8]*=s,t[1]*=e,t[5]*=i,t[9]*=s,t[2]*=e,t[6]*=i,t[10]*=s,t[3]*=e,t[7]*=i,t[11]*=s,this}getMaxScaleOnAxis(){let A=this.elements,t=A[0]*A[0]+A[1]*A[1]+A[2]*A[2],e=A[4]*A[4]+A[5]*A[5]+A[6]*A[6],i=A[8]*A[8]+A[9]*A[9]+A[10]*A[10];return Math.sqrt(Math.max(t,e,i))}makeTranslation(A,t,e){return A.isVector3?this.set(1,0,0,A.x,0,1,0,A.y,0,0,1,A.z,0,0,0,1):this.set(1,0,0,A,0,1,0,t,0,0,1,e,0,0,0,1),this}makeRotationX(A){let t=Math.cos(A),e=Math.sin(A);return this.set(1,0,0,0,0,t,-e,0,0,e,t,0,0,0,0,1),this}makeRotationY(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,0,e,0,0,1,0,0,-e,0,t,0,0,0,0,1),this}makeRotationZ(A){let t=Math.cos(A),e=Math.sin(A);return this.set(t,-e,0,0,e,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(A,t){let e=Math.cos(t),i=Math.sin(t),s=1-e,o=A.x,r=A.y,a=A.z,c=s*o,l=s*r;return this.set(c*o+e,c*r-i*a,c*a+i*r,0,c*r+i*a,l*r+e,l*a-i*o,0,c*a-i*r,l*a+i*o,s*a*a+e,0,0,0,0,1),this}makeScale(A,t,e){return this.set(A,0,0,0,0,t,0,0,0,0,e,0,0,0,0,1),this}makeShear(A,t,e,i,s,o){return this.set(1,e,s,0,A,1,o,0,t,i,1,0,0,0,0,1),this}compose(A,t,e){let i=this.elements,s=t._x,o=t._y,r=t._z,a=t._w,c=s+s,l=o+o,u=r+r,f=s*c,h=s*l,m=s*u,E=o*l,p=o*u,d=r*u,w=a*c,B=a*l,v=a*u,D=e.x,C=e.y,S=e.z;return i[0]=(1-(E+d))*D,i[1]=(h+v)*D,i[2]=(m-B)*D,i[3]=0,i[4]=(h-v)*C,i[5]=(1-(f+d))*C,i[6]=(p+w)*C,i[7]=0,i[8]=(m+B)*S,i[9]=(p-w)*S,i[10]=(1-(f+E))*S,i[11]=0,i[12]=A.x,i[13]=A.y,i[14]=A.z,i[15]=1,this}decompose(A,t,e){let i=this.elements,s=Ve.set(i[0],i[1],i[2]).length(),o=Ve.set(i[4],i[5],i[6]).length(),r=Ve.set(i[8],i[9],i[10]).length();this.determinant()<0&&(s=-s),A.x=i[12],A.y=i[13],A.z=i[14],Rt.copy(this);let c=1/s,l=1/o,u=1/r;return Rt.elements[0]*=c,Rt.elements[1]*=c,Rt.elements[2]*=c,Rt.elements[4]*=l,Rt.elements[5]*=l,Rt.elements[6]*=l,Rt.elements[8]*=u,Rt.elements[9]*=u,Rt.elements[10]*=u,t.setFromRotationMatrix(Rt),e.x=s,e.y=o,e.z=r,this}makePerspective(A,t,e,i,s,o,r=ne){let a=this.elements,c=2*s/(t-A),l=2*s/(e-i),u=(t+A)/(t-A),f=(e+i)/(e-i),h,m;if(r===ne)h=-(o+s)/(o-s),m=-2*o*s/(o-s);else if(r===mi)h=-o/(o-s),m=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return a[0]=c,a[4]=0,a[8]=u,a[12]=0,a[1]=0,a[5]=l,a[9]=f,a[13]=0,a[2]=0,a[6]=0,a[10]=h,a[14]=m,a[3]=0,a[7]=0,a[11]=-1,a[15]=0,this}makeOrthographic(A,t,e,i,s,o,r=ne){let a=this.elements,c=1/(t-A),l=1/(e-i),u=1/(o-s),f=(t+A)*c,h=(e+i)*l,m,E;if(r===ne)m=(o+s)*u,E=-2*u;else if(r===mi)m=s*u,E=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return a[0]=2*c,a[4]=0,a[8]=0,a[12]=-f,a[1]=0,a[5]=2*l,a[9]=0,a[13]=-h,a[2]=0,a[6]=0,a[10]=E,a[14]=-m,a[3]=0,a[7]=0,a[11]=0,a[15]=1,this}equals(A){let t=this.elements,e=A.elements;for(let i=0;i<16;i++)if(t[i]!==e[i])return!1;return!0}fromArray(A,t=0){for(let e=0;e<16;e++)this.elements[e]=A[e+t];return this}toArray(A=[],t=0){let e=this.elements;return A[t]=e[0],A[t+1]=e[1],A[t+2]=e[2],A[t+3]=e[3],A[t+4]=e[4],A[t+5]=e[5],A[t+6]=e[6],A[t+7]=e[7],A[t+8]=e[8],A[t+9]=e[9],A[t+10]=e[10],A[t+11]=e[11],A[t+12]=e[12],A[t+13]=e[13],A[t+14]=e[14],A[t+15]=e[15],A}},Ve=new P,Rt=new et,Vc=new P(0,0,0),Wc=new P(1,1,1),he=new P,Yn=new P,Bt=new P,_o=new et,Mo=new _e,Gt=class n{constructor(A=0,t=0,e=0,i=n.DEFAULT_ORDER){this.isEuler=!0,this._x=A,this._y=t,this._z=e,this._order=i}get x(){return this._x}set x(A){this._x=A,this._onChangeCallback()}get y(){return this._y}set y(A){this._y=A,this._onChangeCallback()}get z(){return this._z}set z(A){this._z=A,this._onChangeCallback()}get order(){return this._order}set order(A){this._order=A,this._onChangeCallback()}set(A,t,e,i=this._order){return this._x=A,this._y=t,this._z=e,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(A){return this._x=A._x,this._y=A._y,this._z=A._z,this._order=A._order,this._onChangeCallback(),this}setFromRotationMatrix(A,t=this._order,e=!0){let i=A.elements,s=i[0],o=i[4],r=i[8],a=i[1],c=i[5],l=i[9],u=i[2],f=i[6],h=i[10];switch(t){case"XYZ":this._y=Math.asin(dt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-l,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(r,h),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(dt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,s));break;case"ZYX":this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,h),this._z=Math.atan2(a,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(r,h));break;case"XZY":this._z=Math.asin(-dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(r,s)):(this._x=Math.atan2(-l,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,e===!0&&this._onChangeCallback(),this}setFromQuaternion(A,t,e){return _o.makeRotationFromQuaternion(A),this.setFromRotationMatrix(_o,t,e)}setFromVector3(A,t=this._order){return this.set(A.x,A.y,A.z,t)}reorder(A){return Mo.setFromEuler(this),this.setFromQuaternion(Mo,A)}equals(A){return A._x===this._x&&A._y===this._y&&A._z===this._z&&A._order===this._order}fromArray(A){return this._x=A[0],this._y=A[1],this._z=A[2],A[3]!==void 0&&(this._order=A[3]),this._onChangeCallback(),this}toArray(A=[],t=0){return A[t]=this._x,A[t+1]=this._y,A[t+2]=this._z,A[t+3]=this._order,A}_onChange(A){return this._onChangeCallback=A,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gt.DEFAULT_ORDER="XYZ";var Dn=class{constructor(){this.mask=1}set(A){this.mask=(1<<A|0)>>>0}enable(A){this.mask|=1<<A|0}enableAll(){this.mask=-1}toggle(A){this.mask^=1<<A|0}disable(A){this.mask&=~(1<<A|0)}disableAll(){this.mask=0}test(A){return(this.mask&A.mask)!==0}isEnabled(A){return(this.mask&(1<<A|0))!==0}},Yc=0,vo=new P,We=new _e,Kt=new et,Xn=new P,vn=new P,Xc=new P,Jc=new _e,yo=new P(1,0,0),Bo=new P(0,1,0),wo=new P(0,0,1),Co={type:"added"},qc={type:"removed"},Ye={type:"childadded",child:null},Ki={type:"childremoved",child:null},xt=class n extends xe{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yc++}),this.uuid=mn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let A=new P,t=new Gt,e=new _e,i=new P(1,1,1);function s(){e.setFromEuler(t,!1)}function o(){t.setFromQuaternion(e,void 0,!1)}t._onChange(s),e._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:A},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:e},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new et},normalMatrix:{value:new ZA}}),this.matrix=new et,this.matrixWorld=new et,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(A){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(A),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(A){return this.quaternion.premultiply(A),this}setRotationFromAxisAngle(A,t){this.quaternion.setFromAxisAngle(A,t)}setRotationFromEuler(A){this.quaternion.setFromEuler(A,!0)}setRotationFromMatrix(A){this.quaternion.setFromRotationMatrix(A)}setRotationFromQuaternion(A){this.quaternion.copy(A)}rotateOnAxis(A,t){return We.setFromAxisAngle(A,t),this.quaternion.multiply(We),this}rotateOnWorldAxis(A,t){return We.setFromAxisAngle(A,t),this.quaternion.premultiply(We),this}rotateX(A){return this.rotateOnAxis(yo,A)}rotateY(A){return this.rotateOnAxis(Bo,A)}rotateZ(A){return this.rotateOnAxis(wo,A)}translateOnAxis(A,t){return vo.copy(A).applyQuaternion(this.quaternion),this.position.add(vo.multiplyScalar(t)),this}translateX(A){return this.translateOnAxis(yo,A)}translateY(A){return this.translateOnAxis(Bo,A)}translateZ(A){return this.translateOnAxis(wo,A)}localToWorld(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(this.matrixWorld)}worldToLocal(A){return this.updateWorldMatrix(!0,!1),A.applyMatrix4(Kt.copy(this.matrixWorld).invert())}lookAt(A,t,e){A.isVector3?Xn.copy(A):Xn.set(A,t,e);let i=this.parent;this.updateWorldMatrix(!0,!1),vn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Kt.lookAt(vn,Xn,this.up):Kt.lookAt(Xn,vn,this.up),this.quaternion.setFromRotationMatrix(Kt),i&&(Kt.extractRotation(i.matrixWorld),We.setFromRotationMatrix(Kt),this.quaternion.premultiply(We.invert()))}add(A){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return A===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",A),this):(A&&A.isObject3D?(A.removeFromParent(),A.parent=this,this.children.push(A),A.dispatchEvent(Co),Ye.child=A,this.dispatchEvent(Ye),Ye.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",A),this)}remove(A){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(A);return t!==-1&&(A.parent=null,this.children.splice(t,1),A.dispatchEvent(qc),Ki.child=A,this.dispatchEvent(Ki),Ki.child=null),this}removeFromParent(){let A=this.parent;return A!==null&&A.remove(this),this}clear(){return this.remove(...this.children)}attach(A){return this.updateWorldMatrix(!0,!1),Kt.copy(this.matrixWorld).invert(),A.parent!==null&&(A.parent.updateWorldMatrix(!0,!1),Kt.multiply(A.parent.matrixWorld)),A.applyMatrix4(Kt),A.removeFromParent(),A.parent=this,this.children.push(A),A.updateWorldMatrix(!1,!0),A.dispatchEvent(Co),Ye.child=A,this.dispatchEvent(Ye),Ye.child=null,this}getObjectById(A){return this.getObjectByProperty("id",A)}getObjectByName(A){return this.getObjectByProperty("name",A)}getObjectByProperty(A,t){if(this[A]===t)return this;for(let e=0,i=this.children.length;e<i;e++){let o=this.children[e].getObjectByProperty(A,t);if(o!==void 0)return o}}getObjectsByProperty(A,t,e=[]){this[A]===t&&e.push(this);let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].getObjectsByProperty(A,t,e);return e}getWorldPosition(A){return this.updateWorldMatrix(!0,!1),A.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,A,Xc),A}getWorldScale(A){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(vn,Jc,A),A}getWorldDirection(A){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return A.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(A){A(this);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].traverse(A)}traverseVisible(A){if(this.visible===!1)return;A(this);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].traverseVisible(A)}traverseAncestors(A){let t=this.parent;t!==null&&(A(t),t.traverseAncestors(A))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(A){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||A)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,A=!0);let t=this.children;for(let e=0,i=t.length;e<i;e++)t[e].updateMatrixWorld(A)}updateWorldMatrix(A,t){let e=this.parent;if(A===!0&&e!==null&&e.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let i=this.children;for(let s=0,o=i.length;s<o;s++)i[s].updateWorldMatrix(!1,!0)}}toJSON(A){let t=A===void 0||typeof A=="string",e={};t&&(A={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},e.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(A),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(A)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function s(r,a){return r[a.uuid]===void 0&&(r[a.uuid]=a.toJSON(A)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(A).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(A).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=s(A.geometries,this.geometry);let r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){let a=r.shapes;if(Array.isArray(a))for(let c=0,l=a.length;c<l;c++){let u=a[c];s(A.shapes,u)}else s(A.shapes,a)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(A.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let r=[];for(let a=0,c=this.material.length;a<c;a++)r.push(s(A.materials,this.material[a]));i.material=r}else i.material=s(A.materials,this.material);if(this.children.length>0){i.children=[];for(let r=0;r<this.children.length;r++)i.children.push(this.children[r].toJSON(A).object)}if(this.animations.length>0){i.animations=[];for(let r=0;r<this.animations.length;r++){let a=this.animations[r];i.animations.push(s(A.animations,a))}}if(t){let r=o(A.geometries),a=o(A.materials),c=o(A.textures),l=o(A.images),u=o(A.shapes),f=o(A.skeletons),h=o(A.animations),m=o(A.nodes);r.length>0&&(e.geometries=r),a.length>0&&(e.materials=a),c.length>0&&(e.textures=c),l.length>0&&(e.images=l),u.length>0&&(e.shapes=u),f.length>0&&(e.skeletons=f),h.length>0&&(e.animations=h),m.length>0&&(e.nodes=m)}return e.object=i,e;function o(r){let a=[];for(let c in r){let l=r[c];delete l.metadata,a.push(l)}return a}}clone(A){return new this.constructor().copy(this,A)}copy(A,t=!0){if(this.name=A.name,this.up.copy(A.up),this.position.copy(A.position),this.rotation.order=A.rotation.order,this.quaternion.copy(A.quaternion),this.scale.copy(A.scale),this.matrix.copy(A.matrix),this.matrixWorld.copy(A.matrixWorld),this.matrixAutoUpdate=A.matrixAutoUpdate,this.matrixWorldAutoUpdate=A.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=A.matrixWorldNeedsUpdate,this.layers.mask=A.layers.mask,this.visible=A.visible,this.castShadow=A.castShadow,this.receiveShadow=A.receiveShadow,this.frustumCulled=A.frustumCulled,this.renderOrder=A.renderOrder,this.animations=A.animations.slice(),this.userData=JSON.parse(JSON.stringify(A.userData)),t===!0)for(let e=0;e<A.children.length;e++){let i=A.children[e];this.add(i.clone())}return this}};xt.DEFAULT_UP=new P(0,1,0);xt.DEFAULT_MATRIX_AUTO_UPDATE=!0;xt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ut=new P,jt=new P,ji=new P,$t=new P,Xe=new P,Je=new P,So=new P,$i=new P,As=new P,ts=new P,es=new it,ns=new it,is=new it,Te=class n{constructor(A=new P,t=new P,e=new P){this.a=A,this.b=t,this.c=e}static getNormal(A,t,e,i){i.subVectors(e,t),Ut.subVectors(A,t),i.cross(Ut);let s=i.lengthSq();return s>0?i.multiplyScalar(1/Math.sqrt(s)):i.set(0,0,0)}static getBarycoord(A,t,e,i,s){Ut.subVectors(i,t),jt.subVectors(e,t),ji.subVectors(A,t);let o=Ut.dot(Ut),r=Ut.dot(jt),a=Ut.dot(ji),c=jt.dot(jt),l=jt.dot(ji),u=o*c-r*r;if(u===0)return s.set(0,0,0),null;let f=1/u,h=(c*a-r*l)*f,m=(o*l-r*a)*f;return s.set(1-h-m,m,h)}static containsPoint(A,t,e,i){return this.getBarycoord(A,t,e,i,$t)===null?!1:$t.x>=0&&$t.y>=0&&$t.x+$t.y<=1}static getInterpolation(A,t,e,i,s,o,r,a){return this.getBarycoord(A,t,e,i,$t)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(s,$t.x),a.addScaledVector(o,$t.y),a.addScaledVector(r,$t.z),a)}static getInterpolatedAttribute(A,t,e,i,s,o){return es.setScalar(0),ns.setScalar(0),is.setScalar(0),es.fromBufferAttribute(A,t),ns.fromBufferAttribute(A,e),is.fromBufferAttribute(A,i),o.setScalar(0),o.addScaledVector(es,s.x),o.addScaledVector(ns,s.y),o.addScaledVector(is,s.z),o}static isFrontFacing(A,t,e,i){return Ut.subVectors(e,t),jt.subVectors(A,t),Ut.cross(jt).dot(i)<0}set(A,t,e){return this.a.copy(A),this.b.copy(t),this.c.copy(e),this}setFromPointsAndIndices(A,t,e,i){return this.a.copy(A[t]),this.b.copy(A[e]),this.c.copy(A[i]),this}setFromAttributeAndIndices(A,t,e,i){return this.a.fromBufferAttribute(A,t),this.b.fromBufferAttribute(A,e),this.c.fromBufferAttribute(A,i),this}clone(){return new this.constructor().copy(this)}copy(A){return this.a.copy(A.a),this.b.copy(A.b),this.c.copy(A.c),this}getArea(){return Ut.subVectors(this.c,this.b),jt.subVectors(this.a,this.b),Ut.cross(jt).length()*.5}getMidpoint(A){return A.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(A){return n.getNormal(this.a,this.b,this.c,A)}getPlane(A){return A.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(A,t){return n.getBarycoord(A,this.a,this.b,this.c,t)}getInterpolation(A,t,e,i,s){return n.getInterpolation(A,this.a,this.b,this.c,t,e,i,s)}containsPoint(A){return n.containsPoint(A,this.a,this.b,this.c)}isFrontFacing(A){return n.isFrontFacing(this.a,this.b,this.c,A)}intersectsBox(A){return A.intersectsTriangle(this)}closestPointToPoint(A,t){let e=this.a,i=this.b,s=this.c,o,r;Xe.subVectors(i,e),Je.subVectors(s,e),$i.subVectors(A,e);let a=Xe.dot($i),c=Je.dot($i);if(a<=0&&c<=0)return t.copy(e);As.subVectors(A,i);let l=Xe.dot(As),u=Je.dot(As);if(l>=0&&u<=l)return t.copy(i);let f=a*u-l*c;if(f<=0&&a>=0&&l<=0)return o=a/(a-l),t.copy(e).addScaledVector(Xe,o);ts.subVectors(A,s);let h=Xe.dot(ts),m=Je.dot(ts);if(m>=0&&h<=m)return t.copy(s);let E=h*c-a*m;if(E<=0&&c>=0&&m<=0)return r=c/(c-m),t.copy(e).addScaledVector(Je,r);let p=l*m-h*u;if(p<=0&&u-l>=0&&h-m>=0)return So.subVectors(s,i),r=(u-l)/(u-l+(h-m)),t.copy(i).addScaledVector(So,r);let d=1/(p+E+f);return o=E*d,r=f*d,t.copy(e).addScaledVector(Xe,o).addScaledVector(Je,r)}equals(A){return A.a.equals(this.a)&&A.b.equals(this.b)&&A.c.equals(this.c)}},Ba={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ue={h:0,s:0,l:0},Jn={h:0,s:0,l:0};function ss(n,A,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(A-n)*6*t:t<1/2?A:t<2/3?n+(A-n)*6*(2/3-t):n}var UA=class{constructor(A,t,e){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(A,t,e)}set(A,t,e){if(t===void 0&&e===void 0){let i=A;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(A,t,e);return this}setScalar(A){return this.r=A,this.g=A,this.b=A,this}setHex(A,t=Mt){return A=Math.floor(A),this.r=(A>>16&255)/255,this.g=(A>>8&255)/255,this.b=(A&255)/255,kA.toWorkingColorSpace(this,t),this}setRGB(A,t,e,i=kA.workingColorSpace){return this.r=A,this.g=t,this.b=e,kA.toWorkingColorSpace(this,i),this}setHSL(A,t,e,i=kA.workingColorSpace){if(A=kr(A,1),t=dt(t,0,1),e=dt(e,0,1),t===0)this.r=this.g=this.b=e;else{let s=e<=.5?e*(1+t):e+t-e*t,o=2*e-s;this.r=ss(o,s,A+1/3),this.g=ss(o,s,A),this.b=ss(o,s,A-1/3)}return kA.toWorkingColorSpace(this,i),this}setStyle(A,t=Mt){function e(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+A+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(A)){let s,o=i[1],r=i[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return e(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return e(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return e(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+A)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(A)){let s=i[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+A)}else if(A&&A.length>0)return this.setColorName(A,t);return this}setColorName(A,t=Mt){let e=Ba[A.toLowerCase()];return e!==void 0?this.setHex(e,t):console.warn("THREE.Color: Unknown color "+A),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(A){return this.r=A.r,this.g=A.g,this.b=A.b,this}copySRGBToLinear(A){return this.r=ie(A.r),this.g=ie(A.g),this.b=ie(A.b),this}copyLinearToSRGB(A){return this.r=sn(A.r),this.g=sn(A.g),this.b=sn(A.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(A=Mt){return kA.fromWorkingColorSpace(pt.copy(this),A),Math.round(dt(pt.r*255,0,255))*65536+Math.round(dt(pt.g*255,0,255))*256+Math.round(dt(pt.b*255,0,255))}getHexString(A=Mt){return("000000"+this.getHex(A).toString(16)).slice(-6)}getHSL(A,t=kA.workingColorSpace){kA.fromWorkingColorSpace(pt.copy(this),t);let e=pt.r,i=pt.g,s=pt.b,o=Math.max(e,i,s),r=Math.min(e,i,s),a,c,l=(r+o)/2;if(r===o)a=0,c=0;else{let u=o-r;switch(c=l<=.5?u/(o+r):u/(2-o-r),o){case e:a=(i-s)/u+(i<s?6:0);break;case i:a=(s-e)/u+2;break;case s:a=(e-i)/u+4;break}a/=6}return A.h=a,A.s=c,A.l=l,A}getRGB(A,t=kA.workingColorSpace){return kA.fromWorkingColorSpace(pt.copy(this),t),A.r=pt.r,A.g=pt.g,A.b=pt.b,A}getStyle(A=Mt){kA.fromWorkingColorSpace(pt.copy(this),A);let t=pt.r,e=pt.g,i=pt.b;return A!==Mt?`color(${A} ${t.toFixed(3)} ${e.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(e*255)},${Math.round(i*255)})`}offsetHSL(A,t,e){return this.getHSL(ue),this.setHSL(ue.h+A,ue.s+t,ue.l+e)}add(A){return this.r+=A.r,this.g+=A.g,this.b+=A.b,this}addColors(A,t){return this.r=A.r+t.r,this.g=A.g+t.g,this.b=A.b+t.b,this}addScalar(A){return this.r+=A,this.g+=A,this.b+=A,this}sub(A){return this.r=Math.max(0,this.r-A.r),this.g=Math.max(0,this.g-A.g),this.b=Math.max(0,this.b-A.b),this}multiply(A){return this.r*=A.r,this.g*=A.g,this.b*=A.b,this}multiplyScalar(A){return this.r*=A,this.g*=A,this.b*=A,this}lerp(A,t){return this.r+=(A.r-this.r)*t,this.g+=(A.g-this.g)*t,this.b+=(A.b-this.b)*t,this}lerpColors(A,t,e){return this.r=A.r+(t.r-A.r)*e,this.g=A.g+(t.g-A.g)*e,this.b=A.b+(t.b-A.b)*e,this}lerpHSL(A,t){this.getHSL(ue),A.getHSL(Jn);let e=Sn(ue.h,Jn.h,t),i=Sn(ue.s,Jn.s,t),s=Sn(ue.l,Jn.l,t);return this.setHSL(e,i,s),this}setFromVector3(A){return this.r=A.x,this.g=A.y,this.b=A.z,this}applyMatrix3(A){let t=this.r,e=this.g,i=this.b,s=A.elements;return this.r=s[0]*t+s[3]*e+s[6]*i,this.g=s[1]*t+s[4]*e+s[7]*i,this.b=s[2]*t+s[5]*e+s[8]*i,this}equals(A){return A.r===this.r&&A.g===this.g&&A.b===this.b}fromArray(A,t=0){return this.r=A[t],this.g=A[t+1],this.b=A[t+2],this}toArray(A=[],t=0){return A[t]=this.r,A[t+1]=this.g,A[t+2]=this.b,A}fromBufferAttribute(A,t){return this.r=A.getX(t),this.g=A.getY(t),this.b=A.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pt=new UA;UA.NAMES=Ba;var Kc=0,Pe=class extends xe{static get type(){return"Material"}get type(){return this.constructor.type}set type(A){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kc++}),this.uuid=mn(),this.name="",this.blending=en,this.side=Ht,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xs,this.blendDst=_s,this.blendEquation=Ie,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new UA(0,0,0),this.blendAlpha=0,this.depthFunc=on,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ao,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oe,this.stencilZFail=Oe,this.stencilZPass=Oe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(A){this._alphaTest>0!=A>0&&this.version++,this._alphaTest=A}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(A){if(A!==void 0)for(let t in A){let e=A[t];if(e===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(e):i&&i.isVector3&&e&&e.isVector3?i.copy(e):this[t]=e}}toJSON(A){let t=A===void 0||typeof A=="string";t&&(A={textures:{},images:{}});let e={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),this.color&&this.color.isColor&&(e.color=this.color.getHex()),this.roughness!==void 0&&(e.roughness=this.roughness),this.metalness!==void 0&&(e.metalness=this.metalness),this.sheen!==void 0&&(e.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(e.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(e.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(e.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(e.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(e.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(e.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(e.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(e.shininess=this.shininess),this.clearcoat!==void 0&&(e.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(e.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(e.clearcoatMap=this.clearcoatMap.toJSON(A).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(e.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(A).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(e.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(A).uuid,e.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(e.dispersion=this.dispersion),this.iridescence!==void 0&&(e.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(e.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(e.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(e.iridescenceMap=this.iridescenceMap.toJSON(A).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(e.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(A).uuid),this.anisotropy!==void 0&&(e.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(e.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(e.anisotropyMap=this.anisotropyMap.toJSON(A).uuid),this.map&&this.map.isTexture&&(e.map=this.map.toJSON(A).uuid),this.matcap&&this.matcap.isTexture&&(e.matcap=this.matcap.toJSON(A).uuid),this.alphaMap&&this.alphaMap.isTexture&&(e.alphaMap=this.alphaMap.toJSON(A).uuid),this.lightMap&&this.lightMap.isTexture&&(e.lightMap=this.lightMap.toJSON(A).uuid,e.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(e.aoMap=this.aoMap.toJSON(A).uuid,e.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(e.bumpMap=this.bumpMap.toJSON(A).uuid,e.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(e.normalMap=this.normalMap.toJSON(A).uuid,e.normalMapType=this.normalMapType,e.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(e.displacementMap=this.displacementMap.toJSON(A).uuid,e.displacementScale=this.displacementScale,e.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(e.roughnessMap=this.roughnessMap.toJSON(A).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(e.metalnessMap=this.metalnessMap.toJSON(A).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(e.emissiveMap=this.emissiveMap.toJSON(A).uuid),this.specularMap&&this.specularMap.isTexture&&(e.specularMap=this.specularMap.toJSON(A).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(e.specularIntensityMap=this.specularIntensityMap.toJSON(A).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(e.specularColorMap=this.specularColorMap.toJSON(A).uuid),this.envMap&&this.envMap.isTexture&&(e.envMap=this.envMap.toJSON(A).uuid,this.combine!==void 0&&(e.combine=this.combine)),this.envMapRotation!==void 0&&(e.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(e.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(e.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(e.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(e.gradientMap=this.gradientMap.toJSON(A).uuid),this.transmission!==void 0&&(e.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(e.transmissionMap=this.transmissionMap.toJSON(A).uuid),this.thickness!==void 0&&(e.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(e.thicknessMap=this.thicknessMap.toJSON(A).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(e.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(e.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(e.size=this.size),this.shadowSide!==null&&(e.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(e.sizeAttenuation=this.sizeAttenuation),this.blending!==en&&(e.blending=this.blending),this.side!==Ht&&(e.side=this.side),this.vertexColors===!0&&(e.vertexColors=!0),this.opacity<1&&(e.opacity=this.opacity),this.transparent===!0&&(e.transparent=!0),this.blendSrc!==xs&&(e.blendSrc=this.blendSrc),this.blendDst!==_s&&(e.blendDst=this.blendDst),this.blendEquation!==Ie&&(e.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(e.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(e.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(e.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(e.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(e.blendAlpha=this.blendAlpha),this.depthFunc!==on&&(e.depthFunc=this.depthFunc),this.depthTest===!1&&(e.depthTest=this.depthTest),this.depthWrite===!1&&(e.depthWrite=this.depthWrite),this.colorWrite===!1&&(e.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(e.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ao&&(e.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(e.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(e.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Oe&&(e.stencilFail=this.stencilFail),this.stencilZFail!==Oe&&(e.stencilZFail=this.stencilZFail),this.stencilZPass!==Oe&&(e.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(e.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(e.rotation=this.rotation),this.polygonOffset===!0&&(e.polygonOffset=!0),this.polygonOffsetFactor!==0&&(e.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(e.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(e.linewidth=this.linewidth),this.dashSize!==void 0&&(e.dashSize=this.dashSize),this.gapSize!==void 0&&(e.gapSize=this.gapSize),this.scale!==void 0&&(e.scale=this.scale),this.dithering===!0&&(e.dithering=!0),this.alphaTest>0&&(e.alphaTest=this.alphaTest),this.alphaHash===!0&&(e.alphaHash=!0),this.alphaToCoverage===!0&&(e.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(e.premultipliedAlpha=!0),this.forceSinglePass===!0&&(e.forceSinglePass=!0),this.wireframe===!0&&(e.wireframe=!0),this.wireframeLinewidth>1&&(e.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(e.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(e.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(e.flatShading=!0),this.visible===!1&&(e.visible=!1),this.toneMapped===!1&&(e.toneMapped=!1),this.fog===!1&&(e.fog=!1),Object.keys(this.userData).length>0&&(e.userData=this.userData);function i(s){let o=[];for(let r in s){let a=s[r];delete a.metadata,o.push(a)}return o}if(t){let s=i(A.textures),o=i(A.images);s.length>0&&(e.textures=s),o.length>0&&(e.images=o)}return e}clone(){return new this.constructor().copy(this)}copy(A){this.name=A.name,this.blending=A.blending,this.side=A.side,this.vertexColors=A.vertexColors,this.opacity=A.opacity,this.transparent=A.transparent,this.blendSrc=A.blendSrc,this.blendDst=A.blendDst,this.blendEquation=A.blendEquation,this.blendSrcAlpha=A.blendSrcAlpha,this.blendDstAlpha=A.blendDstAlpha,this.blendEquationAlpha=A.blendEquationAlpha,this.blendColor.copy(A.blendColor),this.blendAlpha=A.blendAlpha,this.depthFunc=A.depthFunc,this.depthTest=A.depthTest,this.depthWrite=A.depthWrite,this.stencilWriteMask=A.stencilWriteMask,this.stencilFunc=A.stencilFunc,this.stencilRef=A.stencilRef,this.stencilFuncMask=A.stencilFuncMask,this.stencilFail=A.stencilFail,this.stencilZFail=A.stencilZFail,this.stencilZPass=A.stencilZPass,this.stencilWrite=A.stencilWrite;let t=A.clippingPlanes,e=null;if(t!==null){let i=t.length;e=new Array(i);for(let s=0;s!==i;++s)e[s]=t[s].clone()}return this.clippingPlanes=e,this.clipIntersection=A.clipIntersection,this.clipShadows=A.clipShadows,this.shadowSide=A.shadowSide,this.colorWrite=A.colorWrite,this.precision=A.precision,this.polygonOffset=A.polygonOffset,this.polygonOffsetFactor=A.polygonOffsetFactor,this.polygonOffsetUnits=A.polygonOffsetUnits,this.dithering=A.dithering,this.alphaTest=A.alphaTest,this.alphaHash=A.alphaHash,this.alphaToCoverage=A.alphaToCoverage,this.premultipliedAlpha=A.premultipliedAlpha,this.forceSinglePass=A.forceSinglePass,this.visible=A.visible,this.toneMapped=A.toneMapped,this.userData=JSON.parse(JSON.stringify(A.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(A){A===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_i=class extends Pe{static get type(){return"MeshBasicMaterial"}constructor(A){super(),this.isMeshBasicMaterial=!0,this.color=new UA(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.combine=ca,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.color.copy(A.color),this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.specularMap=A.specularMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.combine=A.combine,this.reflectivity=A.reflectivity,this.refractionRatio=A.refractionRatio,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.fog=A.fog,this}};var st=new P,qn=new HA,ot=class{constructor(A,t,e=!1){if(Array.isArray(A))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=A,this.itemSize=t,this.count=A!==void 0?A.length/t:0,this.normalized=e,this.usage=co,this.updateRanges=[],this.gpuType=ee,this.version=0}onUploadCallback(){}set needsUpdate(A){A===!0&&this.version++}setUsage(A){return this.usage=A,this}addUpdateRange(A,t){this.updateRanges.push({start:A,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(A){return this.name=A.name,this.array=new A.array.constructor(A.array),this.itemSize=A.itemSize,this.count=A.count,this.normalized=A.normalized,this.usage=A.usage,this.gpuType=A.gpuType,this}copyAt(A,t,e){A*=this.itemSize,e*=t.itemSize;for(let i=0,s=this.itemSize;i<s;i++)this.array[A+i]=t.array[e+i];return this}copyArray(A){return this.array.set(A),this}applyMatrix3(A){if(this.itemSize===2)for(let t=0,e=this.count;t<e;t++)qn.fromBufferAttribute(this,t),qn.applyMatrix3(A),this.setXY(t,qn.x,qn.y);else if(this.itemSize===3)for(let t=0,e=this.count;t<e;t++)st.fromBufferAttribute(this,t),st.applyMatrix3(A),this.setXYZ(t,st.x,st.y,st.z);return this}applyMatrix4(A){for(let t=0,e=this.count;t<e;t++)st.fromBufferAttribute(this,t),st.applyMatrix4(A),this.setXYZ(t,st.x,st.y,st.z);return this}applyNormalMatrix(A){for(let t=0,e=this.count;t<e;t++)st.fromBufferAttribute(this,t),st.applyNormalMatrix(A),this.setXYZ(t,st.x,st.y,st.z);return this}transformDirection(A){for(let t=0,e=this.count;t<e;t++)st.fromBufferAttribute(this,t),st.transformDirection(A),this.setXYZ(t,st.x,st.y,st.z);return this}set(A,t=0){return this.array.set(A,t),this}getComponent(A,t){let e=this.array[A*this.itemSize+t];return this.normalized&&(e=An(e,this.array)),e}setComponent(A,t,e){return this.normalized&&(e=mt(e,this.array)),this.array[A*this.itemSize+t]=e,this}getX(A){let t=this.array[A*this.itemSize];return this.normalized&&(t=An(t,this.array)),t}setX(A,t){return this.normalized&&(t=mt(t,this.array)),this.array[A*this.itemSize]=t,this}getY(A){let t=this.array[A*this.itemSize+1];return this.normalized&&(t=An(t,this.array)),t}setY(A,t){return this.normalized&&(t=mt(t,this.array)),this.array[A*this.itemSize+1]=t,this}getZ(A){let t=this.array[A*this.itemSize+2];return this.normalized&&(t=An(t,this.array)),t}setZ(A,t){return this.normalized&&(t=mt(t,this.array)),this.array[A*this.itemSize+2]=t,this}getW(A){let t=this.array[A*this.itemSize+3];return this.normalized&&(t=An(t,this.array)),t}setW(A,t){return this.normalized&&(t=mt(t,this.array)),this.array[A*this.itemSize+3]=t,this}setXY(A,t,e){return A*=this.itemSize,this.normalized&&(t=mt(t,this.array),e=mt(e,this.array)),this.array[A+0]=t,this.array[A+1]=e,this}setXYZ(A,t,e,i){return A*=this.itemSize,this.normalized&&(t=mt(t,this.array),e=mt(e,this.array),i=mt(i,this.array)),this.array[A+0]=t,this.array[A+1]=e,this.array[A+2]=i,this}setXYZW(A,t,e,i,s){return A*=this.itemSize,this.normalized&&(t=mt(t,this.array),e=mt(e,this.array),i=mt(i,this.array),s=mt(s,this.array)),this.array[A+0]=t,this.array[A+1]=e,this.array[A+2]=i,this.array[A+3]=s,this}onUpload(A){return this.onUploadCallback=A,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let A={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(A.name=this.name),this.usage!==co&&(A.usage=this.usage),A}};var Mi=class extends ot{constructor(A,t,e){super(new Uint16Array(A),t,e)}};var vi=class extends ot{constructor(A,t,e){super(new Uint32Array(A),t,e)}};var vt=class extends ot{constructor(A,t,e){super(new Float32Array(A),t,e)}},jc=0,It=new et,rs=new xt,qe=new P,wt=new Ue,yn=new Ue,lt=new P,Tt=class n extends xe{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jc++}),this.uuid=mn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(A){return Array.isArray(A)?this.index=new(ya(A)?vi:Mi)(A,1):this.index=A,this}setIndirect(A){return this.indirect=A,this}getIndirect(){return this.indirect}getAttribute(A){return this.attributes[A]}setAttribute(A,t){return this.attributes[A]=t,this}deleteAttribute(A){return delete this.attributes[A],this}hasAttribute(A){return this.attributes[A]!==void 0}addGroup(A,t,e=0){this.groups.push({start:A,count:t,materialIndex:e})}clearGroups(){this.groups=[]}setDrawRange(A,t){this.drawRange.start=A,this.drawRange.count=t}applyMatrix4(A){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(A),t.needsUpdate=!0);let e=this.attributes.normal;if(e!==void 0){let s=new ZA().getNormalMatrix(A);e.applyNormalMatrix(s),e.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(A),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(A){return It.makeRotationFromQuaternion(A),this.applyMatrix4(It),this}rotateX(A){return It.makeRotationX(A),this.applyMatrix4(It),this}rotateY(A){return It.makeRotationY(A),this.applyMatrix4(It),this}rotateZ(A){return It.makeRotationZ(A),this.applyMatrix4(It),this}translate(A,t,e){return It.makeTranslation(A,t,e),this.applyMatrix4(It),this}scale(A,t,e){return It.makeScale(A,t,e),this.applyMatrix4(It),this}lookAt(A){return rs.lookAt(A),rs.updateMatrix(),this.applyMatrix4(rs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qe).negate(),this.translate(qe.x,qe.y,qe.z),this}setFromPoints(A){let t=this.getAttribute("position");if(t===void 0){let e=[];for(let i=0,s=A.length;i<s;i++){let o=A[i];e.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(e,3))}else{for(let e=0,i=t.count;e<i;e++){let s=A[e];t.setXYZ(e,s.x,s.y,s.z||0)}A.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ue);let A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(A!==void 0){if(this.boundingBox.setFromBufferAttribute(A),t)for(let e=0,i=t.length;e<i;e++){let s=t[e];wt.setFromBufferAttribute(s),this.morphTargetsRelative?(lt.addVectors(this.boundingBox.min,wt.min),this.boundingBox.expandByPoint(lt),lt.addVectors(this.boundingBox.max,wt.max),this.boundingBox.expandByPoint(lt)):(this.boundingBox.expandByPoint(wt.min),this.boundingBox.expandByPoint(wt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Qn);let A=this.attributes.position,t=this.morphAttributes.position;if(A&&A.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(A){let e=this.boundingSphere.center;if(wt.setFromBufferAttribute(A),t)for(let s=0,o=t.length;s<o;s++){let r=t[s];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(lt.addVectors(wt.min,yn.min),wt.expandByPoint(lt),lt.addVectors(wt.max,yn.max),wt.expandByPoint(lt)):(wt.expandByPoint(yn.min),wt.expandByPoint(yn.max))}wt.getCenter(e);let i=0;for(let s=0,o=A.count;s<o;s++)lt.fromBufferAttribute(A,s),i=Math.max(i,e.distanceToSquared(lt));if(t)for(let s=0,o=t.length;s<o;s++){let r=t[s],a=this.morphTargetsRelative;for(let c=0,l=r.count;c<l;c++)lt.fromBufferAttribute(r,c),a&&(qe.fromBufferAttribute(A,c),lt.add(qe)),i=Math.max(i,e.distanceToSquared(lt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let A=this.index,t=this.attributes;if(A===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let e=t.position,i=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ot(new Float32Array(4*e.count),4));let o=this.getAttribute("tangent"),r=[],a=[];for(let R=0;R<e.count;R++)r[R]=new P,a[R]=new P;let c=new P,l=new P,u=new P,f=new HA,h=new HA,m=new HA,E=new P,p=new P;function d(R,M,_){c.fromBufferAttribute(e,R),l.fromBufferAttribute(e,M),u.fromBufferAttribute(e,_),f.fromBufferAttribute(s,R),h.fromBufferAttribute(s,M),m.fromBufferAttribute(s,_),l.sub(c),u.sub(c),h.sub(f),m.sub(f);let b=1/(h.x*m.y-m.x*h.y);isFinite(b)&&(E.copy(l).multiplyScalar(m.y).addScaledVector(u,-h.y).multiplyScalar(b),p.copy(u).multiplyScalar(h.x).addScaledVector(l,-m.x).multiplyScalar(b),r[R].add(E),r[M].add(E),r[_].add(E),a[R].add(p),a[M].add(p),a[_].add(p))}let w=this.groups;w.length===0&&(w=[{start:0,count:A.count}]);for(let R=0,M=w.length;R<M;++R){let _=w[R],b=_.start,W=_.count;for(let z=b,Y=b+W;z<Y;z+=3)d(A.getX(z+0),A.getX(z+1),A.getX(z+2))}let B=new P,v=new P,D=new P,C=new P;function S(R){D.fromBufferAttribute(i,R),C.copy(D);let M=r[R];B.copy(M),B.sub(D.multiplyScalar(D.dot(M))).normalize(),v.crossVectors(C,M);let b=v.dot(a[R])<0?-1:1;o.setXYZW(R,B.x,B.y,B.z,b)}for(let R=0,M=w.length;R<M;++R){let _=w[R],b=_.start,W=_.count;for(let z=b,Y=b+W;z<Y;z+=3)S(A.getX(z+0)),S(A.getX(z+1)),S(A.getX(z+2))}}computeVertexNormals(){let A=this.index,t=this.getAttribute("position");if(t!==void 0){let e=this.getAttribute("normal");if(e===void 0)e=new ot(new Float32Array(t.count*3),3),this.setAttribute("normal",e);else for(let f=0,h=e.count;f<h;f++)e.setXYZ(f,0,0,0);let i=new P,s=new P,o=new P,r=new P,a=new P,c=new P,l=new P,u=new P;if(A)for(let f=0,h=A.count;f<h;f+=3){let m=A.getX(f+0),E=A.getX(f+1),p=A.getX(f+2);i.fromBufferAttribute(t,m),s.fromBufferAttribute(t,E),o.fromBufferAttribute(t,p),l.subVectors(o,s),u.subVectors(i,s),l.cross(u),r.fromBufferAttribute(e,m),a.fromBufferAttribute(e,E),c.fromBufferAttribute(e,p),r.add(l),a.add(l),c.add(l),e.setXYZ(m,r.x,r.y,r.z),e.setXYZ(E,a.x,a.y,a.z),e.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,h=t.count;f<h;f+=3)i.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),l.subVectors(o,s),u.subVectors(i,s),l.cross(u),e.setXYZ(f+0,l.x,l.y,l.z),e.setXYZ(f+1,l.x,l.y,l.z),e.setXYZ(f+2,l.x,l.y,l.z);this.normalizeNormals(),e.needsUpdate=!0}}normalizeNormals(){let A=this.attributes.normal;for(let t=0,e=A.count;t<e;t++)lt.fromBufferAttribute(A,t),lt.normalize(),A.setXYZ(t,lt.x,lt.y,lt.z)}toNonIndexed(){function A(r,a){let c=r.array,l=r.itemSize,u=r.normalized,f=new c.constructor(a.length*l),h=0,m=0;for(let E=0,p=a.length;E<p;E++){r.isInterleavedBufferAttribute?h=a[E]*r.data.stride+r.offset:h=a[E]*l;for(let d=0;d<l;d++)f[m++]=c[h++]}return new ot(f,l,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,e=this.index.array,i=this.attributes;for(let r in i){let a=i[r],c=A(a,e);t.setAttribute(r,c)}let s=this.morphAttributes;for(let r in s){let a=[],c=s[r];for(let l=0,u=c.length;l<u;l++){let f=c[l],h=A(f,e);a.push(h)}t.morphAttributes[r]=a}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let r=0,a=o.length;r<a;r++){let c=o[r];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let A={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(A.uuid=this.uuid,A.type=this.type,this.name!==""&&(A.name=this.name),Object.keys(this.userData).length>0&&(A.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(A[c]=a[c]);return A}A.data={attributes:{}};let t=this.index;t!==null&&(A.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let e=this.attributes;for(let a in e){let c=e[a];A.data.attributes[a]=c.toJSON(A.data)}let i={},s=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],l=[];for(let u=0,f=c.length;u<f;u++){let h=c[u];l.push(h.toJSON(A.data))}l.length>0&&(i[a]=l,s=!0)}s&&(A.data.morphAttributes=i,A.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(A.data.groups=JSON.parse(JSON.stringify(o)));let r=this.boundingSphere;return r!==null&&(A.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),A}clone(){return new this.constructor().copy(this)}copy(A){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=A.name;let e=A.index;e!==null&&this.setIndex(e.clone(t));let i=A.attributes;for(let c in i){let l=i[c];this.setAttribute(c,l.clone(t))}let s=A.morphAttributes;for(let c in s){let l=[],u=s[c];for(let f=0,h=u.length;f<h;f++)l.push(u[f].clone(t));this.morphAttributes[c]=l}this.morphTargetsRelative=A.morphTargetsRelative;let o=A.groups;for(let c=0,l=o.length;c<l;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let r=A.boundingBox;r!==null&&(this.boundingBox=r.clone());let a=A.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=A.drawRange.start,this.drawRange.count=A.drawRange.count,this.userData=A.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},bo=new et,Be=new xi,Kn=new Qn,Io=new P,jn=new P,$n=new P,Ai=new P,os=new P,ti=new P,To=new P,ei=new P,Et=class extends xt{constructor(A=new Tt,t=new _i){super(),this.isMesh=!0,this.type="Mesh",this.geometry=A,this.material=t,this.updateMorphTargets()}copy(A,t){return super.copy(A,t),A.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=A.morphTargetInfluences.slice()),A.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},A.morphTargetDictionary)),this.material=Array.isArray(A.material)?A.material.slice():A.material,this.geometry=A.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,e=Object.keys(t);if(e.length>0){let i=t[e[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=i.length;s<o;s++){let r=i[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=s}}}}getVertexPosition(A,t){let e=this.geometry,i=e.attributes.position,s=e.morphAttributes.position,o=e.morphTargetsRelative;t.fromBufferAttribute(i,A);let r=this.morphTargetInfluences;if(s&&r){ti.set(0,0,0);for(let a=0,c=s.length;a<c;a++){let l=r[a],u=s[a];l!==0&&(os.fromBufferAttribute(u,A),o?ti.addScaledVector(os,l):ti.addScaledVector(os.sub(t),l))}t.add(ti)}return t}raycast(A,t){let e=this.geometry,i=this.material,s=this.matrixWorld;i!==void 0&&(e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere),Kn.applyMatrix4(s),Be.copy(A.ray).recast(A.near),!(Kn.containsPoint(Be.origin)===!1&&(Be.intersectSphere(Kn,Io)===null||Be.origin.distanceToSquared(Io)>(A.far-A.near)**2))&&(bo.copy(s).invert(),Be.copy(A.ray).applyMatrix4(bo),!(e.boundingBox!==null&&Be.intersectsBox(e.boundingBox)===!1)&&this._computeIntersections(A,t,Be)))}_computeIntersections(A,t,e){let i,s=this.geometry,o=this.material,r=s.index,a=s.attributes.position,c=s.attributes.uv,l=s.attributes.uv1,u=s.attributes.normal,f=s.groups,h=s.drawRange;if(r!==null)if(Array.isArray(o))for(let m=0,E=f.length;m<E;m++){let p=f[m],d=o[p.materialIndex],w=Math.max(p.start,h.start),B=Math.min(r.count,Math.min(p.start+p.count,h.start+h.count));for(let v=w,D=B;v<D;v+=3){let C=r.getX(v),S=r.getX(v+1),R=r.getX(v+2);i=ni(this,d,A,e,c,l,u,C,S,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,h.start),E=Math.min(r.count,h.start+h.count);for(let p=m,d=E;p<d;p+=3){let w=r.getX(p),B=r.getX(p+1),v=r.getX(p+2);i=ni(this,o,A,e,c,l,u,w,B,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}else if(a!==void 0)if(Array.isArray(o))for(let m=0,E=f.length;m<E;m++){let p=f[m],d=o[p.materialIndex],w=Math.max(p.start,h.start),B=Math.min(a.count,Math.min(p.start+p.count,h.start+h.count));for(let v=w,D=B;v<D;v+=3){let C=v,S=v+1,R=v+2;i=ni(this,d,A,e,c,l,u,C,S,R),i&&(i.faceIndex=Math.floor(v/3),i.face.materialIndex=p.materialIndex,t.push(i))}}else{let m=Math.max(0,h.start),E=Math.min(a.count,h.start+h.count);for(let p=m,d=E;p<d;p+=3){let w=p,B=p+1,v=p+2;i=ni(this,o,A,e,c,l,u,w,B,v),i&&(i.faceIndex=Math.floor(p/3),t.push(i))}}}};function $c(n,A,t,e,i,s,o,r){let a;if(A.side===ht?a=e.intersectTriangle(o,s,i,!0,r):a=e.intersectTriangle(i,s,o,A.side===Ht,r),a===null)return null;ei.copy(r),ei.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(ei);return c<t.near||c>t.far?null:{distance:c,point:ei.clone(),object:n}}function ni(n,A,t,e,i,s,o,r,a,c){n.getVertexPosition(r,jn),n.getVertexPosition(a,$n),n.getVertexPosition(c,Ai);let l=$c(n,A,t,e,jn,$n,Ai,To);if(l){let u=new P;Te.getBarycoord(To,jn,$n,Ai,u),i&&(l.uv=Te.getInterpolatedAttribute(i,r,a,c,u,new HA)),s&&(l.uv1=Te.getInterpolatedAttribute(s,r,a,c,u,new HA)),o&&(l.normal=Te.getInterpolatedAttribute(o,r,a,c,u,new P),l.normal.dot(e.direction)>0&&l.normal.multiplyScalar(-1));let f={a:r,b:a,c,normal:new P,materialIndex:0};Te.getNormal(jn,$n,Ai,f.normal),l.face=f,l.barycoord=u}return l}var Rn=class n extends Tt{constructor(A=1,t=1,e=1,i=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:A,height:t,depth:e,widthSegments:i,heightSegments:s,depthSegments:o};let r=this;i=Math.floor(i),s=Math.floor(s),o=Math.floor(o);let a=[],c=[],l=[],u=[],f=0,h=0;m("z","y","x",-1,-1,e,t,A,o,s,0),m("z","y","x",1,-1,e,t,-A,o,s,1),m("x","z","y",1,1,A,e,t,i,o,2),m("x","z","y",1,-1,A,e,-t,i,o,3),m("x","y","z",1,-1,A,t,e,i,s,4),m("x","y","z",-1,-1,A,t,-e,i,s,5),this.setIndex(a),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(l,3)),this.setAttribute("uv",new vt(u,2));function m(E,p,d,w,B,v,D,C,S,R,M){let _=v/S,b=D/R,W=v/2,z=D/2,Y=C/2,U=S+1,k=R+1,V=0,L=0,$=new P;for(let eA=0;eA<k;eA++){let dA=eA*b-z;for(let BA=0;BA<U;BA++){let bA=BA*_-W;$[E]=bA*w,$[p]=dA*B,$[d]=Y,c.push($.x,$.y,$.z),$[E]=0,$[p]=0,$[d]=C>0?1:-1,l.push($.x,$.y,$.z),u.push(BA/S),u.push(1-eA/R),V+=1}}for(let eA=0;eA<R;eA++)for(let dA=0;dA<S;dA++){let BA=f+dA+U*eA,bA=f+dA+U*(eA+1),H=f+(dA+1)+U*(eA+1),j=f+(dA+1)+U*eA;a.push(BA,bA,j),a.push(bA,H,j),L+=6}r.addGroup(h,L,M),h+=L,f+=V}}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.depth,A.widthSegments,A.heightSegments,A.depthSegments)}};function hn(n){let A={};for(let t in n){A[t]={};for(let e in n[t]){let i=n[t][e];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),A[t][e]=null):A[t][e]=i.clone():Array.isArray(i)?A[t][e]=i.slice():A[t][e]=i}}return A}function gt(n){let A={};for(let t=0;t<n.length;t++){let e=hn(n[t]);for(let i in e)A[i]=e[i]}return A}function Al(n){let A=[];for(let t=0;t<n.length;t++)A.push(n[t].clone());return A}function wa(n){let A=n.getRenderTarget();return A===null?n.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:kA.workingColorSpace}var tl={clone:hn,merge:gt},el=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nl=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Vt=class extends Pe{static get type(){return"ShaderMaterial"}constructor(A){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=el,this.fragmentShader=nl,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,A!==void 0&&this.setValues(A)}copy(A){return super.copy(A),this.fragmentShader=A.fragmentShader,this.vertexShader=A.vertexShader,this.uniforms=hn(A.uniforms),this.uniformsGroups=Al(A.uniformsGroups),this.defines=Object.assign({},A.defines),this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.fog=A.fog,this.lights=A.lights,this.clipping=A.clipping,this.extensions=Object.assign({},A.extensions),this.glslVersion=A.glslVersion,this}toJSON(A){let t=super.toJSON(A);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(A).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let e={};for(let i in this.extensions)this.extensions[i]===!0&&(e[i]=!0);return Object.keys(e).length>0&&(t.extensions=e),t}},yi=class extends xt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new et,this.projectionMatrix=new et,this.projectionMatrixInverse=new et,this.coordinateSystem=ne}copy(A,t){return super.copy(A,t),this.matrixWorldInverse.copy(A.matrixWorldInverse),this.projectionMatrix.copy(A.projectionMatrix),this.projectionMatrixInverse.copy(A.projectionMatrixInverse),this.coordinateSystem=A.coordinateSystem,this}getWorldDirection(A){return super.getWorldDirection(A).negate()}updateMatrixWorld(A){super.updateMatrixWorld(A),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(A,t){super.updateWorldMatrix(A,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},fe=new P,Zo=new HA,Qo=new HA,Ct=class extends yi{constructor(A=50,t=1,e=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=A,this.zoom=1,this.near=e,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.fov=A.fov,this.zoom=A.zoom,this.near=A.near,this.far=A.far,this.focus=A.focus,this.aspect=A.aspect,this.view=A.view===null?null:Object.assign({},A.view),this.filmGauge=A.filmGauge,this.filmOffset=A.filmOffset,this}setFocalLength(A){let t=.5*this.getFilmHeight()/A;this.fov=Tn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let A=Math.tan(Cn*.5*this.fov);return .5*this.getFilmHeight()/A}getEffectiveFOV(){return Tn*2*Math.atan(Math.tan(Cn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(A,t,e){fe.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(fe.x,fe.y).multiplyScalar(-A/fe.z),fe.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fe.x,fe.y).multiplyScalar(-A/fe.z)}getViewSize(A,t){return this.getViewBounds(A,Zo,Qo),t.subVectors(Qo,Zo)}setViewOffset(A,t,e,i,s,o){this.aspect=A/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=this.near,t=A*Math.tan(Cn*.5*this.fov)/this.zoom,e=2*t,i=this.aspect*e,s=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;s+=o.offsetX*i/a,t-=o.offsetY*e/c,i*=o.width/a,e*=o.height/c}let r=this.filmOffset;r!==0&&(s+=A*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+i,t,t-e,A,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let t=super.toJSON(A);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ke=-90,je=1,ar=class extends xt{constructor(A,t,e){super(),this.type="CubeCamera",this.renderTarget=e,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Ct(Ke,je,A,t);i.layers=this.layers,this.add(i);let s=new Ct(Ke,je,A,t);s.layers=this.layers,this.add(s);let o=new Ct(Ke,je,A,t);o.layers=this.layers,this.add(o);let r=new Ct(Ke,je,A,t);r.layers=this.layers,this.add(r);let a=new Ct(Ke,je,A,t);a.layers=this.layers,this.add(a);let c=new Ct(Ke,je,A,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let A=this.coordinateSystem,t=this.children.concat(),[e,i,s,o,r,a]=t;for(let c of t)this.remove(c);if(A===ne)e.up.set(0,1,0),e.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(A===mi)e.up.set(0,-1,0),e.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+A);for(let c of t)this.add(c),c.updateMatrixWorld()}update(A,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:e,activeMipmapLevel:i}=this;this.coordinateSystem!==A.coordinateSystem&&(this.coordinateSystem=A.coordinateSystem,this.updateCoordinateSystem());let[s,o,r,a,c,l]=this.children,u=A.getRenderTarget(),f=A.getActiveCubeFace(),h=A.getActiveMipmapLevel(),m=A.xr.enabled;A.xr.enabled=!1;let E=e.texture.generateMipmaps;e.texture.generateMipmaps=!1,A.setRenderTarget(e,0,i),A.render(t,s),A.setRenderTarget(e,1,i),A.render(t,o),A.setRenderTarget(e,2,i),A.render(t,r),A.setRenderTarget(e,3,i),A.render(t,a),A.setRenderTarget(e,4,i),A.render(t,c),e.texture.generateMipmaps=E,A.setRenderTarget(e,5,i),A.render(t,l),A.setRenderTarget(u,f,h),A.xr.enabled=m,e.texture.needsPMREMUpdate=!0}},Bi=class extends St{constructor(A,t,e,i,s,o,r,a,c,l){A=A!==void 0?A:[],t=t!==void 0?t:an,super(A,t,e,i,s,o,r,a,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(A){this.image=A}},cr=class extends re{constructor(A=1,t={}){super(A,A,t),this.isWebGLCubeRenderTarget=!0;let e={width:A,height:A,depth:1},i=[e,e,e,e,e,e];this.texture=new Bi(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:zt}fromEquirectangularTexture(A,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let e={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Rn(5,5,5),s=new Vt({name:"CubemapFromEquirect",uniforms:hn(e.uniforms),vertexShader:e.vertexShader,fragmentShader:e.fragmentShader,side:ht,blending:ge});s.uniforms.tEquirect.value=t;let o=new Et(i,s),r=t.minFilter;return t.minFilter===De&&(t.minFilter=zt),new ar(1,10,this).update(A,o),t.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(A,t,e,i){let s=A.getRenderTarget();for(let o=0;o<6;o++)A.setRenderTarget(this,o),A.clear(t,e,i);A.setRenderTarget(s)}},as=new P,il=new P,sl=new ZA,te=class{constructor(A=new P(1,0,0),t=0){this.isPlane=!0,this.normal=A,this.constant=t}set(A,t){return this.normal.copy(A),this.constant=t,this}setComponents(A,t,e,i){return this.normal.set(A,t,e),this.constant=i,this}setFromNormalAndCoplanarPoint(A,t){return this.normal.copy(A),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(A,t,e){let i=as.subVectors(e,t).cross(il.subVectors(A,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,A),this}copy(A){return this.normal.copy(A.normal),this.constant=A.constant,this}normalize(){let A=1/this.normal.length();return this.normal.multiplyScalar(A),this.constant*=A,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(A){return this.normal.dot(A)+this.constant}distanceToSphere(A){return this.distanceToPoint(A.center)-A.radius}projectPoint(A,t){return t.copy(A).addScaledVector(this.normal,-this.distanceToPoint(A))}intersectLine(A,t){let e=A.delta(as),i=this.normal.dot(e);if(i===0)return this.distanceToPoint(A.start)===0?t.copy(A.start):null;let s=-(A.start.dot(this.normal)+this.constant)/i;return s<0||s>1?null:t.copy(A.start).addScaledVector(e,s)}intersectsLine(A){let t=this.distanceToPoint(A.start),e=this.distanceToPoint(A.end);return t<0&&e>0||e<0&&t>0}intersectsBox(A){return A.intersectsPlane(this)}intersectsSphere(A){return A.intersectsPlane(this)}coplanarPoint(A){return A.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(A,t){let e=t||sl.getNormalMatrix(A),i=this.coplanarPoint(as).applyMatrix4(A),s=this.normal.applyMatrix3(e).normalize();return this.constant=-i.dot(s),this}translate(A){return this.constant-=A.dot(this.normal),this}equals(A){return A.normal.equals(this.normal)&&A.constant===this.constant}clone(){return new this.constructor().copy(this)}},we=new Qn,ii=new P,Un=class{constructor(A=new te,t=new te,e=new te,i=new te,s=new te,o=new te){this.planes=[A,t,e,i,s,o]}set(A,t,e,i,s,o){let r=this.planes;return r[0].copy(A),r[1].copy(t),r[2].copy(e),r[3].copy(i),r[4].copy(s),r[5].copy(o),this}copy(A){let t=this.planes;for(let e=0;e<6;e++)t[e].copy(A.planes[e]);return this}setFromProjectionMatrix(A,t=ne){let e=this.planes,i=A.elements,s=i[0],o=i[1],r=i[2],a=i[3],c=i[4],l=i[5],u=i[6],f=i[7],h=i[8],m=i[9],E=i[10],p=i[11],d=i[12],w=i[13],B=i[14],v=i[15];if(e[0].setComponents(a-s,f-c,p-h,v-d).normalize(),e[1].setComponents(a+s,f+c,p+h,v+d).normalize(),e[2].setComponents(a+o,f+l,p+m,v+w).normalize(),e[3].setComponents(a-o,f-l,p-m,v-w).normalize(),e[4].setComponents(a-r,f-u,p-E,v-B).normalize(),t===ne)e[5].setComponents(a+r,f+u,p+E,v+B).normalize();else if(t===mi)e[5].setComponents(r,u,E,B).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(A){if(A.boundingSphere!==void 0)A.boundingSphere===null&&A.computeBoundingSphere(),we.copy(A.boundingSphere).applyMatrix4(A.matrixWorld);else{let t=A.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),we.copy(t.boundingSphere).applyMatrix4(A.matrixWorld)}return this.intersectsSphere(we)}intersectsSprite(A){return we.center.set(0,0,0),we.radius=.7071067811865476,we.applyMatrix4(A.matrixWorld),this.intersectsSphere(we)}intersectsSphere(A){let t=this.planes,e=A.center,i=-A.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(e)<i)return!1;return!0}intersectsBox(A){let t=this.planes;for(let e=0;e<6;e++){let i=t[e];if(ii.x=i.normal.x>0?A.max.x:A.min.x,ii.y=i.normal.y>0?A.max.y:A.min.y,ii.z=i.normal.z>0?A.max.z:A.min.z,i.distanceToPoint(ii)<0)return!1}return!0}containsPoint(A){let t=this.planes;for(let e=0;e<6;e++)if(t[e].distanceToPoint(A)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ca(){let n=null,A=!1,t=null,e=null;function i(s,o){t(s,o),e=n.requestAnimationFrame(i)}return{start:function(){A!==!0&&t!==null&&(e=n.requestAnimationFrame(i),A=!0)},stop:function(){n.cancelAnimationFrame(e),A=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function rl(n){let A=new WeakMap;function t(r,a){let c=r.array,l=r.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(a,f),n.bufferData(a,c,l),r.onUploadCallback();let h;if(c instanceof Float32Array)h=n.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?h=n.HALF_FLOAT:h=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=n.SHORT;else if(c instanceof Uint32Array)h=n.UNSIGNED_INT;else if(c instanceof Int32Array)h=n.INT;else if(c instanceof Int8Array)h=n.BYTE;else if(c instanceof Uint8Array)h=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:u}}function e(r,a,c){let l=a.array,u=a.updateRanges;if(n.bindBuffer(c,r),u.length===0)n.bufferSubData(c,0,l);else{u.sort((h,m)=>h.start-m.start);let f=0;for(let h=1;h<u.length;h++){let m=u[f],E=u[h];E.start<=m.start+m.count+1?m.count=Math.max(m.count,E.start+E.count-m.start):(++f,u[f]=E)}u.length=f+1;for(let h=0,m=u.length;h<m;h++){let E=u[h];n.bufferSubData(c,E.start*l.BYTES_PER_ELEMENT,l,E.start,E.count)}a.clearUpdateRanges()}a.onUploadCallback()}function i(r){return r.isInterleavedBufferAttribute&&(r=r.data),A.get(r)}function s(r){r.isInterleavedBufferAttribute&&(r=r.data);let a=A.get(r);a&&(n.deleteBuffer(a.buffer),A.delete(r))}function o(r,a){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let l=A.get(r);(!l||l.version<r.version)&&A.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let c=A.get(r);if(c===void 0)A.set(r,t(r,a));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");e(c.buffer,r,a),c.version=r.version}}return{get:i,remove:s,update:o}}var wi=class n extends Tt{constructor(A=1,t=1,e=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:A,height:t,widthSegments:e,heightSegments:i};let s=A/2,o=t/2,r=Math.floor(e),a=Math.floor(i),c=r+1,l=a+1,u=A/r,f=t/a,h=[],m=[],E=[],p=[];for(let d=0;d<l;d++){let w=d*f-o;for(let B=0;B<c;B++){let v=B*u-s;m.push(v,-w,0),E.push(0,0,1),p.push(B/r),p.push(1-d/a)}}for(let d=0;d<a;d++)for(let w=0;w<r;w++){let B=w+c*d,v=w+c*(d+1),D=w+1+c*(d+1),C=w+1+c*d;h.push(B,v,C),h.push(v,D,C)}this.setIndex(h),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(E,3)),this.setAttribute("uv",new vt(p,2))}copy(A){return super.copy(A),this.parameters=Object.assign({},A.parameters),this}static fromJSON(A){return new n(A.width,A.height,A.widthSegments,A.heightSegments)}},ol=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,al=`#ifdef USE_ALPHAHASH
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
#endif`,cl=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ll=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dl=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hl=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ul=`#ifdef USE_AOMAP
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
#endif`,fl=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pl=`#ifdef USE_BATCHING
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
#endif`,ml=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gl=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,El=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,xl=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_l=`#ifdef USE_IRIDESCENCE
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
#endif`,Ml=`#ifdef USE_BUMPMAP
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
#endif`,vl=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bl=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wl=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cl=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Sl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,bl=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Il=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Tl=`#define PI 3.141592653589793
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
} // validated`,Zl=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ql=`vec3 transformedNormal = objectNormal;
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
#endif`,Dl=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rl=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ul=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Pl=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Fl="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ll=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nl=`#ifdef USE_ENVMAP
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
#endif`,Ol=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kl=`#ifdef USE_ENVMAP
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
#endif`,zl=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hl=`#ifdef USE_ENVMAP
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
#endif`,Gl=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vl=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wl=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yl=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xl=`#ifdef USE_GRADIENTMAP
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
}`,Jl=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ql=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kl=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jl=`uniform bool receiveShadow;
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
#endif`,$l=`#ifdef USE_ENVMAP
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
#endif`,Ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ed=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,id=`PhysicalMaterial material;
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
#endif`,sd=`struct PhysicalMaterial {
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
}`,rd=`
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
#endif`,od=`#if defined( RE_IndirectDiffuse )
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
#endif`,ad=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ld=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ud=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,md=`#if defined( USE_POINTS_UV )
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
#endif`,gd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ed=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_d=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Md=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vd=`#ifdef USE_MORPHTARGETS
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
#endif`,yd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Id=`#ifdef USE_NORMALMAP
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
#endif`,Td=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Rd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ud=`vec3 packNormalToRGB( const in vec3 normal ) {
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
#endif`,Fd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ld=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Od=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,kd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,zd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Gd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Vd=`float getShadowMask() {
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
}`,Wd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Yd=`#ifdef USE_SKINNING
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
#endif`,Xd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jd=`#ifdef USE_SKINNING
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
#endif`,qd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Kd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,$d=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ah=`#ifdef USE_TRANSMISSION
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
#endif`,th=`#ifdef USE_TRANSMISSION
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
#endif`,eh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,nh=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ih=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sh=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rh=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,oh=`uniform sampler2D t2D;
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
}`,ah=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ch=`#ifdef ENVMAP_TYPE_CUBE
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
}`,lh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dh=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hh=`#include <common>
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
}`,uh=`#if DEPTH_PACKING == 3200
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
}`,fh=`#define DISTANCE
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
}`,ph=`#define DISTANCE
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
}`,mh=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gh=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eh=`uniform float scale;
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
}`,xh=`uniform vec3 diffuse;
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
}`,_h=`#include <common>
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
}`,Mh=`uniform vec3 diffuse;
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
}`,vh=`#define LAMBERT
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
}`,yh=`#define LAMBERT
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
}`,Bh=`#define MATCAP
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
}`,wh=`#define MATCAP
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
}`,Ch=`#define NORMAL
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
}`,Sh=`#define NORMAL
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
}`,bh=`#define PHONG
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
}`,Ih=`#define PHONG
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
}`,Th=`#define STANDARD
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
}`,Zh=`#define STANDARD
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
}`,Qh=`#define TOON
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
}`,Dh=`#define TOON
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
}`,Rh=`uniform float size;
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
}`,Uh=`uniform vec3 diffuse;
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
}`,Ph=`#include <common>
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
}`,Fh=`uniform vec3 color;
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
}`,Lh=`uniform float rotation;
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
}`,Nh=`uniform vec3 diffuse;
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
}`,RA={alphahash_fragment:ol,alphahash_pars_fragment:al,alphamap_fragment:cl,alphamap_pars_fragment:ll,alphatest_fragment:dl,alphatest_pars_fragment:hl,aomap_fragment:ul,aomap_pars_fragment:fl,batching_pars_vertex:pl,batching_vertex:ml,begin_vertex:gl,beginnormal_vertex:El,bsdfs:xl,iridescence_fragment:_l,bumpmap_pars_fragment:Ml,clipping_planes_fragment:vl,clipping_planes_pars_fragment:yl,clipping_planes_pars_vertex:Bl,clipping_planes_vertex:wl,color_fragment:Cl,color_pars_fragment:Sl,color_pars_vertex:bl,color_vertex:Il,common:Tl,cube_uv_reflection_fragment:Zl,defaultnormal_vertex:Ql,displacementmap_pars_vertex:Dl,displacementmap_vertex:Rl,emissivemap_fragment:Ul,emissivemap_pars_fragment:Pl,colorspace_fragment:Fl,colorspace_pars_fragment:Ll,envmap_fragment:Nl,envmap_common_pars_fragment:Ol,envmap_pars_fragment:kl,envmap_pars_vertex:zl,envmap_physical_pars_fragment:$l,envmap_vertex:Hl,fog_vertex:Gl,fog_pars_vertex:Vl,fog_fragment:Wl,fog_pars_fragment:Yl,gradientmap_pars_fragment:Xl,lightmap_pars_fragment:Jl,lights_lambert_fragment:ql,lights_lambert_pars_fragment:Kl,lights_pars_begin:jl,lights_toon_fragment:Ad,lights_toon_pars_fragment:td,lights_phong_fragment:ed,lights_phong_pars_fragment:nd,lights_physical_fragment:id,lights_physical_pars_fragment:sd,lights_fragment_begin:rd,lights_fragment_maps:od,lights_fragment_end:ad,logdepthbuf_fragment:cd,logdepthbuf_pars_fragment:ld,logdepthbuf_pars_vertex:dd,logdepthbuf_vertex:hd,map_fragment:ud,map_pars_fragment:fd,map_particle_fragment:pd,map_particle_pars_fragment:md,metalnessmap_fragment:gd,metalnessmap_pars_fragment:Ed,morphinstance_vertex:xd,morphcolor_vertex:_d,morphnormal_vertex:Md,morphtarget_pars_vertex:vd,morphtarget_vertex:yd,normal_fragment_begin:Bd,normal_fragment_maps:wd,normal_pars_fragment:Cd,normal_pars_vertex:Sd,normal_vertex:bd,normalmap_pars_fragment:Id,clearcoat_normal_fragment_begin:Td,clearcoat_normal_fragment_maps:Zd,clearcoat_pars_fragment:Qd,iridescence_pars_fragment:Dd,opaque_fragment:Rd,packing:Ud,premultiplied_alpha_fragment:Pd,project_vertex:Fd,dithering_fragment:Ld,dithering_pars_fragment:Nd,roughnessmap_fragment:Od,roughnessmap_pars_fragment:kd,shadowmap_pars_fragment:zd,shadowmap_pars_vertex:Hd,shadowmap_vertex:Gd,shadowmask_pars_fragment:Vd,skinbase_vertex:Wd,skinning_pars_vertex:Yd,skinning_vertex:Xd,skinnormal_vertex:Jd,specularmap_fragment:qd,specularmap_pars_fragment:Kd,tonemapping_fragment:jd,tonemapping_pars_fragment:$d,transmission_fragment:Ah,transmission_pars_fragment:th,uv_pars_fragment:eh,uv_pars_vertex:nh,uv_vertex:ih,worldpos_vertex:sh,background_vert:rh,background_frag:oh,backgroundCube_vert:ah,backgroundCube_frag:ch,cube_vert:lh,cube_frag:dh,depth_vert:hh,depth_frag:uh,distanceRGBA_vert:fh,distanceRGBA_frag:ph,equirect_vert:mh,equirect_frag:gh,linedashed_vert:Eh,linedashed_frag:xh,meshbasic_vert:_h,meshbasic_frag:Mh,meshlambert_vert:vh,meshlambert_frag:yh,meshmatcap_vert:Bh,meshmatcap_frag:wh,meshnormal_vert:Ch,meshnormal_frag:Sh,meshphong_vert:bh,meshphong_frag:Ih,meshphysical_vert:Th,meshphysical_frag:Zh,meshtoon_vert:Qh,meshtoon_frag:Dh,points_vert:Rh,points_frag:Uh,shadow_vert:Ph,shadow_frag:Fh,sprite_vert:Lh,sprite_frag:Nh},sA={common:{diffuse:{value:new UA(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ZA},alphaMap:{value:null},alphaMapTransform:{value:new ZA},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ZA}},envmap:{envMap:{value:null},envMapRotation:{value:new ZA},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ZA}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ZA}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ZA},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ZA},normalScale:{value:new HA(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ZA},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ZA}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ZA}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ZA}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new UA(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new UA(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ZA},alphaTest:{value:0},uvTransform:{value:new ZA}},sprite:{diffuse:{value:new UA(16777215)},opacity:{value:1},center:{value:new HA(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ZA},alphaMap:{value:null},alphaMapTransform:{value:new ZA},alphaTest:{value:0}}},kt={basic:{uniforms:gt([sA.common,sA.specularmap,sA.envmap,sA.aomap,sA.lightmap,sA.fog]),vertexShader:RA.meshbasic_vert,fragmentShader:RA.meshbasic_frag},lambert:{uniforms:gt([sA.common,sA.specularmap,sA.envmap,sA.aomap,sA.lightmap,sA.emissivemap,sA.bumpmap,sA.normalmap,sA.displacementmap,sA.fog,sA.lights,{emissive:{value:new UA(0)}}]),vertexShader:RA.meshlambert_vert,fragmentShader:RA.meshlambert_frag},phong:{uniforms:gt([sA.common,sA.specularmap,sA.envmap,sA.aomap,sA.lightmap,sA.emissivemap,sA.bumpmap,sA.normalmap,sA.displacementmap,sA.fog,sA.lights,{emissive:{value:new UA(0)},specular:{value:new UA(1118481)},shininess:{value:30}}]),vertexShader:RA.meshphong_vert,fragmentShader:RA.meshphong_frag},standard:{uniforms:gt([sA.common,sA.envmap,sA.aomap,sA.lightmap,sA.emissivemap,sA.bumpmap,sA.normalmap,sA.displacementmap,sA.roughnessmap,sA.metalnessmap,sA.fog,sA.lights,{emissive:{value:new UA(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:RA.meshphysical_vert,fragmentShader:RA.meshphysical_frag},toon:{uniforms:gt([sA.common,sA.aomap,sA.lightmap,sA.emissivemap,sA.bumpmap,sA.normalmap,sA.displacementmap,sA.gradientmap,sA.fog,sA.lights,{emissive:{value:new UA(0)}}]),vertexShader:RA.meshtoon_vert,fragmentShader:RA.meshtoon_frag},matcap:{uniforms:gt([sA.common,sA.bumpmap,sA.normalmap,sA.displacementmap,sA.fog,{matcap:{value:null}}]),vertexShader:RA.meshmatcap_vert,fragmentShader:RA.meshmatcap_frag},points:{uniforms:gt([sA.points,sA.fog]),vertexShader:RA.points_vert,fragmentShader:RA.points_frag},dashed:{uniforms:gt([sA.common,sA.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:RA.linedashed_vert,fragmentShader:RA.linedashed_frag},depth:{uniforms:gt([sA.common,sA.displacementmap]),vertexShader:RA.depth_vert,fragmentShader:RA.depth_frag},normal:{uniforms:gt([sA.common,sA.bumpmap,sA.normalmap,sA.displacementmap,{opacity:{value:1}}]),vertexShader:RA.meshnormal_vert,fragmentShader:RA.meshnormal_frag},sprite:{uniforms:gt([sA.sprite,sA.fog]),vertexShader:RA.sprite_vert,fragmentShader:RA.sprite_frag},background:{uniforms:{uvTransform:{value:new ZA},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:RA.background_vert,fragmentShader:RA.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ZA}},vertexShader:RA.backgroundCube_vert,fragmentShader:RA.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:RA.cube_vert,fragmentShader:RA.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:RA.equirect_vert,fragmentShader:RA.equirect_frag},distanceRGBA:{uniforms:gt([sA.common,sA.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:RA.distanceRGBA_vert,fragmentShader:RA.distanceRGBA_frag},shadow:{uniforms:gt([sA.lights,sA.fog,{color:{value:new UA(0)},opacity:{value:1}}]),vertexShader:RA.shadow_vert,fragmentShader:RA.shadow_frag}};kt.physical={uniforms:gt([kt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ZA},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ZA},clearcoatNormalScale:{value:new HA(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ZA},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ZA},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ZA},sheen:{value:0},sheenColor:{value:new UA(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ZA},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ZA},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ZA},transmissionSamplerSize:{value:new HA},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ZA},attenuationDistance:{value:0},attenuationColor:{value:new UA(0)},specularColor:{value:new UA(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ZA},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ZA},anisotropyVector:{value:new HA},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ZA}}]),vertexShader:RA.meshphysical_vert,fragmentShader:RA.meshphysical_frag};var si={r:0,b:0,g:0},Ce=new Gt,Oh=new et;function kh(n,A,t,e,i,s,o){let r=new UA(0),a=s===!0?0:1,c,l,u=null,f=0,h=null;function m(w){let B=w.isScene===!0?w.background:null;return B&&B.isTexture&&(B=(w.backgroundBlurriness>0?t:A).get(B)),B}function E(w){let B=!1,v=m(w);v===null?d(r,a):v&&v.isColor&&(d(v,1),B=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?e.buffers.color.setClear(0,0,0,1,o):D==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,o),(n.autoClear||B)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(w,B){let v=m(B);v&&(v.isCubeTexture||v.mapping===Fi)?(l===void 0&&(l=new Et(new Rn(1,1,1),new Vt({name:"BackgroundCubeMaterial",uniforms:hn(kt.backgroundCube.uniforms),vertexShader:kt.backgroundCube.vertexShader,fragmentShader:kt.backgroundCube.fragmentShader,side:ht,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(D,C,S){this.matrixWorld.copyPosition(S.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),Ce.copy(B.backgroundRotation),Ce.x*=-1,Ce.y*=-1,Ce.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ce.y*=-1,Ce.z*=-1),l.material.uniforms.envMap.value=v,l.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,l.material.uniforms.backgroundBlurriness.value=B.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Oh.makeRotationFromEuler(Ce)),l.material.toneMapped=kA.getTransfer(v.colorSpace)!==YA,(u!==v||f!==v.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,f=v.version,h=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Et(new wi(2,2),new Vt({name:"BackgroundMaterial",uniforms:hn(kt.background.uniforms),vertexShader:kt.background.vertexShader,fragmentShader:kt.background.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=B.backgroundIntensity,c.material.toneMapped=kA.getTransfer(v.colorSpace)!==YA,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,h=n.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function d(w,B){w.getRGB(si,wa(n)),e.buffers.color.setClear(si.r,si.g,si.b,B,o)}return{getClearColor:function(){return r},setClearColor:function(w,B=1){r.set(w),a=B,d(r,a)},getClearAlpha:function(){return a},setClearAlpha:function(w){a=w,d(r,a)},render:E,addToRenderList:p}}function zh(n,A){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),e={},i=f(null),s=i,o=!1;function r(_,b,W,z,Y){let U=!1,k=u(z,W,b);s!==k&&(s=k,c(s.object)),U=h(_,z,W,Y),U&&m(_,z,W,Y),Y!==null&&A.update(Y,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,v(_,b,W,z),Y!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,A.get(Y).buffer))}function a(){return n.createVertexArray()}function c(_){return n.bindVertexArray(_)}function l(_){return n.deleteVertexArray(_)}function u(_,b,W){let z=W.wireframe===!0,Y=e[_.id];Y===void 0&&(Y={},e[_.id]=Y);let U=Y[b.id];U===void 0&&(U={},Y[b.id]=U);let k=U[z];return k===void 0&&(k=f(a()),U[z]=k),k}function f(_){let b=[],W=[],z=[];for(let Y=0;Y<t;Y++)b[Y]=0,W[Y]=0,z[Y]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:b,enabledAttributes:W,attributeDivisors:z,object:_,attributes:{},index:null}}function h(_,b,W,z){let Y=s.attributes,U=b.attributes,k=0,V=W.getAttributes();for(let L in V)if(V[L].location>=0){let eA=Y[L],dA=U[L];if(dA===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(dA=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(dA=_.instanceColor)),eA===void 0||eA.attribute!==dA||dA&&eA.data!==dA.data)return!0;k++}return s.attributesNum!==k||s.index!==z}function m(_,b,W,z){let Y={},U=b.attributes,k=0,V=W.getAttributes();for(let L in V)if(V[L].location>=0){let eA=U[L];eA===void 0&&(L==="instanceMatrix"&&_.instanceMatrix&&(eA=_.instanceMatrix),L==="instanceColor"&&_.instanceColor&&(eA=_.instanceColor));let dA={};dA.attribute=eA,eA&&eA.data&&(dA.data=eA.data),Y[L]=dA,k++}s.attributes=Y,s.attributesNum=k,s.index=z}function E(){let _=s.newAttributes;for(let b=0,W=_.length;b<W;b++)_[b]=0}function p(_){d(_,0)}function d(_,b){let W=s.newAttributes,z=s.enabledAttributes,Y=s.attributeDivisors;W[_]=1,z[_]===0&&(n.enableVertexAttribArray(_),z[_]=1),Y[_]!==b&&(n.vertexAttribDivisor(_,b),Y[_]=b)}function w(){let _=s.newAttributes,b=s.enabledAttributes;for(let W=0,z=b.length;W<z;W++)b[W]!==_[W]&&(n.disableVertexAttribArray(W),b[W]=0)}function B(_,b,W,z,Y,U,k){k===!0?n.vertexAttribIPointer(_,b,W,Y,U):n.vertexAttribPointer(_,b,W,z,Y,U)}function v(_,b,W,z){E();let Y=z.attributes,U=W.getAttributes(),k=b.defaultAttributeValues;for(let V in U){let L=U[V];if(L.location>=0){let $=Y[V];if($===void 0&&(V==="instanceMatrix"&&_.instanceMatrix&&($=_.instanceMatrix),V==="instanceColor"&&_.instanceColor&&($=_.instanceColor)),$!==void 0){let eA=$.normalized,dA=$.itemSize,BA=A.get($);if(BA===void 0)continue;let bA=BA.buffer,H=BA.type,j=BA.bytesPerElement,nA=H===n.INT||H===n.UNSIGNED_INT||$.gpuType===Ur;if($.isInterleavedBufferAttribute){let iA=$.data,_A=iA.stride,wA=$.offset;if(iA.isInstancedInterleavedBuffer){for(let QA=0;QA<L.locationSize;QA++)d(L.location+QA,iA.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=iA.meshPerAttribute*iA.count)}else for(let QA=0;QA<L.locationSize;QA++)p(L.location+QA);n.bindBuffer(n.ARRAY_BUFFER,bA);for(let QA=0;QA<L.locationSize;QA++)B(L.location+QA,dA/L.locationSize,H,eA,_A*j,(wA+dA/L.locationSize*QA)*j,nA)}else{if($.isInstancedBufferAttribute){for(let iA=0;iA<L.locationSize;iA++)d(L.location+iA,$.meshPerAttribute);_.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let iA=0;iA<L.locationSize;iA++)p(L.location+iA);n.bindBuffer(n.ARRAY_BUFFER,bA);for(let iA=0;iA<L.locationSize;iA++)B(L.location+iA,dA/L.locationSize,H,eA,dA*j,dA/L.locationSize*iA*j,nA)}}else if(k!==void 0){let eA=k[V];if(eA!==void 0)switch(eA.length){case 2:n.vertexAttrib2fv(L.location,eA);break;case 3:n.vertexAttrib3fv(L.location,eA);break;case 4:n.vertexAttrib4fv(L.location,eA);break;default:n.vertexAttrib1fv(L.location,eA)}}}}w()}function D(){R();for(let _ in e){let b=e[_];for(let W in b){let z=b[W];for(let Y in z)l(z[Y].object),delete z[Y];delete b[W]}delete e[_]}}function C(_){if(e[_.id]===void 0)return;let b=e[_.id];for(let W in b){let z=b[W];for(let Y in z)l(z[Y].object),delete z[Y];delete b[W]}delete e[_.id]}function S(_){for(let b in e){let W=e[b];if(W[_.id]===void 0)continue;let z=W[_.id];for(let Y in z)l(z[Y].object),delete z[Y];delete W[_.id]}}function R(){M(),o=!0,s!==i&&(s=i,c(s.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:r,reset:R,resetDefaultState:M,dispose:D,releaseStatesOfGeometry:C,releaseStatesOfProgram:S,initAttributes:E,enableAttribute:p,disableUnusedAttributes:w}}function Hh(n,A,t){let e;function i(c){e=c}function s(c,l){n.drawArrays(e,c,l),t.update(l,e,1)}function o(c,l,u){u!==0&&(n.drawArraysInstanced(e,c,l,u),t.update(l,e,u))}function r(c,l,u){if(u===0)return;A.get("WEBGL_multi_draw").multiDrawArraysWEBGL(e,c,0,l,0,u);let h=0;for(let m=0;m<u;m++)h+=l[m];t.update(h,e,1)}function a(c,l,u,f){if(u===0)return;let h=A.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<c.length;m++)o(c[m],l[m],f[m]);else{h.multiDrawArraysInstancedWEBGL(e,c,0,l,0,f,0,u);let m=0;for(let E=0;E<u;E++)m+=l[E]*f[E];t.update(m,e,1)}}this.setMode=i,this.render=s,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=a}function Gh(n,A,t,e){let i;function s(){if(i!==void 0)return i;if(A.has("EXT_texture_filter_anisotropic")===!0){let S=A.get("EXT_texture_filter_anisotropic");i=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(S){return!(S!==Ft&&e.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(S){let R=S===Ln&&(A.has("EXT_color_buffer_half_float")||A.has("EXT_color_buffer_float"));return!(S!==se&&e.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==ee&&!R)}function a(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",l=a(c);l!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",l,"instead."),c=l);let u=t.logarithmicDepthBuffer===!0,f=t.reverseDepthBuffer===!0&&A.has("EXT_clip_control"),h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),B=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,C=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:h,maxVertexTextures:m,maxTextureSize:E,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:w,maxVaryings:B,maxFragmentUniforms:v,vertexTextures:D,maxSamples:C}}function Vh(n){let A=this,t=null,e=0,i=!1,s=!1,o=new te,r=new ZA,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let h=u.length!==0||f||e!==0||i;return i=f,e=u.length,h},this.beginShadows=function(){s=!0,l(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(u,f){t=l(u,f,0)},this.setState=function(u,f,h){let m=u.clippingPlanes,E=u.clipIntersection,p=u.clipShadows,d=n.get(u);if(!i||m===null||m.length===0||s&&!p)s?l(null):c();else{let w=s?0:e,B=w*4,v=d.clippingState||null;a.value=v,v=l(m,f,B,h);for(let D=0;D!==B;++D)v[D]=t[D];d.clippingState=v,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=w}};function c(){a.value!==t&&(a.value=t,a.needsUpdate=e>0),A.numPlanes=e,A.numIntersection=0}function l(u,f,h,m){let E=u!==null?u.length:0,p=null;if(E!==0){if(p=a.value,m!==!0||p===null){let d=h+E*4,w=f.matrixWorldInverse;r.getNormalMatrix(w),(p===null||p.length<d)&&(p=new Float32Array(d));for(let B=0,v=h;B!==E;++B,v+=4)o.copy(u[B]).applyMatrix4(w,r),o.normal.toArray(p,v),p[v+3]=o.constant}a.value=p,a.needsUpdate=!0}return A.numPlanes=E,A.numIntersection=0,p}}function Wh(n){let A=new WeakMap;function t(o,r){return r===bs?o.mapping=an:r===Is&&(o.mapping=cn),o}function e(o){if(o&&o.isTexture){let r=o.mapping;if(r===bs||r===Is)if(A.has(o)){let a=A.get(o).texture;return t(a,o.mapping)}else{let a=o.image;if(a&&a.height>0){let c=new cr(a.height);return c.fromEquirectangularTexture(n,o),A.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let r=o.target;r.removeEventListener("dispose",i);let a=A.get(r);a!==void 0&&(A.delete(r),a.dispose())}function s(){A=new WeakMap}return{get:e,dispose:s}}var un=class extends yi{constructor(A=-1,t=1,e=1,i=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=A,this.right=t,this.top=e,this.bottom=i,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(A,t){return super.copy(A,t),this.left=A.left,this.right=A.right,this.top=A.top,this.bottom=A.bottom,this.near=A.near,this.far=A.far,this.zoom=A.zoom,this.view=A.view===null?null:Object.assign({},A.view),this}setViewOffset(A,t,e,i,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=A,this.view.fullHeight=t,this.view.offsetX=e,this.view.offsetY=i,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let A=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),e=(this.right+this.left)/2,i=(this.top+this.bottom)/2,s=e-A,o=e+A,r=i+t,a=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,l=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,r-=l*this.view.offsetY,a=r-l*this.view.height}this.projectionMatrix.makeOrthographic(s,o,r,a,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(A){let t=super.toJSON(A);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},tn=4,Do=[.125,.215,.35,.446,.526,.582],Ze=20,cs=new un,Ro=new UA,ls=null,ds=0,hs=0,us=!1,be=(1+Math.sqrt(5))/2,$e=1/be,Uo=[new P(-be,$e,0),new P(be,$e,0),new P(-$e,0,be),new P($e,0,be),new P(0,be,-$e),new P(0,be,$e),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],Ci=class{constructor(A){this._renderer=A,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(A,t=0,e=.1,i=100){ls=this._renderer.getRenderTarget(),ds=this._renderer.getActiveCubeFace(),hs=this._renderer.getActiveMipmapLevel(),us=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(A,e,i,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(A,t=null){return this._fromTexture(A,t)}fromCubemap(A,t=null){return this._fromTexture(A,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Lo(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fo(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(A){this._lodMax=Math.floor(Math.log2(A)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let A=0;A<this._lodPlanes.length;A++)this._lodPlanes[A].dispose()}_cleanup(A){this._renderer.setRenderTarget(ls,ds,hs),this._renderer.xr.enabled=us,A.scissorTest=!1,ri(A,0,0,A.width,A.height)}_fromTexture(A,t){A.mapping===an||A.mapping===cn?this._setSize(A.image.length===0?16:A.image[0].width||A.image[0].image.width):this._setSize(A.image.width/4),ls=this._renderer.getRenderTarget(),ds=this._renderer.getActiveCubeFace(),hs=this._renderer.getActiveMipmapLevel(),us=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let e=t||this._allocateTargets();return this._textureToCubeUV(A,e),this._applyPMREM(e),this._cleanup(e),e}_allocateTargets(){let A=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,e={magFilter:zt,minFilter:zt,generateMipmaps:!1,type:Ln,format:Ft,colorSpace:pn,depthBuffer:!1},i=Po(A,t,e);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==A||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Po(A,t,e);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yh(s)),this._blurMaterial=Xh(s,A,t)}return i}_compileMaterial(A){let t=new Et(this._lodPlanes[0],A);this._renderer.compile(t,cs)}_sceneToCubeUV(A,t,e,i){let r=new Ct(90,1,t,e),a=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,u=l.autoClear,f=l.toneMapping;l.getClearColor(Ro),l.toneMapping=Ee,l.autoClear=!1;let h=new _i({name:"PMREM.Background",side:ht,depthWrite:!1,depthTest:!1}),m=new Et(new Rn,h),E=!1,p=A.background;p?p.isColor&&(h.color.copy(p),A.background=null,E=!0):(h.color.copy(Ro),E=!0);for(let d=0;d<6;d++){let w=d%3;w===0?(r.up.set(0,a[d],0),r.lookAt(c[d],0,0)):w===1?(r.up.set(0,0,a[d]),r.lookAt(0,c[d],0)):(r.up.set(0,a[d],0),r.lookAt(0,0,c[d]));let B=this._cubeSize;ri(i,w*B,d>2?B:0,B,B),l.setRenderTarget(i),E&&l.render(m,r),l.render(A,r)}m.geometry.dispose(),m.material.dispose(),l.toneMapping=f,l.autoClear=u,A.background=p}_textureToCubeUV(A,t){let e=this._renderer,i=A.mapping===an||A.mapping===cn;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Lo()),this._cubemapMaterial.uniforms.flipEnvMap.value=A.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fo());let s=i?this._cubemapMaterial:this._equirectMaterial,o=new Et(this._lodPlanes[0],s),r=s.uniforms;r.envMap.value=A;let a=this._cubeSize;ri(t,0,0,3*a,2*a),e.setRenderTarget(t),e.render(o,cs)}_applyPMREM(A){let t=this._renderer,e=t.autoClear;t.autoClear=!1;let i=this._lodPlanes.length;for(let s=1;s<i;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),r=Uo[(i-s-1)%Uo.length];this._blur(A,s-1,s,o,r)}t.autoClear=e}_blur(A,t,e,i,s){let o=this._pingPongRenderTarget;this._halfBlur(A,o,t,e,i,"latitudinal",s),this._halfBlur(o,A,e,e,i,"longitudinal",s)}_halfBlur(A,t,e,i,s,o,r){let a=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let l=3,u=new Et(this._lodPlanes[i],c),f=c.uniforms,h=this._sizeLods[e]-1,m=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Ze-1),E=s/m,p=isFinite(s)?1+Math.floor(l*E):Ze;p>Ze&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${Ze}`);let d=[],w=0;for(let S=0;S<Ze;++S){let R=S/E,M=Math.exp(-R*R/2);d.push(M),S===0?w+=M:S<p&&(w+=2*M)}for(let S=0;S<d.length;S++)d[S]=d[S]/w;f.envMap.value=A.texture,f.samples.value=p,f.weights.value=d,f.latitudinal.value=o==="latitudinal",r&&(f.poleAxis.value=r);let{_lodMax:B}=this;f.dTheta.value=m,f.mipInt.value=B-e;let v=this._sizeLods[i],D=3*v*(i>B-tn?i-B+tn:0),C=4*(this._cubeSize-v);ri(t,D,C,3*v,2*v),a.setRenderTarget(t),a.render(u,cs)}};function Yh(n){let A=[],t=[],e=[],i=n,s=n-tn+1+Do.length;for(let o=0;o<s;o++){let r=Math.pow(2,i);t.push(r);let a=1/r;o>n-tn?a=Do[o-n+tn-1]:o===0&&(a=0),e.push(a);let c=1/(r-2),l=-c,u=1+c,f=[l,l,u,l,u,u,l,l,u,u,l,u],h=6,m=6,E=3,p=2,d=1,w=new Float32Array(E*m*h),B=new Float32Array(p*m*h),v=new Float32Array(d*m*h);for(let C=0;C<h;C++){let S=C%3*2/3-1,R=C>2?0:-1,M=[S,R,0,S+2/3,R,0,S+2/3,R+1,0,S,R,0,S+2/3,R+1,0,S,R+1,0];w.set(M,E*m*C),B.set(f,p*m*C);let _=[C,C,C,C,C,C];v.set(_,d*m*C)}let D=new Tt;D.setAttribute("position",new ot(w,E)),D.setAttribute("uv",new ot(B,p)),D.setAttribute("faceIndex",new ot(v,d)),A.push(D),i>tn&&i--}return{lodPlanes:A,sizeLods:t,sigmas:e}}function Po(n,A,t){let e=new re(n,A,t);return e.texture.mapping=Fi,e.texture.name="PMREM.cubeUv",e.scissorTest=!0,e}function ri(n,A,t,e,i){n.viewport.set(A,t,e,i),n.scissor.set(A,t,e,i)}function Xh(n,A,t){let e=new Float32Array(Ze),i=new P(0,1,0);return new Vt({name:"SphericalGaussianBlur",defines:{n:Ze,CUBEUV_TEXEL_WIDTH:1/A,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:e},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:zr(),fragmentShader:`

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
		`,blending:ge,depthTest:!1,depthWrite:!1})}function Fo(){return new Vt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zr(),fragmentShader:`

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
		`,blending:ge,depthTest:!1,depthWrite:!1})}function Lo(){return new Vt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zr(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ge,depthTest:!1,depthWrite:!1})}function zr(){return`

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
	`}function Jh(n){let A=new WeakMap,t=null;function e(r){if(r&&r.isTexture){let a=r.mapping,c=a===bs||a===Is,l=a===an||a===cn;if(c||l){let u=A.get(r),f=u!==void 0?u.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==f)return t===null&&(t=new Ci(n)),u=c?t.fromEquirectangular(r,u):t.fromCubemap(r,u),u.texture.pmremVersion=r.pmremVersion,A.set(r,u),u.texture;if(u!==void 0)return u.texture;{let h=r.image;return c&&h&&h.height>0||l&&h&&i(h)?(t===null&&(t=new Ci(n)),u=c?t.fromEquirectangular(r):t.fromCubemap(r),u.texture.pmremVersion=r.pmremVersion,A.set(r,u),r.addEventListener("dispose",s),u.texture):null}}}return r}function i(r){let a=0,c=6;for(let l=0;l<c;l++)r[l]!==void 0&&a++;return a===c}function s(r){let a=r.target;a.removeEventListener("dispose",s);let c=A.get(a);c!==void 0&&(A.delete(a),c.dispose())}function o(){A=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:e,dispose:o}}function qh(n){let A={};function t(e){if(A[e]!==void 0)return A[e];let i;switch(e){case"WEBGL_depth_texture":i=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=n.getExtension(e)}return A[e]=i,i}return{has:function(e){return t(e)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(e){let i=t(e);return i===null&&Bn("THREE.WebGLRenderer: "+e+" extension not supported."),i}}}function Kh(n,A,t,e){let i={},s=new WeakMap;function o(u){let f=u.target;f.index!==null&&A.remove(f.index);for(let m in f.attributes)A.remove(f.attributes[m]);for(let m in f.morphAttributes){let E=f.morphAttributes[m];for(let p=0,d=E.length;p<d;p++)A.remove(E[p])}f.removeEventListener("dispose",o),delete i[f.id];let h=s.get(f);h&&(A.remove(h),s.delete(f)),e.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function r(u,f){return i[f.id]===!0||(f.addEventListener("dispose",o),i[f.id]=!0,t.memory.geometries++),f}function a(u){let f=u.attributes;for(let m in f)A.update(f[m],n.ARRAY_BUFFER);let h=u.morphAttributes;for(let m in h){let E=h[m];for(let p=0,d=E.length;p<d;p++)A.update(E[p],n.ARRAY_BUFFER)}}function c(u){let f=[],h=u.index,m=u.attributes.position,E=0;if(h!==null){let w=h.array;E=h.version;for(let B=0,v=w.length;B<v;B+=3){let D=w[B+0],C=w[B+1],S=w[B+2];f.push(D,C,C,S,S,D)}}else if(m!==void 0){let w=m.array;E=m.version;for(let B=0,v=w.length/3-1;B<v;B+=3){let D=B+0,C=B+1,S=B+2;f.push(D,C,C,S,S,D)}}else return;let p=new(ya(f)?vi:Mi)(f,1);p.version=E;let d=s.get(u);d&&A.remove(d),s.set(u,p)}function l(u){let f=s.get(u);if(f){let h=u.index;h!==null&&f.version<h.version&&c(u)}else c(u);return s.get(u)}return{get:r,update:a,getWireframeAttribute:l}}function jh(n,A,t){let e;function i(f){e=f}let s,o;function r(f){s=f.type,o=f.bytesPerElement}function a(f,h){n.drawElements(e,h,s,f*o),t.update(h,e,1)}function c(f,h,m){m!==0&&(n.drawElementsInstanced(e,h,s,f*o,m),t.update(h,e,m))}function l(f,h,m){if(m===0)return;A.get("WEBGL_multi_draw").multiDrawElementsWEBGL(e,h,0,s,f,0,m);let p=0;for(let d=0;d<m;d++)p+=h[d];t.update(p,e,1)}function u(f,h,m,E){if(m===0)return;let p=A.get("WEBGL_multi_draw");if(p===null)for(let d=0;d<f.length;d++)c(f[d]/o,h[d],E[d]);else{p.multiDrawElementsInstancedWEBGL(e,h,0,s,f,0,E,0,m);let d=0;for(let w=0;w<m;w++)d+=h[w]*E[w];t.update(d,e,1)}}this.setMode=i,this.setIndex=r,this.render=a,this.renderInstances=c,this.renderMultiDraw=l,this.renderMultiDrawInstances=u}function $h(n){let A={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function e(s,o,r){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=r*(s/3);break;case n.LINES:t.lines+=r*(s/2);break;case n.LINE_STRIP:t.lines+=r*(s-1);break;case n.LINE_LOOP:t.lines+=r*s;break;case n.POINTS:t.points+=r*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:A,render:t,programs:null,autoReset:!0,reset:i,update:e}}function Au(n,A,t){let e=new WeakMap,i=new it;function s(o,r,a){let c=o.morphTargetInfluences,l=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,u=l!==void 0?l.length:0,f=e.get(r);if(f===void 0||f.count!==u){let M=function(){S.dispose(),e.delete(r),r.removeEventListener("dispose",M)};f!==void 0&&f.texture.dispose();let h=r.morphAttributes.position!==void 0,m=r.morphAttributes.normal!==void 0,E=r.morphAttributes.color!==void 0,p=r.morphAttributes.position||[],d=r.morphAttributes.normal||[],w=r.morphAttributes.color||[],B=0;h===!0&&(B=1),m===!0&&(B=2),E===!0&&(B=3);let v=r.attributes.position.count*B,D=1;v>A.maxTextureSize&&(D=Math.ceil(v/A.maxTextureSize),v=A.maxTextureSize);let C=new Float32Array(v*D*4*u),S=new Ei(C,v,D,u);S.type=ee,S.needsUpdate=!0;let R=B*4;for(let _=0;_<u;_++){let b=p[_],W=d[_],z=w[_],Y=v*D*4*_;for(let U=0;U<b.count;U++){let k=U*R;h===!0&&(i.fromBufferAttribute(b,U),C[Y+k+0]=i.x,C[Y+k+1]=i.y,C[Y+k+2]=i.z,C[Y+k+3]=0),m===!0&&(i.fromBufferAttribute(W,U),C[Y+k+4]=i.x,C[Y+k+5]=i.y,C[Y+k+6]=i.z,C[Y+k+7]=0),E===!0&&(i.fromBufferAttribute(z,U),C[Y+k+8]=i.x,C[Y+k+9]=i.y,C[Y+k+10]=i.z,C[Y+k+11]=z.itemSize===4?i.w:1)}}f={count:u,texture:S,size:new HA(v,D)},e.set(r,f),r.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let h=0;for(let E=0;E<c.length;E++)h+=c[E];let m=r.morphTargetsRelative?1:1-h;a.getUniforms().setValue(n,"morphTargetBaseInfluence",m),a.getUniforms().setValue(n,"morphTargetInfluences",c)}a.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),a.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function tu(n,A,t,e){let i=new WeakMap;function s(a){let c=e.render.frame,l=a.geometry,u=A.get(a,l);if(i.get(u)!==c&&(A.update(u),i.set(u,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",r)===!1&&a.addEventListener("dispose",r),i.get(a)!==c&&(t.update(a.instanceMatrix,n.ARRAY_BUFFER),a.instanceColor!==null&&t.update(a.instanceColor,n.ARRAY_BUFFER),i.set(a,c))),a.isSkinnedMesh){let f=a.skeleton;i.get(f)!==c&&(f.update(),i.set(f,c))}return u}function o(){i=new WeakMap}function r(a){let c=a.target;c.removeEventListener("dispose",r),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Si=class extends St{constructor(A,t,e,i,s,o,r,a,c,l=nn){if(l!==nn&&l!==dn)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");e===void 0&&l===nn&&(e=Re),e===void 0&&l===dn&&(e=ln),super(null,i,s,o,r,a,l,e,c),this.isDepthTexture=!0,this.image={width:A,height:t},this.magFilter=r!==void 0?r:Lt,this.minFilter=a!==void 0?a:Lt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(A){return super.copy(A),this.compareFunction=A.compareFunction,this}toJSON(A){let t=super.toJSON(A);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Sa=new St,No=new Si(1,1),ba=new Ei,Ia=new or,Ta=new Bi,Oo=[],ko=[],zo=new Float32Array(16),Ho=new Float32Array(9),Go=new Float32Array(4);function gn(n,A,t){let e=n[0];if(e<=0||e>0)return n;let i=A*t,s=Oo[i];if(s===void 0&&(s=new Float32Array(i),Oo[i]=s),A!==0){e.toArray(s,0);for(let o=1,r=0;o!==A;++o)r+=t,n[o].toArray(s,r)}return s}function at(n,A){if(n.length!==A.length)return!1;for(let t=0,e=n.length;t<e;t++)if(n[t]!==A[t])return!1;return!0}function ct(n,A){for(let t=0,e=A.length;t<e;t++)n[t]=A[t]}function Ni(n,A){let t=ko[A];t===void 0&&(t=new Int32Array(A),ko[A]=t);for(let e=0;e!==A;++e)t[e]=n.allocateTextureUnit();return t}function eu(n,A){let t=this.cache;t[0]!==A&&(n.uniform1f(this.addr,A),t[0]=A)}function nu(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2f(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(at(t,A))return;n.uniform2fv(this.addr,A),ct(t,A)}}function iu(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3f(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else if(A.r!==void 0)(t[0]!==A.r||t[1]!==A.g||t[2]!==A.b)&&(n.uniform3f(this.addr,A.r,A.g,A.b),t[0]=A.r,t[1]=A.g,t[2]=A.b);else{if(at(t,A))return;n.uniform3fv(this.addr,A),ct(t,A)}}function su(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4f(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(at(t,A))return;n.uniform4fv(this.addr,A),ct(t,A)}}function ru(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(at(t,A))return;n.uniformMatrix2fv(this.addr,!1,A),ct(t,A)}else{if(at(t,e))return;Go.set(e),n.uniformMatrix2fv(this.addr,!1,Go),ct(t,e)}}function ou(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(at(t,A))return;n.uniformMatrix3fv(this.addr,!1,A),ct(t,A)}else{if(at(t,e))return;Ho.set(e),n.uniformMatrix3fv(this.addr,!1,Ho),ct(t,e)}}function au(n,A){let t=this.cache,e=A.elements;if(e===void 0){if(at(t,A))return;n.uniformMatrix4fv(this.addr,!1,A),ct(t,A)}else{if(at(t,e))return;zo.set(e),n.uniformMatrix4fv(this.addr,!1,zo),ct(t,e)}}function cu(n,A){let t=this.cache;t[0]!==A&&(n.uniform1i(this.addr,A),t[0]=A)}function lu(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2i(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(at(t,A))return;n.uniform2iv(this.addr,A),ct(t,A)}}function du(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3i(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if(at(t,A))return;n.uniform3iv(this.addr,A),ct(t,A)}}function hu(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4i(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(at(t,A))return;n.uniform4iv(this.addr,A),ct(t,A)}}function uu(n,A){let t=this.cache;t[0]!==A&&(n.uniform1ui(this.addr,A),t[0]=A)}function fu(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y)&&(n.uniform2ui(this.addr,A.x,A.y),t[0]=A.x,t[1]=A.y);else{if(at(t,A))return;n.uniform2uiv(this.addr,A),ct(t,A)}}function pu(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z)&&(n.uniform3ui(this.addr,A.x,A.y,A.z),t[0]=A.x,t[1]=A.y,t[2]=A.z);else{if(at(t,A))return;n.uniform3uiv(this.addr,A),ct(t,A)}}function mu(n,A){let t=this.cache;if(A.x!==void 0)(t[0]!==A.x||t[1]!==A.y||t[2]!==A.z||t[3]!==A.w)&&(n.uniform4ui(this.addr,A.x,A.y,A.z,A.w),t[0]=A.x,t[1]=A.y,t[2]=A.z,t[3]=A.w);else{if(at(t,A))return;n.uniform4uiv(this.addr,A),ct(t,A)}}function gu(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i);let s;this.type===n.SAMPLER_2D_SHADOW?(No.compareFunction=va,s=No):s=Sa,t.setTexture2D(A||s,i)}function Eu(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i),t.setTexture3D(A||Ia,i)}function xu(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i),t.setTextureCube(A||Ta,i)}function _u(n,A,t){let e=this.cache,i=t.allocateTextureUnit();e[0]!==i&&(n.uniform1i(this.addr,i),e[0]=i),t.setTexture2DArray(A||ba,i)}function Mu(n){switch(n){case 5126:return eu;case 35664:return nu;case 35665:return iu;case 35666:return su;case 35674:return ru;case 35675:return ou;case 35676:return au;case 5124:case 35670:return cu;case 35667:case 35671:return lu;case 35668:case 35672:return du;case 35669:case 35673:return hu;case 5125:return uu;case 36294:return fu;case 36295:return pu;case 36296:return mu;case 35678:case 36198:case 36298:case 36306:case 35682:return gu;case 35679:case 36299:case 36307:return Eu;case 35680:case 36300:case 36308:case 36293:return xu;case 36289:case 36303:case 36311:case 36292:return _u}}function vu(n,A){n.uniform1fv(this.addr,A)}function yu(n,A){let t=gn(A,this.size,2);n.uniform2fv(this.addr,t)}function Bu(n,A){let t=gn(A,this.size,3);n.uniform3fv(this.addr,t)}function wu(n,A){let t=gn(A,this.size,4);n.uniform4fv(this.addr,t)}function Cu(n,A){let t=gn(A,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Su(n,A){let t=gn(A,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function bu(n,A){let t=gn(A,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Iu(n,A){n.uniform1iv(this.addr,A)}function Tu(n,A){n.uniform2iv(this.addr,A)}function Zu(n,A){n.uniform3iv(this.addr,A)}function Qu(n,A){n.uniform4iv(this.addr,A)}function Du(n,A){n.uniform1uiv(this.addr,A)}function Ru(n,A){n.uniform2uiv(this.addr,A)}function Uu(n,A){n.uniform3uiv(this.addr,A)}function Pu(n,A){n.uniform4uiv(this.addr,A)}function Fu(n,A,t){let e=this.cache,i=A.length,s=Ni(t,i);at(e,s)||(n.uniform1iv(this.addr,s),ct(e,s));for(let o=0;o!==i;++o)t.setTexture2D(A[o]||Sa,s[o])}function Lu(n,A,t){let e=this.cache,i=A.length,s=Ni(t,i);at(e,s)||(n.uniform1iv(this.addr,s),ct(e,s));for(let o=0;o!==i;++o)t.setTexture3D(A[o]||Ia,s[o])}function Nu(n,A,t){let e=this.cache,i=A.length,s=Ni(t,i);at(e,s)||(n.uniform1iv(this.addr,s),ct(e,s));for(let o=0;o!==i;++o)t.setTextureCube(A[o]||Ta,s[o])}function Ou(n,A,t){let e=this.cache,i=A.length,s=Ni(t,i);at(e,s)||(n.uniform1iv(this.addr,s),ct(e,s));for(let o=0;o!==i;++o)t.setTexture2DArray(A[o]||ba,s[o])}function ku(n){switch(n){case 5126:return vu;case 35664:return yu;case 35665:return Bu;case 35666:return wu;case 35674:return Cu;case 35675:return Su;case 35676:return bu;case 5124:case 35670:return Iu;case 35667:case 35671:return Tu;case 35668:case 35672:return Zu;case 35669:case 35673:return Qu;case 5125:return Du;case 36294:return Ru;case 36295:return Uu;case 36296:return Pu;case 35678:case 36198:case 36298:case 36306:case 35682:return Fu;case 35679:case 36299:case 36307:return Lu;case 35680:case 36300:case 36308:case 36293:return Nu;case 36289:case 36303:case 36311:case 36292:return Ou}}var lr=class{constructor(A,t,e){this.id=A,this.addr=e,this.cache=[],this.type=t.type,this.setValue=Mu(t.type)}},dr=class{constructor(A,t,e){this.id=A,this.addr=e,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ku(t.type)}},hr=class{constructor(A){this.id=A,this.seq=[],this.map={}}setValue(A,t,e){let i=this.seq;for(let s=0,o=i.length;s!==o;++s){let r=i[s];r.setValue(A,t[r.id],e)}}},fs=/(\w+)(\])?(\[|\.)?/g;function Vo(n,A){n.seq.push(A),n.map[A.id]=A}function zu(n,A,t){let e=n.name,i=e.length;for(fs.lastIndex=0;;){let s=fs.exec(e),o=fs.lastIndex,r=s[1],a=s[2]==="]",c=s[3];if(a&&(r=r|0),c===void 0||c==="["&&o+2===i){Vo(t,c===void 0?new lr(r,n,A):new dr(r,n,A));break}else{let u=t.map[r];u===void 0&&(u=new hr(r),Vo(t,u)),t=u}}}var rn=class{constructor(A,t){this.seq=[],this.map={};let e=A.getProgramParameter(t,A.ACTIVE_UNIFORMS);for(let i=0;i<e;++i){let s=A.getActiveUniform(t,i),o=A.getUniformLocation(t,s.name);zu(s,o,this)}}setValue(A,t,e,i){let s=this.map[t];s!==void 0&&s.setValue(A,e,i)}setOptional(A,t,e){let i=t[e];i!==void 0&&this.setValue(A,e,i)}static upload(A,t,e,i){for(let s=0,o=t.length;s!==o;++s){let r=t[s],a=e[r.id];a.needsUpdate!==!1&&r.setValue(A,a.value,i)}}static seqWithValue(A,t){let e=[];for(let i=0,s=A.length;i!==s;++i){let o=A[i];o.id in t&&e.push(o)}return e}};function Wo(n,A,t){let e=n.createShader(A);return n.shaderSource(e,t),n.compileShader(e),e}var Hu=37297,Gu=0;function Vu(n,A){let t=n.split(`
`),e=[],i=Math.max(A-6,0),s=Math.min(A+6,t.length);for(let o=i;o<s;o++){let r=o+1;e.push(`${r===A?">":" "} ${r}: ${t[o]}`)}return e.join(`
`)}var Yo=new ZA;function Wu(n){kA._getMatrix(Yo,kA.workingColorSpace,n);let A=`mat3( ${Yo.elements.map(t=>t.toFixed(4))} )`;switch(kA.getTransfer(n)){case Li:return[A,"LinearTransferOETF"];case YA:return[A,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[A,"LinearTransferOETF"]}}function Xo(n,A,t){let e=n.getShaderParameter(A,n.COMPILE_STATUS),i=n.getShaderInfoLog(A).trim();if(e&&i==="")return"";let s=/ERROR: 0:(\d+)/.exec(i);if(s){let o=parseInt(s[1]);return t.toUpperCase()+`

`+i+`

`+Vu(n.getShaderSource(A),o)}else return i}function Yu(n,A){let t=Wu(A);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Xu(n,A){let t;switch(A){case ic:t="Linear";break;case sc:t="Reinhard";break;case rc:t="Cineon";break;case oc:t="ACESFilmic";break;case cc:t="AgX";break;case lc:t="Neutral";break;case ac:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",A),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var oi=new P;function Ju(){kA.getLuminanceCoefficients(oi);let n=oi.x.toFixed(4),A=oi.y.toFixed(4),t=oi.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${A}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qu(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wn).join(`
`)}function Ku(n){let A=[];for(let t in n){let e=n[t];e!==!1&&A.push("#define "+t+" "+e)}return A.join(`
`)}function ju(n,A){let t={},e=n.getProgramParameter(A,n.ACTIVE_ATTRIBUTES);for(let i=0;i<e;i++){let s=n.getActiveAttrib(A,i),o=s.name,r=1;s.type===n.FLOAT_MAT2&&(r=2),s.type===n.FLOAT_MAT3&&(r=3),s.type===n.FLOAT_MAT4&&(r=4),t[o]={type:s.type,location:n.getAttribLocation(A,o),locationSize:r}}return t}function wn(n){return n!==""}function Jo(n,A){let t=A.numSpotLightShadows+A.numSpotLightMaps-A.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,A.numDirLights).replace(/NUM_SPOT_LIGHTS/g,A.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,A.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,A.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,A.numPointLights).replace(/NUM_HEMI_LIGHTS/g,A.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,A.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,A.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,A.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,A.numPointLightShadows)}function qo(n,A){return n.replace(/NUM_CLIPPING_PLANES/g,A.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,A.numClippingPlanes-A.numClipIntersection)}var $u=/^[ \t]*#include +<([\w\d./]+)>/gm;function ur(n){return n.replace($u,tf)}var Af=new Map;function tf(n,A){let t=RA[A];if(t===void 0){let e=Af.get(A);if(e!==void 0)t=RA[e],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',A,e);else throw new Error("Can not resolve #include <"+A+">")}return ur(t)}var ef=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ko(n){return n.replace(ef,nf)}function nf(n,A,t,e){let i="";for(let s=parseInt(A);s<parseInt(t);s++)i+=e.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return i}function jo(n){let A=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?A+=`
#define HIGH_PRECISION`:n.precision==="mediump"?A+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(A+=`
#define LOW_PRECISION`),A}function sf(n){let A="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===aa?A="SHADOWMAP_TYPE_PCF":n.shadowMapType===Fa?A="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ae&&(A="SHADOWMAP_TYPE_VSM"),A}function rf(n){let A="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case an:case cn:A="ENVMAP_TYPE_CUBE";break;case Fi:A="ENVMAP_TYPE_CUBE_UV";break}return A}function of(n){let A="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===cn&&(A="ENVMAP_MODE_REFRACTION"),A}function af(n){let A="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case ca:A="ENVMAP_BLENDING_MULTIPLY";break;case ec:A="ENVMAP_BLENDING_MIX";break;case nc:A="ENVMAP_BLENDING_ADD";break}return A}function cf(n){let A=n.envMapCubeUVHeight;if(A===null)return null;let t=Math.log2(A)-2,e=1/A;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:e,maxMip:t}}function lf(n,A,t,e){let i=n.getContext(),s=t.defines,o=t.vertexShader,r=t.fragmentShader,a=sf(t),c=rf(t),l=of(t),u=af(t),f=cf(t),h=qu(t),m=Ku(s),E=i.createProgram(),p,d,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(wn).join(`
`),p.length>0&&(p+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(wn).join(`
`),d.length>0&&(d+=`
`)):(p=[jo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wn).join(`
`),d=[jo(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+l:"",t.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+a:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ee?"#define TONE_MAPPING":"",t.toneMapping!==Ee?RA.tonemapping_pars_fragment:"",t.toneMapping!==Ee?Xu("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",RA.colorspace_pars_fragment,Yu("linearToOutputTexel",t.outputColorSpace),Ju(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wn).join(`
`)),o=ur(o),o=Jo(o,t),o=qo(o,t),r=ur(r),r=Jo(r,t),r=qo(r,t),o=Ko(o),r=Ko(r),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,p=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,d=["#define varying in",t.glslVersion===lo?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===lo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let B=w+p+o,v=w+d+r,D=Wo(i,i.VERTEX_SHADER,B),C=Wo(i,i.FRAGMENT_SHADER,v);i.attachShader(E,D),i.attachShader(E,C),t.index0AttributeName!==void 0?i.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(E,0,"position"),i.linkProgram(E);function S(b){if(n.debug.checkShaderErrors){let W=i.getProgramInfoLog(E).trim(),z=i.getShaderInfoLog(D).trim(),Y=i.getShaderInfoLog(C).trim(),U=!0,k=!0;if(i.getProgramParameter(E,i.LINK_STATUS)===!1)if(U=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(i,E,D,C);else{let V=Xo(i,D,"vertex"),L=Xo(i,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(E,i.VALIDATE_STATUS)+`

Material Name: `+b.name+`
Material Type: `+b.type+`

Program Info Log: `+W+`
`+V+`
`+L)}else W!==""?console.warn("THREE.WebGLProgram: Program Info Log:",W):(z===""||Y==="")&&(k=!1);k&&(b.diagnostics={runnable:U,programLog:W,vertexShader:{log:z,prefix:p},fragmentShader:{log:Y,prefix:d}})}i.deleteShader(D),i.deleteShader(C),R=new rn(i,E),M=ju(i,E)}let R;this.getUniforms=function(){return R===void 0&&S(this),R};let M;this.getAttributes=function(){return M===void 0&&S(this),M};let _=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(E,Hu)),_},this.destroy=function(){e.releaseStatesOfProgram(this),i.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Gu++,this.cacheKey=A,this.usedTimes=1,this.program=E,this.vertexShader=D,this.fragmentShader=C,this}var df=0,fr=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(A){let t=A.vertexShader,e=A.fragmentShader,i=this._getShaderStage(t),s=this._getShaderStage(e),o=this._getShaderCacheForMaterial(A);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(A){let t=this.materialCache.get(A);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(A),this}getVertexShaderID(A){return this._getShaderStage(A.vertexShader).id}getFragmentShaderID(A){return this._getShaderStage(A.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(A){let t=this.materialCache,e=t.get(A);return e===void 0&&(e=new Set,t.set(A,e)),e}_getShaderStage(A){let t=this.shaderCache,e=t.get(A);return e===void 0&&(e=new pr(A),t.set(A,e)),e}},pr=class{constructor(A){this.id=df++,this.code=A,this.usedTimes=0}};function hf(n,A,t,e,i,s,o){let r=new Dn,a=new fr,c=new Set,l=[],u=i.logarithmicDepthBuffer,f=i.vertexTextures,h=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(M){return c.add(M),M===0?"uv":`uv${M}`}function p(M,_,b,W,z){let Y=W.fog,U=z.geometry,k=M.isMeshStandardMaterial?W.environment:null,V=(M.isMeshStandardMaterial?t:A).get(M.envMap||k),L=V&&V.mapping===Fi?V.image.height:null,$=m[M.type];M.precision!==null&&(h=i.getMaxPrecision(M.precision),h!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",h,"instead."));let eA=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,dA=eA!==void 0?eA.length:0,BA=0;U.morphAttributes.position!==void 0&&(BA=1),U.morphAttributes.normal!==void 0&&(BA=2),U.morphAttributes.color!==void 0&&(BA=3);let bA,H,j,nA;if($){let WA=kt[$];bA=WA.vertexShader,H=WA.fragmentShader}else bA=M.vertexShader,H=M.fragmentShader,a.update(M),j=a.getVertexShaderID(M),nA=a.getFragmentShaderID(M);let iA=n.getRenderTarget(),_A=n.state.buffers.depth.getReversed(),wA=z.isInstancedMesh===!0,QA=z.isBatchedMesh===!0,XA=!!M.map,PA=!!M.matcap,tt=!!V,T=!!M.aoMap,rt=!!M.lightMap,FA=!!M.bumpMap,LA=!!M.normalMap,vA=!!M.displacementMap,KA=!!M.emissiveMap,MA=!!M.metalnessMap,y=!!M.roughnessMap,g=M.anisotropy>0,F=M.clearcoat>0,J=M.dispersion>0,K=M.iridescence>0,X=M.sheen>0,EA=M.transmission>0,oA=g&&!!M.anisotropyMap,hA=F&&!!M.clearcoatMap,OA=F&&!!M.clearcoatNormalMap,AA=F&&!!M.clearcoatRoughnessMap,uA=K&&!!M.iridescenceMap,yA=K&&!!M.iridescenceThicknessMap,CA=X&&!!M.sheenColorMap,fA=X&&!!M.sheenRoughnessMap,NA=!!M.specularMap,DA=!!M.specularColorMap,JA=!!M.specularIntensityMap,I=EA&&!!M.transmissionMap,rA=EA&&!!M.thicknessMap,G=!!M.gradientMap,q=!!M.alphaMap,lA=M.alphaTest>0,aA=!!M.alphaHash,IA=!!M.extensions,nt=Ee;M.toneMapped&&(iA===null||iA.isXRRenderTarget===!0)&&(nt=n.toneMapping);let ut={shaderID:$,shaderType:M.type,shaderName:M.name,vertexShader:bA,fragmentShader:H,defines:M.defines,customVertexShaderID:j,customFragmentShaderID:nA,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:h,batching:QA,batchingColor:QA&&z._colorsTexture!==null,instancing:wA,instancingColor:wA&&z.instanceColor!==null,instancingMorph:wA&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:iA===null?n.outputColorSpace:iA.isXRRenderTarget===!0?iA.texture.colorSpace:pn,alphaToCoverage:!!M.alphaToCoverage,map:XA,matcap:PA,envMap:tt,envMapMode:tt&&V.mapping,envMapCubeUVHeight:L,aoMap:T,lightMap:rt,bumpMap:FA,normalMap:LA,displacementMap:f&&vA,emissiveMap:KA,normalMapObjectSpace:LA&&M.normalMapType===fc,normalMapTangentSpace:LA&&M.normalMapType===Ma,metalnessMap:MA,roughnessMap:y,anisotropy:g,anisotropyMap:oA,clearcoat:F,clearcoatMap:hA,clearcoatNormalMap:OA,clearcoatRoughnessMap:AA,dispersion:J,iridescence:K,iridescenceMap:uA,iridescenceThicknessMap:yA,sheen:X,sheenColorMap:CA,sheenRoughnessMap:fA,specularMap:NA,specularColorMap:DA,specularIntensityMap:JA,transmission:EA,transmissionMap:I,thicknessMap:rA,gradientMap:G,opaque:M.transparent===!1&&M.blending===en&&M.alphaToCoverage===!1,alphaMap:q,alphaTest:lA,alphaHash:aA,combine:M.combine,mapUv:XA&&E(M.map.channel),aoMapUv:T&&E(M.aoMap.channel),lightMapUv:rt&&E(M.lightMap.channel),bumpMapUv:FA&&E(M.bumpMap.channel),normalMapUv:LA&&E(M.normalMap.channel),displacementMapUv:vA&&E(M.displacementMap.channel),emissiveMapUv:KA&&E(M.emissiveMap.channel),metalnessMapUv:MA&&E(M.metalnessMap.channel),roughnessMapUv:y&&E(M.roughnessMap.channel),anisotropyMapUv:oA&&E(M.anisotropyMap.channel),clearcoatMapUv:hA&&E(M.clearcoatMap.channel),clearcoatNormalMapUv:OA&&E(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:AA&&E(M.clearcoatRoughnessMap.channel),iridescenceMapUv:uA&&E(M.iridescenceMap.channel),iridescenceThicknessMapUv:yA&&E(M.iridescenceThicknessMap.channel),sheenColorMapUv:CA&&E(M.sheenColorMap.channel),sheenRoughnessMapUv:fA&&E(M.sheenRoughnessMap.channel),specularMapUv:NA&&E(M.specularMap.channel),specularColorMapUv:DA&&E(M.specularColorMap.channel),specularIntensityMapUv:JA&&E(M.specularIntensityMap.channel),transmissionMapUv:I&&E(M.transmissionMap.channel),thicknessMapUv:rA&&E(M.thicknessMap.channel),alphaMapUv:q&&E(M.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(LA||g),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!U.attributes.uv&&(XA||q),fog:!!Y,useFog:M.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:_A,skinning:z.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:dA,morphTextureStride:BA,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&b.length>0,shadowMapType:n.shadowMap.type,toneMapping:nt,decodeVideoTexture:XA&&M.map.isVideoTexture===!0&&kA.getTransfer(M.map.colorSpace)===YA,decodeVideoTextureEmissive:KA&&M.emissiveMap.isVideoTexture===!0&&kA.getTransfer(M.emissiveMap.colorSpace)===YA,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Pt,flipSided:M.side===ht,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:IA&&M.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(IA&&M.extensions.multiDraw===!0||QA)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function d(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let b in M.defines)_.push(b),_.push(M.defines[b]);return M.isRawShaderMaterial===!1&&(w(_,M),B(_,M),_.push(n.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function w(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function B(M,_){r.disableAll(),_.supportsVertexTextures&&r.enable(0),_.instancing&&r.enable(1),_.instancingColor&&r.enable(2),_.instancingMorph&&r.enable(3),_.matcap&&r.enable(4),_.envMap&&r.enable(5),_.normalMapObjectSpace&&r.enable(6),_.normalMapTangentSpace&&r.enable(7),_.clearcoat&&r.enable(8),_.iridescence&&r.enable(9),_.alphaTest&&r.enable(10),_.vertexColors&&r.enable(11),_.vertexAlphas&&r.enable(12),_.vertexUv1s&&r.enable(13),_.vertexUv2s&&r.enable(14),_.vertexUv3s&&r.enable(15),_.vertexTangents&&r.enable(16),_.anisotropy&&r.enable(17),_.alphaHash&&r.enable(18),_.batching&&r.enable(19),_.dispersion&&r.enable(20),_.batchingColor&&r.enable(21),M.push(r.mask),r.disableAll(),_.fog&&r.enable(0),_.useFog&&r.enable(1),_.flatShading&&r.enable(2),_.logarithmicDepthBuffer&&r.enable(3),_.reverseDepthBuffer&&r.enable(4),_.skinning&&r.enable(5),_.morphTargets&&r.enable(6),_.morphNormals&&r.enable(7),_.morphColors&&r.enable(8),_.premultipliedAlpha&&r.enable(9),_.shadowMapEnabled&&r.enable(10),_.doubleSided&&r.enable(11),_.flipSided&&r.enable(12),_.useDepthPacking&&r.enable(13),_.dithering&&r.enable(14),_.transmission&&r.enable(15),_.sheen&&r.enable(16),_.opaque&&r.enable(17),_.pointsUvs&&r.enable(18),_.decodeVideoTexture&&r.enable(19),_.decodeVideoTextureEmissive&&r.enable(20),_.alphaToCoverage&&r.enable(21),M.push(r.mask)}function v(M){let _=m[M.type],b;if(_){let W=kt[_];b=tl.clone(W.uniforms)}else b=M.uniforms;return b}function D(M,_){let b;for(let W=0,z=l.length;W<z;W++){let Y=l[W];if(Y.cacheKey===_){b=Y,++b.usedTimes;break}}return b===void 0&&(b=new lf(n,_,M,s),l.push(b)),b}function C(M){if(--M.usedTimes===0){let _=l.indexOf(M);l[_]=l[l.length-1],l.pop(),M.destroy()}}function S(M){a.remove(M)}function R(){a.dispose()}return{getParameters:p,getProgramCacheKey:d,getUniforms:v,acquireProgram:D,releaseProgram:C,releaseShaderCache:S,programs:l,dispose:R}}function uf(){let n=new WeakMap;function A(o){return n.has(o)}function t(o){let r=n.get(o);return r===void 0&&(r={},n.set(o,r)),r}function e(o){n.delete(o)}function i(o,r,a){n.get(o)[r]=a}function s(){n=new WeakMap}return{has:A,get:t,remove:e,update:i,dispose:s}}function ff(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.material.id!==A.material.id?n.material.id-A.material.id:n.z!==A.z?n.z-A.z:n.id-A.id}function $o(n,A){return n.groupOrder!==A.groupOrder?n.groupOrder-A.groupOrder:n.renderOrder!==A.renderOrder?n.renderOrder-A.renderOrder:n.z!==A.z?A.z-n.z:n.id-A.id}function Aa(){let n=[],A=0,t=[],e=[],i=[];function s(){A=0,t.length=0,e.length=0,i.length=0}function o(u,f,h,m,E,p){let d=n[A];return d===void 0?(d={id:u.id,object:u,geometry:f,material:h,groupOrder:m,renderOrder:u.renderOrder,z:E,group:p},n[A]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=h,d.groupOrder=m,d.renderOrder=u.renderOrder,d.z=E,d.group=p),A++,d}function r(u,f,h,m,E,p){let d=o(u,f,h,m,E,p);h.transmission>0?e.push(d):h.transparent===!0?i.push(d):t.push(d)}function a(u,f,h,m,E,p){let d=o(u,f,h,m,E,p);h.transmission>0?e.unshift(d):h.transparent===!0?i.unshift(d):t.unshift(d)}function c(u,f){t.length>1&&t.sort(u||ff),e.length>1&&e.sort(f||$o),i.length>1&&i.sort(f||$o)}function l(){for(let u=A,f=n.length;u<f;u++){let h=n[u];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:t,transmissive:e,transparent:i,init:s,push:r,unshift:a,finish:l,sort:c}}function pf(){let n=new WeakMap;function A(e,i){let s=n.get(e),o;return s===void 0?(o=new Aa,n.set(e,[o])):i>=s.length?(o=new Aa,s.push(o)):o=s[i],o}function t(){n=new WeakMap}return{get:A,dispose:t}}function mf(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let t;switch(A.type){case"DirectionalLight":t={direction:new P,color:new UA};break;case"SpotLight":t={position:new P,direction:new P,color:new UA,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new UA,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new UA,groundColor:new UA};break;case"RectAreaLight":t={color:new UA,position:new P,halfWidth:new P,halfHeight:new P};break}return n[A.id]=t,t}}}function gf(){let n={};return{get:function(A){if(n[A.id]!==void 0)return n[A.id];let t;switch(A.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new HA};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new HA};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new HA,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[A.id]=t,t}}}var Ef=0;function xf(n,A){return(A.castShadow?2:0)-(n.castShadow?2:0)+(A.map?1:0)-(n.map?1:0)}function _f(n){let A=new mf,t=gf(),e={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)e.probe.push(new P);let i=new P,s=new et,o=new et;function r(c){let l=0,u=0,f=0;for(let M=0;M<9;M++)e.probe[M].set(0,0,0);let h=0,m=0,E=0,p=0,d=0,w=0,B=0,v=0,D=0,C=0,S=0;c.sort(xf);for(let M=0,_=c.length;M<_;M++){let b=c[M],W=b.color,z=b.intensity,Y=b.distance,U=b.shadow&&b.shadow.map?b.shadow.map.texture:null;if(b.isAmbientLight)l+=W.r*z,u+=W.g*z,f+=W.b*z;else if(b.isLightProbe){for(let k=0;k<9;k++)e.probe[k].addScaledVector(b.sh.coefficients[k],z);S++}else if(b.isDirectionalLight){let k=A.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),b.castShadow){let V=b.shadow,L=t.get(b);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,e.directionalShadow[h]=L,e.directionalShadowMap[h]=U,e.directionalShadowMatrix[h]=b.shadow.matrix,w++}e.directional[h]=k,h++}else if(b.isSpotLight){let k=A.get(b);k.position.setFromMatrixPosition(b.matrixWorld),k.color.copy(W).multiplyScalar(z),k.distance=Y,k.coneCos=Math.cos(b.angle),k.penumbraCos=Math.cos(b.angle*(1-b.penumbra)),k.decay=b.decay,e.spot[E]=k;let V=b.shadow;if(b.map&&(e.spotLightMap[D]=b.map,D++,V.updateMatrices(b),b.castShadow&&C++),e.spotLightMatrix[E]=V.matrix,b.castShadow){let L=t.get(b);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,e.spotShadow[E]=L,e.spotShadowMap[E]=U,v++}E++}else if(b.isRectAreaLight){let k=A.get(b);k.color.copy(W).multiplyScalar(z),k.halfWidth.set(b.width*.5,0,0),k.halfHeight.set(0,b.height*.5,0),e.rectArea[p]=k,p++}else if(b.isPointLight){let k=A.get(b);if(k.color.copy(b.color).multiplyScalar(b.intensity),k.distance=b.distance,k.decay=b.decay,b.castShadow){let V=b.shadow,L=t.get(b);L.shadowIntensity=V.intensity,L.shadowBias=V.bias,L.shadowNormalBias=V.normalBias,L.shadowRadius=V.radius,L.shadowMapSize=V.mapSize,L.shadowCameraNear=V.camera.near,L.shadowCameraFar=V.camera.far,e.pointShadow[m]=L,e.pointShadowMap[m]=U,e.pointShadowMatrix[m]=b.shadow.matrix,B++}e.point[m]=k,m++}else if(b.isHemisphereLight){let k=A.get(b);k.skyColor.copy(b.color).multiplyScalar(z),k.groundColor.copy(b.groundColor).multiplyScalar(z),e.hemi[d]=k,d++}}p>0&&(n.has("OES_texture_float_linear")===!0?(e.rectAreaLTC1=sA.LTC_FLOAT_1,e.rectAreaLTC2=sA.LTC_FLOAT_2):(e.rectAreaLTC1=sA.LTC_HALF_1,e.rectAreaLTC2=sA.LTC_HALF_2)),e.ambient[0]=l,e.ambient[1]=u,e.ambient[2]=f;let R=e.hash;(R.directionalLength!==h||R.pointLength!==m||R.spotLength!==E||R.rectAreaLength!==p||R.hemiLength!==d||R.numDirectionalShadows!==w||R.numPointShadows!==B||R.numSpotShadows!==v||R.numSpotMaps!==D||R.numLightProbes!==S)&&(e.directional.length=h,e.spot.length=E,e.rectArea.length=p,e.point.length=m,e.hemi.length=d,e.directionalShadow.length=w,e.directionalShadowMap.length=w,e.pointShadow.length=B,e.pointShadowMap.length=B,e.spotShadow.length=v,e.spotShadowMap.length=v,e.directionalShadowMatrix.length=w,e.pointShadowMatrix.length=B,e.spotLightMatrix.length=v+D-C,e.spotLightMap.length=D,e.numSpotLightShadowsWithMaps=C,e.numLightProbes=S,R.directionalLength=h,R.pointLength=m,R.spotLength=E,R.rectAreaLength=p,R.hemiLength=d,R.numDirectionalShadows=w,R.numPointShadows=B,R.numSpotShadows=v,R.numSpotMaps=D,R.numLightProbes=S,e.version=Ef++)}function a(c,l){let u=0,f=0,h=0,m=0,E=0,p=l.matrixWorldInverse;for(let d=0,w=c.length;d<w;d++){let B=c[d];if(B.isDirectionalLight){let v=e.directional[u];v.direction.setFromMatrixPosition(B.matrixWorld),i.setFromMatrixPosition(B.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),u++}else if(B.isSpotLight){let v=e.spot[h];v.position.setFromMatrixPosition(B.matrixWorld),v.position.applyMatrix4(p),v.direction.setFromMatrixPosition(B.matrixWorld),i.setFromMatrixPosition(B.target.matrixWorld),v.direction.sub(i),v.direction.transformDirection(p),h++}else if(B.isRectAreaLight){let v=e.rectArea[m];v.position.setFromMatrixPosition(B.matrixWorld),v.position.applyMatrix4(p),o.identity(),s.copy(B.matrixWorld),s.premultiply(p),o.extractRotation(s),v.halfWidth.set(B.width*.5,0,0),v.halfHeight.set(0,B.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(B.isPointLight){let v=e.point[f];v.position.setFromMatrixPosition(B.matrixWorld),v.position.applyMatrix4(p),f++}else if(B.isHemisphereLight){let v=e.hemi[E];v.direction.setFromMatrixPosition(B.matrixWorld),v.direction.transformDirection(p),E++}}}return{setup:r,setupView:a,state:e}}function ta(n){let A=new _f(n),t=[],e=[];function i(l){c.camera=l,t.length=0,e.length=0}function s(l){t.push(l)}function o(l){e.push(l)}function r(){A.setup(t)}function a(l){A.setupView(t,l)}let c={lightsArray:t,shadowsArray:e,camera:null,lights:A,transmissionRenderTarget:{}};return{init:i,state:c,setupLights:r,setupLightsView:a,pushLight:s,pushShadow:o}}function Mf(n){let A=new WeakMap;function t(i,s=0){let o=A.get(i),r;return o===void 0?(r=new ta(n),A.set(i,[r])):s>=o.length?(r=new ta(n),o.push(r)):r=o[s],r}function e(){A=new WeakMap}return{get:t,dispose:e}}var mr=class extends Pe{static get type(){return"MeshDepthMaterial"}constructor(A){super(),this.isMeshDepthMaterial=!0,this.depthPacking=hc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(A)}copy(A){return super.copy(A),this.depthPacking=A.depthPacking,this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this}},gr=class extends Pe{static get type(){return"MeshDistanceMaterial"}constructor(A){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(A)}copy(A){return super.copy(A),this.map=A.map,this.alphaMap=A.alphaMap,this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this}},vf=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yf=`uniform sampler2D shadow_pass;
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
}`;function Bf(n,A,t){let e=new Un,i=new HA,s=new HA,o=new it,r=new mr({depthPacking:uc}),a=new gr,c={},l=t.maxTextureSize,u={[Ht]:ht,[ht]:Ht,[Pt]:Pt},f=new Vt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new HA},radius:{value:4}},vertexShader:vf,fragmentShader:yf}),h=f.clone();h.defines.HORIZONTAL_PASS=1;let m=new Tt;m.setAttribute("position",new ot(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let E=new Et(m,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=aa;let d=this.type;this.render=function(C,S,R){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||C.length===0)return;let M=n.getRenderTarget(),_=n.getActiveCubeFace(),b=n.getActiveMipmapLevel(),W=n.state;W.setBlending(ge),W.buffers.color.setClear(1,1,1,1),W.buffers.depth.setTest(!0),W.setScissorTest(!1);let z=d!==Ae&&this.type===Ae,Y=d===Ae&&this.type!==Ae;for(let U=0,k=C.length;U<k;U++){let V=C[U],L=V.shadow;if(L===void 0){console.warn("THREE.WebGLShadowMap:",V,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;i.copy(L.mapSize);let $=L.getFrameExtents();if(i.multiply($),s.copy(L.mapSize),(i.x>l||i.y>l)&&(i.x>l&&(s.x=Math.floor(l/$.x),i.x=s.x*$.x,L.mapSize.x=s.x),i.y>l&&(s.y=Math.floor(l/$.y),i.y=s.y*$.y,L.mapSize.y=s.y)),L.map===null||z===!0||Y===!0){let dA=this.type!==Ae?{minFilter:Lt,magFilter:Lt}:{};L.map!==null&&L.map.dispose(),L.map=new re(i.x,i.y,dA),L.map.texture.name=V.name+".shadowMap",L.camera.updateProjectionMatrix()}n.setRenderTarget(L.map),n.clear();let eA=L.getViewportCount();for(let dA=0;dA<eA;dA++){let BA=L.getViewport(dA);o.set(s.x*BA.x,s.y*BA.y,s.x*BA.z,s.y*BA.w),W.viewport(o),L.updateMatrices(V,dA),e=L.getFrustum(),v(S,R,L.camera,V,this.type)}L.isPointLightShadow!==!0&&this.type===Ae&&w(L,R),L.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(M,_,b)};function w(C,S){let R=A.update(E);f.defines.VSM_SAMPLES!==C.blurSamples&&(f.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,f.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new re(i.x,i.y)),f.uniforms.shadow_pass.value=C.map.texture,f.uniforms.resolution.value=C.mapSize,f.uniforms.radius.value=C.radius,n.setRenderTarget(C.mapPass),n.clear(),n.renderBufferDirect(S,null,R,f,E,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,n.setRenderTarget(C.map),n.clear(),n.renderBufferDirect(S,null,R,h,E,null)}function B(C,S,R,M){let _=null,b=R.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(b!==void 0)_=b;else if(_=R.isPointLight===!0?a:r,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0){let W=_.uuid,z=S.uuid,Y=c[W];Y===void 0&&(Y={},c[W]=Y);let U=Y[z];U===void 0&&(U=_.clone(),Y[z]=U,S.addEventListener("dispose",D)),_=U}if(_.visible=S.visible,_.wireframe=S.wireframe,M===Ae?_.side=S.shadowSide!==null?S.shadowSide:S.side:_.side=S.shadowSide!==null?S.shadowSide:u[S.side],_.alphaMap=S.alphaMap,_.alphaTest=S.alphaTest,_.map=S.map,_.clipShadows=S.clipShadows,_.clippingPlanes=S.clippingPlanes,_.clipIntersection=S.clipIntersection,_.displacementMap=S.displacementMap,_.displacementScale=S.displacementScale,_.displacementBias=S.displacementBias,_.wireframeLinewidth=S.wireframeLinewidth,_.linewidth=S.linewidth,R.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let W=n.properties.get(_);W.light=R}return _}function v(C,S,R,M,_){if(C.visible===!1)return;if(C.layers.test(S.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&_===Ae)&&(!C.frustumCulled||e.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,C.matrixWorld);let z=A.update(C),Y=C.material;if(Array.isArray(Y)){let U=z.groups;for(let k=0,V=U.length;k<V;k++){let L=U[k],$=Y[L.materialIndex];if($&&$.visible){let eA=B(C,$,M,_);C.onBeforeShadow(n,C,S,R,z,eA,L),n.renderBufferDirect(R,null,z,eA,C,L),C.onAfterShadow(n,C,S,R,z,eA,L)}}}else if(Y.visible){let U=B(C,Y,M,_);C.onBeforeShadow(n,C,S,R,z,U,null),n.renderBufferDirect(R,null,z,U,C,null),C.onAfterShadow(n,C,S,R,z,U,null)}}let W=C.children;for(let z=0,Y=W.length;z<Y;z++)v(W[z],S,R,M,_)}function D(C){C.target.removeEventListener("dispose",D);for(let R in c){let M=c[R],_=C.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var wf={[Ms]:vs,[ys]:Cs,[Bs]:Ss,[on]:ws,[vs]:Ms,[Cs]:ys,[Ss]:Bs,[ws]:on};function Cf(n,A){function t(){let I=!1,rA=new it,G=null,q=new it(0,0,0,0);return{setMask:function(lA){G!==lA&&!I&&(n.colorMask(lA,lA,lA,lA),G=lA)},setLocked:function(lA){I=lA},setClear:function(lA,aA,IA,nt,ut){ut===!0&&(lA*=nt,aA*=nt,IA*=nt),rA.set(lA,aA,IA,nt),q.equals(rA)===!1&&(n.clearColor(lA,aA,IA,nt),q.copy(rA))},reset:function(){I=!1,G=null,q.set(-1,0,0,0)}}}function e(){let I=!1,rA=!1,G=null,q=null,lA=null;return{setReversed:function(aA){if(rA!==aA){let IA=A.get("EXT_clip_control");rA?IA.clipControlEXT(IA.LOWER_LEFT_EXT,IA.ZERO_TO_ONE_EXT):IA.clipControlEXT(IA.LOWER_LEFT_EXT,IA.NEGATIVE_ONE_TO_ONE_EXT);let nt=lA;lA=null,this.setClear(nt)}rA=aA},getReversed:function(){return rA},setTest:function(aA){aA?iA(n.DEPTH_TEST):_A(n.DEPTH_TEST)},setMask:function(aA){G!==aA&&!I&&(n.depthMask(aA),G=aA)},setFunc:function(aA){if(rA&&(aA=wf[aA]),q!==aA){switch(aA){case Ms:n.depthFunc(n.NEVER);break;case vs:n.depthFunc(n.ALWAYS);break;case ys:n.depthFunc(n.LESS);break;case on:n.depthFunc(n.LEQUAL);break;case Bs:n.depthFunc(n.EQUAL);break;case ws:n.depthFunc(n.GEQUAL);break;case Cs:n.depthFunc(n.GREATER);break;case Ss:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}q=aA}},setLocked:function(aA){I=aA},setClear:function(aA){lA!==aA&&(rA&&(aA=1-aA),n.clearDepth(aA),lA=aA)},reset:function(){I=!1,G=null,q=null,lA=null,rA=!1}}}function i(){let I=!1,rA=null,G=null,q=null,lA=null,aA=null,IA=null,nt=null,ut=null;return{setTest:function(WA){I||(WA?iA(n.STENCIL_TEST):_A(n.STENCIL_TEST))},setMask:function(WA){rA!==WA&&!I&&(n.stencilMask(WA),rA=WA)},setFunc:function(WA,Zt,Yt){(G!==WA||q!==Zt||lA!==Yt)&&(n.stencilFunc(WA,Zt,Yt),G=WA,q=Zt,lA=Yt)},setOp:function(WA,Zt,Yt){(aA!==WA||IA!==Zt||nt!==Yt)&&(n.stencilOp(WA,Zt,Yt),aA=WA,IA=Zt,nt=Yt)},setLocked:function(WA){I=WA},setClear:function(WA){ut!==WA&&(n.clearStencil(WA),ut=WA)},reset:function(){I=!1,rA=null,G=null,q=null,lA=null,aA=null,IA=null,nt=null,ut=null}}}let s=new t,o=new e,r=new i,a=new WeakMap,c=new WeakMap,l={},u={},f=new WeakMap,h=[],m=null,E=!1,p=null,d=null,w=null,B=null,v=null,D=null,C=null,S=new UA(0,0,0),R=0,M=!1,_=null,b=null,W=null,z=null,Y=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,V=0,L=n.getParameter(n.VERSION);L.indexOf("WebGL")!==-1?(V=parseFloat(/^WebGL (\d)/.exec(L)[1]),k=V>=1):L.indexOf("OpenGL ES")!==-1&&(V=parseFloat(/^OpenGL ES (\d)/.exec(L)[1]),k=V>=2);let $=null,eA={},dA=n.getParameter(n.SCISSOR_BOX),BA=n.getParameter(n.VIEWPORT),bA=new it().fromArray(dA),H=new it().fromArray(BA);function j(I,rA,G,q){let lA=new Uint8Array(4),aA=n.createTexture();n.bindTexture(I,aA),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let IA=0;IA<G;IA++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(rA,0,n.RGBA,1,1,q,0,n.RGBA,n.UNSIGNED_BYTE,lA):n.texImage2D(rA+IA,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,lA);return aA}let nA={};nA[n.TEXTURE_2D]=j(n.TEXTURE_2D,n.TEXTURE_2D,1),nA[n.TEXTURE_CUBE_MAP]=j(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),nA[n.TEXTURE_2D_ARRAY]=j(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),nA[n.TEXTURE_3D]=j(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),r.setClear(0),iA(n.DEPTH_TEST),o.setFunc(on),FA(!1),LA(to),iA(n.CULL_FACE),T(ge);function iA(I){l[I]!==!0&&(n.enable(I),l[I]=!0)}function _A(I){l[I]!==!1&&(n.disable(I),l[I]=!1)}function wA(I,rA){return u[I]!==rA?(n.bindFramebuffer(I,rA),u[I]=rA,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=rA),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=rA),!0):!1}function QA(I,rA){let G=h,q=!1;if(I){G=f.get(rA),G===void 0&&(G=[],f.set(rA,G));let lA=I.textures;if(G.length!==lA.length||G[0]!==n.COLOR_ATTACHMENT0){for(let aA=0,IA=lA.length;aA<IA;aA++)G[aA]=n.COLOR_ATTACHMENT0+aA;G.length=lA.length,q=!0}}else G[0]!==n.BACK&&(G[0]=n.BACK,q=!0);q&&n.drawBuffers(G)}function XA(I){return m!==I?(n.useProgram(I),m=I,!0):!1}let PA={[Ie]:n.FUNC_ADD,[Na]:n.FUNC_SUBTRACT,[Oa]:n.FUNC_REVERSE_SUBTRACT};PA[ka]=n.MIN,PA[za]=n.MAX;let tt={[Ha]:n.ZERO,[Ga]:n.ONE,[Va]:n.SRC_COLOR,[xs]:n.SRC_ALPHA,[Ka]:n.SRC_ALPHA_SATURATE,[Ja]:n.DST_COLOR,[Ya]:n.DST_ALPHA,[Wa]:n.ONE_MINUS_SRC_COLOR,[_s]:n.ONE_MINUS_SRC_ALPHA,[qa]:n.ONE_MINUS_DST_COLOR,[Xa]:n.ONE_MINUS_DST_ALPHA,[ja]:n.CONSTANT_COLOR,[$a]:n.ONE_MINUS_CONSTANT_COLOR,[Ac]:n.CONSTANT_ALPHA,[tc]:n.ONE_MINUS_CONSTANT_ALPHA};function T(I,rA,G,q,lA,aA,IA,nt,ut,WA){if(I===ge){E===!0&&(_A(n.BLEND),E=!1);return}if(E===!1&&(iA(n.BLEND),E=!0),I!==La){if(I!==p||WA!==M){if((d!==Ie||v!==Ie)&&(n.blendEquation(n.FUNC_ADD),d=Ie,v=Ie),WA)switch(I){case en:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case eo:n.blendFunc(n.ONE,n.ONE);break;case no:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case io:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case en:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case eo:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case no:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case io:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}w=null,B=null,D=null,C=null,S.set(0,0,0),R=0,p=I,M=WA}return}lA=lA||rA,aA=aA||G,IA=IA||q,(rA!==d||lA!==v)&&(n.blendEquationSeparate(PA[rA],PA[lA]),d=rA,v=lA),(G!==w||q!==B||aA!==D||IA!==C)&&(n.blendFuncSeparate(tt[G],tt[q],tt[aA],tt[IA]),w=G,B=q,D=aA,C=IA),(nt.equals(S)===!1||ut!==R)&&(n.blendColor(nt.r,nt.g,nt.b,ut),S.copy(nt),R=ut),p=I,M=!1}function rt(I,rA){I.side===Pt?_A(n.CULL_FACE):iA(n.CULL_FACE);let G=I.side===ht;rA&&(G=!G),FA(G),I.blending===en&&I.transparent===!1?T(ge):T(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),s.setMask(I.colorWrite);let q=I.stencilWrite;r.setTest(q),q&&(r.setMask(I.stencilWriteMask),r.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),r.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),KA(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?iA(n.SAMPLE_ALPHA_TO_COVERAGE):_A(n.SAMPLE_ALPHA_TO_COVERAGE)}function FA(I){_!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),_=I)}function LA(I){I!==Ua?(iA(n.CULL_FACE),I!==b&&(I===to?n.cullFace(n.BACK):I===Pa?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):_A(n.CULL_FACE),b=I}function vA(I){I!==W&&(k&&n.lineWidth(I),W=I)}function KA(I,rA,G){I?(iA(n.POLYGON_OFFSET_FILL),(z!==rA||Y!==G)&&(n.polygonOffset(rA,G),z=rA,Y=G)):_A(n.POLYGON_OFFSET_FILL)}function MA(I){I?iA(n.SCISSOR_TEST):_A(n.SCISSOR_TEST)}function y(I){I===void 0&&(I=n.TEXTURE0+U-1),$!==I&&(n.activeTexture(I),$=I)}function g(I,rA,G){G===void 0&&($===null?G=n.TEXTURE0+U-1:G=$);let q=eA[G];q===void 0&&(q={type:void 0,texture:void 0},eA[G]=q),(q.type!==I||q.texture!==rA)&&($!==G&&(n.activeTexture(G),$=G),n.bindTexture(I,rA||nA[I]),q.type=I,q.texture=rA)}function F(){let I=eA[$];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function J(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function X(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function EA(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function oA(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function hA(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function OA(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function AA(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function uA(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yA(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function CA(I){bA.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),bA.copy(I))}function fA(I){H.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),H.copy(I))}function NA(I,rA){let G=c.get(rA);G===void 0&&(G=new WeakMap,c.set(rA,G));let q=G.get(I);q===void 0&&(q=n.getUniformBlockIndex(rA,I.name),G.set(I,q))}function DA(I,rA){let q=c.get(rA).get(I);a.get(rA)!==q&&(n.uniformBlockBinding(rA,q,I.__bindingPointIndex),a.set(rA,q))}function JA(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),l={},$=null,eA={},u={},f=new WeakMap,h=[],m=null,E=!1,p=null,d=null,w=null,B=null,v=null,D=null,C=null,S=new UA(0,0,0),R=0,M=!1,_=null,b=null,W=null,z=null,Y=null,bA.set(0,0,n.canvas.width,n.canvas.height),H.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),r.reset()}return{buffers:{color:s,depth:o,stencil:r},enable:iA,disable:_A,bindFramebuffer:wA,drawBuffers:QA,useProgram:XA,setBlending:T,setMaterial:rt,setFlipSided:FA,setCullFace:LA,setLineWidth:vA,setPolygonOffset:KA,setScissorTest:MA,activeTexture:y,bindTexture:g,unbindTexture:F,compressedTexImage2D:J,compressedTexImage3D:K,texImage2D:uA,texImage3D:yA,updateUBOMapping:NA,uniformBlockBinding:DA,texStorage2D:OA,texStorage3D:AA,texSubImage2D:X,texSubImage3D:EA,compressedTexSubImage2D:oA,compressedTexSubImage3D:hA,scissor:CA,viewport:fA,reset:JA}}function ea(n,A,t,e){let i=Sf(e);switch(t){case fa:return n*A;case ma:return n*A;case ga:return n*A*2;case Ea:return n*A/i.components*i.byteLength;case Lr:return n*A/i.components*i.byteLength;case xa:return n*A*2/i.components*i.byteLength;case Nr:return n*A*2/i.components*i.byteLength;case pa:return n*A*3/i.components*i.byteLength;case Ft:return n*A*4/i.components*i.byteLength;case Or:return n*A*4/i.components*i.byteLength;case li:case di:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case hi:case ui:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case Ds:case Us:return Math.max(n,16)*Math.max(A,8)/4;case Qs:case Rs:return Math.max(n,8)*Math.max(A,8)/2;case Ps:case Fs:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*8;case Ls:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case Ns:return Math.floor((n+3)/4)*Math.floor((A+3)/4)*16;case Os:return Math.floor((n+4)/5)*Math.floor((A+3)/4)*16;case ks:return Math.floor((n+4)/5)*Math.floor((A+4)/5)*16;case zs:return Math.floor((n+5)/6)*Math.floor((A+4)/5)*16;case Hs:return Math.floor((n+5)/6)*Math.floor((A+5)/6)*16;case Gs:return Math.floor((n+7)/8)*Math.floor((A+4)/5)*16;case Vs:return Math.floor((n+7)/8)*Math.floor((A+5)/6)*16;case Ws:return Math.floor((n+7)/8)*Math.floor((A+7)/8)*16;case Ys:return Math.floor((n+9)/10)*Math.floor((A+4)/5)*16;case Xs:return Math.floor((n+9)/10)*Math.floor((A+5)/6)*16;case Js:return Math.floor((n+9)/10)*Math.floor((A+7)/8)*16;case qs:return Math.floor((n+9)/10)*Math.floor((A+9)/10)*16;case Ks:return Math.floor((n+11)/12)*Math.floor((A+9)/10)*16;case js:return Math.floor((n+11)/12)*Math.floor((A+11)/12)*16;case fi:case $s:case Ar:return Math.ceil(n/4)*Math.ceil(A/4)*16;case _a:case tr:return Math.ceil(n/4)*Math.ceil(A/4)*8;case er:case nr:return Math.ceil(n/4)*Math.ceil(A/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sf(n){switch(n){case se:case da:return{byteLength:1,components:1};case In:case ha:case Ln:return{byteLength:2,components:1};case Pr:case Fr:return{byteLength:2,components:4};case Re:case Ur:case ee:return{byteLength:4,components:1};case ua:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function bf(n,A,t,e,i,s,o){let r=A.has("WEBGL_multisampled_render_to_texture")?A.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new HA,l=new WeakMap,u,f=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(y,g){return h?new OffscreenCanvas(y,g):Zn("canvas")}function E(y,g,F){let J=1,K=MA(y);if((K.width>F||K.height>F)&&(J=F/Math.max(K.width,K.height)),J<1)if(typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&y instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&y instanceof ImageBitmap||typeof VideoFrame<"u"&&y instanceof VideoFrame){let X=Math.floor(J*K.width),EA=Math.floor(J*K.height);u===void 0&&(u=m(X,EA));let oA=g?m(X,EA):u;return oA.width=X,oA.height=EA,oA.getContext("2d").drawImage(y,0,0,X,EA),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+EA+")."),oA}else return"data"in y&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),y;return y}function p(y){return y.generateMipmaps}function d(y){n.generateMipmap(y)}function w(y){return y.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:y.isWebGL3DRenderTarget?n.TEXTURE_3D:y.isWebGLArrayRenderTarget||y.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function B(y,g,F,J,K=!1){if(y!==null){if(n[y]!==void 0)return n[y];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+y+"'")}let X=g;if(g===n.RED&&(F===n.FLOAT&&(X=n.R32F),F===n.HALF_FLOAT&&(X=n.R16F),F===n.UNSIGNED_BYTE&&(X=n.R8)),g===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.R8UI),F===n.UNSIGNED_SHORT&&(X=n.R16UI),F===n.UNSIGNED_INT&&(X=n.R32UI),F===n.BYTE&&(X=n.R8I),F===n.SHORT&&(X=n.R16I),F===n.INT&&(X=n.R32I)),g===n.RG&&(F===n.FLOAT&&(X=n.RG32F),F===n.HALF_FLOAT&&(X=n.RG16F),F===n.UNSIGNED_BYTE&&(X=n.RG8)),g===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RG8UI),F===n.UNSIGNED_SHORT&&(X=n.RG16UI),F===n.UNSIGNED_INT&&(X=n.RG32UI),F===n.BYTE&&(X=n.RG8I),F===n.SHORT&&(X=n.RG16I),F===n.INT&&(X=n.RG32I)),g===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RGB8UI),F===n.UNSIGNED_SHORT&&(X=n.RGB16UI),F===n.UNSIGNED_INT&&(X=n.RGB32UI),F===n.BYTE&&(X=n.RGB8I),F===n.SHORT&&(X=n.RGB16I),F===n.INT&&(X=n.RGB32I)),g===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),F===n.UNSIGNED_INT&&(X=n.RGBA32UI),F===n.BYTE&&(X=n.RGBA8I),F===n.SHORT&&(X=n.RGBA16I),F===n.INT&&(X=n.RGBA32I)),g===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),g===n.RGBA){let EA=K?Li:kA.getTransfer(J);F===n.FLOAT&&(X=n.RGBA32F),F===n.HALF_FLOAT&&(X=n.RGBA16F),F===n.UNSIGNED_BYTE&&(X=EA===YA?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&A.get("EXT_color_buffer_float"),X}function v(y,g){let F;return y?g===null||g===Re||g===ln?F=n.DEPTH24_STENCIL8:g===ee?F=n.DEPTH32F_STENCIL8:g===In&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):g===null||g===Re||g===ln?F=n.DEPTH_COMPONENT24:g===ee?F=n.DEPTH_COMPONENT32F:g===In&&(F=n.DEPTH_COMPONENT16),F}function D(y,g){return p(y)===!0||y.isFramebufferTexture&&y.minFilter!==Lt&&y.minFilter!==zt?Math.log2(Math.max(g.width,g.height))+1:y.mipmaps!==void 0&&y.mipmaps.length>0?y.mipmaps.length:y.isCompressedTexture&&Array.isArray(y.image)?g.mipmaps.length:1}function C(y){let g=y.target;g.removeEventListener("dispose",C),R(g),g.isVideoTexture&&l.delete(g)}function S(y){let g=y.target;g.removeEventListener("dispose",S),_(g)}function R(y){let g=e.get(y);if(g.__webglInit===void 0)return;let F=y.source,J=f.get(F);if(J){let K=J[g.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(y),Object.keys(J).length===0&&f.delete(F)}e.remove(y)}function M(y){let g=e.get(y);n.deleteTexture(g.__webglTexture);let F=y.source,J=f.get(F);delete J[g.__cacheKey],o.memory.textures--}function _(y){let g=e.get(y);if(y.depthTexture&&(y.depthTexture.dispose(),e.remove(y.depthTexture)),y.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(g.__webglFramebuffer[J]))for(let K=0;K<g.__webglFramebuffer[J].length;K++)n.deleteFramebuffer(g.__webglFramebuffer[J][K]);else n.deleteFramebuffer(g.__webglFramebuffer[J]);g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer[J])}else{if(Array.isArray(g.__webglFramebuffer))for(let J=0;J<g.__webglFramebuffer.length;J++)n.deleteFramebuffer(g.__webglFramebuffer[J]);else n.deleteFramebuffer(g.__webglFramebuffer);if(g.__webglDepthbuffer&&n.deleteRenderbuffer(g.__webglDepthbuffer),g.__webglMultisampledFramebuffer&&n.deleteFramebuffer(g.__webglMultisampledFramebuffer),g.__webglColorRenderbuffer)for(let J=0;J<g.__webglColorRenderbuffer.length;J++)g.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(g.__webglColorRenderbuffer[J]);g.__webglDepthRenderbuffer&&n.deleteRenderbuffer(g.__webglDepthRenderbuffer)}let F=y.textures;for(let J=0,K=F.length;J<K;J++){let X=e.get(F[J]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),o.memory.textures--),e.remove(F[J])}e.remove(y)}let b=0;function W(){b=0}function z(){let y=b;return y>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+y+" texture units while this GPU supports only "+i.maxTextures),b+=1,y}function Y(y){let g=[];return g.push(y.wrapS),g.push(y.wrapT),g.push(y.wrapR||0),g.push(y.magFilter),g.push(y.minFilter),g.push(y.anisotropy),g.push(y.internalFormat),g.push(y.format),g.push(y.type),g.push(y.generateMipmaps),g.push(y.premultiplyAlpha),g.push(y.flipY),g.push(y.unpackAlignment),g.push(y.colorSpace),g.join()}function U(y,g){let F=e.get(y);if(y.isVideoTexture&&vA(y),y.isRenderTargetTexture===!1&&y.version>0&&F.__version!==y.version){let J=y.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(F,y,g);return}}t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+g)}function k(y,g){let F=e.get(y);if(y.version>0&&F.__version!==y.version){H(F,y,g);return}t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+g)}function V(y,g){let F=e.get(y);if(y.version>0&&F.__version!==y.version){H(F,y,g);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+g)}function L(y,g){let F=e.get(y);if(y.version>0&&F.__version!==y.version){j(F,y,g);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+g)}let $={[Ts]:n.REPEAT,[Qe]:n.CLAMP_TO_EDGE,[Zs]:n.MIRRORED_REPEAT},eA={[Lt]:n.NEAREST,[dc]:n.NEAREST_MIPMAP_NEAREST,[kn]:n.NEAREST_MIPMAP_LINEAR,[zt]:n.LINEAR,[ki]:n.LINEAR_MIPMAP_NEAREST,[De]:n.LINEAR_MIPMAP_LINEAR},dA={[pc]:n.NEVER,[Mc]:n.ALWAYS,[mc]:n.LESS,[va]:n.LEQUAL,[gc]:n.EQUAL,[_c]:n.GEQUAL,[Ec]:n.GREATER,[xc]:n.NOTEQUAL};function BA(y,g){if(g.type===ee&&A.has("OES_texture_float_linear")===!1&&(g.magFilter===zt||g.magFilter===ki||g.magFilter===kn||g.magFilter===De||g.minFilter===zt||g.minFilter===ki||g.minFilter===kn||g.minFilter===De)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(y,n.TEXTURE_WRAP_S,$[g.wrapS]),n.texParameteri(y,n.TEXTURE_WRAP_T,$[g.wrapT]),(y===n.TEXTURE_3D||y===n.TEXTURE_2D_ARRAY)&&n.texParameteri(y,n.TEXTURE_WRAP_R,$[g.wrapR]),n.texParameteri(y,n.TEXTURE_MAG_FILTER,eA[g.magFilter]),n.texParameteri(y,n.TEXTURE_MIN_FILTER,eA[g.minFilter]),g.compareFunction&&(n.texParameteri(y,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(y,n.TEXTURE_COMPARE_FUNC,dA[g.compareFunction])),A.has("EXT_texture_filter_anisotropic")===!0){if(g.magFilter===Lt||g.minFilter!==kn&&g.minFilter!==De||g.type===ee&&A.has("OES_texture_float_linear")===!1)return;if(g.anisotropy>1||e.get(g).__currentAnisotropy){let F=A.get("EXT_texture_filter_anisotropic");n.texParameterf(y,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(g.anisotropy,i.getMaxAnisotropy())),e.get(g).__currentAnisotropy=g.anisotropy}}}function bA(y,g){let F=!1;y.__webglInit===void 0&&(y.__webglInit=!0,g.addEventListener("dispose",C));let J=g.source,K=f.get(J);K===void 0&&(K={},f.set(J,K));let X=Y(g);if(X!==y.__cacheKey){K[X]===void 0&&(K[X]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,F=!0),K[X].usedTimes++;let EA=K[y.__cacheKey];EA!==void 0&&(K[y.__cacheKey].usedTimes--,EA.usedTimes===0&&M(g)),y.__cacheKey=X,y.__webglTexture=K[X].texture}return F}function H(y,g,F){let J=n.TEXTURE_2D;(g.isDataArrayTexture||g.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),g.isData3DTexture&&(J=n.TEXTURE_3D);let K=bA(y,g),X=g.source;t.bindTexture(J,y.__webglTexture,n.TEXTURE0+F);let EA=e.get(X);if(X.version!==EA.__version||K===!0){t.activeTexture(n.TEXTURE0+F);let oA=kA.getPrimaries(kA.workingColorSpace),hA=g.colorSpace===pe?null:kA.getPrimaries(g.colorSpace),OA=g.colorSpace===pe||oA===hA?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,OA);let AA=E(g.image,!1,i.maxTextureSize);AA=KA(g,AA);let uA=s.convert(g.format,g.colorSpace),yA=s.convert(g.type),CA=B(g.internalFormat,uA,yA,g.colorSpace,g.isVideoTexture);BA(J,g);let fA,NA=g.mipmaps,DA=g.isVideoTexture!==!0,JA=EA.__version===void 0||K===!0,I=X.dataReady,rA=D(g,AA);if(g.isDepthTexture)CA=v(g.format===dn,g.type),JA&&(DA?t.texStorage2D(n.TEXTURE_2D,1,CA,AA.width,AA.height):t.texImage2D(n.TEXTURE_2D,0,CA,AA.width,AA.height,0,uA,yA,null));else if(g.isDataTexture)if(NA.length>0){DA&&JA&&t.texStorage2D(n.TEXTURE_2D,rA,CA,NA[0].width,NA[0].height);for(let G=0,q=NA.length;G<q;G++)fA=NA[G],DA?I&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,fA.width,fA.height,uA,yA,fA.data):t.texImage2D(n.TEXTURE_2D,G,CA,fA.width,fA.height,0,uA,yA,fA.data);g.generateMipmaps=!1}else DA?(JA&&t.texStorage2D(n.TEXTURE_2D,rA,CA,AA.width,AA.height),I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,AA.width,AA.height,uA,yA,AA.data)):t.texImage2D(n.TEXTURE_2D,0,CA,AA.width,AA.height,0,uA,yA,AA.data);else if(g.isCompressedTexture)if(g.isCompressedArrayTexture){DA&&JA&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rA,CA,NA[0].width,NA[0].height,AA.depth);for(let G=0,q=NA.length;G<q;G++)if(fA=NA[G],g.format!==Ft)if(uA!==null)if(DA){if(I)if(g.layerUpdates.size>0){let lA=ea(fA.width,fA.height,g.format,g.type);for(let aA of g.layerUpdates){let IA=fA.data.subarray(aA*lA/fA.data.BYTES_PER_ELEMENT,(aA+1)*lA/fA.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,aA,fA.width,fA.height,1,uA,IA)}g.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,fA.width,fA.height,AA.depth,uA,fA.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,G,CA,fA.width,fA.height,AA.depth,0,fA.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else DA?I&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,G,0,0,0,fA.width,fA.height,AA.depth,uA,yA,fA.data):t.texImage3D(n.TEXTURE_2D_ARRAY,G,CA,fA.width,fA.height,AA.depth,0,uA,yA,fA.data)}else{DA&&JA&&t.texStorage2D(n.TEXTURE_2D,rA,CA,NA[0].width,NA[0].height);for(let G=0,q=NA.length;G<q;G++)fA=NA[G],g.format!==Ft?uA!==null?DA?I&&t.compressedTexSubImage2D(n.TEXTURE_2D,G,0,0,fA.width,fA.height,uA,fA.data):t.compressedTexImage2D(n.TEXTURE_2D,G,CA,fA.width,fA.height,0,fA.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):DA?I&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,fA.width,fA.height,uA,yA,fA.data):t.texImage2D(n.TEXTURE_2D,G,CA,fA.width,fA.height,0,uA,yA,fA.data)}else if(g.isDataArrayTexture)if(DA){if(JA&&t.texStorage3D(n.TEXTURE_2D_ARRAY,rA,CA,AA.width,AA.height,AA.depth),I)if(g.layerUpdates.size>0){let G=ea(AA.width,AA.height,g.format,g.type);for(let q of g.layerUpdates){let lA=AA.data.subarray(q*G/AA.data.BYTES_PER_ELEMENT,(q+1)*G/AA.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,q,AA.width,AA.height,1,uA,yA,lA)}g.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,AA.width,AA.height,AA.depth,uA,yA,AA.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,CA,AA.width,AA.height,AA.depth,0,uA,yA,AA.data);else if(g.isData3DTexture)DA?(JA&&t.texStorage3D(n.TEXTURE_3D,rA,CA,AA.width,AA.height,AA.depth),I&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,AA.width,AA.height,AA.depth,uA,yA,AA.data)):t.texImage3D(n.TEXTURE_3D,0,CA,AA.width,AA.height,AA.depth,0,uA,yA,AA.data);else if(g.isFramebufferTexture){if(JA)if(DA)t.texStorage2D(n.TEXTURE_2D,rA,CA,AA.width,AA.height);else{let G=AA.width,q=AA.height;for(let lA=0;lA<rA;lA++)t.texImage2D(n.TEXTURE_2D,lA,CA,G,q,0,uA,yA,null),G>>=1,q>>=1}}else if(NA.length>0){if(DA&&JA){let G=MA(NA[0]);t.texStorage2D(n.TEXTURE_2D,rA,CA,G.width,G.height)}for(let G=0,q=NA.length;G<q;G++)fA=NA[G],DA?I&&t.texSubImage2D(n.TEXTURE_2D,G,0,0,uA,yA,fA):t.texImage2D(n.TEXTURE_2D,G,CA,uA,yA,fA);g.generateMipmaps=!1}else if(DA){if(JA){let G=MA(AA);t.texStorage2D(n.TEXTURE_2D,rA,CA,G.width,G.height)}I&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,uA,yA,AA)}else t.texImage2D(n.TEXTURE_2D,0,CA,uA,yA,AA);p(g)&&d(J),EA.__version=X.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function j(y,g,F){if(g.image.length!==6)return;let J=bA(y,g),K=g.source;t.bindTexture(n.TEXTURE_CUBE_MAP,y.__webglTexture,n.TEXTURE0+F);let X=e.get(K);if(K.version!==X.__version||J===!0){t.activeTexture(n.TEXTURE0+F);let EA=kA.getPrimaries(kA.workingColorSpace),oA=g.colorSpace===pe?null:kA.getPrimaries(g.colorSpace),hA=g.colorSpace===pe||EA===oA?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,g.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,g.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,g.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,hA);let OA=g.isCompressedTexture||g.image[0].isCompressedTexture,AA=g.image[0]&&g.image[0].isDataTexture,uA=[];for(let q=0;q<6;q++)!OA&&!AA?uA[q]=E(g.image[q],!0,i.maxCubemapSize):uA[q]=AA?g.image[q].image:g.image[q],uA[q]=KA(g,uA[q]);let yA=uA[0],CA=s.convert(g.format,g.colorSpace),fA=s.convert(g.type),NA=B(g.internalFormat,CA,fA,g.colorSpace),DA=g.isVideoTexture!==!0,JA=X.__version===void 0||J===!0,I=K.dataReady,rA=D(g,yA);BA(n.TEXTURE_CUBE_MAP,g);let G;if(OA){DA&&JA&&t.texStorage2D(n.TEXTURE_CUBE_MAP,rA,NA,yA.width,yA.height);for(let q=0;q<6;q++){G=uA[q].mipmaps;for(let lA=0;lA<G.length;lA++){let aA=G[lA];g.format!==Ft?CA!==null?DA?I&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,lA,0,0,aA.width,aA.height,CA,aA.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,lA,NA,aA.width,aA.height,0,aA.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):DA?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,lA,0,0,aA.width,aA.height,CA,fA,aA.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,lA,NA,aA.width,aA.height,0,CA,fA,aA.data)}}}else{if(G=g.mipmaps,DA&&JA){G.length>0&&rA++;let q=MA(uA[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,rA,NA,q.width,q.height)}for(let q=0;q<6;q++)if(AA){DA?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,uA[q].width,uA[q].height,CA,fA,uA[q].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,NA,uA[q].width,uA[q].height,0,CA,fA,uA[q].data);for(let lA=0;lA<G.length;lA++){let IA=G[lA].image[q].image;DA?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,lA+1,0,0,IA.width,IA.height,CA,fA,IA.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,lA+1,NA,IA.width,IA.height,0,CA,fA,IA.data)}}else{DA?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,0,0,CA,fA,uA[q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,0,NA,CA,fA,uA[q]);for(let lA=0;lA<G.length;lA++){let aA=G[lA];DA?I&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,lA+1,0,0,CA,fA,aA.image[q]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+q,lA+1,NA,CA,fA,aA.image[q])}}}p(g)&&d(n.TEXTURE_CUBE_MAP),X.__version=K.version,g.onUpdate&&g.onUpdate(g)}y.__version=g.version}function nA(y,g,F,J,K,X){let EA=s.convert(F.format,F.colorSpace),oA=s.convert(F.type),hA=B(F.internalFormat,EA,oA,F.colorSpace),OA=e.get(g),AA=e.get(F);if(AA.__renderTarget=g,!OA.__hasExternalTextures){let uA=Math.max(1,g.width>>X),yA=Math.max(1,g.height>>X);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?t.texImage3D(K,X,hA,uA,yA,g.depth,0,EA,oA,null):t.texImage2D(K,X,hA,uA,yA,0,EA,oA,null)}t.bindFramebuffer(n.FRAMEBUFFER,y),LA(g)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,K,AA.__webglTexture,0,FA(g)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,K,AA.__webglTexture,X),t.bindFramebuffer(n.FRAMEBUFFER,null)}function iA(y,g,F){if(n.bindRenderbuffer(n.RENDERBUFFER,y),g.depthBuffer){let J=g.depthTexture,K=J&&J.isDepthTexture?J.type:null,X=v(g.stencilBuffer,K),EA=g.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oA=FA(g);LA(g)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oA,X,g.width,g.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,oA,X,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,X,g.width,g.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,EA,n.RENDERBUFFER,y)}else{let J=g.textures;for(let K=0;K<J.length;K++){let X=J[K],EA=s.convert(X.format,X.colorSpace),oA=s.convert(X.type),hA=B(X.internalFormat,EA,oA,X.colorSpace),OA=FA(g);F&&LA(g)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,OA,hA,g.width,g.height):LA(g)?r.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,OA,hA,g.width,g.height):n.renderbufferStorage(n.RENDERBUFFER,hA,g.width,g.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function _A(y,g){if(g&&g.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,y),!(g.depthTexture&&g.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=e.get(g.depthTexture);J.__renderTarget=g,(!J.__webglTexture||g.depthTexture.image.width!==g.width||g.depthTexture.image.height!==g.height)&&(g.depthTexture.image.width=g.width,g.depthTexture.image.height=g.height,g.depthTexture.needsUpdate=!0),U(g.depthTexture,0);let K=J.__webglTexture,X=FA(g);if(g.depthTexture.format===nn)LA(g)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(g.depthTexture.format===dn)LA(g)?r.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function wA(y){let g=e.get(y),F=y.isWebGLCubeRenderTarget===!0;if(g.__boundDepthTexture!==y.depthTexture){let J=y.depthTexture;if(g.__depthDisposeCallback&&g.__depthDisposeCallback(),J){let K=()=>{delete g.__boundDepthTexture,delete g.__depthDisposeCallback,J.removeEventListener("dispose",K)};J.addEventListener("dispose",K),g.__depthDisposeCallback=K}g.__boundDepthTexture=J}if(y.depthTexture&&!g.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");_A(g.__webglFramebuffer,y)}else if(F){g.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer[J]),g.__webglDepthbuffer[J]===void 0)g.__webglDepthbuffer[J]=n.createRenderbuffer(),iA(g.__webglDepthbuffer[J],y,!1);else{let K=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=g.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,X)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,g.__webglFramebuffer),g.__webglDepthbuffer===void 0)g.__webglDepthbuffer=n.createRenderbuffer(),iA(g.__webglDepthbuffer,y,!1);else{let J=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=g.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,K)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function QA(y,g,F){let J=e.get(y);g!==void 0&&nA(J.__webglFramebuffer,y,y.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&wA(y)}function XA(y){let g=y.texture,F=e.get(y),J=e.get(g);y.addEventListener("dispose",S);let K=y.textures,X=y.isWebGLCubeRenderTarget===!0,EA=K.length>1;if(EA||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=g.version,o.memory.textures++),X){F.__webglFramebuffer=[];for(let oA=0;oA<6;oA++)if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer[oA]=[];for(let hA=0;hA<g.mipmaps.length;hA++)F.__webglFramebuffer[oA][hA]=n.createFramebuffer()}else F.__webglFramebuffer[oA]=n.createFramebuffer()}else{if(g.mipmaps&&g.mipmaps.length>0){F.__webglFramebuffer=[];for(let oA=0;oA<g.mipmaps.length;oA++)F.__webglFramebuffer[oA]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(EA)for(let oA=0,hA=K.length;oA<hA;oA++){let OA=e.get(K[oA]);OA.__webglTexture===void 0&&(OA.__webglTexture=n.createTexture(),o.memory.textures++)}if(y.samples>0&&LA(y)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let oA=0;oA<K.length;oA++){let hA=K[oA];F.__webglColorRenderbuffer[oA]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[oA]);let OA=s.convert(hA.format,hA.colorSpace),AA=s.convert(hA.type),uA=B(hA.internalFormat,OA,AA,hA.colorSpace,y.isXRRenderTarget===!0),yA=FA(y);n.renderbufferStorageMultisample(n.RENDERBUFFER,yA,uA,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oA,n.RENDERBUFFER,F.__webglColorRenderbuffer[oA])}n.bindRenderbuffer(n.RENDERBUFFER,null),y.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),iA(F.__webglDepthRenderbuffer,y,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),BA(n.TEXTURE_CUBE_MAP,g);for(let oA=0;oA<6;oA++)if(g.mipmaps&&g.mipmaps.length>0)for(let hA=0;hA<g.mipmaps.length;hA++)nA(F.__webglFramebuffer[oA][hA],y,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oA,hA);else nA(F.__webglFramebuffer[oA],y,g,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oA,0);p(g)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(EA){for(let oA=0,hA=K.length;oA<hA;oA++){let OA=K[oA],AA=e.get(OA);t.bindTexture(n.TEXTURE_2D,AA.__webglTexture),BA(n.TEXTURE_2D,OA),nA(F.__webglFramebuffer,y,OA,n.COLOR_ATTACHMENT0+oA,n.TEXTURE_2D,0),p(OA)&&d(n.TEXTURE_2D)}t.unbindTexture()}else{let oA=n.TEXTURE_2D;if((y.isWebGL3DRenderTarget||y.isWebGLArrayRenderTarget)&&(oA=y.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oA,J.__webglTexture),BA(oA,g),g.mipmaps&&g.mipmaps.length>0)for(let hA=0;hA<g.mipmaps.length;hA++)nA(F.__webglFramebuffer[hA],y,g,n.COLOR_ATTACHMENT0,oA,hA);else nA(F.__webglFramebuffer,y,g,n.COLOR_ATTACHMENT0,oA,0);p(g)&&d(oA),t.unbindTexture()}y.depthBuffer&&wA(y)}function PA(y){let g=y.textures;for(let F=0,J=g.length;F<J;F++){let K=g[F];if(p(K)){let X=w(y),EA=e.get(K).__webglTexture;t.bindTexture(X,EA),d(X),t.unbindTexture()}}}let tt=[],T=[];function rt(y){if(y.samples>0){if(LA(y)===!1){let g=y.textures,F=y.width,J=y.height,K=n.COLOR_BUFFER_BIT,X=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,EA=e.get(y),oA=g.length>1;if(oA)for(let hA=0;hA<g.length;hA++)t.bindFramebuffer(n.FRAMEBUFFER,EA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+hA,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,EA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+hA,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,EA.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,EA.__webglFramebuffer);for(let hA=0;hA<g.length;hA++){if(y.resolveDepthBuffer&&(y.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),y.stencilBuffer&&y.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),oA){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,EA.__webglColorRenderbuffer[hA]);let OA=e.get(g[hA]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,OA,0)}n.blitFramebuffer(0,0,F,J,0,0,F,J,K,n.NEAREST),a===!0&&(tt.length=0,T.length=0,tt.push(n.COLOR_ATTACHMENT0+hA),y.depthBuffer&&y.resolveDepthBuffer===!1&&(tt.push(X),T.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,T)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oA)for(let hA=0;hA<g.length;hA++){t.bindFramebuffer(n.FRAMEBUFFER,EA.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+hA,n.RENDERBUFFER,EA.__webglColorRenderbuffer[hA]);let OA=e.get(g[hA]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,EA.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+hA,n.TEXTURE_2D,OA,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,EA.__webglMultisampledFramebuffer)}else if(y.depthBuffer&&y.resolveDepthBuffer===!1&&a){let g=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[g])}}}function FA(y){return Math.min(i.maxSamples,y.samples)}function LA(y){let g=e.get(y);return y.samples>0&&A.has("WEBGL_multisampled_render_to_texture")===!0&&g.__useRenderToTexture!==!1}function vA(y){let g=o.render.frame;l.get(y)!==g&&(l.set(y,g),y.update())}function KA(y,g){let F=y.colorSpace,J=y.format,K=y.type;return y.isCompressedTexture===!0||y.isVideoTexture===!0||F!==pn&&F!==pe&&(kA.getTransfer(F)===YA?(J!==Ft||K!==se)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),g}function MA(y){return typeof HTMLImageElement<"u"&&y instanceof HTMLImageElement?(c.width=y.naturalWidth||y.width,c.height=y.naturalHeight||y.height):typeof VideoFrame<"u"&&y instanceof VideoFrame?(c.width=y.displayWidth,c.height=y.displayHeight):(c.width=y.width,c.height=y.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=W,this.setTexture2D=U,this.setTexture2DArray=k,this.setTexture3D=V,this.setTextureCube=L,this.rebindTextures=QA,this.setupRenderTarget=XA,this.updateRenderTargetMipmap=PA,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=wA,this.setupFrameBufferTexture=nA,this.useMultisampledRTT=LA}function If(n,A){function t(e,i=pe){let s,o=kA.getTransfer(i);if(e===se)return n.UNSIGNED_BYTE;if(e===Pr)return n.UNSIGNED_SHORT_4_4_4_4;if(e===Fr)return n.UNSIGNED_SHORT_5_5_5_1;if(e===ua)return n.UNSIGNED_INT_5_9_9_9_REV;if(e===da)return n.BYTE;if(e===ha)return n.SHORT;if(e===In)return n.UNSIGNED_SHORT;if(e===Ur)return n.INT;if(e===Re)return n.UNSIGNED_INT;if(e===ee)return n.FLOAT;if(e===Ln)return n.HALF_FLOAT;if(e===fa)return n.ALPHA;if(e===pa)return n.RGB;if(e===Ft)return n.RGBA;if(e===ma)return n.LUMINANCE;if(e===ga)return n.LUMINANCE_ALPHA;if(e===nn)return n.DEPTH_COMPONENT;if(e===dn)return n.DEPTH_STENCIL;if(e===Ea)return n.RED;if(e===Lr)return n.RED_INTEGER;if(e===xa)return n.RG;if(e===Nr)return n.RG_INTEGER;if(e===Or)return n.RGBA_INTEGER;if(e===li||e===di||e===hi||e===ui)if(o===YA)if(s=A.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(e===li)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(e===di)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(e===hi)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(e===ui)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=A.get("WEBGL_compressed_texture_s3tc"),s!==null){if(e===li)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(e===di)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(e===hi)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(e===ui)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(e===Qs||e===Ds||e===Rs||e===Us)if(s=A.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(e===Qs)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(e===Ds)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(e===Rs)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(e===Us)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(e===Ps||e===Fs||e===Ls)if(s=A.get("WEBGL_compressed_texture_etc"),s!==null){if(e===Ps||e===Fs)return o===YA?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(e===Ls)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(e===Ns||e===Os||e===ks||e===zs||e===Hs||e===Gs||e===Vs||e===Ws||e===Ys||e===Xs||e===Js||e===qs||e===Ks||e===js)if(s=A.get("WEBGL_compressed_texture_astc"),s!==null){if(e===Ns)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(e===Os)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(e===ks)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(e===zs)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(e===Hs)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(e===Gs)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(e===Vs)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(e===Ws)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(e===Ys)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(e===Xs)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(e===Js)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(e===qs)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(e===Ks)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(e===js)return o===YA?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(e===fi||e===$s||e===Ar)if(s=A.get("EXT_texture_compression_bptc"),s!==null){if(e===fi)return o===YA?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(e===$s)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(e===Ar)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(e===_a||e===tr||e===er||e===nr)if(s=A.get("EXT_texture_compression_rgtc"),s!==null){if(e===fi)return s.COMPRESSED_RED_RGTC1_EXT;if(e===tr)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(e===er)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(e===nr)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return e===ln?n.UNSIGNED_INT_24_8:n[e]!==void 0?n[e]:null}return{convert:t}}var Er=class extends Ct{constructor(A=[]){super(),this.isArrayCamera=!0,this.cameras=A}},me=class extends xt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Tf={type:"move"},bn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new me,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new me,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new me,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(A){return this._targetRay!==null&&this._targetRay.dispatchEvent(A),this._grip!==null&&this._grip.dispatchEvent(A),this._hand!==null&&this._hand.dispatchEvent(A),this}connect(A){if(A&&A.hand){let t=this._hand;if(t)for(let e of A.hand.values())this._getHandJoint(t,e)}return this.dispatchEvent({type:"connected",data:A}),this}disconnect(A){return this.dispatchEvent({type:"disconnected",data:A}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(A,t,e){let i=null,s=null,o=null,r=this._targetRay,a=this._grip,c=this._hand;if(A&&t.session.visibilityState!=="visible-blurred"){if(c&&A.hand){o=!0;for(let E of A.hand.values()){let p=t.getJointPose(E,e),d=this._getHandJoint(c,E);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let l=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=l.position.distanceTo(u.position),h=.02,m=.005;c.inputState.pinching&&f>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:A.handedness,target:this})):!c.inputState.pinching&&f<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:A.handedness,target:this}))}else a!==null&&A.gripSpace&&(s=t.getPose(A.gripSpace,e),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1));r!==null&&(i=t.getPose(A.targetRaySpace,e),i===null&&s!==null&&(i=s),i!==null&&(r.matrix.fromArray(i.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,i.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(i.linearVelocity)):r.hasLinearVelocity=!1,i.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(i.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(Tf)))}return r!==null&&(r.visible=i!==null),a!==null&&(a.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(A,t){if(A.joints[t.jointName]===void 0){let e=new me;e.matrixAutoUpdate=!1,e.visible=!1,A.joints[t.jointName]=e,A.add(e)}return A.joints[t.jointName]}},Zf=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Qf=`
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

}`,xr=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(A,t,e){if(this.texture===null){let i=new St,s=A.properties.get(i);s.__webglTexture=t.texture,(t.depthNear!=e.depthNear||t.depthFar!=e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(A){if(this.texture!==null&&this.mesh===null){let t=A.cameras[0].viewport,e=new Vt({vertexShader:Zf,fragmentShader:Qf,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Et(new wi(20,20),e)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_r=class extends xe{constructor(A,t){super();let e=this,i=null,s=1,o=null,r="local-floor",a=1,c=null,l=null,u=null,f=null,h=null,m=null,E=new xr,p=t.getContextAttributes(),d=null,w=null,B=[],v=[],D=new HA,C=null,S=new Ct;S.viewport=new it;let R=new Ct;R.viewport=new it;let M=[S,R],_=new Er,b=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let j=B[H];return j===void 0&&(j=new bn,B[H]=j),j.getTargetRaySpace()},this.getControllerGrip=function(H){let j=B[H];return j===void 0&&(j=new bn,B[H]=j),j.getGripSpace()},this.getHand=function(H){let j=B[H];return j===void 0&&(j=new bn,B[H]=j),j.getHandSpace()};function z(H){let j=v.indexOf(H.inputSource);if(j===-1)return;let nA=B[j];nA!==void 0&&(nA.update(H.inputSource,H.frame,c||o),nA.dispatchEvent({type:H.type,data:H.inputSource}))}function Y(){i.removeEventListener("select",z),i.removeEventListener("selectstart",z),i.removeEventListener("selectend",z),i.removeEventListener("squeeze",z),i.removeEventListener("squeezestart",z),i.removeEventListener("squeezeend",z),i.removeEventListener("end",Y),i.removeEventListener("inputsourceschange",U);for(let H=0;H<B.length;H++){let j=v[H];j!==null&&(v[H]=null,B[H].disconnect(j))}b=null,W=null,E.reset(),A.setRenderTarget(d),h=null,f=null,u=null,i=null,w=null,bA.stop(),e.isPresenting=!1,A.setPixelRatio(C),A.setSize(D.width,D.height,!1),e.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,e.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){r=H,e.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return f!==null?f:h},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(d=A.getRenderTarget(),i.addEventListener("select",z),i.addEventListener("selectstart",z),i.addEventListener("selectend",z),i.addEventListener("squeeze",z),i.addEventListener("squeezestart",z),i.addEventListener("squeezeend",z),i.addEventListener("end",Y),i.addEventListener("inputsourceschange",U),p.xrCompatible!==!0&&await t.makeXRCompatible(),C=A.getPixelRatio(),A.getSize(D),i.renderState.layers===void 0){let j={antialias:p.antialias,alpha:!0,depth:p.depth,stencil:p.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(i,t,j),i.updateRenderState({baseLayer:h}),A.setPixelRatio(1),A.setSize(h.framebufferWidth,h.framebufferHeight,!1),w=new re(h.framebufferWidth,h.framebufferHeight,{format:Ft,type:se,colorSpace:A.outputColorSpace,stencilBuffer:p.stencil})}else{let j=null,nA=null,iA=null;p.depth&&(iA=p.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,j=p.stencil?dn:nn,nA=p.stencil?ln:Re);let _A={colorFormat:t.RGBA8,depthFormat:iA,scaleFactor:s};u=new XRWebGLBinding(i,t),f=u.createProjectionLayer(_A),i.updateRenderState({layers:[f]}),A.setPixelRatio(1),A.setSize(f.textureWidth,f.textureHeight,!1),w=new re(f.textureWidth,f.textureHeight,{format:Ft,type:se,depthTexture:new Si(f.textureWidth,f.textureHeight,nA,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:p.stencil,colorSpace:A.outputColorSpace,samples:p.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await i.requestReferenceSpace(r),bA.setContext(i),bA.start(),e.isPresenting=!0,e.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function U(H){for(let j=0;j<H.removed.length;j++){let nA=H.removed[j],iA=v.indexOf(nA);iA>=0&&(v[iA]=null,B[iA].disconnect(nA))}for(let j=0;j<H.added.length;j++){let nA=H.added[j],iA=v.indexOf(nA);if(iA===-1){for(let wA=0;wA<B.length;wA++)if(wA>=v.length){v.push(nA),iA=wA;break}else if(v[wA]===null){v[wA]=nA,iA=wA;break}if(iA===-1)break}let _A=B[iA];_A&&_A.connect(nA)}}let k=new P,V=new P;function L(H,j,nA){k.setFromMatrixPosition(j.matrixWorld),V.setFromMatrixPosition(nA.matrixWorld);let iA=k.distanceTo(V),_A=j.projectionMatrix.elements,wA=nA.projectionMatrix.elements,QA=_A[14]/(_A[10]-1),XA=_A[14]/(_A[10]+1),PA=(_A[9]+1)/_A[5],tt=(_A[9]-1)/_A[5],T=(_A[8]-1)/_A[0],rt=(wA[8]+1)/wA[0],FA=QA*T,LA=QA*rt,vA=iA/(-T+rt),KA=vA*-T;if(j.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(KA),H.translateZ(vA),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),_A[10]===-1)H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let MA=QA+vA,y=XA+vA,g=FA-KA,F=LA+(iA-KA),J=PA*XA/y*MA,K=tt*XA/y*MA;H.projectionMatrix.makePerspective(g,F,J,K,MA,y),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function $(H,j){j===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(j.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;let j=H.near,nA=H.far;E.texture!==null&&(E.depthNear>0&&(j=E.depthNear),E.depthFar>0&&(nA=E.depthFar)),_.near=R.near=S.near=j,_.far=R.far=S.far=nA,(b!==_.near||W!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),b=_.near,W=_.far),S.layers.mask=H.layers.mask|2,R.layers.mask=H.layers.mask|4,_.layers.mask=S.layers.mask|R.layers.mask;let iA=H.parent,_A=_.cameras;$(_,iA);for(let wA=0;wA<_A.length;wA++)$(_A[wA],iA);_A.length===2?L(_,S,R):_.projectionMatrix.copy(S.projectionMatrix),eA(H,_,iA)};function eA(H,j,nA){nA===null?H.matrix.copy(j.matrixWorld):(H.matrix.copy(nA.matrixWorld),H.matrix.invert(),H.matrix.multiply(j.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy(j.projectionMatrix),H.projectionMatrixInverse.copy(j.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=Tn*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(f===null&&h===null))return a},this.setFoveation=function(H){a=H,f!==null&&(f.fixedFoveation=H),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=H)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(_)};let dA=null;function BA(H,j){if(l=j.getViewerPose(c||o),m=j,l!==null){let nA=l.views;h!==null&&(A.setRenderTargetFramebuffer(w,h.framebuffer),A.setRenderTarget(w));let iA=!1;nA.length!==_.cameras.length&&(_.cameras.length=0,iA=!0);for(let wA=0;wA<nA.length;wA++){let QA=nA[wA],XA=null;if(h!==null)XA=h.getViewport(QA);else{let tt=u.getViewSubImage(f,QA);XA=tt.viewport,wA===0&&(A.setRenderTargetTextures(w,tt.colorTexture,f.ignoreDepthValues?void 0:tt.depthStencilTexture),A.setRenderTarget(w))}let PA=M[wA];PA===void 0&&(PA=new Ct,PA.layers.enable(wA),PA.viewport=new it,M[wA]=PA),PA.matrix.fromArray(QA.transform.matrix),PA.matrix.decompose(PA.position,PA.quaternion,PA.scale),PA.projectionMatrix.fromArray(QA.projectionMatrix),PA.projectionMatrixInverse.copy(PA.projectionMatrix).invert(),PA.viewport.set(XA.x,XA.y,XA.width,XA.height),wA===0&&(_.matrix.copy(PA.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),iA===!0&&_.cameras.push(PA)}let _A=i.enabledFeatures;if(_A&&_A.includes("depth-sensing")){let wA=u.getDepthInformation(nA[0]);wA&&wA.isValid&&wA.texture&&E.init(A,wA,i.renderState)}}for(let nA=0;nA<B.length;nA++){let iA=v[nA],_A=B[nA];iA!==null&&_A!==void 0&&_A.update(iA,j,c||o)}dA&&dA(H,j),j.detectedPlanes&&e.dispatchEvent({type:"planesdetected",data:j}),m=null}let bA=new Ca;bA.setAnimationLoop(BA),this.setAnimationLoop=function(H){dA=H},this.dispose=function(){}}},Se=new Gt,Df=new et;function Rf(n,A){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function e(p,d){d.color.getRGB(p.fogColor.value,wa(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function i(p,d,w,B,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(p,d):d.isMeshToonMaterial?(s(p,d),u(p,d)):d.isMeshPhongMaterial?(s(p,d),l(p,d)):d.isMeshStandardMaterial?(s(p,d),f(p,d),d.isMeshPhysicalMaterial&&h(p,d,v)):d.isMeshMatcapMaterial?(s(p,d),m(p,d)):d.isMeshDepthMaterial?s(p,d):d.isMeshDistanceMaterial?(s(p,d),E(p,d)):d.isMeshNormalMaterial?s(p,d):d.isLineBasicMaterial?(o(p,d),d.isLineDashedMaterial&&r(p,d)):d.isPointsMaterial?a(p,d,w,B):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===ht&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===ht&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let w=A.get(d),B=w.envMap,v=w.envMapRotation;B&&(p.envMap.value=B,Se.copy(v),Se.x*=-1,Se.y*=-1,Se.z*=-1,B.isCubeTexture&&B.isRenderTargetTexture===!1&&(Se.y*=-1,Se.z*=-1),p.envMapRotation.value.setFromMatrix4(Df.makeRotationFromEuler(Se)),p.flipEnvMap.value=B.isCubeTexture&&B.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function o(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function r(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function a(p,d,w,B){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*w,p.scale.value=B*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function l(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function u(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function f(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function h(p,d,w){p.ior.value=d.ior,d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===ht&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function m(p,d){d.matcap&&(p.matcap.value=d.matcap)}function E(p,d){let w=A.get(d).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:e,refreshMaterialUniforms:i}}function Uf(n,A,t,e){let i={},s={},o=[],r=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function a(w,B){let v=B.program;e.uniformBlockBinding(w,v)}function c(w,B){let v=i[w.id];v===void 0&&(m(w),v=l(w),i[w.id]=v,w.addEventListener("dispose",p));let D=B.program;e.updateUBOMapping(w,D);let C=A.render.frame;s[w.id]!==C&&(f(w),s[w.id]=C)}function l(w){let B=u();w.__bindingPointIndex=B;let v=n.createBuffer(),D=w.__size,C=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,D,C),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,B,v),v}function u(){for(let w=0;w<r;w++)if(o.indexOf(w)===-1)return o.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(w){let B=i[w.id],v=w.uniforms,D=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,B);for(let C=0,S=v.length;C<S;C++){let R=Array.isArray(v[C])?v[C]:[v[C]];for(let M=0,_=R.length;M<_;M++){let b=R[M];if(h(b,C,M,D)===!0){let W=b.__offset,z=Array.isArray(b.value)?b.value:[b.value],Y=0;for(let U=0;U<z.length;U++){let k=z[U],V=E(k);typeof k=="number"||typeof k=="boolean"?(b.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,W+Y,b.__data)):k.isMatrix3?(b.__data[0]=k.elements[0],b.__data[1]=k.elements[1],b.__data[2]=k.elements[2],b.__data[3]=0,b.__data[4]=k.elements[3],b.__data[5]=k.elements[4],b.__data[6]=k.elements[5],b.__data[7]=0,b.__data[8]=k.elements[6],b.__data[9]=k.elements[7],b.__data[10]=k.elements[8],b.__data[11]=0):(k.toArray(b.__data,Y),Y+=V.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,W,b.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(w,B,v,D){let C=w.value,S=B+"_"+v;if(D[S]===void 0)return typeof C=="number"||typeof C=="boolean"?D[S]=C:D[S]=C.clone(),!0;{let R=D[S];if(typeof C=="number"||typeof C=="boolean"){if(R!==C)return D[S]=C,!0}else if(R.equals(C)===!1)return R.copy(C),!0}return!1}function m(w){let B=w.uniforms,v=0,D=16;for(let S=0,R=B.length;S<R;S++){let M=Array.isArray(B[S])?B[S]:[B[S]];for(let _=0,b=M.length;_<b;_++){let W=M[_],z=Array.isArray(W.value)?W.value:[W.value];for(let Y=0,U=z.length;Y<U;Y++){let k=z[Y],V=E(k),L=v%D,$=L%V.boundary,eA=L+$;v+=$,eA!==0&&D-eA<V.storage&&(v+=D-eA),W.__data=new Float32Array(V.storage/Float32Array.BYTES_PER_ELEMENT),W.__offset=v,v+=V.storage}}}let C=v%D;return C>0&&(v+=D-C),w.__size=v,w.__cache={},this}function E(w){let B={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(B.boundary=4,B.storage=4):w.isVector2?(B.boundary=8,B.storage=8):w.isVector3||w.isColor?(B.boundary=16,B.storage=12):w.isVector4?(B.boundary=16,B.storage=16):w.isMatrix3?(B.boundary=48,B.storage=48):w.isMatrix4?(B.boundary=64,B.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),B}function p(w){let B=w.target;B.removeEventListener("dispose",p);let v=o.indexOf(B.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(i[B.id]),delete i[B.id],delete s[B.id]}function d(){for(let w in i)n.deleteBuffer(i[w]);o=[],i={},s={}}return{bind:a,update:c,dispose:d}}var bi=class{constructor(A={}){let{canvas:t=Lc(),context:e=null,depth:i=!0,stencil:s=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:l="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=A;this.isWebGLRenderer=!0;let h;if(e!==null){if(typeof WebGLRenderingContext<"u"&&e instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=e.getContextAttributes().alpha}else h=o;let m=new Uint32Array(4),E=new Int32Array(4),p=null,d=null,w=[],B=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Mt,this.toneMapping=Ee,this.toneMappingExposure=1;let v=this,D=!1,C=0,S=0,R=null,M=-1,_=null,b=new it,W=new it,z=null,Y=new UA(0),U=0,k=t.width,V=t.height,L=1,$=null,eA=null,dA=new it(0,0,k,V),BA=new it(0,0,k,V),bA=!1,H=new Un,j=!1,nA=!1,iA=new et,_A=new et,wA=new P,QA=new it,XA={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},PA=!1;function tt(){return R===null?L:1}let T=e;function rt(x,Z){return t.getContext(x,Z)}try{let x={alpha:!0,depth:i,stencil:s,antialias:r,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine","three.js r170"),t.addEventListener("webglcontextlost",q,!1),t.addEventListener("webglcontextrestored",lA,!1),t.addEventListener("webglcontextcreationerror",aA,!1),T===null){let Z="webgl2";if(T=rt(Z,x),T===null)throw rt(Z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(x){throw console.error("THREE.WebGLRenderer: "+x.message),x}let FA,LA,vA,KA,MA,y,g,F,J,K,X,EA,oA,hA,OA,AA,uA,yA,CA,fA,NA,DA,JA,I;function rA(){FA=new qh(T),FA.init(),DA=new If(T,FA),LA=new Gh(T,FA,A,DA),vA=new Cf(T,FA),LA.reverseDepthBuffer&&f&&vA.buffers.depth.setReversed(!0),KA=new $h(T),MA=new uf,y=new bf(T,FA,vA,MA,LA,DA,KA),g=new Wh(v),F=new Jh(v),J=new rl(T),JA=new zh(T,J),K=new Kh(T,J,KA,JA),X=new tu(T,K,J,KA),CA=new Au(T,LA,y),AA=new Vh(MA),EA=new hf(v,g,F,FA,LA,JA,AA),oA=new Rf(v,MA),hA=new pf,OA=new Mf(FA),yA=new kh(v,g,F,vA,X,h,a),uA=new Bf(v,X,LA),I=new Uf(T,KA,LA,vA),fA=new Hh(T,FA,KA),NA=new jh(T,FA,KA),KA.programs=EA.programs,v.capabilities=LA,v.extensions=FA,v.properties=MA,v.renderLists=hA,v.shadowMap=uA,v.state=vA,v.info=KA}rA();let G=new _r(v,T);this.xr=G,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let x=FA.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=FA.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(x){x!==void 0&&(L=x,this.setSize(k,V,!1))},this.getSize=function(x){return x.set(k,V)},this.setSize=function(x,Z,N=!0){if(G.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=x,V=Z,t.width=Math.floor(x*L),t.height=Math.floor(Z*L),N===!0&&(t.style.width=x+"px",t.style.height=Z+"px"),this.setViewport(0,0,x,Z)},this.getDrawingBufferSize=function(x){return x.set(k*L,V*L).floor()},this.setDrawingBufferSize=function(x,Z,N){k=x,V=Z,L=N,t.width=Math.floor(x*N),t.height=Math.floor(Z*N),this.setViewport(0,0,x,Z)},this.getCurrentViewport=function(x){return x.copy(b)},this.getViewport=function(x){return x.copy(dA)},this.setViewport=function(x,Z,N,O){x.isVector4?dA.set(x.x,x.y,x.z,x.w):dA.set(x,Z,N,O),vA.viewport(b.copy(dA).multiplyScalar(L).round())},this.getScissor=function(x){return x.copy(BA)},this.setScissor=function(x,Z,N,O){x.isVector4?BA.set(x.x,x.y,x.z,x.w):BA.set(x,Z,N,O),vA.scissor(W.copy(BA).multiplyScalar(L).round())},this.getScissorTest=function(){return bA},this.setScissorTest=function(x){vA.setScissorTest(bA=x)},this.setOpaqueSort=function(x){$=x},this.setTransparentSort=function(x){eA=x},this.getClearColor=function(x){return x.copy(yA.getClearColor())},this.setClearColor=function(){yA.setClearColor.apply(yA,arguments)},this.getClearAlpha=function(){return yA.getClearAlpha()},this.setClearAlpha=function(){yA.setClearAlpha.apply(yA,arguments)},this.clear=function(x=!0,Z=!0,N=!0){let O=0;if(x){let Q=!1;if(R!==null){let tA=R.texture.format;Q=tA===Or||tA===Nr||tA===Lr}if(Q){let tA=R.texture.type,cA=tA===se||tA===Re||tA===In||tA===ln||tA===Pr||tA===Fr,pA=yA.getClearColor(),mA=yA.getClearAlpha(),SA=pA.r,TA=pA.g,gA=pA.b;cA?(m[0]=SA,m[1]=TA,m[2]=gA,m[3]=mA,T.clearBufferuiv(T.COLOR,0,m)):(E[0]=SA,E[1]=TA,E[2]=gA,E[3]=mA,T.clearBufferiv(T.COLOR,0,E))}else O|=T.COLOR_BUFFER_BIT}Z&&(O|=T.DEPTH_BUFFER_BIT),N&&(O|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),T.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",q,!1),t.removeEventListener("webglcontextrestored",lA,!1),t.removeEventListener("webglcontextcreationerror",aA,!1),hA.dispose(),OA.dispose(),MA.dispose(),g.dispose(),F.dispose(),X.dispose(),JA.dispose(),I.dispose(),EA.dispose(),G.dispose(),G.removeEventListener("sessionstart",Yr),G.removeEventListener("sessionend",Xr),Me.stop()};function q(x){x.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function lA(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let x=KA.autoReset,Z=uA.enabled,N=uA.autoUpdate,O=uA.needsUpdate,Q=uA.type;rA(),KA.autoReset=x,uA.enabled=Z,uA.autoUpdate=N,uA.needsUpdate=O,uA.type=Q}function aA(x){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function IA(x){let Z=x.target;Z.removeEventListener("dispose",IA),nt(Z)}function nt(x){ut(x),MA.remove(x)}function ut(x){let Z=MA.get(x).programs;Z!==void 0&&(Z.forEach(function(N){EA.releaseProgram(N)}),x.isShaderMaterial&&EA.releaseShaderCache(x))}this.renderBufferDirect=function(x,Z,N,O,Q,tA){Z===null&&(Z=XA);let cA=Q.isMesh&&Q.matrixWorld.determinant()<0,pA=Qa(x,Z,N,O,Q);vA.setMaterial(O,cA);let mA=N.index,SA=1;if(O.wireframe===!0){if(mA=K.getWireframeAttribute(N),mA===void 0)return;SA=2}let TA=N.drawRange,gA=N.attributes.position,zA=TA.start*SA,qA=(TA.start+TA.count)*SA;tA!==null&&(zA=Math.max(zA,tA.start*SA),qA=Math.min(qA,(tA.start+tA.count)*SA)),mA!==null?(zA=Math.max(zA,0),qA=Math.min(qA,mA.count)):gA!=null&&(zA=Math.max(zA,0),qA=Math.min(qA,gA.count));let jA=qA-zA;if(jA<0||jA===1/0)return;JA.setup(Q,O,pA,N,mA);let _t,GA=fA;if(mA!==null&&(_t=J.get(mA),GA=NA,GA.setIndex(_t)),Q.isMesh)O.wireframe===!0?(vA.setLineWidth(O.wireframeLinewidth*tt()),GA.setMode(T.LINES)):GA.setMode(T.TRIANGLES);else if(Q.isLine){let xA=O.linewidth;xA===void 0&&(xA=1),vA.setLineWidth(xA*tt()),Q.isLineSegments?GA.setMode(T.LINES):Q.isLineLoop?GA.setMode(T.LINE_LOOP):GA.setMode(T.LINE_STRIP)}else Q.isPoints?GA.setMode(T.POINTS):Q.isSprite&&GA.setMode(T.TRIANGLES);if(Q.isBatchedMesh)if(Q._multiDrawInstances!==null)GA.renderMultiDrawInstances(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount,Q._multiDrawInstances);else if(FA.get("WEBGL_multi_draw"))GA.renderMultiDraw(Q._multiDrawStarts,Q._multiDrawCounts,Q._multiDrawCount);else{let xA=Q._multiDrawStarts,Xt=Q._multiDrawCounts,VA=Q._multiDrawCount,Qt=mA?J.get(mA).bytesPerElement:1,Ne=MA.get(O).currentProgram.getUniforms();for(let yt=0;yt<VA;yt++)Ne.setValue(T,"_gl_DrawID",yt),GA.render(xA[yt]/Qt,Xt[yt])}else if(Q.isInstancedMesh)GA.renderInstances(zA,jA,Q.count);else if(N.isInstancedBufferGeometry){let xA=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,Xt=Math.min(N.instanceCount,xA);GA.renderInstances(zA,jA,Xt)}else GA.render(zA,jA)};function WA(x,Z,N){x.transparent===!0&&x.side===Pt&&x.forceSinglePass===!1?(x.side=ht,x.needsUpdate=!0,On(x,Z,N),x.side=Ht,x.needsUpdate=!0,On(x,Z,N),x.side=Pt):On(x,Z,N)}this.compile=function(x,Z,N=null){N===null&&(N=x),d=OA.get(N),d.init(Z),B.push(d),N.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(d.pushLight(Q),Q.castShadow&&d.pushShadow(Q))}),x!==N&&x.traverseVisible(function(Q){Q.isLight&&Q.layers.test(Z.layers)&&(d.pushLight(Q),Q.castShadow&&d.pushShadow(Q))}),d.setupLights();let O=new Set;return x.traverse(function(Q){if(!(Q.isMesh||Q.isPoints||Q.isLine||Q.isSprite))return;let tA=Q.material;if(tA)if(Array.isArray(tA))for(let cA=0;cA<tA.length;cA++){let pA=tA[cA];WA(pA,N,Q),O.add(pA)}else WA(tA,N,Q),O.add(tA)}),B.pop(),d=null,O},this.compileAsync=function(x,Z,N=null){let O=this.compile(x,Z,N);return new Promise(Q=>{function tA(){if(O.forEach(function(cA){MA.get(cA).currentProgram.isReady()&&O.delete(cA)}),O.size===0){Q(x);return}setTimeout(tA,10)}FA.get("KHR_parallel_shader_compile")!==null?tA():setTimeout(tA,10)})};let Zt=null;function Yt(x){Zt&&Zt(x)}function Yr(){Me.stop()}function Xr(){Me.start()}let Me=new Ca;Me.setAnimationLoop(Yt),typeof self<"u"&&Me.setContext(self),this.setAnimationLoop=function(x){Zt=x,G.setAnimationLoop(x),x===null?Me.stop():Me.start()},G.addEventListener("sessionstart",Yr),G.addEventListener("sessionend",Xr),this.render=function(x,Z){if(Z!==void 0&&Z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),G.enabled===!0&&G.isPresenting===!0&&(G.cameraAutoUpdate===!0&&G.updateCamera(Z),Z=G.getCamera()),x.isScene===!0&&x.onBeforeRender(v,x,Z,R),d=OA.get(x,B.length),d.init(Z),B.push(d),_A.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),H.setFromProjectionMatrix(_A),nA=this.localClippingEnabled,j=AA.init(this.clippingPlanes,nA),p=hA.get(x,w.length),p.init(),w.push(p),G.enabled===!0&&G.isPresenting===!0){let tA=v.xr.getDepthSensingMesh();tA!==null&&Oi(tA,Z,-1/0,v.sortObjects)}Oi(x,Z,0,v.sortObjects),p.finish(),v.sortObjects===!0&&p.sort($,eA),PA=G.enabled===!1||G.isPresenting===!1||G.hasDepthSensing()===!1,PA&&yA.addToRenderList(p,x),this.info.render.frame++,j===!0&&AA.beginShadows();let N=d.state.shadowsArray;uA.render(N,x,Z),j===!0&&AA.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=p.opaque,Q=p.transmissive;if(d.setupLights(),Z.isArrayCamera){let tA=Z.cameras;if(Q.length>0)for(let cA=0,pA=tA.length;cA<pA;cA++){let mA=tA[cA];qr(O,Q,x,mA)}PA&&yA.render(x);for(let cA=0,pA=tA.length;cA<pA;cA++){let mA=tA[cA];Jr(p,x,mA,mA.viewport)}}else Q.length>0&&qr(O,Q,x,Z),PA&&yA.render(x),Jr(p,x,Z);R!==null&&(y.updateMultisampleRenderTarget(R),y.updateRenderTargetMipmap(R)),x.isScene===!0&&x.onAfterRender(v,x,Z),JA.resetDefaultState(),M=-1,_=null,B.pop(),B.length>0?(d=B[B.length-1],j===!0&&AA.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,w.pop(),w.length>0?p=w[w.length-1]:p=null};function Oi(x,Z,N,O){if(x.visible===!1)return;if(x.layers.test(Z.layers)){if(x.isGroup)N=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(Z);else if(x.isLight)d.pushLight(x),x.castShadow&&d.pushShadow(x);else if(x.isSprite){if(!x.frustumCulled||H.intersectsSprite(x)){O&&QA.setFromMatrixPosition(x.matrixWorld).applyMatrix4(_A);let cA=X.update(x),pA=x.material;pA.visible&&p.push(x,cA,pA,N,QA.z,null)}}else if((x.isMesh||x.isLine||x.isPoints)&&(!x.frustumCulled||H.intersectsObject(x))){let cA=X.update(x),pA=x.material;if(O&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),QA.copy(x.boundingSphere.center)):(cA.boundingSphere===null&&cA.computeBoundingSphere(),QA.copy(cA.boundingSphere.center)),QA.applyMatrix4(x.matrixWorld).applyMatrix4(_A)),Array.isArray(pA)){let mA=cA.groups;for(let SA=0,TA=mA.length;SA<TA;SA++){let gA=mA[SA],zA=pA[gA.materialIndex];zA&&zA.visible&&p.push(x,cA,zA,N,QA.z,gA)}}else pA.visible&&p.push(x,cA,pA,N,QA.z,null)}}let tA=x.children;for(let cA=0,pA=tA.length;cA<pA;cA++)Oi(tA[cA],Z,N,O)}function Jr(x,Z,N,O){let Q=x.opaque,tA=x.transmissive,cA=x.transparent;d.setupLightsView(N),j===!0&&AA.setGlobalState(v.clippingPlanes,N),O&&vA.viewport(b.copy(O)),Q.length>0&&Nn(Q,Z,N),tA.length>0&&Nn(tA,Z,N),cA.length>0&&Nn(cA,Z,N),vA.buffers.depth.setTest(!0),vA.buffers.depth.setMask(!0),vA.buffers.color.setMask(!0),vA.setPolygonOffset(!1)}function qr(x,Z,N,O){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[O.id]===void 0&&(d.state.transmissionRenderTarget[O.id]=new re(1,1,{generateMipmaps:!0,type:FA.has("EXT_color_buffer_half_float")||FA.has("EXT_color_buffer_float")?Ln:se,minFilter:De,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:kA.workingColorSpace}));let tA=d.state.transmissionRenderTarget[O.id],cA=O.viewport||b;tA.setSize(cA.z,cA.w);let pA=v.getRenderTarget();v.setRenderTarget(tA),v.getClearColor(Y),U=v.getClearAlpha(),U<1&&v.setClearColor(16777215,.5),v.clear(),PA&&yA.render(N);let mA=v.toneMapping;v.toneMapping=Ee;let SA=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),d.setupLightsView(O),j===!0&&AA.setGlobalState(v.clippingPlanes,O),Nn(x,N,O),y.updateMultisampleRenderTarget(tA),y.updateRenderTargetMipmap(tA),FA.has("WEBGL_multisampled_render_to_texture")===!1){let TA=!1;for(let gA=0,zA=Z.length;gA<zA;gA++){let qA=Z[gA],jA=qA.object,_t=qA.geometry,GA=qA.material,xA=qA.group;if(GA.side===Pt&&jA.layers.test(O.layers)){let Xt=GA.side;GA.side=ht,GA.needsUpdate=!0,Kr(jA,N,O,_t,GA,xA),GA.side=Xt,GA.needsUpdate=!0,TA=!0}}TA===!0&&(y.updateMultisampleRenderTarget(tA),y.updateRenderTargetMipmap(tA))}v.setRenderTarget(pA),v.setClearColor(Y,U),SA!==void 0&&(O.viewport=SA),v.toneMapping=mA}function Nn(x,Z,N){let O=Z.isScene===!0?Z.overrideMaterial:null;for(let Q=0,tA=x.length;Q<tA;Q++){let cA=x[Q],pA=cA.object,mA=cA.geometry,SA=O===null?cA.material:O,TA=cA.group;pA.layers.test(N.layers)&&Kr(pA,Z,N,mA,SA,TA)}}function Kr(x,Z,N,O,Q,tA){x.onBeforeRender(v,Z,N,O,Q,tA),x.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),Q.onBeforeRender(v,Z,N,O,x,tA),Q.transparent===!0&&Q.side===Pt&&Q.forceSinglePass===!1?(Q.side=ht,Q.needsUpdate=!0,v.renderBufferDirect(N,Z,O,Q,x,tA),Q.side=Ht,Q.needsUpdate=!0,v.renderBufferDirect(N,Z,O,Q,x,tA),Q.side=Pt):v.renderBufferDirect(N,Z,O,Q,x,tA),x.onAfterRender(v,Z,N,O,Q,tA)}function On(x,Z,N){Z.isScene!==!0&&(Z=XA);let O=MA.get(x),Q=d.state.lights,tA=d.state.shadowsArray,cA=Q.state.version,pA=EA.getParameters(x,Q.state,tA,Z,N),mA=EA.getProgramCacheKey(pA),SA=O.programs;O.environment=x.isMeshStandardMaterial?Z.environment:null,O.fog=Z.fog,O.envMap=(x.isMeshStandardMaterial?F:g).get(x.envMap||O.environment),O.envMapRotation=O.environment!==null&&x.envMap===null?Z.environmentRotation:x.envMapRotation,SA===void 0&&(x.addEventListener("dispose",IA),SA=new Map,O.programs=SA);let TA=SA.get(mA);if(TA!==void 0){if(O.currentProgram===TA&&O.lightsStateVersion===cA)return $r(x,pA),TA}else pA.uniforms=EA.getUniforms(x),x.onBeforeCompile(pA,v),TA=EA.acquireProgram(pA,mA),SA.set(mA,TA),O.uniforms=pA.uniforms;let gA=O.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(gA.clippingPlanes=AA.uniform),$r(x,pA),O.needsLights=Ra(x),O.lightsStateVersion=cA,O.needsLights&&(gA.ambientLightColor.value=Q.state.ambient,gA.lightProbe.value=Q.state.probe,gA.directionalLights.value=Q.state.directional,gA.directionalLightShadows.value=Q.state.directionalShadow,gA.spotLights.value=Q.state.spot,gA.spotLightShadows.value=Q.state.spotShadow,gA.rectAreaLights.value=Q.state.rectArea,gA.ltc_1.value=Q.state.rectAreaLTC1,gA.ltc_2.value=Q.state.rectAreaLTC2,gA.pointLights.value=Q.state.point,gA.pointLightShadows.value=Q.state.pointShadow,gA.hemisphereLights.value=Q.state.hemi,gA.directionalShadowMap.value=Q.state.directionalShadowMap,gA.directionalShadowMatrix.value=Q.state.directionalShadowMatrix,gA.spotShadowMap.value=Q.state.spotShadowMap,gA.spotLightMatrix.value=Q.state.spotLightMatrix,gA.spotLightMap.value=Q.state.spotLightMap,gA.pointShadowMap.value=Q.state.pointShadowMap,gA.pointShadowMatrix.value=Q.state.pointShadowMatrix),O.currentProgram=TA,O.uniformsList=null,TA}function jr(x){if(x.uniformsList===null){let Z=x.currentProgram.getUniforms();x.uniformsList=rn.seqWithValue(Z.seq,x.uniforms)}return x.uniformsList}function $r(x,Z){let N=MA.get(x);N.outputColorSpace=Z.outputColorSpace,N.batching=Z.batching,N.batchingColor=Z.batchingColor,N.instancing=Z.instancing,N.instancingColor=Z.instancingColor,N.instancingMorph=Z.instancingMorph,N.skinning=Z.skinning,N.morphTargets=Z.morphTargets,N.morphNormals=Z.morphNormals,N.morphColors=Z.morphColors,N.morphTargetsCount=Z.morphTargetsCount,N.numClippingPlanes=Z.numClippingPlanes,N.numIntersection=Z.numClipIntersection,N.vertexAlphas=Z.vertexAlphas,N.vertexTangents=Z.vertexTangents,N.toneMapping=Z.toneMapping}function Qa(x,Z,N,O,Q){Z.isScene!==!0&&(Z=XA),y.resetTextureUnits();let tA=Z.fog,cA=O.isMeshStandardMaterial?Z.environment:null,pA=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:pn,mA=(O.isMeshStandardMaterial?F:g).get(O.envMap||cA),SA=O.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,TA=!!N.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),gA=!!N.morphAttributes.position,zA=!!N.morphAttributes.normal,qA=!!N.morphAttributes.color,jA=Ee;O.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(jA=v.toneMapping);let _t=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,GA=_t!==void 0?_t.length:0,xA=MA.get(O),Xt=d.state.lights;if(j===!0&&(nA===!0||x!==_)){let bt=x===_&&O.id===M;AA.setState(O,x,bt)}let VA=!1;O.version===xA.__version?(xA.needsLights&&xA.lightsStateVersion!==Xt.state.version||xA.outputColorSpace!==pA||Q.isBatchedMesh&&xA.batching===!1||!Q.isBatchedMesh&&xA.batching===!0||Q.isBatchedMesh&&xA.batchingColor===!0&&Q.colorTexture===null||Q.isBatchedMesh&&xA.batchingColor===!1&&Q.colorTexture!==null||Q.isInstancedMesh&&xA.instancing===!1||!Q.isInstancedMesh&&xA.instancing===!0||Q.isSkinnedMesh&&xA.skinning===!1||!Q.isSkinnedMesh&&xA.skinning===!0||Q.isInstancedMesh&&xA.instancingColor===!0&&Q.instanceColor===null||Q.isInstancedMesh&&xA.instancingColor===!1&&Q.instanceColor!==null||Q.isInstancedMesh&&xA.instancingMorph===!0&&Q.morphTexture===null||Q.isInstancedMesh&&xA.instancingMorph===!1&&Q.morphTexture!==null||xA.envMap!==mA||O.fog===!0&&xA.fog!==tA||xA.numClippingPlanes!==void 0&&(xA.numClippingPlanes!==AA.numPlanes||xA.numIntersection!==AA.numIntersection)||xA.vertexAlphas!==SA||xA.vertexTangents!==TA||xA.morphTargets!==gA||xA.morphNormals!==zA||xA.morphColors!==qA||xA.toneMapping!==jA||xA.morphTargetsCount!==GA)&&(VA=!0):(VA=!0,xA.__version=O.version);let Qt=xA.currentProgram;VA===!0&&(Qt=On(O,Z,Q));let Ne=!1,yt=!1,En=!1,$A=Qt.getUniforms(),Ot=xA.uniforms;if(vA.useProgram(Qt.program)&&(Ne=!0,yt=!0,En=!0),O.id!==M&&(M=O.id,yt=!0),Ne||_!==x){vA.buffers.depth.getReversed()?(iA.copy(x.projectionMatrix),Oc(iA),kc(iA),$A.setValue(T,"projectionMatrix",iA)):$A.setValue(T,"projectionMatrix",x.projectionMatrix),$A.setValue(T,"viewMatrix",x.matrixWorldInverse);let oe=$A.map.cameraPosition;oe!==void 0&&oe.setValue(T,wA.setFromMatrixPosition(x.matrixWorld)),LA.logarithmicDepthBuffer&&$A.setValue(T,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&$A.setValue(T,"isOrthographic",x.isOrthographicCamera===!0),_!==x&&(_=x,yt=!0,En=!0)}if(Q.isSkinnedMesh){$A.setOptional(T,Q,"bindMatrix"),$A.setOptional(T,Q,"bindMatrixInverse");let bt=Q.skeleton;bt&&(bt.boneTexture===null&&bt.computeBoneTexture(),$A.setValue(T,"boneTexture",bt.boneTexture,y))}Q.isBatchedMesh&&($A.setOptional(T,Q,"batchingTexture"),$A.setValue(T,"batchingTexture",Q._matricesTexture,y),$A.setOptional(T,Q,"batchingIdTexture"),$A.setValue(T,"batchingIdTexture",Q._indirectTexture,y),$A.setOptional(T,Q,"batchingColorTexture"),Q._colorsTexture!==null&&$A.setValue(T,"batchingColorTexture",Q._colorsTexture,y));let xn=N.morphAttributes;if((xn.position!==void 0||xn.normal!==void 0||xn.color!==void 0)&&CA.update(Q,N,Qt),(yt||xA.receiveShadow!==Q.receiveShadow)&&(xA.receiveShadow=Q.receiveShadow,$A.setValue(T,"receiveShadow",Q.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(Ot.envMap.value=mA,Ot.flipEnvMap.value=mA.isCubeTexture&&mA.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&Z.environment!==null&&(Ot.envMapIntensity.value=Z.environmentIntensity),yt&&($A.setValue(T,"toneMappingExposure",v.toneMappingExposure),xA.needsLights&&Da(Ot,En),tA&&O.fog===!0&&oA.refreshFogUniforms(Ot,tA),oA.refreshMaterialUniforms(Ot,O,L,V,d.state.transmissionRenderTarget[x.id]),rn.upload(T,jr(xA),Ot,y)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(rn.upload(T,jr(xA),Ot,y),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&$A.setValue(T,"center",Q.center),$A.setValue(T,"modelViewMatrix",Q.modelViewMatrix),$A.setValue(T,"normalMatrix",Q.normalMatrix),$A.setValue(T,"modelMatrix",Q.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let bt=O.uniformsGroups;for(let oe=0,ae=bt.length;oe<ae;oe++){let Ao=bt[oe];I.update(Ao,Qt),I.bind(Ao,Qt)}}return Qt}function Da(x,Z){x.ambientLightColor.needsUpdate=Z,x.lightProbe.needsUpdate=Z,x.directionalLights.needsUpdate=Z,x.directionalLightShadows.needsUpdate=Z,x.pointLights.needsUpdate=Z,x.pointLightShadows.needsUpdate=Z,x.spotLights.needsUpdate=Z,x.spotLightShadows.needsUpdate=Z,x.rectAreaLights.needsUpdate=Z,x.hemisphereLights.needsUpdate=Z}function Ra(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(x,Z,N){MA.get(x.texture).__webglTexture=Z,MA.get(x.depthTexture).__webglTexture=N;let O=MA.get(x);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=N===void 0,O.__autoAllocateDepthBuffer||FA.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(x,Z){let N=MA.get(x);N.__webglFramebuffer=Z,N.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(x,Z=0,N=0){R=x,C=Z,S=N;let O=!0,Q=null,tA=!1,cA=!1;if(x){let mA=MA.get(x);if(mA.__useDefaultFramebuffer!==void 0)vA.bindFramebuffer(T.FRAMEBUFFER,null),O=!1;else if(mA.__webglFramebuffer===void 0)y.setupRenderTarget(x);else if(mA.__hasExternalTextures)y.rebindTextures(x,MA.get(x.texture).__webglTexture,MA.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let gA=x.depthTexture;if(mA.__boundDepthTexture!==gA){if(gA!==null&&MA.has(gA)&&(x.width!==gA.image.width||x.height!==gA.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");y.setupDepthRenderbuffer(x)}}let SA=x.texture;(SA.isData3DTexture||SA.isDataArrayTexture||SA.isCompressedArrayTexture)&&(cA=!0);let TA=MA.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(TA[Z])?Q=TA[Z][N]:Q=TA[Z],tA=!0):x.samples>0&&y.useMultisampledRTT(x)===!1?Q=MA.get(x).__webglMultisampledFramebuffer:Array.isArray(TA)?Q=TA[N]:Q=TA,b.copy(x.viewport),W.copy(x.scissor),z=x.scissorTest}else b.copy(dA).multiplyScalar(L).floor(),W.copy(BA).multiplyScalar(L).floor(),z=bA;if(vA.bindFramebuffer(T.FRAMEBUFFER,Q)&&O&&vA.drawBuffers(x,Q),vA.viewport(b),vA.scissor(W),vA.setScissorTest(z),tA){let mA=MA.get(x.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+Z,mA.__webglTexture,N)}else if(cA){let mA=MA.get(x.texture),SA=Z||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,mA.__webglTexture,N||0,SA)}M=-1},this.readRenderTargetPixels=function(x,Z,N,O,Q,tA,cA){if(!(x&&x.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pA=MA.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&cA!==void 0&&(pA=pA[cA]),pA){vA.bindFramebuffer(T.FRAMEBUFFER,pA);try{let mA=x.texture,SA=mA.format,TA=mA.type;if(!LA.textureFormatReadable(SA)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!LA.textureTypeReadable(TA)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=x.width-O&&N>=0&&N<=x.height-Q&&T.readPixels(Z,N,O,Q,DA.convert(SA),DA.convert(TA),tA)}finally{let mA=R!==null?MA.get(R).__webglFramebuffer:null;vA.bindFramebuffer(T.FRAMEBUFFER,mA)}}},this.readRenderTargetPixelsAsync=async function(x,Z,N,O,Q,tA,cA){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pA=MA.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&cA!==void 0&&(pA=pA[cA]),pA){let mA=x.texture,SA=mA.format,TA=mA.type;if(!LA.textureFormatReadable(SA))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!LA.textureTypeReadable(TA))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(Z>=0&&Z<=x.width-O&&N>=0&&N<=x.height-Q){vA.bindFramebuffer(T.FRAMEBUFFER,pA);let gA=T.createBuffer();T.bindBuffer(T.PIXEL_PACK_BUFFER,gA),T.bufferData(T.PIXEL_PACK_BUFFER,tA.byteLength,T.STREAM_READ),T.readPixels(Z,N,O,Q,DA.convert(SA),DA.convert(TA),0);let zA=R!==null?MA.get(R).__webglFramebuffer:null;vA.bindFramebuffer(T.FRAMEBUFFER,zA);let qA=T.fenceSync(T.SYNC_GPU_COMMANDS_COMPLETE,0);return T.flush(),await Nc(T,qA,4),T.bindBuffer(T.PIXEL_PACK_BUFFER,gA),T.getBufferSubData(T.PIXEL_PACK_BUFFER,0,tA),T.deleteBuffer(gA),T.deleteSync(qA),tA}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(x,Z=null,N=0){x.isTexture!==!0&&(Bn("WebGLRenderer: copyFramebufferToTexture function signature has changed."),Z=arguments[0]||null,x=arguments[1]);let O=Math.pow(2,-N),Q=Math.floor(x.image.width*O),tA=Math.floor(x.image.height*O),cA=Z!==null?Z.x:0,pA=Z!==null?Z.y:0;y.setTexture2D(x,0),T.copyTexSubImage2D(T.TEXTURE_2D,N,0,0,cA,pA,Q,tA),vA.unbindTexture()},this.copyTextureToTexture=function(x,Z,N=null,O=null,Q=0){x.isTexture!==!0&&(Bn("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,x=arguments[1],Z=arguments[2],Q=arguments[3]||0,N=null);let tA,cA,pA,mA,SA,TA,gA,zA,qA,jA=x.isCompressedTexture?x.mipmaps[Q]:x.image;N!==null?(tA=N.max.x-N.min.x,cA=N.max.y-N.min.y,pA=N.isBox3?N.max.z-N.min.z:1,mA=N.min.x,SA=N.min.y,TA=N.isBox3?N.min.z:0):(tA=jA.width,cA=jA.height,pA=jA.depth||1,mA=0,SA=0,TA=0),O!==null?(gA=O.x,zA=O.y,qA=O.z):(gA=0,zA=0,qA=0);let _t=DA.convert(Z.format),GA=DA.convert(Z.type),xA;Z.isData3DTexture?(y.setTexture3D(Z,0),xA=T.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(y.setTexture2DArray(Z,0),xA=T.TEXTURE_2D_ARRAY):(y.setTexture2D(Z,0),xA=T.TEXTURE_2D),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,Z.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,Z.unpackAlignment);let Xt=T.getParameter(T.UNPACK_ROW_LENGTH),VA=T.getParameter(T.UNPACK_IMAGE_HEIGHT),Qt=T.getParameter(T.UNPACK_SKIP_PIXELS),Ne=T.getParameter(T.UNPACK_SKIP_ROWS),yt=T.getParameter(T.UNPACK_SKIP_IMAGES);T.pixelStorei(T.UNPACK_ROW_LENGTH,jA.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,jA.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,mA),T.pixelStorei(T.UNPACK_SKIP_ROWS,SA),T.pixelStorei(T.UNPACK_SKIP_IMAGES,TA);let En=x.isDataArrayTexture||x.isData3DTexture,$A=Z.isDataArrayTexture||Z.isData3DTexture;if(x.isRenderTargetTexture||x.isDepthTexture){let Ot=MA.get(x),xn=MA.get(Z),bt=MA.get(Ot.__renderTarget),oe=MA.get(xn.__renderTarget);vA.bindFramebuffer(T.READ_FRAMEBUFFER,bt.__webglFramebuffer),vA.bindFramebuffer(T.DRAW_FRAMEBUFFER,oe.__webglFramebuffer);for(let ae=0;ae<pA;ae++)En&&T.framebufferTextureLayer(T.READ_FRAMEBUFFER,T.COLOR_ATTACHMENT0,MA.get(x).__webglTexture,Q,TA+ae),x.isDepthTexture?($A&&T.framebufferTextureLayer(T.DRAW_FRAMEBUFFER,T.COLOR_ATTACHMENT0,MA.get(Z).__webglTexture,Q,qA+ae),T.blitFramebuffer(mA,SA,tA,cA,gA,zA,tA,cA,T.DEPTH_BUFFER_BIT,T.NEAREST)):$A?T.copyTexSubImage3D(xA,Q,gA,zA,qA+ae,mA,SA,tA,cA):T.copyTexSubImage2D(xA,Q,gA,zA,qA+ae,mA,SA,tA,cA);vA.bindFramebuffer(T.READ_FRAMEBUFFER,null),vA.bindFramebuffer(T.DRAW_FRAMEBUFFER,null)}else $A?x.isDataTexture||x.isData3DTexture?T.texSubImage3D(xA,Q,gA,zA,qA,tA,cA,pA,_t,GA,jA.data):Z.isCompressedArrayTexture?T.compressedTexSubImage3D(xA,Q,gA,zA,qA,tA,cA,pA,_t,jA.data):T.texSubImage3D(xA,Q,gA,zA,qA,tA,cA,pA,_t,GA,jA):x.isDataTexture?T.texSubImage2D(T.TEXTURE_2D,Q,gA,zA,tA,cA,_t,GA,jA.data):x.isCompressedTexture?T.compressedTexSubImage2D(T.TEXTURE_2D,Q,gA,zA,jA.width,jA.height,_t,jA.data):T.texSubImage2D(T.TEXTURE_2D,Q,gA,zA,tA,cA,_t,GA,jA);T.pixelStorei(T.UNPACK_ROW_LENGTH,Xt),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,VA),T.pixelStorei(T.UNPACK_SKIP_PIXELS,Qt),T.pixelStorei(T.UNPACK_SKIP_ROWS,Ne),T.pixelStorei(T.UNPACK_SKIP_IMAGES,yt),Q===0&&Z.generateMipmaps&&T.generateMipmap(xA),vA.unbindTexture()},this.copyTextureToTexture3D=function(x,Z,N=null,O=null,Q=0){return x.isTexture!==!0&&(Bn("WebGLRenderer: copyTextureToTexture3D function signature has changed."),N=arguments[0]||null,O=arguments[1]||null,x=arguments[2],Z=arguments[3],Q=arguments[4]||0),Bn('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(x,Z,N,O,Q)},this.initRenderTarget=function(x){MA.get(x).__webglFramebuffer===void 0&&y.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?y.setTextureCube(x,0):x.isData3DTexture?y.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?y.setTexture2DArray(x,0):y.setTexture2D(x,0),vA.unbindTexture()},this.resetState=function(){C=0,S=0,R=null,vA.reset(),JA.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ne}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(A){this._outputColorSpace=A;let t=this.getContext();t.drawingBufferColorspace=kA._getDrawingBufferColorSpace(A),t.unpackColorSpace=kA._getUnpackColorSpace()}};var Ii=class extends xt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gt,this.environmentIntensity=1,this.environmentRotation=new Gt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(A,t){return super.copy(A,t),A.background!==null&&(this.background=A.background.clone()),A.environment!==null&&(this.environment=A.environment.clone()),A.fog!==null&&(this.fog=A.fog.clone()),this.backgroundBlurriness=A.backgroundBlurriness,this.backgroundIntensity=A.backgroundIntensity,this.backgroundRotation.copy(A.backgroundRotation),this.environmentIntensity=A.environmentIntensity,this.environmentRotation.copy(A.environmentRotation),A.overrideMaterial!==null&&(this.overrideMaterial=A.overrideMaterial.clone()),this.matrixAutoUpdate=A.matrixAutoUpdate,this}toJSON(A){let t=super.toJSON(A);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Mr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(A,t){let e=this.getUtoTmapping(A);return this.getPoint(e,t)}getPoints(A=5){let t=[];for(let e=0;e<=A;e++)t.push(this.getPoint(e/A));return t}getSpacedPoints(A=5){let t=[];for(let e=0;e<=A;e++)t.push(this.getPointAt(e/A));return t}getLength(){let A=this.getLengths();return A[A.length-1]}getLengths(A=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===A+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],e,i=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=A;o++)e=this.getPoint(o/A),s+=e.distanceTo(i),t.push(s),i=e;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(A,t){let e=this.getLengths(),i=0,s=e.length,o;t?o=t:o=A*e[s-1];let r=0,a=s-1,c;for(;r<=a;)if(i=Math.floor(r+(a-r)/2),c=e[i]-o,c<0)r=i+1;else if(c>0)a=i-1;else{a=i;break}if(i=a,e[i]===o)return i/(s-1);let l=e[i],f=e[i+1]-l,h=(o-l)/f;return(i+h)/(s-1)}getTangent(A,t){let i=A-1e-4,s=A+1e-4;i<0&&(i=0),s>1&&(s=1);let o=this.getPoint(i),r=this.getPoint(s),a=t||(o.isVector2?new HA:new P);return a.copy(r).sub(o).normalize(),a}getTangentAt(A,t){let e=this.getUtoTmapping(A);return this.getTangent(e,t)}computeFrenetFrames(A,t){let e=new P,i=[],s=[],o=[],r=new P,a=new et;for(let h=0;h<=A;h++){let m=h/A;i[h]=this.getTangentAt(m,new P)}s[0]=new P,o[0]=new P;let c=Number.MAX_VALUE,l=Math.abs(i[0].x),u=Math.abs(i[0].y),f=Math.abs(i[0].z);l<=c&&(c=l,e.set(1,0,0)),u<=c&&(c=u,e.set(0,1,0)),f<=c&&e.set(0,0,1),r.crossVectors(i[0],e).normalize(),s[0].crossVectors(i[0],r),o[0].crossVectors(i[0],s[0]);for(let h=1;h<=A;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),r.crossVectors(i[h-1],i[h]),r.length()>Number.EPSILON){r.normalize();let m=Math.acos(dt(i[h-1].dot(i[h]),-1,1));s[h].applyMatrix4(a.makeRotationAxis(r,m))}o[h].crossVectors(i[h],s[h])}if(t===!0){let h=Math.acos(dt(s[0].dot(s[A]),-1,1));h/=A,i[0].dot(r.crossVectors(s[0],s[A]))>0&&(h=-h);for(let m=1;m<=A;m++)s[m].applyMatrix4(a.makeRotationAxis(i[m],h*m)),o[m].crossVectors(i[m],s[m])}return{tangents:i,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}toJSON(){let A={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return A.arcLengthDivisions=this.arcLengthDivisions,A.type=this.type,A}fromJSON(A){return this.arcLengthDivisions=A.arcLengthDivisions,this}};function Hr(){let n=0,A=0,t=0,e=0;function i(s,o,r,a){n=s,A=r,t=-3*s+3*o-2*r-a,e=2*s-2*o+r+a}return{initCatmullRom:function(s,o,r,a,c){i(o,r,c*(r-s),c*(a-o))},initNonuniformCatmullRom:function(s,o,r,a,c,l,u){let f=(o-s)/c-(r-s)/(c+l)+(r-o)/l,h=(r-o)/l-(a-o)/(l+u)+(a-r)/u;f*=l,h*=l,i(o,r,f,h)},calc:function(s){let o=s*s,r=o*s;return n+A*s+t*o+e*r}}}var ai=new P,ps=new Hr,ms=new Hr,gs=new Hr,Ti=class extends Mr{constructor(A=[],t=!1,e="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=A,this.closed=t,this.curveType=e,this.tension=i}getPoint(A,t=new P){let e=t,i=this.points,s=i.length,o=(s-(this.closed?0:1))*A,r=Math.floor(o),a=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/s)+1)*s:a===0&&r===s-1&&(r=s-2,a=1);let c,l;this.closed||r>0?c=i[(r-1)%s]:(ai.subVectors(i[0],i[1]).add(i[0]),c=ai);let u=i[r%s],f=i[(r+1)%s];if(this.closed||r+2<s?l=i[(r+2)%s]:(ai.subVectors(i[s-1],i[s-2]).add(i[s-1]),l=ai),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),h),E=Math.pow(u.distanceToSquared(f),h),p=Math.pow(f.distanceToSquared(l),h);E<1e-4&&(E=1),m<1e-4&&(m=E),p<1e-4&&(p=E),ps.initNonuniformCatmullRom(c.x,u.x,f.x,l.x,m,E,p),ms.initNonuniformCatmullRom(c.y,u.y,f.y,l.y,m,E,p),gs.initNonuniformCatmullRom(c.z,u.z,f.z,l.z,m,E,p)}else this.curveType==="catmullrom"&&(ps.initCatmullRom(c.x,u.x,f.x,l.x,this.tension),ms.initCatmullRom(c.y,u.y,f.y,l.y,this.tension),gs.initCatmullRom(c.z,u.z,f.z,l.z,this.tension));return e.set(ps.calc(a),ms.calc(a),gs.calc(a)),e}copy(A){super.copy(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(i.clone())}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}toJSON(){let A=super.toJSON();A.points=[];for(let t=0,e=this.points.length;t<e;t++){let i=this.points[t];A.points.push(i.toArray())}return A.closed=this.closed,A.curveType=this.curveType,A.tension=this.tension,A}fromJSON(A){super.fromJSON(A),this.points=[];for(let t=0,e=A.points.length;t<e;t++){let i=A.points[t];this.points.push(new P().fromArray(i))}return this.closed=A.closed,this.curveType=A.curveType,this.tension=A.tension,this}};var Pn=class extends Pe{static get type(){return"MeshStandardMaterial"}constructor(A){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new UA(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new UA(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ma,this.normalScale=new HA(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(A)}copy(A){return super.copy(A),this.defines={STANDARD:""},this.color.copy(A.color),this.roughness=A.roughness,this.metalness=A.metalness,this.map=A.map,this.lightMap=A.lightMap,this.lightMapIntensity=A.lightMapIntensity,this.aoMap=A.aoMap,this.aoMapIntensity=A.aoMapIntensity,this.emissive.copy(A.emissive),this.emissiveMap=A.emissiveMap,this.emissiveIntensity=A.emissiveIntensity,this.bumpMap=A.bumpMap,this.bumpScale=A.bumpScale,this.normalMap=A.normalMap,this.normalMapType=A.normalMapType,this.normalScale.copy(A.normalScale),this.displacementMap=A.displacementMap,this.displacementScale=A.displacementScale,this.displacementBias=A.displacementBias,this.roughnessMap=A.roughnessMap,this.metalnessMap=A.metalnessMap,this.alphaMap=A.alphaMap,this.envMap=A.envMap,this.envMapRotation.copy(A.envMapRotation),this.envMapIntensity=A.envMapIntensity,this.wireframe=A.wireframe,this.wireframeLinewidth=A.wireframeLinewidth,this.wireframeLinecap=A.wireframeLinecap,this.wireframeLinejoin=A.wireframeLinejoin,this.flatShading=A.flatShading,this.fog=A.fog,this}};function ci(n,A,t){return!n||!t&&n.constructor===A?n:typeof A.BYTES_PER_ELEMENT=="number"?new A(n):Array.prototype.slice.call(n)}function Pf(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var fn=class{constructor(A,t,e,i){this.parameterPositions=A,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(e),this.sampleValues=t,this.valueSize=e,this.settings=null,this.DefaultSettings_={}}evaluate(A){let t=this.parameterPositions,e=this._cachedIndex,i=t[e],s=t[e-1];e:{A:{let o;t:{n:if(!(A<i)){for(let r=e+2;;){if(i===void 0){if(A<s)break n;return e=t.length,this._cachedIndex=e,this.copySampleValue_(e-1)}if(e===r)break;if(s=i,i=t[++e],A<i)break A}o=t.length;break t}if(!(A>=s)){let r=t[1];A<r&&(e=2,s=r);for(let a=e-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(e===a)break;if(i=s,s=t[--e-1],A>=s)break A}o=e,e=0;break t}break e}for(;e<o;){let r=e+o>>>1;A<t[r]?o=r:e=r+1}if(i=t[e],s=t[e-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return e=t.length,this._cachedIndex=e,this.copySampleValue_(e-1)}this._cachedIndex=e,this.intervalChanged_(e,s,i)}return this.interpolate_(e,s,A,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(A){let t=this.resultBuffer,e=this.sampleValues,i=this.valueSize,s=A*i;for(let o=0;o!==i;++o)t[o]=e[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},vr=class extends fn{constructor(A,t,e,i){super(A,t,e,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:so,endingEnd:so}}intervalChanged_(A,t,e){let i=this.parameterPositions,s=A-2,o=A+1,r=i[s],a=i[o];if(r===void 0)switch(this.getSettings_().endingStart){case ro:s=A,r=2*t-e;break;case oo:s=i.length-2,r=t+i[s]-i[s+1];break;default:s=A,r=e}if(a===void 0)switch(this.getSettings_().endingEnd){case ro:o=A,a=2*e-t;break;case oo:o=1,a=e+i[1]-i[0];break;default:o=A-1,a=t}let c=(e-t)*.5,l=this.valueSize;this._weightPrev=c/(t-r),this._weightNext=c/(a-e),this._offsetPrev=s*l,this._offsetNext=o*l}interpolate_(A,t,e,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,a=A*r,c=a-r,l=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,h=this._weightNext,m=(e-t)/(i-t),E=m*m,p=E*m,d=-f*p+2*f*E-f*m,w=(1+f)*p+(-1.5-2*f)*E+(-.5+f)*m+1,B=(-1-h)*p+(1.5+h)*E+.5*m,v=h*p-h*E;for(let D=0;D!==r;++D)s[D]=d*o[l+D]+w*o[c+D]+B*o[a+D]+v*o[u+D];return s}},yr=class extends fn{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A,t,e,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,a=A*r,c=a-r,l=(e-t)/(i-t),u=1-l;for(let f=0;f!==r;++f)s[f]=o[c+f]*u+o[a+f]*l;return s}},Br=class extends fn{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A){return this.copySampleValue_(A-1)}},Nt=class{constructor(A,t,e,i){if(A===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+A);this.name=A,this.times=ci(t,this.TimeBufferType),this.values=ci(e,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(A){let t=A.constructor,e;if(t.toJSON!==this.toJSON)e=t.toJSON(A);else{e={name:A.name,times:ci(A.times,Array),values:ci(A.values,Array)};let i=A.getInterpolation();i!==A.DefaultInterpolation&&(e.interpolation=i)}return e.type=A.ValueTypeName,e}InterpolantFactoryMethodDiscrete(A){return new Br(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodLinear(A){return new yr(this.times,this.values,this.getValueSize(),A)}InterpolantFactoryMethodSmooth(A){return new vr(this.times,this.values,this.getValueSize(),A)}setInterpolation(A){let t;switch(A){case pi:t=this.InterpolantFactoryMethodDiscrete;break;case ir:t=this.InterpolantFactoryMethodLinear;break;case zi:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let e="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(A!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(e);return console.warn("THREE.KeyframeTrack:",e),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pi;case this.InterpolantFactoryMethodLinear:return ir;case this.InterpolantFactoryMethodSmooth:return zi}}getValueSize(){return this.values.length/this.times.length}shift(A){if(A!==0){let t=this.times;for(let e=0,i=t.length;e!==i;++e)t[e]+=A}return this}scale(A){if(A!==1){let t=this.times;for(let e=0,i=t.length;e!==i;++e)t[e]*=A}return this}trim(A,t){let e=this.times,i=e.length,s=0,o=i-1;for(;s!==i&&e[s]<A;)++s;for(;o!==-1&&e[o]>t;)--o;if(++o,s!==0||o!==i){s>=o&&(o=Math.max(o,1),s=o-1);let r=this.getValueSize();this.times=e.slice(s,o),this.values=this.values.slice(s*r,o*r)}return this}validate(){let A=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),A=!1);let e=this.times,i=this.values,s=e.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),A=!1);let o=null;for(let r=0;r!==s;r++){let a=e[r];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,r,a),A=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,r,a,o),A=!1;break}o=a}if(i!==void 0&&Pf(i))for(let r=0,a=i.length;r!==a;++r){let c=i[r];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,r,c),A=!1;break}}return A}optimize(){let A=this.times.slice(),t=this.values.slice(),e=this.getValueSize(),i=this.getInterpolation()===zi,s=A.length-1,o=1;for(let r=1;r<s;++r){let a=!1,c=A[r],l=A[r+1];if(c!==l&&(r!==1||c!==A[0]))if(i)a=!0;else{let u=r*e,f=u-e,h=u+e;for(let m=0;m!==e;++m){let E=t[u+m];if(E!==t[f+m]||E!==t[h+m]){a=!0;break}}}if(a){if(r!==o){A[o]=A[r];let u=r*e,f=o*e;for(let h=0;h!==e;++h)t[f+h]=t[u+h]}++o}}if(s>0){A[o]=A[s];for(let r=s*e,a=o*e,c=0;c!==e;++c)t[a+c]=t[r+c];++o}return o!==A.length?(this.times=A.slice(0,o),this.values=t.slice(0,o*e)):(this.times=A,this.values=t),this}clone(){let A=this.times.slice(),t=this.values.slice(),e=this.constructor,i=new e(this.name,A,t);return i.createInterpolant=this.createInterpolant,i}};Nt.prototype.TimeBufferType=Float32Array;Nt.prototype.ValueBufferType=Float32Array;Nt.prototype.DefaultInterpolation=ir;var Fe=class extends Nt{constructor(A,t,e){super(A,t,e)}};Fe.prototype.ValueTypeName="bool";Fe.prototype.ValueBufferType=Array;Fe.prototype.DefaultInterpolation=pi;Fe.prototype.InterpolantFactoryMethodLinear=void 0;Fe.prototype.InterpolantFactoryMethodSmooth=void 0;var wr=class extends Nt{};wr.prototype.ValueTypeName="color";var Cr=class extends Nt{};Cr.prototype.ValueTypeName="number";var Sr=class extends fn{constructor(A,t,e,i){super(A,t,e,i)}interpolate_(A,t,e,i){let s=this.resultBuffer,o=this.sampleValues,r=this.valueSize,a=(e-t)/(i-t),c=A*r;for(let l=c+r;c!==l;c+=4)_e.slerpFlat(s,0,o,c-r,o,c,a);return s}},Zi=class extends Nt{InterpolantFactoryMethodLinear(A){return new Sr(this.times,this.values,this.getValueSize(),A)}};Zi.prototype.ValueTypeName="quaternion";Zi.prototype.InterpolantFactoryMethodSmooth=void 0;var Le=class extends Nt{constructor(A,t,e){super(A,t,e)}};Le.prototype.ValueTypeName="string";Le.prototype.ValueBufferType=Array;Le.prototype.DefaultInterpolation=pi;Le.prototype.InterpolantFactoryMethodLinear=void 0;Le.prototype.InterpolantFactoryMethodSmooth=void 0;var br=class extends Nt{};br.prototype.ValueTypeName="vector";var na={enabled:!1,files:{},add:function(n,A){this.enabled!==!1&&(this.files[n]=A)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}},Ir=class{constructor(A,t,e){let i=this,s=!1,o=0,r=0,a,c=[];this.onStart=void 0,this.onLoad=A,this.onProgress=t,this.onError=e,this.itemStart=function(l){r++,s===!1&&i.onStart!==void 0&&i.onStart(l,o,r),s=!0},this.itemEnd=function(l){o++,i.onProgress!==void 0&&i.onProgress(l,o,r),o===r&&(s=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(l){i.onError!==void 0&&i.onError(l)},this.resolveURL=function(l){return a?a(l):l},this.setURLModifier=function(l){return a=l,this},this.addHandler=function(l,u){return c.push(l,u),this},this.removeHandler=function(l){let u=c.indexOf(l);return u!==-1&&c.splice(u,2),this},this.getHandler=function(l){for(let u=0,f=c.length;u<f;u+=2){let h=c[u],m=c[u+1];if(h.global&&(h.lastIndex=0),h.test(l))return m}return null}}},Ff=new Ir,Fn=class{constructor(A){this.manager=A!==void 0?A:Ff,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(A,t){let e=this;return new Promise(function(i,s){e.load(A,i,t,s)})}parse(){}setCrossOrigin(A){return this.crossOrigin=A,this}setWithCredentials(A){return this.withCredentials=A,this}setPath(A){return this.path=A,this}setResourcePath(A){return this.resourcePath=A,this}setRequestHeader(A){return this.requestHeader=A,this}};Fn.DEFAULT_MATERIAL_NAME="__DEFAULT";var Tr=class extends Fn{constructor(A){super(A)}load(A,t,e,i){this.path!==void 0&&(A=this.path+A),A=this.manager.resolveURL(A);let s=this,o=na.get(A);if(o!==void 0)return s.manager.itemStart(A),setTimeout(function(){t&&t(o),s.manager.itemEnd(A)},0),o;let r=Zn("img");function a(){l(),na.add(A,this),t&&t(this),s.manager.itemEnd(A)}function c(u){l(),i&&i(u),s.manager.itemError(A),s.manager.itemEnd(A)}function l(){r.removeEventListener("load",a,!1),r.removeEventListener("error",c,!1)}return r.addEventListener("load",a,!1),r.addEventListener("error",c,!1),A.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(r.crossOrigin=this.crossOrigin),s.manager.itemStart(A),r.src=A,r}};var Qi=class extends Fn{constructor(A){super(A)}load(A,t,e,i){let s=new St,o=new Tr(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(A,function(r){s.image=r,s.needsUpdate=!0,t!==void 0&&t(s)},e,i),s}},Di=class extends xt{constructor(A,t=1){super(),this.isLight=!0,this.type="Light",this.color=new UA(A),this.intensity=t}dispose(){}copy(A,t){return super.copy(A,t),this.color.copy(A.color),this.intensity=A.intensity,this}toJSON(A){let t=super.toJSON(A);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ri=class extends Di{constructor(A,t,e){super(A,e),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new UA(t)}copy(A,t){return super.copy(A,t),this.groundColor.copy(A.groundColor),this}},Es=new et,ia=new P,sa=new P,Zr=class{constructor(A){this.camera=A,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new HA(512,512),this.map=null,this.mapPass=null,this.matrix=new et,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Un,this._frameExtents=new HA(1,1),this._viewportCount=1,this._viewports=[new it(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(A){let t=this.camera,e=this.matrix;ia.setFromMatrixPosition(A.matrixWorld),t.position.copy(ia),sa.setFromMatrixPosition(A.target.matrixWorld),t.lookAt(sa),t.updateMatrixWorld(),Es.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Es),e.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),e.multiply(Es)}getViewport(A){return this._viewports[A]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(A){return this.camera=A.camera.clone(),this.intensity=A.intensity,this.bias=A.bias,this.radius=A.radius,this.mapSize.copy(A.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let A={};return this.intensity!==1&&(A.intensity=this.intensity),this.bias!==0&&(A.bias=this.bias),this.normalBias!==0&&(A.normalBias=this.normalBias),this.radius!==1&&(A.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(A.mapSize=this.mapSize.toArray()),A.camera=this.camera.toJSON(!1).object,delete A.camera.matrix,A}};var Qr=class extends Zr{constructor(){super(new un(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ui=class extends Di{constructor(A,t){super(A,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xt.DEFAULT_UP),this.updateMatrix(),this.target=new xt,this.shadow=new Qr}dispose(){this.shadow.dispose()}copy(A){return super.copy(A),this.target=A.target.clone(),this.shadow=A.shadow.clone(),this}};var Gr="\\[\\]\\.:\\/",Lf=new RegExp("["+Gr+"]","g"),Vr="[^"+Gr+"]",Nf="[^"+Gr.replace("\\.","")+"]",Of=/((?:WC+[\/:])*)/.source.replace("WC",Vr),kf=/(WCOD+)?/.source.replace("WCOD",Nf),zf=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vr),Hf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vr),Gf=new RegExp("^"+Of+kf+zf+Hf+"$"),Vf=["material","materials","bones","map"],Dr=class{constructor(A,t,e){let i=e||At.parseTrackName(t);this._targetGroup=A,this._bindings=A.subscribe_(t,i)}getValue(A,t){this.bind();let e=this._targetGroup.nCachedObjects_,i=this._bindings[e];i!==void 0&&i.getValue(A,t)}setValue(A,t){let e=this._bindings;for(let i=this._targetGroup.nCachedObjects_,s=e.length;i!==s;++i)e[i].setValue(A,t)}bind(){let A=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=A.length;t!==e;++t)A[t].bind()}unbind(){let A=this._bindings;for(let t=this._targetGroup.nCachedObjects_,e=A.length;t!==e;++t)A[t].unbind()}},At=class n{constructor(A,t,e){this.path=t,this.parsedPath=e||n.parseTrackName(t),this.node=n.findNode(A,this.parsedPath.nodeName),this.rootNode=A,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(A,t,e){return A&&A.isAnimationObjectGroup?new n.Composite(A,t,e):new n(A,t,e)}static sanitizeNodeName(A){return A.replace(/\s/g,"_").replace(Lf,"")}static parseTrackName(A){let t=Gf.exec(A);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+A);let e={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=e.nodeName&&e.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let s=e.nodeName.substring(i+1);Vf.indexOf(s)!==-1&&(e.nodeName=e.nodeName.substring(0,i),e.objectName=s)}if(e.propertyName===null||e.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+A);return e}static findNode(A,t){if(t===void 0||t===""||t==="."||t===-1||t===A.name||t===A.uuid)return A;if(A.skeleton){let e=A.skeleton.getBoneByName(t);if(e!==void 0)return e}if(A.children){let e=function(s){for(let o=0;o<s.length;o++){let r=s[o];if(r.name===t||r.uuid===t)return r;let a=e(r.children);if(a)return a}return null},i=e(A.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(A,t){A[t]=this.targetObject[this.propertyName]}_getValue_array(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)A[t++]=e[i]}_getValue_arrayElement(A,t){A[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(A,t){this.resolvedProperty.toArray(A,t)}_setValue_direct(A,t){this.targetObject[this.propertyName]=A[t]}_setValue_direct_setNeedsUpdate(A,t){this.targetObject[this.propertyName]=A[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(A,t){this.targetObject[this.propertyName]=A[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++]}_setValue_array_setNeedsUpdate(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(A,t){let e=this.resolvedProperty;for(let i=0,s=e.length;i!==s;++i)e[i]=A[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(A,t){this.resolvedProperty[this.propertyIndex]=A[t]}_setValue_arrayElement_setNeedsUpdate(A,t){this.resolvedProperty[this.propertyIndex]=A[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(A,t){this.resolvedProperty[this.propertyIndex]=A[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(A,t){this.resolvedProperty.fromArray(A,t)}_setValue_fromArray_setNeedsUpdate(A,t){this.resolvedProperty.fromArray(A,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(A,t){this.resolvedProperty.fromArray(A,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(A,t){this.bind(),this.getValue(A,t)}_setValue_unbound(A,t){this.bind(),this.setValue(A,t)}bind(){let A=this.node,t=this.parsedPath,e=t.objectName,i=t.propertyName,s=t.propertyIndex;if(A||(A=n.findNode(this.rootNode,t.nodeName),this.node=A),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!A){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(e){let c=t.objectIndex;switch(e){case"materials":if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}A=A.material.materials;break;case"bones":if(!A.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}A=A.skeleton.bones;for(let l=0;l<A.length;l++)if(A[l].name===c){c=l;break}break;case"map":if("map"in A){A=A.map;break}if(!A.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!A.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}A=A.material.map;break;default:if(A[e]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}A=A[e]}if(c!==void 0){if(A[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,A);return}A=A[c]}}let o=A[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",A);return}let r=this.Versioning.None;this.targetObject=A,A.needsUpdate!==void 0?r=this.Versioning.NeedsUpdate:A.matrixWorldNeedsUpdate!==void 0&&(r=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(s!==void 0){if(i==="morphTargetInfluences"){if(!A.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!A.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}A.morphTargetDictionary[s]!==void 0&&(s=A.morphTargetDictionary[s])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][r]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Dr;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qf=new Float32Array(1);var ra=new et,Pi=class{constructor(A,t,e=0,i=1/0){this.ray=new xi(A,t),this.near=e,this.far=i,this.camera=null,this.layers=new Dn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(A,t){this.ray.set(A,t)}setFromCamera(A,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(A.x,A.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(A.x,A.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(A){return ra.identity().extractRotation(A.matrixWorld),this.ray.origin.setFromMatrixPosition(A.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ra),this}intersectObject(A,t=!0,e=[]){return Rr(A,this,e,t),e.sort(oa),e}intersectObjects(A,t=!0,e=[]){for(let i=0,s=A.length;i<s;i++)Rr(A[i],this,e,t);return e.sort(oa),e}};function oa(n,A){return n.distance-A.distance}function Rr(n,A,t,e){let i=!0;if(n.layers.test(A.layers)&&n.raycast(A,t)===!1&&(i=!1),i===!0&&e===!0){let s=n.children;for(let o=0,r=s.length;o<r;o++)Rr(s[o],A,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"170"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="170");var Wr=["","","brzuch","barki","\u0142ydki","ty\u0142 ud","przedramiona","przywodziciele","piszczelowy przedni","po\u015Bladki","uda","rotatory barku","szyja","mi\u0119dzy\u017Cebrowe","czworoboczny","prostowniki grzbietu","biceps","triceps","klatka","z\u0119baty przedni","najszerszy grzbietu"];function Yf(n,A,t,e,i){let s=new Tt;s.setAttribute("position",new ot(n,3)),s.setIndex(new ot(A,1)),s.computeVertexNormals();let o=s.attributes.normal.array;if(![1,2,3,4,5,7,9,10,14,16,17,18,19,20].includes(i))return{coords:n,idx:A,uv:t,colors:e};let r=[...n],a=[...t],c=[...e],l=new Map,u=[];function f(h,m){let E=Math.min(h,m)*65536+Math.max(h,m);if(l.has(E))return l.get(E);let p=r.length/3;l.set(E,p);let d=0,w=0,B=0;for(let D=0;D<3;D++){let C=o[h*3+D],S=o[m*3+D],R=r[m*3+D]-r[h*3+D];d+=R*C,w+=R*S,B+=C*S}let v=B>.28?.115:0;for(let D=0;D<3;D++)r.push(.5*(r[h*3+D]+r[m*3+D])+v*(o[m*3+D]*w-o[h*3+D]*d)),c.push(.5*(c[h*3+D]+c[m*3+D]));return a.push((a[h*2]+a[m*2])*.5,(a[h*2+1]+a[m*2+1])*.5),p}for(let h=0;h<A.length;h+=3){let m=A[h],E=A[h+1],p=A[h+2],d=f(m,E),w=f(E,p),B=f(p,m);u.push(m,d,B,d,E,w,B,w,p,d,w,B)}return{coords:new Float32Array(r),idx:r.length/3>65535?new Uint32Array(u):new Uint16Array(u),uv:new Float32Array(a),colors:new Float32Array(c)}}var Za,Xf=Uint8Array.from(atob("2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2dnZ2QAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwAAAAAAAAAAAAACAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAxQFBAQCAQQBAAAAAAEAAAEBAAEBDwIOcDMPFQYDAQYCAQIBBwICBgQJAgkGAwgHAgYHGAMKBAoCAAIBAQACAQUCAQEAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAEAAAEBBwAAAAICAQECAQICAAACAgMEAQEAAAkJJgMCBwIAAQEEAQUHDwoEBgQAAQUGAgICBggGDw0CAAABAwEBCA8zCgEDAAEFAQEDDgwIBwADCAMBAQQEExAcAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAIAAAEBAAACAgYCAgIBAQEAAAEAAQAAAQEAAAAAAAEBAgAAAAAAAAABAAACAQEIAggHAAAAAAAAAQEAAAAAAAAAAAABAwAAAAECAgUKBAQDBxMGAxYFBQYFBgkJChAWFiclAQIFAgECBgIDCAQFCwcDAwIGCB0YEwAAAAAAAAAAAAIFAQgDAQEAAAEBBgAAAAABAAABAQAAAAIAAAEABAEBAQAAAQABAwAAAAAAAAAAAAAAAAAAAQgCAQABAAAAAAAAAQEAAAAAAAAAAAECAAAAAAAHAgEAAQABAQMBBw8HCQwAAQUAABQDBRcjKCEMAioUDQkNEgkCAwIEAwQHBAIBAAEBAAACBQoKBAIDAgMFBQIFAgQBAAICAgMLCBANDQoaJikkCw4OAQICBwECAgICAwADEQAAAAEFAQEBAgQBAQEBAgAAAAAABQAAAQAAAAAAAAAAAwAJCgcHBwAAAAAAAAAAAAADAAAAAQAAAAEABAEABQEAAAEAAAEAAgEBAQAAAQEAAwEBAwABAAAAAAAAAAMBBQcFAQAAAAEBAwMBAQADBAECAQMBCAMGCgoKBAkFCQIBAQAAAgAABAAAAgEHAQAAAAABAwIAAQAAAQIABwoKEAsICQUCAgADAQEBAQEBAwMBAAYECgEAAQECAQMBAgIBAAYBAAECBgAAAAABAQAAAAAAAQEBCQkICQEDAgsFCQYCBQMBAQEFBxkEAAEADQIEAAAAAAACAAEAAAEAAAEAAAAABAEBAQAABQAAAQEBCAQHAQ4HDAMAAAAAAAAAABkQDQUHBgIBBQEAAQYECAIHBgcKBxMCAREAAgQCAQQVHGASBAUJEgYICgcCAQICBAABAgEbBgkIBQUTFAYLAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIFAQIAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAABAQYBAAAAAQAAAAAAAAAAAAEAAQABAwEAAAAAAAABAAAAAQECAAECBQEBAgAAAwECAgMNAwYMCyoRMAUFAwABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBBAEAAAAAAAAAAAAAAAAAAAAAAAABAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAEGAgIDAwUBAQEAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABBgEAAAAAAgMAAAAAAAAAAAAAAQQAAQABAAABAAAAAQAAAAEAAAEAAQAAAAEBAwYBAAABBQEAAQAAAAEAAAAAAAABAAAAAQEAAAEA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AAEDAAEHAQALMQUNCQEAAAINBQMDBgEAAQEBFQMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAQEAAAEFAAABAQMBAQAAAAAAAAAAAQAAAAAAAAAAAAEBAAAAAAAAAAEEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDAQAAAAAAAAAAAAAAAAAAAAADAAAAAAABAQUDHWU0AxY1E3ZbkbmVlJUJAAAABBkxAwEBBAEEAAEBAQAAAQoOS4YXIgICYzsNEh4fAgABAAAQCQIAAAABAAAAAAAAAAAAAAAAAAABAAAAAAAAAAIAAAAABA0GAQAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQUAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAQYBAAEAAAAAAAEAAAAAAAAAAAAAAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgYAAAAAAAQIAgABAAAAAAAAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgIEBwMGAAAAAAAAAAAAAAAAAAAAAAAAAAACBwECBQEDAQAAAAAAAAEAAAAAAAAAAAEAAgAAAwEAAAAAAAAAAAAAAAAAAAAAAAAAAAABBQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAQAAAAAAAAAAAAAAAAABAAABBAMBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAABAQIAAAAAAAAAAAAAAAAAAAAAAAAAAwABBQYCCAMDCw4eDhEJCAYNAgYZEAMBAQEAAAMMAgUCAAACCwsDAAAEBgEAAAAAAAABAAQCBwkDAgAAAAIJAQMAAAAAAAAAAQUAAwoLDgwAAQQOAQUSAwAAAg0IAAAAAAABAQgJBgEAAAAAAAAAAwIAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEFAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAEFAQEAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAGAgcAAgcBAgEAAAAAAAAAAAAAAAAAAAAAAAAAg6GaIl0ZIIqbKAU6nC8IAAAIAAADFQAAAAAAAAAACAABAAAAAABqEAEBAQAAAhQiAgIAAAAAAAAAAAAAAAAAAAAAAAMCFAEAAAAAAAAAAAMBAAAAAAAAAAAAAAEgLG8GAAACGgAAAAAAAAAAAQ8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVRgBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJAAABAQABAQMAAQQBAAEBAAAAAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAwAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQADAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAw0HBAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAgEAAAEDCAcDAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAwEFAQEAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAwEAAAEAAAAAAAABAAAAAAAAAAAAAQABAQABAAAAAQEEAQEBAAAAAAAAAAAAAQYBAQEAAAAAAAAAAAcCCAIAAAIAAAAAAAAAAAABAQAAAAAAAAAAAAAAAAAAAQYAAAAAAAABAAEHCAAAAAgCAAAAAAAAAAAAAAIEBAEAAAABBwYBAAACAAEAAQEAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAEAQcFAQcHAQMBAwAEAQABAAEAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBAAABAAAAAAEAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAABAgAAAAAAAQEAAAAAAAAAAAABAAEAAAABBAEDAQEAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAAAAAAAAAAAAAAQIBBwUBAgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgIBAAEAAAAAAgIBAAEAAAAAAAAAAwEAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEIAgAAAAAAAAAAAQIAAAAAAQAAAAAAAAEBAQAAAAAAAwIHBgIGAgABAAAAAQEAAAAAAAAAAAAAAAEBAwAAAAAAAQAAAAAAAAAAAAAAAAAAAAADBQAAAAAAAAAAAAAAAAABAgUCAAEHBggAAAAAAAAAAAAAAAAAAgIBAQAAAAAAAAAAAAAAAAABDRMBAAACAGEVATFlDgMAAAMRAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAABAAEZAQEGAQJkCwEBDSmIVDQJAEuUsqgCAAEAAAAAAQoAAAAXmac1ExhbiR14EiEBDAAAAQAAAAABAAAAAAACAgEEAQEBAAYHAgMCAAAAAgMAAQUBAQEDAgMICQwFAgAAAAEAAAAAAAAAAQQBAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAABAAAAAAAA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABBwkCAQcGAQEAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHAAADCywID14BEQEAAAEPAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAYABgAAAAAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEGBgcBAAAAAAAAAAAAAAYoCQEAAQAAAAAAAAAAAAAAAAADCQMHBAoECgYFBAoFAQECBQUEBAYAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQYFGQgNAwAAAAAAAAAAAAAAAAAABQMDBgAAAAEAAgYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANwkMAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABDAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABwkBAAAAAAAGAQoAAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAMAAAABwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAQEAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAACAwUFGwQPGlcXSBcMVw4kViaXOSQsP4yOmxp/GxkZQhkCAAAAAAEFAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAEBAQAAAAEBAAAAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAEEAQABAQEEAAEDAAEAAQAAAAAAAAAAAAAAAAEABgEAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACwEAAQ1gAwEAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAACAAAAIhkBAwMTJnsMBwIZI0kLDQoBAQITDQ4KXixshoYaHXNQXnNsdSYAAAAAAAAAAAsEAgATBAQBAQAAAAAAAAAAAAABAwMAAAAAAAAAAAAAAAAAAAAAAwEOCQUBBQAJBAAAAAAAAAAAAAEBAwMAAAAAAAIAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBExEwGlVIFgcQAgUDBQEAAAAAAAAAAAAEAAEAAAACBAIBAAAAAAAAAAAAAAABAAAAAwAAAQEBAQIEAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQADAQAAAAAAAAAAAAYCAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAABULDA8FAQkCAAAAAAAAAAAAAAAAAAEBAwEgAw4MAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwIYF1teeBIUZhsCATI+HQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQ0DGQweIBYdDAgLAQEMLj8ODhsEEQIAAAABCwAAAAAAAAIBDgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcjJthgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAAAAAABAQAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAVHh1HRcOAgECAgAAAAABAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAhgSBBMkU3AOAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAdgQtTWoQGlYFAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAQABBQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAKlkmJVsGyMCAgIDEAQCCQMAAgAAAAAABAQKGwQGBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABdAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAAAAQAAACAAAAAAAAAAAAAAAAAAAAAAAEIQEBDgMTHwEAAwEAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAANwBWAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAEEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAEAAAEDBQIAAQIFAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQADBAECAAAAAwQAAAAAAAAAAAANBgAAAAAAAAAAAAAAAAYAAAAeAwAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMPDAIGAgsUAgACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAAAAAAAAAAFAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAABwAAAAAAAAAAAwAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQQBAAABAwABAwIBAQQBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwEAAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAEAAAABAQEBAQEDAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQYEAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAACAwEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAHQYDAAABAAAAAAAAAAAAAAABAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAQAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAQFAwEBAQEBAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIAAQAAAAEBAAAAAAAAAAAAAgABAAADAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAQAAgEAAAAAAAAAAAAAAQAAAAAAAAEAAAAAAAAAAAAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAEDAQABAQQBAQAAAQEAAQAAAAAAAAAAAAAAAAAAAAAAAAACAAABAQQBBAEBAQEEAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEFAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQABAAAABAEBAgEBAgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBAQIAAAEAAAABAgABAxMPEwAAAgAAAwAAAwMEBQEBAQIAAQAEAQEFEgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAgEAAAAAAAAAAAAAAAABAAAACkgbDQEABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEJAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAELRgAHAAAAAAAAAAELAAIAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUBAAABAQAAAAADAAACAAMAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAIFDQABBxAAAAAAAgADAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAABAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAHlcYDB4YAAAAAAAAAwAAAAAAAAEAAAYBAQAFBgIBAAAAAAABAQEBBgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAMCAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAgBAQECAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAABAAAAAAAAAAEAAAEAAgAAAAAAAAAAAAAAAAAAAAAAAAEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBBQAAAAAAAAABAQAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABBAEBAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEACQoAXyUTZHctEgcsAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAAEFAAMCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQQBAQAAAAAAAAAAAAAAAAAAAAAAAAIBAAAAAwAAAQIAAAAAAAIAAgoDCwACAgACAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAEFAQgDAgAAAgARAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgEAAAIGCgIAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAgACAAAAAAAAAAEAAAAAAQEAAQABAgACBQADAQACAAABAQAAAAAAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABQMCCg4IAAAAAgQBAQAAAAAAAAEBAQAAAAEFBgEDAhQkFAMBHyMOAQIaX2AVAnY4dxcOAQAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAUEAQgcBQABGBkAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAgMCBwUPAhABAyAPGwICAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQF1EiNuZxEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACGQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAZl8AAAAAARkxDgIAAAAAAAAAAAAAAAMCAAAAAAAAAAAAAAEBAwABAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAFFENFQEAAQAAAAAAAAAAAAAEAwEAAAAAAAAAAAAAAAAAAQIAAB1RBRMTAAEAAAACAhMoFQIBAAAAZhQiAgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJLj4GgIgWAQECEA43Bg0JARwuGwAAAAADBQICAAAAAAAAAAAAAQMFAQEAAAAAAAAAAAABAQAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAaAAABAAERAQEACzAEBC65uJZ53+O8oUC36NROJcFh0/H18+zd39vm6/P69Pv4+Pf5/P79/Pj1/PrRyfX74fj5y+vpp7V5pHVLtenvyuzWmx8fAwIBhxACAQABAAESAQECDwAAAAADCAAAAAABAAAAAQECAAAAAgADIje+6BABkBgCLAQBBQAAAAAAAAAAAAEGBQMNGCgUAhICEDKClkK2QpBbr0vy28e2WUqwEBux0vA4DQ8Iw6oZCHRsg9oFBAsvKwgjEwoJD02Wb706rjO3uL2fzvDwzblLHCMREw0GBwgNBAECGJAFCwcOEgYIDxcSCQoMQBRwETkSERyGCgQLEg0KE0wXIAem1o7o8e/h8/Xy6PH58r/O8fDLwc/d7Pny+vjy9fTz3aw8JdT3+Pfu6ObP6+zsoXq43eL67pZ/5eCQHikLAgUlCQABAQUNCAEEAgwKEx8aFBcPIQ0oIR8IBh0/Hg8HDBERIhsWMRMbERgoKiQpFRweOCwxAEmq1fLpzqfo5e7y9fPi+vn5+vLy9u/t/Pr9/P77/v3+/fz5+/X7+uPHy86M/Nu//KQmNAQBAQACAAAAAAsBFhRXqj2+xuXuyPHTP83v9NwNEg0BAQEEAQUEAAcRAAEBAQEAAAABACo6V4xdQpSKf0aawYqqnpbec2A3NjhbUYhHejKIdVqBWStYGGgdLlwZLiArSIBZOHR0LlsucCiDlxklACpDKlRCN25AcVVLTTYKPyiz8jES9ujq9fX69OQlThk0VxwAAAAATic6FQ8BBwcLIQwRCiYnEQw2SUieEAcHDgsIBQUEBwkQCQYJBQUJBgUFCAYE+wAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD8SImpVuEDalZR1KTwRBgICAgMbAQsEBxMHCQsJCBEUIRUcKRELfMmWvBQY0AQBAgEASCUeNxfZBgUHAgweHRQKBCAPDAYQBQcEBgUHBQXaEAoDLg0HCxMk1s2vPxjw3dCAIzQmo9KbuDsEAQEAHgEAAQECDWqnEgEQAQIAICVxPiACAwECBAQHAQABq4FOAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwIAAAAAAAAAAAEAAAAJAQABAQAAAAAAAAAAAAEFAAAAMAUAAAAAAAAIBwcBBggBAAQJEYyNMx4ghiUiEg4EAgEAAAAHLwMOU3IVAgEBAQAAAAAAAAMBGAErHikKAAECAh8WbBcCAAYHOh0AAQAAAAAAAAAAAAEBAQAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAEAAAAAAQABAAEAAQAIAgECCAIGBg8JChILCwgMCRAtFwoIDBkTGBZbMkVbZIZkcXuQnpaqp2mYfpsckiCbo3IxFUUWJjYEDAkKAQAAAQAAAAABAQABAgISAQcbEgALAAAAAAQJLg4hLTuCR2YAAAIBAQEBAg52gnwlGg0RAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEABAYBAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJUbqbwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBwEBAAIAAQAAAAAAAAAAjQgHCAgEAgICChEMDHZdAAAAJDOapTqjpCFzcyotMRAJBw1GQTE1FwYsKSd4SjgooRc0LwInOyQePDo1fwQAAAACAAEAAAEAAAAAAAAAAAAAAAABAQMAAAAAAAAAAAABAAAAAQEkGB4ukNK4wMittcCiwa+MMQABAAUCJQUzwshVJhvAuPLo2tPS5env6PPstczsHSYEApQT0sKMKxRE1ea2noUbEwEAAAABAQAAAQINAQEBER4DBAECAQAAAAAAAQAAMzQtos+Bor/p1K9Xm5kZHDQjQifgm8U7tKMfBVOem4manIYGGwIDAwEBAQEAAgIAAgEBAQcQAha/3OWSTx8CFwEBAQIBEn18FV142sudkj+2ntLE4eHW1QMCAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAIAQEAAAABAQAAAAABAAAAAAAAAAAAAAAAAAAAAAAAANEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABEBsCAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAEAAAAEBQIBAwoCAxMHBAEBGAoZBgcKEAUJAwkDAAECAg0LAAMAAAEKBAMCAgYMAwEAAQEGBAAPBAMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcFgMIEy4VBAIBAQQDHhYqEzR5HDIHAwYDAgwDAQACAgUBAAABAAEBAAEBAy4EEwIBAAkHThgOZQECBRIZAgEPAC0DAL6iJAY6ERAShiYfBXs9ESwBBB4gcXHZzth60hM3JSKtgxsvoDnLRBQEoefWWdWOAHMCyriuS4yAsI19HM1VcCoLDhMSBAMekeP17fP6pVTYzJgAAAAAAAAAAAAAAAAAJdIyIxAfAAAAAAAAAAAAAAAAAQAAAAEBAwICAQAAAQIALXYAAAAAAAACAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACwAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAQEBGQECGQMFBQYCAQABAQEPFUiBKQYNBgEBAQAAAAABAAABBQMHAQA5ZJYnqpCNKwMCAAAALgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQIAAAEAAAAAAAAAAAACBgEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEIAEQWAgAAAQAABgAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAFAAAACQEAAAAKAAI8DCABEAAAAQAAAAAGDAAAAQACFQUYAQIBDgEAAQELAggICAEBAQgBAhwzBSIHL3uSIAsnBGMQYQMRAQABARF9ECV2GAYuCAcBAgAAAgAFAAEAAQAAAAECBAcBAw8GCAECFQ0DBAECAQAEAAEBBgkFBAEBBAEEDwIDDRo3MnqiEw0XAk8CDgsCAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIBAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQBAwICBgUBEQQFAQQIDQICDgIBAQAAAwIOCAcBAAAAAAAAAAAAAAACAgQEAAAAAAAAAAABAQAJM0UVDAEAAAAAAAAAAAEAAAAAAAAAAQABAAAAAAAAAAAAAAAAAAAAAAAAAA0PLg4AAAACAAAAAAAAAAAAAAAAABAGCgMDAwULAAAQAwAAAQAAAAoFFgQEFwgCAAAFAAIAAAAAAAAAAAAABAEBBAIJAAMEAwMDAQoGBAIAAAABAgECAgECAAAAAAMAAAAAAAECAwAAAAABAQMAAAAOCQMDAwAAAAcHAQEBBBIKAQAMAAACAQABAwAAAAIAAgAAEQsDAgIFAgICBgIPDgoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwABAQABAAAAAAAAAAAAAAABBQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAQUCAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAABAQAAAAAAAQEAAAAAAAAAAAAAAAABAgIAAgUAAAAAAAEBAAAAAgUIAgQCAgABAAAAAQUEAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAIBAQYCAwMAAQABAwAAAAAAAAAAAAAAAAAAAAECAxEAAgYAAAABBAEBAQABAAAAAAAAAAAAAAAAAAEBAAAAAAEAAQEAAAAAAAAAAAYBAgEKBAUuCQABAQAAAQABDCcZGAQBAgUPAA4FGg8kCiErNzw4BQQAAQIAAAEEAgEGBwQGAAAAAAAAAAAEAQAAAAAAAAAAAAAAAAEAAAINAAAAAAAAAAABAAAAAAAAAAAAAAAUCg8FAwAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAQQEFgUDAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAwECAQABAQAAAAIFEQgGCBALEwsAAgICAAAAAwADAQEBAQECAQQJIQ8LFCY3EysVAgYCAAEBAAAFAQECAAsBAAAAAAAAAAAAAAAAAgACAAAAAAAAAAAAAQEBAAIIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIHFQIBAQMVAxoNXg0BFRMDBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAIDEAQEAwEABwYBAQAABgEBAQEEDQABAgAHAwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgADAQIBAAABAAAAAAECAwABAQEBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwnAQABEgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAABAQABAAQBAQEAAAACAAEGCAIAAAAHCAUAAAAAAAECAAAAAQIAAAAAAAEAAAAAAAIBAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQYAAAABAAEAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAEAAAEBAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQYGAQAAAQIBAAEDAAAAAAAFAgIBAQAAAAABAgYGAQEAAQYAAQAAAQAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEAAAAAAAAFAAUKBQMBCCEdBQUKAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAQEGAgQBAAAAAAAAAAAAAAAAAAAAAAAAAAABAgEAAQEAAAAAAgEAAAAAAAAAAAAKCQICBA4PCRAPAwQBAAABAgUEAwECAAACAAEAAAAAAAAAAAAAAAACCwAAAgIGAAAAAAAAAAAAAAAAAAAAAAAAAAECAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAAgIJQEBAAAAAAAAAAYAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAEABAEAAAEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAAAAABAAEEAAAAAQEBAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgEABg0nBSAFCAoLAAEAAAABAAAAAAABAQAAAAAAAAABBgIAAAABCAMACwELAAEBQxAJAQEABgwBAAAAAAAAAA8ECB4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBDwEKGQEAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAEAAAAAAAAAAAAAAAABAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAgFFQgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAQDAQAAAAAAAAEAAAAAAAAAAAAAAAAAAAABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAABgUAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIBAAAAAAAAAAAAAAAAAAAAAAABAAECBwAAAAAAAAABAWEUEwEAAAAAAAEAAgcAAAABBAMEJQ8ndh8tDAENAQk1MisAAAAAAQYAAAAAAAABEBIBCgFhiyMmizh+AwQBAAAAAQEADAo1AQEBCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwQEAgICAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUUBQcDCQcCCQIAAgAABAASBAMEAgEDAAAAAAABAgIAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQGBAAAAAAAAAAAAAAAAQAAAAAABgEAAAAAAAAAAAAAAAAMAgACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAABAwMAAAEAAAAAAAAAAAEBAAABAw0XbCMmdgECAgAAAQEAGSZyAy1lBSN0G3xVZw0BDBI/CgMBDxEBAAAAAAAAAAABDBUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACRV0AAAAAAQcBBwEMEQ8BASBzRR8JAwkCIAEBAAUAAAAhHwAAAAAAGwAAAIOGAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQQcSCABAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAAABAQAAAQABDAoCDwQIXwAAAAAAAAAAAAAAAAABAAAAAAEMBgIpABABAgEBAAEKCQIAAAEAAB1VUJVyMXd3JhgdDxMBAwQIAgIAAAAAAAAFAAABIgkGBgEJAAEAAAAAAAAAAAABAgEBAQACAAAAAAAAAAAEAQ0oWypyfps/QgQQAAABEAAAAAAAAAAAAAAAAAAAAogAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAGAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAIbFwgZBBQCAwMPEQIAAwELYm4EAiUAAAAAAAAAAAAAAAAAAAAAAAAFAQABBgABAAABBA8AAAAAAAAAAAAAAAAAAAAAAAAAawAAAQABAAMCAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARAAAAAAAAAQAAIhQAAAAAAAAAAAAAAAAAAAAAAAAAAAADGgoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFdAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAYAAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAWwIBAAAAAAAAjAIBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAMABgQAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAACQEAAAAAAAAAAAAAAAADAgAAAwIBBAAGAAQAABYQAAAAAAAAAAAAAAACAAABAAAAAAAAAAEAAAAAAAAAAAABAAAAAAAAAAAAAAAAAQACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAACDAYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIDAwAAAAADAwAAAAAAAAIAAQAAAAQABhsGBgAAAAAAAAAAAAAAAAAAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAwCAAAAAAAAAAAAAAAAAAMDAAAAAAABAAACAQEAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEABgEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAAABAAICAgAAAAAAAAEAAAYIAAAIAQQAAAAAAAAAAAAAAAAAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAMAAAIAAAIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAUHAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAQUBAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAQBAAABAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAIDgshDC4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAUBAAEAAAEAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAgAAgIAAAAAAAECAAECAQAAAAAAAAAAAAAAAAAAAAAAAAAAAQEABwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQUBAQEBBAEBAAEAAAECAQUBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAFAgAAAQACAgcAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAQABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAABAQABAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQEBBgMNAwMBAAAAAQUAAAEBAQAAAAAAAQAAAAAAAQAAAAAAAAIBAQABAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAIAAgIAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABgEBAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAIBAwAAAAABAAEAAAAAAAAAAAAAAAAAAAAGAQMHAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQAEAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQsKBg8FCgQCAwAAAAIAAggHCAoAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAgECAQAGAQAAAAAAAAAAAgYAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABDQAAAAAAAQIQDQINAQEPAQICVxhWDwIBWg8UAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQECAgECAwEBCAYHDAULAAAAAAAAAAAAAAADBAoKEhEJCwgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICCwACAQIAAAAAAAAAAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBAQIDAAEICAIAAQAAAAAAAQEAAAAAAAAAAAEAAAAGBwMAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAQEAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAIAwAAAQ4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAARMBAgEAAAEAAQYBAQEAAAAAAAAOAAJhYAEaEwwBAQAAAAAAAAAAAAAAAAAAAAAAAAABFiEAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAQADBwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAECAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQIFAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABCgIBAQ8ACwAAAQAAAAAAAAUBAAIBAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEBEREBAAAAAAAAAAAAAAAAAAAAAQABAAAAAAAAAAAAAAAAAwUKBgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAICwAAAAAAAAAAAAAAAAAAAAAAAQEAAAEJAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAJBQAAAAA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AAAAAAAGBAQBAAAAAAACAQEEFQADAAIBAAABAgEBBAAEBQMFAQcQAAABAAAABwEAAQIBBgQIAgACAAAAAAgCAwAHAAIAAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAABAQEAAAAAAAAAAAAABQAAAAABAAAAAAAAAAAAAAABAQIAAQAGCAQBAQABAAEAAQEBAgEDAAAAAAAAAAIBAAAAAAAAAAAAAAAABAECAQYBAAAAAAEAAAAAAwAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAEEAAMDDQMFAAMBAQEAAAQFBgwAAAEBAwMCAQAACgEGAAIBAgEAEh4jCCoNDx0VCyEIAQkCAgEBEBMCEQAAAAAABgIAAAAAAAAAAAsCCwEAAAAAAAAAAAADAhNYCgMBAAAAAAAAAAEAAAAAAAAAAAAAAAABAwEDAAACAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQACFwEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAATAhNoFw0BAQABAAAAAAABAAAAAAAAAQIBAAACEhkAAAAAAAAAACcXAQoLAgoFCBgCCBQDAAIAAwsCAAEFAQEADAQpAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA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AAAAAAAAAAAAAAAAAAEBAgMCBwkAAAAAALEAAQAdEQQIGAQNBA0IAQIAAQEBAAAAAAEBBAEAAgEBBAEAAQEBAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQAAAQUCAAIBAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACDwwDCQUAAAUGAwUBAQAAAQEBAgEBAAAAAAAAAAEBAwEDAQcJAgQBAQACAQADAAAAAAAAAQEBAgIBAAAAAAAAAAAAAAAAAQABBQEAAAEBAgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAwEAAwAAAAABAAAAAAABAQABAAAAAAAAAAoCAQEEAAAAAAAEAQEMDw8MAQABAAQSRyJisSqhJQQCohiKjj8MAWkvHRELBAEWARsEIQITAxoCAQMDIwUTGwECAQEAAgECAAIAJAICAxgEAAAAAAEAAQAKBBQAAQoDAQQJAQEAAAAAAAAAAAAAAAEBAQAAixIBFRoSFgIBEwIBKSIAAAAaAgAAGgMCAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABBgIAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAABAAAAAAAAAAAAAAAAAAAAAAAAAAEAAAEEAQAAAAABAQABAQEAAAABAQABAAAAAAMABAAAAAAAAAECEQsFEAQLDREIBw8AIzsYKV5hTwEEBx0MAw4EGiogKwkNIiAoSGMvRRcUC2NrV25BbDMnLjMzFBcODxUZEhk="),n=>n.charCodeAt(0));async function Jf(){let n=await Promise.all([0,1].map(async s=>{let o=await fetch(new URL("./forma-muscles-"+s+".txt",import.meta.url));if(!o.ok)throw Error("atlas");return o.text()})),A=await new Response(new Blob([Uint8Array.from(atob(n.join("")),s=>s.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer(),t=0,e=0,i=[];for(;t<A.byteLength;){let[s,o,r]=new Uint32Array(A.slice(t,t+12));t+=12;let a=new Int16Array(A,t,o*3);t+=o*6;let c=new Float32Array(o*3),l=new Float32Array(o*2);for(let h=0;h<3;h++)for(let m=0,E=0;m<o;m++)E+=a[h*o+m],c[m*3+h]=E/16;for(let h=0;h<o;h++){let m=c[h*3],E=c[h*3+1],p=c[h*3+2];l[2*h]=.493+m/251,l[2*h+1]=.27+(E-1486)/339;let d=Wt.smoothstep(E,1450,1510),w=Wt.smoothstep(E,885,1210)*(1-d);if(c[h*3]=m*(1+.115*d+.084*w),c[h*3+1]=E-861+Math.max(0,E-1480)*.057,c[h*3+2]=p*(1+.06*d+.085*w),s===1&&E>1400&&E<1490){let B=.68+.32*Wt.smoothstep(E,1440,1490);c[3*h]*=B,c[3*h+2]*=B}if(s===9&&E<780&&Math.abs(m)>120&&(c[3*h]*=.975),s===12&&E>1450){let B=Wt.smoothstep(E,1450,1490);c[3*h]*=1-.25*B,c[3*h+2]*=1-.3*B,c[3*h+1]=589+(E-1450)*.32}if(s===1&&E>1420&&E<1490&&p>0&&(c[3*h+2]=Math.min(c[3*h+2],34+(E-1420)*.05)),s===1&&E>1490&&p>0){let B=Math.exp(-(m*m/380+(E-1590)**2/410));c[3*h+2]+=(B*4-2*Math.exp(-((E-1560)**2)/220))*Wt.smoothstep(p,25,78)}if(E>890&&E<1460&&Math.abs(m)<170){let B=Math.exp(-((E-1110)**2)/48e3)*Wt.smoothstep(E,890,995)*(1-Wt.smoothstep(Math.abs(m),125,170));c[h*3]*=1+.06*B,c[h*3+2]+=12*B*Wt.smoothstep(p,10,90)}}let u=new Uint16Array(A,t,3*r);t+=6*r;for(let h=1;h<u.length;h++)u[h]+=u[h-1];let f=new Float32Array(o*3);for(let h=0;h<o;h++){let m=Xf[e++]/255,E=s===1?1:.32+.86*Math.sqrt(m);f.fill(E,h*3,h*3+3)}i.push({id:s,...Yf(c,u,l,f,s)})}return i}async function Kf(n,A,t,e){let i=await(Za??=Jf().catch(U=>{throw Za=null,U}));if(!n.isConnected)return;let s=new bi({canvas:n,antialias:!0,alpha:!0}),o=new Ii,r=new un(-400,400,910,-910,1,7e3),a=new me;r.position.z=3200,o.add(a,new Ri(15004159,8559030,1.08));for(let[U,k,V,L,$]of[[-60,80,74,16775935,2.18],[50,20,-42,9100799,3.4],[45,-20,50,12442111,.74],[-40,0,-34,8495103,2.4]]){let eA=new Ui(L,$);eA.position.set(U,k,V),o.add(eA)}let c=new Map,l,u=!1;t&&(l=new Qi().load(t,()=>{u||W()}),l.colorSpace=Mt);for(let{id:U,coords:k,idx:V,uv:L,colors:$}of i){let eA=Wr[U],dA=A.scores[eA]||0,BA=new UA(U===0?4678787:U===1?5796238:A.direct[eA]?16725817:dA?16764200:2919151);if(dA&&BA.multiplyScalar(.84+.055*Math.min(7,dA)),!c.has(U)){let j=new Pn({color:BA,vertexColors:!0,side:Pt,roughness:.54,metalness:.075});U>1&&(j.onBeforeCompile=nA=>{nA.vertexShader=`varying vec3 modelPoint;
`+nA.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
modelPoint=position;`),nA.fragmentShader=`varying vec3 modelPoint;
`+nA.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 float fiber=sin(modelPoint.x*1.4+modelPoint.y*.28+modelPoint.z*.9);
 diffuseColor.rgb*=.94+.06*fiber;
 `)}),U===1&&(j.onBeforeCompile=nA=>{nA.uniforms.avatar={value:l},nA.vertexShader=`varying vec3 original; varying vec2 portraitUV;
`+nA.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
 original=position;portraitUV=uv;`),nA.fragmentShader=`varying vec3 original; varying vec2 portraitUV; uniform sampler2D avatar;
`+nA.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
 if(original.y>490. && original.y<614.-abs(original.x)*.44)discard; if(original.y>601.&&original.y<622.&&original.z>32.)discard;
 ${l?`vec3 face=texture2D(avatar,portraitUV).rgb;
 float mixFace=smoothstep(611.,656.,original.y)*smoothstep(-12.,42.,original.z)*mix(1.,smoothstep(.003,.035,face.r),smoothstep(66.,92.,abs(original.x)));
 diffuseColor.rgb=mix(diffuseColor.rgb,face*.79,mixFace);`:""}`),l&&(nA.fragmentShader=nA.fragmentShader.replace("#include <opaque_fragment>",`
 outgoingLight=mix(outgoingLight,face*vec3(1.13,1.10,1.06),mixFace*.96);
 #include <opaque_fragment>`))}),c.set(U,j)}let bA=new Tt;bA.setAttribute("color",new ot($,3)),bA.setAttribute("position",new ot(k,3)),bA.setIndex(new ot(V,1)),bA.computeVertexNormals(),U===1&&bA.setAttribute("uv",new ot(L,2));let H=new Et(bA,c.get(U));H.userData.group=eA,a.add(H)}for(let U of[-1,1]){let k=[[976,44,59,-91,-84,2],[1020,38,103,-101,-59,9],[1095,33,138,-110,-24,15],[1155,27,150,-113,-14,19],[1210,56,158,-124,-15,18],[1250,95,165,-122,-23,15],[1295,145,178,-82,-24,9],[1335,177,183,-39,-31,2]],V=[1,3].map(H=>new Ti(k.map(j=>new P(j[H],j[H+1],j[0])))),L=[],$=[],eA=[];for(let H=0;H<=56;H++){let j=H/56,nA=V[0].getPoint(j),iA=V[1].getPoint(j);for(let _A=0;_A<=28;_A++){let wA=_A/28,QA=Math.sin(Math.PI*wA),XA=Math.sin(Math.PI*j),PA=nA.x+(nA.y-nA.x)*wA,tt=iA.x+(iA.y-iA.x)*Math.pow(wA,2.06)-QA*XA*(8+.6*Math.sin(58*wA))+8*(1-XA);L.push(U*PA,nA.z-861,tt);let T=.5+.5*Math.sqrt(QA*XA);eA.push(T,T,T);let rt=H*29+_A;_A&&H&&$.push(rt-30,rt-29,rt,rt-30,rt,rt-1)}}let dA=new Tt;dA.setIndex($),dA.setAttribute("position",new vt(L,3)),dA.setAttribute("color",new vt(eA,3)),dA.computeVertexNormals();let BA=c.get(20).clone();BA.side=U===1?ht:Ht,BA.onBeforeCompile=c.get(20).onBeforeCompile,c.set(U===1?60:61,BA);let bA=new Et(dA,BA);bA.userData.group=Wr[20],a.add(bA)}let f=[],h=[],m=[];for(let U=0;U<=32;U++)for(let k=0;k<=100;k++){let V=U/32,L=(k-50)*Math.PI/79,$=Math.abs(Math.sin(L)),eA=Math.sin(L)*(161+7*V),dA=955-V*(227-22*$**2-77*Math.exp(-eA*eA/380)),BA=(134-27*V)*Math.sign(Math.cos(L))*Math.abs(Math.cos(L))**.81-16+16*V*Math.sin(2*L)**2-50*V*V*Math.exp(-eA*eA/1200);f.push(eA,dA-861,BA);let bA=new UA(U===3||U===31||k===12||k===88?2450837:U<3?726566:1650507);m.push(bA.r,bA.g,bA.b);let H=U*101+k;k&&U&&h.push(H-102,H-101,H,H-102,H,H-1)}let E=new Tt;E.setIndex(h),E.setAttribute("position",new vt(f,3)),E.setAttribute("color",new vt(m,3)),E.computeVertexNormals();let p=new Pn({side:ht,vertexColors:!0,roughness:.82});c.set(51,p),a.add(new Et(E,p));let d=0;function w(){d||(d=requestAnimationFrame(()=>{d=0,W()}))}let B=null,v=0,D=!0,C=1,S=0,R,M,_;function b(U){let k=R/(D?2:1),V=Math.max(909,359*M/k)/C;r.top=V,r.bottom=-V,r.left=-V*k/M,r.right=-r.left,r.updateProjectionMatrix(),a.rotation.y=v+U*Math.PI,a.position.y=S-6,a.updateMatrixWorld(!0),s.setViewport(U*k,0,k,M),s.setScissor(U*k,0,k,M)}function W(){if(!(u||!R||!M))for(let U=0;U<(D?2:1);U++)b(U),s.render(o,r)}function z(){R=n.clientWidth,M=n.clientHeight,!(!R||!M)&&(s.setPixelRatio(Math.min(2.6,devicePixelRatio)),s.setSize(R,M,!1),s.setScissorTest(!0),W())}let Y=new ResizeObserver(z);return Y.observe(n),z(),n.onpointerdown=U=>{U.isPrimary&&(n.setPointerCapture(U.pointerId),_=[U.clientX,U.clientY,v,S])},n.onpointermove=U=>{!_||!U.isPrimary||(v=_[2]+(U.clientX-_[0])*.016,C>1&&(S=Wt.clamp(_[3]-(U.clientY-_[1])*1846/C/M,-510,510)),w())},n.onpointercancel=()=>_=null,n.onpointerup=U=>{if(!U.isPrimary||!_)return;let k=Math.hypot(U.clientX-_[0],U.clientY-_[1])<6;if(_=null,!k)return;let V=n.getBoundingClientRect(),L=(U.clientX-V.left)/V.width*(D?2:1),$=D&&L>=1?1:0;b($);let eA=new Pi;eA.setFromCamera({x:2*(L-$)-1,y:1-2*(U.clientY-V.top)/V.height},r);let dA=eA.intersectObjects(a.children,!1)[0]?.object.userData.group;dA&&e(dA)},{focus(U){B=B===U?null:U;for(let[k,V]of c){let L=k>=60?20:k,$=B&&Wr[L]===B;$?V.emissive.copy(V.userData.base||V.color):V.emissive.setHex(0),V.emissiveIntensity=$?.38:0,L>1&&L<21&&(V.userData.base??=V.color.clone(),V.color.copy(V.userData.base).multiplyScalar(B&&!$?.44:1))}return W(),B},move(U){U==="zoom"?(C=C===1?1.87:1,S=C===1?0:-409):U==="legs"?(C=1.87,S=421):U==="torso"?(C=1.87,S=-409):(D=U==="both",v=D?0:+U,C=1,S=0,n.parentNode.classList.toggle("single",!D)),n.parentNode.classList.toggle("zoomed",C>1),n.parentNode.querySelector('[data-view="zoom"]').textContent=C>1?"\u2212":"+",n.style.touchAction=C===1?"pan-y":"none",z()},close(){u=!0,cancelAnimationFrame(d),Y.disconnect(),l?.dispose();for(let U of a.children)U.geometry.dispose();for(let U of c.values())U.dispose();s.dispose()}}}export{Kf as mount};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
