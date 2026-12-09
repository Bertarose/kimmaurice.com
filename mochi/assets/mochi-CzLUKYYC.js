(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Jc="169",er={ROTATE:0,DOLLY:1,PAN:2},Js={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},pp=0,uu=1,mp=2,Td=1,Ad=2,ai=3,pi=0,en=1,Mn=2,Ui=0,nr=1,$s=2,du=3,fu=4,gp=5,is=100,vp=101,_p=102,xp=103,yp=104,Mp=200,Sp=201,wp=202,Ep=203,oc=204,ac=205,bp=206,Tp=207,Ap=208,Cp=209,Rp=210,Pp=211,Lp=212,Dp=213,Ip=214,lc=0,cc=1,hc=2,or=3,uc=4,dc=5,fc=6,pc=7,Cd=0,Up=1,Np=2,Ni=0,Fp=1,Op=2,zp=3,Rd=4,Bp=5,kp=6,Gp=7,Pd=300,ar=301,lr=302,mc=303,gc=304,Ta=306,vc=1e3,hi=1001,_c=1002,Ye=1003,Vp=1004,Ro=1005,On=1006,xl=1007,rs=1008,mi=1009,Ld=1010,Dd=1011,oo=1012,$c=1013,os=1014,Sn=1015,as=1016,Qc=1017,th=1018,cr=1020,Id=35902,Ud=1021,Nd=1022,mn=1023,Fd=1024,Od=1025,ir=1026,hr=1027,eh=1028,nh=1029,zd=1030,ih=1031,sh=1033,la=33776,ca=33777,ha=33778,ua=33779,xc=35840,yc=35841,Mc=35842,Sc=35843,wc=36196,Ec=37492,bc=37496,Tc=37808,Ac=37809,Cc=37810,Rc=37811,Pc=37812,Lc=37813,Dc=37814,Ic=37815,Uc=37816,Nc=37817,Fc=37818,Oc=37819,zc=37820,Bc=37821,da=36492,kc=36494,Gc=36495,Bd=36283,Vc=36284,Hc=36285,Wc=36286,Hp=3200,Wp=3201,kd=0,Xp=1,Ii="",Yn="srgb",zi="srgb-linear",rh="display-p3",Aa="display-p3-linear",va="linear",Ee="srgb",_a="rec709",xa="p3",Ls=7680,pu=519,Yp=512,qp=513,Kp=514,Gd=515,Zp=516,jp=517,Jp=518,$p=519,Xc=35044,mu="300 es",ui=2e3,ya=2001;class cs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const Qe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],fa=Math.PI/180,Yc=180/Math.PI;function Fi(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Qe[i&255]+Qe[i>>8&255]+Qe[i>>16&255]+Qe[i>>24&255]+"-"+Qe[t&255]+Qe[t>>8&255]+"-"+Qe[t>>16&15|64]+Qe[t>>24&255]+"-"+Qe[e&63|128]+Qe[e>>8&255]+"-"+Qe[e>>16&255]+Qe[e>>24&255]+Qe[n&255]+Qe[n>>8&255]+Qe[n>>16&255]+Qe[n>>24&255]).toLowerCase()}function Be(i,t,e){return Math.max(t,Math.min(e,i))}function Qp(i,t){return(i%t+t)%t}function yl(i,t,e){return(1-e)*i+e*t}function Kn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function xe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const t0={DEG2RAD:fa};class q{constructor(t=0,e=0){q.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class te{constructor(t,e,n,s,r,o,a,l,c){te.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c)}set(t,e,n,s,r,o,a,l,c){const d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=l,d[6]=n,d[7]=o,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],d=n[4],f=n[7],h=n[2],u=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],x=s[4],b=s[7],I=s[2],R=s[5],C=s[8];return r[0]=o*_+a*M+l*I,r[3]=o*m+a*x+l*R,r[6]=o*p+a*b+l*C,r[1]=c*_+d*M+f*I,r[4]=c*m+d*x+f*R,r[7]=c*p+d*b+f*C,r[2]=h*_+u*M+g*I,r[5]=h*m+u*x+g*R,r[8]=h*p+u*b+g*C,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8];return e*o*d-e*a*c-n*r*d+n*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],f=d*o-a*c,h=a*l-d*r,u=c*r-o*l,g=e*f+n*h+s*u;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return t[0]=f*_,t[1]=(s*c-d*n)*_,t[2]=(a*n-s*o)*_,t[3]=h*_,t[4]=(d*e-s*l)*_,t[5]=(s*r-a*e)*_,t[6]=u*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*r)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Ml.makeScale(t,e)),this}rotate(t){return this.premultiply(Ml.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ml.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Ml=new te;function Vd(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ma(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function e0(){const i=Ma("canvas");return i.style.display="block",i}const gu={};function pa(i){i in gu||(gu[i]=!0,console.warn(i))}function n0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function i0(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function s0(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const vu=new te().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),_u=new te().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Vr={[zi]:{transfer:va,primaries:_a,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i,fromReference:i=>i},[Yn]:{transfer:Ee,primaries:_a,luminanceCoefficients:[.2126,.7152,.0722],toReference:i=>i.convertSRGBToLinear(),fromReference:i=>i.convertLinearToSRGB()},[Aa]:{transfer:va,primaries:xa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.applyMatrix3(_u),fromReference:i=>i.applyMatrix3(vu)},[rh]:{transfer:Ee,primaries:xa,luminanceCoefficients:[.2289,.6917,.0793],toReference:i=>i.convertSRGBToLinear().applyMatrix3(_u),fromReference:i=>i.applyMatrix3(vu).convertLinearToSRGB()}},r0=new Set([zi,Aa]),de={enabled:!0,_workingColorSpace:zi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(i){if(!r0.has(i))throw new Error(`Unsupported working color space, "${i}".`);this._workingColorSpace=i},convert:function(i,t,e){if(this.enabled===!1||t===e||!t||!e)return i;const n=Vr[t].toReference,s=Vr[e].fromReference;return s(n(i))},fromWorkingColorSpace:function(i,t){return this.convert(i,this._workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this._workingColorSpace)},getPrimaries:function(i){return Vr[i].primaries},getTransfer:function(i){return i===Ii?va:Vr[i].transfer},getLuminanceCoefficients:function(i,t=this._workingColorSpace){return i.fromArray(Vr[t].luminanceCoefficients)}};function sr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Sl(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Ds;class o0{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ds===void 0&&(Ds=Ma("canvas")),Ds.width=t.width,Ds.height=t.height;const n=Ds.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ds}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ma("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=sr(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(sr(e[n]/255)*255):e[n]=sr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let a0=0;class Hd{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=Fi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(wl(s[o].image)):r.push(wl(s[o]))}else r=wl(s);n.url=r}return e||(t.images[this.uuid]=n),n}}function wl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?o0.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let l0=0;class nn extends cs{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,n=hi,s=hi,r=On,o=rs,a=mn,l=mi,c=nn.DEFAULT_ANISOTROPY,d=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l0++}),this.uuid=Fi(),this.name="",this.source=new Hd(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new q(0,0),this.repeat=new q(1,1),this.center=new q(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new te,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pd)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case vc:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case _c:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case vc:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case _c:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Pd;nn.DEFAULT_ANISOTROPY=1;class Me{constructor(t=0,e=0,n=0,s=1){Me.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r;const l=t.elements,c=l[0],d=l[4],f=l[8],h=l[1],u=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(d-h)<.01&&Math.abs(f-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+u+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const x=(c+1)/2,b=(u+1)/2,I=(p+1)/2,R=(d+h)/4,C=(f+_)/4,D=(g+m)/4;return x>b&&x>I?x<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(x),s=R/n,r=C/n):b>I?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=R/s,r=D/s):I<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),n=C/r,s=D/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(f-_)*(f-_)+(h-d)*(h-d));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(f-_)/M,this.z=(h-d)/M,this.w=Math.acos((c+u+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class c0 extends cs{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:On,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new Hd(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Oi extends c0{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class Wd extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class h0 extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ls{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let l=n[s+0],c=n[s+1],d=n[s+2],f=n[s+3];const h=r[o+0],u=r[o+1],g=r[o+2],_=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=d,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=u,t[e+2]=g,t[e+3]=_;return}if(f!==_||l!==h||c!==u||d!==g){let m=1-a;const p=l*h+c*u+d*g+f*_,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const I=Math.sqrt(x),R=Math.atan2(I,p*M);m=Math.sin(m*R)/I,a=Math.sin(a*R)/I}const b=a*M;if(l=l*m+h*b,c=c*m+u*b,d=d*m+g*b,f=f*m+_*b,m===1-a){const I=1/Math.sqrt(l*l+c*c+d*d+f*f);l*=I,c*=I,d*=I,f*=I}}t[e]=l,t[e+1]=c,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){const a=n[s],l=n[s+1],c=n[s+2],d=n[s+3],f=r[o],h=r[o+1],u=r[o+2],g=r[o+3];return t[e]=a*g+d*f+l*u-c*h,t[e+1]=l*g+d*h+c*f-a*u,t[e+2]=c*g+d*u+a*h-l*f,t[e+3]=d*g-a*f-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),d=a(s/2),f=a(r/2),h=l(n/2),u=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=h*d*f+c*u*g,this._y=c*u*f-h*d*g,this._z=c*d*g+h*u*f,this._w=c*d*f-h*u*g;break;case"YXZ":this._x=h*d*f+c*u*g,this._y=c*u*f-h*d*g,this._z=c*d*g-h*u*f,this._w=c*d*f+h*u*g;break;case"ZXY":this._x=h*d*f-c*u*g,this._y=c*u*f+h*d*g,this._z=c*d*g+h*u*f,this._w=c*d*f-h*u*g;break;case"ZYX":this._x=h*d*f-c*u*g,this._y=c*u*f+h*d*g,this._z=c*d*g-h*u*f,this._w=c*d*f+h*u*g;break;case"YZX":this._x=h*d*f+c*u*g,this._y=c*u*f+h*d*g,this._z=c*d*g-h*u*f,this._w=c*d*f-h*u*g;break;case"XZY":this._x=h*d*f-c*u*g,this._y=c*u*f-h*d*g,this._z=c*d*g+h*u*f,this._w=c*d*f+h*u*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],d=e[6],f=e[10],h=n+a+f;if(h>0){const u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(d-l)*u,this._y=(r-c)*u,this._z=(o-s)*u}else if(n>a&&n>f){const u=2*Math.sqrt(1+n-a-f);this._w=(d-l)/u,this._x=.25*u,this._y=(s+o)/u,this._z=(r+c)/u}else if(a>f){const u=2*Math.sqrt(1+a-n-f);this._w=(r-c)/u,this._x=(s+o)/u,this._y=.25*u,this._z=(l+d)/u}else{const u=2*Math.sqrt(1+f-n-a);this._w=(o-s)/u,this._x=(r+c)/u,this._y=(l+d)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Be(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,d=e._w;return this._x=n*d+o*a+s*c-r*l,this._y=s*d+o*l+r*a-n*c,this._z=r*d+o*c+n*l-s*a,this._w=o*d-n*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const u=1-e;return this._w=u*o+e*this._w,this._x=u*n+e*this._x,this._y=u*s+e*this._y,this._z=u*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),d=Math.atan2(c,a),f=Math.sin((1-e)*d)/c,h=Math.sin(e*d)/c;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class T{constructor(t=0,e=0,n=0){T.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(xu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(xu.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*n),d=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+l*c+o*f-a*d,this.y=n+l*d+a*c-r*f,this.z=s+l*f+r*d-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-n*l,this.z=n*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return El.copy(this).projectOnVector(t),this.sub(El)}reflect(t){return this.sub(El.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(Be(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const El=new T,xu=new ls;class hs{constructor(t=new T(1/0,1/0,1/0),e=new T(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Dn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Dn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Dn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Dn):Dn.fromBufferAttribute(r,o),Dn.applyMatrix4(t.matrixWorld),this.expandByPoint(Dn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Po.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Po.copy(n.boundingBox)),Po.applyMatrix4(t.matrixWorld),this.union(Po)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Dn),Dn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Hr),Lo.subVectors(this.max,Hr),Is.subVectors(t.a,Hr),Us.subVectors(t.b,Hr),Ns.subVectors(t.c,Hr),bi.subVectors(Us,Is),Ti.subVectors(Ns,Us),Ki.subVectors(Is,Ns);let e=[0,-bi.z,bi.y,0,-Ti.z,Ti.y,0,-Ki.z,Ki.y,bi.z,0,-bi.x,Ti.z,0,-Ti.x,Ki.z,0,-Ki.x,-bi.y,bi.x,0,-Ti.y,Ti.x,0,-Ki.y,Ki.x,0];return!bl(e,Is,Us,Ns,Lo)||(e=[1,0,0,0,1,0,0,0,1],!bl(e,Is,Us,Ns,Lo))?!1:(Do.crossVectors(bi,Ti),e=[Do.x,Do.y,Do.z],bl(e,Is,Us,Ns,Lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Dn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Dn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ni),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ni=[new T,new T,new T,new T,new T,new T,new T,new T],Dn=new T,Po=new hs,Is=new T,Us=new T,Ns=new T,bi=new T,Ti=new T,Ki=new T,Hr=new T,Lo=new T,Do=new T,Zi=new T;function bl(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Zi.fromArray(i,r);const a=s.x*Math.abs(Zi.x)+s.y*Math.abs(Zi.y)+s.z*Math.abs(Zi.z),l=t.dot(Zi),c=e.dot(Zi),d=n.dot(Zi);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>a)return!1}return!0}const u0=new hs,Wr=new T,Tl=new T;class fr{constructor(t=new T,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):u0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);const e=Wr.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Wr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Tl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(Tl)),this.expandByPoint(Wr.copy(t.center).sub(Tl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const ii=new T,Al=new T,Io=new T,Ai=new T,Cl=new T,Uo=new T,Rl=new T;class ao{constructor(t=new T,e=new T(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ii)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=ii.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ii.copy(this.origin).addScaledVector(this.direction,e),ii.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Al.copy(t).add(e).multiplyScalar(.5),Io.copy(e).sub(t).normalize(),Ai.copy(this.origin).sub(Al);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Io),a=Ai.dot(this.direction),l=-Ai.dot(Io),c=Ai.lengthSq(),d=Math.abs(1-o*o);let f,h,u,g;if(d>0)if(f=o*l-a,h=o*a-l,g=r*d,f>=0)if(h>=-g)if(h<=g){const _=1/d;f*=_,h*=_,u=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*l)+c;else h=-r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-l),r),u=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-l),r),u=-f*f+h*(h+2*l)+c);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),u=-f*f+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(Al).addScaledVector(Io,h),u}intersectSphere(t,e){ii.subVectors(t.center,this.origin);const n=ii.dot(this.direction),s=ii.dot(ii)-n*n,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,l;const c=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),d>=0?(r=(t.min.y-h.y)*d,o=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,o=(t.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,l=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,l=(t.min.z-h.z)*f),n>l||a>s)||((a>n||n!==n)&&(n=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ii)!==null}intersectTriangle(t,e,n,s,r){Cl.subVectors(e,t),Uo.subVectors(n,t),Rl.crossVectors(Cl,Uo);let o=this.direction.dot(Rl),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ai.subVectors(this.origin,t);const l=a*this.direction.dot(Uo.crossVectors(Ai,Uo));if(l<0)return null;const c=a*this.direction.dot(Cl.cross(Ai));if(c<0||l+c>o)return null;const d=-a*Ai.dot(Rl);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class fe{constructor(t,e,n,s,r,o,a,l,c,d,f,h,u,g,_,m){fe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,l,c,d,f,h,u,g,_,m)}set(t,e,n,s,r,o,a,l,c,d,f,h,u,g,_,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=d,p[10]=f,p[14]=h,p[3]=u,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fe().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/Fs.setFromMatrixColumn(t,0).length(),r=1/Fs.setFromMatrixColumn(t,1).length(),o=1/Fs.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(s),c=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){const h=o*d,u=o*f,g=a*d,_=a*f;e[0]=l*d,e[4]=-l*f,e[8]=c,e[1]=u+g*c,e[5]=h-_*c,e[9]=-a*l,e[2]=_-h*c,e[6]=g+u*c,e[10]=o*l}else if(t.order==="YXZ"){const h=l*d,u=l*f,g=c*d,_=c*f;e[0]=h+_*a,e[4]=g*a-u,e[8]=o*c,e[1]=o*f,e[5]=o*d,e[9]=-a,e[2]=u*a-g,e[6]=_+h*a,e[10]=o*l}else if(t.order==="ZXY"){const h=l*d,u=l*f,g=c*d,_=c*f;e[0]=h-_*a,e[4]=-o*f,e[8]=g+u*a,e[1]=u+g*a,e[5]=o*d,e[9]=_-h*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const h=o*d,u=o*f,g=a*d,_=a*f;e[0]=l*d,e[4]=g*c-u,e[8]=h*c+_,e[1]=l*f,e[5]=_*c+h,e[9]=u*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const h=o*l,u=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=_-h*f,e[8]=g*f+u,e[1]=f,e[5]=o*d,e[9]=-a*d,e[2]=-c*d,e[6]=u*f+g,e[10]=h-_*f}else if(t.order==="XZY"){const h=o*l,u=o*c,g=a*l,_=a*c;e[0]=l*d,e[4]=-f,e[8]=c*d,e[1]=h*f+_,e[5]=o*d,e[9]=u*f-g,e[2]=g*f-u,e[6]=a*d,e[10]=_*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(d0,t,f0)}lookAt(t,e,n){const s=this.elements;return _n.subVectors(t,e),_n.lengthSq()===0&&(_n.z=1),_n.normalize(),Ci.crossVectors(n,_n),Ci.lengthSq()===0&&(Math.abs(n.z)===1?_n.x+=1e-4:_n.z+=1e-4,_n.normalize(),Ci.crossVectors(n,_n)),Ci.normalize(),No.crossVectors(_n,Ci),s[0]=Ci.x,s[4]=No.x,s[8]=_n.x,s[1]=Ci.y,s[5]=No.y,s[9]=_n.y,s[2]=Ci.z,s[6]=No.z,s[10]=_n.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],d=n[1],f=n[5],h=n[9],u=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],x=n[7],b=n[11],I=n[15],R=s[0],C=s[4],D=s[8],L=s[12],v=s[1],S=s[5],B=s[9],z=s[13],K=s[2],tt=s[6],W=s[10],nt=s[14],N=s[3],ot=s[7],pt=s[11],Et=s[15];return r[0]=o*R+a*v+l*K+c*N,r[4]=o*C+a*S+l*tt+c*ot,r[8]=o*D+a*B+l*W+c*pt,r[12]=o*L+a*z+l*nt+c*Et,r[1]=d*R+f*v+h*K+u*N,r[5]=d*C+f*S+h*tt+u*ot,r[9]=d*D+f*B+h*W+u*pt,r[13]=d*L+f*z+h*nt+u*Et,r[2]=g*R+_*v+m*K+p*N,r[6]=g*C+_*S+m*tt+p*ot,r[10]=g*D+_*B+m*W+p*pt,r[14]=g*L+_*z+m*nt+p*Et,r[3]=M*R+x*v+b*K+I*N,r[7]=M*C+x*S+b*tt+I*ot,r[11]=M*D+x*B+b*W+I*pt,r[15]=M*L+x*z+b*nt+I*Et,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],d=t[2],f=t[6],h=t[10],u=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*f-s*c*f-r*a*h+n*c*h+s*a*u-n*l*u)+_*(+e*l*u-e*c*h+r*o*h-s*o*u+s*c*d-r*l*d)+m*(+e*c*f-e*a*u-r*o*f+n*o*u+r*a*d-n*c*d)+p*(-s*a*d-e*l*f+e*a*h+s*o*f-n*o*h+n*l*d)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],d=t[8],f=t[9],h=t[10],u=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=f*m*c-_*h*c+_*l*u-a*m*u-f*l*p+a*h*p,x=g*h*c-d*m*c-g*l*u+o*m*u+d*l*p-o*h*p,b=d*_*c-g*f*c+g*a*u-o*_*u-d*a*p+o*f*p,I=g*f*l-d*_*l-g*a*h+o*_*h+d*a*m-o*f*m,R=e*M+n*x+s*b+r*I;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const C=1/R;return t[0]=M*C,t[1]=(_*h*r-f*m*r-_*s*u+n*m*u+f*s*p-n*h*p)*C,t[2]=(a*m*r-_*l*r+_*s*c-n*m*c-a*s*p+n*l*p)*C,t[3]=(f*l*r-a*h*r-f*s*c+n*h*c+a*s*u-n*l*u)*C,t[4]=x*C,t[5]=(d*m*r-g*h*r+g*s*u-e*m*u-d*s*p+e*h*p)*C,t[6]=(g*l*r-o*m*r-g*s*c+e*m*c+o*s*p-e*l*p)*C,t[7]=(o*h*r-d*l*r+d*s*c-e*h*c-o*s*u+e*l*u)*C,t[8]=b*C,t[9]=(g*f*r-d*_*r-g*n*u+e*_*u+d*n*p-e*f*p)*C,t[10]=(o*_*r-g*a*r+g*n*c-e*_*c-o*n*p+e*a*p)*C,t[11]=(d*a*r-o*f*r-d*n*c+e*f*c+o*n*u-e*a*u)*C,t[12]=I*C,t[13]=(d*_*s-g*f*s+g*n*h-e*_*h-d*n*m+e*f*m)*C,t[14]=(g*a*s-o*_*s-g*n*l+e*_*l+o*n*m-e*a*m)*C,t[15]=(o*f*s-d*a*s+d*n*l-e*f*l-o*n*h+e*a*h)*C,this}scale(t){const e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,l=t.z,c=r*o,d=r*a;return this.set(c*o+n,c*a-s*l,c*l+s*a,0,c*a+s*l,d*a+n,d*l-s*o,0,c*l-s*a,d*l+s*o,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,d=o+o,f=a+a,h=r*c,u=r*d,g=r*f,_=o*d,m=o*f,p=a*f,M=l*c,x=l*d,b=l*f,I=n.x,R=n.y,C=n.z;return s[0]=(1-(_+p))*I,s[1]=(u+b)*I,s[2]=(g-x)*I,s[3]=0,s[4]=(u-b)*R,s[5]=(1-(h+p))*R,s[6]=(m+M)*R,s[7]=0,s[8]=(g+x)*C,s[9]=(m-M)*C,s[10]=(1-(h+_))*C,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let r=Fs.set(s[0],s[1],s[2]).length();const o=Fs.set(s[4],s[5],s[6]).length(),a=Fs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],In.copy(this);const c=1/r,d=1/o,f=1/a;return In.elements[0]*=c,In.elements[1]*=c,In.elements[2]*=c,In.elements[4]*=d,In.elements[5]*=d,In.elements[6]*=d,In.elements[8]*=f,In.elements[9]*=f,In.elements[10]*=f,e.setFromRotationMatrix(In),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=ui){const l=this.elements,c=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s);let u,g;if(a===ui)u=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===ya)u=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=d,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=u,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=ui){const l=this.elements,c=1/(e-t),d=1/(n-s),f=1/(o-r),h=(e+t)*c,u=(n+s)*d;let g,_;if(a===ui)g=(o+r)*f,_=-2*f;else if(a===ya)g=r*f,_=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*d,l[9]=0,l[13]=-u,l[2]=0,l[6]=0,l[10]=_,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const Fs=new T,In=new fe,d0=new T(0,0,0),f0=new T(1,1,1),Ci=new T,No=new T,_n=new T,yu=new fe,Mu=new ls;class Zn{constructor(t=0,e=0,n=0,s=Zn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],d=s[9],f=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(Be(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,u),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Be(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Be(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,u),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Be(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Be(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,u));break;case"XZY":this._z=Math.asin(-Be(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,u),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return yu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(yu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Mu.setFromEuler(this),this.setFromQuaternion(Mu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zn.DEFAULT_ORDER="XYZ";class oh{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let p0=0;const Su=new T,Os=new ls,si=new fe,Fo=new T,Xr=new T,m0=new T,g0=new ls,wu=new T(1,0,0),Eu=new T(0,1,0),bu=new T(0,0,1),Tu={type:"added"},v0={type:"removed"},zs={type:"childadded",child:null},Pl={type:"childremoved",child:null};class De extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:p0++}),this.uuid=Fi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=De.DEFAULT_UP.clone();const t=new T,e=new Zn,n=new ls,s=new T(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new fe},normalMatrix:{value:new te}}),this.matrix=new fe,this.matrixWorld=new fe,this.matrixAutoUpdate=De.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new oh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.multiply(Os),this}rotateOnWorldAxis(t,e){return Os.setFromAxisAngle(t,e),this.quaternion.premultiply(Os),this}rotateX(t){return this.rotateOnAxis(wu,t)}rotateY(t){return this.rotateOnAxis(Eu,t)}rotateZ(t){return this.rotateOnAxis(bu,t)}translateOnAxis(t,e){return Su.copy(t).applyQuaternion(this.quaternion),this.position.add(Su.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(wu,t)}translateY(t){return this.translateOnAxis(Eu,t)}translateZ(t){return this.translateOnAxis(bu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Fo.copy(t):Fo.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(Xr,Fo,this.up):si.lookAt(Fo,Xr,this.up),this.quaternion.setFromRotationMatrix(si),s&&(si.extractRotation(s.matrixWorld),Os.setFromRotationMatrix(si),this.quaternion.premultiply(Os.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Tu),zs.child=t,this.dispatchEvent(zs),zs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(v0),Pl.child=t,this.dispatchEvent(Pl),Pl.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),si.multiply(t.parent.matrixWorld)),t.applyMatrix4(si),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Tu),zs.child=t,this.dispatchEvent(zs),zs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,m0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,g0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),d=o(t.images),f=o(t.shapes),h=o(t.skeletons),u=o(t.animations),g=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),g.length>0&&(n.nodes=g)}return n.object=s,n;function o(a){const l=[];for(const c in a){const d=a[c];delete d.metadata,l.push(d)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}De.DEFAULT_UP=new T(0,1,0);De.DEFAULT_MATRIX_AUTO_UPDATE=!0;De.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Un=new T,ri=new T,Ll=new T,oi=new T,Bs=new T,ks=new T,Au=new T,Dl=new T,Il=new T,Ul=new T,Nl=new Me,Fl=new Me,Ol=new Me;class Rn{constructor(t=new T,e=new T,n=new T){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Un.subVectors(t,e),s.cross(Un);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Un.subVectors(s,e),ri.subVectors(n,e),Ll.subVectors(t,e);const o=Un.dot(Un),a=Un.dot(ri),l=Un.dot(Ll),c=ri.dot(ri),d=ri.dot(Ll),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;const h=1/f,u=(c*l-a*d)*h,g=(o*d-a*l)*h;return r.set(1-u-g,g,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,oi)===null?!1:oi.x>=0&&oi.y>=0&&oi.x+oi.y<=1}static getInterpolation(t,e,n,s,r,o,a,l){return this.getBarycoord(t,e,n,s,oi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,oi.x),l.addScaledVector(o,oi.y),l.addScaledVector(a,oi.z),l)}static getInterpolatedAttribute(t,e,n,s,r,o){return Nl.setScalar(0),Fl.setScalar(0),Ol.setScalar(0),Nl.fromBufferAttribute(t,e),Fl.fromBufferAttribute(t,n),Ol.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Nl,r.x),o.addScaledVector(Fl,r.y),o.addScaledVector(Ol,r.z),o}static isFrontFacing(t,e,n,s){return Un.subVectors(n,e),ri.subVectors(t,e),Un.cross(ri).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Un.subVectors(this.c,this.b),ri.subVectors(this.a,this.b),Un.cross(ri).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return Rn.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return Rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,r=this.c;let o,a;Bs.subVectors(s,n),ks.subVectors(r,n),Dl.subVectors(t,n);const l=Bs.dot(Dl),c=ks.dot(Dl);if(l<=0&&c<=0)return e.copy(n);Il.subVectors(t,s);const d=Bs.dot(Il),f=ks.dot(Il);if(d>=0&&f<=d)return e.copy(s);const h=l*f-d*c;if(h<=0&&l>=0&&d<=0)return o=l/(l-d),e.copy(n).addScaledVector(Bs,o);Ul.subVectors(t,r);const u=Bs.dot(Ul),g=ks.dot(Ul);if(g>=0&&u<=g)return e.copy(r);const _=u*c-l*g;if(_<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(n).addScaledVector(ks,a);const m=d*g-u*f;if(m<=0&&f-d>=0&&u-g>=0)return Au.subVectors(r,s),a=(f-d)/(f-d+(u-g)),e.copy(s).addScaledVector(Au,a);const p=1/(m+_+h);return o=_*p,a=h*p,e.copy(n).addScaledVector(Bs,o).addScaledVector(ks,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const Xd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ri={h:0,s:0,l:0},Oo={h:0,s:0,l:0};function zl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class Ht{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Yn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,de.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=de.workingColorSpace){return this.r=t,this.g=e,this.b=n,de.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=de.workingColorSpace){if(t=Qp(t,1),e=Be(e,0,1),n=Be(n,0,1),e===0)this.r=this.g=this.b=n;else{const r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=zl(o,r,t+1/3),this.g=zl(o,r,t),this.b=zl(o,r,t-1/3)}return de.toWorkingColorSpace(this,s),this}setStyle(t,e=Yn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Yn){const n=Xd[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}copyLinearToSRGB(t){return this.r=Sl(t.r),this.g=Sl(t.g),this.b=Sl(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Yn){return de.fromWorkingColorSpace(tn.copy(this),t),Math.round(Be(tn.r*255,0,255))*65536+Math.round(Be(tn.g*255,0,255))*256+Math.round(Be(tn.b*255,0,255))}getHexString(t=Yn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=de.workingColorSpace){de.fromWorkingColorSpace(tn.copy(this),e);const n=tn.r,s=tn.g,r=tn.b,o=Math.max(n,s,r),a=Math.min(n,s,r);let l,c;const d=(a+o)/2;if(a===o)l=0,c=0;else{const f=o-a;switch(c=d<=.5?f/(o+a):f/(2-o-a),o){case n:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-n)/f+2;break;case r:l=(n-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=d,t}getRGB(t,e=de.workingColorSpace){return de.fromWorkingColorSpace(tn.copy(this),e),t.r=tn.r,t.g=tn.g,t.b=tn.b,t}getStyle(t=Yn){de.fromWorkingColorSpace(tn.copy(this),t);const e=tn.r,n=tn.g,s=tn.b;return t!==Yn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Ri),this.setHSL(Ri.h+t,Ri.s+e,Ri.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Ri),t.getHSL(Oo);const n=yl(Ri.h,Oo.h,e),s=yl(Ri.s,Oo.s,e),r=yl(Ri.l,Oo.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const tn=new Ht;Ht.NAMES=Xd;let _0=0;class us extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_0++}),this.uuid=Fi(),this.name="",this.type="Material",this.blending=nr,this.side=pi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=oc,this.blendDst=ac,this.blendEquation=is,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ht(0,0,0),this.blendAlpha=0,this.depthFunc=or,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=pu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(n.blending=this.blending),this.side!==pi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==oc&&(n.blendSrc=this.blendSrc),this.blendDst!==ac&&(n.blendDst=this.blendDst),this.blendEquation!==is&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==or&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==pu&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class dn extends us{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ht(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=Cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Pe=new T,zo=new q;class ke{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Xc,this.updateRanges=[],this.gpuType=Sn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zo.fromBufferAttribute(this,e),zo.applyMatrix3(t),this.setXY(e,zo.x,zo.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix3(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyMatrix4(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.applyNormalMatrix(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Pe.fromBufferAttribute(this,e),Pe.transformDirection(t),this.setXYZ(e,Pe.x,Pe.y,Pe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Kn(e,this.array)),e}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Kn(e,this.array)),e}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Kn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Kn(e,this.array)),e}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Xc&&(t.usage=this.usage),t}}class Yd extends ke{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class qd extends ke{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class ue extends ke{constructor(t,e,n){super(new Float32Array(t),e,n)}}let x0=0;const An=new fe,Bl=new De,Gs=new T,xn=new hs,Yr=new hs,Xe=new T;class Ce extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:x0++}),this.uuid=Fi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Vd(t)?qd:Yd)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const r=new te().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return An.makeRotationFromQuaternion(t),this.applyMatrix4(An),this}rotateX(t){return An.makeRotationX(t),this.applyMatrix4(An),this}rotateY(t){return An.makeRotationY(t),this.applyMatrix4(An),this}rotateZ(t){return An.makeRotationZ(t),this.applyMatrix4(An),this}translate(t,e,n){return An.makeTranslation(t,e,n),this.applyMatrix4(An),this}scale(t,e,n){return An.makeScale(t,e,n),this.applyMatrix4(An),this}lookAt(t){return Bl.lookAt(t),Bl.updateMatrix(),this.applyMatrix4(Bl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gs).negate(),this.translate(Gs.x,Gs.y,Gs.z),this}setFromPoints(t){const e=[];for(let n=0,s=t.length;n<s;n++){const r=t[n];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new ue(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new hs);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new T(-1/0,-1/0,-1/0),new T(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const r=e[n];xn.setFromBufferAttribute(r),this.morphTargetsRelative?(Xe.addVectors(this.boundingBox.min,xn.min),this.boundingBox.expandByPoint(Xe),Xe.addVectors(this.boundingBox.max,xn.max),this.boundingBox.expandByPoint(Xe)):(this.boundingBox.expandByPoint(xn.min),this.boundingBox.expandByPoint(xn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new fr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new T,1/0);return}if(t){const n=this.boundingSphere.center;if(xn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Yr.setFromBufferAttribute(a),this.morphTargetsRelative?(Xe.addVectors(xn.min,Yr.min),xn.expandByPoint(Xe),Xe.addVectors(xn.max,Yr.max),xn.expandByPoint(Xe)):(xn.expandByPoint(Yr.min),xn.expandByPoint(Yr.max))}xn.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)Xe.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Xe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,d=a.count;c<d;c++)Xe.fromBufferAttribute(a,c),l&&(Gs.fromBufferAttribute(t,c),Xe.add(Gs)),s=Math.max(s,n.distanceToSquared(Xe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ke(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<n.count;D++)a[D]=new T,l[D]=new T;const c=new T,d=new T,f=new T,h=new q,u=new q,g=new q,_=new T,m=new T;function p(D,L,v){c.fromBufferAttribute(n,D),d.fromBufferAttribute(n,L),f.fromBufferAttribute(n,v),h.fromBufferAttribute(r,D),u.fromBufferAttribute(r,L),g.fromBufferAttribute(r,v),d.sub(c),f.sub(c),u.sub(h),g.sub(h);const S=1/(u.x*g.y-g.x*u.y);isFinite(S)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(f,-u.y).multiplyScalar(S),m.copy(f).multiplyScalar(u.x).addScaledVector(d,-g.x).multiplyScalar(S),a[D].add(_),a[L].add(_),a[v].add(_),l[D].add(m),l[L].add(m),l[v].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,L=M.length;D<L;++D){const v=M[D],S=v.start,B=v.count;for(let z=S,K=S+B;z<K;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const x=new T,b=new T,I=new T,R=new T;function C(D){I.fromBufferAttribute(s,D),R.copy(I);const L=a[D];x.copy(L),x.sub(I.multiplyScalar(I.dot(L))).normalize(),b.crossVectors(R,L);const S=b.dot(l[D])<0?-1:1;o.setXYZW(D,x.x,x.y,x.z,S)}for(let D=0,L=M.length;D<L;++D){const v=M[D],S=v.start,B=v.count;for(let z=S,K=S+B;z<K;z+=3)C(t.getX(z+0)),C(t.getX(z+1)),C(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new ke(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);const s=new T,r=new T,o=new T,a=new T,l=new T,c=new T,d=new T,f=new T;if(t)for(let h=0,u=t.count;h<u;h+=3){const g=t.getX(h+0),_=t.getX(h+1),m=t.getX(h+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),o.fromBufferAttribute(e,m),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),a.add(d),l.add(d),c.add(d),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Xe.fromBufferAttribute(t,e),Xe.normalize(),t.setXYZ(e,Xe.x,Xe.y,Xe.z)}toNonIndexed(){function t(a,l){const c=a.array,d=a.itemSize,f=a.normalized,h=new c.constructor(l.length*d);let u=0,g=0;for(let _=0,m=l.length;_<m;_++){a.isInterleavedBufferAttribute?u=l[_]*a.data.stride+a.offset:u=l[_]*d;for(let p=0;p<d;p++)h[g++]=c[u++]}return new ke(h,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new Ce,n=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,n);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let d=0,f=c.length;d<f;d++){const h=c[d],u=t(h,n);l.push(u)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let f=0,h=c.length;f<h;f++){const u=c[f];d.push(u.toJSON(t.data))}d.length>0&&(s[l]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const d=s[c];this.setAttribute(c,d.clone(e))}const r=t.morphAttributes;for(const c in r){const d=[],f=r[c];for(let h=0,u=f.length;h<u;h++)d.push(f[h].clone(e));this.morphAttributes[c]=d}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,d=o.length;c<d;c++){const f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Cu=new fe,ji=new ao,Bo=new fr,Ru=new T,ko=new T,Go=new T,Vo=new T,kl=new T,Ho=new T,Pu=new T,Wo=new T;class k extends De{constructor(t=new Ce,e=new dn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const d=a[l],f=r[l];d!==0&&(kl.fromBufferAttribute(f,t),o?Ho.addScaledVector(kl,d):Ho.addScaledVector(kl.sub(e),d))}e.add(Ho)}return e}raycast(t,e){const n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Bo.copy(n.boundingSphere),Bo.applyMatrix4(r),ji.copy(t.ray).recast(t.near),!(Bo.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Bo,Ru)===null||ji.origin.distanceToSquared(Ru)>(t.far-t.near)**2))&&(Cu.copy(r).invert(),ji.copy(t.ray).applyMatrix4(Cu),!(n.boundingBox!==null&&ji.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ji)))}_computeIntersections(t,e,n){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,u=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],M=Math.max(m.start,u.start),x=Math.min(a.count,Math.min(m.start+m.count,u.start+u.count));for(let b=M,I=x;b<I;b+=3){const R=a.getX(b),C=a.getX(b+1),D=a.getX(b+2);s=Xo(this,p,t,n,c,d,f,R,C,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(a.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const M=a.getX(m),x=a.getX(m+1),b=a.getX(m+2);s=Xo(this,o,t,n,c,d,f,M,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,_=h.length;g<_;g++){const m=h[g],p=o[m.materialIndex],M=Math.max(m.start,u.start),x=Math.min(l.count,Math.min(m.start+m.count,u.start+u.count));for(let b=M,I=x;b<I;b+=3){const R=b,C=b+1,D=b+2;s=Xo(this,p,t,n,c,d,f,R,C,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,u.start),_=Math.min(l.count,u.start+u.count);for(let m=g,p=_;m<p;m+=3){const M=m,x=m+1,b=m+2;s=Xo(this,o,t,n,c,d,f,M,x,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function y0(i,t,e,n,s,r,o,a){let l;if(t.side===en?l=n.intersectTriangle(o,r,s,!0,a):l=n.intersectTriangle(s,r,o,t.side===pi,a),l===null)return null;Wo.copy(a),Wo.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Wo);return c<e.near||c>e.far?null:{distance:c,point:Wo.clone(),object:i}}function Xo(i,t,e,n,s,r,o,a,l,c){i.getVertexPosition(a,ko),i.getVertexPosition(l,Go),i.getVertexPosition(c,Vo);const d=y0(i,t,e,n,ko,Go,Vo,Pu);if(d){const f=new T;Rn.getBarycoord(Pu,ko,Go,Vo,f),s&&(d.uv=Rn.getInterpolatedAttribute(s,a,l,c,f,new q)),r&&(d.uv1=Rn.getInterpolatedAttribute(r,a,l,c,f,new q)),o&&(d.normal=Rn.getInterpolatedAttribute(o,a,l,c,f,new T),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new T,materialIndex:0};Rn.getNormal(ko,Go,Vo,h.normal),d.face=h,d.barycoord=f}return d}class It extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],d=[],f=[];let h=0,u=0;g("z","y","x",-1,-1,n,e,t,o,r,0),g("z","y","x",1,-1,n,e,-t,o,r,1),g("x","z","y",1,1,t,n,e,s,o,2),g("x","z","y",1,-1,t,n,-e,s,o,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(d,3)),this.setAttribute("uv",new ue(f,2));function g(_,m,p,M,x,b,I,R,C,D,L){const v=b/C,S=I/D,B=b/2,z=I/2,K=R/2,tt=C+1,W=D+1;let nt=0,N=0;const ot=new T;for(let pt=0;pt<W;pt++){const Et=pt*S-z;for(let Ut=0;Ut<tt;Ut++){const Wt=Ut*v-B;ot[_]=Wt*M,ot[m]=Et*x,ot[p]=K,c.push(ot.x,ot.y,ot.z),ot[_]=0,ot[m]=0,ot[p]=R>0?1:-1,d.push(ot.x,ot.y,ot.z),f.push(Ut/C),f.push(1-pt/D),nt+=1}}for(let pt=0;pt<D;pt++)for(let Et=0;Et<C;Et++){const Ut=h+Et+tt*pt,Wt=h+Et+tt*(pt+1),j=h+(Et+1)+tt*(pt+1),it=h+(Et+1)+tt*pt;l.push(Ut,Wt,it),l.push(Wt,j,it),N+=6}a.addGroup(u,N,L),u+=N,h+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new It(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ur(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function hn(i){const t={};for(let e=0;e<i.length;e++){const n=ur(i[e]);for(const s in n)t[s]=n[s]}return t}function M0(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Kd(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:de.workingColorSpace}const S0={clone:ur,merge:hn};var w0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,E0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class he extends us{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=w0,this.fragmentShader=E0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ur(t.uniforms),this.uniformsGroups=M0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Zd extends De{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new fe,this.projectionMatrix=new fe,this.projectionMatrixInverse=new fe,this.coordinateSystem=ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Pi=new T,Lu=new q,Du=new q;class yn extends Zd{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Yc*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Yc*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Pi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z),Pi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Pi.x,Pi.y).multiplyScalar(-t/Pi.z)}getViewSize(t,e){return this.getViewBounds(t,Lu,Du),e.subVectors(Du,Lu)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(fa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Vs=-90,Hs=1;class b0 extends De{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new yn(Vs,Hs,t,e);s.layers=this.layers,this.add(s);const r=new yn(Vs,Hs,t,e);r.layers=this.layers,this.add(r);const o=new yn(Vs,Hs,t,e);o.layers=this.layers,this.add(o);const a=new yn(Vs,Hs,t,e);a.layers=this.layers,this.add(a);const l=new yn(Vs,Hs,t,e);l.layers=this.layers,this.add(l);const c=new yn(Vs,Hs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===ya)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,d]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(f,h,u),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}}class jd extends nn{constructor(t,e,n,s,r,o,a,l,c,d){t=t!==void 0?t:[],e=e!==void 0?e:ar,super(t,e,n,s,r,o,a,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class T0 extends Oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new jd(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:On}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new It(5,5,5),r=new he({name:"CubemapFromEquirect",uniforms:ur(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:en,blending:Ui});r.uniforms.tEquirect.value=e;const o=new k(s,r),a=e.minFilter;return e.minFilter===rs&&(e.minFilter=On),new b0(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}}const Gl=new T,A0=new T,C0=new te;class Li{constructor(t=new T(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=Gl.subVectors(n,e).cross(A0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(Gl),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||C0.getNormalMatrix(t),s=this.coplanarPoint(Gl).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ji=new fr,Yo=new T;class ah{constructor(t=new Li,e=new Li,n=new Li,s=new Li,r=new Li,o=new Li){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=ui){const n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],d=s[5],f=s[6],h=s[7],u=s[8],g=s[9],_=s[10],m=s[11],p=s[12],M=s[13],x=s[14],b=s[15];if(n[0].setComponents(l-r,h-c,m-u,b-p).normalize(),n[1].setComponents(l+r,h+c,m+u,b+p).normalize(),n[2].setComponents(l+o,h+d,m+g,b+M).normalize(),n[3].setComponents(l-o,h-d,m-g,b-M).normalize(),n[4].setComponents(l-a,h-f,m-_,b-x).normalize(),e===ui)n[5].setComponents(l+a,h+f,m+_,b+x).normalize();else if(e===ya)n[5].setComponents(a,f,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(t){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Yo.x=s.normal.x>0?t.max.x:t.min.x,Yo.y=s.normal.y>0?t.max.y:t.min.y,Yo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Yo)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Jd(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function R0(i){const t=new WeakMap;function e(a,l){const c=a.array,d=a.usage,f=c.byteLength,h=i.createBuffer();i.bindBuffer(l,h),i.bufferData(l,c,d),a.onUploadCallback();let u;if(c instanceof Float32Array)u=i.FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?u=i.HALF_FLOAT:u=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)u=i.SHORT;else if(c instanceof Uint32Array)u=i.UNSIGNED_INT;else if(c instanceof Int32Array)u=i.INT;else if(c instanceof Int8Array)u=i.BYTE;else if(c instanceof Uint8Array)u=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)u=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:u,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){const d=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,d);else{f.sort((u,g)=>u.start-g.start);let h=0;for(let u=1;u<f.length;u++){const g=f[h],_=f[u];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++h,f[h]=_)}f.length=h+1;for(let u=0,g=f.length;u<g;u++){const _=f[u];i.bufferSubData(c,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}class un extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(n),l=Math.floor(s),c=a+1,d=l+1,f=t/a,h=e/l,u=[],g=[],_=[],m=[];for(let p=0;p<d;p++){const M=p*h-o;for(let x=0;x<c;x++){const b=x*f-r;g.push(b,-M,0),_.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<a;M++){const x=M+c*p,b=M+c*(p+1),I=M+1+c*(p+1),R=M+1+c*p;u.push(x,b,R),u.push(b,I,R)}this.setIndex(u),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new un(t.width,t.height,t.widthSegments,t.heightSegments)}}var P0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,L0=`#ifdef USE_ALPHAHASH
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
#endif`,D0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,I0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,N0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,F0=`#ifdef USE_AOMAP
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
#endif`,O0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,z0=`#ifdef USE_BATCHING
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
#endif`,B0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,G0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,V0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H0=`#ifdef USE_IRIDESCENCE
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
#endif`,W0=`#ifdef USE_BUMPMAP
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
#endif`,X0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Y0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,q0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,K0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Z0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,j0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,J0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,$0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q0=`#define PI 3.141592653589793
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
} // validated`,tm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,em=`vec3 transformedNormal = objectNormal;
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
#endif`,nm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,im=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,sm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,rm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,om="gl_FragColor = linearToOutputTexel( gl_FragColor );",am=`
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
}`,lm=`#ifdef USE_ENVMAP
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
#endif`,cm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hm=`#ifdef USE_ENVMAP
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
#endif`,um=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,dm=`#ifdef USE_ENVMAP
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
#endif`,fm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,pm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vm=`#ifdef USE_GRADIENTMAP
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
}`,_m=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ym=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mm=`uniform bool receiveShadow;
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
#endif`,Sm=`#ifdef USE_ENVMAP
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
#endif`,wm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,bm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Am=`PhysicalMaterial material;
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
#endif`,Cm=`struct PhysicalMaterial {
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
}`,Rm=`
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
#endif`,Pm=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Im=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Um=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Om=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Bm=`#if defined( USE_POINTS_UV )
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
#endif`,km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Gm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Vm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xm=`#ifdef USE_MORPHTARGETS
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
#endif`,Ym=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,qm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Km=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,$m=`#ifdef USE_NORMALMAP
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
#endif`,Qm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,eg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ng=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ig=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,sg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,rg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,og=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ag=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ug=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pg=`float getShadowMask() {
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
}`,mg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gg=`#ifdef USE_SKINNING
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
#endif`,vg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_g=`#ifdef USE_SKINNING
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
#endif`,xg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,yg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Mg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Sg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,wg=`#ifdef USE_TRANSMISSION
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
#endif`,Eg=`#ifdef USE_TRANSMISSION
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
#endif`,bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Tg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ag=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Rg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pg=`uniform sampler2D t2D;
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
}`,Lg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dg=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Ig=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ug=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ng=`#include <common>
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
}`,Fg=`#if DEPTH_PACKING == 3200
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
}`,Og=`#define DISTANCE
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
}`,zg=`#define DISTANCE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gg=`uniform float scale;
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
}`,Vg=`uniform vec3 diffuse;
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
}`,Hg=`#include <common>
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
}`,Wg=`uniform vec3 diffuse;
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
}`,Xg=`#define LAMBERT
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
}`,Yg=`#define LAMBERT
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
}`,qg=`#define MATCAP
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
}`,Kg=`#define MATCAP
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
}`,Zg=`#define NORMAL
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
}`,jg=`#define NORMAL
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
}`,Jg=`#define PHONG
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
}`,$g=`#define PHONG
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
}`,Qg=`#define STANDARD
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
}`,tv=`#define STANDARD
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
}`,ev=`#define TOON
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
}`,nv=`#define TOON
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
}`,iv=`uniform float size;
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
}`,sv=`uniform vec3 diffuse;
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
}`,rv=`#include <common>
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
}`,ov=`uniform vec3 color;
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
}`,av=`uniform float rotation;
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
}`,lv=`uniform vec3 diffuse;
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
}`,Qt={alphahash_fragment:P0,alphahash_pars_fragment:L0,alphamap_fragment:D0,alphamap_pars_fragment:I0,alphatest_fragment:U0,alphatest_pars_fragment:N0,aomap_fragment:F0,aomap_pars_fragment:O0,batching_pars_vertex:z0,batching_vertex:B0,begin_vertex:k0,beginnormal_vertex:G0,bsdfs:V0,iridescence_fragment:H0,bumpmap_pars_fragment:W0,clipping_planes_fragment:X0,clipping_planes_pars_fragment:Y0,clipping_planes_pars_vertex:q0,clipping_planes_vertex:K0,color_fragment:Z0,color_pars_fragment:j0,color_pars_vertex:J0,color_vertex:$0,common:Q0,cube_uv_reflection_fragment:tm,defaultnormal_vertex:em,displacementmap_pars_vertex:nm,displacementmap_vertex:im,emissivemap_fragment:sm,emissivemap_pars_fragment:rm,colorspace_fragment:om,colorspace_pars_fragment:am,envmap_fragment:lm,envmap_common_pars_fragment:cm,envmap_pars_fragment:hm,envmap_pars_vertex:um,envmap_physical_pars_fragment:Sm,envmap_vertex:dm,fog_vertex:fm,fog_pars_vertex:pm,fog_fragment:mm,fog_pars_fragment:gm,gradientmap_pars_fragment:vm,lightmap_pars_fragment:_m,lights_lambert_fragment:xm,lights_lambert_pars_fragment:ym,lights_pars_begin:Mm,lights_toon_fragment:wm,lights_toon_pars_fragment:Em,lights_phong_fragment:bm,lights_phong_pars_fragment:Tm,lights_physical_fragment:Am,lights_physical_pars_fragment:Cm,lights_fragment_begin:Rm,lights_fragment_maps:Pm,lights_fragment_end:Lm,logdepthbuf_fragment:Dm,logdepthbuf_pars_fragment:Im,logdepthbuf_pars_vertex:Um,logdepthbuf_vertex:Nm,map_fragment:Fm,map_pars_fragment:Om,map_particle_fragment:zm,map_particle_pars_fragment:Bm,metalnessmap_fragment:km,metalnessmap_pars_fragment:Gm,morphinstance_vertex:Vm,morphcolor_vertex:Hm,morphnormal_vertex:Wm,morphtarget_pars_vertex:Xm,morphtarget_vertex:Ym,normal_fragment_begin:qm,normal_fragment_maps:Km,normal_pars_fragment:Zm,normal_pars_vertex:jm,normal_vertex:Jm,normalmap_pars_fragment:$m,clearcoat_normal_fragment_begin:Qm,clearcoat_normal_fragment_maps:tg,clearcoat_pars_fragment:eg,iridescence_pars_fragment:ng,opaque_fragment:ig,packing:sg,premultiplied_alpha_fragment:rg,project_vertex:og,dithering_fragment:ag,dithering_pars_fragment:lg,roughnessmap_fragment:cg,roughnessmap_pars_fragment:hg,shadowmap_pars_fragment:ug,shadowmap_pars_vertex:dg,shadowmap_vertex:fg,shadowmask_pars_fragment:pg,skinbase_vertex:mg,skinning_pars_vertex:gg,skinning_vertex:vg,skinnormal_vertex:_g,specularmap_fragment:xg,specularmap_pars_fragment:yg,tonemapping_fragment:Mg,tonemapping_pars_fragment:Sg,transmission_fragment:wg,transmission_pars_fragment:Eg,uv_pars_fragment:bg,uv_pars_vertex:Tg,uv_vertex:Ag,worldpos_vertex:Cg,background_vert:Rg,background_frag:Pg,backgroundCube_vert:Lg,backgroundCube_frag:Dg,cube_vert:Ig,cube_frag:Ug,depth_vert:Ng,depth_frag:Fg,distanceRGBA_vert:Og,distanceRGBA_frag:zg,equirect_vert:Bg,equirect_frag:kg,linedashed_vert:Gg,linedashed_frag:Vg,meshbasic_vert:Hg,meshbasic_frag:Wg,meshlambert_vert:Xg,meshlambert_frag:Yg,meshmatcap_vert:qg,meshmatcap_frag:Kg,meshnormal_vert:Zg,meshnormal_frag:jg,meshphong_vert:Jg,meshphong_frag:$g,meshphysical_vert:Qg,meshphysical_frag:tv,meshtoon_vert:ev,meshtoon_frag:nv,points_vert:iv,points_frag:sv,shadow_vert:rv,shadow_frag:ov,sprite_vert:av,sprite_frag:lv},vt={common:{diffuse:{value:new Ht(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new te}},envmap:{envMap:{value:null},envMapRotation:{value:new te},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new te}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new te}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new te},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new te},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new te},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new te}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new te}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new te}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ht(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ht(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0},uvTransform:{value:new te}},sprite:{diffuse:{value:new Ht(16777215)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new te},alphaMap:{value:null},alphaMapTransform:{value:new te},alphaTest:{value:0}}},qn={basic:{uniforms:hn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.fog]),vertexShader:Qt.meshbasic_vert,fragmentShader:Qt.meshbasic_frag},lambert:{uniforms:hn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Qt.meshlambert_vert,fragmentShader:Qt.meshlambert_frag},phong:{uniforms:hn([vt.common,vt.specularmap,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},specular:{value:new Ht(1118481)},shininess:{value:30}}]),vertexShader:Qt.meshphong_vert,fragmentShader:Qt.meshphong_frag},standard:{uniforms:hn([vt.common,vt.envmap,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.roughnessmap,vt.metalnessmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag},toon:{uniforms:hn([vt.common,vt.aomap,vt.lightmap,vt.emissivemap,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.gradientmap,vt.fog,vt.lights,{emissive:{value:new Ht(0)}}]),vertexShader:Qt.meshtoon_vert,fragmentShader:Qt.meshtoon_frag},matcap:{uniforms:hn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,vt.fog,{matcap:{value:null}}]),vertexShader:Qt.meshmatcap_vert,fragmentShader:Qt.meshmatcap_frag},points:{uniforms:hn([vt.points,vt.fog]),vertexShader:Qt.points_vert,fragmentShader:Qt.points_frag},dashed:{uniforms:hn([vt.common,vt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Qt.linedashed_vert,fragmentShader:Qt.linedashed_frag},depth:{uniforms:hn([vt.common,vt.displacementmap]),vertexShader:Qt.depth_vert,fragmentShader:Qt.depth_frag},normal:{uniforms:hn([vt.common,vt.bumpmap,vt.normalmap,vt.displacementmap,{opacity:{value:1}}]),vertexShader:Qt.meshnormal_vert,fragmentShader:Qt.meshnormal_frag},sprite:{uniforms:hn([vt.sprite,vt.fog]),vertexShader:Qt.sprite_vert,fragmentShader:Qt.sprite_frag},background:{uniforms:{uvTransform:{value:new te},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Qt.background_vert,fragmentShader:Qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new te}},vertexShader:Qt.backgroundCube_vert,fragmentShader:Qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Qt.cube_vert,fragmentShader:Qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Qt.equirect_vert,fragmentShader:Qt.equirect_frag},distanceRGBA:{uniforms:hn([vt.common,vt.displacementmap,{referencePosition:{value:new T},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Qt.distanceRGBA_vert,fragmentShader:Qt.distanceRGBA_frag},shadow:{uniforms:hn([vt.lights,vt.fog,{color:{value:new Ht(0)},opacity:{value:1}}]),vertexShader:Qt.shadow_vert,fragmentShader:Qt.shadow_frag}};qn.physical={uniforms:hn([qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new te},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new te},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new te},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new te},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new te},sheen:{value:0},sheenColor:{value:new Ht(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new te},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new te},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new te},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new te},attenuationDistance:{value:0},attenuationColor:{value:new Ht(0)},specularColor:{value:new Ht(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new te},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new te},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new te}}]),vertexShader:Qt.meshphysical_vert,fragmentShader:Qt.meshphysical_frag};const qo={r:0,b:0,g:0},$i=new Zn,cv=new fe;function hv(i,t,e,n,s,r,o){const a=new Ht(0);let l=r===!0?0:1,c,d,f=null,h=0,u=null;function g(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?e:t).get(x)),x}function _(M){let x=!1;const b=g(M);b===null?p(a,l):b&&b.isColor&&(p(b,1),x=!0);const I=i.xr.getEnvironmentBlendMode();I==="additive"?n.buffers.color.setClear(0,0,0,1,o):I==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,x){const b=g(x);b&&(b.isCubeTexture||b.mapping===Ta)?(d===void 0&&(d=new k(new It(1,1,1),new he({name:"BackgroundCubeMaterial",uniforms:ur(qn.backgroundCube.uniforms),vertexShader:qn.backgroundCube.vertexShader,fragmentShader:qn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(I,R,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),$i.copy(x.backgroundRotation),$i.x*=-1,$i.y*=-1,$i.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&($i.y*=-1,$i.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(cv.makeRotationFromEuler($i)),d.material.toneMapped=de.getTransfer(b.colorSpace)!==Ee,(f!==b||h!==b.version||u!==i.toneMapping)&&(d.material.needsUpdate=!0,f=b,h=b.version,u=i.toneMapping),d.layers.enableAll(),M.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new k(new un(2,2),new he({name:"BackgroundMaterial",uniforms:ur(qn.background.uniforms),vertexShader:qn.background.vertexShader,fragmentShader:qn.background.fragmentShader,side:pi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=de.getTransfer(b.colorSpace)!==Ee,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(f!==b||h!==b.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,f=b,h=b.version,u=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(qo,Kd(i)),n.buffers.color.setClear(qo.r,qo.g,qo.b,x,o)}return{getClearColor:function(){return a},setClearColor:function(M,x=1){a.set(M),l=x,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(a,l)},render:_,addToRenderList:m}}function uv(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null);let r=s,o=!1;function a(v,S,B,z,K){let tt=!1;const W=f(z,B,S);r!==W&&(r=W,c(r.object)),tt=u(v,z,B,K),tt&&g(v,z,B,K),K!==null&&t.update(K,i.ELEMENT_ARRAY_BUFFER),(tt||o)&&(o=!1,b(v,S,B,z),K!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(K).buffer))}function l(){return i.createVertexArray()}function c(v){return i.bindVertexArray(v)}function d(v){return i.deleteVertexArray(v)}function f(v,S,B){const z=B.wireframe===!0;let K=n[v.id];K===void 0&&(K={},n[v.id]=K);let tt=K[S.id];tt===void 0&&(tt={},K[S.id]=tt);let W=tt[z];return W===void 0&&(W=h(l()),tt[z]=W),W}function h(v){const S=[],B=[],z=[];for(let K=0;K<e;K++)S[K]=0,B[K]=0,z[K]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:S,enabledAttributes:B,attributeDivisors:z,object:v,attributes:{},index:null}}function u(v,S,B,z){const K=r.attributes,tt=S.attributes;let W=0;const nt=B.getAttributes();for(const N in nt)if(nt[N].location>=0){const pt=K[N];let Et=tt[N];if(Et===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(Et=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(Et=v.instanceColor)),pt===void 0||pt.attribute!==Et||Et&&pt.data!==Et.data)return!0;W++}return r.attributesNum!==W||r.index!==z}function g(v,S,B,z){const K={},tt=S.attributes;let W=0;const nt=B.getAttributes();for(const N in nt)if(nt[N].location>=0){let pt=tt[N];pt===void 0&&(N==="instanceMatrix"&&v.instanceMatrix&&(pt=v.instanceMatrix),N==="instanceColor"&&v.instanceColor&&(pt=v.instanceColor));const Et={};Et.attribute=pt,pt&&pt.data&&(Et.data=pt.data),K[N]=Et,W++}r.attributes=K,r.attributesNum=W,r.index=z}function _(){const v=r.newAttributes;for(let S=0,B=v.length;S<B;S++)v[S]=0}function m(v){p(v,0)}function p(v,S){const B=r.newAttributes,z=r.enabledAttributes,K=r.attributeDivisors;B[v]=1,z[v]===0&&(i.enableVertexAttribArray(v),z[v]=1),K[v]!==S&&(i.vertexAttribDivisor(v,S),K[v]=S)}function M(){const v=r.newAttributes,S=r.enabledAttributes;for(let B=0,z=S.length;B<z;B++)S[B]!==v[B]&&(i.disableVertexAttribArray(B),S[B]=0)}function x(v,S,B,z,K,tt,W){W===!0?i.vertexAttribIPointer(v,S,B,K,tt):i.vertexAttribPointer(v,S,B,z,K,tt)}function b(v,S,B,z){_();const K=z.attributes,tt=B.getAttributes(),W=S.defaultAttributeValues;for(const nt in tt){const N=tt[nt];if(N.location>=0){let ot=K[nt];if(ot===void 0&&(nt==="instanceMatrix"&&v.instanceMatrix&&(ot=v.instanceMatrix),nt==="instanceColor"&&v.instanceColor&&(ot=v.instanceColor)),ot!==void 0){const pt=ot.normalized,Et=ot.itemSize,Ut=t.get(ot);if(Ut===void 0)continue;const Wt=Ut.buffer,j=Ut.type,it=Ut.bytesPerElement,mt=j===i.INT||j===i.UNSIGNED_INT||ot.gpuType===$c;if(ot.isInterleavedBufferAttribute){const ut=ot.data,lt=ut.stride,ft=ot.offset;if(ut.isInstancedInterleavedBuffer){for(let gt=0;gt<N.locationSize;gt++)p(N.location+gt,ut.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let gt=0;gt<N.locationSize;gt++)m(N.location+gt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let gt=0;gt<N.locationSize;gt++)x(N.location+gt,Et/N.locationSize,j,pt,lt*it,(ft+Et/N.locationSize*gt)*it,mt)}else{if(ot.isInstancedBufferAttribute){for(let ut=0;ut<N.locationSize;ut++)p(N.location+ut,ot.meshPerAttribute);v.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let ut=0;ut<N.locationSize;ut++)m(N.location+ut);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let ut=0;ut<N.locationSize;ut++)x(N.location+ut,Et/N.locationSize,j,pt,Et*it,Et/N.locationSize*ut*it,mt)}}else if(W!==void 0){const pt=W[nt];if(pt!==void 0)switch(pt.length){case 2:i.vertexAttrib2fv(N.location,pt);break;case 3:i.vertexAttrib3fv(N.location,pt);break;case 4:i.vertexAttrib4fv(N.location,pt);break;default:i.vertexAttrib1fv(N.location,pt)}}}}M()}function I(){D();for(const v in n){const S=n[v];for(const B in S){const z=S[B];for(const K in z)d(z[K].object),delete z[K];delete S[B]}delete n[v]}}function R(v){if(n[v.id]===void 0)return;const S=n[v.id];for(const B in S){const z=S[B];for(const K in z)d(z[K].object),delete z[K];delete S[B]}delete n[v.id]}function C(v){for(const S in n){const B=n[S];if(B[v.id]===void 0)continue;const z=B[v.id];for(const K in z)d(z[K].object),delete z[K];delete B[v.id]}}function D(){L(),o=!0,r!==s&&(r=s,c(r.object))}function L(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:L,dispose:I,releaseStatesOfGeometry:R,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function dv(i,t,e){let n;function s(c){n=c}function r(c,d){i.drawArrays(n,c,d),e.update(d,n,1)}function o(c,d,f){f!==0&&(i.drawArraysInstanced(n,c,d,f),e.update(d,n,f))}function a(c,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,d,0,f);let u=0;for(let g=0;g<f;g++)u+=d[g];e.update(u,n,1)}function l(c,d,f,h){if(f===0)return;const u=t.get("WEBGL_multi_draw");if(u===null)for(let g=0;g<c.length;g++)o(c[g],d[g],h[g]);else{u.multiDrawArraysInstancedWEBGL(n,c,0,d,0,h,0,f);let g=0;for(let _=0;_<f;_++)g+=d[_];for(let _=0;_<h.length;_++)e.update(g,n,h[_])}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function fv(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const C=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(C){return!(C!==mn&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){const D=C===as&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(C!==mi&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Sn&&!D)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const d=l(c);d!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control");if(h===!0){const C=t.get("EXT_clip_control");C.clipControlEXT(C.LOWER_LEFT_EXT,C.ZERO_TO_ONE_EXT)}const u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),x=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),I=g>0,R=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:u,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:b,vertexTextures:I,maxSamples:R}}function pv(i){const t=this;let e=null,n=0,s=!1,r=!1;const o=new Li,a=new te,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){const u=f.length!==0||h||n!==0||s;return s=h,n=f.length,u},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=d(f,h,0)},this.setState=function(f,h,u){const g=f.clippingPlanes,_=f.clipIntersection,m=f.clipShadows,p=i.get(f);if(!s||g===null||g.length===0||r&&!m)r?d(null):c();else{const M=r?0:n,x=M*4;let b=p.clippingState||null;l.value=b,b=d(g,h,x,u);for(let I=0;I!==x;++I)b[I]=e[I];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,h,u,g){const _=f!==null?f.length:0;let m=null;if(_!==0){if(m=l.value,g!==!0||m===null){const p=u+_*4,M=h.matrixWorldInverse;a.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,b=u;x!==_;++x,b+=4)o.copy(f[x]).applyMatrix4(M,a),o.normal.toArray(m,b),m[b+3]=o.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function mv(i){let t=new WeakMap;function e(o,a){return a===mc?o.mapping=ar:a===gc&&(o.mapping=lr),o}function n(o){if(o&&o.isTexture){const a=o.mapping;if(a===mc||a===gc)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new T0(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}class lh extends Zd{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=n-t,o=n+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=d*this.view.offsetY,l=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Qs=4,Iu=[.125,.215,.35,.446,.526,.582],ss=20,Vl=new lh,Uu=new Ht;let Hl=null,Wl=0,Xl=0,Yl=!1;const ns=(1+Math.sqrt(5))/2,Ws=1/ns,Nu=[new T(-ns,Ws,0),new T(ns,Ws,0),new T(-Ws,0,ns),new T(Ws,0,ns),new T(0,ns,-Ws),new T(0,ns,Ws),new T(-1,1,-1),new T(1,1,-1),new T(-1,1,1),new T(1,1,1)];class Fu{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Hl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Bu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=zu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Hl,Wl,Xl),this._renderer.xr.enabled=Yl,t.scissorTest=!1,Ko(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ar||t.mapping===lr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Hl=this._renderer.getRenderTarget(),Wl=this._renderer.getActiveCubeFace(),Xl=this._renderer.getActiveMipmapLevel(),Yl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:On,minFilter:On,generateMipmaps:!1,type:as,format:mn,colorSpace:zi,depthBuffer:!1},s=Ou(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ou(t,e,n);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=gv(r)),this._blurMaterial=vv(r,t,e)}return s}_compileMaterial(t){const e=new k(this._lodPlanes[0],t);this._renderer.compile(e,Vl)}_sceneToCubeUV(t,e,n,s){const a=new yn(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(Uu),d.toneMapping=Ni,d.autoClear=!1;const u=new dn({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),g=new k(new It,u);let _=!1;const m=t.background;m?m.isColor&&(u.color.copy(m),t.background=null,_=!0):(u.color.copy(Uu),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):M===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));const x=this._cubeSize;Ko(s,M*x,p>2?x:0,x,x),d.setRenderTarget(s),_&&d.render(g,a),d.render(t,a)}g.geometry.dispose(),g.material.dispose(),d.toneMapping=h,d.autoClear=f,t.background=m}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===ar||t.mapping===lr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Bu()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=zu());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new k(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;Ko(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Vl)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Nu[(s-r-1)%Nu.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,f=new k(this._lodPlanes[s],c),h=c.uniforms,u=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*u):2*Math.PI/(2*ss-1),_=r/g,m=isFinite(r)?1+Math.floor(d*_):ss;m>ss&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ss}`);const p=[];let M=0;for(let C=0;C<ss;++C){const D=C/_,L=Math.exp(-D*D/2);p.push(L),C===0?M+=L:C<m&&(M+=2*L)}for(let C=0;C<p.length;C++)p[C]=p[C]/M;h.envMap.value=t.texture,h.samples.value=m,h.weights.value=p,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);const{_lodMax:x}=this;h.dTheta.value=g,h.mipInt.value=x-n;const b=this._sizeLods[s],I=3*b*(s>x-Qs?s-x+Qs:0),R=4*(this._cubeSize-b);Ko(e,I,R,3*b,2*b),l.setRenderTarget(e),l.render(f,Vl)}}function gv(i){const t=[],e=[],n=[];let s=i;const r=i-Qs+1+Iu.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>i-Qs?l=Iu[o-i+Qs-1]:o===0&&(l=0),n.push(l);const c=1/(a-2),d=-c,f=1+c,h=[d,d,f,d,f,f,d,d,f,f,d,f],u=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*u),x=new Float32Array(m*g*u),b=new Float32Array(p*g*u);for(let R=0;R<u;R++){const C=R%3*2/3-1,D=R>2?0:-1,L=[C,D,0,C+2/3,D,0,C+2/3,D+1,0,C,D,0,C+2/3,D+1,0,C,D+1,0];M.set(L,_*g*R),x.set(h,m*g*R);const v=[R,R,R,R,R,R];b.set(v,p*g*R)}const I=new Ce;I.setAttribute("position",new ke(M,_)),I.setAttribute("uv",new ke(x,m)),I.setAttribute("faceIndex",new ke(b,p)),t.push(I),s>Qs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Ou(i,t,e){const n=new Oi(i,t,e);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ko(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function vv(i,t,e){const n=new Float32Array(ss),s=new T(0,1,0);return new he({name:"SphericalGaussianBlur",defines:{n:ss,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ch(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function zu(){return new he({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ch(),fragmentShader:`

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
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function Bu(){return new he({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ch(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Ui,depthTest:!1,depthWrite:!1})}function ch(){return`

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
	`}function _v(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){const l=a.mapping,c=l===mc||l===gc,d=l===ar||l===lr;if(c||d){let f=t.get(a);const h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new Fu(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{const u=a.image;return c&&u&&u.height>0||d&&u&&s(u)?(e===null&&(e=new Fu(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let l=0;const c=6;for(let d=0;d<c;d++)a[d]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function xv(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&pa("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yv(i,t,e,n){const s={},r=new WeakMap;function o(f){const h=f.target;h.index!==null&&t.remove(h.index);for(const g in h.attributes)t.remove(h.attributes[g]);for(const g in h.morphAttributes){const _=h.morphAttributes[g];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}h.removeEventListener("dispose",o),delete s[h.id];const u=r.get(h);u&&(t.remove(u),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function l(f){const h=f.attributes;for(const g in h)t.update(h[g],i.ARRAY_BUFFER);const u=f.morphAttributes;for(const g in u){const _=u[g];for(let m=0,p=_.length;m<p;m++)t.update(_[m],i.ARRAY_BUFFER)}}function c(f){const h=[],u=f.index,g=f.attributes.position;let _=0;if(u!==null){const M=u.array;_=u.version;for(let x=0,b=M.length;x<b;x+=3){const I=M[x+0],R=M[x+1],C=M[x+2];h.push(I,R,R,C,C,I)}}else if(g!==void 0){const M=g.array;_=g.version;for(let x=0,b=M.length/3-1;x<b;x+=3){const I=x+0,R=x+1,C=x+2;h.push(I,R,R,C,C,I)}}else return;const m=new(Vd(h)?qd:Yd)(h,1);m.version=_;const p=r.get(f);p&&t.remove(p),r.set(f,m)}function d(f){const h=r.get(f);if(h){const u=f.index;u!==null&&h.version<u.version&&c(f)}else c(f);return r.get(f)}return{get:a,update:l,getWireframeAttribute:d}}function Mv(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function l(h,u){i.drawElements(n,u,r,h*o),e.update(u,n,1)}function c(h,u,g){g!==0&&(i.drawElementsInstanced(n,u,r,h*o,g),e.update(u,n,g))}function d(h,u,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,h,0,g);let m=0;for(let p=0;p<g;p++)m+=u[p];e.update(m,n,1)}function f(h,u,g,_){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<h.length;p++)c(h[p]/o,u[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,u,0,r,h,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=u[M];for(let M=0;M<_.length;M++)e.update(p,n,_[M])}}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function Sv(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function wv(i,t,e){const n=new WeakMap,s=new Me;function r(o,a,l){const c=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0;let h=n.get(a);if(h===void 0||h.count!==f){let v=function(){D.dispose(),n.delete(a),a.removeEventListener("dispose",v)};var u=v;h!==void 0&&h.texture.dispose();const g=a.morphAttributes.position!==void 0,_=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],M=a.morphAttributes.normal||[],x=a.morphAttributes.color||[];let b=0;g===!0&&(b=1),_===!0&&(b=2),m===!0&&(b=3);let I=a.attributes.position.count*b,R=1;I>t.maxTextureSize&&(R=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);const C=new Float32Array(I*R*4*f),D=new Wd(C,I,R,f);D.type=Sn,D.needsUpdate=!0;const L=b*4;for(let S=0;S<f;S++){const B=p[S],z=M[S],K=x[S],tt=I*R*4*S;for(let W=0;W<B.count;W++){const nt=W*L;g===!0&&(s.fromBufferAttribute(B,W),C[tt+nt+0]=s.x,C[tt+nt+1]=s.y,C[tt+nt+2]=s.z,C[tt+nt+3]=0),_===!0&&(s.fromBufferAttribute(z,W),C[tt+nt+4]=s.x,C[tt+nt+5]=s.y,C[tt+nt+6]=s.z,C[tt+nt+7]=0),m===!0&&(s.fromBufferAttribute(K,W),C[tt+nt+8]=s.x,C[tt+nt+9]=s.y,C[tt+nt+10]=s.z,C[tt+nt+11]=K.itemSize===4?s.w:1)}}h={count:f,texture:D,size:new q(I,R)},n.set(a,h),a.addEventListener("dispose",v)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const _=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Ev(i,t,e,n){let s=new WeakMap;function r(l){const c=n.render.frame,d=l.geometry,f=t.get(l,d);if(s.get(f)!==c&&(t.update(f),s.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;s.get(h)!==c&&(h.update(),s.set(h,c))}return f}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class $d extends nn{constructor(t,e,n,s,r,o,a,l,c,d=ir){if(d!==ir&&d!==hr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===ir&&(n=os),n===void 0&&d===hr&&(n=cr),super(null,s,r,o,a,l,d,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Qd=new nn,ku=new $d(1,1),tf=new Wd,ef=new h0,nf=new jd,Gu=[],Vu=[],Hu=new Float32Array(16),Wu=new Float32Array(9),Xu=new Float32Array(4);function pr(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let r=Gu[s];if(r===void 0&&(r=new Float32Array(s),Gu[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function Ge(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Ca(i,t){let e=Vu[t];e===void 0&&(e=new Int32Array(t),Vu[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function bv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Tv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function Av(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ge(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function Cv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function Rv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Xu.set(n),i.uniformMatrix2fv(this.addr,!1,Xu),Ve(e,n)}}function Pv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Wu.set(n),i.uniformMatrix3fv(this.addr,!1,Wu),Ve(e,n)}}function Lv(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(Ge(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(Ge(e,n))return;Hu.set(n),i.uniformMatrix4fv(this.addr,!1,Hu),Ve(e,n)}}function Dv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Iv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function Uv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function Nv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function Fv(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ov(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ge(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function zv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ge(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function Bv(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ge(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function kv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(ku.compareFunction=Gd,r=ku):r=Qd,e.setTexture2D(t||r,s)}function Gv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||ef,s)}function Vv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||nf,s)}function Hv(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||tf,s)}function Wv(i){switch(i){case 5126:return bv;case 35664:return Tv;case 35665:return Av;case 35666:return Cv;case 35674:return Rv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Iv;case 35668:case 35672:return Uv;case 35669:case 35673:return Nv;case 5125:return Fv;case 36294:return Ov;case 36295:return zv;case 36296:return Bv;case 35678:case 36198:case 36298:case 36306:case 35682:return kv;case 35679:case 36299:case 36307:return Gv;case 35680:case 36300:case 36308:case 36293:return Vv;case 36289:case 36303:case 36311:case 36292:return Hv}}function Xv(i,t){i.uniform1fv(this.addr,t)}function Yv(i,t){const e=pr(t,this.size,2);i.uniform2fv(this.addr,e)}function qv(i,t){const e=pr(t,this.size,3);i.uniform3fv(this.addr,e)}function Kv(i,t){const e=pr(t,this.size,4);i.uniform4fv(this.addr,e)}function Zv(i,t){const e=pr(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function jv(i,t){const e=pr(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Jv(i,t){const e=pr(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function $v(i,t){i.uniform1iv(this.addr,t)}function Qv(i,t){i.uniform2iv(this.addr,t)}function t_(i,t){i.uniform3iv(this.addr,t)}function e_(i,t){i.uniform4iv(this.addr,t)}function n_(i,t){i.uniform1uiv(this.addr,t)}function i_(i,t){i.uniform2uiv(this.addr,t)}function s_(i,t){i.uniform3uiv(this.addr,t)}function r_(i,t){i.uniform4uiv(this.addr,t)}function o_(i,t,e){const n=this.cache,s=t.length,r=Ca(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Qd,r[o])}function a_(i,t,e){const n=this.cache,s=t.length,r=Ca(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||ef,r[o])}function l_(i,t,e){const n=this.cache,s=t.length,r=Ca(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||nf,r[o])}function c_(i,t,e){const n=this.cache,s=t.length,r=Ca(e,s);Ge(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||tf,r[o])}function h_(i){switch(i){case 5126:return Xv;case 35664:return Yv;case 35665:return qv;case 35666:return Kv;case 35674:return Zv;case 35675:return jv;case 35676:return Jv;case 5124:case 35670:return $v;case 35667:case 35671:return Qv;case 35668:case 35672:return t_;case 35669:case 35673:return e_;case 5125:return n_;case 36294:return i_;case 36295:return s_;case 36296:return r_;case 35678:case 36198:case 36298:case 36306:case 35682:return o_;case 35679:case 36299:case 36307:return a_;case 35680:case 36300:case 36308:case 36293:return l_;case 36289:case 36303:case 36311:case 36292:return c_}}class u_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wv(e.type)}}class d_{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=h_(e.type)}}class f_{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],n)}}}const ql=/(\w+)(\])?(\[|\.)?/g;function Yu(i,t){i.seq.push(t),i.map[t.id]=t}function p_(i,t,e){const n=i.name,s=n.length;for(ql.lastIndex=0;;){const r=ql.exec(n),o=ql.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){Yu(e,c===void 0?new u_(a,i,t):new d_(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new f_(a),Yu(e,f)),e=f}}}class ma{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);p_(r,o,this)}}setValue(t,e,n,s){const r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function qu(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const m_=37297;let g_=0;function v_(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}function __(i){const t=de.getPrimaries(de.workingColorSpace),e=de.getPrimaries(i);let n;switch(t===e?n="":t===xa&&e===_a?n="LinearDisplayP3ToLinearSRGB":t===_a&&e===xa&&(n="LinearSRGBToLinearDisplayP3"),i){case zi:case Aa:return[n,"LinearTransferOETF"];case Yn:case rh:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",i),[n,"LinearTransferOETF"]}}function Ku(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+v_(i.getShaderSource(t),o)}else return s}function x_(i,t){const e=__(t);return`vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function y_(i,t){let e;switch(t){case Fp:e="Linear";break;case Op:e="Reinhard";break;case zp:e="Cineon";break;case Rd:e="ACESFilmic";break;case kp:e="AgX";break;case Gp:e="Neutral";break;case Bp:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Zo=new T;function M_(){de.getLuminanceCoefficients(Zo);const i=Zo.x.toFixed(4),t=Zo.y.toFixed(4),e=Zo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S_(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(eo).join(`
`)}function w_(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function E_(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const r=i.getActiveAttrib(t,s),o=r.name;let a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function eo(i){return i!==""}function Zu(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ju(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const b_=/^[ \t]*#include +<([\w\d./]+)>/gm;function qc(i){return i.replace(b_,A_)}const T_=new Map;function A_(i,t){let e=Qt[t];if(e===void 0){const n=T_.get(t);if(n!==void 0)e=Qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return qc(e)}const C_=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ju(i){return i.replace(C_,R_)}function R_(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function $u(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function P_(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Td?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Ad?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===ai&&(t="SHADOWMAP_TYPE_VSM"),t}function L_(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ar:case lr:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function D_(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case lr:t="ENVMAP_MODE_REFRACTION";break}return t}function I_(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Cd:t="ENVMAP_BLENDING_MULTIPLY";break;case Up:t="ENVMAP_BLENDING_MIX";break;case Np:t="ENVMAP_BLENDING_ADD";break}return t}function U_(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function N_(i,t,e,n){const s=i.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=P_(e),c=L_(e),d=D_(e),f=I_(e),h=U_(e),u=S_(e),g=w_(r),_=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(eo).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(eo).join(`
`),p.length>0&&(p+=`
`)):(m=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(eo).join(`
`),p=[$u(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ni?"#define TONE_MAPPING":"",e.toneMapping!==Ni?Qt.tonemapping_pars_fragment:"",e.toneMapping!==Ni?y_("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Qt.colorspace_pars_fragment,x_("linearToOutputTexel",e.outputColorSpace),M_(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(eo).join(`
`)),o=qc(o),o=Zu(o,e),o=ju(o,e),a=qc(a),a=Zu(a,e),a=ju(a,e),o=Ju(o),a=Ju(a),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+m+o,b=M+p+a,I=qu(s,s.VERTEX_SHADER,x),R=qu(s,s.FRAGMENT_SHADER,b);s.attachShader(_,I),s.attachShader(_,R),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function C(S){if(i.debug.checkShaderErrors){const B=s.getProgramInfoLog(_).trim(),z=s.getShaderInfoLog(I).trim(),K=s.getShaderInfoLog(R).trim();let tt=!0,W=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(tt=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,I,R);else{const nt=Ku(s,I,"vertex"),N=Ku(s,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+S.name+`
Material Type: `+S.type+`

Program Info Log: `+B+`
`+nt+`
`+N)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||K==="")&&(W=!1);W&&(S.diagnostics={runnable:tt,programLog:B,vertexShader:{log:z,prefix:m},fragmentShader:{log:K,prefix:p}})}s.deleteShader(I),s.deleteShader(R),D=new ma(s,_),L=E_(s,_)}let D;this.getUniforms=function(){return D===void 0&&C(this),D};let L;this.getAttributes=function(){return L===void 0&&C(this),L};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(_,m_)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=g_++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=I,this.fragmentShader=R,this}let F_=0;class O_{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new z_(t),e.set(t,n)),n}}class z_{constructor(t){this.id=F_++,this.code=t,this.usedTimes=0}}function B_(i,t,e,n,s,r,o){const a=new oh,l=new O_,c=new Set,d=[],f=s.logarithmicDepthBuffer,h=s.reverseDepthBuffer,u=s.vertexTextures;let g=s.precision;const _={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(v){return c.add(v),v===0?"uv":`uv${v}`}function p(v,S,B,z,K){const tt=z.fog,W=K.geometry,nt=v.isMeshStandardMaterial?z.environment:null,N=(v.isMeshStandardMaterial?e:t).get(v.envMap||nt),ot=N&&N.mapping===Ta?N.image.height:null,pt=_[v.type];v.precision!==null&&(g=s.getMaxPrecision(v.precision),g!==v.precision&&console.warn("THREE.WebGLProgram.getParameters:",v.precision,"not supported, using",g,"instead."));const Et=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ut=Et!==void 0?Et.length:0;let Wt=0;W.morphAttributes.position!==void 0&&(Wt=1),W.morphAttributes.normal!==void 0&&(Wt=2),W.morphAttributes.color!==void 0&&(Wt=3);let j,it,mt,ut;if(pt){const He=qn[pt];j=He.vertexShader,it=He.fragmentShader}else j=v.vertexShader,it=v.fragmentShader,l.update(v),mt=l.getVertexShaderID(v),ut=l.getFragmentShaderID(v);const lt=i.getRenderTarget(),ft=K.isInstancedMesh===!0,gt=K.isBatchedMesh===!0,zt=!!v.map,_t=!!v.matcap,P=!!N,ae=!!v.aoMap,Vt=!!v.lightMap,Gt=!!v.bumpMap,Ct=!!v.normalMap,Yt=!!v.displacementMap,kt=!!v.emissiveMap,A=!!v.metalnessMap,y=!!v.roughnessMap,G=v.anisotropy>0,Q=v.clearcoat>0,et=v.dispersion>0,$=v.iridescence>0,Lt=v.sheen>0,dt=v.transmission>0,xt=G&&!!v.anisotropyMap,Jt=Q&&!!v.clearcoatMap,rt=Q&&!!v.clearcoatNormalMap,yt=Q&&!!v.clearcoatRoughnessMap,Dt=$&&!!v.iridescenceMap,Ft=$&&!!v.iridescenceThicknessMap,ht=Lt&&!!v.sheenColorMap,Zt=Lt&&!!v.sheenRoughnessMap,At=!!v.specularMap,ne=!!v.specularColorMap,U=!!v.specularIntensityMap,bt=dt&&!!v.transmissionMap,J=dt&&!!v.thicknessMap,st=!!v.gradientMap,Mt=!!v.alphaMap,Tt=v.alphaTest>0,ee=!!v.alphaHash,ge=!!v.extensions;let qe=Ni;v.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(qe=i.toneMapping);const ie={shaderID:pt,shaderType:v.type,shaderName:v.name,vertexShader:j,fragmentShader:it,defines:v.defines,customVertexShaderID:mt,customFragmentShaderID:ut,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:g,batching:gt,batchingColor:gt&&K._colorsTexture!==null,instancing:ft,instancingColor:ft&&K.instanceColor!==null,instancingMorph:ft&&K.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:lt===null?i.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:zi,alphaToCoverage:!!v.alphaToCoverage,map:zt,matcap:_t,envMap:P,envMapMode:P&&N.mapping,envMapCubeUVHeight:ot,aoMap:ae,lightMap:Vt,bumpMap:Gt,normalMap:Ct,displacementMap:u&&Yt,emissiveMap:kt,normalMapObjectSpace:Ct&&v.normalMapType===Xp,normalMapTangentSpace:Ct&&v.normalMapType===kd,metalnessMap:A,roughnessMap:y,anisotropy:G,anisotropyMap:xt,clearcoat:Q,clearcoatMap:Jt,clearcoatNormalMap:rt,clearcoatRoughnessMap:yt,dispersion:et,iridescence:$,iridescenceMap:Dt,iridescenceThicknessMap:Ft,sheen:Lt,sheenColorMap:ht,sheenRoughnessMap:Zt,specularMap:At,specularColorMap:ne,specularIntensityMap:U,transmission:dt,transmissionMap:bt,thicknessMap:J,gradientMap:st,opaque:v.transparent===!1&&v.blending===nr&&v.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Tt,alphaHash:ee,combine:v.combine,mapUv:zt&&m(v.map.channel),aoMapUv:ae&&m(v.aoMap.channel),lightMapUv:Vt&&m(v.lightMap.channel),bumpMapUv:Gt&&m(v.bumpMap.channel),normalMapUv:Ct&&m(v.normalMap.channel),displacementMapUv:Yt&&m(v.displacementMap.channel),emissiveMapUv:kt&&m(v.emissiveMap.channel),metalnessMapUv:A&&m(v.metalnessMap.channel),roughnessMapUv:y&&m(v.roughnessMap.channel),anisotropyMapUv:xt&&m(v.anisotropyMap.channel),clearcoatMapUv:Jt&&m(v.clearcoatMap.channel),clearcoatNormalMapUv:rt&&m(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&m(v.clearcoatRoughnessMap.channel),iridescenceMapUv:Dt&&m(v.iridescenceMap.channel),iridescenceThicknessMapUv:Ft&&m(v.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&m(v.sheenColorMap.channel),sheenRoughnessMapUv:Zt&&m(v.sheenRoughnessMap.channel),specularMapUv:At&&m(v.specularMap.channel),specularColorMapUv:ne&&m(v.specularColorMap.channel),specularIntensityMapUv:U&&m(v.specularIntensityMap.channel),transmissionMapUv:bt&&m(v.transmissionMap.channel),thicknessMapUv:J&&m(v.thicknessMap.channel),alphaMapUv:Mt&&m(v.alphaMap.channel),vertexTangents:!!W.attributes.tangent&&(Ct||G),vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,pointsUvs:K.isPoints===!0&&!!W.attributes.uv&&(zt||Mt),fog:!!tt,useFog:v.fog===!0,fogExp2:!!tt&&tt.isFogExp2,flatShading:v.flatShading===!0,sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:h,skinning:K.isSkinnedMesh===!0,morphTargets:W.morphAttributes.position!==void 0,morphNormals:W.morphAttributes.normal!==void 0,morphColors:W.morphAttributes.color!==void 0,morphTargetsCount:Ut,morphTextureStride:Wt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&B.length>0,shadowMapType:i.shadowMap.type,toneMapping:qe,decodeVideoTexture:zt&&v.map.isVideoTexture===!0&&de.getTransfer(v.map.colorSpace)===Ee,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Mn,flipSided:v.side===en,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:ge&&v.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ge&&v.extensions.multiDraw===!0||gt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return ie.vertexUv1s=c.has(1),ie.vertexUv2s=c.has(2),ie.vertexUv3s=c.has(3),c.clear(),ie}function M(v){const S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(const B in v.defines)S.push(B),S.push(v.defines[B]);return v.isRawShaderMaterial===!1&&(x(S,v),b(S,v),S.push(i.outputColorSpace)),S.push(v.customProgramCacheKey),S.join()}function x(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapCubeUVHeight),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.morphAttributeCount),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbes),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function b(v,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reverseDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.alphaToCoverage&&a.enable(20),v.push(a.mask)}function I(v){const S=_[v.type];let B;if(S){const z=qn[S];B=S0.clone(z.uniforms)}else B=v.uniforms;return B}function R(v,S){let B;for(let z=0,K=d.length;z<K;z++){const tt=d[z];if(tt.cacheKey===S){B=tt,++B.usedTimes;break}}return B===void 0&&(B=new N_(i,S,v,r),d.push(B)),B}function C(v){if(--v.usedTimes===0){const S=d.indexOf(v);d[S]=d[d.length-1],d.pop(),v.destroy()}}function D(v){l.remove(v)}function L(){l.dispose()}return{getParameters:p,getProgramCacheKey:M,getUniforms:I,acquireProgram:R,releaseProgram:C,releaseShaderCache:D,programs:d,dispose:L}}function k_(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,l){i.get(o)[a]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function G_(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Qu(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function td(){const i=[];let t=0;const e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,h,u,g,_,m){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:h,material:u,groupOrder:g,renderOrder:f.renderOrder,z:_,group:m},i[t]=p):(p.id=f.id,p.object=f,p.geometry=h,p.material=u,p.groupOrder=g,p.renderOrder=f.renderOrder,p.z=_,p.group=m),t++,p}function a(f,h,u,g,_,m){const p=o(f,h,u,g,_,m);u.transmission>0?n.push(p):u.transparent===!0?s.push(p):e.push(p)}function l(f,h,u,g,_,m){const p=o(f,h,u,g,_,m);u.transmission>0?n.unshift(p):u.transparent===!0?s.unshift(p):e.unshift(p)}function c(f,h){e.length>1&&e.sort(f||G_),n.length>1&&n.sort(h||Qu),s.length>1&&s.sort(h||Qu)}function d(){for(let f=t,h=i.length;f<h;f++){const u=i[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:l,finish:d,sort:c}}function V_(){let i=new WeakMap;function t(n,s){const r=i.get(n);let o;return r===void 0?(o=new td,i.set(n,[o])):s>=r.length?(o=new td,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function H_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new T,color:new Ht};break;case"SpotLight":e={position:new T,direction:new T,color:new Ht,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new T,color:new Ht,distance:0,decay:0};break;case"HemisphereLight":e={direction:new T,skyColor:new Ht,groundColor:new Ht};break;case"RectAreaLight":e={color:new Ht,position:new T,halfWidth:new T,halfHeight:new T};break}return i[t.id]=e,e}}}function W_(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let X_=0;function Y_(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function q_(i){const t=new H_,e=W_(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new T);const s=new T,r=new fe,o=new fe;function a(c){let d=0,f=0,h=0;for(let L=0;L<9;L++)n.probe[L].set(0,0,0);let u=0,g=0,_=0,m=0,p=0,M=0,x=0,b=0,I=0,R=0,C=0;c.sort(Y_);for(let L=0,v=c.length;L<v;L++){const S=c[L],B=S.color,z=S.intensity,K=S.distance,tt=S.shadow&&S.shadow.map?S.shadow.map.texture:null;if(S.isAmbientLight)d+=B.r*z,f+=B.g*z,h+=B.b*z;else if(S.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(S.sh.coefficients[W],z);C++}else if(S.isDirectionalLight){const W=t.get(S);if(W.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){const nt=S.shadow,N=e.get(S);N.shadowIntensity=nt.intensity,N.shadowBias=nt.bias,N.shadowNormalBias=nt.normalBias,N.shadowRadius=nt.radius,N.shadowMapSize=nt.mapSize,n.directionalShadow[u]=N,n.directionalShadowMap[u]=tt,n.directionalShadowMatrix[u]=S.shadow.matrix,M++}n.directional[u]=W,u++}else if(S.isSpotLight){const W=t.get(S);W.position.setFromMatrixPosition(S.matrixWorld),W.color.copy(B).multiplyScalar(z),W.distance=K,W.coneCos=Math.cos(S.angle),W.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),W.decay=S.decay,n.spot[_]=W;const nt=S.shadow;if(S.map&&(n.spotLightMap[I]=S.map,I++,nt.updateMatrices(S),S.castShadow&&R++),n.spotLightMatrix[_]=nt.matrix,S.castShadow){const N=e.get(S);N.shadowIntensity=nt.intensity,N.shadowBias=nt.bias,N.shadowNormalBias=nt.normalBias,N.shadowRadius=nt.radius,N.shadowMapSize=nt.mapSize,n.spotShadow[_]=N,n.spotShadowMap[_]=tt,b++}_++}else if(S.isRectAreaLight){const W=t.get(S);W.color.copy(B).multiplyScalar(z),W.halfWidth.set(S.width*.5,0,0),W.halfHeight.set(0,S.height*.5,0),n.rectArea[m]=W,m++}else if(S.isPointLight){const W=t.get(S);if(W.color.copy(S.color).multiplyScalar(S.intensity),W.distance=S.distance,W.decay=S.decay,S.castShadow){const nt=S.shadow,N=e.get(S);N.shadowIntensity=nt.intensity,N.shadowBias=nt.bias,N.shadowNormalBias=nt.normalBias,N.shadowRadius=nt.radius,N.shadowMapSize=nt.mapSize,N.shadowCameraNear=nt.camera.near,N.shadowCameraFar=nt.camera.far,n.pointShadow[g]=N,n.pointShadowMap[g]=tt,n.pointShadowMatrix[g]=S.shadow.matrix,x++}n.point[g]=W,g++}else if(S.isHemisphereLight){const W=t.get(S);W.skyColor.copy(S.color).multiplyScalar(z),W.groundColor.copy(S.groundColor).multiplyScalar(z),n.hemi[p]=W,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=vt.LTC_FLOAT_1,n.rectAreaLTC2=vt.LTC_FLOAT_2):(n.rectAreaLTC1=vt.LTC_HALF_1,n.rectAreaLTC2=vt.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=h;const D=n.hash;(D.directionalLength!==u||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==p||D.numDirectionalShadows!==M||D.numPointShadows!==x||D.numSpotShadows!==b||D.numSpotMaps!==I||D.numLightProbes!==C)&&(n.directional.length=u,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=x,n.pointShadowMap.length=x,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=x,n.spotLightMatrix.length=b+I-R,n.spotLightMap.length=I,n.numSpotLightShadowsWithMaps=R,n.numLightProbes=C,D.directionalLength=u,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=p,D.numDirectionalShadows=M,D.numPointShadows=x,D.numSpotShadows=b,D.numSpotMaps=I,D.numLightProbes=C,n.version=X_++)}function l(c,d){let f=0,h=0,u=0,g=0,_=0;const m=d.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const b=n.directional[f];b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),f++}else if(x.isSpotLight){const b=n.spot[u];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(x.isRectAreaLight){const b=n.rectArea[g];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(x.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(x.width*.5,0,0),b.halfHeight.set(0,x.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),g++}else if(x.isPointLight){const b=n.point[h];b.position.setFromMatrixPosition(x.matrixWorld),b.position.applyMatrix4(m),h++}else if(x.isHemisphereLight){const b=n.hemi[_];b.direction.setFromMatrixPosition(x.matrixWorld),b.direction.transformDirection(m),_++}}}return{setup:a,setupView:l,state:n}}function ed(i){const t=new q_(i),e=[],n=[];function s(d){c.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function l(d){t.setupView(e,d)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:a,setupLightsView:l,pushLight:r,pushShadow:o}}function K_(i){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new ed(i),t.set(s,[a])):r>=o.length?(a=new ed(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}class Z_ extends us{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class j_ extends us{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const J_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$_=`uniform sampler2D shadow_pass;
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
}`;function Q_(i,t,e){let n=new ah;const s=new q,r=new q,o=new Me,a=new Z_({depthPacking:Wp}),l=new j_,c={},d=e.maxTextureSize,f={[pi]:en,[en]:pi,[Mn]:Mn},h=new he({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:J_,fragmentShader:$_}),u=h.clone();u.defines.HORIZONTAL_PASS=1;const g=new Ce;g.setAttribute("position",new ke(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new k(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Td;let p=this.type;this.render=function(R,C,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||R.length===0)return;const L=i.getRenderTarget(),v=i.getActiveCubeFace(),S=i.getActiveMipmapLevel(),B=i.state;B.setBlending(Ui),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const z=p!==ai&&this.type===ai,K=p===ai&&this.type!==ai;for(let tt=0,W=R.length;tt<W;tt++){const nt=R[tt],N=nt.shadow;if(N===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(N.autoUpdate===!1&&N.needsUpdate===!1)continue;s.copy(N.mapSize);const ot=N.getFrameExtents();if(s.multiply(ot),r.copy(N.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/ot.x),s.x=r.x*ot.x,N.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/ot.y),s.y=r.y*ot.y,N.mapSize.y=r.y)),N.map===null||z===!0||K===!0){const Et=this.type!==ai?{minFilter:Ye,magFilter:Ye}:{};N.map!==null&&N.map.dispose(),N.map=new Oi(s.x,s.y,Et),N.map.texture.name=nt.name+".shadowMap",N.camera.updateProjectionMatrix()}i.setRenderTarget(N.map),i.clear();const pt=N.getViewportCount();for(let Et=0;Et<pt;Et++){const Ut=N.getViewport(Et);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),B.viewport(o),N.updateMatrices(nt,Et),n=N.getFrustum(),b(C,D,N.camera,nt,this.type)}N.isPointLightShadow!==!0&&this.type===ai&&M(N,D),N.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(L,v,S)};function M(R,C){const D=t.update(_);h.defines.VSM_SAMPLES!==R.blurSamples&&(h.defines.VSM_SAMPLES=R.blurSamples,u.defines.VSM_SAMPLES=R.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Oi(s.x,s.y)),h.uniforms.shadow_pass.value=R.map.texture,h.uniforms.resolution.value=R.mapSize,h.uniforms.radius.value=R.radius,i.setRenderTarget(R.mapPass),i.clear(),i.renderBufferDirect(C,null,D,h,_,null),u.uniforms.shadow_pass.value=R.mapPass.texture,u.uniforms.resolution.value=R.mapSize,u.uniforms.radius.value=R.radius,i.setRenderTarget(R.map),i.clear(),i.renderBufferDirect(C,null,D,u,_,null)}function x(R,C,D,L){let v=null;const S=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(S!==void 0)v=S;else if(v=D.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0){const B=v.uuid,z=C.uuid;let K=c[B];K===void 0&&(K={},c[B]=K);let tt=K[z];tt===void 0&&(tt=v.clone(),K[z]=tt,C.addEventListener("dispose",I)),v=tt}if(v.visible=C.visible,v.wireframe=C.wireframe,L===ai?v.side=C.shadowSide!==null?C.shadowSide:C.side:v.side=C.shadowSide!==null?C.shadowSide:f[C.side],v.alphaMap=C.alphaMap,v.alphaTest=C.alphaTest,v.map=C.map,v.clipShadows=C.clipShadows,v.clippingPlanes=C.clippingPlanes,v.clipIntersection=C.clipIntersection,v.displacementMap=C.displacementMap,v.displacementScale=C.displacementScale,v.displacementBias=C.displacementBias,v.wireframeLinewidth=C.wireframeLinewidth,v.linewidth=C.linewidth,D.isPointLight===!0&&v.isMeshDistanceMaterial===!0){const B=i.properties.get(v);B.light=D}return v}function b(R,C,D,L,v){if(R.visible===!1)return;if(R.layers.test(C.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&v===ai)&&(!R.frustumCulled||n.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);const z=t.update(R),K=R.material;if(Array.isArray(K)){const tt=z.groups;for(let W=0,nt=tt.length;W<nt;W++){const N=tt[W],ot=K[N.materialIndex];if(ot&&ot.visible){const pt=x(R,ot,L,v);R.onBeforeShadow(i,R,C,D,z,pt,N),i.renderBufferDirect(D,null,z,pt,R,N),R.onAfterShadow(i,R,C,D,z,pt,N)}}}else if(K.visible){const tt=x(R,K,L,v);R.onBeforeShadow(i,R,C,D,z,tt,null),i.renderBufferDirect(D,null,z,tt,R,null),R.onAfterShadow(i,R,C,D,z,tt,null)}}const B=R.children;for(let z=0,K=B.length;z<K;z++)b(B[z],C,D,L,v)}function I(R){R.target.removeEventListener("dispose",I);for(const D in c){const L=c[D],v=R.target.uuid;v in L&&(L[v].dispose(),delete L[v])}}}const tx={[lc]:cc,[hc]:fc,[uc]:pc,[or]:dc,[cc]:lc,[fc]:hc,[pc]:uc,[dc]:or};function ex(i){function t(){let U=!1;const bt=new Me;let J=null;const st=new Me(0,0,0,0);return{setMask:function(Mt){J!==Mt&&!U&&(i.colorMask(Mt,Mt,Mt,Mt),J=Mt)},setLocked:function(Mt){U=Mt},setClear:function(Mt,Tt,ee,ge,qe){qe===!0&&(Mt*=ge,Tt*=ge,ee*=ge),bt.set(Mt,Tt,ee,ge),st.equals(bt)===!1&&(i.clearColor(Mt,Tt,ee,ge),st.copy(bt))},reset:function(){U=!1,J=null,st.set(-1,0,0,0)}}}function e(){let U=!1,bt=!1,J=null,st=null,Mt=null;return{setReversed:function(Tt){bt=Tt},setTest:function(Tt){Tt?mt(i.DEPTH_TEST):ut(i.DEPTH_TEST)},setMask:function(Tt){J!==Tt&&!U&&(i.depthMask(Tt),J=Tt)},setFunc:function(Tt){if(bt&&(Tt=tx[Tt]),st!==Tt){switch(Tt){case lc:i.depthFunc(i.NEVER);break;case cc:i.depthFunc(i.ALWAYS);break;case hc:i.depthFunc(i.LESS);break;case or:i.depthFunc(i.LEQUAL);break;case uc:i.depthFunc(i.EQUAL);break;case dc:i.depthFunc(i.GEQUAL);break;case fc:i.depthFunc(i.GREATER);break;case pc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}st=Tt}},setLocked:function(Tt){U=Tt},setClear:function(Tt){Mt!==Tt&&(i.clearDepth(Tt),Mt=Tt)},reset:function(){U=!1,J=null,st=null,Mt=null}}}function n(){let U=!1,bt=null,J=null,st=null,Mt=null,Tt=null,ee=null,ge=null,qe=null;return{setTest:function(ie){U||(ie?mt(i.STENCIL_TEST):ut(i.STENCIL_TEST))},setMask:function(ie){bt!==ie&&!U&&(i.stencilMask(ie),bt=ie)},setFunc:function(ie,He,En){(J!==ie||st!==He||Mt!==En)&&(i.stencilFunc(ie,He,En),J=ie,st=He,Mt=En)},setOp:function(ie,He,En){(Tt!==ie||ee!==He||ge!==En)&&(i.stencilOp(ie,He,En),Tt=ie,ee=He,ge=En)},setLocked:function(ie){U=ie},setClear:function(ie){qe!==ie&&(i.clearStencil(ie),qe=ie)},reset:function(){U=!1,bt=null,J=null,st=null,Mt=null,Tt=null,ee=null,ge=null,qe=null}}}const s=new t,r=new e,o=new n,a=new WeakMap,l=new WeakMap;let c={},d={},f=new WeakMap,h=[],u=null,g=!1,_=null,m=null,p=null,M=null,x=null,b=null,I=null,R=new Ht(0,0,0),C=0,D=!1,L=null,v=null,S=null,B=null,z=null;const K=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let tt=!1,W=0;const nt=i.getParameter(i.VERSION);nt.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(nt)[1]),tt=W>=1):nt.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),tt=W>=2);let N=null,ot={};const pt=i.getParameter(i.SCISSOR_BOX),Et=i.getParameter(i.VIEWPORT),Ut=new Me().fromArray(pt),Wt=new Me().fromArray(Et);function j(U,bt,J,st){const Mt=new Uint8Array(4),Tt=i.createTexture();i.bindTexture(U,Tt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ee=0;ee<J;ee++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(bt,0,i.RGBA,1,1,st,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(bt+ee,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return Tt}const it={};it[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),it[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),it[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),it[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),r.setClear(1),o.setClear(0),mt(i.DEPTH_TEST),r.setFunc(or),Vt(!1),Gt(uu),mt(i.CULL_FACE),P(Ui);function mt(U){c[U]!==!0&&(i.enable(U),c[U]=!0)}function ut(U){c[U]!==!1&&(i.disable(U),c[U]=!1)}function lt(U,bt){return d[U]!==bt?(i.bindFramebuffer(U,bt),d[U]=bt,U===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=bt),U===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=bt),!0):!1}function ft(U,bt){let J=h,st=!1;if(U){J=f.get(bt),J===void 0&&(J=[],f.set(bt,J));const Mt=U.textures;if(J.length!==Mt.length||J[0]!==i.COLOR_ATTACHMENT0){for(let Tt=0,ee=Mt.length;Tt<ee;Tt++)J[Tt]=i.COLOR_ATTACHMENT0+Tt;J.length=Mt.length,st=!0}}else J[0]!==i.BACK&&(J[0]=i.BACK,st=!0);st&&i.drawBuffers(J)}function gt(U){return u!==U?(i.useProgram(U),u=U,!0):!1}const zt={[is]:i.FUNC_ADD,[vp]:i.FUNC_SUBTRACT,[_p]:i.FUNC_REVERSE_SUBTRACT};zt[xp]=i.MIN,zt[yp]=i.MAX;const _t={[Mp]:i.ZERO,[Sp]:i.ONE,[wp]:i.SRC_COLOR,[oc]:i.SRC_ALPHA,[Rp]:i.SRC_ALPHA_SATURATE,[Ap]:i.DST_COLOR,[bp]:i.DST_ALPHA,[Ep]:i.ONE_MINUS_SRC_COLOR,[ac]:i.ONE_MINUS_SRC_ALPHA,[Cp]:i.ONE_MINUS_DST_COLOR,[Tp]:i.ONE_MINUS_DST_ALPHA,[Pp]:i.CONSTANT_COLOR,[Lp]:i.ONE_MINUS_CONSTANT_COLOR,[Dp]:i.CONSTANT_ALPHA,[Ip]:i.ONE_MINUS_CONSTANT_ALPHA};function P(U,bt,J,st,Mt,Tt,ee,ge,qe,ie){if(U===Ui){g===!0&&(ut(i.BLEND),g=!1);return}if(g===!1&&(mt(i.BLEND),g=!0),U!==gp){if(U!==_||ie!==D){if((m!==is||x!==is)&&(i.blendEquation(i.FUNC_ADD),m=is,x=is),ie)switch(U){case nr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $s:i.blendFunc(i.ONE,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fu:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case nr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case $s:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case du:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case fu:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}p=null,M=null,b=null,I=null,R.set(0,0,0),C=0,_=U,D=ie}return}Mt=Mt||bt,Tt=Tt||J,ee=ee||st,(bt!==m||Mt!==x)&&(i.blendEquationSeparate(zt[bt],zt[Mt]),m=bt,x=Mt),(J!==p||st!==M||Tt!==b||ee!==I)&&(i.blendFuncSeparate(_t[J],_t[st],_t[Tt],_t[ee]),p=J,M=st,b=Tt,I=ee),(ge.equals(R)===!1||qe!==C)&&(i.blendColor(ge.r,ge.g,ge.b,qe),R.copy(ge),C=qe),_=U,D=!1}function ae(U,bt){U.side===Mn?ut(i.CULL_FACE):mt(i.CULL_FACE);let J=U.side===en;bt&&(J=!J),Vt(J),U.blending===nr&&U.transparent===!1?P(Ui):P(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),r.setFunc(U.depthFunc),r.setTest(U.depthTest),r.setMask(U.depthWrite),s.setMask(U.colorWrite);const st=U.stencilWrite;o.setTest(st),st&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Yt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?mt(i.SAMPLE_ALPHA_TO_COVERAGE):ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function Vt(U){L!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),L=U)}function Gt(U){U!==pp?(mt(i.CULL_FACE),U!==v&&(U===uu?i.cullFace(i.BACK):U===mp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ut(i.CULL_FACE),v=U}function Ct(U){U!==S&&(tt&&i.lineWidth(U),S=U)}function Yt(U,bt,J){U?(mt(i.POLYGON_OFFSET_FILL),(B!==bt||z!==J)&&(i.polygonOffset(bt,J),B=bt,z=J)):ut(i.POLYGON_OFFSET_FILL)}function kt(U){U?mt(i.SCISSOR_TEST):ut(i.SCISSOR_TEST)}function A(U){U===void 0&&(U=i.TEXTURE0+K-1),N!==U&&(i.activeTexture(U),N=U)}function y(U,bt,J){J===void 0&&(N===null?J=i.TEXTURE0+K-1:J=N);let st=ot[J];st===void 0&&(st={type:void 0,texture:void 0},ot[J]=st),(st.type!==U||st.texture!==bt)&&(N!==J&&(i.activeTexture(J),N=J),i.bindTexture(U,bt||it[U]),st.type=U,st.texture=bt)}function G(){const U=ot[N];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Q(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Lt(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Dt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(U){Ut.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Ut.copy(U))}function ht(U){Wt.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),Wt.copy(U))}function Zt(U,bt){let J=l.get(bt);J===void 0&&(J=new WeakMap,l.set(bt,J));let st=J.get(U);st===void 0&&(st=i.getUniformBlockIndex(bt,U.name),J.set(U,st))}function At(U,bt){const st=l.get(bt).get(U);a.get(bt)!==st&&(i.uniformBlockBinding(bt,st,U.__bindingPointIndex),a.set(bt,st))}function ne(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},N=null,ot={},d={},f=new WeakMap,h=[],u=null,g=!1,_=null,m=null,p=null,M=null,x=null,b=null,I=null,R=new Ht(0,0,0),C=0,D=!1,L=null,v=null,S=null,B=null,z=null,Ut.set(0,0,i.canvas.width,i.canvas.height),Wt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),r.reset(),o.reset()}return{buffers:{color:s,depth:r,stencil:o},enable:mt,disable:ut,bindFramebuffer:lt,drawBuffers:ft,useProgram:gt,setBlending:P,setMaterial:ae,setFlipSided:Vt,setCullFace:Gt,setLineWidth:Ct,setPolygonOffset:Yt,setScissorTest:kt,activeTexture:A,bindTexture:y,unbindTexture:G,compressedTexImage2D:Q,compressedTexImage3D:et,texImage2D:yt,texImage3D:Dt,updateUBOMapping:Zt,uniformBlockBinding:At,texStorage2D:Jt,texStorage3D:rt,texSubImage2D:$,texSubImage3D:Lt,compressedTexSubImage2D:dt,compressedTexSubImage3D:xt,scissor:Ft,viewport:ht,reset:ne}}function nd(i,t,e,n){const s=nx(n);switch(e){case Ud:return i*t;case Fd:return i*t;case Od:return i*t*2;case eh:return i*t/s.components*s.byteLength;case nh:return i*t/s.components*s.byteLength;case zd:return i*t*2/s.components*s.byteLength;case ih:return i*t*2/s.components*s.byteLength;case Nd:return i*t*3/s.components*s.byteLength;case mn:return i*t*4/s.components*s.byteLength;case sh:return i*t*4/s.components*s.byteLength;case la:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ha:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case yc:case Sc:return Math.max(i,16)*Math.max(t,8)/4;case xc:case Mc:return Math.max(i,8)*Math.max(t,8)/2;case wc:case Ec:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Cc:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pc:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Lc:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Nc:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Fc:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Oc:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case zc:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Bc:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case da:case kc:case Gc:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bd:case Vc:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Hc:case Wc:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function nx(i){switch(i){case mi:case Ld:return{byteLength:1,components:1};case oo:case Dd:case as:return{byteLength:2,components:1};case Qc:case th:return{byteLength:2,components:4};case os:case $c:case Sn:return{byteLength:4,components:1};case Id:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function ix(i,t,e,n,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new q,d=new WeakMap;let f;const h=new WeakMap;let u=!1;try{u=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,y){return u?new OffscreenCanvas(A,y):Ma("canvas")}function _(A,y,G){let Q=1;const et=kt(A);if((et.width>G||et.height>G)&&(Q=G/Math.max(et.width,et.height)),Q<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const $=Math.floor(Q*et.width),Lt=Math.floor(Q*et.height);f===void 0&&(f=g($,Lt));const dt=y?g($,Lt):f;return dt.width=$,dt.height=Lt,dt.getContext("2d").drawImage(A,0,0,$,Lt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+Lt+")."),dt}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),A;return A}function m(A){return A.generateMipmaps&&A.minFilter!==Ye&&A.minFilter!==On}function p(A){i.generateMipmap(A)}function M(A,y,G,Q,et=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let $=y;if(y===i.RED&&(G===i.FLOAT&&($=i.R32F),G===i.HALF_FLOAT&&($=i.R16F),G===i.UNSIGNED_BYTE&&($=i.R8)),y===i.RED_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.R8UI),G===i.UNSIGNED_SHORT&&($=i.R16UI),G===i.UNSIGNED_INT&&($=i.R32UI),G===i.BYTE&&($=i.R8I),G===i.SHORT&&($=i.R16I),G===i.INT&&($=i.R32I)),y===i.RG&&(G===i.FLOAT&&($=i.RG32F),G===i.HALF_FLOAT&&($=i.RG16F),G===i.UNSIGNED_BYTE&&($=i.RG8)),y===i.RG_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RG8UI),G===i.UNSIGNED_SHORT&&($=i.RG16UI),G===i.UNSIGNED_INT&&($=i.RG32UI),G===i.BYTE&&($=i.RG8I),G===i.SHORT&&($=i.RG16I),G===i.INT&&($=i.RG32I)),y===i.RGB_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGB8UI),G===i.UNSIGNED_SHORT&&($=i.RGB16UI),G===i.UNSIGNED_INT&&($=i.RGB32UI),G===i.BYTE&&($=i.RGB8I),G===i.SHORT&&($=i.RGB16I),G===i.INT&&($=i.RGB32I)),y===i.RGBA_INTEGER&&(G===i.UNSIGNED_BYTE&&($=i.RGBA8UI),G===i.UNSIGNED_SHORT&&($=i.RGBA16UI),G===i.UNSIGNED_INT&&($=i.RGBA32UI),G===i.BYTE&&($=i.RGBA8I),G===i.SHORT&&($=i.RGBA16I),G===i.INT&&($=i.RGBA32I)),y===i.RGB&&G===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),y===i.RGBA){const Lt=et?va:de.getTransfer(Q);G===i.FLOAT&&($=i.RGBA32F),G===i.HALF_FLOAT&&($=i.RGBA16F),G===i.UNSIGNED_BYTE&&($=Lt===Ee?i.SRGB8_ALPHA8:i.RGBA8),G===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),G===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function x(A,y){let G;return A?y===null||y===os||y===cr?G=i.DEPTH24_STENCIL8:y===Sn?G=i.DEPTH32F_STENCIL8:y===oo&&(G=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===os||y===cr?G=i.DEPTH_COMPONENT24:y===Sn?G=i.DEPTH_COMPONENT32F:y===oo&&(G=i.DEPTH_COMPONENT16),G}function b(A,y){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ye&&A.minFilter!==On?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function I(A){const y=A.target;y.removeEventListener("dispose",I),C(y),y.isVideoTexture&&d.delete(y)}function R(A){const y=A.target;y.removeEventListener("dispose",R),L(y)}function C(A){const y=n.get(A);if(y.__webglInit===void 0)return;const G=A.source,Q=h.get(G);if(Q){const et=Q[y.__cacheKey];et.usedTimes--,et.usedTimes===0&&D(A),Object.keys(Q).length===0&&h.delete(G)}n.remove(A)}function D(A){const y=n.get(A);i.deleteTexture(y.__webglTexture);const G=A.source,Q=h.get(G);delete Q[y.__cacheKey],o.memory.textures--}function L(A){const y=n.get(A);if(A.depthTexture&&A.depthTexture.dispose(),A.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(y.__webglFramebuffer[Q]))for(let et=0;et<y.__webglFramebuffer[Q].length;et++)i.deleteFramebuffer(y.__webglFramebuffer[Q][et]);else i.deleteFramebuffer(y.__webglFramebuffer[Q]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Q])}else{if(Array.isArray(y.__webglFramebuffer))for(let Q=0;Q<y.__webglFramebuffer.length;Q++)i.deleteFramebuffer(y.__webglFramebuffer[Q]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Q=0;Q<y.__webglColorRenderbuffer.length;Q++)y.__webglColorRenderbuffer[Q]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Q]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=A.textures;for(let Q=0,et=G.length;Q<et;Q++){const $=n.get(G[Q]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(G[Q])}n.remove(A)}let v=0;function S(){v=0}function B(){const A=v;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),v+=1,A}function z(A){const y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function K(A,y){const G=n.get(A);if(A.isVideoTexture&&Ct(A),A.isRenderTargetTexture===!1&&A.version>0&&G.__version!==A.version){const Q=A.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Wt(G,A,y);return}}e.bindTexture(i.TEXTURE_2D,G.__webglTexture,i.TEXTURE0+y)}function tt(A,y){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Wt(G,A,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,G.__webglTexture,i.TEXTURE0+y)}function W(A,y){const G=n.get(A);if(A.version>0&&G.__version!==A.version){Wt(G,A,y);return}e.bindTexture(i.TEXTURE_3D,G.__webglTexture,i.TEXTURE0+y)}function nt(A,y){const G=n.get(A);if(A.version>0&&G.__version!==A.version){j(G,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture,i.TEXTURE0+y)}const N={[vc]:i.REPEAT,[hi]:i.CLAMP_TO_EDGE,[_c]:i.MIRRORED_REPEAT},ot={[Ye]:i.NEAREST,[Vp]:i.NEAREST_MIPMAP_NEAREST,[Ro]:i.NEAREST_MIPMAP_LINEAR,[On]:i.LINEAR,[xl]:i.LINEAR_MIPMAP_NEAREST,[rs]:i.LINEAR_MIPMAP_LINEAR},pt={[Yp]:i.NEVER,[$p]:i.ALWAYS,[qp]:i.LESS,[Gd]:i.LEQUAL,[Kp]:i.EQUAL,[Jp]:i.GEQUAL,[Zp]:i.GREATER,[jp]:i.NOTEQUAL};function Et(A,y){if(y.type===Sn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===On||y.magFilter===xl||y.magFilter===Ro||y.magFilter===rs||y.minFilter===On||y.minFilter===xl||y.minFilter===Ro||y.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,N[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,N[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,N[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ot[y.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ot[y.minFilter]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,pt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ye||y.minFilter!==Ro&&y.minFilter!==rs||y.type===Sn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const G=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Ut(A,y){let G=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",I));const Q=y.source;let et=h.get(Q);et===void 0&&(et={},h.set(Q,et));const $=z(y);if($!==A.__cacheKey){et[$]===void 0&&(et[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,G=!0),et[$].usedTimes++;const Lt=et[A.__cacheKey];Lt!==void 0&&(et[A.__cacheKey].usedTimes--,Lt.usedTimes===0&&D(y)),A.__cacheKey=$,A.__webglTexture=et[$].texture}return G}function Wt(A,y,G){let Q=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Q=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Q=i.TEXTURE_3D);const et=Ut(A,y),$=y.source;e.bindTexture(Q,A.__webglTexture,i.TEXTURE0+G);const Lt=n.get($);if($.version!==Lt.__version||et===!0){e.activeTexture(i.TEXTURE0+G);const dt=de.getPrimaries(de.workingColorSpace),xt=y.colorSpace===Ii?null:de.getPrimaries(y.colorSpace),Jt=y.colorSpace===Ii||dt===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let rt=_(y.image,!1,s.maxTextureSize);rt=Yt(y,rt);const yt=r.convert(y.format,y.colorSpace),Dt=r.convert(y.type);let Ft=M(y.internalFormat,yt,Dt,y.colorSpace,y.isVideoTexture);Et(Q,y);let ht;const Zt=y.mipmaps,At=y.isVideoTexture!==!0,ne=Lt.__version===void 0||et===!0,U=$.dataReady,bt=b(y,rt);if(y.isDepthTexture)Ft=x(y.format===hr,y.type),ne&&(At?e.texStorage2D(i.TEXTURE_2D,1,Ft,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Ft,rt.width,rt.height,0,yt,Dt,null));else if(y.isDataTexture)if(Zt.length>0){At&&ne&&e.texStorage2D(i.TEXTURE_2D,bt,Ft,Zt[0].width,Zt[0].height);for(let J=0,st=Zt.length;J<st;J++)ht=Zt[J],At?U&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,ht.width,ht.height,yt,Dt,ht.data):e.texImage2D(i.TEXTURE_2D,J,Ft,ht.width,ht.height,0,yt,Dt,ht.data);y.generateMipmaps=!1}else At?(ne&&e.texStorage2D(i.TEXTURE_2D,bt,Ft,rt.width,rt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,yt,Dt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,rt.width,rt.height,0,yt,Dt,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){At&&ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Ft,Zt[0].width,Zt[0].height,rt.depth);for(let J=0,st=Zt.length;J<st;J++)if(ht=Zt[J],y.format!==mn)if(yt!==null)if(At){if(U)if(y.layerUpdates.size>0){const Mt=nd(ht.width,ht.height,y.format,y.type);for(const Tt of y.layerUpdates){const ee=ht.data.subarray(Tt*Mt/ht.data.BYTES_PER_ELEMENT,(Tt+1)*Mt/ht.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,Tt,ht.width,ht.height,1,yt,ee,0,0)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,ht.width,ht.height,rt.depth,yt,ht.data,0,0)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,J,Ft,ht.width,ht.height,rt.depth,0,ht.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,J,0,0,0,ht.width,ht.height,rt.depth,yt,Dt,ht.data):e.texImage3D(i.TEXTURE_2D_ARRAY,J,Ft,ht.width,ht.height,rt.depth,0,yt,Dt,ht.data)}else{At&&ne&&e.texStorage2D(i.TEXTURE_2D,bt,Ft,Zt[0].width,Zt[0].height);for(let J=0,st=Zt.length;J<st;J++)ht=Zt[J],y.format!==mn?yt!==null?At?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,J,0,0,ht.width,ht.height,yt,ht.data):e.compressedTexImage2D(i.TEXTURE_2D,J,Ft,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?U&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,ht.width,ht.height,yt,Dt,ht.data):e.texImage2D(i.TEXTURE_2D,J,Ft,ht.width,ht.height,0,yt,Dt,ht.data)}else if(y.isDataArrayTexture)if(At){if(ne&&e.texStorage3D(i.TEXTURE_2D_ARRAY,bt,Ft,rt.width,rt.height,rt.depth),U)if(y.layerUpdates.size>0){const J=nd(rt.width,rt.height,y.format,y.type);for(const st of y.layerUpdates){const Mt=rt.data.subarray(st*J/rt.data.BYTES_PER_ELEMENT,(st+1)*J/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,st,rt.width,rt.height,1,yt,Dt,Mt)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,yt,Dt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,rt.width,rt.height,rt.depth,0,yt,Dt,rt.data);else if(y.isData3DTexture)At?(ne&&e.texStorage3D(i.TEXTURE_3D,bt,Ft,rt.width,rt.height,rt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,yt,Dt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,rt.width,rt.height,rt.depth,0,yt,Dt,rt.data);else if(y.isFramebufferTexture){if(ne)if(At)e.texStorage2D(i.TEXTURE_2D,bt,Ft,rt.width,rt.height);else{let J=rt.width,st=rt.height;for(let Mt=0;Mt<bt;Mt++)e.texImage2D(i.TEXTURE_2D,Mt,Ft,J,st,0,yt,Dt,null),J>>=1,st>>=1}}else if(Zt.length>0){if(At&&ne){const J=kt(Zt[0]);e.texStorage2D(i.TEXTURE_2D,bt,Ft,J.width,J.height)}for(let J=0,st=Zt.length;J<st;J++)ht=Zt[J],At?U&&e.texSubImage2D(i.TEXTURE_2D,J,0,0,yt,Dt,ht):e.texImage2D(i.TEXTURE_2D,J,Ft,yt,Dt,ht);y.generateMipmaps=!1}else if(At){if(ne){const J=kt(rt);e.texStorage2D(i.TEXTURE_2D,bt,Ft,J.width,J.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Dt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Ft,yt,Dt,rt);m(y)&&p(Q),Lt.__version=$.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function j(A,y,G){if(y.image.length!==6)return;const Q=Ut(A,y),et=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+G);const $=n.get(et);if(et.version!==$.__version||Q===!0){e.activeTexture(i.TEXTURE0+G);const Lt=de.getPrimaries(de.workingColorSpace),dt=y.colorSpace===Ii?null:de.getPrimaries(y.colorSpace),xt=y.colorSpace===Ii||Lt===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);const Jt=y.isCompressedTexture||y.image[0].isCompressedTexture,rt=y.image[0]&&y.image[0].isDataTexture,yt=[];for(let st=0;st<6;st++)!Jt&&!rt?yt[st]=_(y.image[st],!0,s.maxCubemapSize):yt[st]=rt?y.image[st].image:y.image[st],yt[st]=Yt(y,yt[st]);const Dt=yt[0],Ft=r.convert(y.format,y.colorSpace),ht=r.convert(y.type),Zt=M(y.internalFormat,Ft,ht,y.colorSpace),At=y.isVideoTexture!==!0,ne=$.__version===void 0||Q===!0,U=et.dataReady;let bt=b(y,Dt);Et(i.TEXTURE_CUBE_MAP,y);let J;if(Jt){At&&ne&&e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Zt,Dt.width,Dt.height);for(let st=0;st<6;st++){J=yt[st].mipmaps;for(let Mt=0;Mt<J.length;Mt++){const Tt=J[Mt];y.format!==mn?Ft!==null?At?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt,0,0,Tt.width,Tt.height,Ft,Tt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt,Zt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):At?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt,0,0,Tt.width,Tt.height,Ft,ht,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt,Zt,Tt.width,Tt.height,0,Ft,ht,Tt.data)}}}else{if(J=y.mipmaps,At&&ne){J.length>0&&bt++;const st=kt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,bt,Zt,st.width,st.height)}for(let st=0;st<6;st++)if(rt){At?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,yt[st].width,yt[st].height,Ft,ht,yt[st].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,yt[st].width,yt[st].height,0,Ft,ht,yt[st].data);for(let Mt=0;Mt<J.length;Mt++){const ee=J[Mt].image[st].image;At?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt+1,0,0,ee.width,ee.height,Ft,ht,ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt+1,Zt,ee.width,ee.height,0,Ft,ht,ee.data)}}else{At?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,0,0,Ft,ht,yt[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,0,Zt,Ft,ht,yt[st]);for(let Mt=0;Mt<J.length;Mt++){const Tt=J[Mt];At?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt+1,0,0,Ft,ht,Tt.image[st]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+st,Mt+1,Zt,Ft,ht,Tt.image[st])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),$.__version=et.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function it(A,y,G,Q,et,$){const Lt=r.convert(G.format,G.colorSpace),dt=r.convert(G.type),xt=M(G.internalFormat,Lt,dt,G.colorSpace);if(!n.get(y).__hasExternalTextures){const rt=Math.max(1,y.width>>$),yt=Math.max(1,y.height>>$);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,$,xt,rt,yt,y.depth,0,Lt,dt,null):e.texImage2D(et,$,xt,rt,yt,0,Lt,dt,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),Gt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Q,et,n.get(G).__webglTexture,0,Vt(y)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Q,et,n.get(G).__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function mt(A,y,G){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){const Q=y.depthTexture,et=Q&&Q.isDepthTexture?Q.type:null,$=x(y.stencilBuffer,et),Lt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,dt=Vt(y);Gt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,dt,$,y.width,y.height):G?i.renderbufferStorageMultisample(i.RENDERBUFFER,dt,$,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,$,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Lt,i.RENDERBUFFER,A)}else{const Q=y.textures;for(let et=0;et<Q.length;et++){const $=Q[et],Lt=r.convert($.format,$.colorSpace),dt=r.convert($.type),xt=M($.internalFormat,Lt,dt,$.colorSpace),Jt=Vt(y);G&&Gt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,xt,y.width,y.height):Gt(y)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,xt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,xt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ut(A,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(y.depthTexture).__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),K(y.depthTexture,0);const Q=n.get(y.depthTexture).__webglTexture,et=Vt(y);if(y.depthTexture.format===ir)Gt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,Q,0);else if(y.depthTexture.format===hr)Gt(y)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0,et):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function lt(A){const y=n.get(A),G=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){const Q=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Q){const et=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Q.removeEventListener("dispose",et)};Q.addEventListener("dispose",et),y.__depthDisposeCallback=et}y.__boundDepthTexture=Q}if(A.depthTexture&&!y.__autoAllocateDepthBuffer){if(G)throw new Error("target.depthTexture not supported in Cube render targets");ut(y.__webglFramebuffer,A)}else if(G){y.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Q]),y.__webglDepthbuffer[Q]===void 0)y.__webglDepthbuffer[Q]=i.createRenderbuffer(),mt(y.__webglDepthbuffer[Q],A,!1);else{const et=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=y.__webglDepthbuffer[Q];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),mt(y.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,Q,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(A,y,G){const Q=n.get(A);y!==void 0&&it(Q.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),G!==void 0&&lt(A)}function gt(A){const y=A.texture,G=n.get(A),Q=n.get(y);A.addEventListener("dispose",R);const et=A.textures,$=A.isWebGLCubeRenderTarget===!0,Lt=et.length>1;if(Lt||(Q.__webglTexture===void 0&&(Q.__webglTexture=i.createTexture()),Q.__version=y.version,o.memory.textures++),$){G.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[dt]=[];for(let xt=0;xt<y.mipmaps.length;xt++)G.__webglFramebuffer[dt][xt]=i.createFramebuffer()}else G.__webglFramebuffer[dt]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let dt=0;dt<y.mipmaps.length;dt++)G.__webglFramebuffer[dt]=i.createFramebuffer()}else G.__webglFramebuffer=i.createFramebuffer();if(Lt)for(let dt=0,xt=et.length;dt<xt;dt++){const Jt=n.get(et[dt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),o.memory.textures++)}if(A.samples>0&&Gt(A)===!1){G.__webglMultisampledFramebuffer=i.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let dt=0;dt<et.length;dt++){const xt=et[dt];G.__webglColorRenderbuffer[dt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,G.__webglColorRenderbuffer[dt]);const Jt=r.convert(xt.format,xt.colorSpace),rt=r.convert(xt.type),yt=M(xt.internalFormat,Jt,rt,xt.colorSpace,A.isXRRenderTarget===!0),Dt=Vt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,Dt,yt,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,G.__webglColorRenderbuffer[dt])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(G.__webglDepthRenderbuffer=i.createRenderbuffer(),mt(G.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,Q.__webglTexture),Et(i.TEXTURE_CUBE_MAP,y);for(let dt=0;dt<6;dt++)if(y.mipmaps&&y.mipmaps.length>0)for(let xt=0;xt<y.mipmaps.length;xt++)it(G.__webglFramebuffer[dt][xt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else it(G.__webglFramebuffer[dt],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Lt){for(let dt=0,xt=et.length;dt<xt;dt++){const Jt=et[dt],rt=n.get(Jt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Et(i.TEXTURE_2D,Jt),it(G.__webglFramebuffer,A,Jt,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,0),m(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let dt=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(dt=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(dt,Q.__webglTexture),Et(dt,y),y.mipmaps&&y.mipmaps.length>0)for(let xt=0;xt<y.mipmaps.length;xt++)it(G.__webglFramebuffer[xt],A,y,i.COLOR_ATTACHMENT0,dt,xt);else it(G.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,dt,0);m(y)&&p(dt),e.unbindTexture()}A.depthBuffer&&lt(A)}function zt(A){const y=A.textures;for(let G=0,Q=y.length;G<Q;G++){const et=y[G];if(m(et)){const $=A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:i.TEXTURE_2D,Lt=n.get(et).__webglTexture;e.bindTexture($,Lt),p($),e.unbindTexture()}}}const _t=[],P=[];function ae(A){if(A.samples>0){if(Gt(A)===!1){const y=A.textures,G=A.width,Q=A.height;let et=i.COLOR_BUFFER_BIT;const $=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Lt=n.get(A),dt=y.length>1;if(dt)for(let xt=0;xt<y.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let xt=0;xt<y.length;xt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),dt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[xt]);const Jt=n.get(y[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,G,Q,0,0,G,Q,et,i.NEAREST),l===!0&&(_t.length=0,P.length=0,_t.push(i.COLOR_ATTACHMENT0+xt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(_t.push($),P.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,_t))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<y.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Lt.__webglColorRenderbuffer[xt]);const Jt=n.get(y[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Lt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){const y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Vt(A){return Math.min(s.maxSamples,A.samples)}function Gt(A){const y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ct(A){const y=o.render.frame;d.get(A)!==y&&(d.set(A,y),A.update())}function Yt(A,y){const G=A.colorSpace,Q=A.format,et=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||G!==zi&&G!==Ii&&(de.getTransfer(G)===Ee?(Q!==mn||et!==mi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",G)),y}function kt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=B,this.resetTextureUnits=S,this.setTexture2D=K,this.setTexture2DArray=tt,this.setTexture3D=W,this.setTextureCube=nt,this.rebindTextures=ft,this.setupRenderTarget=gt,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=it,this.useMultisampledRTT=Gt}function sx(i,t){function e(n,s=Ii){let r;const o=de.getTransfer(s);if(n===mi)return i.UNSIGNED_BYTE;if(n===Qc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===th)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Id)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Ld)return i.BYTE;if(n===Dd)return i.SHORT;if(n===oo)return i.UNSIGNED_SHORT;if(n===$c)return i.INT;if(n===os)return i.UNSIGNED_INT;if(n===Sn)return i.FLOAT;if(n===as)return i.HALF_FLOAT;if(n===Ud)return i.ALPHA;if(n===Nd)return i.RGB;if(n===mn)return i.RGBA;if(n===Fd)return i.LUMINANCE;if(n===Od)return i.LUMINANCE_ALPHA;if(n===ir)return i.DEPTH_COMPONENT;if(n===hr)return i.DEPTH_STENCIL;if(n===eh)return i.RED;if(n===nh)return i.RED_INTEGER;if(n===zd)return i.RG;if(n===ih)return i.RG_INTEGER;if(n===sh)return i.RGBA_INTEGER;if(n===la||n===ca||n===ha||n===ua)if(o===Ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===la)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===la)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ha)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===xc||n===yc||n===Mc||n===Sc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===xc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===yc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Mc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Sc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wc||n===Ec||n===bc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wc||n===Ec)return o===Ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===bc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tc||n===Ac||n===Cc||n===Rc||n===Pc||n===Lc||n===Dc||n===Ic||n===Uc||n===Nc||n===Fc||n===Oc||n===zc||n===Bc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Tc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Ac)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Cc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Lc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Dc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ic)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Uc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Nc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Fc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Oc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===zc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Bc)return o===Ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===da||n===kc||n===Gc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===da)return o===Ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===kc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bd||n===Vc||n===Hc||n===Wc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===da)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Hc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===cr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class rx extends yn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class ce extends De{constructor(){super(),this.isGroup=!0,this.type="Group"}}const ox={type:"move"};class Kl{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new T,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new T),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new T,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new T),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=d.position.distanceTo(f.position),u=.02,g=.005;c.inputState.pinching&&h>u+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ox)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`;class cx{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new he({vertexShader:ax,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new k(new un(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class hx extends cs{constructor(t,e){super();const n=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,d=null,f=null,h=null,u=null,g=null;const _=new cx,m=e.getContextAttributes();let p=null,M=null;const x=[],b=[],I=new q;let R=null;const C=new yn;C.layers.enable(1),C.viewport=new Me;const D=new yn;D.layers.enable(2),D.viewport=new Me;const L=[C,D],v=new rx;v.layers.enable(1),v.layers.enable(2);let S=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let it=x[j];return it===void 0&&(it=new Kl,x[j]=it),it.getTargetRaySpace()},this.getControllerGrip=function(j){let it=x[j];return it===void 0&&(it=new Kl,x[j]=it),it.getGripSpace()},this.getHand=function(j){let it=x[j];return it===void 0&&(it=new Kl,x[j]=it),it.getHandSpace()};function z(j){const it=b.indexOf(j.inputSource);if(it===-1)return;const mt=x[it];mt!==void 0&&(mt.update(j.inputSource,j.frame,c||o),mt.dispatchEvent({type:j.type,data:j.inputSource}))}function K(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",K),s.removeEventListener("inputsourceschange",tt);for(let j=0;j<x.length;j++){const it=b[j];it!==null&&(b[j]=null,x[j].disconnect(it))}S=null,B=null,_.reset(),t.setRenderTarget(p),u=null,h=null,f=null,s=null,M=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(R),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){r=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){a=j,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(j){if(s=j,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",K),s.addEventListener("inputsourceschange",tt),m.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(I),s.renderState.layers===void 0){const it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),M=new Oi(u.framebufferWidth,u.framebufferHeight,{format:mn,type:mi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,mt=null,ut=null;m.depth&&(ut=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?hr:ir,mt=m.stencil?cr:os);const lt={colorFormat:e.RGBA8,depthFormat:ut,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(lt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),M=new Oi(h.textureWidth,h.textureHeight,{format:mn,type:mi,depthTexture:new $d(h.textureWidth,h.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function tt(j){for(let it=0;it<j.removed.length;it++){const mt=j.removed[it],ut=b.indexOf(mt);ut>=0&&(b[ut]=null,x[ut].disconnect(mt))}for(let it=0;it<j.added.length;it++){const mt=j.added[it];let ut=b.indexOf(mt);if(ut===-1){for(let ft=0;ft<x.length;ft++)if(ft>=b.length){b.push(mt),ut=ft;break}else if(b[ft]===null){b[ft]=mt,ut=ft;break}if(ut===-1)break}const lt=x[ut];lt&&lt.connect(mt)}}const W=new T,nt=new T;function N(j,it,mt){W.setFromMatrixPosition(it.matrixWorld),nt.setFromMatrixPosition(mt.matrixWorld);const ut=W.distanceTo(nt),lt=it.projectionMatrix.elements,ft=mt.projectionMatrix.elements,gt=lt[14]/(lt[10]-1),zt=lt[14]/(lt[10]+1),_t=(lt[9]+1)/lt[5],P=(lt[9]-1)/lt[5],ae=(lt[8]-1)/lt[0],Vt=(ft[8]+1)/ft[0],Gt=gt*ae,Ct=gt*Vt,Yt=ut/(-ae+Vt),kt=Yt*-ae;if(it.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(kt),j.translateZ(Yt),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),lt[10]===-1)j.projectionMatrix.copy(it.projectionMatrix),j.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const A=gt+Yt,y=zt+Yt,G=Gt-kt,Q=Ct+(ut-kt),et=_t*zt/y*A,$=P*zt/y*A;j.projectionMatrix.makePerspective(G,Q,et,$,A,y),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function ot(j,it){it===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(it.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(s===null)return;let it=j.near,mt=j.far;_.texture!==null&&(_.depthNear>0&&(it=_.depthNear),_.depthFar>0&&(mt=_.depthFar)),v.near=D.near=C.near=it,v.far=D.far=C.far=mt,(S!==v.near||B!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),S=v.near,B=v.far);const ut=j.parent,lt=v.cameras;ot(v,ut);for(let ft=0;ft<lt.length;ft++)ot(lt[ft],ut);lt.length===2?N(v,C,D):v.projectionMatrix.copy(C.projectionMatrix),pt(j,v,ut)};function pt(j,it,mt){mt===null?j.matrix.copy(it.matrixWorld):(j.matrix.copy(mt.matrixWorld),j.matrix.invert(),j.matrix.multiply(it.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(it.projectionMatrix),j.projectionMatrixInverse.copy(it.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=Yc*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(v)};let Et=null;function Ut(j,it){if(d=it.getViewerPose(c||o),g=it,d!==null){const mt=d.views;u!==null&&(t.setRenderTargetFramebuffer(M,u.framebuffer),t.setRenderTarget(M));let ut=!1;mt.length!==v.cameras.length&&(v.cameras.length=0,ut=!0);for(let ft=0;ft<mt.length;ft++){const gt=mt[ft];let zt=null;if(u!==null)zt=u.getViewport(gt);else{const P=f.getViewSubImage(h,gt);zt=P.viewport,ft===0&&(t.setRenderTargetTextures(M,P.colorTexture,h.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(M))}let _t=L[ft];_t===void 0&&(_t=new yn,_t.layers.enable(ft),_t.viewport=new Me,L[ft]=_t),_t.matrix.fromArray(gt.transform.matrix),_t.matrix.decompose(_t.position,_t.quaternion,_t.scale),_t.projectionMatrix.fromArray(gt.projectionMatrix),_t.projectionMatrixInverse.copy(_t.projectionMatrix).invert(),_t.viewport.set(zt.x,zt.y,zt.width,zt.height),ft===0&&(v.matrix.copy(_t.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),ut===!0&&v.cameras.push(_t)}const lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")){const ft=f.getDepthInformation(mt[0]);ft&&ft.isValid&&ft.texture&&_.init(t,ft,s.renderState)}}for(let mt=0;mt<x.length;mt++){const ut=b[mt],lt=x[mt];ut!==null&&lt!==void 0&&lt.update(ut,it,c||o)}Et&&Et(j,it),it.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:it}),g=null}const Wt=new Jd;Wt.setAnimationLoop(Ut),this.setAnimationLoop=function(j){Et=j},this.dispose=function(){}}}const Qi=new Zn,ux=new fe;function dx(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Kd(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,x,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),f(m,p)):p.isMeshPhongMaterial?(r(m,p),d(m,p)):p.isMeshStandardMaterial?(r(m,p),h(m,p),p.isMeshPhysicalMaterial&&u(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,M,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===en&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===en&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),x=M.envMap,b=M.envMapRotation;x&&(m.envMap.value=x,Qi.copy(b),Qi.x*=-1,Qi.y*=-1,Qi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qi.y*=-1,Qi.z*=-1),m.envMapRotation.value.setFromMatrix4(ux.makeRotationFromEuler(Qi)),m.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=x*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function f(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function h(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function u(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===en&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function fx(i,t,e,n){let s={},r={},o=[];const a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const b=x.program;n.uniformBlockBinding(M,b)}function c(M,x){let b=s[M.id];b===void 0&&(g(M),b=d(M),s[M.id]=b,M.addEventListener("dispose",m));const I=x.program;n.updateUBOMapping(M,I);const R=t.render.frame;r[M.id]!==R&&(h(M),r[M.id]=R)}function d(M){const x=f();M.__bindingPointIndex=x;const b=i.createBuffer(),I=M.__size,R=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,I,R),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,x,b),b}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const x=s[M.id],b=M.uniforms,I=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,x);for(let R=0,C=b.length;R<C;R++){const D=Array.isArray(b[R])?b[R]:[b[R]];for(let L=0,v=D.length;L<v;L++){const S=D[L];if(u(S,R,L,I)===!0){const B=S.__offset,z=Array.isArray(S.value)?S.value:[S.value];let K=0;for(let tt=0;tt<z.length;tt++){const W=z[tt],nt=_(W);typeof W=="number"||typeof W=="boolean"?(S.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,B+K,S.__data)):W.isMatrix3?(S.__data[0]=W.elements[0],S.__data[1]=W.elements[1],S.__data[2]=W.elements[2],S.__data[3]=0,S.__data[4]=W.elements[3],S.__data[5]=W.elements[4],S.__data[6]=W.elements[5],S.__data[7]=0,S.__data[8]=W.elements[6],S.__data[9]=W.elements[7],S.__data[10]=W.elements[8],S.__data[11]=0):(W.toArray(S.__data,K),K+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,B,S.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(M,x,b,I){const R=M.value,C=x+"_"+b;if(I[C]===void 0)return typeof R=="number"||typeof R=="boolean"?I[C]=R:I[C]=R.clone(),!0;{const D=I[C];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return I[C]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function g(M){const x=M.uniforms;let b=0;const I=16;for(let C=0,D=x.length;C<D;C++){const L=Array.isArray(x[C])?x[C]:[x[C]];for(let v=0,S=L.length;v<S;v++){const B=L[v],z=Array.isArray(B.value)?B.value:[B.value];for(let K=0,tt=z.length;K<tt;K++){const W=z[K],nt=_(W),N=b%I,ot=N%nt.boundary,pt=N+ot;b+=ot,pt!==0&&I-pt<nt.storage&&(b+=I-pt),B.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=b,b+=nt.storage}}}const R=b%I;return R>0&&(b+=I-R),M.__size=b,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function m(M){const x=M.target;x.removeEventListener("dispose",m);const b=o.indexOf(x.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function p(){for(const M in s)i.deleteBuffer(s[M]);o=[],s={},r={}}return{bind:l,update:c,dispose:p}}class px{constructor(t={}){const{canvas:e=e0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const u=new Uint32Array(4),g=new Int32Array(4);let _=null,m=null;const p=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Yn,this.toneMapping=Ni,this.toneMappingExposure=1;const x=this;let b=!1,I=0,R=0,C=null,D=-1,L=null;const v=new Me,S=new Me;let B=null;const z=new Ht(0);let K=0,tt=e.width,W=e.height,nt=1,N=null,ot=null;const pt=new Me(0,0,tt,W),Et=new Me(0,0,tt,W);let Ut=!1;const Wt=new ah;let j=!1,it=!1;const mt=new fe,ut=new fe,lt=new T,ft=new Me,gt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let zt=!1;function _t(){return C===null?nt:1}let P=n;function ae(w,F){return e.getContext(w,F)}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Jc}`),e.addEventListener("webglcontextlost",st,!1),e.addEventListener("webglcontextrestored",Mt,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),P===null){const F="webgl2";if(P=ae(F,w),P===null)throw ae(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Vt,Gt,Ct,Yt,kt,A,y,G,Q,et,$,Lt,dt,xt,Jt,rt,yt,Dt,Ft,ht,Zt,At,ne,U;function bt(){Vt=new xv(P),Vt.init(),At=new sx(P,Vt),Gt=new fv(P,Vt,t,At),Ct=new ex(P),Gt.reverseDepthBuffer&&Ct.buffers.depth.setReversed(!0),Yt=new Sv(P),kt=new k_,A=new ix(P,Vt,Ct,kt,Gt,At,Yt),y=new mv(x),G=new _v(x),Q=new R0(P),ne=new uv(P,Q),et=new yv(P,Q,Yt,ne),$=new Ev(P,et,Q,Yt),Ft=new wv(P,Gt,A),rt=new pv(kt),Lt=new B_(x,y,G,Vt,Gt,ne,rt),dt=new dx(x,kt),xt=new V_,Jt=new K_(Vt),Dt=new hv(x,y,G,Ct,$,h,l),yt=new Q_(x,$,Gt),U=new fx(P,Yt,Gt,Ct),ht=new dv(P,Vt,Yt),Zt=new Mv(P,Vt,Yt),Yt.programs=Lt.programs,x.capabilities=Gt,x.extensions=Vt,x.properties=kt,x.renderLists=xt,x.shadowMap=yt,x.state=Ct,x.info=Yt}bt();const J=new hx(x,P);this.xr=J,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){const w=Vt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Vt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return nt},this.setPixelRatio=function(w){w!==void 0&&(nt=w,this.setSize(tt,W,!1))},this.getSize=function(w){return w.set(tt,W)},this.setSize=function(w,F,V=!0){if(J.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}tt=w,W=F,e.width=Math.floor(w*nt),e.height=Math.floor(F*nt),V===!0&&(e.style.width=w+"px",e.style.height=F+"px"),this.setViewport(0,0,w,F)},this.getDrawingBufferSize=function(w){return w.set(tt*nt,W*nt).floor()},this.setDrawingBufferSize=function(w,F,V){tt=w,W=F,nt=V,e.width=Math.floor(w*V),e.height=Math.floor(F*V),this.setViewport(0,0,w,F)},this.getCurrentViewport=function(w){return w.copy(v)},this.getViewport=function(w){return w.copy(pt)},this.setViewport=function(w,F,V,H){w.isVector4?pt.set(w.x,w.y,w.z,w.w):pt.set(w,F,V,H),Ct.viewport(v.copy(pt).multiplyScalar(nt).round())},this.getScissor=function(w){return w.copy(Et)},this.setScissor=function(w,F,V,H){w.isVector4?Et.set(w.x,w.y,w.z,w.w):Et.set(w,F,V,H),Ct.scissor(S.copy(Et).multiplyScalar(nt).round())},this.getScissorTest=function(){return Ut},this.setScissorTest=function(w){Ct.setScissorTest(Ut=w)},this.setOpaqueSort=function(w){N=w},this.setTransparentSort=function(w){ot=w},this.getClearColor=function(w){return w.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor.apply(Dt,arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha.apply(Dt,arguments)},this.clear=function(w=!0,F=!0,V=!0){let H=0;if(w){let O=!1;if(C!==null){const at=C.texture.format;O=at===sh||at===ih||at===nh}if(O){const at=C.texture.type,St=at===mi||at===os||at===oo||at===cr||at===Qc||at===th,Rt=Dt.getClearColor(),Nt=Dt.getClearAlpha(),Pt=Rt.r,Xt=Rt.g,Ot=Rt.b;St?(u[0]=Pt,u[1]=Xt,u[2]=Ot,u[3]=Nt,P.clearBufferuiv(P.COLOR,0,u)):(g[0]=Pt,g[1]=Xt,g[2]=Ot,g[3]=Nt,P.clearBufferiv(P.COLOR,0,g))}else H|=P.COLOR_BUFFER_BIT}F&&(H|=P.DEPTH_BUFFER_BIT,P.clearDepth(this.capabilities.reverseDepthBuffer?0:1)),V&&(H|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",st,!1),e.removeEventListener("webglcontextrestored",Mt,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),xt.dispose(),Jt.dispose(),kt.dispose(),y.dispose(),G.dispose(),$.dispose(),ne.dispose(),U.dispose(),Lt.dispose(),J.dispose(),J.removeEventListener("sessionstart",lo),J.removeEventListener("sessionend",jn),Bn.stop()};function st(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function Mt(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const w=Yt.autoReset,F=yt.enabled,V=yt.autoUpdate,H=yt.needsUpdate,O=yt.type;bt(),Yt.autoReset=w,yt.enabled=F,yt.autoUpdate=V,yt.needsUpdate=H,yt.type=O}function Tt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function ee(w){const F=w.target;F.removeEventListener("dispose",ee),ge(F)}function ge(w){qe(w),kt.remove(w)}function qe(w){const F=kt.get(w).programs;F!==void 0&&(F.forEach(function(V){Lt.releaseProgram(V)}),w.isShaderMaterial&&Lt.releaseShaderCache(w))}this.renderBufferDirect=function(w,F,V,H,O,at){F===null&&(F=gt);const St=O.isMesh&&O.matrixWorld.determinant()<0,Rt=Bi(w,F,V,H,O);Ct.setMaterial(H,St);let Nt=V.index,Pt=1;if(H.wireframe===!0){if(Nt=et.getWireframeAttribute(V),Nt===void 0)return;Pt=2}const Xt=V.drawRange,Ot=V.attributes.position;let se=Xt.start*Pt,ve=(Xt.start+Xt.count)*Pt;at!==null&&(se=Math.max(se,at.start*Pt),ve=Math.min(ve,(at.start+at.count)*Pt)),Nt!==null?(se=Math.max(se,0),ve=Math.min(ve,Nt.count)):Ot!=null&&(se=Math.max(se,0),ve=Math.min(ve,Ot.count));const be=ve-se;if(be<0||be===1/0)return;ne.setup(O,H,Rt,V,Nt);let on,le=ht;if(Nt!==null&&(on=Q.get(Nt),le=Zt,le.setIndex(on)),O.isMesh)H.wireframe===!0?(Ct.setLineWidth(H.wireframeLinewidth*_t()),le.setMode(P.LINES)):le.setMode(P.TRIANGLES);else if(O.isLine){let Bt=H.linewidth;Bt===void 0&&(Bt=1),Ct.setLineWidth(Bt*_t()),O.isLineSegments?le.setMode(P.LINES):O.isLineLoop?le.setMode(P.LINE_LOOP):le.setMode(P.LINE_STRIP)}else O.isPoints?le.setMode(P.POINTS):O.isSprite&&le.setMode(P.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)le.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(Vt.get("WEBGL_multi_draw"))le.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Bt=O._multiDrawStarts,Ie=O._multiDrawCounts,re=O._multiDrawCount,Re=Nt?Q.get(Nt).bytesPerElement:1,Jn=kt.get(H).currentProgram.getUniforms();for(let je=0;je<re;je++)Jn.setValue(P,"_gl_DrawID",je),le.render(Bt[je]/Re,Ie[je])}else if(O.isInstancedMesh)le.renderInstances(se,be,O.count);else if(V.isInstancedBufferGeometry){const Bt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,Ie=Math.min(V.instanceCount,Bt);le.renderInstances(se,be,Ie)}else le.render(se,be)};function ie(w,F,V){w.transparent===!0&&w.side===Mn&&w.forceSinglePass===!1?(w.side=en,w.needsUpdate=!0,gs(w,F,V),w.side=pi,w.needsUpdate=!0,gs(w,F,V),w.side=Mn):gs(w,F,V)}this.compile=function(w,F,V=null){V===null&&(V=w),m=Jt.get(V),m.init(F),M.push(m),V.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),w!==V&&w.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(m.pushLight(O),O.castShadow&&m.pushShadow(O))}),m.setupLights();const H=new Set;return w.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const at=O.material;if(at)if(Array.isArray(at))for(let St=0;St<at.length;St++){const Rt=at[St];ie(Rt,V,O),H.add(Rt)}else ie(at,V,O),H.add(at)}),M.pop(),m=null,H},this.compileAsync=function(w,F,V=null){const H=this.compile(w,F,V);return new Promise(O=>{function at(){if(H.forEach(function(St){kt.get(St).currentProgram.isReady()&&H.delete(St)}),H.size===0){O(w);return}setTimeout(at,10)}Vt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let He=null;function En(w){He&&He(w)}function lo(){Bn.stop()}function jn(){Bn.start()}const Bn=new Jd;Bn.setAnimationLoop(En),typeof self<"u"&&Bn.setContext(self),this.setAnimationLoop=function(w){He=w,J.setAnimationLoop(w),w===null?Bn.stop():Bn.start()},J.addEventListener("sessionstart",lo),J.addEventListener("sessionend",jn),this.render=function(w,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),J.enabled===!0&&J.isPresenting===!0&&(J.cameraAutoUpdate===!0&&J.updateCamera(F),F=J.getCamera()),w.isScene===!0&&w.onBeforeRender(x,w,F,C),m=Jt.get(w,M.length),m.init(F),M.push(m),ut.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Wt.setFromProjectionMatrix(ut),it=this.localClippingEnabled,j=rt.init(this.clippingPlanes,it),_=xt.get(w,p.length),_.init(),p.push(_),J.enabled===!0&&J.isPresenting===!0){const at=x.xr.getDepthSensingMesh();at!==null&&ds(at,F,-1/0,x.sortObjects)}ds(w,F,0,x.sortObjects),_.finish(),x.sortObjects===!0&&_.sort(N,ot),zt=J.enabled===!1||J.isPresenting===!1||J.hasDepthSensing()===!1,zt&&Dt.addToRenderList(_,w),this.info.render.frame++,j===!0&&rt.beginShadows();const V=m.state.shadowsArray;yt.render(V,w,F),j===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();const H=_.opaque,O=_.transmissive;if(m.setupLights(),F.isArrayCamera){const at=F.cameras;if(O.length>0)for(let St=0,Rt=at.length;St<Rt;St++){const Nt=at[St];ps(H,O,w,Nt)}zt&&Dt.render(w);for(let St=0,Rt=at.length;St<Rt;St++){const Nt=at[St];fs(_,w,Nt,Nt.viewport)}}else O.length>0&&ps(H,O,w,F),zt&&Dt.render(w),fs(_,w,F);C!==null&&(A.updateMultisampleRenderTarget(C),A.updateRenderTargetMipmap(C)),w.isScene===!0&&w.onAfterRender(x,w,F),ne.resetDefaultState(),D=-1,L=null,M.pop(),M.length>0?(m=M[M.length-1],j===!0&&rt.setGlobalState(x.clippingPlanes,m.state.camera)):m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function ds(w,F,V,H){if(w.visible===!1)return;if(w.layers.test(F.layers)){if(w.isGroup)V=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(F);else if(w.isLight)m.pushLight(w),w.castShadow&&m.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Wt.intersectsSprite(w)){H&&ft.setFromMatrixPosition(w.matrixWorld).applyMatrix4(ut);const St=$.update(w),Rt=w.material;Rt.visible&&_.push(w,St,Rt,V,ft.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Wt.intersectsObject(w))){const St=$.update(w),Rt=w.material;if(H&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),ft.copy(w.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),ft.copy(St.boundingSphere.center)),ft.applyMatrix4(w.matrixWorld).applyMatrix4(ut)),Array.isArray(Rt)){const Nt=St.groups;for(let Pt=0,Xt=Nt.length;Pt<Xt;Pt++){const Ot=Nt[Pt],se=Rt[Ot.materialIndex];se&&se.visible&&_.push(w,St,se,V,ft.z,Ot)}}else Rt.visible&&_.push(w,St,Rt,V,ft.z,null)}}const at=w.children;for(let St=0,Rt=at.length;St<Rt;St++)ds(at[St],F,V,H)}function fs(w,F,V,H){const O=w.opaque,at=w.transmissive,St=w.transparent;m.setupLightsView(V),j===!0&&rt.setGlobalState(x.clippingPlanes,V),H&&Ct.viewport(v.copy(H)),O.length>0&&rn(O,F,V),at.length>0&&rn(at,F,V),St.length>0&&rn(St,F,V),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function ps(w,F,V,H){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;m.state.transmissionRenderTarget[H.id]===void 0&&(m.state.transmissionRenderTarget[H.id]=new Oi(1,1,{generateMipmaps:!0,type:Vt.has("EXT_color_buffer_half_float")||Vt.has("EXT_color_buffer_float")?as:mi,minFilter:rs,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:de.workingColorSpace}));const at=m.state.transmissionRenderTarget[H.id],St=H.viewport||v;at.setSize(St.z,St.w);const Rt=x.getRenderTarget();x.setRenderTarget(at),x.getClearColor(z),K=x.getClearAlpha(),K<1&&x.setClearColor(16777215,.5),x.clear(),zt&&Dt.render(V);const Nt=x.toneMapping;x.toneMapping=Ni;const Pt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),m.setupLightsView(H),j===!0&&rt.setGlobalState(x.clippingPlanes,H),rn(w,V,H),A.updateMultisampleRenderTarget(at),A.updateRenderTargetMipmap(at),Vt.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Ot=0,se=F.length;Ot<se;Ot++){const ve=F[Ot],be=ve.object,on=ve.geometry,le=ve.material,Bt=ve.group;if(le.side===Mn&&be.layers.test(H.layers)){const Ie=le.side;le.side=en,le.needsUpdate=!0,ms(be,V,H,on,le,Bt),le.side=Ie,le.needsUpdate=!0,Xt=!0}}Xt===!0&&(A.updateMultisampleRenderTarget(at),A.updateRenderTargetMipmap(at))}x.setRenderTarget(Rt),x.setClearColor(z,K),Pt!==void 0&&(H.viewport=Pt),x.toneMapping=Nt}function rn(w,F,V){const H=F.isScene===!0?F.overrideMaterial:null;for(let O=0,at=w.length;O<at;O++){const St=w[O],Rt=St.object,Nt=St.geometry,Pt=H===null?St.material:H,Xt=St.group;Rt.layers.test(V.layers)&&ms(Rt,F,V,Nt,Pt,Xt)}}function ms(w,F,V,H,O,at){w.onBeforeRender(x,F,V,H,O,at),w.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),O.onBeforeRender(x,F,V,H,w,at),O.transparent===!0&&O.side===Mn&&O.forceSinglePass===!1?(O.side=en,O.needsUpdate=!0,x.renderBufferDirect(V,F,H,O,w,at),O.side=pi,O.needsUpdate=!0,x.renderBufferDirect(V,F,H,O,w,at),O.side=Mn):x.renderBufferDirect(V,F,H,O,w,at),w.onAfterRender(x,F,V,H,O,at)}function gs(w,F,V){F.isScene!==!0&&(F=gt);const H=kt.get(w),O=m.state.lights,at=m.state.shadowsArray,St=O.state.version,Rt=Lt.getParameters(w,O.state,at,F,V),Nt=Lt.getProgramCacheKey(Rt);let Pt=H.programs;H.environment=w.isMeshStandardMaterial?F.environment:null,H.fog=F.fog,H.envMap=(w.isMeshStandardMaterial?G:y).get(w.envMap||H.environment),H.envMapRotation=H.environment!==null&&w.envMap===null?F.environmentRotation:w.envMapRotation,Pt===void 0&&(w.addEventListener("dispose",ee),Pt=new Map,H.programs=Pt);let Xt=Pt.get(Nt);if(Xt!==void 0){if(H.currentProgram===Xt&&H.lightsStateVersion===St)return _s(w,Rt),Xt}else Rt.uniforms=Lt.getUniforms(w),w.onBeforeCompile(Rt,x),Xt=Lt.acquireProgram(Rt,Nt),Pt.set(Nt,Xt),H.uniforms=Rt.uniforms;const Ot=H.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ot.clippingPlanes=rt.uniform),_s(w,Rt),H.needsLights=co(w),H.lightsStateVersion=St,H.needsLights&&(Ot.ambientLightColor.value=O.state.ambient,Ot.lightProbe.value=O.state.probe,Ot.directionalLights.value=O.state.directional,Ot.directionalLightShadows.value=O.state.directionalShadow,Ot.spotLights.value=O.state.spot,Ot.spotLightShadows.value=O.state.spotShadow,Ot.rectAreaLights.value=O.state.rectArea,Ot.ltc_1.value=O.state.rectAreaLTC1,Ot.ltc_2.value=O.state.rectAreaLTC2,Ot.pointLights.value=O.state.point,Ot.pointLightShadows.value=O.state.pointShadow,Ot.hemisphereLights.value=O.state.hemi,Ot.directionalShadowMap.value=O.state.directionalShadowMap,Ot.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ot.spotShadowMap.value=O.state.spotShadowMap,Ot.spotLightMatrix.value=O.state.spotLightMatrix,Ot.spotLightMap.value=O.state.spotLightMap,Ot.pointShadowMap.value=O.state.pointShadowMap,Ot.pointShadowMatrix.value=O.state.pointShadowMatrix),H.currentProgram=Xt,H.uniformsList=null,Xt}function vs(w){if(w.uniformsList===null){const F=w.currentProgram.getUniforms();w.uniformsList=ma.seqWithValue(F.seq,w.uniforms)}return w.uniformsList}function _s(w,F){const V=kt.get(w);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Bi(w,F,V,H,O){F.isScene!==!0&&(F=gt),A.resetTextureUnits();const at=F.fog,St=H.isMeshStandardMaterial?F.environment:null,Rt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:zi,Nt=(H.isMeshStandardMaterial?G:y).get(H.envMap||St),Pt=H.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Xt=!!V.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ot=!!V.morphAttributes.position,se=!!V.morphAttributes.normal,ve=!!V.morphAttributes.color;let be=Ni;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(be=x.toneMapping);const on=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,le=on!==void 0?on.length:0,Bt=kt.get(H),Ie=m.state.lights;if(j===!0&&(it===!0||w!==L)){const Ke=w===L&&H.id===D;rt.setState(H,w,Ke)}let re=!1;H.version===Bt.__version?(Bt.needsLights&&Bt.lightsStateVersion!==Ie.state.version||Bt.outputColorSpace!==Rt||O.isBatchedMesh&&Bt.batching===!1||!O.isBatchedMesh&&Bt.batching===!0||O.isBatchedMesh&&Bt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Bt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Bt.instancing===!1||!O.isInstancedMesh&&Bt.instancing===!0||O.isSkinnedMesh&&Bt.skinning===!1||!O.isSkinnedMesh&&Bt.skinning===!0||O.isInstancedMesh&&Bt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Bt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Bt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Bt.instancingMorph===!1&&O.morphTexture!==null||Bt.envMap!==Nt||H.fog===!0&&Bt.fog!==at||Bt.numClippingPlanes!==void 0&&(Bt.numClippingPlanes!==rt.numPlanes||Bt.numIntersection!==rt.numIntersection)||Bt.vertexAlphas!==Pt||Bt.vertexTangents!==Xt||Bt.morphTargets!==Ot||Bt.morphNormals!==se||Bt.morphColors!==ve||Bt.toneMapping!==be||Bt.morphTargetsCount!==le)&&(re=!0):(re=!0,Bt.__version=H.version);let Re=Bt.currentProgram;re===!0&&(Re=gs(H,F,O));let Jn=!1,je=!1,xs=!1;const we=Re.getUniforms(),bn=Bt.uniforms;if(Ct.useProgram(Re.program)&&(Jn=!0,je=!0,xs=!0),H.id!==D&&(D=H.id,je=!0),Jn||L!==w){Gt.reverseDepthBuffer?(mt.copy(w.projectionMatrix),i0(mt),s0(mt),we.setValue(P,"projectionMatrix",mt)):we.setValue(P,"projectionMatrix",w.projectionMatrix),we.setValue(P,"viewMatrix",w.matrixWorldInverse);const Ke=we.map.cameraPosition;Ke!==void 0&&Ke.setValue(P,lt.setFromMatrixPosition(w.matrixWorld)),Gt.logarithmicDepthBuffer&&we.setValue(P,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&we.setValue(P,"isOrthographic",w.isOrthographicCamera===!0),L!==w&&(L=w,je=!0,xs=!0)}if(O.isSkinnedMesh){we.setOptional(P,O,"bindMatrix"),we.setOptional(P,O,"bindMatrixInverse");const Ke=O.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),we.setValue(P,"boneTexture",Ke.boneTexture,A))}O.isBatchedMesh&&(we.setOptional(P,O,"batchingTexture"),we.setValue(P,"batchingTexture",O._matricesTexture,A),we.setOptional(P,O,"batchingIdTexture"),we.setValue(P,"batchingIdTexture",O._indirectTexture,A),we.setOptional(P,O,"batchingColorTexture"),O._colorsTexture!==null&&we.setValue(P,"batchingColorTexture",O._colorsTexture,A));const Gi=V.morphAttributes;if((Gi.position!==void 0||Gi.normal!==void 0||Gi.color!==void 0)&&Ft.update(O,V,Re),(je||Bt.receiveShadow!==O.receiveShadow)&&(Bt.receiveShadow=O.receiveShadow,we.setValue(P,"receiveShadow",O.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(bn.envMap.value=Nt,bn.flipEnvMap.value=Nt.isCubeTexture&&Nt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&F.environment!==null&&(bn.envMapIntensity.value=F.environmentIntensity),je&&(we.setValue(P,"toneMappingExposure",x.toneMappingExposure),Bt.needsLights&&ki(bn,xs),at&&H.fog===!0&&dt.refreshFogUniforms(bn,at),dt.refreshMaterialUniforms(bn,H,nt,W,m.state.transmissionRenderTarget[w.id]),ma.upload(P,vs(Bt),bn,A)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ma.upload(P,vs(Bt),bn,A),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&we.setValue(P,"center",O.center),we.setValue(P,"modelViewMatrix",O.modelViewMatrix),we.setValue(P,"normalMatrix",O.normalMatrix),we.setValue(P,"modelMatrix",O.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){const Ke=H.uniformsGroups;for(let vi=0,Da=Ke.length;vi<Da;vi++){const ho=Ke[vi];U.update(ho,Re),U.bind(ho,Re)}}return Re}function ki(w,F){w.ambientLightColor.needsUpdate=F,w.lightProbe.needsUpdate=F,w.directionalLights.needsUpdate=F,w.directionalLightShadows.needsUpdate=F,w.pointLights.needsUpdate=F,w.pointLightShadows.needsUpdate=F,w.spotLights.needsUpdate=F,w.spotLightShadows.needsUpdate=F,w.rectAreaLights.needsUpdate=F,w.hemisphereLights.needsUpdate=F}function co(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(w,F,V){kt.get(w.texture).__webglTexture=F,kt.get(w.depthTexture).__webglTexture=V;const H=kt.get(w);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=V===void 0,H.__autoAllocateDepthBuffer||Vt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,F){const V=kt.get(w);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(w,F=0,V=0){C=w,I=F,R=V;let H=!0,O=null,at=!1,St=!1;if(w){const Nt=kt.get(w);if(Nt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(P.FRAMEBUFFER,null),H=!1;else if(Nt.__webglFramebuffer===void 0)A.setupRenderTarget(w);else if(Nt.__hasExternalTextures)A.rebindTextures(w,kt.get(w.texture).__webglTexture,kt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const Ot=w.depthTexture;if(Nt.__boundDepthTexture!==Ot){if(Ot!==null&&kt.has(Ot)&&(w.width!==Ot.image.width||w.height!==Ot.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(w)}}const Pt=w.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(St=!0);const Xt=kt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Xt[F])?O=Xt[F][V]:O=Xt[F],at=!0):w.samples>0&&A.useMultisampledRTT(w)===!1?O=kt.get(w).__webglMultisampledFramebuffer:Array.isArray(Xt)?O=Xt[V]:O=Xt,v.copy(w.viewport),S.copy(w.scissor),B=w.scissorTest}else v.copy(pt).multiplyScalar(nt).floor(),S.copy(Et).multiplyScalar(nt).floor(),B=Ut;if(Ct.bindFramebuffer(P.FRAMEBUFFER,O)&&H&&Ct.drawBuffers(w,O),Ct.viewport(v),Ct.scissor(S),Ct.setScissorTest(B),at){const Nt=kt.get(w.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Nt.__webglTexture,V)}else if(St){const Nt=kt.get(w.texture),Pt=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nt.__webglTexture,V||0,Pt)}D=-1},this.readRenderTargetPixels=function(w,F,V,H,O,at,St){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Rt=Rt[St]),Rt){Ct.bindFramebuffer(P.FRAMEBUFFER,Rt);try{const Nt=w.texture,Pt=Nt.format,Xt=Nt.type;if(!Gt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Gt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=w.width-H&&V>=0&&V<=w.height-O&&P.readPixels(F,V,H,O,At.convert(Pt),At.convert(Xt),at)}finally{const Nt=C!==null?kt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(P.FRAMEBUFFER,Nt)}}},this.readRenderTargetPixelsAsync=async function(w,F,V,H,O,at,St){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=kt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&St!==void 0&&(Rt=Rt[St]),Rt){const Nt=w.texture,Pt=Nt.format,Xt=Nt.type;if(!Gt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Gt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=w.width-H&&V>=0&&V<=w.height-O){Ct.bindFramebuffer(P.FRAMEBUFFER,Rt);const Ot=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ot),P.bufferData(P.PIXEL_PACK_BUFFER,at.byteLength,P.STREAM_READ),P.readPixels(F,V,H,O,At.convert(Pt),At.convert(Xt),0);const se=C!==null?kt.get(C).__webglFramebuffer:null;Ct.bindFramebuffer(P.FRAMEBUFFER,se);const ve=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await n0(P,ve,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ot),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,at),P.deleteBuffer(Ot),P.deleteSync(ve),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,F=null,V=0){w.isTexture!==!0&&(pa("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,w=arguments[1]);const H=Math.pow(2,-V),O=Math.floor(w.image.width*H),at=Math.floor(w.image.height*H),St=F!==null?F.x:0,Rt=F!==null?F.y:0;A.setTexture2D(w,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,St,Rt,O,at),Ct.unbindTexture()},this.copyTextureToTexture=function(w,F,V=null,H=null,O=0){w.isTexture!==!0&&(pa("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,w=arguments[1],F=arguments[2],O=arguments[3]||0,V=null);let at,St,Rt,Nt,Pt,Xt;V!==null?(at=V.max.x-V.min.x,St=V.max.y-V.min.y,Rt=V.min.x,Nt=V.min.y):(at=w.image.width,St=w.image.height,Rt=0,Nt=0),H!==null?(Pt=H.x,Xt=H.y):(Pt=0,Xt=0);const Ot=At.convert(F.format),se=At.convert(F.type);A.setTexture2D(F,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const ve=P.getParameter(P.UNPACK_ROW_LENGTH),be=P.getParameter(P.UNPACK_IMAGE_HEIGHT),on=P.getParameter(P.UNPACK_SKIP_PIXELS),le=P.getParameter(P.UNPACK_SKIP_ROWS),Bt=P.getParameter(P.UNPACK_SKIP_IMAGES),Ie=w.isCompressedTexture?w.mipmaps[O]:w.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,Ie.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Ie.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Rt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Nt),w.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,O,Pt,Xt,at,St,Ot,se,Ie.data):w.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,O,Pt,Xt,Ie.width,Ie.height,Ot,Ie.data):P.texSubImage2D(P.TEXTURE_2D,O,Pt,Xt,at,St,Ot,se,Ie),P.pixelStorei(P.UNPACK_ROW_LENGTH,ve),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,be),P.pixelStorei(P.UNPACK_SKIP_PIXELS,on),P.pixelStorei(P.UNPACK_SKIP_ROWS,le),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Bt),O===0&&F.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),Ct.unbindTexture()},this.copyTextureToTexture3D=function(w,F,V=null,H=null,O=0){w.isTexture!==!0&&(pa("WebGLRenderer: copyTextureToTexture3D function signature has changed."),V=arguments[0]||null,H=arguments[1]||null,w=arguments[2],F=arguments[3],O=arguments[4]||0);let at,St,Rt,Nt,Pt,Xt,Ot,se,ve;const be=w.isCompressedTexture?w.mipmaps[O]:w.image;V!==null?(at=V.max.x-V.min.x,St=V.max.y-V.min.y,Rt=V.max.z-V.min.z,Nt=V.min.x,Pt=V.min.y,Xt=V.min.z):(at=be.width,St=be.height,Rt=be.depth,Nt=0,Pt=0,Xt=0),H!==null?(Ot=H.x,se=H.y,ve=H.z):(Ot=0,se=0,ve=0);const on=At.convert(F.format),le=At.convert(F.type);let Bt;if(F.isData3DTexture)A.setTexture3D(F,0),Bt=P.TEXTURE_3D;else if(F.isDataArrayTexture||F.isCompressedArrayTexture)A.setTexture2DArray(F,0),Bt=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,F.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,F.unpackAlignment);const Ie=P.getParameter(P.UNPACK_ROW_LENGTH),re=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Re=P.getParameter(P.UNPACK_SKIP_PIXELS),Jn=P.getParameter(P.UNPACK_SKIP_ROWS),je=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,be.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,be.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Nt),P.pixelStorei(P.UNPACK_SKIP_ROWS,Pt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Xt),w.isDataTexture||w.isData3DTexture?P.texSubImage3D(Bt,O,Ot,se,ve,at,St,Rt,on,le,be.data):F.isCompressedArrayTexture?P.compressedTexSubImage3D(Bt,O,Ot,se,ve,at,St,Rt,on,be.data):P.texSubImage3D(Bt,O,Ot,se,ve,at,St,Rt,on,le,be),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ie),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,re),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Re),P.pixelStorei(P.UNPACK_SKIP_ROWS,Jn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,je),O===0&&F.generateMipmaps&&P.generateMipmap(Bt),Ct.unbindTexture()},this.initRenderTarget=function(w){kt.get(w).__webglFramebuffer===void 0&&A.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?A.setTextureCube(w,0):w.isData3DTexture?A.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?A.setTexture2DArray(w,0):A.setTexture2D(w,0),Ct.unbindTexture()},this.resetState=function(){I=0,R=0,C=null,Ct.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===rh?"display-p3":"srgb",e.unpackColorSpace=de.workingColorSpace===Aa?"display-p3":"srgb"}}class mx extends De{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentIntensity=1,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class gx{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Xc,this.updateRanges=[],this.version=0,this.uuid=Fi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Fi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const cn=new T;class Sa{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=xe(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=xe(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Kn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Kn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Kn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Kn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=xe(e,this.array),n=xe(n,this.array),s=xe(s,this.array),r=xe(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new ke(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Sa(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class sf extends us{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Xs;const qr=new T,Ys=new T,qs=new T,Ks=new q,Kr=new q,rf=new fe,jo=new T,Zr=new T,Jo=new T,id=new q,Zl=new q,sd=new q;class vx extends De{constructor(t=new sf){if(super(),this.isSprite=!0,this.type="Sprite",Xs===void 0){Xs=new Ce;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new gx(e,5);Xs.setIndex([0,1,2,0,2,3]),Xs.setAttribute("position",new Sa(n,3,0,!1)),Xs.setAttribute("uv",new Sa(n,2,3,!1))}this.geometry=Xs,this.material=t,this.center=new q(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ys.setFromMatrixScale(this.matrixWorld),rf.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),qs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ys.multiplyScalar(-qs.z);const n=this.material.rotation;let s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));const o=this.center;$o(jo.set(-.5,-.5,0),qs,o,Ys,s,r),$o(Zr.set(.5,-.5,0),qs,o,Ys,s,r),$o(Jo.set(.5,.5,0),qs,o,Ys,s,r),id.set(0,0),Zl.set(1,0),sd.set(1,1);let a=t.ray.intersectTriangle(jo,Zr,Jo,!1,qr);if(a===null&&($o(Zr.set(-.5,.5,0),qs,o,Ys,s,r),Zl.set(0,1),a=t.ray.intersectTriangle(jo,Jo,Zr,!1,qr),a===null))return;const l=t.ray.origin.distanceTo(qr);l<t.near||l>t.far||e.push({distance:l,point:qr.clone(),uv:Rn.getInterpolation(qr,jo,Zr,Jo,id,Zl,sd,new q),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function $o(i,t,e,n,s,r){Ks.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(Kr.x=r*Ks.x-s*Ks.y,Kr.y=s*Ks.x+r*Ks.y):Kr.copy(Ks),i.copy(t),i.x+=Kr.x,i.y+=Kr.y,i.applyMatrix4(rf)}class hh extends nn{constructor(t=null,e=1,n=1,s,r,o,a,l,c=Ye,d=Ye,f,h){super(null,o,a,l,c,d,s,r,f,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ci extends ke{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Zs=new fe,rd=new fe,Qo=[],od=new hs,_x=new fe,jr=new k,Jr=new fr;class xx extends k{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ci(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,_x)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new hs),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),od.copy(t.boundingBox).applyMatrix4(Zs),this.boundingBox.union(od)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new fr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Zs),Jr.copy(t.boundingSphere).applyMatrix4(Zs),this.boundingSphere.union(Jr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,o=t*r+1;for(let a=0;a<n.length;a++)n[a]=s[o+a]}raycast(t,e){const n=this.matrixWorld,s=this.count;if(jr.geometry=this.geometry,jr.material=this.material,jr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Jr.copy(this.boundingSphere),Jr.applyMatrix4(n),t.ray.intersectsSphere(Jr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Zs),rd.multiplyMatrices(n,Zs),jr.matrixWorld=rd,jr.raycast(t,Qo);for(let o=0,a=Qo.length;o<a;o++){const l=Qo[o];l.instanceId=r,l.object=this,e.push(l)}Qo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ci(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new hh(new Float32Array(s*this.count),s,this.count,eh,Sn));const r=this.morphTexture.source.data.data;let o=0;for(let c=0;c<n.length;c++)o+=n[c];const a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;r[l]=a,r.set(n,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class ga extends us{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ht(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ad=new fe,Kc=new ao,ta=new fr,ea=new T;class na extends De{constructor(t=new Ce,e=new ga){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ta.copy(n.boundingSphere),ta.applyMatrix4(s),ta.radius+=r,t.ray.intersectsSphere(ta)===!1)return;ad.copy(s).invert(),Kc.copy(t.ray).applyMatrix4(ad);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){const h=Math.max(0,o.start),u=Math.min(c.count,o.start+o.count);for(let g=h,_=u;g<_;g++){const m=c.getX(g);ea.fromBufferAttribute(f,m),ld(ea,m,l,s,t,e,this)}}else{const h=Math.max(0,o.start),u=Math.min(f.count,o.start+o.count);for(let g=h,_=u;g<_;g++)ea.fromBufferAttribute(f,g),ld(ea,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function ld(i,t,e,n,s,r,o){const a=Kc.distanceSqToPoint(i);if(a<e){const l=new T;Kc.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class jl extends nn{constructor(t,e,n,s,r,o,a,l,c){super(t,e,n,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class gi{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const r=n.length;let o;e?o=e:o=t*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=n[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(r-1);const d=n[s],h=n[s+1]-d,u=(o-d)/h;return(s+u)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new q:new T);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new T,s=[],r=[],o=[],a=new T,l=new fe;for(let u=0;u<=t;u++){const g=u/t;s[u]=this.getTangentAt(g,new T)}r[0]=new T,o[0]=new T;let c=Number.MAX_VALUE;const d=Math.abs(s[0].x),f=Math.abs(s[0].y),h=Math.abs(s[0].z);d<=c&&(c=d,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),h<=c&&n.set(0,0,1),a.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let u=1;u<=t;u++){if(r[u]=r[u-1].clone(),o[u]=o[u-1].clone(),a.crossVectors(s[u-1],s[u]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Be(s[u-1].dot(s[u]),-1,1));r[u].applyMatrix4(l.makeRotationAxis(a,g))}o[u].crossVectors(s[u],r[u])}if(e===!0){let u=Math.acos(Be(r[0].dot(r[t]),-1,1));u/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(u=-u);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],u*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class of extends gi{constructor(t=0,e=0,n=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new q){const n=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const d=Math.cos(this.aRotation),f=Math.sin(this.aRotation),h=l-this.aX,u=c-this.aY;l=h*d-u*f+this.aX,c=h*f+u*d+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class yx extends of{constructor(t,e,n,s,r,o){super(t,e,n,n,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function uh(){let i=0,t=0,e=0,n=0;function s(r,o,a,l){i=r,t=a,e=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,d,f){let h=(o-r)/c-(a-r)/(c+d)+(a-o)/d,u=(a-o)/d-(l-o)/(d+f)+(l-a)/f;h*=d,u*=d,s(o,a,h,u)},calc:function(r){const o=r*r,a=o*r;return i+t*r+e*o+n*a}}}const ia=new T,Jl=new uh,$l=new uh,Ql=new uh;class li extends gi{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new T){const n=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,d;this.closed||a>0?c=s[(a-1)%r]:(ia.subVectors(s[0],s[1]).add(s[0]),c=ia);const f=s[a%r],h=s[(a+1)%r];if(this.closed||a+2<r?d=s[(a+2)%r]:(ia.subVectors(s[r-1],s[r-2]).add(s[r-1]),d=ia),this.curveType==="centripetal"||this.curveType==="chordal"){const u=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(f),u),_=Math.pow(f.distanceToSquared(h),u),m=Math.pow(h.distanceToSquared(d),u);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Jl.initNonuniformCatmullRom(c.x,f.x,h.x,d.x,g,_,m),$l.initNonuniformCatmullRom(c.y,f.y,h.y,d.y,g,_,m),Ql.initNonuniformCatmullRom(c.z,f.z,h.z,d.z,g,_,m)}else this.curveType==="catmullrom"&&(Jl.initCatmullRom(c.x,f.x,h.x,d.x,this.tension),$l.initCatmullRom(c.y,f.y,h.y,d.y,this.tension),Ql.initCatmullRom(c.z,f.z,h.z,d.z,this.tension));return n.set(Jl.calc(l),$l.calc(l),Ql.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new T().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function cd(i,t,e,n,s){const r=(n-t)*.5,o=(s-e)*.5,a=i*i,l=i*a;return(2*e-2*n+r+o)*l+(-3*e+3*n-2*r-o)*a+r*i+e}function Mx(i,t){const e=1-i;return e*e*t}function Sx(i,t){return 2*(1-i)*i*t}function wx(i,t){return i*i*t}function so(i,t,e,n){return Mx(i,t)+Sx(i,e)+wx(i,n)}function Ex(i,t){const e=1-i;return e*e*e*t}function bx(i,t){const e=1-i;return 3*e*e*i*t}function Tx(i,t){return 3*(1-i)*i*i*t}function Ax(i,t){return i*i*i*t}function ro(i,t,e,n,s){return Ex(i,t)+bx(i,e)+Tx(i,n)+Ax(i,s)}class Cx extends gi{constructor(t=new q,e=new q,n=new q,s=new q){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new q){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ro(t,s.x,r.x,o.x,a.x),ro(t,s.y,r.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Rx extends gi{constructor(t=new T,e=new T,n=new T,s=new T){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(ro(t,s.x,r.x,o.x,a.x),ro(t,s.y,r.y,o.y,a.y),ro(t,s.z,r.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Px extends gi{constructor(t=new q,e=new q){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new q){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new q){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Lx extends gi{constructor(t=new T,e=new T){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new T){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new T){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Dx extends gi{constructor(t=new q,e=new q,n=new q){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new q){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(so(t,s.x,r.x,o.x),so(t,s.y,r.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class af extends gi{constructor(t=new T,e=new T,n=new T){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new T){const n=e,s=this.v0,r=this.v1,o=this.v2;return n.set(so(t,s.x,r.x,o.x),so(t,s.y,r.y,o.y),so(t,s.z,r.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Ix extends gi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new q){const n=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],d=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return n.set(cd(a,l.x,c.x,d.x,f.x),cd(a,l.y,c.y,d.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new q().fromArray(s))}return this}}var Ux=Object.freeze({__proto__:null,ArcCurve:yx,CatmullRomCurve3:li,CubicBezierCurve:Cx,CubicBezierCurve3:Rx,EllipseCurve:of,LineCurve:Px,LineCurve3:Lx,QuadraticBezierCurve:Dx,QuadraticBezierCurve3:af,SplineCurve:Ix});class Di extends Ce{constructor(t=[new q(0,-.5),new q(.5,0),new q(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=Be(s,0,Math.PI*2);const r=[],o=[],a=[],l=[],c=[],d=1/e,f=new T,h=new q,u=new T,g=new T,_=new T;let m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-m,u.z=p*0,_.copy(u),u.normalize(),l.push(u.x,u.y,u.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,u.x=p*1,u.y=-m,u.z=p*0,g.copy(u),u.x+=_.x,u.y+=_.y,u.z+=_.z,u.normalize(),l.push(u.x,u.y,u.z),_.copy(g)}for(let M=0;M<=e;M++){const x=n+M*d*s,b=Math.sin(x),I=Math.cos(x);for(let R=0;R<=t.length-1;R++){f.x=t[R].x*b,f.y=t[R].y,f.z=t[R].x*I,o.push(f.x,f.y,f.z),h.x=M/e,h.y=R/(t.length-1),a.push(h.x,h.y);const C=l[3*R+0]*b,D=l[3*R+1],L=l[3*R+0]*I;c.push(C,D,L)}}for(let M=0;M<e;M++)for(let x=0;x<t.length-1;x++){const b=x+M*t.length,I=b,R=b+t.length,C=b+t.length+1,D=b+1;r.push(I,R,D),r.push(C,D,R)}this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Di(t.points,t.segments,t.phiStart,t.phiLength)}}class dh extends Ce{constructor(t=1,e=32,n=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],l=[],c=new T,d=new q;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,h=3;f<=e;f++,h+=3){const u=n+f/e*s;c.x=t*Math.cos(u),c.y=t*Math.sin(u),o.push(c.x,c.y,c.z),a.push(0,0,1),d.x=(o[h]/t+1)/2,d.y=(o[h+1]/t+1)/2,l.push(d.x,d.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new ue(o,3)),this.setAttribute("normal",new ue(a,3)),this.setAttribute("uv",new ue(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new dh(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Te extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const d=[],f=[],h=[],u=[];let g=0;const _=[],m=n/2;let p=0;M(),o===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(d),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function M(){const b=new T,I=new T;let R=0;const C=(e-t)/n;for(let D=0;D<=r;D++){const L=[],v=D/r,S=v*(e-t)+t;for(let B=0;B<=s;B++){const z=B/s,K=z*l+a,tt=Math.sin(K),W=Math.cos(K);I.x=S*tt,I.y=-v*n+m,I.z=S*W,f.push(I.x,I.y,I.z),b.set(tt,C,W).normalize(),h.push(b.x,b.y,b.z),u.push(z,1-v),L.push(g++)}_.push(L)}for(let D=0;D<s;D++)for(let L=0;L<r;L++){const v=_[L][D],S=_[L+1][D],B=_[L+1][D+1],z=_[L][D+1];t>0&&(d.push(v,S,z),R+=3),e>0&&(d.push(S,B,z),R+=3)}c.addGroup(p,R,0),p+=R}function x(b){const I=g,R=new q,C=new T;let D=0;const L=b===!0?t:e,v=b===!0?1:-1;for(let B=1;B<=s;B++)f.push(0,m*v,0),h.push(0,v,0),u.push(.5,.5),g++;const S=g;for(let B=0;B<=s;B++){const K=B/s*l+a,tt=Math.cos(K),W=Math.sin(K);C.x=L*W,C.y=m*v,C.z=L*tt,f.push(C.x,C.y,C.z),h.push(0,v,0),R.x=tt*.5+.5,R.y=W*.5*v+.5,u.push(R.x,R.y),g++}for(let B=0;B<s;B++){const z=I+B,K=S+B;b===!0?d.push(K,K+1,z):d.push(K+1,K,z),D+=3}c.addGroup(p,D,b===!0?1:2),p+=D}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Te(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class wa extends Te{constructor(t=1,e=1,n=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,n,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new wa(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Ra extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const r=[],o=[];a(s),c(n),d(),this.setAttribute("position",new ue(r,3)),this.setAttribute("normal",new ue(r.slice(),3)),this.setAttribute("uv",new ue(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(M){const x=new T,b=new T,I=new T;for(let R=0;R<e.length;R+=3)u(e[R+0],x),u(e[R+1],b),u(e[R+2],I),l(x,b,I,M)}function l(M,x,b,I){const R=I+1,C=[];for(let D=0;D<=R;D++){C[D]=[];const L=M.clone().lerp(b,D/R),v=x.clone().lerp(b,D/R),S=R-D;for(let B=0;B<=S;B++)B===0&&D===R?C[D][B]=L:C[D][B]=L.clone().lerp(v,B/S)}for(let D=0;D<R;D++)for(let L=0;L<2*(R-D)-1;L++){const v=Math.floor(L/2);L%2===0?(h(C[D][v+1]),h(C[D+1][v]),h(C[D][v])):(h(C[D][v+1]),h(C[D+1][v+1]),h(C[D+1][v]))}}function c(M){const x=new T;for(let b=0;b<r.length;b+=3)x.x=r[b+0],x.y=r[b+1],x.z=r[b+2],x.normalize().multiplyScalar(M),r[b+0]=x.x,r[b+1]=x.y,r[b+2]=x.z}function d(){const M=new T;for(let x=0;x<r.length;x+=3){M.x=r[x+0],M.y=r[x+1],M.z=r[x+2];const b=m(M)/2/Math.PI+.5,I=p(M)/Math.PI+.5;o.push(b,1-I)}g(),f()}function f(){for(let M=0;M<o.length;M+=6){const x=o[M+0],b=o[M+2],I=o[M+4],R=Math.max(x,b,I),C=Math.min(x,b,I);R>.9&&C<.1&&(x<.2&&(o[M+0]+=1),b<.2&&(o[M+2]+=1),I<.2&&(o[M+4]+=1))}}function h(M){r.push(M.x,M.y,M.z)}function u(M,x){const b=M*3;x.x=t[b+0],x.y=t[b+1],x.z=t[b+2]}function g(){const M=new T,x=new T,b=new T,I=new T,R=new q,C=new q,D=new q;for(let L=0,v=0;L<r.length;L+=9,v+=6){M.set(r[L+0],r[L+1],r[L+2]),x.set(r[L+3],r[L+4],r[L+5]),b.set(r[L+6],r[L+7],r[L+8]),R.set(o[v+0],o[v+1]),C.set(o[v+2],o[v+3]),D.set(o[v+4],o[v+5]),I.copy(M).add(x).add(b).divideScalar(3);const S=m(I);_(R,v+0,M,S),_(C,v+2,x,S),_(D,v+4,b,S)}}function _(M,x,b,I){I<0&&M.x===1&&(o[x]=M.x-1),b.x===0&&b.z===0&&(o[x]=I/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ra(t.vertices,t.indices,t.radius,t.details)}}class fh extends Ra{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new fh(t.radius,t.detail)}}class ph extends Ra{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new ph(t.radius,t.detail)}}class Ae extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+a,Math.PI);let c=0;const d=[],f=new T,h=new T,u=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){const M=[],x=p/n;let b=0;p===0&&o===0?b=.5/e:p===n&&l===Math.PI&&(b=-.5/e);for(let I=0;I<=e;I++){const R=I/e;f.x=-t*Math.cos(s+R*r)*Math.sin(o+x*a),f.y=t*Math.cos(o+x*a),f.z=t*Math.sin(s+R*r)*Math.sin(o+x*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),_.push(h.x,h.y,h.z),m.push(R+b,1-x),M.push(c++)}d.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){const x=d[p][M+1],b=d[p][M],I=d[p+1][M],R=d[p+1][M+1];(p!==0||o>0)&&u.push(x,b,R),(p!==n-1||l<Math.PI)&&u.push(b,I,R)}this.setIndex(u),this.setAttribute("position",new ue(g,3)),this.setAttribute("normal",new ue(_,3)),this.setAttribute("uv",new ue(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ae(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Cn extends Ce{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);const o=[],a=[],l=[],c=[],d=new T,f=new T,h=new T;for(let u=0;u<=n;u++)for(let g=0;g<=s;g++){const _=g/s*r,m=u/n*Math.PI*2;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),a.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),h.subVectors(f,d).normalize(),l.push(h.x,h.y,h.z),c.push(g/s),c.push(u/n)}for(let u=1;u<=n;u++)for(let g=1;g<=s;g++){const _=(s+1)*u+g-1,m=(s+1)*(u-1)+g-1,p=(s+1)*(u-1)+g,M=(s+1)*u+g;o.push(_,m,M),o.push(m,p,M)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class Xn extends Ce{constructor(t=new af(new T(-1,-1,0),new T(-1,1,0),new T(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};const o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const a=new T,l=new T,c=new q;let d=new T;const f=[],h=[],u=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(h,3)),this.setAttribute("uv",new ue(u,2));function _(){for(let x=0;x<e;x++)m(x);m(r===!1?e:0),M(),p()}function m(x){d=t.getPointAt(x/e,d);const b=o.normals[x],I=o.binormals[x];for(let R=0;R<=s;R++){const C=R/s*Math.PI*2,D=Math.sin(C),L=-Math.cos(C);l.x=L*b.x+D*I.x,l.y=L*b.y+D*I.y,l.z=L*b.z+D*I.z,l.normalize(),h.push(l.x,l.y,l.z),a.x=d.x+n*l.x,a.y=d.y+n*l.y,a.z=d.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let x=1;x<=e;x++)for(let b=1;b<=s;b++){const I=(s+1)*(x-1)+(b-1),R=(s+1)*x+(b-1),C=(s+1)*x+b,D=(s+1)*(x-1)+b;g.push(I,R,D),g.push(R,C,D)}}function M(){for(let x=0;x<=e;x++)for(let b=0;b<=s;b++)c.x=x/e,c.y=b/s,u.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new Xn(new Ux[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class $t extends us{constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new Ht(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ht(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=kd,this.normalScale=new q(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Nx extends $t{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new q(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Be(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Ht(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Ht(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Ht(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class mh extends De{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ht(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Fx extends mh{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ht(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const tc=new fe,hd=new T,ud=new T;class lf{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new q(512,512),this.map=null,this.mapPass=null,this.matrix=new fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ah,this._frameExtents=new q(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;hd.setFromMatrixPosition(t.matrixWorld),e.position.copy(hd),ud.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ud),e.updateMatrixWorld(),tc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tc),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(tc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const dd=new fe,$r=new T,ec=new T;class Ox extends lf{constructor(){super(new yn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new q(4,2),this._viewportCount=6,this._viewports=[new Me(2,1,1,1),new Me(0,1,1,1),new Me(3,1,1,1),new Me(1,1,1,1),new Me(3,0,1,1),new Me(1,0,1,1)],this._cubeDirections=[new T(1,0,0),new T(-1,0,0),new T(0,0,1),new T(0,0,-1),new T(0,1,0),new T(0,-1,0)],this._cubeUps=[new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,1,0),new T(0,0,1),new T(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),$r.setFromMatrixPosition(t.matrixWorld),n.position.copy($r),ec.copy(n.position),ec.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(ec),n.updateMatrixWorld(),s.makeTranslation(-$r.x,-$r.y,-$r.z),dd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(dd)}}class fd extends mh{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new Ox}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class zx extends lf{constructor(){super(new lh(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class cf extends mh{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(De.DEFAULT_UP),this.updateMatrix(),this.target=new De,this.shadow=new zx}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class pd extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){const t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}}class Bx{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=md(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=md();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function md(){return performance.now()}const gd=new fe;class hf{constructor(t,e,n=0,s=1/0){this.ray=new ao(t,e),this.near=n,this.far=s,this.camera=null,this.layers=new oh,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gd),this}intersectObject(t,e=!0,n=[]){return Zc(t,this,n,e),n.sort(vd),n}intersectObjects(t,e=!0,n=[]){for(let s=0,r=t.length;s<r;s++)Zc(t[s],this,n,e);return n.sort(vd),n}}function vd(i,t){return i.distance-t.distance}function Zc(i,t,e,n){let s=!0;if(i.layers.test(t.layers)&&i.raycast(t,e)===!1&&(s=!1),s===!0&&n===!0){const r=i.children;for(let o=0,a=r.length;o<a;o++)Zc(r[o],t,e,!0)}}class _d{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(Be(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class kx extends cs{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Jc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Jc);const xd={type:"change"},gh={type:"start"},uf={type:"end"},sa=new ao,yd=new Li,Gx=Math.cos(70*t0.DEG2RAD),Oe=new T,pn=2*Math.PI,ye={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},nc=1e-6;class Vx extends kx{constructor(t,e=null){super(t,e),this.state=ye.NONE,this.enabled=!0,this.target=new T,this.cursor=new T,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:er.ROTATE,MIDDLE:er.DOLLY,RIGHT:er.PAN},this.touches={ONE:Js.ROTATE,TWO:Js.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new T,this._lastQuaternion=new ls,this._lastTargetPosition=new T,this._quat=new ls().setFromUnitVectors(t.up,new T(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _d,this._sphericalDelta=new _d,this._scale=1,this._panOffset=new T,this._rotateStart=new q,this._rotateEnd=new q,this._rotateDelta=new q,this._panStart=new q,this._panEnd=new q,this._panDelta=new q,this._dollyStart=new q,this._dollyEnd=new q,this._dollyDelta=new q,this._dollyDirection=new T,this._mouse=new q,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Wx.bind(this),this._onPointerDown=Hx.bind(this),this._onPointerUp=Xx.bind(this),this._onContextMenu=$x.bind(this),this._onMouseWheel=Kx.bind(this),this._onKeyDown=Zx.bind(this),this._onTouchStart=jx.bind(this),this._onTouchMove=Jx.bind(this),this._onMouseDown=Yx.bind(this),this._onMouseMove=qx.bind(this),this._interceptControlDown=Qx.bind(this),this._interceptControlUp=ty.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(xd),this.update(),this.state=ye.NONE}update(t=null){const e=this.object.position;Oe.copy(e).sub(this.target),Oe.applyQuaternion(this._quat),this._spherical.setFromVector3(Oe),this.autoRotate&&this.state===ye.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=pn:n>Math.PI&&(n-=pn),s<-Math.PI?s+=pn:s>Math.PI&&(s-=pn),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=o!=this._spherical.radius}if(Oe.setFromSpherical(this._spherical),Oe.applyQuaternion(this._quatInverse),e.copy(this.target).add(Oe),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const a=Oe.length();o=this._clampDistance(a*this._scale);const l=a-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const a=new T(this._mouse.x,this._mouse.y,0);a.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new T(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(a),this.object.updateMatrixWorld(),o=Oe.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(sa.origin.copy(this.object.position),sa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(sa.direction))<Gx?this.object.lookAt(this.target):(yd.setFromNormalAndCoplanarPoint(this.object.up,this.target),sa.intersectPlane(yd,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>nc||8*(1-this._lastQuaternion.dot(this.object.quaternion))>nc||this._lastTargetPosition.distanceToSquared(this.target)>nc?(this.dispatchEvent(xd),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?pn/60*this.autoRotateSpeed*t:pn/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){Oe.setFromMatrixColumn(e,0),Oe.multiplyScalar(-t),this._panOffset.add(Oe)}_panUp(t,e){this.screenSpacePanning===!0?Oe.setFromMatrixColumn(e,1):(Oe.setFromMatrixColumn(e,0),Oe.crossVectors(this.object.up,Oe)),Oe.multiplyScalar(t),this._panOffset.add(Oe)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Oe.copy(s).sub(this.target);let r=Oe.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/n.clientHeight,this.object.matrix),this._panUp(2*e*r/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,r=e-n.top,o=n.width,a=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(r/a)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-pn*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),r=.5*(t.pageY+n.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(pn*this._rotateDelta.x/e.clientHeight),this._rotateUp(pn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,a=(t.pageY+e.y)*.5;this._updateZoomParameters(o,a)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new q,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function Hx(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function Wx(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function Xx(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(uf),this.state=ye.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function Yx(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case er.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=ye.DOLLY;break;case er.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}break;case er.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=ye.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=ye.PAN}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(gh)}function qx(i){switch(this.state){case ye.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case ye.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case ye.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function Kx(i){this.enabled===!1||this.enableZoom===!1||this.state!==ye.NONE||(i.preventDefault(),this.dispatchEvent(gh),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(uf))}function Zx(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function jx(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Js.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=ye.TOUCH_ROTATE;break;case Js.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=ye.TOUCH_PAN;break;default:this.state=ye.NONE}break;case 2:switch(this.touches.TWO){case Js.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=ye.TOUCH_DOLLY_PAN;break;case Js.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=ye.TOUCH_DOLLY_ROTATE;break;default:this.state=ye.NONE}break;default:this.state=ye.NONE}this.state!==ye.NONE&&this.dispatchEvent(gh)}function Jx(i){switch(this._trackPointer(i),this.state){case ye.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case ye.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case ye.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case ye.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=ye.NONE}}function $x(i){this.enabled!==!1&&i.preventDefault()}function Qx(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function ty(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function df(i,t,e){const n=i+.31,s=i-.31,r=t-.16,o=e-.88,a=Math.sqrt(n*n+r*r*1.1+o*o),l=Math.sqrt(s*s+r*r*1.1+o*o),c=Math.min(a,l);if(c<.145)return 0;const d=.28+.72*no(.145,.25,c),f=i/1.25,h=(t-.04)*1.4,u=e-.96,g=Math.sqrt(f*f+h*h+u*u),_=.22+.78*no(.065,.16,g),m=no(-1.05,-.72,t),p=Math.min(Math.hypot(i+.56,t-.02,e-.68),Math.hypot(i-.56,t-.02,e-.68)),M=1+.22*(1-no(0,.42,p));return Math.max(0,Math.min(1.25,d*_*m*M))}function ff(i,t,e,n,s,r){let o=i*.25,a=-.85,l=(e-.15)*.25;const c=[[-.33,.17,.86],[.33,.17,.86]];for(let _=0;_<2;_++){const[m,p,M]=c[_],x=i-m,b=t-p,I=e-M,R=Math.sqrt(x*x+b*b+I*I)+1e-5;if(R<.48){const C=(1-R/.48)*.85;o+=x/R*C,a+=b/R*C*.6,l+=I/R*C*.3}}const d=o*n+a*s+l*r;let f=o-d*n,h=a-d*s,u=l-d*r;const g=Math.sqrt(f*f+h*h+u*u);return g>1e-5?(f/=g,h/=g,u/=g):(f=1,h=0,u=0),[f,h,u]}function no(i,t,e){const n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)}function ey(i,t,e){let n=i,s=t,r=e;const o=1+.22*Math.exp(-Math.pow((s+.24)/.55,2)),a=1+.14*Math.exp(-Math.pow((s+.05)/.38,2))*Math.max(0,r);if(n*=o*a,r*=.94+.12*Math.exp(-Math.pow((s+.22)/.6,2)),s*=.96,s<-.55){const C=(-.55-s)/.45;s=-.55-Math.tanh(C*1.15)*.32}const l=ra(-.46,.86,.06),c=ra(.46,.86,.06),d=Math.max(0,i*l[0]+t*l[1]+e*l[2]),f=Math.max(0,i*c[0]+t*c[1]+e*c[2]),h=Math.pow(Math.max(d,f),14)*.44;n+=i*h*.75,s+=t*h*1.15,r+=e*h*.55;const u=ra(-.94,-.08,.28),g=ra(.94,-.08,.28),_=Math.max(0,i*u[0]+t*u[1]+e*u[2]),m=Math.max(0,i*g[0]+t*g[1]+e*g[2]),p=Math.pow(Math.max(_,m),18)*.24;n+=i*p*1.1,s+=t*p*.6,r+=e*p*.9;const M=n+.33,x=n-.33,b=s-.17,I=r-.86,R=Math.min(Math.sqrt(M*M+b*b+I*I),Math.sqrt(x*x+b*b+I*I));if(R<.32){const C=(1-no(0,.32,R))*.065;r-=C}return[n,s,r]}function ra(i,t,e){const n=Math.sqrt(i*i+t*t+e*e)||1;return[i/n,t/n,e/n]}function ny(i=96,t=72){const e=new Ae(1,i,t),n=e.attributes.position,s=n.count;for(let l=0;l<s;l++){const c=n.getX(l),d=n.getY(l),f=n.getZ(l),[h,u,g]=ey(c,d,f);n.setXYZ(l,h,u,g)}e.computeVertexNormals();const r=e.attributes.normal,o=new Float32Array(s),a=new Float32Array(s*3);for(let l=0;l<s;l++){const c=n.getX(l),d=n.getY(l),f=n.getZ(l),h=r.getX(l),u=r.getY(l),g=r.getZ(l);o[l]=df(c,d,f);const[_,m,p]=ff(c,d,f,h,u,g);a[l*3]=_,a[l*3+1]=m,a[l*3+2]=p}return e.setAttribute("aFollicleMask",new ke(o,1)),e.setAttribute("aGroomTangent",new ke(a,3)),e}function iy(){const i=new ce;i.name="MochiPuffCreature";const t=ny(96,72),e=new $t({color:new Ht("#4a3248"),roughness:.78,metalness:.02}),n=new k(t,e);n.name="BlobBodyMesh",n.castShadow=!0,n.receiveShadow=!0,i.add(n);const s=new ce;s.name="FacialFeatures",i.add(s);const r=new Nx({color:new Ht("#120d1a"),roughness:.04,metalness:.05,clearcoat:1,clearcoatRoughness:.03,reflectivity:1}),o=new dn({color:new Ht("#3d285c")}),a=new dn({color:new Ht("#ffffff")}),l=new dn({color:new Ht("#ffe4f2")}),c=[],d=[-1,1];for(const lt of d){const ft=new ce;ft.position.set(lt*.31,.16,.94),ft.rotation.y=lt*.22,ft.rotation.x=-.06;const gt=new Ae(.17,32,24);gt.scale(.96,1.08,.68);const zt=new k(gt,r);ft.add(zt);const _t=new Ae(.12,24,16);_t.scale(.92,.95,.38);const P=new k(_t,o);P.position.set(0,-.02,.086),ft.add(P);const ae=new Ae(.045,16,12);ae.scale(1,1.18,.32);const Vt=new k(ae,a);Vt.position.set(-lt*.042,.052,.112),ft.add(Vt);const Gt=new Ae(.023,14,10);Gt.scale(1,1,.32);const Ct=new k(Gt,l);Ct.position.set(lt*.048,-.052,.11),ft.add(Ct),s.add(ft),c.push({pivot:ft,basePos:ft.position.clone(),catchlightMain:Vt,catchlightSub:Ct,side:lt})}const f=new dn({color:new Ht("#ff5c93"),transparent:!0,opacity:.55,depthWrite:!1});for(const lt of d){const ft=new Ae(.12,20,16);ft.scale(1.4,.75,.35);const gt=new k(ft,f);gt.position.set(lt*.49,0,.96),gt.rotation.y=lt*.34,gt.rotation.z=-lt*.1,s.add(gt)}const h=new dn({color:new Ht("#ff94b8")}),u=new Ae(.048,18,14);u.scale(1.3,.88,.75);const g=new k(u,h);g.position.set(0,.075,1.05),s.add(g);const _=new ce;_.name="MouthGroup",s.add(_);const m=new dn({color:new Ht("#3a102e")}),p=[];for(const lt of[-1,1]){const ft=new Cn(.046,.013,10,20,Math.PI*.92),gt=new k(ft,m);gt.name=lt<0?"MouthSmileLeft":"MouthSmileRight",gt.position.set(lt*.043,.035,1.045),gt.rotation.x=Math.PI+.15,gt.rotation.y=lt*.14,_.add(gt),p.push(gt)}const M=new ce;M.name="TalkingMouth",M.position.set(0,.012,1.036),M.visible=!1;const x=new dn({color:new Ht("#3d0b28")}),b=new Ae(.068,20,16);b.scale(1.15,.95,.42);const I=new k(b,x);I.name="MouthCavity",M.add(I);const R=new dn({color:new Ht("#ff7fa8")}),C=new Ae(.042,16,12);C.scale(1.1,.65,.4);const D=new k(C,R);D.name="MouthTongue",D.position.set(0,-.026,.018),M.add(D),_.add(M);const L={time:0,baseScale:1,baseX:0,baseY:0,baseZ:0,blinkTimer:0,nextBlink:2.8,boopImpulse:0,boopPhase:0,prevPosition:new T,velocity:new T,angularVelocity:new T,targetLook:new q(0,0),currentLook:new q(0,0),targetTalkLevel:0,currentTalkLevel:0,targetListenLevel:0,currentListenLevel:0,isListening:!1,isThinking:!1},v=new T(0,0,0),S=new T(0,0,0),B=new T(0,0,0);let z=!1,K=!1,tt=1,W=0,nt=0,N=0,ot=0,pt=0,Et=0;function Ut(lt,ft,gt=!0,zt=null){if(!lt)return;z=!0;const _t=L.baseScale,P=lt.y+.94*_t;if(L.targetLook.set(0,0),L.currentLook.set(0,0),Et=1.4,zt){const ae=zt.x-lt.x,Vt=zt.y-P,Gt=zt.z-lt.z,Ct=Math.max(.001,Math.hypot(ae,Gt));ot=Math.atan2(ae,Gt),pt=-Math.atan2(Vt,Ct)*.72,gt||(nt=ot,N=pt)}gt?(B.copy(v),S.set(lt.x,P,lt.z),tt=0,K=!0,W=Math.min(.65,Math.max(.18,B.distanceTo(S)*.22)),L.boopImpulse=.85,L.boopPhase=0):(v.set(lt.x,P,lt.z),S.copy(v),K=!1,tt=1)}function Wt(lt=!0){z=!1,ot=0,pt=0,Et=0,L.targetLook.set(0,0),L.currentLook.set(0,0);const ft=L.baseScale,gt=L.baseX||0,zt=L.baseZ||0,_t=-.94+.94*ft;lt?(B.copy(v),S.set(gt,_t,zt),tt=0,K=!0,W=Math.min(.55,Math.max(.18,B.distanceTo(S)*.22)),L.boopImpulse=.85,L.boopPhase=0):(v.set(gt,_t,zt),S.set(gt,_t,zt),B.set(gt,_t,zt),nt=0,N=0,K=!1,tt=1,L.boopImpulse=0,L.boopPhase=0)}function j(lt,ft=0,gt=0){const zt=Number.isFinite(lt)&&lt>0?lt:1,_t=Number.isFinite(ft)?ft:0,P=Number.isFinite(gt)?gt:0;L.baseScale=zt,L.baseX=_t,L.baseY=-.94*(1-zt),L.baseZ=P,z||(v.set(_t,-.94+.94*zt,P),S.copy(v),B.copy(v),nt=0,N=0,ot=0,pt=0)}function it(){L.boopImpulse=1,L.boopPhase=0}function mt(lt={}){typeof lt.speakingLevel=="number"&&(L.targetTalkLevel=Math.max(0,Math.min(1,lt.speakingLevel))),typeof lt.listeningLevel=="number"&&(L.targetListenLevel=Math.max(0,Math.min(1,lt.listeningLevel))),typeof lt.isListening=="boolean"&&(L.isListening=lt.isListening),typeof lt.isThinking=="boolean"&&(L.isThinking=lt.isThinking)}function ut(lt,ft,gt=null,zt=!1){const _t=Math.min(Math.max(lt,.001),.05);L.time+=_t,Et>0&&(Et=Math.max(0,Et-_t)),ft&&Et<=0?L.targetLook.set(ft.x*.35,ft.y*.25):Et>0&&L.targetLook.set(0,0),L.currentLook.lerp(L.targetLook,Math.min(1,_t*7.5)),L.boopImpulse>.001?(L.boopPhase+=_t*14,L.boopImpulse*=Math.exp(-_t*3.6)):L.boopImpulse=0;let P=0;if(K)if(tt+=_t*3.4,tt>=1)tt=1,K=!1,v.copy(S),it();else{const At=tt;v.lerpVectors(B,S,At),P=Math.sin(At*Math.PI)*W}if((z||zt)&&gt){const At=gt.x-v.x,ne=gt.y-v.y,U=gt.z-v.z,bt=Math.max(.001,Math.hypot(At,U));ot=Math.atan2(At,U),pt=-Math.atan2(ne,bt)*.72}else z||(ot=0,pt=0);const ae=Math.atan2(Math.sin(ot-nt),Math.cos(ot-nt));nt+=ae*Math.min(1,_t*12),N+=(pt-N)*Math.min(1,_t*12);const Vt=L.targetTalkLevel>L.currentTalkLevel?22:12;L.currentTalkLevel+=(L.targetTalkLevel-L.currentTalkLevel)*Math.min(1,_t*Vt),L.currentListenLevel+=(L.targetListenLevel-L.currentListenLevel)*Math.min(1,_t*12);const Gt=L.currentTalkLevel,Ct=L.isListening?.35+L.currentListenLevel*.65:0,Yt=L.baseScale,kt=Math.sin(L.time*2.3)*.035,A=z||zt?Et>0?0:.06:1,y=(Math.sin(L.time*1.35)*.06+L.currentLook.x*.15*A)*Yt,G=Gt*(.042+Math.abs(Math.sin(L.time*13))*.048),Q=(Math.sin(L.time*2.3)*.045+G+Math.abs(Math.sin(L.boopPhase))*L.boopImpulse*.32)*Yt,et=1+kt+Gt*(.055*Math.sin(L.time*15))+Math.cos(L.boopPhase*2)*L.boopImpulse*.14,$=i.position.x,Lt=i.position.y,dt=i.position.z,xt=i.rotation.z,Jt=i.rotation.y,rt=Ct*.11*Math.sin(L.time*1.7+.6),yt=L.isThinking?.12*Math.sin(L.time*3.1):0,Dt=-Gt*.065*Math.sin(L.time*11.5),Ft=Gt*.075*Math.sin(L.time*5.2);if(i.position.set(v.x+y,v.y+Q+P,v.z),i.scale.set(1/Math.sqrt(et)*Yt,et*Yt,1/Math.sqrt(et)*Yt),i.rotation.y=nt+L.currentLook.x*.38*A+Math.sin(L.time*.9)*(z?.03:.08)+Ft,i.rotation.x=N-L.currentLook.y*.22*A+Math.cos(L.time*1.8)*(z?.02:.04)+Dt,i.rotation.z=-(y/Yt)*.35+Math.sin(L.boopPhase)*L.boopImpulse*.18+rt+yt,Gt>.02){M.visible=!0;const At=.22+Gt*.95,ne=.62+Gt*.52;M.scale.set(ne,At,1),M.position.y=.015-Gt*.018;for(let U=0;U<p.length;U++)p[U].position.y=.035+Gt*.016}else{M.visible=!1;for(let At=0;At<p.length;At++)p[At].position.y=.035}f.opacity=.55+Gt*.25+Ct*.08,L.velocity.set((i.position.x-$)/(_t*Yt),(i.position.y-Lt)/(_t*Yt),(i.position.z-dt)/(_t*Yt)),L.angularVelocity.set(0,(i.rotation.y-Jt)/_t,(i.rotation.z-xt)/_t),L.blinkTimer+=_t;let ht=1;if(L.blinkTimer>L.nextBlink){const At=(L.blinkTimer-L.nextBlink)/.16;At<1?ht=Math.max(.08,Math.abs(Math.cos(At*Math.PI))):(L.blinkTimer=0,L.nextBlink=2.4+Math.random()*2.5)}L.boopImpulse>.25&&(ht=Math.min(ht,.18));const Zt=1+Ct*.06+Gt*.04;for(const At of c)At.pivot.scale.set(Zt,ht*Zt,1),At.catchlightMain.position.x=-At.side*.042+L.currentLook.x*.028,At.catchlightMain.position.y=.052+L.currentLook.y*.025}return{root:i,bodyMesh:n,bodyGeometry:t,faceGroup:s,skinMaterial:e,animState:L,setEnvironmentScale:j,triggerBoop:it,setSpeechState:mt,placeAt:Ut,resetPlacement:Wt,isPlaced:()=>z,getAnchorPosition:()=>v,update:ut}}const sy=new lh(-1,1,1,-1,0,1);class ry extends Ce{constructor(){super(),this.setAttribute("position",new ue([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new ue([0,2,0,0,2,0],2))}}const oy=new ry;class ay{constructor(t){this._mesh=new k(oy,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,sy)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class ly{constructor(t,e,n){this.variables=[],this.currentTextureIndex=0;let s=Sn;const r={passThruTexture:{value:null}},o=c(f(),r),a=new ay(o);this.setDataType=function(h){return s=h,this},this.addVariable=function(h,u,g){const _=this.createShaderMaterial(u),m={name:h,initialValueTexture:g,material:_,dependencies:null,renderTargets:[],wrapS:null,wrapT:null,minFilter:Ye,magFilter:Ye};return this.variables.push(m),m},this.setVariableDependencies=function(h,u){h.dependencies=u},this.init=function(){if(n.capabilities.maxVertexTextures===0)return"No support for vertex shader textures.";for(let h=0;h<this.variables.length;h++){const u=this.variables[h];u.renderTargets[0]=this.createRenderTarget(t,e,u.wrapS,u.wrapT,u.minFilter,u.magFilter),u.renderTargets[1]=this.createRenderTarget(t,e,u.wrapS,u.wrapT,u.minFilter,u.magFilter),this.renderTexture(u.initialValueTexture,u.renderTargets[0]),this.renderTexture(u.initialValueTexture,u.renderTargets[1]);const g=u.material,_=g.uniforms;if(u.dependencies!==null)for(let m=0;m<u.dependencies.length;m++){const p=u.dependencies[m];if(p.name!==u.name){let M=!1;for(let x=0;x<this.variables.length;x++)if(p.name===this.variables[x].name){M=!0;break}if(!M)return"Variable dependency not found. Variable="+u.name+", dependency="+p.name}_[p.name]={value:null},g.fragmentShader=`
uniform sampler2D `+p.name+`;
`+g.fragmentShader}}return this.currentTextureIndex=0,null},this.compute=function(){const h=this.currentTextureIndex,u=this.currentTextureIndex===0?1:0;for(let g=0,_=this.variables.length;g<_;g++){const m=this.variables[g];if(m.dependencies!==null){const p=m.material.uniforms;for(let M=0,x=m.dependencies.length;M<x;M++){const b=m.dependencies[M];p[b.name].value=b.renderTargets[h].texture}}this.doRenderTarget(m.material,m.renderTargets[u])}this.currentTextureIndex=u},this.getCurrentRenderTarget=function(h){return h.renderTargets[this.currentTextureIndex]},this.getAlternateRenderTarget=function(h){return h.renderTargets[this.currentTextureIndex===0?1:0]},this.dispose=function(){a.dispose();const h=this.variables;for(let u=0;u<h.length;u++){const g=h[u];g.initialValueTexture&&g.initialValueTexture.dispose();const _=g.renderTargets;for(let m=0;m<_.length;m++)_[m].dispose()}};function l(h){h.defines.resolution="vec2( "+t.toFixed(1)+", "+e.toFixed(1)+" )"}this.addResolutionDefine=l;function c(h,u){u=u||{};const g=new he({name:"GPUComputationShader",uniforms:u,vertexShader:d(),fragmentShader:h});return l(g),g}this.createShaderMaterial=c,this.createRenderTarget=function(h,u,g,_,m,p){return h=h||t,u=u||e,g=g||hi,_=_||hi,m=m||Ye,p=p||Ye,new Oi(h,u,{wrapS:g,wrapT:_,minFilter:m,magFilter:p,format:mn,type:s,depthBuffer:!1})},this.createTexture=function(){const h=new Float32Array(t*e*4),u=new hh(h,t,e,mn,Sn);return u.needsUpdate=!0,u},this.renderTexture=function(h,u){r.passThruTexture.value=h,this.doRenderTarget(o,u),r.passThruTexture.value=null},this.doRenderTarget=function(h,u){const g=n.getRenderTarget(),_=n.xr.enabled,m=n.shadowMap.autoUpdate;n.xr.enabled=!1,n.shadowMap.autoUpdate=!1,a.material=h,n.setRenderTarget(u),a.render(n),a.material=o,n.xr.enabled=_,n.shadowMap.autoUpdate=m,n.setRenderTarget(g)};function d(){return`void main()	{

	gl_Position = vec4( position, 1.0 );

}
`}function f(){return`uniform sampler2D passThruTexture;

void main() {

	vec2 uv = gl_FragCoord.xy / resolution.xy;

	gl_FragColor = texture2D( passThruTexture, uv );

}
`}}}const Md=128,cy=`
  uniform float uTime;
  uniform float uDelta;
  uniform float uStiffness;
  uniform float uDamping;
  uniform float uGravity;
  uniform float uWindStrength;
  uniform vec3 uCreatureVelocity;
  uniform vec3 uCreatureAngularVel;
  uniform vec3 uPointerLocalPos;
  uniform vec3 uPointerVelocity;
  uniform float uPointerActive;
  uniform float uBoopShockwave;

  // Compact 3D pseudo-curl turbulence for organic wind gusts
  vec3 windField(vec3 p, float t) {
    float wx = sin(p.y * 3.1 + t * 2.4) * cos(p.z * 2.7 + t * 1.9)
             + 0.5 * sin(p.z * 6.3 - t * 4.1);
    float wy = 0.35 * cos(p.x * 3.5 + t * 2.1) * sin(p.z * 2.9 + t * 1.7);
    float wz = cos(p.x * 2.8 - t * 2.2) * sin(p.y * 3.4 + t * 2.0);
    return vec3(wx, wy, wz);
  }

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;

    // Reconstruct spherical surface direction for this simulation texel
    float theta = (uv.x * 2.0 - 1.0) * 3.14159265;
    float phi = (1.0 - uv.y) * 3.14159265;
    vec3 surfNormal = normalize(vec3(
      sin(phi) * sin(theta),
      cos(phi),
      sin(phi) * cos(theta)
    ));

    vec4 posData = texture2D(texturePosition, uv);
    vec4 velData = texture2D(textureVelocity, uv);
    vec3 disp = posData.xyz;
    float combMemory = posData.w;
    vec3 vel = velData.xyz;

    float dt = clamp(uDelta, 0.001, 0.033);

    // 1. Hookean angular spring restoring force toward rest pose
    vec3 force = -uStiffness * disp;

    // 2. Tangential gravity droop (prevents hair from collapsing inward into the body)
    vec3 gravVec = vec3(0.0, -uGravity, 0.0);
    vec3 tangentGravity = gravVec - surfNormal * min(0.0, dot(gravVec, surfNormal));
    force += tangentGravity;

    // 3. Creature movement & rotational inertia (secondary motion follow-through)
    vec3 linearInertia = -uCreatureVelocity * 1.85;
    vec3 rotationalInertia = -cross(uCreatureAngularVel, surfNormal) * 2.2;
    force += linearInertia + rotationalInertia;

    // 4. Turbulent wind gusts
    vec3 wind = windField(surfNormal * 1.4, uTime) * uWindStrength;
    force += wind;

    // 5. Interactive pointer petting, parting, and combing
    if (uPointerActive > 0.5) {
      float dist = distance(surfNormal, normalize(uPointerLocalPos + vec3(0.0, 0.0, 1e-5)));
      if (dist < 0.55) {
        float falloff = pow(1.0 - dist / 0.55, 2.0);
        vec3 partDir = normalize(surfNormal - normalize(uPointerLocalPos) + vec3(0.0, 1e-4, 0.0));
        // Project parting & cursor velocity onto tangent plane
        vec3 strokeImpulse = uPointerVelocity * 2.8 + partDir * 3.4;
        strokeImpulse -= surfNormal * dot(strokeImpulse, surfNormal);
        force += strokeImpulse * falloff * 18.0;
      }
    }

    // 6. Click-to-boop radial shockwave ripple
    if (uBoopShockwave > 0.01) {
      float waveFront = (1.0 - uBoopShockwave) * 2.2;
      float dFront = abs(distance(surfNormal, vec3(0.0, 0.1, 0.98)) - waveFront);
      if (dFront < 0.35) {
        float ripple = (1.0 - dFront / 0.35) * uBoopShockwave;
        vec3 radial = normalize(surfNormal - vec3(0.0, 0.1, 0.98) + vec3(0.0, 1e-4, 0.0));
        force += radial * ripple * 22.0;
      }
    }

    // Semi-implicit Euler / Verlet velocity integration with exponential damping
    vel = (vel + force * dt) * exp(-uDamping * dt);

    // Clamp max velocity for guaranteed numerical stability
    float speed = length(vel);
    if (speed > 6.0) {
      vel = (vel / speed) * 6.0;
    }

    gl_FragColor = vec4(vel, combMemory);
  }
`,hy=`
  uniform float uDelta;
  uniform vec3 uPointerLocalPos;
  uniform float uPointerActive;

  void main() {
    vec2 uv = gl_FragCoord.xy / resolution.xy;
    float theta = (uv.x * 2.0 - 1.0) * 3.14159265;
    float phi = (1.0 - uv.y) * 3.14159265;
    vec3 surfNormal = normalize(vec3(
      sin(phi) * sin(theta),
      cos(phi),
      sin(phi) * cos(theta)
    ));

    vec4 posData = texture2D(texturePosition, uv);
    vec4 velData = texture2D(textureVelocity, uv);
    vec3 disp = posData.xyz;
    float combMemory = posData.w;
    vec3 vel = velData.xyz;

    float dt = clamp(uDelta, 0.001, 0.033);
    disp += vel * dt;

    // Prevent hair from penetrating inward along the surface normal
    float inward = dot(disp, surfNormal);
    if (inward < -0.15) {
      disp -= surfNormal * (inward + 0.15);
    }

    // Elastic length constraint (prevents infinite stretching under extreme forces)
    float maxDisp = 0.85;
    float dLen = length(disp);
    if (dLen > maxDisp) {
      disp = (disp / dLen) * maxDisp;
    }

    // Track recently petted/groomed regions in alpha channel for subtle sheen boost
    combMemory *= exp(-dt * 1.2);
    if (uPointerActive > 0.5) {
      float dist = distance(surfNormal, normalize(uPointerLocalPos + vec3(0.0, 0.0, 1e-5)));
      if (dist < 0.45) {
        combMemory = min(1.0, combMemory + (1.0 - dist / 0.45) * dt * 8.0);
      }
    }

    gl_FragColor = vec4(disp, combMemory);
  }
`;function uy(i){let t=null,e=null,n=null,s=null,r=!1;const o=new Float32Array(64);s=new hh(o,4,4,mn,Sn),s.needsUpdate=!0;try{t=new ly(Md,Md,i),i.capabilities.isWebGL2,t.setDataType(as);const l=t.createTexture(),c=t.createTexture();e=t.addVariable("texturePosition",hy,l),n=t.addVariable("textureVelocity",cy,c),t.setVariableDependencies(n,[e,n]),t.setVariableDependencies(e,[e,n]),n.material.uniforms.uTime={value:0},n.material.uniforms.uDelta={value:.016},n.material.uniforms.uStiffness={value:26},n.material.uniforms.uDamping={value:5.2},n.material.uniforms.uGravity={value:2.8},n.material.uniforms.uWindStrength={value:1.4},n.material.uniforms.uCreatureVelocity={value:new T},n.material.uniforms.uCreatureAngularVel={value:new T},n.material.uniforms.uPointerLocalPos={value:new T(0,0,1)},n.material.uniforms.uPointerVelocity={value:new T},n.material.uniforms.uPointerActive={value:0},n.material.uniforms.uBoopShockwave={value:0},e.material.uniforms.uDelta={value:.016},e.material.uniforms.uPointerLocalPos={value:new T(0,0,1)},e.material.uniforms.uPointerActive={value:0};const d=t.init();d===null?r=!0:console.warn("GPGPU fallback mode enabled:",d)}catch{console.warn("GPGPU initialization fell back to analytical shader physics")}function a({time:l,dt:c,windStrength:d,creatureVelocity:f,creatureAngularVel:h,pointerLocalPos:u,pointerVelocity:g,pointerActive:_,boopShockwave:m}){if(!r||!t)return s;const p=n.material.uniforms,M=e.material.uniforms;return p.uTime.value=l,p.uDelta.value=c,p.uWindStrength.value=d,p.uCreatureVelocity.value.copy(f),p.uCreatureAngularVel.value.copy(h),p.uPointerLocalPos.value.copy(u),p.uPointerVelocity.value.copy(g),p.uPointerActive.value=_?1:0,p.uBoopShockwave.value=m,M.uDelta.value=c,M.uPointerLocalPos.value.copy(u),M.uPointerActive.value=_?1:0,t.compute(),t.getCurrentRenderTarget(e).texture}return{step:a,get isGPGPUActive(){return r},get fallbackTexture(){return s}}}const pf=`
  uniform vec3 uBaseColor;
  uniform vec3 uTipColor;
  uniform float uRoughness;
  uniform float uSpecular;
  uniform float uFurDensity;
  uniform vec3 uKeyLightDir;
  uniform vec3 uKeyLightColor;
  uniform float uKeyLightIntensity;
  uniform vec3 uRimLightDir;
  uniform vec3 uRimLightColor;
  uniform float uRimIntensity;
  uniform float uAmbientIntensity;
  uniform vec3 uEnvSkyColor;
  uniform vec3 uEnvGroundColor;
  uniform float uEnvTintStrength;

  // Shift hair tangent along surface normal to model tilted cuticle scales (Marschner 2003)
  vec3 shiftTangent(vec3 T, vec3 N, float shift) {
    return normalize(T + N * shift);
  }

  // Anisotropic Kajiya-Kay / Marschner longitudinal specular lobe
  float hairSpecularLobe(vec3 T, vec3 N, vec3 V, vec3 L, float roughness) {
    vec3 H = normalize(L + V + vec3(1e-6, 1e-6, 1e-6));
    float dotTH = clamp(dot(T, H), -1.0, 1.0);
    float sinTH = sqrt(max(1e-5, 1.0 - dotTH * dotTH));
    float hemiVis = smoothstep(-0.25, 0.15, dot(N, L));
    // Map physical roughness [0.05..0.95] to longitudinal exponent [220..10]
    float exponent = mix(220.0, 10.0, clamp(roughness * roughness, 0.0, 1.0));
    // Energy-conserving normalization factor
    float normFactor = (exponent + 2.0) / 8.0;
    return hemiVis * pow(sinTH, exponent) * normFactor * 0.095;
  }

  // Evaluate complete Physical Hair Shading (R + TRT + TT + Beer-Lambert Deep Shadow + Follicle AO)
  vec3 evaluatePhysicalHairShading(
    vec3 worldPos,
    vec3 surfNormal,
    vec3 hairTangent,
    float h,
    float strandSeed,
    float combMemory
  ) {
    vec3 N = normalize(surfNormal);
    vec3 T = normalize(hairTangent);
    vec3 V = normalize(cameraPosition - worldPos);
    vec3 L = normalize(uKeyLightDir);
    vec3 Lrim = normalize(uRimLightDir);

    // 1. Root-to-Tip Melanin / Pigment Gradient with per-strand micro-variation
    float rootTipMix = smoothstep(0.05, 0.92, pow(h, 0.82));
    vec3 strandTint = mix(vec3(0.92), vec3(1.08), fract(strandSeed * 13.37));
    vec3 albedo = mix(uBaseColor, uTipColor, rootTipMix) * strandTint;

    // 2. Follicle Ambient Occlusion (deep warm occlusion near skin roots)
    float follicleAO = mix(0.22, 1.0, pow(clamp(h, 0.0, 1.0), 0.72));

    // 3. Beer-Lambert Volumetric Hair Self-Shadowing (optical depth through coat)
    float NdotL = dot(N, L);
    float opticalDepth = (1.0 - h) * (0.45 + 0.55 * uFurDensity) / max(0.22, NdotL * 0.5 + 0.55);
    float deepShadow = exp(-opticalDepth * 1.45);
    float wrapDiffuse = clamp((NdotL + 0.45) / 1.45, 0.0, 1.0);

    // 4. Primary Specular Lobe (R): Cuticle surface reflection shifted toward root (-0.16 rad)
    float sheenBoost = 1.0 + combMemory * 0.35;
    vec3 tPrimary = shiftTangent(T, N, -0.16 + (strandSeed - 0.5) * 0.05);
    float specR = hairSpecularLobe(tPrimary, N, V, L, uRoughness) * uSpecular * sheenBoost;
    vec3 colorR = specR * uKeyLightColor * mix(vec3(1.0), albedo, 0.15);

    // 5. Secondary Specular Lobe (TRT): Internal reflection shifted toward tip (+0.24 rad), tinted by pigment
    vec3 tSecondary = shiftTangent(T, N, 0.24 + (strandSeed - 0.5) * 0.08);
    float glint = 0.75 + 0.5 * sin(strandSeed * 62.83);
    float specTRT = hairSpecularLobe(tSecondary, N, V, L, min(1.0, uRoughness * 1.35)) * uSpecular * 0.85 * glint;
    vec3 colorTRT = specTRT * mix(albedo, uTipColor, 0.65) * uKeyLightColor * 1.65;

    // 6. Forward Subsurface Scattering / Transmission Lobe (TT) from Key + Rim Backlights
    float forwardKey = pow(clamp(dot(V, -L + N * 0.35), 0.0, 1.0), 3.2);
    float forwardRim = pow(clamp(dot(V, -Lrim + N * 0.4), 0.0, 1.0), 2.4);
    float fresnelRim = pow(1.0 - max(0.0, dot(N, V)), 2.6);
    vec3 scatterTT = (
      forwardKey * uKeyLightColor * 0.38 +
      (forwardRim * 0.75 + fresnelRim * 0.65) * uRimLightColor * uRimIntensity
    ) * mix(uBaseColor, uTipColor, 0.75) * (0.35 + 0.65 * h);

    // 7. Soft Hemisphere Studio & 3D Environment Fill Lighting
    vec3 baseSkyColor = mix(uTipColor, vec3(0.88, 0.92, 1.0), 0.65);
    vec3 baseGroundColor = uBaseColor * 0.38;
    vec3 skyColor = mix(baseSkyColor, uEnvSkyColor, uEnvTintStrength);
    vec3 groundColor = mix(baseGroundColor, uEnvGroundColor, uEnvTintStrength);
    vec3 hemiFill = mix(groundColor, skyColor, N.y * 0.5 + 0.5) * uAmbientIntensity;

    // Combine all physical lobes while preserving intrinsic fur pigment hue in linear space
    vec3 balancedKeyTint = mix(vec3(1.0), uKeyLightColor, 0.58);
    vec3 directDiffuse = albedo * balancedKeyTint * uKeyLightIntensity * wrapDiffuse * deepShadow;
    vec3 directSpec = (colorR + colorTRT) * uKeyLightIntensity * deepShadow * (0.25 + 0.75 * h);
    vec3 ambientTerm = albedo * hemiFill * follicleAO;

    return directDiffuse + directSpec + scatterTT + ambientTerm;
  }
`,dy=`
  attribute float aFollicleMask;
  attribute vec3 aGroomTangent;
  attribute float aShellIndex;

  uniform sampler2D uPhysicsTex;
  uniform float uFurLength;
  uniform float uClumping;
  uniform float uCurliness;
  uniform float uTime;
  uniform float uWindStrength;
  uniform vec3 uPointerLocalPos;
  uniform float uPointerActive;
  uniform float uGpuFurMode;
  uniform float uShellCountScale;
  uniform vec3 uWebGLInertia;
  uniform float uBoopShockwave;

  varying float vLayerHeight;
  varying float vFollicleMask;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;
  varying vec3 vSurfNormal;
  varying vec3 vHairTangent;
  varying float vCombMemory;

  vec2 normalToSphericalUV(vec3 n) {
    vec3 d = normalize(n);
    float u = atan(d.x, d.z) / (2.0 * 3.14159265) + 0.5;
    float v = 1.0 - acos(clamp(d.y, -1.0, 1.0)) / 3.14159265;
    return vec2(u, v);
  }

  void main() {
    float h = clamp(aShellIndex * uShellCountScale, 0.0, 1.0);
    vLayerHeight = h;
    vFollicleMask = aFollicleMask;
    vLocalPos = position;

    vec3 localNormal = normalize(normal);
    vec3 groomDir = normalize(aGroomTangent);
    vec3 sideDir = normalize(cross(localNormal, groomDir) + vec3(1e-4, 0.0, 0.0));

    // Sample GPGPU ping-pong Verlet displacement texture (or analytical WebGL spring inertia when GPU Fur is off)
    vec3 gpuDisp = vec3(0.0);
    vCombMemory = 0.0;
    if (uGpuFurMode > 0.5) {
      vec2 simUV = normalToSphericalUV(localNormal);
      vec4 gpgpuData = texture2D(uPhysicsTex, simUV);
      gpuDisp = gpgpuData.xyz;
      vCombMemory = gpgpuData.w;
    } else {
      vec3 tangInertia = uWebGLInertia - localNormal * min(0.0, dot(uWebGLInertia, localNormal));
      gpuDisp = tangInertia;
      if (uBoopShockwave > 0.01) {
        float waveFront = (1.0 - uBoopShockwave) * 2.2;
        float dFront = abs(distance(localNormal, vec3(0.0, 0.1, 0.98)) - waveFront);
        if (dFront < 0.38) {
          float ripple = (1.0 - dFront / 0.38) * uBoopShockwave;
          vec3 radial = normalize(localNormal - vec3(0.0, 0.1, 0.98) + vec3(0.0, 1e-4, 0.0));
          gpuDisp += radial * ripple * 0.65;
        }
      }
      if (uPointerActive > 0.5) {
        float pDist = distance(position, uPointerLocalPos);
        if (pDist < 0.45) {
          vCombMemory = (1.0 - pDist / 0.45) * 0.65;
        }
      }
    }

    // Analytical high-frequency wind & pointer fallback blend
    float bendFactor = pow(h, 1.55);
    vec3 windWave = vec3(
      sin(position.y * 4.2 + uTime * 2.6) * 0.08,
      cos(position.x * 3.8 + uTime * 2.1) * 0.04,
      cos(position.z * 4.0 - uTime * 2.4) * 0.08
    ) * uWindStrength;

    // Interactive pointer parting in vertex space for crisp local response
    vec3 pointerPush = vec3(0.0);
    if (uPointerActive > 0.5) {
      float pDist = distance(position, uPointerLocalPos);
      if (pDist < 0.55) {
        vec3 away = normalize(position - uPointerLocalPos + vec3(0.0, 1e-4, 0.0));
        away -= localNormal * dot(away, localNormal);
        pointerPush = away * pow(1.0 - pDist / 0.55, 1.8) * 0.35;
      }
    }

    float effectiveLen = uFurLength * aFollicleMask;

    // Spatially coherent smooth wave/curl field shared across adjacent locks
    float lockPhase = dot(position, vec3(5.4, 6.2, 5.0));
    float curlFreq = mix(3.2, 7.8, uCurliness);
    float wavePhase = h * curlFreq + lockPhase;
    float smoothEnv = h * h * (3.0 - 2.0 * h);
    float waveAmp = uCurliness * effectiveLen * 0.28 * smoothEnv;
    vec3 waveOffset = (sideDir * sin(wavePhase) + groomDir * (cos(wavePhase) - 1.0) * 0.55) * waveAmp;
    vec3 waveTangent = (sideDir * cos(wavePhase) - groomDir * sin(wavePhase) * 0.55) * (waveAmp * curlFreq);

    vec3 totalOffset =
      localNormal * (h * effectiveLen) +
      groomDir * (bendFactor * effectiveLen * (0.28 + 0.18 * uClumping)) +
      waveOffset +
      (gpuDisp * 0.42 + windWave + pointerPush) * bendFactor * effectiveLen;

    vec3 displacedLocal = position + totalOffset;
    vec4 worldPosition = modelMatrix * vec4(displacedLocal, 1.0);
    vWorldPos = worldPosition.xyz;

    vSurfNormal = normalize(mat3(modelMatrix) * localNormal);
    // Instantaneous tangent along the curved & wavy hair trajectory (dPos/dh)
    vec3 localHairDir = normalize(
      localNormal * effectiveLen +
      groomDir * (1.55 * pow(max(0.05, h), 0.55) * effectiveLen * 0.35) +
      waveTangent +
      (gpuDisp * 0.42 + windWave + pointerPush) * 1.55 * pow(max(0.05, h), 0.55)
    );
    vHairTangent = normalize(mat3(modelMatrix) * localHairDir);

    gl_Position = projectionMatrix * viewMatrix * worldPosition;
  }
`,fy=`
  ${pf}

  uniform float uClumping;
  uniform float uCurliness;
  uniform float uGpuFurMode;

  varying float vLayerHeight;
  varying float vFollicleMask;
  varying vec3 vLocalPos;
  varying vec3 vWorldPos;
  varying vec3 vSurfNormal;
  varying vec3 vHairTangent;
  varying float vCombMemory;

  // Continuous 2D Octahedral Surface UV (eliminates 3D Z-plane contour rings and voxel slicing)
  vec2 octahedralUV(vec3 n) {
    vec3 d = n / (abs(n.x) + abs(n.y) + abs(n.z) + 1e-6);
    vec2 oct = d.y >= 0.0
      ? d.xz
      : (1.0 - abs(d.zx)) * vec2(d.x >= 0.0 ? 1.0 : -1.0, d.z >= 0.0 ? 1.0 : -1.0);
    return oct * 0.5 + 0.5;
  }

  vec3 hash23(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(443.897, 441.423, 437.195));
    p3 += dot(p3, p3.yzx + 19.19);
    return fract((p3.xxz + p3.yxx) * p3.zyx);
  }

  void main() {
    if (vFollicleMask < 0.04) {
      discard;
    }

    // 2D surface-locked follicle coordinates (no 3D Cartesian Z-slicing or contour bands)
    float gridScale = mix(52.0, 96.0, clamp(uFurDensity, 0.0, 1.0));
    vec2 baseUV = octahedralUV(normalize(vLocalPos));
    vec2 warpedUV = baseUV + 0.008 * sin(baseUV.yx * 28.0);
    vec2 sampleUV = warpedUV * gridScale;

    // Clumping: pull 2D surface coordinates toward macro-tuft centers as h -> 1
    vec2 clumpGrid = warpedUV * (gridScale * 0.24);
    vec2 clumpFract = fract(clumpGrid) - 0.5;
    sampleUV -= clumpFract * (vLayerHeight * uClumping * 1.65);

    vec2 cellId = floor(sampleUV);
    vec2 cellLocal = fract(sampleUV) - 0.5;
    vec3 rand = hash23(cellId);

    // Smooth per-fiber height taper instead of binary salt-and-pepper cell holes
    float densityFactor = clamp(uFurDensity * 1.08, 0.22, 1.0) * clamp(vFollicleMask * 1.15, 0.0, 1.0);
    float fiberMaxH = mix(0.32, 1.0, rand.z) * densityFactor;
    if (vLayerHeight > fiberMaxH) {
      discard;
    }

    // Gentle helical offset inside each 2D surface cell
    float curlFreq = mix(3.2, 7.8, uCurliness);
    float curlAngle = vLayerHeight * curlFreq + rand.x * 6.28318;
    float smoothEnv = vLayerHeight * vLayerHeight * (3.0 - 2.0 * vLayerHeight);
    float curlRadius = (0.03 * uClumping + 0.12 * uCurliness) * smoothEnv;
    vec2 strandCenter = (rand.xy - 0.5) * 0.22 + vec2(cos(curlAngle), sin(curlAngle)) * curlRadius;
    float distToAxis = length(cellLocal - strandCenter);

    // Conical hair profile tapering smoothly from plush solid undercoat to fine tip
    float normH = clamp(vLayerHeight / max(0.15, fiberMaxH), 0.0, 1.0);
    float maxRadius = 0.62 * (1.0 - pow(normH, 1.25));
    if (distToAxis > maxRadius) {
      discard;
    }

    vec3 color = evaluatePhysicalHairShading(
      vWorldPos,
      vSurfNormal,
      vHairTangent,
      vLayerHeight,
      rand.x,
      vCombMemory
    );

    gl_FragColor = vec4(color, 1.0);
  }
`,py=`
  attribute vec3 aRootPos;
  attribute vec3 aRootNormal;
  attribute vec3 aGroomDir;
  attribute vec3 aClumpOffset;
  attribute float aStrandSeed;
  attribute float aMaskValue;

  uniform sampler2D uPhysicsTex;
  uniform float uFurLength;
  uniform float uFurDensity;
  uniform float uClumping;
  uniform float uCurliness;
  uniform float uTime;
  uniform float uWindStrength;
  uniform vec3 uPointerLocalPos;
  uniform float uPointerActive;
  uniform float uGpuFurMode;
  uniform vec3 uWebGLInertia;
  uniform float uBoopShockwave;

  varying float vHeight;
  varying float vRibbonU;
  varying float vStrandSeed;
  varying vec3 vWorldPos;
  varying vec3 vSurfNormal;
  varying vec3 vHairTangent;
  varying float vCombMemory;

  vec2 normalToSphericalUV(vec3 n) {
    vec3 d = normalize(n);
    float u = atan(d.x, d.z) / (2.0 * 3.14159265) + 0.5;
    float v = 1.0 - acos(clamp(d.y, -1.0, 1.0)) / 3.14159265;
    return vec2(u, v);
  }

  void main() {
    float h = position.y; // [0..1] along the 20-segment smooth curve
    vHeight = h;
    vRibbonU = position.x; // [-1..1] across ribbon width
    vStrandSeed = aStrandSeed;

    // Density culling in vertex shader (collapse inactive strands to zero area)
    if (aStrandSeed > uFurDensity || aMaskValue < 0.05) {
      gl_Position = vec4(2.0, 2.0, 2.0, 0.0);
      return;
    }

    vec3 N = normalize(aRootNormal);
    vec3 G = normalize(aGroomDir);
    vec3 sideVec = normalize(cross(N, G) + vec3(1e-4, 0.0, 0.0));

    // Sample GPGPU Verlet texture in GPU Fur mode, or analytical WebGL spring inertia in default WebGL mode
    vec3 gpuDisp = vec3(0.0);
    vCombMemory = 0.0;
    if (uGpuFurMode > 0.5) {
      vec2 simUV = normalToSphericalUV(N);
      vec4 gpgpuData = texture2D(uPhysicsTex, simUV);
      gpuDisp = gpgpuData.xyz;
      vCombMemory = gpgpuData.w;
    } else {
      gpuDisp = uWebGLInertia - N * min(0.0, dot(uWebGLInertia, N));
      if (uBoopShockwave > 0.01) {
        float waveFront = (1.0 - uBoopShockwave) * 2.2;
        float dFront = abs(distance(N, vec3(0.0, 0.1, 0.98)) - waveFront);
        if (dFront < 0.38) {
          float ripple = (1.0 - dFront / 0.38) * uBoopShockwave;
          vec3 radial = normalize(N - vec3(0.0, 0.1, 0.98) + vec3(0.0, 1e-4, 0.0));
          gpuDisp += radial * ripple * 0.65;
        }
      }
      if (uPointerActive > 0.5) {
        float pDist = distance(aRootPos, uPointerLocalPos);
        if (pDist < 0.45) {
          vCombMemory = (1.0 - pDist / 0.45) * 0.65;
        }
      }
    }

    float lenVariation = 0.82 + 0.36 * fract(aStrandSeed * 17.31);
    float totalLen = uFurLength * aMaskValue * lenVariation * 1.15;

    // Smooth cantilever bend along the hair shaft
    float bend = pow(h, 1.55);
    float smoothEnv = h * h * (3.0 - 2.0 * h);

    vec3 windWave = vec3(
      sin(aRootPos.y * 4.4 + uTime * 2.7 + aStrandSeed * 3.14) * 0.08,
      cos(aRootPos.x * 3.9 + uTime * 2.2) * 0.04,
      cos(aRootPos.z * 4.1 - uTime * 2.5 + aStrandSeed * 3.14) * 0.08
    ) * uWindStrength;

    vec3 pointerPush = vec3(0.0);
    if (uPointerActive > 0.5) {
      float pDist = distance(aRootPos, uPointerLocalPos);
      if (pDist < 0.58) {
        vec3 away = normalize(aRootPos - uPointerLocalPos + vec3(0.0, 1e-4, 0.0));
        away -= N * dot(away, N);
        pointerPush = away * pow(1.0 - pDist / 0.58, 1.8) * 0.42;
      }
    }

    // Spatially coherent lock phase so neighboring strands wave & curl together smoothly
    vec3 tuftAnchor = aRootPos + aClumpOffset;
    float coherentPhase = dot(tuftAnchor, vec3(5.4, 6.2, 5.0)) + (fract(aStrandSeed * 43.17) - 0.5) * 0.65;
    float curlFreq = mix(3.2, 8.2, uCurliness);
    float spiralAngle = h * curlFreq + coherentPhase;

    // Zero offset at root (h=0) via smoothEnv, building into soft S-waves & ringlets
    float curlAmp = uCurliness * totalLen * 0.34 * smoothEnv;
    vec3 curlOffset =
      sideVec * (sin(spiralAngle) - sin(coherentPhase)) * curlAmp +
      G * (cos(spiralAngle) - cos(coherentPhase)) * (curlAmp * 0.65);

    // Exact analytical derivative d(curlOffset)/dh for smooth tangent & specular continuity
    vec3 curlTangent =
      (sideVec * cos(spiralAngle) - G * sin(spiralAngle) * 0.65) * (curlAmp * curlFreq);

    vec3 clumpPull = aClumpOffset * (smoothEnv * uClumping * totalLen * 0.68);

    vec3 spineLocal =
      aRootPos +
      N * (h * totalLen) +
      G * (bend * totalLen * 0.34) +
      clumpPull +
      curlOffset +
      (gpuDisp * 0.48 + windWave + pointerPush) * bend * totalLen;

    vec3 localTangent = normalize(
      N * totalLen +
      G * (1.55 * pow(max(0.05, h), 0.55) * totalLen * 0.34) +
      clumpPull * 1.15 +
      curlTangent +
      (gpuDisp * 0.48 + windWave + pointerPush) * 1.55 * pow(max(0.05, h), 0.55)
    );

    vec3 worldSpine = (modelMatrix * vec4(spineLocal, 1.0)).xyz;
    vec3 worldTangent = normalize(mat3(modelMatrix) * localTangent);
    vSurfNormal = normalize(mat3(modelMatrix) * N);
    vHairTangent = worldTangent;

    // Camera-facing cylindrical ribbon billboarding (eliminates twisted/flat polygon kinks!)
    vec3 viewDir = normalize(cameraPosition - worldSpine);
    vec3 billboardRight = normalize(cross(worldTangent, viewDir) + vec3(1e-5, 0.0, 0.0));

    // Taper strand ribbon width smoothly from root to fine tip (scaled by modelMatrix scale)
    // In WebGL mode (fewer instances), slightly wider plush ribbons ensure 100% seamless coat coverage
    float modelScale = length(modelMatrix[0].xyz);
    float modeWidthBoost = mix(1.38, 1.0, uGpuFurMode);
    float baseWidth = 0.0145 * modeWidthBoost * (0.82 + 0.38 * (1.0 - uFurDensity)) * modelScale;
    float width = baseWidth * (1.0 - pow(h, 1.35));

    vec3 finalWorld = worldSpine + billboardRight * (position.x * width);
    vWorldPos = finalWorld;

    gl_Position = projectionMatrix * viewMatrix * vec4(finalWorld, 1.0);
  }
`,my=`
  ${pf}

  varying float vHeight;
  varying float vRibbonU;
  varying float vStrandSeed;
  varying vec3 vWorldPos;
  varying vec3 vSurfNormal;
  varying vec3 vHairTangent;
  varying float vCombMemory;

  void main() {
    vec3 color = evaluatePhysicalHairShading(
      vWorldPos,
      vSurfNormal,
      vHairTangent,
      vHeight,
      vStrandSeed,
      vCombMemory
    );

    // Cylindrical cross-strand shading across the geometrically tapered 3D ribbon
    // Rely on geometric ribbon tapering + hardware MSAA instead of unsorted alpha-depth blending
    // so front strands never punch dark background-blended Z-buffer holes into behind strands!
    float radialDist = abs(vRibbonU);
    float cylinderRoundness = sqrt(max(0.18, 1.0 - radialDist * radialDist * 0.82));
    color *= (0.82 + 0.24 * cylinderRoundness);

    gl_FragColor = vec4(color, 1.0);
  }
`,ts=64,oa=32,ic=26e3,Nn=6e4;function gy(i=20){const t=[],e=[];for(let s=0;s<=i;s++){const r=s/i;t.push(-1,r,0),t.push(1,r,0)}for(let s=0;s<i;s++){const r=s*2,o=r+2;e.push(r,r+1,o),e.push(r+1,o+1,o)}const n=new Ce;return n.setAttribute("position",new ue(t,3)),n.setIndex(e),n}function vy(i,t){let e=t.gpuFurEnabled!==void 0?!!t.gpuFurEnabled:!0;const n={uPhysicsTex:{value:null},uFurLength:{value:t.furLength},uFurDensity:{value:t.furDensity},uClumping:{value:t.clumping},uCurliness:{value:t.curliness??.32},uBaseColor:{value:new Ht(t.baseColor)},uTipColor:{value:new Ht(t.tipColor)},uRoughness:{value:t.roughness},uSpecular:{value:t.specular},uKeyLightDir:{value:new T(.6,.8,.7).normalize()},uKeyLightColor:{value:new Ht("#fff7ed")},uKeyLightIntensity:{value:t.lightIntensity},uRimLightDir:{value:new T(-.6,.4,-.85).normalize()},uRimLightColor:{value:new Ht("#c4b5fd")},uRimIntensity:{value:t.rimIntensity},uAmbientIntensity:{value:.62},uEnvSkyColor:{value:new Ht("#f5d0fe")},uEnvGroundColor:{value:new Ht("#1e1b4b")},uEnvTintStrength:{value:0},uTime:{value:0},uWindStrength:{value:t.windStrength},uPointerLocalPos:{value:new T(0,0,2)},uPointerActive:{value:0},uGpuFurMode:{value:e?1:0},uShellCountScale:{value:e?1:ts/oa},uWebGLInertia:{value:new T(0,0,0)},uBoopShockwave:{value:0}},s=new pd;s.index=i.index,s.attributes.position=i.attributes.position,s.attributes.normal=i.attributes.normal,s.attributes.uv=i.attributes.uv,s.attributes.aFollicleMask=i.attributes.aFollicleMask,s.attributes.aGroomTangent=i.attributes.aGroomTangent;const r=new Float32Array(ts);for(let Ut=0;Ut<ts;Ut++)r[Ut]=(Ut+1)/ts;s.setAttribute("aShellIndex",new ci(r,1)),s.instanceCount=e?ts:oa;const o=new he({vertexShader:dy,fragmentShader:fy,uniforms:n,transparent:!1,depthWrite:!0,side:pi}),a=new k(s,o);a.name="GPUFurShells64",a.frustumCulled=!1,a.renderOrder=1;const l=gy(20),c=new pd;c.index=l.index,c.attributes.position=l.attributes.position;const d=i.attributes.position,f=i.attributes.normal,h=i.index,u=h.count/3,g=new Float32Array(u),_=new T,m=new T,p=new T,M=new T,x=new T,b=new T;let I=0;for(let Ut=0;Ut<u;Ut++){const Wt=h.getX(Ut*3),j=h.getX(Ut*3+1),it=h.getX(Ut*3+2);_.fromBufferAttribute(d,Wt),m.fromBufferAttribute(d,j),p.fromBufferAttribute(d,it),M.subVectors(m,_),x.subVectors(p,_);const mt=b.crossVectors(M,x).length()*.5;I+=mt,g[Ut]=I}const R=420,C=new Float32Array(R*3);for(let Ut=0;Ut<R;Ut++){const Wt=(Ut+.5)/R*I;let j=0,it=u-1;for(;j<it;){const ut=j+it>>1;g[ut]<Wt?j=ut+1:it=ut}const mt=h.getX(j*3);C[Ut*3]=d.getX(mt),C[Ut*3+1]=d.getY(mt),C[Ut*3+2]=d.getZ(mt)}const D=new Float32Array(Nn*3),L=new Float32Array(Nn*3),v=new Float32Array(Nn*3),S=new Float32Array(Nn*3),B=new Float32Array(Nn),z=new Float32Array(Nn);let K=0,tt=133742;const W=()=>(tt=tt*1664525+1013904223>>>0,tt/4294967296);for(;K<Nn;){const Ut=W()*I;let Wt=0,j=u-1;for(;Wt<j;){const Ft=Wt+j>>1;g[Ft]<Ut?Wt=Ft+1:j=Ft}const it=h.getX(Wt*3),mt=h.getX(Wt*3+1),ut=h.getX(Wt*3+2);let lt=Math.sqrt(W()),ft=W();const gt=1-lt,zt=lt*(1-ft),_t=lt*ft,P=d.getX(it)*gt+d.getX(mt)*zt+d.getX(ut)*_t,ae=d.getY(it)*gt+d.getY(mt)*zt+d.getY(ut)*_t,Vt=d.getZ(it)*gt+d.getZ(mt)*zt+d.getZ(ut)*_t,Gt=df(P,ae,Vt);if(Gt<.04)continue;let Ct=f.getX(it)*gt+f.getX(mt)*zt+f.getX(ut)*_t,Yt=f.getY(it)*gt+f.getY(mt)*zt+f.getY(ut)*_t,kt=f.getZ(it)*gt+f.getZ(mt)*zt+f.getZ(ut)*_t;const A=Math.sqrt(Ct*Ct+Yt*Yt+kt*kt)||1;Ct/=A,Yt/=A,kt/=A;const[y,G,Q]=ff(P,ae,Vt,Ct,Yt,kt);let et=0,$=1/0;const Lt=Math.floor((ae+1.1)/2.2*(R-40)),dt=Math.max(0,Math.min(R-40,Lt));for(let Ft=dt;Ft<dt+40;Ft++){const ht=C[Ft*3]-P,Zt=C[Ft*3+1]-ae,At=C[Ft*3+2]-Vt,ne=ht*ht+Zt*Zt+At*At;ne<$&&($=ne,et=Ft)}let xt=C[et*3]-P,Jt=C[et*3+1]-ae,rt=C[et*3+2]-Vt;const yt=xt*Ct+Jt*Yt+rt*kt;xt-=yt*Ct,Jt-=yt*Yt,rt-=yt*kt;const Dt=K*3;D[Dt]=P,D[Dt+1]=ae,D[Dt+2]=Vt,L[Dt]=Ct,L[Dt+1]=Yt,L[Dt+2]=kt,v[Dt]=y,v[Dt+1]=G,v[Dt+2]=Q,S[Dt]=xt,S[Dt+1]=Jt,S[Dt+2]=rt,B[K]=K/Nn,z[K]=Gt,K++}c.setAttribute("aRootPos",new ci(D,3)),c.setAttribute("aRootNormal",new ci(L,3)),c.setAttribute("aGroomDir",new ci(v,3)),c.setAttribute("aClumpOffset",new ci(S,3)),c.setAttribute("aStrandSeed",new ci(B,1)),c.setAttribute("aMaskValue",new ci(z,1));const nt=e?Nn:ic;c.instanceCount=Math.floor(nt*t.furDensity);const N=new he({vertexShader:py,fragmentShader:my,uniforms:n,transparent:!1,depthWrite:!0,side:Mn}),ot=new k(c,N);ot.name="GPUFurStrands60k",ot.frustumCulled=!1,ot.renderOrder=2;function pt(Ut){const Wt=Math.max(.1,Math.min(1,Ut));n.uFurDensity.value=Wt;const j=e?Nn:ic;c.instanceCount=Math.floor(j*Wt)}function Et(Ut){e=!!Ut,n.uGpuFurMode.value=e?1:0,n.uShellCountScale.value=e?1:ts/oa,s.instanceCount=e?ts:oa;const Wt=e?Nn:ic;c.instanceCount=Math.floor(Wt*n.uFurDensity.value)}return{shellMesh:a,strandMesh:ot,sharedUniforms:n,updateDensity:pt,setGPUFurEnabled:Et,isGPUFurEnabled:()=>e}}const io=[{id:"studio",name:"Studio",subtitle:"Black Cyclorama",lightAngle:-74,lightIntensity:1.35,rimIntensity:1.35,windStrength:.95,keyColor:"#fff7ed",rimColor:"#c4b5fd",hemiSkyColor:"#f5d0fe",hemiGroundColor:"#1e1b4b",hemiIntensity:.85,envSkyColor:"#f5d0fe",envGroundColor:"#1e1b4b",envTintStrength:0,ambientIntensity:.62,exposure:1.08,rimLightPos:[-2.4,1.8,-3.2]},{id:"meadow",name:"Cloud Sky",subtitle:"Blue Sky & Clouds",lightAngle:137,lightIntensity:1.36,rimIntensity:.98,windStrength:.7,keyColor:"#fffbeb",rimColor:"#e0f2fe",hemiSkyColor:"#60a5fa",hemiGroundColor:"#dbeafe",hemiIntensity:.94,envSkyColor:"#7dd3fc",envGroundColor:"#dbeafe",envTintStrength:.34,ambientIntensity:.66,exposure:.98,rimLightPos:[-2.4,-1.2,-2.6]},{id:"highrise",name:"Cozy Desk",subtitle:"Tilt-Shift Dusk View",lightAngle:108,lightIntensity:1.38,rimIntensity:.5,windStrength:.24,keyColor:"#ffd8a8",rimColor:"#f472b6",hemiSkyColor:"#818cf8",hemiGroundColor:"#c2410c",hemiIntensity:.96,envSkyColor:"#93c5fd",envGroundColor:"#fb923c",envTintStrength:.56,ambientIntensity:.65,exposure:1.12,rimLightPos:[-1.1,1.65,-3.6]},{id:"ar",name:"AR View",subtitle:"Live Camera",lightAngle:-32,lightIntensity:1.42,rimIntensity:1.25,windStrength:.8,keyColor:"#fffdf7",rimColor:"#67e8f9",hemiSkyColor:"#e0f2fe",hemiGroundColor:"#475569",hemiIntensity:.96,envSkyColor:"#e0f2fe",envGroundColor:"#64748b",envTintStrength:.3,ambientIntensity:.68,exposure:1.08,rimLightPos:[-2.2,1.8,-3]}],_y=new Set(io.map(i=>i.id));function xy(i,t="studio"){return typeof i=="string"&&_y.has(i)?i:t}const yy=`
  uniform vec3 uSunDir;
  varying vec3 vWorldDir;
  varying vec4 vClipPos;
  varying vec2 vSunNDC;
  varying float vSunForward;
  void main() {
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldDir = position;
    vClipPos = projectionMatrix * viewMatrix * wp;
    vec3 sunWorldPos = normalize(uSunDir) * 48.0;
    vec4 sunViewPos = viewMatrix * modelMatrix * vec4(sunWorldPos, 1.0);
    vSunForward = -sunViewPos.z / max(1.0, length(sunViewPos.xyz));
    vec4 sunClip = projectionMatrix * sunViewPos;
    vSunNDC = sunClip.xy / max(0.001, abs(sunClip.w));
    gl_Position = vClipPos;
  }
`,My=`
  uniform float uTime;
  uniform float uWindStrength;
  uniform vec3 uSunDir;
  varying vec3 vWorldDir;
  varying vec4 vClipPos;
  varying vec2 vSunNDC;
  varying float vSunForward;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash21(i);
    float b = hash21(i + vec2(1.0, 0.0));
    float c = hash21(i + vec2(0.0, 1.0));
    float d = hash21(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbm5(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 5; i++) {
      v += amp * valueNoise(p);
      p = rot * p * 2.02 + vec2(17.3, 9.1);
      amp *= 0.5;
    }
    return v;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float y = dir.y;
    vec3 sunDir = normalize(uSunDir);
    float sunDot = max(0.0, dot(dir, sunDir));

    vec3 deepZenith = vec3(0.10, 0.32, 0.85);
    vec3 midCerulean = vec3(0.24, 0.62, 0.96);
    vec3 softAzure = vec3(0.58, 0.85, 0.99);
    vec3 horizonGlow = vec3(0.88, 0.96, 1.0);

    float skyElev = clamp(abs(y), 0.0, 1.0);
    vec3 sky = mix(horizonGlow, softAzure, smoothstep(0.0, 0.18, skyElev));
    sky = mix(sky, midCerulean, smoothstep(0.14, 0.52, skyElev));
    sky = mix(sky, deepZenith, pow(skyElev, 1.15));

    if (y < 0.0) {
      vec3 lowerSky = mix(horizonGlow, vec3(0.42, 0.73, 0.96), smoothstep(0.0, 0.85, -y));
      sky = lowerSky;
    }

    // 3D orthonormal tangent frame around sunDir for volumetric 3D solar rays
    vec3 sunRight = normalize(cross(vec3(0.0, 1.0, 0.0), sunDir) + vec3(1e-4, 0.0, 0.0));
    vec3 sunUp = cross(sunDir, sunRight);
    float rayAngle = atan(dot(dir, sunUp), dot(dir, sunRight));
    float camTwist = (vSunNDC.x * 0.65 - vSunNDC.y * 0.45);
    float godRays = 0.5 + 0.5 * sin(rayAngle * 10.0 + camTwist + uTime * 0.18) * cos(rayAngle * 6.0 - camTwist * 0.8 - uTime * 0.12);
    float starNeedles = pow(max(0.0, cos(rayAngle * 4.0 + camTwist * 0.7)), 18.0) * pow(sunDot, 22.0);
    sky += vec3(1.0, 0.94, 0.76) * pow(sunDot, 5.5) * (0.28 + 0.14 * godRays);
    sky += vec3(1.0, 0.97, 0.86) * (pow(sunDot, 36.0) * 0.65 + starNeedles * 0.55);
    sky += vec3(1.0, 0.99, 0.95) * smoothstep(0.9965, 0.9994, sunDot) * 1.45;

    float driftSpeed = 0.012 * (0.5 + 0.5 * uWindStrength);

    if (y > -0.05) {
      float projY = max(0.04, y + 0.20);
      vec2 skyUV = dir.xz / projY;

      float cirrus = fbm5(skyUV * vec2(0.8, 2.1) + vec2(uTime * driftSpeed * 0.5, 4.2));
      float cirrusMask = smoothstep(0.58, 0.82, cirrus) * smoothstep(0.02, 0.35, y) * 0.38;
      sky = mix(sky, vec3(0.99, 0.995, 1.0), cirrusMask);

      vec2 cumUV = skyUV * 1.12 + vec2(uTime * driftSpeed, -uTime * driftSpeed * 0.45);
      float warp = fbm5(cumUV * 0.85 + vec2(3.1, 7.4));
      float cBase = fbm5(cumUV + warp * 0.35);
      float cDetail = fbm5(cumUV * 2.3 - vec2(uTime * driftSpeed * 0.7, 0.0));
      float cloudDensity = smoothstep(0.44, 0.72, cBase * 0.74 + cDetail * 0.26);
      cloudDensity *= smoothstep(-0.04, 0.14, y);

      float topGrad = clamp(0.54 + 0.46 * (cBase - cDetail * 0.52) + 0.35 * sunDot, 0.0, 1.0);
      float silverLining = pow(sunDot, 6.0) * smoothstep(0.44, 0.62, cBase) * (1.0 - smoothstep(0.62, 0.78, cBase));
      vec3 cloudBright = vec3(1.0, 0.99, 0.97) + vec3(1.0, 0.93, 0.78) * silverLining * 0.85;
      vec3 cloudMid = vec3(0.87, 0.93, 0.99);
      vec3 cloudUnder = vec3(0.68, 0.80, 0.94);
      vec3 cloudColor = mix(cloudUnder, cloudMid, smoothstep(0.2, 0.55, topGrad));
      cloudColor = mix(cloudColor, cloudBright, smoothstep(0.5, 0.92, topGrad));

      sky = mix(sky, cloudColor, cloudDensity * 0.93);
    }

    // Lower Hemisphere Billowing Cloud Sea (Floating Above the Clouds — Zero Grass!)
    if (y < 0.08) {
      float seaMask = smoothstep(0.08, -0.06, y);
      vec2 seaUV = dir.xz / max(0.16, -y + 0.22) * 1.35 + vec2(uTime * driftSpeed * 0.85, -uTime * driftSpeed * 0.35);

      float puff1 = fbm5(seaUV);
      float puff2 = fbm5(seaUV * 2.15 + vec2(5.2, -3.7));
      float puffs = puff1 * 0.72 + puff2 * 0.28;

      float cloudCover = smoothstep(0.32, 0.68, puffs);
      float sunCrest = smoothstep(0.52, 0.84, puff1) * (0.65 + 0.35 * sunDot);

      vec3 valleyBlue = vec3(0.52, 0.78, 0.97);
      vec3 cloudShadowCol = vec3(0.74, 0.85, 0.97);
      vec3 cloudTopWhite = vec3(0.99, 0.99, 1.0);
      vec3 cloudWarmGold = vec3(1.0, 0.96, 0.90);

      vec3 seaCol = mix(valleyBlue, cloudShadowCol, cloudCover);
      seaCol = mix(seaCol, cloudTopWhite, smoothstep(0.42, 0.72, puffs));
      seaCol = mix(seaCol, cloudWarmGold, sunCrest * 0.75);

      float horizonMistBand = exp(-abs(y) * 12.0);
      seaCol = mix(seaCol, vec3(0.94, 0.98, 1.0), horizonMistBand * 0.55);

      sky = mix(sky, seaCol, seaMask);
    }

    gl_FragColor = vec4(sky * 0.94, 1.0);
  }
`,Sy=`
  uniform vec3 uSunDir;
  varying vec2 vNdc;
  varying vec2 vSunNDC;
  varying float vSunForward;
  void main() {
    vNdc = position.xy;
    vec3 sunWorldPos = normalize(uSunDir) * 48.0;
    vec4 sunViewPos = viewMatrix * vec4(sunWorldPos, 1.0);
    vSunForward = -sunViewPos.z / max(1.0, length(sunViewPos.xyz));
    vec4 sunClip = projectionMatrix * sunViewPos;
    vSunNDC = sunClip.xy / max(0.001, abs(sunClip.w));
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,wy=`
  uniform float uTime;
  varying vec2 vNdc;
  varying vec2 vSunNDC;
  varying float vSunForward;

  // Soft 6-blade hexagonal camera aperture bokeh disc (filled & dreamy, zero harsh rings)
  float softBokehGhost(vec2 p, vec2 center, float radius, float rot) {
    vec2 dVec = (p - center) / max(0.001, radius);
    float r = length(dVec);
    float ang = atan(dVec.y, dVec.x) + rot;
    float hexR = r * (0.94 + 0.06 * cos(ang * 6.0));
    float core = pow(max(0.0, 1.0 - hexR), 1.6) * 0.72;
    float feather = smoothstep(0.60, 0.92, hexR) * (1.0 - smoothstep(0.92, 1.04, hexR)) * 0.22;
    return core + feather;
  }

  void main() {
    // Only visible when the camera is looking towards the 3D light source
    if (vSunForward <= 0.12) {
      discard;
    }
    vec2 aspect = vec2(1.55, 1.0);
    vec2 p = vNdc * aspect;
    vec2 sunP = vSunNDC * aspect;

    float offAxis = length(vSunNDC);
    // Smooth angular fade as the 3D sun enters/exits the camera frustum
    float frustumVis = smoothstep(0.12, 0.55, vSunForward) * (1.0 - smoothstep(0.75, 1.55, offAxis));
    // Partial occlusion when the sun passes directly behind Mochi-Puff's body at center of frame, blooming as it peeks past his ears
    float mochiOcclusion = 0.22 + 0.78 * smoothstep(0.10, 0.34, offAxis);
    float flareVis = frustumVis * mochiOcclusion;

    if (flareVis <= 0.002) {
      discard;
    }

    vec2 toSun = p - sunP;
    float dSun = length(toSun);
    float sAng = atan(toSun.y, toSun.x);
    float camRoll = vSunNDC.x * 1.15 - vSunNDC.y * 0.75;

    // 1. 3D Solar Core Bloom, Rotating Diffraction Starburst Needles & Subtle Anamorphic Glint
    float sunBloom = exp(-dSun * 3.0) * 0.28 + exp(-dSun * 10.5) * 0.38;
    float needles8 = pow(max(0.0, cos(sAng * 4.0 + camRoll)), 20.0) * exp(-dSun * 4.2) * 0.30;
    float needles12 = pow(max(0.0, cos(sAng * 6.0 - camRoll * 0.6 + uTime * 0.15)), 28.0) * exp(-dSun * 5.5) * 0.18;
    float anamorphic = exp(-abs(toSun.y) * 32.0) * exp(-abs(toSun.x) * 2.6) * 0.18;

    // 2. 3D Counter-Parallax Bokeh Ghost Chain pivoting through the optical center (0, 0)
    float g1 = softBokehGhost(p, sunP *  0.52, 0.095, camRoll * 0.5);
    float g2 = softBokehGhost(p, sunP *  0.16, 0.055, -camRoll * 0.4);
    float g3 = softBokehGhost(p, sunP * -0.24, 0.125, camRoll * 0.6);
    float g4 = softBokehGhost(p, sunP * -0.58, 0.080, -camRoll * 0.5);
    float g5 = softBokehGhost(p, sunP * -0.94, 0.175, camRoll * 0.7);
    float g6 = softBokehGhost(p, sunP * -1.28, 0.110, -camRoll * 0.3);

    vec3 flareCol = vec3(1.0, 0.94, 0.80) * (sunBloom + needles8 + needles12)
                  + vec3(0.90, 0.96, 1.0) * anamorphic
                  + vec3(1.0, 0.90, 0.72) * g1 * 0.24
                  + vec3(0.76, 0.96, 0.92) * g2 * 0.26
                  + vec3(1.0, 0.80, 0.88) * g3 * 0.22
                  + vec3(0.78, 0.88, 1.0) * g4 * 0.24
                  + vec3(1.0, 0.93, 0.78) * g5 * 0.19
                  + vec3(0.88, 0.82, 1.0) * g6 * 0.16;

    gl_FragColor = vec4(flareCol * flareVis, 1.0);
  }
`,Ey=`
  varying vec3 vWorldDir;
  void main() {
    vWorldDir = position;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,by=`
  uniform float uTime;
  varying vec3 vWorldDir;

  float hash21(vec2 p) {
    p = fract(p * vec2(234.34, 435.345));
    p += dot(p, p + 34.23);
    return fract(p.x * p.y);
  }

  float valueNoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
      mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm4(vec2 p) {
    float v = 0.0;
    float amp = 0.5;
    mat2 rot = mat2(0.8, -0.6, 0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += amp * valueNoise(p);
      p = rot * p * 2.03 + vec2(11.7, 5.3);
      amp *= 0.5;
    }
    return v;
  }

  // Creamy Tilt-Shift Bokeh Circle-of-Confusion Layer with Slow Meditative Pulse
  vec3 bokehLayer(vec2 uv, float scale, float density, float radius, float seedOffset, float time) {
    vec2 g = uv * scale;
    vec2 cell = floor(g);
    vec2 f = fract(g) - 0.5;
    vec3 accum = vec3(0.0);

    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec2 neighbor = vec2(float(i), float(j));
        vec2 cId = cell + neighbor;
        float h = hash21(cId + seedOffset);
        if (h > density) {
          vec2 jitter = (vec2(fract(h * 17.3), fract(h * 31.7)) - 0.5) * 0.72;
          vec2 delta = f - neighbor - jitter;
          // Slight optical cat-eye / oval bokeh stretch
          float d = length(delta * vec2(1.0, 1.12));

          // Slow breathing pulse per bokeh orb (period ~9–12 seconds)
          float slowPulse = 0.5 + 0.5 * sin(time * 0.62 + h * 62.83 + sin(time * 0.27 + h * 19.1) * 0.65);
          float r = radius * (0.54 + 0.74 * fract(h * 11.1)) * (0.85 + 0.25 * slowPulse);

          // Authentic lens aperture disc with subtle bright outer bokeh ring
          float inner = 1.0 - smoothstep(r * 0.68, r, d);
          float outerRim = 0.72 + 0.42 * smoothstep(r * 0.25, r * 0.82, d);
          float disc = inner * outerRim;
          float twinkle = 0.28 + 1.02 * slowPulse;

          vec3 warmGold   = vec3(1.0, 0.79, 0.40);
          vec3 honeyAmber = vec3(0.99, 0.54, 0.22);
          vec3 rosePeach  = vec3(1.0, 0.68, 0.64);
          vec3 iceBlue    = vec3(0.76, 0.90, 1.0);

          float cPick = fract(h * 23.7);
          vec3 bCol = warmGold;
          if (cPick < 0.46) bCol = warmGold;
          else if (cPick < 0.78) bCol = honeyAmber;
          else if (cPick < 0.91) bCol = rosePeach;
          else bCol = iceBlue;

          accum += bCol * disc * twinkle * (0.65 + 0.65 * fract(h * 43.1));
        }
      }
    }
    return accum;
  }

  void main() {
    vec3 dir = normalize(vWorldDir);
    float y = dir.y;
    float az = atan(dir.x, -dir.z); // 0 directly out the window (-Z)

    // 1. Dusk Blue-Hour & Rose-Coral Sunset Sky (High in the Window)
    vec3 nightZenith   = vec3(0.06, 0.09, 0.18);
    vec3 twilightSlate = vec3(0.16, 0.23, 0.37);
    vec3 lavenderDusk  = vec3(0.45, 0.36, 0.54);
    vec3 roseSunset    = vec3(0.86, 0.48, 0.58);
    vec3 warmApricot   = vec3(0.95, 0.64, 0.54);

    float skyT = clamp((y - 0.16) / 0.58, 0.0, 1.0);
    vec3 col = mix(warmApricot, roseSunset, smoothstep(0.0, 0.22, skyT));
    col = mix(col, lavenderDusk, smoothstep(0.18, 0.46, skyT));
    col = mix(col, twilightSlate, smoothstep(0.40, 0.74, skyT));
    col = mix(col, nightZenith, smoothstep(0.68, 1.0, skyT));

    // Dramatic layered dusk cloud bands sweeping across the sunset sky
    if (y > 0.10) {
      vec2 duskUV = vec2(az * 2.4, (y - 0.10) * 7.2);
      float c1 = fbm4(duskUV + vec2(uTime * 0.005, 0.0));
      float c2 = fbm4(duskUV * 1.85 - vec2(uTime * 0.003, 1.4));

      // Glowing pink-salmon sunset undersides
      float pinkBand = exp(-pow((y - 0.31) * 6.2, 2.0));
      vec3 litCloud = mix(vec3(0.96, 0.58, 0.62), vec3(1.0, 0.74, 0.64), c1);
      col = mix(col, litCloud, smoothstep(0.32, 0.68, c1) * pinkBand * 0.82);

      // Dark blue-slate silhouette cloud billows floating in front of the pink glow
      vec3 darkBillow = mix(vec3(0.15, 0.20, 0.33), vec3(0.24, 0.26, 0.40), c1);
      float darkMask = smoothstep(0.47, 0.76, c2) * smoothstep(0.14, 0.58, y);
      col = mix(col, darkBillow, darkMask * 0.68);
    }

    // 2. High-Elevation Misty Mountain Valley Silhouettes (Positioned prominently in window view)
    // Far mountain range peaking around y = 0.28..0.36
    float farRidge =
      0.27 +
      0.065 * sin(az * 2.1 - 0.55) +
      0.042 * cos(az * 3.6 + 1.2) +
      0.014 * fbm4(vec2(az * 7.5, 1.0));

    // Near/Mid mountain slopes framing left & right, dipping into a deep valley saddle at center-left
    float valleySaddle = 1.0 - 0.48 * exp(-pow((az + 0.12) * 2.3, 2.0));
    float midRidge =
      (0.28 * valleySaddle) +
      0.075 * sin(az * 2.5 + 0.85) +
      0.032 * cos(az * 4.8 - 0.5) +
      0.011 * fbm4(vec2(az * 9.5, 2.5));

    // Distant hazy blue mountain layer
    if (y < farRidge) {
      float farMask = smoothstep(farRidge, farRidge - 0.015, y);
      float farDepth = clamp((farRidge - y) * 5.0, 0.0, 1.0);
      vec3 farMtnCol = mix(vec3(0.20, 0.27, 0.43), vec3(0.13, 0.19, 0.33), farDepth);
      col = mix(col, farMtnCol, farMask);
    }

    // Main mountain valley bowl & cascading hillside city lights
    if (y < midRidge) {
      float midMask = smoothstep(midRidge, midRidge - 0.014, y);
      float slopeDepth = clamp((midRidge - y) * 2.6, 0.0, 1.0);
      vec3 valleyBase = mix(vec3(0.11, 0.16, 0.29), vec3(0.045, 0.068, 0.14), slopeDepth);

      // Perspective mapping across the valley hillsides (stretching from y = midRidge down to y = -0.25)
      float vDrop = max(0.005, midRidge - y);
      vec2 valleyUV = vec2(az / (0.32 + vDrop * 0.85) * 1.45, log(1.0 + vDrop * 6.5) * 1.35);

      // Organic town & hillside neighborhood density map
      float townDensity = fbm4(valleyUV * 1.5 + vec2(1.7, 0.9));
      float bowlMask = smoothstep(0.006, 0.045, vDrop) *
                       smoothstep(0.16, 0.62, townDensity + 0.32 * (1.0 - abs(az * 0.85)));

      // Slow valley-wide breathing pulse wave for the background environment lights
      float valleyPulseWave = 0.74 + 0.26 * sin(uTime * 0.52 - valleyUV.x * 1.2 + valleyUV.y * 0.8);

      // Warm golden-amber & misty blue atmospheric town glow on the mountain slopes
      valleyBase += vec3(0.36, 0.21, 0.16) * bowlMask * 0.46 * valleyPulseWave;
      valleyBase += vec3(0.12, 0.20, 0.35) * exp(-abs(vDrop - 0.11) * 12.0) * 0.38;

      // Loop 22: Drifting Blue-Violet Valley Twilight Mist Bands & Terraced Hillside Contours
      float mistBand1 = exp(-pow((vDrop - 0.065 + 0.015 * sin(az * 4.0 + uTime * 0.02)) * 22.0, 2.0));
      float mistBand2 = exp(-pow((vDrop - 0.155 - 0.018 * cos(az * 3.2 - uTime * 0.015)) * 18.0, 2.0));
      valleyBase = mix(valleyBase, vec3(0.18, 0.25, 0.42), (mistBand1 * 0.36 + mistBand2 * 0.28) * bowlMask);

      // Loop 22: Micro-Scale Lit Hillside Chalet Window Grids & Terraced Retaining Walls (slowly pulsing circular motes)
      vec2 chaletGrid = valleyUV * vec2(68.0, 42.0);
      vec2 chaletCell = floor(chaletGrid);
      vec2 chaletF = fract(chaletGrid);
      float chaletHash = hash21(chaletCell);
      vec2 chaletCenter = vec2(0.5) + (vec2(fract(chaletHash * 13.7), fract(chaletHash * 29.3)) - 0.5) * 0.36;
      float chaletDist = length(chaletF - chaletCenter);
      float chaletWindow =
        step(0.68, chaletHash) *
        smoothstep(0.28, 0.04, chaletDist);
      vec3 chaletCol = mix(vec3(1.0, 0.76, 0.38), vec3(1.0, 0.90, 0.68), fract(chaletHash * 19.3));
      float chaletPulse = 0.30 + 0.70 * (0.5 + 0.5 * sin(uTime * 0.58 + chaletHash * 40.0));
      valleyBase += chaletCol * chaletWindow * bowlMask * chaletPulse * 0.85;

      // Winding illuminated hillside roads / arterial switchback avenues with slowly pulsing streetlamp beads
      float roadWave1 = abs(sin(valleyUV.x * 3.2 + sin(valleyUV.y * 2.6) * 0.8) * 0.25 + valleyUV.y * 0.35 - 0.42);
      float roadWave2 = abs(cos(valleyUV.x * 2.4 - valleyUV.y * 1.9) * 0.22 - 0.18);
      float roadGlow = (exp(-roadWave1 * 28.0) + exp(-roadWave2 * 24.0)) * bowlMask;
      float streetLampBeads = 0.75 + 0.25 * sin(valleyUV.x * 95.0 + valleyUV.y * 65.0);
      valleyBase += vec3(1.0, 0.68, 0.32) * roadGlow * streetLampBeads * 0.48 * valleyPulseWave;

      // 4-Tier Multi-Scale Tilt-Shift Bokeh Orbs (fine distant pinpoints -> large creamy foreground bokeh discs)
      vec3 bokehMicro = bokehLayer(valleyUV, 36.0, 0.34, 0.33, 1.3, uTime);
      vec3 bokehSmall = bokehLayer(valleyUV, 20.0, 0.44, 0.38, 5.7, uTime);
      vec3 bokehMed   = bokehLayer(valleyUV, 10.5, 0.56, 0.43, 13.9, uTime);
      vec3 bokehLarge = bokehLayer(valleyUV, 5.2,  0.68, 0.47, 27.4, uTime) * smoothstep(0.04, 0.24, vDrop);

      vec3 totalBokeh = (
        bokehMicro * 0.42 +
        bokehSmall * 0.62 +
        bokehMed   * 0.85 +
        bokehLarge * 1.15
      ) * bowlMask * valleyPulseWave;

      valleyBase += totalBokeh;
      col = mix(col, valleyBase, midMask);
    }

    gl_FragColor = vec4(col, 1.0);
  }
`,Ty=`
  varying vec3 vWorldPos;
  varying vec2 vLocalXZ;
  void main() {
    vLocalXZ = position.xz;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Ay=`
  uniform vec2 uCreatureXZ;
  uniform float uShadowScale;
  uniform float uCreatureLift;
  uniform vec2 uCreatureSquash;
  uniform vec2 uCreatureRot;
  uniform vec3 uKeyLightDir;
  uniform float uKeyLightIntensity;
  uniform vec3 uKeyLightColor;
  uniform float uFurLength;
  uniform float uTime;
  varying vec3 vWorldPos;
  varying vec2 vLocalXZ;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }

  float smin(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(b, a, h) - k * h * (1.0 - h);
  }

  // Closest normalized distance from a 3D ray (ro, rd) to an ellipsoid (center, radii)
  float rayEllipsoidDist(vec3 ro, vec3 rd, vec3 center, vec3 radii, out float hitT) {
    vec3 o = (ro - center) / radii;
    vec3 d = rd / radii;
    float dLen = max(1e-5, length(d));
    vec3 dn = d / dLen;
    float tProj = max(0.0, -dot(o, dn));
    hitT = tProj / dLen;
    return length(o + dn * tProj);
  }

  // Evaluates Mochi-Puff's 3D anatomical silhouette shadow (pear body, cheeks, perky ears, arms & fur coat)
  // cast onto world desk point P_desk along light direction L_dir
  float traceMochiCastShadow(vec3 P_desk, vec3 L_dir, float basePenumbra) {
    vec3 C_mochi = vec3(uCreatureXZ.x, -0.705 + uCreatureLift, uCreatureXZ.y);
    vec3 sq = max(vec3(0.08), 0.25 * vec3(uCreatureSquash.x, uCreatureSquash.y, uCreatureSquash.x));
    vec3 ro = (P_desk - C_mochi) / sq;
    vec3 rd = normalize(L_dir / sq);

    // Transform light ray into Mochi's live tilted & rotated local coordinate frame
    float cz = cos(-uCreatureRot.y);
    float sz = sin(-uCreatureRot.y);
    ro.xy = mat2(cz, -sz, sz, cz) * ro.xy;
    rd.xy = mat2(cz, -sz, sz, cz) * rd.xy;

    float cy = cos(-uCreatureRot.x);
    float sy = sin(-uCreatureRot.x);
    ro.xz = mat2(cy, -sy, sy, cy) * ro.xz;
    rd.xz = mat2(cy, -sy, sy, cy) * rd.xz;

    float furPad = clamp(uFurLength, 0.05, 0.65) * 0.72;

    // 1. Chubby pear lower belly & cheeks + rounded crown
    float tBelly, tHead;
    float dBelly = rayEllipsoidDist(
      ro, rd,
      vec3(0.0, -0.18, 0.04),
      vec3(1.20 + furPad, 0.78 + furPad * 0.85, 1.04 + furPad),
      tBelly
    );
    float dHead = rayEllipsoidDist(
      ro, rd,
      vec3(0.0, 0.24, 0.0),
      vec3(1.00 + furPad, 0.82 + furPad, 0.94 + furPad),
      tHead
    );
    float dBody = smin(dBelly, dHead, 0.22);
    float hitT = mix(tBelly, tHead, 0.5);

    // 2. Perky sculpted top-left and top-right ears (tilted outward)
    vec3 roEL = ro - vec3(-0.50, 0.90, 0.05);
    vec3 rdEL = rd;
    roEL.xy = mat2(0.90, -0.43, 0.43, 0.90) * roEL.xy;
    rdEL.xy = mat2(0.90, -0.43, 0.43, 0.90) * rdEL.xy;
    float tEL;
    float dEarL = rayEllipsoidDist(
      roEL, rdEL,
      vec3(0.0),
      vec3(0.28 + furPad * 0.50, 0.48 + furPad * 0.60, 0.25 + furPad * 0.50),
      tEL
    );

    vec3 roER = ro - vec3(0.50, 0.90, 0.05);
    vec3 rdER = rd;
    roER.xy = mat2(0.90, 0.43, -0.43, 0.90) * roER.xy;
    rdER.xy = mat2(0.90, 0.43, -0.43, 0.90) * rdER.xy;
    float tER;
    float dEarR = rayEllipsoidDist(
      roER, rdER,
      vec3(0.0),
      vec3(0.28 + furPad * 0.50, 0.48 + furPad * 0.60, 0.25 + furPad * 0.50),
      tER
    );

    // 3. Cute stubby side arms
    float tAL, tAR;
    float dArmL = rayEllipsoidDist(
      ro, rd,
      vec3(-1.12, -0.08, 0.22),
      vec3(0.32 + furPad * 0.45, 0.24 + furPad * 0.45, 0.26 + furPad * 0.45),
      tAL
    );
    float dArmR = rayEllipsoidDist(
      ro, rd,
      vec3(1.12, -0.08, 0.22),
      vec3(0.32 + furPad * 0.45, 0.24 + furPad * 0.45, 0.26 + furPad * 0.45),
      tAR
    );

    float dEars = min(dEarL, dEarR);
    float dArms = min(dArmL, dArmR);
    if (dEars < dBody) hitT = min(tEL, tER);

    float dMochi = smin(dBody, dEars, 0.16);
    dMochi = smin(dMochi, dArms, 0.14);

    // Soft optical penumbra increasing smoothly along the cast ray
    vec3 hitPos = ro + rd * hitT;
    float tuftAngle = atan(hitPos.y + 0.15, hitPos.x);
    float furFringe = 0.022 * sin(tuftAngle * 32.0) + 0.012 * cos(tuftAngle * 54.0 + 1.2);
    float penumbra = basePenumbra + 0.11 * clamp(hitT, 0.0, 3.2) + furPad * 0.26;

    float coreUmbra = 1.0 - smoothstep(0.55, 0.98 + penumbra * 0.55, dMochi);
    float coatPenumbra = 1.0 - smoothstep(0.75 - penumbra * 0.35, 1.12 + penumbra * 0.75, dMochi + furFringe);
    float distAtten = 1.0 / (1.0 + 0.14 * hitT * hitT + uCreatureLift * 2.4);

    return (coreUmbra * 0.58 + coatPenumbra * 0.42) * distAtten;
  }

  // Soft elliptical ambient occlusion helper for desk props
  float propAO(vec2 xz, vec2 center, vec2 radii, float strength) {
    vec2 d = (xz - center) / radii;
    return 1.0 - strength * exp(-dot(d, d) * 1.8);
  }

  void main() {
    vec2 xz = vWorldPos.xz;

    // 1. Macro-Scale Satin Walnut / Warm Oak Desktop Wood Grain
    float plankY = xz.y * 0.95;
    float boardId = floor(plankY);
    float seam = smoothstep(0.0, 0.012, fract(plankY)) * smoothstep(1.0, 0.988, fract(plankY));

    float cathedral = sin(xz.y * 14.0 + sin(xz.x * 1.8 + boardId * 2.1) * 2.4) * 0.5 + 0.5;
    float finePore  = sin(xz.y * 75.0 + sin(xz.x * 9.5) * 0.9) * 0.5 + 0.5;
    float rayFleck  = sin(xz.x * 28.0 + xz.y * 6.0) * 0.5 + 0.5;

    vec3 walnutDark = vec3(0.22, 0.13, 0.085);
    vec3 walnutMid  = vec3(0.36, 0.22, 0.145);
    vec3 walnutGold = vec3(0.48, 0.30, 0.195);

    vec3 deskCol = mix(walnutDark, walnutMid, cathedral * 0.72 + finePore * 0.18 + rayFleck * 0.10);
    deskCol = mix(deskCol, walnutGold, hash21(vec2(boardId, 3.0)) * 0.25);
    deskCol *= (0.88 + 0.12 * seam);

    // 2. Evaluate Mochi-Puff's Subtle Contact Shadow & Single Key-Light Cast Shadow (~50% softer)
    vec3 P_desk = vec3(xz.x, -0.942, xz.y);
    float furScale = 1.0 + clamp(uFurLength, 0.05, 0.65) * 0.45;
    vec2 relXZ = xz - uCreatureXZ;
    vec2 baseEll = relXZ / vec2(0.31 * uCreatureSquash.x * furScale, 0.25 * uCreatureSquash.x * furScale);
    float baseR2 = dot(baseEll, baseEll);
    float liftAtten = 1.0 / (1.0 + uCreatureLift * 5.0);

    // Gentle, non-aggressive contact shadow tucked right under Mochi's base
    float mochiContactAO = 0.26 * exp(-baseR2 * 2.10) * liftAtten;

    // Single directional cast shadow from the Key Light (~50% less strong for a natural soft shadow)
    vec3 keyRayDir = normalize(vec3(uKeyLightDir.x, max(0.28, uKeyLightDir.y * 0.62), uKeyLightDir.z));
    float keyLightFactor = clamp(uKeyLightIntensity * 0.28, 0.10, 0.44);
    float keyCastShadow = traceMochiCastShadow(P_desk, keyRayDir, 0.16) * keyLightFactor;

    float totalMochiShadow = clamp(max(mochiContactAO, keyCastShadow), 0.0, 0.46);

    // 3. Warm Flickering Candlelight Pools & Cut-Glass Votive Caustic Shimmer
    float flk1 = 0.95 + 0.05 * sin(uTime * 6.4 + 0.8);
    float flk2 = 0.95 + 0.05 * cos(uTime * 5.2 + 2.3);

    vec2 rightCluster = vec2(0.80, -0.64);
    vec2 leftCluster  = vec2(-1.28, -0.88);
    float dRight = length(xz - rightCluster);
    float dLeft  = length(xz - leftCluster);

    // Subtle radial cut-glass caustic rays around the votive candle holders
    float angR = atan(xz.y - rightCluster.y, xz.x - rightCluster.x);
    float causticR = (0.82 + 0.18 * sin(angR * 18.0 + uTime * 1.2)) * exp(-dRight * 0.65) * flk1;
    causticR *= (1.0 - totalMochiShadow * 0.55);

    float angL = atan(xz.y - leftCluster.y, xz.x - leftCluster.x);
    float causticL = (0.84 + 0.16 * cos(angL * 16.0 - uTime * 1.1)) * exp(-dLeft * 0.68) * flk2;
    float sillWarmth = exp(-pow(xz.y + 2.65, 2.0) * 0.42) * (1.0 - smoothstep(0.0, 5.5, abs(xz.x)));

    float warmPool = causticR * 1.25 + causticL * 1.05 + sillWarmth * 0.92;
    deskCol *= (0.46 + 0.82 * clamp(warmPool, 0.0, 1.45));
    deskCol += vec3(0.62, 0.30, 0.09) * pow(clamp(warmPool, 0.0, 1.25), 1.35) * 0.68 * (1.0 - totalMochiShadow * 0.50);

    // 4. Soft Dusk Pink-Blue Window Sky Reflection on Satin Wood Varnish
    float skyFresnel = exp(-pow(xz.y + 1.65, 2.0) * 0.22) * (1.0 - smoothstep(0.0, 5.2, abs(xz.x)));
    deskCol += mix(vec3(0.14, 0.18, 0.32), vec3(0.28, 0.16, 0.24), smoothstep(-3.0, 2.0, xz.x)) * skyFresnel * 0.42 * (1.0 - totalMochiShadow * 0.45);

    // 5. Soft Contact Ambient Occlusion Under Desk Props (Monitor, Keyboard, Single Mug, Magazine, Caddy, Book Stack)
    float ao = 1.0;
    ao *= propAO(xz, vec2(1.18, -1.52), vec2(0.58, 0.45), 0.52); // Monitor stand foot
    ao *= propAO(xz, vec2(0.76, -0.58), vec2(0.78, 0.32), 0.48); // Wireless keyboard
    ao *= propAO(xz, vec2(1.32, -0.18), vec2(0.22, 0.28), 0.42); // Wireless mouse
    ao *= propAO(xz, vec2(-1.14, -0.44), vec2(0.40, 0.40), 0.55); // Single coffee mug & saucer
    ao *= propAO(xz, vec2(-0.52, -1.24), vec2(0.62, 0.44), 0.45); // Open book
    ao *= propAO(xz, vec2(-0.55, -2.15), vec2(0.72, 0.44), 0.50); // Wooden desk caddy
    ao *= propAO(xz, vec2(1.85, -1.48),  vec2(0.55, 0.42), 0.46); // Hardcover book stack
    ao *= propAO(xz, vec2(-1.85, -1.45), vec2(0.45, 0.45), 0.50); // Left planter pot
    deskCol *= ao;

    // 6. Apply Mochi-Puff's Soft Cast & Contact Shadow + Key Light Color Tint
    float cDist = length(xz - uCreatureXZ) / max(0.08, uShadowScale);
    float contactShadow = 1.0 - totalMochiShadow;
    deskCol *= mix(vec3(1.0), uKeyLightColor * 1.08, clamp(uKeyLightIntensity * 0.25, 0.0, 0.45) * contactShadow);
    vec3 shadowedWalnut = deskCol * vec3(0.24, 0.20, 0.25);
    deskCol = mix(shadowedWalnut, deskCol, contactShadow);

    // 7. Subtle Front Desk Edge Highlight & Tilt-Shift Macro Vignette
    float frontEdge = exp(-pow(xz.y - 2.35, 2.0) * 18.0);
    deskCol += vec3(0.24, 0.14, 0.08) * frontEdge * 0.35;

    float edgeDist = length((xz - vec2(0.0, -0.5)) * vec2(0.11, 0.18));
    deskCol *= (1.0 - 0.38 * smoothstep(0.55, 1.25, edgeDist));

    gl_FragColor = vec4(deskCol, 1.0);
  }
`,es=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Cy=`
  uniform float uTime;
  varying vec2 vUv;
  varying vec3 vWorldPos;

  void main() {
    // Warm double-pane interior candle reflection ghosting in the window glass (matching right pane in photo)
    float ghostFlame1 = exp(-length((vUv - vec2(0.76, 0.36)) * vec2(14.0, 18.0)));
    float ghostFlame2 = exp(-length((vUv - vec2(0.79, 0.36)) * vec2(16.0, 20.0)));
    float warmSillGlow = exp(-pow(vUv.y - 0.18, 2.0) * 12.0) * (0.4 + 0.6 * smoothstep(0.2, 0.8, vUv.x));
    float diagSheen = smoothstep(0.38, 0.62, sin((vUv.x * 1.4 + vUv.y) * 6.28));

    vec3 glassCol =
      vec3(0.38, 0.55, 0.85) * (0.20 + 0.20 * diagSheen) +
      vec3(1.0, 0.72, 0.35) * warmSillGlow * 0.75 +
      vec3(1.0, 0.88, 0.55) * (ghostFlame1 + ghostFlame2 * 0.85) * 2.2;

    float alpha = 0.018 + diagSheen * 0.012 + warmSillGlow * 0.035 + (ghostFlame1 + ghostFlame2) * 0.35;
    gl_FragColor = vec4(glassCol, alpha);
  }
`,sc=`
  varying float vLocalY;
  varying vec3 vNormal;
  void main() {
    vLocalY = position.y; // [0..1]
    vNormal = normalize(normalMatrix * normal);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`,Ry=`
  uniform float uTime;
  varying float vLocalY;
  varying vec3 vNormal;

  void main() {
    float flicker = 0.93 + 0.07 * sin(uTime * 6.5 + vLocalY * 4.0);
    vec3 baseCol = vec3(0.48, 0.22, 0.09);
    vec3 midCol  = vec3(0.95, 0.56, 0.20);
    vec3 topGlow = vec3(1.0, 0.93, 0.65);

    vec3 col = mix(baseCol, midCol, smoothstep(0.0, 0.65, vLocalY));
    col = mix(col, topGlow * flicker, smoothstep(0.50, 1.0, vLocalY));
    gl_FragColor = vec4(col, 0.96);
  }
`,Py=`
  uniform float uTime;
  varying float vLocalY;
  varying vec3 vNormal;

  void main() {
    float angle = atan(vNormal.x, vNormal.z);
    float facet = sin(angle * 24.0) * cos(vLocalY * 28.0) * 0.5 + 0.5;
    float sparkle = pow(facet, 3.0) * (0.85 + 0.15 * sin(uTime * 7.2 + angle * 5.0));
    float coreFlame = exp(-pow((vLocalY - 0.38) * 2.6, 2.0));

    vec3 amberGlass = vec3(0.78, 0.34, 0.08);
    vec3 goldSparkle = vec3(1.0, 0.88, 0.48);
    vec3 hotCore = vec3(1.0, 0.96, 0.78);

    vec3 col = mix(amberGlass, goldSparkle, sparkle * 0.75 + coreFlame * 0.45);
    col = mix(col, hotCore, coreFlame * sparkle * 0.85);

    float rim = pow(1.0 - abs(vNormal.z), 1.8);
    col += vec3(1.0, 0.72, 0.32) * rim * 0.45;

    gl_FragColor = vec4(col, 0.92);
  }
`,Ly=`
  uniform float uTime;
  varying float vLocalY;
  varying vec3 vNormal;

  void main() {
    float angle = atan(vNormal.x, vNormal.z);
    float pleat = sin(angle * 36.0) * 0.5 + 0.5;
    float verticalSeam = smoothstep(0.02, 0.06, abs(sin(angle * 2.0)));
    float bulbCore = exp(-pow((vLocalY - 0.46) * 2.2, 2.0));

    vec3 warmCream = vec3(0.96, 0.78, 0.52);
    vec3 hotAmber  = vec3(1.0, 0.94, 0.76);
    vec3 col = mix(warmCream * (0.84 + 0.16 * pleat), hotAmber, bulbCore * 0.75);
    col *= (0.88 + 0.12 * verticalSeam);

    gl_FragColor = vec4(col, 0.96);
  }
`,Dy=`
  uniform float uTime;
  varying float vFlameY;
  void main() {
    vFlameY = clamp(position.y * 8.0 + 0.5, 0.0, 1.0);
    vec3 pos = position;
    float sway = sin(uTime * 7.8 + modelMatrix[3].x * 4.5 + modelMatrix[3].z * 3.2) * 0.018 * vFlameY;
    pos.x += sway;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
  }
`,Iy=`
  uniform float uTime;
  varying float vFlameY;
  void main() {
    vec3 blueBase = vec3(0.45, 0.68, 1.0);
    vec3 hotWhite = vec3(1.0, 0.98, 0.88);
    vec3 goldTip  = vec3(1.0, 0.62, 0.16);

    vec3 col = mix(blueBase, hotWhite, smoothstep(0.0, 0.35, vFlameY));
    col = mix(col, goldTip, smoothstep(0.55, 1.0, vFlameY));
    gl_FragColor = vec4(col, 0.95);
  }
`,Uy=`
  uniform float uTime;
  varying vec2 vUv;

  void main() {
    float y = vUv.y;
    float wave1 = sin(y * 9.0 - uTime * 2.1) * 0.14 * y;
    float wave2 = cos(y * 14.0 - uTime * 1.6 + 1.4) * 0.09 * y;

    float d1 = abs(vUv.x - 0.46 - wave1);
    float d2 = abs(vUv.x - 0.54 - wave2);

    float wisp1 = exp(-d1 * d1 * 55.0);
    float wisp2 = exp(-d2 * d2 * 65.0) * 0.75;
    float fade = smoothstep(0.0, 0.22, y) * (1.0 - smoothstep(0.55, 1.0, y));

    float alpha = (wisp1 + wisp2) * fade * 0.28;
    if (alpha < 0.01) discard;

    vec3 steamCol = mix(vec3(0.96, 0.84, 0.72), vec3(0.76, 0.82, 0.94), y);
    gl_FragColor = vec4(steamCol, alpha);
  }
`,Ny=`
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;
  void main() {
    vLocalPos = position;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Fy=`
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  varying vec3 vLocalPos;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }

  void main() {
    vec3 N = normalize(vNormal);
    vec3 V = normalize(vec3(0.0, -0.59, 1.60) - vWorldPos);

    // Artisanal speckled stoneware clay & hand-dipped caramel top rim glaze
    // Seamless 3D Cartesian coordinates for speckle noise to eliminate any branch-cut seam
    float speckle = step(0.84, hash21(floor(vec2(vLocalPos.x * 24.0 + vLocalPos.z * 16.0, vLocalPos.y * 85.0))));
    float wheelGroove = sin(vLocalPos.y * 72.0) * 0.5 + 0.5;

    vec3 darkStone  = vec3(0.18, 0.14, 0.13);
    vec3 warmUmber  = vec3(0.32, 0.24, 0.21);
    vec3 caramelLip = vec3(0.68, 0.42, 0.24);

    // Hand-dipped organic wavy glaze line: 2*pi-periodic even harmonics so value and slope are identical across seams
    float angle = atan(vLocalPos.z, vLocalPos.x);
    float glazeLine = 0.54 + 0.022 * sin(angle * 2.0) + 0.012 * cos(angle * 4.0);
    float saucerOuter = smoothstep(0.42, 0.49, length(vLocalPos.xz));
    float dipMask = max(smoothstep(glazeLine - 0.04, glazeLine + 0.04, vLocalPos.y), saucerOuter * 0.75);

    vec3 baseCol = mix(darkStone, warmUmber, 0.35 + 0.45 * wheelGroove + 0.20 * N.y);
    baseCol = mix(baseCol, caramelLip, dipMask * 0.82);
    baseCol -= vec3(0.06) * speckle;

    // Multi-directional warm candle lighting + dusk window rim + front specular sheen on every 3D Lathe rib
    vec3 L_leftCandle  = normalize(vec3(-1.35, -0.35, -0.85) - vWorldPos);
    vec3 L_rightCandle = normalize(vec3(1.15, -0.25, -0.42) - vWorldPos);
    vec3 L_frontWarm   = normalize(vec3(-0.35, 0.45, 1.45));

    float diffL = max(0.0, dot(N, L_leftCandle));
    float diffR = max(0.0, dot(N, L_rightCandle));
    float diffF = max(0.0, dot(N, L_frontWarm));

    vec3 H_front = normalize(L_frontWarm + V);
    vec3 H_left  = normalize(L_leftCandle + V);
    float specF = pow(max(0.0, dot(N, H_front)), 38.0);
    float specL = pow(max(0.0, dot(N, H_left)), 28.0);
    float fresnel = pow(1.0 - max(0.0, dot(N, V)), 2.6);

    vec3 col = baseCol * (0.42 + 0.55 * diffF + 0.65 * diffL + 0.45 * diffR);
    col += vec3(1.0, 0.74, 0.38) * (diffL * 0.28 + specL * 0.65);
    col += vec3(0.98, 0.84, 0.68) * specF * 0.58;
    col += vec3(0.55, 0.64, 0.88) * fresnel * 0.34;

    gl_FragColor = vec4(col, 1.0);
  }
`,Oy=`
  varying vec2 vUv;
  void main() {
    // Cream matboard border around the artwork
    float matBorder =
      smoothstep(0.08, 0.10, vUv.x) * (1.0 - smoothstep(0.90, 0.92, vUv.x)) *
      smoothstep(0.08, 0.10, vUv.y) * (1.0 - smoothstep(0.90, 0.92, vUv.y));

    vec3 matCol = vec3(0.94, 0.86, 0.74);
    vec2 artUV = clamp((vUv - 0.10) / 0.80, 0.0, 1.0);

    vec3 skyGrad = mix(vec3(0.88, 0.54, 0.46), vec3(0.22, 0.28, 0.44), artUV.y);
    float ridge1 = 0.46 + 0.12 * sin(artUV.x * 5.0 + 0.5);
    float ridge2 = 0.30 + 0.08 * cos(artUV.x * 7.2 - 0.8);

    vec3 artCol = skyGrad;
    artCol = mix(artCol, vec3(0.18, 0.20, 0.32), smoothstep(ridge1 + 0.02, ridge1 - 0.02, artUV.y));
    artCol = mix(artCol, vec3(0.10, 0.08, 0.14), smoothstep(ridge2 + 0.02, ridge2 - 0.02, artUV.y));

    // Warm sun / botanical motif in the center of the print
    float sunOrb = 1.0 - smoothstep(0.10, 0.13, length(artUV - vec2(0.52, 0.66)));
    artCol = mix(artCol, vec3(1.0, 0.86, 0.62), sunOrb * 0.85);

    vec3 finalCol = mix(matCol, artCol, matBorder);
    gl_FragColor = vec4(finalCol, 1.0);
  }
`,zy=`
  varying vec2 vUv;
  varying vec3 vWorldPos;
  void main() {
    // Macro waffle / cable knit stitch pattern
    vec2 stitchUV = vUv * vec2(42.0, 36.0);
    float cableWave = sin(stitchUV.x * 3.14159 + sin(stitchUV.y * 3.14159) * 0.65) * 0.5 + 0.5;
    float purlBump  = cos(stitchUV.y * 6.28318) * 0.5 + 0.5;
    float softFold  = sin(vUv.x * 14.0 + vUv.y * 9.0) * 0.5 + 0.5;

    vec3 creamShadow = vec3(0.38, 0.31, 0.28);
    vec3 creamMid    = vec3(0.64, 0.55, 0.50);
    vec3 warmRim     = vec3(0.88, 0.72, 0.58);

    float knitRelief = cableWave * 0.55 + purlBump * 0.25 + softFold * 0.20;
    vec3 col = mix(creamShadow, creamMid, knitRelief);

    // Warm candlelight grazing across the right edge of the blanket facing the desk
    float deskGlow = smoothstep(0.25, 0.95, vUv.x) * (0.7 + 0.3 * softFold);
    col = mix(col, warmRim, deskGlow * 0.48);

    gl_FragColor = vec4(col, 1.0);
  }
`,By=`
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;
  void main() {
    vUv = uv;
    vNormal = normalize(normalMatrix * normal);
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vWorldPos = wp.xyz;
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,ky=`
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vWorldPos;

  void main() {
    // Central midrib and diagonal lateral veins
    float midrib = exp(-abs(vUv.y - 0.5) * 32.0);
    float latVein = exp(-abs(sin((vUv.x * 10.0 - abs(vUv.y - 0.5) * 14.0) * 3.14159)) * 14.0) *
                    smoothstep(0.05, 0.45, abs(vUv.y - 0.5));

    vec3 deepForest = vec3(0.06, 0.12, 0.09);
    vec3 lushJade   = vec3(0.14, 0.24, 0.16);
    vec3 veinTint   = vec3(0.24, 0.36, 0.20);

    vec3 leafCol = mix(deepForest, lushJade, 0.5 + 0.5 * vNormal.y);
    leafCol = mix(leafCol, veinTint, (midrib * 0.65 + latVein * 0.35));

    // Warm subsurface scattering when backlit by nearby desk candles
    float warmBacklight = exp(-length(vWorldPos.xz - vec2(-2.6, -1.5)) * 0.55) +
                          exp(-length(vWorldPos.xz - vec2(2.8, 0.2)) * 0.55);
    float rim = pow(1.0 - abs(vNormal.z), 1.6);
    leafCol += vec3(0.65, 0.42, 0.14) * (rim * 0.42 + warmBacklight * 0.28);

    gl_FragColor = vec4(leafCol, 1.0);
  }
`,Gy=`
  uniform float uTime;
  varying vec2 vUv;

  float hash21(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 19.19);
    return fract(p.x * p.y);
  }

  void main() {
    // Reflected twilight sky & mountain silhouette
    vec3 skyTop  = vec3(0.12, 0.18, 0.32);
    vec3 skyRose = vec3(0.64, 0.40, 0.50);
    vec3 mtnSil  = vec3(0.05, 0.08, 0.15);

    float mtnLine = 0.34 + 0.08 * sin(vUv.x * 4.5 + 0.6);
    vec3 col = mix(skyRose, skyTop, smoothstep(0.32, 0.95, vUv.y));
    col = mix(col, mtnSil, smoothstep(mtnLine + 0.02, mtnLine - 0.02, vUv.y));

    // Tiny reflected valley city lights on the mountain silhouette inside the monitor (slowly pulsing)
    if (vUv.y < mtnLine) {
      vec2 g = floor(vUv * vec2(36.0, 22.0));
      float h = hash21(g);
      if (h > 0.78) {
        float mPulse = 0.30 + 0.70 * (0.5 + 0.5 * sin(uTime * 0.62 + h * 40.0));
        col += vec3(1.0, 0.74, 0.36) * (0.4 + 0.4 * fract(h * 13.0)) * mPulse;
      }
    }

    // Intricate dark tree branch & leaf cluster silhouette reflected across left/center of screen (exact photo match!)
    vec2 leafUV = vUv * vec2(1.4, 1.1);
    float branchReach = (1.0 - vUv.x) * 0.75 + vUv.y * 0.45;
    float leafCluster =
      sin(leafUV.x * 26.0 + sin(leafUV.y * 18.0) * 1.5) *
      cos(leafUV.y * 24.0 + cos(leafUV.x * 14.0) * 1.5);
    float foliageMask = smoothstep(0.42, 0.72, branchReach + leafCluster * 0.24);
    col = mix(col, vec3(0.02, 0.03, 0.06), foliageMask * 0.88);

    // Warm golden candlelight reflection along the right & bottom edge of the glossy display
    float candleGlint = exp(-pow(vUv.x - 0.82, 2.0) * 10.0) * exp(-pow(vUv.y - 0.25, 2.0) * 8.0);
    col += vec3(1.0, 0.68, 0.30) * candleGlint * 0.55;

    // Crisp diagonal glass specular highlight
    float sheen = smoothstep(0.46, 0.54, vUv.x * 0.65 + vUv.y * 0.55);
    col += vec3(0.10, 0.14, 0.22) * sheen * 0.38;

    // Dark bezel border around the screen
    float bezel =
      smoothstep(0.0, 0.028, vUv.x) * (1.0 - smoothstep(0.972, 1.0, vUv.x)) *
      smoothstep(0.0, 0.042, vUv.y) * (1.0 - smoothstep(0.958, 1.0, vUv.y));
    col = mix(vec3(0.03, 0.04, 0.06), col, bezel);

    gl_FragColor = vec4(col, 1.0);
  }
`,Vy=`
  varying vec2 vUv;
  void main() {
    // Brushed warm-lit aluminum keyboard deck
    vec3 aluDeck = mix(vec3(0.55, 0.46, 0.42), vec3(0.78, 0.66, 0.58), vUv.x * 0.6 + vUv.y * 0.4);

    // 15 columns x 6 rows of dark chiclet keycaps
    vec2 padUV = (vUv - vec2(0.04, 0.08)) / vec2(0.92, 0.84);
    if (padUV.x > 0.0 && padUV.x < 1.0 && padUV.y > 0.0 && padUV.y < 1.0) {
      vec2 grid = padUV * vec2(15.0, 6.0);
      vec2 cellId = floor(grid);
      vec2 f = fract(grid);

      // Spacebar on bottom row (row 0, columns 4..9)
      if (cellId.y < 0.5 && cellId.x >= 4.0 && cellId.x <= 9.0) {
        f.x = (padUV.x * 15.0 - 4.0) / 6.0;
      }

      float keyMask =
        smoothstep(0.08, 0.15, f.x) * (1.0 - smoothstep(0.85, 0.92, f.x)) *
        smoothstep(0.10, 0.18, f.y) * (1.0 - smoothstep(0.82, 0.90, f.y));

      // Warm candlelight rim reflection on top/right edge of each keycap
      float keyRim = smoothstep(0.65, 0.88, f.x) + smoothstep(0.68, 0.88, f.y);
      vec3 keyCol = vec3(0.09, 0.10, 0.14) + vec3(0.32, 0.22, 0.16) * keyRim * 0.45;

      aluDeck = mix(aluDeck, keyCol, keyMask);
    }

    gl_FragColor = vec4(aluDeck, 1.0);
  }
`,Hy=`
  varying vec2 vUv;
  void main() {
    // Center spine crease at vUv.x = 0.5
    float spineDist = abs(vUv.x - 0.5);
    float spineShadow = 0.62 + 0.38 * smoothstep(0.0, 0.08, spineDist);
    float pageArch = 0.92 + 0.08 * sin(spineDist * 6.28);

    vec3 paperWarm = vec3(0.92, 0.84, 0.76) * spineShadow * pageArch;

    // Printed editorial layout (photo blocks & text lines on left and right pages)
    vec2 pageUV = vec2(fract(vUv.x * 2.0), vUv.y);
    float margin = smoothstep(0.10, 0.12, pageUV.x) * (1.0 - smoothstep(0.88, 0.90, pageUV.x)) *
                   smoothstep(0.10, 0.12, pageUV.y) * (1.0 - smoothstep(0.88, 0.90, pageUV.y));

    // Editorial illustration block on upper half of left page
    if (vUv.x < 0.5 && pageUV.y > 0.45 && pageUV.y < 0.84 && pageUV.x > 0.14 && pageUV.x < 0.86) {
      vec3 artCol = mix(vec3(0.24, 0.28, 0.38), vec3(0.72, 0.48, 0.42), pageUV.y);
      paperWarm = mix(paperWarm, artCol, 0.75);
    } else if (margin > 0.5) {
      // Faux typography lines
      float lineMask = step(0.45, sin(pageUV.y * 95.0)) * step(0.15, fract(pageUV.x * 2.0));
      paperWarm = mix(paperWarm, vec3(0.28, 0.24, 0.22), lineMask * 0.28);
    }

    gl_FragColor = vec4(paperWarm, 1.0);
  }
`,Wy=`
  varying vec2 vLocalXY;
  void main() {
    vLocalXY = position.xz;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,Xy=`
  uniform float uTime;
  uniform float uShadowScale;
  uniform vec3 uKeyLightDir;
  uniform float uKeyLightIntensity;
  varying vec2 vLocalXY;

  void main() {
    float r = length(vLocalXY);
    if (r > 1.34) discard;

    float sScale = clamp(uShadowScale, 0.45, 0.88);
    float scaledR = r / sScale;
    float circularMask = 1.0 - smoothstep(0.62, 1.14, r);

    // Round contact shadow right under Mochi + soft elliptical cast shadow from AR Key Light
    float contactShadow = 0.34 * exp(-scaledR * scaledR * 4.80) * circularMask;
    vec2 castShift = -uKeyLightDir.xz * 0.18;
    vec2 castCoord = (vLocalXY - castShift) / (sScale * 1.05);
    float castCircularMask = 1.0 - smoothstep(0.62, 1.15, length(vLocalXY - castShift * 0.5));
    float castShadow = clamp(uKeyLightIntensity * 0.22, 0.06, 0.32) * exp(-dot(castCoord, castCoord) * 4.20) * castCircularMask;
    float shadowAlpha = max(contactShadow, castShadow);

    float angle = atan(vLocalXY.y, vLocalXY.x);
    float ringInner = smoothstep(0.91, 0.93, r) * (1.0 - smoothstep(0.94, 0.96, r));
    float dash = smoothstep(-0.15, 0.15, sin(angle * 24.0 - uTime * 1.6));
    float ringOuter = smoothstep(1.16, 1.175, r) * (1.0 - smoothstep(1.185, 1.20, r)) * dash;

    float cardinal = smoothstep(0.985, 0.998, abs(cos(angle * 2.0))) *
                     smoothstep(0.84, 0.86, r) * (1.0 - smoothstep(1.02, 1.04, r));

    vec2 dotGrid = fract(vLocalXY * 7.0) - 0.5;
    float lidarDots = (1.0 - smoothstep(0.06, 0.11, length(dotGrid))) *
                      smoothstep(0.35, 0.85, r) * (1.0 - smoothstep(0.85, 0.92, r)) * 0.22;

    vec3 ringColor = mix(
      vec3(0.38, 0.92, 0.99),
      vec3(1.0, 0.60, 0.82),
      0.4 + 0.4 * sin(uTime * 1.8 + angle * 2.0)
    );
    float ringAlpha = ringInner * 0.46 + ringOuter * 0.34 + cardinal * 0.55 + lidarDots;

    vec3 finalRGB = ringColor * (ringAlpha / max(0.001, shadowAlpha + ringAlpha));
    float finalAlpha = clamp(shadowAlpha + ringAlpha, 0.0, 0.86);
    if (finalAlpha < 0.005) discard;

    gl_FragColor = vec4(finalRGB, finalAlpha);
  }
`,Yy=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 wp = modelMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * viewMatrix * wp;
  }
`,qy=`
  uniform float uTime;
  uniform float uPulse;
  varying vec2 vUv;

  void main() {
    vec2 p = vUv * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float angle = atan(p.y, p.x);

    // Rotating dashed target circle
    float dash = smoothstep(-0.2, 0.2, sin(angle * 12.0 - uTime * 2.5));
    float ring1 = smoothstep(0.76, 0.79, r) * (1.0 - smoothstep(0.83, 0.86, r)) * dash;
    float ring2 = smoothstep(0.92, 0.94, r) * (1.0 - smoothstep(0.97, 0.99, r));

    // Circular cardinal arc ticks (zero square corners)
    float arcTicks = smoothstep(0.88, 0.96, abs(cos(angle * 2.0))) *
                     smoothstep(0.86, 0.88, r) * (1.0 - smoothstep(0.98, 1.0, r));

    // Central pulsing target dot
    float dot = (1.0 - smoothstep(0.04, 0.08, r)) * (0.7 + 0.3 * sin(uTime * 5.0));

    // Expanding placement pulse ripple
    float ripple = (1.0 - smoothstep(uPulse * 0.9, uPulse, r)) * smoothstep(max(0.0, uPulse - 0.15), uPulse, r) * (1.0 - uPulse);

    float alpha = ring1 * 0.75 + ring2 * 0.9 + arcTicks * 0.75 + dot + ripple * 1.2;
    if (alpha < 0.02) discard;

    vec3 col = mix(vec3(0.2, 0.85, 1.0), vec3(1.0, 0.45, 0.75), 0.5 + 0.5 * sin(uTime * 2.0 + angle));
    gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.95));
  }
`,Ky=`
  attribute float aConfidence;
  varying float vConf;
  void main() {
    vConf = aConfidence;
    vec4 mvp = modelViewMatrix * vec4(position, 1.0);
    gl_PointSize = (7.0 + 5.0 * aConfidence) * (3.0 / max(0.2, -mvp.z));
    gl_Position = projectionMatrix * mvp;
  }
`,Zy=`
  uniform float uTime;
  varying float vConf;
  void main() {
    vec2 p = gl_PointCoord * 2.0 - 1.0;
    float r = length(p);
    if (r > 1.0) discard;
    float glow = 1.0 - smoothstep(0.2, 1.0, r);
    float ring = smoothstep(0.65, 0.8, r) * (1.0 - smoothstep(0.85, 1.0, r));
    vec3 col = mix(vec3(0.22, 0.9, 0.95), vec3(1.0, 0.65, 0.85), vConf);
    gl_FragColor = vec4(col, (glow * 0.6 + ring * 0.8) * vConf * 0.85);
  }
`;function jy({scene:i,renderer:t,container:e,keyLight:n,rimLight:s,hemiLight:r,furSystem:o,camera:a}){let l="studio";const c=document.createElement("div");c.id="tiltshift-overlay",c.style.display="none",document.body.appendChild(c);const d=new ce;d.name="EnvStudio",i.add(d);const f=document.createElement("canvas");f.width=256,f.height=256;const h=f.getContext("2d"),u=h.createRadialGradient(128,128,10,128,128,120);u.addColorStop(0,"rgba(0, 0, 0, 0.78)"),u.addColorStop(.45,"rgba(2, 2, 6, 0.38)"),u.addColorStop(1,"rgba(0, 0, 0, 0.0)"),h.fillStyle=u,h.fillRect(0,0,256,256);const g=new jl(f),_=new k(new un(2.7,2.7),new dn({map:g,transparent:!0,depthWrite:!1}));_.rotation.x=-Math.PI/2,_.position.y=-.94,d.add(_);const m=document.createElement("canvas");m.width=64,m.height=64;const p=m.getContext("2d"),M=p.createRadialGradient(32,32,0,32,32,32);M.addColorStop(0,"rgba(255, 255, 255, 1.0)"),M.addColorStop(.35,"rgba(255, 255, 255, 0.85)"),M.addColorStop(.7,"rgba(255, 255, 255, 0.25)"),M.addColorStop(1,"rgba(255, 255, 255, 0.0)"),p.fillStyle=M,p.fillRect(0,0,64,64);const x=new jl(m),b=90,I=new Ce,R=new Float32Array(b*3);for(let E=0;E<b;E++)R[E*3]=(Math.random()-.5)*5.8,R[E*3+1]=(Math.random()-.3)*3.6,R[E*3+2]=(Math.random()-.5)*4.2-.8;I.setAttribute("position",new ke(R,3));const C=new na(I,new ga({color:"#fbcfe8",map:x,size:.036,transparent:!0,opacity:.42,alphaTest:.01,depthWrite:!1}));d.add(C);const D=new ce;D.name="EnvMeadow",D.visible=!1,i.add(D);const L={uTime:{value:0},uWindStrength:{value:.7},uSunDir:{value:new T(.55,.52,.65).normalize()}},v=new k(new Ae(48,64,48),new he({vertexShader:yy,fragmentShader:My,uniforms:L,side:en,depthWrite:!1}));v.renderOrder=-2,D.add(v);const S=new k(new un(2,2),new he({vertexShader:Sy,fragmentShader:wy,uniforms:L,depthTest:!1,depthWrite:!1,transparent:!0,blending:$s}));S.frustumCulled=!1,S.renderOrder=25,D.add(S);let B=928371;const z=()=>(B=B*1664525+1013904223>>>0,B/4294967296),K=110,tt=new Ce,W=new Float32Array(K*3);for(let E=0;E<K;E++)W[E*3]=(z()-.5)*8.5,W[E*3+1]=(z()-.5)*5.2,W[E*3+2]=(z()-.5)*7.5;tt.setAttribute("position",new ke(W,3));const nt=new na(tt,new ga({color:"#ffffff",map:x,size:.048,transparent:!0,opacity:.62,alphaTest:.01,depthWrite:!1}));D.add(nt);const N=new ce;N.name="EnvHighrise",N.visible=!1,i.add(N);const ot={uTime:{value:0},uCreatureXZ:{value:new q(0,0)},uShadowScale:{value:1},uCreatureLift:{value:0},uCreatureSquash:{value:new q(1,1)},uCreatureRot:{value:new q(0,0)},uKeyLightDir:o.sharedUniforms.uKeyLightDir,uKeyLightIntensity:o.sharedUniforms.uKeyLightIntensity,uKeyLightColor:o.sharedUniforms.uKeyLightColor,uFurLength:o.sharedUniforms.uFurLength},pt=new k(new Ae(52,64,48),new he({vertexShader:Ey,fragmentShader:by,uniforms:ot,side:en,depthWrite:!1}));pt.renderOrder=-2,N.add(pt);const Et=new un(18,6.2);Et.rotateX(-Math.PI/2);const Ut=new k(Et,new he({vertexShader:Ty,fragmentShader:Ay,uniforms:ot}));Ut.position.set(0,-.942,-.55),N.add(Ut);const Wt=new $t({color:"#3a2012",roughness:.48,metalness:.05}),j=new k(new It(18,.36,6.2),Wt);j.position.set(0,-1.125,-.55),N.add(j);const it=new $t({color:"#29160d",roughness:.55}),mt=new $t({color:"#0f1015",roughness:.3,metalness:.6}),ut=new k(new It(3.8,5.5,5.6),it);ut.position.set(-4.8,-4,-.6),N.add(ut);const lt=new k(new It(3.8,5.5,5.6),it);lt.position.set(4.6,-4,-.6),N.add(lt);for(let E=0;E<3;E++){const X=-1.68-E*.78,Y=new k(new It(3.5,.68,.08),Wt);Y.position.set(4.6,X,2.22),N.add(Y);const Z=new k(new Ae(.08,10,10),mt);Z.position.set(4.6,X,2.3),N.add(Z)}const ft=new $t({color:"#141722",roughness:.34,metalness:.74}),gt=new $t({color:"#432616",roughness:.42,metalness:.08}),zt=new k(new It(20,.24,1.15),gt);zt.position.set(0,-.68,-3.45),N.add(zt);const _t=new k(new Te(.12,.12,20,20),gt);_t.rotation.z=Math.PI/2,_t.position.set(0,-.68,-2.875),N.add(_t);const P=new k(new It(20,1.1,.9),it);P.position.set(0,-1.31,-3.58),N.add(P);for(const E of[-5.2,-.35,3.85]){const X=new k(new It(.24,16,.28),ft);X.position.set(E,7.2,-3.92),N.add(X);const Y=new k(new It(.32,16,.12),ft);Y.position.set(E,7.2,-3.84),N.add(Y)}const ae=new $t({color:"#f5b942",roughness:.2,metalness:.88,emissive:"#5c3a08",emissiveIntensity:.35}),Vt=new ce;Vt.position.set(-.35,.22,-3.76);const Gt=new k(new It(.08,.26,.03),ae);Vt.add(Gt);const Ct=new k(new Te(.032,.032,.06,14),ae);Ct.rotation.x=Math.PI/2,Ct.position.z=.03,Vt.add(Ct);const Yt=new li([new T(0,0,.05),new T(.04,-.08,.07),new T(.05,-.22,.05)]),kt=new k(new Xn(Yt,14,.016,10,!1),ae);Vt.add(kt),N.add(Vt);const A=new k(new Cn(.095,.016,12,28),ae);A.rotation.x=Math.PI/2,A.position.set(.82,-.938,-1.78),N.add(A);const y=new k(new un(19,15),new he({vertexShader:es,fragmentShader:Cy,uniforms:ot,transparent:!0,depthWrite:!1}));y.position.set(0,7,-3.96),N.add(y);const G=new $t({color:"#d8dee9",roughness:.25,metalness:.84});new $t({color:"#0f141f",roughness:.2,metalness:.45});const Q=new $t({color:"#cbd5e1",roughness:.22,metalness:.82,emissive:"#29211c",emissiveIntensity:.3}),et=new $t({color:"#141926",roughness:.22,metalness:.55,emissive:"#17131a",emissiveIntensity:.22}),$=new ce;$.position.set(.96,-.94,-1.56),$.rotation.y=-.36,$.scale.setScalar(.6);const Lt=new k(new It(1.22,.036,.96),Q);Lt.position.y=.018,$.add(Lt);const dt=new k(new It(1.12,.022,.86),G);dt.position.y=.042,$.add(dt);const xt=new k(new It(.14,.96,.075),Q);xt.position.set(-.17,.48,-.22),xt.rotation.x=.14,$.add(xt);const Jt=new k(new It(.14,.96,.075),Q);Jt.position.set(.17,.48,-.22),Jt.rotation.x=.14,$.add(Jt);const rt=new k(new It(.48,.22,.08),Q);rt.position.set(0,.88,-.16),rt.rotation.x=.14,$.add(rt);const yt=new k(new Cn(.115,.024,14,32),Q);yt.position.set(0,.34,-.24),yt.rotation.x=.14,$.add(yt);const Dt=new li([new T(0,1.15,-.14),new T(.04,.65,-.2),new T(.02,.34,-.24),new T(-.08,.08,-.45),new T(-.22,-.05,-.78)]),Ft=new k(new Xn(Dt,24,.022,10,!1),et);$.add(Ft);const ht=new ce;ht.position.set(0,1.54,-.06),ht.rotation.x=-.09;const Zt=new k(new Te(.085,.085,.44,20),Q);Zt.rotation.z=Math.PI/2,Zt.position.set(0,-.35,-.08),ht.add(Zt);const At=new k(new It(3.72,2.32,.065),Q);At.position.z=-.02,ht.add(At);const ne=new k(new It(3.65,2.26,.08),et);ht.add(ne);const U=new k(new It(3.66,.065,.105),et);U.position.set(0,1.1,.012),ht.add(U);const bt=new k(new It(.065,2.02,.105),et);bt.position.set(-1.795,.12,.012),ht.add(bt);const J=new k(new It(.065,2.02,.105),et);J.position.set(1.795,.12,.012),ht.add(J);const st=new k(new It(3.66,.28,.106),Q);st.position.set(0,-.99,.012),ht.add(st);const Mt=new k(new Te(.052,.052,.012,20),et);Mt.rotation.x=Math.PI/2,Mt.position.set(0,-.99,.066),ht.add(Mt);const Tt=new k(new Ae(.016,10,10),new dn({color:"#fbbf24"}));Tt.position.set(1.52,-.99,.066),ht.add(Tt);const ee=new k(new un(3.52,1.92),new he({vertexShader:es,fragmentShader:Gy,uniforms:ot}));ee.position.set(0,.12,.048),ht.add(ee);const ge=new ce;ge.position.set(0,1.15,.04);const qe=new k(new It(.24,.11,.18),et);qe.position.set(0,-.02,-.02),ge.add(qe);const ie=new k(new Te(.065,.065,.28,18),Q);ie.rotation.z=Math.PI/2,ie.position.set(0,-.08,-.14),ge.add(ie);const He=new k(new Te(.036,.036,2.05,20),et);He.rotation.z=Math.PI/2,He.position.set(0,.04,.1),ge.add(He);for(const E of[-1.03,1.03]){const X=new k(new Te(.038,.038,.04,18),Q);X.rotation.z=Math.PI/2,X.position.set(E,.04,.1),ge.add(X)}const En=new k(new It(1.96,.018,.028),new dn({color:"#fde68a"}));En.position.set(0,.012,.105),ge.add(En),ht.add(ge),$.add(ht),N.add($);const lo=new $t({color:"#23252e",roughness:.88,metalness:.04}),jn=new ce;jn.position.set(.46,-.938,-.44),jn.rotation.y=-.34;const Bn=new k(new It(1.58,.012,.78),lo);Bn.receiveShadow=!0,jn.add(Bn);const ds=new $t({color:"#9a6b3b",roughness:.55,metalness:.35}),fs=new k(new It(1.56,.014,.012),ds);fs.position.set(0,.001,.38),fs.receiveShadow=!0,jn.add(fs);const ps=new k(new It(1.56,.014,.012),ds);ps.position.set(0,.001,-.38),ps.receiveShadow=!0,jn.add(ps),N.add(jn);const rn=new ce;rn.position.set(.56,-.916,-.5),rn.rotation.y=-.34,rn.rotation.x=.075,rn.scale.setScalar(.62);const ms=new $t({color:"#b8c2d1",roughness:.24,metalness:.78,emissive:"#2e231c",emissiveIntensity:.28}),gs=new k(new It(1.94,.058,.76),ms);rn.add(gs);const vs=new k(new Te(.034,.034,1.88,16),ms);vs.rotation.z=Math.PI/2,vs.position.set(0,-.018,-.32),rn.add(vs);const _s=new k(new un(1.88,.7),new he({vertexShader:es,fragmentShader:Vy}));_s.rotation.x=-Math.PI/2,_s.position.y=.03,rn.add(_s);const Bi=new It(.098,.042,.088,4,2,4);Bi.translate(0,.021,0);const ki=Bi.attributes.position;for(let E=0;E<ki.count;E++){let X=ki.getX(E),Y=ki.getY(E),Z=ki.getZ(E);if(Y>.02){X*=.76,Z*=.76;const ct=Math.max(0,1-X*X/(.038*.038));Y-=.0085*ct}ki.setXYZ(E,X,Y,Z)}Bi.computeVertexNormals();const co=new $t({color:"#1e2230",roughness:.3,metalness:.25,emissive:"#3a2418",emissiveIntensity:.26}),w=new $t({color:"#d97706",roughness:.28,metalness:.22,emissive:"#78350f",emissiveIntensity:.35}),F=[];for(let E=0;E<6;E++){const X=-.275+E*.11;if(E===5){const Y=[{x:-.82,w:1.15},{x:-.67,w:1.15},{x:-.51,w:1.25},{x:-.05,w:5.2},{x:.42,w:1.25},{x:.58,w:1.1},{x:.72,w:.95},{x:.84,w:.95}];for(const Z of Y)F.push({x:Z.x,z:X,w:Z.w})}else{const Y=E%2*.022;for(let Z=0;Z<14;Z++){const ct=-.83+Z*.125+Y;ct<.86&&F.push({x:ct,z:X,w:Z===13?1.35:1})}}}const V=new xx(Bi,co,F.length),H=new De;for(let E=0;E<F.length;E++){const X=F[E];H.position.set(X.x,.029,X.z),H.scale.set(X.w,1,1),H.updateMatrix(),V.setMatrixAt(E,H.matrix)}V.instanceMatrix.needsUpdate=!0,rn.add(V);const O=new k(Bi,w);O.position.set(-.83,.031,-.275),rn.add(O),N.add(rn);const at=new ce;at.position.set(.64,-.928,-.14),at.rotation.y=-.42;const St=new Ae(.14,28,20),Rt=St.attributes.position;for(let E=0;E<Rt.count;E++){let X=Rt.getX(E),Y=Rt.getY(E),Z=Rt.getZ(E);Y<0?Y*=.18:Y*=.42*(1-.25*(Z/.14)),X*=.72-.08*Math.sin(Z/.14*3.14159),Z*=1.18,Rt.setXYZ(E,X,Y,Z)}St.computeVertexNormals();const Nt=new k(St,ms);at.add(Nt);const Pt=new $t({color:"#f5b942",roughness:.16,metalness:.88,emissive:"#6b420a",emissiveIntensity:.38}),Xt=new k(new It(.008,.042,.12),co);Xt.position.set(0,.036,-.065),at.add(Xt);const Ot=new k(new Te(.022,.022,.016,18),Pt);Ot.rotation.z=Math.PI/2,Ot.position.set(0,.048,-.068),at.add(Ot),N.add(at),new $t({color:"#26201d",roughness:.22,metalness:.18});const se=new he({vertexShader:Ny,fragmentShader:Fy}),ve=new $t({color:"#8c5332",roughness:.16,metalness:.28,emissive:"#3b1d0c",emissiveIntensity:.35}),be=new $t({color:"#29150a",roughness:.06,metalness:.28}),on=new $t({color:"#9c5a25",roughness:.32,metalness:.08}),le=new he({vertexShader:es,fragmentShader:Uy,uniforms:ot,transparent:!0,depthWrite:!1,side:Mn});function Bt(E,X,Y=1,Z=0){const ct=new ce;ct.position.set(E,-.94,X),ct.rotation.y=Z,ct.scale.setScalar(Y);const wt=new k(new Te(.54,.55,.022,36),gt);wt.position.y=.011,ct.add(wt);function jt(bs,ti,Ts){const vn=bs.attributes.normal;for(let Si=0;Si<Ts;Si++){const wi=Si,Ei=ti*Ts+Si,Or=.5*(vn.getX(wi)+vn.getX(Ei)),zr=.5*(vn.getY(wi)+vn.getY(Ei)),As=.5*(vn.getZ(wi)+vn.getZ(Ei)),ei=Math.hypot(Or,zr,As)||1;vn.setXYZ(wi,Or/ei,zr/ei,As/ei),vn.setXYZ(Ei,Or/ei,zr/ei,As/ei)}vn.needsUpdate=!0}const qt=[new q(0,.024),new q(.24,.024),new q(.27,.018),new q(.3,.032),new q(.4,.056),new q(.49,.092),new q(.515,.105),new q(.502,.116),new q(.475,.102),new q(.38,.066),new q(.26,.038),new q(0,.036)],oe=new Di(qt,48);oe.computeVertexNormals(),jt(oe,48,qt.length);const pe=new k(oe,se);ct.add(pe);const Ne=new k(new Cn(.504,.011,12,48),ve);Ne.rotation.x=Math.PI/2,Ne.position.y=.109,ct.add(Ne);const Kt=[];Kt.push(new q(0,.038)),Kt.push(new q(.235,.038)),Kt.push(new q(.252,.058));const Se=16;for(let bs=0;bs<=Se;bs++){const ti=bs/Se,Ts=.065+ti*.615,vn=Math.sin(ti*Math.PI*.88)*.048+ti*.022,Si=Math.sin(ti*Math.PI*14)*.0055,wi=Math.pow(Math.max(0,ti-.78)/.22,2)*.018,Ei=.268+vn+Si+wi;Kt.push(new q(Ei,Ts))}Kt.push(new q(.326,.696)),Kt.push(new q(.308,.702)),Kt.push(new q(.292,.688)),Kt.push(new q(.282,.59));const _e=new Di(Kt,48);_e.computeVertexNormals(),jt(_e,48,Kt.length);const Fe=new k(_e,se);Fe.rotation.y=Math.PI,ct.add(Fe);const Je=new k(new Cn(.315,.013,14,48),ve);Je.rotation.x=Math.PI/2,Je.position.y=.695,ct.add(Je);const Ze=new k(new dh(.286,32),be);Ze.rotation.x=-Math.PI/2,Ze.position.y=.635,ct.add(Ze);const We=new k(new Cn(.276,.014,10,32),on);We.rotation.x=Math.PI/2,We.position.y=.638,ct.add(We);const Vn=new li([new T(-.29,.56,0),new T(-.42,.59,0),new T(-.49,.48,0),new T(-.47,.31,0),new T(-.38,.18,0),new T(-.27,.15,0)]),Hn=new Xn(Vn,28,.036,14,!1),Qn=new k(Hn,se);ct.add(Qn);const gn=new ce;gn.position.set(.26,.072,.18),gn.rotation.y=-.48;const Wi=new Ae(.075,16,12,0,Math.PI*2,Math.PI*.55,Math.PI*.45);Wi.scale(.78,.42,1.28);const Xi=new k(Wi,Pt);Xi.position.set(0,.012,-.14),gn.add(Xi);const Es=new li([new T(0,-.005,-.06),new T(0,.018,.08),new T(0,.044,.22),new T(0,.052,.34)]),Wn=new k(new Xn(Es,18,.012,10,!1),Pt);gn.add(Wn),ct.add(gn);const Yi=new un(.54,.95),Mi=new k(Yi,le);Mi.position.y=1.15,ct.add(Mi);const Fr=new k(Yi,le);Fr.position.y=1.15,Fr.rotation.y=Math.PI/2,ct.add(Fr),N.add(ct)}Bt(-1.14,-.44,.7,.35);const Ie=new $t({color:"#d6c7bc",roughness:.85}),re=new k(new It(.54,.03,.34),Ie);re.position.set(1.42,-.925,.32),re.rotation.y=-.45,N.add(re);const Re=new ce;Re.position.set(-.52,-.928,-1.24),Re.rotation.y=.24,Re.scale.setScalar(.6);const Jn=new $t({color:"#2b1d16",roughness:.58,emissive:"#1a0f0a",emissiveIntensity:.25}),je=new k(new It(.84,.026,1.2),Jn);je.position.set(-.43,.013,0),Re.add(je);const xs=new k(new It(.84,.026,1.2),Jn);xs.position.set(.43,.013,0),Re.add(xs);const we=new $t({color:"#dfd1c0",roughness:.65,emissive:"#3a2b1d",emissiveIntensity:.24}),bn=new k(new It(.78,.045,1.12),we);bn.position.set(-.4,.038,0),bn.rotation.z=-.04,Re.add(bn);const Gi=new k(new It(.78,.045,1.12),we);Gi.position.set(.4,.038,0),Gi.rotation.z=.04,Re.add(Gi);const Ke=new un(1.6,1.12,36,12);Ke.rotateX(-Math.PI/2);const vi=Ke.attributes.position;for(let E=0;E<vi.count;E++){const X=vi.getX(E),Y=vi.getZ(E),Z=Math.abs(X)/.8,ct=Math.sin(Math.pow(Z,.78)*Math.PI*.92)*.068,wt=Math.pow(Z,3)*Math.pow(Math.abs(Y)/.56,2)*.018;vi.setY(E,.032+ct+wt)}Ke.computeVertexNormals();const Da=new k(Ke,new he({vertexShader:es,fragmentShader:Hy}));Re.add(Da);const ho=new li([new T(0,.036,-.15),new T(.01,.04,.35),new T(.06,.025,.58),new T(.14,.008,.74)]),xf=new $t({color:"#991b1b",roughness:.42,emissive:"#450a0a",emissiveIntensity:.3}),_h=new k(new Xn(ho,20,.014,8,!1),xf);_h.scale.set(1.6,.35,1),Re.add(_h),N.add(Re),new $t({color:"#f59e0b",roughness:.2,metalness:.85,emissive:"#5c3406",emissiveIntensity:.35});const _i=new ce;_i.position.set(-.48,-.922,-.8),_i.rotation.y=.08;const Ia=new k(new Te(.016,.021,.3,16),gt);Ia.rotation.z=Math.PI/2,Ia.position.x=-.06,_i.add(Ia);const Ua=new k(new Cn(.0215,.004,10,20),Pt);Ua.rotation.y=Math.PI/2,Ua.position.x=.09,_i.add(Ua);const Na=new k(new Te(.014,.019,.075,16),et);Na.rotation.z=Math.PI/2,Na.position.x=.13,_i.add(Na);const xh=new wa(.013,.058,12);xh.scale(1,1,.38);const Fa=new k(xh,Pt);Fa.rotation.z=-Math.PI/2,Fa.position.x=.195,_i.add(Fa);const yh=new k(new It(.11,.005,.008),Pt);yh.position.set(-.12,.021,0),_i.add(yh),N.add(_i);const ys=new ce;ys.position.set(.46,-.94,-1.36),ys.rotation.y=-.28,ys.scale.setScalar(.58);const Mh=["#4a2518","#1e3a4c","#5c341e"];let Oa=0;for(let E=0;E<3;E++){const X=1.24-E*.09,Y=.9-E*.06,Z=.145,ct=new $t({color:Mh[E],roughness:.48,emissive:Mh[E],emissiveIntensity:.22}),wt=new ce;wt.position.set((E%2===0?1:-1)*.035,Oa+Z*.5,0),wt.rotation.y=(E-1)*.08;const jt=new k(new It(X,.022,Y),ct);jt.position.y=-Z*.5+.011,wt.add(jt);const qt=new k(new It(X,.022,Y),ct);qt.position.y=Z*.5-.011,wt.add(qt);const oe=new k(new It(X-.045,Z-.044,Y-.038),we);oe.position.set(.012,0,.008),wt.add(oe);const pe=new k(new Te(Z*.5,Z*.5,Y,16),ct);pe.rotation.x=Math.PI/2,pe.scale.set(.55,1,1),pe.position.set(-X*.5+.01,0,0),wt.add(pe);for(const Ne of[-.3,-.1,.1,.3]){const Kt=new k(new Te(Z*.53,Z*.53,.018,14),Pt);Kt.rotation.x=Math.PI/2,Kt.scale.set(.58,1,1),Kt.position.set(-X*.5+.01,0,Ne*Y),wt.add(Kt)}ys.add(wt),Oa+=Z}const za=new k(new fh(.115,0),Pt);za.position.set(-.04,Oa+.095,.04),za.rotation.set(.35,.48,.18),ys.add(za),N.add(ys);const gr=new $t({color:"#7c4828",roughness:.44,metalness:.08,emissive:"#2e1608",emissiveIntensity:.32}),Pn=new ce;Pn.position.set(-.52,-.94,-1.92),Pn.rotation.y=.22;const Sh=new k(new It(.96,.03,.54),gr);Sh.position.y=.015,Pn.add(Sh);const wh=new k(new It(.96,.28,.04),gr);wh.position.set(0,.14,.25),Pn.add(wh);const Eh=new k(new It(.96,.38,.04),gr);Eh.position.set(0,.19,-.25),Pn.add(Eh);for(const E of[-.46,.46]){const X=new k(new It(.04,.34,.54),gr);X.position.set(E,.17,0),Pn.add(X);const Y=new k(new It(.052,.065,.052),Pt);Y.position.set(E,.25,.245),Pn.add(Y)}const bh=new k(new It(.03,.3,.48),gr);bh.position.set(-.08,.15,0),Pn.add(bh);const Ba=new k(new It(.09,.56,.012),Pt);Ba.position.set(-.28,.28,-.05),Ba.rotation.set(.12,.08,.16),Pn.add(Ba);for(const E of[{x:.12,z:.04,rz:-.14,rx:.1,col:"#d97706"},{x:.24,z:-.06,rz:-.22,rx:-.08,col:"#059669"}]){const X=new ce;X.position.set(E.x,.26,E.z),X.rotation.set(E.rx,0,E.rz);const Y=new k(new Te(.018,.018,.44,6),new $t({color:E.col,roughness:.4}));X.add(Y);const Z=new k(new wa(.018,.055,12),new $t({color:"#fde68a",roughness:.5}));Z.position.y=.245,X.add(Z),Pn.add(X)}N.add(Pn);const uo=new $t({color:"#855231",roughness:.4,metalness:.12,emissive:"#381e0d",emissiveIntensity:.32}),yf=new $t({color:"#f5ebd6",roughness:.65,emissive:"#453522",emissiveIntensity:.25}),Mf=new he({vertexShader:es,fragmentShader:Oy});for(const E of[{x:-.68,y:-.26,z:-2.28,w:.68,h:.86,ry:.18},{x:-.18,y:-.32,z:-2.18,w:.54,h:.66,ry:-.12}]){const X=new ce;X.position.set(E.x,E.y,E.z),X.rotation.set(-.2,E.ry,0);const Y=new k(new It(E.w,E.h,.024),yf);X.add(Y);const Z=new k(new un(E.w*.82,E.h*.82),Mf);Z.position.z=.014,X.add(Z);const ct=.052,wt=.064,jt=new k(new It(E.w+.02,ct,wt),uo);jt.position.set(0,E.h*.5-ct*.5,.018),X.add(jt);const qt=new k(new It(E.w+.02,ct,wt),uo);qt.position.set(0,-E.h*.5+ct*.5,.018),X.add(qt);const oe=new k(new It(ct,E.h,wt),uo);oe.position.set(-E.w*.5+ct*.5,0,.018),X.add(oe);const pe=new k(new It(ct,E.h,wt),uo);pe.position.set(E.w*.5-ct*.5,0,.018),X.add(pe);const Ne=.016,Kt=new k(new It(E.w*.84,Ne,.036),Pt);Kt.position.set(0,E.h*.41,.012),X.add(Kt);const Se=new k(new It(E.w*.84,Ne,.036),Pt);Se.position.set(0,-E.h*.41,.012),X.add(Se),N.add(X)}const Sf=new $t({color:"#e7d8c9",roughness:.34,metalness:.08,emissive:"#3d2e22",emissiveIntensity:.26}),wf=new $t({color:"#b45309",roughness:.14,metalness:.18,emissive:"#451a03",emissiveIntensity:.32,transparent:!0,opacity:.9}),Ef=[new q(0,0),new q(.62,0),new q(.68,.06),new q(.95,.28),new q(1.02,.52),new q(.86,.72),new q(.38,.84),new q(.32,.96),new q(.44,1.02),new q(.38,1.04),new q(.28,.96)],Th=new Di(Ef,32);Th.computeVertexNormals();for(const E of[{x:-1.18,y:-.56,z:-3.22,r:.22,h:.62,apothecary:!1},{x:.24,y:-.56,z:-3.28,r:.17,h:.52,apothecary:!0},{x:1.48,y:-.56,z:-3.24,r:.19,h:.56,apothecary:!0}]){const X=E.apothecary?wf:Sf,Y=new k(Th,X);Y.position.set(E.x,E.y,E.z),Y.scale.set(E.r,E.h,E.r),N.add(Y);const Z=new k(new Cn(E.r*.36,.012,10,24),Pt);if(Z.rotation.x=Math.PI/2,Z.position.set(E.x,E.y+E.h*.96,E.z),N.add(Z),E.apothecary){const ct=new k(new ph(E.r*.42,1),Pt);ct.scale.set(.85,1.25,.85),ct.position.set(E.x,E.y+E.h*1.1,E.z),N.add(ct)}else for(const ct of[-1,.2,1.1]){const wt=new li([new T(E.x,E.y+E.h*.92,E.z),new T(E.x+ct*.08,E.y+E.h*1.25,E.z+.04),new T(E.x+ct*.22,E.y+E.h*1.52,E.z+.08)]),jt=new k(new Xn(wt,14,.01,8,!1),Pt);N.add(jt)}}const Ah=new he({vertexShader:sc,fragmentShader:Ry,uniforms:ot,transparent:!0}),Ch=new he({vertexShader:sc,fragmentShader:Py,uniforms:ot,transparent:!0}),bf=new he({vertexShader:sc,fragmentShader:Ly,uniforms:ot,transparent:!0,side:Mn}),Ms=new ce;Ms.position.set(-1.68,-.56,-2.85);const Tf=[new q(0,0),new q(.18,0),new q(.19,.03),new q(.14,.05),new q(.2,.16),new q(.16,.28),new q(.06,.34),new q(.03,.46)],Rh=new Di(Tf,32);Rh.computeVertexNormals();const Af=new k(Rh,se);Ms.add(Af);const Ph=new k(new Te(.022,.028,.18,16),Pt);Ph.position.y=.42,Ms.add(Ph);const fo=new Te(.2,.34,.38,72,12,!0);fo.translate(0,.5,0);const vr=fo.attributes.position;for(let E=0;E<vr.count;E++){let X=vr.getX(E);const Y=vr.getY(E);let Z=vr.getZ(E);const ct=Math.atan2(Z,X),wt=Math.cos(ct*36)*.022,jt=Math.hypot(X,Z);if(jt>.01){const qt=(jt+wt)/jt;X*=qt,Z*=qt}vr.setXYZ(E,X,Y,Z)}fo.computeVertexNormals();const Lh=new k(fo,bf);Lh.position.y=.38,Ms.add(Lh);const ka=new k(new Cn(.2,.008,10,36),Pt);ka.rotation.x=Math.PI/2,ka.position.y=.76,Ms.add(ka),N.add(Ms);const Cf=new he({vertexShader:Dy,fragmentShader:Iy,uniforms:ot,transparent:!0}),po=document.createElement("canvas");po.width=128,po.height=128;const Ga=po.getContext("2d"),_r=Ga.createRadialGradient(64,64,2,64,64,62);_r.addColorStop(0,"rgba(255, 248, 215, 0.96)"),_r.addColorStop(.3,"rgba(251, 146, 60, 0.52)"),_r.addColorStop(.68,"rgba(234, 88, 12, 0.16)"),_r.addColorStop(1,"rgba(234, 88, 12, 0.0)"),Ga.fillStyle=_r,Ga.fillRect(0,0,128,128);const Rf=new jl(po),Pf=new sf({map:Rf,transparent:!0,depthWrite:!1,blending:$s}),Lf=[{x:.82,y:-.94,z:-1.08,r:.165,h:.54,votive:!1,pleated:!1},{x:.38,y:-.94,z:-1.02,r:.135,h:.32,votive:!0,pleated:!1},{x:-1.62,y:-.94,z:-.82,r:.155,h:.42,votive:!0,pleated:!1}],xr=new Te(1,1.02,1,56,32,!1);xr.translate(0,.5,0);const yr=xr.attributes.position;for(let E=0;E<yr.count;E++){let X=yr.getX(E),Y=yr.getY(E),Z=yr.getZ(E);const ct=Math.hypot(X,Z),wt=Math.atan2(Z,X);if(Y>.88){const jt=Math.max(0,(Y-.88)/.12),qt=(Math.sin(wt*3+.6)*.055+Math.cos(wt*5-1.1)*.032+Math.sin(wt*8+2)*.015)*Math.pow(Math.min(1,ct),1.5),oe=-.095*Math.max(0,1-ct*ct*1.15);Y+=jt*(qt+oe)}if(ct>.75){const jt=Math.exp(-Math.pow((wt-.45)*4.5,2))*Math.max(0,Math.sin((Y-.32)*3.14159)),qt=Math.exp(-Math.pow((wt+1.25)*5.2,2))*Math.max(0,Math.sin((Y-.48)*3.8)),oe=Math.exp(-Math.pow((wt-2.15)*4.8,2))*Math.max(0,Math.sin((Y-.22)*2.9)),pe=Math.exp(-Math.pow(wt-.45,2)*22)*Math.exp(-Math.pow(Y-.36,2)*180)*.09+Math.exp(-Math.pow(wt+1.25,2)*24)*Math.exp(-Math.pow(Y-.52,2)*180)*.08,Ne=1+(jt*.065+qt*.055+oe*.05+pe);X*=Ne,Z*=Ne}yr.setXYZ(E,X,Y,Z)}xr.computeVertexNormals();const mo=new Te(1.02,.88,1,64,24,!1);mo.translate(0,.5,0);const Mr=mo.attributes.position;for(let E=0;E<Mr.count;E++){let X=Mr.getX(E),Y=Mr.getY(E),Z=Mr.getZ(E);const ct=Math.hypot(X,Z),wt=Math.atan2(Z,X);if(ct>.55){const qt=1+(Math.cos(wt*22)*.052+Math.sin(Y*28)*.018);X*=qt,Z*=qt}else Y>.95&&(Y=.62);Mr.setXYZ(E,X,Y,Z)}mo.computeVertexNormals();const Df=[new q(0,0),new q(1.08,0),new q(1.22,.025),new q(1.26,.068),new q(1.2,.076),new q(1.12,.036),new q(0,.032)],Dh=new Di(Df,36);Dh.computeVertexNormals();const If=new li([new T(0,-.04,0),new T(.004,.015,.002),new T(.012,.055,-.004)]),Uf=new Xn(If,12,.0075,8,!1),Nf=new $t({color:"#1c1512",roughness:.9}),Ff=new dn({color:"#ff5500"}),Ih=new Ae(.058,16,14);Ih.scale(.56,2.15,.56);const Uh=new Ae(.032,12,10);Uh.scale(.52,1.65,.52);const Of=new dn({color:"#fffbeb"});for(const E of Lf){const X=new k(Dh,Pt);X.position.set(E.x,E.y,E.z),X.scale.set(E.r,1,E.r),N.add(X);const Y=E.y+.028;if(E.votive){const wt=new k(xr,Ah);wt.position.set(E.x,Y+.02,E.z),wt.scale.set(E.r*.82,E.h*.68,E.r*.82),N.add(wt);const jt=new k(mo,Ch);jt.position.set(E.x,Y,E.z),jt.scale.set(E.r,E.h,E.r),N.add(jt);const qt=new k(new Cn(E.r*1.01,E.r*.065,12,40),Ch);qt.rotation.x=Math.PI/2,qt.position.set(E.x,Y+E.h,E.z),N.add(qt)}else{const wt=new k(xr,Ah);wt.position.set(E.x,Y,E.z),wt.scale.set(E.r,E.h,E.r),N.add(wt)}if(!E.pleated){const wt=E.votive?Y+E.h*.68:Y+E.h*.94,jt=new k(Uf,Nf);jt.position.set(E.x,wt,E.z),N.add(jt);const qt=new k(new Ae(.011,8,8),Ff);qt.position.set(E.x+.011,wt+.052,E.z-.003),N.add(qt);const oe=new k(Uh,Of);oe.position.set(E.x+.008,wt+.082,E.z),N.add(oe);const pe=new k(Ih,Cf);pe.position.set(E.x+.008,wt+.105,E.z),N.add(pe)}const Z=new vx(Pf);Z.position.set(E.x,Y+E.h*.85,E.z);const ct=E.r*5.8;Z.scale.set(ct,ct,1),N.add(Z)}const zf=new $t({color:"#1a120b",roughness:.35,metalness:.75,wireframe:!0}),Nh=new k(new Te(.38,.44,1.05,12,4),zf);Nh.position.set(-4.25,-1.95,-.85),N.add(Nh);const Bf=new $t({color:"#784b2a",roughness:.82}),Fh=new k(new Te(.68,.56,1.15,18),Bf);Fh.position.set(-.25,-2.55,-.85),N.add(Fh);const Oh=new $t({color:"#8c7a6b",roughness:.78,metalness:.02}),Va=new $t({color:"#28150c",roughness:.45}),zh=new he({vertexShader:es,fragmentShader:zy}),kn=new ce;kn.position.set(-3.95,-1.65,.65),kn.rotation.y=.52;const Ha=new k(new It(1.85,2.55,.52),Oh);Ha.position.set(0,1.15,-.55),Ha.rotation.x=-.22,kn.add(Ha);const kf=new Ae(.055,10,10);for(const E of[.65,1.25,1.85])for(const X of[-.42,.42]){const Y=new k(kf,Va);Y.position.set(X,E,-.28+(E-1.15)*.22),kn.add(Y)}const Bh=new k(new It(1.85,.48,1.65),Oh);Bh.position.set(0,0,.15),kn.add(Bh);const Wa=new It(1.42,.22,1.38,12,4,12),Sr=Wa.attributes.position;for(let E=0;E<Sr.count;E++){const X=Sr.getX(E),Y=Sr.getY(E),Z=Sr.getZ(E),ct=Math.sin(X*5.5+Z*4.2)*.045+Math.cos(Z*7)*.025;Sr.setY(E,Y+ct)}Wa.computeVertexNormals();const Xa=new k(Wa,zh);Xa.position.set(.12,.28,.22),Xa.rotation.y=.24,kn.add(Xa);const Ya=new k(new It(.82,1.15,.62),zh);Ya.position.set(-.52,1.92,-.78),Ya.rotation.set(-.22,.12,.18),kn.add(Ya);const kh=new k(new It(.24,.14,1.65),Va);kh.position.set(.92,.62,.1),kn.add(kh);const qa=new k(new It(.18,.72,.22),Va);qa.position.set(.92,.28,.42),qa.rotation.x=-.38,kn.add(qa),N.add(kn);const Ss=new ce;Ss.position.set(-1.75,-.94,-1.48);const Gf=[new q(0,0),new q(.25,0),new q(.28,.03),new q(.22,.04),new q(.28,.22),new q(.32,.42),new q(.34,.46),new q(.3,.48),new q(.27,.4)],Gh=new Di(Gf,32);Gh.computeVertexNormals();const Vf=new k(Gh,se);Ss.add(Vf);const Hf=new $t({color:"#1f140e",roughness:.92}),Ka=new k(new Ae(.27,20,12,0,Math.PI*2,0,Math.PI*.5),Hf);Ka.scale.set(1,.32,1),Ka.position.y=.38,Ss.add(Ka);const Vh=new he({vertexShader:By,fragmentShader:ky,side:Mn}),wr=new Ae(.24,16,12);wr.scale(1.55,.08,.78);const Er=wr.attributes.position;for(let E=0;E<Er.count;E++){const X=Er.getX(E),Y=Er.getY(E),Z=Er.getZ(E),ct=-Math.pow(X/.37,2)*.055+Math.abs(Z)*.14;Er.setY(E,Y+ct)}wr.computeVertexNormals();const Wf=new $t({color:"#1e3a23",roughness:.55,emissive:"#0d1f12",emissiveIntensity:.3});for(let E=0;E<14;E++){const X=E/14*Math.PI*2+(z()-.5)*.25,Y=.2+E%3*.1+z()*.08,Z=.58+(2-E%3)*.15+z()*.1,ct=Math.cos(X)*Y,wt=Math.sin(X)*Y,jt=new li([new T(Math.cos(X)*.05,.4,Math.sin(X)*.05),new T(ct*.55,Z+.06,wt*.55),new T(ct,Z,wt)]),qt=new k(new Xn(jt,14,.011,8,!1),Wf);Ss.add(qt);const oe=new k(wr,Vh);oe.position.set(ct*1.08,Z-.01,wt*1.08),oe.rotation.set((z()-.5)*.45,-X,-.35-E%3*.12),oe.scale.setScalar(.48+z()*.24),Ss.add(oe)}N.add(Ss);for(let E=0;E<28;E++){const X=new k(wr,Vh);let Y=0,Z=0,ct=0;E<16?(Y=-1.6-z()*1.8,Z=.65+z()*1.4,ct=-2.2-z()*1):(Y=1.45+z()*1.2,Z=-1.25+z()*.75,ct=.35+z()*.75),X.position.set(Y,Z,ct),X.rotation.set((z()-.5)*.95,z()*Math.PI,(z()-.5)*.85),X.scale.setScalar(.55+z()*.75),N.add(X)}const Hh=65,Wh=new Ce,go=new Float32Array(Hh*3);for(let E=0;E<Hh;E++)go[E*3]=(z()-.5)*6.5,go[E*3+1]=(z()-.25)*3.4,go[E*3+2]=(z()-.5)*3.8-.8;Wh.setAttribute("position",new ke(go,3));const Za=new na(Wh,new ga({color:"#fde68a",map:x,size:.048,transparent:!0,opacity:.62,alphaTest:.01,depthWrite:!1,blending:$s}));N.add(Za);const ja=new fd("#fb923c",2.25,14,1.35);ja.position.set(2.6,.85,-.85),N.add(ja);const Ja=new fd("#fdba74",1.65,12,1.4);Ja.position.set(-2.2,.75,-1.65),N.add(Ja);const Vi=new ce;Vi.name="EnvAR",Vi.visible=!1,i.add(Vi);const br={uTime:{value:0},uShadowScale:{value:1},uKeyLightDir:o.sharedUniforms.uKeyLightDir,uKeyLightIntensity:o.sharedUniforms.uKeyLightIntensity},Xh=new un(2.8,2.8);Xh.rotateX(-Math.PI/2);const Gn=new k(Xh,new he({vertexShader:Wy,fragmentShader:Xy,uniforms:br,transparent:!0,depthWrite:!1}));Gn.position.y=-.94,Vi.add(Gn);const vo={uTime:br.uTime,uPulse:{value:0}},Yh=new un(1.6,1.6);Yh.rotateX(-Math.PI/2);const $n=new k(Yh,new he({vertexShader:Yy,fragmentShader:qy,uniforms:vo,transparent:!0,depthWrite:!1}));$n.position.y=-.94,$n.visible=!1,Vi.add($n);const Tr=48,qh=new Float32Array(Tr*3),Kh=new Float32Array(Tr);for(let E=0;E<Tr;E++)qh[E*3+1]=-50,Kh[E]=0;const Ar=new Ce;Ar.setAttribute("position",new ke(qh,3)),Ar.setAttribute("aConfidence",new ke(Kh,1));const Xf=new he({vertexShader:Ky,fragmentShader:Zy,uniforms:{uTime:br.uTime},transparent:!0,depthWrite:!1,blending:$s}),Yf=new na(Ar,Xf);Vi.add(Yf);const Ue=document.createElement("video");Ue.id="ar-camera-video",Ue.setAttribute("autoplay",""),Ue.setAttribute("playsinline",""),Ue.setAttribute("muted",""),Ue.muted=!0,Ue.style.display="none",document.body.insertBefore(Ue,e);const an=document.createElement("canvas");an.id="ar-fallback-canvas",an.width=640,an.height=360,an.style.display="none",document.body.insertBefore(an,e);const ln=an.getContext("2d");let _o=null,xi=!1,ws=!0,xo="user",$a=null,Cr=null,Hi=-.94,Rr="Floor / Ground",Pr=.94,yo=0,Mo=-.94,Lr=0,Zh=0,Dr=!0,Ir=null,jh=0,Qa=-32,tl=1.42,el=1.25,Ur=.68,So=1.08,nl=255,il=253,sl=247,rl=224,ol=242,al=254,ll=71,cl=85,hl=105,ul=5200,Jh=100;function dl(E,X,Y){const Z=Math.max(0,Math.min(255,Math.round(E))).toString(16).padStart(2,"0"),ct=Math.max(0,Math.min(255,Math.round(X))).toString(16).padStart(2,"0"),wt=Math.max(0,Math.min(255,Math.round(Y))).toString(16).padStart(2,"0");return`#${Z}${ct}${wt}`}const fl=document.createElement("canvas");fl.width=160,fl.height=90;const wo=fl.getContext("2d",{willReadFrequently:!0}),pl=new T,qf=new T(0,1,0),yi=new ao,Nr=new q,Eo=new hf;function ml(E,X=!1){if(!Dr||!X&&E-jh<.1)return;jh=E;const Y=xi&&Ue.readyState>=2?Ue:an;if(Y)try{wo.drawImage(Y,0,0,160,90);const ct=wo.getImageData(0,0,160,90).data;let wt=0,jt=0,qt=0,oe=0,pe=0,Ne=0,Kt=0,Se=0,_e=0,Fe=0,Je=0,Ze=0,We=0,Vn=0,Hn=0,Qn=0,gn=0,Wi=0,Xi=0,Es=0,Wn=0;for(let Tn=4;Tn<86;Tn+=2)for(let Ln=4;Ln<156;Ln+=3){const qi=(Tn*160+Ln)*4,kr=ct[qi],Rs=ct[qi+1],Gr=ct[qi+2],Ps=(kr*299+Rs*587+Gr*114)/1e3;wt+=Ps,jt++;const cu=ws?160-Ln:Ln;cu<80?(qt+=Ps,pe++):(oe+=Ps,Ne++);const fp=Ln>38&&Ln<122&&Tn>12&&Tn<84,hu=kr>Rs*1.07&&Rs>=Gr*.96&&Ps<218,_l=fp&&hu?.03:hu?.15:1;if(Tn<45){const fn=_l*(.3+.7*Math.max(0,(Ps-80)/175));Vn+=kr*fn,Hn+=Rs*fn,Qn+=Gr*fn,gn+=fn}else{const fn=_l*.5;Wi+=kr*fn,Xi+=Rs*fn,Es+=Gr*fn,Wn+=fn}if(Tn<76){const fn=Math.max(.01,(Ps-45)/210),Ao=fn*fn*fn*fn;Kt+=(cu/160*2-1)*Ao,Se+=(1-Tn/90)*Ao,_e+=Ao;const Co=Ao*_l;Fe+=kr*Co,Je+=Rs*Co,Ze+=Gr*Co,We+=Co}}const Yi=jt>0?wt/jt:128,Mi=Math.max(.12,Math.min(1.3,Yi/155)),Fr=pe>0?qt/pe:Yi,ti=((Ne>0?oe/Ne:Yi)-Fr)/Math.max(18,Yi),Ts=_e>0?Kt/_e:0,vn=Math.max(-1,Math.min(1,Ts*1.45+ti*1.65)),Si=Math.max(-165,Math.min(165,vn*155)),wi=Math.max(.35,Math.min(2.35,.28+Math.pow(Mi,1.3)*1.55)),Ei=Math.max(.22,Math.min(1.85,.2+Mi*1.15)),Or=Math.max(.32,Math.min(.95,.3+Mi*.48)),zr=Math.max(.75,Math.min(1.26,.75+Mi*.38)),As=We>.001?Fe/We:254,ei=We>.001?Je/We:251,nu=We>.001?Ze/We:246,Cs=(As+ei+nu)/3,iu=Cs+(As-Cs)*1.15,su=Cs+(ei-Cs)*1.15,ru=Cs+(nu-Cs)*1.15,vl=Math.max(1,iu,su,ru),ou=iu/vl*255,op=su/vl*255,au=ru/vl*255,ap=Math.max(212,Math.min(255,ou*.48+255*.52)),lp=Math.max(212,Math.min(255,op*.48+252*.52)),cp=Math.max(208,Math.min(255,au*.48+248*.52)),hp=(au+40)/(ou+40),up=Math.round(Math.max(2700,Math.min(8500,2600+hp*2900))/50)*50,$e=X?1:.38;if(Qa+=(Si-Qa)*$e,tl+=(wi-tl)*$e,el+=(Ei-el)*$e,Ur+=(Or-Ur)*$e,So+=(zr-So)*$e,nl+=(ap-nl)*$e,il+=(lp-il)*$e,sl+=(cp-sl)*$e,ul=Math.round((ul*(1-$e)+up*$e)/50)*50,Jh=Math.round(Mi*100),gn>.001){const Tn=Vn/gn,Ln=Hn/gn,qi=Qn/gn;rl+=(Math.max(195,Math.min(255,Tn*.45+235*.55))-rl)*$e,ol+=(Math.max(195,Math.min(255,Ln*.45+242*.55))-ol)*$e,al+=(Math.max(195,Math.min(255,qi*.45+250*.55))-al)*$e}if(Wn>.001){const Tn=Wi/Wn,Ln=Xi/Wn,qi=Es/Wn;ll+=(Math.max(95,Math.min(210,Tn*.45+115*.55))-ll)*$e,cl+=(Math.max(95,Math.min(210,Ln*.45+120*.55))-cl)*$e,hl+=(Math.max(95,Math.min(210,qi*.45+135*.55))-hl)*$e}const dp=dl(nl,il,sl),To=dl(rl,ol,al),lu=dl(ll,cl,hl);r.color.set(To),r.groundColor.set(lu),r.intensity=Ur*1.35,s.color.set(To),t.toneMappingExposure=So;const Br=o.sharedUniforms;Br.uAmbientIntensity.value=Ur,Br.uRimLightColor.value.set(To),Br.uEnvSkyColor.value.set(To),Br.uEnvGroundColor.value.set(lu),Br.uEnvTintStrength.value=.2,typeof Ir=="function"&&Ir({isManualReset:!1,keyColor:dp,lightAngle:Math.round(Qa),lightIntensity:Number(tl.toFixed(2)),rimIntensity:Number(el.toFixed(2)),ambientIntensity:Number(Ur.toFixed(2)),exposure:Number(So.toFixed(2)),kelvin:ul,luminancePct:Jh})}catch{}}function Kf(E){if(E-Zh<1.5)return;Zh=E;const X=xi&&Ue.readyState>=2?Ue:an;if(X)try{wo.drawImage(X,0,0,160,90);const Z=wo.getImageData(0,0,160,90).data;let ct=0,wt=55,jt=0,qt=0;for(let Kt=25;Kt<80;Kt++){let Se=0;for(let _e=15;_e<145;_e+=3){const Fe=(Kt*160+_e)*4,Je=((Kt-2)*160+_e)*4,Ze=((Kt+2)*160+_e)*4,We=(Z[Fe]*299+Z[Fe+1]*587+Z[Fe+2]*114)/1e3,Vn=(Z[Je]*299+Z[Je+1]*587+Z[Je+2]*114)/1e3,Hn=(Z[Ze]*299+Z[Ze+1]*587+Z[Ze+2]*114)/1e3,Qn=Math.abs(Hn-Vn);Se+=Qn,Kt>45&&(jt+=Qn,qt++)}Se>ct&&(ct=Se,wt=Kt)}const oe=qt>0?jt/qt:0;wt>=32&&wt<=65&&oe>8?(Hi=-.52,Rr="Tabletop / Desk",Pr=Math.min(.97,.84+oe*.005)):(Hi=-.94,Rr="Floor / Ground",Pr=Math.min(.96,.86+oe*.003));const pe=[];for(let Kt=26;Kt<85;Kt+=4)for(let Se=12;Se<148;Se+=5){const _e=(Kt*160+Se)*4,Fe=(Kt*160+(Se-2))*4,Je=(Kt*160+(Se+2))*4,Ze=((Kt-2)*160+Se)*4,We=((Kt+2)*160+Se)*4,Vn=(Z[_e]*299+Z[_e+1]*587+Z[_e+2]*114)/1e3,Hn=(Z[Fe]*299+Z[Fe+1]*587+Z[Fe+2]*114)/1e3,Qn=(Z[Je]*299+Z[Je+1]*587+Z[Je+2]*114)/1e3,gn=(Z[Ze]*299+Z[Ze+1]*587+Z[Ze+2]*114)/1e3,Wi=(Z[We]*299+Z[We+1]*587+Z[We+2]*114)/1e3,Xi=Math.abs(Qn-Hn),Es=Math.abs(Wi-gn),Wn=Xi+Es;Wn>16&&pe.push({x:Se,y:Kt,score:Wn,lum:Vn})}pe.sort((Kt,Se)=>Se.score-Kt.score);const Ne=pe.slice(0,Tr);if(yo=Ne.length,a){const Kt=Ar.attributes.position,Se=Ar.attributes.aConfidence;for(let _e=0;_e<Tr;_e++)if(_e<Ne.length){const Fe=Ne[_e],Je=ws?160-Fe.x:Fe.x;if(Nr.x=Je/160*2-1,Nr.y=-(Fe.y/90)*2+1,Eo.setFromCamera(Nr,a),yi.copy(Eo.ray),yi.direction.y<-.01){const Ze=(Hi-yi.origin.y)/yi.direction.y,We=yi.origin.x+yi.direction.x*Ze,Vn=Hi+(Fe.lum/255-.5)*.04,Hn=yi.origin.z+yi.direction.z*Ze;Kt.setXYZ(_e,We,Vn,Hn),Se.setX(_e,Math.min(1,Fe.score/75))}else Kt.setXYZ(_e,0,-50,0),Se.setX(_e,0)}else Kt.setXYZ(_e,0,-50,0),Se.setX(_e,0);Kt.needsUpdate=!0,Se.needsUpdate=!0}typeof Cr=="function"&&Cr({surfaceType:Rr,planeY:Hi,confidence:Pr,featureCount:yo})}catch{}}function $h(E,X){if(!a)return null;Nr.set(E,X),Eo.setFromCamera(Nr,a);const Y=Eo.ray,Z=X>-.15,ct=Z?-.52:-.94,wt=Z?"Tabletop / Desk":"Floor / Ground",jt=Z?.94:.96;let qt=4;Y.direction.y<-.01&&(qt=(ct-Y.origin.y)/Y.direction.y,qt=Math.max(.2,qt)),pl.copy(Y.origin).addScaledVector(Y.direction,qt);const pe=Y.origin.distanceTo(pl)*.42;return Hi=ct,Rr=wt,Pr=jt,typeof Cr=="function"&&Cr({surfaceType:wt,planeY:ct,confidence:jt,featureCount:yo}),{point:pl.clone(),normal:qf,depth:pe,planeY:ct,surfaceType:wt,confidence:jt}}function Zf(E){Lr=1,vo.uPulse.value=1,E&&(Mo=E.y,Gn.position.set(E.x,E.y,E.z))}function jf(E){E&&(Mo=E.y,Gn.position.set(E.x,E.y,E.z))}function Jf(){Mo=-.94,Gn.position.set(0,-.94,0),isSurfaceLocked=!1}function $f(E,X,Y){if(!Y||l!=="ar"){$n.visible=!1;return}const Z=$h(E,X);Z?($n.position.set(Z.point.x,Z.planeY+.005,Z.point.z),$n.visible=!0):$n.visible=!1}function Qf(E){Cr=E}function bo(E,X){typeof $a=="function"&&$a(E,X)}function Qh(){const E=ws?"scaleX(-1)":"scaleX(1)";Ue.style.transform=E}Qh();async function gl(){if(tu(),an.style.display="block",!navigator.mediaDevices||typeof navigator.mediaDevices.getUserMedia!="function"){xi=!1,Ue.style.display="none",an.style.display="block",bo("Simulated AR Room Feed (Camera API unavailable)",!1);return}bo("Requesting camera access...",!1);try{const E=new Promise((Y,Z)=>{setTimeout(()=>Z(new Error("Camera request timed out")),1200)});let X=null;try{X=await Promise.race([navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:xo},width:{ideal:1920},height:{ideal:1080}},audio:!1}),E])}catch{X=await Promise.race([navigator.mediaDevices.getUserMedia({video:!0,audio:!1}),E])}if(l!=="ar"){X.getTracks().forEach(Y=>Y.stop());return}_o=X,Ue.srcObject=X,await Ue.play(),xi=!0,an.style.display="none",Ue.style.display="block",bo("Live Camera Active",!0)}catch{if(l!=="ar")return;xi=!1,Ue.style.display="none",an.style.display="block",bo("Simulated AR Room Feed (Camera permission declined)",!1)}}function tu(){_o&&(_o.getTracks().forEach(E=>E.stop()),_o=null),Ue.srcObject=null,Ue.style.display="none",an.style.display="none",xi=!1}function eu(E){if(!ln)return;const X=an.width,Y=an.height,Z=ln.createLinearGradient(0,0,0,Y);Z.addColorStop(0,"#cbd5e1"),Z.addColorStop(.48,"#94a3b8"),Z.addColorStop(.52,"#64748b"),Z.addColorStop(1,"#334155"),ln.fillStyle=Z,ln.fillRect(0,0,X,Y);const ct=Math.sin(E*.4)*28,wt=Math.cos(E*.3)*14,jt=ln.createRadialGradient(X*.65+ct,Y*.32+wt,20,X*.65+ct,Y*.32+wt,240);jt.addColorStop(0,"rgba(254, 249, 195, 0.45)"),jt.addColorStop(1,"rgba(254, 249, 195, 0.0)"),ln.fillStyle=jt,ln.fillRect(0,0,X,Y),ln.strokeStyle="rgba(103, 232, 249, 0.45)",ln.lineWidth=1.2;for(let qt=0;qt<14;qt++){const oe=(qt*97+50)%(X-80)+40+ct*(.4+qt%3*.25),pe=(qt*67+120)%(Y-90)+60+wt*.5;ln.beginPath(),ln.moveTo(oe-5,pe),ln.lineTo(oe+5,pe),ln.moveTo(oe,pe-5),ln.lineTo(oe,pe+5),ln.stroke()}}function tp(E){const X=xy(E,"studio");l=X,document.body.setAttribute("data-env",X),d.visible=X==="studio",D.visible=X==="meadow",N.visible=X==="highrise",Vi.visible=X==="ar",c.style.display=X==="highrise"?"block":"none",X==="ar"?(Gn.scale.set(.35,.35,.35),$n.scale.set(.35,.35,.35),xi||eu(0),gl()):(Gn.scale.set(1,1,1),$n.scale.set(1,1,1),tu());const Y=io.find(ct=>ct.id===X)||io[0];n.color.set(Y.keyColor),s.color.set(Y.rimColor),Y.rimLightPos&&s.position.set(Y.rimLightPos[0],Y.rimLightPos[1],Y.rimLightPos[2]),r.color.set(Y.hemiSkyColor),r.groundColor.set(Y.hemiGroundColor),r.intensity=Y.hemiIntensity,t.toneMappingExposure=Y.exposure;const Z=o.sharedUniforms;return Z.uKeyLightColor.value.set(Y.keyColor),Z.uRimLightColor.value.set(Y.rimColor),Y.rimLightPos&&Z.uRimLightDir.value.set(Y.rimLightPos[0],Y.rimLightPos[1],Y.rimLightPos[2]).normalize(),Z.uAmbientIntensity.value=Y.ambientIntensity,Z.uEnvSkyColor.value.set(Y.envSkyColor),Z.uEnvGroundColor.value.set(Y.envGroundColor),Z.uEnvTintStrength.value=Y.envTintStrength,X==="ar"&&Dr&&ml(performance.now()*.001,!0),Y}function ep(){const E=io.find(Y=>Y.id==="ar")||io[3];n.color.set(E.keyColor),s.color.set(E.rimColor),E.rimLightPos&&s.position.set(E.rimLightPos[0],E.rimLightPos[1],E.rimLightPos[2]),r.color.set(E.hemiSkyColor),r.groundColor.set(E.hemiGroundColor),r.intensity=E.hemiIntensity,t.toneMappingExposure=E.exposure;const X=o.sharedUniforms;X.uKeyLightColor.value.set(E.keyColor),X.uRimLightColor.value.set(E.rimColor),E.rimLightPos&&X.uRimLightDir.value.set(E.rimLightPos[0],E.rimLightPos[1],E.rimLightPos[2]).normalize(),X.uAmbientIntensity.value=E.ambientIntensity,X.uEnvSkyColor.value.set(E.envSkyColor),X.uEnvGroundColor.value.set(E.envGroundColor),X.uEnvTintStrength.value=E.envTintStrength,typeof Ir=="function"&&Ir({isManualReset:!0,keyColor:E.keyColor,lightAngle:E.lightAngle,lightIntensity:E.lightIntensity,rimIntensity:E.rimIntensity,ambientIntensity:E.ambientIntensity,exposure:E.exposure,kelvin:5500,luminancePct:100})}function np(){return ws=!ws,Qh(),ws}function ip(){return xo=xo==="user"?"environment":"user",l==="ar"&&gl(),xo}function sp(E){$a=E}function rp(E,X,Y){const Z=1-Y.position.y*.45,ct=Y.position.x*.7;if(l==="studio")_.scale.set(Z,Z,1),_.position.x=ct,C.rotation.y=E*.04;else if(l==="meadow"){L.uTime.value=E,L.uWindStrength.value=X;const wt=o.sharedUniforms.uKeyLightDir.value;L.uSunDir.value.set(wt.x,.24,wt.z).normalize(),nt.rotation.y=E*.045,nt.position.y=Math.sin(E*.85)*.1}else if(l==="highrise"){const wt=Math.max(0,Y.position.y+.705);ot.uTime.value=E,ot.uCreatureXZ.value.set(Y.position.x,Y.position.z),ot.uCreatureLift.value=wt,ot.uCreatureSquash.value.set(Y.scale.x/.25,Y.scale.y/.25),ot.uCreatureRot.value.set(Y.rotation.y,Y.rotation.z),ot.uShadowScale.value=.25*Math.max(.4,1-wt*1.5),ja.intensity=2.25+Math.sin(E*5.8)*.12,Ja.intensity=1.65+Math.cos(E*4.9+1.3)*.09,Za.rotation.y=E*.03,Za.position.y=Math.sin(E*.9)*.06}else l==="ar"&&(br.uTime.value=E,br.uShadowScale.value=Z,Gn.position.x=Y.position.x,Gn.position.z=Y.position.z,Gn.position.y=Mo,Lr>.001?(Lr*=.92,vo.uPulse.value=1-Lr):(Lr=0,vo.uPulse.value=0),xi||eu(E),Kf(E),ml(E))}return{setEnvironment:tp,getEnvironment:()=>l,toggleMirror:np,flipCamera:ip,retryCamera:gl,onARStatusChange:sp,onPlaneDetected:Qf,onLightEstimated:E=>{Ir=E},setLightEstimationEnabled:E=>{Dr=!!E,l==="ar"&&(Dr?ml(performance.now()*.001,!0):ep())},isLightEstimationEnabled:()=>Dr,onSurfaceTracked:()=>{},setSurfaceTrackingEnabled:()=>{},isSurfaceLocked:()=>!1,estimatePlaneAt:$h,triggerPlacementPulse:Zf,setARAnchor:jf,resetARAnchor:Jf,updateARCursor:$f,getPlaneInfo:()=>({surfaceType:Rr,planeY:Hi,confidence:Pr,featureCount:yo}),update:rp}}const Jy=[{name:"Sakura Mochi",baseColor:"#5e2bff",tipColor:"#ff9ec7",furLength:.31,furDensity:.75,roughness:.77,specular:.24,clumping:.35,curliness:.23},{name:"Golden Fluff",baseColor:"#7c3f14",tipColor:"#fde68a",furLength:.38,furDensity:.92,roughness:.77,specular:.24,clumping:.64,curliness:.58},{name:"Midnight Velvet",baseColor:"#131638",tipColor:"#67e8f9",furLength:.29,furDensity:.95,roughness:.77,specular:.24,clumping:.44,curliness:.15},{name:"Matcha Puff",baseColor:"#1e4631",tipColor:"#bbf7d0",furLength:.36,furDensity:.86,roughness:.77,specular:.24,clumping:.62,curliness:.72}];function $y(){let i=null,t=null,e=!1,n=0,s=0;try{e=localStorage.getItem("mochi-muet")==="1"}catch{}function r(){if(!i){const f=window.AudioContext||window.webkitAudioContext;if(!f)return;i=new f,t=i.createGain(),t.gain.value=e?0:.5;const h=i.createBiquadFilter();h.type="lowpass",h.frequency.value=3200,t.connect(h),h.connect(i.destination)}i.state==="suspended"&&i.resume()}function o({from:f,to:h,dur:u,vol:g=.35,type:_="triangle",vib:m=0,delay:p=0}){if(!i||e)return;const M=i.currentTime+p,x=i.createOscillator(),b=i.createGain();if(x.type=_,x.frequency.setValueAtTime(f,M),x.frequency.exponentialRampToValueAtTime(h,M+u*.75),m>0){const I=i.createOscillator(),R=i.createGain();I.frequency.value=22,R.gain.value=m,I.connect(R),R.connect(x.frequency),I.start(M),I.stop(M+u+.05)}b.gain.setValueAtTime(1e-4,M),b.gain.exponentialRampToValueAtTime(g,M+.015),b.gain.exponentialRampToValueAtTime(1e-4,M+u),x.connect(b),b.connect(t),x.start(M),x.stop(M+u+.05)}const a=(f,h)=>f+Math.random()*(h-f);function l(){r();const f=a(620,820);o({from:f,to:f*2.1,dur:.12,vol:.4}),o({from:f*1.3,to:f*2.6,dur:.14,vol:.32,delay:.11}),Math.random()<.4&&o({from:f*2,to:f*1.4,dur:.18,vol:.18,type:"sine",delay:.26})}function c(f){if(!i||e)return;const h=performance.now();if(f<.6){h-n>900&&(s=0);return}if(h-n<a(380,620))return;n=h,s=Math.min(s+1,8);const u=a(300,380)+s*18;o({from:u,to:u*1.45,dur:.22,vol:.22,type:"sine",vib:14}),s>=5&&Math.random()<.35&&o({from:u*2,to:u*2.6,dur:.16,vol:.16,type:"triangle",vib:30,delay:.2})}function d(f){e=!!f;try{localStorage.setItem("mochi-muet",e?"1":"0")}catch{}return t&&(t.gain.value=e?0:.5),e}return{unlock:r,boop:l,pet:c,setMuted:d,isMuted:()=>e}}const Ea=document.getElementById("canvas-container"),Sd=new URLSearchParams(window.location.search),Qy=Sd.get("gpuFur")==="0"||Sd.get("mode")==="webgl",tM=!Qy,me={...Jy[0],keyColor:"#fff7ed",lightAngle:-74,lightIntensity:1.35,rimIntensity:1.35,windStrength:.95,environment:"studio",gpuFurEnabled:tM},wn=new px({antialias:!0,powerPreference:"high-performance",alpha:!0});wn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));wn.setSize(window.innerWidth,window.innerHeight);wn.toneMapping=Rd;wn.toneMappingExposure=1.08;wn.shadowMap.enabled=!0;wn.shadowMap.type=Ad;Ea.appendChild(wn.domElement);const mr=new mx,zn=new yn(42,window.innerWidth/window.innerHeight,.1,80);zn.position.set(0,.45,6.4);const ze=new Vx(zn,wn.domElement);ze.enableDamping=!0;ze.dampingFactor=.06;ze.minDistance=2.6;ze.maxDistance=15;ze.maxPolarAngle=Math.PI*.62;ze.target.set(0,.05,0);ze.enableZoom=!1;ze.enablePan=!1;const sn=new cf("#fff7ed",me.lightIntensity*1.4);sn.castShadow=!0;sn.shadow.mapSize.set(1024,1024);sn.shadow.bias=-5e-4;sn.shadow.radius=2.5;sn.shadow.camera.left=-2.2;sn.shadow.camera.right=2.2;sn.shadow.camera.top=2.2;sn.shadow.camera.bottom=-2.2;sn.shadow.camera.near=.5;sn.shadow.camera.far=10;sn.shadow.camera.updateProjectionMatrix();mr.add(sn);const Pa=new cf("#c4b5fd",me.rimIntensity*1.2);Pa.position.set(-2.4,1.8,-3.2);mr.add(Pa);const mf=new Fx("#f5d0fe","#1e1b4b",.85);mr.add(mf);const Le=iy();mr.add(Le.root);const jc=uy(wn);me.gpuFurEnabled&&!jc.isGPGPUActive&&(me.gpuFurEnabled=!1);const di=vy(Le.bodyGeometry,me);Le.root.add(di.shellMesh);Le.root.add(di.strandMesh);const dr=jy({scene:mr,renderer:wn,container:Ea,keyLight:sn,rimLight:Pa,hemiLight:mf,furSystem:di,camera:zn});function eM(){const i=me.lightAngle*Math.PI/180,t=Math.sin(i)*2.8,e=2.1,n=Math.cos(i)*2.8;sn.position.set(t,e,n),sn.intensity=me.lightIntensity*1.35,Pa.intensity=me.rimIntensity*1.15,me.keyColor&&(sn.color.set(me.keyColor),di.sharedUniforms.uKeyLightColor.value.set(me.keyColor)),di.sharedUniforms.uKeyLightDir.value.set(t,e,n).normalize(),di.sharedUniforms.uKeyLightIntensity.value=me.lightIntensity,di.sharedUniforms.uRimIntensity.value=me.rimIntensity,Le.skinMaterial.color.set(me.baseColor).multiplyScalar(.55)}function gf(i){const t=i==="highrise",e=i==="ar",n=t||e?.25:1,s=t?-.14:0,r=t?.42:0;Le.setEnvironmentScale(n,s,r);const o=window.matchMedia("(max-width: 768px)").matches,a=window.innerWidth/Math.max(1,window.innerHeight),l=o?Math.max(1.45,Math.min(1.95,.82/Math.max(.42,a))):1;if(e){const c=-.94*(1-n)+.05*n;ze.target.set(0,c,0),zn.position.set(0,.35,6.2*l),ze.minDistance=1.4,ze.maxDistance=14*l,ze.update()}else{const c=-.94*(1-n)+.05*n;ze.target.set(s,c,r),zn.position.set(s,c+.4*n,r+6.4*n*l),ze.minDistance=2.6*n,ze.maxDistance=15*n*l,ze.update()}}function nM(i){const t=me.environment;me.environment=i,typeof Le<"u"&&Le.resetPlacement&&(t==="ar"&&i!=="ar"||i!=="ar"&&Le.isPlaced&&Le.isPlaced())&&Le.resetPlacement(!1);const e=dr.setEnvironment(i),n=di.sharedUniforms;e&&(e.keyColor!==void 0&&(me.keyColor=e.keyColor),me.lightAngle=e.lightAngle,me.lightIntensity=e.lightIntensity,me.rimIntensity=e.rimIntensity,me.windStrength=e.windStrength,n.uWindStrength.value=e.windStrength),gf(i),eM()}const iM=new URLSearchParams(window.location.search).get("env"),sM=iM==="meadow"?"meadow":"studio";nM(sM);let vf=!0;const La=$y();window.mochiSounds=La;const wd=new hf,Fn=new q(0,0),tr=new T(0,0,2),Ed=new T(0,0,2),rr=new T(0,0,0);let fi=!1,ba={x:0,y:0},js=0;function vh(i){return!!(i.target&&typeof i.target.closest=="function"&&(i.target.closest("#ui-root")||i.target.closest("#page-nav")||i.target.closest("#scene-nav")||i.target.closest("#mochi-talk-dock")||i.target.closest("#mochi-talk-reopen")||i.target.closest("#mochi-export-modal")||i.target.closest("#mobile-controls-btn")||i.target.closest("#mobile-sheet-backdrop")))}window.addEventListener("pointermove",i=>{if(vh(i)){fi=!1;return}Fn.x=i.clientX/window.innerWidth*2-1,Fn.y=-(i.clientY/window.innerHeight)*2+1,wd.setFromCamera(Fn,zn);const t=wd.intersectObject(Le.bodyMesh,!1);t.length>0?(Ed.copy(tr),tr.copy(t[0].point),Le.root.worldToLocal(tr),fi&&(rr.subVectors(tr,Ed).multiplyScalar(32),La.pet(rr.length())),fi=!0,Ea.style.cursor="pointer",me.environment==="ar"&&dr.updateARCursor(Fn.x,Fn.y,!1)):(fi=!1,rr.multiplyScalar(.5),Ea.style.cursor="grab",me.environment==="ar"&&vf&&dr.updateARCursor(Fn.x,Fn.y,!0))});window.addEventListener("pointerdown",i=>{La.unlock(),ba.x=i.clientX,ba.y=i.clientY,!vh(i)&&fi&&(ze.enabled=!1)});window.addEventListener("pointerup",i=>{if(ze.enabled=!0,Math.hypot(i.clientX-ba.x,i.clientY-ba.y)<6){if(vh(i))return;if(fi)Le.triggerBoop(),js=1,La.boop();else if(me.environment==="ar"&&vf){const e=dr.estimatePlaneAt(Fn.x,Fn.y);e&&e.point&&(Fn.set(0,0),Le.placeAt(e.point,e.normal,!0,zn.position),dr.triggerPlacementPulse(e.point))}}});let rM=Math.min(window.devicePixelRatio||1,2),oM=rM,bd=window.matchMedia("(max-width: 768px)").matches;window.addEventListener("resize",()=>{zn.aspect=window.innerWidth/window.innerHeight,zn.updateProjectionMatrix(),wn.setPixelRatio(oM),wn.setSize(window.innerWidth,window.innerHeight);const i=window.matchMedia("(max-width: 768px)").matches;(i||i!==bd)&&(bd=i,gf(me.environment))});const aM=new Bx;let aa=0;const Qr=new T(0,0,0),rc=new T(0,0,0),to=new T(0,0,0);function _f(){requestAnimationFrame(_f);const i=Math.min(aM.getDelta(),.033);aa+=i,ze.update(),js>.001?js*=Math.exp(-i*2.8):js=0,rr.multiplyScalar(Math.exp(-i*12)),Le.update(i,Fn,zn.position,me.environment==="ar"),dr.update(aa,me.windStrength,Le.root);let t=jc.fallbackTexture;me.gpuFurEnabled?t=jc.step({time:aa,dt:i,windStrength:me.windStrength,creatureVelocity:Le.animState.velocity,creatureAngularVel:Le.animState.angularVelocity,pointerLocalPos:tr,pointerVelocity:rr,pointerActive:fi,boopShockwave:js}):(to.set(0,-.32,0),to.addScaledVector(Le.animState.velocity,-1.65),fi&&to.addScaledVector(rr,.85),to.addScaledVector(Qr,-24),rc.addScaledVector(to,i),rc.multiplyScalar(Math.exp(-5.5*i)),Qr.addScaledVector(rc,i),Qr.lengthSq()>.64&&Qr.normalize().multiplyScalar(.8));const e=di.sharedUniforms;e.uPhysicsTex.value=t,e.uTime.value=aa,e.uPointerLocalPos.value.copy(tr),e.uPointerActive.value=fi?1:0,e.uWebGLInertia.value.copy(Qr),e.uBoopShockwave.value=js,wn.render(mr,zn)}_f();
