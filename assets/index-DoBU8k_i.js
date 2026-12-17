var Ah=Object.defineProperty;var Rh=i=>{throw TypeError(i)};var Ph=(i,e,t)=>e in i?Ah(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var I=(i,e,t)=>Ph(i,typeof e!="symbol"?e+"":e,t);var Vi=(i,e,t)=>e.has(i)?Rh("Cannot add the same private member more than once"):e instanceof WeakSet?e.add(i):e.set(i,t);function Ih(i,e){for(var t=0;t<e.length;t++){const n=e[t];if(typeof n!="string"&&!Array.isArray(n)){for(const s in n)if(s!=="default"&&!(s in i)){const r=Object.getOwnPropertyDescriptor(n,s);r&&Object.defineProperty(i,s,r.get?r:{enumerable:!0,get:()=>n[s]})}}}return Object.freeze(Object.defineProperty(i,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const io="170",Dh=0,Io=1,Lh=2,Kc=1,Uh=2,gn=3,Nn=0,zt=1,nn=2,In=0,Ti=1,Do=2,Lo=3,Uo=4,zh=5,Yn=100,Nh=101,kh=102,Oh=103,Fh=104,Bh=200,Hh=201,Vh=202,Gh=203,ia=204,sa=205,Wh=206,Xh=207,$h=208,Yh=209,qh=210,jh=211,Zh=212,Kh=213,Jh=214,ra=0,aa=1,oa=2,Pi=3,ca=4,la=5,ha=6,da=7,Jc=0,Qh=1,ed=2,Dn=0,td=1,nd=2,id=3,sd=4,rd=5,ad=6,od=7,Qc=300,Ii=301,Di=302,ua=303,fa=304,lr=306,ss=1e3,Zn=1001,pa=1002,Jt=1003,cd=1004,fs=1005,rn=1006,_r=1007,Kn=1008,xn=1009,el=1010,tl=1011,rs=1012,so=1013,Jn=1014,_n=1015,cs=1016,ro=1017,ao=1018,Li=1020,nl=35902,il=1021,sl=1022,Kt=1023,rl=1024,al=1025,Ci=1026,Ui=1027,ol=1028,oo=1029,cl=1030,co=1031,lo=1033,Vs=33776,Gs=33777,Ws=33778,Xs=33779,ma=35840,ga=35841,_a=35842,va=35843,ya=36196,xa=37492,Sa=37496,Ma=37808,ba=37809,Ea=37810,Ta=37811,Ca=37812,wa=37813,Aa=37814,Ra=37815,Pa=37816,Ia=37817,Da=37818,La=37819,Ua=37820,za=37821,$s=36492,Na=36494,ka=36495,ll=36283,Oa=36284,Fa=36285,Ba=36286,ld=3200,hd=3201,hl=0,dd=1,Rn="",Lt="srgb",Ni="srgb-linear",hr="linear",Je="srgb",ri=7680,zo=519,ud=512,fd=513,pd=514,dl=515,md=516,gd=517,_d=518,vd=519,Ha=35044,No="300 es",vn=2e3,er=2001;class ki{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const s=this._listeners[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const n=this._listeners[e.type];if(n!==void 0){e.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,e);e.target=null}}}const bt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vr=Math.PI/180,Va=180/Math.PI;function Ln(){const i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bt[i&255]+bt[i>>8&255]+bt[i>>16&255]+bt[i>>24&255]+"-"+bt[e&255]+bt[e>>8&255]+"-"+bt[e>>16&15|64]+bt[e>>24&255]+"-"+bt[t&63|128]+bt[t>>8&255]+"-"+bt[t>>16&255]+bt[t>>24&255]+bt[n&255]+bt[n>>8&255]+bt[n>>16&255]+bt[n>>24&255]).toLowerCase()}function Ut(i,e,t){return Math.max(e,Math.min(t,i))}function yd(i,e){return(i%e+e)%e}function yr(i,e,t){return(1-t)*i+t*e}function sn(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Qe(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Ie{constructor(e=0,t=0){Ie.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*s+e.x,this.y=r*s+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ze{constructor(e,t,n,s,r,o,a,c,h){ze.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h)}set(e,t,n,s,r,o,a,c,h){const d=this.elements;return d[0]=e,d[1]=s,d[2]=a,d[3]=t,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[3],c=n[6],h=n[1],d=n[4],l=n[7],u=n[2],p=n[5],m=n[8],_=s[0],g=s[3],f=s[6],E=s[1],b=s[4],v=s[7],P=s[2],T=s[5],A=s[8];return r[0]=o*_+a*E+c*P,r[3]=o*g+a*b+c*T,r[6]=o*f+a*v+c*A,r[1]=h*_+d*E+l*P,r[4]=h*g+d*b+l*T,r[7]=h*f+d*v+l*A,r[2]=u*_+p*E+m*P,r[5]=u*g+p*b+m*T,r[8]=u*f+p*v+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],d=e[8];return t*o*d-t*a*h-n*r*d+n*a*c+s*r*h-s*o*c}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],d=e[8],l=d*o-a*h,u=a*c-d*r,p=h*r-o*c,m=t*l+n*u+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=l*_,e[1]=(s*h-d*n)*_,e[2]=(a*n-s*o)*_,e[3]=u*_,e[4]=(d*t-s*c)*_,e[5]=(s*r-a*t)*_,e[6]=p*_,e[7]=(n*c-h*t)*_,e[8]=(o*t-n*r)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,o,a){const c=Math.cos(r),h=Math.sin(r);return this.set(n*c,n*h,-n*(c*o+h*a)+o+e,-s*h,s*c,-s*(-h*o+c*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(xr.makeScale(e,t)),this}rotate(e){return this.premultiply(xr.makeRotation(-e)),this}translate(e,t){return this.premultiply(xr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const xr=new ze;function ul(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function tr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function xd(){const i=tr("canvas");return i.style.display="block",i}const ko={};function Qi(i){i in ko||(ko[i]=!0,console.warn(i))}function Sd(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}function Md(i){const e=i.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function bd(i){const e=i.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const $e={enabled:!0,workingColorSpace:Ni,spaces:{},convert:function(i,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Je&&(i.r=yn(i.r),i.g=yn(i.g),i.b=yn(i.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(i.applyMatrix3(this.spaces[e].toXYZ),i.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Je&&(i.r=wi(i.r),i.g=wi(i.g),i.b=wi(i.b))),i},fromWorkingColorSpace:function(i,e){return this.convert(i,this.workingColorSpace,e)},toWorkingColorSpace:function(i,e){return this.convert(i,e,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Rn?hr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,e=this.workingColorSpace){return i.fromArray(this.spaces[e].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,e,t){return i.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function yn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Oo=[.64,.33,.3,.6,.15,.06],Fo=[.2126,.7152,.0722],Bo=[.3127,.329],Ho=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Vo=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);$e.define({[Ni]:{primaries:Oo,whitePoint:Bo,transfer:hr,toXYZ:Ho,fromXYZ:Vo,luminanceCoefficients:Fo,workingColorSpaceConfig:{unpackColorSpace:Lt},outputColorSpaceConfig:{drawingBufferColorSpace:Lt}},[Lt]:{primaries:Oo,whitePoint:Bo,transfer:Je,toXYZ:Ho,fromXYZ:Vo,luminanceCoefficients:Fo,outputColorSpaceConfig:{drawingBufferColorSpace:Lt}}});let ai;class Ed{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ai===void 0&&(ai=tr("canvas")),ai.width=e.width,ai.height=e.height;const n=ai.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ai}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=tr("canvas");t.width=e.width,t.height=e.height;const n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);const s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=yn(r[o]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(yn(t[n]/255)*255):t[n]=yn(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Td=0;class fl{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Ln(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Sr(s[o].image)):r.push(Sr(s[o]))}else r=Sr(s);n.url=r}return t||(e.images[this.uuid]=n),n}}function Sr(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ed.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Cd=0;class Rt extends ki{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,n=Zn,s=Zn,r=rn,o=Kn,a=Kt,c=xn,h=Rt.DEFAULT_ANISOTROPY,d=Rn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=Ln(),this.name="",this.source=new fl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=h,this.format=a,this.internalFormat=null,this.type=c,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Qc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ss:e.x=e.x-Math.floor(e.x);break;case Zn:e.x=e.x<0?0:1;break;case pa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ss:e.y=e.y-Math.floor(e.y);break;case Zn:e.y=e.y<0?0:1;break;case pa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null;Rt.DEFAULT_MAPPING=Qc;Rt.DEFAULT_ANISOTROPY=1;class et{constructor(e=0,t=0,n=0,s=1){et.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*s+o[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r;const c=e.elements,h=c[0],d=c[4],l=c[8],u=c[1],p=c[5],m=c[9],_=c[2],g=c[6],f=c[10];if(Math.abs(d-u)<.01&&Math.abs(l-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(d+u)<.1&&Math.abs(l+_)<.1&&Math.abs(m+g)<.1&&Math.abs(h+p+f-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(h+1)/2,v=(p+1)/2,P=(f+1)/2,T=(d+u)/4,A=(l+_)/4,R=(m+g)/4;return b>v&&b>P?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=T/n,r=A/n):v>P?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=T/s,r=R/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=R/r),this.set(n,s,r,t),this}let E=Math.sqrt((g-m)*(g-m)+(l-_)*(l-_)+(u-d)*(u-d));return Math.abs(E)<.001&&(E=1),this.x=(g-m)/E,this.y=(l-_)/E,this.z=(u-d)/E,this.w=Math.acos((h+p+f-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wd extends ki{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t);const s={width:e,height:t,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new Rt(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,s=e.textures.length;n<s;n++)this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new fl(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Qn extends wd{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}}class pl extends Rt{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ad extends Rt{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Zn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ls{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,o,a){let c=n[s+0],h=n[s+1],d=n[s+2],l=n[s+3];const u=r[o+0],p=r[o+1],m=r[o+2],_=r[o+3];if(a===0){e[t+0]=c,e[t+1]=h,e[t+2]=d,e[t+3]=l;return}if(a===1){e[t+0]=u,e[t+1]=p,e[t+2]=m,e[t+3]=_;return}if(l!==_||c!==u||h!==p||d!==m){let g=1-a;const f=c*u+h*p+d*m+l*_,E=f>=0?1:-1,b=1-f*f;if(b>Number.EPSILON){const P=Math.sqrt(b),T=Math.atan2(P,f*E);g=Math.sin(g*T)/P,a=Math.sin(a*T)/P}const v=a*E;if(c=c*g+u*v,h=h*g+p*v,d=d*g+m*v,l=l*g+_*v,g===1-a){const P=1/Math.sqrt(c*c+h*h+d*d+l*l);c*=P,h*=P,d*=P,l*=P}}e[t]=c,e[t+1]=h,e[t+2]=d,e[t+3]=l}static multiplyQuaternionsFlat(e,t,n,s,r,o){const a=n[s],c=n[s+1],h=n[s+2],d=n[s+3],l=r[o],u=r[o+1],p=r[o+2],m=r[o+3];return e[t]=a*m+d*l+c*p-h*u,e[t+1]=c*m+d*u+h*l-a*p,e[t+2]=h*m+d*p+a*u-c*l,e[t+3]=d*m-a*l-c*u-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const n=e._x,s=e._y,r=e._z,o=e._order,a=Math.cos,c=Math.sin,h=a(n/2),d=a(s/2),l=a(r/2),u=c(n/2),p=c(s/2),m=c(r/2);switch(o){case"XYZ":this._x=u*d*l+h*p*m,this._y=h*p*l-u*d*m,this._z=h*d*m+u*p*l,this._w=h*d*l-u*p*m;break;case"YXZ":this._x=u*d*l+h*p*m,this._y=h*p*l-u*d*m,this._z=h*d*m-u*p*l,this._w=h*d*l+u*p*m;break;case"ZXY":this._x=u*d*l-h*p*m,this._y=h*p*l+u*d*m,this._z=h*d*m+u*p*l,this._w=h*d*l-u*p*m;break;case"ZYX":this._x=u*d*l-h*p*m,this._y=h*p*l+u*d*m,this._z=h*d*m-u*p*l,this._w=h*d*l+u*p*m;break;case"YZX":this._x=u*d*l+h*p*m,this._y=h*p*l+u*d*m,this._z=h*d*m-u*p*l,this._w=h*d*l-u*p*m;break;case"XZY":this._x=u*d*l-h*p*m,this._y=h*p*l-u*d*m,this._z=h*d*m+u*p*l,this._w=h*d*l+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,n=t[0],s=t[4],r=t[8],o=t[1],a=t[5],c=t[9],h=t[2],d=t[6],l=t[10],u=n+a+l;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-c)*p,this._y=(r-h)*p,this._z=(o-s)*p}else if(n>a&&n>l){const p=2*Math.sqrt(1+n-a-l);this._w=(d-c)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+h)/p}else if(a>l){const p=2*Math.sqrt(1+a-n-l);this._w=(r-h)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+l-n-a);this._w=(o-s)/p,this._x=(r+h)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ut(this.dot(e),-1,1)))}rotateTowards(e,t){const n=this.angleTo(e);if(n===0)return this;const s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const n=e._x,s=e._y,r=e._z,o=e._w,a=t._x,c=t._y,h=t._z,d=t._w;return this._x=n*d+o*a+s*h-r*c,this._y=s*d+o*c+r*a-n*h,this._z=r*d+o*h+n*c-s*a,this._w=o*d-n*a-s*c-r*h,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*e._w+n*e._x+s*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*s+t*this._y,this._z=p*r+t*this._z,this.normalize(),this}const h=Math.sqrt(c),d=Math.atan2(h,a),l=Math.sin((1-t)*d)/h,u=Math.sin(t*d)/h;return this._w=o*l+this._w*u,this._x=n*l+this._x*u,this._y=s*l+this._y*u,this._z=r*l+this._z*u,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(e=0,t=0,n=0){L.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Go.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Go.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,n=this.y,s=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(e){const t=this.x,n=this.y,s=this.z,r=e.x,o=e.y,a=e.z,c=e.w,h=2*(o*s-a*n),d=2*(a*t-r*s),l=2*(r*n-o*t);return this.x=t+c*h+o*l-a*d,this.y=n+c*d+a*h-r*l,this.z=s+c*l+r*d-o*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const n=e.x,s=e.y,r=e.z,o=t.x,a=t.y,c=t.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Mr.copy(this).projectOnVector(e),this.sub(Mr)}reflect(e){return this.sub(Mr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const n=this.dot(e)/t;return Math.acos(Ut(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){const s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Mr=new L,Go=new ls;class hs{constructor(e=new L(1/0,1/0,1/0),t=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const n=qt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const n=e.geometry;if(n!==void 0){const r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,qt):qt.fromBufferAttribute(r,o),qt.applyMatrix4(e.matrixWorld),this.expandByPoint(qt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ps.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ps.copy(n.boundingBox)),ps.applyMatrix4(e.matrixWorld),this.union(ps)}const s=e.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qt),qt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Gi),ms.subVectors(this.max,Gi),oi.subVectors(e.a,Gi),ci.subVectors(e.b,Gi),li.subVectors(e.c,Gi),bn.subVectors(ci,oi),En.subVectors(li,ci),Fn.subVectors(oi,li);let t=[0,-bn.z,bn.y,0,-En.z,En.y,0,-Fn.z,Fn.y,bn.z,0,-bn.x,En.z,0,-En.x,Fn.z,0,-Fn.x,-bn.y,bn.x,0,-En.y,En.x,0,-Fn.y,Fn.x,0];return!br(t,oi,ci,li,ms)||(t=[1,0,0,0,1,0,0,0,1],!br(t,oi,ci,li,ms))?!1:(gs.crossVectors(bn,En),t=[gs.x,gs.y,gs.z],br(t,oi,ci,li,ms))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const hn=[new L,new L,new L,new L,new L,new L,new L,new L],qt=new L,ps=new hs,oi=new L,ci=new L,li=new L,bn=new L,En=new L,Fn=new L,Gi=new L,ms=new L,gs=new L,Bn=new L;function br(i,e,t,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Bn.fromArray(i,r);const a=s.x*Math.abs(Bn.x)+s.y*Math.abs(Bn.y)+s.z*Math.abs(Bn.z),c=e.dot(Bn),h=t.dot(Bn),d=n.dot(Bn);if(Math.max(-Math.max(c,h,d),Math.min(c,h,d))>a)return!1}return!0}const Rd=new hs,Wi=new L,Er=new L;class dr{constructor(e=new L,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const n=this.center;t!==void 0?n.copy(t):Rd.setFromPoints(e).getCenter(n);let s=0;for(let r=0,o=e.length;r<o;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wi.subVectors(e,this.center);const t=Wi.lengthSq();if(t>this.radius*this.radius){const n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Wi,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Er.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wi.copy(e.center).add(Er)),this.expandByPoint(Wi.copy(e.center).sub(Er))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const dn=new L,Tr=new L,_s=new L,Tn=new L,Cr=new L,vs=new L,wr=new L;class ml{constructor(e=new L,t=new L(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=dn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dn.copy(this.origin).addScaledVector(this.direction,t),dn.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Tr.copy(e).add(t).multiplyScalar(.5),_s.copy(t).sub(e).normalize(),Tn.copy(this.origin).sub(Tr);const r=e.distanceTo(t)*.5,o=-this.direction.dot(_s),a=Tn.dot(this.direction),c=-Tn.dot(_s),h=Tn.lengthSq(),d=Math.abs(1-o*o);let l,u,p,m;if(d>0)if(l=o*c-a,u=o*a-c,m=r*d,l>=0)if(u>=-m)if(u<=m){const _=1/d;l*=_,u*=_,p=l*(l+o*u+2*a)+u*(o*l+u+2*c)+h}else u=r,l=Math.max(0,-(o*u+a)),p=-l*l+u*(u+2*c)+h;else u=-r,l=Math.max(0,-(o*u+a)),p=-l*l+u*(u+2*c)+h;else u<=-m?(l=Math.max(0,-(-o*r+a)),u=l>0?-r:Math.min(Math.max(-r,-c),r),p=-l*l+u*(u+2*c)+h):u<=m?(l=0,u=Math.min(Math.max(-r,-c),r),p=u*(u+2*c)+h):(l=Math.max(0,-(o*r+a)),u=l>0?r:Math.min(Math.max(-r,-c),r),p=-l*l+u*(u+2*c)+h);else u=o>0?-r:r,l=Math.max(0,-(o*u+a)),p=-l*l+u*(u+2*c)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,l),s&&s.copy(Tr).addScaledVector(_s,u),p}intersectSphere(e,t){dn.subVectors(e.center,this.origin);const n=dn.dot(this.direction),s=dn.dot(dn)-n*n,r=e.radius*e.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){const n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,o,a,c;const h=1/this.direction.x,d=1/this.direction.y,l=1/this.direction.z,u=this.origin;return h>=0?(n=(e.min.x-u.x)*h,s=(e.max.x-u.x)*h):(n=(e.max.x-u.x)*h,s=(e.min.x-u.x)*h),d>=0?(r=(e.min.y-u.y)*d,o=(e.max.y-u.y)*d):(r=(e.max.y-u.y)*d,o=(e.min.y-u.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),l>=0?(a=(e.min.z-u.z)*l,c=(e.max.z-u.z)*l):(a=(e.max.z-u.z)*l,c=(e.min.z-u.z)*l),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,dn)!==null}intersectTriangle(e,t,n,s,r){Cr.subVectors(t,e),vs.subVectors(n,e),wr.crossVectors(Cr,vs);let o=this.direction.dot(wr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Tn.subVectors(this.origin,e);const c=a*this.direction.dot(vs.crossVectors(Tn,vs));if(c<0)return null;const h=a*this.direction.dot(Cr.cross(Tn));if(h<0||c+h>o)return null;const d=-a*Tn.dot(wr);return d<0?null:this.at(d/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ct{constructor(e,t,n,s,r,o,a,c,h,d,l,u,p,m,_,g){ct.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,o,a,c,h,d,l,u,p,m,_,g)}set(e,t,n,s,r,o,a,c,h,d,l,u,p,m,_,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=a,f[13]=c,f[2]=h,f[6]=d,f[10]=l,f[14]=u,f[3]=p,f[7]=m,f[11]=_,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ct().fromArray(this.elements)}copy(e){const t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){const t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,n=e.elements,s=1/hi.setFromMatrixColumn(e,0).length(),r=1/hi.setFromMatrixColumn(e,1).length(),o=1/hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,n=e.x,s=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),h=Math.sin(s),d=Math.cos(r),l=Math.sin(r);if(e.order==="XYZ"){const u=o*d,p=o*l,m=a*d,_=a*l;t[0]=c*d,t[4]=-c*l,t[8]=h,t[1]=p+m*h,t[5]=u-_*h,t[9]=-a*c,t[2]=_-u*h,t[6]=m+p*h,t[10]=o*c}else if(e.order==="YXZ"){const u=c*d,p=c*l,m=h*d,_=h*l;t[0]=u+_*a,t[4]=m*a-p,t[8]=o*h,t[1]=o*l,t[5]=o*d,t[9]=-a,t[2]=p*a-m,t[6]=_+u*a,t[10]=o*c}else if(e.order==="ZXY"){const u=c*d,p=c*l,m=h*d,_=h*l;t[0]=u-_*a,t[4]=-o*l,t[8]=m+p*a,t[1]=p+m*a,t[5]=o*d,t[9]=_-u*a,t[2]=-o*h,t[6]=a,t[10]=o*c}else if(e.order==="ZYX"){const u=o*d,p=o*l,m=a*d,_=a*l;t[0]=c*d,t[4]=m*h-p,t[8]=u*h+_,t[1]=c*l,t[5]=_*h+u,t[9]=p*h-m,t[2]=-h,t[6]=a*c,t[10]=o*c}else if(e.order==="YZX"){const u=o*c,p=o*h,m=a*c,_=a*h;t[0]=c*d,t[4]=_-u*l,t[8]=m*l+p,t[1]=l,t[5]=o*d,t[9]=-a*d,t[2]=-h*d,t[6]=p*l+m,t[10]=u-_*l}else if(e.order==="XZY"){const u=o*c,p=o*h,m=a*c,_=a*h;t[0]=c*d,t[4]=-l,t[8]=h*d,t[1]=u*l+_,t[5]=o*d,t[9]=p*l-m,t[2]=m*l-p,t[6]=a*d,t[10]=_*l+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Pd,e,Id)}lookAt(e,t,n){const s=this.elements;return Ot.subVectors(e,t),Ot.lengthSq()===0&&(Ot.z=1),Ot.normalize(),Cn.crossVectors(n,Ot),Cn.lengthSq()===0&&(Math.abs(n.z)===1?Ot.x+=1e-4:Ot.z+=1e-4,Ot.normalize(),Cn.crossVectors(n,Ot)),Cn.normalize(),ys.crossVectors(Ot,Cn),s[0]=Cn.x,s[4]=ys.x,s[8]=Ot.x,s[1]=Cn.y,s[5]=ys.y,s[9]=Ot.y,s[2]=Cn.z,s[6]=ys.z,s[10]=Ot.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const n=e.elements,s=t.elements,r=this.elements,o=n[0],a=n[4],c=n[8],h=n[12],d=n[1],l=n[5],u=n[9],p=n[13],m=n[2],_=n[6],g=n[10],f=n[14],E=n[3],b=n[7],v=n[11],P=n[15],T=s[0],A=s[4],R=s[8],S=s[12],y=s[1],C=s[5],O=s[9],N=s[13],B=s[2],$=s[6],X=s[10],Y=s[14],G=s[3],ne=s[7],he=s[11],Se=s[15];return r[0]=o*T+a*y+c*B+h*G,r[4]=o*A+a*C+c*$+h*ne,r[8]=o*R+a*O+c*X+h*he,r[12]=o*S+a*N+c*Y+h*Se,r[1]=d*T+l*y+u*B+p*G,r[5]=d*A+l*C+u*$+p*ne,r[9]=d*R+l*O+u*X+p*he,r[13]=d*S+l*N+u*Y+p*Se,r[2]=m*T+_*y+g*B+f*G,r[6]=m*A+_*C+g*$+f*ne,r[10]=m*R+_*O+g*X+f*he,r[14]=m*S+_*N+g*Y+f*Se,r[3]=E*T+b*y+v*B+P*G,r[7]=E*A+b*C+v*$+P*ne,r[11]=E*R+b*O+v*X+P*he,r[15]=E*S+b*N+v*Y+P*Se,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],o=e[1],a=e[5],c=e[9],h=e[13],d=e[2],l=e[6],u=e[10],p=e[14],m=e[3],_=e[7],g=e[11],f=e[15];return m*(+r*c*l-s*h*l-r*a*u+n*h*u+s*a*p-n*c*p)+_*(+t*c*p-t*h*u+r*o*u-s*o*p+s*h*d-r*c*d)+g*(+t*h*l-t*a*p-r*o*l+n*o*p+r*a*d-n*h*d)+f*(-s*a*d-t*c*l+t*a*u+s*o*l-n*o*u+n*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){const e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],o=e[4],a=e[5],c=e[6],h=e[7],d=e[8],l=e[9],u=e[10],p=e[11],m=e[12],_=e[13],g=e[14],f=e[15],E=l*g*h-_*u*h+_*c*p-a*g*p-l*c*f+a*u*f,b=m*u*h-d*g*h-m*c*p+o*g*p+d*c*f-o*u*f,v=d*_*h-m*l*h+m*a*p-o*_*p-d*a*f+o*l*f,P=m*l*c-d*_*c-m*a*u+o*_*u+d*a*g-o*l*g,T=t*E+n*b+s*v+r*P;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/T;return e[0]=E*A,e[1]=(_*u*r-l*g*r-_*s*p+n*g*p+l*s*f-n*u*f)*A,e[2]=(a*g*r-_*c*r+_*s*h-n*g*h-a*s*f+n*c*f)*A,e[3]=(l*c*r-a*u*r-l*s*h+n*u*h+a*s*p-n*c*p)*A,e[4]=b*A,e[5]=(d*g*r-m*u*r+m*s*p-t*g*p-d*s*f+t*u*f)*A,e[6]=(m*c*r-o*g*r-m*s*h+t*g*h+o*s*f-t*c*f)*A,e[7]=(o*u*r-d*c*r+d*s*h-t*u*h-o*s*p+t*c*p)*A,e[8]=v*A,e[9]=(m*l*r-d*_*r-m*n*p+t*_*p+d*n*f-t*l*f)*A,e[10]=(o*_*r-m*a*r+m*n*h-t*_*h-o*n*f+t*a*f)*A,e[11]=(d*a*r-o*l*r-d*n*h+t*l*h+o*n*p-t*a*p)*A,e[12]=P*A,e[13]=(d*_*s-m*l*s+m*n*u-t*_*u-d*n*g+t*l*g)*A,e[14]=(m*a*s-o*_*s-m*n*c+t*_*c+o*n*g-t*a*g)*A,e[15]=(o*l*s-d*a*s+d*n*c-t*l*c-o*n*u+t*a*u)*A,this}scale(e){const t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const n=Math.cos(t),s=Math.sin(t),r=1-n,o=e.x,a=e.y,c=e.z,h=r*o,d=r*a;return this.set(h*o+n,h*a-s*c,h*c+s*a,0,h*a+s*c,d*a+n,d*c-s*o,0,h*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,o){return this.set(1,n,r,0,e,1,o,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){const s=this.elements,r=t._x,o=t._y,a=t._z,c=t._w,h=r+r,d=o+o,l=a+a,u=r*h,p=r*d,m=r*l,_=o*d,g=o*l,f=a*l,E=c*h,b=c*d,v=c*l,P=n.x,T=n.y,A=n.z;return s[0]=(1-(_+f))*P,s[1]=(p+v)*P,s[2]=(m-b)*P,s[3]=0,s[4]=(p-v)*T,s[5]=(1-(u+f))*T,s[6]=(g+E)*T,s[7]=0,s[8]=(m+b)*A,s[9]=(g-E)*A,s[10]=(1-(u+_))*A,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){const s=this.elements;let r=hi.set(s[0],s[1],s[2]).length();const o=hi.set(s[4],s[5],s[6]).length(),a=hi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),e.x=s[12],e.y=s[13],e.z=s[14],jt.copy(this);const h=1/r,d=1/o,l=1/a;return jt.elements[0]*=h,jt.elements[1]*=h,jt.elements[2]*=h,jt.elements[4]*=d,jt.elements[5]*=d,jt.elements[6]*=d,jt.elements[8]*=l,jt.elements[9]*=l,jt.elements[10]*=l,t.setFromRotationMatrix(jt),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,s,r,o,a=vn){const c=this.elements,h=2*r/(t-e),d=2*r/(n-s),l=(t+e)/(t-e),u=(n+s)/(n-s);let p,m;if(a===vn)p=-(o+r)/(o-r),m=-2*o*r/(o-r);else if(a===er)p=-o/(o-r),m=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=l,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,o,a=vn){const c=this.elements,h=1/(t-e),d=1/(n-s),l=1/(o-r),u=(t+e)*h,p=(n+s)*d;let m,_;if(a===vn)m=(o+r)*l,_=-2*l;else if(a===er)m=r*l,_=-1*l;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=_,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){const n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}}const hi=new L,jt=new ct,Pd=new L(0,0,0),Id=new L(1,1,1),Cn=new L,ys=new L,Ot=new L,Wo=new ct,Xo=new ls;class on{constructor(e=0,t=0,n=0,s=on.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){const s=e.elements,r=s[0],o=s[4],a=s[8],c=s[1],h=s[5],d=s[9],l=s[2],u=s[6],p=s[10];switch(t){case"XYZ":this._y=Math.asin(Ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ut(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-l,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-l,p),this._z=Math.atan2(-o,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ut(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,h));break;case"YZX":this._z=Math.asin(Ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,h),this._y=Math.atan2(-l,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,h),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wo.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wo,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xo.setFromEuler(this),this.setFromQuaternion(Xo,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}on.DEFAULT_ORDER="XYZ";class gl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Dd=0;const $o=new L,di=new ls,un=new ct,xs=new L,Xi=new L,Ld=new L,Ud=new ls,Yo=new L(1,0,0),qo=new L(0,1,0),jo=new L(0,0,1),Zo={type:"added"},zd={type:"removed"},ui={type:"childadded",child:null},Ar={type:"childremoved",child:null};class _t extends ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Dd++}),this.uuid=Ln(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_t.DEFAULT_UP.clone();const e=new L,t=new on,n=new ls,s=new L(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ct},normalMatrix:{value:new ze}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=_t.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new gl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.multiply(di),this}rotateOnWorldAxis(e,t){return di.setFromAxisAngle(e,t),this.quaternion.premultiply(di),this}rotateX(e){return this.rotateOnAxis(Yo,e)}rotateY(e){return this.rotateOnAxis(qo,e)}rotateZ(e){return this.rotateOnAxis(jo,e)}translateOnAxis(e,t){return $o.copy(e).applyQuaternion(this.quaternion),this.position.add($o.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yo,e)}translateY(e){return this.translateOnAxis(qo,e)}translateZ(e){return this.translateOnAxis(jo,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?xs.copy(e):xs.set(e,t,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(Xi,xs,this.up):un.lookAt(xs,Xi,this.up),this.quaternion.setFromRotationMatrix(un),s&&(un.extractRotation(s.matrixWorld),di.setFromRotationMatrix(un),this.quaternion.premultiply(di.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Zo),ui.child=e,this.dispatchEvent(ui),ui.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(zd),Ar.child=e,this.dispatchEvent(Ar),Ar.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),un.multiply(e.parent.matrixWorld)),e.applyMatrix4(un),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Zo),ui.child=e,this.dispatchEvent(ui),ui.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,e,Ld),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xi,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let h=0,d=c.length;h<d;h++){const l=c[h];r(e.shapes,l)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,h=this.material.length;c<h;c++)a.push(r(e.materials,this.material[c]));s.material=a}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(e.animations,c))}}if(t){const a=o(e.geometries),c=o(e.materials),h=o(e.textures),d=o(e.images),l=o(e.shapes),u=o(e.skeletons),p=o(e.animations),m=o(e.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),h.length>0&&(n.textures=h),d.length>0&&(n.images=d),l.length>0&&(n.shapes=l),u.length>0&&(n.skeletons=u),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(a){const c=[];for(const h in a){const d=a[h];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){const s=e.children[n];this.add(s.clone())}return this}}_t.DEFAULT_UP=new L(0,1,0);_t.DEFAULT_MATRIX_AUTO_UPDATE=!0;_t.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Zt=new L,fn=new L,Rr=new L,pn=new L,fi=new L,pi=new L,Ko=new L,Pr=new L,Ir=new L,Dr=new L,Lr=new et,Ur=new et,zr=new et;class Wt{constructor(e=new L,t=new L,n=new L){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Zt.subVectors(e,t),s.cross(Zt);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){Zt.subVectors(s,t),fn.subVectors(n,t),Rr.subVectors(e,t);const o=Zt.dot(Zt),a=Zt.dot(fn),c=Zt.dot(Rr),h=fn.dot(fn),d=fn.dot(Rr),l=o*h-a*a;if(l===0)return r.set(0,0,0),null;const u=1/l,p=(h*c-a*d)*u,m=(o*d-a*c)*u;return r.set(1-p-m,m,p)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(e,t,n,s,r,o,a,c){return this.getBarycoord(e,t,n,s,pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pn.x),c.addScaledVector(o,pn.y),c.addScaledVector(a,pn.z),c)}static getInterpolatedAttribute(e,t,n,s,r,o){return Lr.setScalar(0),Ur.setScalar(0),zr.setScalar(0),Lr.fromBufferAttribute(e,t),Ur.fromBufferAttribute(e,n),zr.fromBufferAttribute(e,s),o.setScalar(0),o.addScaledVector(Lr,r.x),o.addScaledVector(Ur,r.y),o.addScaledVector(zr,r.z),o}static isFrontFacing(e,t,n,s){return Zt.subVectors(n,t),fn.subVectors(e,t),Zt.cross(fn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zt.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),Zt.cross(fn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wt.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Wt.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return Wt.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return Wt.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wt.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const n=this.a,s=this.b,r=this.c;let o,a;fi.subVectors(s,n),pi.subVectors(r,n),Pr.subVectors(e,n);const c=fi.dot(Pr),h=pi.dot(Pr);if(c<=0&&h<=0)return t.copy(n);Ir.subVectors(e,s);const d=fi.dot(Ir),l=pi.dot(Ir);if(d>=0&&l<=d)return t.copy(s);const u=c*l-d*h;if(u<=0&&c>=0&&d<=0)return o=c/(c-d),t.copy(n).addScaledVector(fi,o);Dr.subVectors(e,r);const p=fi.dot(Dr),m=pi.dot(Dr);if(m>=0&&p<=m)return t.copy(r);const _=p*h-c*m;if(_<=0&&h>=0&&m<=0)return a=h/(h-m),t.copy(n).addScaledVector(pi,a);const g=d*m-p*l;if(g<=0&&l-d>=0&&p-m>=0)return Ko.subVectors(r,s),a=(l-d)/(l-d+(p-m)),t.copy(s).addScaledVector(Ko,a);const f=1/(g+_+u);return o=_*f,a=u*f,t.copy(n).addScaledVector(fi,o).addScaledVector(pi,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const _l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wn={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Nr(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}class Be{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Lt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,$e.toWorkingColorSpace(this,t),this}setRGB(e,t,n,s=$e.workingColorSpace){return this.r=e,this.g=t,this.b=n,$e.toWorkingColorSpace(this,s),this}setHSL(e,t,n,s=$e.workingColorSpace){if(e=yd(e,1),t=Ut(t,0,1),n=Ut(n,0,1),t===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Nr(o,r,e+1/3),this.g=Nr(o,r,e),this.b=Nr(o,r,e-1/3)}return $e.toWorkingColorSpace(this,s),this}setStyle(e,t=Lt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Lt){const n=_l[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=yn(e.r),this.g=yn(e.g),this.b=yn(e.b),this}copyLinearToSRGB(e){return this.r=wi(e.r),this.g=wi(e.g),this.b=wi(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Lt){return $e.fromWorkingColorSpace(Et.copy(this),e),Math.round(Ut(Et.r*255,0,255))*65536+Math.round(Ut(Et.g*255,0,255))*256+Math.round(Ut(Et.b*255,0,255))}getHexString(e=Lt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=$e.workingColorSpace){$e.fromWorkingColorSpace(Et.copy(this),t);const n=Et.r,s=Et.g,r=Et.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let c,h;const d=(a+o)/2;if(a===o)c=0,h=0;else{const l=o-a;switch(h=d<=.5?l/(o+a):l/(2-o-a),o){case n:c=(s-r)/l+(s<r?6:0);break;case s:c=(r-n)/l+2;break;case r:c=(n-s)/l+4;break}c/=6}return e.h=c,e.s=h,e.l=d,e}getRGB(e,t=$e.workingColorSpace){return $e.fromWorkingColorSpace(Et.copy(this),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Lt){$e.fromWorkingColorSpace(Et.copy(this),e);const t=Et.r,n=Et.g,s=Et.b;return e!==Lt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(wn),this.setHSL(wn.h+e,wn.s+t,wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(wn),e.getHSL(Ss);const n=yr(wn.h,Ss.h,t),s=yr(wn.s,Ss.s,t),r=yr(wn.l,Ss.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Et=new Be;Be.NAMES=_l;let Nd=0;class ei extends ki{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nd++}),this.uuid=Ln(),this.name="",this.blending=Ti,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ia,this.blendDst=sa,this.blendEquation=Yn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Be(0,0,0),this.blendAlpha=0,this.depthFunc=Pi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=zo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ri,this.stencilZFail=ri,this.stencilZPass=ri,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ti&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ia&&(n.blendSrc=this.blendSrc),this.blendDst!==sa&&(n.blendDst=this.blendDst),this.blendEquation!==Yn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Pi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==zo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ri&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ri&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ri&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(t){const r=s(e.textures),o=s(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let n=null;if(t!==null){const s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ai extends ei{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new Be(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=Jc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ft=new L,Ms=new Ie;class Qt{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ha,this.updateRanges=[],this.gpuType=_n,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ms.fromBufferAttribute(this,t),Ms.applyMatrix3(e),this.setXY(t,Ms.x,Ms.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qe(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=sn(t,this.array)),t}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=sn(t,this.array)),t}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=sn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=sn(t,this.array)),t}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ha&&(e.usage=this.usage),e}}class vl extends Qt{constructor(e,t,n){super(new Uint16Array(e),t,n)}}class yl extends Qt{constructor(e,t,n){super(new Uint32Array(e),t,n)}}class gt extends Qt{constructor(e,t,n){super(new Float32Array(e),t,n)}}let kd=0;const Gt=new ct,kr=new _t,mi=new L,Ft=new hs,$i=new hs,xt=new L;class Nt extends ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=Ln(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ul(e)?yl:vl)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new ze().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Gt.makeRotationFromQuaternion(e),this.applyMatrix4(Gt),this}rotateX(e){return Gt.makeRotationX(e),this.applyMatrix4(Gt),this}rotateY(e){return Gt.makeRotationY(e),this.applyMatrix4(Gt),this}rotateZ(e){return Gt.makeRotationZ(e),this.applyMatrix4(Gt),this}translate(e,t,n){return Gt.makeTranslation(e,t,n),this.applyMatrix4(Gt),this}scale(e,t,n){return Gt.makeScale(e,t,n),this.applyMatrix4(Gt),this}lookAt(e){return kr.lookAt(e),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mi).negate(),this.translate(mi.x,mi.y,mi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const n=[];for(let s=0,r=e.length;s<r;s++){const o=e[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new gt(n,3))}else{for(let n=0,s=t.count;n<s;n++){const r=e[n];t.setXYZ(n,r.x,r.y,r.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){const r=t[n];Ft.setFromBufferAttribute(r),this.morphTargetsRelative?(xt.addVectors(this.boundingBox.min,Ft.min),this.boundingBox.expandByPoint(xt),xt.addVectors(this.boundingBox.max,Ft.max),this.boundingBox.expandByPoint(xt)):(this.boundingBox.expandByPoint(Ft.min),this.boundingBox.expandByPoint(Ft.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(e){const n=this.boundingSphere.center;if(Ft.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){const a=t[r];$i.setFromBufferAttribute(a),this.morphTargetsRelative?(xt.addVectors(Ft.min,$i.min),Ft.expandByPoint(xt),xt.addVectors(Ft.max,$i.max),Ft.expandByPoint(xt)):(Ft.expandByPoint($i.min),Ft.expandByPoint($i.max))}Ft.getCenter(n);let s=0;for(let r=0,o=e.count;r<o;r++)xt.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(xt));if(t)for(let r=0,o=t.length;r<o;r++){const a=t[r],c=this.morphTargetsRelative;for(let h=0,d=a.count;h<d;h++)xt.fromBufferAttribute(a,h),c&&(mi.fromBufferAttribute(e,h),xt.add(mi)),s=Math.max(s,n.distanceToSquared(xt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=t.position,s=t.normal,r=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Qt(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let R=0;R<n.count;R++)a[R]=new L,c[R]=new L;const h=new L,d=new L,l=new L,u=new Ie,p=new Ie,m=new Ie,_=new L,g=new L;function f(R,S,y){h.fromBufferAttribute(n,R),d.fromBufferAttribute(n,S),l.fromBufferAttribute(n,y),u.fromBufferAttribute(r,R),p.fromBufferAttribute(r,S),m.fromBufferAttribute(r,y),d.sub(h),l.sub(h),p.sub(u),m.sub(u);const C=1/(p.x*m.y-m.x*p.y);isFinite(C)&&(_.copy(d).multiplyScalar(m.y).addScaledVector(l,-p.y).multiplyScalar(C),g.copy(l).multiplyScalar(p.x).addScaledVector(d,-m.x).multiplyScalar(C),a[R].add(_),a[S].add(_),a[y].add(_),c[R].add(g),c[S].add(g),c[y].add(g))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let R=0,S=E.length;R<S;++R){const y=E[R],C=y.start,O=y.count;for(let N=C,B=C+O;N<B;N+=3)f(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const b=new L,v=new L,P=new L,T=new L;function A(R){P.fromBufferAttribute(s,R),T.copy(P);const S=a[R];b.copy(S),b.sub(P.multiplyScalar(P.dot(S))).normalize(),v.crossVectors(T,S);const C=v.dot(c[R])<0?-1:1;o.setXYZW(R,b.x,b.y,b.z,C)}for(let R=0,S=E.length;R<S;++R){const y=E[R],C=y.start,O=y.count;for(let N=C,B=C+O;N<B;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Qt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,p=n.count;u<p;u++)n.setXYZ(u,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,h=new L,d=new L,l=new L;if(e)for(let u=0,p=e.count;u<p;u+=3){const m=e.getX(u+0),_=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(t,m),r.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),d.subVectors(o,r),l.subVectors(s,r),d.cross(l),a.fromBufferAttribute(n,m),c.fromBufferAttribute(n,_),h.fromBufferAttribute(n,g),a.add(d),c.add(d),h.add(d),n.setXYZ(m,a.x,a.y,a.z),n.setXYZ(_,c.x,c.y,c.z),n.setXYZ(g,h.x,h.y,h.z)}else for(let u=0,p=t.count;u<p;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),o.fromBufferAttribute(t,u+2),d.subVectors(o,r),l.subVectors(s,r),d.cross(l),n.setXYZ(u+0,d.x,d.y,d.z),n.setXYZ(u+1,d.x,d.y,d.z),n.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xt.fromBufferAttribute(e,t),xt.normalize(),e.setXYZ(t,xt.x,xt.y,xt.z)}toNonIndexed(){function e(a,c){const h=a.array,d=a.itemSize,l=a.normalized,u=new h.constructor(c.length*d);let p=0,m=0;for(let _=0,g=c.length;_<g;_++){a.isInterleavedBufferAttribute?p=c[_]*a.data.stride+a.offset:p=c[_]*d;for(let f=0;f<d;f++)u[m++]=h[p++]}return new Qt(u,d,l)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Nt,n=this.index.array,s=this.attributes;for(const a in s){const c=s[a],h=e(c,n);t.setAttribute(a,h)}const r=this.morphAttributes;for(const a in r){const c=[],h=r[a];for(let d=0,l=h.length;d<l;d++){const u=h[d],p=e(u,n);c.push(p)}t.morphAttributes[a]=c}t.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const h=o[a];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const h in c)c[h]!==void 0&&(e[h]=c[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const n=this.attributes;for(const c in n){const h=n[c];e.data.attributes[c]=h.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const h=this.morphAttributes[c],d=[];for(let l=0,u=h.length;l<u;l++){const p=h[l];d.push(p.toJSON(e.data))}d.length>0&&(s[c]=d,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const n=e.index;n!==null&&this.setIndex(n.clone(t));const s=e.attributes;for(const h in s){const d=s[h];this.setAttribute(h,d.clone(t))}const r=e.morphAttributes;for(const h in r){const d=[],l=r[h];for(let u=0,p=l.length;u<p;u++)d.push(l[u].clone(t));this.morphAttributes[h]=d}this.morphTargetsRelative=e.morphTargetsRelative;const o=e.groups;for(let h=0,d=o.length;h<d;h++){const l=o[h];this.addGroup(l.start,l.count,l.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jo=new ct,Hn=new ml,bs=new dr,Qo=new L,Es=new L,Ts=new L,Cs=new L,Or=new L,ws=new L,ec=new L,As=new L;class Pe extends _t{constructor(e=new Nt,t=new Ai){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(s,e);const a=this.morphTargetInfluences;if(r&&a){ws.set(0,0,0);for(let c=0,h=r.length;c<h;c++){const d=a[c],l=r[c];d!==0&&(Or.fromBufferAttribute(l,e),o?ws.addScaledVector(Or,d):ws.addScaledVector(Or.sub(t),d))}t.add(ws)}return t}raycast(e,t){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),bs.copy(n.boundingSphere),bs.applyMatrix4(r),Hn.copy(e.ray).recast(e.near),!(bs.containsPoint(Hn.origin)===!1&&(Hn.intersectSphere(bs,Qo)===null||Hn.origin.distanceToSquared(Qo)>(e.far-e.near)**2))&&(Jo.copy(r).invert(),Hn.copy(e.ray).applyMatrix4(Jo),!(n.boundingBox!==null&&Hn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Hn)))}_computeIntersections(e,t,n){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,h=r.attributes.uv,d=r.attributes.uv1,l=r.attributes.normal,u=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],f=o[g.materialIndex],E=Math.max(g.start,p.start),b=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let v=E,P=b;v<P;v+=3){const T=a.getX(v),A=a.getX(v+1),R=a.getX(v+2);s=Rs(this,f,e,n,h,d,l,T,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(a.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){const E=a.getX(g),b=a.getX(g+1),v=a.getX(g+2);s=Rs(this,o,e,n,h,d,l,E,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let m=0,_=u.length;m<_;m++){const g=u[m],f=o[g.materialIndex],E=Math.max(g.start,p.start),b=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let v=E,P=b;v<P;v+=3){const T=v,A=v+1,R=v+2;s=Rs(this,f,e,n,h,d,l,T,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,t.push(s))}}else{const m=Math.max(0,p.start),_=Math.min(c.count,p.start+p.count);for(let g=m,f=_;g<f;g+=3){const E=g,b=g+1,v=g+2;s=Rs(this,o,e,n,h,d,l,E,b,v),s&&(s.faceIndex=Math.floor(g/3),t.push(s))}}}}function Od(i,e,t,n,s,r,o,a){let c;if(e.side===zt?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,e.side===Nn,a),c===null)return null;As.copy(a),As.applyMatrix4(i.matrixWorld);const h=t.ray.origin.distanceTo(As);return h<t.near||h>t.far?null:{distance:h,point:As.clone(),object:i}}function Rs(i,e,t,n,s,r,o,a,c,h){i.getVertexPosition(a,Es),i.getVertexPosition(c,Ts),i.getVertexPosition(h,Cs);const d=Od(i,e,t,n,Es,Ts,Cs,ec);if(d){const l=new L;Wt.getBarycoord(ec,Es,Ts,Cs,l),s&&(d.uv=Wt.getInterpolatedAttribute(s,a,c,h,l,new Ie)),r&&(d.uv1=Wt.getInterpolatedAttribute(r,a,c,h,l,new Ie)),o&&(d.normal=Wt.getInterpolatedAttribute(o,a,c,h,l,new L),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const u={a,b:c,c:h,normal:new L,materialIndex:0};Wt.getNormal(Es,Ts,Cs,u.normal),d.face=u,d.barycoord=l}return d}class nt extends Nt{constructor(e=1,t=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],h=[],d=[],l=[];let u=0,p=0;m("z","y","x",-1,-1,n,t,e,o,r,0),m("z","y","x",1,-1,n,t,-e,o,r,1),m("x","z","y",1,1,e,n,t,s,o,2),m("x","z","y",1,-1,e,n,-t,s,o,3),m("x","y","z",1,-1,e,t,n,s,r,4),m("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new gt(h,3)),this.setAttribute("normal",new gt(d,3)),this.setAttribute("uv",new gt(l,2));function m(_,g,f,E,b,v,P,T,A,R,S){const y=v/A,C=P/R,O=v/2,N=P/2,B=T/2,$=A+1,X=R+1;let Y=0,G=0;const ne=new L;for(let he=0;he<X;he++){const Se=he*C-N;for(let Oe=0;Oe<$;Oe++){const tt=Oe*y-O;ne[_]=tt*E,ne[g]=Se*b,ne[f]=B,h.push(ne.x,ne.y,ne.z),ne[_]=0,ne[g]=0,ne[f]=T>0?1:-1,d.push(ne.x,ne.y,ne.z),l.push(Oe/A),l.push(1-he/R),Y+=1}}for(let he=0;he<R;he++)for(let Se=0;Se<A;Se++){const Oe=u+Se+$*he,tt=u+Se+$*(he+1),j=u+(Se+1)+$*(he+1),te=u+(Se+1)+$*he;c.push(Oe,tt,te),c.push(tt,j,te),G+=6}a.addGroup(p,G,S),p+=G,u+=Y}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function zi(i){const e={};for(const t in i){e[t]={};for(const n in i[t]){const s=i[t][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone():Array.isArray(s)?e[t][n]=s.slice():e[t][n]=s}}return e}function At(i){const e={};for(let t=0;t<i.length;t++){const n=zi(i[t]);for(const s in n)e[s]=n[s]}return e}function Fd(i){const e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function xl(i){const e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:$e.workingColorSpace}const Bd={clone:zi,merge:At};var Hd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends ei{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hd,this.fragmentShader=Vd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=zi(e.uniforms),this.uniformsGroups=Fd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?t.uniforms[s]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[s]={type:"m4",value:o.toArray()}:t.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}}class Sl extends _t{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=vn}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const An=new L,tc=new Ie,nc=new Ie;class Bt extends Sl{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Va*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Va*2*Math.atan(Math.tan(vr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(An.x,An.y).multiplyScalar(-e/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(An.x,An.y).multiplyScalar(-e/An.z)}getViewSize(e,t){return this.getViewBounds(e,tc,nc),t.subVectors(nc,tc)}setViewOffset(e,t,n,s,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(vr*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,h=o.fullHeight;r+=o.offsetX*s/c,t-=o.offsetY*n/h,s*=o.width/c,n*=o.height/h}const a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const gi=-90,_i=1;class Gd extends _t{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Bt(gi,_i,e,t);s.layers=this.layers,this.add(s);const r=new Bt(gi,_i,e,t);r.layers=this.layers,this.add(r);const o=new Bt(gi,_i,e,t);o.layers=this.layers,this.add(o);const a=new Bt(gi,_i,e,t);a.layers=this.layers,this.add(a);const c=new Bt(gi,_i,e,t);c.layers=this.layers,this.add(c);const h=new Bt(gi,_i,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[n,s,r,o,a,c]=t;for(const h of t)this.remove(h);if(e===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===er)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,h,d]=this.children,l=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,s),e.render(t,r),e.setRenderTarget(n,1,s),e.render(t,o),e.setRenderTarget(n,2,s),e.render(t,a),e.setRenderTarget(n,3,s),e.render(t,c),e.setRenderTarget(n,4,s),e.render(t,h),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,s),e.render(t,d),e.setRenderTarget(l,u,p),e.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ml extends Rt{constructor(e,t,n,s,r,o,a,c,h,d){e=e!==void 0?e:[],t=t!==void 0?t:Ii,super(e,t,n,s,r,o,a,c,h,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Wd extends Qn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Ml(s,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:rn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new nt(5,5,5),r=new kn({name:"CubemapFromEquirect",uniforms:zi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:zt,blending:In});r.uniforms.tEquirect.value=t;const o=new Pe(s,r),a=t.minFilter;return t.minFilter===Kn&&(t.minFilter=rn),new Gd(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,s){const r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,s);e.setRenderTarget(r)}}const Fr=new L,Xd=new L,$d=new ze;class Xn{constructor(e=new L(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){const s=Fr.subVectors(n,t).cross(Xd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const n=e.delta(Fr),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const r=-(e.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){const t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const n=t||$d.getNormalMatrix(e),s=this.coplanarPoint(Fr).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Vn=new dr,Ps=new L;class ho{constructor(e=new Xn,t=new Xn,n=new Xn,s=new Xn,r=new Xn,o=new Xn){this.planes=[e,t,n,s,r,o]}set(e,t,n,s,r,o){const a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(e){const t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn){const n=this.planes,s=e.elements,r=s[0],o=s[1],a=s[2],c=s[3],h=s[4],d=s[5],l=s[6],u=s[7],p=s[8],m=s[9],_=s[10],g=s[11],f=s[12],E=s[13],b=s[14],v=s[15];if(n[0].setComponents(c-r,u-h,g-p,v-f).normalize(),n[1].setComponents(c+r,u+h,g+p,v+f).normalize(),n[2].setComponents(c+o,u+d,g+m,v+E).normalize(),n[3].setComponents(c-o,u-d,g-m,v-E).normalize(),n[4].setComponents(c-a,u-l,g-_,v-b).normalize(),t===vn)n[5].setComponents(c+a,u+l,g+_,v+b).normalize();else if(t===er)n[5].setComponents(a,l,_,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Vn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Vn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Vn)}intersectsSprite(e){return Vn.center.set(0,0,0),Vn.radius=.7071067811865476,Vn.applyMatrix4(e.matrixWorld),this.intersectsSphere(Vn)}intersectsSphere(e){const t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let n=0;n<6;n++){const s=t[n];if(Ps.x=s.normal.x>0?e.max.x:e.min.x,Ps.y=s.normal.y>0?e.max.y:e.min.y,Ps.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ps)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function bl(){let i=null,e=!1,t=null,n=null;function s(r,o){t(r,o),n=i.requestAnimationFrame(s)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function Yd(i){const e=new WeakMap;function t(a,c){const h=a.array,d=a.usage,l=h.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,h,d),a.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:u,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:a.version,size:l}}function n(a,c,h){const d=c.array,l=c.updateRanges;if(i.bindBuffer(h,a),l.length===0)i.bufferSubData(h,0,d);else{l.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<l.length;p++){const m=l[u],_=l[p];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++u,l[u]=_)}l.length=u+1;for(let p=0,m=l.length;p<m;p++){const _=l[p];i.bufferSubData(h,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=e.get(a);c&&(i.deleteBuffer(c.buffer),e.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=e.get(a);(!d||d.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const h=e.get(a);if(h===void 0)e.set(a,t(a,c));else if(h.version<a.version){if(h.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,a,c),h.version=a.version}}return{get:s,remove:r,update:o}}class ur extends Nt{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};const r=e/2,o=t/2,a=Math.floor(n),c=Math.floor(s),h=a+1,d=c+1,l=e/a,u=t/c,p=[],m=[],_=[],g=[];for(let f=0;f<d;f++){const E=f*u-o;for(let b=0;b<h;b++){const v=b*l-r;m.push(v,-E,0),_.push(0,0,1),g.push(b/a),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let E=0;E<a;E++){const b=E+h*f,v=E+h*(f+1),P=E+1+h*(f+1),T=E+1+h*f;p.push(b,v,T),p.push(v,P,T)}this.setIndex(p),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ur(e.width,e.height,e.widthSegments,e.heightSegments)}}var qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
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
#endif`,Zd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Kd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Qd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,eu=`#ifdef USE_AOMAP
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
#endif`,tu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,nu=`#ifdef USE_BATCHING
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
#endif`,iu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,su=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ru=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,au=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ou=`#ifdef USE_IRIDESCENCE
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
#endif`,cu=`#ifdef USE_BUMPMAP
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
#endif`,lu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,hu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,du=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,fu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,pu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,mu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,gu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,_u=`#define PI 3.141592653589793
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
} // validated`,vu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,yu=`vec3 transformedNormal = objectNormal;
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
#endif`,xu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Su=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Eu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Cu=`#ifdef USE_ENVMAP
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
#endif`,wu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Au=`#ifdef USE_ENVMAP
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
#endif`,Ru=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Pu=`#ifdef USE_ENVMAP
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
#endif`,Iu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Du=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Lu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Uu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,zu=`#ifdef USE_GRADIENTMAP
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
}`,Nu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ku=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Ou=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fu=`uniform bool receiveShadow;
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
#endif`,Bu=`#ifdef USE_ENVMAP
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
#endif`,Hu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xu=`PhysicalMaterial material;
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
#endif`,$u=`struct PhysicalMaterial {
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
}`,Yu=`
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
#endif`,qu=`#if defined( RE_IndirectDiffuse )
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
#endif`,ju=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zu=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ku=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ju=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,nf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,sf=`#if defined( USE_POINTS_UV )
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
#endif`,rf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,af=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,cf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hf=`#ifdef USE_MORPHTARGETS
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
#endif`,df=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ff=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,_f=`#ifdef USE_NORMALMAP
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
#endif`,vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,yf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Sf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ef=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Cf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Af=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,If=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Lf=`float getShadowMask() {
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
}`,Uf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zf=`#ifdef USE_SKINNING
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
#endif`,Nf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,kf=`#ifdef USE_SKINNING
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
#endif`,Of=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ff=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Vf=`#ifdef USE_TRANSMISSION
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
#endif`,Gf=`#ifdef USE_TRANSMISSION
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
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,$f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Yf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const qf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,jf=`uniform sampler2D t2D;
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ep=`#include <common>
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
}`,tp=`#if DEPTH_PACKING == 3200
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
}`,np=`#define DISTANCE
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
}`,ip=`#define DISTANCE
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
}`,sp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,rp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ap=`uniform float scale;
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
}`,op=`uniform vec3 diffuse;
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
}`,cp=`#include <common>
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
}`,lp=`uniform vec3 diffuse;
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
}`,hp=`#define LAMBERT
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
}`,dp=`#define LAMBERT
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
}`,up=`#define MATCAP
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
}`,fp=`#define MATCAP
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
}`,pp=`#define NORMAL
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
}`,mp=`#define NORMAL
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
}`,gp=`#define PHONG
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
}`,_p=`#define PHONG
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
}`,vp=`#define STANDARD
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
}`,yp=`#define STANDARD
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
}`,xp=`#define TOON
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
}`,Sp=`#define TOON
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
}`,Mp=`uniform float size;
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
}`,bp=`uniform vec3 diffuse;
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
}`,Ep=`#include <common>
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
}`,Tp=`uniform vec3 color;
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
}`,wp=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:qd,alphahash_pars_fragment:jd,alphamap_fragment:Zd,alphamap_pars_fragment:Kd,alphatest_fragment:Jd,alphatest_pars_fragment:Qd,aomap_fragment:eu,aomap_pars_fragment:tu,batching_pars_vertex:nu,batching_vertex:iu,begin_vertex:su,beginnormal_vertex:ru,bsdfs:au,iridescence_fragment:ou,bumpmap_pars_fragment:cu,clipping_planes_fragment:lu,clipping_planes_pars_fragment:hu,clipping_planes_pars_vertex:du,clipping_planes_vertex:uu,color_fragment:fu,color_pars_fragment:pu,color_pars_vertex:mu,color_vertex:gu,common:_u,cube_uv_reflection_fragment:vu,defaultnormal_vertex:yu,displacementmap_pars_vertex:xu,displacementmap_vertex:Su,emissivemap_fragment:Mu,emissivemap_pars_fragment:bu,colorspace_fragment:Eu,colorspace_pars_fragment:Tu,envmap_fragment:Cu,envmap_common_pars_fragment:wu,envmap_pars_fragment:Au,envmap_pars_vertex:Ru,envmap_physical_pars_fragment:Bu,envmap_vertex:Pu,fog_vertex:Iu,fog_pars_vertex:Du,fog_fragment:Lu,fog_pars_fragment:Uu,gradientmap_pars_fragment:zu,lightmap_pars_fragment:Nu,lights_lambert_fragment:ku,lights_lambert_pars_fragment:Ou,lights_pars_begin:Fu,lights_toon_fragment:Hu,lights_toon_pars_fragment:Vu,lights_phong_fragment:Gu,lights_phong_pars_fragment:Wu,lights_physical_fragment:Xu,lights_physical_pars_fragment:$u,lights_fragment_begin:Yu,lights_fragment_maps:qu,lights_fragment_end:ju,logdepthbuf_fragment:Zu,logdepthbuf_pars_fragment:Ku,logdepthbuf_pars_vertex:Ju,logdepthbuf_vertex:Qu,map_fragment:ef,map_pars_fragment:tf,map_particle_fragment:nf,map_particle_pars_fragment:sf,metalnessmap_fragment:rf,metalnessmap_pars_fragment:af,morphinstance_vertex:of,morphcolor_vertex:cf,morphnormal_vertex:lf,morphtarget_pars_vertex:hf,morphtarget_vertex:df,normal_fragment_begin:uf,normal_fragment_maps:ff,normal_pars_fragment:pf,normal_pars_vertex:mf,normal_vertex:gf,normalmap_pars_fragment:_f,clearcoat_normal_fragment_begin:vf,clearcoat_normal_fragment_maps:yf,clearcoat_pars_fragment:xf,iridescence_pars_fragment:Sf,opaque_fragment:Mf,packing:bf,premultiplied_alpha_fragment:Ef,project_vertex:Tf,dithering_fragment:Cf,dithering_pars_fragment:wf,roughnessmap_fragment:Af,roughnessmap_pars_fragment:Rf,shadowmap_pars_fragment:Pf,shadowmap_pars_vertex:If,shadowmap_vertex:Df,shadowmask_pars_fragment:Lf,skinbase_vertex:Uf,skinning_pars_vertex:zf,skinning_vertex:Nf,skinnormal_vertex:kf,specularmap_fragment:Of,specularmap_pars_fragment:Ff,tonemapping_fragment:Bf,tonemapping_pars_fragment:Hf,transmission_fragment:Vf,transmission_pars_fragment:Gf,uv_pars_fragment:Wf,uv_pars_vertex:Xf,uv_vertex:$f,worldpos_vertex:Yf,background_vert:qf,background_frag:jf,backgroundCube_vert:Zf,backgroundCube_frag:Kf,cube_vert:Jf,cube_frag:Qf,depth_vert:ep,depth_frag:tp,distanceRGBA_vert:np,distanceRGBA_frag:ip,equirect_vert:sp,equirect_frag:rp,linedashed_vert:ap,linedashed_frag:op,meshbasic_vert:cp,meshbasic_frag:lp,meshlambert_vert:hp,meshlambert_frag:dp,meshmatcap_vert:up,meshmatcap_frag:fp,meshnormal_vert:pp,meshnormal_frag:mp,meshphong_vert:gp,meshphong_frag:_p,meshphysical_vert:vp,meshphysical_frag:yp,meshtoon_vert:xp,meshtoon_frag:Sp,points_vert:Mp,points_frag:bp,shadow_vert:Ep,shadow_frag:Tp,sprite_vert:Cp,sprite_frag:wp},ie={common:{diffuse:{value:new Be(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Be(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Be(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Be(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},tn={basic:{uniforms:At([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:At([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Be(0)}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:At([ie.common,ie.specularmap,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,ie.lights,{emissive:{value:new Be(0)},specular:{value:new Be(1118481)},shininess:{value:30}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:At([ie.common,ie.envmap,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.roughnessmap,ie.metalnessmap,ie.fog,ie.lights,{emissive:{value:new Be(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:At([ie.common,ie.aomap,ie.lightmap,ie.emissivemap,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.gradientmap,ie.fog,ie.lights,{emissive:{value:new Be(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:At([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,ie.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:At([ie.points,ie.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:At([ie.common,ie.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:At([ie.common,ie.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:At([ie.common,ie.bumpmap,ie.normalmap,ie.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:At([ie.sprite,ie.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distanceRGBA:{uniforms:At([ie.common,ie.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distanceRGBA_vert,fragmentShader:ke.distanceRGBA_frag},shadow:{uniforms:At([ie.lights,ie.fog,{color:{value:new Be(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};tn.physical={uniforms:At([tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Be(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Be(0)},specularColor:{value:new Be(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const Is={r:0,b:0,g:0},Gn=new on,Ap=new ct;function Rp(i,e,t,n,s,r,o){const a=new Be(0);let c=r===!0?0:1,h,d,l=null,u=0,p=null;function m(E){let b=E.isScene===!0?E.background:null;return b&&b.isTexture&&(b=(E.backgroundBlurriness>0?t:e).get(b)),b}function _(E){let b=!1;const v=m(E);v===null?f(a,c):v&&v.isColor&&(f(v,1),b=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(E,b){const v=m(b);v&&(v.isCubeTexture||v.mapping===lr)?(d===void 0&&(d=new Pe(new nt(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:zi(tn.backgroundCube.uniforms),vertexShader:tn.backgroundCube.vertexShader,fragmentShader:tn.backgroundCube.fragmentShader,side:zt,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(P,T,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Gn.copy(b.backgroundRotation),Gn.x*=-1,Gn.y*=-1,Gn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Gn.y*=-1,Gn.z*=-1),d.material.uniforms.envMap.value=v,d.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(Ap.makeRotationFromEuler(Gn)),d.material.toneMapped=$e.getTransfer(v.colorSpace)!==Je,(l!==v||u!==v.version||p!==i.toneMapping)&&(d.material.needsUpdate=!0,l=v,u=v.version,p=i.toneMapping),d.layers.enableAll(),E.unshift(d,d.geometry,d.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new Pe(new ur(2,2),new kn({name:"BackgroundMaterial",uniforms:zi(tn.background.uniforms),vertexShader:tn.background.vertexShader,fragmentShader:tn.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.toneMapped=$e.getTransfer(v.colorSpace)!==Je,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(l!==v||u!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,l=v,u=v.version,p=i.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null))}function f(E,b){E.getRGB(Is,xl(i)),n.buffers.color.setClear(Is.r,Is.g,Is.b,b,o)}return{getClearColor:function(){return a},setClearColor:function(E,b=1){a.set(E),c=b,f(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(E){c=E,f(a,c)},render:_,addToRenderList:g}}function Pp(i,e){const t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null);let r=s,o=!1;function a(y,C,O,N,B){let $=!1;const X=l(N,O,C);r!==X&&(r=X,h(r.object)),$=p(y,N,O,B),$&&m(y,N,O,B),B!==null&&e.update(B,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(y,C,O,N),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function c(){return i.createVertexArray()}function h(y){return i.bindVertexArray(y)}function d(y){return i.deleteVertexArray(y)}function l(y,C,O){const N=O.wireframe===!0;let B=n[y.id];B===void 0&&(B={},n[y.id]=B);let $=B[C.id];$===void 0&&($={},B[C.id]=$);let X=$[N];return X===void 0&&(X=u(c()),$[N]=X),X}function u(y){const C=[],O=[],N=[];for(let B=0;B<t;B++)C[B]=0,O[B]=0,N[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:O,attributeDivisors:N,object:y,attributes:{},index:null}}function p(y,C,O,N){const B=r.attributes,$=C.attributes;let X=0;const Y=O.getAttributes();for(const G in Y)if(Y[G].location>=0){const he=B[G];let Se=$[G];if(Se===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(Se=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(Se=y.instanceColor)),he===void 0||he.attribute!==Se||Se&&he.data!==Se.data)return!0;X++}return r.attributesNum!==X||r.index!==N}function m(y,C,O,N){const B={},$=C.attributes;let X=0;const Y=O.getAttributes();for(const G in Y)if(Y[G].location>=0){let he=$[G];he===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(he=y.instanceColor));const Se={};Se.attribute=he,he&&he.data&&(Se.data=he.data),B[G]=Se,X++}r.attributes=B,r.attributesNum=X,r.index=N}function _(){const y=r.newAttributes;for(let C=0,O=y.length;C<O;C++)y[C]=0}function g(y){f(y,0)}function f(y,C){const O=r.newAttributes,N=r.enabledAttributes,B=r.attributeDivisors;O[y]=1,N[y]===0&&(i.enableVertexAttribArray(y),N[y]=1),B[y]!==C&&(i.vertexAttribDivisor(y,C),B[y]=C)}function E(){const y=r.newAttributes,C=r.enabledAttributes;for(let O=0,N=C.length;O<N;O++)C[O]!==y[O]&&(i.disableVertexAttribArray(O),C[O]=0)}function b(y,C,O,N,B,$,X){X===!0?i.vertexAttribIPointer(y,C,O,B,$):i.vertexAttribPointer(y,C,O,N,B,$)}function v(y,C,O,N){_();const B=N.attributes,$=O.getAttributes(),X=C.defaultAttributeValues;for(const Y in $){const G=$[Y];if(G.location>=0){let ne=B[Y];if(ne===void 0&&(Y==="instanceMatrix"&&y.instanceMatrix&&(ne=y.instanceMatrix),Y==="instanceColor"&&y.instanceColor&&(ne=y.instanceColor)),ne!==void 0){const he=ne.normalized,Se=ne.itemSize,Oe=e.get(ne);if(Oe===void 0)continue;const tt=Oe.buffer,j=Oe.type,te=Oe.bytesPerElement,ve=j===i.INT||j===i.UNSIGNED_INT||ne.gpuType===so;if(ne.isInterleavedBufferAttribute){const re=ne.data,we=re.stride,De=ne.offset;if(re.isInstancedInterleavedBuffer){for(let Fe=0;Fe<G.locationSize;Fe++)f(G.location+Fe,re.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let Fe=0;Fe<G.locationSize;Fe++)g(G.location+Fe);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let Fe=0;Fe<G.locationSize;Fe++)b(G.location+Fe,Se/G.locationSize,j,he,we*te,(De+Se/G.locationSize*Fe)*te,ve)}else{if(ne.isInstancedBufferAttribute){for(let re=0;re<G.locationSize;re++)f(G.location+re,ne.meshPerAttribute);y.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let re=0;re<G.locationSize;re++)g(G.location+re);i.bindBuffer(i.ARRAY_BUFFER,tt);for(let re=0;re<G.locationSize;re++)b(G.location+re,Se/G.locationSize,j,he,Se*te,Se/G.locationSize*re*te,ve)}}else if(X!==void 0){const he=X[Y];if(he!==void 0)switch(he.length){case 2:i.vertexAttrib2fv(G.location,he);break;case 3:i.vertexAttrib3fv(G.location,he);break;case 4:i.vertexAttrib4fv(G.location,he);break;default:i.vertexAttrib1fv(G.location,he)}}}}E()}function P(){R();for(const y in n){const C=n[y];for(const O in C){const N=C[O];for(const B in N)d(N[B].object),delete N[B];delete C[O]}delete n[y]}}function T(y){if(n[y.id]===void 0)return;const C=n[y.id];for(const O in C){const N=C[O];for(const B in N)d(N[B].object),delete N[B];delete C[O]}delete n[y.id]}function A(y){for(const C in n){const O=n[C];if(O[y.id]===void 0)continue;const N=O[y.id];for(const B in N)d(N[B].object),delete N[B];delete O[y.id]}}function R(){S(),o=!0,r!==s&&(r=s,h(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:T,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:E}}function Ip(i,e,t){let n;function s(h){n=h}function r(h,d){i.drawArrays(n,h,d),t.update(d,n,1)}function o(h,d,l){l!==0&&(i.drawArraysInstanced(n,h,d,l),t.update(d,n,l))}function a(h,d,l){if(l===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,d,0,l);let p=0;for(let m=0;m<l;m++)p+=d[m];t.update(p,n,1)}function c(h,d,l,u){if(l===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<h.length;m++)o(h[m],d[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,d,0,u,0,l);let m=0;for(let _=0;_<l;_++)m+=d[_]*u[_];t.update(m,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Dp(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(A){return!(A!==Kt&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){const R=A===cs&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==xn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==_n&&!R)}function c(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const d=c(h);d!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",d,"instead."),h=d);const l=t.logarithmicDepthBuffer===!0,u=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),E=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:h,logarithmicDepthBuffer:l,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:E,maxVaryings:b,maxFragmentUniforms:v,vertexTextures:P,maxSamples:T}}function Lp(i){const e=this;let t=null,n=0,s=!1,r=!1;const o=new Xn,a=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(l,u){const p=l.length!==0||u||n!==0||s;return s=u,n=l.length,p},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(l,u){t=d(l,u,0)},this.setState=function(l,u,p){const m=l.clippingPlanes,_=l.clipIntersection,g=l.clipShadows,f=i.get(l);if(!s||m===null||m.length===0||r&&!g)r?d(null):h();else{const E=r?0:n,b=E*4;let v=f.clippingState||null;c.value=v,v=d(m,u,b,p);for(let P=0;P!==b;++P)v[P]=t[P];f.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=E}};function h(){c.value!==t&&(c.value=t,c.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function d(l,u,p,m){const _=l!==null?l.length:0;let g=null;if(_!==0){if(g=c.value,m!==!0||g===null){const f=p+_*4,E=u.matrixWorldInverse;a.getNormalMatrix(E),(g===null||g.length<f)&&(g=new Float32Array(f));for(let b=0,v=p;b!==_;++b,v+=4)o.copy(l[b]).applyMatrix4(E,a),o.normal.toArray(g,v),g[v+3]=o.constant}c.value=g,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function Up(i){let e=new WeakMap;function t(o,a){return a===ua?o.mapping=Ii:a===fa&&(o.mapping=Di),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===ua||a===fa)if(e.has(o)){const c=e.get(o).texture;return t(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const h=new Wd(c.height);return h.fromEquirectangularTexture(i,o),e.set(o,h),o.addEventListener("dispose",s),t(h.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=e.get(a);c!==void 0&&(e.delete(a),c.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}class El extends Sl{constructor(e=-1,t=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-e,o=n+e,a=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,o=r+h*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const bi=4,ic=[.125,.215,.35,.446,.526,.582],qn=20,Br=new El,sc=new Be;let Hr=null,Vr=0,Gr=0,Wr=!1;const $n=(1+Math.sqrt(5))/2,vi=1/$n,rc=[new L(-$n,vi,0),new L($n,vi,0),new L(-vi,0,$n),new L(vi,0,$n),new L(0,$n,-vi),new L(0,$n,vi),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class ac{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,s=100){Hr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Gr=this._renderer.getActiveMipmapLevel(),Wr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,s,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Hr,Vr,Gr),this._renderer.xr.enabled=Wr,e.scissorTest=!1,Ds(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ii||e.mapping===Di?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Hr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Gr=this._renderer.getActiveMipmapLevel(),Wr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:cs,format:Kt,colorSpace:Ni,depthBuffer:!1},s=oc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oc(e,t,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=zp(r)),this._blurMaterial=Np(r,e,t)}return s}_compileMaterial(e){const t=new Pe(this._lodPlanes[0],e);this._renderer.compile(t,Br)}_sceneToCubeUV(e,t,n,s){const a=new Bt(90,1,t,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],d=this._renderer,l=d.autoClear,u=d.toneMapping;d.getClearColor(sc),d.toneMapping=Dn,d.autoClear=!1;const p=new Ai({name:"PMREM.Background",side:zt,depthWrite:!1,depthTest:!1}),m=new Pe(new nt,p);let _=!1;const g=e.background;g?g.isColor&&(p.color.copy(g),e.background=null,_=!0):(p.color.copy(sc),_=!0);for(let f=0;f<6;f++){const E=f%3;E===0?(a.up.set(0,c[f],0),a.lookAt(h[f],0,0)):E===1?(a.up.set(0,0,c[f]),a.lookAt(0,h[f],0)):(a.up.set(0,c[f],0),a.lookAt(0,0,h[f]));const b=this._cubeSize;Ds(s,E*b,f>2?b:0,b,b),d.setRenderTarget(s),_&&d.render(m,a),d.render(e,a)}m.geometry.dispose(),m.material.dispose(),d.toneMapping=u,d.autoClear=l,e.background=g}_textureToCubeUV(e,t){const n=this._renderer,s=e.mapping===Ii||e.mapping===Di;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cc());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new Pe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;const c=this._cubeSize;Ds(t,0,0,3*c,2*c),n.setRenderTarget(t),n.render(o,Br)}_applyPMREM(e){const t=this._renderer,n=t.autoClear;t.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=rc[(s-r-1)%rc.length];this._blur(e,r-1,r,o,a)}t.autoClear=n}_blur(e,t,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,s,"latitudinal",r),this._halfBlur(o,e,n,n,s,"longitudinal",r)}_halfBlur(e,t,n,s,r,o,a){const c=this._renderer,h=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,l=new Pe(this._lodPlanes[s],h),u=h.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*qn-1),_=r/m,g=isFinite(r)?1+Math.floor(d*_):qn;g>qn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${qn}`);const f=[];let E=0;for(let A=0;A<qn;++A){const R=A/_,S=Math.exp(-R*R/2);f.push(S),A===0?E+=S:A<g&&(E+=2*S)}for(let A=0;A<f.length;A++)f[A]=f[A]/E;u.envMap.value=e.texture,u.samples.value=g,u.weights.value=f,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:b}=this;u.dTheta.value=m,u.mipInt.value=b-n;const v=this._sizeLods[s],P=3*v*(s>b-bi?s-b+bi:0),T=4*(this._cubeSize-v);Ds(t,P,T,3*v,2*v),c.setRenderTarget(t),c.render(l,Br)}}function zp(i){const e=[],t=[],n=[];let s=i;const r=i-bi+1+ic.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);t.push(a);let c=1/a;o>i-bi?c=ic[o-i+bi-1]:o===0&&(c=0),n.push(c);const h=1/(a-2),d=-h,l=1+h,u=[d,d,l,d,l,l,d,d,l,l,d,l],p=6,m=6,_=3,g=2,f=1,E=new Float32Array(_*m*p),b=new Float32Array(g*m*p),v=new Float32Array(f*m*p);for(let T=0;T<p;T++){const A=T%3*2/3-1,R=T>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];E.set(S,_*m*T),b.set(u,g*m*T);const y=[T,T,T,T,T,T];v.set(y,f*m*T)}const P=new Nt;P.setAttribute("position",new Qt(E,_)),P.setAttribute("uv",new Qt(b,g)),P.setAttribute("faceIndex",new Qt(v,f)),e.push(P),s>bi&&s--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function oc(i,e,t){const n=new Qn(i,e,t);return n.texture.mapping=lr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ds(i,e,t,n,s){i.viewport.set(e,t,n,s),i.scissor.set(e,t,n,s)}function Np(i,e,t){const n=new Float32Array(qn),s=new L(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:qn,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:uo(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function cc(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:uo(),fragmentShader:`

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
		`,blending:In,depthTest:!1,depthWrite:!1})}function lc(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:uo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:In,depthTest:!1,depthWrite:!1})}function uo(){return`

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
	`}function kp(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){const c=a.mapping,h=c===ua||c===fa,d=c===Ii||c===Di;if(h||d){let l=e.get(a);const u=l!==void 0?l.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return t===null&&(t=new ac(i)),l=h?t.fromEquirectangular(a,l):t.fromCubemap(a,l),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),l.texture;if(l!==void 0)return l.texture;{const p=a.image;return h&&p&&p.height>0||d&&p&&s(p)?(t===null&&(t=new ac(i)),l=h?t.fromEquirectangular(a):t.fromCubemap(a),l.texture.pmremVersion=a.pmremVersion,e.set(a,l),a.addEventListener("dispose",r),l.texture):null}}}return a}function s(a){let c=0;const h=6;for(let d=0;d<h;d++)a[d]!==void 0&&c++;return c===h}function r(a){const c=a.target;c.removeEventListener("dispose",r);const h=e.get(c);h!==void 0&&(e.delete(c),h.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Op(i){const e={};function t(n){if(e[n]!==void 0)return e[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){const s=t(n);return s===null&&Qi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Fp(i,e,t,n){const s={},r=new WeakMap;function o(l){const u=l.target;u.index!==null&&e.remove(u.index);for(const m in u.attributes)e.remove(u.attributes[m]);for(const m in u.morphAttributes){const _=u.morphAttributes[m];for(let g=0,f=_.length;g<f;g++)e.remove(_[g])}u.removeEventListener("dispose",o),delete s[u.id];const p=r.get(u);p&&(e.remove(p),r.delete(u)),n.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function a(l,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,t.memory.geometries++),u}function c(l){const u=l.attributes;for(const m in u)e.update(u[m],i.ARRAY_BUFFER);const p=l.morphAttributes;for(const m in p){const _=p[m];for(let g=0,f=_.length;g<f;g++)e.update(_[g],i.ARRAY_BUFFER)}}function h(l){const u=[],p=l.index,m=l.attributes.position;let _=0;if(p!==null){const E=p.array;_=p.version;for(let b=0,v=E.length;b<v;b+=3){const P=E[b+0],T=E[b+1],A=E[b+2];u.push(P,T,T,A,A,P)}}else if(m!==void 0){const E=m.array;_=m.version;for(let b=0,v=E.length/3-1;b<v;b+=3){const P=b+0,T=b+1,A=b+2;u.push(P,T,T,A,A,P)}}else return;const g=new(ul(u)?yl:vl)(u,1);g.version=_;const f=r.get(l);f&&e.remove(f),r.set(l,g)}function d(l){const u=r.get(l);if(u){const p=l.index;p!==null&&u.version<p.version&&h(l)}else h(l);return r.get(l)}return{get:a,update:c,getWireframeAttribute:d}}function Bp(i,e,t){let n;function s(u){n=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,p){i.drawElements(n,p,r,u*o),t.update(p,n,1)}function h(u,p,m){m!==0&&(i.drawElementsInstanced(n,p,r,u*o,m),t.update(p,n,m))}function d(u,p,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,u,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];t.update(g,n,1)}function l(u,p,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<u.length;f++)h(u[f]/o,p[f],_[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,u,0,_,0,m);let f=0;for(let E=0;E<m;E++)f+=p[E]*_[E];t.update(f,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=l}function Hp(i){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(r/3);break;case i.LINES:t.lines+=a*(r/2);break;case i.LINE_STRIP:t.lines+=a*(r-1);break;case i.LINE_LOOP:t.lines+=a*r;break;case i.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function Vp(i,e,t){const n=new WeakMap,s=new et;function r(o,a,c){const h=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,l=d!==void 0?d.length:0;let u=n.get(a);if(u===void 0||u.count!==l){let y=function(){R.dispose(),n.delete(a),a.removeEventListener("dispose",y)};var p=y;u!==void 0&&u.texture.dispose();const m=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,g=a.morphAttributes.color!==void 0,f=a.morphAttributes.position||[],E=a.morphAttributes.normal||[],b=a.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let P=a.attributes.position.count*v,T=1;P>e.maxTextureSize&&(T=Math.ceil(P/e.maxTextureSize),P=e.maxTextureSize);const A=new Float32Array(P*T*4*l),R=new pl(A,P,T,l);R.type=_n,R.needsUpdate=!0;const S=v*4;for(let C=0;C<l;C++){const O=f[C],N=E[C],B=b[C],$=P*T*4*C;for(let X=0;X<O.count;X++){const Y=X*S;m===!0&&(s.fromBufferAttribute(O,X),A[$+Y+0]=s.x,A[$+Y+1]=s.y,A[$+Y+2]=s.z,A[$+Y+3]=0),_===!0&&(s.fromBufferAttribute(N,X),A[$+Y+4]=s.x,A[$+Y+5]=s.y,A[$+Y+6]=s.z,A[$+Y+7]=0),g===!0&&(s.fromBufferAttribute(B,X),A[$+Y+8]=s.x,A[$+Y+9]=s.y,A[$+Y+10]=s.z,A[$+Y+11]=B.itemSize===4?s.w:1)}}u={count:l,texture:R,size:new Ie(P,T)},n.set(a,u),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let g=0;g<h.length;g++)m+=h[g];const _=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",_),c.getUniforms().setValue(i,"morphTargetInfluences",h)}c.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function Gp(i,e,t,n){let s=new WeakMap;function r(c){const h=n.render.frame,d=c.geometry,l=e.get(c,d);if(s.get(l)!==h&&(e.update(l),s.set(l,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==h&&(u.update(),s.set(u,h))}return l}function o(){s=new WeakMap}function a(c){const h=c.target;h.removeEventListener("dispose",a),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:r,dispose:o}}class Tl extends Rt{constructor(e,t,n,s,r,o,a,c,h,d=Ci){if(d!==Ci&&d!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===Ci&&(n=Jn),n===void 0&&d===Ui&&(n=Li),super(null,s,r,o,a,c,d,n,h),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Jt,this.minFilter=c!==void 0?c:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const Cl=new Rt,hc=new Tl(1,1),wl=new pl,Al=new Ad,Rl=new Ml,dc=[],uc=[],fc=new Float32Array(16),pc=new Float32Array(9),mc=new Float32Array(4);function Oi(i,e,t){const n=i[0];if(n<=0||n>0)return i;const s=e*t;let r=dc[s];if(r===void 0&&(r=new Float32Array(s),dc[s]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(r,a)}return r}function vt(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function yt(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function fr(i,e){let t=uc[e];t===void 0&&(t=new Int32Array(e),uc[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Wp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Xp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2fv(this.addr,e),yt(t,e)}}function $p(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vt(t,e))return;i.uniform3fv(this.addr,e),yt(t,e)}}function Yp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4fv(this.addr,e),yt(t,e)}}function qp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;mc.set(n),i.uniformMatrix2fv(this.addr,!1,mc),yt(t,n)}}function jp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;pc.set(n),i.uniformMatrix3fv(this.addr,!1,pc),yt(t,n)}}function Zp(i,e){const t=this.cache,n=e.elements;if(n===void 0){if(vt(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),yt(t,e)}else{if(vt(t,n))return;fc.set(n),i.uniformMatrix4fv(this.addr,!1,fc),yt(t,n)}}function Kp(i,e){const t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function Jp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2iv(this.addr,e),yt(t,e)}}function Qp(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3iv(this.addr,e),yt(t,e)}}function em(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4iv(this.addr,e),yt(t,e)}}function tm(i,e){const t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function nm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vt(t,e))return;i.uniform2uiv(this.addr,e),yt(t,e)}}function im(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vt(t,e))return;i.uniform3uiv(this.addr,e),yt(t,e)}}function sm(i,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vt(t,e))return;i.uniform4uiv(this.addr,e),yt(t,e)}}function rm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(hc.compareFunction=dl,r=hc):r=Cl,t.setTexture2D(e||r,s)}function am(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||Al,s)}function om(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTextureCube(e||Rl,s)}function cm(i,e,t){const n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||wl,s)}function lm(i){switch(i){case 5126:return Wp;case 35664:return Xp;case 35665:return $p;case 35666:return Yp;case 35674:return qp;case 35675:return jp;case 35676:return Zp;case 5124:case 35670:return Kp;case 35667:case 35671:return Jp;case 35668:case 35672:return Qp;case 35669:case 35673:return em;case 5125:return tm;case 36294:return nm;case 36295:return im;case 36296:return sm;case 35678:case 36198:case 36298:case 36306:case 35682:return rm;case 35679:case 36299:case 36307:return am;case 35680:case 36300:case 36308:case 36293:return om;case 36289:case 36303:case 36311:case 36292:return cm}}function hm(i,e){i.uniform1fv(this.addr,e)}function dm(i,e){const t=Oi(e,this.size,2);i.uniform2fv(this.addr,t)}function um(i,e){const t=Oi(e,this.size,3);i.uniform3fv(this.addr,t)}function fm(i,e){const t=Oi(e,this.size,4);i.uniform4fv(this.addr,t)}function pm(i,e){const t=Oi(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function mm(i,e){const t=Oi(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function gm(i,e){const t=Oi(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function _m(i,e){i.uniform1iv(this.addr,e)}function vm(i,e){i.uniform2iv(this.addr,e)}function ym(i,e){i.uniform3iv(this.addr,e)}function xm(i,e){i.uniform4iv(this.addr,e)}function Sm(i,e){i.uniform1uiv(this.addr,e)}function Mm(i,e){i.uniform2uiv(this.addr,e)}function bm(i,e){i.uniform3uiv(this.addr,e)}function Em(i,e){i.uniform4uiv(this.addr,e)}function Tm(i,e,t){const n=this.cache,s=e.length,r=fr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==s;++o)t.setTexture2D(e[o]||Cl,r[o])}function Cm(i,e,t){const n=this.cache,s=e.length,r=fr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==s;++o)t.setTexture3D(e[o]||Al,r[o])}function wm(i,e,t){const n=this.cache,s=e.length,r=fr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==s;++o)t.setTextureCube(e[o]||Rl,r[o])}function Am(i,e,t){const n=this.cache,s=e.length,r=fr(t,s);vt(n,r)||(i.uniform1iv(this.addr,r),yt(n,r));for(let o=0;o!==s;++o)t.setTexture2DArray(e[o]||wl,r[o])}function Rm(i){switch(i){case 5126:return hm;case 35664:return dm;case 35665:return um;case 35666:return fm;case 35674:return pm;case 35675:return mm;case 35676:return gm;case 5124:case 35670:return _m;case 35667:case 35671:return vm;case 35668:case 35672:return ym;case 35669:case 35673:return xm;case 5125:return Sm;case 36294:return Mm;case 36295:return bm;case 36296:return Em;case 35678:case 36198:case 36298:case 36306:case 35682:return Tm;case 35679:case 36299:case 36307:return Cm;case 35680:case 36300:case 36308:case 36293:return wm;case 36289:case 36303:case 36311:case 36292:return Am}}class Pm{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lm(t.type)}}class Im{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Rm(t.type)}}class Dm{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(e,t[a.id],n)}}}const Xr=/(\w+)(\])?(\[|\.)?/g;function gc(i,e){i.seq.push(e),i.map[e.id]=e}function Lm(i,e,t){const n=i.name,s=n.length;for(Xr.lastIndex=0;;){const r=Xr.exec(n),o=Xr.lastIndex;let a=r[1];const c=r[2]==="]",h=r[3];if(c&&(a=a|0),h===void 0||h==="["&&o+2===s){gc(t,h===void 0?new Pm(a,i,e):new Im(a,i,e));break}else{let l=t.map[a];l===void 0&&(l=new Dm(a),gc(t,l)),t=l}}}class Ys{constructor(e,t){this.seq=[],this.map={};const n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=e.getActiveUniform(t,s),o=e.getUniformLocation(t,r.name);Lm(r,o,this)}}setValue(e,t,n,s){const r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){const s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,o=t.length;r!==o;++r){const a=t[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(e,c.value,s)}}static seqWithValue(e,t){const n=[];for(let s=0,r=e.length;s!==r;++s){const o=e[s];o.id in t&&n.push(o)}return n}}function _c(i,e,t){const n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}const Um=37297;let zm=0;function Nm(i,e){const t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}const vc=new ze;function km(i){$e._getMatrix(vc,$e.workingColorSpace,i);const e=`mat3( ${vc.elements.map(t=>t.toFixed(4))} )`;switch($e.getTransfer(i)){case hr:return[e,"LinearTransferOETF"];case Je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function yc(i,e,t){const n=i.getShaderParameter(e,i.COMPILE_STATUS),s=i.getShaderInfoLog(e).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return t.toUpperCase()+`

`+s+`

`+Nm(i.getShaderSource(e),o)}else return s}function Om(i,e){const t=km(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fm(i,e){let t;switch(e){case td:t="Linear";break;case nd:t="Reinhard";break;case id:t="Cineon";break;case sd:t="ACESFilmic";break;case ad:t="AgX";break;case od:t="Neutral";break;case rd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ls=new L;function Bm(){$e.getLuminanceCoefficients(Ls);const i=Ls.x.toFixed(4),e=Ls.y.toFixed(4),t=Ls.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Hm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)}function Vm(i){const e=[];for(const t in i){const n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Gm(i,e){const t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(e,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function es(i){return i!==""}function xc(i,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sc(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Wm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ga(i){return i.replace(Wm,$m)}const Xm=new Map;function $m(i,e){let t=ke[e];if(t===void 0){const n=Xm.get(e);if(n!==void 0)t=ke[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Ga(t)}const Ym=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Mc(i){return i.replace(Ym,qm)}function qm(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bc(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function jm(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Kc?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Uh?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===gn&&(e="SHADOWMAP_TYPE_VSM"),e}function Zm(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ii:case Di:e="ENVMAP_TYPE_CUBE";break;case lr:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Km(i){let e="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Di:e="ENVMAP_MODE_REFRACTION";break}return e}function Jm(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Jc:e="ENVMAP_BLENDING_MULTIPLY";break;case Qh:e="ENVMAP_BLENDING_MIX";break;case ed:e="ENVMAP_BLENDING_ADD";break}return e}function Qm(i){const e=i.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function e0(i,e,t,n){const s=i.getContext(),r=t.defines;let o=t.vertexShader,a=t.fragmentShader;const c=jm(t),h=Zm(t),d=Km(t),l=Jm(t),u=Qm(t),p=Hm(t),m=Vm(r),_=s.createProgram();let g,f,E=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(es).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(es).join(`
`),f.length>0&&(f+=`
`)):(g=[bc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),f=[bc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMap?"#define "+l:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Dn?"#define TONE_MAPPING":"",t.toneMapping!==Dn?ke.tonemapping_pars_fragment:"",t.toneMapping!==Dn?Fm("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Om("linearToOutputTexel",t.outputColorSpace),Bm(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(es).join(`
`)),o=Ga(o),o=xc(o,t),o=Sc(o,t),a=Ga(a),a=xc(a,t),a=Sc(a,t),o=Mc(o),a=Mc(a),t.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===No?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===No?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const b=E+g+o,v=E+f+a,P=_c(s,s.VERTEX_SHADER,b),T=_c(s,s.FRAGMENT_SHADER,v);s.attachShader(_,P),s.attachShader(_,T),t.index0AttributeName!==void 0?s.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function A(C){if(i.debug.checkShaderErrors){const O=s.getProgramInfoLog(_).trim(),N=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(T).trim();let $=!0,X=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,T);else{const Y=yc(s,P,"vertex"),G=yc(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+O+`
`+Y+`
`+G)}else O!==""?console.warn("THREE.WebGLProgram: Program Info Log:",O):(N===""||B==="")&&(X=!1);X&&(C.diagnostics={runnable:$,programLog:O,vertexShader:{log:N,prefix:g},fragmentShader:{log:B,prefix:f}})}s.deleteShader(P),s.deleteShader(T),R=new Ys(s,_),S=Gm(s,_)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(_,Um)),y},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zm++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=T,this}let t0=0;class n0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,n=e.fragmentShader,s=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){const t=this.shaderCache;let n=t.get(e);return n===void 0&&(n=new i0(e),t.set(e,n)),n}}class i0{constructor(e){this.id=t0++,this.code=e,this.usedTimes=0}}function s0(i,e,t,n,s,r,o){const a=new gl,c=new n0,h=new Set,d=[],l=s.logarithmicDepthBuffer,u=s.vertexTextures;let p=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return h.add(S),S===0?"uv":`uv${S}`}function g(S,y,C,O,N){const B=O.fog,$=N.geometry,X=S.isMeshStandardMaterial?O.environment:null,Y=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),G=Y&&Y.mapping===lr?Y.image.height:null,ne=m[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const he=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Se=he!==void 0?he.length:0;let Oe=0;$.morphAttributes.position!==void 0&&(Oe=1),$.morphAttributes.normal!==void 0&&(Oe=2),$.morphAttributes.color!==void 0&&(Oe=3);let tt,j,te,ve;if(ne){const Ke=tn[ne];tt=Ke.vertexShader,j=Ke.fragmentShader}else tt=S.vertexShader,j=S.fragmentShader,c.update(S),te=c.getVertexShaderID(S),ve=c.getFragmentShaderID(S);const re=i.getRenderTarget(),we=i.state.buffers.depth.getReversed(),De=N.isInstancedMesh===!0,Fe=N.isBatchedMesh===!0,lt=!!S.map,We=!!S.matcap,dt=!!Y,k=!!S.aoMap,Ht=!!S.lightMap,He=!!S.bumpMap,Ve=!!S.normalMap,Te=!!S.displacementMap,rt=!!S.emissiveMap,be=!!S.metalnessMap,w=!!S.roughnessMap,x=S.anisotropy>0,F=S.clearcoat>0,Z=S.dispersion>0,J=S.iridescence>0,q=S.sheen>0,ye=S.transmission>0,ae=x&&!!S.anisotropyMap,de=F&&!!S.clearcoatMap,Xe=F&&!!S.clearcoatNormalMap,Q=F&&!!S.clearcoatRoughnessMap,ue=J&&!!S.iridescenceMap,Ce=J&&!!S.iridescenceThicknessMap,Ae=q&&!!S.sheenColorMap,fe=q&&!!S.sheenRoughnessMap,Ge=!!S.specularMap,Ne=!!S.specularColorMap,it=!!S.specularIntensityMap,D=ye&&!!S.transmissionMap,se=ye&&!!S.thicknessMap,W=!!S.gradientMap,K=!!S.alphaMap,le=S.alphaTest>0,oe=!!S.alphaHash,Le=!!S.extensions;let ht=Dn;S.toneMapped&&(re===null||re.isXRRenderTarget===!0)&&(ht=i.toneMapping);const Mt={shaderID:ne,shaderType:S.type,shaderName:S.name,vertexShader:tt,fragmentShader:j,defines:S.defines,customVertexShaderID:te,customFragmentShaderID:ve,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Fe,batchingColor:Fe&&N._colorsTexture!==null,instancing:De,instancingColor:De&&N.instanceColor!==null,instancingMorph:De&&N.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:re===null?i.outputColorSpace:re.isXRRenderTarget===!0?re.texture.colorSpace:Ni,alphaToCoverage:!!S.alphaToCoverage,map:lt,matcap:We,envMap:dt,envMapMode:dt&&Y.mapping,envMapCubeUVHeight:G,aoMap:k,lightMap:Ht,bumpMap:He,normalMap:Ve,displacementMap:u&&Te,emissiveMap:rt,normalMapObjectSpace:Ve&&S.normalMapType===dd,normalMapTangentSpace:Ve&&S.normalMapType===hl,metalnessMap:be,roughnessMap:w,anisotropy:x,anisotropyMap:ae,clearcoat:F,clearcoatMap:de,clearcoatNormalMap:Xe,clearcoatRoughnessMap:Q,dispersion:Z,iridescence:J,iridescenceMap:ue,iridescenceThicknessMap:Ce,sheen:q,sheenColorMap:Ae,sheenRoughnessMap:fe,specularMap:Ge,specularColorMap:Ne,specularIntensityMap:it,transmission:ye,transmissionMap:D,thicknessMap:se,gradientMap:W,opaque:S.transparent===!1&&S.blending===Ti&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:le,alphaHash:oe,combine:S.combine,mapUv:lt&&_(S.map.channel),aoMapUv:k&&_(S.aoMap.channel),lightMapUv:Ht&&_(S.lightMap.channel),bumpMapUv:He&&_(S.bumpMap.channel),normalMapUv:Ve&&_(S.normalMap.channel),displacementMapUv:Te&&_(S.displacementMap.channel),emissiveMapUv:rt&&_(S.emissiveMap.channel),metalnessMapUv:be&&_(S.metalnessMap.channel),roughnessMapUv:w&&_(S.roughnessMap.channel),anisotropyMapUv:ae&&_(S.anisotropyMap.channel),clearcoatMapUv:de&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Xe&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ae&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:fe&&_(S.sheenRoughnessMap.channel),specularMapUv:Ge&&_(S.specularMap.channel),specularColorMapUv:Ne&&_(S.specularColorMap.channel),specularIntensityMapUv:it&&_(S.specularIntensityMap.channel),transmissionMapUv:D&&_(S.transmissionMap.channel),thicknessMapUv:se&&_(S.thicknessMap.channel),alphaMapUv:K&&_(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(Ve||x),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!$.attributes.uv&&(lt||K),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:l,reverseDepthBuffer:we,skinning:N.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:Se,morphTextureStride:Oe,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:ht,decodeVideoTexture:lt&&S.map.isVideoTexture===!0&&$e.getTransfer(S.map.colorSpace)===Je,decodeVideoTextureEmissive:rt&&S.emissiveMap.isVideoTexture===!0&&$e.getTransfer(S.emissiveMap.colorSpace)===Je,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===nn,flipSided:S.side===zt,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Le&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&S.extensions.multiDraw===!0||Fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Mt.vertexUv1s=h.has(1),Mt.vertexUv2s=h.has(2),Mt.vertexUv3s=h.has(3),h.clear(),Mt}function f(S){const y=[];if(S.shaderID?y.push(S.shaderID):(y.push(S.customVertexShaderID),y.push(S.customFragmentShaderID)),S.defines!==void 0)for(const C in S.defines)y.push(C),y.push(S.defines[C]);return S.isRawShaderMaterial===!1&&(E(y,S),b(y,S),y.push(i.outputColorSpace)),y.push(S.customProgramCacheKey),y.join()}function E(S,y){S.push(y.precision),S.push(y.outputColorSpace),S.push(y.envMapMode),S.push(y.envMapCubeUVHeight),S.push(y.mapUv),S.push(y.alphaMapUv),S.push(y.lightMapUv),S.push(y.aoMapUv),S.push(y.bumpMapUv),S.push(y.normalMapUv),S.push(y.displacementMapUv),S.push(y.emissiveMapUv),S.push(y.metalnessMapUv),S.push(y.roughnessMapUv),S.push(y.anisotropyMapUv),S.push(y.clearcoatMapUv),S.push(y.clearcoatNormalMapUv),S.push(y.clearcoatRoughnessMapUv),S.push(y.iridescenceMapUv),S.push(y.iridescenceThicknessMapUv),S.push(y.sheenColorMapUv),S.push(y.sheenRoughnessMapUv),S.push(y.specularMapUv),S.push(y.specularColorMapUv),S.push(y.specularIntensityMapUv),S.push(y.transmissionMapUv),S.push(y.thicknessMapUv),S.push(y.combine),S.push(y.fogExp2),S.push(y.sizeAttenuation),S.push(y.morphTargetsCount),S.push(y.morphAttributeCount),S.push(y.numDirLights),S.push(y.numPointLights),S.push(y.numSpotLights),S.push(y.numSpotLightMaps),S.push(y.numHemiLights),S.push(y.numRectAreaLights),S.push(y.numDirLightShadows),S.push(y.numPointLightShadows),S.push(y.numSpotLightShadows),S.push(y.numSpotLightShadowsWithMaps),S.push(y.numLightProbes),S.push(y.shadowMapType),S.push(y.toneMapping),S.push(y.numClippingPlanes),S.push(y.numClipIntersection),S.push(y.depthPacking)}function b(S,y){a.disableAll(),y.supportsVertexTextures&&a.enable(0),y.instancing&&a.enable(1),y.instancingColor&&a.enable(2),y.instancingMorph&&a.enable(3),y.matcap&&a.enable(4),y.envMap&&a.enable(5),y.normalMapObjectSpace&&a.enable(6),y.normalMapTangentSpace&&a.enable(7),y.clearcoat&&a.enable(8),y.iridescence&&a.enable(9),y.alphaTest&&a.enable(10),y.vertexColors&&a.enable(11),y.vertexAlphas&&a.enable(12),y.vertexUv1s&&a.enable(13),y.vertexUv2s&&a.enable(14),y.vertexUv3s&&a.enable(15),y.vertexTangents&&a.enable(16),y.anisotropy&&a.enable(17),y.alphaHash&&a.enable(18),y.batching&&a.enable(19),y.dispersion&&a.enable(20),y.batchingColor&&a.enable(21),S.push(a.mask),a.disableAll(),y.fog&&a.enable(0),y.useFog&&a.enable(1),y.flatShading&&a.enable(2),y.logarithmicDepthBuffer&&a.enable(3),y.reverseDepthBuffer&&a.enable(4),y.skinning&&a.enable(5),y.morphTargets&&a.enable(6),y.morphNormals&&a.enable(7),y.morphColors&&a.enable(8),y.premultipliedAlpha&&a.enable(9),y.shadowMapEnabled&&a.enable(10),y.doubleSided&&a.enable(11),y.flipSided&&a.enable(12),y.useDepthPacking&&a.enable(13),y.dithering&&a.enable(14),y.transmission&&a.enable(15),y.sheen&&a.enable(16),y.opaque&&a.enable(17),y.pointsUvs&&a.enable(18),y.decodeVideoTexture&&a.enable(19),y.decodeVideoTextureEmissive&&a.enable(20),y.alphaToCoverage&&a.enable(21),S.push(a.mask)}function v(S){const y=m[S.type];let C;if(y){const O=tn[y];C=Bd.clone(O.uniforms)}else C=S.uniforms;return C}function P(S,y){let C;for(let O=0,N=d.length;O<N;O++){const B=d[O];if(B.cacheKey===y){C=B,++C.usedTimes;break}}return C===void 0&&(C=new e0(i,y,S,r),d.push(C)),C}function T(S){if(--S.usedTimes===0){const y=d.indexOf(S);d[y]=d[d.length-1],d.pop(),S.destroy()}}function A(S){c.remove(S)}function R(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:v,acquireProgram:P,releaseProgram:T,releaseShaderCache:A,programs:d,dispose:R}}function r0(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function a0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function Ec(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Tc(){const i=[];let e=0;const t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function o(l,u,p,m,_,g){let f=i[e];return f===void 0?(f={id:l.id,object:l,geometry:u,material:p,groupOrder:m,renderOrder:l.renderOrder,z:_,group:g},i[e]=f):(f.id=l.id,f.object=l,f.geometry=u,f.material=p,f.groupOrder=m,f.renderOrder=l.renderOrder,f.z=_,f.group=g),e++,f}function a(l,u,p,m,_,g){const f=o(l,u,p,m,_,g);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):t.push(f)}function c(l,u,p,m,_,g){const f=o(l,u,p,m,_,g);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):t.unshift(f)}function h(l,u){t.length>1&&t.sort(l||a0),n.length>1&&n.sort(u||Ec),s.length>1&&s.sort(u||Ec)}function d(){for(let l=e,u=i.length;l<u;l++){const p=i[l];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:h}}function o0(){let i=new WeakMap;function e(n,s){const r=i.get(n);let o;return r===void 0?(o=new Tc,i.set(n,[o])):s>=r.length?(o=new Tc,r.push(o)):o=r[s],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function c0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new L,color:new Be};break;case"SpotLight":t={position:new L,direction:new L,color:new Be,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new L,color:new Be,distance:0,decay:0};break;case"HemisphereLight":t={direction:new L,skyColor:new Be,groundColor:new Be};break;case"RectAreaLight":t={color:new Be,position:new L,halfWidth:new L,halfHeight:new L};break}return i[e.id]=t,t}}}function l0(){const i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}let h0=0;function d0(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function u0(i){const e=new c0,t=l0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);const s=new L,r=new ct,o=new ct;function a(h){let d=0,l=0,u=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,m=0,_=0,g=0,f=0,E=0,b=0,v=0,P=0,T=0,A=0;h.sort(d0);for(let S=0,y=h.length;S<y;S++){const C=h[S],O=C.color,N=C.intensity,B=C.distance,$=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)d+=O.r*N,l+=O.g*N,u+=O.b*N;else if(C.isLightProbe){for(let X=0;X<9;X++)n.probe[X].addScaledVector(C.sh.coefficients[X],N);A++}else if(C.isDirectionalLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){const Y=C.shadow,G=t.get(C);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=$,n.directionalShadowMatrix[p]=C.shadow.matrix,E++}n.directional[p]=X,p++}else if(C.isSpotLight){const X=e.get(C);X.position.setFromMatrixPosition(C.matrixWorld),X.color.copy(O).multiplyScalar(N),X.distance=B,X.coneCos=Math.cos(C.angle),X.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),X.decay=C.decay,n.spot[_]=X;const Y=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,Y.updateMatrices(C),C.castShadow&&T++),n.spotLightMatrix[_]=Y.matrix,C.castShadow){const G=t.get(C);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,n.spotShadow[_]=G,n.spotShadowMap[_]=$,v++}_++}else if(C.isRectAreaLight){const X=e.get(C);X.color.copy(O).multiplyScalar(N),X.halfWidth.set(C.width*.5,0,0),X.halfHeight.set(0,C.height*.5,0),n.rectArea[g]=X,g++}else if(C.isPointLight){const X=e.get(C);if(X.color.copy(C.color).multiplyScalar(C.intensity),X.distance=C.distance,X.decay=C.decay,C.castShadow){const Y=C.shadow,G=t.get(C);G.shadowIntensity=Y.intensity,G.shadowBias=Y.bias,G.shadowNormalBias=Y.normalBias,G.shadowRadius=Y.radius,G.shadowMapSize=Y.mapSize,G.shadowCameraNear=Y.camera.near,G.shadowCameraFar=Y.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=C.shadow.matrix,b++}n.point[m]=X,m++}else if(C.isHemisphereLight){const X=e.get(C);X.skyColor.copy(C.color).multiplyScalar(N),X.groundColor.copy(C.groundColor).multiplyScalar(N),n.hemi[f]=X,f++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ie.LTC_FLOAT_1,n.rectAreaLTC2=ie.LTC_FLOAT_2):(n.rectAreaLTC1=ie.LTC_HALF_1,n.rectAreaLTC2=ie.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=l,n.ambient[2]=u;const R=n.hash;(R.directionalLength!==p||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==g||R.hemiLength!==f||R.numDirectionalShadows!==E||R.numPointShadows!==b||R.numSpotShadows!==v||R.numSpotMaps!==P||R.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.pointShadow.length=b,n.pointShadowMap.length=b,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=E,n.pointShadowMatrix.length=b,n.spotLightMatrix.length=v+P-T,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=A,R.directionalLength=p,R.pointLength=m,R.spotLength=_,R.rectAreaLength=g,R.hemiLength=f,R.numDirectionalShadows=E,R.numPointShadows=b,R.numSpotShadows=v,R.numSpotMaps=P,R.numLightProbes=A,n.version=h0++)}function c(h,d){let l=0,u=0,p=0,m=0,_=0;const g=d.matrixWorldInverse;for(let f=0,E=h.length;f<E;f++){const b=h[f];if(b.isDirectionalLight){const v=n.directional[l];v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),l++}else if(b.isSpotLight){const v=n.spot[p];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(b.matrixWorld),s.setFromMatrixPosition(b.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),p++}else if(b.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),o.identity(),r.copy(b.matrixWorld),r.premultiply(g),o.extractRotation(r),v.halfWidth.set(b.width*.5,0,0),v.halfHeight.set(0,b.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(b.isPointLight){const v=n.point[u];v.position.setFromMatrixPosition(b.matrixWorld),v.position.applyMatrix4(g),u++}else if(b.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(b.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:a,setupView:c,state:n}}function Cc(i){const e=new u0(i),t=[],n=[];function s(d){h.camera=d,t.length=0,n.length=0}function r(d){t.push(d)}function o(d){n.push(d)}function a(){e.setup(t)}function c(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function f0(i){let e=new WeakMap;function t(s,r=0){const o=e.get(s);let a;return o===void 0?(a=new Cc(i),e.set(s,[a])):r>=o.length?(a=new Cc(i),o.push(a)):a=o[r],a}function n(){e=new WeakMap}return{get:t,dispose:n}}class p0 extends ei{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class m0 extends ei{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const g0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_0=`uniform sampler2D shadow_pass;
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
}`;function v0(i,e,t){let n=new ho;const s=new Ie,r=new Ie,o=new et,a=new p0({depthPacking:hd}),c=new m0,h={},d=t.maxTextureSize,l={[Nn]:zt,[zt]:Nn,[nn]:nn},u=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:g0,fragmentShader:_0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const m=new Nt;m.setAttribute("position",new Qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Pe(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kc;let f=this.type;this.render=function(T,A,R){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||T.length===0)return;const S=i.getRenderTarget(),y=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),O=i.state;O.setBlending(In),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);const N=f!==gn&&this.type===gn,B=f===gn&&this.type!==gn;for(let $=0,X=T.length;$<X;$++){const Y=T[$],G=Y.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ne=G.getFrameExtents();if(s.multiply(ne),r.copy(G.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ne.x),s.x=r.x*ne.x,G.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ne.y),s.y=r.y*ne.y,G.mapSize.y=r.y)),G.map===null||N===!0||B===!0){const Se=this.type!==gn?{minFilter:Jt,magFilter:Jt}:{};G.map!==null&&G.map.dispose(),G.map=new Qn(s.x,s.y,Se),G.map.texture.name=Y.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();const he=G.getViewportCount();for(let Se=0;Se<he;Se++){const Oe=G.getViewport(Se);o.set(r.x*Oe.x,r.y*Oe.y,r.x*Oe.z,r.y*Oe.w),O.viewport(o),G.updateMatrices(Y,Se),n=G.getFrustum(),v(A,R,G.camera,Y,this.type)}G.isPointLightShadow!==!0&&this.type===gn&&E(G,R),G.needsUpdate=!1}f=this.type,g.needsUpdate=!1,i.setRenderTarget(S,y,C)};function E(T,A){const R=e.update(_);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new Qn(s.x,s.y)),u.uniforms.shadow_pass.value=T.map.texture,u.uniforms.resolution.value=T.mapSize,u.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(A,null,R,u,_,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value=T.mapSize,p.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(A,null,R,p,_,null)}function b(T,A,R,S){let y=null;const C=R.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(C!==void 0)y=C;else if(y=R.isPointLight===!0?c:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const O=y.uuid,N=A.uuid;let B=h[O];B===void 0&&(B={},h[O]=B);let $=B[N];$===void 0&&($=y.clone(),B[N]=$,A.addEventListener("dispose",P)),y=$}if(y.visible=A.visible,y.wireframe=A.wireframe,S===gn?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:l[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,R.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const O=i.properties.get(y);O.light=R}return y}function v(T,A,R,S,y){if(T.visible===!1)return;if(T.layers.test(A.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&y===gn)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,T.matrixWorld);const N=e.update(T),B=T.material;if(Array.isArray(B)){const $=N.groups;for(let X=0,Y=$.length;X<Y;X++){const G=$[X],ne=B[G.materialIndex];if(ne&&ne.visible){const he=b(T,ne,S,y);T.onBeforeShadow(i,T,A,R,N,he,G),i.renderBufferDirect(R,null,N,he,T,G),T.onAfterShadow(i,T,A,R,N,he,G)}}}else if(B.visible){const $=b(T,B,S,y);T.onBeforeShadow(i,T,A,R,N,$,null),i.renderBufferDirect(R,null,N,$,T,null),T.onAfterShadow(i,T,A,R,N,$,null)}}const O=T.children;for(let N=0,B=O.length;N<B;N++)v(O[N],A,R,S,y)}function P(T){T.target.removeEventListener("dispose",P);for(const R in h){const S=h[R],y=T.target.uuid;y in S&&(S[y].dispose(),delete S[y])}}}const y0={[ra]:aa,[oa]:ha,[ca]:da,[Pi]:la,[aa]:ra,[ha]:oa,[da]:ca,[la]:Pi};function x0(i,e){function t(){let D=!1;const se=new et;let W=null;const K=new et(0,0,0,0);return{setMask:function(le){W!==le&&!D&&(i.colorMask(le,le,le,le),W=le)},setLocked:function(le){D=le},setClear:function(le,oe,Le,ht,Mt){Mt===!0&&(le*=ht,oe*=ht,Le*=ht),se.set(le,oe,Le,ht),K.equals(se)===!1&&(i.clearColor(le,oe,Le,ht),K.copy(se))},reset:function(){D=!1,W=null,K.set(-1,0,0,0)}}}function n(){let D=!1,se=!1,W=null,K=null,le=null;return{setReversed:function(oe){if(se!==oe){const Le=e.get("EXT_clip_control");se?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT);const ht=le;le=null,this.setClear(ht)}se=oe},getReversed:function(){return se},setTest:function(oe){oe?re(i.DEPTH_TEST):we(i.DEPTH_TEST)},setMask:function(oe){W!==oe&&!D&&(i.depthMask(oe),W=oe)},setFunc:function(oe){if(se&&(oe=y0[oe]),K!==oe){switch(oe){case ra:i.depthFunc(i.NEVER);break;case aa:i.depthFunc(i.ALWAYS);break;case oa:i.depthFunc(i.LESS);break;case Pi:i.depthFunc(i.LEQUAL);break;case ca:i.depthFunc(i.EQUAL);break;case la:i.depthFunc(i.GEQUAL);break;case ha:i.depthFunc(i.GREATER);break;case da:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=oe}},setLocked:function(oe){D=oe},setClear:function(oe){le!==oe&&(se&&(oe=1-oe),i.clearDepth(oe),le=oe)},reset:function(){D=!1,W=null,K=null,le=null,se=!1}}}function s(){let D=!1,se=null,W=null,K=null,le=null,oe=null,Le=null,ht=null,Mt=null;return{setTest:function(Ke){D||(Ke?re(i.STENCIL_TEST):we(i.STENCIL_TEST))},setMask:function(Ke){se!==Ke&&!D&&(i.stencilMask(Ke),se=Ke)},setFunc:function(Ke,$t,cn){(W!==Ke||K!==$t||le!==cn)&&(i.stencilFunc(Ke,$t,cn),W=Ke,K=$t,le=cn)},setOp:function(Ke,$t,cn){(oe!==Ke||Le!==$t||ht!==cn)&&(i.stencilOp(Ke,$t,cn),oe=Ke,Le=$t,ht=cn)},setLocked:function(Ke){D=Ke},setClear:function(Ke){Mt!==Ke&&(i.clearStencil(Ke),Mt=Ke)},reset:function(){D=!1,se=null,W=null,K=null,le=null,oe=null,Le=null,ht=null,Mt=null}}}const r=new t,o=new n,a=new s,c=new WeakMap,h=new WeakMap;let d={},l={},u=new WeakMap,p=[],m=null,_=!1,g=null,f=null,E=null,b=null,v=null,P=null,T=null,A=new Be(0,0,0),R=0,S=!1,y=null,C=null,O=null,N=null,B=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,Y=0;const G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec(G)[1]),X=Y>=1):G.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),X=Y>=2);let ne=null,he={};const Se=i.getParameter(i.SCISSOR_BOX),Oe=i.getParameter(i.VIEWPORT),tt=new et().fromArray(Se),j=new et().fromArray(Oe);function te(D,se,W,K){const le=new Uint8Array(4),oe=i.createTexture();i.bindTexture(D,oe),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<W;Le++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(se,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,le):i.texImage2D(se+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,le);return oe}const ve={};ve[i.TEXTURE_2D]=te(i.TEXTURE_2D,i.TEXTURE_2D,1),ve[i.TEXTURE_CUBE_MAP]=te(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ve[i.TEXTURE_2D_ARRAY]=te(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ve[i.TEXTURE_3D]=te(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),re(i.DEPTH_TEST),o.setFunc(Pi),He(!1),Ve(Io),re(i.CULL_FACE),k(In);function re(D){d[D]!==!0&&(i.enable(D),d[D]=!0)}function we(D){d[D]!==!1&&(i.disable(D),d[D]=!1)}function De(D,se){return l[D]!==se?(i.bindFramebuffer(D,se),l[D]=se,D===i.DRAW_FRAMEBUFFER&&(l[i.FRAMEBUFFER]=se),D===i.FRAMEBUFFER&&(l[i.DRAW_FRAMEBUFFER]=se),!0):!1}function Fe(D,se){let W=p,K=!1;if(D){W=u.get(se),W===void 0&&(W=[],u.set(se,W));const le=D.textures;if(W.length!==le.length||W[0]!==i.COLOR_ATTACHMENT0){for(let oe=0,Le=le.length;oe<Le;oe++)W[oe]=i.COLOR_ATTACHMENT0+oe;W.length=le.length,K=!0}}else W[0]!==i.BACK&&(W[0]=i.BACK,K=!0);K&&i.drawBuffers(W)}function lt(D){return m!==D?(i.useProgram(D),m=D,!0):!1}const We={[Yn]:i.FUNC_ADD,[Nh]:i.FUNC_SUBTRACT,[kh]:i.FUNC_REVERSE_SUBTRACT};We[Oh]=i.MIN,We[Fh]=i.MAX;const dt={[Bh]:i.ZERO,[Hh]:i.ONE,[Vh]:i.SRC_COLOR,[ia]:i.SRC_ALPHA,[qh]:i.SRC_ALPHA_SATURATE,[$h]:i.DST_COLOR,[Wh]:i.DST_ALPHA,[Gh]:i.ONE_MINUS_SRC_COLOR,[sa]:i.ONE_MINUS_SRC_ALPHA,[Yh]:i.ONE_MINUS_DST_COLOR,[Xh]:i.ONE_MINUS_DST_ALPHA,[jh]:i.CONSTANT_COLOR,[Zh]:i.ONE_MINUS_CONSTANT_COLOR,[Kh]:i.CONSTANT_ALPHA,[Jh]:i.ONE_MINUS_CONSTANT_ALPHA};function k(D,se,W,K,le,oe,Le,ht,Mt,Ke){if(D===In){_===!0&&(we(i.BLEND),_=!1);return}if(_===!1&&(re(i.BLEND),_=!0),D!==zh){if(D!==g||Ke!==S){if((f!==Yn||v!==Yn)&&(i.blendEquation(i.FUNC_ADD),f=Yn,v=Yn),Ke)switch(D){case Ti:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFunc(i.ONE,i.ONE);break;case Lo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Ti:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Do:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Lo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Uo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}E=null,b=null,P=null,T=null,A.set(0,0,0),R=0,g=D,S=Ke}return}le=le||se,oe=oe||W,Le=Le||K,(se!==f||le!==v)&&(i.blendEquationSeparate(We[se],We[le]),f=se,v=le),(W!==E||K!==b||oe!==P||Le!==T)&&(i.blendFuncSeparate(dt[W],dt[K],dt[oe],dt[Le]),E=W,b=K,P=oe,T=Le),(ht.equals(A)===!1||Mt!==R)&&(i.blendColor(ht.r,ht.g,ht.b,Mt),A.copy(ht),R=Mt),g=D,S=!1}function Ht(D,se){D.side===nn?we(i.CULL_FACE):re(i.CULL_FACE);let W=D.side===zt;se&&(W=!W),He(W),D.blending===Ti&&D.transparent===!1?k(In):k(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),r.setMask(D.colorWrite);const K=D.stencilWrite;a.setTest(K),K&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),rt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?re(i.SAMPLE_ALPHA_TO_COVERAGE):we(i.SAMPLE_ALPHA_TO_COVERAGE)}function He(D){y!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),y=D)}function Ve(D){D!==Dh?(re(i.CULL_FACE),D!==C&&(D===Io?i.cullFace(i.BACK):D===Lh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):we(i.CULL_FACE),C=D}function Te(D){D!==O&&(X&&i.lineWidth(D),O=D)}function rt(D,se,W){D?(re(i.POLYGON_OFFSET_FILL),(N!==se||B!==W)&&(i.polygonOffset(se,W),N=se,B=W)):we(i.POLYGON_OFFSET_FILL)}function be(D){D?re(i.SCISSOR_TEST):we(i.SCISSOR_TEST)}function w(D){D===void 0&&(D=i.TEXTURE0+$-1),ne!==D&&(i.activeTexture(D),ne=D)}function x(D,se,W){W===void 0&&(ne===null?W=i.TEXTURE0+$-1:W=ne);let K=he[W];K===void 0&&(K={type:void 0,texture:void 0},he[W]=K),(K.type!==D||K.texture!==se)&&(ne!==W&&(i.activeTexture(W),ne=W),i.bindTexture(D,se||ve[D]),K.type=D,K.texture=se)}function F(){const D=he[ne];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ye(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ae(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function de(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xe(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ue(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ce(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(D){tt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),tt.copy(D))}function fe(D){j.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),j.copy(D))}function Ge(D,se){let W=h.get(se);W===void 0&&(W=new WeakMap,h.set(se,W));let K=W.get(D);K===void 0&&(K=i.getUniformBlockIndex(se,D.name),W.set(D,K))}function Ne(D,se){const K=h.get(se).get(D);c.get(se)!==K&&(i.uniformBlockBinding(se,K,D.__bindingPointIndex),c.set(se,K))}function it(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},ne=null,he={},l={},u=new WeakMap,p=[],m=null,_=!1,g=null,f=null,E=null,b=null,v=null,P=null,T=null,A=new Be(0,0,0),R=0,S=!1,y=null,C=null,O=null,N=null,B=null,tt.set(0,0,i.canvas.width,i.canvas.height),j.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:re,disable:we,bindFramebuffer:De,drawBuffers:Fe,useProgram:lt,setBlending:k,setMaterial:Ht,setFlipSided:He,setCullFace:Ve,setLineWidth:Te,setPolygonOffset:rt,setScissorTest:be,activeTexture:w,bindTexture:x,unbindTexture:F,compressedTexImage2D:Z,compressedTexImage3D:J,texImage2D:ue,texImage3D:Ce,updateUBOMapping:Ge,uniformBlockBinding:Ne,texStorage2D:Xe,texStorage3D:Q,texSubImage2D:q,texSubImage3D:ye,compressedTexSubImage2D:ae,compressedTexSubImage3D:de,scissor:Ae,viewport:fe,reset:it}}function wc(i,e,t,n){const s=S0(n);switch(t){case il:return i*e;case rl:return i*e;case al:return i*e*2;case ol:return i*e/s.components*s.byteLength;case oo:return i*e/s.components*s.byteLength;case cl:return i*e*2/s.components*s.byteLength;case co:return i*e*2/s.components*s.byteLength;case sl:return i*e*3/s.components*s.byteLength;case Kt:return i*e*4/s.components*s.byteLength;case lo:return i*e*4/s.components*s.byteLength;case Vs:case Gs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Ws:case Xs:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ga:case va:return Math.max(i,16)*Math.max(e,8)/4;case ma:case _a:return Math.max(i,8)*Math.max(e,8)/2;case ya:case xa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Sa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Ma:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ba:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Ea:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Ta:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Ca:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case wa:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Aa:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Ra:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case Pa:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Ia:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case Da:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case La:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case Ua:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case za:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case $s:case Na:case ka:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ll:case Oa:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Fa:case Ba:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function S0(i){switch(i){case xn:case el:return{byteLength:1,components:1};case rs:case tl:case cs:return{byteLength:2,components:1};case ro:case ao:return{byteLength:2,components:4};case Jn:case so:case _n:return{byteLength:4,components:1};case nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function M0(i,e,t,n,s,r,o){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Ie,d=new WeakMap;let l;const u=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,x){return p?new OffscreenCanvas(w,x):tr("canvas")}function _(w,x,F){let Z=1;const J=be(w);if((J.width>F||J.height>F)&&(Z=F/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const q=Math.floor(Z*J.width),ye=Math.floor(Z*J.height);l===void 0&&(l=m(q,ye));const ae=x?m(q,ye):l;return ae.width=q,ae.height=ye,ae.getContext("2d").drawImage(w,0,0,q,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+ye+")."),ae}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function g(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function E(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function b(w,x,F,Z,J=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let q=x;if(x===i.RED&&(F===i.FLOAT&&(q=i.R32F),F===i.HALF_FLOAT&&(q=i.R16F),F===i.UNSIGNED_BYTE&&(q=i.R8)),x===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.R8UI),F===i.UNSIGNED_SHORT&&(q=i.R16UI),F===i.UNSIGNED_INT&&(q=i.R32UI),F===i.BYTE&&(q=i.R8I),F===i.SHORT&&(q=i.R16I),F===i.INT&&(q=i.R32I)),x===i.RG&&(F===i.FLOAT&&(q=i.RG32F),F===i.HALF_FLOAT&&(q=i.RG16F),F===i.UNSIGNED_BYTE&&(q=i.RG8)),x===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RG8UI),F===i.UNSIGNED_SHORT&&(q=i.RG16UI),F===i.UNSIGNED_INT&&(q=i.RG32UI),F===i.BYTE&&(q=i.RG8I),F===i.SHORT&&(q=i.RG16I),F===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGB8UI),F===i.UNSIGNED_SHORT&&(q=i.RGB16UI),F===i.UNSIGNED_INT&&(q=i.RGB32UI),F===i.BYTE&&(q=i.RGB8I),F===i.SHORT&&(q=i.RGB16I),F===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),F===i.UNSIGNED_INT&&(q=i.RGBA32UI),F===i.BYTE&&(q=i.RGBA8I),F===i.SHORT&&(q=i.RGBA16I),F===i.INT&&(q=i.RGBA32I)),x===i.RGB&&F===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),x===i.RGBA){const ye=J?hr:$e.getTransfer(Z);F===i.FLOAT&&(q=i.RGBA32F),F===i.HALF_FLOAT&&(q=i.RGBA16F),F===i.UNSIGNED_BYTE&&(q=ye===Je?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&e.get("EXT_color_buffer_float"),q}function v(w,x){let F;return w?x===null||x===Jn||x===Li?F=i.DEPTH24_STENCIL8:x===_n?F=i.DEPTH32F_STENCIL8:x===rs&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Jn||x===Li?F=i.DEPTH_COMPONENT24:x===_n?F=i.DEPTH_COMPONENT32F:x===rs&&(F=i.DEPTH_COMPONENT16),F}function P(w,x){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==Jt&&w.minFilter!==rn?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function T(w){const x=w.target;x.removeEventListener("dispose",T),R(x),x.isVideoTexture&&d.delete(x)}function A(w){const x=w.target;x.removeEventListener("dispose",A),y(x)}function R(w){const x=n.get(w);if(x.__webglInit===void 0)return;const F=w.source,Z=u.get(F);if(Z){const J=Z[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&S(w),Object.keys(Z).length===0&&u.delete(F)}n.remove(w)}function S(w){const x=n.get(w);i.deleteTexture(x.__webglTexture);const F=w.source,Z=u.get(F);delete Z[x.__cacheKey],o.memory.textures--}function y(w){const x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let J=0;J<x.__webglFramebuffer[Z].length;J++)i.deleteFramebuffer(x.__webglFramebuffer[Z][J]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const F=w.textures;for(let Z=0,J=F.length;Z<J;Z++){const q=n.get(F[Z]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(F[Z])}n.remove(w)}let C=0;function O(){C=0}function N(){const w=C;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),C+=1,w}function B(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function $(w,x){const F=n.get(w);if(w.isVideoTexture&&Te(w),w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){const Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(F,w,x);return}}t.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+x)}function X(w,x){const F=n.get(w);if(w.version>0&&F.__version!==w.version){j(F,w,x);return}t.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+x)}function Y(w,x){const F=n.get(w);if(w.version>0&&F.__version!==w.version){j(F,w,x);return}t.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+x)}function G(w,x){const F=n.get(w);if(w.version>0&&F.__version!==w.version){te(F,w,x);return}t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+x)}const ne={[ss]:i.REPEAT,[Zn]:i.CLAMP_TO_EDGE,[pa]:i.MIRRORED_REPEAT},he={[Jt]:i.NEAREST,[cd]:i.NEAREST_MIPMAP_NEAREST,[fs]:i.NEAREST_MIPMAP_LINEAR,[rn]:i.LINEAR,[_r]:i.LINEAR_MIPMAP_NEAREST,[Kn]:i.LINEAR_MIPMAP_LINEAR},Se={[ud]:i.NEVER,[vd]:i.ALWAYS,[fd]:i.LESS,[dl]:i.LEQUAL,[pd]:i.EQUAL,[_d]:i.GEQUAL,[md]:i.GREATER,[gd]:i.NOTEQUAL};function Oe(w,x){if(x.type===_n&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===rn||x.magFilter===_r||x.magFilter===fs||x.magFilter===Kn||x.minFilter===rn||x.minFilter===_r||x.minFilter===fs||x.minFilter===Kn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,ne[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,ne[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,ne[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,he[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,he[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,Se[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Jt||x.minFilter!==fs&&x.minFilter!==Kn||x.type===_n&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");i.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function tt(w,x){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",T));const Z=x.source;let J=u.get(Z);J===void 0&&(J={},u.set(Z,J));const q=B(x);if(q!==w.__cacheKey){J[q]===void 0&&(J[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,F=!0),J[q].usedTimes++;const ye=J[w.__cacheKey];ye!==void 0&&(J[w.__cacheKey].usedTimes--,ye.usedTimes===0&&S(x)),w.__cacheKey=q,w.__webglTexture=J[q].texture}return F}function j(w,x,F){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);const J=tt(w,x),q=x.source;t.bindTexture(Z,w.__webglTexture,i.TEXTURE0+F);const ye=n.get(q);if(q.version!==ye.__version||J===!0){t.activeTexture(i.TEXTURE0+F);const ae=$e.getPrimaries($e.workingColorSpace),de=x.colorSpace===Rn?null:$e.getPrimaries(x.colorSpace),Xe=x.colorSpace===Rn||ae===de?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xe);let Q=_(x.image,!1,s.maxTextureSize);Q=rt(x,Q);const ue=r.convert(x.format,x.colorSpace),Ce=r.convert(x.type);let Ae=b(x.internalFormat,ue,Ce,x.colorSpace,x.isVideoTexture);Oe(Z,x);let fe;const Ge=x.mipmaps,Ne=x.isVideoTexture!==!0,it=ye.__version===void 0||J===!0,D=q.dataReady,se=P(x,Q);if(x.isDepthTexture)Ae=v(x.format===Ui,x.type),it&&(Ne?t.texStorage2D(i.TEXTURE_2D,1,Ae,Q.width,Q.height):t.texImage2D(i.TEXTURE_2D,0,Ae,Q.width,Q.height,0,ue,Ce,null));else if(x.isDataTexture)if(Ge.length>0){Ne&&it&&t.texStorage2D(i.TEXTURE_2D,se,Ae,Ge[0].width,Ge[0].height);for(let W=0,K=Ge.length;W<K;W++)fe=Ge[W],Ne?D&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,fe.width,fe.height,ue,Ce,fe.data):t.texImage2D(i.TEXTURE_2D,W,Ae,fe.width,fe.height,0,ue,Ce,fe.data);x.generateMipmaps=!1}else Ne?(it&&t.texStorage2D(i.TEXTURE_2D,se,Ae,Q.width,Q.height),D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,ue,Ce,Q.data)):t.texImage2D(i.TEXTURE_2D,0,Ae,Q.width,Q.height,0,ue,Ce,Q.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ne&&it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Ae,Ge[0].width,Ge[0].height,Q.depth);for(let W=0,K=Ge.length;W<K;W++)if(fe=Ge[W],x.format!==Kt)if(ue!==null)if(Ne){if(D)if(x.layerUpdates.size>0){const le=wc(fe.width,fe.height,x.format,x.type);for(const oe of x.layerUpdates){const Le=fe.data.subarray(oe*le/fe.data.BYTES_PER_ELEMENT,(oe+1)*le/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,oe,fe.width,fe.height,1,ue,Le)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,fe.width,fe.height,Q.depth,ue,fe.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,W,Ae,fe.width,fe.height,Q.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ne?D&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,W,0,0,0,fe.width,fe.height,Q.depth,ue,Ce,fe.data):t.texImage3D(i.TEXTURE_2D_ARRAY,W,Ae,fe.width,fe.height,Q.depth,0,ue,Ce,fe.data)}else{Ne&&it&&t.texStorage2D(i.TEXTURE_2D,se,Ae,Ge[0].width,Ge[0].height);for(let W=0,K=Ge.length;W<K;W++)fe=Ge[W],x.format!==Kt?ue!==null?Ne?D&&t.compressedTexSubImage2D(i.TEXTURE_2D,W,0,0,fe.width,fe.height,ue,fe.data):t.compressedTexImage2D(i.TEXTURE_2D,W,Ae,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ne?D&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,fe.width,fe.height,ue,Ce,fe.data):t.texImage2D(i.TEXTURE_2D,W,Ae,fe.width,fe.height,0,ue,Ce,fe.data)}else if(x.isDataArrayTexture)if(Ne){if(it&&t.texStorage3D(i.TEXTURE_2D_ARRAY,se,Ae,Q.width,Q.height,Q.depth),D)if(x.layerUpdates.size>0){const W=wc(Q.width,Q.height,x.format,x.type);for(const K of x.layerUpdates){const le=Q.data.subarray(K*W/Q.data.BYTES_PER_ELEMENT,(K+1)*W/Q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,ue,Ce,le)}x.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ue,Ce,Q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Ae,Q.width,Q.height,Q.depth,0,ue,Ce,Q.data);else if(x.isData3DTexture)Ne?(it&&t.texStorage3D(i.TEXTURE_3D,se,Ae,Q.width,Q.height,Q.depth),D&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ue,Ce,Q.data)):t.texImage3D(i.TEXTURE_3D,0,Ae,Q.width,Q.height,Q.depth,0,ue,Ce,Q.data);else if(x.isFramebufferTexture){if(it)if(Ne)t.texStorage2D(i.TEXTURE_2D,se,Ae,Q.width,Q.height);else{let W=Q.width,K=Q.height;for(let le=0;le<se;le++)t.texImage2D(i.TEXTURE_2D,le,Ae,W,K,0,ue,Ce,null),W>>=1,K>>=1}}else if(Ge.length>0){if(Ne&&it){const W=be(Ge[0]);t.texStorage2D(i.TEXTURE_2D,se,Ae,W.width,W.height)}for(let W=0,K=Ge.length;W<K;W++)fe=Ge[W],Ne?D&&t.texSubImage2D(i.TEXTURE_2D,W,0,0,ue,Ce,fe):t.texImage2D(i.TEXTURE_2D,W,Ae,ue,Ce,fe);x.generateMipmaps=!1}else if(Ne){if(it){const W=be(Q);t.texStorage2D(i.TEXTURE_2D,se,Ae,W.width,W.height)}D&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ue,Ce,Q)}else t.texImage2D(i.TEXTURE_2D,0,Ae,ue,Ce,Q);g(x)&&f(Z),ye.__version=q.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function te(w,x,F){if(x.image.length!==6)return;const Z=tt(w,x),J=x.source;t.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+F);const q=n.get(J);if(J.version!==q.__version||Z===!0){t.activeTexture(i.TEXTURE0+F);const ye=$e.getPrimaries($e.workingColorSpace),ae=x.colorSpace===Rn?null:$e.getPrimaries(x.colorSpace),de=x.colorSpace===Rn||ye===ae?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,de);const Xe=x.isCompressedTexture||x.image[0].isCompressedTexture,Q=x.image[0]&&x.image[0].isDataTexture,ue=[];for(let K=0;K<6;K++)!Xe&&!Q?ue[K]=_(x.image[K],!0,s.maxCubemapSize):ue[K]=Q?x.image[K].image:x.image[K],ue[K]=rt(x,ue[K]);const Ce=ue[0],Ae=r.convert(x.format,x.colorSpace),fe=r.convert(x.type),Ge=b(x.internalFormat,Ae,fe,x.colorSpace),Ne=x.isVideoTexture!==!0,it=q.__version===void 0||Z===!0,D=J.dataReady;let se=P(x,Ce);Oe(i.TEXTURE_CUBE_MAP,x);let W;if(Xe){Ne&&it&&t.texStorage2D(i.TEXTURE_CUBE_MAP,se,Ge,Ce.width,Ce.height);for(let K=0;K<6;K++){W=ue[K].mipmaps;for(let le=0;le<W.length;le++){const oe=W[le];x.format!==Kt?Ae!==null?Ne?D&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,le,0,0,oe.width,oe.height,Ae,oe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,le,Ge,oe.width,oe.height,0,oe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,le,0,0,oe.width,oe.height,Ae,fe,oe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,le,Ge,oe.width,oe.height,0,Ae,fe,oe.data)}}}else{if(W=x.mipmaps,Ne&&it){W.length>0&&se++;const K=be(ue[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,se,Ge,K.width,K.height)}for(let K=0;K<6;K++)if(Q){Ne?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,ue[K].width,ue[K].height,Ae,fe,ue[K].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,ue[K].width,ue[K].height,0,Ae,fe,ue[K].data);for(let le=0;le<W.length;le++){const Le=W[le].image[K].image;Ne?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,le+1,0,0,Le.width,Le.height,Ae,fe,Le.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,le+1,Ge,Le.width,Le.height,0,Ae,fe,Le.data)}}else{Ne?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ae,fe,ue[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ge,Ae,fe,ue[K]);for(let le=0;le<W.length;le++){const oe=W[le];Ne?D&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,le+1,0,0,Ae,fe,oe.image[K]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,le+1,Ge,Ae,fe,oe.image[K])}}}g(x)&&f(i.TEXTURE_CUBE_MAP),q.__version=J.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function ve(w,x,F,Z,J,q){const ye=r.convert(F.format,F.colorSpace),ae=r.convert(F.type),de=b(F.internalFormat,ye,ae,F.colorSpace),Xe=n.get(x),Q=n.get(F);if(Q.__renderTarget=x,!Xe.__hasExternalTextures){const ue=Math.max(1,x.width>>q),Ce=Math.max(1,x.height>>q);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?t.texImage3D(J,q,de,ue,Ce,x.depth,0,ye,ae,null):t.texImage2D(J,q,de,ue,Ce,0,ye,ae,null)}t.bindFramebuffer(i.FRAMEBUFFER,w),Ve(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,J,Q.__webglTexture,0,He(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,J,Q.__webglTexture,q),t.bindFramebuffer(i.FRAMEBUFFER,null)}function re(w,x,F){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){const Z=x.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,q=v(x.stencilBuffer,J),ye=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=He(x);Ve(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ae,q,x.width,x.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ae,q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ye,i.RENDERBUFFER,w)}else{const Z=x.textures;for(let J=0;J<Z.length;J++){const q=Z[J],ye=r.convert(q.format,q.colorSpace),ae=r.convert(q.type),de=b(q.internalFormat,ye,ae,q.colorSpace),Xe=He(x);F&&Ve(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Xe,de,x.width,x.height):Ve(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Xe,de,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,de,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function we(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Z=n.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),$(x.depthTexture,0);const J=Z.__webglTexture,q=He(x);if(x.depthTexture.format===Ci)Ve(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(x.depthTexture.format===Ui)Ve(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function De(w){const x=n.get(w),F=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const Z=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){const J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=Z}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");we(x.__webglFramebuffer,w)}else if(F){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),re(x.__webglDepthbuffer[Z],w,!1);else{const J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,q)}}else if(t.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),re(x.__webglDepthbuffer,w,!1);else{const Z=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,J)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Fe(w,x,F){const Z=n.get(w);x!==void 0&&ve(Z.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&De(w)}function lt(w){const x=w.texture,F=n.get(w),Z=n.get(x);w.addEventListener("dispose",A);const J=w.textures,q=w.isWebGLCubeRenderTarget===!0,ye=J.length>1;if(ye||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,o.memory.textures++),q){F.__webglFramebuffer=[];for(let ae=0;ae<6;ae++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[ae]=[];for(let de=0;de<x.mipmaps.length;de++)F.__webglFramebuffer[ae][de]=i.createFramebuffer()}else F.__webglFramebuffer[ae]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let ae=0;ae<x.mipmaps.length;ae++)F.__webglFramebuffer[ae]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(ye)for(let ae=0,de=J.length;ae<de;ae++){const Xe=n.get(J[ae]);Xe.__webglTexture===void 0&&(Xe.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&Ve(w)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ae=0;ae<J.length;ae++){const de=J[ae];F.__webglColorRenderbuffer[ae]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ae]);const Xe=r.convert(de.format,de.colorSpace),Q=r.convert(de.type),ue=b(de.internalFormat,Xe,Q,de.colorSpace,w.isXRRenderTarget===!0),Ce=He(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ce,ue,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ae,i.RENDERBUFFER,F.__webglColorRenderbuffer[ae])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),re(F.__webglDepthRenderbuffer,w,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){t.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Oe(i.TEXTURE_CUBE_MAP,x);for(let ae=0;ae<6;ae++)if(x.mipmaps&&x.mipmaps.length>0)for(let de=0;de<x.mipmaps.length;de++)ve(F.__webglFramebuffer[ae][de],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,de);else ve(F.__webglFramebuffer[ae],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0);g(x)&&f(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ye){for(let ae=0,de=J.length;ae<de;ae++){const Xe=J[ae],Q=n.get(Xe);t.bindTexture(i.TEXTURE_2D,Q.__webglTexture),Oe(i.TEXTURE_2D,Xe),ve(F.__webglFramebuffer,w,Xe,i.COLOR_ATTACHMENT0+ae,i.TEXTURE_2D,0),g(Xe)&&f(i.TEXTURE_2D)}t.unbindTexture()}else{let ae=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ae=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(ae,Z.__webglTexture),Oe(ae,x),x.mipmaps&&x.mipmaps.length>0)for(let de=0;de<x.mipmaps.length;de++)ve(F.__webglFramebuffer[de],w,x,i.COLOR_ATTACHMENT0,ae,de);else ve(F.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,ae,0);g(x)&&f(ae),t.unbindTexture()}w.depthBuffer&&De(w)}function We(w){const x=w.textures;for(let F=0,Z=x.length;F<Z;F++){const J=x[F];if(g(J)){const q=E(w),ye=n.get(J).__webglTexture;t.bindTexture(q,ye),f(q),t.unbindTexture()}}}const dt=[],k=[];function Ht(w){if(w.samples>0){if(Ve(w)===!1){const x=w.textures,F=w.width,Z=w.height;let J=i.COLOR_BUFFER_BIT;const q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ye=n.get(w),ae=x.length>1;if(ae)for(let de=0;de<x.length;de++)t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let de=0;de<x.length;de++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),ae){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ye.__webglColorRenderbuffer[de]);const Xe=n.get(x[de]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Xe,0)}i.blitFramebuffer(0,0,F,Z,0,0,F,Z,J,i.NEAREST),c===!0&&(dt.length=0,k.length=0,dt.push(i.COLOR_ATTACHMENT0+de),w.depthBuffer&&w.resolveDepthBuffer===!1&&(dt.push(q),k.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,k)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,dt))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ae)for(let de=0;de<x.length;de++){t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.RENDERBUFFER,ye.__webglColorRenderbuffer[de]);const Xe=n.get(x[de]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,ye.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+de,i.TEXTURE_2D,Xe,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&c){const x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function He(w){return Math.min(s.maxSamples,w.samples)}function Ve(w){const x=n.get(w);return w.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Te(w){const x=o.render.frame;d.get(w)!==x&&(d.set(w,x),w.update())}function rt(w,x){const F=w.colorSpace,Z=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==Ni&&F!==Rn&&($e.getTransfer(F)===Je?(Z!==Kt||J!==xn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function be(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(h.width=w.naturalWidth||w.width,h.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(h.width=w.displayWidth,h.height=w.displayHeight):(h.width=w.width,h.height=w.height),h}this.allocateTextureUnit=N,this.resetTextureUnits=O,this.setTexture2D=$,this.setTexture2DArray=X,this.setTexture3D=Y,this.setTextureCube=G,this.rebindTextures=Fe,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=Ht,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Ve}function b0(i,e){function t(n,s=Rn){let r;const o=$e.getTransfer(s);if(n===xn)return i.UNSIGNED_BYTE;if(n===ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===ao)return i.UNSIGNED_SHORT_5_5_5_1;if(n===nl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===el)return i.BYTE;if(n===tl)return i.SHORT;if(n===rs)return i.UNSIGNED_SHORT;if(n===so)return i.INT;if(n===Jn)return i.UNSIGNED_INT;if(n===_n)return i.FLOAT;if(n===cs)return i.HALF_FLOAT;if(n===il)return i.ALPHA;if(n===sl)return i.RGB;if(n===Kt)return i.RGBA;if(n===rl)return i.LUMINANCE;if(n===al)return i.LUMINANCE_ALPHA;if(n===Ci)return i.DEPTH_COMPONENT;if(n===Ui)return i.DEPTH_STENCIL;if(n===ol)return i.RED;if(n===oo)return i.RED_INTEGER;if(n===cl)return i.RG;if(n===co)return i.RG_INTEGER;if(n===lo)return i.RGBA_INTEGER;if(n===Vs||n===Gs||n===Ws||n===Xs)if(o===Je)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Vs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Vs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Gs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ws)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Xs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===ma||n===ga||n===_a||n===va)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===ma)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===_a)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===va)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ya||n===xa||n===Sa)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===ya||n===xa)return o===Je?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sa)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ma||n===ba||n===Ea||n===Ta||n===Ca||n===wa||n===Aa||n===Ra||n===Pa||n===Ia||n===Da||n===La||n===Ua||n===za)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ma)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ba)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ea)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ta)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ca)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wa)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Aa)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ra)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Pa)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ia)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Da)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===La)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Ua)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===za)return o===Je?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===$s||n===Na||n===ka)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===$s)return o===Je?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ka)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ll||n===Oa||n===Fa||n===Ba)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===$s)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Oa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ba)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Li?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}class E0 extends Bt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Xt extends _t{constructor(){super(),this.isGroup=!0,this.type="Group"}}const T0={type:"move"};class $r{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){o=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,n),f=this._getHandJoint(h,_);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const d=h.joints["index-finger-tip"],l=h.joints["thumb-tip"],u=d.position.distanceTo(l.position),p=.02,m=.005;h.inputState.pinching&&u>p+m?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&u<=p-m&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(T0)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const n=new Xt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}}const C0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w0=`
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

}`;class A0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,n){if(this.texture===null){const s=new Rt,r=e.properties.get(s);r.__webglTexture=t.texture,(t.depthNear!=n.depthNear||t.depthFar!=n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,n=new kn({vertexShader:C0,fragmentShader:w0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pe(new ur(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class R0 extends ki{constructor(e,t){super();const n=this;let s=null,r=1,o=null,a="local-floor",c=1,h=null,d=null,l=null,u=null,p=null,m=null;const _=new A0,g=t.getContextAttributes();let f=null,E=null;const b=[],v=[],P=new Ie;let T=null;const A=new Bt;A.viewport=new et;const R=new Bt;R.viewport=new et;const S=[A,R],y=new E0;let C=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let te=b[j];return te===void 0&&(te=new $r,b[j]=te),te.getTargetRaySpace()},this.getControllerGrip=function(j){let te=b[j];return te===void 0&&(te=new $r,b[j]=te),te.getGripSpace()},this.getHand=function(j){let te=b[j];return te===void 0&&(te=new $r,b[j]=te),te.getHandSpace()};function N(j){const te=v.indexOf(j.inputSource);if(te===-1)return;const ve=b[te];ve!==void 0&&(ve.update(j.inputSource,j.frame,h||o),ve.dispatchEvent({type:j.type,data:j.inputSource}))}function B(){s.removeEventListener("select",N),s.removeEventListener("selectstart",N),s.removeEventListener("selectend",N),s.removeEventListener("squeeze",N),s.removeEventListener("squeezestart",N),s.removeEventListener("squeezeend",N),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",$);for(let j=0;j<b.length;j++){const te=v[j];te!==null&&(v[j]=null,b[j].disconnect(te))}C=null,O=null,_.reset(),e.setRenderTarget(f),p=null,u=null,l=null,s=null,E=null,tt.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||o},this.setReferenceSpace=function(j){h=j},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return l},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(f=e.getRenderTarget(),s.addEventListener("select",N),s.addEventListener("selectstart",N),s.addEventListener("selectend",N),s.addEventListener("squeeze",N),s.addEventListener("squeezestart",N),s.addEventListener("squeezeend",N),s.addEventListener("end",B),s.addEventListener("inputsourceschange",$),g.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(P),s.renderState.layers===void 0){const te={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,t,te),s.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Qn(p.framebufferWidth,p.framebufferHeight,{format:Kt,type:xn,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let te=null,ve=null,re=null;g.depth&&(re=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,te=g.stencil?Ui:Ci,ve=g.stencil?Li:Jn);const we={colorFormat:t.RGBA8,depthFormat:re,scaleFactor:r};l=new XRWebGLBinding(s,t),u=l.createProjectionLayer(we),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Qn(u.textureWidth,u.textureHeight,{format:Kt,type:xn,depthTexture:new Tl(u.textureWidth,u.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),h=null,o=await s.requestReferenceSpace(a),tt.setContext(s),tt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(j){for(let te=0;te<j.removed.length;te++){const ve=j.removed[te],re=v.indexOf(ve);re>=0&&(v[re]=null,b[re].disconnect(ve))}for(let te=0;te<j.added.length;te++){const ve=j.added[te];let re=v.indexOf(ve);if(re===-1){for(let De=0;De<b.length;De++)if(De>=v.length){v.push(ve),re=De;break}else if(v[De]===null){v[De]=ve,re=De;break}if(re===-1)break}const we=b[re];we&&we.connect(ve)}}const X=new L,Y=new L;function G(j,te,ve){X.setFromMatrixPosition(te.matrixWorld),Y.setFromMatrixPosition(ve.matrixWorld);const re=X.distanceTo(Y),we=te.projectionMatrix.elements,De=ve.projectionMatrix.elements,Fe=we[14]/(we[10]-1),lt=we[14]/(we[10]+1),We=(we[9]+1)/we[5],dt=(we[9]-1)/we[5],k=(we[8]-1)/we[0],Ht=(De[8]+1)/De[0],He=Fe*k,Ve=Fe*Ht,Te=re/(-k+Ht),rt=Te*-k;if(te.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(rt),j.translateZ(Te),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),we[10]===-1)j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse);else{const be=Fe+Te,w=lt+Te,x=He-rt,F=Ve+(re-rt),Z=We*lt/w*be,J=dt*lt/w*be;j.projectionMatrix.makePerspective(x,F,Z,J,be,w),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ne(j,te){te===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(te.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let te=j.near,ve=j.far;_.texture!==null&&(_.depthNear>0&&(te=_.depthNear),_.depthFar>0&&(ve=_.depthFar)),y.near=R.near=A.near=te,y.far=R.far=A.far=ve,(C!==y.near||O!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),C=y.near,O=y.far),A.layers.mask=j.layers.mask|2,R.layers.mask=j.layers.mask|4,y.layers.mask=A.layers.mask|R.layers.mask;const re=j.parent,we=y.cameras;ne(y,re);for(let De=0;De<we.length;De++)ne(we[De],re);we.length===2?G(y,A,R):y.projectionMatrix.copy(A.projectionMatrix),he(j,y,re)};function he(j,te,ve){ve===null?j.matrix.copy(te.matrixWorld):(j.matrix.copy(ve.matrixWorld),j.matrix.invert(),j.matrix.multiply(te.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(te.projectionMatrix),j.projectionMatrixInverse.copy(te.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Va*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(j){c=j,u!==null&&(u.fixedFoveation=j),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let Se=null;function Oe(j,te){if(d=te.getViewerPose(h||o),m=te,d!==null){const ve=d.views;p!==null&&(e.setRenderTargetFramebuffer(E,p.framebuffer),e.setRenderTarget(E));let re=!1;ve.length!==y.cameras.length&&(y.cameras.length=0,re=!0);for(let De=0;De<ve.length;De++){const Fe=ve[De];let lt=null;if(p!==null)lt=p.getViewport(Fe);else{const dt=l.getViewSubImage(u,Fe);lt=dt.viewport,De===0&&(e.setRenderTargetTextures(E,dt.colorTexture,u.ignoreDepthValues?void 0:dt.depthStencilTexture),e.setRenderTarget(E))}let We=S[De];We===void 0&&(We=new Bt,We.layers.enable(De),We.viewport=new et,S[De]=We),We.matrix.fromArray(Fe.transform.matrix),We.matrix.decompose(We.position,We.quaternion,We.scale),We.projectionMatrix.fromArray(Fe.projectionMatrix),We.projectionMatrixInverse.copy(We.projectionMatrix).invert(),We.viewport.set(lt.x,lt.y,lt.width,lt.height),De===0&&(y.matrix.copy(We.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),re===!0&&y.cameras.push(We)}const we=s.enabledFeatures;if(we&&we.includes("depth-sensing")){const De=l.getDepthInformation(ve[0]);De&&De.isValid&&De.texture&&_.init(e,De,s.renderState)}}for(let ve=0;ve<b.length;ve++){const re=v[ve],we=b[ve];re!==null&&we!==void 0&&we.update(re,te,h||o)}Se&&Se(j,te),te.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:te}),m=null}const tt=new bl;tt.setAnimationLoop(Oe),this.setAnimationLoop=function(j){Se=j},this.dispose=function(){}}}const Wn=new on,P0=new ct;function I0(i,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,xl(i)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,E,b,v){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),l(g,f)):f.isMeshPhongMaterial?(r(g,f),d(g,f)):f.isMeshStandardMaterial?(r(g,f),u(g,f),f.isMeshPhysicalMaterial&&p(g,f,v)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),_(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(o(g,f),f.isLineDashedMaterial&&a(g,f)):f.isPointsMaterial?c(g,f,E,b):f.isSpriteMaterial?h(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===zt&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===zt&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const E=e.get(f),b=E.envMap,v=E.envMapRotation;b&&(g.envMap.value=b,Wn.copy(v),Wn.x*=-1,Wn.y*=-1,Wn.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(Wn.y*=-1,Wn.z*=-1),g.envMapRotation.value.setFromMatrix4(P0.makeRotationFromEuler(Wn)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function o(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function a(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,E,b){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*E,g.scale.value=b*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function l(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function u(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,E){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===zt&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=E.texture,g.transmissionSamplerSize.value.set(E.width,E.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function _(g,f){const E=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(E.matrixWorld),g.nearDistance.value=E.shadow.camera.near,g.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function D0(i,e,t,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(E,b){const v=b.program;n.uniformBlockBinding(E,v)}function h(E,b){let v=s[E.id];v===void 0&&(m(E),v=d(E),s[E.id]=v,E.addEventListener("dispose",g));const P=b.program;n.updateUBOMapping(E,P);const T=e.render.frame;r[E.id]!==T&&(u(E),r[E.id]=T)}function d(E){const b=l();E.__bindingPointIndex=b;const v=i.createBuffer(),P=E.__size,T=E.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,b,v),v}function l(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(E){const b=s[E.id],v=E.uniforms,P=E.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let T=0,A=v.length;T<A;T++){const R=Array.isArray(v[T])?v[T]:[v[T]];for(let S=0,y=R.length;S<y;S++){const C=R[S];if(p(C,T,S,P)===!0){const O=C.__offset,N=Array.isArray(C.value)?C.value:[C.value];let B=0;for(let $=0;$<N.length;$++){const X=N[$],Y=_(X);typeof X=="number"||typeof X=="boolean"?(C.__data[0]=X,i.bufferSubData(i.UNIFORM_BUFFER,O+B,C.__data)):X.isMatrix3?(C.__data[0]=X.elements[0],C.__data[1]=X.elements[1],C.__data[2]=X.elements[2],C.__data[3]=0,C.__data[4]=X.elements[3],C.__data[5]=X.elements[4],C.__data[6]=X.elements[5],C.__data[7]=0,C.__data[8]=X.elements[6],C.__data[9]=X.elements[7],C.__data[10]=X.elements[8],C.__data[11]=0):(X.toArray(C.__data,B),B+=Y.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(E,b,v,P){const T=E.value,A=b+"_"+v;if(P[A]===void 0)return typeof T=="number"||typeof T=="boolean"?P[A]=T:P[A]=T.clone(),!0;{const R=P[A];if(typeof T=="number"||typeof T=="boolean"){if(R!==T)return P[A]=T,!0}else if(R.equals(T)===!1)return R.copy(T),!0}return!1}function m(E){const b=E.uniforms;let v=0;const P=16;for(let A=0,R=b.length;A<R;A++){const S=Array.isArray(b[A])?b[A]:[b[A]];for(let y=0,C=S.length;y<C;y++){const O=S[y],N=Array.isArray(O.value)?O.value:[O.value];for(let B=0,$=N.length;B<$;B++){const X=N[B],Y=_(X),G=v%P,ne=G%Y.boundary,he=G+ne;v+=ne,he!==0&&P-he<Y.storage&&(v+=P-he),O.__data=new Float32Array(Y.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=v,v+=Y.storage}}}const T=v%P;return T>0&&(v+=P-T),E.__size=v,E.__cache={},this}function _(E){const b={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(b.boundary=4,b.storage=4):E.isVector2?(b.boundary=8,b.storage=8):E.isVector3||E.isColor?(b.boundary=16,b.storage=12):E.isVector4?(b.boundary=16,b.storage=16):E.isMatrix3?(b.boundary=48,b.storage=48):E.isMatrix4?(b.boundary=64,b.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),b}function g(E){const b=E.target;b.removeEventListener("dispose",g);const v=o.indexOf(b.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function f(){for(const E in s)i.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:c,update:h,dispose:f}}class L0{constructor(e={}){const{canvas:t=xd(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:l=!1,reverseDepthBuffer:u=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,f=null;const E=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Lt,this.toneMapping=Dn,this.toneMappingExposure=1;const v=this;let P=!1,T=0,A=0,R=null,S=-1,y=null;const C=new et,O=new et;let N=null;const B=new Be(0);let $=0,X=t.width,Y=t.height,G=1,ne=null,he=null;const Se=new et(0,0,X,Y),Oe=new et(0,0,X,Y);let tt=!1;const j=new ho;let te=!1,ve=!1;const re=new ct,we=new ct,De=new L,Fe=new et,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let We=!1;function dt(){return R===null?G:1}let k=n;function Ht(M,U){return t.getContext(M,U)}try{const M={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:d,failIfMajorPerformanceCaveat:l};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${io}`),t.addEventListener("webglcontextlost",K,!1),t.addEventListener("webglcontextrestored",le,!1),t.addEventListener("webglcontextcreationerror",oe,!1),k===null){const U="webgl2";if(k=Ht(U,M),k===null)throw Ht(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(M){throw console.error("THREE.WebGLRenderer: "+M.message),M}let He,Ve,Te,rt,be,w,x,F,Z,J,q,ye,ae,de,Xe,Q,ue,Ce,Ae,fe,Ge,Ne,it,D;function se(){He=new Op(k),He.init(),Ne=new b0(k,He),Ve=new Dp(k,He,e,Ne),Te=new x0(k,He),Ve.reverseDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),rt=new Hp(k),be=new r0,w=new M0(k,He,Te,be,Ve,Ne,rt),x=new Up(v),F=new kp(v),Z=new Yd(k),it=new Pp(k,Z),J=new Fp(k,Z,rt,it),q=new Gp(k,J,Z,rt),Ae=new Vp(k,Ve,w),Q=new Lp(be),ye=new s0(v,x,F,He,Ve,it,Q),ae=new I0(v,be),de=new o0,Xe=new f0(He),Ce=new Rp(v,x,F,Te,q,p,c),ue=new v0(v,q,Ve),D=new D0(k,rt,Ve,Te),fe=new Ip(k,He,rt),Ge=new Bp(k,He,rt),rt.programs=ye.programs,v.capabilities=Ve,v.extensions=He,v.properties=be,v.renderLists=de,v.shadowMap=ue,v.state=Te,v.info=rt}se();const W=new R0(v,k);this.xr=W,this.getContext=function(){return k},this.getContextAttributes=function(){return k.getContextAttributes()},this.forceContextLoss=function(){const M=He.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){const M=He.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(M){M!==void 0&&(G=M,this.setSize(X,Y,!1))},this.getSize=function(M){return M.set(X,Y)},this.setSize=function(M,U,H=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=M,Y=U,t.width=Math.floor(M*G),t.height=Math.floor(U*G),H===!0&&(t.style.width=M+"px",t.style.height=U+"px"),this.setViewport(0,0,M,U)},this.getDrawingBufferSize=function(M){return M.set(X*G,Y*G).floor()},this.setDrawingBufferSize=function(M,U,H){X=M,Y=U,G=H,t.width=Math.floor(M*H),t.height=Math.floor(U*H),this.setViewport(0,0,M,U)},this.getCurrentViewport=function(M){return M.copy(C)},this.getViewport=function(M){return M.copy(Se)},this.setViewport=function(M,U,H,V){M.isVector4?Se.set(M.x,M.y,M.z,M.w):Se.set(M,U,H,V),Te.viewport(C.copy(Se).multiplyScalar(G).round())},this.getScissor=function(M){return M.copy(Oe)},this.setScissor=function(M,U,H,V){M.isVector4?Oe.set(M.x,M.y,M.z,M.w):Oe.set(M,U,H,V),Te.scissor(O.copy(Oe).multiplyScalar(G).round())},this.getScissorTest=function(){return tt},this.setScissorTest=function(M){Te.setScissorTest(tt=M)},this.setOpaqueSort=function(M){ne=M},this.setTransparentSort=function(M){he=M},this.getClearColor=function(M){return M.copy(Ce.getClearColor())},this.setClearColor=function(){Ce.setClearColor.apply(Ce,arguments)},this.getClearAlpha=function(){return Ce.getClearAlpha()},this.setClearAlpha=function(){Ce.setClearAlpha.apply(Ce,arguments)},this.clear=function(M=!0,U=!0,H=!0){let V=0;if(M){let z=!1;if(R!==null){const ee=R.texture.format;z=ee===lo||ee===co||ee===oo}if(z){const ee=R.texture.type,ce=ee===xn||ee===Jn||ee===rs||ee===Li||ee===ro||ee===ao,me=Ce.getClearColor(),ge=Ce.getClearAlpha(),Re=me.r,Ue=me.g,_e=me.b;ce?(m[0]=Re,m[1]=Ue,m[2]=_e,m[3]=ge,k.clearBufferuiv(k.COLOR,0,m)):(_[0]=Re,_[1]=Ue,_[2]=_e,_[3]=ge,k.clearBufferiv(k.COLOR,0,_))}else V|=k.COLOR_BUFFER_BIT}U&&(V|=k.DEPTH_BUFFER_BIT),H&&(V|=k.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),k.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",K,!1),t.removeEventListener("webglcontextrestored",le,!1),t.removeEventListener("webglcontextcreationerror",oe,!1),de.dispose(),Xe.dispose(),be.dispose(),x.dispose(),F.dispose(),q.dispose(),it.dispose(),D.dispose(),ye.dispose(),W.dispose(),W.removeEventListener("sessionstart",bo),W.removeEventListener("sessionend",Eo),On.stop()};function K(M){M.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function le(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const M=rt.autoReset,U=ue.enabled,H=ue.autoUpdate,V=ue.needsUpdate,z=ue.type;se(),rt.autoReset=M,ue.enabled=U,ue.autoUpdate=H,ue.needsUpdate=V,ue.type=z}function oe(M){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Le(M){const U=M.target;U.removeEventListener("dispose",Le),ht(U)}function ht(M){Mt(M),be.remove(M)}function Mt(M){const U=be.get(M).programs;U!==void 0&&(U.forEach(function(H){ye.releaseProgram(H)}),M.isShaderMaterial&&ye.releaseShaderCache(M))}this.renderBufferDirect=function(M,U,H,V,z,ee){U===null&&(U=lt);const ce=z.isMesh&&z.matrixWorld.determinant()<0,me=Th(M,U,H,V,z);Te.setMaterial(V,ce);let ge=H.index,Re=1;if(V.wireframe===!0){if(ge=J.getWireframeAttribute(H),ge===void 0)return;Re=2}const Ue=H.drawRange,_e=H.attributes.position;let Ye=Ue.start*Re,st=(Ue.start+Ue.count)*Re;ee!==null&&(Ye=Math.max(Ye,ee.start*Re),st=Math.min(st,(ee.start+ee.count)*Re)),ge!==null?(Ye=Math.max(Ye,0),st=Math.min(st,ge.count)):_e!=null&&(Ye=Math.max(Ye,0),st=Math.min(st,_e.count));const at=st-Ye;if(at<0||at===1/0)return;it.setup(z,V,me,H,ge);let It,je=fe;if(ge!==null&&(It=Z.get(ge),je=Ge,je.setIndex(It)),z.isMesh)V.wireframe===!0?(Te.setLineWidth(V.wireframeLinewidth*dt()),je.setMode(k.LINES)):je.setMode(k.TRIANGLES);else if(z.isLine){let xe=V.linewidth;xe===void 0&&(xe=1),Te.setLineWidth(xe*dt()),z.isLineSegments?je.setMode(k.LINES):z.isLineLoop?je.setMode(k.LINE_LOOP):je.setMode(k.LINE_STRIP)}else z.isPoints?je.setMode(k.POINTS):z.isSprite&&je.setMode(k.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)je.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(He.get("WEBGL_multi_draw"))je.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const xe=z._multiDrawStarts,ln=z._multiDrawCounts,Ze=z._multiDrawCount,Yt=ge?Z.get(ge).bytesPerElement:1,si=be.get(V).currentProgram.getUniforms();for(let kt=0;kt<Ze;kt++)si.setValue(k,"_gl_DrawID",kt),je.render(xe[kt]/Yt,ln[kt])}else if(z.isInstancedMesh)je.renderInstances(Ye,at,z.count);else if(H.isInstancedBufferGeometry){const xe=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,ln=Math.min(H.instanceCount,xe);je.renderInstances(Ye,at,ln)}else je.render(Ye,at)};function Ke(M,U,H){M.transparent===!0&&M.side===nn&&M.forceSinglePass===!1?(M.side=zt,M.needsUpdate=!0,us(M,U,H),M.side=Nn,M.needsUpdate=!0,us(M,U,H),M.side=nn):us(M,U,H)}this.compile=function(M,U,H=null){H===null&&(H=M),f=Xe.get(H),f.init(U),b.push(f),H.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),M!==H&&M.traverseVisible(function(z){z.isLight&&z.layers.test(U.layers)&&(f.pushLight(z),z.castShadow&&f.pushShadow(z))}),f.setupLights();const V=new Set;return M.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const ee=z.material;if(ee)if(Array.isArray(ee))for(let ce=0;ce<ee.length;ce++){const me=ee[ce];Ke(me,H,z),V.add(me)}else Ke(ee,H,z),V.add(ee)}),b.pop(),f=null,V},this.compileAsync=function(M,U,H=null){const V=this.compile(M,U,H);return new Promise(z=>{function ee(){if(V.forEach(function(ce){be.get(ce).currentProgram.isReady()&&V.delete(ce)}),V.size===0){z(M);return}setTimeout(ee,10)}He.get("KHR_parallel_shader_compile")!==null?ee():setTimeout(ee,10)})};let $t=null;function cn(M){$t&&$t(M)}function bo(){On.stop()}function Eo(){On.start()}const On=new bl;On.setAnimationLoop(cn),typeof self<"u"&&On.setContext(self),this.setAnimationLoop=function(M){$t=M,W.setAnimationLoop(M),M===null?On.stop():On.start()},W.addEventListener("sessionstart",bo),W.addEventListener("sessionend",Eo),this.render=function(M,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(U),U=W.getCamera()),M.isScene===!0&&M.onBeforeRender(v,M,U,R),f=Xe.get(M,b.length),f.init(U),b.push(f),we.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),j.setFromProjectionMatrix(we),ve=this.localClippingEnabled,te=Q.init(this.clippingPlanes,ve),g=de.get(M,E.length),g.init(),E.push(g),W.enabled===!0&&W.isPresenting===!0){const ee=v.xr.getDepthSensingMesh();ee!==null&&gr(ee,U,-1/0,v.sortObjects)}gr(M,U,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ne,he),We=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,We&&Ce.addToRenderList(g,M),this.info.render.frame++,te===!0&&Q.beginShadows();const H=f.state.shadowsArray;ue.render(H,M,U),te===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const V=g.opaque,z=g.transmissive;if(f.setupLights(),U.isArrayCamera){const ee=U.cameras;if(z.length>0)for(let ce=0,me=ee.length;ce<me;ce++){const ge=ee[ce];Co(V,z,M,ge)}We&&Ce.render(M);for(let ce=0,me=ee.length;ce<me;ce++){const ge=ee[ce];To(g,M,ge,ge.viewport)}}else z.length>0&&Co(V,z,M,U),We&&Ce.render(M),To(g,M,U);R!==null&&(w.updateMultisampleRenderTarget(R),w.updateRenderTargetMipmap(R)),M.isScene===!0&&M.onAfterRender(v,M,U),it.resetDefaultState(),S=-1,y=null,b.pop(),b.length>0?(f=b[b.length-1],te===!0&&Q.setGlobalState(v.clippingPlanes,f.state.camera)):f=null,E.pop(),E.length>0?g=E[E.length-1]:g=null};function gr(M,U,H,V){if(M.visible===!1)return;if(M.layers.test(U.layers)){if(M.isGroup)H=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(U);else if(M.isLight)f.pushLight(M),M.castShadow&&f.pushShadow(M);else if(M.isSprite){if(!M.frustumCulled||j.intersectsSprite(M)){V&&Fe.setFromMatrixPosition(M.matrixWorld).applyMatrix4(we);const ce=q.update(M),me=M.material;me.visible&&g.push(M,ce,me,H,Fe.z,null)}}else if((M.isMesh||M.isLine||M.isPoints)&&(!M.frustumCulled||j.intersectsObject(M))){const ce=q.update(M),me=M.material;if(V&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),Fe.copy(M.boundingSphere.center)):(ce.boundingSphere===null&&ce.computeBoundingSphere(),Fe.copy(ce.boundingSphere.center)),Fe.applyMatrix4(M.matrixWorld).applyMatrix4(we)),Array.isArray(me)){const ge=ce.groups;for(let Re=0,Ue=ge.length;Re<Ue;Re++){const _e=ge[Re],Ye=me[_e.materialIndex];Ye&&Ye.visible&&g.push(M,ce,Ye,H,Fe.z,_e)}}else me.visible&&g.push(M,ce,me,H,Fe.z,null)}}const ee=M.children;for(let ce=0,me=ee.length;ce<me;ce++)gr(ee[ce],U,H,V)}function To(M,U,H,V){const z=M.opaque,ee=M.transmissive,ce=M.transparent;f.setupLightsView(H),te===!0&&Q.setGlobalState(v.clippingPlanes,H),V&&Te.viewport(C.copy(V)),z.length>0&&ds(z,U,H),ee.length>0&&ds(ee,U,H),ce.length>0&&ds(ce,U,H),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function Co(M,U,H,V){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[V.id]===void 0&&(f.state.transmissionRenderTarget[V.id]=new Qn(1,1,{generateMipmaps:!0,type:He.has("EXT_color_buffer_half_float")||He.has("EXT_color_buffer_float")?cs:xn,minFilter:Kn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:$e.workingColorSpace}));const ee=f.state.transmissionRenderTarget[V.id],ce=V.viewport||C;ee.setSize(ce.z,ce.w);const me=v.getRenderTarget();v.setRenderTarget(ee),v.getClearColor(B),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),We&&Ce.render(H);const ge=v.toneMapping;v.toneMapping=Dn;const Re=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),f.setupLightsView(V),te===!0&&Q.setGlobalState(v.clippingPlanes,V),ds(M,H,V),w.updateMultisampleRenderTarget(ee),w.updateRenderTargetMipmap(ee),He.has("WEBGL_multisampled_render_to_texture")===!1){let Ue=!1;for(let _e=0,Ye=U.length;_e<Ye;_e++){const st=U[_e],at=st.object,It=st.geometry,je=st.material,xe=st.group;if(je.side===nn&&at.layers.test(V.layers)){const ln=je.side;je.side=zt,je.needsUpdate=!0,wo(at,H,V,It,je,xe),je.side=ln,je.needsUpdate=!0,Ue=!0}}Ue===!0&&(w.updateMultisampleRenderTarget(ee),w.updateRenderTargetMipmap(ee))}v.setRenderTarget(me),v.setClearColor(B,$),Re!==void 0&&(V.viewport=Re),v.toneMapping=ge}function ds(M,U,H){const V=U.isScene===!0?U.overrideMaterial:null;for(let z=0,ee=M.length;z<ee;z++){const ce=M[z],me=ce.object,ge=ce.geometry,Re=V===null?ce.material:V,Ue=ce.group;me.layers.test(H.layers)&&wo(me,U,H,ge,Re,Ue)}}function wo(M,U,H,V,z,ee){M.onBeforeRender(v,U,H,V,z,ee),M.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),z.onBeforeRender(v,U,H,V,M,ee),z.transparent===!0&&z.side===nn&&z.forceSinglePass===!1?(z.side=zt,z.needsUpdate=!0,v.renderBufferDirect(H,U,V,z,M,ee),z.side=Nn,z.needsUpdate=!0,v.renderBufferDirect(H,U,V,z,M,ee),z.side=nn):v.renderBufferDirect(H,U,V,z,M,ee),M.onAfterRender(v,U,H,V,z,ee)}function us(M,U,H){U.isScene!==!0&&(U=lt);const V=be.get(M),z=f.state.lights,ee=f.state.shadowsArray,ce=z.state.version,me=ye.getParameters(M,z.state,ee,U,H),ge=ye.getProgramCacheKey(me);let Re=V.programs;V.environment=M.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(M.isMeshStandardMaterial?F:x).get(M.envMap||V.environment),V.envMapRotation=V.environment!==null&&M.envMap===null?U.environmentRotation:M.envMapRotation,Re===void 0&&(M.addEventListener("dispose",Le),Re=new Map,V.programs=Re);let Ue=Re.get(ge);if(Ue!==void 0){if(V.currentProgram===Ue&&V.lightsStateVersion===ce)return Ro(M,me),Ue}else me.uniforms=ye.getUniforms(M),M.onBeforeCompile(me,v),Ue=ye.acquireProgram(me,ge),Re.set(ge,Ue),V.uniforms=me.uniforms;const _e=V.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(_e.clippingPlanes=Q.uniform),Ro(M,me),V.needsLights=wh(M),V.lightsStateVersion=ce,V.needsLights&&(_e.ambientLightColor.value=z.state.ambient,_e.lightProbe.value=z.state.probe,_e.directionalLights.value=z.state.directional,_e.directionalLightShadows.value=z.state.directionalShadow,_e.spotLights.value=z.state.spot,_e.spotLightShadows.value=z.state.spotShadow,_e.rectAreaLights.value=z.state.rectArea,_e.ltc_1.value=z.state.rectAreaLTC1,_e.ltc_2.value=z.state.rectAreaLTC2,_e.pointLights.value=z.state.point,_e.pointLightShadows.value=z.state.pointShadow,_e.hemisphereLights.value=z.state.hemi,_e.directionalShadowMap.value=z.state.directionalShadowMap,_e.directionalShadowMatrix.value=z.state.directionalShadowMatrix,_e.spotShadowMap.value=z.state.spotShadowMap,_e.spotLightMatrix.value=z.state.spotLightMatrix,_e.spotLightMap.value=z.state.spotLightMap,_e.pointShadowMap.value=z.state.pointShadowMap,_e.pointShadowMatrix.value=z.state.pointShadowMatrix),V.currentProgram=Ue,V.uniformsList=null,Ue}function Ao(M){if(M.uniformsList===null){const U=M.currentProgram.getUniforms();M.uniformsList=Ys.seqWithValue(U.seq,M.uniforms)}return M.uniformsList}function Ro(M,U){const H=be.get(M);H.outputColorSpace=U.outputColorSpace,H.batching=U.batching,H.batchingColor=U.batchingColor,H.instancing=U.instancing,H.instancingColor=U.instancingColor,H.instancingMorph=U.instancingMorph,H.skinning=U.skinning,H.morphTargets=U.morphTargets,H.morphNormals=U.morphNormals,H.morphColors=U.morphColors,H.morphTargetsCount=U.morphTargetsCount,H.numClippingPlanes=U.numClippingPlanes,H.numIntersection=U.numClipIntersection,H.vertexAlphas=U.vertexAlphas,H.vertexTangents=U.vertexTangents,H.toneMapping=U.toneMapping}function Th(M,U,H,V,z){U.isScene!==!0&&(U=lt),w.resetTextureUnits();const ee=U.fog,ce=V.isMeshStandardMaterial?U.environment:null,me=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Ni,ge=(V.isMeshStandardMaterial?F:x).get(V.envMap||ce),Re=V.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Ue=!!H.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),_e=!!H.morphAttributes.position,Ye=!!H.morphAttributes.normal,st=!!H.morphAttributes.color;let at=Dn;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(at=v.toneMapping);const It=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,je=It!==void 0?It.length:0,xe=be.get(V),ln=f.state.lights;if(te===!0&&(ve===!0||M!==y)){const Vt=M===y&&V.id===S;Q.setState(V,M,Vt)}let Ze=!1;V.version===xe.__version?(xe.needsLights&&xe.lightsStateVersion!==ln.state.version||xe.outputColorSpace!==me||z.isBatchedMesh&&xe.batching===!1||!z.isBatchedMesh&&xe.batching===!0||z.isBatchedMesh&&xe.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&xe.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&xe.instancing===!1||!z.isInstancedMesh&&xe.instancing===!0||z.isSkinnedMesh&&xe.skinning===!1||!z.isSkinnedMesh&&xe.skinning===!0||z.isInstancedMesh&&xe.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&xe.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&xe.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&xe.instancingMorph===!1&&z.morphTexture!==null||xe.envMap!==ge||V.fog===!0&&xe.fog!==ee||xe.numClippingPlanes!==void 0&&(xe.numClippingPlanes!==Q.numPlanes||xe.numIntersection!==Q.numIntersection)||xe.vertexAlphas!==Re||xe.vertexTangents!==Ue||xe.morphTargets!==_e||xe.morphNormals!==Ye||xe.morphColors!==st||xe.toneMapping!==at||xe.morphTargetsCount!==je)&&(Ze=!0):(Ze=!0,xe.__version=V.version);let Yt=xe.currentProgram;Ze===!0&&(Yt=us(V,U,z));let si=!1,kt=!1,Bi=!1;const ot=Yt.getUniforms(),en=xe.uniforms;if(Te.useProgram(Yt.program)&&(si=!0,kt=!0,Bi=!0),V.id!==S&&(S=V.id,kt=!0),si||y!==M){Te.buffers.depth.getReversed()?(re.copy(M.projectionMatrix),Md(re),bd(re),ot.setValue(k,"projectionMatrix",re)):ot.setValue(k,"projectionMatrix",M.projectionMatrix),ot.setValue(k,"viewMatrix",M.matrixWorldInverse);const Sn=ot.map.cameraPosition;Sn!==void 0&&Sn.setValue(k,De.setFromMatrixPosition(M.matrixWorld)),Ve.logarithmicDepthBuffer&&ot.setValue(k,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ot.setValue(k,"isOrthographic",M.isOrthographicCamera===!0),y!==M&&(y=M,kt=!0,Bi=!0)}if(z.isSkinnedMesh){ot.setOptional(k,z,"bindMatrix"),ot.setOptional(k,z,"bindMatrixInverse");const Vt=z.skeleton;Vt&&(Vt.boneTexture===null&&Vt.computeBoneTexture(),ot.setValue(k,"boneTexture",Vt.boneTexture,w))}z.isBatchedMesh&&(ot.setOptional(k,z,"batchingTexture"),ot.setValue(k,"batchingTexture",z._matricesTexture,w),ot.setOptional(k,z,"batchingIdTexture"),ot.setValue(k,"batchingIdTexture",z._indirectTexture,w),ot.setOptional(k,z,"batchingColorTexture"),z._colorsTexture!==null&&ot.setValue(k,"batchingColorTexture",z._colorsTexture,w));const Hi=H.morphAttributes;if((Hi.position!==void 0||Hi.normal!==void 0||Hi.color!==void 0)&&Ae.update(z,H,Yt),(kt||xe.receiveShadow!==z.receiveShadow)&&(xe.receiveShadow=z.receiveShadow,ot.setValue(k,"receiveShadow",z.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(en.envMap.value=ge,en.flipEnvMap.value=ge.isCubeTexture&&ge.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(en.envMapIntensity.value=U.environmentIntensity),kt&&(ot.setValue(k,"toneMappingExposure",v.toneMappingExposure),xe.needsLights&&Ch(en,Bi),ee&&V.fog===!0&&ae.refreshFogUniforms(en,ee),ae.refreshMaterialUniforms(en,V,G,Y,f.state.transmissionRenderTarget[M.id]),Ys.upload(k,Ao(xe),en,w)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ys.upload(k,Ao(xe),en,w),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ot.setValue(k,"center",z.center),ot.setValue(k,"modelViewMatrix",z.modelViewMatrix),ot.setValue(k,"normalMatrix",z.normalMatrix),ot.setValue(k,"modelMatrix",z.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){const Vt=V.uniformsGroups;for(let Sn=0,Mn=Vt.length;Sn<Mn;Sn++){const Po=Vt[Sn];D.update(Po,Yt),D.bind(Po,Yt)}}return Yt}function Ch(M,U){M.ambientLightColor.needsUpdate=U,M.lightProbe.needsUpdate=U,M.directionalLights.needsUpdate=U,M.directionalLightShadows.needsUpdate=U,M.pointLights.needsUpdate=U,M.pointLightShadows.needsUpdate=U,M.spotLights.needsUpdate=U,M.spotLightShadows.needsUpdate=U,M.rectAreaLights.needsUpdate=U,M.hemisphereLights.needsUpdate=U}function wh(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(M,U,H){be.get(M.texture).__webglTexture=U,be.get(M.depthTexture).__webglTexture=H;const V=be.get(M);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=H===void 0,V.__autoAllocateDepthBuffer||He.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(M,U){const H=be.get(M);H.__webglFramebuffer=U,H.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(M,U=0,H=0){R=M,T=U,A=H;let V=!0,z=null,ee=!1,ce=!1;if(M){const ge=be.get(M);if(ge.__useDefaultFramebuffer!==void 0)Te.bindFramebuffer(k.FRAMEBUFFER,null),V=!1;else if(ge.__webglFramebuffer===void 0)w.setupRenderTarget(M);else if(ge.__hasExternalTextures)w.rebindTextures(M,be.get(M.texture).__webglTexture,be.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){const _e=M.depthTexture;if(ge.__boundDepthTexture!==_e){if(_e!==null&&be.has(_e)&&(M.width!==_e.image.width||M.height!==_e.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(M)}}const Re=M.texture;(Re.isData3DTexture||Re.isDataArrayTexture||Re.isCompressedArrayTexture)&&(ce=!0);const Ue=be.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(Ue[U])?z=Ue[U][H]:z=Ue[U],ee=!0):M.samples>0&&w.useMultisampledRTT(M)===!1?z=be.get(M).__webglMultisampledFramebuffer:Array.isArray(Ue)?z=Ue[H]:z=Ue,C.copy(M.viewport),O.copy(M.scissor),N=M.scissorTest}else C.copy(Se).multiplyScalar(G).floor(),O.copy(Oe).multiplyScalar(G).floor(),N=tt;if(Te.bindFramebuffer(k.FRAMEBUFFER,z)&&V&&Te.drawBuffers(M,z),Te.viewport(C),Te.scissor(O),Te.setScissorTest(N),ee){const ge=be.get(M.texture);k.framebufferTexture2D(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,k.TEXTURE_CUBE_MAP_POSITIVE_X+U,ge.__webglTexture,H)}else if(ce){const ge=be.get(M.texture),Re=U||0;k.framebufferTextureLayer(k.FRAMEBUFFER,k.COLOR_ATTACHMENT0,ge.__webglTexture,H||0,Re)}S=-1},this.readRenderTargetPixels=function(M,U,H,V,z,ee,ce){if(!(M&&M.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ce!==void 0&&(me=me[ce]),me){Te.bindFramebuffer(k.FRAMEBUFFER,me);try{const ge=M.texture,Re=ge.format,Ue=ge.type;if(!Ve.textureFormatReadable(Re)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=M.width-V&&H>=0&&H<=M.height-z&&k.readPixels(U,H,V,z,Ne.convert(Re),Ne.convert(Ue),ee)}finally{const ge=R!==null?be.get(R).__webglFramebuffer:null;Te.bindFramebuffer(k.FRAMEBUFFER,ge)}}},this.readRenderTargetPixelsAsync=async function(M,U,H,V,z,ee,ce){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=be.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&ce!==void 0&&(me=me[ce]),me){const ge=M.texture,Re=ge.format,Ue=ge.type;if(!Ve.textureFormatReadable(Re))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=M.width-V&&H>=0&&H<=M.height-z){Te.bindFramebuffer(k.FRAMEBUFFER,me);const _e=k.createBuffer();k.bindBuffer(k.PIXEL_PACK_BUFFER,_e),k.bufferData(k.PIXEL_PACK_BUFFER,ee.byteLength,k.STREAM_READ),k.readPixels(U,H,V,z,Ne.convert(Re),Ne.convert(Ue),0);const Ye=R!==null?be.get(R).__webglFramebuffer:null;Te.bindFramebuffer(k.FRAMEBUFFER,Ye);const st=k.fenceSync(k.SYNC_GPU_COMMANDS_COMPLETE,0);return k.flush(),await Sd(k,st,4),k.bindBuffer(k.PIXEL_PACK_BUFFER,_e),k.getBufferSubData(k.PIXEL_PACK_BUFFER,0,ee),k.deleteBuffer(_e),k.deleteSync(st),ee}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(M,U=null,H=0){M.isTexture!==!0&&(Qi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,M=arguments[1]);const V=Math.pow(2,-H),z=Math.floor(M.image.width*V),ee=Math.floor(M.image.height*V),ce=U!==null?U.x:0,me=U!==null?U.y:0;w.setTexture2D(M,0),k.copyTexSubImage2D(k.TEXTURE_2D,H,0,0,ce,me,z,ee),Te.unbindTexture()},this.copyTextureToTexture=function(M,U,H=null,V=null,z=0){M.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,M=arguments[1],U=arguments[2],z=arguments[3]||0,H=null);let ee,ce,me,ge,Re,Ue,_e,Ye,st;const at=M.isCompressedTexture?M.mipmaps[z]:M.image;H!==null?(ee=H.max.x-H.min.x,ce=H.max.y-H.min.y,me=H.isBox3?H.max.z-H.min.z:1,ge=H.min.x,Re=H.min.y,Ue=H.isBox3?H.min.z:0):(ee=at.width,ce=at.height,me=at.depth||1,ge=0,Re=0,Ue=0),V!==null?(_e=V.x,Ye=V.y,st=V.z):(_e=0,Ye=0,st=0);const It=Ne.convert(U.format),je=Ne.convert(U.type);let xe;U.isData3DTexture?(w.setTexture3D(U,0),xe=k.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),xe=k.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),xe=k.TEXTURE_2D),k.pixelStorei(k.UNPACK_FLIP_Y_WEBGL,U.flipY),k.pixelStorei(k.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),k.pixelStorei(k.UNPACK_ALIGNMENT,U.unpackAlignment);const ln=k.getParameter(k.UNPACK_ROW_LENGTH),Ze=k.getParameter(k.UNPACK_IMAGE_HEIGHT),Yt=k.getParameter(k.UNPACK_SKIP_PIXELS),si=k.getParameter(k.UNPACK_SKIP_ROWS),kt=k.getParameter(k.UNPACK_SKIP_IMAGES);k.pixelStorei(k.UNPACK_ROW_LENGTH,at.width),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,at.height),k.pixelStorei(k.UNPACK_SKIP_PIXELS,ge),k.pixelStorei(k.UNPACK_SKIP_ROWS,Re),k.pixelStorei(k.UNPACK_SKIP_IMAGES,Ue);const Bi=M.isDataArrayTexture||M.isData3DTexture,ot=U.isDataArrayTexture||U.isData3DTexture;if(M.isRenderTargetTexture||M.isDepthTexture){const en=be.get(M),Hi=be.get(U),Vt=be.get(en.__renderTarget),Sn=be.get(Hi.__renderTarget);Te.bindFramebuffer(k.READ_FRAMEBUFFER,Vt.__webglFramebuffer),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer);for(let Mn=0;Mn<me;Mn++)Bi&&k.framebufferTextureLayer(k.READ_FRAMEBUFFER,k.COLOR_ATTACHMENT0,be.get(M).__webglTexture,z,Ue+Mn),M.isDepthTexture?(ot&&k.framebufferTextureLayer(k.DRAW_FRAMEBUFFER,k.COLOR_ATTACHMENT0,be.get(U).__webglTexture,z,st+Mn),k.blitFramebuffer(ge,Re,ee,ce,_e,Ye,ee,ce,k.DEPTH_BUFFER_BIT,k.NEAREST)):ot?k.copyTexSubImage3D(xe,z,_e,Ye,st+Mn,ge,Re,ee,ce):k.copyTexSubImage2D(xe,z,_e,Ye,st+Mn,ge,Re,ee,ce);Te.bindFramebuffer(k.READ_FRAMEBUFFER,null),Te.bindFramebuffer(k.DRAW_FRAMEBUFFER,null)}else ot?M.isDataTexture||M.isData3DTexture?k.texSubImage3D(xe,z,_e,Ye,st,ee,ce,me,It,je,at.data):U.isCompressedArrayTexture?k.compressedTexSubImage3D(xe,z,_e,Ye,st,ee,ce,me,It,at.data):k.texSubImage3D(xe,z,_e,Ye,st,ee,ce,me,It,je,at):M.isDataTexture?k.texSubImage2D(k.TEXTURE_2D,z,_e,Ye,ee,ce,It,je,at.data):M.isCompressedTexture?k.compressedTexSubImage2D(k.TEXTURE_2D,z,_e,Ye,at.width,at.height,It,at.data):k.texSubImage2D(k.TEXTURE_2D,z,_e,Ye,ee,ce,It,je,at);k.pixelStorei(k.UNPACK_ROW_LENGTH,ln),k.pixelStorei(k.UNPACK_IMAGE_HEIGHT,Ze),k.pixelStorei(k.UNPACK_SKIP_PIXELS,Yt),k.pixelStorei(k.UNPACK_SKIP_ROWS,si),k.pixelStorei(k.UNPACK_SKIP_IMAGES,kt),z===0&&U.generateMipmaps&&k.generateMipmap(xe),Te.unbindTexture()},this.copyTextureToTexture3D=function(M,U,H=null,V=null,z=0){return M.isTexture!==!0&&(Qi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),H=arguments[0]||null,V=arguments[1]||null,M=arguments[2],U=arguments[3],z=arguments[4]||0),Qi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(M,U,H,V,z)},this.initRenderTarget=function(M){be.get(M).__webglFramebuffer===void 0&&w.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?w.setTextureCube(M,0):M.isData3DTexture?w.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?w.setTexture2DArray(M,0):w.setTexture2D(M,0),Te.unbindTexture()},this.resetState=function(){T=0,A=0,R=null,Te.reset(),it.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=$e._getDrawingBufferColorSpace(e),t.unpackColorSpace=$e._getUnpackColorSpace()}}class fo{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new Be(e),this.near=t,this.far=n}clone(){return new fo(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class U0 extends _t{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class z0{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ha,this.updateRanges=[],this.version=0,this.uuid=Ln()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=t.array[n+s];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ln()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const wt=new L;class nr{constructor(e,t,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyMatrix4(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.applyNormalMatrix(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)wt.fromBufferAttribute(this,t),wt.transformDirection(e),this.setXYZ(t,wt.x,wt.y,wt.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=sn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Qe(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Qe(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=sn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=sn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=sn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=sn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Qe(t,this.array),n=Qe(n,this.array),s=Qe(s,this.array),r=Qe(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return new Qt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new nr(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class Pl extends ei{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new Be(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let yi;const Yi=new L,xi=new L,Si=new L,Mi=new Ie,qi=new Ie,Il=new ct,Us=new L,ji=new L,zs=new L,Ac=new Ie,Yr=new Ie,Rc=new Ie;class N0 extends _t{constructor(e=new Pl){if(super(),this.isSprite=!0,this.type="Sprite",yi===void 0){yi=new Nt;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new z0(t,5);yi.setIndex([0,1,2,0,2,3]),yi.setAttribute("position",new nr(n,3,0,!1)),yi.setAttribute("uv",new nr(n,2,3,!1))}this.geometry=yi,this.material=e,this.center=new Ie(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),xi.setFromMatrixScale(this.matrixWorld),Il.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Si.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&xi.multiplyScalar(-Si.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;Ns(Us.set(-.5,-.5,0),Si,o,xi,s,r),Ns(ji.set(.5,-.5,0),Si,o,xi,s,r),Ns(zs.set(.5,.5,0),Si,o,xi,s,r),Ac.set(0,0),Yr.set(1,0),Rc.set(1,1);let a=e.ray.intersectTriangle(Us,ji,zs,!1,Yi);if(a===null&&(Ns(ji.set(-.5,.5,0),Si,o,xi,s,r),Yr.set(0,1),a=e.ray.intersectTriangle(Us,zs,ji,!1,Yi),a===null))return;const c=e.ray.origin.distanceTo(Yi);c<e.near||c>e.far||t.push({distance:c,point:Yi.clone(),uv:Wt.getInterpolation(Yi,Us,ji,zs,Ac,Yr,Rc,new Ie),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ns(i,e,t,n,s,r){Mi.subVectors(i,t).addScalar(.5).multiply(n),s!==void 0?(qi.x=r*Mi.x-s*Mi.y,qi.y=s*Mi.x+r*Mi.y):qi.copy(Mi),i.copy(e),i.x+=qi.x,i.y+=qi.y,i.applyMatrix4(Il)}class Dl extends ei{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new Be(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ir=new L,sr=new L,Pc=new ct,Zi=new ml,ks=new dr,qr=new L,Ic=new L;class k0 extends _t{constructor(e=new Nt,t=new Dl){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,n=[0];for(let s=1,r=t.count;s<r;s++)ir.fromBufferAttribute(t,s-1),sr.fromBufferAttribute(t,s),n[s]=n[s-1],n[s]+=ir.distanceTo(sr);e.setAttribute("lineDistance",new gt(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const n=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(s),ks.radius+=r,e.ray.intersectsSphere(ks)===!1)return;Pc.copy(s).invert(),Zi.copy(e.ray).applyMatrix4(Pc);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,h=this.isLineSegments?2:1,d=n.index,u=n.attributes.position;if(d!==null){const p=Math.max(0,o.start),m=Math.min(d.count,o.start+o.count);for(let _=p,g=m-1;_<g;_+=h){const f=d.getX(_),E=d.getX(_+1),b=Os(this,e,Zi,c,f,E);b&&t.push(b)}if(this.isLineLoop){const _=d.getX(m-1),g=d.getX(p),f=Os(this,e,Zi,c,_,g);f&&t.push(f)}}else{const p=Math.max(0,o.start),m=Math.min(u.count,o.start+o.count);for(let _=p,g=m-1;_<g;_+=h){const f=Os(this,e,Zi,c,_,_+1);f&&t.push(f)}if(this.isLineLoop){const _=Os(this,e,Zi,c,m-1,p);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){const s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Os(i,e,t,n,s,r){const o=i.geometry.attributes.position;if(ir.fromBufferAttribute(o,s),sr.fromBufferAttribute(o,r),t.distanceSqToSegment(ir,sr,qr,Ic)>n)return;qr.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(qr);if(!(c<e.near||c>e.far))return{distance:c,point:Ic.clone().applyMatrix4(i.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:i}}class Ll extends Rt{constructor(e,t,n,s,r,o,a,c,h){super(e,t,n,s,r,o,a,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Un extends Nt{constructor(e=1,t=1,n=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const h=this;s=Math.floor(s),r=Math.floor(r);const d=[],l=[],u=[],p=[];let m=0;const _=[],g=n/2;let f=0;E(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(d),this.setAttribute("position",new gt(l,3)),this.setAttribute("normal",new gt(u,3)),this.setAttribute("uv",new gt(p,2));function E(){const v=new L,P=new L;let T=0;const A=(t-e)/n;for(let R=0;R<=r;R++){const S=[],y=R/r,C=y*(t-e)+e;for(let O=0;O<=s;O++){const N=O/s,B=N*c+a,$=Math.sin(B),X=Math.cos(B);P.x=C*$,P.y=-y*n+g,P.z=C*X,l.push(P.x,P.y,P.z),v.set($,A,X).normalize(),u.push(v.x,v.y,v.z),p.push(N,1-y),S.push(m++)}_.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){const y=_[S][R],C=_[S+1][R],O=_[S+1][R+1],N=_[S][R+1];(e>0||S!==0)&&(d.push(y,C,N),T+=3),(t>0||S!==r-1)&&(d.push(C,O,N),T+=3)}h.addGroup(f,T,0),f+=T}function b(v){const P=m,T=new Ie,A=new L;let R=0;const S=v===!0?e:t,y=v===!0?1:-1;for(let O=1;O<=s;O++)l.push(0,g*y,0),u.push(0,y,0),p.push(.5,.5),m++;const C=m;for(let O=0;O<=s;O++){const B=O/s*c+a,$=Math.cos(B),X=Math.sin(B);A.x=S*X,A.y=g*y,A.z=S*$,l.push(A.x,A.y,A.z),u.push(0,y,0),T.x=$*.5+.5,T.y=X*.5*y+.5,p.push(T.x,T.y),m++}for(let O=0;O<s;O++){const N=P+O,B=C+O;v===!0?d.push(B,B+1,N):d.push(B+1,B,N),R+=3}h.addGroup(f,R,v===!0?1:2),f+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Un(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class po extends Un{constructor(e=1,t=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,e,t,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(e){return new po(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class mo extends Nt{constructor(e=[],t=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:s};const r=[],o=[];a(s),h(n),d(),this.setAttribute("position",new gt(r,3)),this.setAttribute("normal",new gt(r.slice(),3)),this.setAttribute("uv",new gt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(E){const b=new L,v=new L,P=new L;for(let T=0;T<t.length;T+=3)p(t[T+0],b),p(t[T+1],v),p(t[T+2],P),c(b,v,P,E)}function c(E,b,v,P){const T=P+1,A=[];for(let R=0;R<=T;R++){A[R]=[];const S=E.clone().lerp(v,R/T),y=b.clone().lerp(v,R/T),C=T-R;for(let O=0;O<=C;O++)O===0&&R===T?A[R][O]=S:A[R][O]=S.clone().lerp(y,O/C)}for(let R=0;R<T;R++)for(let S=0;S<2*(T-R)-1;S++){const y=Math.floor(S/2);S%2===0?(u(A[R][y+1]),u(A[R+1][y]),u(A[R][y])):(u(A[R][y+1]),u(A[R+1][y+1]),u(A[R+1][y]))}}function h(E){const b=new L;for(let v=0;v<r.length;v+=3)b.x=r[v+0],b.y=r[v+1],b.z=r[v+2],b.normalize().multiplyScalar(E),r[v+0]=b.x,r[v+1]=b.y,r[v+2]=b.z}function d(){const E=new L;for(let b=0;b<r.length;b+=3){E.x=r[b+0],E.y=r[b+1],E.z=r[b+2];const v=g(E)/2/Math.PI+.5,P=f(E)/Math.PI+.5;o.push(v,1-P)}m(),l()}function l(){for(let E=0;E<o.length;E+=6){const b=o[E+0],v=o[E+2],P=o[E+4],T=Math.max(b,v,P),A=Math.min(b,v,P);T>.9&&A<.1&&(b<.2&&(o[E+0]+=1),v<.2&&(o[E+2]+=1),P<.2&&(o[E+4]+=1))}}function u(E){r.push(E.x,E.y,E.z)}function p(E,b){const v=E*3;b.x=e[v+0],b.y=e[v+1],b.z=e[v+2]}function m(){const E=new L,b=new L,v=new L,P=new L,T=new Ie,A=new Ie,R=new Ie;for(let S=0,y=0;S<r.length;S+=9,y+=6){E.set(r[S+0],r[S+1],r[S+2]),b.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),T.set(o[y+0],o[y+1]),A.set(o[y+2],o[y+3]),R.set(o[y+4],o[y+5]),P.copy(E).add(b).add(v).divideScalar(3);const C=g(P);_(T,y+0,E,C),_(A,y+2,b,C),_(R,y+4,v,C)}}function _(E,b,v,P){P<0&&E.x===1&&(o[b]=E.x-1),v.x===0&&v.z===0&&(o[b]=P/2/Math.PI+.5)}function g(E){return Math.atan2(E.z,-E.x)}function f(E){return Math.atan2(-E.y,Math.sqrt(E.x*E.x+E.z*E.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new mo(e.vertices,e.indices,e.radius,e.details)}}class pr extends mo{constructor(e=1,t=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new pr(e.radius,e.detail)}}class go extends Nt{constructor(e=.5,t=1,n=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const a=[],c=[],h=[],d=[];let l=e;const u=(t-e)/s,p=new L,m=new Ie;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const f=r+g/n*o;p.x=l*Math.cos(f),p.y=l*Math.sin(f),c.push(p.x,p.y,p.z),h.push(0,0,1),m.x=(p.x/t+1)/2,m.y=(p.y/t+1)/2,d.push(m.x,m.y)}l+=u}for(let _=0;_<s;_++){const g=_*(n+1);for(let f=0;f<n;f++){const E=f+g,b=E,v=E+n+1,P=E+n+2,T=E+1;a.push(b,v,T),a.push(v,P,T)}}this.setIndex(a),this.setAttribute("position",new gt(c,3)),this.setAttribute("normal",new gt(h,3)),this.setAttribute("uv",new gt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new go(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class as extends Nt{constructor(e=1,t=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));const c=Math.min(o+a,Math.PI);let h=0;const d=[],l=new L,u=new L,p=[],m=[],_=[],g=[];for(let f=0;f<=n;f++){const E=[],b=f/n;let v=0;f===0&&o===0?v=.5/t:f===n&&c===Math.PI&&(v=-.5/t);for(let P=0;P<=t;P++){const T=P/t;l.x=-e*Math.cos(s+T*r)*Math.sin(o+b*a),l.y=e*Math.cos(o+b*a),l.z=e*Math.sin(s+T*r)*Math.sin(o+b*a),m.push(l.x,l.y,l.z),u.copy(l).normalize(),_.push(u.x,u.y,u.z),g.push(T+v,1-b),E.push(h++)}d.push(E)}for(let f=0;f<n;f++)for(let E=0;E<t;E++){const b=d[f][E+1],v=d[f][E],P=d[f+1][E],T=d[f+1][E+1];(f!==0||o>0)&&p.push(b,v,T),(f!==n-1||c<Math.PI)&&p.push(v,P,T)}this.setIndex(p),this.setAttribute("position",new gt(m,3)),this.setAttribute("normal",new gt(_,3)),this.setAttribute("uv",new gt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new as(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Ee extends ei{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Be(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Be(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hl,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class _o extends _t{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Be(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class O0 extends _o{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Be(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const jr=new ct,Dc=new L,Lc=new L;class Ul{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ho,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,n=this.matrix;Dc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Dc),Lc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Lc),t.updateMatrixWorld(),jr.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jr)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Uc=new ct,Ki=new L,Zr=new L;class F0 extends Ul{constructor(){super(new Bt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ie(4,2),this._viewportCount=6,this._viewports=[new et(2,1,1,1),new et(0,1,1,1),new et(3,1,1,1),new et(1,1,1,1),new et(3,0,1,1),new et(1,0,1,1)],this._cubeDirections=[new L(1,0,0),new L(-1,0,0),new L(0,0,1),new L(0,0,-1),new L(0,1,0),new L(0,-1,0)],this._cubeUps=[new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,1,0),new L(0,0,1),new L(0,0,-1)]}updateMatrices(e,t=0){const n=this.camera,s=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Ki.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ki),Zr.copy(n.position),Zr.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zr),n.updateMatrixWorld(),s.makeTranslation(-Ki.x,-Ki.y,-Ki.z),Uc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Uc)}}class B0 extends _o{constructor(e,t,n=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new F0}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class H0 extends Ul{constructor(){super(new El(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class zc extends _o{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_t.DEFAULT_UP),this.updateMatrix(),this.target=new _t,this.shadow=new H0}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:io}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=io);const qe={START_CASH:5e3,MAX_CASH:3e4,KILL_REWARD:1500,HEADSHOT_BONUS:400,ASSIST_REWARD:500,ASSIST_MIN_DAMAGE:35,STREAK_MIN:3,STREAK_BONUS:300,DEATH_DROP_BASE:600,DEATH_DROP_PCT:.15,DEATH_DROP_MAX:2500,DEATH_VICTIM_LOSS_PCT:.1,STASH_INTERVAL_SEC:35,STASH_MIN:800,STASH_MAX:1500,CASH_PICKUP_RADIUS:2.1,ROUND_WIN_REWARD:2200,ROUND_LOSS_BASE:1400,ROUND_LOSS_STEP:400,ROUND_LOSS_MAX:2600,BUY_PHASE_SEC:10,ROUND_DURATION_SEC:150,ROUND_END_SEC:4.5,DM_RESPAWN_SEC:3.5,DM_SPAWN_PROTECT_SEC:3,MEDKIT_USE_SEC:2.5,MEDKIT_HEAL_HP:45};function St(i){return Math.max(0,Math.min(qe.MAX_CASH,Math.round(i)))}function Nc(i){const e=Math.max(0,i-1)*qe.ROUND_LOSS_STEP;return Math.min(qe.ROUND_LOSS_MAX,qe.ROUND_LOSS_BASE+e)}function V0(i){const e=qe.DEATH_DROP_BASE+Math.floor(i*qe.DEATH_DROP_PCT),t=Math.min(qe.DEATH_DROP_MAX,Math.max(qe.DEATH_DROP_BASE,e)),n=Math.floor(i*qe.DEATH_VICTIM_LOSS_PCT);return{dropAmount:t,victimLoss:n}}const Me={rusty_knife:{id:"rusty_knife",name:"備用折疊刀",shortName:"折疊刀",slot:3,kind:"melee",price:0,damage:35,backstabDamage:70,headshotMult:1.2,fireRate:2,automatic:!1,pellets:1,magSize:1,reserveAmmo:0,reloadTime:0,spreadHip:0,spreadMove:0,recoilPitch:0,recoilYaw:0,range:2.2,falloffStart:2.2,moveSpeedMult:1.15,armorPen:.7,killBonus:1500,description:"破產保底免費武器，移速快。",color:8028296},combat_knife:{id:"combat_knife",name:"戰術小刀",shortName:"戰術小刀",slot:3,kind:"melee",price:1e3,damage:50,backstabDamage:100,headshotMult:1.25,fireRate:2.3,automatic:!1,pellets:1,magSize:1,reserveAmmo:0,reloadTime:0,spreadHip:0,spreadMove:0,recoilPitch:0,recoilYaw:0,range:2.5,falloffStart:2.5,moveSpeedMult:1.18,armorPen:.85,killBonus:1500,description:"移速 +18%，背刺 100 傷秒殺，近戰擊殺額外 +$1,500。",color:13358561},machete:{id:"machete",name:"軍用開山刀",shortName:"開山刀",slot:3,kind:"melee",price:2200,damage:65,backstabDamage:120,headshotMult:1.3,fireRate:1.55,automatic:!1,pellets:1,magSize:1,reserveAmmo:0,reloadTime:0,spreadHip:0,spreadMove:0,recoilPitch:0,recoilYaw:0,range:3.3,falloffStart:3.3,moveSpeedMult:1.1,armorPen:.95,killBonus:1500,description:"攻擊距離加長 35%，重擊可對防爆盾造成 2 倍耐久傷害。",color:9741240},riot_shield:{id:"riot_shield",name:"防爆盾牌",shortName:"防爆盾",slot:3,kind:"shield",price:4500,damage:45,backstabDamage:65,headshotMult:1,fireRate:1.3,automatic:!1,pellets:1,magSize:1,reserveAmmo:0,reloadTime:0,spreadHip:0,spreadMove:0,recoilPitch:0,recoilYaw:0,range:2.4,falloffStart:2.4,moveSpeedMult:.75,armorPen:.6,shieldMaxHp:220,shieldDamageReduction:.85,description:"正面格擋 85% 子彈傷害（耐久 220），左鍵盾擊擊退，無法擋爆炸與背刺。",color:1976635},g19:{id:"g19",name:"G19 輕型手槍",shortName:"G19 手槍",slot:2,kind:"pistol",price:2e3,damage:26,headshotMult:2.2,fireRate:6.2,automatic:!1,pellets:1,magSize:15,reserveAmmo:75,reloadTime:1.5,spreadHip:.012,spreadMove:.016,recoilPitch:.018,recoilYaw:.008,range:65,falloffStart:24,moveSpeedMult:1.02,armorPen:.48,description:"開局最泛用小槍，射速快、移動射擊精準。",color:3359061},m93:{id:"m93",name:"M93 三連發手槍",shortName:"M93 連發",slot:2,kind:"pistol",price:2800,damage:22,headshotMult:2,fireRate:3.1,automatic:!1,burstCount:3,pellets:1,magSize:21,reserveAmmo:84,reloadTime:1.8,spreadHip:.022,spreadMove:.024,recoilPitch:.032,recoilYaw:.016,range:55,falloffStart:18,moveSpeedMult:1,armorPen:.5,description:"每次擊發射出 3 連發，轉角近戰爆發力極強。",color:4674921},deagle:{id:"deagle",name:"沙漠重鷹",shortName:"沙漠重鷹",slot:2,kind:"pistol",price:3800,damage:55,headshotMult:2.3,fireRate:2.3,automatic:!1,pellets:1,magSize:7,reserveAmmo:35,reloadTime:2,spreadHip:.014,spreadMove:.034,recoilPitch:.06,recoilYaw:.018,range:80,falloffStart:32,moveSpeedMult:.98,armorPen:.85,description:"經典 .50 手炮，爆頭一槍必殺，開局可配戰術小刀剛好入手。",color:13948120},m870:{id:"m870",name:"M870 幫浦霰彈槍",shortName:"M870 霰彈",slot:1,kind:"shotgun",price:4800,damage:16,headshotMult:1.75,fireRate:1.15,automatic:!1,pellets:8,magSize:6,reserveAmmo:30,reloadTime:2.3,spreadHip:.072,spreadMove:.02,recoilPitch:.075,recoilYaw:.022,range:34,falloffStart:10,moveSpeedMult:.94,armorPen:.55,killBonus:500,description:"8 顆彈丸近距一發入魂，擊殺額外 +$500。",color:7877903},aa12:{id:"aa12",name:"AA-12 連發霰彈槍",shortName:"AA-12 連噴",slot:1,kind:"shotgun",price:7200,damage:14,headshotMult:1.65,fireRate:3.4,automatic:!0,pellets:7,magSize:12,reserveAmmo:48,reloadTime:2.8,spreadHip:.082,spreadMove:.024,recoilPitch:.048,recoilYaw:.02,range:30,falloffStart:9,moveSpeedMult:.9,armorPen:.52,killBonus:500,description:"全自動連發霰彈，近戰清場神兵，擊殺額外 +$500。",color:2565930},mp5:{id:"mp5",name:"MP5 戰術衝鋒槍",shortName:"MP5 衝鋒",slot:1,kind:"smg",price:5500,damage:22,headshotMult:2.1,fireRate:11.5,automatic:!0,pellets:1,magSize:30,reserveAmmo:120,reloadTime:2,spreadHip:.018,spreadMove:.015,recoilPitch:.014,recoilYaw:.012,range:65,falloffStart:22,moveSpeedMult:.98,armorPen:.55,description:"高機動、低後座力，跑打流與經濟局首選。",color:2042167},m4a1:{id:"m4a1",name:"M4A1 精準步槍",shortName:"M4A1 步槍",slot:1,kind:"rifle",price:8500,damage:30,headshotMult:2.4,fireRate:10.2,automatic:!0,pellets:1,magSize:30,reserveAmmo:120,reloadTime:2.2,spreadHip:.011,spreadMove:.028,recoilPitch:.021,recoilYaw:.013,range:115,falloffStart:42,moveSpeedMult:.92,armorPen:.72,description:"穩定好控、彈道精準，中遠距離綜合表現最佳。",color:3621201},ak47:{id:"ak47",name:"AK-47 重型步槍",shortName:"AK-47 步槍",slot:1,kind:"rifle",price:9e3,damage:36,headshotMult:2.8,fireRate:8.8,automatic:!0,pellets:1,magSize:30,reserveAmmo:120,reloadTime:2.4,spreadHip:.013,spreadMove:.036,recoilPitch:.031,recoilYaw:.018,range:120,falloffStart:45,moveSpeedMult:.9,armorPen:.82,description:"高殺傷力，無論有無頭盔皆可一槍爆頭秒殺。",color:9584654},m249:{id:"m249",name:"M249 輕機槍",shortName:"M249 機槍",slot:1,kind:"lmg",price:11500,damage:29,headshotMult:2.1,fireRate:11.8,automatic:!0,pellets:1,magSize:100,reserveAmmo:200,reloadTime:4.2,spreadHip:.026,spreadMove:.042,recoilPitch:.024,recoilYaw:.022,range:105,falloffStart:38,moveSpeedMult:.82,armorPen:.78,description:"100 發超大彈鏈火力壓制，快速擊碎防爆盾。",color:4153874},scout:{id:"scout",name:"Scout 輕型狙擊槍",shortName:"Scout 輕狙",slot:1,kind:"sniper",price:7800,damage:72,headshotMult:2.2,fireRate:.95,automatic:!1,pellets:1,magSize:10,reserveAmmo:40,reloadTime:2.6,spreadHip:.065,spreadMove:.022,spreadScope:.001,recoilPitch:.055,recoilYaw:.01,range:180,falloffStart:120,moveSpeedMult:.96,armorPen:.86,scopeZooms:[2.5,4.5],description:"高機動狙擊，右鍵雙段開鏡，爆頭必殺。",color:4937059},awm:{id:"awm",name:"AWM 重型狙擊槍",shortName:"AWM 重狙",slot:1,kind:"sniper",price:12500,damage:108,headshotMult:2.5,fireRate:.68,automatic:!1,pellets:1,magSize:5,reserveAmmo:25,reloadTime:3.2,spreadHip:.095,spreadMove:.055,spreadScope:5e-4,recoilPitch:.095,recoilYaw:.014,range:220,falloffStart:150,moveSpeedMult:.84,armorPen:.96,scopeZooms:[2.5,5.5],description:"右鍵雙段開鏡（2.5x / 5.5x），打中軀幹即一擊必殺！",color:1332013},he:{id:"he",name:"破片爆炸手榴彈",shortName:"爆炸手榴彈",slot:4,kind:"grenade",price:1200,damage:92,headshotMult:1,fireRate:1,automatic:!1,pellets:1,magSize:1,reserveAmmo:0,reloadTime:0,spreadHip:0,spreadMove:0,recoilPitch:0,recoilYaw:0,range:7.5,falloffStart:2,moveSpeedMult:1.08,armorPen:.75,description:"1.8 秒引爆，半徑 7.5m 最高 92 傷害，可穿透防爆盾。",color:1467700},flash:{id:"flash",name:"閃光震撼彈",shortName:"閃光彈",slot:4,kind:"grenade",price:800,damage:0,headshotMult:1,fireRate:1,automatic:!1,pellets:1,magSize:1,reserveAmmo:0,reloadTime:0,spreadHip:0,spreadMove:0,recoilPitch:0,recoilYaw:0,range:18,falloffStart:5,moveSpeedMult:1.08,armorPen:0,description:"致盲面向爆點的真人與 AI 電腦 1.5~3.5 秒。",color:14870768},smoke:{id:"smoke",name:"煙霧彈",shortName:"煙霧彈",slot:4,kind:"grenade",price:900,damage:0,headshotMult:1,fireRate:1,automatic:!1,pellets:1,magSize:1,reserveAmmo:0,reloadTime:0,spreadHip:0,spreadMove:0,recoilPitch:0,recoilYaw:0,range:5.5,falloffStart:5.5,moveSpeedMult:1.08,armorPen:0,description:"釋放持續 14 秒濃密 3D 煙霧，阻斷真人與 AI 視線。",color:6583435},molotov:{id:"molotov",name:"燃燒瓶",shortName:"燃燒瓶",slot:4,kind:"grenade",price:1400,damage:24,headshotMult:1,fireRate:1,automatic:!1,pellets:1,magSize:1,reserveAmmo:0,reloadTime:0,spreadHip:0,spreadMove:0,recoilPitch:0,recoilYaw:0,range:4.5,falloffStart:4.5,moveSpeedMult:1.08,armorPen:.9,description:"落地燃燒 6 秒（每秒 24 傷），逼退躲在掩體後的敵人。",color:15357964}},Ei={ammo_pack:{id:"ammo_pack",name:"通用彈藥補給 (全槍適用)",price:500,description:"單一通用彈藥！立即補充目前持有的所有主／副武器備用彈藥（最高可囤至 1.5 倍上限）。"},kevlar:{id:"kevlar",name:"防彈背心 (+50 護甲)",price:1800,description:"提供 50 點護甲，吸收身體槍彈傷害 45%。"},helmet_set:{id:"helmet_set",name:"全套防彈頭盔 (+100 護甲)",price:3200,description:"提供 100 點護甲並額外減免 30% 爆頭傷害。"},medkit:{id:"medkit",name:"隨身急救包 (+45 HP)",price:1500,description:"按 H 耗時 2.5 秒恢復 45 HP（最多攜帶 2 個）。"}},G0=["m870","aa12","mp5","m4a1","ak47","m249","scout","awm"],W0=["g19","m93","deagle"],X0=["combat_knife","machete","riot_shield"],$0=["he","flash","smoke","molotov"],Y0=["ammo_pack","kevlar","helmet_set","medkit"],rr=3,zl=2,Nl=[{id:"std_5000",name:"標準全能開局",cost:5e3,summary:"G19 手槍 + 戰術小刀 + 閃光彈 + 爆炸手榴彈",items:{secondary:"g19",melee:"combat_knife",grenades:["flash","he"]}},{id:"armor_4800",name:"穩健防彈開局",cost:4800,summary:"G19 手槍 + 戰術小刀 + 防彈背心",items:{secondary:"g19",melee:"combat_knife",gear:["kevlar"]}},{id:"deagle_4800",name:"重鷹一槍流",cost:4800,summary:"沙漠重鷹 + 戰術小刀",items:{secondary:"deagle",melee:"combat_knife"}},{id:"shotgun_4800",name:"近戰霰彈開局",cost:4800,summary:"M870 霰彈槍 + 免費折疊刀",items:{primary:"m870"}}];function q0(i,e,t){const n=document.createElement("canvas");n.width=256,n.height=64;const s=n.getContext("2d");s.fillStyle=e==="red"?"rgba(185, 28, 28, 0.78)":"rgba(29, 78, 216, 0.78)",s.roundRect(12,12,232,40,10),s.fill(),s.font="bold 22px sans-serif",s.fillStyle="#ffffff",s.textAlign="center",s.textBaseline="middle";const r=t?`[AI] ${i}`:i;s.fillText(r.slice(0,14),128,33);const o=new Ll(n);o.colorSpace=Lt;const a=new Pl({map:o,transparent:!0,depthTest:!0}),c=new N0(a);return c.scale.set(1.35,.34,1),c}class j0{constructor(e){I(this,"avatars",new Map);I(this,"scene");this.scene=e}clear(){for(const e of this.avatars.values())this.scene.remove(e.group);this.avatars.clear()}sync(e,t,n,s){for(const[r,o]of this.avatars.entries())(!e.has(r)||r===t)&&(this.scene.remove(o.group),this.avatars.delete(r));for(const r of e.values()){if(r.id===t)continue;let o=this.avatars.get(r.id);if((!o||o.team!==r.team)&&(o&&this.scene.remove(o.group),o=this.createAvatar(r),this.avatars.set(r.id,o),this.scene.add(o.group)),o.group.visible=r.alive,!r.alive)continue;o.group.position.set(r.x,r.y,r.z),o.group.rotation.y=r.yaw;const a=r.crouch?-.35:0;o.body.position.y=1.02+a,o.head.position.y=1.56+a,o.gun.position.y=1.12+a,o.shield.position.y=.98+a,o.nameSprite.position.y=2.02+a,o.nameSprite.visible=r.team===n;const c=r.activeSlot===3&&r.meleeId==="riot_shield"&&r.shieldHp>0;o.shield.visible=c;const h=r.activeSlot===1?r.primaryId:r.activeSlot===2?r.secondaryId:r.activeSlot===3?r.meleeId:r.grenades[r.activeGrenadeIdx]??null;h&&Me[h]&&o.gun.material.color.setHex(Me[h].color);const d=Math.hypot(r.vx,r.vz);if(d>.3){o.walkPhase+=s*d*2.1;const l=Math.sin(o.walkPhase)*.5;o.leftLeg.rotation.x=l,o.rightLeg.rotation.x=-l}else o.leftLeg.rotation.x*=.85,o.rightLeg.rotation.x*=.85}}createAvatar(e){const t=new Xt,n=e.team==="red"?14427686:2450411,s=e.team==="red"?8330525:1981066,r=new Ee({color:n,roughness:.55}),o=new Ee({color:1976635,roughness:.7}),a=new Ee({color:15843965,roughness:.65}),c=new Ee({color:s,roughness:.45}),h=new nt(.22,.72,.24),d=new Pe(h,o);d.position.set(-.15,.36,0);const l=new Pe(h,o);l.position.set(.15,.36,0);const u=new Pe(new nt(.56,.68,.32),r);u.position.set(0,1.02,0);const p=new Pe(new nt(.34,.34,.34),a);p.position.set(0,1.56,0);const m=new Pe(new nt(.38,.18,.38),c);m.position.set(0,.11,0),p.add(m);const _=new Pe(new nt(.1,.12,.65),new Ee({color:3359061,roughness:.4,metalness:.5}));_.position.set(.28,1.12,-.35);const g=new Pe(new nt(.75,1.15,.08),new Ee({color:988970,roughness:.4,metalness:.6}));g.position.set(0,.98,-.44),g.visible=!1;const f=q0(e.name,e.team,e.isBot);return f.position.set(0,2.02,0),t.add(d,l,u,p,_,g,f),{group:t,body:u,head:p,leftLeg:d,rightLeg:l,gun:_,shield:g,nameSprite:f,walkPhase:0,team:e.team}}}class Z0{constructor(){I(this,"ctx",null);I(this,"noiseBuffer",null);I(this,"muted",!1);I(this,"volume",.45)}unlock(){if(!this.ctx){const e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.ctx=new e,this.createNoiseBuffer()}this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{})}createNoiseBuffer(){if(!this.ctx)return;const e=this.ctx.sampleRate*1.5,t=this.ctx.createBuffer(1,e,this.ctx.sampleRate),n=t.getChannelData(0);for(let s=0;s<e;s++)n[s]=Math.random()*2-1;this.noiseBuffer=t}ensureReady(){return this.muted||(this.ctx||this.unlock(),!this.ctx||this.ctx.state!=="running")?null:this.ctx}playGunshot(e,t=0){const n=this.ensureReady();if(!n||!this.noiseBuffer)return;const s=Math.max(.06,1/(1+t*.055)),r=n.currentTime,o=n.createGain();o.gain.value=this.volume*s,o.connect(n.destination);const a=n.createBufferSource();a.buffer=this.noiseBuffer;const c=n.createBiquadFilter();c.type="bandpass";const h=n.createGain();let d=.14,l=1100,u=150,p=.09;switch(e){case"sniper":d=.36,l=650,u=90,p=.25;break;case"shotgun":d=.28,l=520,u=85,p=.18;break;case"lmg":d=.16,l=900,u=125,p=.11;break;case"rifle":d=.15,l=1250,u=145,p=.09;break;case"smg":d=.09,l=1800,u=210,p=.06;break;default:d=.11,l=1600,u=190,p=.07;break}c.frequency.setValueAtTime(l,r),c.frequency.exponentialRampToValueAtTime(220,r+d),c.Q.value=.9,h.gain.setValueAtTime(.9,r),h.gain.exponentialRampToValueAtTime(.001,r+d),a.connect(c),c.connect(h),h.connect(o),a.start(r),a.stop(r+d+.02);const m=n.createOscillator(),_=n.createGain();m.type="triangle",m.frequency.setValueAtTime(u,r),m.frequency.exponentialRampToValueAtTime(38,r+p),_.gain.setValueAtTime(.75,r),_.gain.exponentialRampToValueAtTime(.001,r+p),m.connect(_),_.connect(o),m.start(r),m.stop(r+p+.02)}playMelee(e=!1){const t=this.ensureReady();if(!t||!this.noiseBuffer)return;const n=t.currentTime,s=t.createBufferSource();s.buffer=this.noiseBuffer;const r=t.createBiquadFilter();r.type="bandpass",r.frequency.setValueAtTime(e?380:1900,n),r.frequency.exponentialRampToValueAtTime(e?140:450,n+.14);const o=t.createGain();o.gain.setValueAtTime(this.volume*.65,n),o.gain.exponentialRampToValueAtTime(.001,n+.15),s.connect(r),r.connect(o),o.connect(t.destination),s.start(n),s.stop(n+.16)}playShieldClang(){const e=this.ensureReady();if(!e)return;const t=e.currentTime,n=e.createOscillator(),s=e.createGain();n.type="square",n.frequency.setValueAtTime(520,t),n.frequency.exponentialRampToValueAtTime(190,t+.12),s.gain.setValueAtTime(this.volume*.45,t),s.gain.exponentialRampToValueAtTime(.001,t+.13),n.connect(s),s.connect(e.destination),n.start(t),n.stop(t+.14)}playHitMarker(e){const t=this.ensureReady();if(!t)return;const n=t.currentTime,s=t.createOscillator(),r=t.createGain();s.type=e?"sine":"triangle",s.frequency.setValueAtTime(e?1480:880,n),s.frequency.exponentialRampToValueAtTime(e?2200:420,n+(e?.11:.06)),r.gain.setValueAtTime(this.volume*(e?.75:.45),n),r.gain.exponentialRampToValueAtTime(.001,n+(e?.13:.07)),s.connect(r),r.connect(t.destination),s.start(n),s.stop(n+.14)}playExplosion(e=0){const t=this.ensureReady();if(!t||!this.noiseBuffer)return;const n=Math.max(.12,1/(1+e*.035)),s=t.currentTime,r=t.createBufferSource();r.buffer=this.noiseBuffer;const o=t.createBiquadFilter();o.type="lowpass",o.frequency.setValueAtTime(480,s),o.frequency.exponentialRampToValueAtTime(55,s+.85);const a=t.createGain();a.gain.setValueAtTime(this.volume*1.4*n,s),a.gain.exponentialRampToValueAtTime(.001,s+.9),r.connect(o),o.connect(a),a.connect(t.destination),r.start(s),r.stop(s+.95)}playFlashRing(e){const t=this.ensureReady();if(!t||e<.2)return;const n=t.currentTime,s=t.createOscillator(),r=t.createGain();s.type="sine",s.frequency.setValueAtTime(3400,n),r.gain.setValueAtTime(this.volume*.32*e,n),r.gain.exponentialRampToValueAtTime(.001,n+1.8*e),s.connect(r),r.connect(t.destination),s.start(n),s.stop(n+1.9*e)}playCashPickup(){const e=this.ensureReady();if(!e)return;const t=e.currentTime;[988,1318.5,1760].forEach((s,r)=>{const o=e.createOscillator(),a=e.createGain();o.type="sine",o.frequency.setValueAtTime(s,t+r*.045),a.gain.setValueAtTime(this.volume*.35,t+r*.045),a.gain.exponentialRampToValueAtTime(.001,t+r*.045+.14),o.connect(a),a.connect(e.destination),o.start(t+r*.045),o.stop(t+r*.045+.15)})}playReload(){const e=this.ensureReady();if(!e)return;const t=e.currentTime,n=e.createOscillator(),s=e.createGain();n.type="square",n.frequency.setValueAtTime(320,t),n.frequency.setValueAtTime(520,t+.08),s.gain.setValueAtTime(this.volume*.22,t),s.gain.exponentialRampToValueAtTime(.001,t+.16),n.connect(s),s.connect(e.destination),n.start(t),n.stop(t+.18)}playRoundBanner(e){const t=this.ensureReady();if(!t)return;const n=t.currentTime;(e?[440,554.4,659.3,880]:[392,349.2,293.7]).forEach((r,o)=>{const a=t.createOscillator(),c=t.createGain();a.type="triangle",a.frequency.setValueAtTime(r,n+o*.1),c.gain.setValueAtTime(this.volume*.35,n+o*.1),c.gain.exponentialRampToValueAtTime(.001,n+o*.1+.26),a.connect(c),c.connect(t.destination),a.start(n+o*.1),a.stop(n+o*.1+.28)})}}const mt=new Z0;function Fs(i){return i.crouch?1.05:1.56}function an(i){return i.activeSlot===1?i.primaryId:i.activeSlot===2?i.secondaryId:i.activeSlot===3?i.meleeId:i.activeSlot===4?i.grenades[i.activeGrenadeIdx]??null:null}class K0{constructor(e){I(this,"scene");I(this,"tracers",[]);I(this,"bursts",[]);I(this,"grenades",[]);I(this,"grenadeMeshes",new Map);I(this,"smokes",[]);I(this,"smokeMeshes",new Map);I(this,"fires",[]);I(this,"fireMeshes",new Map);I(this,"idSeq",1);this.scene=e}clearAllEffects(){for(const e of this.tracers)this.scene.remove(e.line);this.tracers=[];for(const e of this.bursts)this.scene.remove(e.mesh);this.bursts=[];for(const e of this.grenadeMeshes.values())this.scene.remove(e);this.grenadeMeshes.clear(),this.grenades=[];for(const e of this.smokeMeshes.values())this.scene.remove(e);this.smokeMeshes.clear(),this.smokes=[];for(const e of this.fireMeshes.values())this.scene.remove(e);this.fireMeshes.clear(),this.fires=[]}addTracer(e,t,n=16769154){const s=new Nt().setFromPoints([new L(e.x,e.y,e.z),new L(t.x,t.y,t.z)]),r=new Dl({color:n,transparent:!0,opacity:.78}),o=new k0(s,r);this.scene.add(o),this.tracers.push({line:o,expiresAt:performance.now()+85})}spawnBurst(e,t,n,s){const r=new Pe(new as(1,14,10),new Ai({color:t,transparent:!0,opacity:.8}));r.position.set(e.x,e.y,e.z),r.scale.setScalar(.2),this.scene.add(r),this.bursts.push({mesh:r,createdAt:performance.now(),duration:s,maxScale:n})}performAttack(e,t,n,s,r,o,a,c){const h=performance.now()/1e3;if(!e.alive||h<e.nextFireAt||h<e.reloadingUntil)return{fired:!1,recoilPitch:0,recoilYaw:0};const d=an(e);if(!d)return{fired:!1,recoilPitch:0,recoilYaw:0};const l=Me[d];if(e.healUntil=0,l.kind==="grenade"){const v=d;e.nextFireAt=h+.75,e.grenades.splice(e.activeGrenadeIdx,1),e.activeGrenadeIdx>=e.grenades.length&&(e.activeGrenadeIdx=Math.max(0,e.grenades.length-1)),e.grenades.length===0&&(e.activeSlot=e.primaryId?1:e.secondaryId?2:3);const P=this.yawPitchToDir(e.yaw,e.pitch+.14),T=v==="molotov"?19:21;return this.spawnGrenade({id:`g_${this.idSeq++}`,type:v,ownerId:e.id,ownerTeam:e.team,x:e.x+P.x*.6,y:e.y+Fs(e)-.1,z:e.z+P.z*.6,vx:P.x*T+e.vx*.35,vy:P.y*T+3.2,vz:P.z*T+e.vz*.35,fuseAt:h+(v==="flash"?1.5:v==="molotov"?3.5:1.8),bounces:0}),e.id===s&&mt.playMelee(!1),{fired:!0,recoilPitch:.01,recoilYaw:0}}if(l.kind==="melee"||l.kind==="shield"){e.nextFireAt=h+1/l.fireRate;const v=t.get(s);if(v&&Math.hypot(e.x-v.x,e.z-v.z)<14&&mt.playMelee(l.kind==="shield"),c){const P={x:e.x,y:e.y+Fs(e),z:e.z},T=this.yawPitchToDir(e.yaw,e.pitch),A=this.raycastPlayers(P,T,l.range,e,t,n);if(A){const R=-Math.sin(A.victim.yaw),S=-Math.cos(A.victim.yaw);let O=T.x*R+T.z*S>.45&&l.backstabDamage!==void 0?l.backstabDamage:l.damage;const N=l.id==="machete";l.kind==="shield"&&(A.victim.vx+=T.x*7.5,A.victim.vz+=T.z*7.5,A.victim.vy+=2.5),this.applyDamage(e,A.victim,O,l.id,!1,N?2:1,!1,t,s,a)}}return{fired:!0,recoilPitch:.015,recoilYaw:0}}const u=e.ammo[d];if(!u||u.mag<=0)return this.startReload(e,d,e.id===s),{fired:!1,recoilPitch:0,recoilYaw:0};const p=Math.min(u.mag,l.burstCount??1);u.mag-=p,e.nextFireAt=h+1/l.fireRate;const m=t.get(s),_=m?Math.hypot(e.x-m.x,e.y-m.y,e.z-m.z):0;_<75&&mt.playGunshot(l.kind,e.id===s?0:_);const g={x:e.x,y:e.y+Fs(e),z:e.z};let f=r&&l.spreadScope!==void 0?l.spreadScope:l.spreadHip;o&&!r&&(f+=l.spreadMove),e.crouch&&(f*=.65),h<e.flashUntil&&e.flashIntensity>=.35&&(f+=.14*e.flashIntensity);const E=l.pellets*p;for(let v=0;v<E;v++){const P=(Math.random()-.5)*2*f,T=(Math.random()-.5)*2*f,A=this.yawPitchToDir(e.yaw+P,e.pitch+T),R=n.raycast(g,A,l.range,"bullet"),S=R.hit?R.dist:l.range,y=this.raycastPlayers(g,A,S,e,t,n),C=y?y.point:R.point,O={x:g.x+A.x*.65,y:g.y-.12+A.y*.65,z:g.z+A.z*.65};if(v%Math.max(1,Math.floor(l.pellets/3))===0&&this.addTracer(O,C,e.team==="red"?16758605:8246268),y&&c){let N=l.damage;if(y.dist>l.falloffStart){const B=Math.min(1,(y.dist-l.falloffStart)/Math.max(1,l.range-l.falloffStart));N*=1-B*(l.kind==="shotgun"?.72:.35)}y.zone==="head"?N*=l.headshotMult:y.zone==="limb"&&(N*=.75),this.applyDamage(e,y.victim,N,d,y.zone==="head",1,!1,t,s,a)}}u.mag<=0&&u.reserve>0&&this.startReload(e,d,e.id===s);const b=(Math.random()-.5)*2*l.recoilYaw;return{fired:!0,recoilPitch:l.recoilPitch,recoilYaw:b}}startReload(e,t,n){if(!t)return;const s=Me[t];if(s.magSize<=1||s.reloadTime<=0)return;const r=e.ammo[t];if(!r||r.mag>=s.magSize||r.reserve<=0)return;const o=performance.now()/1e3;o<e.reloadingUntil||(e.reloadingUntil=o+s.reloadTime,n&&mt.playReload())}finishReloadIfReady(e){if(e.reloadingUntil<=0||performance.now()/1e3<e.reloadingUntil)return;e.reloadingUntil=0;const n=an(e);if(!n)return;const s=Me[n],r=e.ammo[n];if(!r)return;const o=s.magSize-r.mag,a=Math.min(o,r.reserve);r.mag+=a,r.reserve-=a}raycastPlayers(e,t,n,s,r,o){let a=null;for(const c of r.values()){if(!c.alive||c.id===s.id||c.team===s.team)continue;const h=c.crouch?-.35:0,d={x:c.x,y:c.y+1.56+h,z:c.z},l={x:c.x,y:c.y+1.05+h,z:c.z},u={x:c.x,y:c.y+.45,z:c.z},p=this.raySphere(e,t,d,.25,n);p!==null&&(!a||p<a.dist)&&(a={victim:c,dist:p,point:{x:e.x+t.x*p,y:e.y+t.y*p,z:e.z+t.z*p},zone:"head"});const m=this.raySphere(e,t,l,.4,n);m!==null&&(!a||m<a.dist)&&(a={victim:c,dist:m,point:{x:e.x+t.x*m,y:e.y+t.y*m,z:e.z+t.z*m},zone:"torso"});const _=this.raySphere(e,t,u,.34,n);_!==null&&(!a||_<a.dist)&&(a={victim:c,dist:_,point:{x:e.x+t.x*_,y:e.y+t.y*_,z:e.z+t.z*_},zone:"limb"})}return a}raySphere(e,t,n,s,r){const o=e.x-n.x,a=e.y-n.y,c=e.z-n.z,h=o*t.x+a*t.y+c*t.z,d=o*o+a*a+c*c-s*s,l=h*h-d;if(l<0)return null;const u=-h-Math.sqrt(l);return u>=0&&u<=r?u:null}applyDamage(e,t,n,s,r,o,a,c,h,d){const l=performance.now()/1e3;if(!t.alive||l<t.spawnProtectedUntil)return;const u=Me[s];let p=n,m=!1;if(!a&&e&&t.activeSlot===3&&t.meleeId==="riot_shield"&&t.shieldHp>0){const g=e.x-t.x,f=e.z-t.z,E=Math.hypot(g,f)||1,b=-Math.sin(t.yaw),v=-Math.cos(t.yaw);if(g/E*b+f/E*v>.35){m=!0;const T=Math.round(p*o);t.shieldHp=Math.max(0,t.shieldHp-T),p*=1-Me.riot_shield.shieldDamageReduction,(t.id===h||e.id===h)&&mt.playShieldClang()}}if(r&&t.hasHelmet&&t.armor>0&&(p*=.7),t.armor>0){const g=.45*(1-u.armorPen*.55),f=Math.min(t.armor,p*g);t.armor=Math.max(0,Math.round(t.armor-f)),p-=f}p=Math.max(1,Math.round(p)),t.hp=Math.max(0,t.hp-p),t.lastHitTime=l,e&&e.id!==t.id&&(t.damageTakenFrom[e.id]=(t.damageTakenFrom[e.id]??0)+p),t.id===h&&e&&d.onLocalDamaged({x:e.x,y:e.y,z:e.z},p);const _=t.hp<=0;if(e&&e.id===h&&d.onLocalHitConfirm(r,_,m),_){t.alive=!1,t.deaths+=1,t.streak=0,t.healUntil=0,t.reloadingUntil=0;let g=0;e&&e.id!==t.id&&e.team!==t.team&&(e.kills+=1,e.streak+=1,g=qe.KILL_REWARD,r&&(g+=qe.HEADSHOT_BONUS),u.killBonus&&(g+=u.killBonus),e.streak>=qe.STREAK_MIN&&(g+=qe.STREAK_BONUS),e.cash=St(e.cash+g));for(const[v,P]of Object.entries(t.damageTakenFrom))if(!(e&&v===e.id)&&P>=qe.ASSIST_MIN_DAMAGE){const T=c.get(v);T&&T.team!==t.team&&(T.assists+=1,T.cash=St(T.cash+qe.ASSIST_REWARD))}t.damageTakenFrom={};const{dropAmount:f,victimLoss:E}=V0(t.cash);t.cash=St(t.cash-E);const b={id:`kf_${this.idSeq++}`,killerName:e?e.name:"環境傷害",killerTeam:e?e.team:t.team==="red"?"blue":"red",victimName:t.name,victimTeam:t.team,weaponName:u.shortName,headshot:r,reward:g,time:l};d.onKill(b,t,{x:t.x,y:t.y+.15,z:t.z},f)}}spawnGrenade(e){this.grenades.push(e);const t=new Pe(new as(.14,10,8),new Ee({color:Me[e.type].color,emissive:e.type==="molotov"?15357964:1118481,roughness:.4}));t.position.set(e.x,e.y,e.z),this.scene.add(t),this.grenadeMeshes.set(e.id,t)}update(e,t,n,s,r,o){const a=performance.now(),c=a/1e3;for(let h=this.tracers.length-1;h>=0;h--)a>=this.tracers[h].expiresAt&&(this.scene.remove(this.tracers[h].line),this.tracers[h].line.geometry.dispose(),this.tracers.splice(h,1));for(let h=this.bursts.length-1;h>=0;h--){const d=this.bursts[h],l=(a-d.createdAt)/d.duration;l>=1?(this.scene.remove(d.mesh),this.bursts.splice(h,1)):(d.mesh.scale.setScalar(.2+d.maxScale*l),d.mesh.material.opacity=.85*(1-l))}for(let h=this.grenades.length-1;h>=0;h--){const d=this.grenades[h];d.vy-=21*e;const l=d.x+d.vx*e,u=d.y+d.vy*e,p=d.z+d.vz*e,m=l-d.x,_=u-d.y,g=p-d.z,f=Math.hypot(m,_,g);let E=!1;if(f>.001){const v=t.raycast({x:d.x,y:d.y,z:d.z},{x:m/f,y:_/f,z:g/f},f+.14,"bullet");if(v.hit){E=!0,d.bounces+=1,d.x=v.point.x+v.normal.x*.16,d.y=v.point.y+v.normal.y*.16,d.z=v.point.z+v.normal.z*.16;const P=d.vx*v.normal.x+d.vy*v.normal.y+d.vz*v.normal.z;d.vx=(d.vx-2*P*v.normal.x)*.52,d.vy=(d.vy-2*P*v.normal.y)*.48,d.vz=(d.vz-2*P*v.normal.z)*.52,d.type==="molotov"&&v.normal.y>.5&&(d.fuseAt=c)}}E||(d.x=l,d.y=u,d.z=p);const b=this.grenadeMeshes.get(d.id);b&&(b.position.set(d.x,d.y,d.z),b.rotation.x+=e*8,b.rotation.z+=e*6),c>=d.fuseAt&&(this.detonateGrenade(d,t,n,s,r,o),b&&(this.scene.remove(b),this.grenadeMeshes.delete(d.id)),this.grenades.splice(h,1))}for(let h=this.smokes.length-1;h>=0;h--){const d=this.smokes[h],l=this.smokeMeshes.get(d.id);if(c>=d.expiresAt)l&&(this.scene.remove(l),this.smokeMeshes.delete(d.id)),this.smokes.splice(h,1);else if(l){const u=c-d.createdAt,p=d.expiresAt-c,m=u<.8?.25+u/.8*.75:p<2?Math.max(.1,p/2):1;l.scale.setScalar(m),l.rotation.y+=e*.25}}for(let h=this.fires.length-1;h>=0;h--){const d=this.fires[h],l=this.fireMeshes.get(d.id);if(c>=d.expiresAt){l&&(this.scene.remove(l),this.fireMeshes.delete(d.id)),this.fires.splice(h,1);continue}if(l){l.rotation.y+=e*2.5;const u=.88+Math.sin(c*24+h)*.14;l.scale.set(1,u,1)}if(o&&c>=d.nextTickAt){d.nextTickAt=c+.5;const u=n.get(d.ownerId)??null;for(const p of n.values()){if(!p.alive)continue;Math.hypot(p.x-d.x,p.z-d.z)<=d.radius&&Math.abs(p.y-d.y)<1.8&&this.applyDamage(u,p,12,"molotov",!1,.5,!0,n,s,r)}}}}detonateGrenade(e,t,n,s,r,o){const a=performance.now()/1e3,c=n.get(s),h=c?Math.hypot(e.x-c.x,e.y-c.y,e.z-c.z):0;if(e.type==="he"){if(mt.playExplosion(h),this.spawnBurst({x:e.x,y:e.y+.4,z:e.z},16739115,5.2,420),o){const d=n.get(e.ownerId)??null,l=Me.he;for(const u of n.values()){if(!u.alive)continue;const p=Math.hypot(u.x-e.x,u.y+.9-e.y,u.z-e.z);if(p<=l.range){const m={x:(u.x-e.x)/(p||1),y:(u.y+.9-e.y)/(p||1),z:(u.z-e.z)/(p||1)},_=t.raycast({x:e.x,y:e.y+.2,z:e.z},m,p,"bullet");if(!_.hit||_.dist>=p-.5){const g=l.damage*(1-p/l.range*.78);this.applyDamage(d,u,g,"he",!1,1.5,!0,n,s,r)}}}}}else if(e.type==="flash"){mt.playExplosion(h+10),this.spawnBurst({x:e.x,y:e.y+.3,z:e.z},16777215,2.5,250);const d={x:e.x,y:e.y+.2,z:e.z};for(const l of n.values()){if(!l.alive)continue;const u={x:l.x,y:l.y+Fs(l),z:l.z},p=d.x-u.x,m=d.y-u.y,_=d.z-u.z,g=Math.hypot(p,m,_);if(g>22)continue;const f={x:p/(g||1),y:m/(g||1),z:_/(g||1)},E=t.raycast(u,f,g,"vision");if(E.hit&&E.dist<g-.35||t.isVisionBlockedBySmoke(u,d,this.smokes))continue;const b=this.yawPitchToDir(l.yaw,l.pitch),v=Math.max(-1,Math.min(1,b.x*f.x+b.y*f.y+b.z*f.z)),P=Math.acos(v)*180/Math.PI;if(P>72)continue;let T=0;P<=28?T=1:P<=52?T=.85-(P-28)/24*.5:T=.32-(P-52)/20*.2;const A=g<=5?1:Math.max(.25,1-(g-5)/17*.75),R=Math.min(1,T*A);if(R<.08)continue;const S=R<=.35?.35+R*1.6:.7+R*2.8,y=a+S;(R>=l.flashIntensity||y>l.flashUntil)&&(l.flashUntil=Math.max(l.flashUntil,y),l.flashDuration=S,l.flashIntensity=Math.max(a<l.flashUntil?l.flashIntensity:0,R)),l.id===s&&(R>=.35&&mt.playFlashRing(R),r.onLocalFlash(R,S))}}else if(e.type==="smoke"){const d={id:`smk_${this.idSeq++}`,x:e.x,y:e.y,z:e.z,radius:5.2,createdAt:a,expiresAt:a+14};this.smokes.push(d),this.createSmokeVisual(d)}else if(e.type==="molotov"){mt.playExplosion(h+14);const d={id:`fire_${this.idSeq++}`,x:e.x,y:e.y,z:e.z,radius:4.5,createdAt:a,expiresAt:a+6,ownerId:e.ownerId,ownerTeam:e.ownerTeam,nextTickAt:a+.1};this.fires.push(d),this.createFireVisual(d)}}createSmokeVisual(e){const t=new Xt;t.position.set(e.x,e.y+1.4,e.z);const n=new Ee({color:13358561,roughness:1,transparent:!0,opacity:.86,depthWrite:!1}),s=[[0,.4,0,2.8],[1.8,0,1.2,2.3],[-1.7,.1,1.3,2.4],[1.4,.2,-1.6,2.2],[-1.5,0,-1.4,2.3],[0,1.8,0,2.2]];for(const[r,o,a,c]of s){const h=new Pe(new pr(c,1),n);h.position.set(r,o,a),t.add(h)}this.scene.add(t),this.smokeMeshes.set(e.id,t)}createFireVisual(e){const t=new Xt;t.position.set(e.x,e.y+.05,e.z);const n=new Pe(new Un(e.radius,e.radius,.12,16),new Ai({color:15357964,transparent:!0,opacity:.62}));t.add(n);const s=new Ai({color:16436245,transparent:!0,opacity:.85});for(let r=0;r<10;r++){const o=r/10*Math.PI*2,a=Math.random()*(e.radius*.78),c=new Pe(new po(.42,1.35+Math.random()*.7,6),s);c.position.set(Math.cos(o)*a,.65,Math.sin(o)*a),t.add(c)}this.scene.add(t),this.fireMeshes.set(e.id,t)}yawPitchToDir(e,t){const n=Math.cos(t);return{x:-Math.sin(e)*n,y:Math.sin(t),z:-Math.cos(e)*n}}}const J0={easy:{reactionSec:.62,aimJitter:.11,fireChance:.55,grenadeChance:.08,speedMult:.85},normal:{reactionSec:.34,aimJitter:.055,fireChance:.82,grenadeChance:.18,speedMult:.96},hard:{reactionSec:.16,aimJitter:.025,fireChance:.96,grenadeChance:.32,speedMult:1.04}};class Q0{constructor(){I(this,"brains",new Map)}resetAll(){this.brains.clear()}buyForBot(e){if(e.meleeId==="rusty_knife"&&e.cash>=Me.combat_knife.price&&(e.cash=St(e.cash-Me.combat_knife.price),e.meleeId="combat_knife"),!e.primaryId){const t=[];if(e.cash>=Me.awm.price&&Math.random()<.22&&t.push("awm"),e.cash>=Me.m249.price&&Math.random()<.18&&t.push("m249"),e.cash>=Me.ak47.price&&t.push("ak47"),e.cash>=Me.m4a1.price&&t.push("m4a1"),e.cash>=Me.scout.price&&Math.random()<.25&&t.push("scout"),e.cash>=Me.aa12.price&&Math.random()<.25&&t.push("aa12"),e.cash>=Me.mp5.price&&t.push("mp5"),e.cash>=Me.m870.price&&Math.random()<.35&&t.push("m870"),t.length>0){const n=t[Math.floor(Math.random()*Math.min(3,t.length))];e.cash=St(e.cash-Me[n].price),e.primaryId=n,e.ammo[n]={mag:Me[n].magSize,reserve:Me[n].reserveAmmo}}}if(!e.secondaryId){let t=null;!e.primaryId&&e.cash>=Me.deagle.price&&Math.random()<.35?t="deagle":!e.primaryId&&e.cash>=Me.m93.price&&Math.random()<.35?t="m93":e.cash>=Me.g19.price&&(t="g19"),t&&(e.cash=St(e.cash-Me[t].price),e.secondaryId=t,e.ammo[t]={mag:Me[t].magSize,reserve:Me[t].reserveAmmo})}if(e.armor<50&&(e.cash>=Ei.helmet_set.price?(e.cash=St(e.cash-Ei.helmet_set.price),e.armor=100,e.hasHelmet=!0):e.cash>=Ei.kevlar.price&&(e.cash=St(e.cash-Ei.kevlar.price),e.armor=50)),e.grenades.length<rr&&e.cash>=1200){const t=["he","flash","smoke","molotov"],n=t[Math.floor(Math.random()*t.length)];e.cash>=Me[n].price&&(e.cash=St(e.cash-Me[n].price),e.grenades.push(n))}if(e.activeSlot=e.primaryId?1:e.secondaryId?2:3,e.primaryId){const t=Me[e.primaryId];e.ammo[e.primaryId]={mag:t.magSize,reserve:t.reserveAmmo}}if(e.secondaryId){const t=Me[e.secondaryId];e.ammo[e.secondaryId]={mag:t.magSize,reserve:t.reserveAmmo}}}updateBots(e,t,n,s,r,o,a,c,h,d,l){const u=performance.now()/1e3,p=J0[a];for(const m of t.values()){if(!m.isBot||!m.alive)continue;o.finishReloadIfReady(m);let _=this.brains.get(m.id);if(_||(_={path:[],pathIdx:0,strafeDir:Math.random()>.5?1:-1,strafeSwitchAt:u+1.2,replanAt:0,reactionReadyAt:0,seenTargetId:null,grenadeCooldownAt:u+4},this.brains.set(m.id,_)),!h){const C={x:m.x,y:m.y,z:m.z},O={x:0,y:m.vy,z:0};n.resolveMovement(C,O,.42,1.75,e),m.y=C.y,m.vy=O.y;continue}const g=u<m.flashUntil&&m.flashIntensity>=.45;let f=null,E=1/0;if(!g){const C={x:m.x,y:m.y+1.5,z:m.z};for(const O of t.values()){if(!O.alive||O.team===m.team)continue;const N={x:O.x,y:O.y+(O.crouch?1:1.48),z:O.z},B=N.x-C.x,$=N.y-C.y,X=N.z-C.z,Y=Math.hypot(B,$,X);if(Y>75||Y>=E)continue;const G={x:B/(Y||1),y:$/(Y||1),z:X/(Y||1)},ne=n.raycast(C,G,Y,"vision");ne.hit&&ne.dist<Y-.5||n.isVisionBlockedBySmoke(C,N,r)||(f=O,E=Y)}}if(m.activeSlot===4&&m.grenades.length===0)m.activeSlot=m.primaryId?1:m.secondaryId?2:3;else if(m.activeSlot!==4){const C=an(m),O=C?m.ammo[C]:null;m.primaryId&&m.ammo[m.primaryId]&&(m.ammo[m.primaryId].mag>0||m.ammo[m.primaryId].reserve>0)?m.activeSlot=1:m.secondaryId&&m.ammo[m.secondaryId]&&(m.ammo[m.secondaryId].mag>0||m.ammo[m.secondaryId].reserve>0)?m.activeSlot=2:(!O||O.mag<=0&&O.reserve<=0)&&(m.activeSlot=3)}const b=an(m),v=b?Me[b]:Me.rusty_knife,P=5*v.moveSpeedMult*p.speedMult;let T=0,A=0;if(g)m.yaw+=e*3.5*_.strafeDir,T=Math.sin(m.yaw)*.4,A=Math.cos(m.yaw)*.4,d&&Math.random()<.08&&o.performAttack(m,t,n,c,!1,!0,l,!0);else if(f){_.seenTargetId!==f.id&&(_.seenTargetId=f.id,_.reactionReadyAt=u+p.reactionSec);const C=f.x-m.x,O=f.y+(f.crouch?.95:1.35)-(m.y+1.5),N=f.z-m.z,B=Math.hypot(C,N)||1,$=Math.atan2(-C,-N),X=Math.atan2(O,B),Y=(Math.random()-.5)*p.aimJitter,G=(Math.random()-.5)*p.aimJitter*.7;m.yaw=kc(m.yaw,$+Y,Math.min(1,e*11)),m.pitch=m.pitch+(X+G-m.pitch)*Math.min(1,e*11),u>_.strafeSwitchAt&&(_.strafeDir*=-1,_.strafeSwitchAt=u+.9+Math.random()*1.1);const ne=-N/B,he=C/B;v.kind==="melee"||v.kind==="shield"||v.kind==="shotgun"&&B>11?(T=C/B+ne*_.strafeDir*.35,A=N/B+he*_.strafeDir*.35):B<7&&v.kind==="sniper"?(T=-C/B+ne*_.strafeDir*.6,A=-N/B+he*_.strafeDir*.6):(T=ne*_.strafeDir*.75,A=he*_.strafeDir*.75),d&&m.grenades.length>0&&u>=_.grenadeCooldownAt&&B>9&&B<24&&Math.random()<p.grenadeChance*e*2?(m.activeSlot=4,m.activeGrenadeIdx=0,o.performAttack(m,t,n,c,!1,!0,l,!0),_.grenadeCooldownAt=u+8):d&&u>=_.reactionReadyAt&&Math.random()<p.fireChance&&(v.kind!=="melee"&&v.kind!=="shield"||B<=v.range+.4)&&o.performAttack(m,t,n,c,v.kind==="sniper",!0,l,!0)}else{_.seenTargetId=null;let C=null,O=14;for(const N of s){const B=Math.hypot(N.x-m.x,N.z-m.z);B<O&&Math.abs(N.y-m.y)<1.6&&(O=B,C={x:N.x,y:N.y,z:N.z})}if(!C){const N=n.def.waypoints;if((_.path.length===0||_.pathIdx>=_.path.length||u>_.replanAt)&&(_.path=this.planPath(m,t,N),_.pathIdx=0,_.replanAt=u+6+Math.random()*4),_.path.length>0){const B=N[_.path[_.pathIdx]];if(B){const $=Math.hypot(B.x-m.x,B.z-m.z),X=Math.abs(B.y-m.y);$<2.2&&X<2.2&&(_.pathIdx+=1);const Y=N[_.path[Math.min(_.pathIdx,_.path.length-1)]];Y&&(C={x:Y.x,y:Y.y,z:Y.z})}}}if(C){const N=C.x-m.x,B=C.z-m.z,$=Math.hypot(N,B)||1;T=N/$,A=B/$;const X=Math.atan2(-T,-A);m.yaw=kc(m.yaw,X,Math.min(1,e*6)),m.pitch*=.9}}const R=Math.hypot(T,A);R>.01&&(T/=R,A/=R),m.vx+=(T*P-m.vx)*Math.min(1,e*10),m.vz+=(A*P-m.vz)*Math.min(1,e*10);const S={x:m.x,y:m.y,z:m.z},y={x:m.vx,y:m.vy,z:m.vz};n.resolveMovement(S,y,.42,1.75,e),m.x=S.x,m.y=S.y,m.z=S.z,m.vx=y.x,m.vy=y.y,m.vz=y.z}}planPath(e,t,n){if(n.length===0)return[];const s=this.findNearestWaypoint(e,n);let r=n[Math.floor(Math.random()*n.length)].id;const o=[...t.values()].filter(u=>u.alive&&u.team!==e.team);if(o.length>0&&Math.random()<.6){const u=o[Math.floor(Math.random()*o.length)];r=this.findNearestWaypoint(u,n)}else{const u=n.filter(p=>p.tag==="mid"||p.tag==="cash"||p.tag==="high");u.length>0&&(r=u[Math.floor(Math.random()*u.length)].id)}if(s===r)return[r];const a=[s],c=new Map,h=new Set([s]);for(;a.length>0;){const u=a.shift();if(u===r)break;const p=n[u];if(p)for(const m of p.links)h.has(m)||(h.add(m),c.set(m,u),a.push(m))}if(!h.has(r))return[s];const d=[];let l=r;for(;l!==void 0;)d.unshift(l),l=c.get(l);return d}findNearestWaypoint(e,t){let n=0,s=1/0;for(const r of t){const o=Math.hypot(r.x-e.x,r.z-e.z)+Math.abs(r.y-e.y)*4.5;o<s&&(s=o,n=r.id)}return n}}function kc(i,e,t){let n=(e-i+Math.PI)%(Math.PI*2)-Math.PI;return n<-Math.PI&&(n+=Math.PI*2),i+n*t}class eg{constructor(e){I(this,"scene");I(this,"pickups",[]);I(this,"meshes",new Map);I(this,"stashTimers",[]);I(this,"idSeq",1);this.scene=e}clear(){for(const e of this.meshes.values())this.scene.remove(e);this.meshes.clear(),this.pickups=[],this.stashTimers=[]}initStashes(e){this.clear(),this.stashTimers=e.map((t,n)=>8+n*4)}spawnDrop(e,t,n=!1,s=-1){const r={id:`cash_${this.idSeq++}`,x:e.x,y:e.y,z:e.z,amount:Math.round(t),isStash:n,stashIndex:s,createdAt:performance.now()/1e3};return this.pickups.push(r),this.createVisual(r),r}syncFromSnapshot(e){const t=new Set(e.map(n=>n.id));for(const[n,s]of this.meshes.entries())t.has(n)||(this.scene.remove(s),this.meshes.delete(n));this.pickups=e.map(n=>({...n}));for(const n of this.pickups)this.meshes.has(n.id)||this.createVisual(n)}createVisual(e){const t=new Xt;t.position.set(e.x,e.y+.35,e.z);const n=new Ee({color:e.isStash?16436245:2278750,emissive:e.isStash?8736014:1332013,roughness:.35,metalness:.25}),s=new Ee({color:16707722,roughness:.4}),r=new Pe(new nt(.55,.24,.3),n),o=new Pe(new nt(.14,.26,.32),s),a=new Pe(new go(.42,.58,16),new Ai({color:e.isStash?16436245:4906624,side:nn,transparent:!0,opacity:.65}));a.rotation.x=-Math.PI/2,a.position.y=-.3,t.add(r,o,a),this.scene.add(t),this.meshes.set(e.id,t)}update(e,t,n,s,r,o,a){const c=performance.now()/1e3;for(const d of this.pickups){const l=this.meshes.get(d.id);l&&(l.rotation.y+=e*2.2,l.position.y=d.y+.38+Math.sin(c*3.5+d.x)*.09)}if(!r||!o)return;for(let d=0;d<t.length;d++)if(!this.pickups.some(u=>u.isStash&&u.stashIndex===d)&&(this.stashTimers[d]-=e,this.stashTimers[d]<=0)){const u=Math.round((qe.STASH_MIN+Math.random()*(qe.STASH_MAX-qe.STASH_MIN))/50)*50;this.spawnDrop(t[d],u,!0,d),this.stashTimers[d]=qe.STASH_INTERVAL_SEC}const h=qe.CASH_PICKUP_RADIUS;for(let d=this.pickups.length-1;d>=0;d--){const l=this.pickups[d];let u=null;for(const p of n.values()){if(!p.alive)continue;const m=Math.hypot(p.x-l.x,p.z-l.z),_=Math.abs(p.y-l.y);if(m<=h&&_<=1.8){u=p;break}}if(u){u.cash=St(u.cash+l.amount),u.id===s&&mt.playCashPickup(),a==null||a(u,l.amount);const p=this.meshes.get(l.id);p&&(this.scene.remove(p),this.meshes.delete(l.id)),this.pickups.splice(d,1)}}}}class tg{constructor(e,t){I(this,"keys",new Set);I(this,"mouseDown",!1);I(this,"middleMouseDown",!1);I(this,"pointerLocked",!1);I(this,"scopeLevel",0);I(this,"sensitivity",.0022);I(this,"fineTuneSensitivity",75e-5);I(this,"middleDragMoved",0);I(this,"lastMiddleX",0);I(this,"lastMiddleY",0);I(this,"grounded",!1);I(this,"lastSlot",3);I(this,"canvas");I(this,"callbacks");I(this,"shopOpen",!1);I(this,"inMatch",!1);I(this,"pendingYawDelta",0);I(this,"pendingPitchDelta",0);I(this,"justClickedLeft",!1);I(this,"justClickedRight",!1);I(this,"requestCenterPitch",!1);I(this,"requestSlot",null);I(this,"requestQuickSwitch",!1);I(this,"wheelDelta",0);this.canvas=e,this.callbacks=t,this.bindEvents()}bindEvents(){document.addEventListener("pointerlockchange",()=>{this.pointerLocked=document.pointerLockElement===this.canvas,this.pointerLocked||(this.mouseDown=!1),this.callbacks.onPointerLockChange(this.pointerLocked)}),window.addEventListener("mousemove",e=>{if(!this.inMatch||this.shopOpen)return;if(this.middleMouseDown){const n=this.pointerLocked?e.movementX:e.clientX-this.lastMiddleX,s=this.pointerLocked?e.movementY:e.clientY-this.lastMiddleY;this.lastMiddleX=e.clientX,this.lastMiddleY=e.clientY,this.middleDragMoved+=Math.abs(n)+Math.abs(s),this.pendingYawDelta-=n*this.fineTuneSensitivity,this.pendingPitchDelta-=s*this.fineTuneSensitivity;return}if(!this.pointerLocked)return;const t=this.scopeLevel===2?.32:this.scopeLevel===1?.55:1;this.pendingYawDelta-=e.movementX*this.sensitivity*t,this.pendingPitchDelta-=e.movementY*this.sensitivity*t}),window.addEventListener("mousedown",e=>{if(!(!this.inMatch||this.shopOpen)){if(e.button===1){e.preventDefault(),this.middleMouseDown=!0,this.middleDragMoved=0,this.lastMiddleX=e.clientX,this.lastMiddleY=e.clientY;return}this.pointerLocked&&(e.button===0?(this.mouseDown=!0,this.justClickedLeft=!0):e.button===2&&(this.justClickedRight=!0))}}),window.addEventListener("mouseup",e=>{e.button===0&&(this.mouseDown=!1),e.button===1&&(this.middleMouseDown&&this.middleDragMoved<5&&this.inMatch&&!this.shopOpen&&(this.requestCenterPitch=!0),this.middleMouseDown=!1)}),window.addEventListener("auxclick",e=>{this.inMatch&&e.button===1&&e.preventDefault()}),window.addEventListener("contextmenu",e=>{this.inMatch&&e.preventDefault()}),window.addEventListener("keydown",e=>{if(this.inMatch){if(e.code==="Tab"){e.preventDefault(),this.callbacks.onScoreboardChange(!0);return}if(e.code==="KeyB"){e.preventDefault(),this.callbacks.onToggleShop();return}this.shopOpen||(this.keys.add(e.code),e.code==="Digit1"?this.requestSlot=1:e.code==="Digit2"?this.requestSlot=2:e.code==="Digit3"?this.requestSlot=3:e.code==="Digit4"||e.code==="KeyG"?this.requestSlot=4:e.code==="KeyQ"?this.requestQuickSwitch=!0:e.code==="KeyR"?this.callbacks.onReload():e.code==="KeyH"&&this.callbacks.onUseMedkit())}}),window.addEventListener("keyup",e=>{this.keys.delete(e.code),e.code==="Tab"&&this.callbacks.onScoreboardChange(!1)}),window.addEventListener("wheel",e=>{!this.inMatch||this.shopOpen||!this.pointerLocked||(this.wheelDelta+=Math.sign(e.deltaY))})}resetCameraState(e){this.pendingYawDelta=0,this.pendingPitchDelta=0,this.middleMouseDown=!1,this.scopeLevel=0,e.up.set(0,1,0),e.rotation.order="YXZ",e.rotation.set(0,0,0,"YXZ")}requestLock(){var e,t;document.pointerLockElement!==this.canvas&&((t=(e=this.canvas).requestPointerLock)==null||t.call(e))}releaseLock(){var e;document.pointerLockElement===this.canvas&&((e=document.exitPointerLock)==null||e.call(document))}applyRecoil(e,t){this.pendingPitchDelta+=e,this.pendingYawDelta+=t}resetScope(){this.scopeLevel=0}update(e,t,n,s,r,o){if(this.requestCenterPitch&&(e.pitch=0,this.requestCenterPitch=!1),(this.pendingYawDelta!==0||this.pendingPitchDelta!==0)&&(e.yaw+=this.pendingYawDelta,e.pitch=Math.max(-1.45,Math.min(1.45,e.pitch+this.pendingPitchDelta)),this.pendingYawDelta=0,this.pendingPitchDelta=0),this.requestSlot!==null)this.switchSlot(e,this.requestSlot),this.requestSlot=null;else if(this.requestQuickSwitch)this.switchSlot(e,this.lastSlot),this.requestQuickSwitch=!1;else if(this.wheelDelta!==0){const l=[1,2,3,4],u=l.indexOf(e.activeSlot);for(let p=1;p<=4;p++){const m=l[(u+(this.wheelDelta>0?p:-p)+4)%4];if(this.hasSlotWeapon(e,m)){this.switchSlot(e,m);break}}this.wheelDelta=0}const a=an(e),c=a?Me[a]:null;this.justClickedRight&&(this.justClickedRight=!1,c!=null&&c.scopeZooms&&c.scopeZooms.length>0?this.scopeLevel=(this.scopeLevel+1)%(c.scopeZooms.length+1):this.scopeLevel=0),c!=null&&c.scopeZooms||(this.scopeLevel=0);const h=this.scopeLevel===0||!(c!=null&&c.scopeZooms)?78:78/c.scopeZooms[this.scopeLevel-1];t.fov+=(h-t.fov)*Math.min(1,s*18),t.updateProjectionMatrix();let d=!1;if(e.alive){e.crouch=this.keys.has("ControlLeft")||this.keys.has("KeyC");const l=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");let u=0,p=0;r&&!this.shopOpen&&(this.keys.has("KeyW")&&(p-=1),this.keys.has("KeyS")&&(p+=1),this.keys.has("KeyA")&&(u-=1),this.keys.has("KeyD")&&(u+=1));const m=Math.hypot(u,p);m>0&&(u/=m,p/=m,d=!0,e.healUntil>0&&(e.healUntil=0));const _=5.4*((c==null?void 0:c.moveSpeedMult)??1),g=e.crouch?.54:l?.62:this.scopeLevel>0?.55:1,f=_*g,E=Math.sin(e.yaw),b=Math.cos(e.yaw),v=(u*b+p*E)*f,P=(-u*E+p*b)*f,T=this.grounded?16:5;e.vx+=(v-e.vx)*Math.min(1,s*T),e.vz+=(P-e.vz)*Math.min(1,s*T),r&&!this.shopOpen&&this.grounded&&this.keys.has("Space")&&(e.vy=8.1,this.grounded=!1);const A={x:e.x,y:e.y,z:e.z},R={x:e.vx,y:e.vy,z:e.vz},S=e.crouch?1.15:1.75,y=n.resolveMovement(A,R,.42,S,s);e.x=A.x,e.y=A.y,e.z=A.z,e.vx=R.x,e.vy=R.y,e.vz=R.z,this.grounded=y.grounded;const C=performance.now()/1e3;e.healUntil>0&&C>=e.healUntil&&(e.healUntil=0,e.medkits>0&&e.hp<e.maxHp&&(e.medkits-=1,e.hp=Math.min(e.maxHp,e.hp+qe.MEDKIT_HEAL_HP))),o&&!this.shopOpen&&this.pointerLocked&&c&&(c.automatic?this.mouseDown:this.justClickedLeft)&&this.callbacks.onAttackTriggered(this.scopeLevel>0,d),this.justClickedLeft=!1;const O=e.crouch?1.05:1.56;t.up.set(0,1,0),t.position.set(e.x,e.y+O,e.z),t.rotation.set(e.pitch,e.yaw,0,"YXZ")}return{isMoving:d}}hasSlotWeapon(e,t){return t===1?e.primaryId!==null:t===2?e.secondaryId!==null:t===3?!0:t===4?e.grenades.length>0:!1}switchSlot(e,t){this.hasSlotWeapon(e,t)&&(t===4&&e.activeSlot===4&&e.grenades.length>1?e.activeGrenadeIdx=(e.activeGrenadeIdx+1)%e.grenades.length:t!==e.activeSlot&&(this.lastSlot=e.activeSlot,e.activeSlot=t,e.reloadingUntil=0,this.scopeLevel=0),this.callbacks.onSlotChange(e.activeSlot))}}class ng{constructor(){I(this,"root",new Xt);I(this,"weaponGroup",new Xt);I(this,"currentId",null);I(this,"recoilOffset",0);I(this,"swingAnim",0);I(this,"bobPhase",0);I(this,"muzzleLight",new B0(16758605,0,7));this.root.add(this.weaponGroup),this.muzzleLight.position.set(.22,-.1,-.8),this.root.add(this.muzzleLight)}setWeapon(e){if(e===this.currentId||(this.currentId=e,this.weaponGroup.clear(),!e))return;const t=Me[e],n=new Ee({color:t.color,roughness:.4,metalness:.6}),s=new Ee({color:1579035,roughness:.55,metalness:.4}),r=new Ee({color:2565930,roughness:.85});if(t.kind==="shield"){const m=new Pe(new nt(.62,.92,.06),n);m.position.set(-.08,-.18,-.58);const _=new Pe(new nt(.42,.16,.07),new Ee({color:8246268,transparent:!0,opacity:.35,roughness:.1}));_.position.set(-.08,.08,-.58);const g=new Pe(new nt(.66,.06,.07),new Ee({color:15381256,roughness:.5}));g.position.set(-.08,-.05,-.58),this.weaponGroup.add(m,_,g);return}if(t.kind==="melee"){const m=new Pe(new nt(.04,.14,.04),s);m.position.set(.24,-.24,-.42);const _=e==="machete"?.44:.26,g=new Pe(new nt(.015,_,.055),new Ee({color:t.color,roughness:.25,metalness:.85}));g.position.set(.24,-.24+_*.5+.06,-.44),g.rotation.x=-.35;const f=new Pe(new nt(.08,.08,.12),r);f.position.set(.24,-.27,-.38),this.weaponGroup.add(m,g,f);return}if(t.kind==="grenade"){const m=new Pe(new as(.065,12,10),n);m.scale.set(.85,1.15,.85),m.position.set(.22,-.2,-.44);const _=new Pe(new Un(.024,.024,.04,8),s);_.position.set(.22,-.12,-.44);const g=new Pe(new nt(.09,.08,.12),r);g.position.set(.24,-.24,-.39),this.weaponGroup.add(m,_,g);return}const o=t.slot===1,a=t.kind==="sniper"?.78:t.kind==="lmg"?.66:o?.56:.26,c=t.kind==="lmg"?.095:o?.068:.048,h=t.kind==="lmg"?.11:o?.08:.065,d=new Pe(new nt(c,h,a*.62),n);d.position.set(.24,-.2,-.46);const l=new Pe(new Un(.014,.016,a*.55,8),s);l.rotation.x=Math.PI/2,l.position.set(.24,-.185,-.46-a*.42);const u=new Pe(new nt(.042,.12,.05),s);if(u.position.set(.24,-.28,-.36),u.rotation.x=.22,this.weaponGroup.add(d,l,u),t.kind==="sniper"){const m=new Pe(new Un(.022,.022,.24,10),s);m.rotation.x=Math.PI/2,m.position.set(.24,-.125,-.48),this.weaponGroup.add(m)}else if(t.kind==="lmg"){const m=new Pe(new nt(.11,.12,.12),new Ee({color:3560212,roughness:.6}));m.position.set(.24,-.28,-.5),this.weaponGroup.add(m)}else if(o){const m=new Pe(new nt(.036,.14,.065),s);m.position.set(.24,-.28,-.52),m.rotation.x=-.18,this.weaponGroup.add(m)}const p=new Pe(new nt(.08,.08,.11),r);p.position.set(.24,-.29,-.35),this.weaponGroup.add(p)}triggerFire(e=!1){e?this.swingAnim=1:(this.recoilOffset=Math.min(.14,this.recoilOffset+.065),this.muzzleLight.intensity=3.5)}update(e,t,n,s){this.root.visible=!s,this.recoilOffset=Math.max(0,this.recoilOffset-e*.55),this.swingAnim=Math.max(0,this.swingAnim-e*4.5),this.muzzleLight.intensity=Math.max(0,this.muzzleLight.intensity-e*42),t?this.bobPhase+=e*10:this.bobPhase+=e*1.5;const r=t?Math.cos(this.bobPhase)*.012:0,o=t?Math.abs(Math.sin(this.bobPhase))*.014:Math.sin(this.bobPhase)*.003,a=n?-.16:0,c=n?.55:0,h=Math.sin(this.swingAnim*Math.PI)*-.18,d=Math.sin(this.swingAnim*Math.PI)*-.9;this.weaponGroup.position.set(r,o+a,this.recoilOffset+h),this.weaponGroup.rotation.set(this.recoilOffset*1.6+d,0,c)}}const Oc=new Map;function ut(i,e,t=1){const n=document.createElement("canvas");n.width=i,n.height=i;const s=n.getContext("2d");e(s,i);const r=new Ll(n);return r.wrapS=ss,r.wrapT=ss,r.repeat.set(t,t),r.colorSpace=Lt,r}function mn(i,e,t=.05,n=4){for(let s=0;s<e;s+=n)for(let r=0;r<e;r+=n){const o=Math.floor(Math.random()*255);i.fillStyle=`rgba(${o},${o},${o},${t})`,i.fillRect(r,s,n,n)}}function Fc(i,e=!1,t=1){const n=`${i}_${e}_${t}`,s=Oc.get(n);if(s)return s;let r;switch(i){case"marble":{const o=ut(256,(a,c)=>{a.fillStyle="#e7e5e0",a.fillRect(0,0,c,c),a.strokeStyle="#cbc6bc",a.lineWidth=3;for(let h=0;h<=c;h+=64)a.beginPath(),a.moveTo(h,0),a.lineTo(h,c),a.stroke(),a.beginPath(),a.moveTo(0,h),a.lineTo(c,h),a.stroke();a.strokeStyle="rgba(160,155,145,0.22)",a.lineWidth=2;for(let h=0;h<10;h++)a.beginPath(),a.moveTo(Math.random()*c,Math.random()*c),a.bezierCurveTo(Math.random()*c,Math.random()*c,Math.random()*c,Math.random()*c,Math.random()*c,Math.random()*c),a.stroke()});r=new Ee({map:o,roughness:.35,metalness:.08});break}case"mall_wall":{const o=ut(256,(a,c)=>{a.fillStyle="#f3efe6",a.fillRect(0,0,c,c),a.fillStyle="#d6c5a3",a.fillRect(0,c-28,c,28),a.fillStyle="#e4d8c0",a.fillRect(0,0,c,14),mn(a,c,.03)});r=new Ee({map:o,roughness:.65});break}case"storefront":{const o=ut(256,(a,c)=>{a.fillStyle="#2d3a4b",a.fillRect(0,0,c,c),a.fillStyle="#c89b52",a.fillRect(0,0,c,32),a.fillStyle="#475970",a.fillRect(16,48,c-32,c-64)});r=new Ee({map:o,roughness:.45,metalness:.25});break}case"escalator":{const o=ut(256,(a,c)=>{a.fillStyle="#4b5563",a.fillRect(0,0,c,c);for(let h=0;h<c;h+=16)a.fillStyle=h%32===0?"#6b7280":"#374151",a.fillRect(0,h,c,12),a.fillStyle="#eab308",a.fillRect(0,h,10,12),a.fillRect(c-10,h,10,12)});r=new Ee({map:o,roughness:.5,metalness:.55});break}case"hospital_floor":{const o=ut(256,(a,c)=>{a.fillStyle="#dce9ec",a.fillRect(0,0,c,c),a.fillStyle="#cbe0e5",a.fillRect(0,0,c/2,c/2),a.fillRect(c/2,c/2,c/2,c/2),mn(a,c,.025)});r=new Ee({map:o,roughness:.4,metalness:.05});break}case"hospital_wall":{const o=ut(256,(a,c)=>{a.fillStyle="#f1f5f9",a.fillRect(0,0,c,c),a.fillStyle="#7dd3c8",a.fillRect(0,c*.58,c,16),a.fillStyle="#d5ece9",a.fillRect(0,c*.64,c,c*.36)});r=new Ee({map:o,roughness:.6});break}case"medical_red":{r=new Ee({color:13187899,roughness:.45,metalness:.15});break}case"grass":{const o=ut(256,(a,c)=>{a.fillStyle="#4e7a3b",a.fillRect(0,0,c,c);for(let h=0;h<900;h++)a.fillStyle=Math.random()>.5?"#5f8f45":"#3d642e",a.fillRect(Math.random()*c,Math.random()*c,4,8)});r=new Ee({map:o,roughness:.92});break}case"dirt":{const o=ut(256,(a,c)=>{a.fillStyle="#8b6f47",a.fillRect(0,0,c,c);for(let h=0;h<600;h++)a.fillStyle=Math.random()>.5?"#7a5f3b":"#9c8057",a.fillRect(Math.random()*c,Math.random()*c,6,6)});r=new Ee({map:o,roughness:.95});break}case"water":{r=new Ee({color:2849435,roughness:.2,metalness:.35,transparent:!0,opacity:.78});break}case"rock":{const o=ut(256,(a,c)=>{a.fillStyle="#6f6c65",a.fillRect(0,0,c,c);for(let h=0;h<400;h++)a.fillStyle=Math.random()>.5?"#595650":"#85827a",a.fillRect(Math.random()*c,Math.random()*c,14,10)});r=new Ee({map:o,roughness:.9});break}case"wood":{const o=ut(256,(a,c)=>{a.fillStyle="#926339",a.fillRect(0,0,c,c),a.strokeStyle="#6b4523",a.lineWidth=3;for(let h=0;h<c;h+=32)a.beginPath(),a.moveTo(0,h),a.lineTo(c,h),a.stroke();mn(a,c,.06)});r=new Ee({map:o,roughness:.82});break}case"crate":{const o=ut(256,(a,c)=>{a.fillStyle="#a47542",a.fillRect(0,0,c,c),a.strokeStyle="#664321",a.lineWidth=14,a.strokeRect(7,7,c-14,c-14),a.beginPath(),a.moveTo(14,14),a.lineTo(c-14,c-14),a.moveTo(c-14,14),a.lineTo(14,c-14),a.stroke()});r=new Ee({map:o,roughness:.8});break}case"office_carpet":{const o=ut(256,(a,c)=>{a.fillStyle="#334155",a.fillRect(0,0,c,c),a.strokeStyle="#3f5069",a.lineWidth=2;for(let h=0;h<c;h+=32)a.beginPath(),a.moveTo(h,0),a.lineTo(h,c),a.stroke();mn(a,c,.04)});r=new Ee({map:o,roughness:.88});break}case"office_wall":{const o=ut(256,(a,c)=>{a.fillStyle="#e2e8f0",a.fillRect(0,0,c,c),a.fillStyle="#0ea5e9",a.fillRect(0,22,c,10),a.fillStyle="#94a3b8",a.fillRect(0,c-18,c,18)});r=new Ee({map:o,roughness:.55});break}case"server_rack":{const o=ut(256,(a,c)=>{a.fillStyle="#0f172a",a.fillRect(0,0,c,c);for(let h=12;h<c-12;h+=22)a.fillStyle="#1e293b",a.fillRect(14,h,c-28,14),a.fillStyle=Math.random()>.3?"#22c55e":"#38bdf8",a.fillRect(24,h+4,8,6),a.fillStyle="#38bdf8",a.fillRect(38,h+4,8,6)});r=new Ee({map:o,roughness:.4,metalness:.55});break}case"glass":{r=new Ee({color:9684477,roughness:.1,metalness:.2,transparent:!0,opacity:t<1?t:.34});break}case"asphalt":{const o=ut(256,(a,c)=>{a.fillStyle="#2d3138",a.fillRect(0,0,c,c),mn(a,c,.08,3),a.fillStyle="#eab308",a.fillRect(c/2-5,16,10,64),a.fillRect(c/2-5,144,10,64)});r=new Ee({map:o,roughness:.9});break}case"sidewalk":{const o=ut(256,(a,c)=>{a.fillStyle="#9ca3af",a.fillRect(0,0,c,c),a.strokeStyle="#6b7280",a.lineWidth=3,a.strokeRect(0,0,c,c),mn(a,c,.05)});r=new Ee({map:o,roughness:.85});break}case"brick":{const o=ut(256,(a,c)=>{a.fillStyle="#8c4a38",a.fillRect(0,0,c,c),a.strokeStyle="#c4b8ab",a.lineWidth=3;for(let h=0;h<c;h+=32){a.beginPath(),a.moveTo(0,h),a.lineTo(c,h),a.stroke();const d=h/32%2===0?0:32;for(let l=d;l<c;l+=64)a.beginPath(),a.moveTo(l,h),a.lineTo(l,h+32),a.stroke()}});r=new Ee({map:o,roughness:.85});break}case"concrete":{const o=ut(256,(a,c)=>{a.fillStyle="#73787e",a.fillRect(0,0,c,c),mn(a,c,.07,4)});r=new Ee({map:o,roughness:.88});break}case"dark_concrete":{const o=ut(256,(a,c)=>{a.fillStyle="#474c52",a.fillRect(0,0,c,c),mn(a,c,.08,4)});r=new Ee({map:o,roughness:.9});break}case"metal":{const o=ut(256,(a,c)=>{a.fillStyle="#52606d",a.fillRect(0,0,c,c),a.strokeStyle="#334155",a.lineWidth=4,a.strokeRect(4,4,c-8,c-8),mn(a,c,.05)});r=new Ee({map:o,roughness:.45,metalness:.6});break}case"container_blue":{r=new Ee({color:1920728,roughness:.55,metalness:.45});break}case"container_red":{r=new Ee({color:12131356,roughness:.55,metalness:.45});break}case"container_yellow":{r=new Ee({color:13273604,roughness:.55,metalness:.35});break}case"bus_blue":{r=new Ee({color:2450411,roughness:.4,metalness:.35});break}case"hazard":{const o=ut(256,(a,c)=>{a.fillStyle="#eab308",a.fillRect(0,0,c,c),a.fillStyle="#18181b";for(let h=-c;h<c*2;h+=48)a.beginPath(),a.moveTo(h,0),a.lineTo(h+24,0),a.lineTo(h-c+24,c),a.lineTo(h-c,c),a.closePath(),a.fill()});r=new Ee({map:o,roughness:.65});break}case"foliage":{r=new Ee({color:2972199,roughness:.9});break}case"roof":{r=new Ee({color:3883602,roughness:.75});break}default:{r=new Ee({color:8421504,roughness:.7});break}}return e&&(r=r.clone(),r.transparent=!0,r.opacity=t),Oc.set(n,r),r}function ig(i,e,t){const n=i.w/2,s=i.d/2,r=i.x-n,o=i.x+n,a=i.z-s,c=i.z+s;if(e<r||e>o||t<a||t>c)return null;let h=0;switch(i.dir){case"N":h=(c-t)/i.d;break;case"S":h=(t-a)/i.d;break;case"E":h=(e-r)/i.w;break;case"W":h=(o-e)/i.w;break}return h=Math.max(0,Math.min(1,h)),i.yStart+(i.yEnd-i.yStart)*h}function sg(i,e,t,n,s,r,o,a){let c=0,h=a,d=0,l=0,u=0;if(Math.abs(n)<1e-8){if(i<o.minX||i>o.maxX)return null}else{const p=1/n;let m=(o.minX-i)*p,_=(o.maxX-i)*p,g=-1;if(m>_){const f=m;m=_,_=f,g=1}if(m>c&&(c=m,d=g,l=0,u=0),_<h&&(h=_),c>h)return null}if(Math.abs(s)<1e-8){if(e<o.minY||e>o.maxY)return null}else{const p=1/s;let m=(o.minY-e)*p,_=(o.maxY-e)*p,g=-1;if(m>_){const f=m;m=_,_=f,g=1}if(m>c&&(c=m,d=0,l=g,u=0),_<h&&(h=_),c>h)return null}if(Math.abs(r)<1e-8){if(t<o.minZ||t>o.maxZ)return null}else{const p=1/r;let m=(o.minZ-t)*p,_=(o.maxZ-t)*p,g=-1;if(m>_){const f=m;m=_,_=f,g=1}if(m>c&&(c=m,d=0,l=0,u=g),_<h&&(h=_),c>h)return null}return c<0||c>a?null:{dist:c,normal:{x:d,y:l,z:u}}}function rg(i){const e=new Xt,t=[],n=new O0(i.ambientColor,2501171,i.ambientIntensity);e.add(n);const s=new zc(i.sunColor,i.sunIntensity);s.position.set(35,65,28),s.castShadow=!1,e.add(s);const r=new zc(10863871,.35);r.position.set(-40,28,-30),e.add(r);for(const l of i.boxes){const u=new nt(l.w,l.h,l.d),p=Fc(l.mat,l.transparent??!1,l.opacity??1),m=new Pe(u,p);m.position.set(l.x,l.y+l.h/2,l.z),e.add(m);const _=l.collidable??!0,g=l.blocksBullets??!0,f=l.blocksVision??!l.transparent;(_||g||f)&&t.push({minX:l.x-l.w/2,maxX:l.x+l.w/2,minY:l.y,maxY:l.y+l.h,minZ:l.z-l.d/2,maxZ:l.z+l.d/2,blocksBullets:g,blocksVision:f,collidable:_})}for(const l of i.ramps){const u=Math.max(8,Math.ceil(Math.abs(l.yEnd-l.yStart)*3.5)),p=Fc(l.mat),m=new Xt,_=l.yEnd-l.yStart,g=.25;for(let f=0;f<u;f++){const E=f/u,b=(f+1)/u,v=(E+b)*.5,P=l.yStart+_*v;let T=l.w,A=l.d,R=l.x,S=l.z;l.dir==="N"?(A=l.d/u+.04,S=l.z+l.d/2-l.d*v):l.dir==="S"?(A=l.d/u+.04,S=l.z-l.d/2+l.d*v):l.dir==="E"?(T=l.w/u+.04,R=l.x-l.w/2+l.w*v):(T=l.w/u+.04,R=l.x+l.w/2-l.w*v);const y=new Pe(new nt(T,g,A),p);y.position.set(R,P-g/2,S),m.add(y),f%2===0&&t.push({minX:R-T/2,maxX:R+T/2,minY:P-.5,maxY:P-.02,minZ:S-A/2,maxZ:S+A/2,blocksBullets:!0,blocksVision:!0,collidable:!1})}e.add(m)}for(const l of i.bushes){const u=new Ee({color:l.color??3107625,roughness:.92,transparent:!0,opacity:.88}),p=new pr(l.radius,1),m=new Pe(p,u);m.scale.set(1,l.height/(l.radius*2),1),m.position.set(l.x,l.y+l.height*.45,l.z),e.add(m)}const o=new Un(.85,.95,.06,16),a=new Ee({color:16096779,emissive:7877903,roughness:.4,metalness:.5});for(const l of i.cashStashes){const u=new Pe(o,a);u.position.set(l.x,l.y+.03,l.z),e.add(u)}const c=(l,u,p,m,_)=>{u.y+=-22.5*_,l.x+=u.x*_;for(const v of t)if(v.collidable&&!(l.y+m<=v.minY+.05||l.y>=v.maxY-.46)&&!(l.z+p<=v.minZ||l.z-p>=v.maxZ)&&l.x+p>v.minX&&l.x-p<v.maxX){if(u.x>0)l.x=v.minX-p;else if(u.x<0)l.x=v.maxX+p;else{const P=Math.abs(l.x+p-v.minX),T=Math.abs(v.maxX-(l.x-p));l.x=P<T?v.minX-p:v.maxX+p}u.x=0}l.z+=u.z*_;for(const v of t)if(v.collidable&&!(l.y+m<=v.minY+.05||l.y>=v.maxY-.46)&&!(l.x+p<=v.minX||l.x-p>=v.maxX)&&l.z+p>v.minZ&&l.z-p<v.maxZ){if(u.z>0)l.z=v.minZ-p;else if(u.z<0)l.z=v.maxZ+p;else{const P=Math.abs(l.z+p-v.minZ),T=Math.abs(v.maxZ-(l.z-p));l.z=P<T?v.minZ-p:v.maxZ+p}u.z=0}l.x=Math.max(i.bounds.minX+p,Math.min(i.bounds.maxX-p,l.x)),l.z=Math.max(i.bounds.minZ+p,Math.min(i.bounds.maxZ-p,l.z));const f=l.y;l.y+=u.y*_;let E=!1,b=-1/0;for(const v of i.ramps){const P=ig(v,l.x,l.z);P!==null&&f>=P-.7&&l.y<=P+.35&&u.y<=3&&P>b&&(b=P)}b>-1/0&&(l.y=b,u.y<0&&(u.y=0),E=!0);for(const v of t)v.collidable&&(l.x+p<=v.minX+.02||l.x-p>=v.maxX-.02||l.z+p<=v.minZ+.02||l.z-p>=v.maxZ-.02||(u.y<=0&&f>=v.maxY-.48&&l.y<=v.maxY?(l.y=v.maxY,u.y=0,E=!0):u.y>0&&f+m<=v.minY+.15&&l.y+m>v.minY&&(l.y=v.minY-m,u.y=0)));return l.y<-15&&(l.y=.5,u.y=0,E=!0),{grounded:E}},h=(l,u,p,m)=>{let _=p,g=!1,f={x:0,y:1,z:0};for(const E of t){if(m==="bullet"&&!E.blocksBullets||m==="vision"&&!E.blocksVision)continue;const b=sg(l.x,l.y,l.z,u.x,u.y,u.z,E,_);b&&b.dist<_&&(_=b.dist,f=b.normal,g=!0)}return{hit:g,dist:_,point:{x:l.x+u.x*_,y:l.y+u.y*_,z:l.z+u.z*_},normal:f}},d=(l,u,p)=>{if(p.length===0)return!1;const m=u.x-l.x,_=u.y-l.y,g=u.z-l.z,f=m*m+_*_+g*g;if(f<1e-6)return!1;for(const E of p){const b=Math.max(0,Math.min(1,((E.x-l.x)*m+(E.y+1.2-l.y)*_+(E.z-l.z)*g)/f)),v=l.x+m*b-E.x,P=l.y+_*b-(E.y+1.2),T=l.z+g*b-E.z,A=E.radius*.85;if(v*v+P*P+T*T<=A*A)return!0}return!1};return{def:i,group:e,aabbs:t,ramps:i.ramps,resolveMovement:c,raycast:h,isVisionBlockedBySmoke:d}}function Fi(i,e,t,n,s,r,o,a,c=1.2){const h=t-e,d=s-n,l=(e+t)/2,u=(n+s)/2;i.push({x:l,y:r,z:n-c/2,w:h+c*2,h:o,d:c,mat:a},{x:l,y:r,z:s+c/2,w:h+c*2,h:o,d:c,mat:a},{x:e-c/2,y:r,z:u,w:c,h:o,d,mat:a},{x:t+c/2,y:r,z:u,w:c,h:o,d,mat:a})}function ag(){const i=[],e=[];return i.push({x:0,y:-.5,z:0,w:90,h:.5,d:78,mat:"sidewalk"},{x:0,y:.02,z:0,w:22,h:.06,d:76,mat:"asphalt",collidable:!1}),Fi(i,-45,45,-39,39,0,12,"brick",1.4),i.push({x:-3.2,y:0,z:1.5,w:3.2,h:2.9,d:11.5,mat:"bus_blue"},{x:5.5,y:0,z:-8,w:3.8,h:1.25,d:1.2,mat:"concrete"},{x:5.5,y:0,z:10,w:3.8,h:1.25,d:1.2,mat:"concrete"},{x:-5.5,y:0,z:-17,w:2.2,h:1.55,d:4.4,mat:"container_yellow"},{x:4.5,y:0,z:20,w:2.2,h:1.55,d:4.4,mat:"container_yellow"},{x:0,y:0,z:30,w:8.5,h:2.6,d:1.4,mat:"concrete"},{x:0,y:0,z:-30,w:8.5,h:2.6,d:1.4,mat:"concrete"}),i.push({x:0,y:4.3,z:-4,w:32,h:.35,d:4.8,mat:"concrete"},{x:0,y:4.65,z:-6.3,w:24,h:1.05,d:.25,mat:"metal"},{x:0,y:4.65,z:-1.7,w:24,h:1.05,d:.25,mat:"metal"},{x:0,y:4.65,z:-4,w:1.8,h:1.4,d:1.6,mat:"hazard"}),e.push({x:-15.5,z:4.5,w:3.8,d:12.6,yStart:0,yEnd:4.65,dir:"N",mat:"concrete"},{x:15.5,z:-12.5,w:3.8,d:12.6,yStart:0,yEnd:4.65,dir:"S",mat:"concrete"}),i.push({x:-13,y:0,z:-13,w:1,h:8.5,d:12,mat:"brick"},{x:-13,y:0,z:13,w:1,h:8.5,d:12,mat:"brick"},{x:-26,y:0,z:0,w:6.5,h:1.3,d:2.2,mat:"wood"},{x:-34,y:0,z:12,w:4.5,h:3.2,d:4.5,mat:"brick"},{x:-34,y:0,z:-12,w:4.5,h:3.2,d:4.5,mat:"brick"},{x:-24,y:0,z:18,w:3,h:1.4,d:2.2,mat:"crate"},{x:-24,y:0,z:-18,w:3,h:1.4,d:2.2,mat:"crate"},{x:-19,y:4.3,z:-4,w:10,h:.35,d:10,mat:"concrete"},{x:-23.8,y:4.65,z:-4,w:.3,h:1.1,d:10,mat:"brick"}),i.push({x:13,y:0,z:13,w:1,h:8.5,d:12,mat:"concrete"},{x:13,y:0,z:-13,w:1,h:8.5,d:12,mat:"concrete"},{x:26,y:0,z:0,w:3.2,h:3,d:9,mat:"container_red"},{x:35,y:0,z:-14,w:6.5,h:2.8,d:3,mat:"container_blue"},{x:35,y:0,z:14,w:6.5,h:2.8,d:3,mat:"container_blue"},{x:24,y:0,z:18,w:4,h:1.35,d:1.2,mat:"hazard"},{x:24,y:0,z:-18,w:4,h:1.35,d:1.2,mat:"hazard"},{x:38,y:0,z:0,w:2.5,h:1.5,d:2.5,mat:"crate"},{x:19,y:4.3,z:-4,w:10,h:.35,d:10,mat:"concrete"}),{id:"downtown",name:"市區街道",englishName:"Metro Downtown",sizeLabel:"90×78m · 經典CS城鎮",description:"中央主幹道廢棄公車與路障、橫跨馬路的人行天橋、街邊咖啡廳與東側工地後巷，全武器均衡競技。",tacticalTip:"人行天橋可俯瞰整條主幹道，但無頂部掩蔽；利用公車與咖啡廳進行多線夾擊！",accentColor:"#f97316",bounds:{minX:-45,maxX:45,minZ:-39,maxZ:39},skyColor:10405352,fogColor:13228003,fogNear:50,fogFar:130,sunColor:16772822,sunIntensity:1.15,ambientColor:15660287,ambientIntensity:.85,indoor:!1,boxes:i,ramps:e,bushes:[],spawns:{red:[{x:-7,y:.1,z:34.5},{x:-3.5,y:.1,z:34.5},{x:0,y:.1,z:34.5},{x:3.5,y:.1,z:34.5},{x:7,y:.1,z:34.5}],blue:[{x:-7,y:.1,z:-34.5},{x:-3.5,y:.1,z:-34.5},{x:0,y:.1,z:-34.5},{x:3.5,y:.1,z:-34.5},{x:7,y:.1,z:-34.5}]},cashStashes:[{x:2.5,y:0,z:1.5},{x:0,y:4.65,z:-4},{x:-28,y:0,z:4},{x:32,y:0,z:0},{x:-4,y:0,z:-12}],waypoints:[{id:0,x:0,y:0,z:34,links:[1,2,3],tag:"spawn_red"},{id:1,x:-24,y:0,z:26,links:[0,4,10]},{id:2,x:4,y:0,z:15,links:[0,5,1,3]},{id:3,x:28,y:0,z:26,links:[0,6]},{id:4,x:-28,y:0,z:0,links:[1,7,5],tag:"cash"},{id:5,x:4,y:0,z:0,links:[2,8,4,6],tag:"mid"},{id:6,x:32,y:0,z:0,links:[3,9,5],tag:"cash"},{id:7,x:-24,y:0,z:-26,links:[4,13]},{id:8,x:4,y:0,z:-15,links:[5,13,7,9]},{id:9,x:28,y:0,z:-26,links:[6,13,12]},{id:10,x:-15.5,y:2.3,z:4.5,links:[1,11]},{id:11,x:0,y:4.65,z:-4,links:[10,12],tag:"high"},{id:12,x:15.5,y:2.3,z:-12.5,links:[11,9]},{id:13,x:0,y:0,z:-34,links:[7,8,9],tag:"spawn_blue"}]}}function og(){const i=[],e=[];return i.push({x:0,y:-.5,z:0,w:84,h:.5,d:74,mat:"hospital_floor"}),Fi(i,-42,42,-37,37,0,9.5,"hospital_wall",1.2),i.push({x:-8.5,y:0,z:-11,w:.8,h:4.4,d:14,mat:"hospital_wall"},{x:-8.5,y:0,z:11,w:.8,h:4.4,d:14,mat:"hospital_wall"},{x:8.5,y:0,z:-11,w:.8,h:4.4,d:14,mat:"hospital_wall"},{x:8.5,y:0,z:11,w:.8,h:4.4,d:14,mat:"hospital_wall"}),i.push({x:0,y:0,z:0,w:4.2,h:1.3,d:4.2,mat:"hospital_wall"},{x:-3.8,y:0,z:12,w:2.2,h:1.15,d:1.2,mat:"medical_red"},{x:3.8,y:0,z:-12,w:2.2,h:1.15,d:1.2,mat:"medical_red"},{x:0,y:0,z:23,w:5.5,h:1.35,d:1.6,mat:"hospital_wall"},{x:0,y:0,z:-23,w:5.5,h:1.35,d:1.6,mat:"hospital_wall"}),i.push({x:-25,y:0,z:-18,w:18,h:4.4,d:.7,mat:"hospital_wall"},{x:-25,y:0,z:0,w:16,h:4.4,d:.7,mat:"hospital_wall"},{x:-25,y:0,z:18,w:18,h:4.4,d:.7,mat:"hospital_wall"},{x:-25,y:0,z:-9,w:.7,h:4.4,d:11,mat:"hospital_wall"},{x:-25,y:0,z:9,w:.7,h:4.4,d:11,mat:"hospital_wall"},{x:-17,y:0,z:-10,w:2.6,h:1,d:1.3,mat:"metal"},{x:-33,y:0,z:-9,w:2.6,h:1,d:1.3,mat:"metal"},{x:-17,y:0,z:10,w:2.6,h:1,d:1.3,mat:"metal"},{x:-33,y:0,z:9,w:2.6,h:1,d:1.3,mat:"metal"},{x:-35,y:0,z:25,w:4.2,h:1.8,d:2.2,mat:"medical_red"},{x:-35,y:0,z:-25,w:4.2,h:1.8,d:2.2,mat:"medical_red"}),i.push({x:25,y:.02,z:0,w:16,h:.1,d:16,mat:"grass",collidable:!1},{x:25,y:0,z:0,w:4.5,h:1.15,d:4.5,mat:"rock"},{x:20,y:0,z:-5,w:1.6,h:1.3,d:1.6,mat:"rock"},{x:30,y:0,z:5,w:1.6,h:1.3,d:1.6,mat:"rock"},{x:18,y:0,z:16,w:1.2,h:2.2,d:7.5,mat:"office_wall"},{x:26,y:0,z:16,w:1.2,h:2.2,d:7.5,mat:"office_wall"},{x:34,y:0,z:16,w:1.2,h:2.2,d:7.5,mat:"office_wall"},{x:25,y:0,z:-18,w:20,h:4.4,d:.7,mat:"hospital_wall"},{x:16,y:0,z:-13,w:.4,h:3.8,d:7.5,mat:"glass",transparent:!0,opacity:.38,blocksVision:!1},{x:25,y:0,z:-13,w:3.4,h:1.15,d:1.8,mat:"metal"},{x:34,y:0,z:-13,w:2.2,h:2,d:2.2,mat:"metal"}),i.push({x:0,y:4.1,z:0,w:32,h:.35,d:9,mat:"hospital_floor"},{x:0,y:4.45,z:-4.4,w:17,h:1,d:.25,mat:"glass",transparent:!0,opacity:.42,blocksVision:!1},{x:0,y:4.45,z:4.4,w:17,h:1,d:.25,mat:"glass",transparent:!0,opacity:.42,blocksVision:!1},{x:0,y:4.45,z:0,w:3.5,h:1.2,d:2,mat:"hospital_wall"},{x:-12.5,y:4.1,z:0,w:7,h:.35,d:14,mat:"hospital_floor"},{x:12.5,y:4.1,z:0,w:7,h:.35,d:14,mat:"hospital_floor"}),e.push({x:-12.5,z:13,w:4.2,d:12.2,yStart:0,yEnd:4.45,dir:"N",mat:"concrete"},{x:12.5,z:-13,w:4.2,d:12.2,yStart:0,yEnd:4.45,dir:"S",mat:"concrete"}),i.push({x:-14,y:0,z:30,w:6,h:2.6,d:1,mat:"hospital_wall"},{x:14,y:0,z:30,w:6,h:2.6,d:1,mat:"hospital_wall"},{x:-14,y:0,z:-30,w:6,h:2.6,d:1,mat:"hospital_wall"},{x:14,y:0,z:-30,w:6,h:2.6,d:1,mat:"hospital_wall"}),{id:"hospital",name:"醫院",englishName:"Mercy Hospital",sizeLabel:"84×74m · 2層",description:"長距離門診主廊結合可穿行雙門病房、手術室、中庭花圃與 2F 空中護理走道。",tacticalTip:"中路長廊適合狙擊架槍，進攻時可丟煙霧彈或從病房區雙門繞背。",accentColor:"#14b8a6",bounds:{minX:-42,maxX:42,minZ:-37,maxZ:37},skyColor:13625584,fogColor:14478576,fogNear:45,fogFar:115,sunColor:16777215,sunIntensity:1,ambientColor:15136757,ambientIntensity:.92,indoor:!1,boxes:i,ramps:e,bushes:[{x:21,y:0,z:4,radius:1.4,height:1.3,color:3897924},{x:29,y:0,z:-4,radius:1.4,height:1.3,color:3897924}],spawns:{red:[{x:-6,y:.1,z:33},{x:-3,y:.1,z:33},{x:0,y:.1,z:33},{x:3,y:.1,z:33},{x:6,y:.1,z:33}],blue:[{x:-6,y:.1,z:-33},{x:-3,y:.1,z:-33},{x:0,y:.1,z:-33},{x:3,y:.1,z:-33},{x:6,y:.1,z:-33}]},cashStashes:[{x:0,y:0,z:3.5},{x:0,y:4.45,z:2.2},{x:-20,y:0,z:0},{x:25,y:0,z:4.5},{x:25,y:0,z:-13}],waypoints:[{id:0,x:0,y:0,z:32,links:[1,2,3],tag:"spawn_red"},{id:1,x:-20,y:0,z:25,links:[0,4,10]},{id:2,x:0,y:0,z:16,links:[0,5,10]},{id:3,x:22,y:0,z:25,links:[0,6]},{id:4,x:-32,y:0,z:6,links:[1,7]},{id:5,x:0,y:0,z:5,links:[2,8],tag:"mid"},{id:6,x:25,y:0,z:8,links:[3,9,5],tag:"cash"},{id:7,x:-32,y:0,z:-10,links:[4,13]},{id:8,x:0,y:0,z:-16,links:[5,11,14]},{id:9,x:25,y:0,z:-8,links:[6,15,11]},{id:10,x:-12.5,y:2.2,z:13,links:[1,2,12]},{id:11,x:12.5,y:2.2,z:-13,links:[8,9,12]},{id:12,x:0,y:4.45,z:0,links:[10,11],tag:"high"},{id:13,x:-20,y:0,z:-25,links:[7,14]},{id:14,x:0,y:0,z:-32,links:[8,13,15],tag:"spawn_blue"},{id:15,x:22,y:0,z:-25,links:[9,14]}]}}function cg(){const i=[],e=[],t=[];i.push({x:0,y:-.5,z:0,w:92,h:.5,d:84,mat:"grass"}),Fi(i,-46,46,-42,42,0,12,"rock",2),i.push({x:0,y:.02,z:0,w:90,h:.08,d:10,mat:"water",collidable:!1,blocksBullets:!1,blocksVision:!1}),i.push({x:0,y:.03,z:0,w:7,h:.06,d:80,mat:"dirt",collidable:!1},{x:28,y:.03,z:0,w:5,h:.06,d:74,mat:"dirt",collidable:!1}),i.push({x:0,y:1,z:0,w:8.5,h:.4,d:12,mat:"wood"},{x:-4.1,y:1.4,z:-2.5,w:.35,h:1.15,d:4.2,mat:"wood"},{x:4.1,y:1.4,z:2.5,w:.35,h:1.15,d:4.2,mat:"wood"},{x:-1.8,y:1.4,z:1.5,w:1.4,h:1.2,d:1.4,mat:"crate"},{x:1.8,y:1.4,z:-1.5,w:1.4,h:1.2,d:1.4,mat:"crate"}),e.push({x:0,z:9.5,w:8,d:7.2,yStart:0,yEnd:1.4,dir:"N",mat:"dirt"},{x:0,z:-9.5,w:8,d:7.2,yStart:0,yEnd:1.4,dir:"S",mat:"dirt"}),i.push({x:-33,y:0,z:0,w:22,h:4.5,d:24,mat:"rock"},{x:-33,y:4.5,z:0,w:21.6,h:.1,d:23.6,mat:"grass",collidable:!1},{x:-24,y:4.5,z:-4,w:2.4,h:1.5,d:3.6,mat:"rock"},{x:-24,y:4.5,z:5,w:2.4,h:1.35,d:3.2,mat:"rock"},{x:-35,y:4.5,z:0,w:4.5,h:2.2,d:4.5,mat:"wood"}),e.push({x:-33,z:19,w:7.5,d:14.5,yStart:0,yEnd:4.5,dir:"N",mat:"dirt"},{x:-33,z:-19,w:7.5,d:14.5,yStart:0,yEnd:4.5,dir:"S",mat:"dirt"},{x:-16,z:0,w:12.2,d:6.5,yStart:0,yEnd:4.5,dir:"W",mat:"rock"}),i.push({x:20,y:0,z:-4.5,w:.6,h:3.6,d:5,mat:"wood"},{x:20,y:0,z:4.5,w:.6,h:3.6,d:5,mat:"wood"},{x:34,y:0,z:0,w:.6,h:3.6,d:14,mat:"wood"},{x:24,y:0,z:-7,w:8,h:3.6,d:.6,mat:"wood"},{x:24,y:0,z:7,w:8,h:3.6,d:.6,mat:"wood"},{x:27,y:3.6,z:0,w:15,h:.4,d:15,mat:"roof"},{x:27,y:0,z:0,w:2.2,h:1.4,d:2.2,mat:"crate"},{x:38,y:0,z:15,w:2.6,h:1.6,d:2.6,mat:"crate"},{x:38,y:0,z:-15,w:2.6,h:1.6,d:2.6,mat:"crate"});const r=[[-12,22,4.2,2.6,3.2],[12,22,3.8,2.2,3.8],[-12,-22,4.2,2.6,3.2],[12,-22,3.8,2.2,3.8],[-14,11,3,1.8,2.5],[14,-11,3,1.8,2.5],[15,13,3.5,2,2.2],[-15,-13,3.5,2,2.2],[0,29,5.2,1.8,2],[0,-29,5.2,1.8,2]];for(const[h,d,l,u,p]of r)i.push({x:h,y:0,z:d,w:l,h:u,d:p,mat:"rock"});const o=[[-22,30],[22,30],[-22,-30],[22,-30],[10,6],[-10,-6],[36,26],[36,-26],[18,21],[18,-21],[-38,32],[-38,-32],[40,2],[40,-8]];for(const[h,d]of o)i.push({x:h,y:0,z:d,w:1.1,h:5.5,d:1.1,mat:"wood"},{x:h,y:5,z:d,w:4.8,h:2.6,d:4.8,mat:"foliage",collidable:!1});const a=[[12,0,16],[20,0,14],[32,0,18],[35,0,9],[12,0,-16],[20,0,-14],[32,0,-18],[35,0,-9],[-8,0,15],[8,0,-15],[-18,0,25],[16,0,-26],[-28,4.5,8],[-28,4.5,-8]];for(const[h,d,l]of a)t.push({x:h,y:d,z:l,radius:1.9,height:1.65});return{id:"jungle",name:"草原叢林",englishName:"Savanna Jungle",sizeLabel:"92×84m · 高低差戶外",description:"中央淺溪斷橋、西側 +4.5m 岩石高地瞭望台、東側叢林廢棄木屋與可蹲伏藏身的灌木叢。",tacticalTip:"高地視野極廣適合狙擊，過斷橋時善用煙霧彈，叢林草叢可蹲下埋伏。",accentColor:"#22c55e",bounds:{minX:-46,maxX:46,minZ:-42,maxZ:42},skyColor:8900331,fogColor:12049614,fogNear:52,fogFar:130,sunColor:16774084,sunIntensity:1.2,ambientColor:14677464,ambientIntensity:.85,indoor:!1,boxes:i,ramps:e,bushes:t,spawns:{red:[{x:-7,y:.1,z:36.5},{x:-3.5,y:.1,z:36.5},{x:0,y:.1,z:36.5},{x:3.5,y:.1,z:36.5},{x:7,y:.1,z:36.5}],blue:[{x:-7,y:.1,z:-36.5},{x:-3.5,y:.1,z:-36.5},{x:0,y:.1,z:-36.5},{x:3.5,y:.1,z:-36.5},{x:7,y:.1,z:-36.5}]},cashStashes:[{x:0,y:1.4,z:0},{x:-29,y:4.5,z:0},{x:27,y:0,z:4},{x:16,y:0,z:-15},{x:-16,y:0,z:15}],waypoints:[{id:0,x:0,y:0,z:36,links:[1,2,3],tag:"spawn_red"},{id:1,x:-33,y:0,z:29,links:[0,4]},{id:2,x:0,y:0,z:18,links:[0,5,1,3]},{id:3,x:28,y:0,z:26,links:[0,6]},{id:4,x:-33,y:4.5,z:0,links:[1,7,5],tag:"high"},{id:5,x:0,y:1.4,z:0,links:[2,8,4,6],tag:"cash"},{id:6,x:27,y:0,z:12,links:[3,9,5]},{id:7,x:-33,y:0,z:-29,links:[4,10]},{id:8,x:0,y:0,z:-18,links:[5,10,7,11]},{id:9,x:27,y:0,z:-12,links:[6,11,8],tag:"cash"},{id:10,x:0,y:0,z:-36,links:[7,8,11],tag:"spawn_blue"},{id:11,x:28,y:0,z:-26,links:[9,10]}]}}function lg(){const i=[],e=[];i.push({x:0,y:-.5,z:0,w:56,h:.5,d:52,mat:"marble"}),Fi(i,-28,28,-26,26,0,18.5,"mall_wall",1.2),i.push({x:0,y:18.2,z:0,w:58,h:.4,d:54,mat:"glass",transparent:!0,opacity:.3,blocksVision:!1});for(let o=1;o<=3;o++){const a=o*4.5,c=.35;i.push({x:0,y:a-c,z:-17.5,w:56,h:c,d:17,mat:"marble"}),i.push({x:0,y:a-c,z:17.5,w:56,h:c,d:17,mat:"marble"}),i.push({x:-14.5,y:a-c,z:0,w:9,h:c,d:18,mat:"marble"}),i.push({x:-26,y:a-c,z:0,w:4,h:c,d:18,mat:"marble"}),i.push({x:14.5,y:a-c,z:0,w:9,h:c,d:18,mat:"marble"}),i.push({x:26,y:a-c,z:0,w:4,h:c,d:18,mat:"marble"}),o<3?(i.push({x:0,y:a,z:-9.15,w:20,h:1.05,d:.25,mat:"glass",transparent:!0,opacity:.45,blocksVision:!1}),i.push({x:0,y:a,z:9.15,w:20,h:1.05,d:.25,mat:"glass",transparent:!0,opacity:.45,blocksVision:!1})):(i.push({x:-6.25,y:a,z:-9.15,w:7.5,h:1.05,d:.25,mat:"glass",transparent:!0,opacity:.45,blocksVision:!1}),i.push({x:6.25,y:a,z:-9.15,w:7.5,h:1.05,d:.25,mat:"glass",transparent:!0,opacity:.45,blocksVision:!1}),i.push({x:-6.25,y:a,z:9.15,w:7.5,h:1.05,d:.25,mat:"glass",transparent:!0,opacity:.45,blocksVision:!1}),i.push({x:6.25,y:a,z:9.15,w:7.5,h:1.05,d:.25,mat:"glass",transparent:!0,opacity:.45,blocksVision:!1})),i.push({x:-10.15,y:a,z:0,w:.25,h:1.05,d:18,mat:"glass",transparent:!0,opacity:.45,blocksVision:!1}),i.push({x:10.15,y:a,z:0,w:.25,h:1.05,d:18,mat:"glass",transparent:!0,opacity:.45,blocksVision:!1});const h=(o-1)*4.5,d=o*4.5;e.push({x:-21.5,z:0,w:4.6,d:17.5,yStart:h,yEnd:d,dir:o%2===1?"N":"S",mat:"escalator"}),e.push({x:21.5,z:0,w:4.6,d:17.5,yStart:h,yEnd:d,dir:o%2===1?"S":"N",mat:"escalator"})}i.push({x:0,y:13.5-.35,z:0,w:5.2,h:.35,d:18.4,mat:"metal"}),i.push({x:-2.5,y:13.5,z:0,w:.25,h:1,d:18,mat:"glass",transparent:!0,opacity:.45,blocksVision:!1}),i.push({x:2.5,y:13.5,z:0,w:.25,h:1,d:18,mat:"glass",transparent:!0,opacity:.45,blocksVision:!1}),i.push({x:0,y:13.5,z:0,w:1.6,h:1.35,d:2.2,mat:"storefront"}),i.push({x:0,y:0,z:0,w:4.4,h:1.25,d:4.4,mat:"storefront"}),i.push({x:0,y:1.25,z:0,w:2.2,h:1.1,d:2.2,mat:"marble"});for(const o of[-11,11])for(const a of[-10,10])i.push({x:o,y:0,z:a,w:1.6,h:18.2,d:1.6,mat:"mall_wall"});return i.push({x:-15,y:0,z:16,w:4.5,h:2.2,d:1.8,mat:"storefront"},{x:15,y:0,z:16,w:4.5,h:2.2,d:1.8,mat:"storefront"},{x:0,y:0,z:17.5,w:5.5,h:1.4,d:1.4,mat:"storefront"},{x:-15,y:0,z:-16,w:4.5,h:2.2,d:1.8,mat:"storefront"},{x:15,y:0,z:-16,w:4.5,h:2.2,d:1.8,mat:"storefront"},{x:0,y:0,z:-17.5,w:5.5,h:1.4,d:1.4,mat:"storefront"},{x:-15,y:0,z:0,w:2.4,h:1.4,d:4,mat:"storefront"},{x:15,y:0,z:0,w:2.4,h:1.4,d:4,mat:"storefront"},{x:-23,y:0,z:19,w:3.5,h:3.4,d:1,mat:"mall_wall"},{x:23,y:0,z:-19,w:3.5,h:3.4,d:1,mat:"mall_wall"}),i.push({x:-15,y:4.5,z:-17,w:5,h:2.4,d:2,mat:"storefront"},{x:15,y:4.5,z:-17,w:5,h:2.4,d:2,mat:"storefront"},{x:0,y:4.5,z:-18,w:4,h:1.35,d:2.2,mat:"wood"},{x:-15,y:4.5,z:17,w:5,h:2.4,d:2,mat:"storefront"},{x:15,y:4.5,z:17,w:5,h:2.4,d:2,mat:"storefront"},{x:0,y:4.5,z:18,w:4,h:1.35,d:2.2,mat:"wood"},{x:-14.5,y:4.5,z:-2,w:2.2,h:1.5,d:3.4,mat:"storefront"},{x:14.5,y:4.5,z:2,w:2.2,h:1.5,d:3.4,mat:"storefront"}),i.push({x:-16,y:9,z:-18,w:6.5,h:1.35,d:2.2,mat:"wood"},{x:16,y:9,z:18,w:6.5,h:1.35,d:2.2,mat:"wood"},{x:-4,y:9,z:-16,w:2.6,h:1.15,d:2.6,mat:"wood"},{x:4,y:9,z:-16,w:2.6,h:1.15,d:2.6,mat:"wood"},{x:-4,y:9,z:16,w:2.6,h:1.15,d:2.6,mat:"wood"},{x:4,y:9,z:16,w:2.6,h:1.15,d:2.6,mat:"wood"},{x:-14.5,y:9,z:0,w:1.4,h:2.3,d:6.5,mat:"wood"},{x:14.5,y:9,z:0,w:1.4,h:2.3,d:6.5,mat:"wood"}),i.push({x:-14,y:13.5,z:-18,w:5.5,h:2.8,d:2.5,mat:"storefront"},{x:14,y:13.5,z:18,w:5.5,h:2.8,d:2.5,mat:"storefront"},{x:14,y:13.5,z:-18,w:4,h:1.4,d:2.5,mat:"medical_red"},{x:-14,y:13.5,z:18,w:4,h:1.4,d:2.5,mat:"medical_red"}),{id:"mall",name:"4F 百貨公司",englishName:"Grand Mall 4F",sizeLabel:"56×52m × 4層樓",description:"挑高中庭貫穿四層樓，四角雙向電扶梯與 4F 影城天橋提供極致立體攻防。",tacticalTip:"善用高樓層視野壓制中庭，電扶梯口適合霰彈槍與衝鋒槍架點。",accentColor:"#f59e0b",bounds:{minX:-28,maxX:28,minZ:-26,maxZ:26},skyColor:13362175,fogColor:14411764,fogNear:38,fogFar:95,sunColor:16774885,sunIntensity:1.05,ambientColor:16317180,ambientIntensity:.95,indoor:!0,boxes:i,ramps:e,bushes:[],spawns:{red:[{x:-6,y:.1,z:22.5},{x:-3,y:.1,z:22.5},{x:0,y:.1,z:22.5},{x:3,y:.1,z:22.5},{x:6,y:.1,z:22.5}],blue:[{x:-6,y:.1,z:-22.5},{x:-3,y:.1,z:-22.5},{x:0,y:.1,z:-22.5},{x:3,y:.1,z:-22.5},{x:6,y:.1,z:-22.5}]},cashStashes:[{x:0,y:0,z:4.5},{x:0,y:0,z:-4.5},{x:0,y:4.5,z:-12.5},{x:0,y:9,z:12.5},{x:0,y:13.5,z:2.8}],waypoints:[{id:0,x:0,y:0,z:22,links:[1,2],tag:"spawn_red"},{id:1,x:-18,y:0,z:15,links:[0,3,4,8]},{id:2,x:18,y:0,z:15,links:[0,3,5]},{id:3,x:0,y:0,z:6,links:[1,2,6],tag:"cash"},{id:4,x:-18,y:0,z:-15,links:[1,6,7]},{id:5,x:18,y:0,z:-15,links:[2,6,7,11]},{id:6,x:0,y:0,z:-6,links:[3,4,5],tag:"mid"},{id:7,x:0,y:0,z:-22,links:[4,5],tag:"spawn_blue"},{id:8,x:-21.5,y:2.25,z:0,links:[1,9]},{id:9,x:-18,y:4.5,z:-13,links:[8,10,12,14]},{id:10,x:0,y:4.5,z:-13,links:[9,13],tag:"cash"},{id:11,x:21.5,y:2.25,z:0,links:[5,12]},{id:12,x:18,y:4.5,z:13,links:[11,13,15]},{id:13,x:0,y:4.5,z:13,links:[10,12,9]},{id:14,x:-21.5,y:6.75,z:0,links:[9,16]},{id:15,x:21.5,y:6.75,z:0,links:[12,17]},{id:16,x:-16,y:9,z:13,links:[14,18,19]},{id:17,x:16,y:9,z:-13,links:[15,18,20]},{id:18,x:0,y:9,z:-13,links:[16,17],tag:"cash"},{id:19,x:-21.5,y:11.25,z:0,links:[16,21]},{id:20,x:21.5,y:11.25,z:0,links:[17,22]},{id:21,x:0,y:13.5,z:-13,links:[19,23]},{id:22,x:0,y:13.5,z:13,links:[20,23]},{id:23,x:0,y:13.5,z:0,links:[21,22],tag:"high"}]}}function hg(){const i=[],e=[];i.push({x:0,y:-.5,z:0,w:78,h:.5,d:70,mat:"office_carpet"}),Fi(i,-39,39,-35,35,0,8.8,"office_wall",1.2),i.push({x:0,y:8.6,z:0,w:80,h:.4,d:72,mat:"office_wall"}),i.push({x:0,y:0,z:-7,w:12,h:3.6,d:.3,mat:"glass",transparent:!0,opacity:.32,blocksBullets:!0,blocksVision:!1},{x:0,y:0,z:7,w:12,h:3.6,d:.3,mat:"glass",transparent:!0,opacity:.32,blocksBullets:!0,blocksVision:!1},{x:-6.2,y:0,z:-7,w:.8,h:4.2,d:.8,mat:"metal"},{x:6.2,y:0,z:-7,w:.8,h:4.2,d:.8,mat:"metal"},{x:-6.2,y:0,z:7,w:.8,h:4.2,d:.8,mat:"metal"},{x:6.2,y:0,z:7,w:.8,h:4.2,d:.8,mat:"metal"},{x:0,y:0,z:0,w:6.5,h:1.05,d:2.6,mat:"wood"}),i.push({x:0,y:0,z:22,w:7.5,h:1.35,d:1.8,mat:"office_wall"},{x:-12,y:0,z:24,w:4,h:2.6,d:1,mat:"office_wall"},{x:12,y:0,z:24,w:4,h:2.6,d:1,mat:"office_wall"},{x:0,y:0,z:-22,w:7.5,h:1.35,d:1.8,mat:"office_wall"},{x:-12,y:0,z:-24,w:4,h:2.6,d:1,mat:"office_wall"},{x:12,y:0,z:-24,w:4,h:2.6,d:1,mat:"office_wall"});const s=[-16,-6,6,16];for(const o of s)i.push({x:-20,y:0,z:o,w:6.5,h:1.45,d:.45,mat:"office_wall"},{x:-30,y:0,z:o,w:6.5,h:1.45,d:.45,mat:"office_wall"},{x:-25,y:0,z:o+(o>0?-1.4:1.4),w:.45,h:1.45,d:3,mat:"office_wall"});i.push({x:-14,y:0,z:0,w:1.6,h:8.6,d:1.6,mat:"concrete"},{x:-35,y:0,z:0,w:3.6,h:1.3,d:7,mat:"wood"});for(const o of[-14,-4,4,14])i.push({x:18,y:0,z:o,w:2,h:2.6,d:5.2,mat:"server_rack"},{x:30,y:0,z:o,w:2,h:2.6,d:5.2,mat:"server_rack"});return i.push({x:24,y:3.7,z:0,w:6,h:.3,d:32,mat:"metal"},{x:16,y:3.7,z:0,w:10,h:.3,d:6,mat:"metal"},{x:21.1,y:4,z:-9.5,w:.2,h:1,d:13,mat:"glass",transparent:!0,opacity:.4,blocksVision:!1},{x:21.1,y:4,z:9.5,w:.2,h:1,d:13,mat:"glass",transparent:!0,opacity:.4,blocksVision:!1},{x:11.1,y:4,z:0,w:.2,h:1,d:6,mat:"glass",transparent:!0,opacity:.4,blocksVision:!1},{x:24,y:4,z:-8,w:2,h:1.4,d:1.6,mat:"server_rack"},{x:24,y:4,z:8,w:2,h:1.4,d:1.6,mat:"server_rack"}),e.push({x:24,z:22,w:4.2,d:12.2,yStart:0,yEnd:4,dir:"N",mat:"metal"},{x:24,z:-22,w:4.2,d:12.2,yStart:0,yEnd:4,dir:"S",mat:"metal"}),{id:"office",name:"科技辦公室",englishName:"Tech HQ Office",sizeLabel:"78×70m · 1.5層總部",description:"中央防彈透明玻璃會議室（看得到敵人但打不穿）、開放式隔板矩陣與雙層伺服器機房貓道。",tacticalTip:"善用防彈玻璃觀察中路動向，再繞至側門閃光破點或上機房貓道俯射。",accentColor:"#0ea5e9",bounds:{minX:-39,maxX:39,minZ:-35,maxZ:35},skyColor:14412542,fogColor:14870768,fogNear:42,fogFar:105,sunColor:16317180,sunIntensity:.95,ambientColor:14742270,ambientIntensity:.98,indoor:!0,boxes:i,ramps:e,bushes:[],spawns:{red:[{x:-6,y:.1,z:30.5},{x:-3,y:.1,z:30.5},{x:0,y:.1,z:30.5},{x:3,y:.1,z:30.5},{x:6,y:.1,z:30.5}],blue:[{x:-6,y:.1,z:-30.5},{x:-3,y:.1,z:-30.5},{x:0,y:.1,z:-30.5},{x:3,y:.1,z:-30.5},{x:6,y:.1,z:-30.5}]},cashStashes:[{x:0,y:0,z:4.2},{x:0,y:0,z:-4.2},{x:-25,y:0,z:0},{x:16,y:4,z:0},{x:24,y:0,z:0}],waypoints:[{id:0,x:0,y:0,z:30,links:[1,2,3],tag:"spawn_red"},{id:1,x:-25,y:0,z:24,links:[0,4,2]},{id:2,x:0,y:0,z:14,links:[0,1,3,5,6]},{id:3,x:24,y:0,z:29,links:[0,2,10,7]},{id:4,x:-25,y:0,z:0,links:[1,8,5],tag:"cash"},{id:5,x:-9,y:0,z:0,links:[2,4,6,9],tag:"mid"},{id:6,x:9,y:0,z:0,links:[2,5,7,9],tag:"cash"},{id:7,x:24,y:0,z:0,links:[3,6,12]},{id:8,x:-25,y:0,z:-24,links:[4,13,9]},{id:9,x:0,y:0,z:-14,links:[5,6,8,12,13]},{id:10,x:24,y:2,z:22,links:[3,11]},{id:11,x:24,y:4,z:0,links:[10,14],tag:"high"},{id:12,x:24,y:0,z:-29,links:[7,9,13,14]},{id:13,x:0,y:0,z:-30,links:[8,9,12],tag:"spawn_blue"},{id:14,x:24,y:2,z:-22,links:[11,12]}]}}function dg(){const i=[],e=[];i.push({x:0,y:-4.5-.5,z:0,w:68,h:.5,d:62,mat:"dark_concrete"}),Fi(i,-34,34,-31,31,-4.5,12.5,"concrete",1.2),i.push({x:0,y:7.8,z:0,w:70,h:.4,d:64,mat:"roof"});const r=.35;i.push({x:0,y:-r,z:-19.5,w:68,h:r,d:23,mat:"concrete"},{x:0,y:-r,z:19.5,w:68,h:r,d:23,mat:"concrete"},{x:-31.5,y:-r,z:0,w:5,h:r,d:16,mat:"concrete"},{x:-13.5,y:-r,z:0,w:17,h:r,d:16,mat:"concrete"},{x:13.5,y:-r,z:0,w:17,h:r,d:16,mat:"concrete"},{x:31.5,y:-r,z:0,w:5,h:r,d:16,mat:"concrete"},{x:0,y:-r,z:-6.5,w:10,h:r,d:3,mat:"concrete"},{x:0,y:-r,z:6.5,w:10,h:r,d:3,mat:"concrete"}),i.push({x:0,y:0,z:-5.1,w:10.2,h:.95,d:.25,mat:"hazard"},{x:0,y:0,z:5.1,w:10.2,h:.95,d:.25,mat:"hazard"},{x:-5.1,y:0,z:0,w:.25,h:.95,d:10,mat:"hazard"},{x:5.1,y:0,z:0,w:.25,h:.95,d:10,mat:"hazard"}),e.push({x:-25.5,z:0,w:6.6,d:16.2,yStart:-4.5,yEnd:0,dir:"S",mat:"dark_concrete"},{x:25.5,z:0,w:6.6,d:16.2,yStart:-4.5,yEnd:0,dir:"N",mat:"metal"}),i.push({x:-13,y:0,z:12,w:3,h:2.9,d:8.5,mat:"container_blue"},{x:13,y:0,z:-12,w:3,h:2.9,d:8.5,mat:"container_red"},{x:-13,y:0,z:-12,w:7.5,h:2.9,d:3,mat:"container_yellow"},{x:13,y:0,z:12,w:7.5,h:2.9,d:3,mat:"container_yellow"},{x:0,y:0,z:16,w:3.2,h:1.8,d:2.6,mat:"crate"},{x:0,y:0,z:-16,w:3.2,h:1.8,d:2.6,mat:"crate"},{x:-13,y:0,z:0,w:2.6,h:2.2,d:2.6,mat:"crate"},{x:13,y:0,z:0,w:2.6,h:2.2,d:2.6,mat:"crate"},{x:-8,y:0,z:24,w:4.5,h:2.2,d:1.4,mat:"crate"},{x:8,y:0,z:24,w:4.5,h:2.2,d:1.4,mat:"crate"},{x:-8,y:0,z:-24,w:4.5,h:2.2,d:1.4,mat:"crate"},{x:8,y:0,z:-24,w:4.5,h:2.2,d:1.4,mat:"crate"});const o=[[-12,-12],[0,-12],[12,-12],[-12,0],[12,0],[-12,12],[0,12],[12,12]];for(const[c,h]of o)i.push({x:c,y:-4.5,z:h,w:1.8,h:4.15,d:1.8,mat:"concrete"});return i.push({x:0,y:-4.5,z:0,w:3.2,h:1.4,d:3.2,mat:"crate"},{x:-6,y:-4.5,z:-20,w:10,h:3.2,d:.8,mat:"metal"},{x:6,y:-4.5,z:20,w:10,h:3.2,d:.8,mat:"metal"},{x:-18,y:-4.5,z:16,w:3.5,h:2,d:2,mat:"crate"},{x:18,y:-4.5,z:-16,w:3.5,h:2,d:2,mat:"crate"},{x:-6,y:-4.5,z:6,w:2.2,h:1.5,d:2.2,mat:"hazard"},{x:6,y:-4.5,z:-6,w:2.2,h:1.5,d:2.2,mat:"hazard"}),{id:"warehouse",name:"小倉庫地下室",englishName:"Warehouse Basement",sizeLabel:"68×62m · 1F+B1 CQB",description:"緊湊室內雙層倉庫：1F 貨櫃木箱陣與 B1 地下混凝土柱迷宮，透過寬坡道、鐵梯與中央天井連通。",tacticalTip:"CQB 近戰天堂！霰彈槍、防爆盾與手榴彈從 1F 天井往下炸 B1 效果絕佳。",accentColor:"#eab308",bounds:{minX:-34,maxX:34,minZ:-31,maxZ:31},skyColor:3359061,fogColor:4147028,fogNear:30,fogFar:82,sunColor:16708551,sunIntensity:.9,ambientColor:14412542,ambientIntensity:.85,indoor:!0,boxes:i,ramps:e,bushes:[],spawns:{red:[{x:-6,y:.1,z:27.5},{x:-3,y:.1,z:27.5},{x:0,y:.1,z:27.5},{x:3,y:.1,z:27.5},{x:6,y:.1,z:27.5}],blue:[{x:-6,y:.1,z:-27.5},{x:-3,y:.1,z:-27.5},{x:0,y:.1,z:-27.5},{x:3,y:.1,z:-27.5},{x:6,y:.1,z:-27.5}]},cashStashes:[{x:0,y:-4.5,z:4.5},{x:0,y:-4.5,z:-4.5},{x:-18,y:-4.5,z:0},{x:18,y:0,z:0},{x:0,y:0,z:9.5}],waypoints:[{id:0,x:0,y:0,z:27,links:[1,2,3],tag:"spawn_red"},{id:1,x:-25.5,y:0,z:16,links:[0,4,8]},{id:2,x:0,y:0,z:10,links:[0,4,5],tag:"mid"},{id:3,x:25.5,y:0,z:16,links:[0,5]},{id:4,x:-16,y:0,z:-4,links:[1,2,6,7]},{id:5,x:16,y:0,z:4,links:[2,3,6,7]},{id:6,x:0,y:0,z:-10,links:[4,5,7]},{id:7,x:0,y:0,z:-27,links:[4,5,6,11],tag:"spawn_blue"},{id:8,x:-25.5,y:-2.25,z:0,links:[1,9]},{id:9,x:-18,y:-4.5,z:-14,links:[8,10,12]},{id:10,x:0,y:-4.5,z:4,links:[9,12,13],tag:"cash"},{id:11,x:25.5,y:-2.25,z:0,links:[7,13]},{id:12,x:0,y:-4.5,z:-4,links:[9,10,13],tag:"mid"},{id:13,x:18,y:-4.5,z:14,links:[10,11,12]}]}}const kl={mall:lg,hospital:og,jungle:cg,office:hg,downtown:ag,warehouse:dg},Wa=["mall","hospital","jungle","office","downtown","warehouse"],Kr=Wa.map(i=>kl[i]());function ug(i){return kl[i]()}function fg(i,e){if(i!=="random")return i;const t=e?Wa.filter(n=>n!==e):Wa;return t[Math.floor(Math.random()*t.length)]}class pg{constructor(){this.encoder=new TextEncoder,this._pieces=[],this._parts=[]}append_buffer(e){this.flush(),this._parts.push(e)}append(e){this._pieces.push(e)}flush(){if(this._pieces.length>0){const e=new Uint8Array(this._pieces);this._parts.push(e),this._pieces=[]}}toArrayBuffer(){const e=[];for(const t of this._parts)e.push(t);return mg(e).buffer}}function mg(i){let e=0;for(const s of i)e+=s.byteLength;const t=new Uint8Array(e);let n=0;for(const s of i){const r=new Uint8Array(s.buffer,s.byteOffset,s.byteLength);t.set(r,n),n+=s.byteLength}return t}function Ol(i){return new gg(i).unpack()}function Fl(i){const e=new _g,t=e.pack(i);return t instanceof Promise?t.then(()=>e.getBuffer()):e.getBuffer()}class gg{constructor(e){this.index=0,this.dataBuffer=e,this.dataView=new Uint8Array(this.dataBuffer),this.length=this.dataBuffer.byteLength}unpack(){const e=this.unpack_uint8();if(e<128)return e;if((e^224)<32)return(e^224)-32;let t;if((t=e^160)<=15)return this.unpack_raw(t);if((t=e^176)<=15)return this.unpack_string(t);if((t=e^144)<=15)return this.unpack_array(t);if((t=e^128)<=15)return this.unpack_map(t);switch(e){case 192:return null;case 193:return;case 194:return!1;case 195:return!0;case 202:return this.unpack_float();case 203:return this.unpack_double();case 204:return this.unpack_uint8();case 205:return this.unpack_uint16();case 206:return this.unpack_uint32();case 207:return this.unpack_uint64();case 208:return this.unpack_int8();case 209:return this.unpack_int16();case 210:return this.unpack_int32();case 211:return this.unpack_int64();case 212:return;case 213:return;case 214:return;case 215:return;case 216:return t=this.unpack_uint16(),this.unpack_string(t);case 217:return t=this.unpack_uint32(),this.unpack_string(t);case 218:return t=this.unpack_uint16(),this.unpack_raw(t);case 219:return t=this.unpack_uint32(),this.unpack_raw(t);case 220:return t=this.unpack_uint16(),this.unpack_array(t);case 221:return t=this.unpack_uint32(),this.unpack_array(t);case 222:return t=this.unpack_uint16(),this.unpack_map(t);case 223:return t=this.unpack_uint32(),this.unpack_map(t)}}unpack_uint8(){const e=this.dataView[this.index]&255;return this.index++,e}unpack_uint16(){const e=this.read(2),t=(e[0]&255)*256+(e[1]&255);return this.index+=2,t}unpack_uint32(){const e=this.read(4),t=((e[0]*256+e[1])*256+e[2])*256+e[3];return this.index+=4,t}unpack_uint64(){const e=this.read(8),t=((((((e[0]*256+e[1])*256+e[2])*256+e[3])*256+e[4])*256+e[5])*256+e[6])*256+e[7];return this.index+=8,t}unpack_int8(){const e=this.unpack_uint8();return e<128?e:e-256}unpack_int16(){const e=this.unpack_uint16();return e<32768?e:e-65536}unpack_int32(){const e=this.unpack_uint32();return e<2**31?e:e-2**32}unpack_int64(){const e=this.unpack_uint64();return e<2**63?e:e-2**64}unpack_raw(e){if(this.length<this.index+e)throw new Error(`BinaryPackFailure: index is out of range ${this.index} ${e} ${this.length}`);const t=this.dataBuffer.slice(this.index,this.index+e);return this.index+=e,t}unpack_string(e){const t=this.read(e);let n=0,s="",r,o;for(;n<e;)r=t[n],r<160?(o=r,n++):(r^192)<32?(o=(r&31)<<6|t[n+1]&63,n+=2):(r^224)<16?(o=(r&15)<<12|(t[n+1]&63)<<6|t[n+2]&63,n+=3):(o=(r&7)<<18|(t[n+1]&63)<<12|(t[n+2]&63)<<6|t[n+3]&63,n+=4),s+=String.fromCodePoint(o);return this.index+=e,s}unpack_array(e){const t=new Array(e);for(let n=0;n<e;n++)t[n]=this.unpack();return t}unpack_map(e){const t={};for(let n=0;n<e;n++){const s=this.unpack();t[s]=this.unpack()}return t}unpack_float(){const e=this.unpack_uint32(),t=e>>31,n=(e>>23&255)-127,s=e&8388607|8388608;return(t===0?1:-1)*s*2**(n-23)}unpack_double(){const e=this.unpack_uint32(),t=this.unpack_uint32(),n=e>>31,s=(e>>20&2047)-1023,o=(e&1048575|1048576)*2**(s-20)+t*2**(s-52);return(n===0?1:-1)*o}read(e){const t=this.index;if(t+e<=this.length)return this.dataView.subarray(t,t+e);throw new Error("BinaryPackFailure: read index out of range")}}class _g{getBuffer(){return this._bufferBuilder.toArrayBuffer()}pack(e){if(typeof e=="string")this.pack_string(e);else if(typeof e=="number")Math.floor(e)===e?this.pack_integer(e):this.pack_double(e);else if(typeof e=="boolean")e===!0?this._bufferBuilder.append(195):e===!1&&this._bufferBuilder.append(194);else if(e===void 0)this._bufferBuilder.append(192);else if(typeof e=="object")if(e===null)this._bufferBuilder.append(192);else{const t=e.constructor;if(e instanceof Array){const n=this.pack_array(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else if(e instanceof ArrayBuffer)this.pack_bin(new Uint8Array(e));else if("BYTES_PER_ELEMENT"in e){const n=e;this.pack_bin(new Uint8Array(n.buffer,n.byteOffset,n.byteLength))}else if(e instanceof Date)this.pack_string(e.toString());else{if(e instanceof Blob)return e.arrayBuffer().then(n=>{this.pack_bin(new Uint8Array(n)),this._bufferBuilder.flush()});if(t==Object||t.toString().startsWith("class")){const n=this.pack_object(e);if(n instanceof Promise)return n.then(()=>this._bufferBuilder.flush())}else throw new Error(`Type "${t.toString()}" not yet supported`)}}else throw new Error(`Type "${typeof e}" not yet supported`);this._bufferBuilder.flush()}pack_bin(e){const t=e.length;if(t<=15)this.pack_uint8(160+t);else if(t<=65535)this._bufferBuilder.append(218),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(219),this.pack_uint32(t);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(e)}pack_string(e){const t=this._textEncoder.encode(e),n=t.length;if(n<=15)this.pack_uint8(176+n);else if(n<=65535)this._bufferBuilder.append(216),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(217),this.pack_uint32(n);else throw new Error("Invalid length");this._bufferBuilder.append_buffer(t)}pack_array(e){const t=e.length;if(t<=15)this.pack_uint8(144+t);else if(t<=65535)this._bufferBuilder.append(220),this.pack_uint16(t);else if(t<=4294967295)this._bufferBuilder.append(221),this.pack_uint32(t);else throw new Error("Invalid length");const n=s=>{if(s<t){const r=this.pack(e[s]);return r instanceof Promise?r.then(()=>n(s+1)):n(s+1)}};return n(0)}pack_integer(e){if(e>=-32&&e<=127)this._bufferBuilder.append(e&255);else if(e>=0&&e<=255)this._bufferBuilder.append(204),this.pack_uint8(e);else if(e>=-128&&e<=127)this._bufferBuilder.append(208),this.pack_int8(e);else if(e>=0&&e<=65535)this._bufferBuilder.append(205),this.pack_uint16(e);else if(e>=-32768&&e<=32767)this._bufferBuilder.append(209),this.pack_int16(e);else if(e>=0&&e<=4294967295)this._bufferBuilder.append(206),this.pack_uint32(e);else if(e>=-2147483648&&e<=2147483647)this._bufferBuilder.append(210),this.pack_int32(e);else if(e>=-9223372036854776e3&&e<=9223372036854776e3)this._bufferBuilder.append(211),this.pack_int64(e);else if(e>=0&&e<=18446744073709552e3)this._bufferBuilder.append(207),this.pack_uint64(e);else throw new Error("Invalid integer")}pack_double(e){let t=0;e<0&&(t=1,e=-e);const n=Math.floor(Math.log(e)/Math.LN2),s=e/2**n-1,r=Math.floor(s*2**52),o=2**32,a=t<<31|n+1023<<20|r/o&1048575,c=r%o;this._bufferBuilder.append(203),this.pack_int32(a),this.pack_int32(c)}pack_object(e){const t=Object.keys(e),n=t.length;if(n<=15)this.pack_uint8(128+n);else if(n<=65535)this._bufferBuilder.append(222),this.pack_uint16(n);else if(n<=4294967295)this._bufferBuilder.append(223),this.pack_uint32(n);else throw new Error("Invalid length");const s=r=>{if(r<t.length){const o=t[r];if(e.hasOwnProperty(o)){this.pack(o);const a=this.pack(e[o]);if(a instanceof Promise)return a.then(()=>s(r+1))}return s(r+1)}};return s(0)}pack_uint8(e){this._bufferBuilder.append(e)}pack_uint16(e){this._bufferBuilder.append(e>>8),this._bufferBuilder.append(e&255)}pack_uint32(e){const t=e&4294967295;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255)}pack_uint64(e){const t=e/4294967296,n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}pack_int8(e){this._bufferBuilder.append(e&255)}pack_int16(e){this._bufferBuilder.append((e&65280)>>8),this._bufferBuilder.append(e&255)}pack_int32(e){this._bufferBuilder.append(e>>>24&255),this._bufferBuilder.append((e&16711680)>>>16),this._bufferBuilder.append((e&65280)>>>8),this._bufferBuilder.append(e&255)}pack_int64(e){const t=Math.floor(e/4294967296),n=e%2**32;this._bufferBuilder.append((t&4278190080)>>>24),this._bufferBuilder.append((t&16711680)>>>16),this._bufferBuilder.append((t&65280)>>>8),this._bufferBuilder.append(t&255),this._bufferBuilder.append((n&4278190080)>>>24),this._bufferBuilder.append((n&16711680)>>>16),this._bufferBuilder.append((n&65280)>>>8),this._bufferBuilder.append(n&255)}constructor(){this._bufferBuilder=new pg,this._textEncoder=new TextEncoder}}let Bl=!0,Hl=!0;function ts(i,e,t){const n=i.match(e);return n&&n.length>=t&&parseFloat(n[t],10)}function ti(i,e,t){if(!i.RTCPeerConnection)return;if(!Object.getOwnPropertyDescriptor(EventTarget.prototype,"addEventListener").writable){vo("Unable to polyfill events");return}const s=i.RTCPeerConnection.prototype,r=s.addEventListener;s.addEventListener=function(a,c){if(a!==e)return r.apply(this,arguments);const h=d=>{const l=t(d);l&&(c.handleEvent?c.handleEvent(l):c(l))};return this._eventMap=this._eventMap||{},this._eventMap[e]||(this._eventMap[e]=new Map),this._eventMap[e].set(c,h),r.apply(this,[a,h])};const o=s.removeEventListener;s.removeEventListener=function(a,c){if(a!==e||!this._eventMap||!this._eventMap[e])return o.apply(this,arguments);if(!this._eventMap[e].has(c))return o.apply(this,arguments);const h=this._eventMap[e].get(c);return this._eventMap[e].delete(c),this._eventMap[e].size===0&&delete this._eventMap[e],Object.keys(this._eventMap).length===0&&delete this._eventMap,o.apply(this,[a,h])},Object.defineProperty(s,"on"+e,{get(){return this["_on"+e]},set(a){this["_on"+e]&&(this.removeEventListener(e,this["_on"+e]),delete this["_on"+e]),a&&this.addEventListener(e,this["_on"+e]=a)},enumerable:!0,configurable:!0})}function vg(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Bl=i,i?"adapter.js logging disabled":"adapter.js logging enabled")}function yg(i){return typeof i!="boolean"?new Error("Argument type: "+typeof i+". Please use a boolean."):(Hl=!i,"adapter.js deprecation warnings "+(i?"disabled":"enabled"))}function vo(){if(typeof window=="object"){if(Bl)return;typeof console<"u"&&typeof console.log=="function"&&console.log.apply(console,arguments)}}function yo(i,e){Hl&&console.warn(i+" is deprecated, please use "+e+" instead.")}function xg(i){const e={browser:null,version:null};if(typeof i>"u"||!i.navigator||!i.navigator.userAgent)return e.browser="Not a browser.",e;const{navigator:t}=i;if(t.userAgentData&&t.userAgentData.brands){const n=t.userAgentData.brands.find(s=>s.brand==="Chromium");if(n){const s=parseInt(n.version,10);if(s>=90)return{browser:"chrome",version:s}}}if(t.mozGetUserMedia)e.browser="firefox",e.version=parseInt(ts(t.userAgent,/Firefox\/(\d+)\./,1));else if(t.webkitGetUserMedia||i.isSecureContext===!1&&i.webkitRTCPeerConnection)e.browser="chrome",e.version=parseInt(ts(t.userAgent,/Chrom(e|ium)\/(\d+)\./,2))||null;else if(i.RTCPeerConnection&&t.userAgent.match(/AppleWebKit\/(\d+)\./))e.browser="safari",e.version=parseInt(ts(t.userAgent,/AppleWebKit\/(\d+)\./,1)),e.supportsUnifiedPlan=i.RTCRtpTransceiver&&"currentDirection"in i.RTCRtpTransceiver.prototype,e._safariVersion=ts(t.userAgent,/Version\/(\d+(\.?\d+))/,1);else return e.browser="Not a supported browser.",e;return e}function Bc(i){return Object.prototype.toString.call(i)==="[object Object]"}function Vl(i){return Bc(i)?Object.keys(i).reduce(function(e,t){const n=Bc(i[t]),s=n?Vl(i[t]):i[t],r=n&&!Object.keys(s).length;return s===void 0||r?e:Object.assign(e,{[t]:s})},{}):i}function Xa(i,e,t){!e||t.has(e.id)||(t.set(e.id,e),Object.keys(e).forEach(n=>{n.endsWith("Id")?Xa(i,i.get(e[n]),t):n.endsWith("Ids")&&e[n].forEach(s=>{Xa(i,i.get(s),t)})}))}function Hc(i,e,t){const n=t?"outbound-rtp":"inbound-rtp",s=new Map;if(e===null)return s;const r=[];return i.forEach(o=>{o.type==="track"&&o.trackIdentifier===e.id&&r.push(o)}),r.forEach(o=>{i.forEach(a=>{a.type===n&&a.trackId===o.id&&Xa(i,a,s)})}),s}const Vc=vo;function Gl(i,e){if(e.version>=64)return;const t=i&&i.navigator;if(!t.mediaDevices)return;const n=function(a){if(typeof a!="object"||a.mandatory||a.optional)return a;const c={};return Object.keys(a).forEach(h=>{if(h==="require"||h==="advanced"||h==="mediaSource")return;const d=typeof a[h]=="object"?a[h]:{ideal:a[h]};d.exact!==void 0&&typeof d.exact=="number"&&(d.min=d.max=d.exact);const l=function(u,p){return u?u+p.charAt(0).toUpperCase()+p.slice(1):p==="deviceId"?"sourceId":p};if(d.ideal!==void 0){c.optional=c.optional||[];let u={};typeof d.ideal=="number"?(u[l("min",h)]=d.ideal,c.optional.push(u),u={},u[l("max",h)]=d.ideal,c.optional.push(u)):(u[l("",h)]=d.ideal,c.optional.push(u))}d.exact!==void 0&&typeof d.exact!="number"?(c.mandatory=c.mandatory||{},c.mandatory[l("",h)]=d.exact):["min","max"].forEach(u=>{d[u]!==void 0&&(c.mandatory=c.mandatory||{},c.mandatory[l(u,h)]=d[u])})}),a.advanced&&(c.optional=(c.optional||[]).concat(a.advanced)),c},s=function(a,c){if(e.version>=61)return c(a);if(a=JSON.parse(JSON.stringify(a)),a&&typeof a.audio=="object"){const h=function(d,l,u){l in d&&!(u in d)&&(d[u]=d[l],delete d[l])};a=JSON.parse(JSON.stringify(a)),h(a.audio,"autoGainControl","googAutoGainControl"),h(a.audio,"noiseSuppression","googNoiseSuppression"),a.audio=n(a.audio)}if(a&&typeof a.video=="object"){let h=a.video.facingMode;h=h&&(typeof h=="object"?h:{ideal:h});const d=e.version<66;if(h&&(h.exact==="user"||h.exact==="environment"||h.ideal==="user"||h.ideal==="environment")&&!(t.mediaDevices.getSupportedConstraints&&t.mediaDevices.getSupportedConstraints().facingMode&&!d)){delete a.video.facingMode;let l;if(h.exact==="environment"||h.ideal==="environment"?l=["back","rear"]:(h.exact==="user"||h.ideal==="user")&&(l=["front"]),l)return t.mediaDevices.enumerateDevices().then(u=>{u=u.filter(m=>m.kind==="videoinput");let p=u.find(m=>l.some(_=>m.label.toLowerCase().includes(_)));return!p&&u.length&&l.includes("back")&&(p=u[u.length-1]),p&&(a.video.deviceId=h.exact?{exact:p.deviceId}:{ideal:p.deviceId}),a.video=n(a.video),Vc("chrome: "+JSON.stringify(a)),c(a)})}a.video=n(a.video)}return Vc("chrome: "+JSON.stringify(a)),c(a)},r=function(a){return e.version>=64?a:{name:{PermissionDeniedError:"NotAllowedError",PermissionDismissedError:"NotAllowedError",InvalidStateError:"NotAllowedError",DevicesNotFoundError:"NotFoundError",ConstraintNotSatisfiedError:"OverconstrainedError",TrackStartError:"NotReadableError",MediaDeviceFailedDueToShutdown:"NotAllowedError",MediaDeviceKillSwitchOn:"NotAllowedError",TabCaptureError:"AbortError",ScreenCaptureError:"AbortError",DeviceCaptureError:"AbortError"}[a.name]||a.name,message:a.message,constraint:a.constraint||a.constraintName,toString(){return this.name+(this.message&&": ")+this.message}}},o=function(a,c,h){s(a,d=>{t.webkitGetUserMedia(d,c,l=>{h&&h(r(l))})})};if(t.getUserMedia=o.bind(t),t.mediaDevices.getUserMedia){const a=t.mediaDevices.getUserMedia.bind(t.mediaDevices);t.mediaDevices.getUserMedia=function(c){return s(c,h=>a(h).then(d=>{if(h.audio&&!d.getAudioTracks().length||h.video&&!d.getVideoTracks().length)throw d.getTracks().forEach(l=>{l.stop()}),new DOMException("","NotFoundError");return d},d=>Promise.reject(r(d))))}}}function Wl(i){i.MediaStream=i.MediaStream||i.webkitMediaStream}function Xl(i,e){if(!(e.version>102))if(typeof i=="object"&&i.RTCPeerConnection&&!("ontrack"in i.RTCPeerConnection.prototype)){Object.defineProperty(i.RTCPeerConnection.prototype,"ontrack",{get(){return this._ontrack},set(n){this._ontrack&&this.removeEventListener("track",this._ontrack),this.addEventListener("track",this._ontrack=n)},enumerable:!0,configurable:!0});const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){return this._ontrackpoly||(this._ontrackpoly=s=>{s.stream.addEventListener("addtrack",r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.track.id):o={track:r.track};const a=new Event("track");a.track=r.track,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)}),s.stream.getTracks().forEach(r=>{let o;i.RTCPeerConnection.prototype.getReceivers?o=this.getReceivers().find(c=>c.track&&c.track.id===r.id):o={track:r};const a=new Event("track");a.track=r,a.receiver=o,a.transceiver={receiver:o},a.streams=[s.stream],this.dispatchEvent(a)})},this.addEventListener("addstream",this._ontrackpoly)),t.apply(this,arguments)}}else ti(i,"track",t=>(t.transceiver||Object.defineProperty(t,"transceiver",{value:{receiver:t.receiver}}),t))}function $l(i){if(typeof i=="object"&&i.RTCPeerConnection&&!("getSenders"in i.RTCPeerConnection.prototype)&&"createDTMFSender"in i.RTCPeerConnection.prototype){const e=function(s,r){return{track:r,get dtmf(){return this._dtmf===void 0&&(r.kind==="audio"?this._dtmf=s.createDTMFSender(r):this._dtmf=null),this._dtmf},_pc:s}};if(!i.RTCPeerConnection.prototype.getSenders){i.RTCPeerConnection.prototype.getSenders=function(){return this._senders=this._senders||[],this._senders.slice()};const s=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(a,c){let h=s.apply(this,arguments);return h||(h=e(this,a),this._senders.push(h)),h};const r=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(a){r.apply(this,arguments);const c=this._senders.indexOf(a);c!==-1&&this._senders.splice(c,1)}}const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(r){this._senders=this._senders||[],t.apply(this,[r]),r.getTracks().forEach(o=>{this._senders.push(e(this,o))})};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(r){this._senders=this._senders||[],n.apply(this,[r]),r.getTracks().forEach(o=>{const a=this._senders.find(c=>c.track===o);a&&this._senders.splice(this._senders.indexOf(a),1)})}}else if(typeof i=="object"&&i.RTCPeerConnection&&"getSenders"in i.RTCPeerConnection.prototype&&"createDTMFSender"in i.RTCPeerConnection.prototype&&i.RTCRtpSender&&!("dtmf"in i.RTCRtpSender.prototype)){const e=i.RTCPeerConnection.prototype.getSenders;i.RTCPeerConnection.prototype.getSenders=function(){const n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n},Object.defineProperty(i.RTCRtpSender.prototype,"dtmf",{get(){return this._dtmf===void 0&&(this.track.kind==="audio"?this._dtmf=this._pc.createDTMFSender(this.track):this._dtmf=null),this._dtmf}})}}function Yl(i,e){if(e.version>=67||!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender&&i.RTCRtpReceiver))return;if(!("getStats"in i.RTCRtpSender.prototype)){const n=i.RTCPeerConnection.prototype.getSenders;n&&(i.RTCPeerConnection.prototype.getSenders=function(){const o=n.apply(this,[]);return o.forEach(a=>a._pc=this),o});const s=i.RTCPeerConnection.prototype.addTrack;s&&(i.RTCPeerConnection.prototype.addTrack=function(){const o=s.apply(this,arguments);return o._pc=this,o}),i.RTCRtpSender.prototype.getStats=function(){const o=this;return this._pc.getStats().then(a=>Hc(a,o.track,!0))}}if(!("getStats"in i.RTCRtpReceiver.prototype)){const n=i.RTCPeerConnection.prototype.getReceivers;n&&(i.RTCPeerConnection.prototype.getReceivers=function(){const r=n.apply(this,[]);return r.forEach(o=>o._pc=this),r}),ti(i,"track",s=>(s.receiver._pc=s.srcElement,s)),i.RTCRtpReceiver.prototype.getStats=function(){const r=this;return this._pc.getStats().then(o=>Hc(o,r.track,!1))}}if(!("getStats"in i.RTCRtpSender.prototype&&"getStats"in i.RTCRtpReceiver.prototype))return;const t=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){if(arguments.length>0&&arguments[0]instanceof i.MediaStreamTrack){const s=arguments[0];let r,o,a;return this.getSenders().forEach(c=>{c.track===s&&(r?a=!0:r=c)}),this.getReceivers().forEach(c=>(c.track===s&&(o?a=!0:o=c),c.track===s)),a||r&&o?Promise.reject(new DOMException("There are more than one sender or receiver for the track.","InvalidAccessError")):r?r.getStats():o?o.getStats():Promise.reject(new DOMException("There is no sender or receiver for the track.","InvalidAccessError"))}return t.apply(this,arguments)}}function ql(i){i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},Object.keys(this._shimmedLocalStreams).map(o=>this._shimmedLocalStreams[o][0])};const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addTrack=function(o,a){if(!a)return e.apply(this,arguments);this._shimmedLocalStreams=this._shimmedLocalStreams||{};const c=e.apply(this,arguments);return this._shimmedLocalStreams[a.id]?this._shimmedLocalStreams[a.id].indexOf(c)===-1&&this._shimmedLocalStreams[a.id].push(c):this._shimmedLocalStreams[a.id]=[a,c],c};const t=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(o){this._shimmedLocalStreams=this._shimmedLocalStreams||{},o.getTracks().forEach(h=>{if(this.getSenders().find(l=>l.track===h))throw new DOMException("Track already exists.","InvalidAccessError")});const a=this.getSenders();t.apply(this,arguments);const c=this.getSenders().filter(h=>a.indexOf(h)===-1);this._shimmedLocalStreams[o.id]=[o].concat(c)};const n=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},delete this._shimmedLocalStreams[o.id],n.apply(this,arguments)};const s=i.RTCPeerConnection.prototype.removeTrack;i.RTCPeerConnection.prototype.removeTrack=function(o){return this._shimmedLocalStreams=this._shimmedLocalStreams||{},o&&Object.keys(this._shimmedLocalStreams).forEach(a=>{const c=this._shimmedLocalStreams[a].indexOf(o);c!==-1&&this._shimmedLocalStreams[a].splice(c,1),this._shimmedLocalStreams[a].length===1&&delete this._shimmedLocalStreams[a]}),s.apply(this,arguments)}}function jl(i,e){if(!i.RTCPeerConnection)return;if(i.RTCPeerConnection.prototype.addTrack&&e.version>=65)return ql(i);const t=i.RTCPeerConnection.prototype.getLocalStreams;i.RTCPeerConnection.prototype.getLocalStreams=function(){const d=t.apply(this);return this._reverseStreams=this._reverseStreams||{},d.map(l=>this._reverseStreams[l.id])};const n=i.RTCPeerConnection.prototype.addStream;i.RTCPeerConnection.prototype.addStream=function(d){if(this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},d.getTracks().forEach(l=>{if(this.getSenders().find(p=>p.track===l))throw new DOMException("Track already exists.","InvalidAccessError")}),!this._reverseStreams[d.id]){const l=new i.MediaStream(d.getTracks());this._streams[d.id]=l,this._reverseStreams[l.id]=d,d=l}n.apply(this,[d])};const s=i.RTCPeerConnection.prototype.removeStream;i.RTCPeerConnection.prototype.removeStream=function(d){this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{},s.apply(this,[this._streams[d.id]||d]),delete this._reverseStreams[this._streams[d.id]?this._streams[d.id].id:d.id],delete this._streams[d.id]},i.RTCPeerConnection.prototype.addTrack=function(d,l){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");const u=[].slice.call(arguments,1);if(u.length!==1||!u[0].getTracks().find(_=>_===d))throw new DOMException("The adapter.js addTrack polyfill only supports a single  stream which is associated with the specified track.","NotSupportedError");if(this.getSenders().find(_=>_.track===d))throw new DOMException("Track already exists.","InvalidAccessError");this._streams=this._streams||{},this._reverseStreams=this._reverseStreams||{};const m=this._streams[l.id];if(m)m.addTrack(d),Promise.resolve().then(()=>{this.dispatchEvent(new Event("negotiationneeded"))});else{const _=new i.MediaStream([d]);this._streams[l.id]=_,this._reverseStreams[_.id]=l,this.addStream(_)}return this.getSenders().find(_=>_.track===d)};function r(h,d){let l=d.sdp;return Object.keys(h._reverseStreams||[]).forEach(u=>{const p=h._reverseStreams[u],m=h._streams[p.id];l=l.replace(new RegExp(m.id,"g"),p.id)}),new RTCSessionDescription({type:d.type,sdp:l})}function o(h,d){let l=d.sdp;return Object.keys(h._reverseStreams||[]).forEach(u=>{const p=h._reverseStreams[u],m=h._streams[p.id];l=l.replace(new RegExp(p.id,"g"),m.id)}),new RTCSessionDescription({type:d.type,sdp:l})}["createOffer","createAnswer"].forEach(function(h){const d=i.RTCPeerConnection.prototype[h],l={[h](){const u=arguments;return arguments.length&&typeof arguments[0]=="function"?d.apply(this,[m=>{const _=r(this,m);u[0].apply(null,[_])},m=>{u[1]&&u[1].apply(null,m)},arguments[2]]):d.apply(this,arguments).then(m=>r(this,m))}};i.RTCPeerConnection.prototype[h]=l[h]});const a=i.RTCPeerConnection.prototype.setLocalDescription;i.RTCPeerConnection.prototype.setLocalDescription=function(){return!arguments.length||!arguments[0].type?a.apply(this,arguments):(arguments[0]=o(this,arguments[0]),a.apply(this,arguments))};const c=Object.getOwnPropertyDescriptor(i.RTCPeerConnection.prototype,"localDescription");Object.defineProperty(i.RTCPeerConnection.prototype,"localDescription",{get(){const h=c.get.apply(this);return h.type===""?h:r(this,h)}}),i.RTCPeerConnection.prototype.removeTrack=function(d){if(this.signalingState==="closed")throw new DOMException("The RTCPeerConnection's signalingState is 'closed'.","InvalidStateError");if(!d._pc)throw new DOMException("Argument 1 of RTCPeerConnection.removeTrack does not implement interface RTCRtpSender.","TypeError");if(!(d._pc===this))throw new DOMException("Sender was not created by this connection.","InvalidAccessError");this._streams=this._streams||{};let u;Object.keys(this._streams).forEach(p=>{this._streams[p].getTracks().find(_=>d.track===_)&&(u=this._streams[p])}),u&&(u.getTracks().length===1?this.removeStream(this._reverseStreams[u.id]):u.removeTrack(d.track),this.dispatchEvent(new Event("negotiationneeded")))}}function $a(i,e){!i.RTCPeerConnection&&i.webkitRTCPeerConnection&&(i.RTCPeerConnection=i.webkitRTCPeerConnection),i.RTCPeerConnection&&e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]})}function Zl(i,e){e.version>102||ti(i,"negotiationneeded",t=>{const n=t.target;if(!((e.version<72||n.getConfiguration&&n.getConfiguration().sdpSemantics==="plan-b")&&n.signalingState!=="stable"))return t})}const Gc=Object.freeze(Object.defineProperty({__proto__:null,fixNegotiationNeeded:Zl,shimAddTrackRemoveTrack:jl,shimAddTrackRemoveTrackWithNative:ql,shimGetSendersWithDtmf:$l,shimGetUserMedia:Gl,shimMediaStream:Wl,shimOnTrack:Xl,shimPeerConnection:$a,shimSenderReceiverGetStats:Yl},Symbol.toStringTag,{value:"Module"}));function Kl(i,e){const t=i&&i.navigator;if(!t.mediaDevices)return;const n=i&&i.MediaStreamTrack;if(t.getUserMedia=function(s,r,o){yo("navigator.getUserMedia","navigator.mediaDevices.getUserMedia"),t.mediaDevices.getUserMedia(s).then(r,o)},!(e.version>55&&"autoGainControl"in t.mediaDevices.getSupportedConstraints())){const s=function(o,a,c){a in o&&!(c in o)&&(o[c]=o[a],delete o[a])},r=t.mediaDevices.getUserMedia.bind(t.mediaDevices);if(t.mediaDevices.getUserMedia=function(o){return typeof o=="object"&&typeof o.audio=="object"&&(o=JSON.parse(JSON.stringify(o)),s(o.audio,"autoGainControl","mozAutoGainControl"),s(o.audio,"noiseSuppression","mozNoiseSuppression")),r(o)},n&&n.prototype.getSettings){const o=n.prototype.getSettings;n.prototype.getSettings=function(){const a=o.apply(this,arguments);return s(a,"mozAutoGainControl","autoGainControl"),s(a,"mozNoiseSuppression","noiseSuppression"),a}}if(n&&n.prototype.applyConstraints){const o=n.prototype.applyConstraints;n.prototype.applyConstraints=function(a){return this.kind==="audio"&&typeof a=="object"&&(a=JSON.parse(JSON.stringify(a)),s(a,"autoGainControl","mozAutoGainControl"),s(a,"noiseSuppression","mozNoiseSuppression")),o.apply(this,[a])}}}}function Sg(i,e){i.navigator.mediaDevices&&(i.navigator.mediaDevices&&"getDisplayMedia"in i.navigator.mediaDevices||(i.navigator.mediaDevices.getDisplayMedia=function(n){if(!(n&&n.video)){const s=new DOMException("getDisplayMedia without video constraints is undefined");return s.name="NotFoundError",s.code=8,Promise.reject(s)}return n.video===!0?n.video={mediaSource:e}:n.video.mediaSource=e,i.navigator.mediaDevices.getUserMedia(n)}))}function Jl(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function Ya(i,e){typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||(!i.RTCPeerConnection&&i.mozRTCPeerConnection&&(i.RTCPeerConnection=i.mozRTCPeerConnection),e.version<53&&["setLocalDescription","setRemoteDescription","addIceCandidate"].forEach(function(t){const n=i.RTCPeerConnection.prototype[t],s={[t](){return arguments[0]=new(t==="addIceCandidate"?i.RTCIceCandidate:i.RTCSessionDescription)(arguments[0]),n.apply(this,arguments)}};i.RTCPeerConnection.prototype[t]=s[t]}))}function Ql(i,e){if(typeof i!="object"||!(i.RTCPeerConnection||i.mozRTCPeerConnection)||e.version>=151)return;const t={inboundrtp:"inbound-rtp",outboundrtp:"outbound-rtp",candidatepair:"candidate-pair",localcandidate:"local-candidate",remotecandidate:"remote-candidate"},n=i.RTCPeerConnection.prototype.getStats;i.RTCPeerConnection.prototype.getStats=function(){const[r,o,a]=arguments;return this.signalingState==="closed"?Promise.resolve(new Map):n.apply(this,[r||null]).then(c=>{if(e.version<53&&!o)try{c.forEach(h=>{h.type=t[h.type]||h.type})}catch(h){if(h.name!=="TypeError")throw h;c.forEach((d,l)=>{c.set(l,Object.assign({},d,{type:t[d.type]||d.type}))})}return c}).then(o,a)}}function eh(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpSender.prototype)return;const e=i.RTCPeerConnection.prototype.getSenders;e&&(i.RTCPeerConnection.prototype.getSenders=function(){const s=e.apply(this,[]);return s.forEach(r=>r._pc=this),s});const t=i.RTCPeerConnection.prototype.addTrack;t&&(i.RTCPeerConnection.prototype.addTrack=function(){const s=t.apply(this,arguments);return s._pc=this,s}),i.RTCRtpSender.prototype.getStats=function(){return this.track?this._pc.getStats(this.track):Promise.resolve(new Map)}}function th(i){if(!(typeof i=="object"&&i.RTCPeerConnection&&i.RTCRtpSender)||i.RTCRtpSender&&"getStats"in i.RTCRtpReceiver.prototype)return;const e=i.RTCPeerConnection.prototype.getReceivers;e&&(i.RTCPeerConnection.prototype.getReceivers=function(){const n=e.apply(this,[]);return n.forEach(s=>s._pc=this),n}),ti(i,"track",t=>(t.receiver._pc=t.srcElement,t)),i.RTCRtpReceiver.prototype.getStats=function(){return this._pc.getStats(this.track)}}function nh(i){!i.RTCPeerConnection||"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){yo("removeStream","removeTrack"),this.getSenders().forEach(n=>{n.track&&t.getTracks().includes(n.track)&&this.removeTrack(n)})})}function ih(i){i.DataChannel&&!i.RTCDataChannel&&(i.RTCDataChannel=i.DataChannel)}function sh(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.addTransceiver;t&&(i.RTCPeerConnection.prototype.addTransceiver=function(){this.setParametersPromises=[];let s=arguments[1]&&arguments[1].sendEncodings;s===void 0&&(s=[]),s=[...s];const r=s.length>0;r&&s.forEach(a=>{if("rid"in a&&!/^[a-z0-9]{0,16}$/i.test(a.rid))throw new TypeError("Invalid RID value provided.");if("scaleResolutionDownBy"in a&&!(parseFloat(a.scaleResolutionDownBy)>=1))throw new RangeError("scale_resolution_down_by must be >= 1.0");if("maxFramerate"in a&&!(parseFloat(a.maxFramerate)>=0))throw new RangeError("max_framerate must be >= 0.0")});const o=t.apply(this,arguments);if(r){const{sender:a}=o,c=a.getParameters();(!("encodings"in c)||c.encodings.length===1&&Object.keys(c.encodings[0]).length===0)&&(c.encodings=s,a.sendEncodings=s,this.setParametersPromises.push(a.setParameters(c).then(()=>{delete a.sendEncodings}).catch(()=>{delete a.sendEncodings})))}return o})}function rh(i,e){if(!(typeof i=="object"&&i.RTCRtpSender)||e.version>=110)return;const t=i.RTCRtpSender.prototype.getParameters;t&&(i.RTCRtpSender.prototype.getParameters=function(){const s=t.apply(this,arguments);return"encodings"in s||(s.encodings=[].concat(this.sendEncodings||[{}])),s})}function ah(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}function oh(i,e){if(!(typeof i=="object"&&i.RTCPeerConnection)||e.version>=110)return;const t=i.RTCPeerConnection.prototype.createAnswer;i.RTCPeerConnection.prototype.createAnswer=function(){return this.setParametersPromises&&this.setParametersPromises.length?Promise.all(this.setParametersPromises).then(()=>t.apply(this,arguments)).finally(()=>{this.setParametersPromises=[]}):t.apply(this,arguments)}}const Wc=Object.freeze(Object.defineProperty({__proto__:null,shimAddTransceiver:sh,shimCreateAnswer:oh,shimCreateOffer:ah,shimGetDisplayMedia:Sg,shimGetParameters:rh,shimGetStats:Ql,shimGetUserMedia:Kl,shimOnTrack:Jl,shimPeerConnection:Ya,shimRTCDataChannel:ih,shimReceiverGetStats:th,shimRemoveStream:nh,shimSenderGetStats:eh},Symbol.toStringTag,{value:"Module"}));function ch(i){if(!(typeof i!="object"||!i.RTCPeerConnection)){if("getLocalStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getLocalStreams=function(){return this._localStreams||(this._localStreams=[]),this._localStreams}),!("addStream"in i.RTCPeerConnection.prototype)){const e=i.RTCPeerConnection.prototype.addTrack;i.RTCPeerConnection.prototype.addStream=function(n){this._localStreams||(this._localStreams=[]),this._localStreams.includes(n)||this._localStreams.push(n),n.getAudioTracks().forEach(s=>e.call(this,s,n)),n.getVideoTracks().forEach(s=>e.call(this,s,n))},i.RTCPeerConnection.prototype.addTrack=function(n,...s){return s&&s.forEach(r=>{this._localStreams?this._localStreams.includes(r)||this._localStreams.push(r):this._localStreams=[r]}),e.apply(this,arguments)}}"removeStream"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.removeStream=function(t){this._localStreams||(this._localStreams=[]);const n=this._localStreams.indexOf(t);if(n===-1)return;this._localStreams.splice(n,1);const s=t.getTracks();this.getSenders().forEach(r=>{s.includes(r.track)&&this.removeTrack(r)})})}}function lh(i){if(!(typeof i!="object"||!i.RTCPeerConnection)&&("getRemoteStreams"in i.RTCPeerConnection.prototype||(i.RTCPeerConnection.prototype.getRemoteStreams=function(){return this._remoteStreams?this._remoteStreams:[]}),!("onaddstream"in i.RTCPeerConnection.prototype))){Object.defineProperty(i.RTCPeerConnection.prototype,"onaddstream",{get(){return this._onaddstream},set(t){this._onaddstream&&(this.removeEventListener("addstream",this._onaddstream),this.removeEventListener("track",this._onaddstreampoly)),this.addEventListener("addstream",this._onaddstream=t),this.addEventListener("track",this._onaddstreampoly=n=>{n.streams.forEach(s=>{if(this._remoteStreams||(this._remoteStreams=[]),this._remoteStreams.includes(s))return;this._remoteStreams.push(s);const r=new Event("addstream");r.stream=s,this.dispatchEvent(r)})})}});const e=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){const n=this;return this._onaddstreampoly||this.addEventListener("track",this._onaddstreampoly=function(s){s.streams.forEach(r=>{if(n._remoteStreams||(n._remoteStreams=[]),n._remoteStreams.indexOf(r)>=0)return;n._remoteStreams.push(r);const o=new Event("addstream");o.stream=r,n.dispatchEvent(o)})}),e.apply(n,arguments)}}}function hh(i){if(typeof i!="object"||!i.RTCPeerConnection)return;const e=i.RTCPeerConnection.prototype,t=e.createOffer,n=e.createAnswer,s=e.setLocalDescription,r=e.setRemoteDescription,o=e.addIceCandidate;e.createOffer=function(h,d){const l=arguments.length>=2?arguments[2]:arguments[0],u=t.apply(this,[l]);return d?(u.then(h,d),Promise.resolve()):u},e.createAnswer=function(h,d){const l=arguments.length>=2?arguments[2]:arguments[0],u=n.apply(this,[l]);return d?(u.then(h,d),Promise.resolve()):u};let a=function(c,h,d){const l=s.apply(this,[c]);return d?(l.then(h,d),Promise.resolve()):l};e.setLocalDescription=a,a=function(c,h,d){const l=r.apply(this,[c]);return d?(l.then(h,d),Promise.resolve()):l},e.setRemoteDescription=a,a=function(c,h,d){const l=o.apply(this,[c]);return d?(l.then(h,d),Promise.resolve()):l},e.addIceCandidate=a}function dh(i){const e=i&&i.navigator;if(e.mediaDevices&&e.mediaDevices.getUserMedia){const t=e.mediaDevices,n=t.getUserMedia.bind(t);e.mediaDevices.getUserMedia=s=>n(uh(s))}!e.getUserMedia&&e.mediaDevices&&e.mediaDevices.getUserMedia&&(e.getUserMedia=(function(n,s,r){e.mediaDevices.getUserMedia(n).then(s,r)}).bind(e))}function uh(i){return i&&i.video!==void 0?Object.assign({},i,{video:Vl(i.video)}):i}function fh(i){if(!i.RTCPeerConnection)return;const e=i.RTCPeerConnection;i.RTCPeerConnection=function(n,s){if(n&&n.iceServers){const r=[];for(let o=0;o<n.iceServers.length;o++){let a=n.iceServers[o];a.urls===void 0&&a.url?(yo("RTCIceServer.url","RTCIceServer.urls"),a=JSON.parse(JSON.stringify(a)),a.urls=a.url,delete a.url,r.push(a)):r.push(n.iceServers[o])}n.iceServers=r}return new e(n,s)},i.RTCPeerConnection.prototype=e.prototype,"generateCertificate"in e&&Object.defineProperty(i.RTCPeerConnection,"generateCertificate",{get(){return e.generateCertificate}})}function ph(i){typeof i=="object"&&i.RTCTrackEvent&&"receiver"in i.RTCTrackEvent.prototype&&!("transceiver"in i.RTCTrackEvent.prototype)&&Object.defineProperty(i.RTCTrackEvent.prototype,"transceiver",{get(){return{receiver:this.receiver}}})}function mh(i){const e=i.RTCPeerConnection.prototype.createOffer;i.RTCPeerConnection.prototype.createOffer=function(n){if(n){typeof n.offerToReceiveAudio<"u"&&(n.offerToReceiveAudio=!!n.offerToReceiveAudio);const s=this.getTransceivers().find(o=>o.receiver.track.kind==="audio");n.offerToReceiveAudio===!1&&s?s.direction==="sendrecv"?s.setDirection?s.setDirection("sendonly"):s.direction="sendonly":s.direction==="recvonly"&&(s.setDirection?s.setDirection("inactive"):s.direction="inactive"):n.offerToReceiveAudio===!0&&!s&&this.addTransceiver("audio",{direction:"recvonly"}),typeof n.offerToReceiveVideo<"u"&&(n.offerToReceiveVideo=!!n.offerToReceiveVideo);const r=this.getTransceivers().find(o=>o.receiver.track.kind==="video");n.offerToReceiveVideo===!1&&r?r.direction==="sendrecv"?r.setDirection?r.setDirection("sendonly"):r.direction="sendonly":r.direction==="recvonly"&&(r.setDirection?r.setDirection("inactive"):r.direction="inactive"):n.offerToReceiveVideo===!0&&!r&&this.addTransceiver("video",{direction:"recvonly"})}return e.apply(this,arguments)}}function gh(i){typeof i!="object"||i.AudioContext||(i.AudioContext=i.webkitAudioContext)}const Xc=Object.freeze(Object.defineProperty({__proto__:null,shimAudioContext:gh,shimCallbacksAPI:hh,shimConstraints:uh,shimCreateOfferLegacy:mh,shimGetUserMedia:dh,shimLocalStreamsAPI:ch,shimRTCIceServerUrls:fh,shimRemoteStreamsAPI:lh,shimTrackEventTransceiver:ph},Symbol.toStringTag,{value:"Module"}));function Mg(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var Jr={exports:{}},$c;function bg(){return $c||($c=1,(function(i){const e={};e.generateIdentifier=function(){return Math.random().toString(36).substring(2,12)},e.localCName=e.generateIdentifier(),e.splitLines=function(t){return t.trim().split(`
`).map(n=>n.trim())},e.splitSections=function(t){return t.split(`
m=`).map((s,r)=>(r>0?"m="+s:s).trim()+`\r
`)},e.getDescription=function(t){const n=e.splitSections(t);return n&&n[0]},e.getMediaSections=function(t){const n=e.splitSections(t);return n.shift(),n},e.matchPrefix=function(t,n){return e.splitLines(t).filter(s=>s.indexOf(n)===0)},e.parseCandidate=function(t){let n;t.indexOf("a=candidate:")===0?n=t.substring(12).split(" "):n=t.substring(10).split(" ");const s={foundation:n[0],component:{1:"rtp",2:"rtcp"}[n[1]]||n[1],protocol:n[2].toLowerCase(),priority:parseInt(n[3],10),ip:n[4],address:n[4],port:parseInt(n[5],10),type:n[7]};for(let r=8;r<n.length;r+=2)switch(n[r]){case"raddr":s.relatedAddress=n[r+1];break;case"rport":s.relatedPort=parseInt(n[r+1],10);break;case"tcptype":s.tcpType=n[r+1];break;case"ufrag":s.ufrag=n[r+1],s.usernameFragment=n[r+1];break;default:s[n[r]]===void 0&&(s[n[r]]=n[r+1]);break}return s},e.writeCandidate=function(t){const n=[];n.push(t.foundation);const s=t.component;s==="rtp"?n.push(1):s==="rtcp"?n.push(2):n.push(s),n.push(t.protocol.toUpperCase()),n.push(t.priority),n.push(t.address||t.ip),n.push(t.port);const r=t.type;return n.push("typ"),n.push(r),r!=="host"&&t.relatedAddress&&t.relatedPort!==void 0&&(n.push("raddr"),n.push(t.relatedAddress),n.push("rport"),n.push(t.relatedPort)),t.tcpType&&t.protocol.toLowerCase()==="tcp"&&(n.push("tcptype"),n.push(t.tcpType)),(t.usernameFragment||t.ufrag)&&(n.push("ufrag"),n.push(t.usernameFragment||t.ufrag)),"candidate:"+n.join(" ")},e.parseIceOptions=function(t){return t.substring(14).split(" ")},e.parseRtpMap=function(t){let n=t.substring(9).split(" ");const s={payloadType:parseInt(n.shift(),10)};return n=n[0].split("/"),s.name=n[0],s.clockRate=parseInt(n[1],10),s.channels=n.length===3?parseInt(n[2],10):1,s.numChannels=s.channels,s},e.writeRtpMap=function(t){let n=t.payloadType;t.preferredPayloadType!==void 0&&(n=t.preferredPayloadType);const s=t.channels||t.numChannels||1;return"a=rtpmap:"+n+" "+t.name+"/"+t.clockRate+(s!==1?"/"+s:"")+`\r
`},e.parseExtmap=function(t){const n=t.substring(9).split(" ");return{id:parseInt(n[0],10),direction:n[0].indexOf("/")>0?n[0].split("/")[1]:"sendrecv",uri:n[1],attributes:n.slice(2).join(" ")}},e.writeExtmap=function(t){return"a=extmap:"+(t.id||t.preferredId)+(t.direction&&t.direction!=="sendrecv"?"/"+t.direction:"")+" "+t.uri+(t.attributes?" "+t.attributes:"")+`\r
`},e.parseFmtp=function(t){const n={},s=t.substring(t.indexOf(" ")+1).split(";");for(let r=0;r<s.length;r++){const[o,...a]=s[r].trim().split("=");n[o.trim()]=a.length?a.join("="):void 0}return n},e.writeFmtp=function(t){let n="",s=t.payloadType;if(t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.parameters&&Object.keys(t.parameters).length){const r=[];Object.keys(t.parameters).forEach(o=>{t.parameters[o]!==void 0?r.push(o+"="+t.parameters[o]):r.push(o)}),n+="a=fmtp:"+s+" "+r.join(";")+`\r
`}return n},e.parseRtcpFb=function(t){const n=t.substring(t.indexOf(" ")+1).split(" ");return{type:n.shift(),parameter:n.join(" ")}},e.writeRtcpFb=function(t){let n="",s=t.payloadType;return t.preferredPayloadType!==void 0&&(s=t.preferredPayloadType),t.rtcpFeedback&&t.rtcpFeedback.length&&t.rtcpFeedback.forEach(r=>{n+="a=rtcp-fb:"+s+" "+r.type+(r.parameter&&r.parameter.length?" "+r.parameter:"")+`\r
`}),n},e.parseSsrcMedia=function(t){const n=t.indexOf(" "),s={ssrc:parseInt(t.substring(7,n),10)},r=t.indexOf(":",n);return r>-1?(s.attribute=t.substring(n+1,r),s.value=t.substring(r+1)):s.attribute=t.substring(n+1),s},e.parseSsrcGroup=function(t){const n=t.substring(13).split(" ");return{semantics:n.shift(),ssrcs:n.map(s=>parseInt(s,10))}},e.getMid=function(t){const n=e.matchPrefix(t,"a=mid:")[0];if(n)return n.substring(6)},e.parseFingerprint=function(t){const n=t.substring(14).split(" ");return{algorithm:n[0].toLowerCase(),value:n[1].toUpperCase()}},e.getDtlsParameters=function(t,n){return{role:"auto",fingerprints:e.matchPrefix(t+n,"a=fingerprint:").map(e.parseFingerprint)}},e.writeDtlsParameters=function(t,n){let s="a=setup:"+n+`\r
`;return t.fingerprints.forEach(r=>{s+="a=fingerprint:"+r.algorithm+" "+r.value+`\r
`}),s},e.parseCryptoLine=function(t){const n=t.substring(9).split(" ");return{tag:parseInt(n[0],10),cryptoSuite:n[1],keyParams:n[2],sessionParams:n.slice(3)}},e.writeCryptoLine=function(t){return"a=crypto:"+t.tag+" "+t.cryptoSuite+" "+(typeof t.keyParams=="object"?e.writeCryptoKeyParams(t.keyParams):t.keyParams)+(t.sessionParams?" "+t.sessionParams.join(" "):"")+`\r
`},e.parseCryptoKeyParams=function(t){if(t.indexOf("inline:")!==0)return null;const n=t.substring(7).split("|");return{keyMethod:"inline",keySalt:n[0],lifeTime:n[1],mkiValue:n[2]?n[2].split(":")[0]:void 0,mkiLength:n[2]?n[2].split(":")[1]:void 0}},e.writeCryptoKeyParams=function(t){return t.keyMethod+":"+t.keySalt+(t.lifeTime?"|"+t.lifeTime:"")+(t.mkiValue&&t.mkiLength?"|"+t.mkiValue+":"+t.mkiLength:"")},e.getCryptoParameters=function(t,n){return e.matchPrefix(t+n,"a=crypto:").map(e.parseCryptoLine)},e.getIceParameters=function(t,n){const s=e.matchPrefix(t+n,"a=ice-ufrag:")[0],r=e.matchPrefix(t+n,"a=ice-pwd:")[0];return s&&r?{usernameFragment:s.substring(12),password:r.substring(10)}:null},e.writeIceParameters=function(t){let n="a=ice-ufrag:"+t.usernameFragment+`\r
a=ice-pwd:`+t.password+`\r
`;return t.iceLite&&(n+=`a=ice-lite\r
`),n},e.parseRtpParameters=function(t){const n={codecs:[],headerExtensions:[],fecMechanisms:[],rtcp:[]},r=e.splitLines(t)[0].split(" ");n.profile=r[2];for(let a=3;a<r.length;a++){const c=r[a],h=e.matchPrefix(t,"a=rtpmap:"+c+" ")[0];if(h){const d=e.parseRtpMap(h),l=e.matchPrefix(t,"a=fmtp:"+c+" ");switch(d.parameters=l.length?e.parseFmtp(l[0]):{},d.rtcpFeedback=e.matchPrefix(t,"a=rtcp-fb:"+c+" ").map(e.parseRtcpFb),n.codecs.push(d),d.name.toUpperCase()){case"RED":case"ULPFEC":n.fecMechanisms.push(d.name.toUpperCase());break}}}e.matchPrefix(t,"a=extmap:").forEach(a=>{n.headerExtensions.push(e.parseExtmap(a))});const o=e.matchPrefix(t,"a=rtcp-fb:* ").map(e.parseRtcpFb);return n.codecs.forEach(a=>{o.forEach(c=>{a.rtcpFeedback.find(d=>d.type===c.type&&d.parameter===c.parameter)||a.rtcpFeedback.push(c)})}),n},e.writeRtpDescription=function(t,n){let s="";s+="m="+t+" ",s+=n.codecs.length>0?"9":"0",s+=" "+(n.profile||"UDP/TLS/RTP/SAVPF")+" ",s+=n.codecs.map(o=>o.preferredPayloadType!==void 0?o.preferredPayloadType:o.payloadType).join(" ")+`\r
`,s+=`c=IN IP4 0.0.0.0\r
`,s+=`a=rtcp:9 IN IP4 0.0.0.0\r
`,n.codecs.forEach(o=>{s+=e.writeRtpMap(o),s+=e.writeFmtp(o),s+=e.writeRtcpFb(o)});let r=0;return n.codecs.forEach(o=>{o.maxptime>r&&(r=o.maxptime)}),r>0&&(s+="a=maxptime:"+r+`\r
`),n.headerExtensions&&n.headerExtensions.forEach(o=>{s+=e.writeExtmap(o)}),s},e.parseRtpEncodingParameters=function(t){const n=[],s=e.parseRtpParameters(t),r=s.fecMechanisms.indexOf("RED")!==-1,o=s.fecMechanisms.indexOf("ULPFEC")!==-1,a=e.matchPrefix(t,"a=ssrc:").map(u=>e.parseSsrcMedia(u)).filter(u=>u.attribute==="cname"),c=a.length>0&&a[0].ssrc;let h;const d=e.matchPrefix(t,"a=ssrc-group:FID").map(u=>u.substring(17).split(" ").map(m=>parseInt(m,10)));d.length>0&&d[0].length>1&&d[0][0]===c&&(h=d[0][1]),s.codecs.forEach(u=>{if(u.name.toUpperCase()==="RTX"&&u.parameters.apt){let p={ssrc:c,codecPayloadType:parseInt(u.parameters.apt,10)};c&&h&&(p.rtx={ssrc:h}),n.push(p),r&&(p=JSON.parse(JSON.stringify(p)),p.fec={ssrc:c,mechanism:o?"red+ulpfec":"red"},n.push(p))}}),n.length===0&&c&&n.push({ssrc:c});let l=e.matchPrefix(t,"b=");return l.length&&(l[0].indexOf("b=TIAS:")===0?l=parseInt(l[0].substring(7),10):l[0].indexOf("b=AS:")===0?l=parseInt(l[0].substring(5),10)*1e3*.95-2e3*8:l=void 0,n.forEach(u=>{u.maxBitrate=l})),n},e.parseRtcpParameters=function(t){const n={},s=e.matchPrefix(t,"a=ssrc:").map(a=>e.parseSsrcMedia(a)).filter(a=>a.attribute==="cname")[0];s&&(n.cname=s.value,n.ssrc=s.ssrc);const r=e.matchPrefix(t,"a=rtcp-rsize");n.reducedSize=r.length>0,n.compound=r.length===0;const o=e.matchPrefix(t,"a=rtcp-mux");return n.mux=o.length>0,n},e.writeRtcpParameters=function(t){let n="";return t.reducedSize&&(n+=`a=rtcp-rsize\r
`),t.mux&&(n+=`a=rtcp-mux\r
`),t.ssrc!==void 0&&t.cname&&(n+="a=ssrc:"+t.ssrc+" cname:"+t.cname+`\r
`),n},e.parseMsid=function(t){let n;const s=e.matchPrefix(t,"a=msid:");if(s.length===1)return n=s[0].substring(7).split(" "),{stream:n[0],track:n[1]};const r=e.matchPrefix(t,"a=ssrc:").map(o=>e.parseSsrcMedia(o)).filter(o=>o.attribute==="msid");if(r.length>0)return n=r[0].value.split(" "),{stream:n[0],track:n[1]}},e.parseSctpDescription=function(t){const n=e.parseMLine(t),s=e.matchPrefix(t,"a=max-message-size:");let r;s.length>0&&(r=parseInt(s[0].substring(19),10)),isNaN(r)&&(r=65536);const o=e.matchPrefix(t,"a=sctp-port:");if(o.length>0)return{port:parseInt(o[0].substring(12),10),protocol:n.fmt,maxMessageSize:r};const a=e.matchPrefix(t,"a=sctpmap:");if(a.length>0){const c=a[0].substring(10).split(" ");return{port:parseInt(c[0],10),protocol:c[1],maxMessageSize:r}}},e.writeSctpDescription=function(t,n){let s=[];return t.protocol!=="DTLS/SCTP"?s=["m="+t.kind+" 9 "+t.protocol+" "+n.protocol+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctp-port:"+n.port+`\r
`]:s=["m="+t.kind+" 9 "+t.protocol+" "+n.port+`\r
`,`c=IN IP4 0.0.0.0\r
`,"a=sctpmap:"+n.port+" "+n.protocol+` 65535\r
`],n.maxMessageSize!==void 0&&s.push("a=max-message-size:"+n.maxMessageSize+`\r
`),s.join("")},e.generateSessionId=function(){return Math.random().toString().substr(2,22)},e.writeSessionBoilerplate=function(t,n,s){let r;const o=n!==void 0?n:2;return t?r=t:r=e.generateSessionId(),`v=0\r
o=`+(s||"thisisadapterortc")+" "+r+" "+o+` IN IP4 127.0.0.1\r
s=-\r
t=0 0\r
`},e.getDirection=function(t,n){const s=e.splitLines(t);for(let r=0;r<s.length;r++)switch(s[r]){case"a=sendrecv":case"a=sendonly":case"a=recvonly":case"a=inactive":return s[r].substring(2)}return n?e.getDirection(n):"sendrecv"},e.getKind=function(t){return e.splitLines(t)[0].split(" ")[0].substring(2)},e.isRejected=function(t){return t.split(" ",2)[1]==="0"},e.parseMLine=function(t){const s=e.splitLines(t)[0].substring(2).split(" ");return{kind:s[0],port:parseInt(s[1],10),protocol:s[2],fmt:s.slice(3).join(" ")}},e.parseOLine=function(t){const s=e.matchPrefix(t,"o=")[0].substring(2).split(" ");return{username:s[0],sessionId:s[1],sessionVersion:parseInt(s[2],10),netType:s[3],addressType:s[4],address:s[5]}},e.isValidSDP=function(t){if(typeof t!="string"||t.length===0)return!1;const n=e.splitLines(t);for(let s=0;s<n.length;s++)if(n[s].length<2||n[s].charAt(1)!=="=")return!1;return!0},i.exports=e})(Jr)),Jr.exports}var _h=bg();const Ri=Mg(_h),Eg=Ih({__proto__:null,default:Ri},[_h]);function qs(i){if(!i.RTCIceCandidate||i.RTCIceCandidate&&"foundation"in i.RTCIceCandidate.prototype)return;const e=i.RTCIceCandidate;i.RTCIceCandidate=function(n){if(typeof n=="object"&&n.candidate&&n.candidate.indexOf("a=")===0&&(n=JSON.parse(JSON.stringify(n)),n.candidate=n.candidate.substring(2)),n.candidate&&n.candidate.length){const s=new e(n),r=Ri.parseCandidate(n.candidate);for(const o in r)o in s||Object.defineProperty(s,o,{value:r[o]});return s.toJSON=function(){return{candidate:s.candidate,sdpMid:s.sdpMid,sdpMLineIndex:s.sdpMLineIndex,usernameFragment:s.usernameFragment}},s}return new e(n)},i.RTCIceCandidate.prototype=e.prototype,ti(i,"icecandidate",t=>(t.candidate&&Object.defineProperty(t,"candidate",{value:new i.RTCIceCandidate(t.candidate),writable:"false"}),t))}function qa(i){!i.RTCIceCandidate||i.RTCIceCandidate&&"relayProtocol"in i.RTCIceCandidate.prototype||ti(i,"icecandidate",e=>{if(e.candidate){const t=Ri.parseCandidate(e.candidate.candidate);t.type==="relay"&&(e.candidate.relayProtocol={0:"tls",1:"tcp",2:"udp"}[t.priority>>24])}return e})}function js(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>102||e.browser==="firefox"&&e.version>=113)return;"sctp"in i.RTCPeerConnection.prototype||Object.defineProperty(i.RTCPeerConnection.prototype,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp}});const t=function(a){if(!a||!a.sdp)return!1;const c=Ri.splitSections(a.sdp);return c.shift(),c.some(h=>{const d=Ri.parseMLine(h);return d&&d.kind==="application"&&d.protocol.indexOf("SCTP")!==-1})},n=function(a){const c=a.sdp.match(/mozilla...THIS_IS_SDPARTA-(\d+)/);if(c===null||c.length<2)return-1;const h=parseInt(c[1],10);return h!==h?-1:h},s=function(a){let c=65536;return e.browser==="firefox"&&(e.version<57?a===-1?c=16384:c=2147483637:e.version<60?c=e.version===57?65535:65536:c=2147483637),c},r=function(a,c){let h=65536;e.browser==="firefox"&&e.version===57&&(h=65535);const d=Ri.matchPrefix(a.sdp,"a=max-message-size:");return d.length>0?h=parseInt(d[0].substring(19),10):e.browser==="firefox"&&c!==-1&&(h=2147483637),h},o=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(){if(this._sctp=null,e.browser==="chrome"&&e.version>=76){const{sdpSemantics:c}=this.getConfiguration();c==="plan-b"&&Object.defineProperty(this,"sctp",{get(){return typeof this._sctp>"u"?null:this._sctp},enumerable:!0,configurable:!0})}if(t(arguments[0])){const c=n(arguments[0]),h=s(c),d=r(arguments[0],c);let l;h===0&&d===0?l=Number.POSITIVE_INFINITY:h===0||d===0?l=Math.max(h,d):l=Math.min(h,d);const u={};Object.defineProperty(u,"maxMessageSize",{get(){return l}}),this._sctp=u}return o.apply(this,arguments)}}function Zs(i,e){if(!(i.RTCPeerConnection&&"createDataChannel"in i.RTCPeerConnection.prototype)||e.browser==="chrome"&&e.version>=149||e.browser==="firefox"&&e.version>60)return;function t(s,r){const o=s.send;s.send=function(){const c=arguments[0],h=c.length||c.size||c.byteLength;if(s.readyState==="open"&&r.sctp&&h>r.sctp.maxMessageSize)throw new TypeError("Message too large (can send a maximum of "+r.sctp.maxMessageSize+" bytes)");return o.apply(s,arguments)}}const n=i.RTCPeerConnection.prototype.createDataChannel;i.RTCPeerConnection.prototype.createDataChannel=function(){const r=n.apply(this,arguments);return t(r,this),r},ti(i,"datachannel",s=>(t(s.channel,s.target),s))}function ja(i){if(!i.RTCPeerConnection||"connectionState"in i.RTCPeerConnection.prototype)return;const e=i.RTCPeerConnection.prototype;Object.defineProperty(e,"connectionState",{get(){return{completed:"connected",checking:"connecting"}[this.iceConnectionState]||this.iceConnectionState},enumerable:!0,configurable:!0}),Object.defineProperty(e,"onconnectionstatechange",{get(){return this._onconnectionstatechange||null},set(t){this._onconnectionstatechange&&(this.removeEventListener("connectionstatechange",this._onconnectionstatechange),delete this._onconnectionstatechange),t&&this.addEventListener("connectionstatechange",this._onconnectionstatechange=t)},enumerable:!0,configurable:!0}),["setLocalDescription","setRemoteDescription"].forEach(t=>{const n=e[t];e[t]=function(){return this._connectionstatechangepoly||(this._connectionstatechangepoly=s=>{const r=s.target;if(r._lastConnectionState!==r.connectionState){r._lastConnectionState=r.connectionState;const o=new Event("connectionstatechange",s);r.dispatchEvent(o)}return s},this.addEventListener("iceconnectionstatechange",this._connectionstatechangepoly)),n.apply(this,arguments)}})}function Za(i,e){if(!i.RTCPeerConnection||e.browser==="chrome"&&e.version>=71||e.browser==="safari"&&e._safariVersion>=13.1)return;const t=i.RTCPeerConnection.prototype.setRemoteDescription;i.RTCPeerConnection.prototype.setRemoteDescription=function(s){if(s&&s.sdp&&s.sdp.indexOf(`
a=extmap-allow-mixed`)!==-1){const r=s.sdp.split(`
`).filter(o=>o.trim()!=="a=extmap-allow-mixed").join(`
`);i.RTCSessionDescription&&s instanceof i.RTCSessionDescription?arguments[0]=new i.RTCSessionDescription({type:s.type,sdp:r}):s.sdp=r}return t.apply(this,arguments)}}function Ks(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.addIceCandidate;!t||t.length===0||(i.RTCPeerConnection.prototype.addIceCandidate=function(){return arguments[0]?(e.browser==="chrome"&&e.version<78||e.browser==="firefox"&&e.version<68||e.browser==="safari")&&arguments[0]&&arguments[0].candidate===""?Promise.resolve():t.apply(this,arguments):(arguments[1]&&arguments[1].apply(null),Promise.resolve())})}function Js(i,e){if(!(i.RTCPeerConnection&&i.RTCPeerConnection.prototype))return;const t=i.RTCPeerConnection.prototype.setLocalDescription;!t||t.length===0||(i.RTCPeerConnection.prototype.setLocalDescription=function(){let s=arguments[0]||{};if(typeof s!="object"||s.type&&s.sdp)return t.apply(this,arguments);if(s={type:s.type,sdp:s.sdp},!s.type)switch(this.signalingState){case"stable":case"have-local-offer":case"have-remote-pranswer":s.type="offer";break;default:s.type="answer";break}return s.sdp||s.type!=="offer"&&s.type!=="answer"?t.apply(this,[s]):(s.type==="offer"?this.createOffer:this.createAnswer).apply(this).then(o=>t.apply(this,[o]))})}const Tg=Object.freeze(Object.defineProperty({__proto__:null,removeExtmapAllowMixed:Za,shimAddIceCandidateNullOrEmpty:Ks,shimConnectionState:ja,shimMaxMessageSize:js,shimParameterlessSetLocalDescription:Js,shimRTCIceCandidate:qs,shimRTCIceCandidateRelayProtocol:qa,shimSendThrowTypeError:Zs},Symbol.toStringTag,{value:"Module"}));function Cg({window:i}={},e={shimChrome:!0,shimFirefox:!0,shimSafari:!0}){const t=vo,n=xg(i),s={browserDetails:n,commonShim:Tg,extractVersion:ts,disableLog:vg,disableWarnings:yg,sdp:Eg};switch(n.browser){case"chrome":if(!Gc||!$a||!e.shimChrome)return t("Chrome shim is not included in this adapter release."),s;if(n.version===null)return t("Chrome shim can not determine version, not shimming."),s;t("adapter.js shimming chrome."),s.browserShim=Gc,Ks(i,n),Js(i),Gl(i,n),Wl(i),$a(i,n),Xl(i,n),jl(i,n),$l(i),Yl(i,n),Zl(i,n),qs(i),qa(i),ja(i),js(i,n),Zs(i,n),Za(i,n);break;case"firefox":if(!Wc||!Ya||!e.shimFirefox)return t("Firefox shim is not included in this adapter release."),s;t("adapter.js shimming firefox."),s.browserShim=Wc,Ks(i,n),Js(i),Kl(i,n),Ya(i,n),Ql(i,n),Jl(i),nh(i),eh(i),th(i),ih(i),sh(i,n),rh(i,n),ah(i,n),oh(i,n),qs(i),ja(i),js(i,n),Zs(i,n);break;case"safari":if(!Xc||!e.shimSafari)return t("Safari shim is not included in this adapter release."),s;t("adapter.js shimming safari."),s.browserShim=Xc,Ks(i,n),Js(i),fh(i),mh(i),hh(i),ch(i),lh(i),ph(i),dh(i),gh(i),qs(i),qa(i),js(i,n),Zs(i,n),Za(i,n);break;default:t("Unsupported browser!");break}return s}const Yc=Cg({window:typeof window>"u"?void 0:window});function ni(i,e,t,n){Object.defineProperty(i,e,{get:t,set:n,enumerable:!0,configurable:!0})}class vh{constructor(){this.chunkedMTU=16300,this._dataCount=1,this.chunk=e=>{const t=[],n=e.byteLength,s=Math.ceil(n/this.chunkedMTU);let r=0,o=0;for(;o<n;){const a=Math.min(n,o+this.chunkedMTU),c=e.slice(o,a),h={__peerData:this._dataCount,n:r,data:c,total:s};t.push(h),o=a,r++}return this._dataCount++,t}}}function wg(i){let e=0;for(const s of i)e+=s.byteLength;const t=new Uint8Array(e);let n=0;for(const s of i)t.set(s,n),n+=s.byteLength;return t}const Qr=Yc.default||Yc,Ji=new class{isWebRTCSupported(){return typeof RTCPeerConnection<"u"}isBrowserSupported(){const i=this.getBrowser(),e=this.getVersion();return this.supportedBrowsers.includes(i)?i==="chrome"?e>=this.minChromeVersion:i==="firefox"?e>=this.minFirefoxVersion:i==="safari"?!this.isIOS&&e>=this.minSafariVersion:!1:!1}getBrowser(){return Qr.browserDetails.browser}getVersion(){return Qr.browserDetails.version||0}isUnifiedPlanSupported(){const i=this.getBrowser(),e=Qr.browserDetails.version||0;if(i==="chrome"&&e<this.minChromeVersion)return!1;if(i==="firefox"&&e>=this.minFirefoxVersion)return!0;if(!window.RTCRtpTransceiver||!("currentDirection"in RTCRtpTransceiver.prototype))return!1;let t,n=!1;try{t=new RTCPeerConnection,t.addTransceiver("audio"),n=!0}catch{}finally{t&&t.close()}return n}toString(){return`Supports:
    browser:${this.getBrowser()}
    version:${this.getVersion()}
    isIOS:${this.isIOS}
    isWebRTCSupported:${this.isWebRTCSupported()}
    isBrowserSupported:${this.isBrowserSupported()}
    isUnifiedPlanSupported:${this.isUnifiedPlanSupported()}`}constructor(){this.isIOS=typeof navigator<"u"?["iPad","iPhone","iPod"].includes(navigator.platform):!1,this.supportedBrowsers=["firefox","chrome","safari"],this.minFirefoxVersion=59,this.minChromeVersion=72,this.minSafariVersion=605}},Ag=i=>!i||/^[A-Za-z0-9]+(?:[ _-][A-Za-z0-9]+)*$/.test(i),yh=()=>Math.random().toString(36).slice(2),qc={iceServers:[{urls:"stun:stun.l.google.com:19302"},{urls:["turn:eu-0.turn.peerjs.com:3478","turn:us-0.turn.peerjs.com:3478"],username:"peerjs",credential:"peerjsp"}],sdpSemantics:"unified-plan"};class Rg extends vh{noop(){}blobToArrayBuffer(e,t){const n=new FileReader;return n.onload=function(s){s.target&&t(s.target.result)},n.readAsArrayBuffer(e),n}binaryStringToArrayBuffer(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++)t[n]=e.charCodeAt(n)&255;return t.buffer}isSecure(){return location.protocol==="https:"}constructor(...e){super(...e),this.CLOUD_HOST="0.peerjs.com",this.CLOUD_PORT=443,this.chunkedBrowsers={Chrome:1,chrome:1},this.defaultConfig=qc,this.browser=Ji.getBrowser(),this.browserVersion=Ji.getVersion(),this.pack=Fl,this.unpack=Ol,this.supports=(function(){const t={browser:Ji.isBrowserSupported(),webRTC:Ji.isWebRTCSupported(),audioVideo:!1,data:!1,binaryBlob:!1,reliable:!1};if(!t.webRTC)return t;let n;try{n=new RTCPeerConnection(qc),t.audioVideo=!0;let s;try{s=n.createDataChannel("_PEERJSTEST",{ordered:!0}),t.data=!0,t.reliable=!!s.ordered;try{s.binaryType="blob",t.binaryBlob=!Ji.isIOS}catch{}}catch{}finally{s&&s.close()}}catch{}finally{n&&n.close()}return t})(),this.validateId=Ag,this.randomToken=yh}}const Dt=new Rg,Pg="PeerJS: ";class Ig{get logLevel(){return this._logLevel}set logLevel(e){this._logLevel=e}log(...e){this._logLevel>=3&&this._print(3,...e)}warn(...e){this._logLevel>=2&&this._print(2,...e)}error(...e){this._logLevel>=1&&this._print(1,...e)}setLogFunction(e){this._print=e}_print(e,...t){const n=[Pg,...t];for(const s in n)n[s]instanceof Error&&(n[s]="("+n[s].name+") "+n[s].message);e>=3?console.log(...n):e>=2?console.warn("WARNING",...n):e>=1&&console.error("ERROR",...n)}constructor(){this._logLevel=0}}var pe=new Ig,xo={},Dg=Object.prototype.hasOwnProperty,Pt="~";function os(){}Object.create&&(os.prototype=Object.create(null),new os().__proto__||(Pt=!1));function Lg(i,e,t){this.fn=i,this.context=e,this.once=t||!1}function xh(i,e,t,n,s){if(typeof t!="function")throw new TypeError("The listener must be a function");var r=new Lg(t,n||i,s),o=Pt?Pt+e:e;return i._events[o]?i._events[o].fn?i._events[o]=[i._events[o],r]:i._events[o].push(r):(i._events[o]=r,i._eventsCount++),i}function Qs(i,e){--i._eventsCount===0?i._events=new os:delete i._events[e]}function Ct(){this._events=new os,this._eventsCount=0}Ct.prototype.eventNames=function(){var e=[],t,n;if(this._eventsCount===0)return e;for(n in t=this._events)Dg.call(t,n)&&e.push(Pt?n.slice(1):n);return Object.getOwnPropertySymbols?e.concat(Object.getOwnPropertySymbols(t)):e};Ct.prototype.listeners=function(e){var t=Pt?Pt+e:e,n=this._events[t];if(!n)return[];if(n.fn)return[n.fn];for(var s=0,r=n.length,o=new Array(r);s<r;s++)o[s]=n[s].fn;return o};Ct.prototype.listenerCount=function(e){var t=Pt?Pt+e:e,n=this._events[t];return n?n.fn?1:n.length:0};Ct.prototype.emit=function(e,t,n,s,r,o){var a=Pt?Pt+e:e;if(!this._events[a])return!1;var c=this._events[a],h=arguments.length,d,l;if(c.fn){switch(c.once&&this.removeListener(e,c.fn,void 0,!0),h){case 1:return c.fn.call(c.context),!0;case 2:return c.fn.call(c.context,t),!0;case 3:return c.fn.call(c.context,t,n),!0;case 4:return c.fn.call(c.context,t,n,s),!0;case 5:return c.fn.call(c.context,t,n,s,r),!0;case 6:return c.fn.call(c.context,t,n,s,r,o),!0}for(l=1,d=new Array(h-1);l<h;l++)d[l-1]=arguments[l];c.fn.apply(c.context,d)}else{var u=c.length,p;for(l=0;l<u;l++)switch(c[l].once&&this.removeListener(e,c[l].fn,void 0,!0),h){case 1:c[l].fn.call(c[l].context);break;case 2:c[l].fn.call(c[l].context,t);break;case 3:c[l].fn.call(c[l].context,t,n);break;case 4:c[l].fn.call(c[l].context,t,n,s);break;default:if(!d)for(p=1,d=new Array(h-1);p<h;p++)d[p-1]=arguments[p];c[l].fn.apply(c[l].context,d)}}return!0};Ct.prototype.on=function(e,t,n){return xh(this,e,t,n,!1)};Ct.prototype.once=function(e,t,n){return xh(this,e,t,n,!0)};Ct.prototype.removeListener=function(e,t,n,s){var r=Pt?Pt+e:e;if(!this._events[r])return this;if(!t)return Qs(this,r),this;var o=this._events[r];if(o.fn)o.fn===t&&(!s||o.once)&&(!n||o.context===n)&&Qs(this,r);else{for(var a=0,c=[],h=o.length;a<h;a++)(o[a].fn!==t||s&&!o[a].once||n&&o[a].context!==n)&&c.push(o[a]);c.length?this._events[r]=c.length===1?c[0]:c:Qs(this,r)}return this};Ct.prototype.removeAllListeners=function(e){var t;return e?(t=Pt?Pt+e:e,this._events[t]&&Qs(this,t)):(this._events=new os,this._eventsCount=0),this};Ct.prototype.off=Ct.prototype.removeListener;Ct.prototype.addListener=Ct.prototype.on;Ct.prefixed=Pt;Ct.EventEmitter=Ct;xo=Ct;var ii={};ni(ii,"ConnectionType",()=>zn);ni(ii,"PeerErrorType",()=>pt);ni(ii,"BaseConnectionErrorType",()=>Ka);ni(ii,"DataConnectionErrorType",()=>So);ni(ii,"SerializationType",()=>mr);ni(ii,"SocketEventType",()=>Pn);ni(ii,"ServerMessageType",()=>Tt);var zn=(function(i){return i.Data="data",i.Media="media",i})({}),pt=(function(i){return i.BrowserIncompatible="browser-incompatible",i.Disconnected="disconnected",i.InvalidID="invalid-id",i.InvalidKey="invalid-key",i.Network="network",i.PeerUnavailable="peer-unavailable",i.SslUnavailable="ssl-unavailable",i.ServerError="server-error",i.SocketError="socket-error",i.SocketClosed="socket-closed",i.UnavailableID="unavailable-id",i.WebRTC="webrtc",i})({}),Ka=(function(i){return i.NegotiationFailed="negotiation-failed",i.ConnectionClosed="connection-closed",i})({}),So=(function(i){return i.NotOpenYet="not-open-yet",i.MessageToBig="message-too-big",i})({}),mr=(function(i){return i.Binary="binary",i.BinaryUTF8="binary-utf8",i.JSON="json",i.None="raw",i})({}),Pn=(function(i){return i.Message="message",i.Disconnected="disconnected",i.Error="error",i.Close="close",i})({}),Tt=(function(i){return i.Heartbeat="HEARTBEAT",i.Candidate="CANDIDATE",i.Offer="OFFER",i.Answer="ANSWER",i.Open="OPEN",i.Error="ERROR",i.IdTaken="ID-TAKEN",i.InvalidKey="INVALID-KEY",i.Leave="LEAVE",i.Expire="EXPIRE",i})({});const Sh="1.5.5";class Ug extends xo.EventEmitter{constructor(e,t,n,s,r,o=5e3){super(),this.pingInterval=o,this._disconnected=!0,this._messagesQueue=[];const a=e?"wss://":"ws://";this._baseUrl=a+t+":"+n+s+"peerjs?key="+r}start(e,t){this._id=e;const n=`${this._baseUrl}&id=${e}&token=${t}`;this._socket||!this._disconnected||(this._socket=new WebSocket(n+"&version="+Sh),this._disconnected=!1,this._socket.onmessage=s=>{let r;try{r=JSON.parse(s.data),pe.log("Server message received:",r)}catch{pe.log("Invalid server message",s.data);return}this.emit(Pn.Message,r)},this._socket.onclose=s=>{this._disconnected||(pe.log("Socket closed.",s),this._cleanup(),this._disconnected=!0,this.emit(Pn.Disconnected))},this._socket.onopen=()=>{this._disconnected||(this._sendQueuedMessages(),pe.log("Socket open"),this._scheduleHeartbeat())})}_scheduleHeartbeat(){this._wsPingTimer=setTimeout(()=>{this._sendHeartbeat()},this.pingInterval)}_sendHeartbeat(){if(!this._wsOpen()){pe.log("Cannot send heartbeat, because socket closed");return}const e=JSON.stringify({type:Tt.Heartbeat});this._socket.send(e),this._scheduleHeartbeat()}_wsOpen(){return!!this._socket&&this._socket.readyState===1}_sendQueuedMessages(){const e=[...this._messagesQueue];this._messagesQueue=[];for(const t of e)this.send(t)}send(e){if(this._disconnected)return;if(!this._id){this._messagesQueue.push(e);return}if(!e.type){this.emit(Pn.Error,"Invalid message");return}if(!this._wsOpen())return;const t=JSON.stringify(e);this._socket.send(t)}close(){this._disconnected||(this._cleanup(),this._disconnected=!0)}_cleanup(){this._socket&&(this._socket.onopen=this._socket.onmessage=this._socket.onclose=null,this._socket.close(),this._socket=void 0),clearTimeout(this._wsPingTimer)}}class Mh{constructor(e){this.connection=e}startConnection(e){const t=this._startPeerConnection();if(this.connection.peerConnection=t,this.connection.type===zn.Media&&e._stream&&this._addTracksToConnection(e._stream,t),e.originator){const n=this.connection,s={ordered:!!e.reliable},r=t.createDataChannel(n.label,s);n._initializeDataChannel(r),this._makeOffer()}else this.handleSDP("OFFER",e.sdp)}_startPeerConnection(){pe.log("Creating RTCPeerConnection.");const e=new RTCPeerConnection(this.connection.provider.options.config);return this._setupListeners(e),e}_setupListeners(e){const t=this.connection.peer,n=this.connection.connectionId,s=this.connection.type,r=this.connection.provider;pe.log("Listening for ICE candidates."),e.onicecandidate=o=>{!o.candidate||!o.candidate.candidate||(pe.log(`Received ICE candidates for ${t}:`,o.candidate),r.socket.send({type:Tt.Candidate,payload:{candidate:o.candidate,type:s,connectionId:n},dst:t}))},e.oniceconnectionstatechange=()=>{switch(e.iceConnectionState){case"failed":pe.log("iceConnectionState is failed, closing connections to "+t),this.connection.emitError(Ka.NegotiationFailed,"Negotiation of connection to "+t+" failed."),this.connection.close();break;case"closed":pe.log("iceConnectionState is closed, closing connections to "+t),this.connection.emitError(Ka.ConnectionClosed,"Connection to "+t+" closed."),this.connection.close();break;case"disconnected":pe.log("iceConnectionState changed to disconnected on the connection with "+t);break;case"completed":e.onicecandidate=()=>{};break}this.connection.emit("iceStateChanged",e.iceConnectionState)},pe.log("Listening for data channel"),e.ondatachannel=o=>{pe.log("Received data channel");const a=o.channel;r.getConnection(t,n)._initializeDataChannel(a)},pe.log("Listening for remote stream"),e.ontrack=o=>{pe.log("Received remote stream");const a=o.streams[0],c=r.getConnection(t,n);if(c.type===zn.Media){const h=c;this._addStreamToMediaConnection(a,h)}}}cleanup(){pe.log("Cleaning up PeerConnection to "+this.connection.peer);const e=this.connection.peerConnection;if(!e)return;this.connection.peerConnection=null,e.onicecandidate=e.oniceconnectionstatechange=e.ondatachannel=e.ontrack=()=>{};const t=e.signalingState!=="closed";let n=!1;const s=this.connection.dataChannel;s&&(n=!!s.readyState&&s.readyState!=="closed"),(t||n)&&e.close()}async _makeOffer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createOffer(this.connection.options.constraints);pe.log("Created offer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),pe.log("Set localDescription:",n,`for:${this.connection.peer}`);let s={sdp:n,type:this.connection.type,connectionId:this.connection.connectionId,metadata:this.connection.metadata};if(this.connection.type===zn.Data){const r=this.connection;s={...s,label:r.label,reliable:r.reliable,serialization:r.serialization}}t.socket.send({type:Tt.Offer,payload:s,dst:this.connection.peer})}catch(s){s!="OperationError: Failed to set local offer sdp: Called in wrong state: kHaveRemoteOffer"&&(t.emitError(pt.WebRTC,s),pe.log("Failed to setLocalDescription, ",s))}}catch(n){t.emitError(pt.WebRTC,n),pe.log("Failed to createOffer, ",n)}}async _makeAnswer(){const e=this.connection.peerConnection,t=this.connection.provider;try{const n=await e.createAnswer();pe.log("Created answer."),this.connection.options.sdpTransform&&typeof this.connection.options.sdpTransform=="function"&&(n.sdp=this.connection.options.sdpTransform(n.sdp)||n.sdp);try{await e.setLocalDescription(n),pe.log("Set localDescription:",n,`for:${this.connection.peer}`),t.socket.send({type:Tt.Answer,payload:{sdp:n,type:this.connection.type,connectionId:this.connection.connectionId},dst:this.connection.peer})}catch(s){t.emitError(pt.WebRTC,s),pe.log("Failed to setLocalDescription, ",s)}}catch(n){t.emitError(pt.WebRTC,n),pe.log("Failed to create answer, ",n)}}async handleSDP(e,t){t=new RTCSessionDescription(t);const n=this.connection.peerConnection,s=this.connection.provider;pe.log("Setting remote description",t);const r=this;try{await n.setRemoteDescription(t),pe.log(`Set remoteDescription:${e} for:${this.connection.peer}`),e==="OFFER"&&await r._makeAnswer()}catch(o){s.emitError(pt.WebRTC,o),pe.log("Failed to setRemoteDescription, ",o)}}async handleCandidate(e){pe.log("handleCandidate:",e);try{await this.connection.peerConnection.addIceCandidate(e),pe.log(`Added ICE candidate for:${this.connection.peer}`)}catch(t){this.connection.provider.emitError(pt.WebRTC,t),pe.log("Failed to handleCandidate, ",t)}}_addTracksToConnection(e,t){if(pe.log(`add tracks from stream ${e.id} to peer connection`),!t.addTrack)return pe.error("Your browser does't support RTCPeerConnection#addTrack. Ignored.");e.getTracks().forEach(n=>{t.addTrack(n,e)})}_addStreamToMediaConnection(e,t){pe.log(`add stream ${e.id} to media connection ${t.connectionId}`),t.addStream(e)}}class bh extends xo.EventEmitter{emitError(e,t){pe.error("Error:",t),this.emit("error",new zg(`${e}`,t))}}class zg extends Error{constructor(e,t){typeof t=="string"?super(t):(super(),Object.assign(this,t)),this.type=e}}class Eh extends bh{get open(){return this._open}constructor(e,t,n){super(),this.peer=e,this.provider=t,this.options=n,this._open=!1,this.metadata=n.metadata}}var Qa;const ns=class ns extends Eh{get type(){return zn.Media}get localStream(){return this._localStream}get remoteStream(){return this._remoteStream}constructor(e,t,n){super(e,t,n),this._localStream=this.options._stream,this.connectionId=this.options.connectionId||ns.ID_PREFIX+Dt.randomToken(),this._negotiator=new Mh(this),this._localStream&&this._negotiator.startConnection({_stream:this._localStream,originator:!0})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{pe.log(`DC#${this.connectionId} dc connection success`),this.emit("willCloseOnRemote")},this.dataChannel.onclose=()=>{pe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}addStream(e){pe.log("Receiving stream",e),this._remoteStream=e,super.emit("stream",e)}handleMessage(e){const t=e.type,n=e.payload;switch(e.type){case Tt.Answer:this._negotiator.handleSDP(t,n.sdp),this._open=!0;break;case Tt.Candidate:this._negotiator.handleCandidate(n.candidate);break;default:pe.warn(`Unrecognized message type:${t} from peer:${this.peer}`);break}}answer(e,t={}){if(this._localStream){pe.warn("Local stream already exists on this MediaConnection. Are you answering a call twice?");return}this._localStream=e,t&&t.sdpTransform&&(this.options.sdpTransform=t.sdpTransform),this._negotiator.startConnection({...this.options._payload,_stream:e});const n=this.provider._getMessages(this.connectionId);for(const s of n)this.handleMessage(s);this._open=!0}close(){this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this._localStream=null,this._remoteStream=null,this.provider&&(this.provider._removeConnection(this),this.provider=null),this.options&&this.options._stream&&(this.options._stream=null),this.open&&(this._open=!1,super.emit("close"))}};Qa=new WeakMap,Vi(ns,Qa,ns.ID_PREFIX="mc_");let ar=ns;class Ng{constructor(e){this._options=e}_buildRequest(e){const t=this._options.secure?"https":"http",{host:n,port:s,path:r,key:o}=this._options,a=new URL(`${t}://${n}:${s}${r}${o}/${e}`);return a.searchParams.set("ts",`${Date.now()}${Math.random()}`),a.searchParams.set("version",Sh),fetch(a.href,{referrerPolicy:this._options.referrerPolicy})}async retrieveId(){try{const e=await this._buildRequest("id");if(e.status!==200)throw new Error(`Error. Status:${e.status}`);return e.text()}catch(e){pe.error("Error retrieving ID",e);let t="";throw this._options.path==="/"&&this._options.host!==Dt.CLOUD_HOST&&(t=" If you passed in a `path` to your self-hosted PeerServer, you'll also need to pass in that same path when creating a new Peer."),new Error("Could not get an ID from the server."+t)}}async listAllPeers(){try{const e=await this._buildRequest("peers");if(e.status!==200){if(e.status===401){let t="";throw this._options.host===Dt.CLOUD_HOST?t="It looks like you're using the cloud server. You can email team@peerjs.com to enable peer listing for your API key.":t="You need to enable `allow_discovery` on your self-hosted PeerServer to use this feature.",new Error("It doesn't look like you have permission to list peers IDs. "+t)}throw new Error(`Error. Status:${e.status}`)}return e.json()}catch(e){throw pe.error("Error retrieving list peers",e),new Error("Could not get list peers from the server."+e)}}}var eo,to;const jn=class jn extends Eh{get type(){return zn.Data}constructor(e,t,n){super(e,t,n),this.connectionId=this.options.connectionId||jn.ID_PREFIX+yh(),this.label=this.options.label||this.connectionId,this.reliable=!!this.options.reliable,this._negotiator=new Mh(this),this._negotiator.startConnection(this.options._payload||{originator:!0,reliable:this.reliable})}_initializeDataChannel(e){this.dataChannel=e,this.dataChannel.onopen=()=>{pe.log(`DC#${this.connectionId} dc connection success`),this._open=!0,this.emit("open")},this.dataChannel.onmessage=t=>{pe.log(`DC#${this.connectionId} dc onmessage:`,t.data)},this.dataChannel.onclose=()=>{pe.log(`DC#${this.connectionId} dc closed for:`,this.peer),this.close()}}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._negotiator&&(this._negotiator.cleanup(),this._negotiator=null),this.provider&&(this.provider._removeConnection(this),this.provider=null),this.dataChannel&&(this.dataChannel.onopen=null,this.dataChannel.onmessage=null,this.dataChannel.onclose=null,this.dataChannel=null),this.open&&(this._open=!1,super.emit("close"))}send(e,t=!1){if(!this.open){this.emitError(So.NotOpenYet,"Connection is not open. You should listen for the `open` event before sending messages.");return}return this._send(e,t)}async handleMessage(e){const t=e.payload;switch(e.type){case Tt.Answer:await this._negotiator.handleSDP(e.type,t.sdp);break;case Tt.Candidate:await this._negotiator.handleCandidate(t.candidate);break;default:pe.warn("Unrecognized message type:",e.type,"from peer:",this.peer);break}}};eo=new WeakMap,to=new WeakMap,Vi(jn,eo,jn.ID_PREFIX="dc_"),Vi(jn,to,jn.MAX_BUFFERED_AMOUNT=8388608);let or=jn;class Mo extends or{get bufferSize(){return this._bufferSize}_initializeDataChannel(e){super._initializeDataChannel(e),this.dataChannel.binaryType="arraybuffer",this.dataChannel.addEventListener("message",t=>this._handleDataMessage(t))}_bufferedSend(e){(this._buffering||!this._trySend(e))&&(this._buffer.push(e),this._bufferSize=this._buffer.length)}_trySend(e){if(!this.open)return!1;if(this.dataChannel.bufferedAmount>or.MAX_BUFFERED_AMOUNT)return this._buffering=!0,setTimeout(()=>{this._buffering=!1,this._tryBuffer()},50),!1;try{this.dataChannel.send(e)}catch(t){return pe.error(`DC#:${this.connectionId} Error when sending:`,t),this._buffering=!0,this.close(),!1}return!0}_tryBuffer(){if(!this.open||this._buffer.length===0)return;const e=this._buffer[0];this._trySend(e)&&(this._buffer.shift(),this._bufferSize=this._buffer.length,this._tryBuffer())}close(e){if(e!=null&&e.flush){this.send({__peerData:{type:"close"}});return}this._buffer=[],this._bufferSize=0,super.close()}constructor(...e){super(...e),this._buffer=[],this._bufferSize=0,this._buffering=!1}}class ea extends Mo{close(e){super.close(e),this._chunkedData={}}constructor(e,t,n){super(e,t,n),this.chunker=new vh,this.serialization=mr.Binary,this._chunkedData={}}_handleDataMessage({data:e}){const t=Ol(e),n=t.__peerData;if(n){if(n.type==="close"){this.close();return}this._handleChunk(t);return}this.emit("data",t)}_handleChunk(e){const t=e.__peerData,n=this._chunkedData[t]||{data:[],count:0,total:e.total};if(n.data[e.n]=new Uint8Array(e.data),n.count++,this._chunkedData[t]=n,n.total===n.count){delete this._chunkedData[t];const s=wg(n.data);this._handleDataMessage({data:s})}}_send(e,t){const n=Fl(e);if(n instanceof Promise)return this._send_blob(n);if(!t&&n.byteLength>this.chunker.chunkedMTU){this._sendChunks(n);return}this._bufferedSend(n)}async _send_blob(e){const t=await e;if(t.byteLength>this.chunker.chunkedMTU){this._sendChunks(t);return}this._bufferedSend(t)}_sendChunks(e){const t=this.chunker.chunk(e);pe.log(`DC#${this.connectionId} Try to send ${t.length} chunks...`);for(const n of t)this.send(n,!0)}}class kg extends Mo{_handleDataMessage({data:e}){super.emit("data",e)}_send(e,t){this._bufferedSend(e)}constructor(...e){super(...e),this.serialization=mr.None}}class Og extends Mo{_handleDataMessage({data:e}){const t=this.parse(this.decoder.decode(e)),n=t.__peerData;if(n&&n.type==="close"){this.close();return}this.emit("data",t)}_send(e,t){const n=this.encoder.encode(this.stringify(e));if(n.byteLength>=Dt.chunkedMTU){this.emitError(So.MessageToBig,"Message too big for JSON channel");return}this._bufferedSend(n)}constructor(...e){super(...e),this.serialization=mr.JSON,this.encoder=new TextEncoder,this.decoder=new TextDecoder,this.stringify=JSON.stringify,this.parse=JSON.parse}}var no;const is=class is extends bh{get id(){return this._id}get options(){return this._options}get open(){return this._open}get socket(){return this._socket}get connections(){const e=Object.create(null);for(const[t,n]of this._connections)e[t]=n;return e}get destroyed(){return this._destroyed}get disconnected(){return this._disconnected}constructor(e,t){super(),this._serializers={raw:kg,json:Og,binary:ea,"binary-utf8":ea,default:ea},this._id=null,this._lastServerId=null,this._destroyed=!1,this._disconnected=!1,this._open=!1,this._connections=new Map,this._lostMessages=new Map;let n;if(e&&e.constructor==Object?t=e:e&&(n=e.toString()),t={debug:0,host:Dt.CLOUD_HOST,port:Dt.CLOUD_PORT,path:"/",key:is.DEFAULT_KEY,token:Dt.randomToken(),config:Dt.defaultConfig,referrerPolicy:"strict-origin-when-cross-origin",serializers:{},...t},this._options=t,this._serializers={...this._serializers,...this.options.serializers},this._options.host==="/"&&(this._options.host=window.location.hostname),this._options.path&&(this._options.path[0]!=="/"&&(this._options.path="/"+this._options.path),this._options.path[this._options.path.length-1]!=="/"&&(this._options.path+="/")),this._options.secure===void 0&&this._options.host!==Dt.CLOUD_HOST?this._options.secure=Dt.isSecure():this._options.host==Dt.CLOUD_HOST&&(this._options.secure=!0),this._options.logFunction&&pe.setLogFunction(this._options.logFunction),pe.logLevel=this._options.debug||0,this._api=new Ng(t),this._socket=this._createServerConnection(),!Dt.supports.audioVideo&&!Dt.supports.data){this._delayedAbort(pt.BrowserIncompatible,"The current browser does not support WebRTC");return}if(n&&!Dt.validateId(n)){this._delayedAbort(pt.InvalidID,`ID "${n}" is invalid`);return}n?this._initialize(n):this._api.retrieveId().then(s=>this._initialize(s)).catch(s=>this._abort(pt.ServerError,s))}_createServerConnection(){const e=new Ug(this._options.secure,this._options.host,this._options.port,this._options.path,this._options.key,this._options.pingInterval);return e.on(Pn.Message,t=>{this._handleMessage(t)}),e.on(Pn.Error,t=>{this._abort(pt.SocketError,t)}),e.on(Pn.Disconnected,()=>{this.disconnected||(this.emitError(pt.Network,"Lost connection to server."),this.disconnect())}),e.on(Pn.Close,()=>{this.disconnected||this._abort(pt.SocketClosed,"Underlying socket is already closed.")}),e}_initialize(e){this._id=e,this.socket.start(e,this._options.token)}_handleMessage(e){const t=e.type,n=e.payload,s=e.src;switch(t){case Tt.Open:this._lastServerId=this.id,this._open=!0,this.emit("open",this.id);break;case Tt.Error:this._abort(pt.ServerError,n.msg);break;case Tt.IdTaken:this._abort(pt.UnavailableID,`ID "${this.id}" is taken`);break;case Tt.InvalidKey:this._abort(pt.InvalidKey,`API KEY "${this._options.key}" is invalid`);break;case Tt.Leave:pe.log(`Received leave message from ${s}`),this._cleanupPeer(s),this._connections.delete(s);break;case Tt.Expire:this.emitError(pt.PeerUnavailable,`Could not connect to peer ${s}`);break;case Tt.Offer:{const r=n.connectionId;let o=this.getConnection(s,r);if(o&&(o.close(),pe.warn(`Offer received for existing Connection ID:${r}`)),n.type===zn.Media){const c=new ar(s,this,{connectionId:r,_payload:n,metadata:n.metadata});o=c,this._addConnection(s,o),this.emit("call",c)}else if(n.type===zn.Data){const c=new this._serializers[n.serialization](s,this,{connectionId:r,_payload:n,metadata:n.metadata,label:n.label,serialization:n.serialization,reliable:n.reliable});o=c,this._addConnection(s,o),this.emit("connection",c)}else{pe.warn(`Received malformed connection type:${n.type}`);return}const a=this._getMessages(r);for(const c of a)o.handleMessage(c);break}default:{if(!n){pe.warn(`You received a malformed message from ${s} of type ${t}`);return}const r=n.connectionId,o=this.getConnection(s,r);o&&o.peerConnection?o.handleMessage(e):r?this._storeMessage(r,e):pe.warn("You received an unrecognized message:",e);break}}}_storeMessage(e,t){this._lostMessages.has(e)||this._lostMessages.set(e,[]),this._lostMessages.get(e).push(t)}_getMessages(e){const t=this._lostMessages.get(e);return t?(this._lostMessages.delete(e),t):[]}connect(e,t={}){if(t={serialization:"default",...t},this.disconnected){pe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect, or call reconnect on this peer if you believe its ID to still be available."),this.emitError(pt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}const n=new this._serializers[t.serialization](e,this,t);return this._addConnection(e,n),n}call(e,t,n={}){if(this.disconnected){pe.warn("You cannot connect to a new Peer because you called .disconnect() on this Peer and ended your connection with the server. You can create a new Peer to reconnect."),this.emitError(pt.Disconnected,"Cannot connect to new Peer after disconnecting from server.");return}if(!t){pe.error("To call a peer, you must provide a stream from your browser's `getUserMedia`.");return}const s=new ar(e,this,{...n,_stream:t});return this._addConnection(e,s),s}_addConnection(e,t){pe.log(`add connection ${t.type}:${t.connectionId} to peerId:${e}`),this._connections.has(e)||this._connections.set(e,[]),this._connections.get(e).push(t)}_removeConnection(e){const t=this._connections.get(e.peer);if(t){const n=t.indexOf(e);n!==-1&&t.splice(n,1)}this._lostMessages.delete(e.connectionId)}getConnection(e,t){const n=this._connections.get(e);if(!n)return null;for(const s of n)if(s.connectionId===t)return s;return null}_delayedAbort(e,t){setTimeout(()=>{this._abort(e,t)},0)}_abort(e,t){pe.error("Aborting!"),this.emitError(e,t),this._lastServerId?this.disconnect():this.destroy()}destroy(){this.destroyed||(pe.log(`Destroy peer with ID:${this.id}`),this.disconnect(),this._cleanup(),this._destroyed=!0,this.emit("close"))}_cleanup(){for(const e of this._connections.keys())this._cleanupPeer(e),this._connections.delete(e);this.socket.removeAllListeners()}_cleanupPeer(e){const t=this._connections.get(e);if(t)for(const n of t)n.close()}disconnect(){if(this.disconnected)return;const e=this.id;pe.log(`Disconnect peer with ID:${e}`),this._disconnected=!0,this._open=!1,this.socket.close(),this._lastServerId=e,this._id=null,this.emit("disconnected",e)}reconnect(){if(this.disconnected&&!this.destroyed)pe.log(`Attempting reconnection to server with ID ${this._lastServerId}`),this._disconnected=!1,this._initialize(this._lastServerId);else{if(this.destroyed)throw new Error("This peer cannot reconnect to the server. It has already been destroyed.");if(!this.disconnected&&!this.open)pe.error("In a hurry? We're still trying to make the initial connection!");else throw new Error(`Peer ${this.id} cannot reconnect because it is not disconnected from the server!`)}}listAllPeers(e=t=>{}){this._api.listAllPeers().then(t=>e(t)).catch(t=>this._abort(pt.ServerError,t))}};no=new WeakMap,Vi(is,no,is.DEFAULT_KEY="peerjs");let Ja=is;var cr=Ja;const ta="sg3d_open_rooms_v1",Fg="sg3d_room_directory_v1",jc="sg3d-global-lobby-dir-v1",na=25e3;class Bg{constructor(e){I(this,"rooms",new Map);I(this,"myHostedRoom",null);I(this,"bc",null);I(this,"onUpdate");I(this,"dirPeer",null);I(this,"isDirectoryServer",!1);I(this,"serverConn",null);I(this,"subscriberConns",new Set);I(this,"refreshTimer",null);this.onUpdate=e,this.loadFromStorage(),typeof BroadcastChannel<"u"&&(this.bc=new BroadcastChannel(Fg),this.bc.onmessage=t=>{var s;const n=t.data;n&&(n.type==="DIR_PUBLISH"?this.upsertRoom(n.entry):n.type==="DIR_REMOVE"?(this.rooms.delete(n.roomCode),this.emit()):n.type==="DIR_QUERY"&&this.myHostedRoom&&((s=this.bc)==null||s.postMessage({type:"DIR_PUBLISH",entry:this.myHostedRoom})))}),window.addEventListener("storage",t=>{t.key===ta&&this.loadFromStorage()}),window.addEventListener("beforeunload",()=>{this.myHostedRoom&&this.unpublish(this.myHostedRoom.roomCode)}),this.connectGlobalDirectory(),this.refreshTimer=window.setInterval(()=>{this.pruneStale(),this.myHostedRoom&&(this.myHostedRoom.updatedAt=Date.now(),this.publish(this.myHostedRoom))},6500)}getRooms(){return this.pruneStale(!1),[...this.rooms.values()].sort((e,t)=>t.updatedAt-e.updatedAt)}refresh(){var e,t;this.loadFromStorage(),(e=this.bc)==null||e.postMessage({type:"DIR_QUERY"}),(t=this.serverConn)!=null&&t.open?this.serverConn.send({type:"DIR_QUERY"}):!this.isDirectoryServer&&(!this.dirPeer||this.dirPeer.destroyed)&&this.connectGlobalDirectory(),this.emit()}publish(e){var n,s;const t={...e,updatedAt:Date.now()};this.myHostedRoom=t,this.upsertRoom(t,!0),(n=this.bc)==null||n.postMessage({type:"DIR_PUBLISH",entry:t}),this.isDirectoryServer?this.broadcastDirListToSubscribers():(s=this.serverConn)!=null&&s.open&&this.serverConn.send({type:"DIR_PUBLISH",entry:t})}unpublish(e){var t,n,s;((t=this.myHostedRoom)==null?void 0:t.roomCode)===e&&(this.myHostedRoom=null),this.rooms.delete(e),this.saveToStorage(),(n=this.bc)==null||n.postMessage({type:"DIR_REMOVE",roomCode:e}),this.isDirectoryServer?this.broadcastDirListToSubscribers():(s=this.serverConn)!=null&&s.open&&this.serverConn.send({type:"DIR_REMOVE",roomCode:e}),this.emit()}upsertRoom(e,t=!1){this.rooms.set(e.roomCode,e),t&&this.saveToStorage(),this.emit()}pruneStale(e=!0){const t=Date.now();let n=!1;for(const[s,r]of this.rooms.entries())t-r.updatedAt>na&&(this.rooms.delete(s),n=!0);n&&(this.saveToStorage(),e&&this.emit())}loadFromStorage(){try{const e=localStorage.getItem(ta);if(!e)return;const t=JSON.parse(e),n=Date.now();for(const s of t)s&&s.roomCode&&n-s.updatedAt<=na&&this.rooms.set(s.roomCode,s);this.emit()}catch{}}saveToStorage(){try{const e=[...this.rooms.values()];localStorage.setItem(ta,JSON.stringify(e))}catch{}}connectGlobalDirectory(){if(this.dirPeer&&!this.dirPeer.destroyed)return;const e=`sg3d-dir-c-${Math.random().toString(36).slice(2,10)}`,t=new cr(e,{debug:0,pingInterval:8e3});this.dirPeer=t,t.on("open",()=>{const n=t.connect(jc,{reliable:!0});this.serverConn=n,n.on("open",()=>{n.send({type:"DIR_QUERY"}),this.myHostedRoom&&n.send({type:"DIR_PUBLISH",entry:this.myHostedRoom})}),n.on("data",s=>{const r=s;if((r==null?void 0:r.type)==="DIR_LIST"&&Array.isArray(r.rooms)){const o=Date.now();for(const a of r.rooms)a&&a.roomCode&&o-a.updatedAt<=na&&this.rooms.set(a.roomCode,a);this.emit()}}),n.on("close",()=>{this.serverConn=null})}),t.on("error",n=>{if(n.type==="peer-unavailable"){try{t.destroy()}catch{}this.dirPeer=null,this.becomeGlobalDirectoryServer()}})}becomeGlobalDirectoryServer(){if(this.isDirectoryServer)return;const e=new cr(jc,{debug:0,pingInterval:8e3});this.dirPeer=e,e.on("open",()=>{this.isDirectoryServer=!0}),e.on("connection",t=>{this.subscriberConns.add(t),t.on("open",()=>{t.send({type:"DIR_LIST",rooms:this.getRooms()})}),t.on("data",n=>{const s=n;s&&(s.type==="DIR_QUERY"?t.send({type:"DIR_LIST",rooms:this.getRooms()}):s.type==="DIR_PUBLISH"?(this.rooms.set(s.entry.roomCode,{...s.entry,updatedAt:Date.now()}),this.emit(),this.broadcastDirListToSubscribers()):s.type==="DIR_REMOVE"&&(this.rooms.delete(s.roomCode),this.emit(),this.broadcastDirListToSubscribers()))}),t.on("close",()=>{this.subscriberConns.delete(t)})}),e.on("error",()=>{this.isDirectoryServer=!1})}broadcastDirListToSubscribers(){const e=this.getRooms();for(const t of this.subscriberConns)t.open&&t.send({type:"DIR_LIST",rooms:e})}emit(){this.onUpdate(this.getRooms())}}const Zc="sg3d-room-";function Hg(){const i="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e="";for(let t=0;t<4;t++)e+=i[Math.floor(Math.random()*i.length)];return`SG-${e}`}function Vg(){return`p_${Math.random().toString(36).slice(2,9)}`}class Gg{constructor(e){I(this,"mode","offline");I(this,"roomCode","");I(this,"localId",Vg());I(this,"localName","戰術特工");I(this,"hostId","");I(this,"members",[]);I(this,"config",{redCount:1,blueCount:3,mapChoice:"random",gameMode:"round",targetRounds:5,targetKills:25,difficulty:"normal"});I(this,"inMatch",!1);I(this,"peer",null);I(this,"conns",new Map);I(this,"nextJoinOrder",1);I(this,"lastHostHeartbeat",0);I(this,"heartbeatTimer",null);I(this,"connectTimeout",null);I(this,"callbacks");I(this,"directory");this.callbacks=e,this.directory=new Bg(t=>this.callbacks.onDirectoryUpdated(t)),this.initOfflineRoom("戰術特工",!0)}refreshOpenRooms(){this.directory.refresh()}getOpenRooms(){return this.directory.getRooms()}syncDirectoryListing(){if(this.mode==="online"&&this.isHost&&this.roomCode&&this.roomCode!=="OFFLINE"){const e=this.members.find(t=>t.id===this.hostId);this.directory.publish({roomCode:this.roomCode,hostPeerId:this.localId,hostName:(e==null?void 0:e.name)??this.localName,mapChoice:this.config.mapChoice,redCount:this.config.redCount,blueCount:this.config.blueCount,humanCount:this.members.length,maxPlayers:this.config.redCount+this.config.blueCount,gameMode:this.config.gameMode,inMatch:this.inMatch,updatedAt:Date.now()})}}get isHost(){return this.mode==="offline"||this.hostId===this.localId}getLocalMember(){return this.members.find(e=>e.id===this.localId)}initOfflineRoom(e,t=!1){this.disconnectOnline(),this.mode="offline",this.roomCode="OFFLINE",this.localName=e.trim()||"玩家1",this.localId="local_player",this.hostId=this.localId,this.nextJoinOrder=2,this.members=[{id:this.localId,name:this.localName,team:"red",joinOrder:1,joinedAt:Date.now()}],t||(this.callbacks.onStatus("單機離線模式（可自由設定 1v電腦 ～ 5v5）"),this.callbacks.onRoomUpdated())}createOnlineRoom(e){this.disconnectOnline(),this.mode="online",this.localName=e.trim()||"房主",this.roomCode=Hg();const t=`${Zc}${this.roomCode}`;this.callbacks.onStatus(`⏳ 正在建立線上房間 ${this.roomCode}（連線 P2P 信令伺服器中）...`),this.peer=new cr(t,{debug:0,pingInterval:5e3}),this.connectTimeout=window.setTimeout(()=>{!this.peer||this.peer.open||this.callbacks.onStatus("⚠️ 無法連上公共 P2P 信令伺服器（可能受防火牆或網路限制），請重試或使用單機 1v電腦模式")},1e4),this.peer.on("open",n=>{this.connectTimeout!==null&&(window.clearTimeout(this.connectTimeout),this.connectTimeout=null),this.localId=n,this.hostId=n,this.nextJoinOrder=2,this.members=[{id:n,name:this.localName,team:"red",joinOrder:1,joinedAt:Date.now()}],this.startHeartbeatLoop(),this.syncDirectoryListing(),this.callbacks.onStatus(`✅ 已開房：${this.roomCode}（你是房主，房間已同步至已開房間列表）`),this.callbacks.onRoomUpdated()}),this.peer.on("connection",n=>{this.attachConnection(n)}),this.peer.on("error",n=>{this.connectTimeout!==null&&(window.clearTimeout(this.connectTimeout),this.connectTimeout=null),this.callbacks.onStatus(`連線提示：${n.type||n.message}（若無法連上信令伺服器，可改用單機 1v電腦模式）`)})}joinOnlineRoom(e,t,n){const s=e.trim().toUpperCase();if(!s)return;this.disconnectOnline(),this.mode="online",this.localName=t.trim()||`特工${Math.floor(10+Math.random()*89)}`,this.roomCode=s.startsWith("SG-")?s:`SG-${s}`;const r=n||`${Zc}${this.roomCode}`,o=`sg3d-p-${Math.random().toString(36).slice(2,10)}`;this.callbacks.onStatus(`⏳ 正在加入房間 ${this.roomCode}...`),this.peer=new cr(o,{debug:0,pingInterval:5e3}),this.connectTimeout=window.setTimeout(()=>{this.conns.size===0&&this.callbacks.onStatus(`⚠️ 加入房間 ${this.roomCode} 逾時，請確認房號正確且房主在線上`)},1e4),this.peer.on("open",a=>{this.localId=a;const c=this.peer.connect(r,{reliable:!0});this.attachConnection(c),c.on("open",()=>{this.connectTimeout!==null&&(window.clearTimeout(this.connectTimeout),this.connectTimeout=null),this.lastHostHeartbeat=performance.now(),this.startHeartbeatLoop(),c.send({type:"HELLO",member:{id:this.localId,name:this.localName,team:"blue"}}),this.callbacks.onStatus(`✅ 已加入房間 ${this.roomCode}`)})}),this.peer.on("connection",a=>{this.attachConnection(a)}),this.peer.on("error",a=>{this.connectTimeout!==null&&(window.clearTimeout(this.connectTimeout),this.connectTimeout=null),this.callbacks.onStatus(`加入失敗：${a.type==="peer-unavailable"?"找不到該房號或房主已離線":a.message}`)})}disconnectOnline(){var e;this.mode==="online"&&this.isHost&&this.roomCode&&this.roomCode!=="OFFLINE"&&((e=this.directory)==null||e.unpublish(this.roomCode)),this.connectTimeout!==null&&(window.clearTimeout(this.connectTimeout),this.connectTimeout=null),this.heartbeatTimer!==null&&(window.clearInterval(this.heartbeatTimer),this.heartbeatTimer=null);for(const t of this.conns.values())try{t.close()}catch{}if(this.conns.clear(),this.peer){try{this.peer.destroy()}catch{}this.peer=null}this.inMatch=!1}attachConnection(e){e.on("open",()=>{this.conns.set(e.peer,e)}),e.on("data",t=>{const n=t;this.handleMessage(e.peer,n)}),e.on("close",()=>{this.conns.delete(e.peer),this.handlePeerDisconnected(e.peer)}),e.on("error",()=>{this.conns.delete(e.peer),this.handlePeerDisconnected(e.peer)})}handleMessage(e,t){switch(t.type){case"HELLO":{if(!this.isHost)return;if(!this.members.find(s=>s.id===t.member.id)){const s=this.members.filter(a=>a.team==="red").length,r=this.members.filter(a=>a.team==="blue").length;let o=t.member.team;o==="blue"&&r>=this.config.blueCount&&s<this.config.redCount?o="red":o==="red"&&s>=this.config.redCount&&r<this.config.blueCount&&(o="blue"),o==="red"&&s>=this.config.redCount&&this.config.redCount<5?this.config.redCount=s+1:o==="blue"&&r>=this.config.blueCount&&this.config.blueCount<5&&(this.config.blueCount=r+1),this.members.push({id:t.member.id,name:t.member.name,team:o,joinOrder:this.nextJoinOrder++,joinedAt:Date.now()}),this.members.sort((a,c)=>a.joinOrder-c.joinOrder)}this.broadcastRoomState(),this.callbacks.onRoomUpdated();break}case"ROOM_STATE":{if(this.hostId=t.hostId,this.roomCode=t.roomCode,this.members=[...t.members].sort((n,s)=>n.joinOrder-s.joinOrder),this.nextJoinOrder=Math.max(...this.members.map(n=>n.joinOrder),0)+1,this.config={...t.config},this.inMatch=t.inMatch,this.lastHostHeartbeat=performance.now(),this.peer){for(const n of this.members)if(n.id!==this.localId&&!this.conns.has(n.id)){const s=this.peer.connect(n.id,{reliable:!0});this.attachConnection(s)}}this.callbacks.onRoomUpdated();break}case"CONFIG_UPDATE":{e===this.hostId&&(this.config={...t.config},this.callbacks.onRoomUpdated());break}case"TEAM_CHANGE":{this.isHost&&(this.applyTeamChange(t.memberId,t.team),this.broadcastRoomState(),this.callbacks.onRoomUpdated());break}case"HEARTBEAT":{t.hostId===this.hostId&&(this.lastHostHeartbeat=performance.now());break}case"HOST_MIGRATED":{this.hostId=t.newHostId,this.members=[...t.members].sort((s,r)=>s.joinOrder-r.joinOrder),this.config={...t.config},this.lastHostHeartbeat=performance.now();const n=this.members.find(s=>s.id===t.newHostId);this.callbacks.onHostMigrated((n==null?void 0:n.name)??"新房主",this.isHost),this.callbacks.onRoomUpdated();break}case"START_MATCH":{this.config={...t.config},this.members=[...t.members].sort((n,s)=>n.joinOrder-s.joinOrder),this.inMatch=!0,this.callbacks.onMatchStart(t.mapId);break}case"BACK_TO_LOBBY":{this.inMatch=!1,this.callbacks.onBackToLobby();break}case"SNAPSHOT":{this.isHost||(this.lastHostHeartbeat=performance.now(),this.callbacks.onSnapshotReceived(t.data));break}case"CLIENT_POSE":this.isHost&&this.callbacks.onClientPose(t);break;case"CLIENT_ATTACK":this.isHost&&this.callbacks.onClientAttack(t);break;case"CLIENT_RELOAD":this.isHost&&this.callbacks.onClientReload(t.id);break;case"CLIENT_MEDKIT":this.isHost&&this.callbacks.onClientMedkit(t.id);break;case"CLIENT_BUY":this.isHost&&this.callbacks.onClientBuy(t.id,t.itemType,t.itemId);break}}handlePeerDisconnected(e){const t=this.members.findIndex(s=>s.id===e);if(t===-1)return;const n=e===this.hostId;if(this.members.splice(t,1),this.members.sort((s,r)=>s.joinOrder-r.joinOrder),n&&this.members.length>0){const s=this.members[0];this.hostId=s.id,this.lastHostHeartbeat=performance.now(),this.hostId===this.localId&&(this.syncDirectoryListing(),this.broadcast({type:"HOST_MIGRATED",newHostId:this.localId,members:this.members,config:this.config})),this.callbacks.onHostMigrated(s.name,this.hostId===this.localId)}else this.isHost&&this.broadcastRoomState();this.callbacks.onRoomUpdated()}startHeartbeatLoop(){this.heartbeatTimer!==null&&window.clearInterval(this.heartbeatTimer),this.heartbeatTimer=window.setInterval(()=>{this.mode==="online"&&(this.isHost?this.broadcast({type:"HEARTBEAT",hostId:this.localId,ts:Date.now()}):this.hostId&&performance.now()-this.lastHostHeartbeat>3500&&this.handlePeerDisconnected(this.hostId))},1e3)}updateConfig(e){this.isHost&&(this.config={...this.config,...e},this.config.redCount=Math.max(1,Math.min(5,this.config.redCount)),this.config.blueCount=Math.max(1,Math.min(5,this.config.blueCount)),this.mode==="online"&&(this.broadcast({type:"CONFIG_UPDATE",config:this.config}),this.syncDirectoryListing()),this.callbacks.onRoomUpdated())}requestTeamSwitch(e){this.isHost?(this.applyTeamChange(this.localId,e),this.mode==="online"&&this.broadcastRoomState(),this.callbacks.onRoomUpdated()):this.sendToHost({type:"TEAM_CHANGE",memberId:this.localId,team:e})}applyTeamChange(e,t){const n=this.members.find(o=>o.id===e);if(!n)return;const s=t==="red"?this.config.redCount:this.config.blueCount;this.members.filter(o=>o.team===t&&o.id!==e).length<s&&(n.team=t)}broadcastRoomState(){this.mode!=="online"||!this.isHost||(this.syncDirectoryListing(),this.broadcast({type:"ROOM_STATE",hostId:this.hostId,roomCode:this.roomCode,members:this.members,config:this.config,inMatch:this.inMatch}))}broadcastStartMatch(e){this.inMatch=!0,this.mode==="online"&&this.isHost&&(this.syncDirectoryListing(),this.broadcast({type:"START_MATCH",config:this.config,mapId:e,members:this.members}))}broadcastBackToLobby(){this.inMatch=!1,this.mode==="online"&&this.isHost&&(this.syncDirectoryListing(),this.broadcast({type:"BACK_TO_LOBBY"}))}broadcastSnapshot(e){this.mode!=="online"||!this.isHost||this.broadcast({type:"SNAPSHOT",data:e})}sendToHost(e){if(this.mode!=="online"||this.isHost)return;const t=this.conns.get(this.hostId);t&&t.open&&t.send(e)}broadcast(e){for(const t of this.conns.values())t.open&&t.send(e)}}class Wg{constructor(){I(this,"layer",document.getElementById("hud-layer"));I(this,"redScore",document.getElementById("hud-red-score"));I(this,"blueScore",document.getElementById("hud-blue-score"));I(this,"phaseLabel",document.getElementById("hud-phase-label"));I(this,"timerVal",document.getElementById("hud-timer"));I(this,"mapFloorTag",document.getElementById("hud-map-floor"));I(this,"cashEl",document.getElementById("hud-cash"));I(this,"cashPop",document.getElementById("hud-cash-pop"));I(this,"hpBar",document.getElementById("hud-hp-bar"));I(this,"hpVal",document.getElementById("hud-hp-val"));I(this,"apBar",document.getElementById("hud-ap-bar"));I(this,"apVal",document.getElementById("hud-ap-val"));I(this,"shRow",document.getElementById("hud-shield-row"));I(this,"shBar",document.getElementById("hud-sh-bar"));I(this,"shVal",document.getElementById("hud-sh-val"));I(this,"medkitsEl",document.getElementById("hud-medkits"));I(this,"weaponName",document.getElementById("hud-weapon-name"));I(this,"ammoMag",document.getElementById("hud-ammo-mag"));I(this,"ammoRes",document.getElementById("hud-ammo-res"));I(this,"slotsBar",document.getElementById("hud-slots"));I(this,"killFeedEl",document.getElementById("kill-feed"));I(this,"centerBanner",document.getElementById("center-banner"));I(this,"bannerTitle",document.getElementById("banner-title"));I(this,"bannerSub",document.getElementById("banner-sub"));I(this,"spectateBar",document.getElementById("spectate-bar"));I(this,"progressWrap",document.getElementById("progress-bar-wrap"));I(this,"progressLabel",document.getElementById("progress-label"));I(this,"progressFill",document.getElementById("progress-fill"));I(this,"scopeOverlay",document.getElementById("scope-overlay"));I(this,"crosshairEl",document.getElementById("crosshair"));I(this,"hitMarkerEl",document.getElementById("hit-marker"));I(this,"flashOverlay",document.getElementById("flash-overlay"));I(this,"damageVignette",document.getElementById("damage-vignette"));I(this,"damageIndicator",document.getElementById("damage-indicator"));I(this,"lockOverlay",document.getElementById("lock-overlay"));I(this,"sbModal",document.getElementById("scoreboard-modal"));I(this,"sbTitle",document.getElementById("sb-title"));I(this,"sbSub",document.getElementById("sb-subtitle"));I(this,"sbRedScore",document.getElementById("sb-red-score"));I(this,"sbBlueScore",document.getElementById("sb-blue-score"));I(this,"sbRedBody",document.getElementById("sb-red-body"));I(this,"sbBlueBody",document.getElementById("sb-blue-body"));I(this,"radarCanvas",document.getElementById("radar-canvas"));I(this,"radarCtx",this.radarCanvas.getContext("2d"));I(this,"hitMarkerHideAt",0);I(this,"damageVigAlpha",0);I(this,"damageIndHideAt",0);I(this,"damageAttackerPos",null);I(this,"cashPopHideAt",0);I(this,"flashAlpha",0)}show(){this.layer.classList.remove("hidden")}hide(){this.layer.classList.add("hidden"),this.sbModal.classList.add("hidden")}setLockOverlayVisible(e){this.lockOverlay.classList.toggle("hidden",!e)}setScoreboardOpen(e){this.sbModal.classList.toggle("hidden",!e)}triggerHitMarker(e,t){this.hitMarkerEl.classList.toggle("headshot",e),this.hitMarkerEl.classList.toggle("shield",t&&!e),this.hitMarkerEl.style.opacity="1",this.hitMarkerHideAt=performance.now()+180}triggerDamaged(e){this.damageVigAlpha=.85,this.damageAttackerPos=e,this.damageIndHideAt=performance.now()+750}triggerFlash(e){this.flashAlpha=Math.max(this.flashAlpha,e)}showCashGain(e){this.cashPop.textContent=`+$${e.toLocaleString()}`,this.cashPopHideAt=performance.now()+1800}update(e,t,n,s,r,o,a,c,h){const d=performance.now(),l=d/1e3;this.redScore.textContent=String(s.redScore),this.blueScore.textContent=String(s.blueScore);const u=Math.max(0,Math.ceil(s.phaseEndsAt-l)),p=Math.floor(u/60),m=u%60;this.timerVal.textContent=`${String(p).padStart(2,"0")}:${String(m).padStart(2,"0")}`;const _={lobby:"大廳",buy:`第 ${s.roundNumber} 回合 · 購物準備 [B]`,live:`第 ${s.roundNumber} 回合 · 戰鬥中`,round_end:`第 ${s.roundNumber} 回合結束`,match_end:"對戰結算"};this.phaseLabel.textContent=_[s.phase];const g=this.getFloorLabel(r.def.id,t.y);this.mapFloorTag.textContent=`${r.def.name}${g?" · "+g:""}`,this.cashEl.textContent=t.cash.toLocaleString(),d>this.cashPopHideAt&&(this.cashPop.textContent="");const f=Math.max(0,Math.min(100,t.hp/t.maxHp*100));this.hpBar.style.width=`${f}%`,this.hpBar.classList.toggle("warn",t.hp<=55&&t.hp>25),this.hpBar.classList.toggle("crit",t.hp<=25),this.hpVal.textContent=String(t.hp),this.apBar.style.width=`${Math.min(100,t.armor)}%`,this.apVal.textContent=t.hasHelmet?`${t.armor}★`:String(t.armor);const E=t.meleeId==="riot_shield";if(this.shRow.classList.toggle("hidden",!E),E){const C=Math.max(0,t.shieldHp/Math.max(1,t.maxShieldHp)*100);this.shBar.style.width=`${C}%`,this.shVal.textContent=String(t.shieldHp)}this.medkitsEl.textContent=String(t.medkits);const b=an(t),v=b?Me[b]:null;if(this.weaponName.textContent=v?v.name:"無裝備",v&&(v.slot===1||v.slot===2)){const C=t.ammo[b];this.ammoMag.textContent=String((C==null?void 0:C.mag)??0),this.ammoRes.textContent=`/ ${(C==null?void 0:C.reserve)??0}`}else v&&v.kind==="grenade"?(this.ammoMag.textContent=String(t.grenades.length),this.ammoRes.textContent="顆投擲物"):(this.ammoMag.textContent="∞",this.ammoRes.textContent="");const P=t.primaryId?Me[t.primaryId].shortName:"空",T=t.secondaryId?Me[t.secondaryId].shortName:"空",A=Me[t.meleeId].shortName,R=t.grenades.length>0?`${Me[t.grenades[t.activeGrenadeIdx]??t.grenades[0]].shortName}(${t.grenades.length})`:"無投擲";if(this.slotsBar.innerHTML=`
      <div class="slot-pill ${t.activeSlot===1?"active":""}">1 ${P}</div>
      <div class="slot-pill ${t.activeSlot===2?"active":""}">2 ${T}</div>
      <div class="slot-pill ${t.activeSlot===3?"active":""}">3 ${A}</div>
      <div class="slot-pill ${t.activeSlot===4?"active":""}">4 ${R}</div>
    `,t.reloadingUntil>l&&v&&v.reloadTime>0){const C=Math.max(0,Math.min(100,(1-(t.reloadingUntil-l)/v.reloadTime)*100));this.progressWrap.classList.remove("hidden"),this.progressLabel.textContent="換彈中...",this.progressFill.style.width=`${C}%`}else if(t.healUntil>l){const C=Math.max(0,Math.min(100,(1-(t.healUntil-l)/2.5)*100));this.progressWrap.classList.remove("hidden"),this.progressLabel.textContent="使用急救包中（移動將中斷）...",this.progressFill.style.width=`${C}%`}else this.progressWrap.classList.add("hidden");this.scopeOverlay.classList.toggle("hidden",!c||!t.alive),this.crosshairEl.classList.toggle("hidden",c||!t.alive),this.spectateBar.classList.toggle("hidden",t.alive),d>this.hitMarkerHideAt&&(this.hitMarkerEl.style.opacity="0"),this.damageVigAlpha=Math.max(0,this.damageVigAlpha-e*2.2);const S=t.alive&&t.hp<=25?.35+Math.sin(l*8)*.12:0;if(this.damageVignette.style.opacity=String(Math.max(this.damageVigAlpha,S)),d<this.damageIndHideAt&&this.damageAttackerPos){const C=this.damageAttackerPos.x-t.x,O=this.damageAttackerPos.z-t.z,N=Math.atan2(-C,-O),B=t.yaw-N;this.damageIndicator.style.transform=`rotate(${B*180/Math.PI}deg)`,this.damageIndicator.style.opacity=String((this.damageIndHideAt-d)/750)}else this.damageIndicator.style.opacity="0";if(t.flashUntil>l&&t.flashIntensity>0&&t.flashDuration>0){const C=Math.max(0,Math.min(1,(t.flashUntil-l)/t.flashDuration)),O=t.flashIntensity>=.75?Math.min(1,C*1.45):C;this.flashAlpha=Math.min(.98,t.flashIntensity*O)}else this.flashAlpha=Math.max(0,this.flashAlpha-e*4.5);this.flashOverlay.style.opacity=String(this.flashAlpha),s.bannerText?(this.centerBanner.classList.remove("hidden"),this.bannerTitle.textContent=s.bannerText,this.bannerSub.textContent=s.bannerSub):this.centerBanner.classList.add("hidden");const y=a.filter(C=>l-C.time<8).slice(-5);this.killFeedEl.innerHTML=y.map(C=>`
        <div class="kf-row">
          <span class="${C.killerTeam==="red"?"kf-red":"kf-blue"}">${Bs(C.killerName)}</span>
          <span class="kf-wpn">${Bs(C.weaponName)}</span>
          ${C.headshot?'<span class="kf-hs">☠爆頭</span>':""}
          <span class="${C.victimTeam==="red"?"kf-red":"kf-blue"}">${Bs(C.victimName)}</span>
        </div>`).join(""),this.drawRadar(t,n,r,o),this.sbModal.classList.contains("hidden")||this.renderScoreboard(n,s,r,h)}getFloorLabel(e,t){return e==="mall"?t>=12?"4F 影城天橋":t>=7.5?"3F 美食書店":t>=3.2?"2F 精品迴廊":"1F 中庭大廳":e==="warehouse"?t<-2?"B1 地下室":"1F 倉庫":e==="hospital"?t>=3?"2F 護理走道":"1F 急診/病房":e==="office"?t>=2.8?"夾層機房貓道":"主辦公層":e==="downtown"?t>=3.2?"人行天橋/2F":"市區主幹道":e==="jungle"?t>=3.2?"岩石高地":"草原溪谷":""}drawRadar(e,t,n,s){const r=this.radarCtx,o=this.radarCanvas.width,a=this.radarCanvas.height;r.clearRect(0,0,o,a),r.fillStyle="#0f172a",r.fillRect(0,0,o,a);const c=n.def.bounds,h=c.maxX-c.minX,d=c.maxZ-c.minZ,l=8,u=f=>l+(f-c.minX)/h*(o-l*2),p=f=>l+(f-c.minZ)/d*(a-l*2);r.fillStyle="rgba(148, 163, 184, 0.25)";for(const f of n.def.boxes){if(f.h<1||f.y>e.y+3.5||f.y+f.h<e.y-1.5)continue;const E=u(f.x-f.w/2),b=p(f.z-f.d/2),v=f.w/h*(o-l*2),P=f.d/d*(a-l*2);r.fillRect(E,b,Math.max(1.5,v),Math.max(1.5,P))}r.fillStyle="#facc15";for(const f of s)r.beginPath(),r.arc(u(f.x),p(f.z),3.3,0,Math.PI*2),r.fill();const m=performance.now()/1e3;for(const f of t.values()){if(!f.alive||f.id===e.id)continue;const E=f.team===e.team,b=Math.hypot(f.x-e.x,f.z-e.z),v=m-(f.nextFireAt-.1)<1.2;!E&&b>20&&!v||(r.fillStyle=E?"#38bdf8":"#ef4444",r.beginPath(),r.arc(u(f.x),p(f.z),3.5,0,Math.PI*2),r.fill())}const _=u(e.x),g=p(e.z);r.save(),r.translate(_,g),r.rotate(-e.yaw),r.fillStyle="#4ade80",r.beginPath(),r.moveTo(0,-6),r.lineTo(4.5,5),r.lineTo(0,2.5),r.lineTo(-4.5,5),r.closePath(),r.fill(),r.restore()}renderScoreboard(e,t,n,s){this.sbTitle.textContent=`${n.def.name} (${n.def.sizeLabel})`,this.sbSub.textContent=`第 ${t.roundNumber} 回合`,this.sbRedScore.textContent=String(t.redScore),this.sbBlueScore.textContent=String(t.blueScore);const r=o=>[...e.values()].filter(c=>c.team===o).sort((c,h)=>h.kills-c.kills||c.deaths-h.deaths).map(c=>`
            <tr>
              <td>${c.isBot?"🤖 ":c.id===s?"👑 ":""}${Bs(c.name)}</td>
              <td><b>${c.kills}</b></td>
              <td>${c.assists}</td>
              <td>${c.deaths}</td>
              <td style="color:#4ade80">$${c.cash.toLocaleString()}</td>
              <td>${c.alive?"存活":'<span style="color:#f87171">陣亡</span>'}</td>
            </tr>`).join("");this.sbRedBody.innerHTML=r("red"),this.sbBlueBody.innerHTML=r("blue")}}function Bs(i){return i.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}class Xg{constructor(e,t){I(this,"room");I(this,"actions");I(this,"screen",document.getElementById("lobby-screen"));I(this,"nameInput",document.getElementById("player-name-input"));I(this,"roomCodeInput",document.getElementById("room-code-input"));I(this,"statusText",document.getElementById("room-status-text"));I(this,"copyBtn",document.getElementById("btn-copy-invite"));I(this,"hostBadge",document.getElementById("host-badge"));I(this,"redCountVal",document.getElementById("red-count-val"));I(this,"blueCountVal",document.getElementById("blue-count-val"));I(this,"redRoster",document.getElementById("red-roster"));I(this,"blueRoster",document.getElementById("blue-roster"));I(this,"mapGrid",document.getElementById("map-grid"));I(this,"mapDetailBox",document.getElementById("map-detail-box"));I(this,"selMode",document.getElementById("sel-gamemode"));I(this,"selTarget",document.getElementById("sel-target"));I(this,"selDiff",document.getElementById("sel-difficulty"));I(this,"startBtn",document.getElementById("btn-start-match"));I(this,"redDec",document.getElementById("btn-red-dec"));I(this,"redInc",document.getElementById("btn-red-inc"));I(this,"blueDec",document.getElementById("btn-blue-dec"));I(this,"blueInc",document.getElementById("btn-blue-inc"));I(this,"openRoomsList",document.getElementById("open-rooms-list"));I(this,"openRoomsCount",document.getElementById("open-rooms-count"));this.room=e,this.actions=t,this.buildMapCards(),this.bindEvents(),this.checkUrlInvite(),this.render(),this.renderOpenRooms(this.room.getOpenRooms())}checkUrlInvite(){const t=new URLSearchParams(window.location.search).get("room");t&&(this.roomCodeInput.value=t.toUpperCase(),this.actions.onShowToast(`偵測到邀請房號 ${t.toUpperCase()}，請按「加入房間」！`))}bindEvents(){document.getElementById("btn-mode-offline").addEventListener("click",()=>{this.room.initOfflineRoom(this.nameInput.value)}),document.getElementById("btn-create-room").addEventListener("click",()=>{this.room.createOnlineRoom(this.nameInput.value)}),document.getElementById("btn-join-room").addEventListener("click",()=>{if(!this.roomCodeInput.value.trim()){this.actions.onShowToast("請先輸入房號（例如 SG-7492）");return}this.room.joinOnlineRoom(this.roomCodeInput.value,this.nameInput.value)}),document.getElementById("btn-refresh-rooms").addEventListener("click",()=>{this.room.refreshOpenRooms(),this.actions.onShowToast("已重新整理已開房間列表")}),this.copyBtn.addEventListener("click",()=>{var t;const e=`${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(this.room.roomCode)}`;(t=navigator.clipboard)==null||t.writeText(e).then(()=>this.actions.onShowToast(`已複製邀請連結（房號 ${this.room.roomCode}）！`),()=>this.actions.onShowToast(`房號：${this.room.roomCode}`))}),this.nameInput.addEventListener("change",()=>{const e=this.nameInput.value.trim()||"玩家1";this.room.localName=e;const t=this.room.getLocalMember();t&&(t.name=e,this.room.isHost&&this.room.broadcastRoomState(),this.render())}),this.redDec.addEventListener("click",()=>this.room.updateConfig({redCount:this.room.config.redCount-1})),this.redInc.addEventListener("click",()=>this.room.updateConfig({redCount:this.room.config.redCount+1})),this.blueDec.addEventListener("click",()=>this.room.updateConfig({blueCount:this.room.config.blueCount-1})),this.blueInc.addEventListener("click",()=>this.room.updateConfig({blueCount:this.room.config.blueCount+1})),document.querySelectorAll("#team-presets .chip").forEach(e=>{e.addEventListener("click",()=>{const t=Number(e.dataset.r),n=Number(e.dataset.b);this.room.updateConfig({redCount:t,blueCount:n})})}),document.getElementById("btn-join-red").addEventListener("click",()=>{this.room.requestTeamSwitch("red")}),document.getElementById("btn-join-blue").addEventListener("click",()=>{this.room.requestTeamSwitch("blue")}),this.selMode.addEventListener("change",()=>{this.room.updateConfig({gameMode:this.selMode.value})}),this.selTarget.addEventListener("change",()=>{const e=Number(this.selTarget.value),t={3:15,5:25,7:40};this.room.updateConfig({targetRounds:e,targetKills:t[e]??25})}),this.selDiff.addEventListener("change",()=>{this.room.updateConfig({difficulty:this.selDiff.value})}),this.startBtn.addEventListener("click",()=>{this.room.isHost&&this.actions.onStartMatch()})}buildMapCards(){this.mapGrid.innerHTML="";for(const t of Kr){const n=document.createElement("button");n.className="map-card",n.dataset.mapId=t.id,n.style.setProperty("--accent",t.accentColor),n.innerHTML=`
        <div class="map-card-title">${t.name}</div>
        <div class="map-card-meta">${t.sizeLabel}</div>
      `,n.addEventListener("click",()=>{this.room.isHost&&this.room.updateConfig({mapChoice:t.id})}),this.mapGrid.appendChild(n)}const e=document.createElement("button");e.className="map-card",e.dataset.mapId="random",e.style.setProperty("--accent","#a855f7"),e.style.gridColumn="span 2",e.innerHTML=`
      <div class="map-card-title">🎲 隨機選擇地圖</div>
      <div class="map-card-meta">由 6 張 CS 規格主題地圖中隨機抽選（不連抽同圖）</div>
    `,e.addEventListener("click",()=>{this.room.isHost&&this.room.updateConfig({mapChoice:"random"})}),this.mapGrid.appendChild(e)}setStatus(e){this.statusText.textContent=e}renderOpenRooms(e){var t;if(this.openRoomsCount.textContent=`${e.length} 間`,this.openRoomsList.innerHTML="",e.length===0){const n=document.createElement("div");n.className="open-rooms-empty",n.innerHTML=`
        <span>目前沒有偵測到已開的線上房間（若朋友已開房，可按右側重新整理或直接輸入房號加入）</span>
        <button class="btn btn-accent btn-sm" id="btn-quick-host">立即開新房間</button>
      `,n.querySelector("#btn-quick-host").addEventListener("click",()=>{this.room.createOnlineRoom(this.nameInput.value)}),this.openRoomsList.appendChild(n);return}for(const n of e){const s=n.mapChoice==="random"?"🎲 隨機地圖":((t=Kr.find(c=>c.id===n.mapChoice))==null?void 0:t.name)??n.mapChoice,r=n.gameMode==="round"?"回合制":"死鬥制",o=this.room.mode==="online"&&this.room.roomCode===n.roomCode,a=document.createElement("div");if(a.className="open-room-card",a.innerHTML=`
        <div class="open-room-meta">
          <strong>${Hs(n.roomCode)} · 👑 ${Hs(n.hostName)}</strong>
          <span>${n.redCount}v${n.blueCount} (真人 ${n.humanCount}/${n.maxPlayers}) · ${Hs(s)} · ${r}${n.inMatch?" · 對戰中":""}</span>
        </div>
      `,o){const c=document.createElement("span");c.className="badge badge-gold",c.textContent="目前所在",a.appendChild(c)}else{const c=document.createElement("button");c.className="btn btn-primary btn-sm",c.textContent="加入",c.addEventListener("click",()=>{this.roomCodeInput.value=n.roomCode,this.room.joinOnlineRoom(n.roomCode,this.nameInput.value,n.hostPeerId)}),a.appendChild(c)}this.openRoomsList.appendChild(a)}}show(){this.screen.classList.remove("hidden"),this.render()}hide(){this.screen.classList.add("hidden")}render(){const e=this.room.isHost,t=this.room.config;if(this.copyBtn.classList.toggle("hidden",this.room.mode!=="online"),this.hostBadge.textContent=e?"👑 你是房主（擁有設定權）":"👀 成員模式（由房主決定設定）",this.redCountVal.textContent=String(t.redCount),this.blueCountVal.textContent=String(t.blueCount),this.redDec.disabled=!e||t.redCount<=1,this.redInc.disabled=!e||t.redCount>=5,this.blueDec.disabled=!e||t.blueCount<=1,this.blueInc.disabled=!e||t.blueCount>=5,this.selMode.disabled=!e,this.selTarget.disabled=!e,this.selDiff.disabled=!e,this.selMode.value=t.gameMode,this.selTarget.value=String(t.targetRounds),this.selDiff.value=t.difficulty,document.querySelectorAll("#team-presets .chip").forEach(n=>{n.disabled=!e}),this.renderRoster(this.redRoster,"red",t.redCount),this.renderRoster(this.blueRoster,"blue",t.blueCount),this.mapGrid.querySelectorAll(".map-card").forEach(n=>{const s=n,r=s.dataset.mapId;s.classList.toggle("selected",r===t.mapChoice),s.disabled=!e}),t.mapChoice==="random")this.mapDetailBox.innerHTML="<strong>🎲 隨機選擇</strong>：每局自動從「4F 百貨公司、醫院、草原叢林、科技辦公室、市區街道、小倉庫地下室」隨機挑選一張開戰！";else{const n=Kr.find(s=>s.id===t.mapChoice);n&&(this.mapDetailBox.innerHTML=`
          <strong>${n.name} (${n.englishName})</strong> · ${n.sizeLabel}<br/>
          ${n.description}<br/>
          <span style="color:#93c5fd">戰術提示：${n.tacticalTip}</span>
        `)}this.startBtn.disabled=!e,this.startBtn.textContent=e?`開始對戰 (${t.redCount}v${t.blueCount})`:"等待房主開始對戰..."}renderRoster(e,t,n){e.innerHTML="";const s=this.room.members.filter(o=>o.team===t);for(const o of s){const a=document.createElement("li");a.className="roster-item";const c=o.id===this.room.hostId?"👑 ":"",h=o.id===this.room.localId?" (你)":"";a.innerHTML=`<span>${c}${Hs(o.name)}${h}</span><small>#${o.joinOrder}</small>`,e.appendChild(a)}const r=Math.max(0,n-s.length);for(let o=1;o<=r;o++){const a=document.createElement("li");a.className="roster-item bot",a.innerHTML=`<span>🤖 AI 電腦 ${t==="red"?"A":"B"}${o}</span><small>自動補位</small>`,e.appendChild(a)}}}function Hs(i){return i.replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e])}class $g{constructor(e){I(this,"modal",document.getElementById("shop-modal"));I(this,"cashVal",document.getElementById("shop-cash-val"));I(this,"presetsWrap",document.getElementById("shop-presets-list"));I(this,"sectionsWrap",document.getElementById("shop-sections"));I(this,"callbacks");I(this,"isOpen",!1);this.callbacks=e,document.getElementById("btn-close-shop").addEventListener("click",()=>{this.close()})}open(e){this.isOpen=!0,this.modal.classList.remove("hidden"),this.render(e)}close(){this.isOpen&&(this.isOpen=!1,this.modal.classList.add("hidden"),this.callbacks.onClose())}render(e){if(this.isOpen){this.cashVal.textContent=`$${e.cash.toLocaleString()}`,this.presetsWrap.innerHTML="";for(const t of Nl){const n=document.createElement("button");n.className="preset-btn",n.disabled=e.cash<t.cost,n.innerHTML=`<strong>${t.name} ($${t.cost.toLocaleString()})</strong><small>${t.summary}</small>`,n.addEventListener("click",()=>this.callbacks.onBuyPreset(t.id)),this.presetsWrap.appendChild(n)}this.sectionsWrap.innerHTML="",this.addWeaponSection("小槍 / 副武器（按鍵 2）",W0,e),this.addWeaponSection("小刀與防爆盾（按鍵 3）",X0,e),this.addWeaponSection("主武器：霰彈槍 / 衝鋒槍 / 步槍 / 機關槍 / 狙擊槍（按鍵 1）",G0,e),this.addWeaponSection(`手榴彈 / 投擲物（按鍵 4，已攜帶 ${e.grenades.length}/${rr}）`,$0,e),this.addGearSection("防具與醫療補給",e)}}addWeaponSection(e,t,n){const s=document.createElement("div");s.innerHTML=`<div class="shop-cat-title">${e}</div>`;const r=document.createElement("div");r.className="shop-grid";for(const o of t){const a=Me[o],c=n.primaryId===o||n.secondaryId===o||n.meleeId===o&&(o!=="riot_shield"||n.shieldHp>=(a.shieldMaxHp??220)),h=a.kind==="grenade"&&n.grenades.length>=rr,d=n.cash>=a.price,l=document.createElement("button");l.className=`shop-item ${c?"owned":""}`,l.disabled=!d||c||h;const u=a.kind==="grenade"?`範圍 ${a.range}m`:a.pellets>1?`傷害 ${a.damage}×${a.pellets} | 彈匣 ${a.magSize}`:a.kind==="melee"?`正面 ${a.damage} / 背刺 ${a.backstabDamage??a.damage}`:a.kind==="shield"?`耐久 ${a.shieldMaxHp} | 擋 85% 槍傷`:`傷害 ${a.damage} | 彈匣 ${a.magSize}`;l.innerHTML=`
        <div class="shop-item-top">
          <span>${a.name}</span>
          <span class="shop-price ${d?"":"cant"}">${c?"已裝備":"$"+a.price.toLocaleString()}</span>
        </div>
        <div class="shop-desc">${u}</div>
        <div class="shop-desc">${a.description}</div>
      `,l.addEventListener("click",()=>this.callbacks.onBuyWeapon(o)),r.appendChild(l)}s.appendChild(r),this.sectionsWrap.appendChild(s)}addGearSection(e,t){const n=document.createElement("div");n.innerHTML=`<div class="shop-cat-title">${e}</div>`;const s=document.createElement("div");s.className="shop-grid";const r=[t.primaryId,t.secondaryId].filter(a=>a!==null),o=r.some(a=>{var l;const c=Me[a],h=Math.max(c.reserveAmmo+c.magSize,Math.ceil(c.reserveAmmo*1.5));return(((l=t.ammo[a])==null?void 0:l.reserve)??0)<h});for(const a of Y0){const c=Ei[a],h=a==="ammo_pack"&&r.length===0,d=a==="ammo_pack"&&r.length>0&&!o||a==="kevlar"&&t.armor>=50||a==="helmet_set"&&t.armor>=100&&t.hasHelmet||a==="medkit"&&t.medkits>=zl,l=t.cash>=c.price,u=document.createElement("button");u.className=`shop-item ${d?"owned":""}`,u.disabled=!l||d||h;const p=h?"需先買槍":d?"已滿":"$"+c.price.toLocaleString();let m="";a==="ammo_pack"&&r.length>0&&(m=`<div class="shop-desc" style="color:#fde68a">${r.map(g=>{var v;const f=Me[g],E=Math.max(f.reserveAmmo+f.magSize,Math.ceil(f.reserveAmmo*1.5)),b=((v=t.ammo[g])==null?void 0:v.reserve)??0;return`${f.shortName} 備彈 ${b}/${E}`}).join(" · ")}</div>`),u.innerHTML=`
        <div class="shop-item-top">
          <span>${c.name}</span>
          <span class="shop-price ${l&&!h?"":"cant"}">${p}</span>
        </div>
        ${m}
        <div class="shop-desc">${c.description}</div>
      `,u.addEventListener("click",()=>this.callbacks.onBuyGear(a)),s.appendChild(u)}n.appendChild(s),this.sectionsWrap.appendChild(n)}}class Yg{constructor(){I(this,"canvas",document.getElementById("game-canvas"));I(this,"renderer");I(this,"scene",new U0);I(this,"camera");I(this,"viewModel",new ng);I(this,"avatarRenderer");I(this,"combat");I(this,"cashSystem");I(this,"botAI",new Q0);I(this,"room");I(this,"lobbyUI");I(this,"shopUI");I(this,"hudUI",new Wg);I(this,"controller");I(this,"currentMap");I(this,"lastPlayedMapId",null);I(this,"previewMapId","mall");I(this,"orbitAngle",0);I(this,"players",new Map);I(this,"killFeed",[]);I(this,"match",{phase:"lobby",mapId:"mall",roundNumber:1,redScore:0,blueScore:0,redLossStreak:0,blueLossStreak:0,phaseEndsAt:0,winnerTeam:null,bannerText:"",bannerSub:""});I(this,"lastFrameTime",performance.now());I(this,"lastNetSyncTime",0);I(this,"lastPoseSendTime",0);this.renderer=new L0({canvas:this.canvas,antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)),this.renderer.setSize(window.innerWidth,window.innerHeight),this.camera=new Bt(78,window.innerWidth/window.innerHeight,.1,260),this.camera.add(this.viewModel.root),this.scene.add(this.camera),this.avatarRenderer=new j0(this.scene),this.combat=new K0(this.scene),this.cashSystem=new eg(this.scene),this.currentMap=this.loadMap("mall"),this.room=new Gg({onStatus:e=>{var t;return(t=this.lobbyUI)==null?void 0:t.setStatus(e)},onRoomUpdated:()=>{var e,t;(e=this.lobbyUI)==null||e.render(),(t=this.lobbyUI)==null||t.renderOpenRooms(this.room.getOpenRooms()),this.syncLobbyPreviewMap()},onDirectoryUpdated:e=>{var t;(t=this.lobbyUI)==null||t.renderOpenRooms(e)},onHostMigrated:(e,t)=>{var n;this.showToast(t?"原房主已離開 — 你已依進房順序自動成為新房主！":`原房主已離開 — 房主權限已移交給 ${e}`),t&&this.match.phase!=="lobby"&&this.ensureTeamBotFill(),(n=this.lobbyUI)==null||n.render()},onMatchStart:e=>{this.startMatchLocal(e)},onBackToLobby:()=>{this.returnToLobbyLocal()},onSnapshotReceived:e=>{this.applySnapshot(e)},onClientPose:e=>{const t=this.players.get(e.id);!t||t.isBot||!t.alive||(t.x=e.x,t.y=e.y,t.z=e.z,t.vx=e.vx,t.vy=e.vy,t.vz=e.vz,t.yaw=e.yaw,t.pitch=e.pitch,t.crouch=e.crouch,t.activeSlot=e.activeSlot,t.activeGrenadeIdx=e.activeGrenadeIdx)},onClientAttack:e=>{const t=this.players.get(e.id);!t||!t.alive||this.match.phase==="live"&&this.combat.performAttack(t,this.players,this.currentMap,this.room.localId,e.isScoped,e.isMoving,this.makeCombatCallbacks(),!0)},onClientReload:e=>{const t=this.players.get(e);t&&this.combat.startReload(t,an(t),!1)},onClientMedkit:e=>{const t=this.players.get(e);t&&this.tryStartMedkit(t)},onClientBuy:(e,t,n)=>{const s=this.players.get(e);s&&(t==="weapon"?this.applyBuyWeapon(s,n):t==="gear"?this.applyBuyGear(s,n):t==="preset"&&this.applyBuyPreset(s,n))}}),this.lobbyUI=new Xg(this.room,{onStartMatch:()=>{mt.unlock();const e=fg(this.room.config.mapChoice,this.lastPlayedMapId);this.lastPlayedMapId=e,this.room.broadcastStartMatch(e),this.startMatchLocal(e)},onShowToast:e=>this.showToast(e)}),this.shopUI=new $g({onBuyWeapon:e=>this.handleLocalBuy("weapon",e),onBuyGear:e=>this.handleLocalBuy("gear",e),onBuyPreset:e=>this.handleLocalBuy("preset",e),onClose:()=>{this.controller.shopOpen=!1,this.match.phase!=="lobby"&&this.controller.requestLock()}}),this.controller=new tg(this.canvas,{onAttackTriggered:(e,t)=>this.handleLocalAttack(e,t),onReload:()=>this.handleLocalReload(),onToggleShop:()=>this.toggleShop(),onScoreboardChange:e=>this.hudUI.setScoreboardOpen(e),onUseMedkit:()=>this.handleLocalMedkit(),onSlotChange:()=>{},onPointerLockChange:e=>{this.match.phase!=="lobby"&&!this.shopUI.isOpen&&this.hudUI.setLockOverlayVisible(!e)}}),this.bindHudButtons(),window.addEventListener("resize",()=>{this.camera.aspect=window.innerWidth/window.innerHeight,this.camera.updateProjectionMatrix(),this.renderer.setSize(window.innerWidth,window.innerHeight)}),this.syncLobbyPreviewMap(),requestAnimationFrame(()=>this.loop())}bindHudButtons(){document.getElementById("btn-resume-play").addEventListener("click",()=>{mt.unlock(),this.hudUI.setLockOverlayVisible(!1),this.controller.requestLock()}),document.getElementById("btn-shop-from-pause").addEventListener("click",()=>{this.hudUI.setLockOverlayVisible(!1),this.openShop()}),document.getElementById("btn-open-shop-hud").addEventListener("click",()=>{this.openShop()});const e=()=>{this.room.isHost&&this.room.mode==="online"&&this.room.broadcastBackToLobby(),this.returnToLobbyLocal()};document.getElementById("btn-back-lobby-pause").addEventListener("click",e),document.getElementById("btn-leave-match").addEventListener("click",e);const t=document.getElementById("btn-mute-audio");t.addEventListener("click",()=>{mt.muted=!mt.muted,t.textContent=mt.muted?"🔇":"🔊"})}syncLobbyPreviewMap(){if(!this.room||this.match.phase!=="lobby")return;const e=this.room.config.mapChoice,t=e==="random"?this.previewMapId:e;t!==this.currentMap.def.id&&(this.previewMapId=t,this.currentMap=this.loadMap(t))}loadMap(e){this.currentMap&&this.scene.remove(this.currentMap.group);const t=ug(e),n=rg(t);return this.scene.add(n.group),this.scene.background=new Be(t.skyColor),this.scene.fog=new fo(t.fogColor,t.fogNear,t.fogFar),n}createPlayerState(e,t,n,s,r){return{id:e,name:t,team:n,isBot:s,joinOrder:r,alive:!0,hp:100,maxHp:100,armor:0,maxArmor:100,hasHelmet:!1,shieldHp:0,maxShieldHp:220,cash:qe.START_CASH,kills:0,deaths:0,assists:0,streak:0,x:0,y:.1,z:0,vx:0,vy:0,vz:0,yaw:n==="red"?0:Math.PI,pitch:0,crouch:!1,activeSlot:3,primaryId:null,secondaryId:null,meleeId:"rusty_knife",grenades:[],activeGrenadeIdx:0,medkits:0,ammo:{},reloadingUntil:0,nextFireAt:0,healUntil:0,flashUntil:0,flashDuration:0,flashIntensity:0,spawnProtectedUntil:0,respawnAt:0,damageTakenFrom:{},lastHitTime:0}}startMatchLocal(e){this.currentMap=this.loadMap(e),this.combat.clearAllEffects(),this.cashSystem.clear(),this.avatarRenderer.clear(),this.botAI.resetAll(),this.killFeed=[],this.players.clear();for(const s of this.room.members)this.players.set(s.id,this.createPlayerState(s.id,s.name,s.team,!1,s.joinOrder));this.ensureTeamBotFill();const t=performance.now()/1e3;if(this.match={phase:this.room.config.gameMode==="round"?"buy":"live",mapId:e,roundNumber:1,redScore:0,blueScore:0,redLossStreak:0,blueLossStreak:0,phaseEndsAt:this.room.config.gameMode==="round"?t+qe.BUY_PHASE_SEC:t+600,winnerTeam:null,bannerText:`地圖：${this.currentMap.def.name}`,bannerSub:"起始資金 $5,000 — 請購買小槍、小刀或一鍵開局配裝！"},this.placePlayersAtSpawns(!0),this.cashSystem.initStashes(this.currentMap.def.cashStashes),this.room.isHost)for(const s of this.players.values())s.isBot&&this.botAI.buyForBot(s);this.lobbyUI.hide(),this.hudUI.show(),this.controller.inMatch=!0,this.controller.resetCameraState(this.camera);const n=this.players.get(this.room.localId);n&&(this.camera.position.set(n.x,n.y+1.56,n.z),this.camera.rotation.set(0,n.yaw,0,"YXZ")),this.openShop(),this.showToast(`已進入「${this.currentMap.def.name}」，開局 $5,000 裝備選購中！`)}ensureTeamBotFill(){const e=this.room.config,t=(n,s)=>{const r=[...this.players.values()].filter(a=>a.team===n),o=s-r.length;for(let a=0;a<o;a++){const c=r.length+a+1,h=`bot_${n}_${c}_${Math.random().toString(36).slice(2,5)}`,d=`${n==="red"?"紅隊":"藍隊"}AI-${c}`,l=this.createPlayerState(h,d,n,!0,99+c);this.players.set(h,l)}};t("red",e.redCount),t("blue",e.blueCount)}placePlayersAtSpawns(e){const t=this.currentMap.def.spawns.red,n=this.currentMap.def.spawns.blue;let s=0,r=0;const o=performance.now()/1e3;for(const a of this.players.values()){const c=a.team==="red"?t[s++%t.length]:n[r++%n.length],h=!a.alive;if(a.alive=!0,a.hp=a.maxHp,a.x=c.x,a.y=c.y,a.z=c.z,a.vx=0,a.vy=0,a.vz=0,a.yaw=a.team==="red"?0:Math.PI,a.pitch=0,a.crouch=!1,a.reloadingUntil=0,a.healUntil=0,a.flashUntil=0,a.flashDuration=0,a.flashIntensity=0,a.damageTakenFrom={},a.spawnProtectedUntil=this.room.config.gameMode==="deathmatch"?o+qe.DM_SPAWN_PROTECT_SEC:0,e&&h)a.primaryId=null,a.secondaryId=null,a.meleeId="rusty_knife",a.armor=0,a.hasHelmet=!1,a.shieldHp=0,a.grenades=[],a.activeGrenadeIdx=0,a.activeSlot=3;else{if(a.primaryId){const d=Me[a.primaryId];a.ammo[a.primaryId]={mag:d.magSize,reserve:d.reserveAmmo}}if(a.secondaryId){const d=Me[a.secondaryId];a.ammo[a.secondaryId]={mag:d.magSize,reserve:d.reserveAmmo}}a.meleeId==="riot_shield"&&(a.shieldHp=Me.riot_shield.shieldMaxHp)}}}returnToLobbyLocal(){this.match.phase="lobby",this.controller.inMatch=!1,this.controller.shopOpen=!1,this.controller.releaseLock(),this.shopUI.close(),this.hudUI.hide(),this.hudUI.setLockOverlayVisible(!1),this.combat.clearAllEffects(),this.cashSystem.clear(),this.avatarRenderer.clear(),this.lobbyUI.show(),this.syncLobbyPreviewMap()}toggleShop(){this.shopUI.isOpen?this.shopUI.close():this.openShop()}openShop(){const e=this.players.get(this.room.localId);if(!e||!e.alive){this.showToast("陣亡中無法購買武器，請等待下回合或復活");return}this.controller.shopOpen=!0,this.controller.releaseLock(),this.hudUI.setLockOverlayVisible(!1),this.shopUI.open(e)}handleLocalBuy(e,t){const n=this.players.get(this.room.localId);if(!(!n||!n.alive))if(this.room.isHost){let s=!1;e==="weapon"?s=this.applyBuyWeapon(n,t):e==="gear"?s=this.applyBuyGear(n,t):e==="preset"&&(s=this.applyBuyPreset(n,t)),s&&(mt.playReload(),this.shopUI.render(n))}else this.room.sendToHost({type:"CLIENT_BUY",id:this.room.localId,itemType:e,itemId:t}),e==="weapon"?this.applyBuyWeapon(n,t):e==="gear"?this.applyBuyGear(n,t):e==="preset"&&this.applyBuyPreset(n,t),mt.playReload(),this.shopUI.render(n)}applyBuyWeapon(e,t){const n=Me[t];return!n||e.cash<n.price?!1:n.slot===4?e.grenades.length>=rr?!1:(e.cash=St(e.cash-n.price),e.grenades.push(t),!0):(e.cash=St(e.cash-n.price),n.slot===1?(e.primaryId=t,e.ammo[t]={mag:n.magSize,reserve:n.reserveAmmo},e.activeSlot=1):n.slot===2?(e.secondaryId=t,e.ammo[t]={mag:n.magSize,reserve:n.reserveAmmo},e.primaryId||(e.activeSlot=2)):n.slot===3&&(e.meleeId=t,t==="riot_shield"&&(e.maxShieldHp=n.shieldMaxHp??220,e.shieldHp=e.maxShieldHp)),!0)}applyBuyGear(e,t){const n=Ei[t];if(!n||e.cash<n.price)return!1;if(t==="ammo_pack"){const s=[e.primaryId,e.secondaryId].filter(o=>o!==null);if(s.length===0)return!1;let r=!1;for(const o of s){const a=Me[o],c=Math.max(a.reserveAmmo+a.magSize,Math.ceil(a.reserveAmmo*1.5)),h=e.ammo[o]??{mag:a.magSize,reserve:0};if(h.reserve<c){const d=Math.max(a.magSize*2,Math.ceil(a.reserveAmmo*.6));h.reserve=Math.min(c,h.reserve+d),e.ammo[o]=h,r=!0}}return r?(e.cash=St(e.cash-n.price),!0):!1}return t==="kevlar"?e.armor>=50?!1:(e.cash=St(e.cash-n.price),e.armor=Math.max(e.armor,50),!0):t==="helmet_set"?e.armor>=100&&e.hasHelmet?!1:(e.cash=St(e.cash-n.price),e.armor=100,e.hasHelmet=!0,!0):t==="medkit"?e.medkits>=zl?!1:(e.cash=St(e.cash-n.price),e.medkits+=1,!0):!1}applyBuyPreset(e,t){const n=Nl.find(s=>s.id===t);if(!n||e.cash<n.cost)return!1;if(n.items.primary&&this.applyBuyWeapon(e,n.items.primary),n.items.secondary&&this.applyBuyWeapon(e,n.items.secondary),n.items.melee&&this.applyBuyWeapon(e,n.items.melee),n.items.grenades)for(const s of n.items.grenades)this.applyBuyWeapon(e,s);if(n.items.gear)for(const s of n.items.gear)this.applyBuyGear(e,s);return e.activeSlot=e.primaryId?1:e.secondaryId?2:3,!0}handleLocalAttack(e,t){const n=this.players.get(this.room.localId);if(!n||!n.alive||this.match.phase!=="live")return;const s=an(n),r=s?Me[s].kind==="melee"||Me[s].kind==="shield":!1,o=this.combat.performAttack(n,this.players,this.currentMap,this.room.localId,e,t,this.makeCombatCallbacks(),this.room.isHost);o.fired&&(this.viewModel.triggerFire(r),this.controller.applyRecoil(o.recoilPitch,o.recoilYaw),this.room.isHost||this.room.sendToHost({type:"CLIENT_ATTACK",id:this.room.localId,isScoped:e,isMoving:t}))}handleLocalReload(){const e=this.players.get(this.room.localId);!e||!e.alive||(this.combat.startReload(e,an(e),!0),this.room.isHost||this.room.sendToHost({type:"CLIENT_RELOAD",id:this.room.localId}))}handleLocalMedkit(){const e=this.players.get(this.room.localId);!e||!e.alive||this.tryStartMedkit(e)&&(this.showToast("正在使用急救包（2.5秒，移動會中斷）"),this.room.isHost||this.room.sendToHost({type:"CLIENT_MEDKIT",id:this.room.localId}))}tryStartMedkit(e){const t=performance.now()/1e3;return e.medkits<=0||e.hp>=e.maxHp||e.healUntil>t?!1:(e.healUntil=t+qe.MEDKIT_USE_SEC,!0)}makeCombatCallbacks(){return{onKill:(e,t,n,s)=>{this.killFeed.push(e),this.killFeed.length>20&&this.killFeed.shift(),this.cashSystem.spawnDrop(n,s,!1,-1),this.room.config.gameMode==="deathmatch"&&(t.respawnAt=performance.now()/1e3+qe.DM_RESPAWN_SEC,e.killerTeam==="red"?this.match.redScore+=1:this.match.blueScore+=1)},onLocalHitConfirm:(e,t,n)=>{mt.playHitMarker(e||t),this.hudUI.triggerHitMarker(e,n)},onLocalDamaged:e=>{this.hudUI.triggerDamaged(e)},onLocalFlash:e=>{this.hudUI.triggerFlash(e)}}}updateMatchRules(){if(!this.room.isHost||this.match.phase==="lobby")return;const e=performance.now()/1e3,t=this.room.config;if(t.gameMode==="deathmatch"){for(const n of this.players.values())if(!n.alive&&n.respawnAt>0&&e>=n.respawnAt){const s=this.currentMap.def.spawns[n.team],r=s[Math.floor(Math.random()*s.length)];if(n.alive=!0,n.hp=n.maxHp,n.x=r.x,n.y=r.y,n.z=r.z,n.vx=0,n.vy=0,n.vz=0,n.respawnAt=0,n.spawnProtectedUntil=e+qe.DM_SPAWN_PROTECT_SEC,n.isBot)this.botAI.buyForBot(n);else{if(n.primaryId){const o=Me[n.primaryId];n.ammo[n.primaryId]={mag:o.magSize,reserve:o.reserveAmmo}}if(n.secondaryId){const o=Me[n.secondaryId];n.ammo[n.secondaryId]={mag:o.magSize,reserve:o.reserveAmmo}}}}if(this.match.phase==="live"){if(this.match.bannerText&&e>this.match.phaseEndsAt-595&&(this.match.bannerText="",this.match.bannerSub=""),this.match.redScore>=t.targetKills||this.match.blueScore>=t.targetKills){const n=this.match.redScore>=t.targetKills?"red":"blue";this.enterMatchEnd(n)}}else this.match.phase==="match_end"&&e>=this.match.phaseEndsAt&&(this.room.mode==="online"&&this.room.broadcastBackToLobby(),this.returnToLobbyLocal());return}if(this.match.phase==="buy")e>=this.match.phaseEndsAt&&(this.match.phase="live",this.match.phaseEndsAt=e+qe.ROUND_DURATION_SEC,this.match.bannerText="",this.match.bannerSub="");else if(this.match.phase==="live"){const n=[...this.players.values()].filter(o=>o.team==="red"&&o.alive),s=[...this.players.values()].filter(o=>o.team==="blue"&&o.alive);let r=null;if(n.length===0&&s.length>0)r="blue";else if(s.length===0&&n.length>0)r="red";else if(n.length===0&&s.length===0)r="blue";else if(e>=this.match.phaseEndsAt){const o=n.reduce((c,h)=>c+h.hp,0),a=s.reduce((c,h)=>c+h.hp,0);r=o>=a?"red":"blue"}r&&this.concludeRound(r)}else if(this.match.phase==="round_end"){if(e>=this.match.phaseEndsAt)if(this.match.redScore>=t.targetRounds)this.enterMatchEnd("red");else if(this.match.blueScore>=t.targetRounds)this.enterMatchEnd("blue");else{this.match.roundNumber+=1,this.match.phase="buy",this.match.phaseEndsAt=e+qe.BUY_PHASE_SEC,this.match.bannerText=`第 ${this.match.roundNumber} 回合準備`,this.match.bannerSub="按 [B] 開啟武器商店選購裝備（存活者保留槍枝與護甲）",this.combat.clearAllEffects(),this.placePlayersAtSpawns(!0),this.cashSystem.initStashes(this.currentMap.def.cashStashes);for(const n of this.players.values())n.isBot&&this.botAI.buyForBot(n)}}else this.match.phase==="match_end"&&e>=this.match.phaseEndsAt&&(this.room.mode==="online"&&this.room.broadcastBackToLobby(),this.returnToLobbyLocal())}concludeRound(e){const t=performance.now()/1e3;e==="red"?(this.match.redScore+=1,this.match.redLossStreak=0,this.match.blueLossStreak+=1):(this.match.blueScore+=1,this.match.blueLossStreak=0,this.match.redLossStreak+=1);const n=Nc(this.match.redLossStreak),s=Nc(this.match.blueLossStreak);for(const o of this.players.values()){const a=o.team===e?qe.ROUND_WIN_REWARD:o.team==="red"?n:s;o.cash=St(o.cash+a)}const r=this.players.get(this.room.localId);r&&mt.playRoundBanner(r.team===e),this.match.phase="round_end",this.match.phaseEndsAt=t+qe.ROUND_END_SEC,this.match.bannerText=e==="red"?"紅隊 ALPHA 回合勝利！":"藍隊 BRAVO 回合勝利！",this.match.bannerSub=`勝方 +$${qe.ROUND_WIN_REWARD.toLocaleString()} · 敗方保底補償 +$${(e==="red"?s:n).toLocaleString()}`}enterMatchEnd(e){const t=performance.now()/1e3;this.match.phase="match_end",this.match.winnerTeam=e,this.match.phaseEndsAt=t+6.5,this.match.bannerText=e==="red"?"🏆 紅隊 ALPHA 奪得全場勝利！":"🏆 藍隊 BRAVO 奪得全場勝利！",this.match.bannerSub=`最終比分 ${this.match.redScore} : ${this.match.blueScore} — 即將返回大廳...`;const n=this.players.get(this.room.localId);n&&mt.playRoundBanner(n.team===e)}applySnapshot(e){this.match={...e.match},this.killFeed=e.killFeed,this.cashSystem.syncFromSnapshot(e.cashPickups);const t=new Set;for(const n of e.players)if(t.add(n.id),n.id===this.room.localId){const s=this.players.get(n.id);s?((Math.hypot(s.x-n.x,s.z-n.z)>10||!s.alive&&n.alive)&&(s.x=n.x,s.y=n.y,s.z=n.z),n.cash>s.cash&&this.hudUI.showCashGain(n.cash-s.cash),s.alive=n.alive,s.hp=n.hp,s.armor=n.armor,s.hasHelmet=n.hasHelmet,s.shieldHp=n.shieldHp,s.cash=n.cash,s.kills=n.kills,s.deaths=n.deaths,s.assists=n.assists,s.primaryId=n.primaryId,s.secondaryId=n.secondaryId,s.meleeId=n.meleeId,s.grenades=n.grenades,s.medkits=n.medkits,s.ammo=n.ammo,n.flashUntil>s.flashUntil&&(s.flashUntil=n.flashUntil,s.flashDuration=n.flashDuration,s.flashIntensity=n.flashIntensity),this.shopUI.isOpen&&this.shopUI.render(s)):this.players.set(n.id,{...n})}else this.players.set(n.id,{...n});for(const n of[...this.players.keys()])t.has(n)||this.players.delete(n)}showToast(e){const t=document.getElementById("toast-container"),n=document.createElement("div");n.className="toast",n.textContent=e,t.appendChild(n),window.setTimeout(()=>n.remove(),3400)}loop(){requestAnimationFrame(()=>this.loop());const e=performance.now(),t=Math.min(.05,(e-this.lastFrameTime)/1e3);if(this.lastFrameTime=e,this.match.phase==="lobby"){this.orbitAngle+=t*.14;const h=36;this.camera.position.set(Math.cos(this.orbitAngle)*h,22,Math.sin(this.orbitAngle)*h),this.camera.lookAt(0,2,0),this.viewModel.root.visible=!1,this.renderer.render(this.scene,this.camera);return}const n=this.players.get(this.room.localId);if(!n)return;const s=this.match.phase==="live"||this.match.phase==="round_end",r=this.match.phase==="live";this.combat.finishReloadIfReady(n);const{isMoving:o}=this.controller.update(n,this.camera,this.currentMap,t,s,r);n.alive||(this.orbitAngle+=t*.25,this.camera.position.set(n.x+Math.cos(this.orbitAngle)*14,n.y+11,n.z+Math.sin(this.orbitAngle)*14),this.camera.lookAt(n.x,n.y+1,n.z)),this.viewModel.setWeapon(n.alive?an(n):null),this.viewModel.update(t,o,n.reloadingUntil>e/1e3,this.controller.scopeLevel>0||!n.alive);const a=this.makeCombatCallbacks();this.combat.update(t,this.currentMap,this.players,this.room.localId,a,this.room.isHost),this.cashSystem.update(t,this.currentMap.def.cashStashes,this.players,this.room.localId,this.room.isHost,this.match.phase==="live",(h,d)=>{h.id===this.room.localId&&(this.hudUI.showCashGain(d),this.showToast(`撿取現金 +$${d.toLocaleString()}！`))}),this.room.isHost?(this.botAI.updateBots(t,this.players,this.currentMap,this.cashSystem.pickups,this.combat.smokes,this.combat,this.room.config.difficulty,this.room.localId,s,r,a),this.updateMatchRules(),this.room.mode==="online"&&e-this.lastNetSyncTime>=50&&(this.lastNetSyncTime=e,this.room.broadcastSnapshot({match:this.match,players:[...this.players.values()],cashPickups:this.cashSystem.pickups,killFeed:this.killFeed.slice(-6)}))):this.room.mode==="online"&&e-this.lastPoseSendTime>=40&&(this.lastPoseSendTime=e,this.room.sendToHost({type:"CLIENT_POSE",id:n.id,x:n.x,y:n.y,z:n.z,vx:n.vx,vy:n.vy,vz:n.vz,yaw:n.yaw,pitch:n.pitch,crouch:n.crouch,activeSlot:n.activeSlot,activeGrenadeIdx:n.activeGrenadeIdx})),this.avatarRenderer.sync(this.players,this.room.localId,n.team,t);const c=document.getElementById("finetune-bar");c&&c.classList.toggle("hidden",!this.controller.middleMouseDown||!n.alive),this.hudUI.update(t,n,this.players,this.match,this.currentMap,this.cashSystem.pickups,this.killFeed,this.controller.scopeLevel>0,this.room.hostId),this.renderer.render(this.scene,this.camera)}}new Yg;
