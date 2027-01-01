(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const o of r)if(o.type==="childList")for(const s of o.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&i(s)}).observe(document,{childList:!0,subtree:!0});function n(r){const o={};return r.integrity&&(o.integrity=r.integrity),r.referrerPolicy&&(o.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?o.credentials="include":r.crossOrigin==="anonymous"?o.credentials="omit":o.credentials="same-origin",o}function i(r){if(r.ep)return;r.ep=!0;const o=n(r);fetch(r.href,o)}})();function xg(t,e,n,i,r=8){const o=n.width/2,s=n.height/2;if(![t.width,t.height,e.x,e.y,o,s,r].every(Number.isFinite)||o<0||s<0||r<0||t.width<2*(o+r)||t.height<2*(s+r))return;const a={left:o+r,right:t.width-o-r,top:s+r,bottom:t.height-s-r},l=i.filter(g=>[g.left,g.right,g.top,g.bottom].every(Number.isFinite)&&g.right>g.left&&g.bottom>g.top),c=(g,x,v)=>Math.max(x,Math.min(v,g)),h=[e.x,a.left,a.right,...l.flatMap(g=>[g.left-o-r,g.right+o+r])].map(g=>c(g,a.left,a.right)),f=[e.y,a.top,a.bottom,...l.flatMap(g=>[g.top-s-r,g.bottom+s+r])].map(g=>c(g,a.top,a.bottom));let d,p=1/0;for(const g of new Set(h))for(const x of new Set(f)){if(l.some(u=>g+o+r>u.left&&g-o-r<u.right&&x+s+r>u.top&&x-s-r<u.bottom))continue;const v=(g-e.x)**2+(x-e.y)**2;v<p&&(d={x:g,y:x},p=v)}return d}const Sf="180",_g=0,Oh=1,Mg=2,yg=0,Fl=1,bg=2,$i=3,Rr=0,Fn=1,Ii=2,Er=0,Wo=1,Bh=2,Gh=3,Hh=4,Sg=5,Jr=100,Eg=101,wg=102,Tg=103,Ag=104,Cg=200,Rg=201,Pg=202,Ig=203,ru=204,ou=205,Lg=206,Dg=207,Ug=208,zg=209,kg=210,Ng=211,Fg=212,Og=213,Bg=214,su=0,au=1,lu=2,jo=3,cu=4,uu=5,fu=6,hu=7,Ef=0,Gg=1,Hg=2,wr=0,Vg=1,Wg=2,qg=3,Xg=4,Yg=5,$g=6,jg=7,kp=300,Zo=301,Ko=302,du=303,pu=304,Ol=306,mu=1e3,so=1001,gu=1002,Yn=1003,Zg=1004,xa=1005,vi=1006,uc=1007,ao=1008,Oi=1009,Np=1010,Fp=1011,Hs=1012,wf=1013,po=1014,Ui=1015,oa=1016,Tf=1017,Af=1018,Vs=1020,Op=35902,Bp=35899,Gp=1021,Hp=1022,xi=1023,Ws=1026,qs=1027,Bl=1028,Cf=1029,Vp=1030,Rf=1031,Pf=1033,Xa=33776,Ya=33777,$a=33778,ja=33779,vu=35840,xu=35841,_u=35842,Mu=35843,yu=36196,bu=37492,Su=37496,Eu=37808,wu=37809,Tu=37810,Au=37811,Cu=37812,Ru=37813,Pu=37814,Iu=37815,Lu=37816,Du=37817,Uu=37818,zu=37819,ku=37820,Nu=37821,Fu=36492,Ou=36494,Bu=36495,Gu=36283,Hu=36284,Vu=36285,Wu=36286,Kg=3200,Jg=3201,If=0,Qg=1,Mr="",Nn="srgb",Jo="srgb-linear",fl="linear",Rt="srgb",_o=7680,Vh=519,ev=512,tv=513,nv=514,Wp=515,iv=516,rv=517,ov=518,sv=519,Wh=35044,av=35048,qh="300 es",zi=2e3,hl=2001;class cs{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const o=r.indexOf(n);o!==-1&&r.splice(o,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let o=0,s=r.length;o<s;o++)r[o].call(this,e);e.target=null}}}const wn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Xh=1234567;const Us=Math.PI/180,Xs=180/Math.PI;function us(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wn[t&255]+wn[t>>8&255]+wn[t>>16&255]+wn[t>>24&255]+"-"+wn[e&255]+wn[e>>8&255]+"-"+wn[e>>16&15|64]+wn[e>>24&255]+"-"+wn[n&63|128]+wn[n>>8&255]+"-"+wn[n>>16&255]+wn[n>>24&255]+wn[i&255]+wn[i>>8&255]+wn[i>>16&255]+wn[i>>24&255]).toLowerCase()}function dt(t,e,n){return Math.max(e,Math.min(n,t))}function Lf(t,e){return(t%e+e)%e}function lv(t,e,n,i,r){return i+(t-e)*(r-i)/(n-e)}function cv(t,e,n){return t!==e?(n-t)/(e-t):0}function zs(t,e,n){return(1-n)*t+n*e}function uv(t,e,n,i){return zs(t,e,1-Math.exp(-n*i))}function fv(t,e=1){return e-Math.abs(Lf(t,e*2)-e)}function hv(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*(3-2*t))}function dv(t,e,n){return t<=e?0:t>=n?1:(t=(t-e)/(n-e),t*t*t*(t*(t*6-15)+10))}function pv(t,e){return t+Math.floor(Math.random()*(e-t+1))}function mv(t,e){return t+Math.random()*(e-t)}function gv(t){return t*(.5-Math.random())}function vv(t){t!==void 0&&(Xh=t);let e=Xh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function xv(t){return t*Us}function _v(t){return t*Xs}function Mv(t){return(t&t-1)===0&&t!==0}function yv(t){return Math.pow(2,Math.ceil(Math.log(t)/Math.LN2))}function bv(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Sv(t,e,n,i,r){const o=Math.cos,s=Math.sin,a=o(n/2),l=s(n/2),c=o((e+i)/2),h=s((e+i)/2),f=o((e-i)/2),d=s((e-i)/2),p=o((i-e)/2),g=s((i-e)/2);switch(r){case"XYX":t.set(a*h,l*f,l*d,a*c);break;case"YZY":t.set(l*d,a*h,l*f,a*c);break;case"ZXZ":t.set(l*f,l*d,a*h,a*c);break;case"XZX":t.set(a*h,l*g,l*p,a*c);break;case"YXY":t.set(l*p,a*h,l*g,a*c);break;case"ZYZ":t.set(l*g,l*p,a*h,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Fo(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return t/4294967295;case Uint16Array:return t/65535;case Uint8Array:return t/255;case Int32Array:return Math.max(t/2147483647,-1);case Int16Array:return Math.max(t/32767,-1);case Int8Array:return Math.max(t/127,-1);default:throw new Error("Invalid component type.")}}function In(t,e){switch(e.constructor){case Float32Array:return t;case Uint32Array:return Math.round(t*4294967295);case Uint16Array:return Math.round(t*65535);case Uint8Array:return Math.round(t*255);case Int32Array:return Math.round(t*2147483647);case Int16Array:return Math.round(t*32767);case Int8Array:return Math.round(t*127);default:throw new Error("Invalid component type.")}}const Ev={DEG2RAD:Us,RAD2DEG:Xs,generateUUID:us,clamp:dt,euclideanModulo:Lf,mapLinear:lv,inverseLerp:cv,lerp:zs,damp:uv,pingpong:fv,smoothstep:hv,smootherstep:dv,randInt:pv,randFloat:mv,randFloatSpread:gv,seededRandom:vv,degToRad:xv,radToDeg:_v,isPowerOfTwo:Mv,ceilPowerOfTwo:yv,floorPowerOfTwo:bv,setQuaternionFromProperEuler:Sv,normalize:In,denormalize:Fo};class at{constructor(e=0,n=0){at.prototype.isVector2=!0,this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),o=this.x-e.x,s=this.y-e.y;return this.x=o*i-s*r+e.x,this.y=o*r+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class sa{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,o,s,a){let l=i[r+0],c=i[r+1],h=i[r+2],f=i[r+3];const d=o[s+0],p=o[s+1],g=o[s+2],x=o[s+3];if(a===0){e[n+0]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f;return}if(a===1){e[n+0]=d,e[n+1]=p,e[n+2]=g,e[n+3]=x;return}if(f!==x||l!==d||c!==p||h!==g){let v=1-a;const u=l*d+c*p+h*g+f*x,m=u>=0?1:-1,_=1-u*u;if(_>Number.EPSILON){const M=Math.sqrt(_),b=Math.atan2(M,u*m);v=Math.sin(v*b)/M,a=Math.sin(a*b)/M}const y=a*m;if(l=l*v+d*y,c=c*v+p*y,h=h*v+g*y,f=f*v+x*y,v===1-a){const M=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=M,c*=M,h*=M,f*=M}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=f}static multiplyQuaternionsFlat(e,n,i,r,o,s){const a=i[r],l=i[r+1],c=i[r+2],h=i[r+3],f=o[s],d=o[s+1],p=o[s+2],g=o[s+3];return e[n]=a*g+h*f+l*p-c*d,e[n+1]=l*g+h*d+c*f-a*p,e[n+2]=c*g+h*p+a*d-l*f,e[n+3]=h*g-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,o=e._z,s=e._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(r/2),f=a(o/2),d=l(i/2),p=l(r/2),g=l(o/2);switch(s){case"XYZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"YXZ":this._x=d*h*f+c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"ZXY":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f-d*p*g;break;case"ZYX":this._x=d*h*f-c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f+d*p*g;break;case"YZX":this._x=d*h*f+c*p*g,this._y=c*p*f+d*h*g,this._z=c*h*g-d*p*f,this._w=c*h*f-d*p*g;break;case"XZY":this._x=d*h*f-c*p*g,this._y=c*p*f-d*h*g,this._z=c*h*g+d*p*f,this._w=c*h*f+d*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+s)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],o=n[8],s=n[1],a=n[5],l=n[9],c=n[2],h=n[6],f=n[10],d=i+a+f;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(o-c)*p,this._z=(s-r)*p}else if(i>a&&i>f){const p=2*Math.sqrt(1+i-a-f);this._w=(h-l)/p,this._x=.25*p,this._y=(r+s)/p,this._z=(o+c)/p}else if(a>f){const p=2*Math.sqrt(1+a-i-f);this._w=(o-c)/p,this._x=(r+s)/p,this._y=.25*p,this._z=(l+h)/p}else{const p=2*Math.sqrt(1+f-i-a);this._w=(s-r)/p,this._x=(o+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,o=e._z,s=e._w,a=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+s*a+r*c-o*l,this._y=r*h+s*l+o*a-i*c,this._z=o*h+s*c+i*l-r*a,this._w=s*h-i*a-r*l-o*c,this._onChangeCallback(),this}slerp(e,n){if(n===0)return this;if(n===1)return this.copy(e);const i=this._x,r=this._y,o=this._z,s=this._w;let a=s*e._w+i*e._x+r*e._y+o*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=s,this._x=i,this._y=r,this._z=o,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-n;return this._w=p*s+n*this._w,this._x=p*i+n*this._x,this._y=p*r+n*this._y,this._z=p*o+n*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,a),f=Math.sin((1-n)*h)/c,d=Math.sin(n*h)/c;return this._w=s*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=o*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),o=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),o*Math.sin(n),o*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class G{constructor(e=0,n=0,i=0){G.prototype.isVector3=!0,this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Yh.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Yh.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[3]*i+o[6]*r,this.y=o[1]*n+o[4]*i+o[7]*r,this.z=o[2]*n+o[5]*i+o[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=e.elements,s=1/(o[3]*n+o[7]*i+o[11]*r+o[15]);return this.x=(o[0]*n+o[4]*i+o[8]*r+o[12])*s,this.y=(o[1]*n+o[5]*i+o[9]*r+o[13])*s,this.z=(o[2]*n+o[6]*i+o[10]*r+o[14])*s,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,o=e.x,s=e.y,a=e.z,l=e.w,c=2*(s*r-a*i),h=2*(a*n-o*r),f=2*(o*i-s*n);return this.x=n+l*c+s*f-a*h,this.y=i+l*h+a*c-o*f,this.z=r+l*f+o*h-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,o=e.elements;return this.x=o[0]*n+o[4]*i+o[8]*r,this.y=o[1]*n+o[5]*i+o[9]*r,this.z=o[2]*n+o[6]*i+o[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,o=e.z,s=n.x,a=n.y,l=n.z;return this.x=r*l-o*a,this.y=o*s-i*l,this.z=i*a-r*s,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return fc.copy(this).projectOnVector(e),this.sub(fc)}reflect(e){return this.sub(fc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(dt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const fc=new G,Yh=new sa;class Qe{constructor(e,n,i,r,o,s,a,l,c){Qe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,s,a,l,c)}set(e,n,i,r,o,s,a,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=a,h[3]=n,h[4]=o,h[5]=l,h[6]=i,h[7]=s,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,s=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],d=i[2],p=i[5],g=i[8],x=r[0],v=r[3],u=r[6],m=r[1],_=r[4],y=r[7],M=r[2],b=r[5],w=r[8];return o[0]=s*x+a*m+l*M,o[3]=s*v+a*_+l*b,o[6]=s*u+a*y+l*w,o[1]=c*x+h*m+f*M,o[4]=c*v+h*_+f*b,o[7]=c*u+h*y+f*w,o[2]=d*x+p*m+g*M,o[5]=d*v+p*_+g*b,o[8]=d*u+p*y+g*w,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8];return n*s*h-n*a*c-i*o*h+i*a*l+r*o*c-r*s*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=h*s-a*c,d=a*l-h*o,p=c*o-s*l,g=n*f+i*d+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const x=1/g;return e[0]=f*x,e[1]=(r*c-h*i)*x,e[2]=(a*i-r*s)*x,e[3]=d*x,e[4]=(h*n-r*l)*x,e[5]=(r*o-a*n)*x,e[6]=p*x,e[7]=(i*l-c*n)*x,e[8]=(s*n-i*o)*x,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,o,s,a){const l=Math.cos(o),c=Math.sin(o);return this.set(i*l,i*c,-i*(l*s+c*a)+s+e,-r*c,r*l,-r*(-c*s+l*a)+a+n,0,0,1),this}scale(e,n){return this.premultiply(hc.makeScale(e,n)),this}rotate(e){return this.premultiply(hc.makeRotation(-e)),this}translate(e,n){return this.premultiply(hc.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const hc=new Qe;function qp(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function dl(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function wv(){const t=dl("canvas");return t.style.display="block",t}const $h={};function Ys(t){t in $h||($h[t]=!0,console.warn(t))}function Tv(t,e,n){return new Promise(function(i,r){function o(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(o,n);break;default:i()}}setTimeout(o,n)})}const jh=new Qe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Zh=new Qe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Av(){const t={enabled:!0,workingColorSpace:Jo,spaces:{},convert:function(r,o,s){return this.enabled===!1||o===s||!o||!s||(this.spaces[o].transfer===Rt&&(r.r=nr(r.r),r.g=nr(r.g),r.b=nr(r.b)),this.spaces[o].primaries!==this.spaces[s].primaries&&(r.applyMatrix3(this.spaces[o].toXYZ),r.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Rt&&(r.r=qo(r.r),r.g=qo(r.g),r.b=qo(r.b))),r},workingToColorSpace:function(r,o){return this.convert(r,this.workingColorSpace,o)},colorSpaceToWorking:function(r,o){return this.convert(r,o,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Mr?fl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,o=this.workingColorSpace){return r.fromArray(this.spaces[o].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,o,s){return r.copy(this.spaces[o].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,o){return Ys("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),t.workingToColorSpace(r,o)},toWorkingColorSpace:function(r,o){return Ys("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),t.colorSpaceToWorking(r,o)}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Jo]:{primaries:e,whitePoint:i,transfer:fl,toXYZ:jh,fromXYZ:Zh,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Nn},outputColorSpaceConfig:{drawingBufferColorSpace:Nn}},[Nn]:{primaries:e,whitePoint:i,transfer:Rt,toXYZ:jh,fromXYZ:Zh,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Nn}}}),t}const _t=Av();function nr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function qo(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Mo;class Cv{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Mo===void 0&&(Mo=dl("canvas")),Mo.width=e.width,Mo.height=e.height;const r=Mo.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Mo}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=dl("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),o=r.data;for(let s=0;s<o.length;s++)o[s]=nr(o[s]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(nr(n[i]/255)*255):n[i]=nr(n[i]);return{data:n,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Rv=0;class Df{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Rv++}),this.uuid=us(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?e.set(n.displayHeight,n.displayWidth,0):n!==null?e.set(n.width,n.height,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let o;if(Array.isArray(r)){o=[];for(let s=0,a=r.length;s<a;s++)r[s].isDataTexture?o.push(dc(r[s].image)):o.push(dc(r[s]))}else o=dc(r);i.url=o}return n||(e.images[this.uuid]=i),i}}function dc(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Cv.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Pv=0;const pc=new G;class An extends cs{constructor(e=An.DEFAULT_IMAGE,n=An.DEFAULT_MAPPING,i=so,r=so,o=vi,s=ao,a=xi,l=Oi,c=An.DEFAULT_ANISOTROPY,h=Mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pv++}),this.uuid=us(),this.name="",this.source=new Df(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=o,this.minFilter=s,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new at(0,0),this.repeat=new at(1,1),this.center=new at(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(pc).x}get height(){return this.source.getSize(pc).y}get depth(){return this.source.getSize(pc).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==kp)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mu:e.x=e.x-Math.floor(e.x);break;case so:e.x=e.x<0?0:1;break;case gu:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mu:e.y=e.y-Math.floor(e.y);break;case so:e.y=e.y<0?0:1;break;case gu:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}An.DEFAULT_IMAGE=null;An.DEFAULT_MAPPING=kp;An.DEFAULT_ANISOTROPY=1;class Xt{constructor(e=0,n=0,i=0,r=1){Xt.prototype.isVector4=!0,this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,o=this.w,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r+s[12]*o,this.y=s[1]*n+s[5]*i+s[9]*r+s[13]*o,this.z=s[2]*n+s[6]*i+s[10]*r+s[14]*o,this.w=s[3]*n+s[7]*i+s[11]*r+s[15]*o,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,o;const l=e.elements,c=l[0],h=l[4],f=l[8],d=l[1],p=l[5],g=l[9],x=l[2],v=l[6],u=l[10];if(Math.abs(h-d)<.01&&Math.abs(f-x)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+d)<.1&&Math.abs(f+x)<.1&&Math.abs(g+v)<.1&&Math.abs(c+p+u-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const _=(c+1)/2,y=(p+1)/2,M=(u+1)/2,b=(h+d)/4,w=(f+x)/4,R=(g+v)/4;return _>y&&_>M?_<.01?(i=0,r=.707106781,o=.707106781):(i=Math.sqrt(_),r=b/i,o=w/i):y>M?y<.01?(i=.707106781,r=0,o=.707106781):(r=Math.sqrt(y),i=b/r,o=R/r):M<.01?(i=.707106781,r=.707106781,o=0):(o=Math.sqrt(M),i=w/o,r=R/o),this.set(i,r,o,n),this}let m=Math.sqrt((v-g)*(v-g)+(f-x)*(f-x)+(d-h)*(d-h));return Math.abs(m)<.001&&(m=1),this.x=(v-g)/m,this.y=(f-x)/m,this.z=(d-h)/m,this.w=Math.acos((c+p+u-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=dt(this.x,e.x,n.x),this.y=dt(this.y,e.y,n.y),this.z=dt(this.z,e.z,n.z),this.w=dt(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=dt(this.x,e,n),this.y=dt(this.y,e,n),this.z=dt(this.z,e,n),this.w=dt(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(dt(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Iv extends cs{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Xt(0,0,e,n),this.scissorTest=!1,this.viewport=new Xt(0,0,e,n);const r={width:e,height:n,depth:i.depth},o=new An(r);this.textures=[];const s=i.count;for(let a=0;a<s;a++)this.textures[a]=o.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const n={minFilter:vi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,o=this.textures.length;r<o;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Df(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Pr extends Iv{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Xp extends An{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=so,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Lv extends An{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=so,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class _n{constructor(e=new G(1/0,1/0,1/0),n=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(ai.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(ai.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=ai.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const o=i.getAttribute("position");if(n===!0&&o!==void 0&&e.isInstancedMesh!==!0)for(let s=0,a=o.count;s<a;s++)e.isMesh===!0?e.getVertexPosition(s,ai):ai.fromBufferAttribute(o,s),ai.applyMatrix4(e.matrixWorld),this.expandByPoint(ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),_a.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_a.copy(i.boundingBox)),_a.applyMatrix4(e.matrixWorld),this.union(_a)}const r=e.children;for(let o=0,s=r.length;o<s;o++)this.expandByObject(r[o],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ai),ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(vs),Ma.subVectors(this.max,vs),yo.subVectors(e.a,vs),bo.subVectors(e.b,vs),So.subVectors(e.c,vs),ar.subVectors(bo,yo),lr.subVectors(So,bo),Fr.subVectors(yo,So);let n=[0,-ar.z,ar.y,0,-lr.z,lr.y,0,-Fr.z,Fr.y,ar.z,0,-ar.x,lr.z,0,-lr.x,Fr.z,0,-Fr.x,-ar.y,ar.x,0,-lr.y,lr.x,0,-Fr.y,Fr.x,0];return!mc(n,yo,bo,So,Ma)||(n=[1,0,0,0,1,0,0,0,1],!mc(n,yo,bo,So,Ma))?!1:(ya.crossVectors(ar,lr),n=[ya.x,ya.y,ya.z],mc(n,yo,bo,So,Ma))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Vi=[new G,new G,new G,new G,new G,new G,new G,new G],ai=new G,_a=new _n,yo=new G,bo=new G,So=new G,ar=new G,lr=new G,Fr=new G,vs=new G,Ma=new G,ya=new G,Or=new G;function mc(t,e,n,i,r){for(let o=0,s=t.length-3;o<=s;o+=3){Or.fromArray(t,o);const a=r.x*Math.abs(Or.x)+r.y*Math.abs(Or.y)+r.z*Math.abs(Or.z),l=e.dot(Or),c=n.dot(Or),h=i.dot(Or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}const Dv=new _n,xs=new G,gc=new G;class sr{constructor(e=new G,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):Dv.setFromPoints(e).getCenter(i);let r=0;for(let o=0,s=e.length;o<s;o++)r=Math.max(r,i.distanceToSquared(e[o]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xs.subVectors(e,this.center);const n=xs.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(xs,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(gc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xs.copy(e.center).add(gc)),this.expandByPoint(xs.copy(e.center).sub(gc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const Wi=new G,vc=new G,ba=new G,cr=new G,xc=new G,Sa=new G,_c=new G;class Uf{constructor(e=new G,n=new G(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Wi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Wi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Wi.copy(this.origin).addScaledVector(this.direction,n),Wi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){vc.copy(e).add(n).multiplyScalar(.5),ba.copy(n).sub(e).normalize(),cr.copy(this.origin).sub(vc);const o=e.distanceTo(n)*.5,s=-this.direction.dot(ba),a=cr.dot(this.direction),l=-cr.dot(ba),c=cr.lengthSq(),h=Math.abs(1-s*s);let f,d,p,g;if(h>0)if(f=s*l-a,d=s*a-l,g=o*h,f>=0)if(d>=-g)if(d<=g){const x=1/h;f*=x,d*=x,p=f*(f+s*d+2*a)+d*(s*f+d+2*l)+c}else d=o,f=Math.max(0,-(s*d+a)),p=-f*f+d*(d+2*l)+c;else d=-o,f=Math.max(0,-(s*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-s*o+a)),d=f>0?-o:Math.min(Math.max(-o,-l),o),p=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-o,-l),o),p=d*(d+2*l)+c):(f=Math.max(0,-(s*o+a)),d=f>0?o:Math.min(Math.max(-o,-l),o),p=-f*f+d*(d+2*l)+c);else d=s>0?-o:o,f=Math.max(0,-(s*d+a)),p=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(vc).addScaledVector(ba,d),p}intersectSphere(e,n){Wi.subVectors(e.center,this.origin);const i=Wi.dot(this.direction),r=Wi.dot(Wi)-i*i,o=e.radius*e.radius;if(r>o)return null;const s=Math.sqrt(o-r),a=i-s,l=i+s;return l<0?null:a<0?this.at(l,n):this.at(a,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,o,s,a,l;const c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),h>=0?(o=(e.min.y-d.y)*h,s=(e.max.y-d.y)*h):(o=(e.max.y-d.y)*h,s=(e.min.y-d.y)*h),i>s||o>r||((o>i||isNaN(i))&&(i=o),(s<r||isNaN(r))&&(r=s),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Wi)!==null}intersectTriangle(e,n,i,r,o){xc.subVectors(n,e),Sa.subVectors(i,e),_c.crossVectors(xc,Sa);let s=this.direction.dot(_c),a;if(s>0){if(r)return null;a=1}else if(s<0)a=-1,s=-s;else return null;cr.subVectors(this.origin,e);const l=a*this.direction.dot(Sa.crossVectors(cr,Sa));if(l<0)return null;const c=a*this.direction.dot(xc.cross(cr));if(c<0||l+c>s)return null;const h=-a*cr.dot(_c);return h<0?null:this.at(h/s,o)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class At{constructor(e,n,i,r,o,s,a,l,c,h,f,d,p,g,x,v){At.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,o,s,a,l,c,h,f,d,p,g,x,v)}set(e,n,i,r,o,s,a,l,c,h,f,d,p,g,x,v){const u=this.elements;return u[0]=e,u[4]=n,u[8]=i,u[12]=r,u[1]=o,u[5]=s,u[9]=a,u[13]=l,u[2]=c,u[6]=h,u[10]=f,u[14]=d,u[3]=p,u[7]=g,u[11]=x,u[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new At().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){const n=this.elements,i=e.elements,r=1/Eo.setFromMatrixColumn(e,0).length(),o=1/Eo.setFromMatrixColumn(e,1).length(),s=1/Eo.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*o,n[5]=i[5]*o,n[6]=i[6]*o,n[7]=0,n[8]=i[8]*s,n[9]=i[9]*s,n[10]=i[10]*s,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,o=e.z,s=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(o),f=Math.sin(o);if(e.order==="XYZ"){const d=s*h,p=s*f,g=a*h,x=a*f;n[0]=l*h,n[4]=-l*f,n[8]=c,n[1]=p+g*c,n[5]=d-x*c,n[9]=-a*l,n[2]=x-d*c,n[6]=g+p*c,n[10]=s*l}else if(e.order==="YXZ"){const d=l*h,p=l*f,g=c*h,x=c*f;n[0]=d+x*a,n[4]=g*a-p,n[8]=s*c,n[1]=s*f,n[5]=s*h,n[9]=-a,n[2]=p*a-g,n[6]=x+d*a,n[10]=s*l}else if(e.order==="ZXY"){const d=l*h,p=l*f,g=c*h,x=c*f;n[0]=d-x*a,n[4]=-s*f,n[8]=g+p*a,n[1]=p+g*a,n[5]=s*h,n[9]=x-d*a,n[2]=-s*c,n[6]=a,n[10]=s*l}else if(e.order==="ZYX"){const d=s*h,p=s*f,g=a*h,x=a*f;n[0]=l*h,n[4]=g*c-p,n[8]=d*c+x,n[1]=l*f,n[5]=x*c+d,n[9]=p*c-g,n[2]=-c,n[6]=a*l,n[10]=s*l}else if(e.order==="YZX"){const d=s*l,p=s*c,g=a*l,x=a*c;n[0]=l*h,n[4]=x-d*f,n[8]=g*f+p,n[1]=f,n[5]=s*h,n[9]=-a*h,n[2]=-c*h,n[6]=p*f+g,n[10]=d-x*f}else if(e.order==="XZY"){const d=s*l,p=s*c,g=a*l,x=a*c;n[0]=l*h,n[4]=-f,n[8]=c*h,n[1]=d*f+x,n[5]=s*h,n[9]=p*f-g,n[2]=g*f-p,n[6]=a*h,n[10]=x*f+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Uv,e,zv)}lookAt(e,n,i){const r=this.elements;return Gn.subVectors(e,n),Gn.lengthSq()===0&&(Gn.z=1),Gn.normalize(),ur.crossVectors(i,Gn),ur.lengthSq()===0&&(Math.abs(i.z)===1?Gn.x+=1e-4:Gn.z+=1e-4,Gn.normalize(),ur.crossVectors(i,Gn)),ur.normalize(),Ea.crossVectors(Gn,ur),r[0]=ur.x,r[4]=Ea.x,r[8]=Gn.x,r[1]=ur.y,r[5]=Ea.y,r[9]=Gn.y,r[2]=ur.z,r[6]=Ea.z,r[10]=Gn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,o=this.elements,s=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],d=i[9],p=i[13],g=i[2],x=i[6],v=i[10],u=i[14],m=i[3],_=i[7],y=i[11],M=i[15],b=r[0],w=r[4],R=r[8],S=r[12],E=r[1],L=r[5],I=r[9],U=r[13],B=r[2],q=r[6],W=r[10],Q=r[14],$=r[3],se=r[7],he=r[11],xe=r[15];return o[0]=s*b+a*E+l*B+c*$,o[4]=s*w+a*L+l*q+c*se,o[8]=s*R+a*I+l*W+c*he,o[12]=s*S+a*U+l*Q+c*xe,o[1]=h*b+f*E+d*B+p*$,o[5]=h*w+f*L+d*q+p*se,o[9]=h*R+f*I+d*W+p*he,o[13]=h*S+f*U+d*Q+p*xe,o[2]=g*b+x*E+v*B+u*$,o[6]=g*w+x*L+v*q+u*se,o[10]=g*R+x*I+v*W+u*he,o[14]=g*S+x*U+v*Q+u*xe,o[3]=m*b+_*E+y*B+M*$,o[7]=m*w+_*L+y*q+M*se,o[11]=m*R+_*I+y*W+M*he,o[15]=m*S+_*U+y*Q+M*xe,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],o=e[12],s=e[1],a=e[5],l=e[9],c=e[13],h=e[2],f=e[6],d=e[10],p=e[14],g=e[3],x=e[7],v=e[11],u=e[15];return g*(+o*l*f-r*c*f-o*a*d+i*c*d+r*a*p-i*l*p)+x*(+n*l*p-n*c*d+o*s*d-r*s*p+r*c*h-o*l*h)+v*(+n*c*f-n*a*p-o*s*f+i*s*p+o*a*h-i*c*h)+u*(-r*a*h-n*l*f+n*a*d+r*s*f-i*s*d+i*l*h)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],o=e[3],s=e[4],a=e[5],l=e[6],c=e[7],h=e[8],f=e[9],d=e[10],p=e[11],g=e[12],x=e[13],v=e[14],u=e[15],m=f*v*c-x*d*c+x*l*p-a*v*p-f*l*u+a*d*u,_=g*d*c-h*v*c-g*l*p+s*v*p+h*l*u-s*d*u,y=h*x*c-g*f*c+g*a*p-s*x*p-h*a*u+s*f*u,M=g*f*l-h*x*l-g*a*d+s*x*d+h*a*v-s*f*v,b=n*m+i*_+r*y+o*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const w=1/b;return e[0]=m*w,e[1]=(x*d*o-f*v*o-x*r*p+i*v*p+f*r*u-i*d*u)*w,e[2]=(a*v*o-x*l*o+x*r*c-i*v*c-a*r*u+i*l*u)*w,e[3]=(f*l*o-a*d*o-f*r*c+i*d*c+a*r*p-i*l*p)*w,e[4]=_*w,e[5]=(h*v*o-g*d*o+g*r*p-n*v*p-h*r*u+n*d*u)*w,e[6]=(g*l*o-s*v*o-g*r*c+n*v*c+s*r*u-n*l*u)*w,e[7]=(s*d*o-h*l*o+h*r*c-n*d*c-s*r*p+n*l*p)*w,e[8]=y*w,e[9]=(g*f*o-h*x*o-g*i*p+n*x*p+h*i*u-n*f*u)*w,e[10]=(s*x*o-g*a*o+g*i*c-n*x*c-s*i*u+n*a*u)*w,e[11]=(h*a*o-s*f*o-h*i*c+n*f*c+s*i*p-n*a*p)*w,e[12]=M*w,e[13]=(h*x*r-g*f*r+g*i*d-n*x*d-h*i*v+n*f*v)*w,e[14]=(g*a*r-s*x*r-g*i*l+n*x*l+s*i*v-n*a*v)*w,e[15]=(s*f*r-h*a*r+h*i*l-n*f*l-s*i*d+n*a*d)*w,this}scale(e){const n=this.elements,i=e.x,r=e.y,o=e.z;return n[0]*=i,n[4]*=r,n[8]*=o,n[1]*=i,n[5]*=r,n[9]*=o,n[2]*=i,n[6]*=r,n[10]*=o,n[3]*=i,n[7]*=r,n[11]*=o,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),o=1-i,s=e.x,a=e.y,l=e.z,c=o*s,h=o*a;return this.set(c*s+i,c*a-r*l,c*l+r*a,0,c*a+r*l,h*a+i,h*l-r*s,0,c*l-r*a,h*l+r*s,o*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,o,s){return this.set(1,i,o,0,e,1,s,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,o=n._x,s=n._y,a=n._z,l=n._w,c=o+o,h=s+s,f=a+a,d=o*c,p=o*h,g=o*f,x=s*h,v=s*f,u=a*f,m=l*c,_=l*h,y=l*f,M=i.x,b=i.y,w=i.z;return r[0]=(1-(x+u))*M,r[1]=(p+y)*M,r[2]=(g-_)*M,r[3]=0,r[4]=(p-y)*b,r[5]=(1-(d+u))*b,r[6]=(v+m)*b,r[7]=0,r[8]=(g+_)*w,r[9]=(v-m)*w,r[10]=(1-(d+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;let o=Eo.set(r[0],r[1],r[2]).length();const s=Eo.set(r[4],r[5],r[6]).length(),a=Eo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(o=-o),e.x=r[12],e.y=r[13],e.z=r[14],li.copy(this);const c=1/o,h=1/s,f=1/a;return li.elements[0]*=c,li.elements[1]*=c,li.elements[2]*=c,li.elements[4]*=h,li.elements[5]*=h,li.elements[6]*=h,li.elements[8]*=f,li.elements[9]*=f,li.elements[10]*=f,n.setFromRotationMatrix(li),i.x=o,i.y=s,i.z=a,this}makePerspective(e,n,i,r,o,s,a=zi,l=!1){const c=this.elements,h=2*o/(n-e),f=2*o/(i-r),d=(n+e)/(n-e),p=(i+r)/(i-r);let g,x;if(l)g=o/(s-o),x=s*o/(s-o);else if(a===zi)g=-(s+o)/(s-o),x=-2*s*o/(s-o);else if(a===hl)g=-s/(s-o),x=-s*o/(s-o);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,o,s,a=zi,l=!1){const c=this.elements,h=2/(n-e),f=2/(i-r),d=-(n+e)/(n-e),p=-(i+r)/(i-r);let g,x;if(l)g=1/(s-o),x=s/(s-o);else if(a===zi)g=-2/(s-o),x=-(s+o)/(s-o);else if(a===hl)g=-1/(s-o),x=-o/(s-o);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}}const Eo=new G,li=new At,Uv=new G(0,0,0),zv=new G(1,1,1),ur=new G,Ea=new G,Gn=new G,Kh=new At,Jh=new sa;class ni{constructor(e=0,n=0,i=0,r=ni.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,o=r[0],s=r[4],a=r[8],l=r[1],c=r[5],h=r[9],f=r[2],d=r[6],p=r[10];switch(n){case"XYZ":this._y=Math.asin(dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-s,o)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,o),this._z=0);break;case"ZXY":this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,o));break;case"ZYX":this._y=Math.asin(-dt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,o)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,o)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-dt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,o)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Kh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Kh,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Jh.setFromEuler(this),this.setFromQuaternion(Jh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ni.DEFAULT_ORDER="XYZ";class zf{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let kv=0;const Qh=new G,wo=new sa,qi=new At,wa=new G,_s=new G,Nv=new G,Fv=new sa,ed=new G(1,0,0),td=new G(0,1,0),nd=new G(0,0,1),id={type:"added"},Ov={type:"removed"},To={type:"childadded",child:null},Mc={type:"childremoved",child:null};class Zt extends cs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:kv++}),this.uuid=us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zt.DEFAULT_UP.clone();const e=new G,n=new ni,i=new sa,r=new G(1,1,1);function o(){i.setFromEuler(n,!1)}function s(){n.setFromQuaternion(i,void 0,!1)}n._onChange(o),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new At},normalMatrix:{value:new Qe}}),this.matrix=new At,this.matrixWorld=new At,this.matrixAutoUpdate=Zt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zf,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return wo.setFromAxisAngle(e,n),this.quaternion.multiply(wo),this}rotateOnWorldAxis(e,n){return wo.setFromAxisAngle(e,n),this.quaternion.premultiply(wo),this}rotateX(e){return this.rotateOnAxis(ed,e)}rotateY(e){return this.rotateOnAxis(td,e)}rotateZ(e){return this.rotateOnAxis(nd,e)}translateOnAxis(e,n){return Qh.copy(e).applyQuaternion(this.quaternion),this.position.add(Qh.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(ed,e)}translateY(e){return this.translateOnAxis(td,e)}translateZ(e){return this.translateOnAxis(nd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?wa.copy(e):wa.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),_s.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(_s,wa,this.up):qi.lookAt(wa,_s,this.up),this.quaternion.setFromRotationMatrix(qi),r&&(qi.extractRotation(r.matrixWorld),wo.setFromRotationMatrix(qi),this.quaternion.premultiply(wo.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(id),To.child=e,this.dispatchEvent(To),To.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Ov),Mc.child=e,this.dispatchEvent(Mc),Mc.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),qi.multiply(e.parent.matrixWorld)),e.applyMatrix4(qi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(id),To.child=e,this.dispatchEvent(To),To.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,n);if(s!==void 0)return s}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,e,Nv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_s,Fv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const r=this.children;for(let o=0,s=r.length;o<s;o++)r[o].updateWorldMatrix(!1,!0)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function o(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=o(e.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const f=l[c];o(e.shapes,f)}else o(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(o(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(o(e.materials,this.material[l]));r.material=a}else r.material=o(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];r.animations.push(o(e.animations,l))}}if(n){const a=s(e.geometries),l=s(e.materials),c=s(e.textures),h=s(e.images),f=s(e.shapes),d=s(e.skeletons),p=s(e.animations),g=s(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function s(a){const l=[];for(const c in a){const h=a[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}Zt.DEFAULT_UP=new G(0,1,0);Zt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const ci=new G,Xi=new G,yc=new G,Yi=new G,Ao=new G,Co=new G,rd=new G,bc=new G,Sc=new G,Ec=new G,wc=new Xt,Tc=new Xt,Ac=new Xt;class mi{constructor(e=new G,n=new G,i=new G){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ci.subVectors(e,n),r.cross(ci);const o=r.lengthSq();return o>0?r.multiplyScalar(1/Math.sqrt(o)):r.set(0,0,0)}static getBarycoord(e,n,i,r,o){ci.subVectors(r,n),Xi.subVectors(i,n),yc.subVectors(e,n);const s=ci.dot(ci),a=ci.dot(Xi),l=ci.dot(yc),c=Xi.dot(Xi),h=Xi.dot(yc),f=s*c-a*a;if(f===0)return o.set(0,0,0),null;const d=1/f,p=(c*l-a*h)*d,g=(s*h-a*l)*d;return o.set(1-p-g,g,p)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,n,i,r,o,s,a,l){return this.getBarycoord(e,n,i,r,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(o,Yi.x),l.addScaledVector(s,Yi.y),l.addScaledVector(a,Yi.z),l)}static getInterpolatedAttribute(e,n,i,r,o,s){return wc.setScalar(0),Tc.setScalar(0),Ac.setScalar(0),wc.fromBufferAttribute(e,n),Tc.fromBufferAttribute(e,i),Ac.fromBufferAttribute(e,r),s.setScalar(0),s.addScaledVector(wc,o.x),s.addScaledVector(Tc,o.y),s.addScaledVector(Ac,o.z),s}static isFrontFacing(e,n,i,r){return ci.subVectors(i,n),Xi.subVectors(e,n),ci.cross(Xi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ci.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),ci.cross(Xi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return mi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return mi.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,o){return mi.getInterpolation(e,this.a,this.b,this.c,n,i,r,o)}containsPoint(e){return mi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return mi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,o=this.c;let s,a;Ao.subVectors(r,i),Co.subVectors(o,i),bc.subVectors(e,i);const l=Ao.dot(bc),c=Co.dot(bc);if(l<=0&&c<=0)return n.copy(i);Sc.subVectors(e,r);const h=Ao.dot(Sc),f=Co.dot(Sc);if(h>=0&&f<=h)return n.copy(r);const d=l*f-h*c;if(d<=0&&l>=0&&h<=0)return s=l/(l-h),n.copy(i).addScaledVector(Ao,s);Ec.subVectors(e,o);const p=Ao.dot(Ec),g=Co.dot(Ec);if(g>=0&&p<=g)return n.copy(o);const x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),n.copy(i).addScaledVector(Co,a);const v=h*g-p*f;if(v<=0&&f-h>=0&&p-g>=0)return rd.subVectors(o,r),a=(f-h)/(f-h+(p-g)),n.copy(r).addScaledVector(rd,a);const u=1/(v+x+d);return s=x*u,a=d*u,n.copy(i).addScaledVector(Ao,s).addScaledVector(Co,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Yp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},fr={h:0,s:0,l:0},Ta={h:0,s:0,l:0};function Cc(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class it{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Nn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,_t.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=_t.workingColorSpace){return this.r=e,this.g=n,this.b=i,_t.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=_t.workingColorSpace){if(e=Lf(e,1),n=dt(n,0,1),i=dt(i,0,1),n===0)this.r=this.g=this.b=i;else{const o=i<=.5?i*(1+n):i+n-i*n,s=2*i-o;this.r=Cc(s,o,e+1/3),this.g=Cc(s,o,e),this.b=Cc(s,o,e-1/3)}return _t.colorSpaceToWorking(this,r),this}setStyle(e,n=Nn){function i(o){o!==void 0&&parseFloat(o)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let o;const s=r[1],a=r[2];switch(s){case"rgb":case"rgba":if(o=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(255,parseInt(o[1],10))/255,Math.min(255,parseInt(o[2],10))/255,Math.min(255,parseInt(o[3],10))/255,n);if(o=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setRGB(Math.min(100,parseInt(o[1],10))/100,Math.min(100,parseInt(o[2],10))/100,Math.min(100,parseInt(o[3],10))/100,n);break;case"hsl":case"hsla":if(o=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(o[4]),this.setHSL(parseFloat(o[1])/360,parseFloat(o[2])/100,parseFloat(o[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const o=r[1],s=o.length;if(s===3)return this.setRGB(parseInt(o.charAt(0),16)/15,parseInt(o.charAt(1),16)/15,parseInt(o.charAt(2),16)/15,n);if(s===6)return this.setHex(parseInt(o,16),n);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Nn){const i=Yp[e.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=nr(e.r),this.g=nr(e.g),this.b=nr(e.b),this}copyLinearToSRGB(e){return this.r=qo(e.r),this.g=qo(e.g),this.b=qo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Nn){return _t.workingToColorSpace(Tn.copy(this),e),Math.round(dt(Tn.r*255,0,255))*65536+Math.round(dt(Tn.g*255,0,255))*256+Math.round(dt(Tn.b*255,0,255))}getHexString(e=Nn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=_t.workingColorSpace){_t.workingToColorSpace(Tn.copy(this),n);const i=Tn.r,r=Tn.g,o=Tn.b,s=Math.max(i,r,o),a=Math.min(i,r,o);let l,c;const h=(a+s)/2;if(a===s)l=0,c=0;else{const f=s-a;switch(c=h<=.5?f/(s+a):f/(2-s-a),s){case i:l=(r-o)/f+(r<o?6:0);break;case r:l=(o-i)/f+2;break;case o:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=_t.workingColorSpace){return _t.workingToColorSpace(Tn.copy(this),n),e.r=Tn.r,e.g=Tn.g,e.b=Tn.b,e}getStyle(e=Nn){_t.workingToColorSpace(Tn.copy(this),e);const n=Tn.r,i=Tn.g,r=Tn.b;return e!==Nn?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(fr),this.setHSL(fr.h+e,fr.s+n,fr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(fr),e.getHSL(Ta);const i=zs(fr.h,Ta.h,n),r=zs(fr.s,Ta.s,n),o=zs(fr.l,Ta.l,n);return this.setHSL(i,r,o),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,o=e.elements;return this.r=o[0]*n+o[3]*i+o[6]*r,this.g=o[1]*n+o[4]*i+o[7]*r,this.b=o[2]*n+o[5]*i+o[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Tn=new it;it.NAMES=Yp;let Bv=0;class fs extends cs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bv++}),this.uuid=us(),this.name="",this.type="Material",this.blending=Wo,this.side=Rr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ru,this.blendDst=ou,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=_o,this.stencilZFail=_o,this.stencilZPass=_o,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Wo&&(i.blending=this.blending),this.side!==Rr&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ru&&(i.blendSrc=this.blendSrc),this.blendDst!==ou&&(i.blendDst=this.blendDst),this.blendEquation!==Jr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==jo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Vh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==_o&&(i.stencilFail=this.stencilFail),this.stencilZFail!==_o&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==_o&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(o){const s=[];for(const a in o){const l=o[a];delete l.metadata,s.push(l)}return s}if(n){const o=r(e.textures),s=r(e.images);o.length>0&&(i.textures=o),s.length>0&&(i.images=s)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let o=0;o!==r;++o)i[o]=n[o].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Rn extends fs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const nn=new G,Aa=new at;let Gv=0;class ti{constructor(e,n,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gv++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Wh,this.updateRanges=[],this.gpuType=Ui,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,o=this.itemSize;r<o;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Aa.fromBufferAttribute(this,n),Aa.applyMatrix3(e),this.setXY(n,Aa.x,Aa.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix3(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyMatrix4(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.applyNormalMatrix(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)nn.fromBufferAttribute(this,n),nn.transformDirection(e),this.setXYZ(n,nn.x,nn.y,nn.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=Fo(i,this.array)),i}setComponent(e,n,i){return this.normalized&&(i=In(i,this.array)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=Fo(n,this.array)),n}setX(e,n){return this.normalized&&(n=In(n,this.array)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=Fo(n,this.array)),n}setY(e,n){return this.normalized&&(n=In(n,this.array)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=Fo(n,this.array)),n}setZ(e,n){return this.normalized&&(n=In(n,this.array)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=Fo(n,this.array)),n}setW(e,n){return this.normalized&&(n=In(n,this.array)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=In(n,this.array),i=In(i,this.array)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=In(n,this.array),i=In(i,this.array),r=In(r,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,o){return e*=this.itemSize,this.normalized&&(n=In(n,this.array),i=In(i,this.array),r=In(r,this.array),o=In(o,this.array)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=o,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Wh&&(e.usage=this.usage),e}}class $p extends ti{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class jp extends ti{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class Ft extends ti{constructor(e,n,i){super(new Float32Array(e),n,i)}}let Hv=0;const Kn=new At,Rc=new Zt,Ro=new G,Hn=new _n,Ms=new _n,mn=new G;class En extends cs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hv++}),this.uuid=us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(qp(e)?jp:$p)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const o=new Qe().getNormalMatrix(e);i.applyNormalMatrix(o),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Kn.makeRotationFromQuaternion(e),this.applyMatrix4(Kn),this}rotateX(e){return Kn.makeRotationX(e),this.applyMatrix4(Kn),this}rotateY(e){return Kn.makeRotationY(e),this.applyMatrix4(Kn),this}rotateZ(e){return Kn.makeRotationZ(e),this.applyMatrix4(Kn),this}translate(e,n,i){return Kn.makeTranslation(e,n,i),this.applyMatrix4(Kn),this}scale(e,n,i){return Kn.makeScale(e,n,i),this.applyMatrix4(Kn),this}lookAt(e){return Rc.lookAt(e),Rc.updateMatrix(),this.applyMatrix4(Rc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,o=e.length;r<o;r++){const s=e[r];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Ft(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const o=e[r];n.setXYZ(r,o.x,o.y,o.z||0)}e.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const o=n[i];Hn.setFromBufferAttribute(o),this.morphTargetsRelative?(mn.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(mn),mn.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(mn)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new sr);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(e){const i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(e),n)for(let o=0,s=n.length;o<s;o++){const a=n[o];Ms.setFromBufferAttribute(a),this.morphTargetsRelative?(mn.addVectors(Hn.min,Ms.min),Hn.expandByPoint(mn),mn.addVectors(Hn.max,Ms.max),Hn.expandByPoint(mn)):(Hn.expandByPoint(Ms.min),Hn.expandByPoint(Ms.max))}Hn.getCenter(i);let r=0;for(let o=0,s=e.count;o<s;o++)mn.fromBufferAttribute(e,o),r=Math.max(r,i.distanceToSquared(mn));if(n)for(let o=0,s=n.length;o<s;o++){const a=n[o],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)mn.fromBufferAttribute(a,c),l&&(Ro.fromBufferAttribute(e,c),mn.add(Ro)),r=Math.max(r,i.distanceToSquared(mn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,o=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ti(new Float32Array(4*i.count),4));const s=this.getAttribute("tangent"),a=[],l=[];for(let R=0;R<i.count;R++)a[R]=new G,l[R]=new G;const c=new G,h=new G,f=new G,d=new at,p=new at,g=new at,x=new G,v=new G;function u(R,S,E){c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,S),f.fromBufferAttribute(i,E),d.fromBufferAttribute(o,R),p.fromBufferAttribute(o,S),g.fromBufferAttribute(o,E),h.sub(c),f.sub(c),p.sub(d),g.sub(d);const L=1/(p.x*g.y-g.x*p.y);isFinite(L)&&(x.copy(h).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(L),v.copy(f).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(L),a[R].add(x),a[S].add(x),a[E].add(x),l[R].add(v),l[S].add(v),l[E].add(v))}let m=this.groups;m.length===0&&(m=[{start:0,count:e.count}]);for(let R=0,S=m.length;R<S;++R){const E=m[R],L=E.start,I=E.count;for(let U=L,B=L+I;U<B;U+=3)u(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const _=new G,y=new G,M=new G,b=new G;function w(R){M.fromBufferAttribute(r,R),b.copy(M);const S=a[R];_.copy(S),_.sub(M.multiplyScalar(M.dot(S))).normalize(),y.crossVectors(b,S);const L=y.dot(l[R])<0?-1:1;s.setXYZW(R,_.x,_.y,_.z,L)}for(let R=0,S=m.length;R<S;++R){const E=m[R],L=E.start,I=E.count;for(let U=L,B=L+I;U<B;U+=3)w(e.getX(U+0)),w(e.getX(U+1)),w(e.getX(U+2))}}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ti(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new G,o=new G,s=new G,a=new G,l=new G,c=new G,h=new G,f=new G;if(e)for(let d=0,p=e.count;d<p;d+=3){const g=e.getX(d+0),x=e.getX(d+1),v=e.getX(d+2);r.fromBufferAttribute(n,g),o.fromBufferAttribute(n,x),s.fromBufferAttribute(n,v),h.subVectors(s,o),f.subVectors(r,o),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,v),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let d=0,p=n.count;d<p;d+=3)r.fromBufferAttribute(n,d+0),o.fromBufferAttribute(n,d+1),s.fromBufferAttribute(n,d+2),h.subVectors(s,o),f.subVectors(r,o),h.cross(f),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)mn.fromBufferAttribute(e,n),mn.normalize(),e.setXYZ(n,mn.x,mn.y,mn.z)}toNonIndexed(){function e(a,l){const c=a.array,h=a.itemSize,f=a.normalized,d=new c.constructor(l.length*h);let p=0,g=0;for(let x=0,v=l.length;x<v;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*h;for(let u=0;u<h;u++)d[g++]=c[p++]}return new ti(d,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new En,i=this.index.array,r=this.attributes;for(const a in r){const l=r[a],c=e(l,i);n.setAttribute(a,c)}const o=this.morphAttributes;for(const a in o){const l=[],c=o[a];for(let h=0,f=c.length;h<f;h++){const d=c[h],p=e(d,i);l.push(p)}n.morphAttributes[a]=l}n.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let a=0,l=s.length;a<l;a++){const c=s[a];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let o=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let f=0,d=c.length;f<d;f++){const p=c[f];h.push(p.toJSON(e.data))}h.length>0&&(r[l]=h,o=!0)}o&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const o=e.morphAttributes;for(const c in o){const h=[],f=o[c];for(let d=0,p=f.length;d<p;d++)h.push(f[d].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,h=s.length;c<h;c++){const f=s[c];this.addGroup(f.start,f.count,f.materialIndex)}const a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const od=new At,Br=new Uf,Ca=new sr,sd=new G,Ra=new G,Pa=new G,Ia=new G,Pc=new G,La=new G,ad=new G,Da=new G;class an extends Zt{constructor(e=new En,n=new Rn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let o=0,s=r.length;o<s;o++){const a=r[o].name||String(o);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=o}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,o=i.morphAttributes.position,s=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const a=this.morphTargetInfluences;if(o&&a){La.set(0,0,0);for(let l=0,c=o.length;l<c;l++){const h=a[l],f=o[l];h!==0&&(Pc.fromBufferAttribute(f,e),s?La.addScaledVector(Pc,h):La.addScaledVector(Pc.sub(n),h))}n.add(La)}return n}raycast(e,n){const i=this.geometry,r=this.material,o=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ca.copy(i.boundingSphere),Ca.applyMatrix4(o),Br.copy(e.ray).recast(e.near),!(Ca.containsPoint(Br.origin)===!1&&(Br.intersectSphere(Ca,sd)===null||Br.origin.distanceToSquared(sd)>(e.far-e.near)**2))&&(od.copy(o).invert(),Br.copy(e.ray).applyMatrix4(od),!(i.boundingBox!==null&&Br.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,Br)))}_computeIntersections(e,n,i){let r;const o=this.geometry,s=this.material,a=o.index,l=o.attributes.position,c=o.attributes.uv,h=o.attributes.uv1,f=o.attributes.normal,d=o.groups,p=o.drawRange;if(a!==null)if(Array.isArray(s))for(let g=0,x=d.length;g<x;g++){const v=d[g],u=s[v.materialIndex],m=Math.max(v.start,p.start),_=Math.min(a.count,Math.min(v.start+v.count,p.start+p.count));for(let y=m,M=_;y<M;y+=3){const b=a.getX(y),w=a.getX(y+1),R=a.getX(y+2);r=Ua(this,u,e,i,c,h,f,b,w,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let v=g,u=x;v<u;v+=3){const m=a.getX(v),_=a.getX(v+1),y=a.getX(v+2);r=Ua(this,s,e,i,c,h,f,m,_,y),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(s))for(let g=0,x=d.length;g<x;g++){const v=d[g],u=s[v.materialIndex],m=Math.max(v.start,p.start),_=Math.min(l.count,Math.min(v.start+v.count,p.start+p.count));for(let y=m,M=_;y<M;y+=3){const b=y,w=y+1,R=y+2;r=Ua(this,u,e,i,c,h,f,b,w,R),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let v=g,u=x;v<u;v+=3){const m=v,_=v+1,y=v+2;r=Ua(this,s,e,i,c,h,f,m,_,y),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function Vv(t,e,n,i,r,o,s,a){let l;if(e.side===Fn?l=i.intersectTriangle(s,o,r,!0,a):l=i.intersectTriangle(r,o,s,e.side===Rr,a),l===null)return null;Da.copy(a),Da.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Da);return c<n.near||c>n.far?null:{distance:c,point:Da.clone(),object:t}}function Ua(t,e,n,i,r,o,s,a,l,c){t.getVertexPosition(a,Ra),t.getVertexPosition(l,Pa),t.getVertexPosition(c,Ia);const h=Vv(t,e,n,i,Ra,Pa,Ia,ad);if(h){const f=new G;mi.getBarycoord(ad,Ra,Pa,Ia,f),r&&(h.uv=mi.getInterpolatedAttribute(r,a,l,c,f,new at)),o&&(h.uv1=mi.getInterpolatedAttribute(o,a,l,c,f,new at)),s&&(h.normal=mi.getInterpolatedAttribute(s,a,l,c,f,new G),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a,b:l,c,normal:new G,materialIndex:0};mi.getNormal(Ra,Pa,Ia,d.normal),h.face=d,h.barycoord=f}return h}class Gi extends En{constructor(e=1,n=1,i=1,r=1,o=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:o,depthSegments:s};const a=this;r=Math.floor(r),o=Math.floor(o),s=Math.floor(s);const l=[],c=[],h=[],f=[];let d=0,p=0;g("z","y","x",-1,-1,i,n,e,s,o,0),g("z","y","x",1,-1,i,n,-e,s,o,1),g("x","z","y",1,1,e,i,n,r,s,2),g("x","z","y",1,-1,e,i,-n,r,s,3),g("x","y","z",1,-1,e,n,i,r,o,4),g("x","y","z",-1,-1,e,n,-i,r,o,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(f,2));function g(x,v,u,m,_,y,M,b,w,R,S){const E=y/w,L=M/R,I=y/2,U=M/2,B=b/2,q=w+1,W=R+1;let Q=0,$=0;const se=new G;for(let he=0;he<W;he++){const xe=he*L-U;for(let ke=0;ke<q;ke++){const pt=ke*E-I;se[x]=pt*m,se[v]=xe*_,se[u]=B,c.push(se.x,se.y,se.z),se[x]=0,se[v]=0,se[u]=b>0?1:-1,h.push(se.x,se.y,se.z),f.push(ke/w),f.push(1-he/R),Q+=1}}for(let he=0;he<R;he++)for(let xe=0;xe<w;xe++){const ke=d+xe+q*he,pt=d+xe+q*(he+1),Mt=d+(xe+1)+q*(he+1),ut=d+(xe+1)+q*he;l.push(ke,pt,ut),l.push(pt,Mt,ut),$+=6}a.addGroup(p,$,S),p+=$,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Gi(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Qo(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone():Array.isArray(r)?e[n][i]=r.slice():e[n][i]=r}}return e}function Ln(t){const e={};for(let n=0;n<t.length;n++){const i=Qo(t[n]);for(const r in i)e[r]=i[r]}return e}function Wv(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Zp(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:_t.workingColorSpace}const qv={clone:Qo,merge:Ln};var Xv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Yv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class rr extends fs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Xv,this.fragmentShader=Yv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Qo(e.uniforms),this.uniformsGroups=Wv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?n.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?n.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?n.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?n.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?n.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?n.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?n.uniforms[r]={type:"m4",value:s.toArray()}:n.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}}class Kp extends Zt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new At,this.projectionMatrix=new At,this.projectionMatrixInverse=new At,this.coordinateSystem=zi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,n){super.updateWorldMatrix(e,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hr=new G,ld=new at,cd=new at;class Qn extends Kp{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Us*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(Us*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){hr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hr.x,hr.y).multiplyScalar(-e/hr.z),hr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hr.x,hr.y).multiplyScalar(-e/hr.z)}getViewSize(e,n){return this.getViewBounds(e,ld,cd),n.subVectors(cd,ld)}setViewOffset(e,n,i,r,o,s){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(Us*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,o=-.5*r;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;o+=s.offsetX*r/l,n-=s.offsetY*i/c,r*=s.width/l,i*=s.height/c}const a=this.filmOffset;a!==0&&(o+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(o,o+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Po=-90,Io=1;class $v extends Zt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Qn(Po,Io,e,n);r.layers=this.layers,this.add(r);const o=new Qn(Po,Io,e,n);o.layers=this.layers,this.add(o);const s=new Qn(Po,Io,e,n);s.layers=this.layers,this.add(s);const a=new Qn(Po,Io,e,n);a.layers=this.layers,this.add(a);const l=new Qn(Po,Io,e,n);l.layers=this.layers,this.add(l);const c=new Qn(Po,Io,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,o,s,a,l]=n;for(const c of n)this.remove(c);if(e===zi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),o.up.set(0,0,-1),o.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===hl)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),o.up.set(0,0,1),o.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[o,s,a,l,c,h]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(n,o),e.setRenderTarget(i,1,r),e.render(n,s),e.setRenderTarget(i,2,r),e.render(n,a),e.setRenderTarget(i,3,r),e.render(n,l),e.setRenderTarget(i,4,r),e.render(n,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(n,h),e.setRenderTarget(f,d,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Jp extends An{constructor(e=[],n=Zo,i,r,o,s,a,l,c,h){super(e,n,i,r,o,s,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class jv extends Pr{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Jp(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Gi(5,5,5),o=new rr({name:"CubemapFromEquirect",uniforms:Qo(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:Er});o.uniforms.tEquirect.value=n;const s=new an(r,o),a=n.minFilter;return n.minFilter===ao&&(n.minFilter=vi),new $v(1,10,this).update(e,s),n.minFilter=a,s.geometry.dispose(),s.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const o=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(n,i,r);e.setRenderTarget(o)}}class Bo extends Zt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Zv={type:"move"};class Ic{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Bo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Bo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Bo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,o=null,s=null;const a=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const x of e.hand.values()){const v=n.getJointPose(x,i),u=this._getHandJoint(c,x);v!==null&&(u.matrix.fromArray(v.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=v.radius),u.visible=v!==null}const h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=h.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&d>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(o=n.getPose(e.gripSpace,i),o!==null&&(l.matrix.fromArray(o.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,o.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(o.linearVelocity)):l.hasLinearVelocity=!1,o.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(o.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&o!==null&&(r=o),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Zv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=o!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Bo;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}class kf{constructor(e,n=25e-5){this.isFogExp2=!0,this.name="",this.color=new it(e),this.density=n}clone(){return new kf(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class Nf extends Zt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}class Qp extends An{constructor(e=null,n=1,i=1,r,o,s,a,l,c=Yn,h=Yn,f,d){super(null,s,a,l,c,h,r,o,f,d),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ud extends ti{constructor(e,n,i,r=1){super(e,n,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const Lo=new At,fd=new At,za=[],hd=new _n,Kv=new At,ys=new an,bs=new sr;class Si extends an{constructor(e,n,i){super(e,n),this.isInstancedMesh=!0,this.instanceMatrix=new ud(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,Kv)}computeBoundingBox(){const e=this.geometry,n=this.count;this.boundingBox===null&&(this.boundingBox=new _n),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Lo),hd.copy(e.boundingBox).applyMatrix4(Lo),this.boundingBox.union(hd)}computeBoundingSphere(){const e=this.geometry,n=this.count;this.boundingSphere===null&&(this.boundingSphere=new sr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<n;i++)this.getMatrixAt(i,Lo),bs.copy(e.boundingSphere).applyMatrix4(Lo),this.boundingSphere.union(bs)}copy(e,n){return super.copy(e,n),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,n){n.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,n){n.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,n){const i=n.morphTargetInfluences,r=this.morphTexture.source.data.data,o=i.length+1,s=e*o+1;for(let a=0;a<i.length;a++)i[a]=r[s+a]}raycast(e,n){const i=this.matrixWorld,r=this.count;if(ys.geometry=this.geometry,ys.material=this.material,ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(i),e.ray.intersectsSphere(bs)!==!1))for(let o=0;o<r;o++){this.getMatrixAt(o,Lo),fd.multiplyMatrices(i,Lo),ys.matrixWorld=fd,ys.raycast(e,za);for(let s=0,a=za.length;s<a;s++){const l=za[s];l.instanceId=o,l.object=this,n.push(l)}za.length=0}}setColorAt(e,n){this.instanceColor===null&&(this.instanceColor=new ud(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),n.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,n){n.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,n){const i=n.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qp(new Float32Array(r*this.count),r,this.count,Bl,Ui));const o=this.morphTexture.source.data.data;let s=0;for(let c=0;c<i.length;c++)s+=i[c];const a=this.geometry.morphTargetsRelative?1:1-s,l=r*e;o[l]=a,o.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Lc=new G,Jv=new G,Qv=new Qe;class vr{constructor(e=new G(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Lc.subVectors(i,n).cross(Jv.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n){const i=e.delta(Lc),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const o=-(e.start.dot(this.normal)+this.constant)/r;return o<0||o>1?null:n.copy(e.start).addScaledVector(i,o)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||Qv.getNormalMatrix(e),r=this.coplanarPoint(Lc).applyMatrix4(e),o=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(o),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Gr=new sr,e1=new at(.5,.5),ka=new G;class Gl{constructor(e=new vr,n=new vr,i=new vr,r=new vr,o=new vr,s=new vr){this.planes=[e,n,i,r,o,s]}set(e,n,i,r,o,s){const a=this.planes;return a[0].copy(e),a[1].copy(n),a[2].copy(i),a[3].copy(r),a[4].copy(o),a[5].copy(s),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=zi,i=!1){const r=this.planes,o=e.elements,s=o[0],a=o[1],l=o[2],c=o[3],h=o[4],f=o[5],d=o[6],p=o[7],g=o[8],x=o[9],v=o[10],u=o[11],m=o[12],_=o[13],y=o[14],M=o[15];if(r[0].setComponents(c-s,p-h,u-g,M-m).normalize(),r[1].setComponents(c+s,p+h,u+g,M+m).normalize(),r[2].setComponents(c+a,p+f,u+x,M+_).normalize(),r[3].setComponents(c-a,p-f,u-x,M-_).normalize(),i)r[4].setComponents(l,d,v,y).normalize(),r[5].setComponents(c-l,p-d,u-v,M-y).normalize();else if(r[4].setComponents(c-l,p-d,u-v,M-y).normalize(),n===zi)r[5].setComponents(c+l,p+d,u+v,M+y).normalize();else if(n===hl)r[5].setComponents(l,d,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Gr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),Gr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Gr)}intersectsSprite(e){Gr.center.set(0,0,0);const n=e1.distanceTo(e.center);return Gr.radius=.7071067811865476+n,Gr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Gr)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let o=0;o<6;o++)if(n[o].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(ka.x=r.normal.x>0?e.max.x:e.min.x,ka.y=r.normal.y>0?e.max.y:e.min.y,ka.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ka)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Hl extends An{constructor(e,n,i,r,o,s,a,l,c){super(e,n,i,r,o,s,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ff extends An{constructor(e,n,i=po,r,o,s,a=Yn,l=Yn,c,h=Ws,f=1){if(h!==Ws&&h!==qs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:n,depth:f};super(d,r,o,s,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Df(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class em extends An{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class aa extends En{constructor(e=1,n=1,i=1,r=32,o=1,s=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:o,openEnded:s,thetaStart:a,thetaLength:l};const c=this;r=Math.floor(r),o=Math.floor(o);const h=[],f=[],d=[],p=[];let g=0;const x=[],v=i/2;let u=0;m(),s===!1&&(e>0&&_(!0),n>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ft(f,3)),this.setAttribute("normal",new Ft(d,3)),this.setAttribute("uv",new Ft(p,2));function m(){const y=new G,M=new G;let b=0;const w=(n-e)/i;for(let R=0;R<=o;R++){const S=[],E=R/o,L=E*(n-e)+e;for(let I=0;I<=r;I++){const U=I/r,B=U*l+a,q=Math.sin(B),W=Math.cos(B);M.x=L*q,M.y=-E*i+v,M.z=L*W,f.push(M.x,M.y,M.z),y.set(q,w,W).normalize(),d.push(y.x,y.y,y.z),p.push(U,1-E),S.push(g++)}x.push(S)}for(let R=0;R<r;R++)for(let S=0;S<o;S++){const E=x[S][R],L=x[S+1][R],I=x[S+1][R+1],U=x[S][R+1];(e>0||S!==0)&&(h.push(E,L,U),b+=3),(n>0||S!==o-1)&&(h.push(L,I,U),b+=3)}c.addGroup(u,b,0),u+=b}function _(y){const M=g,b=new at,w=new G;let R=0;const S=y===!0?e:n,E=y===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,v*E,0),d.push(0,E,0),p.push(.5,.5),g++;const L=g;for(let I=0;I<=r;I++){const B=I/r*l+a,q=Math.cos(B),W=Math.sin(B);w.x=S*W,w.y=v*E,w.z=S*q,f.push(w.x,w.y,w.z),d.push(0,E,0),b.x=q*.5+.5,b.y=W*.5*E+.5,p.push(b.x,b.y),g++}for(let I=0;I<r;I++){const U=M+I,B=L+I;y===!0?h.push(B,B+1,U):h.push(B+1,B,U),R+=3}c.addGroup(u,R,y===!0?1:2),u+=R}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new aa(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class la extends En{constructor(e=[],n=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:n,radius:i,detail:r};const o=[],s=[];a(r),c(i),h(),this.setAttribute("position",new Ft(o,3)),this.setAttribute("normal",new Ft(o.slice(),3)),this.setAttribute("uv",new Ft(s,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function a(m){const _=new G,y=new G,M=new G;for(let b=0;b<n.length;b+=3)p(n[b+0],_),p(n[b+1],y),p(n[b+2],M),l(_,y,M,m)}function l(m,_,y,M){const b=M+1,w=[];for(let R=0;R<=b;R++){w[R]=[];const S=m.clone().lerp(y,R/b),E=_.clone().lerp(y,R/b),L=b-R;for(let I=0;I<=L;I++)I===0&&R===b?w[R][I]=S:w[R][I]=S.clone().lerp(E,I/L)}for(let R=0;R<b;R++)for(let S=0;S<2*(b-R)-1;S++){const E=Math.floor(S/2);S%2===0?(d(w[R][E+1]),d(w[R+1][E]),d(w[R][E])):(d(w[R][E+1]),d(w[R+1][E+1]),d(w[R+1][E]))}}function c(m){const _=new G;for(let y=0;y<o.length;y+=3)_.x=o[y+0],_.y=o[y+1],_.z=o[y+2],_.normalize().multiplyScalar(m),o[y+0]=_.x,o[y+1]=_.y,o[y+2]=_.z}function h(){const m=new G;for(let _=0;_<o.length;_+=3){m.x=o[_+0],m.y=o[_+1],m.z=o[_+2];const y=v(m)/2/Math.PI+.5,M=u(m)/Math.PI+.5;s.push(y,1-M)}g(),f()}function f(){for(let m=0;m<s.length;m+=6){const _=s[m+0],y=s[m+2],M=s[m+4],b=Math.max(_,y,M),w=Math.min(_,y,M);b>.9&&w<.1&&(_<.2&&(s[m+0]+=1),y<.2&&(s[m+2]+=1),M<.2&&(s[m+4]+=1))}}function d(m){o.push(m.x,m.y,m.z)}function p(m,_){const y=m*3;_.x=e[y+0],_.y=e[y+1],_.z=e[y+2]}function g(){const m=new G,_=new G,y=new G,M=new G,b=new at,w=new at,R=new at;for(let S=0,E=0;S<o.length;S+=9,E+=6){m.set(o[S+0],o[S+1],o[S+2]),_.set(o[S+3],o[S+4],o[S+5]),y.set(o[S+6],o[S+7],o[S+8]),b.set(s[E+0],s[E+1]),w.set(s[E+2],s[E+3]),R.set(s[E+4],s[E+5]),M.copy(m).add(_).add(y).divideScalar(3);const L=v(M);x(b,E+0,m,L),x(w,E+2,_,L),x(R,E+4,y,L)}}function x(m,_,y,M){M<0&&m.x===1&&(s[_]=m.x-1),y.x===0&&y.z===0&&(s[_]=M/2/Math.PI+.5)}function v(m){return Math.atan2(m.z,-m.x)}function u(m){return Math.atan2(-m.y,Math.sqrt(m.x*m.x+m.z*m.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new la(e.vertices,e.indices,e.radius,e.details)}}class Of extends la{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=1/i,o=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-r,-i,0,-r,i,0,r,-i,0,r,i,-r,-i,0,-r,i,0,r,-i,0,r,i,0,-i,0,-r,i,0,-r,-i,0,r,i,0,r],s=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(o,s,e,n),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Of(e.radius,e.detail)}}class Vl extends la{constructor(e=1,n=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],o=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,o,e,n),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Vl(e.radius,e.detail)}}class Bf extends la{constructor(e=1,n=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],r=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,r,e,n),this.type="OctahedronGeometry",this.parameters={radius:e,detail:n}}static fromJSON(e){return new Bf(e.radius,e.detail)}}class ii extends En{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const o=e/2,s=n/2,a=Math.floor(i),l=Math.floor(r),c=a+1,h=l+1,f=e/a,d=n/l,p=[],g=[],x=[],v=[];for(let u=0;u<h;u++){const m=u*d-s;for(let _=0;_<c;_++){const y=_*f-o;g.push(y,-m,0),x.push(0,0,1),v.push(_/a),v.push(1-u/l)}}for(let u=0;u<l;u++)for(let m=0;m<a;m++){const _=m+c*u,y=m+c*(u+1),M=m+1+c*(u+1),b=m+1+c*u;p.push(_,y,b),p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.width,e.height,e.widthSegments,e.heightSegments)}}class hs extends En{constructor(e=.5,n=1,i=32,r=1,o=0,s=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:r,thetaStart:o,thetaLength:s},i=Math.max(3,i),r=Math.max(1,r);const a=[],l=[],c=[],h=[];let f=e;const d=(n-e)/r,p=new G,g=new at;for(let x=0;x<=r;x++){for(let v=0;v<=i;v++){const u=o+v/i*s;p.x=f*Math.cos(u),p.y=f*Math.sin(u),l.push(p.x,p.y,p.z),c.push(0,0,1),g.x=(p.x/n+1)/2,g.y=(p.y/n+1)/2,h.push(g.x,g.y)}f+=d}for(let x=0;x<r;x++){const v=x*(i+1);for(let u=0;u<i;u++){const m=u+v,_=m,y=m+i+1,M=m+i+2,b=m+1;a.push(_,y,b),a.push(y,M,b)}}this.setIndex(a),this.setAttribute("position",new Ft(l,3)),this.setAttribute("normal",new Ft(c,3)),this.setAttribute("uv",new Ft(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new hs(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class Wl extends En{constructor(e=1,n=32,i=16,r=0,o=Math.PI*2,s=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:o,thetaStart:s,thetaLength:a},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(s+a,Math.PI);let c=0;const h=[],f=new G,d=new G,p=[],g=[],x=[],v=[];for(let u=0;u<=i;u++){const m=[],_=u/i;let y=0;u===0&&s===0?y=.5/n:u===i&&l===Math.PI&&(y=-.5/n);for(let M=0;M<=n;M++){const b=M/n;f.x=-e*Math.cos(r+b*o)*Math.sin(s+_*a),f.y=e*Math.cos(s+_*a),f.z=e*Math.sin(r+b*o)*Math.sin(s+_*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),x.push(d.x,d.y,d.z),v.push(b+y,1-_),m.push(c++)}h.push(m)}for(let u=0;u<i;u++)for(let m=0;m<n;m++){const _=h[u][m+1],y=h[u][m],M=h[u+1][m],b=h[u+1][m+1];(u!==0||s>0)&&p.push(_,y,b),(u!==i-1||l<Math.PI)&&p.push(y,M,b)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(x,3)),this.setAttribute("uv",new Ft(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Wl(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ql extends En{constructor(e=1,n=.4,i=12,r=48,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:n,radialSegments:i,tubularSegments:r,arc:o},i=Math.floor(i),r=Math.floor(r);const s=[],a=[],l=[],c=[],h=new G,f=new G,d=new G;for(let p=0;p<=i;p++)for(let g=0;g<=r;g++){const x=g/r*o,v=p/i*Math.PI*2;f.x=(e+n*Math.cos(v))*Math.cos(x),f.y=(e+n*Math.cos(v))*Math.sin(x),f.z=n*Math.sin(v),a.push(f.x,f.y,f.z),h.x=e*Math.cos(x),h.y=e*Math.sin(x),d.subVectors(f,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/r),c.push(p/i)}for(let p=1;p<=i;p++)for(let g=1;g<=r;g++){const x=(r+1)*p+g-1,v=(r+1)*(p-1)+g-1,u=(r+1)*(p-1)+g,m=(r+1)*p+g;s.push(x,v,m),s.push(v,u,m)}this.setIndex(s),this.setAttribute("position",new Ft(a,3)),this.setAttribute("normal",new Ft(l,3)),this.setAttribute("uv",new Ft(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ql(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class tm extends fs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class Gf extends fs{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=If,this.normalScale=new at(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Ef,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class t1 extends fs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Kg,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class n1 extends fs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class nm extends Zt{constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=n}dispose(){}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,this.groundColor!==void 0&&(n.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(n.object.distance=this.distance),this.angle!==void 0&&(n.object.angle=this.angle),this.decay!==void 0&&(n.object.decay=this.decay),this.penumbra!==void 0&&(n.object.penumbra=this.penumbra),this.shadow!==void 0&&(n.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(n.object.target=this.target.uuid),n}}class i1 extends nm{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}}const Dc=new At,dd=new G,pd=new G;class r1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new at(512,512),this.mapType=Oi,this.map=null,this.mapPass=null,this.matrix=new At,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Gl,this._frameExtents=new at(1,1),this._viewportCount=1,this._viewports=[new Xt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera,i=this.matrix;dd.setFromMatrixPosition(e.matrixWorld),n.position.copy(dd),pd.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(pd),n.updateMatrixWorld(),Dc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Dc,n.coordinateSystem,n.reversedDepth),n.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Dc)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class im extends Kp{constructor(e=-1,n=1,i=1,r=-1,o=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=o,this.far=s,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,o,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=o,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let o=i-e,s=i+e,a=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;o+=c*this.view.offsetX,s=o+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(o,s,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class o1 extends r1{constructor(){super(new im(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class s1 extends nm{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Zt.DEFAULT_UP),this.updateMatrix(),this.target=new Zt,this.shadow=new o1}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class a1 extends Qn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}const md=new At;class l1{constructor(e,n,i=0,r=1/0){this.ray=new Uf(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new zf,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(n.near+n.far)/(n.near-n.far)).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):console.error("THREE.Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return md.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(md),this}intersectObject(e,n=!0,i=[]){return qu(e,this,i,n),i.sort(gd),i}intersectObjects(e,n=!0,i=[]){for(let r=0,o=e.length;r<o;r++)qu(e[r],this,i,n);return i.sort(gd),i}}function gd(t,e){return t.distance-e.distance}function qu(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const o=t.children;for(let s=0,a=o.length;s<a;s++)qu(o[s],e,n,!0)}}function vd(t,e,n,i){const r=c1(i);switch(n){case Gp:return t*e;case Bl:return t*e/r.components*r.byteLength;case Cf:return t*e/r.components*r.byteLength;case Vp:return t*e*2/r.components*r.byteLength;case Rf:return t*e*2/r.components*r.byteLength;case Hp:return t*e*3/r.components*r.byteLength;case xi:return t*e*4/r.components*r.byteLength;case Pf:return t*e*4/r.components*r.byteLength;case Xa:case Ya:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case $a:case ja:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case xu:case Mu:return Math.max(t,16)*Math.max(e,8)/4;case vu:case _u:return Math.max(t,8)*Math.max(e,8)/2;case yu:case bu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Su:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Eu:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case wu:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Tu:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Au:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Cu:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Ru:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Pu:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Iu:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Lu:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Du:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Uu:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case zu:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case ku:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Nu:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Fu:case Ou:case Bu:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Gu:case Hu:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Vu:case Wu:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function c1(t){switch(t){case Oi:case Np:return{byteLength:1,components:1};case Hs:case Fp:case oa:return{byteLength:2,components:1};case Tf:case Af:return{byteLength:2,components:4};case po:case wf:case Ui:return{byteLength:4,components:1};case Op:case Bp:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Sf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Sf);function rm(){let t=null,e=!1,n=null,i=null;function r(o,s){n(o,s),i=t.requestAnimationFrame(r)}return{start:function(){e!==!0&&n!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(o){n=o},setContext:function(o){t=o}}}function u1(t){const e=new WeakMap;function n(a,l){const c=a.array,h=a.usage,f=c.byteLength,d=t.createBuffer();t.bindBuffer(l,d),t.bufferData(l,c,h),a.onUploadCallback();let p;if(c instanceof Float32Array)p=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=t.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=t.HALF_FLOAT:p=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=t.SHORT;else if(c instanceof Uint32Array)p=t.UNSIGNED_INT;else if(c instanceof Int32Array)p=t.INT;else if(c instanceof Int8Array)p=t.BYTE;else if(c instanceof Uint8Array)p=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){const h=l.array,f=l.updateRanges;if(t.bindBuffer(c,a),f.length===0)t.bufferSubData(c,0,h);else{f.sort((p,g)=>p.start-g.start);let d=0;for(let p=1;p<f.length;p++){const g=f[d],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++d,f[d]=x)}f.length=d+1;for(let p=0,g=f.length;p<g;p++){const x=f[p];t.bufferSubData(c,x.start*h.BYTES_PER_ELEMENT,h,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function o(a){a.isInterleavedBufferAttribute&&(a=a.data);const l=e.get(a);l&&(t.deleteBuffer(l.buffer),e.delete(a))}function s(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=e.get(a);(!h||h.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const c=e.get(a);if(c===void 0)e.set(a,n(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:o,update:s}}var f1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,h1=`#ifdef USE_ALPHAHASH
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
#endif`,d1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,p1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,m1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,g1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v1=`#ifdef USE_AOMAP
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
#endif`,x1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_1=`#ifdef USE_BATCHING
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
#endif`,M1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,S1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,E1=`#ifdef USE_IRIDESCENCE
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
#endif`,w1=`#ifdef USE_BUMPMAP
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
#endif`,T1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,A1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,C1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,R1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,P1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,I1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,L1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,D1=`#if defined( USE_COLOR_ALPHA )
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
#endif`,U1=`#define PI 3.141592653589793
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
} // validated`,z1=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,k1=`vec3 transformedNormal = objectNormal;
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
#endif`,N1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,O1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,B1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G1="gl_FragColor = linearToOutputTexel( gl_FragColor );",H1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,V1=`#ifdef USE_ENVMAP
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
#endif`,W1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,q1=`#ifdef USE_ENVMAP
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
#endif`,X1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Y1=`#ifdef USE_ENVMAP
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
#endif`,$1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,j1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Z1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,K1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,J1=`#ifdef USE_GRADIENTMAP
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
}`,Q1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ex=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,tx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nx=`uniform bool receiveShadow;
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
#endif`,ix=`#ifdef USE_ENVMAP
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
#endif`,rx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ox=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lx=`PhysicalMaterial material;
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
#endif`,cx=`struct PhysicalMaterial {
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
}`,ux=`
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
#endif`,fx=`#if defined( RE_IndirectDiffuse )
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
#endif`,hx=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,px=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,_x=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mx=`#if defined( USE_POINTS_UV )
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
#endif`,yx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ex=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tx=`#ifdef USE_MORPHTARGETS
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
#endif`,Ax=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Px=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Dx=`#ifdef USE_NORMALMAP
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
#endif`,Ux=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,kx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Bx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Wx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,Yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,jx=`float getShadowMask() {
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
}`,Zx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kx=`#ifdef USE_SKINNING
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
#endif`,Jx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qx=`#ifdef USE_SKINNING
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
#endif`,e_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,n_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,i_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,r_=`#ifdef USE_TRANSMISSION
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
#endif`,o_=`#ifdef USE_TRANSMISSION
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
#endif`,s_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const u_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,f_=`uniform sampler2D t2D;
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
}`,h_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,d_=`#ifdef ENVMAP_TYPE_CUBE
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
}`,p_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,g_=`#include <common>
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
}`,v_=`#if DEPTH_PACKING == 3200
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
}`,x_=`#define DISTANCE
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
}`,__=`#define DISTANCE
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`uniform float scale;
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
}`,S_=`uniform vec3 diffuse;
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
}`,E_=`#include <common>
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
}`,w_=`uniform vec3 diffuse;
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
}`,T_=`#define LAMBERT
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
}`,A_=`#define LAMBERT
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
}`,C_=`#define MATCAP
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
}`,R_=`#define MATCAP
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
}`,P_=`#define NORMAL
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
}`,I_=`#define NORMAL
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
}`,L_=`#define PHONG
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
}`,D_=`#define PHONG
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
}`,U_=`#define STANDARD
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
}`,z_=`#define STANDARD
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
}`,k_=`#define TOON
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
}`,N_=`#define TOON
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
}`,F_=`uniform float size;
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
}`,O_=`uniform vec3 diffuse;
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
}`,B_=`#include <common>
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
}`,G_=`uniform vec3 color;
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
}`,H_=`uniform float rotation;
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
}`,V_=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:f1,alphahash_pars_fragment:h1,alphamap_fragment:d1,alphamap_pars_fragment:p1,alphatest_fragment:m1,alphatest_pars_fragment:g1,aomap_fragment:v1,aomap_pars_fragment:x1,batching_pars_vertex:_1,batching_vertex:M1,begin_vertex:y1,beginnormal_vertex:b1,bsdfs:S1,iridescence_fragment:E1,bumpmap_pars_fragment:w1,clipping_planes_fragment:T1,clipping_planes_pars_fragment:A1,clipping_planes_pars_vertex:C1,clipping_planes_vertex:R1,color_fragment:P1,color_pars_fragment:I1,color_pars_vertex:L1,color_vertex:D1,common:U1,cube_uv_reflection_fragment:z1,defaultnormal_vertex:k1,displacementmap_pars_vertex:N1,displacementmap_vertex:F1,emissivemap_fragment:O1,emissivemap_pars_fragment:B1,colorspace_fragment:G1,colorspace_pars_fragment:H1,envmap_fragment:V1,envmap_common_pars_fragment:W1,envmap_pars_fragment:q1,envmap_pars_vertex:X1,envmap_physical_pars_fragment:ix,envmap_vertex:Y1,fog_vertex:$1,fog_pars_vertex:j1,fog_fragment:Z1,fog_pars_fragment:K1,gradientmap_pars_fragment:J1,lightmap_pars_fragment:Q1,lights_lambert_fragment:ex,lights_lambert_pars_fragment:tx,lights_pars_begin:nx,lights_toon_fragment:rx,lights_toon_pars_fragment:ox,lights_phong_fragment:sx,lights_phong_pars_fragment:ax,lights_physical_fragment:lx,lights_physical_pars_fragment:cx,lights_fragment_begin:ux,lights_fragment_maps:fx,lights_fragment_end:hx,logdepthbuf_fragment:dx,logdepthbuf_pars_fragment:px,logdepthbuf_pars_vertex:mx,logdepthbuf_vertex:gx,map_fragment:vx,map_pars_fragment:xx,map_particle_fragment:_x,map_particle_pars_fragment:Mx,metalnessmap_fragment:yx,metalnessmap_pars_fragment:bx,morphinstance_vertex:Sx,morphcolor_vertex:Ex,morphnormal_vertex:wx,morphtarget_pars_vertex:Tx,morphtarget_vertex:Ax,normal_fragment_begin:Cx,normal_fragment_maps:Rx,normal_pars_fragment:Px,normal_pars_vertex:Ix,normal_vertex:Lx,normalmap_pars_fragment:Dx,clearcoat_normal_fragment_begin:Ux,clearcoat_normal_fragment_maps:zx,clearcoat_pars_fragment:kx,iridescence_pars_fragment:Nx,opaque_fragment:Fx,packing:Ox,premultiplied_alpha_fragment:Bx,project_vertex:Gx,dithering_fragment:Hx,dithering_pars_fragment:Vx,roughnessmap_fragment:Wx,roughnessmap_pars_fragment:qx,shadowmap_pars_fragment:Xx,shadowmap_pars_vertex:Yx,shadowmap_vertex:$x,shadowmask_pars_fragment:jx,skinbase_vertex:Zx,skinning_pars_vertex:Kx,skinning_vertex:Jx,skinnormal_vertex:Qx,specularmap_fragment:e_,specularmap_pars_fragment:t_,tonemapping_fragment:n_,tonemapping_pars_fragment:i_,transmission_fragment:r_,transmission_pars_fragment:o_,uv_pars_fragment:s_,uv_pars_vertex:a_,uv_vertex:l_,worldpos_vertex:c_,background_vert:u_,background_frag:f_,backgroundCube_vert:h_,backgroundCube_frag:d_,cube_vert:p_,cube_frag:m_,depth_vert:g_,depth_frag:v_,distanceRGBA_vert:x_,distanceRGBA_frag:__,equirect_vert:M_,equirect_frag:y_,linedashed_vert:b_,linedashed_frag:S_,meshbasic_vert:E_,meshbasic_frag:w_,meshlambert_vert:T_,meshlambert_frag:A_,meshmatcap_vert:C_,meshmatcap_frag:R_,meshnormal_vert:P_,meshnormal_frag:I_,meshphong_vert:L_,meshphong_frag:D_,meshphysical_vert:U_,meshphysical_frag:z_,meshtoon_vert:k_,meshtoon_frag:N_,points_vert:F_,points_frag:O_,shadow_vert:B_,shadow_frag:G_,sprite_vert:H_,sprite_frag:V_},pe={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qe}},envmap:{envMap:{value:null},envMapRotation:{value:new Qe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qe},normalScale:{value:new at(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0},uvTransform:{value:new Qe}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new at(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qe},alphaMap:{value:null},alphaMapTransform:{value:new Qe},alphaTest:{value:0}}},Pi={basic:{uniforms:Ln([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:Ln([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new it(0)}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:Ln([pe.common,pe.specularmap,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,pe.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:Ln([pe.common,pe.envmap,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.roughnessmap,pe.metalnessmap,pe.fog,pe.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:Ln([pe.common,pe.aomap,pe.lightmap,pe.emissivemap,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.gradientmap,pe.fog,pe.lights,{emissive:{value:new it(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:Ln([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,pe.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:Ln([pe.points,pe.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:Ln([pe.common,pe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:Ln([pe.common,pe.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:Ln([pe.common,pe.bumpmap,pe.normalmap,pe.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:Ln([pe.sprite,pe.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new Qe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qe}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distanceRGBA:{uniforms:Ln([pe.common,pe.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distanceRGBA_vert,fragmentShader:nt.distanceRGBA_frag},shadow:{uniforms:Ln([pe.lights,pe.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};Pi.physical={uniforms:Ln([Pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qe},clearcoatNormalScale:{value:new at(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qe},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qe},transmissionSamplerSize:{value:new at},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qe},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qe},anisotropyVector:{value:new at},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qe}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};const Na={r:0,b:0,g:0},Hr=new ni,W_=new At;function q_(t,e,n,i,r,o,s){const a=new it(0);let l=o===!0?0:1,c,h,f=null,d=0,p=null;function g(_){let y=_.isScene===!0?_.background:null;return y&&y.isTexture&&(y=(_.backgroundBlurriness>0?n:e).get(y)),y}function x(_){let y=!1;const M=g(_);M===null?u(a,l):M&&M.isColor&&(u(M,1),y=!0);const b=t.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,s):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function v(_,y){const M=g(y);M&&(M.isCubeTexture||M.mapping===Ol)?(h===void 0&&(h=new an(new Gi(1,1,1),new rr({name:"BackgroundCubeMaterial",uniforms:Qo(Pi.backgroundCube.uniforms),vertexShader:Pi.backgroundCube.vertexShader,fragmentShader:Pi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(b,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(h)),Hr.copy(y.backgroundRotation),Hr.x*=-1,Hr.y*=-1,Hr.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Hr.y*=-1,Hr.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(W_.makeRotationFromEuler(Hr)),h.material.toneMapped=_t.getTransfer(M.colorSpace)!==Rt,(f!==M||d!==M.version||p!==t.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,p=t.toneMapping),h.layers.enableAll(),_.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new an(new ii(2,2),new rr({name:"BackgroundMaterial",uniforms:Qo(Pi.background.uniforms),vertexShader:Pi.background.vertexShader,fragmentShader:Pi.background.fragmentShader,side:Rr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=_t.getTransfer(M.colorSpace)!==Rt,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||p!==t.toneMapping)&&(c.material.needsUpdate=!0,f=M,d=M.version,p=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function u(_,y){_.getRGB(Na,Zp(t)),i.buffers.color.setClear(Na.r,Na.g,Na.b,y,s)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),l=y,u(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,u(a,l)},render:x,addToRenderList:v,dispose:m}}function X_(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=d(null);let o=r,s=!1;function a(E,L,I,U,B){let q=!1;const W=f(U,I,L);o!==W&&(o=W,c(o.object)),q=p(E,U,I,B),q&&g(E,U,I,B),B!==null&&e.update(B,t.ELEMENT_ARRAY_BUFFER),(q||s)&&(s=!1,y(E,L,I,U),B!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(B).buffer))}function l(){return t.createVertexArray()}function c(E){return t.bindVertexArray(E)}function h(E){return t.deleteVertexArray(E)}function f(E,L,I){const U=I.wireframe===!0;let B=i[E.id];B===void 0&&(B={},i[E.id]=B);let q=B[L.id];q===void 0&&(q={},B[L.id]=q);let W=q[U];return W===void 0&&(W=d(l()),q[U]=W),W}function d(E){const L=[],I=[],U=[];for(let B=0;B<n;B++)L[B]=0,I[B]=0,U[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:U,object:E,attributes:{},index:null}}function p(E,L,I,U){const B=o.attributes,q=L.attributes;let W=0;const Q=I.getAttributes();for(const $ in Q)if(Q[$].location>=0){const he=B[$];let xe=q[$];if(xe===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(xe=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(xe=E.instanceColor)),he===void 0||he.attribute!==xe||xe&&he.data!==xe.data)return!0;W++}return o.attributesNum!==W||o.index!==U}function g(E,L,I,U){const B={},q=L.attributes;let W=0;const Q=I.getAttributes();for(const $ in Q)if(Q[$].location>=0){let he=q[$];he===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(he=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(he=E.instanceColor));const xe={};xe.attribute=he,he&&he.data&&(xe.data=he.data),B[$]=xe,W++}o.attributes=B,o.attributesNum=W,o.index=U}function x(){const E=o.newAttributes;for(let L=0,I=E.length;L<I;L++)E[L]=0}function v(E){u(E,0)}function u(E,L){const I=o.newAttributes,U=o.enabledAttributes,B=o.attributeDivisors;I[E]=1,U[E]===0&&(t.enableVertexAttribArray(E),U[E]=1),B[E]!==L&&(t.vertexAttribDivisor(E,L),B[E]=L)}function m(){const E=o.newAttributes,L=o.enabledAttributes;for(let I=0,U=L.length;I<U;I++)L[I]!==E[I]&&(t.disableVertexAttribArray(I),L[I]=0)}function _(E,L,I,U,B,q,W){W===!0?t.vertexAttribIPointer(E,L,I,B,q):t.vertexAttribPointer(E,L,I,U,B,q)}function y(E,L,I,U){x();const B=U.attributes,q=I.getAttributes(),W=L.defaultAttributeValues;for(const Q in q){const $=q[Q];if($.location>=0){let se=B[Q];if(se===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(se=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(se=E.instanceColor)),se!==void 0){const he=se.normalized,xe=se.itemSize,ke=e.get(se);if(ke===void 0)continue;const pt=ke.buffer,Mt=ke.type,ut=ke.bytesPerElement,te=Mt===t.INT||Mt===t.UNSIGNED_INT||se.gpuType===wf;if(se.isInterleavedBufferAttribute){const ie=se.data,ye=ie.stride,Be=se.offset;if(ie.isInstancedInterleavedBuffer){for(let Re=0;Re<$.locationSize;Re++)u($.location+Re,ie.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Re=0;Re<$.locationSize;Re++)v($.location+Re);t.bindBuffer(t.ARRAY_BUFFER,pt);for(let Re=0;Re<$.locationSize;Re++)_($.location+Re,xe/$.locationSize,Mt,he,ye*ut,(Be+xe/$.locationSize*Re)*ut,te)}else{if(se.isInstancedBufferAttribute){for(let ie=0;ie<$.locationSize;ie++)u($.location+ie,se.meshPerAttribute);E.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let ie=0;ie<$.locationSize;ie++)v($.location+ie);t.bindBuffer(t.ARRAY_BUFFER,pt);for(let ie=0;ie<$.locationSize;ie++)_($.location+ie,xe/$.locationSize,Mt,he,xe*ut,xe/$.locationSize*ie*ut,te)}}else if(W!==void 0){const he=W[Q];if(he!==void 0)switch(he.length){case 2:t.vertexAttrib2fv($.location,he);break;case 3:t.vertexAttrib3fv($.location,he);break;case 4:t.vertexAttrib4fv($.location,he);break;default:t.vertexAttrib1fv($.location,he)}}}}m()}function M(){R();for(const E in i){const L=i[E];for(const I in L){const U=L[I];for(const B in U)h(U[B].object),delete U[B];delete L[I]}delete i[E]}}function b(E){if(i[E.id]===void 0)return;const L=i[E.id];for(const I in L){const U=L[I];for(const B in U)h(U[B].object),delete U[B];delete L[I]}delete i[E.id]}function w(E){for(const L in i){const I=i[L];if(I[E.id]===void 0)continue;const U=I[E.id];for(const B in U)h(U[B].object),delete U[B];delete I[E.id]}}function R(){S(),s=!0,o!==r&&(o=r,c(o.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:R,resetDefaultState:S,dispose:M,releaseStatesOfGeometry:b,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:v,disableUnusedAttributes:m}}function Y_(t,e,n){let i;function r(c){i=c}function o(c,h){t.drawArrays(i,c,h),n.update(h,i,1)}function s(c,h,f){f!==0&&(t.drawArraysInstanced(i,c,h,f),n.update(h,i,f))}function a(c,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let g=0;g<f;g++)p+=h[g];n.update(p,i,1)}function l(c,h,f,d){if(f===0)return;const p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)s(c[g],h[g],d[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,f);let g=0;for(let x=0;x<f;x++)g+=h[x]*d[x];n.update(g,i,1)}}this.setMode=r,this.render=o,this.renderInstances=s,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function $_(t,e,n,i){let r;function o(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const w=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function s(w){return!(w!==xi&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){const R=w===oa&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Oi&&i.convert(w)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==Ui&&!R)}function l(w){if(w==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const f=n.logarithmicDepthBuffer===!0,d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),u=t.getParameter(t.MAX_VERTEX_ATTRIBS),m=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),_=t.getParameter(t.MAX_VARYING_VECTORS),y=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=g>0,b=t.getParameter(t.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:o,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:v,maxAttributes:u,maxVertexUniforms:m,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:M,maxSamples:b}}function j_(t){const e=this;let n=null,i=0,r=!1,o=!1;const s=new vr,a=new Qe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){const p=f.length!==0||d||i!==0||r;return r=d,i=f.length,p},this.beginShadows=function(){o=!0,h(null)},this.endShadows=function(){o=!1},this.setGlobalState=function(f,d){n=h(f,d,0)},this.setState=function(f,d,p){const g=f.clippingPlanes,x=f.clipIntersection,v=f.clipShadows,u=t.get(f);if(!r||g===null||g.length===0||o&&!v)o?h(null):c();else{const m=o?0:i,_=m*4;let y=u.clippingState||null;l.value=y,y=h(g,d,_,p);for(let M=0;M!==_;++M)y[M]=n[M];u.clippingState=y,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=m}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(f,d,p,g){const x=f!==null?f.length:0;let v=null;if(x!==0){if(v=l.value,g!==!0||v===null){const u=p+x*4,m=d.matrixWorldInverse;a.getNormalMatrix(m),(v===null||v.length<u)&&(v=new Float32Array(u));for(let _=0,y=p;_!==x;++_,y+=4)s.copy(f[_]).applyMatrix4(m,a),s.normal.toArray(v,y),v[y+3]=s.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,v}}function Z_(t){let e=new WeakMap;function n(s,a){return a===du?s.mapping=Zo:a===pu&&(s.mapping=Ko),s}function i(s){if(s&&s.isTexture){const a=s.mapping;if(a===du||a===pu)if(e.has(s)){const l=e.get(s).texture;return n(l,s.mapping)}else{const l=s.image;if(l&&l.height>0){const c=new jv(l.height);return c.fromEquirectangularTexture(t,s),e.set(s,c),s.addEventListener("dispose",r),n(c.texture,s.mapping)}else return null}}return s}function r(s){const a=s.target;a.removeEventListener("dispose",r);const l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function o(){e=new WeakMap}return{get:i,dispose:o}}const Go=4,xd=[.125,.215,.35,.446,.526,.582],Qr=20,Uc=new im,_d=new it;let zc=null,kc=0,Nc=0,Fc=!1;const jr=(1+Math.sqrt(5))/2,Do=1/jr,Md=[new G(-jr,Do,0),new G(jr,Do,0),new G(-Do,0,jr),new G(Do,0,jr),new G(0,jr,-Do),new G(0,jr,Do),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],K_=new G;class yd{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,n=0,i=.1,r=100,o={}){const{size:s=256,position:a=K_}=o;zc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),n>0&&this._blur(l,0,0,n),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ed(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(zc,kc,Nc),this._renderer.xr.enabled=Fc,e.scissorTest=!1,Fa(e,0,0,e.width,e.height)}_fromTexture(e,n){e.mapping===Zo||e.mapping===Ko?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),zc=this._renderer.getRenderTarget(),kc=this._renderer.getActiveCubeFace(),Nc=this._renderer.getActiveMipmapLevel(),Fc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=n||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,i={magFilter:vi,minFilter:vi,generateMipmaps:!1,type:oa,format:xi,colorSpace:Jo,depthBuffer:!1},r=bd(e,n,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bd(e,n,i);const{_lodMax:o}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=J_(o)),this._blurMaterial=Q_(o,e,n)}return r}_compileMaterial(e){const n=new an(this._lodPlanes[0],e);this._renderer.compile(n,Uc)}_sceneToCubeUV(e,n,i,r,o){const l=new Qn(90,1,n,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(_d),f.toneMapping=wr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));const x=new Rn({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),v=new an(new Gi,x);let u=!1;const m=e.background;m?m.isColor&&(x.color.copy(m),e.background=null,u=!0):(x.color.copy(_d),u=!0);for(let _=0;_<6;_++){const y=_%3;y===0?(l.up.set(0,c[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x+h[_],o.y,o.z)):y===1?(l.up.set(0,0,c[_]),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y+h[_],o.z)):(l.up.set(0,c[_],0),l.position.set(o.x,o.y,o.z),l.lookAt(o.x,o.y,o.z+h[_]));const M=this._cubeSize;Fa(r,y*M,_>2?M:0,M,M),f.setRenderTarget(r),u&&f.render(v,l),f.render(e,l)}v.geometry.dispose(),v.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=m}_textureToCubeUV(e,n){const i=this._renderer,r=e.mapping===Zo||e.mapping===Ko;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ed()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sd());const o=r?this._cubemapMaterial:this._equirectMaterial,s=new an(this._lodPlanes[0],o),a=o.uniforms;a.envMap.value=e;const l=this._cubeSize;Fa(n,0,0,3*l,2*l),i.setRenderTarget(n),i.render(s,Uc)}_applyPMREM(e){const n=this._renderer,i=n.autoClear;n.autoClear=!1;const r=this._lodPlanes.length;for(let o=1;o<r;o++){const s=Math.sqrt(this._sigmas[o]*this._sigmas[o]-this._sigmas[o-1]*this._sigmas[o-1]),a=Md[(r-o-1)%Md.length];this._blur(e,o-1,o,s,a)}n.autoClear=i}_blur(e,n,i,r,o){const s=this._pingPongRenderTarget;this._halfBlur(e,s,n,i,r,"latitudinal",o),this._halfBlur(s,e,i,i,r,"longitudinal",o)}_halfBlur(e,n,i,r,o,s,a){const l=this._renderer,c=this._blurMaterial;s!=="latitudinal"&&s!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,f=new an(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(o)?Math.PI/(2*p):2*Math.PI/(2*Qr-1),x=o/g,v=isFinite(o)?1+Math.floor(h*x):Qr;v>Qr&&console.warn(`sigmaRadians, ${o}, is too large and will clip, as it requested ${v} samples when the maximum is set to ${Qr}`);const u=[];let m=0;for(let w=0;w<Qr;++w){const R=w/x,S=Math.exp(-R*R/2);u.push(S),w===0?m+=S:w<v&&(m+=2*S)}for(let w=0;w<u.length;w++)u[w]=u[w]/m;d.envMap.value=e.texture,d.samples.value=v,d.weights.value=u,d.latitudinal.value=s==="latitudinal",a&&(d.poleAxis.value=a);const{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-i;const y=this._sizeLods[r],M=3*y*(r>_-Go?r-_+Go:0),b=4*(this._cubeSize-y);Fa(n,M,b,3*y,2*y),l.setRenderTarget(n),l.render(f,Uc)}}function J_(t){const e=[],n=[],i=[];let r=t;const o=t-Go+1+xd.length;for(let s=0;s<o;s++){const a=Math.pow(2,r);n.push(a);let l=1/a;s>t-Go?l=xd[s-t+Go-1]:s===0&&(l=0),i.push(l);const c=1/(a-2),h=-c,f=1+c,d=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,g=6,x=3,v=2,u=1,m=new Float32Array(x*g*p),_=new Float32Array(v*g*p),y=new Float32Array(u*g*p);for(let b=0;b<p;b++){const w=b%3*2/3-1,R=b>2?0:-1,S=[w,R,0,w+2/3,R,0,w+2/3,R+1,0,w,R,0,w+2/3,R+1,0,w,R+1,0];m.set(S,x*g*b),_.set(d,v*g*b);const E=[b,b,b,b,b,b];y.set(E,u*g*b)}const M=new En;M.setAttribute("position",new ti(m,x)),M.setAttribute("uv",new ti(_,v)),M.setAttribute("faceIndex",new ti(y,u)),e.push(M),r>Go&&r--}return{lodPlanes:e,sizeLods:n,sigmas:i}}function bd(t,e,n){const i=new Pr(t,e,n);return i.texture.mapping=Ol,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fa(t,e,n,i,r){t.viewport.set(e,n,i,r),t.scissor.set(e,n,i,r)}function Q_(t,e,n){const i=new Float32Array(Qr),r=new G(0,1,0);return new rr({name:"SphericalGaussianBlur",defines:{n:Qr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${t}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Hf(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Sd(){return new rr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hf(),fragmentShader:`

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
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Ed(){return new rr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Er,depthTest:!1,depthWrite:!1})}function Hf(){return`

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
	`}function eM(t){let e=new WeakMap,n=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===du||l===pu,h=l===Zo||l===Ko;if(c||h){let f=e.get(a);const d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return n===null&&(n=new yd(t)),f=c?n.fromEquirectangular(a,f):n.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{const p=a.image;return c&&p&&p.height>0||h&&p&&r(p)?(n===null&&(n=new yd(t)),f=c?n.fromEquirectangular(a):n.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",o),f.texture):null}}}return a}function r(a){let l=0;const c=6;for(let h=0;h<c;h++)a[h]!==void 0&&l++;return l===c}function o(a){const l=a.target;l.removeEventListener("dispose",o);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function s(){e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:i,dispose:s}}function tM(t){const e={};function n(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=t.getExtension("WEBGL_depth_texture")||t.getExtension("MOZ_WEBGL_depth_texture")||t.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=t.getExtension("EXT_texture_filter_anisotropic")||t.getExtension("MOZ_EXT_texture_filter_anisotropic")||t.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=t.getExtension("WEBGL_compressed_texture_s3tc")||t.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=t.getExtension("WEBGL_compressed_texture_pvrtc")||t.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=t.getExtension(i)}return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Ys("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function nM(t,e,n,i){const r={},o=new WeakMap;function s(f){const d=f.target;d.index!==null&&e.remove(d.index);for(const g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",s),delete r[d.id];const p=o.get(d);p&&(e.remove(p),o.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,n.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",s),r[d.id]=!0,n.memory.geometries++),d}function l(f){const d=f.attributes;for(const p in d)e.update(d[p],t.ARRAY_BUFFER)}function c(f){const d=[],p=f.index,g=f.attributes.position;let x=0;if(p!==null){const m=p.array;x=p.version;for(let _=0,y=m.length;_<y;_+=3){const M=m[_+0],b=m[_+1],w=m[_+2];d.push(M,b,b,w,w,M)}}else if(g!==void 0){const m=g.array;x=g.version;for(let _=0,y=m.length/3-1;_<y;_+=3){const M=_+0,b=_+1,w=_+2;d.push(M,b,b,w,w,M)}}else return;const v=new(qp(d)?jp:$p)(d,1);v.version=x;const u=o.get(f);u&&e.remove(u),o.set(f,v)}function h(f){const d=o.get(f);if(d){const p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return o.get(f)}return{get:a,update:l,getWireframeAttribute:h}}function iM(t,e,n){let i;function r(d){i=d}let o,s;function a(d){o=d.type,s=d.bytesPerElement}function l(d,p){t.drawElements(i,p,o,d*s),n.update(p,i,1)}function c(d,p,g){g!==0&&(t.drawElementsInstanced(i,p,o,d*s,g),n.update(p,i,g))}function h(d,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,o,d,0,g);let v=0;for(let u=0;u<g;u++)v+=p[u];n.update(v,i,1)}function f(d,p,g,x){if(g===0)return;const v=e.get("WEBGL_multi_draw");if(v===null)for(let u=0;u<d.length;u++)c(d[u]/s,p[u],x[u]);else{v.multiDrawElementsInstancedWEBGL(i,p,0,o,d,0,x,0,g);let u=0;for(let m=0;m<g;m++)u+=p[m]*x[m];n.update(u,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function rM(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(o,s,a){switch(n.calls++,s){case t.TRIANGLES:n.triangles+=a*(o/3);break;case t.LINES:n.lines+=a*(o/2);break;case t.LINE_STRIP:n.lines+=a*(o-1);break;case t.LINE_LOOP:n.lines+=a*o;break;case t.POINTS:n.points+=a*o;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",s);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function oM(t,e,n){const i=new WeakMap,r=new Xt;function o(s,a,l){const c=s.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0;let d=i.get(a);if(d===void 0||d.count!==f){let E=function(){R.dispose(),i.delete(a),a.removeEventListener("dispose",E)};var p=E;d!==void 0&&d.texture.dispose();const g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,u=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],_=a.morphAttributes.color||[];let y=0;g===!0&&(y=1),x===!0&&(y=2),v===!0&&(y=3);let M=a.attributes.position.count*y,b=1;M>e.maxTextureSize&&(b=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const w=new Float32Array(M*b*4*f),R=new Xp(w,M,b,f);R.type=Ui,R.needsUpdate=!0;const S=y*4;for(let L=0;L<f;L++){const I=u[L],U=m[L],B=_[L],q=M*b*4*L;for(let W=0;W<I.count;W++){const Q=W*S;g===!0&&(r.fromBufferAttribute(I,W),w[q+Q+0]=r.x,w[q+Q+1]=r.y,w[q+Q+2]=r.z,w[q+Q+3]=0),x===!0&&(r.fromBufferAttribute(U,W),w[q+Q+4]=r.x,w[q+Q+5]=r.y,w[q+Q+6]=r.z,w[q+Q+7]=0),v===!0&&(r.fromBufferAttribute(B,W),w[q+Q+8]=r.x,w[q+Q+9]=r.y,w[q+Q+10]=r.z,w[q+Q+11]=B.itemSize===4?r.w:1)}}d={count:f,texture:R,size:new at(M,b)},i.set(a,d),a.addEventListener("dispose",E)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",s.morphTexture,n);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const x=a.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",x),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",d.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",d.size)}return{update:o}}function sM(t,e,n,i){let r=new WeakMap;function o(l){const c=i.render.frame,h=l.geometry,f=e.get(l,h);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function s(){r=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),n.remove(c.instanceMatrix),c.instanceColor!==null&&n.remove(c.instanceColor)}return{update:o,dispose:s}}const om=new An,wd=new Ff(1,1),sm=new Xp,am=new Lv,lm=new Jp,Td=[],Ad=[],Cd=new Float32Array(16),Rd=new Float32Array(9),Pd=new Float32Array(4);function ds(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let o=Td[r];if(o===void 0&&(o=new Float32Array(r),Td[r]=o),e!==0){i.toArray(o,0);for(let s=1,a=0;s!==e;++s)a+=n,t[s].toArray(o,a)}return o}function hn(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function dn(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Xl(t,e){let n=Ad[e];n===void 0&&(n=new Int32Array(e),Ad[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function aM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function lM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(hn(n,e))return;t.uniform2fv(this.addr,e),dn(n,e)}}function cM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(hn(n,e))return;t.uniform3fv(this.addr,e),dn(n,e)}}function uM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(hn(n,e))return;t.uniform4fv(this.addr,e),dn(n,e)}}function fM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(hn(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),dn(n,e)}else{if(hn(n,i))return;Pd.set(i),t.uniformMatrix2fv(this.addr,!1,Pd),dn(n,i)}}function hM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(hn(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),dn(n,e)}else{if(hn(n,i))return;Rd.set(i),t.uniformMatrix3fv(this.addr,!1,Rd),dn(n,i)}}function dM(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(hn(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),dn(n,e)}else{if(hn(n,i))return;Cd.set(i),t.uniformMatrix4fv(this.addr,!1,Cd),dn(n,i)}}function pM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function mM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(hn(n,e))return;t.uniform2iv(this.addr,e),dn(n,e)}}function gM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(hn(n,e))return;t.uniform3iv(this.addr,e),dn(n,e)}}function vM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(hn(n,e))return;t.uniform4iv(this.addr,e),dn(n,e)}}function xM(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function _M(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(hn(n,e))return;t.uniform2uiv(this.addr,e),dn(n,e)}}function MM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(hn(n,e))return;t.uniform3uiv(this.addr,e),dn(n,e)}}function yM(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(hn(n,e))return;t.uniform4uiv(this.addr,e),dn(n,e)}}function bM(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let o;this.type===t.SAMPLER_2D_SHADOW?(wd.compareFunction=Wp,o=wd):o=om,n.setTexture2D(e||o,r)}function SM(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||am,r)}function EM(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTextureCube(e||lm,r)}function wM(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||sm,r)}function TM(t){switch(t){case 5126:return aM;case 35664:return lM;case 35665:return cM;case 35666:return uM;case 35674:return fM;case 35675:return hM;case 35676:return dM;case 5124:case 35670:return pM;case 35667:case 35671:return mM;case 35668:case 35672:return gM;case 35669:case 35673:return vM;case 5125:return xM;case 36294:return _M;case 36295:return MM;case 36296:return yM;case 35678:case 36198:case 36298:case 36306:case 35682:return bM;case 35679:case 36299:case 36307:return SM;case 35680:case 36300:case 36308:case 36293:return EM;case 36289:case 36303:case 36311:case 36292:return wM}}function AM(t,e){t.uniform1fv(this.addr,e)}function CM(t,e){const n=ds(e,this.size,2);t.uniform2fv(this.addr,n)}function RM(t,e){const n=ds(e,this.size,3);t.uniform3fv(this.addr,n)}function PM(t,e){const n=ds(e,this.size,4);t.uniform4fv(this.addr,n)}function IM(t,e){const n=ds(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function LM(t,e){const n=ds(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function DM(t,e){const n=ds(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function UM(t,e){t.uniform1iv(this.addr,e)}function zM(t,e){t.uniform2iv(this.addr,e)}function kM(t,e){t.uniform3iv(this.addr,e)}function NM(t,e){t.uniform4iv(this.addr,e)}function FM(t,e){t.uniform1uiv(this.addr,e)}function OM(t,e){t.uniform2uiv(this.addr,e)}function BM(t,e){t.uniform3uiv(this.addr,e)}function GM(t,e){t.uniform4uiv(this.addr,e)}function HM(t,e,n){const i=this.cache,r=e.length,o=Xl(n,r);hn(i,o)||(t.uniform1iv(this.addr,o),dn(i,o));for(let s=0;s!==r;++s)n.setTexture2D(e[s]||om,o[s])}function VM(t,e,n){const i=this.cache,r=e.length,o=Xl(n,r);hn(i,o)||(t.uniform1iv(this.addr,o),dn(i,o));for(let s=0;s!==r;++s)n.setTexture3D(e[s]||am,o[s])}function WM(t,e,n){const i=this.cache,r=e.length,o=Xl(n,r);hn(i,o)||(t.uniform1iv(this.addr,o),dn(i,o));for(let s=0;s!==r;++s)n.setTextureCube(e[s]||lm,o[s])}function qM(t,e,n){const i=this.cache,r=e.length,o=Xl(n,r);hn(i,o)||(t.uniform1iv(this.addr,o),dn(i,o));for(let s=0;s!==r;++s)n.setTexture2DArray(e[s]||sm,o[s])}function XM(t){switch(t){case 5126:return AM;case 35664:return CM;case 35665:return RM;case 35666:return PM;case 35674:return IM;case 35675:return LM;case 35676:return DM;case 5124:case 35670:return UM;case 35667:case 35671:return zM;case 35668:case 35672:return kM;case 35669:case 35673:return NM;case 5125:return FM;case 36294:return OM;case 36295:return BM;case 36296:return GM;case 35678:case 36198:case 36298:case 36306:case 35682:return HM;case 35679:case 36299:case 36307:return VM;case 35680:case 36300:case 36308:case 36293:return WM;case 36289:case 36303:case 36311:case 36292:return qM}}class YM{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=TM(n.type)}}class $M{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=XM(n.type)}}class jM{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let o=0,s=r.length;o!==s;++o){const a=r[o];a.setValue(e,n[a.id],i)}}}const Oc=/(\w+)(\])?(\[|\.)?/g;function Id(t,e){t.seq.push(e),t.map[e.id]=e}function ZM(t,e,n){const i=t.name,r=i.length;for(Oc.lastIndex=0;;){const o=Oc.exec(i),s=Oc.lastIndex;let a=o[1];const l=o[2]==="]",c=o[3];if(l&&(a=a|0),c===void 0||c==="["&&s+2===r){Id(n,c===void 0?new YM(a,t,e):new $M(a,t,e));break}else{let f=n.map[a];f===void 0&&(f=new jM(a),Id(n,f)),n=f}}}class Za{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const o=e.getActiveUniform(n,r),s=e.getUniformLocation(n,o.name);ZM(o,s,this)}}setValue(e,n,i,r){const o=this.map[n];o!==void 0&&o.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let o=0,s=n.length;o!==s;++o){const a=n[o],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,o=e.length;r!==o;++r){const s=e[r];s.id in n&&i.push(s)}return i}}function Ld(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const KM=37297;let JM=0;function QM(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),o=Math.min(e+6,n.length);for(let s=r;s<o;s++){const a=s+1;i.push(`${a===e?">":" "} ${a}: ${n[s]}`)}return i.join(`
`)}const Dd=new Qe;function ey(t){_t._getMatrix(Dd,_t.workingColorSpace,t);const e=`mat3( ${Dd.elements.map(n=>n.toFixed(4))} )`;switch(_t.getTransfer(t)){case fl:return[e,"LinearTransferOETF"];case Rt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function Ud(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),o=(t.getShaderInfoLog(e)||"").trim();if(i&&o==="")return"";const s=/ERROR: 0:(\d+)/.exec(o);if(s){const a=parseInt(s[1]);return n.toUpperCase()+`

`+o+`

`+QM(t.getShaderSource(e),a)}else return o}function ty(t,e){const n=ey(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function ny(t,e){let n;switch(e){case Vg:n="Linear";break;case Wg:n="Reinhard";break;case qg:n="Cineon";break;case Xg:n="ACESFilmic";break;case $g:n="AgX";break;case jg:n="Neutral";break;case Yg:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),n="Linear"}return"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Oa=new G;function iy(){_t.getLuminanceCoefficients(Oa);const t=Oa.x.toFixed(4),e=Oa.y.toFixed(4),n=Oa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ry(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ps).join(`
`)}function oy(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function sy(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const o=t.getActiveAttrib(e,r),s=o.name;let a=1;o.type===t.FLOAT_MAT2&&(a=2),o.type===t.FLOAT_MAT3&&(a=3),o.type===t.FLOAT_MAT4&&(a=4),n[s]={type:o.type,location:t.getAttribLocation(e,s),locationSize:a}}return n}function Ps(t){return t!==""}function zd(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function kd(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const ay=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xu(t){return t.replace(ay,cy)}const ly=new Map;function cy(t,e){let n=nt[e];if(n===void 0){const i=ly.get(e);if(i!==void 0)n=nt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Xu(n)}const uy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(t){return t.replace(uy,fy)}function fy(t,e,n,i){let r="";for(let o=parseInt(e);o<parseInt(n);o++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+o+" ]").replace(/UNROLLED_LOOP_INDEX/g,o);return r}function Fd(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function hy(t){let e="SHADOWMAP_TYPE_BASIC";return t.shadowMapType===Fl?e="SHADOWMAP_TYPE_PCF":t.shadowMapType===bg?e="SHADOWMAP_TYPE_PCF_SOFT":t.shadowMapType===$i&&(e="SHADOWMAP_TYPE_VSM"),e}function dy(t){let e="ENVMAP_TYPE_CUBE";if(t.envMap)switch(t.envMapMode){case Zo:case Ko:e="ENVMAP_TYPE_CUBE";break;case Ol:e="ENVMAP_TYPE_CUBE_UV";break}return e}function py(t){let e="ENVMAP_MODE_REFLECTION";return t.envMap&&t.envMapMode===Ko&&(e="ENVMAP_MODE_REFRACTION"),e}function my(t){let e="ENVMAP_BLENDING_NONE";if(t.envMap)switch(t.combine){case Ef:e="ENVMAP_BLENDING_MULTIPLY";break;case Gg:e="ENVMAP_BLENDING_MIX";break;case Hg:e="ENVMAP_BLENDING_ADD";break}return e}function gy(t){const e=t.envMapCubeUVHeight;if(e===null)return null;const n=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:i,maxMip:n}}function vy(t,e,n,i){const r=t.getContext(),o=n.defines;let s=n.vertexShader,a=n.fragmentShader;const l=hy(n),c=dy(n),h=py(n),f=my(n),d=gy(n),p=ry(n),g=oy(o),x=r.createProgram();let v,u,m=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ps).join(`
`),v.length>0&&(v+=`
`),u=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g].filter(Ps).join(`
`),u.length>0&&(u+=`
`)):(v=[Fd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ps).join(`
`),u=[Fd(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,g,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==wr?"#define TONE_MAPPING":"",n.toneMapping!==wr?nt.tonemapping_pars_fragment:"",n.toneMapping!==wr?ny("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,ty("linearToOutputTexel",n.outputColorSpace),iy(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(Ps).join(`
`)),s=Xu(s),s=zd(s,n),s=kd(s,n),a=Xu(a),a=zd(a,n),a=kd(a,n),s=Nd(s),a=Nd(a),n.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,u=["#define varying in",n.glslVersion===qh?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===qh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const _=m+v+s,y=m+u+a,M=Ld(r,r.VERTEX_SHADER,_),b=Ld(r,r.FRAGMENT_SHADER,y);r.attachShader(x,M),r.attachShader(x,b),n.index0AttributeName!==void 0?r.bindAttribLocation(x,0,n.index0AttributeName):n.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(L){if(t.debug.checkShaderErrors){const I=r.getProgramInfoLog(x)||"",U=r.getShaderInfoLog(M)||"",B=r.getShaderInfoLog(b)||"",q=I.trim(),W=U.trim(),Q=B.trim();let $=!0,se=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if($=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,x,M,b);else{const he=Ud(r,M,"vertex"),xe=Ud(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+he+`
`+xe)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(W===""||Q==="")&&(se=!1);se&&(L.diagnostics={runnable:$,programLog:q,vertexShader:{log:W,prefix:v},fragmentShader:{log:Q,prefix:u}})}r.deleteShader(M),r.deleteShader(b),R=new Za(r,x),S=sy(r,x)}let R;this.getUniforms=function(){return R===void 0&&w(this),R};let S;this.getAttributes=function(){return S===void 0&&w(this),S};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(x,KM)),E},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=JM++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=b,this}let xy=0;class _y{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const n=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(n),o=this._getShaderStage(i),s=this._getShaderCacheForMaterial(e);return s.has(r)===!1&&(s.add(r),r.usedTimes++),s.has(o)===!1&&(s.add(o),o.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new My(e),n.set(e,i)),i}}class My{constructor(e){this.id=xy++,this.code=e,this.usedTimes=0}}function yy(t,e,n,i,r,o,s){const a=new zf,l=new _y,c=new Set,h=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures;let p=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return c.add(S),S===0?"uv":`uv${S}`}function v(S,E,L,I,U){const B=I.fog,q=U.geometry,W=S.isMeshStandardMaterial?I.environment:null,Q=(S.isMeshStandardMaterial?n:e).get(S.envMap||W),$=Q&&Q.mapping===Ol?Q.image.height:null,se=g[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));const he=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,xe=he!==void 0?he.length:0;let ke=0;q.morphAttributes.position!==void 0&&(ke=1),q.morphAttributes.normal!==void 0&&(ke=2),q.morphAttributes.color!==void 0&&(ke=3);let pt,Mt,ut,te;if(se){const bt=Pi[se];pt=bt.vertexShader,Mt=bt.fragmentShader}else pt=S.vertexShader,Mt=S.fragmentShader,l.update(S),ut=l.getVertexShaderID(S),te=l.getFragmentShaderID(S);const ie=t.getRenderTarget(),ye=t.state.buffers.depth.getReversed(),Be=U.isInstancedMesh===!0,Re=U.isBatchedMesh===!0,lt=!!S.map,ln=!!S.matcap,N=!!Q,It=!!S.aoMap,je=!!S.lightMap,He=!!S.bumpMap,Ae=!!S.normalMap,Gt=!!S.displacementMap,Ce=!!S.emissiveMap,tt=!!S.metalnessMap,pn=!!S.roughnessMap,Jt=S.anisotropy>0,D=S.clearcoat>0,C=S.dispersion>0,X=S.iridescence>0,ee=S.sheen>0,re=S.transmission>0,J=Jt&&!!S.anisotropyMap,Ue=D&&!!S.clearcoatMap,fe=D&&!!S.clearcoatNormalMap,Pe=D&&!!S.clearcoatRoughnessMap,Le=X&&!!S.iridescenceMap,ce=X&&!!S.iridescenceThicknessMap,ve=ee&&!!S.sheenColorMap,Ge=ee&&!!S.sheenRoughnessMap,De=!!S.specularMap,me=!!S.specularColorMap,Je=!!S.specularIntensityMap,O=re&&!!S.transmissionMap,ue=re&&!!S.thicknessMap,de=!!S.gradientMap,Se=!!S.alphaMap,ae=S.alphaTest>0,ne=!!S.alphaHash,Te=!!S.extensions;let $e=wr;S.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&($e=t.toneMapping);const Ut={shaderID:se,shaderType:S.type,shaderName:S.name,vertexShader:pt,fragmentShader:Mt,defines:S.defines,customVertexShaderID:ut,customFragmentShaderID:te,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Re,batchingColor:Re&&U._colorsTexture!==null,instancing:Be,instancingColor:Be&&U.instanceColor!==null,instancingMorph:Be&&U.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ie===null?t.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:Jo,alphaToCoverage:!!S.alphaToCoverage,map:lt,matcap:ln,envMap:N,envMapMode:N&&Q.mapping,envMapCubeUVHeight:$,aoMap:It,lightMap:je,bumpMap:He,normalMap:Ae,displacementMap:d&&Gt,emissiveMap:Ce,normalMapObjectSpace:Ae&&S.normalMapType===Qg,normalMapTangentSpace:Ae&&S.normalMapType===If,metalnessMap:tt,roughnessMap:pn,anisotropy:Jt,anisotropyMap:J,clearcoat:D,clearcoatMap:Ue,clearcoatNormalMap:fe,clearcoatRoughnessMap:Pe,dispersion:C,iridescence:X,iridescenceMap:Le,iridescenceThicknessMap:ce,sheen:ee,sheenColorMap:ve,sheenRoughnessMap:Ge,specularMap:De,specularColorMap:me,specularIntensityMap:Je,transmission:re,transmissionMap:O,thicknessMap:ue,gradientMap:de,opaque:S.transparent===!1&&S.blending===Wo&&S.alphaToCoverage===!1,alphaMap:Se,alphaTest:ae,alphaHash:ne,combine:S.combine,mapUv:lt&&x(S.map.channel),aoMapUv:It&&x(S.aoMap.channel),lightMapUv:je&&x(S.lightMap.channel),bumpMapUv:He&&x(S.bumpMap.channel),normalMapUv:Ae&&x(S.normalMap.channel),displacementMapUv:Gt&&x(S.displacementMap.channel),emissiveMapUv:Ce&&x(S.emissiveMap.channel),metalnessMapUv:tt&&x(S.metalnessMap.channel),roughnessMapUv:pn&&x(S.roughnessMap.channel),anisotropyMapUv:J&&x(S.anisotropyMap.channel),clearcoatMapUv:Ue&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:fe&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Pe&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:Le&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:ve&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&x(S.sheenRoughnessMap.channel),specularMapUv:De&&x(S.specularMap.channel),specularColorMapUv:me&&x(S.specularColorMap.channel),specularIntensityMapUv:Je&&x(S.specularIntensityMap.channel),transmissionMapUv:O&&x(S.transmissionMap.channel),thicknessMapUv:ue&&x(S.thicknessMap.channel),alphaMapUv:Se&&x(S.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Ae||Jt),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!q.attributes.uv&&(lt||Se),fog:!!B,useFog:S.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ye,skinning:U.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:ke,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:S.dithering,shadowMapEnabled:t.shadowMap.enabled&&L.length>0,shadowMapType:t.shadowMap.type,toneMapping:$e,decodeVideoTexture:lt&&S.map.isVideoTexture===!0&&_t.getTransfer(S.map.colorSpace)===Rt,decodeVideoTextureEmissive:Ce&&S.emissiveMap.isVideoTexture===!0&&_t.getTransfer(S.emissiveMap.colorSpace)===Rt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ii,flipSided:S.side===Fn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Te&&S.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Te&&S.extensions.multiDraw===!0||Re)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ut.vertexUv1s=c.has(1),Ut.vertexUv2s=c.has(2),Ut.vertexUv3s=c.has(3),c.clear(),Ut}function u(S){const E=[];if(S.shaderID?E.push(S.shaderID):(E.push(S.customVertexShaderID),E.push(S.customFragmentShaderID)),S.defines!==void 0)for(const L in S.defines)E.push(L),E.push(S.defines[L]);return S.isRawShaderMaterial===!1&&(m(E,S),_(E,S),E.push(t.outputColorSpace)),E.push(S.customProgramCacheKey),E.join()}function m(S,E){S.push(E.precision),S.push(E.outputColorSpace),S.push(E.envMapMode),S.push(E.envMapCubeUVHeight),S.push(E.mapUv),S.push(E.alphaMapUv),S.push(E.lightMapUv),S.push(E.aoMapUv),S.push(E.bumpMapUv),S.push(E.normalMapUv),S.push(E.displacementMapUv),S.push(E.emissiveMapUv),S.push(E.metalnessMapUv),S.push(E.roughnessMapUv),S.push(E.anisotropyMapUv),S.push(E.clearcoatMapUv),S.push(E.clearcoatNormalMapUv),S.push(E.clearcoatRoughnessMapUv),S.push(E.iridescenceMapUv),S.push(E.iridescenceThicknessMapUv),S.push(E.sheenColorMapUv),S.push(E.sheenRoughnessMapUv),S.push(E.specularMapUv),S.push(E.specularColorMapUv),S.push(E.specularIntensityMapUv),S.push(E.transmissionMapUv),S.push(E.thicknessMapUv),S.push(E.combine),S.push(E.fogExp2),S.push(E.sizeAttenuation),S.push(E.morphTargetsCount),S.push(E.morphAttributeCount),S.push(E.numDirLights),S.push(E.numPointLights),S.push(E.numSpotLights),S.push(E.numSpotLightMaps),S.push(E.numHemiLights),S.push(E.numRectAreaLights),S.push(E.numDirLightShadows),S.push(E.numPointLightShadows),S.push(E.numSpotLightShadows),S.push(E.numSpotLightShadowsWithMaps),S.push(E.numLightProbes),S.push(E.shadowMapType),S.push(E.toneMapping),S.push(E.numClippingPlanes),S.push(E.numClipIntersection),S.push(E.depthPacking)}function _(S,E){a.disableAll(),E.supportsVertexTextures&&a.enable(0),E.instancing&&a.enable(1),E.instancingColor&&a.enable(2),E.instancingMorph&&a.enable(3),E.matcap&&a.enable(4),E.envMap&&a.enable(5),E.normalMapObjectSpace&&a.enable(6),E.normalMapTangentSpace&&a.enable(7),E.clearcoat&&a.enable(8),E.iridescence&&a.enable(9),E.alphaTest&&a.enable(10),E.vertexColors&&a.enable(11),E.vertexAlphas&&a.enable(12),E.vertexUv1s&&a.enable(13),E.vertexUv2s&&a.enable(14),E.vertexUv3s&&a.enable(15),E.vertexTangents&&a.enable(16),E.anisotropy&&a.enable(17),E.alphaHash&&a.enable(18),E.batching&&a.enable(19),E.dispersion&&a.enable(20),E.batchingColor&&a.enable(21),E.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),S.push(a.mask)}function y(S){const E=g[S.type];let L;if(E){const I=Pi[E];L=qv.clone(I.uniforms)}else L=S.uniforms;return L}function M(S,E){let L;for(let I=0,U=h.length;I<U;I++){const B=h[I];if(B.cacheKey===E){L=B,++L.usedTimes;break}}return L===void 0&&(L=new vy(t,E,S,o),h.push(L)),L}function b(S){if(--S.usedTimes===0){const E=h.indexOf(S);h[E]=h[h.length-1],h.pop(),S.destroy()}}function w(S){l.remove(S)}function R(){l.dispose()}return{getParameters:v,getProgramCacheKey:u,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:w,programs:h,dispose:R}}function by(){let t=new WeakMap;function e(s){return t.has(s)}function n(s){let a=t.get(s);return a===void 0&&(a={},t.set(s,a)),a}function i(s){t.delete(s)}function r(s,a,l){t.get(s)[a]=l}function o(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:o}}function Sy(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.z!==e.z?t.z-e.z:t.id-e.id}function Od(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function Bd(){const t=[];let e=0;const n=[],i=[],r=[];function o(){e=0,n.length=0,i.length=0,r.length=0}function s(f,d,p,g,x,v){let u=t[e];return u===void 0?(u={id:f.id,object:f,geometry:d,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:v},t[e]=u):(u.id=f.id,u.object=f,u.geometry=d,u.material=p,u.groupOrder=g,u.renderOrder=f.renderOrder,u.z=x,u.group=v),e++,u}function a(f,d,p,g,x,v){const u=s(f,d,p,g,x,v);p.transmission>0?i.push(u):p.transparent===!0?r.push(u):n.push(u)}function l(f,d,p,g,x,v){const u=s(f,d,p,g,x,v);p.transmission>0?i.unshift(u):p.transparent===!0?r.unshift(u):n.unshift(u)}function c(f,d){n.length>1&&n.sort(f||Sy),i.length>1&&i.sort(d||Od),r.length>1&&r.sort(d||Od)}function h(){for(let f=e,d=t.length;f<d;f++){const p=t[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:n,transmissive:i,transparent:r,init:o,push:a,unshift:l,finish:h,sort:c}}function Ey(){let t=new WeakMap;function e(i,r){const o=t.get(i);let s;return o===void 0?(s=new Bd,t.set(i,[s])):r>=o.length?(s=new Bd,o.push(s)):s=o[r],s}function n(){t=new WeakMap}return{get:e,dispose:n}}function wy(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={direction:new G,color:new it};break;case"SpotLight":n={position:new G,direction:new G,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new G,color:new it,distance:0,decay:0};break;case"HemisphereLight":n={direction:new G,skyColor:new it,groundColor:new it};break;case"RectAreaLight":n={color:new it,position:new G,halfWidth:new G,halfHeight:new G};break}return t[e.id]=n,n}}}function Ty(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new at,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let Ay=0;function Cy(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function Ry(t){const e=new wy,n=Ty(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new G);const r=new G,o=new At,s=new At;function a(c){let h=0,f=0,d=0;for(let S=0;S<9;S++)i.probe[S].set(0,0,0);let p=0,g=0,x=0,v=0,u=0,m=0,_=0,y=0,M=0,b=0,w=0;c.sort(Cy);for(let S=0,E=c.length;S<E;S++){const L=c[S],I=L.color,U=L.intensity,B=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=I.r*U,f+=I.g*U,d+=I.b*U;else if(L.isLightProbe){for(let W=0;W<9;W++)i.probe[W].addScaledVector(L.sh.coefficients[W],U);w++}else if(L.isDirectionalLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,$=n.get(L);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=L.shadow.matrix,m++}i.directional[p]=W,p++}else if(L.isSpotLight){const W=e.get(L);W.position.setFromMatrixPosition(L.matrixWorld),W.color.copy(I).multiplyScalar(U),W.distance=B,W.coneCos=Math.cos(L.angle),W.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),W.decay=L.decay,i.spot[x]=W;const Q=L.shadow;if(L.map&&(i.spotLightMap[M]=L.map,M++,Q.updateMatrices(L),L.castShadow&&b++),i.spotLightMatrix[x]=Q.matrix,L.castShadow){const $=n.get(L);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,i.spotShadow[x]=$,i.spotShadowMap[x]=q,y++}x++}else if(L.isRectAreaLight){const W=e.get(L);W.color.copy(I).multiplyScalar(U),W.halfWidth.set(L.width*.5,0,0),W.halfHeight.set(0,L.height*.5,0),i.rectArea[v]=W,v++}else if(L.isPointLight){const W=e.get(L);if(W.color.copy(L.color).multiplyScalar(L.intensity),W.distance=L.distance,W.decay=L.decay,L.castShadow){const Q=L.shadow,$=n.get(L);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,$.shadowCameraNear=Q.camera.near,$.shadowCameraFar=Q.camera.far,i.pointShadow[g]=$,i.pointShadowMap[g]=q,i.pointShadowMatrix[g]=L.shadow.matrix,_++}i.point[g]=W,g++}else if(L.isHemisphereLight){const W=e.get(L);W.skyColor.copy(L.color).multiplyScalar(U),W.groundColor.copy(L.groundColor).multiplyScalar(U),i.hemi[u]=W,u++}}v>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=pe.LTC_FLOAT_1,i.rectAreaLTC2=pe.LTC_FLOAT_2):(i.rectAreaLTC1=pe.LTC_HALF_1,i.rectAreaLTC2=pe.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=d;const R=i.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==v||R.hemiLength!==u||R.numDirectionalShadows!==m||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==M||R.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=v,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=m,i.directionalShadowMap.length=m,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=m,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=y+M-b,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=w,R.directionalLength=p,R.pointLength=g,R.spotLength=x,R.rectAreaLength=v,R.hemiLength=u,R.numDirectionalShadows=m,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=M,R.numLightProbes=w,i.version=Ay++)}function l(c,h){let f=0,d=0,p=0,g=0,x=0;const v=h.matrixWorldInverse;for(let u=0,m=c.length;u<m;u++){const _=c[u];if(_.isDirectionalLight){const y=i.directional[f];y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),f++}else if(_.isSpotLight){const y=i.spot[p];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),y.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(v),p++}else if(_.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),s.identity(),o.copy(_.matrixWorld),o.premultiply(v),s.extractRotation(o),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(s),y.halfHeight.applyMatrix4(s),g++}else if(_.isPointLight){const y=i.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(v),d++}else if(_.isHemisphereLight){const y=i.hemi[x];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(v),x++}}}return{setup:a,setupView:l,state:i}}function Gd(t){const e=new Ry(t),n=[],i=[];function r(h){c.camera=h,n.length=0,i.length=0}function o(h){n.push(h)}function s(h){i.push(h)}function a(){e.setup(n)}function l(h){e.setupView(n,h)}const c={lightsArray:n,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:o,pushShadow:s}}function Py(t){let e=new WeakMap;function n(r,o=0){const s=e.get(r);let a;return s===void 0?(a=new Gd(t),e.set(r,[a])):o>=s.length?(a=new Gd(t),s.push(a)):a=s[o],a}function i(){e=new WeakMap}return{get:n,dispose:i}}const Iy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ly=`uniform sampler2D shadow_pass;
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
}`;function Dy(t,e,n){let i=new Gl;const r=new at,o=new at,s=new Xt,a=new t1({depthPacking:Jg}),l=new n1,c={},h=n.maxTextureSize,f={[Rr]:Fn,[Fn]:Rr,[Ii]:Ii},d=new rr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new at},radius:{value:4}},vertexShader:Iy,fragmentShader:Ly}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const g=new En;g.setAttribute("position",new ti(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const x=new an(g,d),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fl;let u=this.type;this.render=function(b,w,R){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||b.length===0)return;const S=t.getRenderTarget(),E=t.getActiveCubeFace(),L=t.getActiveMipmapLevel(),I=t.state;I.setBlending(Er),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const U=u!==$i&&this.type===$i,B=u===$i&&this.type!==$i;for(let q=0,W=b.length;q<W;q++){const Q=b[q],$=Q.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);const se=$.getFrameExtents();if(r.multiply(se),o.copy($.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(o.x=Math.floor(h/se.x),r.x=o.x*se.x,$.mapSize.x=o.x),r.y>h&&(o.y=Math.floor(h/se.y),r.y=o.y*se.y,$.mapSize.y=o.y)),$.map===null||U===!0||B===!0){const xe=this.type!==$i?{minFilter:Yn,magFilter:Yn}:{};$.map!==null&&$.map.dispose(),$.map=new Pr(r.x,r.y,xe),$.map.texture.name=Q.name+".shadowMap",$.camera.updateProjectionMatrix()}t.setRenderTarget($.map),t.clear();const he=$.getViewportCount();for(let xe=0;xe<he;xe++){const ke=$.getViewport(xe);s.set(o.x*ke.x,o.y*ke.y,o.x*ke.z,o.y*ke.w),I.viewport(s),$.updateMatrices(Q,xe),i=$.getFrustum(),y(w,R,$.camera,Q,this.type)}$.isPointLightShadow!==!0&&this.type===$i&&m($,R),$.needsUpdate=!1}u=this.type,v.needsUpdate=!1,t.setRenderTarget(S,E,L)};function m(b,w){const R=e.update(x);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new Pr(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,t.setRenderTarget(b.mapPass),t.clear(),t.renderBufferDirect(w,null,R,d,x,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,t.setRenderTarget(b.map),t.clear(),t.renderBufferDirect(w,null,R,p,x,null)}function _(b,w,R,S){let E=null;const L=R.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)E=L;else if(E=R.isPointLight===!0?l:a,t.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){const I=E.uuid,U=w.uuid;let B=c[I];B===void 0&&(B={},c[I]=B);let q=B[U];q===void 0&&(q=E.clone(),B[U]=q,w.addEventListener("dispose",M)),E=q}if(E.visible=w.visible,E.wireframe=w.wireframe,S===$i?E.side=w.shadowSide!==null?w.shadowSide:w.side:E.side=w.shadowSide!==null?w.shadowSide:f[w.side],E.alphaMap=w.alphaMap,E.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,E.map=w.map,E.clipShadows=w.clipShadows,E.clippingPlanes=w.clippingPlanes,E.clipIntersection=w.clipIntersection,E.displacementMap=w.displacementMap,E.displacementScale=w.displacementScale,E.displacementBias=w.displacementBias,E.wireframeLinewidth=w.wireframeLinewidth,E.linewidth=w.linewidth,R.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const I=t.properties.get(E);I.light=R}return E}function y(b,w,R,S,E){if(b.visible===!1)return;if(b.layers.test(w.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&E===$i)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,b.matrixWorld);const U=e.update(b),B=b.material;if(Array.isArray(B)){const q=U.groups;for(let W=0,Q=q.length;W<Q;W++){const $=q[W],se=B[$.materialIndex];if(se&&se.visible){const he=_(b,se,S,E);b.onBeforeShadow(t,b,w,R,U,he,$),t.renderBufferDirect(R,null,U,he,b,$),b.onAfterShadow(t,b,w,R,U,he,$)}}}else if(B.visible){const q=_(b,B,S,E);b.onBeforeShadow(t,b,w,R,U,q,null),t.renderBufferDirect(R,null,U,q,b,null),b.onAfterShadow(t,b,w,R,U,q,null)}}const I=b.children;for(let U=0,B=I.length;U<B;U++)y(I[U],w,R,S,E)}function M(b){b.target.removeEventListener("dispose",M);for(const R in c){const S=c[R],E=b.target.uuid;E in S&&(S[E].dispose(),delete S[E])}}}const Uy={[su]:au,[lu]:fu,[cu]:hu,[jo]:uu,[au]:su,[fu]:lu,[hu]:cu,[uu]:jo};function zy(t,e){function n(){let O=!1;const ue=new Xt;let de=null;const Se=new Xt(0,0,0,0);return{setMask:function(ae){de!==ae&&!O&&(t.colorMask(ae,ae,ae,ae),de=ae)},setLocked:function(ae){O=ae},setClear:function(ae,ne,Te,$e,Ut){Ut===!0&&(ae*=$e,ne*=$e,Te*=$e),ue.set(ae,ne,Te,$e),Se.equals(ue)===!1&&(t.clearColor(ae,ne,Te,$e),Se.copy(ue))},reset:function(){O=!1,de=null,Se.set(-1,0,0,0)}}}function i(){let O=!1,ue=!1,de=null,Se=null,ae=null;return{setReversed:function(ne){if(ue!==ne){const Te=e.get("EXT_clip_control");ne?Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.ZERO_TO_ONE_EXT):Te.clipControlEXT(Te.LOWER_LEFT_EXT,Te.NEGATIVE_ONE_TO_ONE_EXT),ue=ne;const $e=ae;ae=null,this.setClear($e)}},getReversed:function(){return ue},setTest:function(ne){ne?ie(t.DEPTH_TEST):ye(t.DEPTH_TEST)},setMask:function(ne){de!==ne&&!O&&(t.depthMask(ne),de=ne)},setFunc:function(ne){if(ue&&(ne=Uy[ne]),Se!==ne){switch(ne){case su:t.depthFunc(t.NEVER);break;case au:t.depthFunc(t.ALWAYS);break;case lu:t.depthFunc(t.LESS);break;case jo:t.depthFunc(t.LEQUAL);break;case cu:t.depthFunc(t.EQUAL);break;case uu:t.depthFunc(t.GEQUAL);break;case fu:t.depthFunc(t.GREATER);break;case hu:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}Se=ne}},setLocked:function(ne){O=ne},setClear:function(ne){ae!==ne&&(ue&&(ne=1-ne),t.clearDepth(ne),ae=ne)},reset:function(){O=!1,de=null,Se=null,ae=null,ue=!1}}}function r(){let O=!1,ue=null,de=null,Se=null,ae=null,ne=null,Te=null,$e=null,Ut=null;return{setTest:function(bt){O||(bt?ie(t.STENCIL_TEST):ye(t.STENCIL_TEST))},setMask:function(bt){ue!==bt&&!O&&(t.stencilMask(bt),ue=bt)},setFunc:function(bt,Hi,Ei){(de!==bt||Se!==Hi||ae!==Ei)&&(t.stencilFunc(bt,Hi,Ei),de=bt,Se=Hi,ae=Ei)},setOp:function(bt,Hi,Ei){(ne!==bt||Te!==Hi||$e!==Ei)&&(t.stencilOp(bt,Hi,Ei),ne=bt,Te=Hi,$e=Ei)},setLocked:function(bt){O=bt},setClear:function(bt){Ut!==bt&&(t.clearStencil(bt),Ut=bt)},reset:function(){O=!1,ue=null,de=null,Se=null,ae=null,ne=null,Te=null,$e=null,Ut=null}}}const o=new n,s=new i,a=new r,l=new WeakMap,c=new WeakMap;let h={},f={},d=new WeakMap,p=[],g=null,x=!1,v=null,u=null,m=null,_=null,y=null,M=null,b=null,w=new it(0,0,0),R=0,S=!1,E=null,L=null,I=null,U=null,B=null;const q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,Q=0;const $=t.getParameter(t.VERSION);$.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec($)[1]),W=Q>=1):$.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),W=Q>=2);let se=null,he={};const xe=t.getParameter(t.SCISSOR_BOX),ke=t.getParameter(t.VIEWPORT),pt=new Xt().fromArray(xe),Mt=new Xt().fromArray(ke);function ut(O,ue,de,Se){const ae=new Uint8Array(4),ne=t.createTexture();t.bindTexture(O,ne),t.texParameteri(O,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(O,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Te=0;Te<de;Te++)O===t.TEXTURE_3D||O===t.TEXTURE_2D_ARRAY?t.texImage3D(ue,0,t.RGBA,1,1,Se,0,t.RGBA,t.UNSIGNED_BYTE,ae):t.texImage2D(ue+Te,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,ae);return ne}const te={};te[t.TEXTURE_2D]=ut(t.TEXTURE_2D,t.TEXTURE_2D,1),te[t.TEXTURE_CUBE_MAP]=ut(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[t.TEXTURE_2D_ARRAY]=ut(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),te[t.TEXTURE_3D]=ut(t.TEXTURE_3D,t.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),a.setClear(0),ie(t.DEPTH_TEST),s.setFunc(jo),He(!1),Ae(Oh),ie(t.CULL_FACE),It(Er);function ie(O){h[O]!==!0&&(t.enable(O),h[O]=!0)}function ye(O){h[O]!==!1&&(t.disable(O),h[O]=!1)}function Be(O,ue){return f[O]!==ue?(t.bindFramebuffer(O,ue),f[O]=ue,O===t.DRAW_FRAMEBUFFER&&(f[t.FRAMEBUFFER]=ue),O===t.FRAMEBUFFER&&(f[t.DRAW_FRAMEBUFFER]=ue),!0):!1}function Re(O,ue){let de=p,Se=!1;if(O){de=d.get(ue),de===void 0&&(de=[],d.set(ue,de));const ae=O.textures;if(de.length!==ae.length||de[0]!==t.COLOR_ATTACHMENT0){for(let ne=0,Te=ae.length;ne<Te;ne++)de[ne]=t.COLOR_ATTACHMENT0+ne;de.length=ae.length,Se=!0}}else de[0]!==t.BACK&&(de[0]=t.BACK,Se=!0);Se&&t.drawBuffers(de)}function lt(O){return g!==O?(t.useProgram(O),g=O,!0):!1}const ln={[Jr]:t.FUNC_ADD,[Eg]:t.FUNC_SUBTRACT,[wg]:t.FUNC_REVERSE_SUBTRACT};ln[Tg]=t.MIN,ln[Ag]=t.MAX;const N={[Cg]:t.ZERO,[Rg]:t.ONE,[Pg]:t.SRC_COLOR,[ru]:t.SRC_ALPHA,[kg]:t.SRC_ALPHA_SATURATE,[Ug]:t.DST_COLOR,[Lg]:t.DST_ALPHA,[Ig]:t.ONE_MINUS_SRC_COLOR,[ou]:t.ONE_MINUS_SRC_ALPHA,[zg]:t.ONE_MINUS_DST_COLOR,[Dg]:t.ONE_MINUS_DST_ALPHA,[Ng]:t.CONSTANT_COLOR,[Fg]:t.ONE_MINUS_CONSTANT_COLOR,[Og]:t.CONSTANT_ALPHA,[Bg]:t.ONE_MINUS_CONSTANT_ALPHA};function It(O,ue,de,Se,ae,ne,Te,$e,Ut,bt){if(O===Er){x===!0&&(ye(t.BLEND),x=!1);return}if(x===!1&&(ie(t.BLEND),x=!0),O!==Sg){if(O!==v||bt!==S){if((u!==Jr||y!==Jr)&&(t.blendEquation(t.FUNC_ADD),u=Jr,y=Jr),bt)switch(O){case Wo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Bh:t.blendFunc(t.ONE,t.ONE);break;case Gh:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Hh:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case Wo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Bh:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Gh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}m=null,_=null,M=null,b=null,w.set(0,0,0),R=0,v=O,S=bt}return}ae=ae||ue,ne=ne||de,Te=Te||Se,(ue!==u||ae!==y)&&(t.blendEquationSeparate(ln[ue],ln[ae]),u=ue,y=ae),(de!==m||Se!==_||ne!==M||Te!==b)&&(t.blendFuncSeparate(N[de],N[Se],N[ne],N[Te]),m=de,_=Se,M=ne,b=Te),($e.equals(w)===!1||Ut!==R)&&(t.blendColor($e.r,$e.g,$e.b,Ut),w.copy($e),R=Ut),v=O,S=!1}function je(O,ue){O.side===Ii?ye(t.CULL_FACE):ie(t.CULL_FACE);let de=O.side===Fn;ue&&(de=!de),He(de),O.blending===Wo&&O.transparent===!1?It(Er):It(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),s.setFunc(O.depthFunc),s.setTest(O.depthTest),s.setMask(O.depthWrite),o.setMask(O.colorWrite);const Se=O.stencilWrite;a.setTest(Se),Se&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Ce(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?ie(t.SAMPLE_ALPHA_TO_COVERAGE):ye(t.SAMPLE_ALPHA_TO_COVERAGE)}function He(O){E!==O&&(O?t.frontFace(t.CW):t.frontFace(t.CCW),E=O)}function Ae(O){O!==_g?(ie(t.CULL_FACE),O!==L&&(O===Oh?t.cullFace(t.BACK):O===Mg?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ye(t.CULL_FACE),L=O}function Gt(O){O!==I&&(W&&t.lineWidth(O),I=O)}function Ce(O,ue,de){O?(ie(t.POLYGON_OFFSET_FILL),(U!==ue||B!==de)&&(t.polygonOffset(ue,de),U=ue,B=de)):ye(t.POLYGON_OFFSET_FILL)}function tt(O){O?ie(t.SCISSOR_TEST):ye(t.SCISSOR_TEST)}function pn(O){O===void 0&&(O=t.TEXTURE0+q-1),se!==O&&(t.activeTexture(O),se=O)}function Jt(O,ue,de){de===void 0&&(se===null?de=t.TEXTURE0+q-1:de=se);let Se=he[de];Se===void 0&&(Se={type:void 0,texture:void 0},he[de]=Se),(Se.type!==O||Se.texture!==ue)&&(se!==de&&(t.activeTexture(de),se=de),t.bindTexture(O,ue||te[O]),Se.type=O,Se.texture=ue)}function D(){const O=he[se];O!==void 0&&O.type!==void 0&&(t.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function C(){try{t.compressedTexImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function X(){try{t.compressedTexImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{t.texSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function re(){try{t.texSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function J(){try{t.compressedTexSubImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Ue(){try{t.compressedTexSubImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function fe(){try{t.texStorage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Pe(){try{t.texStorage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Le(){try{t.texImage2D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ce(){try{t.texImage3D(...arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ve(O){pt.equals(O)===!1&&(t.scissor(O.x,O.y,O.z,O.w),pt.copy(O))}function Ge(O){Mt.equals(O)===!1&&(t.viewport(O.x,O.y,O.z,O.w),Mt.copy(O))}function De(O,ue){let de=c.get(ue);de===void 0&&(de=new WeakMap,c.set(ue,de));let Se=de.get(O);Se===void 0&&(Se=t.getUniformBlockIndex(ue,O.name),de.set(O,Se))}function me(O,ue){const Se=c.get(ue).get(O);l.get(ue)!==Se&&(t.uniformBlockBinding(ue,Se,O.__bindingPointIndex),l.set(ue,Se))}function Je(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),s.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),h={},se=null,he={},f={},d=new WeakMap,p=[],g=null,x=!1,v=null,u=null,m=null,_=null,y=null,M=null,b=null,w=new it(0,0,0),R=0,S=!1,E=null,L=null,I=null,U=null,B=null,pt.set(0,0,t.canvas.width,t.canvas.height),Mt.set(0,0,t.canvas.width,t.canvas.height),o.reset(),s.reset(),a.reset()}return{buffers:{color:o,depth:s,stencil:a},enable:ie,disable:ye,bindFramebuffer:Be,drawBuffers:Re,useProgram:lt,setBlending:It,setMaterial:je,setFlipSided:He,setCullFace:Ae,setLineWidth:Gt,setPolygonOffset:Ce,setScissorTest:tt,activeTexture:pn,bindTexture:Jt,unbindTexture:D,compressedTexImage2D:C,compressedTexImage3D:X,texImage2D:Le,texImage3D:ce,updateUBOMapping:De,uniformBlockBinding:me,texStorage2D:fe,texStorage3D:Pe,texSubImage2D:ee,texSubImage3D:re,compressedTexSubImage2D:J,compressedTexSubImage3D:Ue,scissor:ve,viewport:Ge,reset:Je}}function ky(t,e,n,i,r,o,s){const a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new at,h=new WeakMap;let f;const d=new WeakMap;let p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(D,C){return p?new OffscreenCanvas(D,C):dl("canvas")}function x(D,C,X){let ee=1;const re=Jt(D);if((re.width>X||re.height>X)&&(ee=X/Math.max(re.width,re.height)),ee<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const J=Math.floor(ee*re.width),Ue=Math.floor(ee*re.height);f===void 0&&(f=g(J,Ue));const fe=C?g(J,Ue):f;return fe.width=J,fe.height=Ue,fe.getContext("2d").drawImage(D,0,0,J,Ue),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+J+"x"+Ue+")."),fe}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),D;return D}function v(D){return D.generateMipmaps}function u(D){t.generateMipmap(D)}function m(D){return D.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?t.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function _(D,C,X,ee,re=!1){if(D!==null){if(t[D]!==void 0)return t[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let J=C;if(C===t.RED&&(X===t.FLOAT&&(J=t.R32F),X===t.HALF_FLOAT&&(J=t.R16F),X===t.UNSIGNED_BYTE&&(J=t.R8)),C===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.R8UI),X===t.UNSIGNED_SHORT&&(J=t.R16UI),X===t.UNSIGNED_INT&&(J=t.R32UI),X===t.BYTE&&(J=t.R8I),X===t.SHORT&&(J=t.R16I),X===t.INT&&(J=t.R32I)),C===t.RG&&(X===t.FLOAT&&(J=t.RG32F),X===t.HALF_FLOAT&&(J=t.RG16F),X===t.UNSIGNED_BYTE&&(J=t.RG8)),C===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.RG8UI),X===t.UNSIGNED_SHORT&&(J=t.RG16UI),X===t.UNSIGNED_INT&&(J=t.RG32UI),X===t.BYTE&&(J=t.RG8I),X===t.SHORT&&(J=t.RG16I),X===t.INT&&(J=t.RG32I)),C===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.RGB8UI),X===t.UNSIGNED_SHORT&&(J=t.RGB16UI),X===t.UNSIGNED_INT&&(J=t.RGB32UI),X===t.BYTE&&(J=t.RGB8I),X===t.SHORT&&(J=t.RGB16I),X===t.INT&&(J=t.RGB32I)),C===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(J=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(J=t.RGBA16UI),X===t.UNSIGNED_INT&&(J=t.RGBA32UI),X===t.BYTE&&(J=t.RGBA8I),X===t.SHORT&&(J=t.RGBA16I),X===t.INT&&(J=t.RGBA32I)),C===t.RGB&&(X===t.UNSIGNED_INT_5_9_9_9_REV&&(J=t.RGB9_E5),X===t.UNSIGNED_INT_10F_11F_11F_REV&&(J=t.R11F_G11F_B10F)),C===t.RGBA){const Ue=re?fl:_t.getTransfer(ee);X===t.FLOAT&&(J=t.RGBA32F),X===t.HALF_FLOAT&&(J=t.RGBA16F),X===t.UNSIGNED_BYTE&&(J=Ue===Rt?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT_4_4_4_4&&(J=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(J=t.RGB5_A1)}return(J===t.R16F||J===t.R32F||J===t.RG16F||J===t.RG32F||J===t.RGBA16F||J===t.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function y(D,C){let X;return D?C===null||C===po||C===Vs?X=t.DEPTH24_STENCIL8:C===Ui?X=t.DEPTH32F_STENCIL8:C===Hs&&(X=t.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===po||C===Vs?X=t.DEPTH_COMPONENT24:C===Ui?X=t.DEPTH_COMPONENT32F:C===Hs&&(X=t.DEPTH_COMPONENT16),X}function M(D,C){return v(D)===!0||D.isFramebufferTexture&&D.minFilter!==Yn&&D.minFilter!==vi?Math.log2(Math.max(C.width,C.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?C.mipmaps.length:1}function b(D){const C=D.target;C.removeEventListener("dispose",b),R(C),C.isVideoTexture&&h.delete(C)}function w(D){const C=D.target;C.removeEventListener("dispose",w),E(C)}function R(D){const C=i.get(D);if(C.__webglInit===void 0)return;const X=D.source,ee=d.get(X);if(ee){const re=ee[C.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(D),Object.keys(ee).length===0&&d.delete(X)}i.remove(D)}function S(D){const C=i.get(D);t.deleteTexture(C.__webglTexture);const X=D.source,ee=d.get(X);delete ee[C.__cacheKey],s.memory.textures--}function E(D){const C=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let ee=0;ee<6;ee++){if(Array.isArray(C.__webglFramebuffer[ee]))for(let re=0;re<C.__webglFramebuffer[ee].length;re++)t.deleteFramebuffer(C.__webglFramebuffer[ee][re]);else t.deleteFramebuffer(C.__webglFramebuffer[ee]);C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer[ee])}else{if(Array.isArray(C.__webglFramebuffer))for(let ee=0;ee<C.__webglFramebuffer.length;ee++)t.deleteFramebuffer(C.__webglFramebuffer[ee]);else t.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&t.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&t.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let ee=0;ee<C.__webglColorRenderbuffer.length;ee++)C.__webglColorRenderbuffer[ee]&&t.deleteRenderbuffer(C.__webglColorRenderbuffer[ee]);C.__webglDepthRenderbuffer&&t.deleteRenderbuffer(C.__webglDepthRenderbuffer)}const X=D.textures;for(let ee=0,re=X.length;ee<re;ee++){const J=i.get(X[ee]);J.__webglTexture&&(t.deleteTexture(J.__webglTexture),s.memory.textures--),i.remove(X[ee])}i.remove(D)}let L=0;function I(){L=0}function U(){const D=L;return D>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+r.maxTextures),L+=1,D}function B(D){const C=[];return C.push(D.wrapS),C.push(D.wrapT),C.push(D.wrapR||0),C.push(D.magFilter),C.push(D.minFilter),C.push(D.anisotropy),C.push(D.internalFormat),C.push(D.format),C.push(D.type),C.push(D.generateMipmaps),C.push(D.premultiplyAlpha),C.push(D.flipY),C.push(D.unpackAlignment),C.push(D.colorSpace),C.join()}function q(D,C){const X=i.get(D);if(D.isVideoTexture&&tt(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&X.__version!==D.version){const ee=D.image;if(ee===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ee.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{te(X,D,C);return}}else D.isExternalTexture&&(X.__webglTexture=D.sourceTexture?D.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+C)}function W(D,C){const X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){te(X,D,C);return}n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+C)}function Q(D,C){const X=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&X.__version!==D.version){te(X,D,C);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+C)}function $(D,C){const X=i.get(D);if(D.version>0&&X.__version!==D.version){ie(X,D,C);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+C)}const se={[mu]:t.REPEAT,[so]:t.CLAMP_TO_EDGE,[gu]:t.MIRRORED_REPEAT},he={[Yn]:t.NEAREST,[Zg]:t.NEAREST_MIPMAP_NEAREST,[xa]:t.NEAREST_MIPMAP_LINEAR,[vi]:t.LINEAR,[uc]:t.LINEAR_MIPMAP_NEAREST,[ao]:t.LINEAR_MIPMAP_LINEAR},xe={[ev]:t.NEVER,[sv]:t.ALWAYS,[tv]:t.LESS,[Wp]:t.LEQUAL,[nv]:t.EQUAL,[ov]:t.GEQUAL,[iv]:t.GREATER,[rv]:t.NOTEQUAL};function ke(D,C){if(C.type===Ui&&e.has("OES_texture_float_linear")===!1&&(C.magFilter===vi||C.magFilter===uc||C.magFilter===xa||C.magFilter===ao||C.minFilter===vi||C.minFilter===uc||C.minFilter===xa||C.minFilter===ao)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(D,t.TEXTURE_WRAP_S,se[C.wrapS]),t.texParameteri(D,t.TEXTURE_WRAP_T,se[C.wrapT]),(D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY)&&t.texParameteri(D,t.TEXTURE_WRAP_R,se[C.wrapR]),t.texParameteri(D,t.TEXTURE_MAG_FILTER,he[C.magFilter]),t.texParameteri(D,t.TEXTURE_MIN_FILTER,he[C.minFilter]),C.compareFunction&&(t.texParameteri(D,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(D,t.TEXTURE_COMPARE_FUNC,xe[C.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Yn||C.minFilter!==xa&&C.minFilter!==ao||C.type===Ui&&e.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(D,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function pt(D,C){let X=!1;D.__webglInit===void 0&&(D.__webglInit=!0,C.addEventListener("dispose",b));const ee=C.source;let re=d.get(ee);re===void 0&&(re={},d.set(ee,re));const J=B(C);if(J!==D.__cacheKey){re[J]===void 0&&(re[J]={texture:t.createTexture(),usedTimes:0},s.memory.textures++,X=!0),re[J].usedTimes++;const Ue=re[D.__cacheKey];Ue!==void 0&&(re[D.__cacheKey].usedTimes--,Ue.usedTimes===0&&S(C)),D.__cacheKey=J,D.__webglTexture=re[J].texture}return X}function Mt(D,C,X){return Math.floor(Math.floor(D/X)/C)}function ut(D,C,X,ee){const J=D.updateRanges;if(J.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,C.width,C.height,X,ee,C.data);else{J.sort((ce,ve)=>ce.start-ve.start);let Ue=0;for(let ce=1;ce<J.length;ce++){const ve=J[Ue],Ge=J[ce],De=ve.start+ve.count,me=Mt(Ge.start,C.width,4),Je=Mt(ve.start,C.width,4);Ge.start<=De+1&&me===Je&&Mt(Ge.start+Ge.count-1,C.width,4)===me?ve.count=Math.max(ve.count,Ge.start+Ge.count-ve.start):(++Ue,J[Ue]=Ge)}J.length=Ue+1;const fe=t.getParameter(t.UNPACK_ROW_LENGTH),Pe=t.getParameter(t.UNPACK_SKIP_PIXELS),Le=t.getParameter(t.UNPACK_SKIP_ROWS);t.pixelStorei(t.UNPACK_ROW_LENGTH,C.width);for(let ce=0,ve=J.length;ce<ve;ce++){const Ge=J[ce],De=Math.floor(Ge.start/4),me=Math.ceil(Ge.count/4),Je=De%C.width,O=Math.floor(De/C.width),ue=me,de=1;t.pixelStorei(t.UNPACK_SKIP_PIXELS,Je),t.pixelStorei(t.UNPACK_SKIP_ROWS,O),n.texSubImage2D(t.TEXTURE_2D,0,Je,O,ue,de,X,ee,C.data)}D.clearUpdateRanges(),t.pixelStorei(t.UNPACK_ROW_LENGTH,fe),t.pixelStorei(t.UNPACK_SKIP_PIXELS,Pe),t.pixelStorei(t.UNPACK_SKIP_ROWS,Le)}}function te(D,C,X){let ee=t.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(ee=t.TEXTURE_2D_ARRAY),C.isData3DTexture&&(ee=t.TEXTURE_3D);const re=pt(D,C),J=C.source;n.bindTexture(ee,D.__webglTexture,t.TEXTURE0+X);const Ue=i.get(J);if(J.version!==Ue.__version||re===!0){n.activeTexture(t.TEXTURE0+X);const fe=_t.getPrimaries(_t.workingColorSpace),Pe=C.colorSpace===Mr?null:_t.getPrimaries(C.colorSpace),Le=C.colorSpace===Mr||fe===Pe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Le);let ce=x(C.image,!1,r.maxTextureSize);ce=pn(C,ce);const ve=o.convert(C.format,C.colorSpace),Ge=o.convert(C.type);let De=_(C.internalFormat,ve,Ge,C.colorSpace,C.isVideoTexture);ke(ee,C);let me;const Je=C.mipmaps,O=C.isVideoTexture!==!0,ue=Ue.__version===void 0||re===!0,de=J.dataReady,Se=M(C,ce);if(C.isDepthTexture)De=y(C.format===qs,C.type),ue&&(O?n.texStorage2D(t.TEXTURE_2D,1,De,ce.width,ce.height):n.texImage2D(t.TEXTURE_2D,0,De,ce.width,ce.height,0,ve,Ge,null));else if(C.isDataTexture)if(Je.length>0){O&&ue&&n.texStorage2D(t.TEXTURE_2D,Se,De,Je[0].width,Je[0].height);for(let ae=0,ne=Je.length;ae<ne;ae++)me=Je[ae],O?de&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,me.width,me.height,ve,Ge,me.data):n.texImage2D(t.TEXTURE_2D,ae,De,me.width,me.height,0,ve,Ge,me.data);C.generateMipmaps=!1}else O?(ue&&n.texStorage2D(t.TEXTURE_2D,Se,De,ce.width,ce.height),de&&ut(C,ce,ve,Ge)):n.texImage2D(t.TEXTURE_2D,0,De,ce.width,ce.height,0,ve,Ge,ce.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){O&&ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,De,Je[0].width,Je[0].height,ce.depth);for(let ae=0,ne=Je.length;ae<ne;ae++)if(me=Je[ae],C.format!==xi)if(ve!==null)if(O){if(de)if(C.layerUpdates.size>0){const Te=vd(me.width,me.height,C.format,C.type);for(const $e of C.layerUpdates){const Ut=me.data.subarray($e*Te/me.data.BYTES_PER_ELEMENT,($e+1)*Te/me.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,$e,me.width,me.height,1,ve,Ut)}C.clearLayerUpdates()}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,me.width,me.height,ce.depth,ve,me.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,De,me.width,me.height,ce.depth,0,me.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else O?de&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,me.width,me.height,ce.depth,ve,Ge,me.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,De,me.width,me.height,ce.depth,0,ve,Ge,me.data)}else{O&&ue&&n.texStorage2D(t.TEXTURE_2D,Se,De,Je[0].width,Je[0].height);for(let ae=0,ne=Je.length;ae<ne;ae++)me=Je[ae],C.format!==xi?ve!==null?O?de&&n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,me.width,me.height,ve,me.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,De,me.width,me.height,0,me.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):O?de&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,me.width,me.height,ve,Ge,me.data):n.texImage2D(t.TEXTURE_2D,ae,De,me.width,me.height,0,ve,Ge,me.data)}else if(C.isDataArrayTexture)if(O){if(ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Se,De,ce.width,ce.height,ce.depth),de)if(C.layerUpdates.size>0){const ae=vd(ce.width,ce.height,C.format,C.type);for(const ne of C.layerUpdates){const Te=ce.data.subarray(ne*ae/ce.data.BYTES_PER_ELEMENT,(ne+1)*ae/ce.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,ne,ce.width,ce.height,1,ve,Ge,Te)}C.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ce.width,ce.height,ce.depth,ve,Ge,ce.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,De,ce.width,ce.height,ce.depth,0,ve,Ge,ce.data);else if(C.isData3DTexture)O?(ue&&n.texStorage3D(t.TEXTURE_3D,Se,De,ce.width,ce.height,ce.depth),de&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ce.width,ce.height,ce.depth,ve,Ge,ce.data)):n.texImage3D(t.TEXTURE_3D,0,De,ce.width,ce.height,ce.depth,0,ve,Ge,ce.data);else if(C.isFramebufferTexture){if(ue)if(O)n.texStorage2D(t.TEXTURE_2D,Se,De,ce.width,ce.height);else{let ae=ce.width,ne=ce.height;for(let Te=0;Te<Se;Te++)n.texImage2D(t.TEXTURE_2D,Te,De,ae,ne,0,ve,Ge,null),ae>>=1,ne>>=1}}else if(Je.length>0){if(O&&ue){const ae=Jt(Je[0]);n.texStorage2D(t.TEXTURE_2D,Se,De,ae.width,ae.height)}for(let ae=0,ne=Je.length;ae<ne;ae++)me=Je[ae],O?de&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,ve,Ge,me):n.texImage2D(t.TEXTURE_2D,ae,De,ve,Ge,me);C.generateMipmaps=!1}else if(O){if(ue){const ae=Jt(ce);n.texStorage2D(t.TEXTURE_2D,Se,De,ae.width,ae.height)}de&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,ve,Ge,ce)}else n.texImage2D(t.TEXTURE_2D,0,De,ve,Ge,ce);v(C)&&u(ee),Ue.__version=J.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ie(D,C,X){if(C.image.length!==6)return;const ee=pt(D,C),re=C.source;n.bindTexture(t.TEXTURE_CUBE_MAP,D.__webglTexture,t.TEXTURE0+X);const J=i.get(re);if(re.version!==J.__version||ee===!0){n.activeTexture(t.TEXTURE0+X);const Ue=_t.getPrimaries(_t.workingColorSpace),fe=C.colorSpace===Mr?null:_t.getPrimaries(C.colorSpace),Pe=C.colorSpace===Mr||Ue===fe?t.NONE:t.BROWSER_DEFAULT_WEBGL;t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,C.flipY),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),t.pixelStorei(t.UNPACK_ALIGNMENT,C.unpackAlignment),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pe);const Le=C.isCompressedTexture||C.image[0].isCompressedTexture,ce=C.image[0]&&C.image[0].isDataTexture,ve=[];for(let ne=0;ne<6;ne++)!Le&&!ce?ve[ne]=x(C.image[ne],!0,r.maxCubemapSize):ve[ne]=ce?C.image[ne].image:C.image[ne],ve[ne]=pn(C,ve[ne]);const Ge=ve[0],De=o.convert(C.format,C.colorSpace),me=o.convert(C.type),Je=_(C.internalFormat,De,me,C.colorSpace),O=C.isVideoTexture!==!0,ue=J.__version===void 0||ee===!0,de=re.dataReady;let Se=M(C,Ge);ke(t.TEXTURE_CUBE_MAP,C);let ae;if(Le){O&&ue&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,Je,Ge.width,Ge.height);for(let ne=0;ne<6;ne++){ae=ve[ne].mipmaps;for(let Te=0;Te<ae.length;Te++){const $e=ae[Te];C.format!==xi?De!==null?O?de&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,0,0,$e.width,$e.height,De,$e.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,Je,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,0,0,$e.width,$e.height,De,me,$e.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te,Je,$e.width,$e.height,0,De,me,$e.data)}}}else{if(ae=C.mipmaps,O&&ue){ae.length>0&&Se++;const ne=Jt(ve[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Se,Je,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(ce){O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ve[ne].width,ve[ne].height,De,me,ve[ne].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Je,ve[ne].width,ve[ne].height,0,De,me,ve[ne].data);for(let Te=0;Te<ae.length;Te++){const Ut=ae[Te].image[ne].image;O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,0,0,Ut.width,Ut.height,De,me,Ut.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,Je,Ut.width,Ut.height,0,De,me,Ut.data)}}else{O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,De,me,ve[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,Je,De,me,ve[ne]);for(let Te=0;Te<ae.length;Te++){const $e=ae[Te];O?de&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,0,0,De,me,$e.image[ne]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Te+1,Je,De,me,$e.image[ne])}}}v(C)&&u(t.TEXTURE_CUBE_MAP),J.__version=re.version,C.onUpdate&&C.onUpdate(C)}D.__version=C.version}function ye(D,C,X,ee,re,J){const Ue=o.convert(X.format,X.colorSpace),fe=o.convert(X.type),Pe=_(X.internalFormat,Ue,fe,X.colorSpace),Le=i.get(C),ce=i.get(X);if(ce.__renderTarget=C,!Le.__hasExternalTextures){const ve=Math.max(1,C.width>>J),Ge=Math.max(1,C.height>>J);re===t.TEXTURE_3D||re===t.TEXTURE_2D_ARRAY?n.texImage3D(re,J,Pe,ve,Ge,C.depth,0,Ue,fe,null):n.texImage2D(re,J,Pe,ve,Ge,0,Ue,fe,null)}n.bindFramebuffer(t.FRAMEBUFFER,D),Ce(C)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,ee,re,ce.__webglTexture,0,Gt(C)):(re===t.TEXTURE_2D||re>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,ee,re,ce.__webglTexture,J),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Be(D,C,X){if(t.bindRenderbuffer(t.RENDERBUFFER,D),C.depthBuffer){const ee=C.depthTexture,re=ee&&ee.isDepthTexture?ee.type:null,J=y(C.stencilBuffer,re),Ue=C.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,fe=Gt(C);Ce(C)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,fe,J,C.width,C.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,fe,J,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,J,C.width,C.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,Ue,t.RENDERBUFFER,D)}else{const ee=C.textures;for(let re=0;re<ee.length;re++){const J=ee[re],Ue=o.convert(J.format,J.colorSpace),fe=o.convert(J.type),Pe=_(J.internalFormat,Ue,fe,J.colorSpace),Le=Gt(C);X&&Ce(C)===!1?t.renderbufferStorageMultisample(t.RENDERBUFFER,Le,Pe,C.width,C.height):Ce(C)?a.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Le,Pe,C.width,C.height):t.renderbufferStorage(t.RENDERBUFFER,Pe,C.width,C.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Re(D,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(t.FRAMEBUFFER,D),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ee=i.get(C.depthTexture);ee.__renderTarget=C,(!ee.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),q(C.depthTexture,0);const re=ee.__webglTexture,J=Gt(C);if(C.depthTexture.format===Ws)Ce(C)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_ATTACHMENT,t.TEXTURE_2D,re,0);else if(C.depthTexture.format===qs)Ce(C)?a.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0,J):t.framebufferTexture2D(t.FRAMEBUFFER,t.DEPTH_STENCIL_ATTACHMENT,t.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function lt(D){const C=i.get(D),X=D.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==D.depthTexture){const ee=D.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),ee){const re=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,ee.removeEventListener("dispose",re)};ee.addEventListener("dispose",re),C.__depthDisposeCallback=re}C.__boundDepthTexture=ee}if(D.depthTexture&&!C.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");const ee=D.texture.mipmaps;ee&&ee.length>0?Re(C.__webglFramebuffer[0],D):Re(C.__webglFramebuffer,D)}else if(X){C.__webglDepthbuffer=[];for(let ee=0;ee<6;ee++)if(n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[ee]),C.__webglDepthbuffer[ee]===void 0)C.__webglDepthbuffer[ee]=t.createRenderbuffer(),Be(C.__webglDepthbuffer[ee],D,!1);else{const re=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=C.__webglDepthbuffer[ee];t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,J)}}else{const ee=D.texture.mipmaps;if(ee&&ee.length>0?n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=t.createRenderbuffer(),Be(C.__webglDepthbuffer,D,!1);else{const re=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,J=C.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,J),t.framebufferRenderbuffer(t.FRAMEBUFFER,re,t.RENDERBUFFER,J)}}n.bindFramebuffer(t.FRAMEBUFFER,null)}function ln(D,C,X){const ee=i.get(D);C!==void 0&&ye(ee.__webglFramebuffer,D,D.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&lt(D)}function N(D){const C=D.texture,X=i.get(D),ee=i.get(C);D.addEventListener("dispose",w);const re=D.textures,J=D.isWebGLCubeRenderTarget===!0,Ue=re.length>1;if(Ue||(ee.__webglTexture===void 0&&(ee.__webglTexture=t.createTexture()),ee.__version=C.version,s.memory.textures++),J){X.__webglFramebuffer=[];for(let fe=0;fe<6;fe++)if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer[fe]=[];for(let Pe=0;Pe<C.mipmaps.length;Pe++)X.__webglFramebuffer[fe][Pe]=t.createFramebuffer()}else X.__webglFramebuffer[fe]=t.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){X.__webglFramebuffer=[];for(let fe=0;fe<C.mipmaps.length;fe++)X.__webglFramebuffer[fe]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(Ue)for(let fe=0,Pe=re.length;fe<Pe;fe++){const Le=i.get(re[fe]);Le.__webglTexture===void 0&&(Le.__webglTexture=t.createTexture(),s.memory.textures++)}if(D.samples>0&&Ce(D)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let fe=0;fe<re.length;fe++){const Pe=re[fe];X.__webglColorRenderbuffer[fe]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[fe]);const Le=o.convert(Pe.format,Pe.colorSpace),ce=o.convert(Pe.type),ve=_(Pe.internalFormat,Le,ce,Pe.colorSpace,D.isXRRenderTarget===!0),Ge=Gt(D);t.renderbufferStorageMultisample(t.RENDERBUFFER,Ge,ve,D.width,D.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+fe,t.RENDERBUFFER,X.__webglColorRenderbuffer[fe])}t.bindRenderbuffer(t.RENDERBUFFER,null),D.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),Be(X.__webglDepthRenderbuffer,D,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(J){n.bindTexture(t.TEXTURE_CUBE_MAP,ee.__webglTexture),ke(t.TEXTURE_CUBE_MAP,C);for(let fe=0;fe<6;fe++)if(C.mipmaps&&C.mipmaps.length>0)for(let Pe=0;Pe<C.mipmaps.length;Pe++)ye(X.__webglFramebuffer[fe][Pe],D,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,Pe);else ye(X.__webglFramebuffer[fe],D,C,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+fe,0);v(C)&&u(t.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ue){for(let fe=0,Pe=re.length;fe<Pe;fe++){const Le=re[fe],ce=i.get(Le);let ve=t.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(ve=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(ve,ce.__webglTexture),ke(ve,Le),ye(X.__webglFramebuffer,D,Le,t.COLOR_ATTACHMENT0+fe,ve,0),v(Le)&&u(ve)}n.unbindTexture()}else{let fe=t.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(fe=D.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(fe,ee.__webglTexture),ke(fe,C),C.mipmaps&&C.mipmaps.length>0)for(let Pe=0;Pe<C.mipmaps.length;Pe++)ye(X.__webglFramebuffer[Pe],D,C,t.COLOR_ATTACHMENT0,fe,Pe);else ye(X.__webglFramebuffer,D,C,t.COLOR_ATTACHMENT0,fe,0);v(C)&&u(fe),n.unbindTexture()}D.depthBuffer&&lt(D)}function It(D){const C=D.textures;for(let X=0,ee=C.length;X<ee;X++){const re=C[X];if(v(re)){const J=m(D),Ue=i.get(re).__webglTexture;n.bindTexture(J,Ue),u(J),n.unbindTexture()}}}const je=[],He=[];function Ae(D){if(D.samples>0){if(Ce(D)===!1){const C=D.textures,X=D.width,ee=D.height;let re=t.COLOR_BUFFER_BIT;const J=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,Ue=i.get(D),fe=C.length>1;if(fe)for(let Le=0;Le<C.length;Le++)n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer);const Pe=D.texture.mipmaps;Pe&&Pe.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ue.__webglFramebuffer);for(let Le=0;Le<C.length;Le++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(re|=t.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(re|=t.STENCIL_BUFFER_BIT)),fe){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);const ce=i.get(C[Le]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,ce,0)}t.blitFramebuffer(0,0,X,ee,0,0,X,ee,re,t.NEAREST),l===!0&&(je.length=0,He.length=0,je.push(t.COLOR_ATTACHMENT0+Le),D.depthBuffer&&D.resolveDepthBuffer===!1&&(je.push(J),He.push(J),t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,He)),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,je))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),fe)for(let Le=0;Le<C.length;Le++){n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.RENDERBUFFER,Ue.__webglColorRenderbuffer[Le]);const ce=i.get(C[Le]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,Ue.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+Le,t.TEXTURE_2D,ce,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,Ue.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&l){const C=D.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[C])}}}function Gt(D){return Math.min(r.maxSamples,D.samples)}function Ce(D){const C=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function tt(D){const C=s.render.frame;h.get(D)!==C&&(h.set(D,C),D.update())}function pn(D,C){const X=D.colorSpace,ee=D.format,re=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||X!==Jo&&X!==Mr&&(_t.getTransfer(X)===Rt?(ee!==xi||re!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),C}function Jt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(c.width=D.naturalWidth||D.width,c.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(c.width=D.displayWidth,c.height=D.displayHeight):(c.width=D.width,c.height=D.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=I,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=Q,this.setTextureCube=$,this.rebindTextures=ln,this.setupRenderTarget=N,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=lt,this.setupFrameBufferTexture=ye,this.useMultisampledRTT=Ce}function Ny(t,e){function n(i,r=Mr){let o;const s=_t.getTransfer(r);if(i===Oi)return t.UNSIGNED_BYTE;if(i===Tf)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Af)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Op)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Bp)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Np)return t.BYTE;if(i===Fp)return t.SHORT;if(i===Hs)return t.UNSIGNED_SHORT;if(i===wf)return t.INT;if(i===po)return t.UNSIGNED_INT;if(i===Ui)return t.FLOAT;if(i===oa)return t.HALF_FLOAT;if(i===Gp)return t.ALPHA;if(i===Hp)return t.RGB;if(i===xi)return t.RGBA;if(i===Ws)return t.DEPTH_COMPONENT;if(i===qs)return t.DEPTH_STENCIL;if(i===Bl)return t.RED;if(i===Cf)return t.RED_INTEGER;if(i===Vp)return t.RG;if(i===Rf)return t.RG_INTEGER;if(i===Pf)return t.RGBA_INTEGER;if(i===Xa||i===Ya||i===$a||i===ja)if(s===Rt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(i===Xa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ya)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$a)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ja)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(i===Xa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ya)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$a)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ja)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vu||i===xu||i===_u||i===Mu)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(i===vu)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xu)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===_u)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Mu)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===yu||i===bu||i===Su)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(i===yu||i===bu)return s===Rt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(i===Su)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Eu||i===wu||i===Tu||i===Au||i===Cu||i===Ru||i===Pu||i===Iu||i===Lu||i===Du||i===Uu||i===zu||i===ku||i===Nu)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(i===Eu)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wu)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Tu)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Au)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Cu)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ru)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Pu)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Iu)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lu)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Du)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Uu)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===zu)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===ku)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Nu)return s===Rt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fu||i===Ou||i===Bu)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(i===Fu)return s===Rt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ou)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bu)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gu||i===Hu||i===Vu||i===Wu)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(i===Gu)return o.COMPRESSED_RED_RGTC1_EXT;if(i===Hu)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Vu)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Wu)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vs?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const Fy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Oy=`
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

}`;class By{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new em(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new rr({vertexShader:Fy,fragmentShader:Oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new an(new ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Gy extends cs{constructor(e,n){super();const i=this;let r=null,o=1,s=null,a="local-floor",l=1,c=null,h=null,f=null,d=null,p=null,g=null;const x=typeof XRWebGLBinding<"u",v=new By,u={},m=n.getContextAttributes();let _=null,y=null;const M=[],b=[],w=new at;let R=null;const S=new Qn;S.viewport=new Xt;const E=new Qn;E.viewport=new Xt;const L=[S,E],I=new a1;let U=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(te){let ie=M[te];return ie===void 0&&(ie=new Ic,M[te]=ie),ie.getTargetRaySpace()},this.getControllerGrip=function(te){let ie=M[te];return ie===void 0&&(ie=new Ic,M[te]=ie),ie.getGripSpace()},this.getHand=function(te){let ie=M[te];return ie===void 0&&(ie=new Ic,M[te]=ie),ie.getHandSpace()};function q(te){const ie=b.indexOf(te.inputSource);if(ie===-1)return;const ye=M[ie];ye!==void 0&&(ye.update(te.inputSource,te.frame,c||s),ye.dispatchEvent({type:te.type,data:te.inputSource}))}function W(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",W),r.removeEventListener("inputsourceschange",Q);for(let te=0;te<M.length;te++){const ie=b[te];ie!==null&&(b[te]=null,M[te].disconnect(ie))}U=null,B=null,v.reset();for(const te in u)delete u[te];e.setRenderTarget(_),p=null,d=null,f=null,r=null,y=null,ut.stop(),i.isPresenting=!1,e.setPixelRatio(R),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(te){o=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(te){a=te,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(te){c=te},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,n)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(te){if(r=te,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",W),r.addEventListener("inputsourceschange",Q),m.xrCompatible!==!0&&await n.makeXRCompatible(),R=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let ye=null,Be=null,Re=null;m.depth&&(Re=m.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ye=m.stencil?qs:Ws,Be=m.stencil?Vs:po);const lt={colorFormat:n.RGBA8,depthFormat:Re,scaleFactor:o};f=this.getBinding(),d=f.createProjectionLayer(lt),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Pr(d.textureWidth,d.textureHeight,{format:xi,type:Oi,depthTexture:new Ff(d.textureWidth,d.textureHeight,Be,void 0,void 0,void 0,void 0,void 0,void 0,ye),stencilBuffer:m.stencil,colorSpace:e.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const ye={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:o};p=new XRWebGLLayer(r,n,ye),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Pr(p.framebufferWidth,p.framebufferHeight,{format:xi,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await r.requestReferenceSpace(a),ut.setContext(r),ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function Q(te){for(let ie=0;ie<te.removed.length;ie++){const ye=te.removed[ie],Be=b.indexOf(ye);Be>=0&&(b[Be]=null,M[Be].disconnect(ye))}for(let ie=0;ie<te.added.length;ie++){const ye=te.added[ie];let Be=b.indexOf(ye);if(Be===-1){for(let lt=0;lt<M.length;lt++)if(lt>=b.length){b.push(ye),Be=lt;break}else if(b[lt]===null){b[lt]=ye,Be=lt;break}if(Be===-1)break}const Re=M[Be];Re&&Re.connect(ye)}}const $=new G,se=new G;function he(te,ie,ye){$.setFromMatrixPosition(ie.matrixWorld),se.setFromMatrixPosition(ye.matrixWorld);const Be=$.distanceTo(se),Re=ie.projectionMatrix.elements,lt=ye.projectionMatrix.elements,ln=Re[14]/(Re[10]-1),N=Re[14]/(Re[10]+1),It=(Re[9]+1)/Re[5],je=(Re[9]-1)/Re[5],He=(Re[8]-1)/Re[0],Ae=(lt[8]+1)/lt[0],Gt=ln*He,Ce=ln*Ae,tt=Be/(-He+Ae),pn=tt*-He;if(ie.matrixWorld.decompose(te.position,te.quaternion,te.scale),te.translateX(pn),te.translateZ(tt),te.matrixWorld.compose(te.position,te.quaternion,te.scale),te.matrixWorldInverse.copy(te.matrixWorld).invert(),Re[10]===-1)te.projectionMatrix.copy(ie.projectionMatrix),te.projectionMatrixInverse.copy(ie.projectionMatrixInverse);else{const Jt=ln+tt,D=N+tt,C=Gt-pn,X=Ce+(Be-pn),ee=It*N/D*Jt,re=je*N/D*Jt;te.projectionMatrix.makePerspective(C,X,ee,re,Jt,D),te.projectionMatrixInverse.copy(te.projectionMatrix).invert()}}function xe(te,ie){ie===null?te.matrixWorld.copy(te.matrix):te.matrixWorld.multiplyMatrices(ie.matrixWorld,te.matrix),te.matrixWorldInverse.copy(te.matrixWorld).invert()}this.updateCamera=function(te){if(r===null)return;let ie=te.near,ye=te.far;v.texture!==null&&(v.depthNear>0&&(ie=v.depthNear),v.depthFar>0&&(ye=v.depthFar)),I.near=E.near=S.near=ie,I.far=E.far=S.far=ye,(U!==I.near||B!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),U=I.near,B=I.far),I.layers.mask=te.layers.mask|6,S.layers.mask=I.layers.mask&3,E.layers.mask=I.layers.mask&5;const Be=te.parent,Re=I.cameras;xe(I,Be);for(let lt=0;lt<Re.length;lt++)xe(Re[lt],Be);Re.length===2?he(I,S,E):I.projectionMatrix.copy(S.projectionMatrix),ke(te,I,Be)};function ke(te,ie,ye){ye===null?te.matrix.copy(ie.matrixWorld):(te.matrix.copy(ye.matrixWorld),te.matrix.invert(),te.matrix.multiply(ie.matrixWorld)),te.matrix.decompose(te.position,te.quaternion,te.scale),te.updateMatrixWorld(!0),te.projectionMatrix.copy(ie.projectionMatrix),te.projectionMatrixInverse.copy(ie.projectionMatrixInverse),te.isPerspectiveCamera&&(te.fov=Xs*2*Math.atan(1/te.projectionMatrix.elements[5]),te.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(te){l=te,d!==null&&(d.fixedFoveation=te),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=te)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(I)},this.getCameraTexture=function(te){return u[te]};let pt=null;function Mt(te,ie){if(h=ie.getViewerPose(c||s),g=ie,h!==null){const ye=h.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Be=!1;ye.length!==I.cameras.length&&(I.cameras.length=0,Be=!0);for(let N=0;N<ye.length;N++){const It=ye[N];let je=null;if(p!==null)je=p.getViewport(It);else{const Ae=f.getViewSubImage(d,It);je=Ae.viewport,N===0&&(e.setRenderTargetTextures(y,Ae.colorTexture,Ae.depthStencilTexture),e.setRenderTarget(y))}let He=L[N];He===void 0&&(He=new Qn,He.layers.enable(N),He.viewport=new Xt,L[N]=He),He.matrix.fromArray(It.transform.matrix),He.matrix.decompose(He.position,He.quaternion,He.scale),He.projectionMatrix.fromArray(It.projectionMatrix),He.projectionMatrixInverse.copy(He.projectionMatrix).invert(),He.viewport.set(je.x,je.y,je.width,je.height),N===0&&(I.matrix.copy(He.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Be===!0&&I.cameras.push(He)}const Re=r.enabledFeatures;if(Re&&Re.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();const N=f.getDepthInformation(ye[0]);N&&N.isValid&&N.texture&&v.init(N,r.renderState)}if(Re&&Re.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let N=0;N<ye.length;N++){const It=ye[N].camera;if(It){let je=u[It];je||(je=new em,u[It]=je);const He=f.getCameraImage(It);je.sourceTexture=He}}}}for(let ye=0;ye<M.length;ye++){const Be=b[ye],Re=M[ye];Be!==null&&Re!==void 0&&Re.update(Be,ie,c||s)}pt&&pt(te,ie),ie.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ie}),g=null}const ut=new rm;ut.setAnimationLoop(Mt),this.setAnimationLoop=function(te){pt=te},this.dispose=function(){}}}const Vr=new ni,Hy=new At;function Vy(t,e){function n(v,u){v.matrixAutoUpdate===!0&&v.updateMatrix(),u.value.copy(v.matrix)}function i(v,u){u.color.getRGB(v.fogColor.value,Zp(t)),u.isFog?(v.fogNear.value=u.near,v.fogFar.value=u.far):u.isFogExp2&&(v.fogDensity.value=u.density)}function r(v,u,m,_,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?o(v,u):u.isMeshToonMaterial?(o(v,u),f(v,u)):u.isMeshPhongMaterial?(o(v,u),h(v,u)):u.isMeshStandardMaterial?(o(v,u),d(v,u),u.isMeshPhysicalMaterial&&p(v,u,y)):u.isMeshMatcapMaterial?(o(v,u),g(v,u)):u.isMeshDepthMaterial?o(v,u):u.isMeshDistanceMaterial?(o(v,u),x(v,u)):u.isMeshNormalMaterial?o(v,u):u.isLineBasicMaterial?(s(v,u),u.isLineDashedMaterial&&a(v,u)):u.isPointsMaterial?l(v,u,m,_):u.isSpriteMaterial?c(v,u):u.isShadowMaterial?(v.color.value.copy(u.color),v.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function o(v,u){v.opacity.value=u.opacity,u.color&&v.diffuse.value.copy(u.color),u.emissive&&v.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(v.map.value=u.map,n(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.bumpMap&&(v.bumpMap.value=u.bumpMap,n(u.bumpMap,v.bumpMapTransform),v.bumpScale.value=u.bumpScale,u.side===Fn&&(v.bumpScale.value*=-1)),u.normalMap&&(v.normalMap.value=u.normalMap,n(u.normalMap,v.normalMapTransform),v.normalScale.value.copy(u.normalScale),u.side===Fn&&v.normalScale.value.negate()),u.displacementMap&&(v.displacementMap.value=u.displacementMap,n(u.displacementMap,v.displacementMapTransform),v.displacementScale.value=u.displacementScale,v.displacementBias.value=u.displacementBias),u.emissiveMap&&(v.emissiveMap.value=u.emissiveMap,n(u.emissiveMap,v.emissiveMapTransform)),u.specularMap&&(v.specularMap.value=u.specularMap,n(u.specularMap,v.specularMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest);const m=e.get(u),_=m.envMap,y=m.envMapRotation;_&&(v.envMap.value=_,Vr.copy(y),Vr.x*=-1,Vr.y*=-1,Vr.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Vr.y*=-1,Vr.z*=-1),v.envMapRotation.value.setFromMatrix4(Hy.makeRotationFromEuler(Vr)),v.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,v.reflectivity.value=u.reflectivity,v.ior.value=u.ior,v.refractionRatio.value=u.refractionRatio),u.lightMap&&(v.lightMap.value=u.lightMap,v.lightMapIntensity.value=u.lightMapIntensity,n(u.lightMap,v.lightMapTransform)),u.aoMap&&(v.aoMap.value=u.aoMap,v.aoMapIntensity.value=u.aoMapIntensity,n(u.aoMap,v.aoMapTransform))}function s(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,u.map&&(v.map.value=u.map,n(u.map,v.mapTransform))}function a(v,u){v.dashSize.value=u.dashSize,v.totalSize.value=u.dashSize+u.gapSize,v.scale.value=u.scale}function l(v,u,m,_){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.size.value=u.size*m,v.scale.value=_*.5,u.map&&(v.map.value=u.map,n(u.map,v.uvTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function c(v,u){v.diffuse.value.copy(u.color),v.opacity.value=u.opacity,v.rotation.value=u.rotation,u.map&&(v.map.value=u.map,n(u.map,v.mapTransform)),u.alphaMap&&(v.alphaMap.value=u.alphaMap,n(u.alphaMap,v.alphaMapTransform)),u.alphaTest>0&&(v.alphaTest.value=u.alphaTest)}function h(v,u){v.specular.value.copy(u.specular),v.shininess.value=Math.max(u.shininess,1e-4)}function f(v,u){u.gradientMap&&(v.gradientMap.value=u.gradientMap)}function d(v,u){v.metalness.value=u.metalness,u.metalnessMap&&(v.metalnessMap.value=u.metalnessMap,n(u.metalnessMap,v.metalnessMapTransform)),v.roughness.value=u.roughness,u.roughnessMap&&(v.roughnessMap.value=u.roughnessMap,n(u.roughnessMap,v.roughnessMapTransform)),u.envMap&&(v.envMapIntensity.value=u.envMapIntensity)}function p(v,u,m){v.ior.value=u.ior,u.sheen>0&&(v.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),v.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(v.sheenColorMap.value=u.sheenColorMap,n(u.sheenColorMap,v.sheenColorMapTransform)),u.sheenRoughnessMap&&(v.sheenRoughnessMap.value=u.sheenRoughnessMap,n(u.sheenRoughnessMap,v.sheenRoughnessMapTransform))),u.clearcoat>0&&(v.clearcoat.value=u.clearcoat,v.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(v.clearcoatMap.value=u.clearcoatMap,n(u.clearcoatMap,v.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,n(u.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(v.clearcoatNormalMap.value=u.clearcoatNormalMap,n(u.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Fn&&v.clearcoatNormalScale.value.negate())),u.dispersion>0&&(v.dispersion.value=u.dispersion),u.iridescence>0&&(v.iridescence.value=u.iridescence,v.iridescenceIOR.value=u.iridescenceIOR,v.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],v.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(v.iridescenceMap.value=u.iridescenceMap,n(u.iridescenceMap,v.iridescenceMapTransform)),u.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=u.iridescenceThicknessMap,n(u.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),u.transmission>0&&(v.transmission.value=u.transmission,v.transmissionSamplerMap.value=m.texture,v.transmissionSamplerSize.value.set(m.width,m.height),u.transmissionMap&&(v.transmissionMap.value=u.transmissionMap,n(u.transmissionMap,v.transmissionMapTransform)),v.thickness.value=u.thickness,u.thicknessMap&&(v.thicknessMap.value=u.thicknessMap,n(u.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=u.attenuationDistance,v.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(v.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(v.anisotropyMap.value=u.anisotropyMap,n(u.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=u.specularIntensity,v.specularColor.value.copy(u.specularColor),u.specularColorMap&&(v.specularColorMap.value=u.specularColorMap,n(u.specularColorMap,v.specularColorMapTransform)),u.specularIntensityMap&&(v.specularIntensityMap.value=u.specularIntensityMap,n(u.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,u){u.matcap&&(v.matcap.value=u.matcap)}function x(v,u){const m=e.get(u).light;v.referencePosition.value.setFromMatrixPosition(m.matrixWorld),v.nearDistance.value=m.shadow.camera.near,v.farDistance.value=m.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Wy(t,e,n,i){let r={},o={},s=[];const a=t.getParameter(t.MAX_UNIFORM_BUFFER_BINDINGS);function l(m,_){const y=_.program;i.uniformBlockBinding(m,y)}function c(m,_){let y=r[m.id];y===void 0&&(g(m),y=h(m),r[m.id]=y,m.addEventListener("dispose",v));const M=_.program;i.updateUBOMapping(m,M);const b=e.render.frame;o[m.id]!==b&&(d(m),o[m.id]=b)}function h(m){const _=f();m.__bindingPointIndex=_;const y=t.createBuffer(),M=m.__size,b=m.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,M,b),t.bindBuffer(t.UNIFORM_BUFFER,null),t.bindBufferBase(t.UNIFORM_BUFFER,_,y),y}function f(){for(let m=0;m<a;m++)if(s.indexOf(m)===-1)return s.push(m),m;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(m){const _=r[m.id],y=m.uniforms,M=m.__cache;t.bindBuffer(t.UNIFORM_BUFFER,_);for(let b=0,w=y.length;b<w;b++){const R=Array.isArray(y[b])?y[b]:[y[b]];for(let S=0,E=R.length;S<E;S++){const L=R[S];if(p(L,b,S,M)===!0){const I=L.__offset,U=Array.isArray(L.value)?L.value:[L.value];let B=0;for(let q=0;q<U.length;q++){const W=U[q],Q=x(W);typeof W=="number"||typeof W=="boolean"?(L.__data[0]=W,t.bufferSubData(t.UNIFORM_BUFFER,I+B,L.__data)):W.isMatrix3?(L.__data[0]=W.elements[0],L.__data[1]=W.elements[1],L.__data[2]=W.elements[2],L.__data[3]=0,L.__data[4]=W.elements[3],L.__data[5]=W.elements[4],L.__data[6]=W.elements[5],L.__data[7]=0,L.__data[8]=W.elements[6],L.__data[9]=W.elements[7],L.__data[10]=W.elements[8],L.__data[11]=0):(W.toArray(L.__data,B),B+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}t.bufferSubData(t.UNIFORM_BUFFER,I,L.__data)}}}t.bindBuffer(t.UNIFORM_BUFFER,null)}function p(m,_,y,M){const b=m.value,w=_+"_"+y;if(M[w]===void 0)return typeof b=="number"||typeof b=="boolean"?M[w]=b:M[w]=b.clone(),!0;{const R=M[w];if(typeof b=="number"||typeof b=="boolean"){if(R!==b)return M[w]=b,!0}else if(R.equals(b)===!1)return R.copy(b),!0}return!1}function g(m){const _=m.uniforms;let y=0;const M=16;for(let w=0,R=_.length;w<R;w++){const S=Array.isArray(_[w])?_[w]:[_[w]];for(let E=0,L=S.length;E<L;E++){const I=S[E],U=Array.isArray(I.value)?I.value:[I.value];for(let B=0,q=U.length;B<q;B++){const W=U[B],Q=x(W),$=y%M,se=$%Q.boundary,he=$+se;y+=se,he!==0&&M-he<Q.storage&&(y+=M-he),I.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=Q.storage}}}const b=y%M;return b>0&&(y+=M-b),m.__size=y,m.__cache={},this}function x(m){const _={boundary:0,storage:0};return typeof m=="number"||typeof m=="boolean"?(_.boundary=4,_.storage=4):m.isVector2?(_.boundary=8,_.storage=8):m.isVector3||m.isColor?(_.boundary=16,_.storage=12):m.isVector4?(_.boundary=16,_.storage=16):m.isMatrix3?(_.boundary=48,_.storage=48):m.isMatrix4?(_.boundary=64,_.storage=64):m.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",m),_}function v(m){const _=m.target;_.removeEventListener("dispose",v);const y=s.indexOf(_.__bindingPointIndex);s.splice(y,1),t.deleteBuffer(r[_.id]),delete r[_.id],delete o[_.id]}function u(){for(const m in r)t.deleteBuffer(r[m]);s=[],r={},o={}}return{bind:l,update:c,dispose:u}}class qy{constructor(e={}){const{canvas:n=wv(),context:i=null,depth:r=!0,stencil:o=!1,alpha:s=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=s;const g=new Uint32Array(4),x=new Int32Array(4);let v=null,u=null;const m=[],_=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let M=!1;this._outputColorSpace=Nn;let b=0,w=0,R=null,S=-1,E=null;const L=new Xt,I=new Xt;let U=null;const B=new it(0);let q=0,W=n.width,Q=n.height,$=1,se=null,he=null;const xe=new Xt(0,0,W,Q),ke=new Xt(0,0,W,Q);let pt=!1;const Mt=new Gl;let ut=!1,te=!1;const ie=new At,ye=new G,Be=new Xt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let lt=!1;function ln(){return R===null?$:1}let N=i;function It(P,H){return n.getContext(P,H)}try{const P={alpha:!0,depth:r,stencil:o,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Sf}`),n.addEventListener("webglcontextlost",de,!1),n.addEventListener("webglcontextrestored",Se,!1),n.addEventListener("webglcontextcreationerror",ae,!1),N===null){const H="webgl2";if(N=It(H,P),N===null)throw It(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(P){throw console.error("THREE.WebGLRenderer: "+P.message),P}let je,He,Ae,Gt,Ce,tt,pn,Jt,D,C,X,ee,re,J,Ue,fe,Pe,Le,ce,ve,Ge,De,me,Je;function O(){je=new tM(N),je.init(),De=new Ny(N,je),He=new $_(N,je,e,De),Ae=new zy(N,je),He.reversedDepthBuffer&&d&&Ae.buffers.depth.setReversed(!0),Gt=new rM(N),Ce=new by,tt=new ky(N,je,Ae,Ce,He,De,Gt),pn=new Z_(y),Jt=new eM(y),D=new u1(N),me=new X_(N,D),C=new nM(N,D,Gt,me),X=new sM(N,C,D,Gt),ce=new oM(N,He,tt),fe=new j_(Ce),ee=new yy(y,pn,Jt,je,He,me,fe),re=new Vy(y,Ce),J=new Ey,Ue=new Py(je),Le=new q_(y,pn,Jt,Ae,X,p,l),Pe=new Dy(y,X,He),Je=new Wy(N,Gt,He,Ae),ve=new Y_(N,je,Gt),Ge=new iM(N,je,Gt),Gt.programs=ee.programs,y.capabilities=He,y.extensions=je,y.properties=Ce,y.renderLists=J,y.shadowMap=Pe,y.state=Ae,y.info=Gt}O();const ue=new Gy(y,N);this.xr=ue,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const P=je.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){const P=je.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(P){P!==void 0&&($=P,this.setSize(W,Q,!1))},this.getSize=function(P){return P.set(W,Q)},this.setSize=function(P,H,j=!0){if(ue.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=P,Q=H,n.width=Math.floor(P*$),n.height=Math.floor(H*$),j===!0&&(n.style.width=P+"px",n.style.height=H+"px"),this.setViewport(0,0,P,H)},this.getDrawingBufferSize=function(P){return P.set(W*$,Q*$).floor()},this.setDrawingBufferSize=function(P,H,j){W=P,Q=H,$=j,n.width=Math.floor(P*j),n.height=Math.floor(H*j),this.setViewport(0,0,P,H)},this.getCurrentViewport=function(P){return P.copy(L)},this.getViewport=function(P){return P.copy(xe)},this.setViewport=function(P,H,j,Z){P.isVector4?xe.set(P.x,P.y,P.z,P.w):xe.set(P,H,j,Z),Ae.viewport(L.copy(xe).multiplyScalar($).round())},this.getScissor=function(P){return P.copy(ke)},this.setScissor=function(P,H,j,Z){P.isVector4?ke.set(P.x,P.y,P.z,P.w):ke.set(P,H,j,Z),Ae.scissor(I.copy(ke).multiplyScalar($).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(P){Ae.setScissorTest(pt=P)},this.setOpaqueSort=function(P){se=P},this.setTransparentSort=function(P){he=P},this.getClearColor=function(P){return P.copy(Le.getClearColor())},this.setClearColor=function(){Le.setClearColor(...arguments)},this.getClearAlpha=function(){return Le.getClearAlpha()},this.setClearAlpha=function(){Le.setClearAlpha(...arguments)},this.clear=function(P=!0,H=!0,j=!0){let Z=0;if(P){let V=!1;if(R!==null){const le=R.texture.format;V=le===Pf||le===Rf||le===Cf}if(V){const le=R.texture.type,ge=le===Oi||le===po||le===Hs||le===Vs||le===Tf||le===Af,Ee=Le.getClearColor(),Me=Le.getClearAlpha(),Oe=Ee.r,Ve=Ee.g,Ne=Ee.b;ge?(g[0]=Oe,g[1]=Ve,g[2]=Ne,g[3]=Me,N.clearBufferuiv(N.COLOR,0,g)):(x[0]=Oe,x[1]=Ve,x[2]=Ne,x[3]=Me,N.clearBufferiv(N.COLOR,0,x))}else Z|=N.COLOR_BUFFER_BIT}H&&(Z|=N.DEPTH_BUFFER_BIT),j&&(Z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",de,!1),n.removeEventListener("webglcontextrestored",Se,!1),n.removeEventListener("webglcontextcreationerror",ae,!1),Le.dispose(),J.dispose(),Ue.dispose(),Ce.dispose(),pn.dispose(),Jt.dispose(),X.dispose(),me.dispose(),Je.dispose(),ee.dispose(),ue.dispose(),ue.removeEventListener("sessionstart",Ei),ue.removeEventListener("sessionend",Dh),kr.stop()};function de(P){P.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),M=!0}function Se(){console.log("THREE.WebGLRenderer: Context Restored."),M=!1;const P=Gt.autoReset,H=Pe.enabled,j=Pe.autoUpdate,Z=Pe.needsUpdate,V=Pe.type;O(),Gt.autoReset=P,Pe.enabled=H,Pe.autoUpdate=j,Pe.needsUpdate=Z,Pe.type=V}function ae(P){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function ne(P){const H=P.target;H.removeEventListener("dispose",ne),Te(H)}function Te(P){$e(P),Ce.remove(P)}function $e(P){const H=Ce.get(P).programs;H!==void 0&&(H.forEach(function(j){ee.releaseProgram(j)}),P.isShaderMaterial&&ee.releaseShaderCache(P))}this.renderBufferDirect=function(P,H,j,Z,V,le){H===null&&(H=Re);const ge=V.isMesh&&V.matrixWorld.determinant()<0,Ee=hg(P,H,j,Z,V);Ae.setMaterial(Z,ge);let Me=j.index,Oe=1;if(Z.wireframe===!0){if(Me=C.getWireframeAttribute(j),Me===void 0)return;Oe=2}const Ve=j.drawRange,Ne=j.attributes.position;let ft=Ve.start*Oe,Ct=(Ve.start+Ve.count)*Oe;le!==null&&(ft=Math.max(ft,le.start*Oe),Ct=Math.min(Ct,(le.start+le.count)*Oe)),Me!==null?(ft=Math.max(ft,0),Ct=Math.min(Ct,Me.count)):Ne!=null&&(ft=Math.max(ft,0),Ct=Math.min(Ct,Ne.count));const Wt=Ct-ft;if(Wt<0||Wt===1/0)return;me.setup(V,Z,Ee,j,Me);let Ot,Lt=ve;if(Me!==null&&(Ot=D.get(Me),Lt=Ge,Lt.setIndex(Ot)),V.isMesh)Z.wireframe===!0?(Ae.setLineWidth(Z.wireframeLinewidth*ln()),Lt.setMode(N.LINES)):Lt.setMode(N.TRIANGLES);else if(V.isLine){let Fe=Z.linewidth;Fe===void 0&&(Fe=1),Ae.setLineWidth(Fe*ln()),V.isLineSegments?Lt.setMode(N.LINES):V.isLineLoop?Lt.setMode(N.LINE_LOOP):Lt.setMode(N.LINE_STRIP)}else V.isPoints?Lt.setMode(N.POINTS):V.isSprite&&Lt.setMode(N.TRIANGLES);if(V.isBatchedMesh)if(V._multiDrawInstances!==null)Ys("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Lt.renderMultiDrawInstances(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount,V._multiDrawInstances);else if(je.get("WEBGL_multi_draw"))Lt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const Fe=V._multiDrawStarts,Ht=V._multiDrawCounts,vt=V._multiDrawCount,On=Me?D.get(Me).bytesPerElement:1,xo=Ce.get(Z).currentProgram.getUniforms();for(let Bn=0;Bn<vt;Bn++)xo.setValue(N,"_gl_DrawID",Bn),Lt.render(Fe[Bn]/On,Ht[Bn])}else if(V.isInstancedMesh)Lt.renderInstances(ft,Wt,V.count);else if(j.isInstancedBufferGeometry){const Fe=j._maxInstanceCount!==void 0?j._maxInstanceCount:1/0,Ht=Math.min(j.instanceCount,Fe);Lt.renderInstances(ft,Wt,Ht)}else Lt.render(ft,Wt)};function Ut(P,H,j){P.transparent===!0&&P.side===Ii&&P.forceSinglePass===!1?(P.side=Fn,P.needsUpdate=!0,va(P,H,j),P.side=Rr,P.needsUpdate=!0,va(P,H,j),P.side=Ii):va(P,H,j)}this.compile=function(P,H,j=null){j===null&&(j=P),u=Ue.get(j),u.init(H),_.push(u),j.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),P!==j&&P.traverseVisible(function(V){V.isLight&&V.layers.test(H.layers)&&(u.pushLight(V),V.castShadow&&u.pushShadow(V))}),u.setupLights();const Z=new Set;return P.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const le=V.material;if(le)if(Array.isArray(le))for(let ge=0;ge<le.length;ge++){const Ee=le[ge];Ut(Ee,j,V),Z.add(Ee)}else Ut(le,j,V),Z.add(le)}),u=_.pop(),Z},this.compileAsync=function(P,H,j=null){const Z=this.compile(P,H,j);return new Promise(V=>{function le(){if(Z.forEach(function(ge){Ce.get(ge).currentProgram.isReady()&&Z.delete(ge)}),Z.size===0){V(P);return}setTimeout(le,10)}je.get("KHR_parallel_shader_compile")!==null?le():setTimeout(le,10)})};let bt=null;function Hi(P){bt&&bt(P)}function Ei(){kr.stop()}function Dh(){kr.start()}const kr=new rm;kr.setAnimationLoop(Hi),typeof self<"u"&&kr.setContext(self),this.setAnimationLoop=function(P){bt=P,ue.setAnimationLoop(P),P===null?kr.stop():kr.start()},ue.addEventListener("sessionstart",Ei),ue.addEventListener("sessionend",Dh),this.render=function(P,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(M===!0)return;if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ue.enabled===!0&&ue.isPresenting===!0&&(ue.cameraAutoUpdate===!0&&ue.updateCamera(H),H=ue.getCamera()),P.isScene===!0&&P.onBeforeRender(y,P,H,R),u=Ue.get(P,_.length),u.init(H),_.push(u),ie.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Mt.setFromProjectionMatrix(ie,zi,H.reversedDepth),te=this.localClippingEnabled,ut=fe.init(this.clippingPlanes,te),v=J.get(P,m.length),v.init(),m.push(v),ue.enabled===!0&&ue.isPresenting===!0){const le=y.xr.getDepthSensingMesh();le!==null&&lc(le,H,-1/0,y.sortObjects)}lc(P,H,0,y.sortObjects),v.finish(),y.sortObjects===!0&&v.sort(se,he),lt=ue.enabled===!1||ue.isPresenting===!1||ue.hasDepthSensing()===!1,lt&&Le.addToRenderList(v,P),this.info.render.frame++,ut===!0&&fe.beginShadows();const j=u.state.shadowsArray;Pe.render(j,P,H),ut===!0&&fe.endShadows(),this.info.autoReset===!0&&this.info.reset();const Z=v.opaque,V=v.transmissive;if(u.setupLights(),H.isArrayCamera){const le=H.cameras;if(V.length>0)for(let ge=0,Ee=le.length;ge<Ee;ge++){const Me=le[ge];zh(Z,V,P,Me)}lt&&Le.render(P);for(let ge=0,Ee=le.length;ge<Ee;ge++){const Me=le[ge];Uh(v,P,Me,Me.viewport)}}else V.length>0&&zh(Z,V,P,H),lt&&Le.render(P),Uh(v,P,H);R!==null&&w===0&&(tt.updateMultisampleRenderTarget(R),tt.updateRenderTargetMipmap(R)),P.isScene===!0&&P.onAfterRender(y,P,H),me.resetDefaultState(),S=-1,E=null,_.pop(),_.length>0?(u=_[_.length-1],ut===!0&&fe.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function lc(P,H,j,Z){if(P.visible===!1)return;if(P.layers.test(H.layers)){if(P.isGroup)j=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(H);else if(P.isLight)u.pushLight(P),P.castShadow&&u.pushShadow(P);else if(P.isSprite){if(!P.frustumCulled||Mt.intersectsSprite(P)){Z&&Be.setFromMatrixPosition(P.matrixWorld).applyMatrix4(ie);const ge=X.update(P),Ee=P.material;Ee.visible&&v.push(P,ge,Ee,j,Be.z,null)}}else if((P.isMesh||P.isLine||P.isPoints)&&(!P.frustumCulled||Mt.intersectsObject(P))){const ge=X.update(P),Ee=P.material;if(Z&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),Be.copy(P.boundingSphere.center)):(ge.boundingSphere===null&&ge.computeBoundingSphere(),Be.copy(ge.boundingSphere.center)),Be.applyMatrix4(P.matrixWorld).applyMatrix4(ie)),Array.isArray(Ee)){const Me=ge.groups;for(let Oe=0,Ve=Me.length;Oe<Ve;Oe++){const Ne=Me[Oe],ft=Ee[Ne.materialIndex];ft&&ft.visible&&v.push(P,ge,ft,j,Be.z,Ne)}}else Ee.visible&&v.push(P,ge,Ee,j,Be.z,null)}}const le=P.children;for(let ge=0,Ee=le.length;ge<Ee;ge++)lc(le[ge],H,j,Z)}function Uh(P,H,j,Z){const V=P.opaque,le=P.transmissive,ge=P.transparent;u.setupLightsView(j),ut===!0&&fe.setGlobalState(y.clippingPlanes,j),Z&&Ae.viewport(L.copy(Z)),V.length>0&&ga(V,H,j),le.length>0&&ga(le,H,j),ge.length>0&&ga(ge,H,j),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function zh(P,H,j,Z){if((j.isScene===!0?j.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[Z.id]===void 0&&(u.state.transmissionRenderTarget[Z.id]=new Pr(1,1,{generateMipmaps:!0,type:je.has("EXT_color_buffer_half_float")||je.has("EXT_color_buffer_float")?oa:Oi,minFilter:ao,samples:4,stencilBuffer:o,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:_t.workingColorSpace}));const le=u.state.transmissionRenderTarget[Z.id],ge=Z.viewport||L;le.setSize(ge.z*y.transmissionResolutionScale,ge.w*y.transmissionResolutionScale);const Ee=y.getRenderTarget(),Me=y.getActiveCubeFace(),Oe=y.getActiveMipmapLevel();y.setRenderTarget(le),y.getClearColor(B),q=y.getClearAlpha(),q<1&&y.setClearColor(16777215,.5),y.clear(),lt&&Le.render(j);const Ve=y.toneMapping;y.toneMapping=wr;const Ne=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),u.setupLightsView(Z),ut===!0&&fe.setGlobalState(y.clippingPlanes,Z),ga(P,j,Z),tt.updateMultisampleRenderTarget(le),tt.updateRenderTargetMipmap(le),je.has("WEBGL_multisampled_render_to_texture")===!1){let ft=!1;for(let Ct=0,Wt=H.length;Ct<Wt;Ct++){const Ot=H[Ct],Lt=Ot.object,Fe=Ot.geometry,Ht=Ot.material,vt=Ot.group;if(Ht.side===Ii&&Lt.layers.test(Z.layers)){const On=Ht.side;Ht.side=Fn,Ht.needsUpdate=!0,kh(Lt,j,Z,Fe,Ht,vt),Ht.side=On,Ht.needsUpdate=!0,ft=!0}}ft===!0&&(tt.updateMultisampleRenderTarget(le),tt.updateRenderTargetMipmap(le))}y.setRenderTarget(Ee,Me,Oe),y.setClearColor(B,q),Ne!==void 0&&(Z.viewport=Ne),y.toneMapping=Ve}function ga(P,H,j){const Z=H.isScene===!0?H.overrideMaterial:null;for(let V=0,le=P.length;V<le;V++){const ge=P[V],Ee=ge.object,Me=ge.geometry,Oe=ge.group;let Ve=ge.material;Ve.allowOverride===!0&&Z!==null&&(Ve=Z),Ee.layers.test(j.layers)&&kh(Ee,H,j,Me,Ve,Oe)}}function kh(P,H,j,Z,V,le){P.onBeforeRender(y,H,j,Z,V,le),P.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),V.onBeforeRender(y,H,j,Z,P,le),V.transparent===!0&&V.side===Ii&&V.forceSinglePass===!1?(V.side=Fn,V.needsUpdate=!0,y.renderBufferDirect(j,H,Z,V,P,le),V.side=Rr,V.needsUpdate=!0,y.renderBufferDirect(j,H,Z,V,P,le),V.side=Ii):y.renderBufferDirect(j,H,Z,V,P,le),P.onAfterRender(y,H,j,Z,V,le)}function va(P,H,j){H.isScene!==!0&&(H=Re);const Z=Ce.get(P),V=u.state.lights,le=u.state.shadowsArray,ge=V.state.version,Ee=ee.getParameters(P,V.state,le,H,j),Me=ee.getProgramCacheKey(Ee);let Oe=Z.programs;Z.environment=P.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(P.isMeshStandardMaterial?Jt:pn).get(P.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&P.envMap===null?H.environmentRotation:P.envMapRotation,Oe===void 0&&(P.addEventListener("dispose",ne),Oe=new Map,Z.programs=Oe);let Ve=Oe.get(Me);if(Ve!==void 0){if(Z.currentProgram===Ve&&Z.lightsStateVersion===ge)return Fh(P,Ee),Ve}else Ee.uniforms=ee.getUniforms(P),P.onBeforeCompile(Ee,y),Ve=ee.acquireProgram(Ee,Me),Oe.set(Me,Ve),Z.uniforms=Ee.uniforms;const Ne=Z.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ne.clippingPlanes=fe.uniform),Fh(P,Ee),Z.needsLights=pg(P),Z.lightsStateVersion=ge,Z.needsLights&&(Ne.ambientLightColor.value=V.state.ambient,Ne.lightProbe.value=V.state.probe,Ne.directionalLights.value=V.state.directional,Ne.directionalLightShadows.value=V.state.directionalShadow,Ne.spotLights.value=V.state.spot,Ne.spotLightShadows.value=V.state.spotShadow,Ne.rectAreaLights.value=V.state.rectArea,Ne.ltc_1.value=V.state.rectAreaLTC1,Ne.ltc_2.value=V.state.rectAreaLTC2,Ne.pointLights.value=V.state.point,Ne.pointLightShadows.value=V.state.pointShadow,Ne.hemisphereLights.value=V.state.hemi,Ne.directionalShadowMap.value=V.state.directionalShadowMap,Ne.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ne.spotShadowMap.value=V.state.spotShadowMap,Ne.spotLightMatrix.value=V.state.spotLightMatrix,Ne.spotLightMap.value=V.state.spotLightMap,Ne.pointShadowMap.value=V.state.pointShadowMap,Ne.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=Ve,Z.uniformsList=null,Ve}function Nh(P){if(P.uniformsList===null){const H=P.currentProgram.getUniforms();P.uniformsList=Za.seqWithValue(H.seq,P.uniforms)}return P.uniformsList}function Fh(P,H){const j=Ce.get(P);j.outputColorSpace=H.outputColorSpace,j.batching=H.batching,j.batchingColor=H.batchingColor,j.instancing=H.instancing,j.instancingColor=H.instancingColor,j.instancingMorph=H.instancingMorph,j.skinning=H.skinning,j.morphTargets=H.morphTargets,j.morphNormals=H.morphNormals,j.morphColors=H.morphColors,j.morphTargetsCount=H.morphTargetsCount,j.numClippingPlanes=H.numClippingPlanes,j.numIntersection=H.numClipIntersection,j.vertexAlphas=H.vertexAlphas,j.vertexTangents=H.vertexTangents,j.toneMapping=H.toneMapping}function hg(P,H,j,Z,V){H.isScene!==!0&&(H=Re),tt.resetTextureUnits();const le=H.fog,ge=Z.isMeshStandardMaterial?H.environment:null,Ee=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Jo,Me=(Z.isMeshStandardMaterial?Jt:pn).get(Z.envMap||ge),Oe=Z.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,Ve=!!j.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Ne=!!j.morphAttributes.position,ft=!!j.morphAttributes.normal,Ct=!!j.morphAttributes.color;let Wt=wr;Z.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(Wt=y.toneMapping);const Ot=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,Lt=Ot!==void 0?Ot.length:0,Fe=Ce.get(Z),Ht=u.state.lights;if(ut===!0&&(te===!0||P!==E)){const Pn=P===E&&Z.id===S;fe.setState(Z,P,Pn)}let vt=!1;Z.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==Ht.state.version||Fe.outputColorSpace!==Ee||V.isBatchedMesh&&Fe.batching===!1||!V.isBatchedMesh&&Fe.batching===!0||V.isBatchedMesh&&Fe.batchingColor===!0&&V.colorTexture===null||V.isBatchedMesh&&Fe.batchingColor===!1&&V.colorTexture!==null||V.isInstancedMesh&&Fe.instancing===!1||!V.isInstancedMesh&&Fe.instancing===!0||V.isSkinnedMesh&&Fe.skinning===!1||!V.isSkinnedMesh&&Fe.skinning===!0||V.isInstancedMesh&&Fe.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Fe.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Fe.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Fe.instancingMorph===!1&&V.morphTexture!==null||Fe.envMap!==Me||Z.fog===!0&&Fe.fog!==le||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==fe.numPlanes||Fe.numIntersection!==fe.numIntersection)||Fe.vertexAlphas!==Oe||Fe.vertexTangents!==Ve||Fe.morphTargets!==Ne||Fe.morphNormals!==ft||Fe.morphColors!==Ct||Fe.toneMapping!==Wt||Fe.morphTargetsCount!==Lt)&&(vt=!0):(vt=!0,Fe.__version=Z.version);let On=Fe.currentProgram;vt===!0&&(On=va(Z,H,V));let xo=!1,Bn=!1,gs=!1;const Vt=On.getUniforms(),jn=Fe.uniforms;if(Ae.useProgram(On.program)&&(xo=!0,Bn=!0,gs=!0),Z.id!==S&&(S=Z.id,Bn=!0),xo||E!==P){Ae.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),Vt.setValue(N,"projectionMatrix",P.projectionMatrix),Vt.setValue(N,"viewMatrix",P.matrixWorldInverse);const kn=Vt.map.cameraPosition;kn!==void 0&&kn.setValue(N,ye.setFromMatrixPosition(P.matrixWorld)),He.logarithmicDepthBuffer&&Vt.setValue(N,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Vt.setValue(N,"isOrthographic",P.isOrthographicCamera===!0),E!==P&&(E=P,Bn=!0,gs=!0)}if(V.isSkinnedMesh){Vt.setOptional(N,V,"bindMatrix"),Vt.setOptional(N,V,"bindMatrixInverse");const Pn=V.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Vt.setValue(N,"boneTexture",Pn.boneTexture,tt))}V.isBatchedMesh&&(Vt.setOptional(N,V,"batchingTexture"),Vt.setValue(N,"batchingTexture",V._matricesTexture,tt),Vt.setOptional(N,V,"batchingIdTexture"),Vt.setValue(N,"batchingIdTexture",V._indirectTexture,tt),Vt.setOptional(N,V,"batchingColorTexture"),V._colorsTexture!==null&&Vt.setValue(N,"batchingColorTexture",V._colorsTexture,tt));const Zn=j.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&ce.update(V,j,On),(Bn||Fe.receiveShadow!==V.receiveShadow)&&(Fe.receiveShadow=V.receiveShadow,Vt.setValue(N,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(jn.envMap.value=Me,jn.flipEnvMap.value=Me.isCubeTexture&&Me.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(jn.envMapIntensity.value=H.environmentIntensity),Bn&&(Vt.setValue(N,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&dg(jn,gs),le&&Z.fog===!0&&re.refreshFogUniforms(jn,le),re.refreshMaterialUniforms(jn,Z,$,Q,u.state.transmissionRenderTarget[P.id]),Za.upload(N,Nh(Fe),jn,tt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Za.upload(N,Nh(Fe),jn,tt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Vt.setValue(N,"center",V.center),Vt.setValue(N,"modelViewMatrix",V.modelViewMatrix),Vt.setValue(N,"normalMatrix",V.normalMatrix),Vt.setValue(N,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){const Pn=Z.uniformsGroups;for(let kn=0,cc=Pn.length;kn<cc;kn++){const Nr=Pn[kn];Je.update(Nr,On),Je.bind(Nr,On)}}return On}function dg(P,H){P.ambientLightColor.needsUpdate=H,P.lightProbe.needsUpdate=H,P.directionalLights.needsUpdate=H,P.directionalLightShadows.needsUpdate=H,P.pointLights.needsUpdate=H,P.pointLightShadows.needsUpdate=H,P.spotLights.needsUpdate=H,P.spotLightShadows.needsUpdate=H,P.rectAreaLights.needsUpdate=H,P.hemisphereLights.needsUpdate=H}function pg(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(P,H,j){const Z=Ce.get(P);Z.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Ce.get(P.texture).__webglTexture=H,Ce.get(P.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:j,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,H){const j=Ce.get(P);j.__webglFramebuffer=H,j.__useDefaultFramebuffer=H===void 0};const mg=N.createFramebuffer();this.setRenderTarget=function(P,H=0,j=0){R=P,b=H,w=j;let Z=!0,V=null,le=!1,ge=!1;if(P){const Me=Ce.get(P);if(Me.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(N.FRAMEBUFFER,null),Z=!1;else if(Me.__webglFramebuffer===void 0)tt.setupRenderTarget(P);else if(Me.__hasExternalTextures)tt.rebindTextures(P,Ce.get(P.texture).__webglTexture,Ce.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){const Ne=P.depthTexture;if(Me.__boundDepthTexture!==Ne){if(Ne!==null&&Ce.has(Ne)&&(P.width!==Ne.image.width||P.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");tt.setupDepthRenderbuffer(P)}}const Oe=P.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(ge=!0);const Ve=Ce.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ve[H])?V=Ve[H][j]:V=Ve[H],le=!0):P.samples>0&&tt.useMultisampledRTT(P)===!1?V=Ce.get(P).__webglMultisampledFramebuffer:Array.isArray(Ve)?V=Ve[j]:V=Ve,L.copy(P.viewport),I.copy(P.scissor),U=P.scissorTest}else L.copy(xe).multiplyScalar($).floor(),I.copy(ke).multiplyScalar($).floor(),U=pt;if(j!==0&&(V=mg),Ae.bindFramebuffer(N.FRAMEBUFFER,V)&&Z&&Ae.drawBuffers(P,V),Ae.viewport(L),Ae.scissor(I),Ae.setScissorTest(U),le){const Me=Ce.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+H,Me.__webglTexture,j)}else if(ge){const Me=H;for(let Oe=0;Oe<P.textures.length;Oe++){const Ve=Ce.get(P.textures[Oe]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+Oe,Ve.__webglTexture,j,Me)}}else if(P!==null&&j!==0){const Me=Ce.get(P.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Me.__webglTexture,j)}S=-1},this.readRenderTargetPixels=function(P,H,j,Z,V,le,ge,Ee=0){if(!(P&&P.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me){Ae.bindFramebuffer(N.FRAMEBUFFER,Me);try{const Oe=P.textures[Ee],Ve=Oe.format,Ne=Oe.type;if(!He.textureFormatReadable(Ve)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!He.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=P.width-Z&&j>=0&&j<=P.height-V&&(P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),N.readPixels(H,j,Z,V,De.convert(Ve),De.convert(Ne),le))}finally{const Oe=R!==null?Ce.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(P,H,j,Z,V,le,ge,Ee=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ce.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&ge!==void 0&&(Me=Me[ge]),Me)if(H>=0&&H<=P.width-Z&&j>=0&&j<=P.height-V){Ae.bindFramebuffer(N.FRAMEBUFFER,Me);const Oe=P.textures[Ee],Ve=Oe.format,Ne=Oe.type;if(!He.textureFormatReadable(Ve))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!He.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ft=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ft),N.bufferData(N.PIXEL_PACK_BUFFER,le.byteLength,N.STREAM_READ),P.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+Ee),N.readPixels(H,j,Z,V,De.convert(Ve),De.convert(Ne),0);const Ct=R!==null?Ce.get(R).__webglFramebuffer:null;Ae.bindFramebuffer(N.FRAMEBUFFER,Ct);const Wt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Tv(N,Wt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ft),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,le),N.deleteBuffer(ft),N.deleteSync(Wt),le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,H=null,j=0){const Z=Math.pow(2,-j),V=Math.floor(P.image.width*Z),le=Math.floor(P.image.height*Z),ge=H!==null?H.x:0,Ee=H!==null?H.y:0;tt.setTexture2D(P,0),N.copyTexSubImage2D(N.TEXTURE_2D,j,0,0,ge,Ee,V,le),Ae.unbindTexture()};const gg=N.createFramebuffer(),vg=N.createFramebuffer();this.copyTextureToTexture=function(P,H,j=null,Z=null,V=0,le=null){le===null&&(V!==0?(Ys("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),le=V,V=0):le=0);let ge,Ee,Me,Oe,Ve,Ne,ft,Ct,Wt;const Ot=P.isCompressedTexture?P.mipmaps[le]:P.image;if(j!==null)ge=j.max.x-j.min.x,Ee=j.max.y-j.min.y,Me=j.isBox3?j.max.z-j.min.z:1,Oe=j.min.x,Ve=j.min.y,Ne=j.isBox3?j.min.z:0;else{const Zn=Math.pow(2,-V);ge=Math.floor(Ot.width*Zn),Ee=Math.floor(Ot.height*Zn),P.isDataArrayTexture?Me=Ot.depth:P.isData3DTexture?Me=Math.floor(Ot.depth*Zn):Me=1,Oe=0,Ve=0,Ne=0}Z!==null?(ft=Z.x,Ct=Z.y,Wt=Z.z):(ft=0,Ct=0,Wt=0);const Lt=De.convert(H.format),Fe=De.convert(H.type);let Ht;H.isData3DTexture?(tt.setTexture3D(H,0),Ht=N.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(tt.setTexture2DArray(H,0),Ht=N.TEXTURE_2D_ARRAY):(tt.setTexture2D(H,0),Ht=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,H.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,H.unpackAlignment);const vt=N.getParameter(N.UNPACK_ROW_LENGTH),On=N.getParameter(N.UNPACK_IMAGE_HEIGHT),xo=N.getParameter(N.UNPACK_SKIP_PIXELS),Bn=N.getParameter(N.UNPACK_SKIP_ROWS),gs=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ot.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ot.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,Oe),N.pixelStorei(N.UNPACK_SKIP_ROWS,Ve),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ne);const Vt=P.isDataArrayTexture||P.isData3DTexture,jn=H.isDataArrayTexture||H.isData3DTexture;if(P.isDepthTexture){const Zn=Ce.get(P),Pn=Ce.get(H),kn=Ce.get(Zn.__renderTarget),cc=Ce.get(Pn.__renderTarget);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,kn.__webglFramebuffer),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,cc.__webglFramebuffer);for(let Nr=0;Nr<Me;Nr++)Vt&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(P).__webglTexture,V,Ne+Nr),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ce.get(H).__webglTexture,le,Wt+Nr)),N.blitFramebuffer(Oe,Ve,ge,Ee,ft,Ct,ge,Ee,N.DEPTH_BUFFER_BIT,N.NEAREST);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(V!==0||P.isRenderTargetTexture||Ce.has(P)){const Zn=Ce.get(P),Pn=Ce.get(H);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,gg),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,vg);for(let kn=0;kn<Me;kn++)Vt?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Zn.__webglTexture,V,Ne+kn):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Zn.__webglTexture,V),jn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pn.__webglTexture,le,Wt+kn):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,Pn.__webglTexture,le),V!==0?N.blitFramebuffer(Oe,Ve,ge,Ee,ft,Ct,ge,Ee,N.COLOR_BUFFER_BIT,N.NEAREST):jn?N.copyTexSubImage3D(Ht,le,ft,Ct,Wt+kn,Oe,Ve,ge,Ee):N.copyTexSubImage2D(Ht,le,ft,Ct,Oe,Ve,ge,Ee);Ae.bindFramebuffer(N.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else jn?P.isDataTexture||P.isData3DTexture?N.texSubImage3D(Ht,le,ft,Ct,Wt,ge,Ee,Me,Lt,Fe,Ot.data):H.isCompressedArrayTexture?N.compressedTexSubImage3D(Ht,le,ft,Ct,Wt,ge,Ee,Me,Lt,Ot.data):N.texSubImage3D(Ht,le,ft,Ct,Wt,ge,Ee,Me,Lt,Fe,Ot):P.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,le,ft,Ct,ge,Ee,Lt,Fe,Ot.data):P.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,le,ft,Ct,Ot.width,Ot.height,Lt,Ot.data):N.texSubImage2D(N.TEXTURE_2D,le,ft,Ct,ge,Ee,Lt,Fe,Ot);N.pixelStorei(N.UNPACK_ROW_LENGTH,vt),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,On),N.pixelStorei(N.UNPACK_SKIP_PIXELS,xo),N.pixelStorei(N.UNPACK_SKIP_ROWS,Bn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,gs),le===0&&H.generateMipmaps&&N.generateMipmap(Ht),Ae.unbindTexture()},this.initRenderTarget=function(P){Ce.get(P).__webglFramebuffer===void 0&&tt.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?tt.setTextureCube(P,0):P.isData3DTexture?tt.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?tt.setTexture2DArray(P,0):tt.setTexture2D(P,0),Ae.unbindTexture()},this.resetState=function(){b=0,w=0,R=null,Ae.reset(),me.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=_t._getDrawingBufferColorSpace(e),n.unpackColorSpace=_t._getUnpackColorSpace()}}function Xy(t,e,n){const i=t.clone(),r=e.clone().multiplyScalar(-Math.max(0,t.max.y+4)/e.y);return i.union(t.clone().translate(r)).expandByScalar(n)}function Hd(t,e,n,i){const r=t.min,o=t.max,s=new G;let a=n,l=i,c=0,h=0;for(const f of[r.x,o.x])for(const d of[r.y,o.y])for(const p of[r.z,o.z]){if(s.set(f,d,p).applyMatrix4(e.matrixWorldInverse),s.z>=-e.near)return;s.applyMatrix4(e.projectionMatrix);const g=(s.x+1)*n/2,x=(s.y+1)*i/2;a=Math.min(a,Math.floor(g)-2),l=Math.min(l,Math.floor(x)-2),c=Math.max(c,Math.ceil(g)+2),h=Math.max(h,Math.ceil(x)+2)}return a=Math.max(0,a),l=Math.max(0,l),{x:a,y:l,w:Math.max(0,Math.min(n,c)-a),h:Math.max(0,Math.min(i,h)-l)}}const Yy=["Южный склад","Северный склад","Брод З","Мост","Брод В"],cm=[[0,5],[0,6],[1,7],[1,8],[5,2],[5,3],[6,3],[6,4],[7,3],[7,4],[8,2],[8,3]],um=["Южный штаб","Северный штаб","Западный плацдарм","Центральный узел","Восточный плацдарм","Южный арсенал · боеприпасы","Южный парк · топливо","Северный арсенал · боеприпасы","Северный парк · топливо"],$y=cm.map(([t,e])=>[t,e]),en={frontier:Vd("frontier",256,152),district:Vd("district",320,192),farmland:Wd("farmland",120,72),railway:Wd("railway",144,84),crossing:{id:"crossing",name:"Переправа",extent:36,bound:35,fog:96,span:128,base:30,hub:15,river:!0,crossings:[-23,0,23],bridges:[0],allies:0,roads:[[0,-50,0,50],[-50,-5,50,-5],[-50,5,50,5]],villages:[],sites:Yy},valley:{id:"valley",name:"Речная долина",extent:72,bound:71,fog:192,span:192,base:64,hub:48,river:!0,crossings:[-42,0,42],bridges:[-42,42],allies:0,roads:[[0,-70,0,70],[-42,-64,-42,64],[42,-64,42,64],[-66,22,66,22],[-66,-22,66,-22],[-58,46,58,46],[-58,-46,58,-46]],villages:[[-24,32],[25,32],[-56,-32],[24,-30],[56,32],[-22,-54]],sites:["Южный склад","Северный склад","Западный мост","Центральный брод","Восточный мост"]},forest:{id:"forest",name:"Лесной узел",extent:96,bound:95,fog:256,span:256,base:88,hub:70,river:!1,crossings:[-52,0,52],bridges:[],allies:2,roads:[[0,-92,0,92],[-52,-84,-52,84],[52,-84,52,84],[-90,0,90,0],[-86,36,86,36],[-86,-36,86,-36],[-76,62,76,62],[-76,-62,76,-62]],villages:[[-22,20],[23,-20],[-70,46],[70,-46],[-25,-50],[25,50],[-68,-24],[67,24]],sites:["Южный склад","Северный склад","Западный узел","Перекрёсток","Восточный узел"]}};function jy(t,e,n){const i=[{x:0,z:e,resource:"manpower"},{x:0,z:-e,resource:"manpower"},{x:-n,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:n,z:0,resource:"victory"}],r=um.slice(0,5),o=[],s=Math.round(t*.38),a=[-2*s,-s,0,s,2*s],l=[2*s,s,-s,-2*s],c=["Южный тыл","Южный рубеж","Северный рубеж","Северный тыл"],h=["дальний запад","запад","центр","восток","дальний восток"];l.forEach((f,d)=>a.forEach((p,g)=>{const x=(g+(d===1||d===2?1:0))%2===0?"ammo":"fuel";i.push({x:p,z:f,resource:x}),r.push(c[d]+" · "+h[g]+" · "+(x==="ammo"?"боеприпасы":"топливо")),g>0&&o.push([5+d*5+g-1,5+d*5+g])}));for(const f of[1,2,3])o.push([0,5+f],[1,20+f]);for(let f=0;f<5;f++){o.push([5+f,10+f],[15+f,20+f]);const d=f<2?2:f===2?3:4;o.push([10+f,d],[15+f,d])}return{sectors:i,sites:r,links:o}}function Vd(t,e,n){const i=t==="frontier",r=e-40,o=i?120:152,s=[[-36,34],[36,-34],[-n-24,38],[n+24,-38],[-n+24,-42],[n-24,42],[-56,r-12],[56,-r+12],[-112,o+34],[112,-o-34],[-38,o-34],[38,-o+34],[n+24,o],[-n-24,-o]];i||s.push([-248,220],[248,-220],[-136,-230],[136,230]);const a=jy(e,r,n);return{id:t,name:i?"Широкая долина":"Пограничный округ",extent:e,bound:e-1,fog:i?640:768,span:i?640:768,base:e-18,hub:r,river:i,maxZoom:i?180:220,crossings:[-n,0,n],bridges:i?[-n,n]:[],allies:2,roads:[[0,-e+12,0,e-12],[-n,-r,-n,r],[n,-r,n,r],[-e+18,o,e-18,o],[-e+18,-o,e-18,-o],[-n,0,n,0],[-84,-r,-84,r],[84,-r,84,r],[0,r,-n,o],[0,r,n,o],[0,-r,-n,-o],[0,-r,n,-o],[-n,o,-84,0],[n,-o,84,0]],villages:s,sites:a.sites,sectors:a.sectors,links:a.links,sectorScale:.2,description:i?"Огромная карта 512 × 512 м: два моста, центральный брод, 14 поселений, поля и три направления наступления. 25 связанных секторов, равномерные тыловые и передовые рубежи; дальние маршруты делают транспорт особенно полезным.":"Огромная карта 640 × 640 м: 18 поселений, лесополосы, диагональные дороги и широкие обходы без реки. 25 связанных секторов: четыре ресурсных рубежа и три передовые позиции."}}function Wd(t,e,n){const i=e-24,r=e===120?52:68;return{id:t,name:t==="farmland"?"Поля и переправы":"Железнодорожный район",extent:e,bound:e-1,fog:e===120?320:384,span:e===120?320:384,base:e-10,hub:i,river:t==="farmland",crossings:[-n,0,n],bridges:t==="farmland"?[-n,n]:[],allies:2,roads:[[0,-e+8,0,e-8],[-n,-i,-n,i],[n,-i,n,i],[-e+10,r,e-10,r],[-e+10,-r,e-10,-r],[-n,0,n,0],[-40,i,-40,-i],[40,i,40,-i]],villages:[[-24,22],[24,-22],[-n-15,r],[n+15,-r],[-n+20,-r],[n-20,r],[-22,i-7],[22,-i+7],[-n-15,-22],[n+15,22]],sites:["Южный штаб","Северный штаб","Западная позиция","Центральная позиция","Восточная позиция","Южный арсенал · боеприпасы","Южная база · топливо","Северный арсенал · боеприпасы","Северная база · топливо"],sectors:[{x:0,z:i,resource:"manpower"},{x:0,z:-i,resource:"manpower"},{x:-n,z:0,resource:"victory"},{x:0,z:0,resource:"victory"},{x:n,z:0,resource:"victory"},{x:-40,z:r,resource:"ammo"},{x:40,z:r,resource:"fuel"},{x:40,z:-r,resource:"ammo"},{x:-40,z:-r,resource:"fuel"}],links:cm.map(([o,s])=>[o,s]),description:t==="farmland"?"Карта 240 × 240 м: поля, сады, деревни, два моста и брод.":"Карта 288 × 288 м: железнодорожный двор, кварталы у складов и лесные обходы."}}const fm=new WeakMap,Xe=t=>fm.get(t)??en.crossing;function es(t,e){return fm.set(t,typeof e=="string"?en[e]:e),t}const vo=(t,e)=>es(e,Xe(t)),Zy=t=>[{x:0,z:t.base},{x:0,z:-t.base}];class Ky{items=[];serial=0;get length(){return this.items.length}less(e,n){return e.value.f<n.value.f||e.value.f===n.value.f&&e.serial<n.serial}push(e){const n={value:e,serial:this.serial++},i=this.items;let r=i.length;for(i.push(n);r>0;){const o=r-1>>1;if(!this.less(n,i[o]))break;i[r]=i[o],r=o}i[r]=n}pop(){const e=this.items,n=e[0],i=e.pop();if(e.length){let r=0;for(;r*2+1<e.length;){let o=r*2+1;if(o+1<e.length&&this.less(e[o+1],e[o])&&o++,!this.less(e[o],i))break;e[r]=e[o],r=o}e[r]=i}return n.value}}const F=(t,e)=>({x:t,z:e}),T=(t,e)=>Math.hypot(t.x-e.x,t.z-e.z);function Ie(t,e){return Math.min(1,Math.max(0,(Math.abs(e)-3)/7))*(.55*Math.sin(t*.19)*Math.sin(e*.22)+2*Math.exp(-((t+22)**2+(e-18)**2)/130))}function ca(t,e,n=0,i=en.crossing){return i.river&&Math.abs(e)<2.7+n&&!i.crossings.some(r=>Math.abs(t-r)<=(i.bridges.includes(r)?3.4:3)-n)}function Yu(t){let e=Ie(t.x,t.z);for(const n of[-1,0,1])for(const i of[-1,0,1])e=Math.max(e,Ie(t.x+n*t.w/2,t.z+i*t.d/2));return e+.12}function hm(){let t=[];function e(n,i,r,o,s,a){t.push({kind:n,x:i,z:r,w:o,d:s,hp:a})}for(let n of[-1,1]){e("fence",14*n,20*n,8,.32,42),e("fence",-12*n,20*n,5,.32,42);for(let[i,r,o,s]of[[-12,9,7,6],[13,16,8,6],[-21,24,9,6],[28,9,6,6],[8,31,7,6]])e("house",i*n,r*n,o,s,300);for(let[i,r,o,s]of[[-6,6,6,.6],[7,10,6,.6],[-6,18,7,.6],[17,8,4,.6],[5,23,6,.6],[-18,13,5,.6],[17,24,.6,7]])e("wall",i*n,r*n,o,s,105);for(let[i,r]of[[-18,10],[12,9],[20,14],[-10,15],[-15,17],[27,20],[26,22],[-29,9],[7,19],[-27,17],[-26,18],[-28,17],[30,14],[-32,10]])e("tree",i*n,r*n,1,1,65)}return t}const Mi=(t,e,n=0)=>Math.abs(t.x-e.x)<e.w/2+n&&Math.abs(t.z-e.z)<e.d/2+n;function st(t,e,n){const i=t.port,r=e.port,o=e.x-t.x,s=e.z-t.z;for(const h of n){if(h.hp<=0||h.kind==="wall"||h.kind==="fence"||h.fieldType==="tankTrap"||i&&n[i.index]===h&&(e.z-t.z)*i.sign>0&&Math.abs(e.x-t.x)<3*Math.abs(e.z-t.z)||r&&n[r.index]===h&&(t.z-e.z)*r.sign>0&&Math.abs(t.x-e.x)<3*Math.abs(t.z-e.z))continue;const f=h.x-t.x,d=h.z-t.z,p=h.w/2,g=h.d/2;if(!o&&Math.abs(f)>=p||!s&&Math.abs(d)>=g)continue;const x=o?(f-Math.sign(o)*p)/o:0,v=o?(f+Math.sign(o)*p)/o:1,u=s?(d-Math.sign(s)*g)/s:0,m=s?(d+Math.sign(s)*g)/s:1;if(Math.max(0,x,u)<Math.min(1,v,m))return!1}if(Math.min(t.x,e.x)>-7||Math.max(t.z,e.z)<3)return!0;const a=Math.ceil(T(t,e)*2),l=Ie(t.x,t.z)+1.5,c=Ie(e.x,e.z)+1.5;for(let h=1;h<a;h++){const f=h/a;if(Ie(t.x+f*o,t.z+f*s)>l+(c-l)*f)return!1}return!0}const qd=new WeakMap,Jy=[];function Yl(t,e,n){if(n>2||e.length<12)return e;let i=qd.get(e);if(!i||i.length!==e.length){const r=new Map;for(const o of e)for(let s=Math.floor((o.x-o.w/2-2)/6);s<=Math.floor((o.x+o.w/2+2)/6);s++)for(let a=Math.floor((o.z-o.d/2-2)/6);a<=Math.floor((o.z+o.d/2+2)/6);a++){const l=s+a*256;r.has(l)||r.set(l,[]),r.get(l).push(o)}i={cells:r,length:e.length},qd.set(e,i)}return i.cells.get(Math.floor(t.x/6)+Math.floor(t.z/6)*256)??Jy}function gt(t,e,n=.32){return Math.max(Math.abs(t.x),Math.abs(t.z))<=Xe(e).bound&&!ca(t.x,t.z,n,Xe(e))&&!Yl(t,e,n).some(i=>i.hp>0&&!(i.fieldType==="tankTrap"&&n<1)&&Mi(t,i,n))}function $l(t,e){return e.some(n=>T(n,t)<(n.clearance??.95))}function or(t,e,n=[],i=.32,r){const o=Math.round(t.x),s=Math.round(t.z);for(let a=0;a<=10;a++){let l;for(let c=-a;c<=a;c++)for(let h=-a;h<=a;h++){if(Math.max(Math.abs(c),Math.abs(h))!==a)continue;const f=F(o+c,s+h);gt(f,e,i)&&!$l(f,n)&&(!l||T(f,t)<T(l,t)||r&&T(f,t)===T(l,t)&&T(f,r)<T(l,r))&&(l=f)}if(l)return l}return t}function ri(t,e,n,i=.32,r=1/0){const o=p=>p.z*1024+p.x,s=or(t,n,[],i),a=r===1/0?0:T(t,s);if(a>r)return[];e=or(e,n,[],i);const l=new Ky,c=new Map,h=new Map([[o(s),a]]);let f=s;for(l.push({p:s,g:a,f:a});l.length;){const{p,g}=l.pop();if(!(g>h.get(o(p)))){if(T(p,e)<T(f,e)&&(f=p),T(f,e)<.72||i<1&&g>T(t,e)+22&&T(f,e)<6)break;for(let x=-1;x<=1;x++)for(let v=-1;v<=1;v++){const u=F(p.x+x,p.z+v),m=g+Math.hypot(x,v);r!==1/0&&m+T(u,e)>r||(h.get(o(u))??1/0)<=m||!gt(u,n,i)||x*v&&(!gt(F(p.x,u.z),n,i)||!gt(F(u.x,p.z),n,i))||(c.set(o(u),p),h.set(o(u),m),l.push({p:u,g:m,f:m+T(u,e)}))}}}let d=[];for(;c.has(o(f));)d.unshift(f),f=c.get(o(f));return T(t,s)>.42&&d.unshift(s),d}const ir=9,jl=79,oi={min:.74,width:.55},ts=[{range:17,delay:1.6,damage:29,mag:8},{range:17.6,delay:1.88,damage:35,mag:5},{range:17.4,delay:1.85,damage:34,mag:5}],Qy=[{name:"M4",speed:5.5,turn:1.02,slew:1.22,delay:4.2,armor:[74,42,34],penetration:82,damage:39,range:19.8},{name:"Pz IV",speed:4.9,turn:.92,slew:.96,delay:5.1,armor:[80,35,30],penetration:93,damage:45,range:20.2},{name:"Т-34-76",speed:6.3,turn:1.14,slew:1.12,delay:4.8,armor:[71,45,38],penetration:78,damage:40,range:19.5}],e2=t=>t===1?"heavy":"destroyer",ns=(t,e)=>e==="carrier"||t===2&&e==="scout",t2={armor:Qy,carrier:[{name:"M3",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15},{name:"Sd 251",speed:7.2,turn:1.32,slew:2.1,delay:.38,armor:[18,12,8],penetration:0,damage:15,range:14.5},{name:"М3 · ленд-лиз",speed:7.6,turn:1.28,slew:1.9,delay:.48,armor:[15,9,7],penetration:0,damage:18,range:15}],scout:[{name:"M8",speed:8.6,turn:1.75,slew:1.85,delay:2.7,armor:[21,13,9],penetration:43,damage:19,range:16},{name:"Sd 222",speed:8.2,turn:1.84,slew:2.05,delay:1.95,armor:[26,12,8],penetration:34,damage:14,range:15},{name:"БА-64",speed:8.8,turn:1.95,slew:2,delay:.3,armor:[17,9,7],penetration:0,damage:12,range:15.5}],light:[{name:"M5A1",speed:6.8,turn:1.4,slew:1.55,delay:3.1,armor:[49,29,25],penetration:56,damage:27,range:18},{name:"Лукс",speed:7.1,turn:1.46,slew:1.75,delay:2.1,armor:[35,22,18],penetration:39,damage:18,range:17},{name:"Т-70",speed:6.9,turn:1.5,slew:1.6,delay:2.9,armor:[43,25,20],penetration:52,damage:25,range:18}]};function ot(t,e="armor"){return t===2&&e==="heavy"?{name:"ИС-2",speed:4,turn:.72,slew:.7,delay:7.4,armor:[115,76,58],penetration:132,damage:72,range:22}:t===2&&e==="destroyer"?{name:"СУ-85",speed:6.1,turn:1.05,slew:.54,delay:4.8,armor:[63,35,25],penetration:104,damage:50,range:24.5}:e==="heavy"?{name:"Тигр I",speed:3.85,turn:.68,slew:.65,delay:5.9,armor:[108,76,68],penetration:118,damage:58,range:22}:e==="destroyer"?{name:"M10",speed:5.9,turn:1.04,slew:.46,delay:4.7,armor:[51,25,19],penetration:102,damage:51,range:25.5}:t2[e][t]}const Vf=t=>t==="scout"?40:30,qe=t=>t==="heavy"?1.83:t==="destroyer"?1.59:t==="scout"?1.26:t==="light"?1.38:t==="carrier"?1.45:1.64,ji={heavy:11,destroyer:8,carrier:5,armor:8,light:6,scout:4,infantry:5,mg:4,mortar:4,atGun:5,engineer:4},Wf={atGun:{splash:1.4,damage:20,blast:32},mortar:{splash:3,damage:52,blast:48},heavy:{splash:4.1,damage:86,blast:138},destroyer:{splash:2.55,damage:54,blast:74},carrier:{splash:0,damage:0,blast:0},armor:{splash:3.7,damage:76,blast:108},light:{splash:2.8,damage:57,blast:54},scout:{splash:2.1,damage:43,blast:28},barrage:{splash:4.7,damage:91,blast:145}},Li={delay:4,interval:.8,rounds:4,spread:3.6,cooldown:48,armorDamage:46,armorRadius:3,trackRadius:1.6},Cn=Li.spread+Wf.barrage.splash,n2={scout:0,carrier:1,light:1,armor:2,heavy:2,destroyer:2},i2=1.2;function Bc(t,e,n,i){const r=e-t;if(Math.abs(r)<1e-12)return t>n&&t<i?[-1/0,1/0]:[1,0];const o=(n-t)/r,s=(i-t)/r;return[Math.min(o,s),Math.max(o,s)]}function Tr(t,e,n,i,r=()=>!1){const o=Xe(n);if(Math.max(Math.abs(e.x),Math.abs(e.z))>o.bound)return!1;if(o.river){const[f,d]=Bc(t.z,e.z,-2.7-i,2.7+i),p=Math.max(0,f),g=Math.min(1,d);if(g>p+1e-10){const x=t.x+(e.x-t.x)*p,v=t.x+(e.x-t.x)*g;if(!o.crossings.some(u=>{const m=(o.bridges.includes(u)?3.4:3)-i;return Math.abs(x-u)<=m&&Math.abs(v-u)<=m}))return!1}}const s=Math.min(t.x,e.x),a=Math.max(t.x,e.x),l=Math.min(t.z,e.z),c=Math.max(t.z,e.z),h=Yl(F((t.x+e.x)/2,(t.z+e.z)/2),n,i+T(t,e)/2);for(const f of h){if(f.hp<=0||a<=f.x-f.w/2-i||s>=f.x+f.w/2+i||c<=f.z-f.d/2-i||l>=f.z+f.d/2+i)continue;const[d,p]=Bc(t.x,e.x,f.x-f.w/2-i,f.x+f.w/2+i),[g,x]=Bc(t.z,e.z,f.z-f.d/2-i,f.z+f.d/2+i);if(Math.min(1,p,x)>Math.max(0,d,g)+1e-10)return!1}return!r(t,e)}function r2(t,e,n,i,r,o=()=>!1){for(;e.length&&T(t,e[0])<.19&&(!e[1]||Tr(t,e[1],i,r));)e.shift();const s=Math.min(5,2.2+Math.abs(n)*.45);let a=0;for(let l=1;l<Math.min(e.length,7)&&!(T(t,e[l])>s);l++)a=l;for(let l=a;l>0;l--)if(Tr(t,e[l],i,r,o)){e.splice(0,l);break}return e[0]}function o2(t,e,n,i,r=i){const o=Math.abs(n);return o>=1.4?0:Math.min(t*Math.cos(o)**2,Math.sqrt(8*Math.max(0,r-.02)),e*i/(2*Math.max(.05,Math.sin(o))))}function s2(t,e){if(!e.length)return 0;let n=t,i=0;const r=e[0].x-t.x,o=e[0].z-t.z,s=Math.hypot(r,o);for(const a of e){const l=a.x-n.x,c=a.z-n.z,h=Math.hypot(l,c);if(i&&(l*r+c*o<=0||Math.abs(l*o-c*r)>.06*h*s))break;i+=h,n=a}return i}function a2(t,e,n){const i=n.x-e.x,r=n.z-e.z,o=Math.max(0,Math.min(1,((t.x-e.x)*i+(t.z-e.z)*r)/(i*i+r*r||1)));return Math.hypot(t.x-e.x-i*o,t.z-e.z-r*o)}function dm(t="armor",e){const n=n2[t];return e.kind==="fence"&&n>=1||e.kind==="tree"&&n>=2&&Math.max(e.w,e.d)<=i2}const Xd=new WeakMap;function Lr(t,e="armor"){let n=Xd.get(t);(!n||n.length!==t.length)&&(n={length:t.length,types:new Map},Xd.set(t,n));let i=n.types.get(e);return i||(i=vo(t,t.filter(r=>!dm(e,r))),n.types.set(e,i)),i}function Bi(t,e,n,i,r,o=1/0){const s=Lr(n,i),a=ri(t,e,s,r,o),l=or(t,s,[],r);if(T(t,l)>.19&&(!a.length||T(a[0],l)>.001)&&T(t,l)<=o&&a.unshift(l),a.length&&!Tr(t,a[0],s,r-.12)){const c=a[0],f=[F(t.x,c.z),F(c.x,t.z)].find(d=>T(t,d)>.001&&Tr(t,d,s,r-.12)&&Tr(d,c,s,r-.12));f&&a.unshift(f)}if(o!==1/0){let c=t,h=0;for(const f of a)h+=T(c,f),c=f;if(h>o+1e-8)return[]}return a}function Ka(t,e){if(!e)return t;const n=t.x-e.origin.x,i=t.z-e.origin.z;return F(n*e.forward.z-i*e.forward.x,n*e.forward.x+i*e.forward.z)}function l2(t,e){return F(e.origin.x+t.x*e.forward.z+t.z*e.forward.x,e.origin.z-t.x*e.forward.x+t.z*e.forward.z)}function Yd(t){const e=t.men[0],n=e.route.find(r=>T(e,r)>1)??e.route.at(-1);if(!n)return;const i=T(e,n);return i>.1?F((n.x-e.x)/i,(n.z-e.z)/i):void 0}function Gc(t,e,n){const i=t.men[0],r=Yd(t),o=t.vehicle;if(!r)return!1;const s=e.find(b=>{if(b===t||b.team!==t.team||!b.vehicle||b.vehicle.traffic||b.vehicle.repair||(b.vehicle.trafficDelay??0)>0||b.men[0].hp<=0)return!1;const w=b.men[0],R=Yd(b),S=T(i,w),E=qe(o.kind)+qe(b.vehicle.kind);return!!R&&S<E+3&&S>.1&&r.x*R.x+r.z*R.z<-.85&&((w.x-i.x)*r.x+(w.z-i.z)*r.z)/S>.85&&Math.abs((w.x-i.x)*r.z-(w.z-i.z)*r.x)<Math.min(qe(o.kind),qe(b.vehicle.kind))&&(t.goal.x-w.x)*r.x+(t.goal.z-w.z)*r.z>1});if(!s)return!1;const a=t.id>s.id?t:s,l=a===t?s:t,c=a.men[0],h=l.men[0],f=qe(a.vehicle.kind),d=T(c,h),p={origin:F((c.x+h.x)/2,(c.z+h.z)/2),forward:F((c.x-h.x)/d,(c.z-h.z)/d)},g=e.filter(b=>b!==a&&b!==l&&b.team===t.team&&b.vehicle),x=vo(n,[...n,...g.map(b=>({x:b.men[0].x,z:b.men[0].z,w:2*(qe(b.vehicle.kind)+.24),d:2*(qe(b.vehicle.kind)+.24),kind:"hull",hp:1}))]),v=Math.ceil(f+qe(l.vehicle.kind)+.7);let u,m=[],_=1/0;const y=b=>gt(b,Lr(n,a.vehicle.kind),f)&&!e.some(w=>w.team===t.team&&!w.vehicle&&w.carrier==null&&w.men.some(R=>R.hp>0&&T(R,b)<f+.5))&&!g.some(w=>T(b,w.men[0])<f+qe(w.vehicle.kind)+.3||w.vehicle.traffic&&T(b,w.vehicle.traffic.bay)<f+qe(w.vehicle.kind)+.3);for(const b of[-1,1])for(const w of[4,8,12,16,20]){const R=l2(F(b*v,w),p);if(!y(R))continue;const S=Bi(c,R,x,a.vehicle.kind,f,28),E=S.at(-1);if(!E||!y(E)||T(E,R)>.5||S.some(I=>Ka(I,p).z<-.1))continue;const L=S.length+T(c,R);L<_&&(u={...E},m=S,_=L)}if(!u)return a.vehicle.trafficDelay=1,!1;a.vehicle.traffic={other:l.id,lane:0,goal:{...a.goal},bay:u,sign:1,reverse:a.vehicle.reverse,phase:"back",elapsed:0,frame:p},c.route=m;const M=m[0]??u;return a.vehicle.reverse=(M.x-c.x)*Math.sin(c.angle)+(M.z-c.z)*Math.cos(c.angle)<0,t===l}function Dr(t){const e=t.vehicle;e&&(e.trafficDelay=0,e.recovery=void 0),e?.traffic&&(e.reverse=e.traffic.reverse,e.traffic=void 0)}function $d(t,e,n){return vo(e,[...e,...n.filter(i=>i!==t&&i.team===t.team&&i.vehicle).map(i=>{const r=i.men[0],o=qe(i.vehicle.kind);return{x:r.x,z:r.z,w:o*2,d:o*2,kind:"hull",hp:1}})])}function jd(t,e,n){Dr(t),t.vehicle.recovery={...t.goal},t.men[0].route=n??Bi(t.men[0],t.goal,e,t.vehicle.kind,qe(t.vehicle.kind))}function c2(t,e,n,i,r){const o=t.vehicle,s=t.men[0],a=qe(o.kind),l=s.z>=0?1:-1,c=Math.ceil(a+qe(e.vehicle.kind)+.7),h=r.filter(u=>u!==t&&u!==e&&u.team===t.team&&u.vehicle),f=vo(n,[...n,...h.map(u=>({x:u.men[0].x,z:u.men[0].z,w:2*qe(u.vehicle.kind),d:2*qe(u.vehicle.kind),kind:"hull",hp:1}))]),d=u=>h.some(m=>{const _=a+qe(m.vehicle.kind)+.3;return T(u,m.men[0])<_||m.vehicle.traffic&&T(u,m.vehicle.traffic.bay)<_});let p,g=[],x=1/0;for(const u of[-1,1])for(const m of[5,7,9,11]){const _=F(i+u*c,l*m);if(d(_)||!gt(_,Lr(n,o.kind),a))continue;const y=Bi(s,_,f,o.kind,a);if(T(y.at(-1)??s,_)>.5||y.some(b=>b.z*l<0))continue;const M=y.length+T(s,_);M<x&&(x=M,p=_,g=y)}if(!p)return!1;o.traffic={other:e.id,lane:i,goal:{...t.goal},bay:p,sign:l,reverse:o.reverse,phase:"back",elapsed:0},s.route=g;const v=g[0]??p;return o.reverse=(v.x-s.x)*Math.sin(s.angle)+(v.z-s.z)*Math.cos(s.angle)<0,!0}function u2(t,e,n,i){const r=t.vehicle,o=t.men[0],s=qe(r.kind);r.trafficDelay=Math.max(0,(r.trafficDelay??0)-i),r.recovery&&!r.traffic&&(T(r.recovery,t.goal)>.1||T(o,t.goal)<.75?r.recovery=void 0:!o.route.length&&!t.marchContact&&!r.repair&&r.trafficDelay<=0&&(o.route=Bi(o,t.goal,$d(t,n,e),r.kind,s),r.trafficDelay=1));const a=r.traffic;if(a){const p=e.find(g=>g.id===a.other&&g.vehicle);if(a.elapsed+=i,a.retry=(a.retry??0)-i,T(t.goal,a.goal)>.1||!p||p.men[0].hp<=0||r.repair||a.elapsed>28)return jd(t,n),r.trafficDelay=2,!1;if(a.phase==="back"&&T(o,a.bay)<.4&&(a.phase="wait",o.route=[]),a.phase==="wait"){const g=Ka(p.men[0],a.frame).z*a.sign>=Ka(a.bay,a.frame).z*a.sign+qe(p.vehicle.kind)-.1;if(a.retry<=0&&(g||!p.men[0].route.length)&&T(o,p.men[0])>s+qe(p.vehicle.kind)+.3){a.retry=.35;const x=Bi(o,t.goal,$d(t,n,e),r.kind,s),v=x.find(u=>Math.abs(Ka(u,a.frame).z)<3);if(v&&(a.frame||Math.abs(v.x-a.lane)<3)&&T(x.at(-1)??o,t.goal)<.75)return jd(t,n,x),!1}return!0}return!1}if(e.find(p=>p.men[0].hp>0&&p.vehicle?.traffic?.other===t.id&&p.vehicle.traffic.phase==="back"))return!0;if(!o.route.length||r.repair||r.trafficDelay>0)return!1;if(Math.abs(o.z)>7)return Gc(t,e,n);const c=Xe(n).crossings.find(p=>Math.abs(o.x-p)<2);if(c==null)return Gc(t,e,n);const h=e.find(p=>p!==t&&p.team===t.team&&p.vehicle&&!p.vehicle.traffic&&(p.vehicle.trafficDelay??0)<=0&&!p.vehicle.repair&&p.men[0].hp>0&&p.men[0].route.length&&Math.abs(p.men[0].x-c)<2&&p.men[0].z*o.z<0&&o.z*t.goal.z<0&&p.men[0].z*p.goal.z<0&&(t.goal.z-o.z)*(p.goal.z-p.men[0].z)<0&&T(o,p.men[0])<s+qe(p.vehicle.kind)+3);if(!h)return Gc(t,e,n);const f=t.id>h.id?t:h,d=f===t?h:t;return c2(f,d,n,c,e)?t===d:(f.vehicle.trafficDelay=1,!1)}const pl=["США","Германия","СССР"];function _e(t){return t.army??t.team}function Ja(t,e){return t===2||e===(t===1?"heavy":"destroyer")}const Zl={range:23,damage:15,mag:24,delay:1.75},lo=1.6,$u=3.7;function Ur(t){const e=t.men[t.gunner];return e?.hp>0?e:t.men.find(n=>n.hp>0)}function qf(t){return t.setup>=lo&&t.beltTime<=0&&t.men[t.gunner]?.hp>0}function yi(t){if(t.retrieval){const e=t.men[t.gunner];e&&(e.route=[]),t.retrieval=void 0}t.setup=0,t.burst=0}function f2(t,e){if(!t.mg||(t.beltTime=Math.max(0,t.beltTime-e),t.retrieval&&!t.retrieval.lifting))return;const n=t.men.filter(o=>o.hp>0),i=Ur(t),r=i?t.men.indexOf(i):-1;if(r!==t.gunner&&(yi(t),t.gunner=r),!i||n.length<2||t.carrier!=null||t.boarding!=null||t.bounding||n.some(o=>o.route.length||o.walk>.2)){yi(t);return}if(t.setup<lo){const o=i,s=t.axis-o.angle;o.angle+=Math.atan2(Math.sin(s),Math.cos(s))*Math.min(1,e/Math.max(e,lo-t.setup))}return t.setup=Math.min(lo,t.setup+e),t.setup>=lo&&(t.retrieval=void 0),qf(t)?i:void 0}const pm=Math.PI/4;function is(t,e,n){const i=T(e,n);return i>0&&(n.x-e.x)*Math.sin(t)+(n.z-e.z)*Math.cos(t)>=i*Math.cos(pm)-1e-9}function ml(t,e){const n=t.men.filter(a=>a.hp>0),i=Ur(t);if(!i||!t.mg||n.length<2||t.carrier!=null||t.boarding!=null||!t.inside&&t.house!=null||T(i,e)<.25)return!1;const r=e.x-i.x,o=e.z-i.z;if(i.port&&(o*i.port.sign<=0||Math.abs(r)>=3*Math.abs(o)))return!1;const s=Math.atan2(r,o);return(t.retrieval||Math.cos(s-t.axis)<.999999)&&yi(t),t.axis=s,!0}function h2(t,e,n,i=Zl.range){const r=[];for(let o=-32;o<=32;o++){const s=e+o*pm/32,a=Math.sin(s),l=Math.cos(s),c=f=>F(t.x+f*a,t.z+f*l);let h=i;if(!st(t,c(h),n)){let f=0;for(let d=0;d<9;d++){const p=(f+h)/2;st(t,c(p),n)?f=p:h=p}h=f}r.push(c(h))}return r}const d2=2.56,mm=new WeakMap;function Zd(t,e,n){const i=Math.abs(n)<1e-5?0:e*Math.sign(n)/Math.max(.06,Math.abs(n));mm.set(t,Math.max(-.25,Math.min(.25,i)))}function p2(t,e){const n=mm.get(t)??0;return Math.atan2(d2*n,1-e*n)}function m2(t,e,n,i,r=!0,o=i){const s=e.vehicle,a=e.men[0];if(t.level!==2)return s.coverMove=void 0,!1;const l=n.filter(_=>_.vehicle&&ot(_e(_),_.vehicle.kind).penetration>0),c=_=>l.some(y=>{const M=y.men[0],b=qe(s.kind)+.4;return[_,F(_.x+b,_.z),F(_.x-b,_.z),F(_.x,_.z+b),F(_.x,_.z-b)].some(w=>st(w,M,t.blocks))}),h=s.coverMove;if(h){if(!h.service&&h.until>t.time&&t.blocks[h.block]?.hp>0&&T(e.goal,h.point)<1.3&&o(h.point)&&!a.route.some(_=>t.shells.some(y=>y.kind==="barrage"&&y.age>0&&T(_,y.from)<Cn+1))&&!c(h.point)&&(a.route.length||T(a,h.point)<1.5))return e.target=-1,!0;s.coverMove=void 0}if(!r||t.time<(s.coverAfter??0))return!1;const f=ot(_e(e),s.kind),d=f.penetration*(oi.min+oi.width*.5),p=l.filter(_=>{const y=_.men[0],M=ot(_e(_),_.vehicle.kind);return y.hp>f.damage&&T(a,y)<M.range+2&&st(a,y,t.blocks)&&M.armor[ps(y,a)]>d}).sort((_,y)=>T(a,_.men[0])-T(a,y.men[0]))[0];if(!p)return!1;s.coverAfter=t.time+5;const g=t.blocks.map((_,y)=>({b:_,index:y})).filter(({b:_})=>_.kind==="house"&&_.hp>0&&T(a,_)<24).sort((_,y)=>T(a,_.b)-T(a,y.b)).slice(0,6),x=[];for(const{b:_,index:y}of g){const M=[];for(const w of[qe(s.kind)+1.5,qe(s.kind)+4])for(const R of[-1,0,1])for(const S of[-1,0,1])(R||S)&&M.push(F(_.x+R*(_.w/2+w),_.z+S*(_.d/2+w)));const b=T(_,p.men[0]);if(b>.1)for(const w of[1.5,4,7]){const R=Math.hypot(_.w,_.d)*.5+qe(s.kind)+w;M.push(F(_.x+(_.x-p.men[0].x)*R/b,_.z+(_.z-p.men[0].z)*R/b))}for(const w of M){const R=F(Math.round(w.x),Math.round(w.z)),S=T(a,R);S<2||S>22||T(R,p.men[0])<8||c(R)||!o(R)||n.some(E=>!E.vehicle&&k(E).some(L=>T(R,L)<ir+1.5))||x.push({point:R,block:y,cost:S+T(R,e.goal)*.15})}}x.sort((_,y)=>_.cost-y.cost);let v=0,u=!1;const m=x.slice(0,3).find(_=>{const y=Bi(a,_.point,t.blocks,s.kind,qe(s.kind),24);if(!y.length||T(y.at(-1),_.point)>.1)return!1;let M=0,b=0,w=0,R=a.angle,S=a;const E=Math.cos(Math.atan2(y[0].x-a.x,y[0].z-a.z)-a.angle)<-.5;for(const L of y){const I=Math.atan2(L.x-S.x,L.z-S.z)+(E?Math.PI:0),U=Math.abs(Mn(I-R));if(R=I,w+=U/f.turn,U>.1&&b++,M+=T(S,L),S=L,T(L,p.men[0])<Math.min(T(a,p.men[0]),8)-.25||t.shells.some(B=>B.kind==="barrage"&&B.age>0&&T(L,B.from)<Cn+1))return!1}return v=Math.max(8,4+M/(f.speed*(E?.53:1))+w+b*.6),u=E,M<=24&&v<=22});return m?(ct(e,m.point,t.blocks),s.reverse=u,s.coverMove={point:{...e.goal},block:m.block,until:t.time+v},s.coverAfter=t.time+v+10,!0):!1}function gl(t,e,n){const i=e.vehicle,r=k(e)[0];if(!t.level||!i||i.kind!=="armor"||!r||i.repair)return i&&(i.coverMove=void 0),!1;if(i.traffic)return!!i.coverMove;const o=r.hp<45||i.engine||i.tracks||i.gun;if(o&&!i.coverMove)return!1;const s=ot(_e(e),i.kind),a=qe(i.kind),l=Lr(t.blocks,i.kind),c=t.shells.filter(m=>m.kind==="barrage"&&m.age>0).map(m=>m.from),h=m=>gt(m,l,a)&&!c.some(_=>T(m,_)<Cn+1)&&!t.squads.some(_=>_!==e&&(_.vehicle?T(m,_.men[0])<a+qe(_.vehicle.kind)+.3:k(_).some(y=>T(m,y)<a+.5))),f=m=>{if(!h(m))return!1;const _=Math.ceil(T(r,m)*2);for(let y=1;y<=_;y++){const M=F(r.x+(m.x-r.x)*y/_,r.z+(m.z-r.z)*y/_);if(!gt(M,l,a)||c.some(b=>T(M,b)<Cn+1))return!1}return!0};if(m2(t,e,n,f,!o,h))return!0;if(o)return!1;const d=n.filter(m=>{const _=k(m)[0];if(!m.vehicle||!_||!st(r,_,t.blocks)||T(r,_)>s.range+3)return!1;const y=ot(_e(m),m.vehicle.kind);return y.penetration>0&&y.armor[ps(_,r)]<=s.penetration*(oi.min+oi.width)}).sort((m,_)=>T(r,m.men[0])-T(r,_.men[0]))[0];if(!d)return!1;const p=d.men[0],g=T(r,p),x=s.range-1;if(g<.1)return!1;let v,u=!1;if(g<x-2){const m=Math.min(6,x-g);v=F(r.x+(r.x-p.x)*m/g,r.z+(r.z-p.z)*m/g),u=!0}else g>s.range-.8&&(v=F(p.x+(r.x-p.x)*x/g,p.z+(r.z-p.z)*x/g));if(v&&f(v))(T(e.goal,v)>1.3||!r.route.length)&&ct(e,v,t.blocks),i.reverse=u;else{if(g>s.range)return!1;r.route=[],e.goal=F(r.x,r.z),i.reverse=!1}return i.facing=Math.atan2(p.x-r.x,p.z-r.z),e.target=d.id,!0}function g2(t,e,n,i){const r=t.route.length>0&&!t.covering;t.fatigue=Math.min(1,Math.max(0,t.fatigue+i*(t.walk>2?e.bounding?.06:.037:r?-.009:-.077)));const o=e.mg&&e.men[e.gunner]===t&&e.strength>=2&&e.setup>0&&!e.bounding&&e.boarding==null;let s=0;if(e.inside)s=1;else if(e.engineer?.job&&!r)s=1;else if((e.mortar&&e.mortar.setup>0||e.atGun&&e.atGun.setup>0)&&!r)s=1;else if(r)s=e.stress>.27||e.stance!==0?.55:0;else if((o||e.stance||e.stress>.16||t.alert>0)&&(s=Yl(t,n,1.25).some(c=>c.hp>0&&(c.kind==="wall"||c.kind==="fence")&&Mi(t,c,1.25))?1:e.stance||(o||e.stress>.57?2:1),s===2)){const c=Math.sin(t.angle),h=Math.cos(t.angle);e.men.some(f=>f!==t&&f.hp>0&&Math.abs((f.x-t.x)*h-(f.z-t.z)*c)<.48&&Math.abs((f.x-t.x)*c+(f.z-t.z)*h)<1.85)&&(s=1);for(const f of[-1,-.5,.5])if(!gt(F(t.x+f*c,t.z+f*h),n,.22)){s=1;break}}t.alert=Math.max(0,t.alert-i);const a=i*(r?4:2.55+.28*Math.sin(t.phase));t.pose+=Math.max(-a,Math.min(a,s-t.pose))}function gm(t){return(t.walk?.8:1)*(1-.085*Math.min(t.pose,1)-.165*Math.max(0,t.pose-1))}function v2(t){return 1.43-.37*Math.min(1,t)-.64*Math.max(0,t-1)}function ks(t){return v2(t.pose)+(t.port?t.port.floor-Ie(t.x,t.z):0)}function ju(t){return t.port?{...F(t.x,t.z),port:t.port}:F(t.x,t.z)}function vl(t,e,n){return n.find(i=>i.vehicle&&T(Y(i),e)<ot(_e(i),i.vehicle.kind).range&&st(Y(i),e,t.blocks))}function Xf(t,e,n,i=[]){const r=[...i];for(const o of[-3,0,3])for(const s of[-3,0,3])r.push(F(e.x+o,e.z+s));return n.filter(o=>o.vehicle&&r.some(s=>T(Y(o),s)<ot(_e(o),o.vehicle.kind).range&&st(Y(o),s,t.blocks)))}function Yf(t,e,n){const i=e.fordTask;if(!i||!t.supply)return;const r=i.index>=5?Xf(t,t.supply.nodes[i.index],n,k(e))[0]:vl(t,t.supply.nodes[i.index],n);if(r){const s=Y(r);i.last={...F(s.x,s.z),id:r.id,until:t.time+9};return}const o=i.last;o&&(o.until<=t.time||n.some(s=>s.id===o.id)||fn(o,t.side(e.team),t.blocks))&&(i.last=void 0)}function rs(t){return t.xp>=12?2:t.xp>=5?1:0}function x2(t,e,n=!1){const i=t.men.filter(l=>l.hp>0).length,r=Math.max(0,t.strength-i);t.strength=i;const o=rs(t),s=t.stress<.18&&!t.men.some(l=>l.hp>0&&l.alert>0),a=n?.085:s?t.inside?.05:.03:t.stress>.62?-.062:0;t.morale=Math.min(1,Math.max(0,t.morale-r*(.175-.025*o)+e*a)),t.stress=Math.max(0,t.stress-e*(n?.42:.095)*(1+.12*o)*(.72+.28*t.morale))}function _2(t){return(1+.045*rs(t))*(.7+.3*t.morale)}function bn(t){t.byRush=!1,t.bounding=!1,t.leg=0;for(const e of t.men)e.covering=!1}function M2(t,e){const n=t.men.filter(r=>r.hp>0),i=n.filter(r=>r.route.length);if(!t.bounding||t.house!=null||t.boarding!=null||n.length<2||!i.length){bn(t);return}t.leg||(t.wave=0,n.forEach((r,o)=>r.fireteam=o%2)),(t.leg>=1.65||!i.some(r=>r.fireteam===t.wave))&&(t.wave=1-t.wave,t.leg=0),t.leg+=e;for(const r of n)r.covering=r.fireteam!==t.wave&&r.route.length>0,r.covering&&(r.walk=0,r.alert=Math.max(r.alert,.35),r.kick<=0&&r.cool<=0&&T(r,t.goal)>.1&&(r.angle=Math.atan2(t.goal.x-r.x,t.goal.z-r.z)))}function $s(t){return t.hp<=0?0:t.kind==="factory"?t.unfinished?1:2:t.kind==="house"&&t.hp<=130||t.kind==="wall"&&t.hp<=60?1:2}function vm(t,e,n=108){for(const i of t.blocks){if(i.hp<=0)continue;const r=Math.hypot(Math.max(0,Math.abs(e.x-i.x)-i.w/2),Math.max(0,Math.abs(e.z-i.z)-i.d/2));if(r>3.3)continue;const o=$s(i);i.hp=Math.max(0,i.hp-n*(1-r/3.4)),o!==$s(i)&&t.revision++}!ca(e.x,e.z,0,Xe(t.blocks))&&(!Xe(t.blocks).river||Math.abs(e.z)>3.6)&&!t.craters.some(i=>T(e,i)<1.45)&&(t.craters.push(F(e.x,e.z)),t.craters.length>96&&t.craters.shift())}function Kl(t,e,n){const i=Math.ceil(T(t,e)*6);for(let r=1;r<=i;r++){let o=r/i,s=F(t.x+o*(e.x-t.x),t.z+o*(e.z-t.z));if(n.some(a=>a.hp>0&&a.kind!=="fence"&&Mi(s,a,.06))||Ie(s.x,s.z)>Ie(t.x,t.z)*(1-o)+Ie(e.x,e.z)*o+1.4)return s}return F(e.x,e.z)}function xm(t,e,n){const i=t.vehicle,r=t.men[0];if(!i||ns(_e(t),i.kind)||!r.hp||Math.max(Math.abs(e.x),Math.abs(e.z))>Xe(n).bound)return;const o=Kl(r,e,n),s=T(r,o);return{hit:o,distance:s,blocked:T(o,e)>.01,valid:s>=3&&s<=ot(_e(t),i.kind).range}}function y2(t,e,n){const i=t.vehicle,r=t.men[0],o=xm(t,e,n);if(!i||!o?.valid)return!1;const{hit:s}=o;return t.marchContact=void 0,Dr(t),i.facing=void 0,i.coverMove=void 0,i.aim=s,i.repair=i.reverse=!1,t.target=-1,r.route=[],!0}function b2(t,e,n,i){const r=Y(e);let o,s=1/0;for(const a of t.blocks){if(a.kind!=="wall"||a.hp<=0||T(r,a)>8||T(a,i)>12)continue;const l=a.w>a.d?F(a.x,a.z+Math.sign(r.z-a.z)):F(a.x+Math.sign(r.x-a.x),a.z);if(!gt(l,t.blocks)||!st(l,n,t.blocks)||T(l,n)>ts[_e(e)].range-1||Zs(l,n,t.blocks)<.35)continue;const c=T(r,l)+T(l,i)*.4;c<s&&(o=a,s=c)}return o}function Hc(t,e,n,i,r=!1){if(!t.level||!n.length||e.vehicle)return!1;const o=Y(e);let s,a=1/0;for(const h of n){const f=Y(h),d=T(o,f);if(d>(h.vehicle?8:15)||!k(e).some(g=>st(g,f,t.blocks)))continue;const p=d+(h.vehicle?-5:k(h).length);p<a&&(a=p,s=h)}if(!s)return!1;const l=Y(s);if(!r&&t.time<e.holdUntil)return e.target=s.id,!0;if(!r&&(t.time<e.nextHold||T(o,i)<3.4))return!1;const c=s.vehicle?void 0:b2(t,e,l,i);if(c)ct(e,c,t.blocks);else{if(s.vehicle&&T(l,o)>7)return!1;for(const h of k(e))h.route=[];e.goal=o}return e.target=s.id,e.holdUntil=t.time+(c?6:3),e.nextHold=e.holdUntil+4,!0}function _m(t,e,n){const i=Kl(e.men[0],n,t.blocks);return t.side(e.team).some(r=>r!==e&&!r.vehicle&&k(r).some(o=>T(o,i)<3.4))}function Zu(t,e,n,i){if(!t.level||e.vehicle||e.mg||e.house!=null)return!1;const r=Y(e),o=e.team?-1:1;if(T(r,i)>13||r.z*o<-2)return!1;const s=k(e),a=s[0],l=n.filter(x=>{if(!x.vehicle)return!1;const v=x.men[0],u=ot(_e(x),x.vehicle.kind).range;return T(v,i)<u&&st(v,i,t.blocks)||s.some(m=>T(m,v)<u&&st(m,v,t.blocks))});if(!l.length)return!1;const c=l.filter(x=>ot(_e(x),x.vehicle.kind).armor[ps(x.men[0],a)]<jl*(oi.min+oi.width)),h=c.find(x=>T(a,x.men[0])<=ir&&st(a,x.men[0],t.blocks));if(h&&a.cool<=.5){bn(e);for(const x of s)x.route=[];return e.goal=r,e.target=h.id,!0}if(l.length===1&&c.length&&!h&&a.cool<=.5&&e.stress<.3&&T(a,c[0].men[0])<ir+4&&T(i,c[0].men[0])<ir-1)return!1;let f,d=-1/0;for(const x of[Math.abs(i.x),Math.abs(i.x)+5,Math.abs(i.x)-5,Math.abs(i.x)-11,Math.abs(i.x)+9])for(const v of[14,18,22]){const u=F(Math.sign(i.x)*x,o*v);if(!gt(u,t.blocks,1.5))continue;const _=Math.min(...l.map(y=>{const M=y.men[0],b=T(M,u);return b+(st(M,u,t.blocks)?b>ot(_e(y),y.vehicle.kind).range?12:0:30)}))-T(u,r)*1.1;_>d&&(f=u,d=_)}if(!f)return!1;ct(e,f,t.blocks),e.regroupUntil=t.time+5;const p=i.x<0?2:4,g=t.supply?.nodes[e.team];return g?.owner===e.team&&!g.contested&&t.supply?.nodes[p].owner!==e.team&&s.length>=3&&e.fordTask?.index!==p&&(e.fordTask={index:p,until:t.time+22}),Yf(t,e,n),!0}function xl(t,e,n,i,r="armor",o=t){const s=ki(t,n,i,e,!1,o);return s.men=[{...s.men[0],x:n,z:i}],s.vehicle={kind:r,speed:0,turret:s.men[0].angle,reverse:!1,engine:!1,gun:!1,tracks:!1,recoil:0,repair:!1,blocked:0},s}function Mn(t){return Math.atan2(Math.sin(t),Math.cos(t))}function Qa(t,e,n){return t+Math.max(-n,Math.min(n,e-t))}function S2(t,e){const n=t.vehicle,i=t.men[0];return!n||i.hp<=0||T(i,e)<.75?!1:(t.marchContact=void 0,Dr(t),n.coverMove=void 0,i.route=[],t.goal=F(i.x,i.z),t.target=-1,n.aim=void 0,n.reverse=n.repair=!1,n.facing=Math.atan2(e.x-i.x,e.z-i.z),!0)}function E2(t,e,n,i){const r=t.vehicle,o=t.men[0],s=ot(_e(t),r.kind),a=o.angle,l=r.kind==="scout"&&_e(t)===2;r.recoil=Math.max(0,r.recoil-i*1.6),o.hit=Math.max(0,o.hit-i),o.cool-=i;const c=u2(t,n,e,i),h=Lr(e,r.kind),f=qe(r.kind);let d=r2(o,o.route,r.speed,h,f-.12,(m,_)=>n.some(y=>y!==t&&y.vehicle&&a2(y.men[0],m,_)<f+qe(y.vehicle.kind)+.16)),p=0;if(!d&&r.facing!=null&&!r.repair&&Math.abs(r.speed)<.05&&(o.angle=Qa(o.angle,o.angle+Mn(r.facing-o.angle),s.turn*i*(r.tracks?.42:1))),r.facing!=null&&Math.abs(Mn(r.facing-o.angle))<1e-6&&(r.facing=void 0),d&&!c){const m=Math.atan2(d.x-o.x,d.z-o.z)+(r.reverse?Math.PI:0),_=Mn(m-o.angle);o.angle=Qa(o.angle,o.angle+_,s.turn*i*(r.tracks?.42:1));const y=s.speed*(r.engine?.43:1)*(r.tracks?.52:1)*(r.reverse?.53:1);p=o2(y,s.turn*(r.tracks?.42:1),_,T(o,d),s2(o,o.route))*(r.reverse?-1:1)}_e(t)===2&&r.kind==="destroyer"&&(r.turret=o.angle+Math.max(-.14,Math.min(.14,Mn(r.turret-o.angle)))),r.speed=Qa(r.speed,p,i*(Math.abs(p)>Math.abs(r.speed)?2.2:6));const g=Math.sign(r.speed)*Math.min(Math.abs(r.speed*i),d?T(o,d):1/0),x=F(o.x+Math.sin(o.angle)*g,o.z+Math.cos(o.angle)*g),v=n.find(m=>m!==t&&m.vehicle&&T(m.men[0],x)<f+qe(m.vehicle.kind)+.12&&T(m.men[0],x)<T(m.men[0],o));if(o.walk=0,!Tr(o,x,h,f-.12)||v){if(r.speed=0,l&&Zd(r,0,0),++r.blocked>=6&&!t.marchContact){const m=v?vo(e,[...e,{...F(v.men[0].x,v.men[0].z),w:2*(qe(v.vehicle.kind)+.24),d:2*(qe(v.vehicle.kind)+.24),kind:"hull",hp:1}]):e;v&&(r.recovery={...t.goal}),o.route=Bi(o,r.traffic?.phase==="back"?r.traffic.bay:t.goal,m,r.kind,f),r.blocked=0}return[]}r.blocked=0;const u=[];if(Math.abs(g)>1e-4)for(const m of e)m.hp>0&&dm(r.kind,m)&&Mi(x,m,f-.12)&&(m.hp=0,u.push(m));return Object.assign(o,x),o.walk=Math.abs(r.speed),o.phase+=g,l&&Zd(r,o.angle-a,g),u}function ps(t,e){const n=Math.cos(Math.atan2(e.x-t.x,e.z-t.z)-t.angle);return n>.64?0:n<-.64?2:1}function Mm(t,e,n,i,r){const o=t.men[0],s=t.vehicle,a=ot(_e(t),s.kind).armor[ps(o,e)];if(n*(oi.min+r()*oi.width)<a)return!1;o.hp=Math.max(0,o.hp-i),o.hit=.45,s.repair=!1;let l=r();return l<.14?s.engine=!0:l<.28?s.tracks=!0:l<.42&&(s.gun=!0),o.hp||(s.speed=0,o.route=[]),!0}const ym=t=>Math.max(.1,t/55);function bm(t,e,n=!1){const i=e.walk*(n?-1:1),r=Math.sin(e.angle)*i,o=Math.cos(e.angle)*i;let s=e;for(let a=0;a<3;a++){const l=ym(T(t,s));s=F(e.x+r*l,e.z+o*l)}return s}function w2(t,e,n){const i=e.vehicle,r=e.men[0],o=ot(_e(e),i.kind);if(i.repair)return;const s=ns(_e(e),i.kind),a=_e(e)===2&&i.kind==="destroyer";let l,c,h=1/0,f;for(const v of t.side(1-e.team))for(const u of k(v)){if(s&&v.vehicle)continue;const m=T(r,u),_=m-(v.vehicle?18:0)-(v.id===e.target?40:0);m<o.range&&_<h&&st(r,u,t.blocks)&&(h=_,f=u,l=u,c=v)}if(i.aim?f=i.aim:l&&!s&&l.walk>.1&&(f=bm(r,l,(c?.vehicle?.speed??0)<0)),!f)return;const d=Math.atan2(f.x-r.x,f.z-r.z);a&&(!r.route.length&&(i.aim||e.target>=0)&&i.facing==null&&(i.facing=d),i.turret=r.angle+Math.max(-.14,Math.min(.14,Mn(i.turret-r.angle))));const p=Mn(d-i.turret);if(i.turret=Qa(i.turret,i.turret+p,o.slew*n*(i.gun?.36:1)),a&&(i.turret=r.angle+Math.max(-.14,Math.min(.14,Mn(i.turret-r.angle)))),Math.abs(a?Mn(d-i.turret):p)>.07||r.cool>0)return;if(s&&c&&l){const v=Zs(l,r,t.blocks),u=t.random()<(r.walk>.2?.24:.51)*(1-v)*gm(l);l.alert=3.5,c.stress=Math.min(1,c.stress+.14*(1-v)),u&&(l.hp-=o.damage,l.hit=.16),t.shots.push({from:F(r.x,r.z),to:F(l.x,l.z),muzzle:1.98,chest:ks(l)-.1,age:0,hit:u}),r.cool=o.delay*(i.gun?1.7:1);return}const g=(.012+r.walk*.012)*T(r,f);let x=F(f.x+g*(t.random()*2-1),f.z+g*(t.random()*2-1));if(!(!i.aim&&_m(t,e,x))){if(i.aim){if(r.walk>.1)return;x=i.aim,i.aim=void 0}x=Kl(r,x,t.blocks),i.recoil=.37,r.cool=o.delay*(i.gun?1.7:1),t.shells.push({from:F(r.x,r.z),to:x,age:0,kind:i.kind,duration:ym(T(r,x)),team:e.team,army:_e(e)}),t.shots.push({from:F(r.x,r.z),to:x,hit:!1,age:0,kind:"cannon"})}}function T2(t,e){const{from:n,to:i,team:r}=e,o=e.kind==="barrage"||e.kind==="mortar",s=Wf[e.kind??"armor"],a=e.kind==="atGun"?zr[e.army??t.armies[r]]:ot(e.army??t.armies[r],o?void 0:e.kind);let l=!1;for(let h of t.squads)for(let f of k(h)){const d=T(f,i);h.vehicle?o&&d<(e.kind==="mortar"?2:Li.armorRadius)?(f.hp=Math.max(0,f.hp-Math.round(e.kind==="mortar"?6*(1-d/2):Li.armorDamage*(1-d/Li.armorRadius))),f.hit=.45,h.vehicle.repair=!1,e.kind!=="mortar"&&d<Li.trackRadius&&(h.vehicle.tracks=!0),f.hp||(f.route=[],h.vehicle.speed=0)):!o&&d<qe(h.vehicle.kind)+.04&&(l=!Mm(h,n,a.penetration,a.damage,t.random)):d<s.splash&&st(i,f,t.blocks)&&(f.hp-=(1-d/s.splash)*s.damage,f.hit=.18,h.stress=Math.min(1,h.stress+.17))}const c=t.revision;vm(t,i,s.blast),t.shots.push({breakage:t.revision!==c,from:i,to:n,kind:l?"bounce":"impact",age:0,hit:!l})}function A2(t,e){const n=e.vehicle,i=e.men[0],r=e.team?-1:1,o=t.side(1-e.team).filter(l=>t.seen(l,e.team)),s=t.level>0&&i.hp<35&&t.side(e.team).length>1;if(gl(t,e,o))return;const a=s?F(0,r*(Xe(t.blocks).hub+3)):F(0,r*(t.side(e.team).length===1||t.time>42?1:7));if(s&&T(i,a)<3){i.route=[];return}T(e.goal,a)>1.2&&(ct(e,a,t.blocks),n.reverse=s),e.target=o.find(l=>l.vehicle)?.id??-1}const zr=[{name:"57-мм M1",range:31,penetration:106,damage:44,reload:4.6},{name:"PaK 40",range:32,penetration:124,damage:52,reload:5.2},{name:"ЗиС-3",range:31,penetration:112,damage:49,reload:5}],wt={setup:2.8,minimum:3,ammo:2,radius:1.05,speed:.52,turn:1.05};function C2(t,e,n,i,r){const o=ki(t,e,n,i,!1,r);return o.men=o.men.slice(0,3),o.men.forEach((s,a)=>Object.assign(s,F(e+(a?a===1?-.8:.8:0),n+(a?(t?-1:1)*1.2:0)))),o.strength=3,o.atGun={setup:0,cooldown:0},o}function R2(t,e,n){const i=ri(t,e,n,wt.radius,T(t,e)+80);if(!i.length||T(i.at(-1),e)>1)return[];const r=or(t,n,[],wt.radius);return i.length&&T(t,r)>.05&&T(i[0],r)>.01&&i.unshift(r),i}function $f(t,e){const n=k(t)[0];if(!t.atGun||!n||!Number.isFinite(e.x+e.z)||t.carrier!=null||t.boarding!=null||T(n,e)<.25)return!1;const i=Math.atan2(e.x-n.x,e.z-n.z);return(Math.abs(Mn(i-t.axis))>.01||k(t).some(r=>r.route.length))&&(t.atGun.setup=0),t.axis=i,t.target=-1,t.marchContact=void 0,bn(t),k(t).forEach(r=>r.route=[]),t.goal=Y(t),!0}function P2(t,e,n){return t.winner>=0||!e.atGun||k(e).length<2?"Нужны два бойца":!n.vehicle||n.team===e.team||!t.seen(n,e.team)?"Нужна видимая вражеская машина":$f(e,n.men[0])?(e.target=n.id,""):"Приказ недоступен"}function I2(t,e){const n=e.atGun;return k(e).some(i=>i.route.length||i.walk>.2)?"Перекатка":k(e).length<2?"Нужны два бойца":k(e).filter(i=>T(i,k(e)[0])<3.5).length<2?"Ожидание расчёта":e.stress>=.75?"Подавлен":T(k(e)[0],e.goal)>2?"Нет пути":n.setup<wt.setup?"Установка "+Math.ceil(wt.setup-n.setup)+" с":(t.supply?.teams[e.team].ammo??0)<wt.ammo?"Нет боеприпасов":n.cooldown>0?"Заряжание "+Math.ceil(n.cooldown)+" с":"Сектор готов"}function L2(t,e,n){const i=e.atGun,r=k(e),o=r[0];i.cooldown=Math.max(0,i.cooldown-n);for(const g of r)g.hit=Math.max(0,g.hit-n),g.kick=Math.max(0,g.kick-n*5),g.reload=g===r[1]&&i.setup>=wt.setup?Math.min(2.6,i.cooldown):0;if(!o||r.length<2||r.filter(g=>T(g,o)<3.5).length<2||e.carrier!=null||e.boarding!=null||e.house!=null||e.stress>=.75||r.some(g=>g.route.length||g.walk>.2)){i.setup=0;return}const s=e.men.indexOf(o);if(e.gunner!==s&&(e.gunner=s,i.setup=0),i.setup<wt.setup){const g=Mn(e.axis-o.angle);if(o.angle+=Math.max(-1.05*n,Math.min(wt.turn*n,g)),Math.abs(Mn(e.axis-o.angle))>.08||(i.setup=Math.min(wt.setup,i.setup+n),i.setup<wt.setup))return}if(!t.supply||i.cooldown>0||t.supply.teams[e.team].ammo<wt.ammo)return;const a=zr[_e(e)],c=t.side(1-e.team).filter(g=>g.vehicle&&T(o,g.men[0])>=wt.minimum&&T(o,g.men[0])<=a.range&&is(e.axis,o,g.men[0])&&st(o,g.men[0],t.blocks)&&fn(g.men[0],t.side(e.team),t.blocks)).sort((g,x)=>T(o,g.men[0])-(g.id===e.target?100:0)-(T(o,x.men[0])-(x.id===e.target?100:0)))[0];if(!c)return;const h=bm(o,c.men[0],(c.vehicle.speed??0)<0);if(!is(e.axis,o,h)||T(o,h)>a.range||T(o,h)<wt.minimum)return;const f=Mn(Math.atan2(h.x-o.x,h.z-o.z)-o.angle);if(o.angle+=Math.max(-1.05*n,Math.min(wt.turn*n,f)),Math.abs(f)>.08)return;const d=T(o,h)*.006,p=Kl(o,F(h.x+d*(t.random()*2-1),h.z+d*(t.random()*2-1)),t.blocks);t.side(e.team).some(g=>g!==e&&k(g).some(x=>{const v=p.x-o.x,u=p.z-o.z,m=v*v+u*u,_=Math.max(0,Math.min(1,((x.x-o.x)*v+(x.z-o.z)*u)/m));return T(x,F(o.x+v*_,o.z+u*_))<(g.vehicle?2:1.2)}))||(t.supply.teams[e.team].ammo-=wt.ammo,i.cooldown=a.reload*(1+e.stress),o.kick=1,t.shells.push({kind:"atGun",army:_e(e),team:e.team,from:F(o.x,o.z),to:p,age:0,duration:Math.max(.1,T(o,p)/55)}),t.shots.push({kind:"cannon",from:F(o.x,o.z),to:p,age:0,hit:!1}))}function jf(t,e,n=t.contacts(e.team)){const i=k(e)[0];if(!i)return;const r=e.team?-1:1;if(k(e).length<2||n.some(h=>!h.vehicle&&T(i,Y(h))<12)){const h=F(i.x,Math.max(-Xe(t.blocks).bound+2,Math.min(Xe(t.blocks).bound-2,i.z+r*12)));!i.route.length&&gt(h,t.blocks,wt.radius)&&ct(e,h,t.blocks);return}const o=zr[_e(e)],s=n.filter(h=>h.vehicle&&T(i,h.men[0])<=o.range&&st(i,h.men[0],t.blocks)).sort((h,f)=>T(i,h.men[0])-T(i,f.men[0]))[0];if(s){(i.route.length||!is(e.axis,i,s.men[0]))&&$f(e,s.men[0]),e.target=s.id;return}if(i.route.length)return;const a=t.side(e.team).filter(h=>h!==e&&!h.atGun&&!h.mortar&&h.carrier==null).sort((h,f)=>T(i,Y(h))-T(i,Y(f)))[0];if(!a)return;const l=Y(a),c=F(l.x,l.z+r*10);T(i,c)>7&&gt(c,t.blocks,wt.radius)&&!n.some(h=>T(c,Y(h))<14)&&ct(e,c,t.blocks)}function Sm(t,e){const n=Y(e);return t.blocks.filter(i=>i.kind==="house"&&i.hp>0&&T(n,i)<17).sort((i,r)=>T(n,i)-T(n,r))[0]}function co(t,e){return F(t.x+e*(t.w/2+1),t.z)}function Zf(t,e,n){const i=t.blocks.indexOf(n);if(i<0||n.kind!=="house"||n.hp<=0||e.vehicle||e.mortar||e.atGun||e.carrier!=null||e.house!=null||!k(e).length)return"Вход недоступен";if(t.squads.some(l=>l.house===i&&k(l).length&&l.team===e.team))return"Дом занят";const r=Y(e),o=[1,-1].filter(l=>gt(co(n,l),t.blocks)).sort((l,c)=>T(r,co(n,l))-T(r,co(n,c)))[0];if(!o)return"Вход закрыт";const s=co(n,o),a=k(e).map(l=>ri(l,s,t.blocks));return a.some((l,c)=>T(l.at(-1)??k(e)[c],s)>1.3)?"Нет пути":(bn(e),e.engineer?.job&&(e.engineer.job.cancelled=!0),e.engineer?.work&&(e.engineer.work.cancelled=!0),e.engineer?.building!=null&&(e.engineer.building=void 0),e.mg&&yi(e),e.boarding=void 0,e.house=i,e.entry=o,e.goal=s,e.target=-1,e.deadline=t.time+30,k(e).forEach((l,c)=>l.route=a[c]),"")}function os(t,e,n){if(t.house==null)return;t.mg&&yi(t);const i=e[t.house],r=t.inside;t.house=void 0,t.inside=!1;const o=[];if(i&&n&&r){const s=n.x>i.x?1:-1;gt(co(i,s),e)&&(t.entry=s)}for(const s of k(t))if(s.route=[],s.port=void 0,!(!r||!i))if(i.hp<=0)s.hp=Math.max(0,s.hp-36),s.hit=.4,t.stress=1,s.cool=Math.max(2,s.cool);else{const a=or(co(i,t.entry),e,o);o.push(a),Object.assign(s,a),s.cool=Math.max(1,s.cool)}t.goal=Y(t)}function Kd(t){for(const e of t.squads){if(e.house==null)continue;const n=t.blocks[e.house],i=k(e);if(!n||n.hp<=0||!i.length){os(e,t.blocks);continue}if(e.inside)continue;const r=i.every(o=>T(o,e.goal)<1.9);if(t.time>=e.deadline||r&&t.squads.some(o=>o.inside&&o.house===e.house&&k(o).length)){os(e,t.blocks);continue}!r||e.stress>.75||(e.inside=!0,i.forEach((o,s)=>{const a=(s<3?1:-1)*(e.team?1:-1);o.port={index:e.house,sign:a,floor:Yu(n)},o.x=n.x+[0,-1,1,-1,1][s]*.32*n.w,o.z=n.z+a*(n.d/2-.18),o.walk=0,o.route=[],o.angle=a>0?0:Math.PI,e.mg&&s===0&&(e.axis=o.angle),o.pose=1,o.cool=Math.max(o.cool,1.1)}),e.goal=Y(e))}}function D2(t,e,n,i){if(t.level!==2||e.vehicle||e.boarding!=null)return!1;if(e.house!=null)return t.blocks[e.house].hp>130&&t.time<e.holdUntil&&(!e.inside||n.some(s=>k(e).some(a=>k(s).some(l=>T(a,l)<17&&st(a,l,t.blocks)))))?!0:(os(e,t.blocks),e.nextHold=t.time+5,!1);if(!n.length||t.time<e.nextHold||e.stress>.6||k(e).length<3)return!1;const r=Y(e);if(T(i,r)<4.4)return!1;for(const[o,s]of t.blocks.entries()){if(s.kind!=="house"||s.hp<=130||T(s,i)>13||T(r,s)>8||![1,-1].some(c=>T(r,co(s,c))<4.2))continue;const a=e.team?1:-1,l={x:s.x,z:s.z+a*(s.d/2-.18),port:{index:o,sign:a}};if(n.some(c=>!c.vehicle&&k(c).some(h=>T(l,h)<15&&st(l,h,t.blocks)))&&!Zf(t,e,s))return e.holdUntil=t.time+9,e.nextHold=t.time+16,!0}return!1}function ki(t,e,n,i,r=!1,o=t){return{salvaged:void 0,team:t,army:o,carrier:void 0,boarding:void 0,deadline:0,vehicle:void 0,mortar:void 0,atGun:void 0,engineer:void 0,id:i,goal:F(e,n),target:-1,marchContact:void 0,nextMarchFire:0,nextAntiTank:void 0,forceMarch:!1,stress:0,stance:0,house:void 0,inside:!1,entry:1,xp:0,morale:1,mg:r,axis:t?0:Math.PI,gunner:0,retrieval:void 0,setup:0,belt:24,beltTime:0,burst:0,strength:r?3:5,byRush:!1,bounding:!1,wave:0,leg:0,patrol:0,holdUntil:0,regroupUntil:0,fordAvoid:void 0,fordTask:void 0,nextHold:0,men:Array.from({length:r?3:5},(s,a)=>({x:e+(t?-1:1)*(a%3-1)*1.35,z:n+(t?-1:1)*(a>=3?1.32:0),hp:100,arrivedAt:-1,covering:!1,fireteam:a%2,port:void 0,alert:0,pose:0,fatigue:0,angle:t?0:Math.PI,phase:a*1.7,walk:0,route:[],detour:void 0,cool:a*.17,ammo:ts[o].mag,hit:0,reload:0,kick:0}))}}const k=t=>t.carrier!=null?[]:t.men.filter(e=>e.hp>0);function Y(t){let e=k(t);return e.length?e.reduce((n,i)=>F(n.x+i.x/e.length,n.z+i.z/e.length),F(0,0)):t.goal}function ct(t,e,n,i=!1,r=[]){if(t.carrier==null){if(t.engineer&&(t.engineer.building!=null&&(t.engineer.building=void 0),t.engineer.job&&(t.engineer.job.cancelled=!0),t.engineer.work&&(t.engineer.work.cancelled=!0),t.engineer.approach=void 0),t.mortar&&(t.mortar.aim=void 0,t.mortar.setup=0,i=!1),t.atGun){t.atGun.setup=0,i=!1;const o=k(t)[0];o&&T(o,e)>.25&&(t.axis=Math.atan2(e.x-o.x,e.z-o.z))}if(t.marchContact=void 0,t.nextMarchFire=0,t.forceMarch=!1,e=F(e.x,e.z),t.mg){yi(t);const o=Y(t);T(o,e)>.25&&(t.axis=Math.atan2(e.x-o.x,e.z-o.z))}if(os(t,n,e),bn(t),t.bounding=i&&!t.vehicle&&k(t).length>1,t.boarding=void 0,t.goal=e,t.target=-1,t.vehicle){Dr(t),t.vehicle.coverMove=void 0,t.vehicle.aim=void 0,t.vehicle.facing=void 0,t.vehicle.reverse=t.vehicle.repair=!1,t.men[0].route=Bi(t.men[0],e,n,t.vehicle.kind,qe(t.vehicle.kind));return}if(t.atGun){const o=k(t),s=o[0];if(!s)return;s.route=R2(s,e,n);for(const[a,l]of o.entries()){if(!a)continue;const c=F(e.x+(a===1?-.8:.8),e.z+(t.team?-1:1)*1.2);l.route=s.route.length?ri(l,c,n):[]}return}for(const{m:o,dest:s}of Kf(t,e,n,r))o.route=ri(o,s,n)}}function Kf(t,e,n,i=[]){const r=n.find(s=>s.hp>0&&s.kind=="wall"&&T(e,s)<3.8),o=Y(t);return k(t).map((s,a)=>{let l=F(e.x+(t.team?-1:1)*(a%3-1)*1.3,e.z+(t.team?-1:1)*Math.floor(a/3)*(t.stance===2?2.45:1.45));if(r){const c=a-(t.mg?1:2),h=r.w>r.d,f=(h?o.z-r.z:o.x-r.x)>0?1:-1;l=h?F(r.x+c,r.z+f):F(r.x+f,r.z+c);for(let d=0;d<6&&$l(l,i);d++)l=h?F(l.x,l.z+f):F(l.x+f,l.z)}return l=or(l,n,i),i.push(l),{m:s,dest:l}})}function U2(t,e,n){const i=[];for(const s of t)s.vehicle&&k(s).length&&i.push(...E2(s,e,t,n));for(const s of t)s.bounding&&M2(s,n);const r=t.filter(s=>s.vehicle).map(s=>s.men[0]);let o=t.filter(s=>!s.vehicle).flatMap(k);for(let s of t)for(let a of k(s)){if(s.vehicle)continue;const l=!!s.atGun&&a===k(s)[0],c=l?wt.radius:.24;if(g2(a,s,e,n),s.inside||a.covering)continue;if(a.route.length&&a.pose>1){a.walk=0;continue}for(const m of r)if(T(a,m)<1.72){let y=Math.atan2(a.x-m.x,a.z-m.z),M=F(a.x+Math.sin(y)*.24,a.z+Math.cos(y)*.24);gt(M,e,l?c:.22)&&(!l||Tr(a,M,e,c))&&Object.assign(a,M)}for(;a.route.length&&T(a,a.route[0])<(l?.05:a.route.length>1?.34:.13);)a.route.shift();const h=a.route[0];if(h&&a.detour!==h&&r.some(m=>m.walk<.1&&T(m,h)<1.76+(l?wt.radius:0))){const m=r.filter(M=>M.walk<.1).map(M=>({x:M.x,z:M.z,kind:"hull",hp:1,w:2.96,d:2.96})),_=a.route.at(-1),y=ri(a,_,vo(e,[...e,...m]),l?wt.radius:.32);y.length&&T(y.at(-1),_)<.01&&(a.route=y),a.detour=a.route[0]}const f=a.route[0];if(a.walk=0,!f)continue;const d=T(a,f);let p=(f.x-a.x)/d,g=(f.z-a.z)/d;for(let m of o)if(m!==a){let _=T(a,m);_<.82&&_>.001&&(p+=(a.x-m.x)*(.82-_)*1.7/_,g+=(a.z-m.z)*(.82-_)*1.7/_)}const x=(p*(f.x-a.x)+g*(f.z-a.z))/d;x<.48&&(p+=(.48-x)*(f.x-a.x)/d+(f.z-a.z)*.35/d,g+=(.48-x)*(f.z-a.z)/d-(f.x-a.x)*.35/d);let v=(2.85+.14*Math.cos(a.phase))*(1-.72*s.stress)*(1-.21*a.fatigue)*(s.atGun?wt.speed*(k(s).length<2?.5:1):1)*(s.bounding?1.19:s.stance?.78:1),u=F(a.x+p*v*n,a.z+g*v*n);if((!gt(u,e,c)||T(u,f)>=d)&&(u=F(a.x+(f.x-a.x)/d*Math.min(v*n,d),a.z+(f.z-a.z)/d*Math.min(v*n,d))),l&&(!Tr(a,u,e,c)||r.some(m=>T(u,m)<1.72+c))){a.walk=0;continue}if(!gt(u,e,l?c:.21)){a.route=ri(a,a.route.at(-1)??s.goal,e,l?c:.32);continue}a.walk=T(a,u)/n,a.phase+=a.walk*n*4.1,a.angle=Math.atan2(p,g),Object.assign(a,u)}return i}function _l(t,e){const n=t.player?-1:1;return e==="infantry"?F(-n,15*n):F(4*n,14*n)}function z2(t){const e=t.squads[t.player*2],n=t.squads[4+t.player],i=t.player?-1:1;e.men.forEach(r=>{r.z+=3*i}),e.men[0].hp=0,e.strength=4,e.goal=Y(e),n.men[0].hp=60,n.vehicle.engine=!0,t.squads.push(nh(t.player,8*i,14*i,t.squads.length,t.armies[t.player])),t.recoveryCourse={step:0,infantry:e.id,armor:n.id,replacements:t.supply.teams[t.player].replaced,repairStarted:!1},t.tutorial=0,t.level=0}function Ba(t,e,n){return kt(t.supply,t.player,t.player)&&e.carrier==null&&e.house==null&&!k(e).some(i=>i.route.length)&&Math.abs(e.vehicle?.speed??0)<.05&&T(Y(e),_l(t,n))<(n==="infantry"?1.8:.8)}function k2(t){const e=t.recoveryCourse;if(!e||!t.supply||e.step===9)return;const n=t.squads[e.infantry],i=t.squads[e.armor],r=i.vehicle;if(!(!n.men.some(o=>o.hp>0)||!k(i).length)&&(r.repair&&(e.repairStarted=!0),e.step===1&&T(n.goal,_l(t,"infantry"))<1&&(e.step=2),e.step===2&&(Ba(t,n,"infantry")?e.step=3:k(n).some(o=>o.route.length)||(e.step=1)),e.step===3&&(Ba(t,n,"infantry")?k(n).length===n.men.length&&t.supply.teams[t.player].replaced>e.replacements&&(e.step=4):e.step=1),e.step===5&&T(i.goal,_l(t,"armor"))<1&&(e.step=6),e.step===6&&(Ba(t,i,"armor")?e.step=7:!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=5)),e.step===7||e.step===8)){if(!Ba(t,i,"armor")){e.step=5;return}if(e.repairStarted&&i.men[0].hp>=100&&!r.engine&&!r.tracks&&!r.gun){e.step=9,t.tutorial=2;return}e.step=r.repair?8:7}}const Em=["81-мм M1","81-мм GrW 34","82-мм миномёт"],Bt={minimum:10,range:44,setup:2.5,reload:5.5,ammo:3,spread:2.2,splash:Wf.mortar.splash};function N2(t,e,n,i,r){const o=ki(t,e,n,i,!1,r);return o.men=o.men.slice(0,3),o.strength=3,o.mortar={setup:0,cooldown:0},o}function wm(t){t.mortar&&(t.mortar.setup=0,t.mortar.aim=void 0)}function ua(t,e,n){if(!e.mortar||t.winner>=0||!t.supply)return"Миномёт недоступен";if(!Number.isFinite(n.x+n.z)||Math.max(Math.abs(n.x),Math.abs(n.z))>Xe(t.blocks).bound)return"За границей карты";if(e.carrier!=null||e.boarding!=null||e.house!=null)return"Сначала высадите расчёт";if(k(e).length<2)return"Нужны два бойца";const i=T(k(e)[0],n);return i<Bt.minimum?"Слишком близко":i>Bt.range?"Вне дальности":fn(n,t.side(e.team),t.blocks)?e.stress>=.75?"Расчёт подавлен":t.supply.teams[e.team].ammo<Bt.ammo?"Не хватает боеприпасов":"":"Нужна видимая область"}function Ku(t,e,n){const i=ua(t,e,n);if(i)return i;e.marchContact=void 0,bn(e),e.target=-1,e.goal=Y(e);for(const r of k(e))r.route=[];return e.mortar.aim=F(n.x,n.z),""}function F2(t,e){const n=e.mortar;return k(e).length<2?"Нужны два бойца":e.boarding!=null?"Посадка":k(e).some(i=>i.route.length||i.walk>.2)?"Перенос":e.stress>=.75?"Подавлен":n.setup<Bt.setup?"Установка "+Math.ceil(Bt.setup-n.setup)+" с":n.aim?ua(t,e,n.aim)||(n.cooldown>0?"Заряжание "+Math.ceil(n.cooldown)+" с":"Огонь"):"Готов"}function O2(t,e,n){const i=e.mortar,r=k(e);i.cooldown=Math.max(0,i.cooldown-n);for(const f of r)f.hit=Math.max(0,f.hit-n),f.kick=Math.max(0,f.kick-n*5),f.reload=f===r[1]&&i.aim&&i.setup>=Bt.setup?Math.min(2.6,i.cooldown):0;if(r.length<2||e.carrier!=null||e.boarding!=null||e.house!=null||r.some(f=>f.route.length||f.walk>.2)){i.setup=0;return}if(e.stress>=.75){i.setup=0;return}const o=e.men.indexOf(r[0]);if(e.gunner!==o&&(e.gunner=o,i.setup=0),i.setup=Math.min(Bt.setup,i.setup+n),!i.aim||i.setup<Bt.setup||i.cooldown>0||ua(t,e,i.aim))return;const s=r[0],a=t.random()*Math.PI*2,l=Math.sqrt(t.random())*Bt.spread,c=Xe(t.blocks).bound,h=F(Math.max(-c,Math.min(c,i.aim.x+Math.cos(a)*l)),Math.max(-c,Math.min(c,i.aim.z+Math.sin(a)*l)));t.supply.teams[e.team].ammo-=Bt.ammo,i.cooldown=Bt.reload*(1+e.stress),s.angle=Math.atan2(i.aim.x-s.x,i.aim.z-s.z),s.kick=1,t.shells.push({kind:"mortar",army:_e(e),team:e.team,from:F(s.x,s.z),to:h,age:0,duration:1.8+T(s,h)/35}),t.shots.push({from:F(s.x,s.z),to:F(s.x,s.z),kind:"cannon",age:0,hit:!1,muzzle:.8})}function Jf(t,e,n=t.contacts(e.team)){const i=k(e)[0];if(!i||e.carrier!=null||e.boarding!=null)return;if(n.find(h=>T(i,Y(h))<14)||k(e).length<2){const h=e.team?-1:1,f=F(i.x,Math.min(Xe(t.blocks).bound-2,Math.max(-Xe(t.blocks).bound+2,i.z+h*12)));!i.route.length&&gt(f,t.blocks)&&ct(e,f,t.blocks),wm(e);return}const o=n.filter(h=>!h.vehicle).flatMap(k).filter(h=>!ua(t,e,h)&&!t.side(e.team).some(f=>k(f).some(d=>T(d,h)<Bt.splash+Bt.spread))).sort((h,f)=>T(i,h)-T(i,f))[0];if(o){(!e.mortar.aim||T(e.mortar.aim,o)>2)&&Ku(t,e,o);return}if(e.mortar.aim=void 0,i.route.length)return;const s=t.side(e.team).filter(h=>h!==e&&!h.mortar&&!h.atGun&&!h.mg&&h.carrier==null).sort((h,f)=>T(i,Y(h))-T(i,Y(f)))[0];if(!s)return;const a=Y(s),l=F(a.x,a.z+(e.team?-18:18));if(T(i,l)<6||!gt(l,t.blocks)||Math.max(Math.abs(l.x),Math.abs(l.z))>Xe(t.blocks).bound||n.some(h=>T(l,Y(h))<18))return;const c=ri(i,l,t.blocks);c.length&&T(c.at(-1),l)<1&&ct(e,l,t.blocks)}function B2(t){t.supplyCourse={step:0,firstNew:t.squads.length,unit:-1,enemyScore:t.score[1-t.player]},t.tutorial=0,t.level=0}function G2(t){const e=t.supplyCourse,n=t.supply;if(!e||!n||e.step===7)return;const i=n.teams[t.player];if(e.step===1&&i.queue?.unit==="infantry"&&(e.step=2),e.step===2){const s=t.squads.find(a=>a.id>=e.firstNew&&a.team===t.player&&!a.vehicle&&!a.mg&&k(a).length);s&&(e.unit=s.id,e.step=3)}const r=t.squads[e.unit],o=n.nodes[3];!r||!k(r).length||(e.step===4&&T(r.goal,o)<2&&(e.step=5),e.step===5&&kt(n,t.player,3)&&k(r).some(s=>T(s,o)<=4.4)&&(e.enemyScore=t.score[1-t.player],e.step=6),e.step===6&&(kt(n,t.player,3)?t.score[1-t.player]<e.enemyScore-1&&(e.step=7,t.tutorial=2):e.step=5))}const Qf=t=>["frontier","district"].includes(t.worldId??"")&&t.nodes.length===9&&!t.layout,Jd=t=>t?.layout?.sites??(t&&Qf(t)?um:en[t?.worldId??"crossing"].sites),ss=t=>t.layout?.links??(Qf(t)?$y:en[t.worldId??"crossing"].links),zn=t=>Zy(en[t?.worldId??"crossing"]),Tm=4.4,eh=30,xn={heavy:{men:205,ammo:0,fuel:84,time:22},destroyer:{men:145,ammo:0,fuel:52,time:15},mg:{men:105,ammo:0,fuel:0,time:11},mortar:{men:140,ammo:0,fuel:0,time:14},atGun:{men:160,ammo:0,fuel:0,time:16},engineer:{men:110,ammo:0,fuel:0,time:12},infantry:{men:115,ammo:0,fuel:0,time:10},carrier:{men:95,ammo:0,fuel:24,time:9},scout:{men:85,ammo:0,fuel:20,time:8},light:{men:120,ammo:0,fuel:35,time:13},barrage:{men:0,ammo:45,fuel:0,time:0},armor:{men:150,ammo:0,fuel:65,time:17},replace:{men:19,ammo:0,fuel:0,time:0},repair:{men:0,ammo:0,fuel:12,time:0},drill:{men:55,ammo:45,fuel:0,time:0},rally:{men:0,ammo:30,fuel:0,time:0}};function Uo(t,e,n=-1){return{x:t,z:e,owner:n,progress:n===-1?0:n===0?1:-1,contested:!1}}function Qd(){return{men:160,ammo:45,fuel:38,opening:void 0,trained:!1,rallyUntil:0,nextRally:0,nextBarrage:0,fireSeed:0,queue:null,produced:0,replaced:0,captured:0}}function H2(t="crossing"){const e=en[t];return{worldId:t,layout:e.sectorScale==null?void 0:{links:e.links.map(([n,i])=>[n,i]),sites:[...e.sites],resourceScale:e.sectorScale},forward:[],nodes:e.sectors?.map((n,i)=>({...Uo(n.x,n.z,i<2?i:-1),resource:n.resource}))??[Uo(0,e.hub,0),Uo(0,-e.hub,1),Uo(e.crossings[0],0),Uo(0,0),Uo(e.crossings[2],0)],teams:[Qd(),Qd()]}}function kt(t,e,n){const i=ss(t);if(i){const s=new Set,a=[e];for(const l of a){const c=t.nodes[l];if(!(!c||c.owner!==e||c.contested||s.has(l))){s.add(l);for(const[h,f]of i){const d=h===l?f:f===l?h:-1;d>=0&&!s.has(d)&&a.push(d)}}}return s.has(n)}const r=t.nodes[e];if(r.owner!==e||r.contested)return!1;const o=t.nodes[n];return o.owner!==e||o.contested?!1:n===e||n>=2||t.nodes.slice(2).some(s=>s.owner===e&&!s.contested)}function hi(t,e,n){return(t.forward??[]).some(i=>i.team===e&&T(n,i)<8)||T(n,zn(t)[e])<=6||t.nodes.some((i,r)=>kt(t,e,r)&&T(i,n)<=Tm+1)}function el(t,e){return t.nodes[e]?.resource??(Qf(t)?e<2?"manpower":e<5?"victory":e===5||e===7?"ammo":"fuel":void 0)??en[t.worldId??"crossing"].sectors?.[e]?.resource??(e<2?"manpower":e===2?"ammo":e===4?"fuel":"victory")}function Ml(t,e){let n=1,i=.1,r=.08,o=0;return t.nodes.forEach((s,a)=>{if(kt(t,e,a))if(a<2)n+=1.1,i+=.22,r+=.2;else{const l=el(t,a);(!en[t.worldId??"crossing"].links||l==="victory")&&o++;const h=a>=5?t.layout?.resourceScale??1:1;n+=.4*h,i+=(l==="ammo"?1.15:.28)*h,r+=(l==="fuel"?1.05:.19)*h}}),{men:n,ammo:i,fuel:r,flags:o}}function th(t,e){const n=t.supply?.teams[e].queue;return t.squads.filter(i=>i.team===e&&i.men.some(r=>r.hp>0)).reduce((i,r)=>i+(r.vehicle?ji[r.vehicle.kind??"armor"]:r.engineer?ji.engineer:r.atGun?ji.atGun:r.mortar?ji.mortar:r.mg?ji.mg:ji.infantry),0)+(n?ji[n.unit]:0)+zm(t,e).reduce((i,r)=>i+ji[r.unit],0)}function Jl(t,e,n,i){if(!t.supply||t.winner>=0)return"Бой завершён";const r=t.supply.teams[e],o=xn[n];if(n==="heavy"||n==="destroyer"||n==="carrier"||n==="armor"||n==="mg"||n==="mortar"||n==="atGun"||n==="engineer"||n==="infantry"||n==="scout"||n==="light"){if((n==="heavy"||n==="destroyer")&&!Ja(t.armies[e],n))return"Другая армия";const s=X2(t,e,n);if(s)return s;if(!t.base&&r.queue)return"Штаб занят";if(th(t,e)+ji[n]>eh)return"Лимит армии";if(n!=="mg"&&n!=="mortar"&&n!=="atGun"&&n!=="engineer"&&n!=="infantry"&&t.side(e).filter(a=>a.vehicle).length+zm(t,e).filter(a=>!["infantry","mg","mortar","atGun","engineer"].includes(a.unit)).length>=2)return"Максимум две машины"}if(n==="replace"||n==="repair"){if(!i||i.team!==e||!k(i).length)return"Выберите подразделение";if(n==="replace"&&i.house!=null)return"Покиньте дом";if(n==="replace"&&(i.vehicle||k(i).length===i.men.length))return"Нужен неполный отряд";if(n==="repair"&&(!i.vehicle||i.men[0].hp>=100||i.vehicle.repair))return"Ремонт не требуется";if(n==="repair"&&!oh(t,i))return"Нужны инженеры рядом: до 6 м";if(n!=="repair"&&!hi(t.supply,e,Y(i)))return"Нужна база или связанный сектор"}return n==="barrage"&&(r.nextBarrage??0)>t.time?"Орудия заняты · "+Math.ceil(r.nextBarrage-t.time)+" с":n==="rally"&&r.nextRally>t.time?"Связь восстанавливается":n==="drill"&&r.trained?"Подготовка завершена":r.men<o.men?"Не хватает резервов":r.ammo<o.ammo?"Не хватает боеприпасов":r.fuel<o.fuel?"Не хватает топлива":""}function rn(t,e,n,i,r){const o=Jl(t,e,n,i);if(o)return o;if(n==="repair"&&i?.vehicle){const l=oh(t,i);return i.marchContact=void 0,Dr(i),i.vehicle.aim=void 0,i.vehicle.facing=void 0,i.vehicle.coverMove=void 0,i.men[0].route=[],i.vehicle.speed=0,rh(t,l,i)}const s=t.supply.teams[e],a=xn[n];if(n==="barrage"){if(!r||!Number.isFinite(r.x+r.z)||Math.max(Math.abs(r.x),Math.abs(r.z))>Xe(t.blocks).bound||!fn(r,t.side(e),t.blocks))return"Нужна видимая цель";s.nextBarrage=t.time+Li.cooldown,s.fireSeed||(s.fireSeed=(t.seed+(e+1)*7879)%2147483646+1);const l=()=>(s.fireSeed=s.fireSeed*16807%2147483647)/2147483647;for(let c=0;c<Li.rounds;c++){const h=l()*2*Math.PI,f=c===0?0:Math.sqrt(l())*Li.spread;t.shells.push({kind:"barrage",team:e,from:F(r.x,r.z),to:F(r.x+Math.cos(h)*f,r.z+Math.sin(h)*f),age:0,duration:Li.delay+c*Li.interval})}}if(s.men-=a.men,s.ammo-=a.ammo,s.fuel-=a.fuel,n==="heavy"||n==="destroyer"||n==="carrier"||n==="mg"||n==="mortar"||n==="atGun"||n==="engineer"||n==="infantry"||n==="armor"||n==="light"||n==="scout"){const l=Um(t,e,n);l?l.queue={unit:n,due:t.time+a.time,men:a.men,ammo:a.ammo,fuel:a.fuel}:s.queue={unit:n,due:t.time+a.time}}if(n==="drill"&&(s.trained=!0),n==="rally"){s.nextRally=t.time+35,s.rallyUntil=t.time+9;for(const l of t.side(e))l.stress=0,l.morale=Math.min(1,l.morale+.35)}if(n==="replace"&&i){const l=i.men.findIndex(h=>h.hp<=0),c=or(Y(i),t.blocks,t.squads.flatMap(k));i.mg&&i.men[i.gunner]?.hp<=0&&(yi(i),i.gunner=i.men.indexOf(Ur(i))),i.men[l]={...ki(e,c.x,c.z,i.id,!1,t.armies[e]).men[l],...c,arrivedAt:t.time,cool:1.5},i.strength=k(i).length,i.morale=Math.min(1,i.morale+.08),s.replaced++}return""}function ep(t,e,n){const i=t.supply.teams[e],r=n?n.queue:i.queue;if(!r||t.time<r.due)return;const o=e?-1:1,s=t.squads.length;for(const a of[0,-5,4,-10,12,-14,16]){const l=n?t.blocks[n.block]:zn(t.supply)[e],c=F(l.x+a*o,l.z-(n?o*(t.blocks[n.block].d/2+2):0)),h=r.unit==="engineer"?nh(e,c.x,c.z,s,t.armies[e]):r.unit==="atGun"?C2(e,c.x,c.z,s,t.armies[e]):r.unit==="mortar"?N2(e,c.x,c.z,s,t.armies[e]):r.unit!=="infantry"&&r.unit!=="mg"?xl(e,s,c.x,c.z,r.unit,t.armies[e]):ki(e,c.x,c.z,s,r.unit==="mg",t.armies[e]);if(h.men.every(f=>gt(f,t.blocks,h.vehicle?qe(h.vehicle.kind):h.atGun&&f===h.men[0]?wt.radius:.32))&&!t.squads.some(f=>f.men.some(d=>(d.hp>0||f.vehicle)&&h.men.some(p=>T(p,d)<(h.vehicle?qe(h.vehicle.kind)+.06:h.atGun&&p===h.men[0]?wt.radius:.45)+(f.vehicle?qe(f.vehicle.kind)+.06:f.atGun&&d===k(f)[0]?wt.radius:.45))))){t.squads.push(h),n?n.queue=null:i.queue=null,i.produced++;return}}}function V2(t,e){ah(t);const n=t.supply,i=[0,1].map(s=>t.side(s).flatMap(k));for(const s of n.nodes){const[a,l]=i.map(h=>h.some(f=>T(s,f)<=Tm));if(s.contested=a&&l,a===l)continue;const c=a?0:1;s.progress=Math.max(-1,Math.min(1,s.progress+(a?1:-1)*e/5)),s.owner!==-1&&s.owner!==c&&(a?s.progress>=0:s.progress<=0)&&(s.owner=-1),s.progress===(c===0?1:-1)&&s.owner!==c&&(s.owner=c,n.teams[c].captured++)}const r=[Ml(n,0),Ml(n,1)];for(const s of[0,1]){const a=n.teams[s],l=r[s];a.men=Math.min(480,a.men+e*l.men),a.ammo=Math.min(180,a.ammo+e*l.ammo),a.fuel=Math.min(150,a.fuel+e*l.fuel);const c=Eb(t,s);a.ammo=Math.min(180,a.ammo+e*c.ammo),a.fuel=Math.min(150,a.fuel+e*c.fuel),ep(t,s);for(const f of t.base?.facilities??[])f.team===s&&$n(t,f)&&!t.blocks[f.block].unfinished&&ep(t,s,f);for(const f of t.side(s))f.vehicle?.repair&&!t.side(s).some(d=>d.engineer?.job?.kind==="repair"&&d.engineer.job.target===f.id)&&(f.vehicle.repair=!1);const h=r[1-s].flags-l.flags;h>0&&(t.score[s]=Math.max(0,t.score[s]-e*h))}G2(t),k2(t),t.zone=n.nodes[3].progress;const o=[0,1].map(s=>t.score[s]<=0||!t.side(s).length&&(t.base?!t.base.facilities.some(a=>a.team===s&&$n(t,a)):!n.teams[s].queue));(o[0]||o[1])&&(t.winner=o[0]&&o[1]?2:o[0]?1:0)}const Am=["Тыловой эшелон","Пионеры","Сапёры"],Un={cost:20,seconds:8,reach:6,limit:6,hp:140,repairBonus:6};function nh(t,e,n,i,r){const o=ki(t,e,n,i,!1,r);return o.men=o.men.slice(0,4),o.strength=4,o.engineer={},o}function fo(t,e,n=!1){Is(t,e);const i=e.engineer,r=i?.job;if(i?.building!=null&&(i.building=void 0),!(!i||!r)){if(r.kind==="repair"){const o=t.squads[r.target];o?.vehicle&&(o.vehicle.repair=!1)}r.kind==="sandbags"&&t.supply&&(t.supply.teams[e.team].men+=r.paid),i.job=void 0,i.approach=void 0,n&&(i.interruptedUntil=t.time+3)}}function fa(t,e){return!e.engineer||t.winner>=0?"Работа недоступна":e.carrier!=null||e.boarding!=null||e.house!=null?"Сначала выйдите из дома или БТР":k(e).length<2?"Нужны два бойца":t.shells.some(n=>n.kind==="barrage"&&n.age>0&&T(Y(e),n.from)<Cn)?"Площадка под обстрелом":e.stress>=.65||k(e).some(n=>n.hit>0)?"Расчёт под огнём":""}function ih(t,e){const n=Y(t),i=Math.abs(e.x-n.x)>Math.abs(e.z-n.z);return{x:e.x,z:e.z,w:i?.65:4,d:i?4:.65,hp:Un.hp,kind:"wall",fieldwork:t.team}}function Cm(t,e,n){const i=Xe(t.blocks);return!Number.isFinite(n.x+n.z)||Math.abs(n.x)+n.w/2+.4>i.bound||Math.abs(n.z)+n.d/2+.4>i.bound?"За границей карты":i.river&&Math.abs(n.z)<4.2+n.d/2?"Нельзя строить на переправе":[-1,0,1].some(o=>[-1,0,1].some(s=>ca(n.x+o*n.w/2,n.z+s*n.d/2,.3,i)))?"Нужна сухая земля":fn(n,t.side(e.team),t.blocks)?t.blocks.some(o=>o.hp>0&&Math.abs(n.x-o.x)<(n.w+o.w)/2+.3&&Math.abs(n.z-o.z)<(n.d+o.d)/2+.3)?"Место занято":[...t.side(e.team),...t.contacts(e.team)].some(o=>k(o).some(s=>Math.hypot(Math.max(0,Math.abs(s.x-n.x)-n.w/2),Math.max(0,Math.abs(s.z-n.z)-n.d/2))<(o.vehicle?qe(o.vehicle.kind)+.3:.45)))?"Отойдите от места постройки":t.squads.some(o=>o!==e&&o.team===e.team&&o.engineer?.job?.kind==="sandbags"&&!o.engineer.job.cancelled&&Math.abs(o.engineer.job.point.x-n.x)<4.5&&Math.abs(o.engineer.job.point.z-n.z)<4.5)?"Рядом уже идёт постройка":"":"Нужна видимая область"}function Rm(t,e,n){const i=fa(t,e);return i||(t.supply?e.engineer.job||e.engineer.work?"Сначала отмените текущую работу":Number.isFinite(n.x+n.z)?k(e).filter(o=>T(o,n)<=Un.reach).length<2?"Подведите двух бойцов ближе: 6 м":t.blocks.filter(o=>o.fieldwork===e.team).length+t.squads.filter(o=>o.team===e.team&&o.engineer?.job?.kind==="sandbags"&&!o.engineer.job.cancelled).length>=Un.limit?"Лимит укреплений: 6 за бой":t.supply.teams[e.team].men<Un.cost?"Не хватает резервов":Cm(t,e,ih(e,n)):"За границей карты":"Нужно снабжение")}function Pm(t){t.engineer?.building!=null&&(t.engineer.building=void 0),bn(t),t.target=-1,t.marchContact=void 0,k(t).forEach(e=>e.route=[]),t.goal=Y(t)}function Im(t,e,n){const i=Rm(t,e,n);if(i)return i;const r=ih(e,n);return Pm(e),t.supply.teams[e.team].men-=Un.cost,e.engineer.approach=void 0,e.engineer.interruptedUntil=void 0,e.engineer.job={kind:"sandbags",point:F(n.x,n.z),vertical:r.d>r.w,progress:0,paid:Un.cost},""}function Lm(t,e,n){return!n.vehicle||n.team!==e.team||!k(n).length?"Нужна своя повреждённая машина":n.men[0].hp>=100?"Ремонт не требуется":n.men[0].hit>0?"Машина под огнём":n.men[0].route.length||Math.abs(n.vehicle.speed)>.1?"Сначала остановите машину":k(e).filter(i=>T(i,n.men[0])<=Un.reach).length<2?"Подведите двух бойцов ближе: 6 м":t.squads.some(i=>i!==e&&i.engineer?.job?.kind==="repair"&&i.engineer.job.target===n.id&&!i.engineer.job.cancelled)?"У машины уже есть расчёт":""}function rh(t,e,n){const i=fa(t,e)||(e.engineer.job||e.engineer.work||e.engineer.building!=null?"Сначала отмените текущую работу":"")||Lm(t,e,n);if(i)return i;if(!n.vehicle.repair){if(t.supply){if(t.supply.teams[e.team].fuel<xn.repair.fuel)return"Не хватает топлива";t.supply.teams[e.team].fuel-=xn.repair.fuel}n.vehicle.repair=!0,n.men[0].route=[],n.marchContact=void 0}return Pm(e),e.engineer.approach=void 0,e.engineer.interruptedUntil=void 0,e.engineer.job={kind:"repair",target:n.id},""}function W2(t,e){Mb(t,e),bb(t,e);const n=new Set;for(const i of t.squads){const r=i.engineer,o=r?.job;if(!(!r||!o)){if(o.cancelled||fa(t,i)||k(i).some(s=>s.route.length||s.walk>.2)){fo(t,i,!0);continue}for(const s of k(i))s.reload=(t.time*2+s.fireteam*.4)%2.6;if(o.kind==="sandbags"){const s={...o.point,w:o.vertical?.65:4,d:o.vertical?4:.65,hp:Un.hp,kind:"wall",fieldwork:i.team};if(k(i).filter(a=>T(a,o.point)<=Un.reach).length<2||Cm(t,i,s)){fo(t,i,!0);continue}o.progress+=e*k(i).length/4,o.progress>=Un.seconds&&(t.blocks.push(s),t.revision++,r.job=void 0)}else{const s=t.squads[o.target];if(!s||!s.vehicle?.repair||Lm(t,i,s)||s.men[0].hit>0||n.has(s.id)){fo(t,i,s?.men[0].hp!==100);continue}n.add(s.id),s.men[0].hp=Math.min(100,s.men[0].hp+e*Un.repairBonus),s.men[0].hp>=100&&(s.vehicle.engine=s.vehicle.tracks=s.vehicle.gun=s.vehicle.repair=!1,r.job=void 0)}}}}function Dm(t,e){const n=e.engineer,i=n.building==null?void 0:t.base?.facilities[n.building];return i&&t.blocks[i.block]?.hp>0?`Стройка ${Math.floor(i.progress/si[i.kind].time*100)}%`:n.work?gb(n.work.kind)+" "+Math.floor(Math.min(1,n.work.progress/n.work.seconds)*100)+"%":n.job?.kind==="sandbags"?`Мешки ${Math.floor(Math.min(1,n.job.progress/Un.seconds)*100)}%`:n.job?.kind==="repair"?"Ремонт техники":(n.interruptedUntil??0)>t.time?"Работа прервана":k(e).length<2?"Нужны два бойца":"Готов к работе"}function yl(t,e,n=t.contacts(e.team)){const i=e.engineer;if(i.job?.kind==="repair"&&!t.squads[i.job.target]?.vehicle?.repair&&fo(t,e),i.job||i.work||i.building!=null||wb(t,e,n))return!0;if(fa(t,e)||n.some(o=>T(Y(o),Y(e))<14))return i.approach=void 0,!1;const r=t.side(e.team).filter(o=>o.vehicle&&o.men[0].hp<95&&!o.men[0].route.length).sort((o,s)=>T(Y(e),o.men[0])-T(Y(e),s.men[0]))[0];if(r&&T(Y(e),r.men[0])<30){if(!rh(t,e,r))return!0;const o=F(r.men[0].x+4.5,r.men[0].z);if(T(Y(e),r.men[0])>Un.reach&&gt(o,t.blocks))return(!k(e).some(s=>s.route.length)||T(e.goal,o)>2)&&ct(e,o,t.blocks),i.approach=r.id,!0}if(i.approach=void 0,(i.nextWork??0)>t.time)return!1;if(i.nextWork=t.time+5,t.supply?.nodes.some(o=>o.owner===e.team&&!o.contested&&T(Y(e),o)<3.5)){const o=Y(e),s=F(o.x,o.z+(e.team?1:-1)*4.5);if(!Im(t,e,s))return!0}return!1}function oh(t,e){return t.side(e.team).filter(n=>n.engineer&&!n.engineer.job&&!n.engineer.work&&n.engineer.building==null&&!fa(t,n)&&k(n).filter(i=>T(i,e.men[0])<=Un.reach).length>=2).sort((n,i)=>T(Y(n),Y(e))-T(Y(i),Y(e)))[0]}const si={hq:{men:150,ammo:0,fuel:0,time:24,w:6,d:5,hp:700,requires:void 0},barracks:{men:100,ammo:0,fuel:0,time:20,w:6,d:5,hp:450,requires:void 0},support:{men:140,ammo:0,fuel:25,time:28,w:7,d:5,hp:500,requires:"barracks"},motor:{men:200,ammo:0,fuel:55,time:36,w:8,d:6,hp:650,requires:"support"}},q2=[{hq:"Командный пункт",barracks:"Казармы",support:"Центр поддержки",motor:"Танковый парк"},{hq:"Комендатура",barracks:"Пехотные казармы",support:"Оружейная рота",motor:"Бронетанковый цех"},{hq:"Полевой штаб",barracks:"Стрелковые казармы",support:"Батальон поддержки",motor:"Танковый завод"}],as=(t,e,n)=>q2[t.armies[e]][n];function js(t){if(t==="engineer")return"hq";if(t==="infantry"||t==="mg")return"barracks";if(t==="mortar"||t==="atGun")return"support";if(["scout","light","carrier","armor","destroyer","heavy"].includes(t))return"motor"}const $n=(t,e)=>t.blocks[e.block]?.hp>0,Ir=(t,e)=>$n(t,e)&&!t.blocks[e.block].unfinished;function Um(t,e,n){return t.base?.facilities.find(i=>i.team===e&&i.kind===js(n)&&Ir(t,i))}const zm=(t,e)=>t.base?.facilities.filter(n=>n.team===e&&n.queue).map(n=>n.queue)??[];function X2(t,e,n){if(!t.base||!js(n))return"";const i=Um(t,e,n);return i?i.queue?as(t,e,i.kind)+": очередь занята":"":"Нужно здание: "+as(t,e,js(n))}const sh=(t,e,n,i=1)=>{const r=t.supply.teams[e];for(const o of["men","ammo","fuel"])r[o]+=n[o]*i};function km(t,e,n){const i=t.base?.facilities[n];return!i||i.team!==e||!i.queue?"Очередь пуста":(sh(t,e,i.queue),i.queue=null,"")}function ah(t){if(t.base){for(const e of t.base.facilities)if(!$n(t,e)){e.queue&&km(t,e.team,e.id);const n=e.builder==null?void 0:t.squads[e.builder];n?.engineer?.building===e.id&&(n.engineer.building=void 0),e.builder=void 0}}}function lh(t,e){return!t.base||!t.supply||t.winner>=0?"Строительство недоступно":!e?.engineer||!k(e).length?"Выберите инженеров":k(e).length<2?"Нужны два бойца":e.carrier!=null||e.boarding!=null||e.house!=null?"Сначала выйдите из дома или БТР":e.stress>=.65||k(e).some(n=>n.hit>0)?"Расчёт под огнём":e.engineer.job||e.engineer.work||e.engineer.building!=null?"Инженеры заняты":""}function Ql(t,e,n){if(!t.base||!t.supply||t.winner>=0)return"Строительство недоступно";if(t.base.facilities.some(o=>o.team===e&&o.kind===n&&$n(t,o)))return"Такое здание уже есть";if(t.base.facilities.filter(o=>o.team===e).length>=32)return"Лимит строительных площадок за бой";const i=si[n],r=t.supply.teams[e];return i.requires&&!t.base.facilities.some(o=>o.team===e&&o.kind===i.requires&&Ir(t,o))?"Сначала: "+as(t,e,i.requires):r.men<i.men?"Не хватает резервов":r.fuel<i.fuel?"Не хватает топлива":""}function ec(t,e,n,i,r=!0){const o=si[n];return{...F(i.x,i.z),kind:"factory",w:o.w,d:o.d,hp:r?o.hp*.2:o.hp,maxHp:o.hp,facility:n,owner:e,unfinished:r}}function Ju(t,e,n,i,r=!1){const o=ec(t,e,n,i),s=Xe(t.blocks),a=zn(t.supply)[e];return!Number.isFinite(i.x+i.z)||Math.abs(i.x)+o.w/2+1>s.bound||Math.abs(i.z)+o.d/2+1>s.bound?"За границей карты":T(i,a)>26?"Стройте у своей базы: до 26 м":Math.abs(i.x)<5+o.w/2?"Оставьте центральный выезд свободным":[-1,0,1].some(c=>[-1,0,1].some(h=>ca(i.x+c*o.w/2,i.z+h*o.d/2,.5,s)))?"Нужна сухая земля":!r&&!fn(i,t.side(e),t.blocks)?"Нужна видимая область":t.supply.nodes.some(c=>Math.hypot(Math.max(0,Math.abs(c.x-i.x)-o.w/2),Math.max(0,Math.abs(c.z-i.z)-o.d/2))<6)?"Не перекрывайте сектор":t.blocks.some(c=>c.hp>0&&Math.abs(c.x-i.x)<(c.w+o.w)/2+(c.kind==="factory"?3:.6)&&Math.abs(c.z-i.z)<(c.d+o.d)/2+(c.kind==="factory"?3:.6))?"Место занято":[...t.side(e),...t.contacts(e)].some(c=>k(c).some(h=>Math.hypot(Math.max(0,Math.abs(h.x-i.x)-o.w/2),Math.max(0,Math.abs(h.z-i.z)-o.d/2))<(c.vehicle?2.1:.7)))?"Отведите подразделение от площадки":""}function ch(t,e,n,i=!1){const r=zn(t.supply)[e],o=e?-1:1;for(const s of[-3,-13,1,-21])for(const a of[-13,13,-22,22]){const l=F(a*o,r.z+s*o);if(!Ju(t,e,n,l,i))return l}for(let s=-20;s<=2;s+=3)for(let a=-24;a<=24;a+=3){const l=F(a,r.z+s*o);if(!Ju(t,e,n,l,i))return l}}function Nm(t,e,n,i){return[F(n.x-n.w/2-2,n.z),F(n.x+n.w/2+2,n.z),F(n.x,n.z-n.d/2-2),F(n.x,n.z+n.d/2+2)].sort((o,s)=>T(Y(e),o)-T(Y(e),s)).find(o=>gt(o,i)&&T(ri(Y(e),o,i).at(-1)??Y(e),o)<1)}function uh(t,e,n){const i=t.base?.facilities[n];if(!i||i.team!==e.team||!$n(t,i)||Ir(t,i))return"Нет незавершённой постройки";const r=lh(t,e);if(r)return r;if(i.builder!=null&&t.squads[i.builder]?.engineer?.building===n)return"На площадке уже есть инженеры";const o=Nm(t,e,t.blocks[i.block],t.blocks);return o?(ct(e,o,t.blocks),e.engineer.building=n,i.builder=e.id,""):"Нет пути к площадке"}function Fm(t,e,n,i){const r=lh(t,e)||Ql(t,e.team,n)||Ju(t,e.team,n,i);if(r)return r;const o=ec(t,e.team,n,i),s=vo(t.blocks,[...t.blocks,o]);return Nm(t,e,o,s)?"":"Нет пути к площадке"}function Om(t,e,n,i){const r=Fm(t,e,n,i);if(r)return r;const o=ec(t,e.team,n,i),s=si[n],a={id:t.base.facilities.length,team:e.team,kind:n,block:t.blocks.length,progress:0,queue:null,paid:{men:s.men,ammo:0,fuel:s.fuel}};return sh(t,e.team,a.paid,-1),t.blocks.push(o),t.base.facilities.push(a),t.revision++,uh(t,e,a.id)}function Y2(t,e,n){const i=t.base?.facilities[n];return!i||i.team!==e||!$n(t,i)||Ir(t,i)?"Постройку нельзя отменить":(sh(t,e,i.paid,Math.max(0,1-i.progress/si[i.kind].time)),i.cancelled=!0,t.blocks[i.block].hp=0,t.revision++,ah(t),"")}function $2(t,e){if(!(!t.base||t.winner>=0)){ah(t);for(const n of t.base.facilities){const i=t.blocks[n.block];if(!$n(t,n)||!i.unfinished||n.builder==null)continue;const r=t.squads[n.builder];if(!r?.engineer||r.engineer.building!==n.id||k(r).length<2||r.carrier!=null||r.boarding!=null||r.house!=null||r.engineer.job){r?.engineer?.building===n.id&&(r.engineer.building=void 0),n.builder=void 0;continue}if(r.stress>=.65||k(r).some(l=>l.hit>0))continue;const o=k(r).filter(l=>T(l,i)<9);if(o.length<2)continue;for(const l of o)l.route=[];const s=si[n.kind],a=n.progress;n.progress=Math.min(s.time,n.progress+e*o.length/4),i.hp=Math.min(s.hp,i.hp+(n.progress-a)/s.time*s.hp*.8),n.progress>=s.time&&(i.unfinished=!1,r.engineer.building=void 0,n.builder=void 0,t.revision++)}}}function j2(t){if(!(!t.supply||t.tutorial>=0||t.base)){for(let e=t.blocks.length-1;e>=0;e--){const n=t.blocks[e];[0,1].some(i=>{const r=zn(t.supply)[i],o=i?-1:1;return Math.abs(n.x)<27&&(n.z-r.z)*o>=-19&&(n.z-r.z)*o<=4})&&t.blocks.splice(e,1)}t.base={facilities:[]},t.score=[300,300];for(const e of[0,1]){const n=ch(t,e,"hq",!0);if(!n)throw new Error("Нет места для штаба");const i=ec(t,e,"hq",n,!1);t.base.facilities.push({id:t.base.facilities.length,team:e,kind:"hq",block:t.blocks.length,progress:si.hq.time,queue:null,paid:{men:0,ammo:0,fuel:0}}),t.blocks.push(i);const r=zn(t.supply)[e],o=or(r,t.blocks,t.squads.flatMap(k),.8);t.squads.push(nh(e,o.x,o.z,t.squads.length,t.armies[e]))}t.revision++}}function Z2(t,e){if(!t.base)return;let n=t.side(e).find(a=>a.engineer&&!a.engineer.job&&!a.engineer.work&&a.engineer.building==null);if(!t.side(e).some(a=>a.engineer)){rn(t,e,"engineer");return}if(!n||lh(t,n))return;const i=t.base.facilities.find(a=>a.team===e&&$n(t,a)&&!Ir(t,a)&&a.builder==null);if(i){uh(t,n,i.id);return}const r=["hq","barracks","support","motor"].find(a=>!t.base.facilities.some(l=>l.team===e&&l.kind===a&&$n(t,l)));if(!r||Ql(t,e,r))return;const o=t.supply.teams[e];if(t.side(e).some(a=>a.vehicle&&a.men[0].hp<70)&&o.fuel<si[r].fuel+xn.repair.fuel)return;const s=ch(t,e,r);s&&Om(t,n,r,s)}function Bm(t){return _e(t)===2&&t.vehicle?.kind==="destroyer"}function K2(t,e,n){const i=k(e),r=e.mg&&i.length>=2?Ur(e):void 0;let o,s=1/0;for(const a of t.side(1-e.team))for(const l of k(a))for(const c of i){if(n&&c.cool>.2)continue;const h=c===r,f=e.vehicle?ot(_e(e),e.vehicle.kind).range:h?Zl.range:ts[_e(e)].range,d=T(c,l);if(e.vehicle&&a.vehicle&&ns(_e(e),e.vehicle.kind)||d>=f||a.vehicle&&!e.vehicle&&(e.mg||c!==i[0]||d>ir||ot(_e(a),a.vehicle.kind).armor[ps(l,c)]>jl*(oi.min+oi.width)))continue;const p=d-(a.id===e.target?e.vehicle?40:35:0)-(e.vehicle&&a.vehicle?18:0);p>=s||!st(c,l,t.blocks)||e.vehicle&&!ns(_e(e),e.vehicle.kind)&&_m(t,e,l)||(s=p,o={unit:a,point:l})}return o}function J2(t,e){const n=t.vehicle,i=t.men[0],r=e.point,o=ot(_e(t),n.kind);if(Bm(t))return!0;const s=Math.abs(Mn(Math.atan2(r.x-i.x,r.z-i.z)-n.turret));if(s<.12)return!1;const a=s/(o.slew*(n.gun?.36:1)),l=e.unit.vehicle?.speed??r.walk,c=r.x+Math.sin(r.angle)*l*a-(i.x+Math.sin(i.angle)*n.speed*a),h=r.z+Math.cos(r.angle)*l*a-(i.z+Math.cos(i.angle)*n.speed*a);return Math.hypot(c,h)>o.range||Math.abs(Mn(Math.atan2(c,h)-n.turret))>s*1.45+.03}function Vc(t,e,n){const i=e.marchContact;i&&(ct(e,i.goal,t.blocks,i.bounds),e.byRush=i.rush,e.vehicle&&(e.vehicle.reverse=i.reverse),e.target=i.target,e.nextMarchFire=t.time+n)}function Q2(t){if(!(t.tutorial>=0&&t.tutorial<3))for(const e of t.squads){if(e.engineer?.job){e.marchContact=void 0;continue}if(e.atGun){e.marchContact=void 0;continue}if(e.mortar){e.marchContact=void 0;continue}if(e.bounding)continue;let n=e.marchContact;const i=k(e),r=e.vehicle;if(!i.length){e.marchContact=void 0;continue}if(n&&T(e.goal,n.goal)>.1){e.marchContact=void 0;continue}if(e.forceMarch||e.carrier!=null||e.boarding!=null||e.house!=null||e.retrieval||r?.repair||r?.aim){e.marchContact=void 0;continue}if(t.shells.some(a=>a.kind==="barrage"&&a.age>0&&i.some(l=>T(l,a.from)<Cn+(r?.passenger!=null?6.5:0)))||t.time<e.regroupUntil||e.stress>.75||e.morale<.35||!!r?.coverMove||!!r&&i[0].hp<35){n&&Vc(t,e,.5);continue}if(r&&(r.traffic||t.squads.some(a=>a.vehicle?.traffic?.other===e.id))){e.marchContact=void 0,e.nextMarchFire=t.time+.5;continue}if(n)for(const a of i)a.route=[],a.walk=0;if(!n&&(!i.some(a=>a.route.length)||t.time<(e.nextMarchFire??0)))continue;if(n&&t.time>=n.until){Vc(t,e,.75);continue}if(n&&t.time<n.checkAfter)continue;const s=K2(t,e,!n);if(!s){n?(n.checkAfter=t.time+.2,t.time-n.lastSeen>=.35&&Vc(t,e,.15)):e.nextMarchFire=t.time+.2;continue}if(!n){if(r&&!J2(e,s)){e.nextMarchFire=t.time+.2;continue}if(!i.some(l=>l.cool<=.2)){e.nextMarchFire=t.time+.2;continue}n={goal:{...e.goal},bounds:e.bounding,rush:e.byRush,reverse:r?.reverse??!1,target:e.target,until:t.time+8,lastSeen:t.time,checkAfter:t.time+.2},bn(e);for(const l of i)l.route=[],l.walk=0;e.marchContact=n}if(n.lastSeen=t.time,n.checkAfter=t.time+.2,e.target=s.unit.id,r&&Bm(e))r.facing=Math.atan2(s.point.x-i[0].x,s.point.z-i[0].z);else if(!r&&e.mg){const a=Ur(e);a&&!is(e.axis,a,s.point)&&ml(e,s.point)}}}const Gm=7,fh=20,eb=20,Qu=18,Hm=70,hh=["Липкая граната","Фаустпатрон","Граната РПГ-43"];function Vm(t,e){return t.winner<0&&t.tutorial<0&&(t.mechanized||t.squads.some(n=>!!n.vehicle))&&!e.vehicle&&!e.mg&&!e.mortar&&!e.atGun&&!e.engineer?.job&&e.house==null&&e.carrier==null&&e.boarding==null&&k(e).length>0}function tc(t,e){if(!Vm(t,e))return"Приказ недоступен этому отряду";if(e.stress>=.75)return"Отряд подавлен";if((e.nextAntiTank??0)>t.time)return"ПТ-приказ восстанавливается";const n=t.supply?.teams[e.team];if(n&&n.ammo<fh)return"Не хватает боеприпасов"}function Wm(t,e,n){const i=n.men[0];if(!n.vehicle||n.team===e.team||i.hp<=0)return;let r,o=Gm;for(const s of k(e)){const a=T(s,i);a>o||r&&a===o||!st(s,i,t.blocks)||(r=s,o=a)}return r}function qm(t,e,n){const i=tc(t,e);if(i)return i;const r=n?.vehicle,o=n?.men[0];if(!n||!o||!r||n.team===e.team||o.hp<=0)return"Выберите вражескую машину";const s=Wm(t,e,n);if(!s)return"Машина вне дальности или за преградой";e.nextAntiTank=t.time+eb;const a=t.supply?.teams[e.team];a&&(a.ammo-=fh),s.alert=3.5,s.kick=1,s.cool=Math.max(s.cool,.8),s.angle=Math.atan2(o.x-s.x,o.z-s.z),o.hp=Math.max(0,o.hp-Qu),o.hit=.45,r.repair=!1,o.hp>0&&o.hp<=Hm&&(r.engine=!0),o.hp===0&&(r.speed=0,o.route=[]);const l=ju(s),c=F(o.x,o.z);_e(e)===1&&t.shots.push({from:l,to:c,kind:"rocket",muzzle:ks(s),age:0,hit:!0}),t.shots.push({from:c,to:c,kind:"impact",age:0,hit:!0}),e.xp+=2}function tb(t,e){if(!(e.team===t.player||t.level<2||tc(t,e))){for(const n of t.side(1-e.team))if(n.vehicle&&!n.vehicle.engine&&n.men[0].hp<=Hm+Qu&&n.men[0].hp>Qu&&!qm(t,e,n))return}}function Xm(t){return F(0,t.player?-12:12)}function nb(t){const e=xl(t.player,t.squads.length,0,t.player?-30:30,"carrier",t.armies[t.player]);t.squads.push(e),t.transportCourse={step:0,infantry:t.player*2,carrier:e.id},t.tutorial=0,t.level=0}function ib(t){const e=t.transportCourse;if(!e||e.step===0||e.step===6)return;const n=t.squads[e.infantry],i=t.squads[e.carrier],r=i.vehicle;if(!k(i).length||!n.men.some(s=>s.hp>0))return;e.step===1&&n.boarding===i.id&&(e.step=2),e.step===2&&(n.carrier===i.id?e.step=3:n.boarding==null&&(e.step=1));const o=Xm(t);if(e.step===3||e.step===4){if(r.passenger!==n.id){e.step=1;return}e.step===3&&T(i.goal,o)<1&&(e.step=4),e.step===4&&!i.men[0].route.length&&Math.abs(r.speed)<.05&&(e.step=T(i.men[0],o)<.8?5:3)}e.step===5&&r.passenger===n.id&&(i.men[0].route.length||Math.abs(r.speed)>.05||T(i.men[0],o)>=.8)&&(e.step=3),e.step===5&&n.carrier==null&&r.passenger==null&&T(Y(n),o)<8&&(e.step=6,t.tutorial=2)}function Ns(t,e){const n=t.player?-1:1,i=e==="hull"?F(-6,9):e==="reverse"?F(5,18):F(-2,11);return F(i.x*n,i.z*n)}function rb(t){const e=t.squads.find(i=>i.team===t.player&&i.vehicle),n=e.men[0];n.x=0,n.z=t.player?-14:14,e.goal=F(n.x,n.z),t.armorCourse={step:0,unit:e.id},t.tutorial=0,t.level=0}function Wc(t,e,n,i){const r=t.armorCourse,o=n==="hull"?1:n==="reverse"?3:5;r?.unit===e&&r.step===o&&T(i,Ns(t,n))<2&&r.step++}function ob(t){const e=t.armorCourse;if(!e||e.step===0||e.step===7)return;const n=t.squads[e.unit],i=n.vehicle,r=n.men[0];if(!(r.hp<=0)){if(e.step===2&&i.facing==null){const o=Ns(t,"hull");e.step=Math.abs(Mn(Math.atan2(o.x-r.x,o.z-r.z)-r.angle))<.25&&Math.abs(i.speed)<.05?3:1}e.step===4&&(i.reverse?!r.route.length&&Math.abs(i.speed)<.05&&(e.step=T(r,Ns(t,"reverse"))<.8?5:3):e.step=3),e.step===6&&!i.aim&&(t.shells.some(o=>o.team===t.player&&T(o.from,r)<1&&T(o.to,Ns(t,"fire"))<2)?(e.step=7,t.tutorial=2):e.step=5)}}const Xo=.62,dh=1.06;function sb(t,e,n){if(!t.mg||t.retrieval||t.setup<=0||t.house!=null||t.boarding!=null||t.carrier!=null||t.bounding)return;const i=t.men[t.gunner];if(!i||i.hp>0||i.port)return;const r=t.men.filter(o=>o.hp>0);if(!(r.length<2||r.some(o=>o.route.length||o.walk>.2)))for(const o of r.sort((s,a)=>T(i,s)-T(i,a))){const s=T(i,o);if(s>3.5)break;const a=Math.max(1,Math.ceil(s/.15));let l=!0;for(let c=0;c<=a;c++){const h=F(o.x+(i.x-o.x)*c/a,o.z+(i.z-o.z)*c/a);if(!gt(h,e,.25)||n.some(f=>f.vehicle&&T(f.men[0],h)<1.85)){l=!1;break}}if(l){yi(t),t.gunner=t.men.indexOf(o),t.retrieval={x:i.x,z:i.z,angle:i.angle,left:3,lifting:!1},o.route=[F(i.x,i.z)];return}}}function ab(t,e){const n=t.retrieval;if(!n)return;const i=t.men[t.gunner];if(n.lifting||(n.left-=e),!i||i.hp<=0||t.men.filter(r=>r.hp>0).length<2||t.house!=null||t.boarding!=null||n.left<=0){i&&(i.route=[]),yi(t);return}if(T(i,n)>.16){(!i.route.length||n.lifting)&&yi(t);return}i.route=[],i.walk=0,n.lifting||(i.angle=n.angle),n.lifting=!0}function Ym(t,e,n){const i=Math.ceil(T(t,e)/.24);for(let r=1;r<i;r++){const o=r/i;if(!gt(F(t.x+(e.x-t.x)*o,t.z+(e.z-t.z)*o),n,.18))return!1}return!0}function $m(t,e,n){const i=e.vehicle;if(i?.kind!=="carrier"||e.team!==n.team||!k(e).length||n.house!=null||n.vehicle||n.atGun||!k(n).length||i.passenger!=null||i.repair)return"Посадка недоступна";if(t.squads.some(o=>o!==n&&o.boarding===e.id))return"Уже идёт посадка";if(n.stress>.75)return"Отряд подавлен";const r=e.men[0];return e.marchContact=void 0,r.route=[],e.goal=F(r.x,r.z),i.reverse=!1,ct(n,F(r.x,r.z),t.blocks),n.boarding=e.id,n.deadline=t.time+24,""}function ph(t,e){const n=e.vehicle;if(n?.passenger==null)return"Нет пассажиров";const i=e.men[0],r=i.hp<=0,o=t.squads[n.passenger];if(!r&&(Math.abs(n.speed)>.1||i.route.length))return"Сначала остановитесь";const s=o.men.filter(c=>c.hp>0),a=[],l=t.squads.filter(c=>c!==e&&c!==o);for(let c=2.7;c<=6.5&&a.length<s.length;c+=.9)for(let h=0;h<20&&a.length<s.length;h++){const f=i.angle+Math.PI+(h%2?1:-1)*Math.ceil(h/2)*Math.PI/10,d=F(i.x+c*Math.sin(f),i.z+c*Math.cos(f));!gt(d,t.blocks,.32)||!Ym(i,d,t.blocks)||a.some(p=>T(p,d)<.96)||l.some(p=>p.vehicle?T(p.men[0],d)<qe(p.vehicle.kind)+.45:k(p).some(g=>T(g,d)<.88))||a.push(d)}return!r&&a.length<s.length?"Нет места для высадки":(delete n.passenger,delete n.riders,o.carrier=void 0,o.stress=r?1:Math.max(o.stress,.15),s.forEach((c,h)=>{r&&(c.hp=a[h]?Math.max(0,c.hp-45):0),a[h]&&Object.assign(c,a[h]),c.route=[],c.walk=0,c.cool=Math.max(c.cool,r?3:1)}),o.goal=Y(o),"")}function tp(t){for(const e of t.squads){if(e.boarding!=null){const r=t.squads[e.boarding],o=r?.vehicle;if(!o||!k(r).length||!k(e).length||o.passenger!=null||o.repair||t.time>=e.deadline||r.men[0].route.length){e.boarding=void 0;for(const a of k(e))a.route=[];continue}const s=r.men[0];if(Math.abs(o.speed)>.1||e.stress>.75||!k(e).every(a=>T(a,s)<4.3&&Ym(a,s,t.blocks)))continue;o.riders=k(e).length,o.passenger=e.id,e.carrier=r.id,e.boarding=void 0,e.target=-1}if(e.carrier==null)continue;const n=t.squads[e.carrier],i=n.men[0];for(const r of e.men)r.hp>0&&(r.x=i.x,r.z=i.z,r.route.length=0,r.walk=0);i.hp<=0&&ph(t,n)}}function lb(t,e){const n=t.contacts(e),i=e?-1:1,r=Xe(t.blocks),o=t.side(e),s=o.find(a=>a.vehicle);for(const[a,l]of o.entries()){if(l.engineer&&yl(t,l,n))continue;if(l.atGun){jf(t,l,n);continue}if(l.mortar){Jf(t,l,n);continue}const c=Y(l),h=p=>T(Y(p),c)-(p.vehicle&&l.vehicle?18:0)+(p.vehicle&&!l.vehicle?6:0),f=n.slice().sort((p,g)=>h(p)-h(g))[0],d=r.id==="crossing"?[F(0,i*2),F(0,-i*19),F(20,-i*23),F(23,0),F(20,i*24),F(0,i*28),F(-24,i*23),F(-23,0),F(-23,-i*22),F(-3,-i*30)]:[F(0,i*2),F(0,-i*r.hub),F(r.crossings[2],-i*(r.hub+6)),F(r.crossings[2],0),F(r.crossings[2],i*r.hub),F(0,i*(r.base-2)),F(r.crossings[0],i*r.hub),F(r.crossings[0],0),F(r.crossings[0],-i*r.hub),F(0,-i*r.base)];if(!(l.vehicle?.coverMove&&gl(t,l,n))){if(t.level>0&&ot(t.armies[e]).penetration<ot(t.armies[1-e]).penetration&&t.time<40&&l.vehicle&&c.z*i>-8&&(!f||T(c,Y(f))>ot(_e(l),l.vehicle?.kind).range)){const p=F(r.crossings[e?0:2],i*(Math.abs(c.x)<Math.abs(r.crossings[e?0:2])-4?6:-10));(T(l.goal,p)>1||!k(l)[0].route.length)&&ct(l,p,t.blocks);continue}if(f){if(gl(t,l,n))continue;l.target=f.id;const p=Y(f),g=l.vehicle?ot(_e(l),l.vehicle?.kind).range:f.vehicle?9:ts[_e(l)].range,x=T(c,p),u=(!l.vehicle&&f.vehicle?k(l).slice(0,1):k(l)).some(m=>k(f).some(_=>T(m,_)<g&&st(m,_,t.blocks)));if(!l.vehicle&&t.level>0&&a===1&&x>16&&Math.abs(c.x)>12&&Math.sign(c.z)===i){const m=F(c.x<0?r.crossings[0]:r.crossings[2],-i*12);T(l.goal,m)>2&&ct(l,m,t.blocks);continue}if(t.level>0&&!l.vehicle&&a===0&&s&&t.time<23&&x>19&&(T(c,Y(s))>6||n.some(m=>m.vehicle&&m.men[0].hp>45))){for(const m of k(l))m.route=[];l.goal=c;continue}if(u&&x<g+1){for(const m of k(l))m.route=[];l.goal=c}else{const m=l.vehicle&&t.level>0&&t.time<80?F(p.x+(c.x-p.x)*.46,p.z+(c.z-p.z)*.46):p;(T(m,l.goal)>3||!k(l).some(_=>_.route.length))&&ct(l,m,t.blocks),l.target=f.id}}else k(l).some(p=>p.route.length)||(l.patrol===0&&(l.patrol=a===1?e?3:7:0),ct(l,d[l.patrol%d.length],t.blocks),l.patrol++)}}}function cb(t,e,n){const i=e.vehicle,r=k(e)[0],o=i?.coverMove,s=t.supply;if(!i||!o)return!1;const a=r&&(r.hp<64||r.hp<100&&(i.engine||i.tracks||i.gun));if(t.level!==2||i.kind!=="armor"||!s||!a||i.repair||s.teams[e.team].fuel<xn.repair.fuel||hi(s,e.team,r))return o.service&&(i.coverMove=void 0),!1;const l=qe(i.kind),c=Lr(t.blocks,i.kind),h=[...t.squads.filter(u=>u!==e&&u.team===e.team),...n],f=u=>{if(!gt(u,c,l)||t.shells.some(_=>_.kind==="barrage"&&_.age>0&&T(u,_.from)<Cn+1)||h.some(_=>_.vehicle&&T(u,_.men[0])<l+qe(_.vehicle.kind)+.3))return!1;const m=[u,F(u.x+l+.4,u.z),F(u.x-l-.4,u.z),F(u.x,u.z+l+.4),F(u.x,u.z-l-.4)];return!n.some(_=>{const y=_.vehicle&&ot(_e(_),_.vehicle.kind);return y&&y.penetration<=0?!1:k(_).some(M=>T(u,M)<(y?y.range+2:ir+1.5)&&m.some(b=>st(b,M,t.blocks)))})},d=u=>{let m=r,_=0;if(!f(m))return!1;for(const y of u){if(_+=T(m,y),_>40)return!1;const M=Math.ceil(T(m,y)*2);for(let b=1;b<=M;b++)if(!f(F(m.x+(y.x-m.x)*b/M,m.z+(y.z-m.z)*b/M)))return!1;m=y}return!0},p=u=>f(u)&&!h.some(m=>!m.vehicle&&k(m).some(_=>T(u,_)<l+.5));if(o.service)return o.until>t.time&&T(e.goal,o.point)<1.3&&hi(s,e.team,o.point)&&p(o.point)&&d(r.route)&&(r.route.length||i.traffic||T(r,o.point)<1.5)?(e.target=-1,!0):(i.coverMove=void 0,!1);if(o.until<=t.time||T(r,o.point)>1.5||T(e.goal,o.point)>1.3||(o.serviceAfter??0)>t.time)return!1;o.serviceAfter=t.time+5;const x=[zn(s)[e.team],...s.nodes.filter((u,m)=>kt(s,e.team,m))].flatMap(u=>[[0,0],[3,0],[-3,0],[0,3],[0,-3],[2,2],[-2,2],[2,-2],[-2,-2]].map(([m,_])=>F(u.x+m,u.z+_))).filter(u=>T(r,u)<=40&&hi(s,e.team,u)&&p(u)).sort((u,m)=>T(r,u)-T(r,m)),v=ot(_e(e),i.kind);for(const u of x.slice(0,4)){const m=Bi(r,u,t.blocks,i.kind,l,40);if(!m.length||T(m.at(-1),u)>.1||!d(m))continue;const _=Math.cos(Math.atan2(m[0].x-r.x,m[0].z-r.z)-r.angle)<-.5;let y=0,M=0,b=r.angle,w=r;for(const S of m){y+=T(w,S);const E=Math.atan2(S.x-w.x,S.z-w.z)+(_?Math.PI:0);M+=Math.abs(Mn(E-b))/(v.turn*(i.tracks?.42:1)),b=E,w=S}const R=Math.max(8,6+y/(v.speed*(i.engine?.43:1)*(i.tracks?.52:1)*(_?.53:1))+M);if(!(y>40||R>40))return ct(e,u,t.blocks),i.reverse=_,i.coverMove={...o,point:{...e.goal},until:t.time+R,service:!0},!0}return!1}function qc(t,e,n,i){const r=t.supply.nodes[e],o=t.supply.nodes[n],s=o.x-r.x,a=o.z-r.z,l=Math.hypot(s,a);return l>.1?F(r.x+s*i/l,r.z+a*i/l):F(r.x,r.z)}function jm(t,e,n,i){const r=t.supply,o=Xe(t.blocks),s=k(e),a=r?.nodes[i];if(t.level!==2||!r||!o.links||i<5||i>8||!a||a.owner===e.team||e.vehicle||e.mg||e.house!=null||e.carrier!=null||e.boarding!=null||s.length<3||e.stress>.65||e.morale<.35||!kt(r,e.team,e.team))return!1;const l=Y(e);if(T(l,a)>(e.fordTask?.index===i?30:13))return!1;const c=Xf(t,a,n,s);if(!c.length)return!1;const h=s[0],f=c.find(M=>T(h,M.men[0])<=ir&&h.cool<=.5&&st(h,M.men[0],t.blocks)&&ot(_e(M),M.vehicle.kind).armor[ps(M.men[0],h)]<jl*(oi.min+oi.width));if(f){bn(e);for(const M of s)M.route=[];return e.goal=l,e.target=f.id,!0}const d=[...t.squads.filter(M=>M!==e&&M.team===e.team),...n],p=es([...t.blocks,...d.filter(M=>M.vehicle&&(M.team!==e.team||M.men[0].walk<.1)).map(M=>({x:M.men[0].x,z:M.men[0].z,w:2.96,d:2.96,hp:100,kind:"vehicle"}))],o.id),g=t.shells.filter(M=>M.kind==="barrage"&&M.age>0).map(M=>M.from),x=M=>!g.some(b=>T(b,M)<Cn+1),v=M=>x(M)&&c.every(b=>T(M,b.men[0])>ot(_e(b),b.vehicle.kind).range+1||!st(M,b.men[0],t.blocks)),u=r.nodes[e.team],m=Math.atan2(u.x-l.x,u.z-l.z),_=[l];for(const M of[0,-.6,.6,-1.2,1.2])for(const b of[6,10,14,18])_.push(F(l.x+Math.sin(m+M)*b,l.z+Math.cos(m+M)*b));const y=_.filter(M=>gt(M,p,1.7)&&v(M)).sort((M,b)=>T(l,M)-T(l,b));for(const M of y.slice(0,2)){const b=d.filter(S=>!S.vehicle).flatMap(k).map(S=>({...F(S.x,S.z),clearance:.9})),w=Kf(e,M,t.blocks,b),R=[];for(const{m:S,dest:E}of w){if(!v(E)||!gt(E,p))break;const L=ri(S,E,p,.32,28),I=L.at(-1)??S;if(T(I,E)>.75||!v(I))break;let U=S,B=!0;for(const q of L){const W=Math.max(1,Math.ceil(T(U,q)*2));for(let Q=1;Q<=W;Q++){const $=F(U.x+(q.x-U.x)*Q/W,U.z+(q.z-U.z)*Q/W);if(!gt($,p)||!x($)||c.some(se=>st($,se.men[0],t.blocks)&&T($,se.men[0])<T(S,se.men[0])-1.5)){B=!1;break}}if(!B)break;U=q}if(!B)break;R.push({m:S,route:L})}if(R.length===s.length){bn(e),e.goal=F(M.x,M.z),e.target=-1;for(const{m:S,route:E}of R)S.route=E;return e.regroupUntil=t.time+5,e.fordTask?.index!==i&&(e.fordTask={index:i,until:t.time+22}),Yf(t,e,n),!0}}return!1}const np=new WeakMap;function ub(t,e){let n=np.get(t);return(!n||n.time!==t.time||n.used.has(e))&&(n={time:t.time,used:new Set,contacts:[0,1].map(i=>t.contacts(i).map(r=>({...r,vehicle:r.vehicle?{...r.vehicle}:void 0,men:r.men.filter(o=>o.arrivedAt!==t.time).map(o=>({...o}))})).filter(r=>r.men.length))},np.set(t,n)),n.used.add(e),n.contacts[e]}function fb(t,e,n,i,r){const o=t.supply,s=e.team,a=s?-1:1;if(!t.level||!kt(o,s,s)||!e.vehicle&&!e.fordTask)return;const l=x=>x.fordTask&&x.fordTask.until>t.time&&x.house==null&&x.boarding==null&&k(x).length>=3&&o.nodes[x.fordTask.index].owner!==s,c=e.vehicle,h=c?n.filter(x=>l(x)&&!r.has(x.fordTask.index)).sort((x,v)=>T(Y(e),o.nodes[x.fordTask.index])-T(Y(e),o.nodes[v.fordTask.index]))[0]:l(e)?e:void 0;if(!h)return;const f=h.fordTask.index,d=o.nodes[f],p=f>=5?Xf(t,d,i,k(h))[0]:vl(t,d,i),g=h.fordTask.last;if(c){if(!["armor","heavy","destroyer"].includes(c.kind??"armor")||e.men[0].hp<45||T(Y(e),d)>25)return;if(r.add(f),p){const x=Y(p);return T(x,Y(e))<ot(_e(e),c.kind).range-.4&&st(x,Y(e),t.blocks)?(e.men[0].route=[],e.goal=Y(e),{index:f,target:p.id}):{index:f,point:f>=5?qc(t,f,s,6):F(d.x,a*6),target:p.id}}return{index:f,point:f>=5?qc(t,f,s,g?8:1.5):F(d.x,a*(g?8:1.5))}}if(p){if(f>=5){if(!jm(t,e,i,f)&&T(e.goal,d)<5){for(const x of k(e))x.route=[];e.goal=Y(e)}return{index:f}}if(T(e.goal,d)<5&&!Zu(t,e,i,d)){for(const x of k(e))x.route=[];e.goal=Y(e)}return{index:f}}return g?{index:f}:e.stress>.55?{index:f}:{index:f,point:f>=5?qc(t,f,s,1.1):F(d.x,a*1.1)}}function Zm(t,e){if(!t.supply||!t.breakthrough||!t.level||t.time>=14)return"bridge";const n=t.supply.teams[e];if(!n.opening){const i=(Math.imul(t.seed^(e?22883:10609),e?22695477:1664525)>>>0)/4294967296;n.opening=i<.34?"bridge":i<.67?"screen":"flank"}return n.opening}function hb(t,e){const n=e.team,i=t.supply;if(!i||e.id!==n*2||e.vehicle||e.house!=null||!kt(i,n,n)||e.stress>.45)return;const r=Zm(t,n),o=n?-1:1;if(r==="screen"&&t.time<8){const s=Xe(t.blocks).id==="crossing"?t.blocks.find(a=>a.kind==="wall"&&a.x===-6*o&&a.z===6*o&&a.hp>60):t.blocks.filter(a=>a.kind==="wall"&&a.hp>60&&a.z*o>0&&a.z*o<Xe(t.blocks).hub).sort((a,l)=>T(a,F(0,o*10))-T(l,F(0,o*10)))[0];if(s)return{point:s,index:3}}if(r==="flank"){const s=n?2:4,a=i.nodes[s];if(a.owner!==n&&!a.contested)return{point:a,index:s}}}function Km(t,e,n,i){const r=n.length?n.reduce((o,s)=>T(o,t)<=T(s,t)?o:s):F(t.x,t.z+(e?5:-5));return Zs(t,r,i)}function ha(t,e){const n=[];for(const i of e)if(!(i.team!==t[0]?.team||t.includes(i)||i.inside||i.carrier!=null))if(i.vehicle){const r=i.men[0],o=r.hp>0?r.route.at(-1)??r:r,s=Math.max(2,qe(i.vehicle.kind)+.5);n.push({...F(o.x,o.z),clearance:s}),o!==r&&n.push({...F(r.x,r.z),clearance:s})}else for(const r of k(i)){const o=r.route.at(-1)??r;n.push({...F(o.x,o.z),clearance:o===r?.82:.95})}return n}function Jm(t,e,n,i,r=[]){const o=Array.isArray(t)?t:[t];if(!mh(o)||Math.max(Math.abs(e.x),Math.abs(e.z))>Xe(n).bound||n.some(a=>a.hp>0&&a.kind==="house"&&Mi(e,a)))return;const s=ha(o,r);return o.flatMap((a,l)=>Kf(a,Qm(a,e,l,n),n,s).map(({dest:c})=>({squad:a.id,dest:c,quality:Km(c,a.team,i,n)})))}function mh(t){return t.length>0&&t.every(e=>!e.vehicle&&e.house==null&&e.carrier==null&&e.boarding==null&&k(e).length>0)}function Qm(t,e,n,i){if(n===0||i.some(l=>l.kind==="wall"&&l.hp>0&&T(l,e)<3.8))return e;const r=Y(t).z-e.z,o=Math.abs(r)>1?Math.sign(r):t.team?-1:1,s=Math.abs(e.z)<3?3:2,a=e.z+o*s*n;return Math.abs(a)<=Xe(i).bound?F(e.x,a):F(e.x,e.z-o*s*n)}function ip(t,e,n,i=[]){const r=ha(t,i);t.forEach((o,s)=>ct(o,Qm(o,e,s,n),n,o.byRush,r))}function db(t){const e=new Map;for(const n of t.shells)n.kind==="barrage"&&n.age>0&&e.set(`${n.from.x}/${n.from.z}`,n.from);return[...e.values()]}function pb(t,e,n){const i=Y(e),r=Cn+(e.vehicle?.passenger!=null?6.5:0),o=n.reduce((p,g)=>!p||T(i,g)<T(i,p)?g:p,void 0);if(!t.level||!o||T(i,o)>=r)return!1;const s=p=>n.every(g=>T(p,g)>r),a=e.vehicle?qe(e.vehicle.kind):.32,l=e.vehicle?Lr(t.blocks,e.vehicle.kind):t.blocks;if(!e.vehicle?.repair&&k(e).every(p=>{const g=p.route.at(-1)??p;return s(g)&&gt(g,l,a)}))return!0;const c=ha([e],t.squads),h=c.map(p=>({...p,clearance:(p.clearance??.95)+(e.vehicle?a:0)})),f=Math.atan2(i.x-o.x,i.z-o.z),d=[];for(const p of e.vehicle?.passenger!=null?[16,19,22]:[9,12,15])for(let g=0;g<16;g++){const x=f+g*Math.PI/8,v=F(Math.round(o.x+p*Math.sin(x)),Math.round(o.z+p*Math.cos(x)));s(v)&&gt(v,l,a)&&!$l(v,h)&&d.push(v)}d.sort((p,g)=>T(i,p)-T(i,g));for(const p of d.slice(0,8)){const g=ri(i,p,l,a);if(!(!g.length||T(g.at(-1),p)>.01))return ct(e,p,t.blocks,!1,[...c,...n.map(x=>({...x,clearance:Cn+.25}))]),!0}return e.vehicle&&(ct(e,i,t.blocks),e.men[0].route=[]),!0}function Ga(t){const e=t.vehicle;return t.men[0].hp<100&&!!e&&(e.engine||e.tracks||e.gun)}function e0(t,e,n,i){const r=t.nodes[i];return i>=2&&r.z*(n?-1:1)>0&&r.owner!==n&&!r.contested&&e.some(([o,s])=>o===i&&kt(t,n,s)||s===i&&kt(t,n,o))}function t0(t,e){return F(t.x,t.z+e*1.1)}function rp(t,e,n){const i=t.supply,r=e.team,o=r?-1:1,s=ss(i),a=Y(e);if(!s)return F(i.nodes[2].owner!==r?i.nodes[2].x:i.nodes[4].x,o*5);const l=i.nodes.filter((c,h)=>e0(i,s,r,h)).sort((c,h)=>T(a,c)-T(a,h));for(const c of l){const h=t0(c,o);if(n.some(d=>T(d,h)<.01))continue;const f=Bi(a,h,t.blocks,"carrier",qe("carrier"));if(f.length&&T(f.at(-1),h)<1.5)return h}}function mb(t,e){Z2(t,e);for(const u of t.side(e))u.engineer&&yl(t,u,t.contacts(e));const n=t.supply,i=n.teams[e],r=t.side(e),o=e?-1:1,s=ub(t,e);Zm(t,e);const a=r.filter(u=>u.vehicle),l=r.filter(u=>!u.vehicle&&!u.mortar&&!u.atGun),c=(r.some(u=>u.mortar)?Bt.ammo*3:0)+(r.some(u=>u.atGun)?wt.ammo*3:0);if(t.level>0&&i.ammo>=xn.barrage.ammo+c&&(i.nextBarrage??0)<=t.time){const u=s.flatMap(k),m=r.flatMap(k),_=u.filter(y=>y.walk<.35&&!m.some(M=>T(y,M)<Cn+.2)).map(y=>({m:y,count:u.filter(M=>T(y,M)<4&&M.walk<.35).length})).sort((y,M)=>M.count-y.count)[0];_&&_.count>=4&&rn(t,e,"barrage",void 0,_.m)}if(!i.queue&&t.level>0&&a.length===1&&l.length>=2&&i.produced===0){const u=(Math.imul(t.seed^e*9973,48271)>>>0)%3,m=s.some(y=>y.vehicle)?"light":["carrier","light","scout"][u],_=!kt(n,e,e)||a[0].men[0].hp<70||Ga(a[0])?xn.repair.fuel:0;i.fuel-xn[m].fuel>=_?rn(t,e,m):i.fuel-xn.scout.fuel>=_&&rn(t,e,"scout")}if(!i.queue&&t.level&&a.length===1&&l.length>=2&&l.some(u=>T(Y(u),zn(n)[e])<11)&&i.produced>0&&rn(t,e,"carrier"),i.queue||t.level>0&&t.time>30&&l.length>=2&&i.ammo>=wt.ammo*3&&s.some(u=>u.vehicle)&&!t.squads.some(u=>u.team===e&&u.atGun&&u.men.some(m=>m.hp>0))&&rn(t,e,"atGun"),i.queue||t.level>0&&t.time>30&&l.length>=2&&!t.squads.some(u=>u.team===e&&u.engineer&&u.men.some(m=>m.hp>0))&&(a.some(u=>u.men[0].hp<90&&hi(n,e,u.men[0]))||t.time>65)&&i.men>=xn.engineer.men+20&&rn(t,e,"engineer"),!i.queue){const u=t.level>0&&!a.length&&l.length>=2,m=u&&i.fuel>48&&kt(n,e,4)&&l.length>=3;if(!(u&&(t.breakthrough||s.some(y=>y.vehicle))&&!rn(t,e,e2(t.armies[e])))&&(!u||rn(t,e,"armor")&&!m)){const y=t.level>0&&l.length>=2&&!t.squads.some(b=>b.team===e&&b.mg&&b.men.some(w=>w.hp>0))&&s.some(b=>!b.vehicle),M=t.level>0&&t.time>35&&i.ammo>=30&&l.some(b=>b.mg)&&s.some(b=>!b.vehicle)&&!r.some(b=>b.mortar);rn(t,e,y?"mg":M?"mortar":"infantry")}}t.level&&r.some(u=>u.stress>.6||u.morale<.35)&&rn(t,e,"rally"),t.level&&l.length>=3&&i.ammo>60&&rn(t,e,"drill");const h=db(t),f=new Set(r.filter(u=>pb(t,u,h)).map(u=>u.id)),d=new Map;for(const u of r.filter(m=>m.atGun))f.has(u.id)||(k(u).length<u.men.length&&hi(n,e,Y(u))&&rn(t,e,"replace",u),jf(t,u,s));for(const u of r.filter(m=>m.mortar))f.has(u.id)||(k(u).length<u.men.length&&hi(n,e,Y(u))&&rn(t,e,"replace",u),Jf(t,u,s));const p=ss(n),g=a.filter(u=>u.vehicle?.kind==="carrier");for(const u of g){if(f.has(u.id))continue;const m=Y(u),_=p?g.filter(b=>b!==u&&!f.has(b.id)&&t.time<b.holdUntil&&(b.vehicle.passenger!=null||l.some(w=>w.boarding===b.id&&t.time<w.deadline))).map(b=>b.goal):[],y=u.vehicle.passenger;if(y!=null){const b=s.some(w=>T(m,Y(w))<13);if(p&&!b&&t.time<u.holdUntil){const w=n.nodes.findIndex((R,S)=>S>=2&&R.z*o>0&&T(u.goal,t0(R,o))<.01);if(w>=0&&!e0(n,p,e,w)){const R=rp(t,u,_);if(R){ct(u,R,t.blocks);continue}u.holdUntil=t.time}}if(b||T(m,u.goal)<4||t.time>=u.holdUntil){if(u.men[0].route=[],!ph(t,u)&&b){const w=t.squads[y],R=Y(w);h.every(S=>T(R,S)>Cn+8)&&Hc(t,w,s,R,!0)}}else u.men[0].route.length||ct(u,u.goal,t.blocks);continue}const M=l.find(b=>!f.has(b.id)&&T(Y(b),m)<11&&T(m,zn(n)[e])<10&&b.boarding==null&&(!t.level||k(b).length>(b.mg?1:2)));if(M&&!l.some(b=>b.boarding===u.id)){const b=rp(t,u,_);if(b&&!$m(t,u,M)){u.goal=b;const w=ot(_e(u),"carrier").speed;u.holdUntil=t.time+(p?Math.max(32,24+T(m,b)/w*1.8):32)}}}const x=new Set;for(const u of l){const m=u.fordTask;m&&Yf(t,u,s),m&&(m.until<=t.time||n.nodes[m.index].owner===e||!kt(n,e,e)||u.boarding!=null||u.house!=null||k(u).length<3)&&(m.until<=t.time&&(u.fordAvoid={index:m.index,until:t.time+10}),u.fordTask=void 0)}let v=!1;for(const u of[...l,...a]){let m=function(L){(u.vehicle?.traffic||u.marchContact)&&T(u.goal,L)<1.35||(T(u.goal,L)>1.35||!k(u).some(I=>I.route.length)&&T(_,L)>4.3)&&ct(u,L,t.blocks,t.level===2&&!u.vehicle&&u.stress>.22&&u.morale>=.4&&k(u).length>=3&&T(_,L)>7&&s.length>0&&!t.shells.some(I=>I.kind==="barrage"&&I.age>0&&T(_,I.from)<Cn))};if(f.has(u.id)||u.boarding!=null||u.vehicle?.passenger!=null||l.some(L=>L.boarding===u.id)||(u.vehicle&&(u.vehicle.facing=void 0),u.engineer&&yl(t,u,s)))continue;const _=Y(u),y=s.slice().sort((L,I)=>T(_,Y(L))-T(_,Y(I)))[0];if(t.level&&u.vehicle&&(u.men[0].hp<64||Ga(u))&&oh(t,u)&&!s.some(L=>T(Y(L),_)<14)&&rn(t,e,"repair",u),t.level&&hi(n,e,_)&&(!u.vehicle&&k(u).length<u.men.length&&rn(t,e,"replace",u),u.vehicle&&(u.men[0].hp<64||Ga(u))&&rn(t,e,"repair",u)&&i.fuel>=xn.repair.fuel&&t.side(e).some(I=>I.engineer))){u.men[0].route=[],u.goal=Y(u),u.vehicle.speed=0,u.vehicle.coverMove=void 0;continue}const M=!u.vehicle&&k(u).length<=(u.mg?1:2);if(t.level&&r.length>1&&M&&u.house==null&&hi(n,e,_)){bn(u);for(const L of k(u))L.route=[];u.goal=_;continue}if(u.vehicle?.repair||cb(t,u,s)||t.level&&u.stress>.65&&hi(n,e,_)&&k(u).length<3)continue;if(t.level&&r.length>1&&(u.vehicle?(u.men[0].hp<32||Ga(u)&&(!y||T(_,Y(y))>ot(_e(u),u.vehicle.kind).range+2))&&i.fuel>=xn.repair.fuel:M)&&!hi(n,e,_)){u.marchContact=void 0,m(n.nodes[e].owner===e&&!n.nodes[e].contested?n.nodes[e]:zn(n)[e]),u.forceMarch=!0,u.vehicle&&(u.vehicle.reverse=!0);continue}if(u.retrieval)continue;if(u.mg&&t.level&&u.boarding==null&&u.house==null&&k(u).length>=2){const L=Ur(u),I=s.find(U=>!U.vehicle&&k(U).some(B=>T(L,B)<22.5&&st(L,B,t.blocks)));if(I){for(const B of k(u))B.route=[];bn(u),u.goal=_,u.target=I.id;const U=k(I).filter(B=>T(L,B)<22.5&&st(L,B,t.blocks));U.some(B=>is(u.axis,L,B))||ml(u,U[0]);continue}}if(gl(t,u,s))continue;if(t.level&&u.vehicle?.kind==="heavy"){const L=s.filter(I=>I.vehicle?.kind==="destroyer"&&st(_,Y(I),t.blocks)).sort((I,U)=>T(_,Y(I))-T(_,Y(U)))[0];if(L){const I=Y(L),U=T(_,I),B=ot(_e(u),"heavy").range-5;U>B+.5?ct(u,F(I.x+(_.x-I.x)*B/U,I.z+(_.z-I.z)*B/U),t.blocks):(u.men[0].route=[],u.goal=_),u.vehicle.facing=Math.atan2(I.x-_.x,I.z-_.z),u.target=L.id;continue}}if(u.vehicle?.kind==="destroyer"){const L=s.filter(I=>I.vehicle&&st(_,Y(I),t.blocks)).sort((I,U)=>T(_,Y(I))-T(_,Y(U)))[0];if(L){const I=Y(L),U=T(_,I);if(U>.1&&U<ot(_e(u),"destroyer").range+2){const B=ot(_e(u),"destroyer").range-.8;U<B-1.1?(m(F(_.x+(_.x-I.x)*(B-U)/U,_.z+(_.z-I.z)*(B-U)/U)),u.vehicle.reverse=!0):U<=B+.6?(u.men[0].route=[],u.goal=_):ct(u,F(I.x+(_.x-I.x)*B/U,I.z+(_.z-I.z)*B/U),t.blocks),u.target=L.id;continue}}}if(u.id===4+e&&u.vehicle&&(v||t.breakthrough&&t.level&&t.time<8&&u.vehicle.kind==="heavy"&&i.opening==="bridge"&&kt(n,e,e)&&l.some(L=>L.house==null&&L.boarding==null&&!L.mg&&L.stress<=.45&&k(L).length>=3&&T(L.goal,n.nodes[3])<7))){m(F(-o*2,o*10));continue}if(t.time<u.regroupUntil&&kt(n,e,e))continue;const b=fb(t,u,l,s,x);if(b){b.point&&m(b.point),b.target!=null&&(u.target=b.target),d.set(b.index,(d.get(b.index)??0)+1);continue}if(t.level&&!u.vehicle&&!u.mg&&u.house==null&&kt(n,e,e)&&k(u).length>=3){const L=n.nodes.find((I,U)=>(U===2||U===4)&&I.owner===e&&T(I,_)<5.5&&vl(t,I,s));if(L){const I=n.nodes.indexOf(L);d.set(I,(d.get(I)??0)+1);const U=vl(t,L,s),B=k(u)[0];if(T(B,Y(U))<=ir&&st(B,Y(U),t.blocks)){bn(u);for(const q of k(u))q.route=[];u.goal=_,u.target=U.id}else m(F(L.x,o*2.7));continue}}const w=hb(t,u);if(w){if(w.index!==3&&Zu(t,u,s,w.point))continue;w.index===3&&(v=!0),d.set(w.index,(d.get(w.index)??0)+1),(w.index===3||T(_,w.point)<7||!Hc(t,u,s,w.point))&&m(w.point);continue}let R=-1/0,S=3;n.nodes.forEach((L,I)=>{let U=0;I===e?U=kt(n,e,I)?-30:100:I===1-e?U=t.level===2&&n.nodes.slice(2).filter(q=>q.owner===e).length>=2&&L.owner!==e?35:-50:(U=L.owner===e?4:L.owner===-1?32:40,u.vehicle?.kind==="scout"&&I!==3&&(U+=10),I===3&&(U+=t.level?5:14),t.level===2&&(u.vehicle?.kind==="armor"||u.vehicle?.kind==="heavy"||u.vehicle?.kind==="destroyer")&&I===3&&L.owner===-1&&l.some(q=>T(q.goal,L)<7)&&(U+=12),el(n,I)==="fuel"&&!a.length&&(U+=6),t.level===2&&I!==3&&Math.sign(L.x)===Math.sign(_.x)&&Math.abs(_.x)>3&&(U+=5),t.level===2&&el(n,I)==="ammo"&&i.ammo<25&&(U+=5),t.level===2&&L.owner===e&&s.some(q=>T(Y(q),L)<10)&&(U+=21),u.vehicle&&l.some(q=>T(q.goal,L)<7)&&!a.some(q=>q!==u&&T(q.goal,L)<8)&&(U+=t.level?20:0));const B=ss(n);if(B&&L.owner!==e&&I>=2){const q=B.some(([W,Q])=>W===I&&kt(n,e,Q)||Q===I&&kt(n,e,W));U+=q?22:-18,el(n,I)==="victory"&&(U+=8)}L.contested&&(U+=13),u.fordAvoid?.index===I&&u.fordAvoid.until>t.time&&(U-=100),U-=T(L,_)*.51*Math.min(1,144/Xe(t.blocks).extent),U-=(d.get(I)??0)*(t.level?24:11),t.level===2&&(U-=s.filter(q=>T(Y(q),L)<8).length*3),T(u.goal,L)<4.5&&(U+=7),U>R&&(R=U,S=I)}),d.set(S,(d.get(S)??0)+1);const E=n.nodes[S];(S===2||S===4)&&Zu(t,u,s,E)||jm(t,u,s,S)||D2(t,u,s,E)||Hc(t,u,s,E)||(u.vehicle&&S>=2&&l.some(L=>T(L.goal,E)<7)&&E.owner!==1-e?m(F(E.x,E.z+o*6)):m(F(E.x+o*(d.get(S)-1)*1.5,E.z+o*1.1)),y&&(u.target=s.find(L=>L.vehicle&&u.vehicle)?.id??y.id))}}function Zs(t,e,n){const i=t.port;if(i){const o=n[i.index];if(o?.hp>0&&(e.z-t.z)*i.sign>0)return o.hp>130?.76:.48}let r=T(t,e);if(!r)return 0;for(let o=.25;o<=Math.min(2,r);o+=.25){let s=F(t.x+o*(e.x-t.x)/r,t.z+o*(e.z-t.z)/r);for(let a of Yl(s,n,.08))if(Mi(s,a,.08)){if(a.hp<=0)return .3;if(a.kind==="fence")return .19;if(a.kind=="wall")return a.hp<=60?.39:.62}}return 0}function fn(t,e,n){return e.some(i=>k(i).some(r=>T(r,t)<Vf(i.vehicle?.kind)&&!yb(r,t,n)&&st(r,t,n)))}class gh{constructor(e,n=0,i=1,r=Math.random,o=!1,s=!1,a=!1,l=[0,1],c=Xe(e).id){this.blocks=e,this.player=n,this.level=i,this.mechanized=o,this.breakthrough=a,this.armies=l,this.worldId=c,es(e,c);const h=Xe(e);for(const f of this.squads){const p=(f.team?-1:1)*(h.hub+(f.id%2?7:4)),g=p-f.men[0].z;for(const x of f.men)x.z+=g;f.goal.z=p,f.army=l[f.team];for(const x of f.men)x.ammo=ts[f.army].mag}this.random=r===Math.random?()=>(this.seed=this.seed*16807%2147483647)/2147483647:r,(s||a)&&(this.supply=H2(c),this.score=[120,120],this.mechanized=!0),this.mechanized&&this.squads.push(xl(0,4,4,h.hub+5,a?"destroyer":"armor",l[0]),xl(1,5,-4,-h.hub-5,a?"heavy":"armor",l[1]))}blocks;player;level;mechanized;breakthrough;armies;worldId;supply;annihilation=!1;armorCourse;supplyCourse;recoveryCourse;transportCourse;tutorial=-1;lesson=0;trainee=-1;seed=Math.floor(Math.random()*2147483646)+1;random;revision=0;craters=[];time=0;zone=0;score=[90,90];winner=-1;shots=[];shells=[];next=0;squads=[ki(0,0,19,0),ki(0,-5,22,1),ki(1,0,-19,2),ki(1,5,-22,3)];side(e){return this.squads.filter(n=>n.team==e&&k(n).length)}contacts(e){const n=this.side(e);return this.side(1-e).map(i=>({...i,men:k(i).filter(r=>fn(r,n,this.blocks))})).filter(i=>i.men.length>0).map(i=>i.mg?{...i,retrieval:i.retrieval&&fn(i.retrieval,n,this.blocks)?i.retrieval:void 0,gunner:i.men.indexOf(this.squads[i.id].men[i.gunner])}:i)}seen(e,n){return k(e).some(i=>fn(i,this.side(n),this.blocks))}think(e){if(this.annihilation)return lb(this,e);if(this.supply)return mb(this,e);let n=this.contacts(e),i=this.side(e),r=e?-1:1;for(let[o,s]of i.entries()){if(s.engineer&&yl(this,s,n))continue;if(s.atGun){jf(this,s,n);continue}if(s.mortar){Jf(this,s,n);continue}if(s.vehicle){A2(this,s);continue}let a=Y(s),l=n.slice().sort((f,d)=>T(Y(f),a)-T(Y(d),a))[0],c=!1,h=F(0,r*1.6);this.level&&o>0&&(h=F(-6*r,6*r)),this.level&&o===0&&this.time<4&&(h=F(1*r,5*r)),o>0&&this.level&&l&&k(s).length<=2&&i.length>1&&this.time<36?(h=F(0,r*(Xe(this.blocks).hub+3)),c=!0):this.level==2&&l&&o>0&&this.time<30&&Zs(Y(l),a,this.blocks)>0?h=F(Xe(this.blocks).crossings[2]*r,-r*5):o>0&&(this.zone*r<-.3||this.time>=36)&&(h=F(2*r,r*2)),c&&(s.marchContact=void 0),!(s.marchContact&&T(s.goal,h)<1.1)&&(T(s.goal,h)>1.1||!k(s).some(f=>f.route.length)&&T(a,h)>3)&&ct(s,h,this.blocks),c&&(s.forceMarch=!0),l&&(s.target=l.id)}}step(e=.05){if(this.winner>=0)return;this.time+=e,this.shots=this.shots.filter(o=>(o.age+=e)<(o.kind==="impact"||o.kind==="bounce"?1.2:.18)),this.time>=this.next&&(this.tutorial<0||this.tutorial>=2)&&(this.think(1-this.player),this.next=this.time+[5,2.5,1.25][this.level]),Q2(this);for(const o of U2(this.squads,this.blocks,e))this.revision++,this.shots.push({from:F(o.x,o.z),to:F(o.x,o.z),kind:"impact",age:0,hit:!1,breakage:!0});Kd(this),tp(this),this.shells=this.shells.filter(o=>(o.age+=e)<o.duration?!0:(T2(this,o),!1)),Kd(this);const n=Math.round(this.time*20)%2;for(let o of[...this.side(n),...this.side(1-n)]){if(o.vehicle){k(o).length&&w2(this,o,e);continue}if(x2(o,e,(this.supply?.teams[o.team].rallyUntil??0)>this.time),o.engineer?.job||o.engineer?.work)continue;if(o.atGun){L2(this,o,e);continue}if(o.mortar){O2(this,o,e);continue}tb(this,o),o.mg&&(sb(o,this.blocks,this.squads),ab(o,e));const s=f2(o,e),a=this.side(1-o.team).map(l=>({f:l,men:k(l)}));for(let l of k(o)){const c=l===s,h=c?Zl:ts[_e(o)];if(l.hit=Math.max(0,l.hit-e),l.reload=Math.max(0,l.reload-e),l.kick=Math.max(0,l.kick-e*5),(l.cool-=e)>0||o.mg&&l===o.men[o.gunner]&&o.strength>=2&&!c||l.walk>.2||l.route.length&&!l.covering)continue;let f=1/0,d,p;for(let{f:m,men:_}of a)for(let y of _){if(y.hp<=0||c&&!is(o.axis,l,y))continue;let M=T(l,y),b=M-(o.target==m.id?35:0);m.vehicle&&(o.mg||l!==k(o)[0]||M>ir)||M<h.range&&b<f&&st(l,y,this.blocks)&&(f=b,d=y,p=m)}if(!d||!p){c&&(o.burst=0),l.cool=.2;continue}l.kick=1,l.alert=3.5;let g=d;if(l.angle=Math.atan2(g.x-l.x,g.z-l.z),p.vehicle){const m=Mm(p,l,jl,29,this.random);this.shots.push({from:ju(l),to:F(g.x,g.z),kind:"rocket",muzzle:ks(l),age:0,hit:m}),m&&(o.xp+=2),l.cool=6;continue}let x=Zs(g,l,this.blocks),v=(this.supply?.teams[o.team].trained?1.12:1)*(.84-.021*T(l,g))*(1-.62*o.stress)*(1-x)*gm(g)*(1-.12*l.fatigue)*_2(o)*(c?.69:1),u=this.random()<v;if(g.alert=3.5,p.stress=Math.min(1,p.stress+(c?.108:.062)*(1-x)),u&&(g.hp-=h.damage*(1-x*.52),g.hit=.18,o.xp++),this.shots.push({from:ju(l),muzzle:ks(l),chest:ks(g)-.1,to:F(g.x+(u?0:this.random()*2-1),g.z),age:0,hit:u}),c){o.burst++,l.cool=.15,o.burst>=4&&(o.burst=0,l.cool=h.delay*(1+o.stress)),--o.belt<=0&&(o.belt=h.mag,o.burst=0,l.reload=2.6,o.beltTime=l.cool=$u);continue}l.cool=(h.delay+this.random()*.5)*(1+o.stress),--l.ammo<=0&&(l.reload=2.6,l.cool+=2.6,l.ammo=h.mag)}}if(tp(this),W2(this,e),$2(this,e),ib(this),ob(this),this.supply)return V2(this,e);if(this.annihilation){const o=this.side(0).length,s=this.side(1).length;(!o||!s)&&(this.winner=o?0:s?1:2);return}this.tutorial===2&&this.side(this.player).some(o=>k(o).some(s=>Math.hypot(s.x,s.z)<4.4))&&(this.tutorial=3);let i=[0,1].map(o=>this.side(o).flatMap(k).filter(s=>Math.hypot(s.x,s.z)<4.4).length);(!i[0]||!i[1])&&(this.zone=Math.max(-1,Math.min(1,this.zone+Math.sign(i[0]-i[1])*e*.17)));for(let o of[0,1])this.zone==(o?1:-1)&&(this.score[o]=Math.max(0,this.score[o]-e));const r=[0,1].map(o=>!this.side(o).length||this.score[o]<=0);(r[0]||r[1])&&(this.winner=r[0]&&r[1]?2:r[0]?1:0)}}const Sn={wire:{label:"Колючая проволока",men:0,ammo:0,seconds:7,w:5,d:.4,hp:65},tankTrap:{label:"Противотанковые ежи",men:0,ammo:0,seconds:9,w:3,d:1.2,hp:250},position:{label:"Огневая позиция",men:125,ammo:0,seconds:16,w:4,d:3,hp:400},bunker:{label:"Бункер",men:150,ammo:0,seconds:20,w:4,d:3,hp:500},cacheAmmo:{label:"Склад боеприпасов",men:200,ammo:0,seconds:20,w:2,d:2,hp:350},cacheFuel:{label:"Топливный склад",men:200,ammo:0,seconds:20,w:2,d:2,hp:350},mine:{label:"Противопехотная мина",men:0,ammo:30,seconds:8,w:1,d:1,hp:1},atMine:{label:"Противотанковая мина",men:0,ammo:50,seconds:8,w:1,d:1,hp:1},demo:{label:"Подрывной заряд",men:0,ammo:60,seconds:10,w:1,d:1,hp:1}},Ks=t=>t.fieldEngineering??={devices:[],smoke:[]},gb=t=>t in Sn?Sn[t].label:{cut:"Кусачки",disarm:"Разминирование",repairBuilding:"Ремонт здания",salvage:"Сбор обломков",recrew:"Занять орудие"}[t],ef=t=>t.maxHp??(t.facility?{hq:700,barracks:450,support:500,motor:650}[t.facility]:t.fieldwork!=null?140:t.kind==="house"?300:140);function nc(t,e){return!e.engineer||k(e).length<2||t.winner>=0?"Нужны два инженера":e.house!=null||e.carrier!=null||e.boarding!=null?"Сначала выйдите из дома или БТР":e.stress>=.65||k(e).some(n=>n.hit>0)?"Расчёт под огнём":e.engineer.job||e.engineer.work||e.engineer.building!=null?"Инженеры заняты":""}function n0(t,e){return e==="position"||e==="tankTrap"?t.army===0:e==="bunker"?t.army===1:e==="demo"?t.army===2:!0}function i0(t,e,n,i){const r=Sn[n],o=Xe(t.blocks);if(!Number.isFinite(i.x+i.z)||Math.max(Math.abs(i.x)+r.w/2,Math.abs(i.z)+r.d/2)>o.bound)return"За границей карты";if(o.river&&Math.abs(i.z)<4.5+r.d/2)return"Не перекрывайте переправу";if(!gt(i,t.blocks,Math.max(r.w,r.d)/2+.4)||ca(i.x,i.z,1,o))return"Нужна свободная сухая земля";if(!fn(i,t.side(e.team),t.blocks))return"Нужна видимая область";if(t.supply?.nodes.some(s=>T(s,i)<4)&&!n.startsWith("cache"))return"Не перекрывайте флаг";if(t.squads.some(s=>k(s).some(a=>T(a,i)<Math.max(r.w,r.d)/2+.6)))return"Отведите подразделение от площадки";if(t.squads.some(s=>s.engineer?.work&&T(s.engineer.work.point,i)<4))return"Рядом уже идут работы";if(n.startsWith("cache")){const s=t.supply?.nodes.findIndex(a=>T(a,i)<9&&a.owner===e.team&&!a.contested);if(s==null||s<0||!kt(t.supply,e.team,s))return"Нужен свой связанный сектор: до 9 м";if(t.blocks.some(a=>a.hp>0&&a.fieldType?.startsWith("cache")&&T(a,t.supply.nodes[s])<10))return"У сектора уже есть склад"}return""}function r0(t,e,n,i=4){return k(e).filter(s=>T(s,n)<6).length>=2?Y(e):[F(n.x+i,n.z),F(n.x-i,n.z),F(n.x,n.z+i),F(n.x,n.z-i)].sort((s,a)=>T(Y(e),s)-T(Y(e),a)).find(s=>gt(s,t.blocks,.6)&&T(ri(Y(e),s,t.blocks).at(-1)??Y(e),s)<1.2)}function o0(t,e,n,i=4){const r=r0(t,e,n,i);if(!r)return!1;if(k(e).filter(o=>T(o,n)<6).length>=2)for(const o of k(e))o.route=[];else ct(e,r,t.blocks);return!0}function s0(t,e,n,i){const r=nc(t,e);if(r)return r;if(!t.supply)return"Нужно снабжение";if(!n0(e,n))return"Другая специализация армии";if(t.blocks.filter(c=>c.fieldOwner===e.team).length+(t.fieldEngineering?.devices??[]).filter(c=>c.team===e.team).length+t.squads.filter(c=>c.team===e.team&&c.engineer?.work&&c.engineer.work.kind in Sn).length>=64)return"Лимит полевых работ: 64 за бой";const o=i0(t,e,n,i);if(o)return o;const s=Sn[n],a=t.supply.teams[e.team],l=n==="atMine"&&e.army===0?10:s.ammo;return a.men<s.men||a.ammo<l?"Не хватает ресурсов":r0(t,e,i,Math.max(s.w,s.d)/2+1.5)?"":"Нет пути к площадке"}function vb(t,e,n,i){const r=s0(t,e,n,i);if(r)return r;const o=Sn[n],s=t.supply.teams[e.team],a=n==="atMine"&&e.army===0?10:o.ammo;return o0(t,e,i,Math.max(o.w,o.d)/2+1.5),s.men-=o.men,s.ammo-=a,e.engineer.work={kind:n,point:F(i.x,i.z),progress:0,men:o.men,ammo:a,seconds:o.seconds},""}function Is(t,e){const n=e.engineer?.work;n&&(t.supply&&(t.supply.teams[e.team].men+=n.men,t.supply.teams[e.team].ammo+=n.ammo),e.engineer.work=void 0)}function Fs(t,e,n,i){const r=nc(t,e);if(r)return r;let o;if(n==="disarm"){const s=Ks(t).devices[i];if(!s?.active||s.team===e.team||!(s.revealed&1<<e.team))return"Нужна обнаруженная вражеская мина";if(e.engineer.equipment!=="sweeper")return"Нужен миноискатель";o=s}else if(n==="salvage"||n==="recrew"){const s=t.squads[i];if(!s||k(s).length)return"Нужен брошенный объект";if(n==="salvage"?!s.vehicle:!s.atGun&&!s.mortar&&!s.mg)return"Неподходящая цель";if(s.salvaged)return"Объект уже разобран";if(n==="recrew"&&th(t,e.team)+4-(k(e).length===2?4:0)>eh)return"Лимит армии";o=s.men[0]}else{const s=t.blocks[i];if(!s||s.hp<=0||n!=="repairBuilding"&&!fn(s,t.side(e.team),t.blocks))return"Нужен видимый объект";if(n==="cut"&&s.kind!=="fence")return"Укажите проволоку или ограду";if(n==="cut"&&e.engineer.equipment!=="sweeper")return"Нужен комплект разминирования";if(n==="repairBuilding"&&(s.fieldOwner??s.owner??s.fieldwork)!==e.team)return"Нужно своё здание или укрепление";if(n==="repairBuilding"&&s.unfinished)return"Сначала завершите строительство";if(n==="repairBuilding"&&s.hp>=ef(s))return"Ремонт не требуется";o=s}return n!=="repairBuilding"&&!fn(o,t.side(e.team),t.blocks)?"Нужна видимая цель":t.squads.some(s=>s.engineer?.work?.kind===n&&s.engineer.work.target===i)?"У цели уже работают инженеры":o0(t,e,o)?(e.engineer.work={kind:n,target:i,point:F(o.x,o.z),progress:0,men:0,ammo:0,seconds:n==="cut"?4:n==="repairBuilding"?1:n==="recrew"?5:6},""):"Нет пути к объекту"}function a0(t,e){e.active=!1,vm(t,e,e.kind==="demo"?450:80);for(const n of t.squads)for(const i of k(n)){const r=e.kind==="demo"?5:3,o=T(i,e);if(o>=r)continue;const s=e.kind==="demo"?130:n.vehicle?e.kind==="atMine"?t.armies[e.team]===0?28:85:15:70;i.hp=Math.max(0,i.hp-s*(1-o/r)),i.hit=.5,n.stress=Math.min(1,n.stress+.6),n.vehicle&&e.kind==="atMine"&&(n.vehicle.tracks=!0)}t.shots.push({from:F(e.x,e.z),to:F(e.x+.1,e.z+.1),hit:!0,age:0,kind:"cannon"})}function xb(t,e){if(t.winner>=0)return"Бой завершён";const n=Ks(t).devices.filter(i=>i.team===e&&i.kind==="demo"&&i.active&&i.armedAt<=t.time);if(!n.length)return"Нет готовых зарядов";for(const i of n)a0(t,i);return""}function l0(t,e,n){const i=nc(t,e);if(i)return i;if(!t.supply)return"Нужно снабжение";if(e.engineer.equipment)return"Комплект уже установлен";if(n==="flamer"&&e.army===0)return"Огнемёт доступен немецким и советским инженерам";const r=n==="sweeper"?30:60;return t.supply.teams[e.team].ammo<r?"Не хватает боеприпасов":(t.supply.teams[e.team].ammo-=r,e.engineer.equipment=n,"")}function _b(t,e,n,i,r){const o=nc(t,e);if(o)return o;if(!t.supply||!Number.isFinite(i.x+i.z)||T(Y(e),i)>25||!fn(i,t.side(e.team),t.blocks))return"Нужна видимая цель до 25 м";if((e.engineer.nextSpecial??0)>t.time)return"Способность восстанавливается";if(n==="aid"?e.army!==1||rs(e)<1:e.army!==0)return n==="aid"?"Нужны пионеры с первым рангом":"Способность тылового эшелона США";const s=r==null?void 0:t.squads[r];if(n!=="smoke"&&(!s||!k(s).length||s.vehicle||(n==="aid"?s.team!==e.team:s.team===e.team)))return"Выберите подходящий пехотный отряд";const a=n==="smoke"?15:n==="volley"?20:10;return t.supply.teams[e.team].ammo<a?"Не хватает боеприпасов":(t.supply.teams[e.team].ammo-=a,e.engineer.nextSpecial=t.time+30,n==="smoke"?(Ks(t).smoke.push({...F(i.x,i.z),radius:5,until:t.time+18}),t.revision++):(e.engineer.specialUntil=t.time+(n==="aid"?10:15),e.engineer.specialTarget=s.id,e.engineer.specialKind=n),"")}function Mb(t,e){t.supply&&(t.supply.forward=t.blocks.filter(r=>r.hp>0&&r.upgrade==="reinforce").map(r=>({...F(r.x,r.z),team:r.fieldOwner})));for(const r of t.squads){const o=r.engineer?.work;if(!o)continue;if(o.cancelled||k(r).length<2||r.house!=null||r.carrier!=null||r.boarding!=null||r.stress>=.65||k(r).some(a=>a.hit>0)||r.engineer.job||r.engineer.building!=null){Is(t,r);continue}const s=k(r).filter(a=>T(a,o.point)<6);if(s.length<2){k(r).some(a=>a.route.length)||Is(t,r);continue}for(const a of s)a.route=[],a.reload=(t.time*2+a.fireteam*.4)%2.6;if(o.kind==="repairBuilding"){const a=t.blocks[o.target];if(!a||a.hp<=0||(a.fieldOwner??a.owner??a.fieldwork)!==r.team){Is(t,r);continue}const l=$s(a);a.hp=Math.min(ef(a),a.hp+e*s.length*8),$s(a)!==l&&t.revision++,a.hp>=ef(a)&&(r.engineer.work=void 0);continue}if(o.progress+=e*s.length/4,!(o.progress<o.seconds)){if(o.kind in Sn){const a=o.kind,l=Sn[a];if(a==="mine"||a==="atMine"||a==="demo"){const c=Ks(t).devices;c.push({...o.point,id:c.length,team:r.team,kind:a,active:!0,armedAt:t.time+2,revealed:1<<r.team})}else{const c=r.engineer.work;r.engineer.work=void 0;const h=i0(t,r,a,o.point);if(r.engineer.work=c,h){Is(t,r);continue}t.blocks.push({...o.point,w:l.w,d:l.d,hp:l.hp,maxHp:l.hp,kind:a==="wire"?"fence":a==="bunker"||a==="position"?"house":"wall",fieldOwner:r.team,fieldType:a}),t.revision++}}else if(o.kind==="disarm"){const a=Ks(t).devices[o.target];a?.active&&(a.active=!1)}else if(o.kind==="cut"){const a=t.blocks[o.target];a?.kind==="fence"&&(a.hp=0,t.revision++)}else if(o.kind==="salvage"){const a=t.squads[o.target];a?.vehicle&&!k(a).length&&!a.salvaged&&(a.salvaged=!0,t.supply&&(t.supply.teams[r.team].men+=30,t.supply.teams[r.team].fuel+=5))}else if(o.kind==="recrew"){const a=t.squads[o.target];if(a&&!k(a).length&&!a.salvaged&&k(r).length>=2){const l=k(r).slice(0,2);for(let c=0;c<2;c++){const h=l[c],f=a.men[c];Object.assign(f,h,{x:o.point.x+c*.4,z:o.point.z,route:[],port:void 0}),h.hp=0}a.team=r.team,a.army=r.army,a.strength=2,a.gunner=0,a.target=-1,a.house=void 0,a.inside=!1,a.setup=0,a.goal=Y(a),a.belt=0,a.retrieval=void 0,a.atGun&&(a.atGun.setup=0),a.mortar&&(a.mortar.setup=0,a.mortar.aim=void 0),r.strength=k(r).length}}r.engineer.work=void 0}}const n=t.fieldEngineering;if(!n)return;const i=n.smoke.length;n.smoke=n.smoke.filter(r=>r.until>t.time),n.smoke.length!==i&&t.revision++,u0(t.blocks,n.smoke);for(const r of n.devices){if(!r.active)continue;for(const s of[0,1])t.side(s).some(a=>a.engineer?.equipment==="sweeper"&&a.carrier==null&&a.house==null&&k(a).some(l=>T(l,r)<10)&&st(Y(a),r,t.blocks))&&(r.revealed|=1<<s);if(r.kind==="demo"||r.armedAt>t.time)continue;!t.side(1-r.team).some(s=>s.engineer?.equipment==="sweeper"&&s.carrier==null&&s.house==null&&k(s).some(a=>T(a,r)<5))&&t.side(1-r.team).some(s=>(r.kind!=="atMine"||s.vehicle)&&s.carrier==null&&k(s).some(a=>T(a,r)<(s.vehicle?2:.9)))&&a0(t,r)}}const c0=new WeakMap;function u0(t,e){c0.set(t,e)}const f0=t=>c0.get(t)??[];function yb(t,e,n){return T(t,e)<2.5?!1:f0(n).some(i=>{const r=e.x-t.x,o=e.z-t.z,s=Math.max(0,Math.min(1,((i.x-t.x)*r+(i.z-t.z)*o)/(r*r+o*o)));return Math.hypot(t.x+s*r-i.x,t.z+s*o-i.z)<i.radius})}function bb(t,e){for(const n of t.side(0).concat(t.side(1))){const i=n.engineer;if(!i||n.carrier!=null||n.house!=null||i.job||i.work||i.building!=null)continue;if(i.specialTarget!=null&&(i.specialUntil??0)>t.time&&n.stress<.65){const o=t.squads[i.specialTarget];if(o&&k(o).length&&T(Y(n),Y(o))<25&&fn(Y(o),t.side(n.team),t.blocks))if(i.specialKind==="aid")for(const s of k(o))s.hp=Math.min(100,s.hp+e*3);else st(Y(n),Y(o),t.blocks)&&(o.stress=Math.min(1,o.stress+e*.16))}if(i.equipment!=="flamer"||(i.nextFlame??0)>t.time||n.stress>=.65||!t.supply||t.supply.teams[n.team].ammo<1)continue;const r=t.contacts(n.team).find(o=>!o.vehicle&&T(Y(o),Y(n))<9);if(r){i.nextFlame=t.time+1,t.supply.teams[n.team].ammo--;for(const o of t.side(1-n.team))for(const s of k(o))T(s,Y(r))<3&&T(s,Y(n))<10&&fn(s,t.side(n.team),t.blocks)&&(s.hp=Math.max(0,s.hp-25),s.hit=.3,o.stress=Math.min(1,o.stress+.16));t.shots.push({from:F(Y(n).x,Y(n).z),to:Y(r),hit:!0,age:0,kind:"flame"})}}for(const n of t.blocks)if(n.hp>0&&n.fieldType&&n.upgrade){const i=n.fieldOwner,r=F(n.x,n.z+(i?1:-1)*(n.d/2+.25));if(n.upgrade==="medical"){for(const o of t.side(i))if(!o.vehicle&&T(Y(o),n)<8)for(const s of k(o))s.hp=Math.min(100,s.hp+e*2)}if(n.upgrade==="mg"&&(n.nextShot??0)<=t.time&&t.supply&&t.supply.teams[i].ammo>=1){const o=t.contacts(i).find(s=>!s.vehicle&&T(Y(s),n)<25&&st(r,Y(s),t.blocks));if(o){n.nextShot=t.time+.4,t.supply.teams[i].ammo--;const s=k(t.squads[o.id])[0];s.hp=Math.max(0,s.hp-8),t.squads[o.id].stress=Math.min(1,t.squads[o.id].stress+.12),t.shots.push({from:r,to:F(s.x,s.z),hit:!0,age:0})}}}}function Sb(t,e,n,i){const r=t.blocks[n];return!r||r.hp<=0||r.fieldOwner!==e||!["bunker","position"].includes(r.fieldType??"")?"Нужна своя огневая позиция или бункер":r.upgrade?"Улучшение уже установлено":r.fieldType==="position"&&i!=="mg"?"Это улучшение бункера":!t.supply||t.supply.teams[e].ammo<60?"Нужно 60 боеприпасов":(t.supply.teams[e].ammo-=60,r.upgrade=i,t.revision++,"")}function Eb(t,e){let n=0,i=0;for(const r of t.blocks)if(r.hp>0&&r.fieldOwner===e&&r.fieldType?.startsWith("cache")){const o=t.supply.nodes.findIndex(s=>T(s,r)<10&&s.owner===e&&!s.contested);o>=0&&kt(t.supply,e,o)&&(r.fieldType==="cacheAmmo"?n+=5/60:i+=3/60)}return{ammo:n,fuel:i}}function wb(t,e,n){if(!e.engineer||!t.supply||e.engineer?.job||e.engineer?.work||e.engineer?.building!=null)return!1;!e.engineer.equipment&&t.supply.teams[e.team].ammo>=90&&l0(t,e,"sweeper");const i=t.fieldEngineering?.devices.find(o=>o.active&&o.team!==e.team&&o.revealed&1<<e.team&&T(Y(e),o)<12);if(i&&!Fs(t,e,"disarm",i.id))return!0;const r=t.blocks.findIndex(o=>o.hp>0&&o.hp<(o.maxHp??0)&&(o.fieldOwner??o.owner??o.fieldwork)===e.team&&!o.unfinished&&T(Y(e),o)<12);return r>=0&&!n.length&&!Fs(t,e,"repairBuilding",r)}let rt=96,op=en.crossing.id,ei=new Uint8Array(rt*rt),h0=Float64Array.from({length:rt*rt},(t,e)=>Ie(e%rt-48,Math.floor(e/rt)-48));const Tb=Array.from({length:192},(t,e)=>[Math.sin(e*Math.PI/96),Math.cos(e*Math.PI/96)]);let Di=new Uint8Array(rt*rt),tf=new Uint8Array(Di.length),ls=0,nf,sp;const vh=new WeakMap;let Ho;function rf(t){t?ei.set(t):ei.fill(0),Ho=void 0}function d0(t,e,n){const i=vh.get(t);return i&&i.x===t.x&&i.z===t.z&&i.sign===n&&i.range===e&&i.generation===ls?i:void 0}let tl=new Uint32Array(Di.length),nl=new Uint8Array(Di.length);function p0(t){op===t.id&&rt===t.fog||(op=t.id,rt=t.fog,ei=new Uint8Array(rt*rt),h0=Float64Array.from({length:rt*rt},(e,n)=>Ie(n%rt-rt/2,Math.floor(n/rt)-rt/2)),Di=new Uint8Array(rt*rt),tf=new Uint8Array(rt*rt),tl=new Uint32Array(rt*rt),nl=new Uint8Array(rt*rt),nf=void 0,Ho=void 0,ls++)}function Ab(t,e,n){if(!(n!==void 0&&t===nf&&n===sp)){nf=t,sp=n,Di.fill(0);for(const i of f0(t))for(let r=Math.max(-e,Math.floor(i.z-i.radius));r<Math.min(e,i.z+i.radius);r++)for(let o=Math.max(-e,Math.floor(i.x-i.radius));o<Math.min(e,i.x+i.radius);o++)Math.hypot(o-i.x,r-i.z)<i.radius&&(Di[(r+e)*rt+o+e]=1);for(const i of t)if(!(i.hp<=0||i.kind==="wall"||i.kind==="fence"))for(let r=Math.max(-e,Math.ceil(i.z-i.d/2));r<e&&r<i.z+i.d/2;r++)for(let o=Math.max(-e,Math.ceil(i.x-i.w/2));o<e&&o<i.x+i.w/2;o++)Mi(F(o,r),i)&&(Di[o+e+rt*(r+e)]=1);Di.some((i,r)=>i!==tf[r])&&(ls++,tf.set(Di))}}function Cb(t,e,n){p0(Xe(e));const i=rt/2;Ab(e,i,n);const r=t.flatMap(o=>k(o).map(s=>({man:s,range:Vf(o.vehicle?.kind),sign:s.port?.sign??0})));return Ho?.generation===ls&&Ho.observers.length===r.length&&r.every(({man:o,range:s,sign:a},l)=>d0(o,s,a)===Ho?.observers[l])?!1:(Rb(t,i),Ho={generation:ls,observers:r.map(({man:o})=>vh.get(o))},!0)}function Rb(t,e){for(let n=0;n<ei.length;n++)ei[n]=ei[n]>50?108:48;for(const n of t)for(let i of k(n)){const r=Vf(n.vehicle?.kind),o=i.port?.sign??0,s=d0(i,r,o);if(s){for(let c=0;c<s.cells.length;c++)ei[s.cells[c]]=255;continue}let a=0;const l=Ie(i.x,i.z);for(const[c,h]of Tb)if(!(i.port&&(h*i.port.sign<=0||Math.abs(c)>=3*Math.abs(h))))for(let f=0;f<r;f++){let d=Math.round(i.x+f*c),p=Math.round(i.z+f*h);if(d<-e||d>=e||p<-e||p>=e)break;let g=d+e+rt*(p+e);if(nl[g]||(nl[g]=1,tl[a++]=g,ei[g]=255),Di[g]&&(!i.port||f>1)||h0[g]>l+1.55)break}for(let c=0;c<a;c++)nl[tl[c]]=0;vh.set(i,{x:i.x,z:i.z,range:r,sign:o,generation:ls,cells:tl.slice(0,a)})}}let Ni=en.crossing;const Kt=new Nf,tn=new Qn(41,1,.3,230),St=new qy({antialias:!1});document.body.append(St.domElement);Kt.background=new it(14145216);Kt.fog=new kf(14998212,.006);const yn=new s1(16772559,2.35);yn.position.set(-32,47,-18);yn.castShadow=!0;Object.assign(yn.shadow.camera,{left:-48,right:48,top:48,bottom:-48,far:140});yn.shadow.mapSize.set(2048,2048);yn.shadow.normalBias=.045;St.shadowMap.enabled=!0;St.shadowMap.autoUpdate=!1;St.shadowMap.needsUpdate=!0;St.shadowMap.type=Fl;const m0=new i1(14872063,9606013,1.72),bi=new Nf;bi.background=Kt.background;bi.fog=Kt.fog;Kt.background=null;const g0=yn.clone();g0.castShadow=!1;Kt.add(g0,m0);bi.add(yn,m0.clone());const Tt=new G(0,0,5);let _i=.27,$t=46;function gn(t=0,e=1){_i+=t,$t=Ev.clamp($t*e,10,Ni.maxZoom??(Ni.id==="crossing"?80:120)),Tt.clampScalar(-Ni.bound,Ni.bound),tn.position.set(Math.sin(_i)*.73,.69,Math.cos(_i)*.73).multiplyScalar($t).add(Tt),tn.lookAt(Tt),tn.updateMatrixWorld()}let v0=1;function x0(t=1,e=1){v0=e;const n=e<=1?yg:Fl;if(St.shadowMap.type!==n){St.shadowMap.type=n;const r=new Set;bi.traverse(o=>{if(o instanceof an&&o.receiveShadow)for(const s of Array.isArray(o.material)?o.material:[o.material])r.add(s)});for(const o of r)o.needsUpdate=!0;da()}const i=[512,1024,1536,2048][e];yn.shadow.mapSize.x!==i&&(yn.shadow.map?.dispose(),yn.shadow.map=null,yn.shadow.mapSize.set(i,i),St.shadowMap.needsUpdate=!0,Yo=""),St.setPixelRatio(t),St.setSize(innerWidth,innerHeight),tn.aspect=innerWidth/innerHeight,tn.updateProjectionMatrix(),gn()}const Ss=new l1,Pb=new vr(new G(0,1,0),0);function qt(t,e){Ss.setFromCamera(new at(t/innerWidth*2-1,1-e/innerHeight*2),tn);const n=Ss.ray.intersectPlane(Pb,new G);for(let i=0;i<5;i++)Ss.ray.at((Ie(n.x,n.z)-Ss.ray.origin.y)/Ss.ray.direction.y,n);return n}const bl=new Pr(1,1);bl.depthTexture=new Ff(1,1);let Yo="",Sl=0,Os="";const El=new Nf;El.background=bi.background;El.fog=bi.fog;const er=new Qp(ei,rt,rt,Bl);er.magFilter=er.minFilter=vi;const _0=new At,mo=new an(new ii(2,2),new rr({uniforms:{vision:{value:er},fogSpan:{value:rt},playableBound:{value:35.5},inverseVP:{value:_0},img:{value:bl.texture},depth:{value:bl.depthTexture}},vertexShader:"varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`uniform mat4 inverseVP;uniform sampler2D img,depth,vision;uniform float fogSpan,playableBound;varying vec2 v;void main(){
gl_FragDepth=texture2D(depth,v).r;
vec4 world=inverseVP*vec4(v*2.-1.,gl_FragDepth*2.-1.,1.);
vec2 pos=world.xz/world.w;
float visibility=texture2D(vision,(pos+fogSpan*.5+.5)/fogSpan).r;
if(max(abs(pos.x),abs(pos.y))>playableBound)visibility*=.56;
gl_FragColor=texture2D(img,v);
gl_FragColor.rgb=mix(vec3(.009,.019,.026),gl_FragColor.rgb,visibility);
#include <colorspace_fragment>
}`}));mo.frustumCulled=!1;mo.renderOrder=-100;Kt.add(mo);let eo,M0=96;function Ib(t){if(Ni.id===t.id&&er.image.width===t.fog)return;Ni=t,p0(t),er.dispose(),er.image={data:ei,width:rt,height:rt},er.needsUpdate=!0,mo.material.uniforms.fogSpan.value=rt,mo.material.uniforms.playableBound.value=t.bound+.5;const e=t.id==="crossing"?48:t.extent*4/3;M0=e*2,Object.assign(yn.shadow.camera,{left:-e,right:e,top:e,bottom:-e,far:t.id==="crossing"?140:t.extent*5}),yn.position.set(-32,47,-18).multiplyScalar(e/48),yn.shadow.camera.updateProjectionMatrix(),tn.far=Math.max(230,t.extent*4),tn.updateProjectionMatrix(),gn(),da()}function da(t){if(t&&Yo&&!St.shadowMap.needsUpdate){eo=t,St.shadowMap.needsUpdate=!0;return}eo=void 0,Yo="",St.shadowMap.needsUpdate=!0}const xh=()=>[Tt.x,Tt.z,_i,$t].join();function ic(){Os=xh(),Sl=0}function Lb(){return performance.now()<Sl||Os!==xh()}let of=!1;function Db(){of=!1;let{width:t,height:e}=St.domElement;const n=xh(),i=performance.now();Os&&n!==Os&&(Sl=i+220),Os=n;const r=i<Sl,o=[t,e,n].join();if(Yo!==o||eo||!r&&St.shadowMap.needsUpdate){of=!0;const a=bl,l=1;a.setSize(Math.round(t*l),Math.round(e*l));const c=bi.userData.cutaway?.();c&&(St.shadowMap.needsUpdate=!0);const h=yn.shadow.map;if(eo&&!r&&!c&&Yo===o&&h){const d=4*M0/h.width,p=Hd(eo,yn.shadow.camera,h.width,h.height);p&&(h.scissor.set(p.x,p.y,p.w,p.h),h.scissorTest=!0);const g=Hd(Xy(eo,yn.position,d),tn,a.width,a.height);g&&(a.scissor.set(g.x,g.y,g.w,g.h),a.scissorTest=!0)}eo=void 0;const f=St.shadowMap.needsUpdate;r&&(St.shadowMap.needsUpdate=!1),St.setRenderTarget(a),St.render(bi,tn),a.scissorTest=!1,h&&(h.scissorTest=!1),St.setRenderTarget(null),r&&(St.shadowMap.needsUpdate=f),mo.material.uniforms.img.value=a.texture,mo.material.uniforms.depth.value=a.depthTexture,_0.multiplyMatrices(tn.matrixWorld,tn.projectionMatrixInverse),Yo=o}const s=St.shadowMap.needsUpdate;return St.shadowMap.needsUpdate=!1,St.render(Kt,tn),St.shadowMap.needsUpdate=s,r}function Ub(t,e,n){const i=["actions","cards","squadsBar","mini","hint","score","openHQ","pause"].map(r=>document.getElementById(r)).filter(r=>!r.hidden&&r.getClientRects().length>0).map(r=>r.getBoundingClientRect());for(let r=0;r<4;r++){const o=n(t,.15),s=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([h,f])=>n({x:t.x+h*e.w/2,z:t.z+f*e.d/2},.15)),a=xg({width:innerWidth,height:innerHeight},{x:o.x,y:o.z},{width:Math.max(44,...s.map(h=>2*Math.abs(h.x-o.x))),height:Math.max(44,...s.map(h=>2*Math.abs(h.z-o.z)))},i);if(!a||Math.hypot(a.x-o.x,a.y-o.z)<.5)break;const l=qt(o.x,o.z),c=qt(a.x,a.y);Tt.add(l.sub(c)),gn()}ic()}function zb(t,e,n,i){if("base"in n){const r=si[n.base];return{...i,w:r.w,d:r.d,label:as(t,e.team,n.base),price:`${r.men} резервов · ${r.fuel} топлива`,reason:Fm(t,e,n.base,i)}}if("field"in n){const r=Sn[n.field],o=n.field==="atMine"&&e.army===0?10:r.ammo;return{...i,w:r.w,d:r.d,label:r.label,price:`${r.men} резервов · ${o} боеп.`,reason:s0(t,e,n.field,i)}}return{...ih(e,i),label:"Мешки",price:`${Un.cost} резервов`,reason:Rm(t,e,i)}}const fi=document.createElementNS("http://www.w3.org/2000/svg","svg");fi.id="constructionPreview";fi.setAttribute("aria-hidden","true");fi.innerHTML='<path/><circle r="10"/><path class="symbol"/>';function kb(t,e){if(fi.parentNode||document.getElementById("hud").prepend(fi),fi.style.display=t?"block":"none",!t)return;fi.dataset.state=t.reason?"invalid":"valid";const n=[[-1,-1],[1,-1],[1,1],[-1,1]].map(([r,o])=>e({x:t.x+r*t.w/2,z:t.z+o*t.d/2},.15));fi.children[0].setAttribute("d",n.map((r,o)=>(o?"L":"M")+r.x.toFixed(1)+" "+r.z.toFixed(1)).join(" ")+" Z");const i=e(t,.2);return fi.children[1].setAttribute("cx",String(i.x)),fi.children[1].setAttribute("cy",String(i.z)),fi.children[2].setAttribute("d",t.reason?`M${i.x-3} ${i.z-3}l6 6m-6 0l6 -6`:`M${i.x-4} ${i.z}l3 3l5 -6`),`${t.label} · ${t.price} · ${t.reason||"Место подходит"} · Отпустите для приказа`}const pr=[["build","Стройка"],["mines","Мины"],["support","Поддержка"]],y0=[...Object.entries(Sn).map(([t,e])=>({action:t,label:e.label,group:["mine","atMine","demo"].includes(t)?"mines":"build"})),{action:"repairBuilding",label:"Ремонт здания",group:"support"},{action:"sweeper",label:"Миноискатель",group:"mines"},{action:"disarm",label:"Разминировать",group:"mines"},{action:"cut",label:"Кусачки",group:"mines"},{action:"flamer",label:"Огнемёт",group:"support"},{action:"detonate",label:"Подорвать заряды",group:"mines"},{action:"smoke",label:"Дымовая граната",group:"support"},{action:"volley",label:"Подавляющий огонь",group:"support"},{action:"aid",label:"Первая помощь",group:"support"},{action:"salvage",label:"Разобрать обломки",group:"support"},{action:"recrew",label:"Занять орудие",group:"support"},{action:"upgrade:mg",label:"Пулемёт позиции",group:"build"},{action:"upgrade:medical",label:"Медпункт бункера",group:"build"},{action:"upgrade:reinforce",label:"Пополнение у бункера",group:"build"}];function Nb(t,e){return e in Sn?n0(t,e):e==="flamer"?t.army!==0:e==="aid"||e==="upgrade:medical"||e==="upgrade:reinforce"?t.army===1:e==="smoke"||e==="volley"?t.army===0:e==="detonate"?t.army===2:e==="upgrade:mg"?t.army!==2:!0}function Fb(t,e){const n=e in Sn?Sn[e]:void 0;return{men:n?.men??0,ammo:e==="atMine"&&t.army===0?10:n?.ammo??(e==="sweeper"?30:e==="flamer"||e.startsWith("upgrade:")?60:e==="smoke"?15:e==="volley"?20:e==="aid"?10:0),seconds:n?.seconds??0}}function Ob(t,e,n,i){if(t.winner>=0)return"Бой завершён";if(n==="detonate")return t.fieldEngineering?.devices.some(o=>o.team===e.team&&o.kind==="demo"&&o.active&&o.armedAt<=t.time)?"":"Нет готовых зарядов";if(k(e).length<2)return"Нужны два бойца";if(e.carrier!=null||e.boarding!=null||e.house!=null)return"Сначала выйдите из дома или БТР";if(e.stress>=.65||k(e).some(o=>o.hit>0))return"Расчёт под огнём";if(e.engineer?.job||e.engineer?.work||e.engineer?.building!=null)return"Сначала остановите работу";if(n==="sweeper"||n==="flamer"){if(e.engineer?.equipment===n)return"Установлен";if(e.engineer?.equipment)return"Другой комплект установлен"}if((n==="cut"||n==="disarm")&&e.engineer?.equipment!=="sweeper")return"Нужен миноискатель";if(n==="aid"&&rs(e)<1)return"Нужен первый ранг";if(["aid","smoke","volley"].includes(n)&&(e.engineer?.nextSpecial??0)>t.time)return`Восстановление ${Math.ceil(e.engineer.nextSpecial-t.time)} с`;const r=t.supply?.teams[e.team];return!r&&(n in Sn||i.ammo||i.men||n==="sweeper"||n==="flamer")?"Нужен режим снабжения":r&&r.men<i.men?"Не хватает резервов":r&&r.ammo<i.ammo?"Не хватает боеприпасов":""}function Bb(t,e){const n=e.engineer;let i=Dm(t,e);if(n.job?.kind==="repair"){const o=t.squads[n.job.target];o&&(i+=` · ${Math.ceil(o.men[0].hp)}%`)}if(n.work?.kind==="repairBuilding"){const o=t.blocks[n.work.target];o&&(i=`Ремонт здания · прочность ${Math.ceil(o.hp)}`)}const r=n.equipment==="sweeper"?"Миноискатель":n.equipment==="flamer"?"Огнемёт":"Без специального комплекта";return{status:i,equipment:r,busy:!!(n.job||n.work||n.building!=null),tools:y0.map(o=>{const s=Fb(e,o.action),a=Ob(t,e,o.action,s);return{...o,label:o.action==="atMine"&&e.army===0?"Лёгкая ПТ-мина":o.label,visible:Nb(e,o.action),reason:a,equipped:n.equipment===o.action,cost:[s.men?`${s.men} рез.`:"",s.ammo?`${s.ammo} боеп.`:"",s.seconds?`${s.seconds} с`:""].filter(Boolean).join(" · ")||"Без затрат"}})}}let xr="build",Bs,wl,mr;const sn=t=>document.getElementById(t);function Gb(t,e=()=>{}){sn("hud").insertAdjacentHTML("beforeend",'<section id="engineerPanel" hidden aria-label="Инженерные работы"><header><b>Инженерные работы</b><button id="engineerStop" hidden>Стоп</button><button id="closeEngineer">Закрыть</button></header><div id="engineerOverview" aria-live="polite"><b id="engineerStatus"></b><span id="engineerEquipment"></span><span id="engineerBudget"></span></div><nav id="engineerTabs" role="tablist" aria-label="Виды инженерных работ"></nav><p id="engineerHelp">Выберите действие, затем цель на карте.</p><div id="engineerChoices" role="tabpanel" aria-label="Доступные команды"></div></section>');for(const[n,i]of pr){const r=document.createElement("button");r.id="engineer-tab-"+n,r.setAttribute("role","tab"),r.setAttribute("aria-controls","engineerChoices"),r.textContent=i,r.onclick=()=>{xr=n,wl&&Bs&&_h(wl,Bs,!1),sn("engineerChoices").scrollTop=0},sn("engineerTabs").append(r)}for(const n of y0){const i=document.createElement("button");i.id="tool-"+n.action.replace(":","-"),i.dataset.tool=n.action;const r=document.createElement("b"),o=document.createElement("small");i.append(r,o),i.onclick=()=>{const s=mr?.tools.find(a=>a.action===n.action);!s||!s.visible||s.reason||t(n.action)},sn("engineerChoices").append(i)}sn("engineerTabs").onkeydown=n=>{if(!["ArrowLeft","ArrowRight","Home","End"].includes(n.key))return;n.preventDefault();const r=pr.findIndex(([s])=>s===xr),o=n.key==="Home"?0:n.key==="End"?pr.length-1:(r+(n.key==="ArrowLeft"?-1:1)+pr.length)%pr.length;sn("engineer-tab-"+pr[o][0]).click(),sn("engineer-tab-"+pr[o][0]).focus()},sn("engineerStop").onclick=e,sn("closeEngineer").onclick=()=>sn("engineerPanel").hidden=!0}function _h(t,e,n){if(n||!e?.engineer){sn("engineerPanel").hidden=!0,Bs=void 0,mr=void 0;return}if((Bs!==e||wl!==t)&&(xr="build",sn("engineerChoices").scrollTop=0),Bs=e,wl=t,sn("engineerPanel").hidden){mr=void 0;return}mr=Bb(t,e),sn("engineerStatus").textContent=mr.status,sn("engineerEquipment").textContent=mr.equipment;const i=t.supply?.teams[e.team];sn("engineerBudget").textContent=i?`${Math.floor(i.men)} резервов · ${Math.floor(i.ammo)} боеприпасов`:"Полевой расчёт",sn("engineerStop").hidden=!mr.busy;for(const[r]of pr){const o=sn("engineer-tab-"+r);o.setAttribute("aria-selected",String(r===xr)),o.tabIndex=r===xr?0:-1,o.classList.toggle("active",r===xr)}sn("engineerChoices").setAttribute("aria-labelledby","engineer-tab-"+xr);for(const r of mr.tools){const o=sn("tool-"+r.action.replace(":","-"));o.hidden=!r.visible||r.group!==xr,o.disabled=!!r.reason,o.setAttribute("aria-disabled",String(!!r.reason)),o.classList.toggle("equipped",r.equipped),o.querySelector("b").textContent=r.label,o.querySelector("small").textContent=r.reason||r.cost,o.title=r.reason||`${r.label} · ${r.cost}`}}const to=new Si(new Vl(1,1),new Rn({color:12105906,transparent:!0,opacity:.32,depthWrite:!1}),96);to.frustumCulled=!1;Kt.add(to);const Ha=new Zt;let Es;function Hb(t,e){to.count=0;for(const n of t.fieldEngineering?.smoke??[])if(!(n.until<=t.time))for(let i=0;i<6&&to.count<96;i++)Ha.position.set(n.x+Math.sin(i*2.4)*2,Ie(n.x,n.z)+1.4+i%2,n.z+Math.cos(i*2.4)*2),Ha.scale.set(3.2,1.8,3.2),Ha.updateMatrix(),to.setMatrixAt(to.count++,Ha.matrix);to.instanceMatrix.needsUpdate=!0,Es??=Object.assign(document.createElement("div"),{id:"engineeringMarkers"}),Es.parentElement||document.getElementById("hud").append(Es),Es.replaceChildren();for(const n of t.fieldEngineering?.devices??[])if(n.active&&n.revealed&1<<t.player){const i=e(n,.15);if(i.x<0||i.z<0||i.x>innerWidth||i.z>innerHeight)continue;const r=document.createElement("span");r.textContent=n.kind==="demo"?"З":n.kind==="atMine"?"ТМ":"М",r.style.left=i.x+"px",r.style.top=i.z+"px",r.className=n.team===t.player?"own":"enemy",Es.append(r)}}const ap=new WeakMap;function Dn(t,e){ap.get(t)!==e&&(ap.set(t,e),t.innerHTML=e)}let Vn="hq",sf;const Jn=t=>document.getElementById(t);function Mh(t,e){Vn=e,sf=t,Jn("hq").hidden=!1}function b0(t){return t.base?.facilities.find(e=>e.team===t.player&&e.kind===Vn&&$n(t,e))}const af=()=>Vn;function Vb(t,e,n){Dn(Jn("factoryTabs"),["hq","barracks","support","motor"].map(i=>`<button id="facility-${i}" data-action="tab" data-kind="${i}"><b></b><small></small></button>`).join("")),Jn("basePanel").onclick=i=>{const r=i.target.closest("button");if(!r)return;const o=t(),s=r.dataset.action;if(s==="tab"){Vn=r.dataset.kind;return}if(s==="build"){const l=Ql(o,o.player,Vn);l?Jn("why").textContent=l:n(Vn);return}const a=b0(o);if(a){if(s==="cancel"&&(Jn("why").textContent=Y2(o,o.player,a.id)||"Площадка отменена. Неиспользованные ресурсы возвращены."),s==="queue"&&(Jn("why").textContent=km(o,o.player,a.id)||"Заказ отменён. Ресурсы возвращены."),s==="resume"){const c=[...e().map(h=>o.squads[h]),...o.side(o.player)].find(h=>h?.team===o.player&&h.engineer&&!h.engineer.job&&!h.engineer.work&&h.engineer.building==null&&k(h).length>=2);Jn("why").textContent=c?uh(o,c,a.id)||"Инженеры идут продолжать стройку":"Нужны свободные инженеры"}if(s==="pause"&&a.builder!=null){const l=o.squads[a.builder];l.engineer&&(l.engineer.building=void 0);for(const c of k(l))c.route=[];a.builder=void 0,Jn("why").textContent="Стройка приостановлена. Можно продолжить другим расчётом."}}}}function Wb(t){if(Jn("basePanel").hidden=!t.base,!t.base)return;sf!==t&&(Vn="hq",sf=t);for(const a of["hq","barracks","support","motor"]){const l=t.base.facilities.find(h=>h.team===t.player&&h.kind===a&&$n(t,h)),c=Jn("facility-"+a);c.classList.toggle("active",a===Vn),c.setAttribute("aria-pressed",String(a===Vn)),c.querySelector("b").textContent=as(t,t.player,a),c.querySelector("small").textContent=l?Ir(t,l)?l.queue?"Производство":"Готово":`Стройка ${Math.floor(l.progress/si[a].time*100)}%`:"Не построено"}const e=b0(t),n=si[Vn],i=Ql(t,t.player,Vn);let r="";e?Ir(t,e)?e.queue&&(r='<button id="cancel-production" data-action="queue">Отменить заказ · возврат</button>'):r=`<span id="constructionProgress"></span><button id="resume-building" data-action="${e.builder==null?"resume":"pause"}">${e.builder==null?"Продолжить":"Остановить"}</button><button id="cancel-building" data-action="cancel">Отменить площадку</button>`:r=`<button id="build-${Vn}" data-action="build" class="${i?"unavailable":""}" title="${i}" data-unavailable="${!!i}"${i?' aria-describedby="buildingReason"':""}>Строить · ${n.men} Р${n.fuel?` · ${n.fuel} Т`:""} · ${n.time} с</button>${i?`<span id="buildingReason">${i}</span>`:""}`;const o=e?` · Прочность ${Math.ceil(t.blocks[e.block].hp)} / ${n.hp}`:"";Dn(Jn("factoryActions"),r);const s=document.getElementById("constructionProgress");s&&e&&(s.textContent=`${Math.floor(e.progress/n.time*100)}% · ${e.builder==null?"Нужны инженеры":"Работы идут, под огнём пауза"}`),Jn("factoryDescription").textContent={hq:"Инженеры и общие приказы",barracks:"Стрелки и пулемётные расчёты",support:"Миномёты и противотанковые пушки",motor:"Бронеавтомобили, БТР и танки"}[Vn]+o}function S0(t,e,[n,i,r,o]){const s=r-n,a=o-i,l=Math.max(0,Math.min(1,((t-n)*s+(e-i)*a)/(s*s+a*a)));return Math.hypot(t-n-l*s,e-i-l*a)}function qb(t){if(t==="crossing")return[];const e=[];for(const n of en[t].crossings)for(const i of[-1,1]){const r=t==="railway"&&n===0?20:0;e.push({x:n+i*(10+r),z:i*7,w:6,d:6,hp:300,kind:"house"},{x:n+i*(5+r),z:i*6,w:4,d:.6,hp:105,kind:"wall"},{x:n+i*(15+r),z:i*7,w:.6,d:6,hp:105,kind:"wall"})}return e}const Xb=t=>JSON.stringify(t.map(({kind:e,x:n,z:i,w:r,d:o})=>[e,n,i,r,o]));function yh(t="crossing"){if(t==="crossing")return es(hm(),t);const e=en[t],n=es([],t);let i={valley:19440714,forest:19440623,farmland:19440814,railway:19440723,frontier:19440916,district:19441007}[t];const r=()=>(i=i*16807%2147483647)/2147483647,o=(f,d,p=4.5)=>e.roads.some(g=>S0(f,d,g)<p),s=(f,d)=>t==="railway"&&Math.abs(f)<25&&Math.abs(d)<94||!!e.sectors?.some(p=>Math.hypot(p.x-f,p.z-d)<9)||Math.abs(f)<12&&Math.abs(d)>e.hub-4&&Math.abs(d)<e.base+2||Math.hypot(f,d-e.hub)<8||Math.hypot(f,d+e.hub)<8||Math.hypot(f,d-e.base)<10||Math.hypot(f,d+e.base)<10||e.crossings.some(p=>Math.hypot(f-p,d)<7),a=(f,d,p,g,x,v)=>n.push({...F(d,p),kind:f,w:g,d:x,hp:v});for(const[f,d]of e.villages)for(const[p,g]of[[-7,-7],[7,-6],[-7,7],[7,7]]){const x=f+p,v=d+g;o(x,v,7)||s(x,v)||Math.max(Math.abs(x),Math.abs(v))>e.bound-7||(a("house",x,v,6+Math.floor(r()*3),5+Math.floor(r()*3),300),o(x,v+6,3)||a("wall",x,v+6,6,.6,105),o(x-6,v,3)||a("fence",x-6,v,.32,7,42))}const l=qb(t),c=l.filter(f=>f.kind==="house");for(let f=n.length-1;f>=0;f--){const d=n[f];(d.kind==="wall"||d.kind==="fence")&&c.some(p=>Math.abs(p.x-d.x)<(p.w+d.w)/2+2&&Math.abs(p.z-d.z)<(p.d+d.d)/2+2)&&n.splice(f,1)}n.push(...l);const h={valley:190,forest:330,farmland:250,railway:420,frontier:760,district:1100}[t];for(let f=0,d=0;f<h&&d<8e3;d++){const p=Math.round((r()*2-1)*(e.bound-3)),g=Math.round((r()*2-1)*(e.bound-3));o(p,g)||s(p,g)||e.river&&Math.abs(g)<7||n.some(x=>Mi(F(p,g),x,2.4))||(a("tree",p,g,1,1,65),f++)}return n}function Yb(t,e,n=0){return e===4?"":t===2?e===1?"СССР: поддерживайте стрелков пулемётом и занимайте укрытия.":e===5?"СССР: СУ-85 бьёт с дистанции. Для наведения разворачивайте корпус.":"СССР: подвижный Т-34-76 обходит цель с фланга. Прикрывайте танк пехотой.":e===1?t?"Германия: стрелки бьют сильнее. Закрепляйтесь у укрытий.":"США: стрелки стреляют чаще. Поддерживайте наступление огнём.":e===5?t?"Германия: Тигр I сильнее защищён спереди. Сближайтесь с "+(n===2?"СУ-85":"M10")+" под прикрытием пехоты.":"США: M10 стреляет дальше Тигра I. Держите дистанцию и бейте в борт.":t?"Германия: у Pz IV сильнее лобовая броня. Прикрывайте борта пехотой.":"США: M4 быстрее движется и поворачивает. Обходите бронетехнику с фланга."}function $b(t){return t.breakthrough?5:t.tutorial>=0?4:t.annihilation?3:t.supply?2:t.mechanized?0:1}function jb(t){return t.recoveryCourse?"recovery":t.transportCourse?"transport":t.supplyCourse?"supply":t.armorCourse?"armor":"infantry"}function E0(t,e,n,i,r,o={}){const s=i===4;s&&Xe(t).id!=="crossing"&&(t=yh("crossing"));const a=e===1?1:0,l=new gh(t,a,n,Math.random,i!==1&&(!s||r!=="infantry"),i===2||s&&(r==="supply"||r==="recovery"),i===5,[e===2?2:e===1?Xe(t).allies:0,1]);return l.annihilation=i===3,l.tutorial=s?0:-1,s&&(l.level=0,r==="armor"&&rb(l),r==="supply"&&B2(l),r==="transport"&&nb(l),r==="recovery"&&z2(l)),o.baseBuilding&&!s&&j2(l),l}const w0="rubezh.preferences.v1",T0=()=>localStorage;function Zb(t=T0){const e={quality:1,muted:!1};try{const n=JSON.parse(t().getItem(w0)??"null");n&&typeof n=="object"&&!Array.isArray(n)&&(Number.isInteger(n.quality)&&n.quality>=0&&n.quality<=4&&(e.quality=n.quality===4?1:n.quality),typeof n.muted=="boolean"&&(e.muted=n.muted))}catch{}return e}function lp(t,e=T0){try{e().setItem(w0,JSON.stringify({quality:t.quality,muted:t.muted}))}catch{}}function Kb(){const t=document.createElement("dialog");t.id="controlsGuide",t.setAttribute("aria-labelledby","guideTitle");const e=[["Камера и выбор","Касание карточки или бойца выбирает отряд. Повторное касание карточки переносит камеру. Ведите пальцем по земле, чтобы двигать камеру. Два пальца меняют масштаб и поворачивают карту."],["Движение и укрытия","Коснитесь земли для движения, стены для занятия укрытия, видимого врага для атаки. Удерживайте землю для предпросмотра позиций пехоты. Зелёный квадрат означает тяжёлое укрытие, жёлтый круг — лёгкое, белое кольцо — открытую позицию. Отпустите палец для приказа или добавьте второе касание для отмены."],["Группы отрядов","«Группа» включает добавление отрядов в выделение. Выберите состав и коснитесь номера от 1 до 3 для сохранения. В обычном режиме номер выбирает группу, повторное касание переносит камеру. Ctrl + 1–3 сохраняет состав, цифра выбирает группу."],["Бронетехника","«Корпус» задаёт направление лобовой брони. «По цели» открывает прицел с дальностью и препятствиями. Ведите его пальцем и отпустите для выстрела. «Назад» включает задний ход для следующего приказа. В состоянии «Уступает» машина пропускает союзника и продолжает исходный маршрут. Тема «Танк» в «Обучении» позволяет отработать команды по шагам. Для БТР «Посадка» отправляет отряд к машине, «Отмена» прерывает посадку, «Высадить» работает после остановки. Для практики выберите «Обучение → БТР»."],["Пехота против техники","Выберите стрелков, нажмите «ПТ» и коснитесь видимой вражеской машины в пределах 7 м. Попадание может повредить двигатель уже подбитой машины. Приказ восстанавливается 20 секунд, в боях со снабжением он расходует 20 боеприпасов. «Стоп» отменяет выбор цели."],["Отмена и отход","«Стоп» закрывает прицел или отменяет выбор направления. В обычном режиме он останавливает выбранные отряды с учётом торможения техники. «Отход» отправляет их к своему берегу. Машину в разъезде можно остановить или перенаправить новым приказом."],["Снабжение и подкрепления","Штаб показывает ресурсы, доход, лимит армии и очередь производства. Заказ списывает ресурсы сразу, отряд появляется на базе после отсчёта. Связанные со своим складом переправы дают доход и снимают очки при перевесе по флагам. В сером отрезанном секторе нельзя пополняться. Выберите «Обучение → Снабжение», чтобы освоить заказ и захват моста. Тема «Восстановление» учит пополнению отрядов и ремонту техники у связанного склада."],["Миномётный расчёт","В новых боях снабжения закажите миномёт через здание поддержки; в старых сохранениях — через штаб. Три бойца переносят орудие, для огня нужны хотя бы двое и 2,5 с на установку после остановки. Выберите «Навесной огонь» и видимую своей стороной область в пределах 10–44 м: преграды между расчётом и целью не мешают навесному огню. Каждая мина расходует 3 боеприпаса. При потере видимости или боеприпасов огонь ждёт; новый приказ движения и «Стоп» прекращают обстрел. В домах миномёт не размещается. Посадить расчёт можно через выбранный БТР."],["Противотанковая пушка","В новых боях снабжения закажите ПТ-пушку через здание поддержки; в старых сохранениях — через штаб. Расчёт из трёх бойцов медленно перекатывает орудие; для огня нужны двое и 2,8 с после остановки. «Сектор» задаёт направление на 90°, касание видимой вражеской машины выбирает приоритетную цель. Пушка автоматически стреляет по видимой технике в секторе прямой наводкой, за 2 боеприпаса. Дома и рельеф блокируют выстрел; пехота может обойти позицию с фланга. Пушка не садится в БТР и не занимает дом. «Стоп» останавливает перекатку, после установки расчёт снова прикрывает сектор."],["Строительство базы","В новых боях «Снабжение» и «Прорыв» есть штаб и стартовые инженеры. Выберите инженеров и «База» либо откройте «Штаб». Вкладки зданий показывают доступные войска. Казармы выпускают стрелков и пулемёты, поддержка — миномёты и ПТ-пушки, танковый парк — машины. Для поддержки нужны казармы, для танкового парка — поддержка. Нажмите «Строить» и укажите свободную видимую площадку сбоку своей базы, до 26 м; центральный выезд нельзя перекрывать. Инженеры подойдут к площадке. Под огнём или без двух бойцов работы не идут. Стоп или движение приостанавливает стройку; «Продолжить» назначает свободный расчёт. Отмена площадки возвращает неиспользованную долю цены. Готовые здания можно выбрать касанием на карте или вкладкой штаба; у каждого своя очередь. Заказ отменяется с полным возвратом. Разрушение здания снимает его очередь с возвратом, но стоимость самой постройки не возвращается. Старые сохранения и обучение сохраняют прежний штаб без стройки."],["Инженеры и сапёры","Только инженеры чинят технику, включая танки: два бойца до 6 м, 12 топлива при начале; работать можно вне снабжения. Движение, потери, огонь и Стоп прекращают ремонт. Мешки — укрытие за 20 резервов. Работы — проволока, мины, склады, ремонт зданий, разминирование, оборудование, разбор обломков и занятие брошенных орудий. Миноискатель за 30 боеприпасов обнаруживает мины и даёт кусачки; огнемёт за 60 доступен Германии/СССР вместо миноискателя. США строят ежи и огневые позиции, применяют дым и подавляющий огонь; Германия строит бункеры и с первым рангом оказывает помощь; СССР ставит дистанционные заряды. Улучшение позиции/бункера стоит 60 боеприпасов. Занятие орудия переводит в него двух инженеров и учитывает лимит армии."],["Разведка и сохранения","Знак «?» отмечает последнюю известную позицию врага до 9 игровых секунд. Он не отслеживает скрытое перемещение. Пауза открывает сохранения. Для знакомства с пехотой выберите «Обучение» перед новым боем."]];t.innerHTML='<header><h2 id="guideTitle">Управление</h2><form method="dialog"><button autofocus>Закрыть</button></form></header><dl>'+e.map(([n,i])=>"<dt>"+n+"</dt><dd>"+i+"</dd>").join("")+"</dl>",t.addEventListener("close",()=>t.remove(),{once:!0}),document.body.append(t),t.showModal()}const cp=new WeakMap;function Jb(t,e){const n=cp.get(t),i=t.clientWidth,r=e.length!==n?.ids.length||e.some((g,x)=>g!==n?.ids[x]),o=r?(n?e.find(g=>!n.ids.includes(g)):void 0)??e[0]:n?Number(n.target.id.slice(1)):e[0],s=t.querySelector("#s"+o);if(!s)return;const a=s.offsetWidth,l=s.offsetLeft,c=document.activeElement,h=c instanceof HTMLElement&&t.contains(c),f=h&&!e.includes(Number(c.id.slice(1)));if(!r&&n?.width===i&&n.target===s&&n.targetWidth===a&&n.targetOffset===l&&!f)return;(r||f)&&h&&s.focus({preventScroll:!0}),cp.set(t,{ids:[...e],width:i,target:s,targetWidth:a,targetOffset:l});const d=s.getBoundingClientRect(),p=t.getBoundingClientRect();d.left<p.left?t.scrollLeft+=d.left-p.left:d.right>p.right&&(t.scrollLeft+=d.right-p.right)}function Qb(){const t={group:'<rect x="3" y="3" width="6" height="6" rx="1"/><rect x="15" y="3" width="6" height="6" rx="1"/><rect x="3" y="15" width="6" height="6" rx="1"/><rect x="15" y="15" width="6" height="6" rx="1"/>',stop:'<rect x="5" y="5" width="14" height="14" rx="2"/>',back:'<path d="m11 5-7 7 7 7m9-14-7 7 7 7"/>',reverse:'<path d="M20 12H4m6-6-6 6 6 6"/>',repair:'<path d="m14 6 4 4m-9 5-5 5m5-5 6-6M14 3a6 6 0 0 0-5 8L3 17a3 3 0 0 0 4 4l6-6a6 6 0 0 0 8-5l-4 2-5-5 2-4Z"/>'};for(const[n,i]of Object.entries(t)){const r=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${i}</svg>`;document.getElementById(n).style.setProperty("--order-icon",`url("data:image/svg+xml,${encodeURIComponent(r)}")`)}const e=document.getElementById("hud");new ResizeObserver(([n])=>{e.style.setProperty("--command-height",`${n.borderBoxSize?.[0]?.blockSize??n.target.getBoundingClientRect().height}px`)}).observe(document.getElementById("actions"))}function A0(t,e,n,i=[],r=!1){const o=ha(t,i),s=t.filter(d=>!d.vehicle),a=t.filter(d=>d.vehicle),l=[...s,...a],c=l.length?Y(l[0]).z-e.z:0,h=r?t[0]?.team?1:-1:Math.abs(c)>1?Math.sign(c):t[0]?.team?-1:1;let f=0;for(const[d,p]of l.entries()){if(!k(p).length)continue;const g=p.vehicle?(s.length?(s.length-1)*3+5:0)+(d-s.length)*4.5:d*3,x=e.z+h*g,v=F(e.x,Math.abs(x)<=Xe(n).bound?x:e.z-h*g);if(!p.vehicle){ct(p,v,n,!r&&p.byRush,o),r&&(p.forceMarch=!0);continue}const u=qe(p.vehicle.kind),m=Lr(n,p.vehicle.kind),_=Math.max(2,u+.5),y=o.map(b=>({...b,clearance:(b.clearance??.95)+u})),M=or(v,m,y,u,Y(p));if(gt(M,m,u)&&!$l(M,y))ct(p,M,n),r&&(p.forceMarch=!0),o.push({...M,clearance:_});else{f++;const b=p.men[0];o.push({...F(b.x,b.z),clearance:_});const w=b.route.at(-1);w&&o.push({...w,clearance:_})}}return f}const C0=9;function Tl(t=[]){return new Map(t.map(e=>[e.id,{...e}]))}function eS(t,e,n,i,r){const o=new Set;for(const a of e){if(!a.men.length)continue;o.add(a.id);const l=Y(a),c=a.men.reduce((h,f)=>T(h,l)<=T(f,l)?h:f);t.set(a.id,{id:a.id,x:c.x,z:c.z,time:r,vehicle:!!a.vehicle,port:c.port&&{index:c.port.index,sign:c.port.sign}})}const s=[];for(const[a,l]of t)o.has(a)||(r<l.time||r-l.time>=C0||fn(l,n,i)?t.delete(a):s.push(l));return s}const yr=document.createElementNS("http://www.w3.org/2000/svg","svg");yr.id="sight";yr.innerHTML='<path class="reach"/><path class="minimum"/><path class="front"/><path class="bearing"/><path class="ray"/><path class="blocked"/><path class="reticle"/>';const ws=(t,e,n)=>F(t.x+e*Math.sin(n),t.z+e*Math.cos(n)),ui=t=>t.x.toFixed(1)+" "+t.z.toFixed(1);function Wr(t,e){const n=yr.children[t];n.getAttribute("d")!==e&&n.setAttribute("d",e)}function tS(t,e,n,i,r,o){if(!t?.vehicle&&!t?.mortar&&!t?.atGun||!k(t).length){yr.style.display="none";return}yr.parentNode||document.getElementById("hud").prepend(yr),yr.style.display="block";const s=t.mortar||t.atGun?k(t)[0]:t.men[0],a=t.vehicle,l=t.atGun?zr[_e(t)].range:t.mortar?Bt.range:ot(_e(t),a?.kind).range,c=m=>r(m,.22),h=c(s),f=(m,_=0,y=Math.PI,M=96)=>{let b="",w=!1;for(let R=0;R<=M;R++){const S=ws(s,m,_+y*(2*R/M-1)),E=c(S);if(!Number.isFinite(E.x+E.z)||Math.abs(E.z)>innerHeight*4||Math.abs(E.x)>innerWidth*4||Math.max(Math.abs(S.x),Math.abs(S.z))>Xe(i).bound){w=!1;continue}b+=(w?"L":"M")+ui(E),w=!0}return b};Wr(0,e?f(l):""),Wr(1,e?f(t.mortar?Bt.minimum:3,0,Math.PI,36):"");const d=ws(s,4,s.angle);Wr(2,t.mortar?"":f(3.35,s.angle,Math.acos(.64),24)+"M"+ui(c(ws(s,3.35,s.angle-.18)))+"L"+ui(c(d))+"L"+ui(c(ws(s,3.35,s.angle+.18)))),Wr(3,e&&a?"M"+ui(h)+"L"+ui(c(ws(s,6,a.turret))):"");const p=n&&e&&!t.mortar?xm(t,n,i):void 0,g=n&&t.mortar&&o?ua(o,t,n):"",x=!!n&&(t.mortar?!!g:e?!p?.valid:T(s,n)<.75);yr.dataset.state=x?"invalid":p?.blocked?"blocked":"clear";const v=n&&c(p?.hit??n);return Wr(4,v?"M"+ui(h)+"L"+ui(v):""),Wr(5,p?.blocked&&v&&n?"M"+ui(v)+"L"+ui(c(n)):""),Wr(6,v?"M"+ui(v)+"m-11 0a11 11 0 1 0 22 0a11 11 0 1 0 -22 0m-6 0h10m14 0h10m-17 -17v10m0 14v10":""),n?t.mortar?g||`Навесной огонь · ${T(s,n).toFixed(1)} м · ${Bt.ammo} боеп.`:e?p?(x?p.distance<3?"Слишком близко":"Вне дальности":p.blocked?"Преграда":"До цели")+" · "+p.distance.toFixed(1)+" м":"За границей карты":x?"Слишком близко":"Отпустите для разворота":void 0}function lf(t){return Array.from({length:3},(e,n)=>Array.isArray(t?.[n])?[...t[n]]:[])}function R0(t,e){const n=new Set;for(const i of e){if(!Number.isSafeInteger(i))continue;const r=t.squads[i];if(!r||r.team!==t.player||!r.men.some(s=>s.hp>0))continue;const o=t.squads[r.carrier??i];o?.team===t.player&&k(o).length&&n.add(o.id)}return[...n]}function nS(t){if(t.winner<0)return"";const e=t.supply?.teams[1-t.player].opening,n=e==="flank"?"Обход через брод":e==="screen"?"Прикрытие у стены":"Бросок к мосту",i=(s,a)=>"<tr><th>"+s+"</th>"+a.map(l=>"<td>"+l+"</td>").join("")+"</tr>",r=[0,1].map(s=>(t.supply?.teams[s].replaced??0)+t.squads.filter(a=>a.team===s&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp<=0).length,0)),o=[0,1].map(s=>t.squads.filter(a=>a.team===s&&!a.vehicle).reduce((a,l)=>a+l.men.filter(c=>c.hp>0).length,0));return'<section id="debrief"><table><thead><tr><th>Итоги боя</th><td>'+pl[t.armies[0]]+"</td><td>"+(t.armies[1]===1?"ГЕР":pl[t.armies[1]])+"</td></tr></thead><tbody>"+(t.annihilation?"":i("Очки",t.score.map(Math.ceil)))+(t.supply?i("Захваты",t.supply.teams.map(s=>s.captured)):"")+i("Потери пехоты",r)+i("Бойцов осталось",o)+(t.squads.some(s=>s.vehicle)?i("Потери техники",[0,1].map(s=>t.squads.filter(a=>a.team===s&&a.vehicle&&a.men[0].hp<=0).length)):"")+"</tbody></table>"+(e?"<small>Первый приказ ИИ · "+n+"</small>":"")+"</section>"}function P0(t){if(t.carrier!=null||t.inside||t.boarding!=null||t.retrieval||!t.men.some(o=>o.hp>0))return;const e=t.marchContact?{goal:t.marchContact.goal,caption:"После боя"}:t.vehicle?.traffic?{goal:t.vehicle.traffic.goal,caption:"После разъезда"}:void 0,n=t.men.find(o=>o.hp>0&&o.route.length),i=e?.goal??n?.route.at(-1);if(!i)return;const r=n?n.route:[];return{goal:i,mover:n,path:r,pending:e}}function iS(t,e,n,i){return Math.min(Math.min(i,1.6)*[.58,.85,1,1.25][t],Math.sqrt([38e4,85e4,16e5,26e5][t]/(e*n)))}const Zi=document.createElementNS("http://www.w3.org/2000/svg","svg");Zi.id="fireArc";Zi.innerHTML='<path id="fan"/><path id="axis"/><path id="tip"/>';let up="",fp=[],hp;function rS(t,e,n,i,r){Zi.parentElement||document.getElementById("hud").prepend(Zi);const o=t?.mg||t?.atGun?k(t):[],s=t&&Ur(t);if(!t||!s||o.length<2||t.boarding!=null||o.some(I=>I.route.length||I.walk>.2)){Zi.style.display="none";return}Zi.style.display="block",Zi.classList.toggle("ready",t.atGun?t.atGun.setup>=wt.setup:qf(t));const a=t.atGun?zr[_e(t)].range:void 0,l=[t.id,s.x,s.z,t.axis,a,s.port?.sign,n].join();(hp!==e||l!==up)&&(hp=e,up=l,fp=h2(s,t.axis,e,a));const c=I=>I.x.toFixed(1)+" "+I.z.toFixed(1),h=I=>new G(I.x,Ie(I.x,I.z)+.18,I.z).applyMatrix4(tn.matrixWorldInverse),f=I=>{const U=I.clone().applyMatrix4(tn.projectionMatrix);return{x:(U.x+1)*i/2,z:(1-U.y)*r/2}},d=h(s),p=fp.map(h),g=-tn.near,x=(I,U)=>I.clone().lerp(U,(g-I.z)/(U.z-I.z)),v=[d,...p],u=[];let m=v[v.length-1];for(const I of v)I.z<=g!=m.z<=g&&u.push(x(m,I)),I.z<=g&&u.push(I),m=I;if(u.length<3){Zi.style.display="none";return}const _=(I,U)=>{const B=Zi.children[I];B.getAttribute("d")!==U&&B.setAttribute("d",U)};_(0,"M"+u.map(I=>c(f(I))).join("L")+"Z");const y=p[32];if(d.z>g&&y.z>g){_(1,""),_(2,"");return}const M=f(d.z>g?x(d,y):d),b=f(y.z>g?x(d,y):y),w=T(M,b);_(1,"M"+c(M)+"L"+c(b));const R=(b.x-M.x)/(w||1),S=(b.z-M.z)/(w||1),E=(I,U)=>c({x:M.x+R*I-S*U,z:M.z+S*I+R*U}),L=Math.min(w-3,58);_(2,w<22?"":"M"+E(L-11,6)+"L"+E(L,0)+"L"+E(L-11,-6))}function Al(t){return t instanceof Uint8Array?t.slice():Array.isArray(t)?t.map(Al):t&&typeof t=="object"?Object.fromEntries(Object.entries(t).map(([e,n])=>[e,Al(n)])):t}function oS(t,e){const{random:n,...i}=t;return Al({schema:t.armies.includes(2)||t.worldId!=="crossing"?2:1,state:i,view:e,at:Date.now()})}function sS(t){const e=en[t.state?.worldId??"crossing"];if(!e||t.schema!==1&&t.schema!==2||!Array.isArray(t.state?.squads)||!t.state.blocks?.length||t.view.fog.length!==e.fog*e.fog||t.state.winner!==-1)throw new Error("Несовместимое сохранение");const n=Al(t.state),i=new gh(n.blocks);Object.assign(i,n),es(i.blocks,i.worldId),u0(i.blocks,i.fieldEngineering?.smoke??[]),i.supply&&(i.supply.worldId??=i.worldId);for(const r of i.squads){r.army??=i.armies[r.team],r.axis??=r.men[r.gunner]?.angle??(r.team?0:Math.PI),r.morale??=1,r.regroupUntil??=0;const o=r.men[r.gunner];r.beltTime??=r.mg&&r.belt===24&&o?.reload>0?Math.max(0,o.cool):0,r.strength??=r.men.filter(s=>s.hp>0).length,r.byRush??=!1,r.bounding??=!1,r.leg??=0,r.wave??=0,r.stance??=0,r.entry??=1,r.inside??=!1;for(const s of r.men)s.covering??=!1,s.fireteam??=r.men.indexOf(s)%2,s.pose??=0,s.alert??=0,s.fatigue??=0}return i}let qr;function I0(){if(qr)return qr;const t=new Promise((e,n)=>{let i=!1;const r=indexedDB.open("pereprava",1),o=s=>{i=!0,n(s)};r.onupgradeneeded=()=>r.result.createObjectStore("matches"),r.onsuccess=()=>{const s=r.result;if(i){s.close();return}const a=()=>{qr===t&&(qr=void 0)};s.onversionchange=()=>{s.close(),a()},s.onclose=a,e(s)},r.onerror=()=>o(r.error),r.onblocked=()=>o(new Error("Хранилище занято"))});return qr=t,t.catch(()=>{qr===t&&(qr=void 0)}),t}async function aS(t,e){const n=await I0();await new Promise((i,r)=>{const o=n.transaction("matches","readwrite");o.oncomplete=()=>i(),o.onabort=()=>r(o.error),o.objectStore("matches").put(e,t)})}async function lS(t){const e=await I0();return new Promise((n,i)=>{const r=e.transaction("matches").objectStore("matches").get(t);r.onsuccess=()=>n(r.result),r.onerror=()=>i(r.error)})}const dp=t=>document.getElementById(t);let Ts=0;function L0(t,e,n,i,r){return aS(n,oS(t,{x:Tt.x,z:Tt.z,yaw:_i,zoom:$t,selected:[...e],groups:i.map(o=>[...o]),reports:[...r.values()],fog:ei.slice()}))}function D0(t,e,n,i,r){const o=++Ts,s=dp("save");s&&(s.onclick=async()=>{try{await L0(t,e,"manual",n,i),Ts===o&&(s.textContent="Сохранено",D0(t,e,n,i,r))}catch{Ts===o&&(s.textContent="Ошибка записи")}});for(const a of["manual","auto"]){const l=dp(a);lS(a).then(c=>{if(!c||Ts!==o)return;l.hidden=!1;const h=(a==="auto"?"Авто":"Загрузить")+" · "+(c.state.player===1?"ГЕР":pl[c.state.armies?.[c.state.player]??c.state.player])+" "+Math.floor(c.state.time)+" с",f=en[c.state.worldId??"crossing"]?.name??"Неизвестная карта",d=document.createElement("span"),p=document.createElement("span");d.className="saveSummary",d.textContent=h,p.className="saveWorld",p.textContent=f,l.replaceChildren(d,p),l.title=l.ariaLabel=h+" · "+f,l.onclick=()=>{try{r(sS(c),c.view)}catch{l.textContent="Ошибка чтения",l.title=l.ariaLabel="Ошибка чтения сохранения"}}}).catch(()=>{s&&Ts===o&&(s.textContent="Нет доступа")})}}let Js=[];const bh=new Map,pa=new Map;let Qs=0,uo=0,cf=[];function cS(t,e){if(Qs!==t||uo!==e){cf=[];const n=Math.max(70,(t-160)/10),i=Math.max(36,(e-158)/8);for(let r=84;r<=e-74;r+=i)for(let o=80;o<=t-80;o+=n)cf.push(F(o,r))}Qs=t,uo=e,Js=[],bh.clear(),pa.clear()}function Va(t,e,n){Js.push({...t,w:e,h:n})}function uS(t,e){Js.push({...t,w:e*1.35,h:e})}const Sh=[[0,0],[0,-29],[0,29],[-48,0],[48,0],[-48,-29],[48,-29],[0,-58],[-90,0],[90,0],[0,58]],fS=[...Sh,[-140,0],[140,0],[-140,-29],[140,-29],[-140,29],[140,29]],hS=[[0,0],[-140,0],[140,0],[0,-36],[0,36],[-140,-36],[140,-36],[-140,36],[140,36],[0,-72],[0,72]];function Cl(t,e,n,i=Sh){if(!(t.x<0||t.x>Qs||t.z<0||t.z>uo-45))for(const[r,o]of i){const s=t.x+r,a=t.z+o;if(!(a<n+54||a>uo-74||s<e/2||s>Qs-e/2)&&!(s<Math.min(153,uo*.22+18)+e/2&&a<uo*.22+48)&&!Js.some(l=>Math.abs(l.x-s)<(l.w+e)/2+4&&Math.abs(l.z-a)<(l.h+n)/2+4))return Js.push({x:s,z:a,w:e,h:n}),F(s,a)}}function dS(t,e,n){const i=Cl(F(e.x,e.z-13),n?107:50,23,pa.size?fS:Sh);return i&&bh.set(t,i),i}function pS(t,e){return Cl(t,Math.max(48,e.length*7+10),14)}function mS(t,e){let n=Cl(e,132,30,hS);if(!n&&e.x>=0&&e.x<=Qs&&e.z>=0&&e.z<=uo-45){const i=cf.map(r=>[r.x-e.x,r.z-e.z]).sort((r,o)=>r[0]*r[0]+r[1]*r[1]-o[0]*o[0]-o[1]*o[1]);n=Cl(e,132,30,i)}return n&&pa.set(t,n),n}function U0(t){return{heavy:"Тяжёлый "+ot(t,"heavy").name,destroyer:"ПТ-САУ "+ot(t,"destroyer").name,carrier:"БТР",scout:"Бронеавтомобиль",light:"Лёгкий танк",barrage:"Артобстрел",mg:"Пулемёт · 3",mortar:"Миномёт · "+Em[t],atGun:"ПТ-пушка · "+zr[t].name,engineer:Am[t]+" · 4",infantry:"Стрелки",armor:"Средний танк",drill:"Меткость +12%",replace:"Пополнение +1",repair:"Назначить инженеров",rally:"Снять подавление"}}function gS(t,e=t.player){if(!t.supply)return[];const n=U0(t.armies[e]),i=(r,o,s,a)=>{const l=s.due-t.time;return{key:r,kind:a,facility:o,unit:s.unit,label:n[s.unit],remaining:Math.max(0,Math.ceil(l)),progress:Math.min(1,Math.max(0,1-l/xn[s.unit].time)),waiting:l<=0}};if(!t.base){const r=t.supply.teams[e].queue;return r?[i("legacy","Штаб",r)]:[]}return t.base.facilities.filter(r=>r.team===e&&Ir(t,r)&&r.queue).map(r=>i(`facility-${r.id}`,as(t,e,r.kind),r.queue,r.kind))}let pp,mp;const Xr=new Map;function vS(t){const e=document.getElementById("queue");pp!==e&&(pp=e,Xr.clear()),mp!==t&&(e.replaceChildren(),Xr.clear(),mp=t);const n=gS(t);if(!n.length){e.textContent=t.supply?.teams[t.player].trained?"Подготовка завершена":"Производство свободно",Xr.clear();return}if(!e.querySelector(".queueGrid")){e.replaceChildren();const o=document.createElement("b"),s=document.createElement("div");o.className="queueHeading",s.className="queueGrid",s.setAttribute("role","group"),s.setAttribute("aria-label","Активные заказы производства"),e.append(o,s)}const i=n.length;e.querySelector(".queueHeading").textContent=`Производство · ${i} ${i===1?"заказ":i<5?"заказа":"заказов"}`;const r=e.querySelector(".queueGrid");for(const o of n){let s=Xr.get(o.key);if(!s){if(s=document.createElement(o.kind?"button":"div"),s.className="queueCard",s.dataset.queue=o.key,o.kind){const x=o.kind;s.onclick=()=>{Mh(t,x);const v=document.getElementById("facility-"+x);v.focus({preventScroll:!0}),v.scrollIntoView({block:"nearest"})}}const h=document.createElement("b"),f=document.createElement("small"),d=document.createElement("progress");h.className="queueUnit",f.className="queueDetail";const p=document.createElement("span"),g=document.createElement("span");p.className="queueFacility",g.className="queueTime",f.append(p,g),d.max=100,s.append(h,f,d),r.append(s),Xr.set(o.key,s)}const a=o.waiting?"Готов · ожидает выхода":`${o.remaining} с`,l=`${o.label} · ${o.facility} · ${a}`;s.querySelector(".queueUnit").textContent=o.label,s.querySelector(".queueFacility").textContent=o.facility,s.querySelector(".queueTime").textContent=o.waiting?"Ждёт выхода":`${o.remaining} с`,s.title=l,s.setAttribute("aria-label",o.kind?`Открыть производство: ${l}`:l),s.classList.toggle("active",!!o.kind&&o.kind===af()),o.kind&&s.setAttribute("aria-pressed",String(o.kind===af()));const c=s.querySelector("progress");c.value=o.progress*100,c.setAttribute("aria-label",`Подготовка: ${o.label}`)}for(const[o,s]of Xr)n.some(a=>a.key===o)||(s.remove(),Xr.delete(o))}const gp=.32;function z0(t,e){return Math.abs(e)>(Math.abs(t)<3.8?3.85:3.15)}function xS(){let t=new Map,e=-1;return{reset(){t.clear(),e=-1},update(n,i,r){const o=new Map;(i<e||i-e>.5)&&t.clear(),e=i;for(const s of n){const a=s.men[0];if(!s.vehicle||!a?.hp)continue;const l=s.vehicle.kind,c=l==="scout",h=c?1:l==="carrier"?1.04:l==="light"?1.06:l==="heavy"?1.19*1.16:1.19,f=c?.32:l==="heavy"?.69:l==="carrier"||l==="light"?.46:.59;for(const d of[-1,1]){const p=s.id*2+(d===1?1:0),g=a.x+Math.cos(a.angle)*h*d,x=a.z-Math.sin(a.angle)*h*d,v=t.get(p),u={x:g,z:x,remaining:gp};if(o.set(p,u),!v)continue;const m=g-v.x,_=x-v.z,y=Math.hypot(m,_);if(y>5)continue;let M=v.remaining;for(;M<=y;M+=gp){const b=v.x+m*M/y,w=v.z+_*M/y;z0(b,w)&&r({x:b,z:w,width:f,tire:c,angle:Math.atan2(m,_)})}u.remaining=M-y}}t=o}}}function _S(t){return{clouds:t?Math.min(10,Math.floor(80/t)):0,fragments:t?Math.min(9,Math.floor(96/t)):0}}function MS(t,e,n,i,r){const o=t.createBufferSource(),s=t.createGain(),a=t.createStereoPanner();let l=!1;function c(h){l||(l=!0,o.onended=null,h&&o.stop(),o.disconnect(),s.disconnect(),a.disconnect(),r())}return o.buffer=e,o.loop=i,s.gain.value=0,o.connect(s).connect(a).connect(n),o.onended=()=>c(!1),o.start(),{source:o,gain:s,pan:a,dispose:()=>c(!0)}}let Xn,ea;const br={},vp=new WeakSet,Xc=new WeakMap,xp=new WeakMap,Ti=new Map,Rl=new Set;let Yc=0,_p=-1;function Eh(){if(!Xn){let t;try{t=new AudioContext;const e=t.createGain();e.gain.value=0,e.connect(t.destination),Xn=t,ea=e,Xn.suspend().catch(console.warn)}catch(e){return t?.close().catch(console.warn),console.warn(e),!1}for(let e of["rifle","impact","cannon","motor","reload","stride","crash","breeze","distant"])fetch("./"+e+".wav").then(n=>n.arrayBuffer()).then(n=>Xn.decodeAudioData(n)).then(n=>br[e]=n).catch(console.warn)}return!0}function yS(){Eh()&&Xn.resume().catch(console.warn)}function bS(){if(Xn){ea.gain.cancelScheduledValues(Xn.currentTime),ea.gain.value=0;for(const t of Rl)t.dispose();for(const t of Ti.values())t.dispose();Ti.clear(),Xn.suspend().catch(console.warn)}}function uf(t,e){const n=MS(Xn,t,ea,e,()=>Rl.delete(n));return e||Rl.add(n),n}function k0(t,e,n){const i=e.x-Tt.x,r=e.z-Tt.z,o=n/(1+Math.hypot(i,r,$t*.25)*.075);t.gain.gain.setTargetAtTime(o,Xn.currentTime,.012),t.pan.pan.value=Math.max(-1,Math.min(1,(i*Math.cos(_i)-r*Math.sin(_i))/Math.max(8,$t*.43)))}function As(t,e,n,i=10){if(!br[t]||Rl.size>=i)return;const r=uf(br[t],!1);k0(r,e,n)}function SS(t,e,n,i){if(!Xn)return;ea.gain.setTargetAtTime(i?0:1,Xn.currentTime,.016),n<_p&&(Yc=0),_p=n;const r=new Set;if(!i){br.breeze&&(Ti.has(-1)||Ti.set(-1,uf(br.breeze,!0)),Ti.get(-1).gain.gain.setTargetAtTime(.33,Xn.currentTime,.4),r.add(-1)),n>=Yc&&br.distant&&(As("distant",{x:-20,z:0},.5,5),Yc=n+18+6*Math.sin(n));for(const o of t)if(!vp.has(o)){if(vp.add(o),o.age>.2)continue;const s=o.kind==="rocket"?"cannon":o.kind==="bounce"?"impact":o.kind??"rifle";As(s,o.from,o.kind?.66:.32,o.kind?10:7),o.breakage&&As("crash",o.from,.75)}for(const o of e)if(o.vehicle&&o.men[0].hp>0&&br.motor){const s=o.men[0];Ti.has(o.id)||Ti.set(o.id,uf(br.motor,!0));const a=Ti.get(o.id);r.add(o.id),a.source.playbackRate.value=.79+s.walk*.08,k0(a,s,.08+s.walk*.025)}else if(!o.vehicle){for(const s of o.men)if(s.hp>0){const a=Math.floor(s.phase/Math.PI);s.walk>.15&&Xc.has(s)&&Xc.get(s)!==a&&As("stride",s,.095,3),Xc.set(s,a),s.reload>0&&s.reload>(xp.get(s)??0)&&As("reload",s,.35,6),xp.set(s,s.reload)}}}for(const[o,s]of Ti)r.has(o)||(s.dispose(),Ti.delete(o))}const _r=new Si(new Gi,new Rn({color:16768914}),64);_r.frustumCulled=!1;const rc=new an(new hs(4.27,4.36,72),new Rn({color:16766856,transparent:!0,opacity:.76}));rc.rotation.x=-Math.PI/2;rc.position.y=.21;Kt.add(_r,rc);function ES(){const t=document.createElement("canvas");t.width=t.height=64;const e=t.getContext("2d");let n=e.createRadialGradient(32,32,1,32,32,31);return n.addColorStop(0,"rgba(255,255,255,1)"),n.addColorStop(.48,"rgba(255,255,255,.62)"),n.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=n,e.fillRect(0,0,64,64),new Hl(t)}const wh=ES(),gi=new Si(new ii(2.4,2.4),new Rn({transparent:!0,map:wh,opacity:.87,depthWrite:!1}),100);gi.frustumCulled=!1;Kt.add(gi);const wS=new it;let ff=100;function Oo(t,e,n,i,r){gi.count>=ff||(yt.quaternion.copy(tn.quaternion),yt.position.set(t,e,n),yt.scale.setScalar(i),yt.updateMatrix(),gi.setMatrixAt(gi.count,yt.matrix),gi.setColorAt(gi.count++,wS.setHex(r)))}const no=new Si(new Gi,new Rn({color:5982517}),96);no.frustumCulled=!1;Kt.add(no);const TS=[0,1].map(()=>{const t=new an(new hs(Cn-.17,Cn,48),new Rn({color:16734262,transparent:!0,depthTest:!1,depthWrite:!1}));return t.rotation.x=-Math.PI/2,t.renderOrder=8,Kt.add(t),t}),yt=new Zt;function Th(t,e,n,i,r){SS(t,i,r,e),no.count=0,gi.count=0;const o=Math.max(0,t.length-32);let s=0;for(let c=o;c<t.length;c++){const h=t[c].kind;(h==="impact"||h==="bounce")&&s++}const{clouds:a,fragments:l}=_S(s);ff=100-s*a,RS(i,r),TS.forEach((c,h)=>{const f=n.find(d=>d.team===h&&d.kind==="barrage");c.visible=!!f,f&&(c.material.opacity=.6+.3*Math.sin(r*8),c.position.set(f.from.x,Ie(f.from.x,f.from.z)+.1,f.from.z))});for(const c of n){if(c.kind==="barrage"){const p=c.duration-c.age;p<.55&&Oo(c.to.x,Ie(c.to.x,c.to.z)+p*30,c.to.z,.24,16766618);continue}const h=c.age/c.duration,f=c.from.x+(c.to.x-c.from.x)*h,d=c.from.z+(c.to.z-c.from.z)*h;Oo(f,Ie(f,d)+2-h+(c.kind==="mortar"?9:.7)*Math.sin(Math.PI*h),d,.165,16768132)}for(const c of i)if(c.vehicle&&c.men[0].hp<60){const h=c.men[0];for(let f=0;f<9;f++){const d=(r*.45+f/9)%1;Oo(h.x+1.6*d,Ie(h.x,h.z)+1.6+d*4,h.z+.28*Math.sin(f),.25+d*.55,h.hp<=0&&d<.18?16748327:3552305)}}_r.count=0;for(let c=o;c<t.length;c++){const h=t[c];let f=h.from,d=h.to;if(h.kind==="impact"||h.kind==="bounce"){ff+=a;const x=h.age;for(let v=0;v<l;v++){const u=Math.floor(v*9/l),m=.18+(2+u*.47)*x-6*x*x;m<=0||(yt.position.set(f.x+Math.cos(u*2.4)*x*3,Ie(f.x,f.z)+m,f.z+Math.sin(u*2.4)*x*3),yt.rotation.set(u+x*8,u-x*4,x*9),yt.scale.set(.12,.1,.27),yt.updateMatrix(),no.count<96&&no.setMatrixAt(no.count++,yt.matrix))}for(let v=0;v<a;v++){const u=a===10?v:v*2*Math.PI/a;Oo(f.x+Math.cos(u)*Math.min(.25,x)*7+x,Ie(f.x,f.z)+.3+x*(u+2)*.28,f.z+Math.sin(u)*Math.min(.25,x)*7,(.55+Math.sqrt(x)*1.7)*(1-x/1.2),h.age<.1?16758849:8680284)}continue}if(h.kind==="cannon"){const x=4/Math.max(1,Math.hypot(f.x-d.x,f.z-d.z));Oo(f.x+(d.x-f.x)*x,Ie(f.x,f.z)+2,f.z+(d.z-f.z)*x,.6-h.age*2,16760649);continue}let p=new G(f.x,Ie(f.x,f.z)+(h.muzzle??1.4),f.z),g=new G(d.x,Ie(d.x,d.z)+(h.chest??1),d.z);yt.position.copy(p).lerp(g,.17+h.age*4),yt.lookAt(g),yt.scale.set(.042,.042,p.distanceTo(g)*.23),yt.updateMatrix(),_r.setMatrixAt(_r.count++,yt.matrix),yt.position.copy(p).lerp(g,Math.min(1,1.3/Math.max(.01,p.distanceTo(g)))),yt.scale.setScalar(.17),yt.updateMatrix(),_r.setMatrixAt(_r.count++,yt.matrix)}no.instanceMatrix.needsUpdate=!0,gi.instanceMatrix.needsUpdate=!0,gi.instanceColor&&(gi.instanceColor.needsUpdate=!0),_r.instanceMatrix.needsUpdate=!0}const io=new Si(new ii(2.9,2.9),new Rn({map:wh,color:1904904,transparent:!0,opacity:.72,depthWrite:!1}),96);io.frustumCulled=!1;Kt.add(io);let Mp;function AS(t){if(!(io.count===t.length&&Mp===t.at(-1))){Mp=t.at(-1),io.count=0;for(const{x:e,z:n}of t)yt.rotation.set(-Math.PI/2+Math.atan((Ie(e,n-1)-Ie(e,n+1))*.5),Math.atan((Ie(e-1,n)-Ie(e+1,n))*.5),0),yt.position.set(e,Ie(e,n)+.055,n),yt.scale.set(1.15,.92,1),yt.updateMatrix(),io.setMatrixAt(io.count++,yt.matrix);io.instanceMatrix.needsUpdate=!0}}const ro=new Si(new ii(1,1),new Rn({map:wh,transparent:!0,color:1511689,opacity:.66,depthWrite:!1}),160);function N0(t,e){const n=document.createElement("canvas");n.width=64,n.height=48;const i=n.getContext("2d"),r=(l,c,h,f,d)=>{i.fillStyle="rgba(255,255,255,"+d+")",i.fillRect(l,c,h,f)},o=i.createLinearGradient(0,0,64,0);for(const[l,c]of[[0,0],[.15,.42],[.85,.42],[1,0]])o.addColorStop(l,"rgba(255,255,255,"+c+")");if(i.fillStyle=o,i.fillRect(0,0,64,48),t){for(const l of[7,21,35,49])r(l,0,7,48,.58);for(let l=0;l<4;l++)r(4,12*l,56,4,.45)}else for(const l of[2,24]){r(5,l,54,14,.62),r(12,l+4,40,5,.88);for(const c of[0,56])r(c,l+5,8,13,.68)}const s=new Si(new ii(1,.34),new Rn({map:new Hl(n),color:3548953,transparent:!0,opacity:.48,depthWrite:!1}),e);s.count=0,s.name=t?"tire-marks":"tread-marks",s.frustumCulled=!1,s.renderOrder=-12,Kt.add(s);let a=0;return{clear(){a=s.count=0},stamp(l){s.setMatrixAt(a,G0(l.x,l.z,l.angle,l.width,1)),a=(a+1)%e,s.count=Math.min(s.count+1,e),s.instanceMatrix.needsUpdate=!0}}}const F0=N0(!1,640),O0=N0(!0,240),B0=xS();ro.frustumCulled=!1;Kt.add(ro);let il=-1;function CS(t,e){return Math.abs(t)<3.5&&Math.abs(e)<3.54?.17:Ie(t,e)+.055}function G0(t,e,n,i,r){const o=Math.atan((Ie(t,e-1)-Ie(t,e+1))*.5),s=Math.atan((Ie(t+1,e)-Ie(t-1,e))*.5);return yt.position.set(t,CS(t,e),e),yt.rotation.set(o,0,s),yt.rotateY(n),yt.rotateX(-Math.PI/2),yt.scale.set(i,r,1),yt.updateMatrix(),yt.matrix}function hf(){B0.reset(),F0.clear(),O0.clear(),il=-1}function RS(t,e){(e<il||il<0)&&hf(),il=e,B0.update(t,e,n=>(n.tire?O0:F0).stamp(n)),ro.count=0;for(const n of t)for(const i of n.men)if(!(i.hp<=0)){if(!n.vehicle){ro.count<160&&ro.setMatrixAt(ro.count++,G0(i.x+.2,i.z+.11,i.angle,1.08,1.35));continue}if(!(i.walk<.08))for(let r=0;r<3;r++){const o=(e*1.4+r/3)%1,s=i.x-1.9*Math.sin(i.angle)*Math.sign(n.vehicle.speed)+.35*r,a=i.z-1.9*Math.cos(i.angle)*Math.sign(n.vehicle.speed);z0(s,a)&&Oo(s,Ie(s,a)+o*.8,a,.16*i.walk*(1-o),11639672)}}ro.instanceMatrix.needsUpdate=!0}const Et=t=>document.getElementById(t);function Ah(){return U0(Qi?.armies[Qi.player]??0)}const df=["infantry","mg","mortar","atGun","engineer","scout","light","carrier","armor","heavy","destroyer","barrage","replace","repair","drill","rally"];function H0(t){const e=xn[t];return'<b class="orderName">'+Ah()[t]+'</b><span class="orderPrice">'+[e.men?e.men+" рез.":"",e.ammo?e.ammo+" боеп.":"",e.fuel?e.fuel+" топл.":"",e.time?e.time+" с":""].filter(Boolean).join(" · ")+'</span><small class="orderReason" hidden></small>'}const yp=[7983871,16482405,16241034,10066312],Yr=Array.from({length:11},(t,e)=>{const i=new hs(4.25,4.4,64);i.rotateX(-Math.PI/2);const r=new an(i,new Rn({transparent:!0,opacity:.9,depthWrite:!1}));return r.visible=!1,Kt.add(r),r});let Qi,rl=[],$c;function PS(t,e){const n=t.supply,i=n.nodes[e];return i.contested||i.owner===-1?2:i.owner===t.player?kt(n,t.player,e)?0:3:1}function IS(t){Tt.set(t.x,0,t.z),gn(),Et("hq").hidden=!0}function LS(t,e=()=>{}){Et("hud").insertAdjacentHTML("beforeend",`
<button id="openHQ"></button>
<div id="sites"></div>
<section hidden id="hq">
<div class="head"><strong>Штаб</strong><b id="limit"></b><button id="closeHQ">Закрыть</button></div>
<p id="hqLesson" hidden></p>
<div id="holdings"></div><div id="income"></div><div id="queue"></div>
<section id="basePanel" hidden><nav id="factoryTabs"></nav><p id="factoryDescription"></p><div id="factoryActions"></div></section>
<div id="orders"></div>
<p id="why">Удерживайте склад и переправы. Серый сектор отрезан.</p>
<nav id="jumps" aria-label="Переход к секторам"></nav>
</section>`),Vb(()=>Qi,()=>rl,e),Et("openHQ").onclick=()=>{Et("hq").hidden=!Et("hq").hidden},Et("closeHQ").onclick=()=>Et("hq").hidden=!0;for(const n of df){const i=document.createElement("button"),r=xn[n];i.id="buy-"+n,Dn(i,H0(n)),i.onclick=()=>{const o=rl.length===1?Qi.squads[rl[0]]:void 0;if(n==="barrage"){const a=Jl(Qi,Qi.player,n);if(a){Et("why").textContent=a;return}Et("hq").hidden=!0,t();return}const s=rn(Qi,Qi.player,n,o);Et("why").textContent=s||(n==="engineer"?"Заказ принят. «Мешки» — укрепление за 20 резервов. «Ремонт техники» — к своей машине; только инженеры восстанавливают прочность. «Работы» — мины, укрепления, разминирование и оборудование.":n==="atGun"?`Заказ принят. «Сектор» задаёт направление огня. Два бойца, установка ${wt.setup} с; выстрел — ${wt.ammo} боеп. Перекатка медленная, посадка в БТР недоступна.`:n==="mortar"?`Заказ принят. Три бойца, установка ${Bt.setup} с. «Навесной огонь» — по видимой области, ${Bt.ammo} боеп. за мину.`:n==="mg"?"Заказ принят. Остановите двух или трёх бойцов на 1,6 с для огня очередями.":Ah()[n]+(r.time?" — заказ принят":" — выполнено"))},Et("orders").append(i)}}function DS(t,e,n,i){Qi=t,rl=e;const r=t.supply;if(rc.visible=!r&&!t.annihilation,Et("hud").classList.toggle("supply",!!r),Et("openHQ").hidden=Et("sites").hidden=!r,(i||!r||$c!==t)&&(Et("hq").hidden=!0),$c!==t){$c=t,Et("buy-heavy").hidden=!Ja(t.armies[t.player],"heavy"),Et("buy-destroyer").hidden=!Ja(t.armies[t.player],"destroyer");for(const f of df)Dn(Et("buy-"+f),H0(f));if(Et("why").textContent="Удерживайте склад и переправы. Серый сектор отрезан.",Et("jumps").replaceChildren(),r)for(const f of[r.nodes.length,...r.nodes.keys()]){const d=document.createElement("button");d.id="go-"+f,d.textContent=f===r.nodes.length?"База":r.nodes.length===5?["Юг","Сев.","З","Мост","В"][f]:Jd(r)[f],d.onclick=()=>IS(f===r.nodes.length?zn(r)[t.player]:r.nodes[f]),Et("jumps").append(d)}for(;r&&Yr.length<r.nodes.length+2;){const f=Yr[0].clone();f.geometry=Yr[0].geometry.clone(),f.material=Yr[0].material.clone(),f.visible=!1,Kt.add(f),Yr.push(f)}Yr.forEach((f,d)=>{if(f.visible=!!r&&d<r.nodes.length+2,!r||!f.visible)return;f.geometry.dispose();const p=d>=r.nodes.length?5.95:4.4;f.geometry=new hs(p-.15,p,64),f.geometry.rotateX(-Math.PI/2);const g=d>=r.nodes.length?zn(r)[d-r.nodes.length]:r.nodes[d];f.position.set(g.x,0,g.z);const x=f.geometry.attributes.position;for(let v=0;v<x.count;v++)x.setY(v,Ie(g.x+x.getX(v),g.z+x.getZ(v))+(d===3?.21:.12));x.needsUpdate=!0})}if(!r)return;const o=t.player,s=r.teams[o],a=Ml(r,o),l=Ml(r,1-o),c=s.queue;Dn(Et("openHQ"),"<b>ШТАБ"+(c?" · "+Math.max(0,Math.ceil(c.due-t.time))+" с":"")+"</b><span>"+Math.floor(s.men)+" Р　"+Math.floor(s.ammo)+" Б　"+Math.floor(s.fuel)+" Т</span>"),Dn(Et("score"),"<span>"+Math.ceil(t.score[o])+"</span><small>ФЛАГИ　"+a.flags+" / "+l.flags+"</small><span>"+Math.ceil(t.score[1-o])+"</span>");let h="";for(const f of[0,1]){const d=t.shells.find(g=>g.kind==="barrage"&&g.team===f);if(!d)continue;const p=pa.get(f);p&&(h+='<b class="incoming" style="left:'+p.x+"px;top:"+p.z+'px">'+(f===o?"Залп":"Обстрел")+" · "+Math.ceil(d.duration-d.age)+" с</b>")}if(Yr.forEach((f,d)=>{if(!f.visible)return;const p=d>=r.nodes.length?zn(r)[d-r.nodes.length]:r.nodes[d],g=d>=r.nodes.length?d-r.nodes.length===o?0:1:PS(t,d);f.material.color.setHex(yp[g]);const x=n({x:p.x,z:p.z+(t.player?3.1:-3.1)},.3),v=r.nodes[d],u=v?Math.floor(Math.abs(v.progress)*100):0;let m=d>=r.nodes.length?"База":Jd(r)[d];v?.contested?m+=" · бой":u>0&&u<100?m+=" "+u+"%":g===3&&(m+=" ×");const _=pS(x,m);_&&(h+='<span style="left:'+_.x+"px;top:"+_.z+"px;color:#"+yp[g].toString(16)+'">'+m+"</span>")}),Dn(Et("sites"),h),!Et("hq").hidden){Wb(t),Et("limit").textContent="Армия "+th(t,o)+" / "+eh,Et("holdings").textContent="Резервы "+Math.floor(s.men)+"　 Боеприпасы "+Math.floor(s.ammo)+"　 Топливо "+Math.floor(s.fuel),Et("income").textContent="В минуту　+"+Math.round(a.men*60)+" резервов　+"+Math.round(a.ammo*60)+" боепр.　+"+Math.round(a.fuel*60)+" топлива",vS(t);for(const f of df){const d=Jl(t,o,f,e.length===1?t.squads[e[0]]:void 0),p=Et("buy-"+f);p.hidden=(f==="heavy"||f==="destroyer")&&!Ja(t.armies[t.player],f)||!!t.base&&!!js(f)&&js(f)!==af(),p.classList.toggle("unavailable",!!d),p.dataset.unavailable=String(!!d);const g=p.querySelector(".orderReason");g.hidden=!d,g.textContent=d,p.title=d||Ah()[f]}}}const Ar=document.createElement("canvas");Ar.width=Ar.height=216;Ar.id="mini";const be=Ar.getContext("2d");function US(){document.getElementById("hud").append(Ar),Ar.onpointerdown=t=>{let e=Ar.getBoundingClientRect();Tt.set(((t.clientX-e.left)/e.width-.5)*Ni.extent*2,0,((t.clientY-e.top)/e.height-.5)*Ni.extent*2),gn()}}const Pl=document.createElement("canvas");Pl.width=Pl.height=Ar.width;const vn=Pl.getContext("2d",{alpha:!1});let bp,Sp=-1,Ep=-1;function zS(t,e,n){if(t===bp&&e===Sp&&n===Ep)return;const i=Xe(t),r=i.extent,o=108/r;if(vn.setTransform(o,0,0,o,108,108),vn.fillStyle="#4b503e",vn.fillRect(-r,-r,r*2,r*2),i.id!=="crossing"){vn.strokeStyle="#938468",vn.lineWidth=4;for(const[a,l,c,h]of i.roads)vn.beginPath(),vn.moveTo(a,l),vn.lineTo(c,h),vn.stroke()}vn.fillStyle="#365761",i.river&&vn.fillRect(-r,-3,r*2,6),vn.fillStyle="#938468";for(let a of i.crossings)vn.fillRect(a-3,-3,6,6);for(let a of t)vn.fillStyle=a.hp<=0?"#514336":a.kind==="tree"?"#252d1c":"#a49479",vn.fillRect(a.x-a.w/2,a.z-a.d/2,a.w,a.d);const s=r/18;for(let a=0;a<36;a++)for(let l=0;l<36;l++){const c=-r+a*s,h=-r+l*s;let f=ei[Math.floor(c+rt/2)+Math.floor(h+rt/2)*rt];f!=255&&(vn.fillStyle=f<60?"#111821bb":"#11182170",vn.fillRect(c,h,s,s))}bp=t,Sp=e,Ep=n}function kS(t,e,n,i,r,o,s,a,l,c){const h=Xe(t),f=h.extent,d=108/f,p=f/36;if(zS(t,l,c),be.setTransform(1,0,0,1,0,0),be.drawImage(Pl,0,0),be.setTransform(d,0,0,d,108,108),be.lineWidth=.64*p,i){for(let g of[0,1]){const x=i.nodes[g];be.strokeStyle=g===n?"#8dbddb98":"#e0937998",be.beginPath(),be.moveTo(zn(i)[g].x,zn(i)[g].z),be.lineTo(x.x,x.z);for(const v of ss(i)?[]:i.nodes.slice(2))be.moveTo(x.x,x.z),be.lineTo(v.x,v.z);be.stroke()}for(const[g,x]of ss(i)??[]){const v=i.nodes[g],u=i.nodes[x];be.strokeStyle=kt(i,n,g)&&kt(i,n,x)?"#77dcff":"#a79c7877",be.beginPath(),be.moveTo(v.x,v.z),be.lineTo(u.x,u.z),be.stroke()}i.nodes.forEach((g,x)=>{be.strokeStyle=g.owner===-1||g.contested?"#ffdf93":g.owner===n?kt(i,n,x)?"#77dcff":"#888":"#ff7055",be.beginPath(),be.arc(g.x,g.z,4*p,0,7),be.stroke()})}else r||(be.strokeStyle="#ffdf93",be.beginPath(),be.arc(0,0,4*p,0,7),be.stroke());for(const g of s)be.strokeStyle="#ffd3a4",be.lineWidth=.85*p,be.beginPath(),g.vehicle?be.rect(g.x-2.4*p,g.z-2.4*p,4.8*p,4.8*p):be.arc(g.x,g.z,2.5*p,0,Math.PI*2),be.stroke();for(const g of e){if(g.team!==n||!a.includes(g.id))continue;const x=P0(g);if(!x)continue;if(x.mover){be.beginPath(),be.moveTo(x.mover.x,x.mover.z);for(const _ of x.path)be.lineTo(_.x,_.z);be.lineWidth=p,be.strokeStyle="#b7ebff",be.stroke()}const{x:v,z:u}=x.goal,m=2.8*p;be.beginPath(),be.moveTo(v,u-m),be.lineTo(v+m,u),be.lineTo(v,u+m),be.lineTo(v-m,u),be.closePath(),be.fillStyle=x.pending?"#ffd68a":"#b7ebff",be.fill(),be.lineWidth=.6*p,be.strokeStyle="#142326",be.stroke()}for(let g of e){const x=Y(g);be.fillStyle=g.team==n?"#77dcff":"#ff7055",be.beginPath(),be.arc(x.x,x.z,2*p,0,7),be.fill()}for(const g of[0,1]){const x=o.find(v=>v.kind==="barrage"&&v.team===g);x&&(be.beginPath(),be.arc(x.from.x,x.from.z,Cn,0,Math.PI*2),be.fillStyle=g===n?"#ffbb473f":"#ff462050",be.strokeStyle=g===n?"#ffda82":"#ff5636",be.lineWidth=1.1*p,be.fill(),be.stroke())}be.lineWidth=.64*p,be.strokeStyle="#ffffffa6",be.beginPath();for(let[g,x]of[[0,0],[innerWidth,0],[innerWidth,innerHeight],[0,innerHeight]]){let v=qt(g,x);be.lineTo(v.x,v.z)}be.closePath(),be.stroke()}function NS(t,e,n,i=16){const r=t.index,o=t.getAttribute("position");if(![e,n,i].every(l=>Number.isInteger(l)&&l>0)||!r||r.count!==e*n*6||o.count!==(e+1)*(n+1))throw new Error("Некорректная сетка земли");const s=[],a=new G;for(let l=0;l<n;l+=i)for(let c=0;c<e;c+=i){const h=new En,f=[],d=new _n;for(const[p,g]of Object.entries(t.attributes))h.setAttribute(p,g);for(let p=l;p<Math.min(n,l+i);p++)for(let g=c;g<Math.min(e,c+i);g++)for(let x=0;x<6;x++){const v=r.getX((p*e+g)*6+x);f.push(v),d.expandByPoint(a.fromBufferAttribute(o,v))}h.setIndex(f),h.boundingBox=d,h.boundingSphere=d.getBoundingSphere(new sr),s.push(h)}return s}function FS(t){const e=new Map,n=new _n;for(const[i,r]of t){if(!r.length)continue;i.boundingBox||i.computeBoundingBox();const o=new _n;for(const s of r)o.union(n.copy(i.boundingBox).applyMatrix4(s.matrix));e.set(i,o)}return e}function OS(t,e,n=new sr){return n.center.copy(e),n.radius=Math.hypot(Math.max(Math.abs(t.min.x-e.x),Math.abs(t.max.x-e.x)),Math.max(Math.abs(t.min.y-e.y),Math.abs(t.max.y-e.y)),Math.max(Math.abs(t.min.z-e.z),Math.abs(t.max.z-e.z)))+1e-4,n}function BS(t,e=0){const n=new WeakMap,i=new Map;return r=>{const o=$s(r);let s=n.get(r);if(!s||s.level!==o||s.upgrade!==r.upgrade){if(e>0){const a=JSON.stringify([r.kind,r.x,r.z,r.w,r.d,o,r.fieldwork,r.fieldType,r.upgrade,r.facility,r.owner,r.unfinished]);s=i.get(a),s?i.delete(a):s={level:o,data:t(r),upgrade:r.upgrade},i.set(a,s),i.size>e&&i.delete(i.keys().next().value)}else s={level:o,data:t(r),upgrade:r.upgrade};n.set(r,s)}return s.data}}const GS=new Gi,HS=new Vl(.55),VS=new G(-32,47,-18).normalize(),WS=new Rn({vertexColors:!0}),pf=new an(new En,WS);function qS(t){const e=[],n=[],i=[],r=new G,o=new G,s=new it,a=new At,l=new ni;function c(f,d,p,g,x,v,u,m=0,_=GS){const y=e.length/3;a.makeRotationFromEuler(l.set(m,0,0)),s.setHex(u);const{position:M,normal:b}=_.attributes;for(let w=0;w<M.count;w++){r.fromBufferAttribute(M,w),r.set(r.x*g,r.y*x,r.z*v).applyMatrix4(a),e.push(r.x+f,r.y+d,r.z+p),o.fromBufferAttribute(b,w).applyMatrix4(a);const R=.64+.65*Math.max(0,o.dot(VS));n.push(s.r*R,s.g*R,s.b*R)}for(let w=0;w<(_.index?.count??M.count);w++)i.push(y+(_.index?.getX(w)??w))}for(const{x:f,z:d,w:p,d:g,kind:x,hp:v}of t){const u=Ie(f,d);if(v<=0){x!=="tree"&&c(f,u+.12,d,p,.36,g,7365201);continue}if(x==="house"){c(f,u+1.74,d,p,4.6,g,12298634);const m=(17123+(f+60)*541+(d+60)*173)*16807%2147483647/2147483647>.45?8669491:5001296;for(const _ of[-1,1]){v>130&&c(f,u+4.96,d+_*1.57,p+.65,.22,4.05,m,_*.53);for(let y=-1;y<=1;y++)c(f+y*p*.32,u+2,d+_*g/2,1,2.7,.13,4801593)}}else if(x==="tree")c(f,u+2.6,d,.45,5.4,.45,5718832),c(f,u+6,d,5,7,5,5660724,0,HS);else if(x==="wall"){const m=v>60?.94:.4;c(f,u+m/2-.12,d,p,m,g,9865843)}else c(f,u+.62,d,g>p?.14:p,.64,g>p?g:.14,8941132)}for(const f of Xe(t).bridges){c(f,.035,0,6.9,.13,7,7953732);for(const d of[-1,1])c(f+d*3.46,.78,0,.14,.16,7,5326136)}const h=new En;h.setAttribute("position",new Ft(e,3)),h.setAttribute("color",new Ft(n,3)),h.setIndex(i),pf.geometry.dispose(),pf.geometry=h}function XS(){let t=document.createElement("canvas");t.width=t.height=256;let e=t.getContext("2d"),n=431;const i=()=>(n=n*16807%2147483647)/2147483647;for(let o=0;o<100;o++){let s=i()*6.28,a=Math.sqrt(i())*102,l=128+a*Math.sin(s),c=128+a*Math.cos(s),h=110+85*i()+.38*(128-c);for(let f=0;f<65;f++){let d=i()*6.28,p=i()*23,g=Math.floor(h+i()*64-32);e.fillStyle="rgb("+g+","+g+","+g+")",e.beginPath(),e.ellipse(l+Math.cos(d)*p,c+Math.sin(d)*p,2+i()*4,1+i()*2,d,0,7),e.fill()}}const r=new Hl(t);return r.colorSpace=Nn,new Gf({map:r,alphaTest:.43,side:Ii})}const Ch=6.9,V0=.13,W0=.465,Il=.48,mf=7,q0=.035,X0=q0+V0/2,Y0=mf*Il+W0/2;function YS(t,e,n,i){return Math.abs(e)<=Y0&&n.bridges.some(r=>Math.abs(t-r)<=Ch/2)?Math.max(i,X0):i}let ta=23;const mt=()=>(ta=ta*16807%2147483647)/2147483647,Ll=new ii,$S=XS(),oo=new Gi,ol=new Of(.55),Zr=new aa(.38,.55,1,7),$0=new tm({roughness:.94,flatShading:!0});function oc(){return{parts:new Map,groups:new Map([oo,Zr,Ll,ol].map(t=>[t,[]]))}}let Fi=oc();const Cs=new Zt,jS=BS(t=>{Fi=oc(),ZS(t);const e=FS(Fi.parts),n=new _n;for(const i of e.values())n.union(i);return{...Fi,bounds:n,byGeometry:e}},1024),jc=new Map,gf=new Bf(.55);function Ai(t,e,n,i,r,o,s,a,l=0,c=0,h=0){Cs.position.set(n,i,r),Cs.rotation.set(l,c,h),Cs.scale.set(o,s,a),Cs.updateMatrix(),Fi.parts.has(t)||Fi.parts.set(t,[]),Fi.parts.get(t).push({matrix:Cs.matrix.clone(),color:new it(e)})}const we=Ai.bind(null,oo),na=new Bo;bi.add(na);function ZS({x:t,z:e,w:n,d:i,kind:r,hp:o,fieldwork:s,facility:a,owner:l,unfinished:c,fieldType:h,upgrade:f}){const d=Fi.parts,p=Fi.groups,g=p.get(oo);ta=Math.abs(17123+(t+60)*541+(e+60)*173)||1;let x=Ie(t,e);if(o<=0){if(r==="tree"&&Ai(Zr,4863266,t,x+.27,e,.55,.85,.54),r==="house")for(let u=0;u<16;u++)we(7759443,t+(mt()-.5)*n,x+.15,e+(mt()-.5)*i,1.4,.58,.42,mt(),mt()*3);const v=r==="tree"||r==="fence";for(let u=0;u<(r==="house"?85:16);u++)Ai(v?oo:ol,v?7888963:7497814,t+(mt()-.5)*n,x+.15,e+(mt()-.5)*i,v?.3+mt()*1.1:.7,v?.1:.65*mt(),v?.14:.65,mt(),mt());return}if(h){if(o<=0){we(6643536,t,x+.15,e,n,.3,i);return}if(h==="wire"){for(let v=0;v<4;v++)we(7694675,t-n/2+v*n/3,x+.55,e,.12,1.1,.12);for(const v of[.3,.65,.95])we(8882039,t,x+v,e,n,.045,.045)}else if(h==="tankTrap")for(const v of[-.8,.8])we(5593426,t+v,x+.65,e,.14,1.8,.14,0,0,.8),we(5593426,t+v,x+.65,e,.14,1.8,.14,0,0,-.8);else if(h.startsWith("cache"))for(let v=0;v<4;v++)we(h==="cacheFuel"?6055249:9862224,t+(v%2-.5)*.8,x+.45,e+(Math.floor(v/2)-.5)*.8,.7,.9,.7);else we(7827546,t,x+.9,e,n,1.8,i),we(6120277,t,x+1.9,e,n+.2,.35,i+.2),we(2304807,t,x+1.05,e-i/2-.05,n*.6,.5,.1),f==="mg"&&we(3357234,t,x+1.05,e-i/2-.6,.15,.15,1.2),f==="medical"&&(we(13945778,t,x+2.2,e,1.1,.1,1.1),we(12215124,t,x+2.26,e,.7,.1,.2),we(12215124,t,x+2.27,e,.2,.1,.7));return}if(r==="factory"){const v=l===0?8109008:12350047;if(x=Yu({x:t,z:e,w:n,d:i})-.1,we(7564376,t,x-.25,e,n,.7,i),c){for(const m of[-1,1])for(const _ of[-1,1])we(10190933,t+m*(n/2-.2),x+1.25,e+_*(i/2-.2),.2,2.5,.2);for(const m of[-1,1])we(11705196,t,x+2.35,e+m*(i/2-.2),n,.16,.18);we(v,t,x+.5,e,n*.65,.16,.9);for(let m=0;m<4;m++)we(10259305,t-n/2+.5+m*.7,x+.25,e,.55,.5,1.2);return}const u=a==="motor"?3.3:a==="hq"?3:2.4;we(a==="support"?6647899:11576203,t,x+u/2,e,n,u,i),we(4543560,t,x+u+.13,e,n+.3,.3,i+.3),we(v,t,x+u*.65,e-i/2-.05,n*.7,.25,.12),we(2567467,t,x+1,e-i/2-.08,a==="motor"?n*.65:1.15,2,.15);for(const m of[-1,1])we(4546146,t+m*n*.32,x+1.55,e+i/2+.04,.95,.8,.12);if(a==="hq")we(5591622,t+n*.35,x+u+1.9,e,.1,3.8,.1),we(v,t+n*.35+.6,x+u+2.9,e,1.2,.7,.08);else if(a==="motor"){we(6971989,t-n*.35,x+u+1,e,.7,2,.7);for(const m of[-1,1])Ai(Zr,3685432,t+m*n*.3,x+.45,e+i/2+1,.75,.9,.75)}else if(a==="support")for(let m=0;m<3;m++)we(7955266,t-n*.3+m*1.1,x+.35,e-i/2-1,.8,.7,.7);return}if(r==="fence"){const v=i>n,u=Math.max(n,i);for(let m=0;m<=u;m+=1.5){const _=v?t:t-n/2+m,y=v?e-i/2+m:e;we(6377532,_,Ie(_,y)+.58,y,.13,1.25,.14)}for(let m of[.36,.91])we(8941132,t,x+m,e,v?.08:n,.15,v?i:.08)}else if(r=="house"){x=Yu({x:t,z:e,w:n,d:i})-.115,we(6116679,t,x-.49,e,n,1.17,i);for(let m=0;m<12;m++)we(m%3===0?8678736:9533785,t,x+.108,e-i/2+(m+.5)*i/12,n,.014,i/12-.025);for(const m of[-1,1]){for(const _ of[-.32,0,.32])we(12101513,t+_*n,x+.4,e+m*i/2,1.08,.13,.33);we(5588021,t+m*(n/2-.2),x+.135,e,.47,.04,1.18)}for(const m of[-1,1])we(9733224,t+m*n/2,x+.17,e,.18,.38,i),we(9733224,t,x+.17,e+m*i/2,n,.38,.18);const v={start:d.get(oo).length,end:0,cut:!1,bounds:new _n(new G(t-n/2-1.6,x-.5,e-i/2-1.6),new G(t+n/2+1.6,x+(o<=130?4.1:6),e+i/2+1.6))};g.push(v);const u=mt()>.45?8669491:5001296;we(mt()>.4?12891285:10061938,t,x+1.74,e,n,4.6,i);for(let m of[-1,1]){if(o>130){we(u,t,x+4.96,e+m*1.57,n+.65,.22,4.05,m*.53);for(let y=0;y<10;y++)we(3747113,t,x+5.99-y*.203,e+m*(.07+y*.345),n+.72,.042,.065)}for(let y=-1;y<=1;y++)for(let M=0;M<2;M++){const b=t+y*n*.32,w=x+1.03+1.93*M,R=e+m*(i/2+.05);we(2631977,b,w,R,.88,1.28,.12),we(11708043,b,w-.67,R,1.19,.11,.36),we(8550241,b,w,R,.07,1.32,.17);for(let S of[-1,1])we(4543046,b+S*.68,w,R,.35,1.31,.1)}let _=t+m*(n/2+.035);we(5060652,_,x+1.01,e,.12,2.19,1.22),we(7561806,_+m*.23,x+.04,e,.64,.3,1.69),we(6178102,_+m*.16,x+2.22,e,.49,.14,1.65);for(let y of[-1,1])we(3223335,_,x+2.98,e+y*1.5,.11,1.15,.87),we(12297866,_+m*.04,x+2.98,e+y*1.5,.13,1.15,.07),we(12297866,_+m*.04,x+2.98,e+y*1.5,.13,.07,.87),we(9668471,_+m*.04,x+2.37,e+y*1.5,.27,.1,1.1);if(o>130)for(let y=0;y<7;y++)we(11903876,t+m*(n/2-.1),x+4+y*.29,e,.2,.32,6-y*.86)}if(o<=130){we(4142123,t,x+4.06,e,n,.1,i),v.end=d.get(oo).length;return}we(8611410,t+1.9,x+5.8,e-.55,.74,2,.78),we(4799281,t+1.9,x+6.82,e-.55,.88,.21,.88),v.end=d.get(oo).length}else if(r=="wall"){if(s!=null){const u=Math.ceil(Math.max(n,i)/.67);for(let m=0;m<(o<=60?1:3);m++)for(let _=0;_<u;_++){const y=(_+.5-u/2)*.66+(m%2?.12:0),M=t+(n>i?y:0),b=e+(i>n?y:0);we([10128225,9010516,10523246][(_+m)%3],M,Ie(M,b)+.12+m*.23,b,n>i?.64:.54,.24,i>n?.64:.54,0,(mt()-.5)*.08)}return}let v=Math.ceil(Math.max(n,i));for(let u=0;u<v;u++)for(let m=0;m<(o<=60?2:4);m++){let _=u+.5-v/2+m%2*.18,y=t+(n>i?_:0),M=e+(i>n?_:0);we([9865843,7958369,10853255][Math.floor(mt()*3)],y,Ie(y,M)+m*.28-.025,M,n>i?.99:.64,.29,i>n?.99:.64,0,mt()*.08)}}else{let v=5+mt()*3;const u=[Ll,ol,Zr].map(m=>{const _={start:d.get(m)?.length??0,end:0,cut:!1,bounds:new _n(new G(t-4.1,x+.4,e-4.1),new G(t+4.1,x+v+3.5,e+4.1))};return p.get(m).push(_),()=>{_.end=d.get(m).length}});Ai(Zr,5718832,t,x+v*.4,e,.56,v*.95,.56,.08);for(let m=0;m<42;m++){let _=m*2.4,y=Math.sqrt(mt())*2.35,M=mt()*2.6-y*.76,b=t+y*Math.sin(_),w=e+y*Math.cos(_);m<12&&Ai(ol,3620900,b,x+v+M,w,1.8,1.7,1.8,_,M),m<8&&Ai(Zr,5522482,t+y*.4*Math.sin(_),x+v-1.9,e+y*.4*Math.cos(_),.18,2.7,.18,.65,_),Ai(Ll,[8622913,7701564,9738322,7702321,8753475][m%5],b,x+v+M,w,3.2+mt(),3.7+mt(),1,-.6+mt()*.9,_)}for(const m of u)m();Ai(Zr,5718832,t,x+.2,e,.55,.6,.55)}}function KS(t){if(t.id==="railway")for(const e of[-16,-8,8,16]){for(let n=-88;n<=88;n+=1.6)we(5325619,e,Ie(e,n)+.04,n,3.2,.09,.3);for(const n of[-.9,.9])for(let i=-88;i<88;i+=4)we(9800053,e+n,Ie(e+n,i)+.12,i+2,.12,.12,4)}for(const e of t.bridges){for(let n=-mf;n<=mf;n++)we(7953732,e,q0,n*Il,Ch,V0,W0);for(let n of[-1,1]){we(5326136,e+3.46*n,.78,0,.14,.16,7);for(let i=-3;i<=3;i+=2)we(6639932,e+n*3.46,.1,i,.24,1.85,.24)}}ta=714;for(let e=0;e<(t.id==="crossing"?2400:4500);e++){let n=t.id==="crossing"?mt()*86-43:(mt()*2-1)*(t.extent+4),i=t.id==="crossing"?mt()*80-40:(mt()*2-1)*(t.extent+4);if(t.id==="crossing"?Math.abs(n)<3||Math.abs(i)<3:t.roads.some(o=>S0(n,i,o)<3)||t.river&&Math.abs(i)<3)continue;let r=mt()*.32;Ai(gf,e%2?8551485:6645550,n,Ie(n,i),i,.12+mt()*.33,r,.24)}}let gr=[],vf=0;function xf(t){const e=t.map(jS);if(e.length===gr.length&&e.every((f,d)=>f===gr[d]))return;const n=new _n;for(let f=0;f<Math.max(e.length,gr.length);f++)e[f]!==gr[f]&&(gr[f]&&n.union(gr[f].bounds),e[f]&&n.union(e[f].bounds));gr=e,qS(t);const i=new Map,r=new Map,o=new Map;for(let f=0;f<e.length;f++){const d=t[f],p=`${Math.floor(d.x/32)}/${Math.floor(d.z/32)}`;let g=i.get(p);g||(g=oc(),i.set(p,g),r.set(p,new _n),o.set(p,new Map)),r.get(p).union(e[f].bounds);for(const[x,v]of e[f].parts){const u=o.get(p);u.has(x)||u.set(x,new _n),u.get(x).union(e[f].byGeometry.get(x)),g.parts.has(x)||g.parts.set(x,[]);const m=g.parts.get(x);for(const _ of e[f].groups.get(x))g.groups.get(x).push({..._,start:_.start+m.length,end:_.end+m.length});m.push(...v)}}for(const f of jc.values())f.visible=!1;const s=new Uf,a=new G,l=new At().makeTranslation(0,-100,0),c=[];let h=!1;bi.userData.cutaway=()=>{const f=$t<26;if(!f&&!h)return!1;h=f,f&&(s.origin.copy(Tt),s.origin.y=Ie(Tt.x,Tt.z)+.9,s.direction.subVectors(tn.position,s.origin).normalize());let d=!1;for(const p of c)p(f)&&(d=!0);return d};for(const[f,{parts:d,groups:p}]of i)for(const[g,x]of d){const v=g.uuid+"/"+f,u=jc.get(v),m=u&&u.instanceMatrix.count>=x.length?u:new Si(g,g===Ll?$S:$0,Math.ceil(x.length*1.2));m!==u&&(u&&(na.remove(u),u.dispose()),m.castShadow=!0,m.receiveShadow=!0,jc.set(v,m),na.add(m)),m.visible=!0,m.count=x.length,x.forEach((y,M)=>{m.setMatrixAt(M,y.matrix),m.setColorAt(M,y.color)}),m.instanceMatrix.needsUpdate=!0,m.instanceColor.needsUpdate=!0,m.boundingSphere=r.get(f).getBoundingSphere(new sr),OS(o.get(f).get(g),m.boundingSphere.center,m.boundingSphere);const _=p.get(g);if(_?.length){const y=new _n;for(const b of _)y.union(b.bounds);let M=!1;c.push(b=>{const w=b&&(y.containsPoint(s.origin)||!!s.intersectBox(y,a));if(!w&&!M)return!1;M=!1;let R=!1;for(const S of _){const E=w&&(S.bounds.containsPoint(s.origin)||!!s.intersectBox(S.bounds,a)&&s.origin.distanceTo(a)<$t);if(M||=E,E!==S.cut){S.cut=E,R=!0;for(let L=S.start;L<S.end;L++)m.setMatrixAt(L,E?l:x[L].matrix)}}return R&&(m.instanceMatrix.needsUpdate=!0),R})}}return vf++,n.isEmpty()?void 0:n}let wp,Tp="",Wa;const Vo=new Bo;Vo.name="terrain-ground";bi.add(Vo);let zo;const Zc=[];function j0(t){const e=Xe(t),n=Xb(t);if(wp===e.id&&Tp===n)return xf(t);if(wp=e.id,Tp=n,Wa){for(const u of Vo.children)u.geometry.dispose();Vo.clear(),Wa.material.map?.dispose(),Wa.material.dispose()}zo&&(El.remove(zo),zo.geometry.dispose(),zo.material.dispose());for(const u of Zc)na.remove(u),u.dispose();Zc.length=0,gr=[],ta=19440606+Math.round(e.extent*101);let i=document.createElement("canvas");i.width=i.height=2048;let r=i.getContext("2d");r.fillStyle=e.id==="forest"?"#69754c":e.id==="railway"?"#77715d":e.id==="district"?"#73805d":"#86834b",r.fillRect(0,0,2048,2048),r.translate(1024,1024);const o=2048/e.span,s=e.span/2;r.scale(o,o);for(let u=0;u<7e3;u++)r.fillStyle=u%2?"#32371512":"#c0ac6319",r.beginPath(),r.arc(mt()*e.span-s,mt()*e.span-s,mt()*2.3,0,7),r.fill();if(e.id==="frontier"){for(let u=-e.extent+32;u<e.extent-20;u+=48)for(let m=-e.extent+28;m<e.extent-20;m+=48)if(!(Math.abs(m)<14)){r.fillStyle=Math.round(u+m)%5?"#a29255":"#657844",r.fillRect(u-15,m-13,30,26),r.fillStyle="#534d2e40";for(let _=0;_<24;_++)r.fillRect(u-15+_*1.25,m-13,.2,26)}}if(e.id==="district")for(const[u,m]of e.villages)r.fillStyle="#a19a7655",r.fillRect(u-18,m-16,36,32),r.strokeStyle="#d2c49b77",r.lineWidth=2,r.strokeRect(u-16,m-14,32,28);if(e.id==="farmland")for(let u=-100;u<=100;u+=40)for(let m of[-82,-34,22,70]){r.fillStyle=(u+m)%3?"#a68b4c":"#737d45",r.fillRect(u-14,m-10,28,20),r.fillStyle="#55452c55";for(let _=0;_<32;_++)r.fillRect(u-14+_*.88,m-10,.15,20)}if(e.id==="railway"){r.fillStyle="#77695b",r.fillRect(-24,-90,48,180);for(const u of[-16,-8,8,16]){r.fillStyle="#5c5650",r.fillRect(u-2.3,-90,4.6,180),r.fillStyle="#40332b";for(let m=-88;m<=88;m+=1.6)r.fillRect(u-1.6,m,3.2,.3);r.fillStyle="#c8bfaa";for(const m of[-.9,.9])r.fillRect(u+m,-90,.16,180)}}if(e.id==="crossing"){for(let u of[-1,1]){r.fillStyle="#ae884e",r.fillRect(12*u,20*u,30*u,19*u);for(let m=0;m<52;m++)r.fillStyle="#71583066",r.fillRect(u*(12+m*.57),20*u,.18,19*u)}for(let u=-10;u<=10;u++){r.lineWidth=u==0?4.9:.22,r.strokeStyle=u==0?"#bc9f72":Math.abs(u)==5?"#77543799":"#b09770aa",r.beginPath();for(let m=-65;m<=65;m++)r.lineTo(u*.24+1.32*Math.sin(m*.18)+mt()*.19,m);r.stroke();for(let m of[-1,1]){r.beginPath();for(let _=-50;_<50;_++)r.lineTo(_,m*(4.6+Math.sin(_*.21))+u*.168+mt()*.2);r.stroke()}}}else{if(e.id==="valley")for(const[u,m]of e.villages){r.fillStyle="#99844f",r.fillRect(u-11,m-8,22,16),r.fillStyle="#645a3566";for(let _=0;_<18;_++)r.fillRect(u-11+_*1.25,m-8,.18,16)}for(const[u,m,_,y]of e.roads){for(const[R,S]of[[6,"#78623f"],[4.9,"#b7a078"]])r.lineWidth=R,r.strokeStyle=S,r.beginPath(),r.moveTo(u,m),r.lineTo(_,y),r.stroke();const M=Math.hypot(_-u,y-m),b=(y-m)/M,w=(u-_)/M;r.lineWidth=.16,r.strokeStyle="#705f4366";for(const R of[-1,1])r.beginPath(),r.moveTo(u+b*R,m+w*R),r.lineTo(_+b*R,y+w*R),r.stroke()}}for(let u of t){let m=r.createRadialGradient(u.x,u.z,0,u.x,u.z,Math.max(u.w,u.d)*.6+1.8);m.addColorStop(0,"#1f2317bb"),m.addColorStop(1,"#34362200"),r.fillStyle=m,r.fillRect(u.x-8,u.z-8,16,16)}for(let u=0;u<(e.river?95:0);u++)r.fillStyle=u%2?"#d3dec414":"#39565e25",r.fillRect(-s,mt()*5.7-2.85,e.span,.14);const a=new Float32Array(2048);for(let u=0;u<a.length;u++)a[u]=Math.sin(u/(o*5.7));let l=r.getImageData(0,0,2048,2048),c=l.data,h=0;for(let u=0;u<c.length;u+=4){const m=u>>>13;(u&8191)===0&&(h=Math.sin(m/(o*6.3)));let _=Math.abs(m/o-s),y=u%8192/4/o-s,M=(mt()-.5)*42;if(e.river&&_<2.72+mt()*.27&&!e.crossings.some(b=>!e.bridges.includes(b)&&Math.abs(y-b)<=3))c[u]=68+M*.36,c[u+1]=97+M*.36,c[u+2]=95+M*.36;else{const b=a[(u&8191)>>>2]*h;c[u]+=M+b*7,c[u+1]+=M+b*9,c[u+2]+=M+b*5}}r.putImageData(l,0,0);const f=new Hl(i);f.colorSpace=Nn,f.anisotropy=4;const d=new ii(e.span,e.span,160,160);d.rotateX(-Math.PI/2);let p=d.attributes.position;for(let u=0;u<p.count;u++)p.setY(u,Ie(p.getX(u),p.getZ(u)));d.computeVertexNormals();const g=new Gf({map:f});for(const u of NS(d,160,160)){const m=new an(u,g);m.name="ground",m.receiveShadow=!0,Vo.add(m)}Wa=Vo.children[0];const x=new ii(e.span,e.span,48,48);x.rotateX(-Math.PI/2);const v=x.attributes.position;for(let u=0;u<v.count;u++)v.setY(u,Ie(v.getX(u),v.getZ(u)));zo=new an(x,new Rn({map:f,color:15392713})),El.add(pf,zo),Fi=oc(),KS(e);for(const[u,m]of Fi.parts){const _=new Map;for(const y of m){const M=y.matrix.elements,b=`${Math.floor(M[12]/32)}/${Math.floor(M[14]/32)}`;_.has(b)||_.set(b,[]),_.get(b).push(y)}for(const y of _.values()){const M=new Si(u,$0,y.length);M.name=u===gf?"grass":"bridge",M.castShadow=u!==gf,M.receiveShadow=!0,y.forEach((b,w)=>{M.setMatrixAt(w,b.matrix),M.setColorAt(w,b.color)}),M.computeBoundingSphere(),na.add(M),Zc.push(M)}}xf(t)}const JS=2*Math.PI;function QS(t,e,n){const i=t/JS,r=Math.min(1,Math.max(0,e/.65)),o=Math.min(1,n),s=Math.max(0,n-1),a=.38-.12*o-.08*s,l=.19-.06*o-.08*s,c=(.5-.5*Math.cos(2*t))*r,h=.91-.37*o-.34*s+(.031-.022*s)*c,f=-.14*o-.08*s,d=r*(.07+.24*o)*(1-s);function p(g){const x=i+(g===1?0:.5),v=x-Math.floor(x),u=Math.max(0,2*v-1),m=v<.5?1-4*v:2*u*u*(3-2*u)-1,_=l*Math.sin(Math.PI*u)**2*r,y=g===1,M=(.485-(y?.035:.36)*o)*(1-s)+.124*s,b=(.065+(y?.24:-.08)*o)*(1-s)-.62*s,w=(y?.29:-.47)*o*(1-s)-1.04*s,R=(.49-.23*o)*(1-s)+.124*s,S=(.1+.04*o)*(1-s)-.62*s;return{kneeY:M+(R-M)*r+.66*_,kneeZ:b+(S-b+a*m*.6)*r+_*.46,footY:.095+_,footZ:w*(1-r)+(f-.82*s+a*m)*r,toe:.38*s+_*(.9-2*u)}}return{hip:h,back:f,lean:d,kneel:o,prone:s,leg:p}}const Rh=.3,Z0=.04,K0=.165,Kc=Rh/2;function eE(t,e,n,i,r){const o=Math.sin(i),s=Math.cos(i);function a(l,c){const h=e+l*s+c*o,f=n-l*o+c*s;return YS(h,f,t,Ie(h,f))}return(l,c,h)=>{const f=c+Z0,d=a(l,f-Kc),p=a(l,f+Kc),g=-Math.atan2(p-d,Rh),x=Math.abs(Math.sin(h))*Kc+(Math.cos(h)-1)*(K0/2);return{lift:(d+p)/2-r-.045+x,pitch:h+g}}}const di=6,ho=10,Dl=(di+1)*(ho+1);function Ap(t){const e=new En,n=[],i=[];for(let r=0;r<t;r++)for(let o=0;o<=ho;o++)for(let s=0;s<=di;s++){const a=Math.min(s,di-s),l=Math.min(o,ho-o),c=Math.min(1,a/1.5,l/1.7);if(n.push(.012,.009,.006,c*.59),s<di&&o<ho){const h=r*Dl+o*(di+1)+s;i.push(h,h+di+1,h+1,h+1,h+di+1,h+di+2)}}return e.setAttribute("color",new Ft(n,4)),e.setAttribute("position",new ti(new Float32Array(Dl*t*3),3).setUsage(av)),e.setIndex(i),e}function tE(t){let e=8,n=0;const i=new an(Ap(e),new Rn({transparent:!0,vertexColors:!0,depthWrite:!1,fog:!1}));return i.frustumCulled=!1,i.renderOrder=-10,i.name="vehicle-contact",t.add(i),{begin(){n=0},add(r,o){if(n===e){const g=i.geometry;i.geometry=Ap(e*=2),i.geometry.attributes.position.array.set(g.attributes.position.array),g.dispose()}const s=r.men[0],a=r.vehicle.kind,l=Math.sin(s.angle),c=Math.cos(s.angle),h=a==="heavy"?2.42:a==="scout"||a==="carrier"||a==="light"?1.76:2.08,f=a==="heavy"?3.8:a==="scout"||a==="light"?2.8:3.37,d=i.geometry.attributes.position;let p=n++*Dl;for(let g=0;g<=ho;g++)for(let x=0;x<=di;x++){const v=h*(2*x/di-1),u=f*(2*g/ho-1),m=s.x+v*c+u*l,_=s.z-v*l+u*c;d.setXYZ(p++,m,o(m,_)+.034,_)}},finish(){if(i.visible=n>0,i.geometry.setDrawRange(0,n*di*ho*6),!n)return;const r=i.geometry.getAttribute("position");r.clearUpdateRanges(),r.addUpdateRange(0,n*Dl*3),r.needsUpdate=!0}}}function J0(t,e,n=en.crossing){const i=Ie(t,e),r=Y0-Math.abs(e);if(r<=-Il/2)return i;let o=-1/0;for(const s of n.bridges)o=Math.max(o,Math.min(Ch/2-Math.abs(t-s),r));return i+Math.max(0,X0-i)*Math.min(1,Math.max(0,.5+o/Il))}function nE(t,e,n,i="armor",r=J0){const o=i==="heavy",s=i==="scout",a=i==="light",l=i==="carrier",c=o?1.16:1,h=o?1.08:1,f=o?1.14:1,d=(s?1:l?1.04:a?1.06:1.19)*c,p=(s?1.4:a?1.6:l?1.9:2.16)*f,g=Math.sin(n),x=Math.cos(n),v=(I,U)=>r(t+I*x+U*g,e-I*g+U*x),u=[],m=[];let _=0,y=0,M=0;const b=p/3;for(let I=-3;I<=3;I++){const U=v(-d,I*b),B=v(d,I*b);u.push(U),m.push(B),_+=U+B,y+=B-U,M+=(U+B)*I}const w=_/14;y/=14*d,M/=56*b;const R=-Math.atan(M),S=Math.atan(y*Math.cos(R));for(const I of[-1,1]){const U=I<0?u:m;for(let B=0;B<7;B++){const q=U[B]-w-y*I*d-M*(B-3)*b;U[B]=Math.max(-.14,Math.min(.14,q/h))}}function E(I,U){const B=Math.max(0,Math.min(6,3+U*f/b)),q=Math.min(5,Math.floor(B)),W=I<0?u:m;return W[q]+(W[q+1]-W[q])*(B-q)}function L(I,U){const B=(1+Math.cos(U.angle))/2;if(B<1e-6)return;const q=(E(I,U.z+.1)-E(I,U.z-.1))/.2;U.y+=B*E(I,U.z),U.angle-=Math.atan(q)*B}return{y:w,pitch:R,roll:S,offset:E,flex:L}}function iE(t,e,n,i,r){return(t-n*1.19*i*e)/r}function Q0(t,e,n,i){const r=2*t,o=Math.PI*e,s=2*(r+o);return{count:i,length:s,pitch:s/i,pose(a){let l=(a%s+s)%s;if(l<r)return{z:t-l,y:n-e,angle:0};if(l-=r,l<o){const h=l/e;return{z:-t-e*Math.sin(h),y:n-e*Math.cos(h),angle:h}}if(l-=o,l<r)return{z:l-t,y:n+e,angle:Math.PI};const c=(l-r)/e;return{z:t+e*Math.sin(c),y:n+e*Math.cos(c),angle:Math.PI+c}}}}const rE=Q0(2.16,.47,.54,50),{count:oE,pitch:Cp,pose:sE}=rE,qa=Q0(1.73,.42,.46,42),$r=t=>{const e=Math.max(0,Math.min(1,t));return e*e*(3-2*e)};function aE(t,e,n,i,r=t.reload*$u/2.6,o=!1){const s=Math.min(1,t.walk/2.6),a=t.port?0:(1-$r(e/(lo*.38)))*(1-$r(t.pose-1)),l=a*s*Math.sin(t.phase),c=o?0:a*.265+l*.045,h=o?1-$r((e-.4)/(Xo-.4))+$r((e-Xo)/(dh-Xo)):1,f=.2+(n-.148*a+.014*l-.2)*h,d=(i-.055*a-.027*t.kick)*h,p=Math.sin(c),g=Math.cos(c),x=1-Math.max(0,Math.min(1,r/$u)),v=(w,R)=>$r((x-w)/(R-w)),u=(v(0,.15)-v(.81,1))*(1-a),m=(v(.18,.43)-v(.49,.74))*(1-a),_=(v(.04,.18)-v(.74,.9))*(1-a),y={x:-.05-.29*m,distance:.54-.235*m,up:-.09-.093*m,fresh:x>=.46||r<=0,lid:_};function M(w,R=0){return{y:f-w*p+R*g,z:d+w*g+R*p}}function b(w){const R=w>0,S=R?M(.26,-.105):M(.575+u*(y.distance-.575),-.063+u*(y.up+.063)),E={x:R?.11:.04+u*(y.x-.135-.04),...S},L=E.x-w*.2,I=E.y-n,U=E.z-i,B=Math.hypot(L,I,U),q=L/B,W=I/B,Q=U/B,$=w*(.55+.5*$r(t.pose-1)),se=-1+.55*$r(t.pose-1),he=q*$+W*se,xe=$-he*q,ke=se-he*W,pt=-he*Q,Mt=Math.sqrt(Math.max(0,.343**2-B**2/4))/Math.hypot(xe,ke,pt),ut={x:w*.2+L/2+xe*Mt,y:n+I/2+ke*Mt,z:i+U/2+pt*Mt};return{hand:E,elbow:ut}}return{y:f,z:d,lower:c,point:M,arm:b,box:y}}function lE(t,e,n,i,r,o=0){const s=Math.min(1,Math.max(0,(n/lo-.38)/.62)),a=s*s*(3-2*s),l=i+.32*Math.sin(o)-.055*Math.cos(o),c=.083+e*(.045+.155*a),h=r-(.32*Math.cos(o)+.055*Math.sin(o))*(1-a)+.055*a,f=Math.sin(t.angle),d=Math.cos(t.angle),p=Ie(t.x+c*d+h*f,t.z-c*f+h*d)-Ie(t.x,t.z)-.05,g=l+a*(p+.02-l);return{x:c,y:g,z:h,opened:a}}function ms(t,e=!1){const n=[],i=[],r=t[0].points.length;for(const a of t)for(const[l,c]of a.points)n.push(l,a.y,c);for(let a=0;a<t.length-1;a++)for(let l=0;l<r;l++){const c=a*r+l,h=a*r+(l+1)%r;i.push(c,c+r,h,h,c+r,h+r)}for(const a of[!1,!0]){const l=t[a?t.length-1:0],c=a?(t.length-1)*r:0,h=n.length/3;n.push(l.points.reduce((f,d)=>f+d[0],0)/r,l.y,l.points.reduce((f,d)=>f+d[1],0)/r);for(let f=0;f<r;f++){const d=c+f,p=c+(f+1)%r;i.push(...a?[h,p,d]:[h,d,p])}}const o=new En;o.setAttribute("position",new Ft(n,3)),o.setIndex(i);const s=e?o:o.toNonIndexed();return e||o.dispose(),s.computeVertexNormals(),s.computeBoundingBox(),s.computeBoundingSphere(),s}function cE(){return ms([{y:.87,points:[[-1.11,-2.36],[1.11,-2.36],[1.26,-2.08],[1.26,2.1],[1.02,2.48],[-1.02,2.48],[-1.26,2.1],[-1.26,-2.08]]},{y:1.59,points:[[-.91,-2.09],[.91,-2.09],[1.04,-1.89],[1.04,1.12],[.87,1.39],[-.87,1.39],[-1.04,1.12],[-1.04,-1.89]]}])}function uE(){return ms([{y:1.65,points:[[-.72,-.91],[.72,-.91],[.98,.28],[.58,1.01],[-.58,1.01],[-.98,.28]]},{y:2.21,points:[[-.59,-.74],[.59,-.74],[.81,.23],[.49,.85],[-.49,.85],[-.81,.23]]},{y:2.29,points:[[-.54,-.69],[.54,-.69],[.75,.22],[.45,.78],[-.45,.78],[-.75,.22]]}])}function fE(){const t=(e,n,i,r)=>({y:e,points:Array.from({length:16},(o,s)=>{const a=-Math.PI/2+s*Math.PI/8,l=Math.sin(a),c=Math.cos(a);return[n*c,l*(l>0?i:r)-.08]})});return ms([t(1.63,.87,.86,.95),t(1.89,1.12,1.09,1.19),t(2.28,1.01,.96,1.14),t(2.47,.77,.64,.94)],!0)}function hE(){return ms([{y:.61,points:[[-.64,-1.78],[.64,-1.78],[.82,-1.33],[.83,1.43],[.5,1.99],[-.5,1.99],[-.83,1.43],[-.82,-1.33]]},{y:1.03,points:[[-.71,-1.62],[.71,-1.62],[.92,-1.18],[.91,1.37],[.49,1.88],[-.49,1.88],[-.91,1.37],[-.92,-1.18]]},{y:1.46,points:[[-.48,-1.22],[.48,-1.22],[.65,-.92],[.64,.85],[.4,1.06],[-.4,1.06],[-.64,.85],[-.65,-.92]]}])}function dE(){return ms([{y:1.47,points:[[-.34,-.52],[.34,-.52],[.54,-.16],[.5,.36],[.28,.55],[-.28,.55],[-.5,.36],[-.54,-.16]]},{y:2.06,points:[[-.28,-.48],[.28,-.48],[.45,-.15],[.42,.33],[.24,.49],[-.24,.49],[-.42,.33],[-.45,-.15]]}])}function pE(){return ms([{y:1.58,points:[[-.65,-.68],[.56,-.68],[.72,.13],[.43,.78],[-.43,.78],[-.69,.19]]},{y:2.18,points:[[-.47,-.55],[.43,-.55],[.56,.12],[.32,.61],[-.33,.61],[-.51,.15]]}])}const Jc=tE(Kt),Ki=[new Gi,new Wl(.5,9,7),new aa(.46,.52,1,9),new ql(.54,.023,5,26),cE(),uE(),fE(),hE(),dE(),pE()],mE=[Ki[0],new Wl(.5,6,4),new aa(.46,.52,1,5),new ql(.54,.023,3,16),Ki[4],Ki[5],Ki[6],Ki[7],Ki[8],Ki[9]],eg=new Gl,Qc=new sr,gE=new Gf,tg=new tm;let on=!1;function ko(t,e,n){return Qc.center.set(t,Ie(t,e)+1,e),Qc.radius=n,eg.intersectsSphere(Qc)}const Ul=Ki.map((t,e)=>{let n=new Si(t,e===3?new Rn:tg,2048);return n.castShadow=!1,n.frustumCulled=!1,Kt.add(n),n}),xt=new Zt,Rs=new Zt,ng=new At,Rp=new it;function z(t,e,n,i,r,o,s,a,l=0,c=0,h=0){Rs.position.set(n,i,r),Rs.scale.set(o,s,a),Rs.rotation.set(l,h,c,"YXZ"),Rs.updateMatrix();let f=Ul[t];if(f.count===f.instanceMatrix.count){const d=new Si(f.geometry,f.material,f.count*2);d.frustumCulled=!1,d.instanceMatrix.array.set(f.instanceMatrix.array),d.setColorAt(0,Rp),d.instanceColor.array.set(f.instanceColor.array),d.count=f.count,Kt.remove(f),f.dispose(),Kt.add(d),f=Ul[t]=d}f.setMatrixAt(f.count,ng.multiplyMatrices(xt.matrix,Rs.matrix)),f.setColorAt(f.count++,Rp.setHex(e))}function dr(t,e,n,i,r,o,s,a){const l=o-n,c=s-i,h=a-r;z(2,t,(n+o)/2,(i+s)/2,(r+a)/2,e,Math.hypot(l,c,h)+.05,e,Math.atan2(h,c),-Math.atan2(l,Math.hypot(c,h)))}function vE(t,e){eg.setFromProjectionMatrix(ng.multiplyMatrices(tn.projectionMatrix,tn.matrixWorldInverse)),on=$t>54||$t>30&&v0<=1;const n=on&&St.domElement.height/($t*.748)<16;Ul.forEach((i,r)=>{i.count=0,i.geometry=(on?mE:Ki)[r],r!==3&&(i.material=on?gE:tg)}),Jc.begin();for(const i of t)i.vehicle&&ko(i.men[0].x,i.men[0].z,5)&&(Jc.add(i,ig),xE(i,e.includes(i.id)));Jc.finish();for(const i of t){const r=i.engineer?.job;if(r?.kind!=="sandbags"||!e.includes(i.id)||!ko(r.point.x,r.point.z,4))continue;const o=r.point;xt.position.set(o.x,Ie(o.x,o.z)+.04,o.z),xt.rotation.set(0,r.vertical?Math.PI/2:0,0),xt.updateMatrix();for(const s of[-1,1])z(0,13741666,s*2,.2,0,.07,.4,.07);for(let s=0;s<Math.ceil(Math.min(1,r.progress/8)*3);s++)for(let a=0;a<6;a++)z(0,9732954,(a-2.5)*.66+(s%2?.12:0),.12+s*.23,0,.64,.24,.54)}for(const i of t){if(!i.atGun)continue;const r=k(i)[0];if(!r||!ko(r.x,r.z,4))continue;xt.position.set(r.x,Ie(r.x,r.z)+.06,r.z),xt.rotation.set(0,r.angle,0),xt.updateMatrix();const o=_e(i),s=o===1?6054742:o===2?5661500:6710084,a=o===1?2.45:o===2?2.1:1.8;e.includes(i.id)&&z(3,7988470,0,.03,0,2.2,2.2,2.2,Math.PI/2),z(0,s,0,.4,.1,1.5,.16,.38),z(0,s,0,.9,.35,1.45,.78,.1,-.12),z(0,s,0,.88,.2-r.kick*.13,.28,.25,.6),z(2,3291438,0,.94,.35+a/2-r.kick*.13,.13,a,.13,Math.PI/2),o===1&&z(0,3423025,0,.94,.38+a-r.kick*.13,.24,.19,.27);for(const l of[-1,1])z(2,2435879,l*.82,.43,.24,.76,.2,.76,0,Math.PI/2),z(2,s,l*.94,.43,.24,.5,.035,.5,0,Math.PI/2),z(0,3488816,l*.97,.43,.24,.04,.52,.06,r.phase*.4),dr(s,.075,l*.24,.32,0,l*.58,.11,-1.2),z(0,s,l*.58,.08,-1.2,.3,.12,.24)}for(const i of t){if(!i.mortar||i.carrier!=null)continue;const r=k(i)[0];if(!r||!ko(r.x,r.z,3))continue;const o=i.mortar.setup>0,s=i.mortar.aim?Math.atan2(i.mortar.aim.x-r.x,i.mortar.aim.z-r.z):r.angle;xt.position.set(r.x,Ie(r.x,r.z)+.06,r.z),xt.rotation.set(0,s,0),xt.updateMatrix();const a=_e(i)===1?4870475:_e(i)===2?5660987:6447174;if(o){z(2,a,0,.04,.65,.7,.09,.7),z(2,2962481,0,.56-r.kick*.05,.85,.15,1.15,.15,Math.PI/5);for(const l of[-1,1])dr(a,.035,l*.42,.02,1.04,0,.65,.92);z(0,a,.64,.14,.5,.37,.28,.58)}else z(2,a,0,1.15,-.3,.16,1.12,.16,-.2),z(0,a,0,.95,-.44,.62,.09,.62,Math.PI/2)}for(const i of t){const r=i.retrieval;if(!(!r||i.gunner<0||i.setup>=Xo||!ko(r.x,r.z,1.65))){xt.position.set(r.x,Ie(r.x,r.z)+.25,r.z),xt.rotation.set(0,r.angle,0),xt.updateMatrix(),z(0,3684658,.083,0,.43,.081,.104,.87),z(0,2698797,.083,0,.45,.15,.17,.48),z(0,6579007,-.05,-.09,.54,.18,.21,.26),z(2,2631202,.083,.022,.94,.055,.48,.055,Math.PI/2);for(const o of[-1,1])dr(2501414,.035,.083+o*.032,0,.8,.083+o*.2,-.22,.855)}}for(let i of t)for(let r of k(i)){if(i.vehicle||!ko(r.x,r.z,1.65))continue;xt.rotation.set(0,0,0,"XYZ");const o=r.port?.floor??Ie(r.x,r.z);xt.position.set(r.x,o+.05,r.z),xt.rotation.x=r.hit>0?-.13:0,xt.rotation.y=r.angle,xt.updateMatrix();const s=_e(i)===1,a=_e(i)===2;let l=a?7566922:s?5527894:8418375,c=a?4673330:s?3949380:4868657,h=3024159;const{prone:f,hip:d,back:p,lean:g,leg:x}=QS(r.phase,r.walk,r.pose),v=!on&&!r.port&&r.hit<=0?eE(Ni,r.x,r.z,r.angle,o):void 0,u=i.retrieval&&r===i.men[i.gunner]&&i.setup<Xo,m=!u&&i.mg&&i.strength>=2&&r===i.men[i.gunner],_=m&&!r.port&&f>.85&&i.setup>0,y=Math.sin(Math.PI*r.reload/2.6),M=i.retrieval?.lifting&&r===i.men[i.gunner]?Math.max(0,1-Math.abs(i.setup-Xo)/.4):0,b=.14+f*1.14+g+M*(1-f)*1.14,w=d+.5*Math.cos(b),R=p+.5*Math.sin(b),S=m||u&&i.retrieval?.lifting&&i.setup>.4?aE(r,i.setup,w,R,i.beltTime,!!i.retrieval&&i.setup<dh):void 0,E=S?.lower??(.5-.29*f)*y,L=S?0:.092*r.kick,I=S?.y??w,U=S?.z??R-L;e.includes(i.id)&&z(3,7988470,0,.035,0,1,1,1,Math.PI/2);for(const W of[-1,1]){const Q=W===1,{kneeY:$,kneeZ:se,footY:he,footZ:xe,toe:ke}=x(W),pt=W*(.115+.09*f),Mt=v?.(pt,xe,ke),ut=Mt?.lift??0,te=$+ut*.38;dr(c,.2,W*.1,d,p,pt,te,se),dr(c,.166,pt,te,se,pt,he+ut,xe),z(0,h,pt,he+ut,xe+Z0,.17,K0,Rh,Mt?.pitch??ke);const ie=S?.arm(W),ye=Q?.28:.61,Be=ie?.hand.x??.077,Re=ie?.hand.z??R+ye*Math.cos(E)-L,lt=ie?.hand.y??w-ye*Math.sin(E)-.055,ln=ie?.elbow.x??W*.3,N=ie?.elbow.y??w-.245-E*.16+.065*f,It=ie?.elbow.z??R+(Q?.04:.31);dr(l,.174,W*.2,w,R,ln,N,It),dr(l,.142,ln,N,It,Be,lt,Re),!n&&(z(1,11765347,Be,lt,Re,.13,.14,.15),z(0,5919029,.17*W,d+.105,p+.165,.146,.18,.09,b))}z(2,l,0,(d+w)/2,(p+R)/2,.505,.62,.37,b),n||z(2,h,0,d+.058,p,.51,.09,.39,b),z(0,c,0,w-.15*Math.cos(b)+.214*Math.sin(b),R-.15*Math.sin(b)-.214*Math.cos(b),.385,.41,.225,b);const B=w+.197-.068*f,q=R+.062+.139*f;if(z(1,11897960,-.025,B,q,.275,.37,.29),z(1,c,-.025,B+.13,q-.025,.406,.279,.413),n||z(2,c,-.025,B+.083,q,.42,.05,.445),!(u&&i.retrieval?.lifting)){if(i.engineer){z(0,5133115,0,w-.1,R-.23,.34,.4,.16);const W=!!i.engineer.job||!!i.engineer.work||i.engineer.building!=null;if(z(2,7822649,W?.3:-.22,W?w-.14:w,W?R+.38:R-.33,.04,.65,.04,W?-.6:.2),z(0,4080704,W?.3:-.22,W?w-.4:w-.3,W?R+.55:R-.38,.18,.24,.045,W?-.6:.2),i.engineer.equipment==="flamer"&&z(2,6582603,.15,w-.15,R-.35,.15,.45,.15),i.engineer.equipment==="sweeper"&&i.men.indexOf(r)===0){z(2,6384992,.4,w-.55,R+.4,.04,.8,.04),z(0,6318683,.4,w-.95,R+.4,.45,.07,.35);continue}if(W)continue}if(!((i.mortar||i.atGun)&&r===k(i)[0])){if(z(0,m?3684658:5256479,.083,I-.43*Math.sin(E),U+.43*Math.cos(E),.081,.104,.87,E),S){if(!n){const $=S.point(.26,-.09);z(0,3156e3,.083,$.y,$.z,.072,.16,.065,E-.16);const{y:se,z:he}=S.point(.8,-.025);z(0,2435362,.083,se,he,.128,.095,.087,E);for(const xe of[-1,1]){const ke=lE(r,xe,_?i.setup:0,se,he,E);dr(2501414,.035,.083+xe*.032,se,he,ke.x,ke.y,ke.z),ke.opened>.5&&z(0,1514777,ke.x,ke.y,ke.z,.076,.034,.1)}z(0,1777180,.083,S.point(.99,.09).y,S.point(.99,.09).z,.034,.097,.041,E)}z(0,2698797,.083,S.point(.45).y,S.point(.45).z,.15,.17,.48,E);const W=S.box,Q=S.point(W.distance,W.up);if(z(0,W.fresh?6579007:4736817,W.x,Q.y,Q.z,.18,.21,.26,E),!n){const $=S.point(.66,.09),se=E+W.lid*1.12;z(0,4475202,.083,$.y+.135*Math.sin(se),$.z-.135*Math.cos(se),.155,.034,.27,se);const he=S.point(W.distance,W.up+.103);if(z(0,3685416,W.x,he.y,he.z,.19,.026,.27,E),W.fresh)for(let xe=0;xe<Math.min(4,i.belt);xe++){const ke=S.point(W.distance,W.up+.13+.013*xe);z(0,11766595,W.x-.055+.038*xe,ke.y,ke.z,.029,.03,.13,E)}}z(2,3684918,.083,S.point(.87,.022).y,S.point(.87,.022).z,.09,.54,.09,Math.PI/2+E)}z(2,2631202,.083,I+.022-.94*Math.sin(E),U+.94*Math.cos(E),.047,.48,.047,Math.PI/2+E)}}}for(let i of Ul)if(i.count)for(const r of[i.instanceMatrix,i.instanceColor])r&&(r.clearUpdateRanges(),r.addUpdateRange(0,i.count*r.itemSize),r.needsUpdate=!0)}const ig=(t,e)=>J0(t,e,Ni);function xE(t,e){const n=t.men[0],i=t.vehicle,r=n.hp<=0,o=_e(t)===1,s=_e(t)===2,a=r?3156258:s?5005371:o?10061669:5594424,l=r?2235931:3422001,c=2105117,h=nE(n.x,n.z,n.angle,i.kind,ig);xt.scale.setScalar(1),xt.position.set(n.x,h.y+(i.kind==="light"?.03:.008),n.z),xt.rotation.set(h.pitch,n.angle,h.roll,"YXZ"),xt.updateMatrix();function f(){xt.rotateY(i.turret-n.angle),r&&(xt.rotateX(.18),xt.rotateZ(.16)),xt.updateMatrix()}function d(u,m,_){const y=n.phase-u*n.angle;for(let M=0;M<_;M++){const b=m+M*.22+(-y%.22+.22)%.22;z(0,l,u,.1+h.offset(u,b),b,.48,.15,.13)}}if(e&&!r&&z(3,9100534,0,.09,0,5.7,5.7,1,Math.PI/2),i.kind==="carrier"){const u=o?.33:0;z(0,l,0,.62,0,1.73,.54,4.76),z(0,a,0,.92,-.6,2.1,.38,3.8),z(0,a,0,1.03,1.78,1.73,.64,1.48,-.1),z(0,l,0,1.02,2.53,1.55,.61,.09);for(let m=-4;m<=4;m++)z(0,a,m*.16,1.04,2.59,.07,.53,.06);z(0,a,0,1.51,.94,2,.75,.19,-.36),z(0,a,0,1.39,-2.46,2.02,.92,.16,.12),z(0,l,0,1.13,-.98,1.89,.1,2.75);for(const m of[-1,1]){const _=m*1.04;z(0,a,_,1.42,-.75,.14,.95,3.55,0,m*u),z(0,l,m*.47,1.65,.99,.59,.13,.09,-.36),z(0,a,_,1.04,1.68,.56,.11,1.32),z(1,13547653,m*.79,1.31,2.31,.24,.21,.23),z(0,5654328,m*.68,1.24,-1.07,.42,.18,2.48),z(0,a,_*1.08,.96,-.84,.5,.1,3.07);for(const y of[.075,.78])z(0,c,_,y,-.85,.44,.14,2.78);on||d(_,-2.18,13);for(const y of[-2,-1.41,-.82,-.23,.36,1.76]){const M=y>1?.97:.66,b=(y>1?.48:.42)+h.offset(m,y);z(2,c,_,b,y,M,.41,M,0,Math.PI/2),z(2,a,_+m*.22,b,y,M*.71,.05,M*.71,0,Math.PI/2),z(2,l,_+m*.26,b,y,.19,.07,.19,0,Math.PI/2),on||z(0,l,_+m*.25,b+.16*Math.cos((n.phase-_*n.angle)*2/M),y+.16*Math.sin((n.phase-_*n.angle)*2/M),.04,.07,.07)}}if(!on){for(const m of[-1,1]){z(0,l,1.14*m,1.55,.65,.045,.36,.15),z(0,a,1.06*m,1.89,-.75,.11,.08,3.55),z(0,l,m*.93,.93,-2.47,.15,.22,.12),z(0,8535085,m*.93,.99,-2.54,.12,.08,.05);for(let _=0;_<3;_++){const y=-1.98+_*.47;z(0,6709833,m*1.14,1.34,y,.21,.53,.42),z(0,l,m*1.26,1.33,y,.025,.54,.055),z(0,l,m*1.26,1.33,y,.025,.048,.42)}for(let _=0;_<8;_++)z(1,9932145,1.14*m,1.73,.79-_*.42,.044,.044,.044);z(0,l,m*.86,1.04,2.52,.11,.07,.29),z(2,l,m*.55,1.43,1.81,.06,1.31,.06,Math.PI/2)}z(2,l,-.94,2.69,-2.01,.028,1.93,.028),z(0,5983287,0,1.44,-2.61,1.55,.37,.31);for(const m of[-1,1])z(0,l,m*.51,1.44,-2.62,.08,.4,.34)}if(i.passenger!=null&&!r)for(let m=0;m<(i.riders??0);m++){const _=m%2?.63:-.63,y=-.31-.7*Math.floor(m/2);if(z(0,o?5527894:8418375,_,1.59,y,.43,.57,.45),z(1,11766377,_,1.9,y,.28,.31,.28),!on){const M=Math.sign(_),b=o?5527894:8418375;for(const w of[-1,1])z(2,b,_-M*.14,1.61,y+w*.22,.15,.43,.15,0,-M*.49),z(2,4537904,_-M*.28,1.46,y+w*.11,.17,.42,.17,0,Math.PI/2);z(0,5849902,_-M*.22,1.82,y+.16,.065,.83,.09,-.22),z(2,l,_-M*.22,2.31,y+.05,.041,.32,.041,-.22),z(2,o?4014654:5461559,_,1.96,y,.43,.04,.43)}z(1,o?4014654:5461559,_,2.01,y,.42,.27,.42)}z(0,l,0,1.92,0,.09,.83,.09),f(),z(0,l,0,2.28,.08,.21,.19,.68),z(2,l,0,2.28,.93,.075,1.06,.075,Math.PI/2),o&&z(0,a,0,2.18,.35,.87,.49,.08,-.24);return}if(i.kind==="scout"||i.kind==="light"){const u=i.kind==="scout",m=u?1.39:1.55;z(0,l,0,.68,0,1.52,.62,3.8),s&&u?(z(7,a,0,0,0,1,1,1),z(0,l,0,1.37,.97,.58,.11,.06,-.48),on||z(0,a,0,1.46,.93,.71,.045,.17)):s?(z(4,a,0,.17,0,.84,.88,.84),z(0,a,-.37,1.46,.93,.55,.1,.48,-.16),z(0,l,-.37,1.52,1.11,.24,.055,.08)):(z(0,a,0,m-.34,-.16,u?1.88:2.08,.67,3.58),z(0,a,0,m-.5,1.78,u?1.88:2.08,.86,.27,-.7),z(0,a,0,m-.37,-1.92,1.77,.62,.22,.38));for(const M of[-1,1]){const b=M*(u?1:1.06);if(s&&u)for(const R of[-1.28,1.28])z(0,a,b,.96,R,.48,.095,1.25);else z(0,a,b,1.01,0,.49,.11,4.14);if(!u)if(s&&!on&&$t<31){const R=n.phase-b*n.angle;for(let S=0;S<qa.count;S++){const E=qa.pose(S*qa.pitch+R);h.flex(M,E),z(0,i.tracks&&M===1&&S%10===0?6766375:l,b,E.y,E.z,.46,.1,qa.pitch*.88,E.angle)}}else{for(const R of[.04,.87])z(0,c,b,R,0,.46,.14,3.73);!s&&!on&&d(b,-1.85,17)}const w=u?o||s?[-1.28,1.28]:[-1.51,-.47,1.38]:o||s?[-1.59,-.76,0,.76,1.59]:[-1.6,-.94,-.32,.32,.94,1.6];for(const R of w){const S=u?.94:o||s?.82:.68,E=(u?.47:S*.5+.075)+h.offset(M,R),L=s&&u&&R>0&&!on&&!r?p2(i,b):0,I=Math.cos(L),U=Math.sin(L),B=(q,W,Q,$)=>z(2,q,b+W*I,E,R-W*U,Q,$,Q,0,Math.PI/2,L);if(B(c,0,S,.41),B(a,M*.217,S*.68,.055),B(l,M*.257,.22,.08),!on)for(let q=0;q<4;q++){const W=2*(n.phase-b*n.angle)/S+q*Math.PI/2,Q=M*.25,$=.21*Math.sin(W);z(0,l,b+Q*I+$*U,E+.21*Math.cos(W),R-Q*U+$*I,.04,.054,.054,0,0,L)}}z(1,14863509,M*.74,m-.14,1.64,.18,.18,.15),z(0,l,M*.47,m+.02,1.11,.44,.07,.29),z(0,a,M*.93,m-.16,-.74,.23,.47,.86)}for(let M=0;M<6;M++)z(0,l,0,m+.015,-1.05-M*.13,1.15,.048,.077);f();const _=s&&!u?.16:0;s&&u?(z(8,a,0,0,0,1,1,1),z(0,l,0,2.065,-.035,.54,.025,.64),z(0,l,0,m+.43,.49,.2,.18,.37)):s?(z(9,a,_,0,0,1,1,1),z(0,a,_,2.2,-.18,.72,.065,.68),z(0,l,_,m+.43,.69,.45,.32,.26),on||z(2,l,_-.42,2.43,-.4,.027,.58,.027)):(z(2,l,0,m+.06,0,1.58,.14,1.58),z(u||!o?2:0,a,0,m+.43,0,1.47,.66,1.53),u?(z(2,c,0,m+.77,0,1.15,.045,1.18),z(1,a,.29,m+.84,-.15,.38,.32,.38),z(0,l,0,m+.94,.37,.11,.14,.95)):(z(2,l,.26,m+.79,-.26,.62,.11,.62),z(2,a,.26,m+.89,-.26,.58,.11,.58),z(0,a,0,m+.43,-.69,1.18,.54,.42)),z(2,l,-.56,m+1.24,-.39,.027,1.65,.027),z(0,l,0,m+.43,.75,.66,.42,.26));const y=s?u?.65:1.7:o?1.29:1.67;z(2,a,_,m+.43,.78+y/2-i.recoil,.13,y,.13,Math.PI/2),z(2,l,_,m+.43,.78+y-i.recoil,.15,.22,.15,Math.PI/2);return}const p=i.kind==="heavy",g=p&&!s,x=i.kind==="destroyer";p&&(xt.scale.set(1.16,1.08,1.14),xt.updateMatrix()),z(0,l,0,.78,0,2,.85,4.8),s?z(4,a,0,0,0,1,1,1):(z(0,a,0,1.23,-.12,2.56,.68,4.47),z(0,a,0,1.13,2.14,2.48,.94,.35,-.62));for(let u of[-1,1]){let m=u*1.19;const _=iE(n.phase,n.angle,u,xt.scale.x,xt.scale.z),y=!on&&$t<31;if(z(0,c,m,.94,0,.54,.15,4.5),!y)z(0,c,m,.08,0,.54,.15,4.5);else for(let b=0;b<6;b++){const w=-2.16+.72*b,R=h.offset(u,w),S=h.offset(u,w+.72);z(0,c,m,.08+(R+S)/2,w+.36,.54,.12,Math.hypot(.72,S-R)+.008,-Math.atan2(S-R,.72))}let M=s?p?6:5:o?8:6;for(let b=0;b<M;b++){const w=-1.69+3.38*b/(M-1),R=s||g?.79:o?.48:.64;g&&(m=u*(b%2?1.25:1.13));const S=_*2/R,E=R*.5+.112+h.offset(u,w);if(z(2,c,m,E,w,R,.5,R,0,Math.PI/2),y)for(const L of[-1,1])z(0,l,m+u*.292,E+L*R*.26*Math.cos(S),w+L*R*.26*Math.sin(S),.04,.066,.066,S);z(2,a,m+u*.26,E,w,R*.76,.05,R*.76,0,Math.PI/2),z(2,l,m+u*.29,E,w,.19,.06,.19,0,Math.PI/2)}m=u*1.19;for(let b of[-1,1]){const w=.54+.5*h.offset(u,b*2.16);z(2,c,m,w,2.16*b,.97,.53,.97,0,Math.PI/2),z(2,a,m+.26*u,w,2.16*b,.74,.07,.74,0,Math.PI/2)}if(m=u*1.19,y)for(let b=0;b<oE;b++){const w=sE(b*Cp+_);h.flex(u,w);const R=i.tracks&&u===1&&b%10===0;z(0,R?6766375:b%3===0?4933952:l,m,w.y,w.z,.606,.108,Cp*.86,w.angle)}if(z(0,a,m,1.08,0,.66,.12,5.04),z(1,13942937,u*.93,1.43,2.18,.21,.21,.16),z(0,l,u*.97,1.64,-1.85,.42,.3,.59),g){z(2,l,.64*u,1.26,-2.46,.36,.95,.36),z(2,a,.64*u,1.76,-2.46,.41,.07,.41),z(0,a,u*1.49,1.06,0,.18,.32,4.52);for(let b=0;b<6;b++)z(0,l,u*1.59,1.06,-1.86+.74*b,.04,.25,.042)}else if(o)for(let b=0;b<4;b++)z(0,a,u*1.54,1,-1.58+b*1.03,.08,.95,1)}for(let u=0;u<8;u++)z(0,l,0,1.58,-1.19-u*.14,1.44,.045,.076);if(!on&&$t<31){const u=r?l:o?11903094:7502162;for(const m of[-1,1]){s||(z(2,l,m*.59,1.58,1.54,.64,.06,.65),z(2,a,m*.59,1.64,1.54,.59,.08,.61),z(0,u,m*.59,1.72,1.66,.25,.12,.15),z(0,c,m*.59,1.73,1.742,.18,.052,.025)),z(0,l,m*.93,1.55,2.18,.34,.043,.24),z(0,l,m*1.36,1.16,-.54,.25,.08,1.5);for(const _ of[-1.12,-.07])z(0,u,m*1.36,1.23,_,.29,.066,.087);if(g){z(2,l,m*.45,1.63,-1.7,.78,.1,.78),z(2,a,m*.45,1.69,-1.7,.32,.08,.32);for(let _=0;_<5;_++)z(0,u,m*.45,1.69,-1.94+_*.12,.58,.04,.039)}}if(!o){z(2,6774852,.03,1.76,-2.09,.39,1.51,.39,0,Math.PI/2);for(const m of[-1,1])z(2,4209198,.45*m,1.76,-2.09,.43,.075,.43,0,Math.PI/2)}}if((i.engine||n.hp<70)&&z(1,1644826,-.62,1.63,-1.52,.84,.15,.8),s){x||(z(0,l,-.48,1.37,1.84,.68,.065,.61,.59),z(0,a,-.48,1.41,1.81,.59,.055,.53,.59),z(0,l,-.48,1.6,1.61,.32,.1,.07,.59),z(1,l,.68,1.36,1.84,.23,.22,.24));for(const m of[-1,1]){z(2,a,m*1.23,1.51,-1.32,.43,1.24,.43,Math.PI/2);for(const _ of[-1.97,-.67])z(2,l,m*1.23,1.51,_,.43,.055,.43,Math.PI/2);if(!on)for(const _ of[-1.73,-.91])z(2,l,m*1.23,1.51,_,.45,.045,.45,Math.PI/2)}if(x)z(0,a,0,1.93,.22,2.08,.82,2.7),z(0,a,0,2.01,1.52,2.02,.77,.22,-.34),z(0,l,-.55,2.37,-.32,.62,.08,.6),z(2,a,.53,2.4,-.3,.52,.08,.52),f(),z(1,l,0,2.03,1.45,.86,.76,.43);else{if(f(),z(p?6:5,a,0,0,0,1,1,1),p)z(2,l,-.43,2.48,-.45,.58,.19,.58),z(2,a,-.43,2.61,-.45,.62,.075,.62),z(2,a,.43,2.47,-.12,.54,.06,.54),z(1,a,0,2.03,.98,1.05,.7,.69);else{for(const m of[-1,1])z(2,l,m*.36,2.305,-.16,.51,.04,.55),z(2,a,m*.36,2.34,-.16,.46,.04,.49);z(0,a,0,2.02,.91,.88,.48,.33)}if(!on){z(0,l,-.37,p?2.67:2.39,.17,.2,.12,.11),z(2,l,.47,p?2.48:2.3,-.56,.035,.47,.035);for(const m of[-1,1]){z(0,l,m*(p?1.01:.85),2.02,-.19,.04,.055,.63);for(const _ of[-.46,.08])z(0,a,m*(p?1.01:.85),1.96,_,.06,.15,.055)}}}const u=p?3.8:x?3.55:2.85;if(z(2,a,0,2.03,1.14+u/2-i.recoil,p?.24:.18,u,p?.24:.18,Math.PI/2),p){const m=1.14+u-i.recoil;z(0,l,0,2.03,m+.1,.39,.31,.5);for(const _ of[-1,1])for(const y of[-.04,.2])z(0,1316370,_*.198,2.03,m+y,.012,.17,.13)}else z(2,l,0,2.03,1.14+u-i.recoil,.23,.2,.23,Math.PI/2);z(2,1382163,0,2.03,1.14+u+(p?.355:.106)-i.recoil,.13,.025,.13,Math.PI/2),xt.scale.setScalar(1);return}if(f(),z(2,l,0,1.66,0,1.92,.23,1.92),x){z(2,c,0,1.79,0,1.84,.08,1.88),z(0,a,0,2.1,.88,1.9,.84,.22,-.26),z(0,l,0,2,1.08,.88,.71,.45,-.14);for(const u of[-1,1])z(0,a,u*.94,2.08,-.07,.16,.83,1.93,0,u*.27),z(0,a,u*.54,2.15,-1.08,.92,.69,.48),z(0,l,u*.55,2.5,-1.09,.8,.05,.39),r||(z(1,4474930,u*.48,2.11,-.18,.53,.6,.45),z(1,11305823,u*.48,2.43,-.15,.29,.33,.3),z(1,4343857,u*.48,2.57,-.15,.41,.28,.43));z(0,l,0,2.16,.35-i.recoil,.38,.41,1.26),z(2,l,-.65,2.77,-1,.06,.61,.06),z(0,l,-.65,3.05,-.7,.12,.14,1.28),z(0,a,-.78,3.04,-.99,.24,.23,.32)}else if(g){z(2,a,0,2.07,0,2.12,.95,2.19),z(0,a,0,2.05,-1.1,1.88,.72,.57),z(0,l,0,2.44,-1.1,1.9,.045,.55),z(2,l,.48,2.6,-.42,.77,.24,.77),z(2,a,.48,2.76,-.42,.81,.11,.81),z(2,a,-.42,2.58,.04,.59,.08,.59),z(0,a,0,2.04,.93,1.66,.81,.45);for(let u of[-1,1])for(let m=-1;m<=1;m++)z(0,l,u*1.04,2.13,m*.24,.14,.55,.18);z(2,l,0,2,1.21,.49,.45,.49,Math.PI/2),z(2,l,0,2,4.5-i.recoil,.31,.43,.31,Math.PI/2)}else z(o?0:2,a,0,2,-.02,1.92,.85,2.19),z(0,a,0,2.02,-1.04,1.5,.69,.55),z(2,l,.48,2.44,-.31,.76,.2,.76),z(2,a,.48,2.58,-.31,.8,.12,.8),z(2,l,-.45,2.44,-.15,.57,.08,.57),z(2,l,-.79,3.01,-.73,.026,1.8,.026),z(0,l,0,2.01,1.02,.97,.6,.32);if(!on&&$t<31){if(x)for(const u of[-1,1]){z(0,l,u*.79,2.29,-.47,.15,.19,.66);for(let m=0;m<4;m++)z(2,11571797,u*.79,2.4,-.68+m*.137,.085,.12,.085)}else{const u=g?2.82:2.64,m=g?-.42:-.31;z(0,l,.48,u,m,.24,.078,.073);for(let _=0;_<8;_++){const y=_*Math.PI/4;z(2,a,.48+.338*Math.cos(y),u-.146,m+.338*Math.sin(y),.092,.147,.092)}}z(2,i.gun?c:l,0,2,1.39-i.recoil,.29,.55,.29,Math.PI/2)}let v=g?3.72:x?3.68:o?3.24:2.76;z(2,a,0,2,1+v/2-i.recoil,.18,v,.18,Math.PI/2),z(2,l,0,2,1+v-i.recoil,.23,.24,.23,Math.PI/2),z(2,1447446,0,2,1.13+v-i.recoil,.14,.03,.14,Math.PI/2),xt.scale.setScalar(1)}function _E(t,e,n,i){let r=new Map,o=!1,s=!1,a;const l=St.domElement;l.onpointerdown=c=>{window.clearTimeout(a),l.setPointerCapture(c.pointerId),r.set(c.pointerId,c),o=r.size>1,o&&n(),s=!o&&e(c.clientX,c.clientY),!s&&!o&&(a=window.setTimeout(()=>{!o&&r.has(c.pointerId)&&(s=i(c.clientX,c.clientY))},380))},l.onpointermove=c=>{let h=r.get(c.pointerId);if(!h)return;if(s){e(c.clientX,c.clientY),r.set(c.pointerId,c);return}const f=[...r.values()].find(d=>d!==h);if(f){let d=f.clientX,p=f.clientY,g=v=>Math.atan2(v.clientY-p,v.clientX-d),x=v=>Math.max(10,Math.hypot(v.clientY-p,v.clientX-d));gn(g(c)-g(h),x(h)/x(c))}else{if(!o&&Math.hypot(c.clientX-h.clientX,c.clientY-h.clientY)<7)return;o||n(),o=!0,Tt.add(qt(h.clientX,h.clientY).sub(qt(c.clientX,c.clientY))),gn()}r.set(c.pointerId,c)},l.onpointerup=c=>{window.clearTimeout(a),!o&&r.has(c.pointerId)&&(!s||e(c.clientX,c.clientY))&&t(c.clientX,c.clientY),s=!1,n(),r.delete(c.pointerId)},l.onpointercancel=c=>{window.clearTimeout(a),s=!1,n(),r.delete(c.pointerId),o=!0},l.onwheel=c=>gn(0,Math.exp(c.deltaY*.001)),l.oncontextmenu=c=>c.preventDefault(),onresize=()=>x0(),onkeydown=c=>{(c.key=="q"||c.key=="e")&&gn(c.key=="q"?-.15:.15)}}let Yt,jt,Ke=-1,Ze=-1,Nt=-1,tr="sandbags",Dt=!1,ia=!0,sc=!1,We=hm(),ra=0;j0(We);const rg=Zb();let A=new gh(We,0,1,Math.random,!0),oe=[0],Cr=lf(),$o=Tl(),ze=!0,cn=!1,Ri=rg.muted,Ls=rg.quality,Ji=!1;document.body.insertAdjacentHTML("beforeend",'<div id="hud"><div id="slotsPreview"></div><div id="tags"></div><div id="score"></div><div id="fps"></div><button id="pause" aria-label="Пауза"></button><div id="hint"></div><div id="squadsBar"></div><div id="cards"></div><button id="lessonTarget" hidden></button><div id="actions" role="group" aria-label="Приказы выбранному отряду"><div id="maneuvers"><button id="turn" hidden></button><button id="bounds" hidden></button><button id="house" hidden></button><button id="stance" hidden></button><button id="bomb" hidden>По цели</button><button id="antiTank" hidden>ПТ</button><button id="baseBuild" hidden>База</button><button id="engineerTools" hidden>Работы</button><button id="bags" hidden>Мешки · 20 Р</button><button id="fieldRepair" hidden>Помочь ремонту</button></div><button id="reverse" hidden>Назад</button><button id="repair" hidden>Ремонт</button><button id="group">Группа</button><button id="stop">Стоп</button><button id="back">Отход</button></div><section id="menu"></section></div>');const K=t=>document.getElementById(t),sl=K("menu");US();LS(SE,EE);Qb();const Ds=t=>t.vehicle?ot(_e(t),t.vehicle.kind).name:t.atGun?"ПТ-пушка "+zr[_e(t)].name:t.engineer?Am[_e(t)]:t.mortar?"Миномёт "+Em[_e(t)]:t.mg?"ПЛ"+(t.id-4):t.id<4?["А","Б"][t.id%2]:"П"+(t.id-4);function _f(){const t=vf;Ib(Xe(We)),j0(We),vf!==t&&da()}let zl=15;function Ph(){Ji&&A.winner<0&&L0(A,oe,"auto",Cr,$o).catch(()=>{ht="Автосохранение недоступно",Ye=A.time+3})}function ma(){bS(),un=void 0,kl=void 0,et=!1,Ke=-1,Ze=-1,Dt=!1,ia=!0;for(const[o,s]of[["bomb","По цели"],["repair","Ремонт"],["reverse","Назад"],["group","Группа"],["stop","Стоп"],["back","Отход"]])K(o).textContent=s;ze=!0,sl.hidden=!1,sl.setAttribute("aria-labelledby","menuTitle"),sl.innerHTML=`<small id="theatre">РУБЕЖ 1944 · ${A.armies[A.player]===2?"ЕВРОПА":"НОРМАНДИЯ"}</small><h1 id="menuTitle">${A.winner<0?Ji?"Пауза":"Переправа":A.winner===2?"Ничья":A.winner==A.player?"Победа":"Поражение"}</h1><p id="brief">${A.winner<0?"Займите круг у моста. Удерживайте его 90 секунд или уничтожьте врага. Нажмите на стену, чтобы укрыться.":Math.floor(A.time)+" с боя · Выжило "+A.squads.filter(o=>o.team===A.player&&!o.vehicle).flatMap(o=>o.men).filter(o=>o.hp>0).length+(A.supply?" бойцов · Захватов "+A.supply.teams[A.player].captured:" из 10")}</p><p id="mapBrief" hidden></p>${nS(A)}
<div id="setup"><label class="setupField"><span>Режим</span><select id="mode" aria-label="Режим"><option>Пехота и танки</option><option>Только пехота</option><option>Снабжение</option><option>Уничтожение</option><option>Обучение</option><option>Прорыв</option></select></label><label class="setupField"><span>Карта</span><select id="mapSelect" aria-label="Карта"><option value="crossing">Переправа</option><option value="valley">Речная долина</option><option value="forest">Лесной узел</option><option value="farmland">Поля и переправы</option><option value="railway">Железнодорожный район</option><option value="frontier">Широкая долина · 512 м</option><option value="district">Пограничный округ · 640 м</option></select></label><label class="setupField"><span>Армия</span><select id="side" aria-label="Армия"><option>США</option><option>Германия</option><option>СССР</option></select></label><label class="setupField"><span>Сложность</span><select id="level" aria-label="Сложность"><option>Новичок</option><option>Тактик</option><option>Ветеран</option></select></label><label class="setupField" hidden><span>Тема обучения</span><select id="lesson" hidden aria-label="Тема обучения"><option value="infantry">Пехота</option><option value="armor">Танк</option><option value="supply">Снабжение</option><option value="transport">БТР</option><option value="recovery">Восстановление</option></select></label></div>
<div class="menuSettings"><button id="mute">${Ri?"Без звука":"Звук вкл."}</button><label class="setupField"><span>Графика</span><select id="quality"><option>Низкое</option><option>Среднее</option><option>Высокое</option><option>Ультра</option></select></label><button id="help" aria-label="Управление" title="Управление">?</button></div>
<div class="menuActions">${Ji&&A.winner<0?'<button id="resume">Продолжить</button>':""}<button class="gold" id="new">${Ji?"Новый бой":"Начать бой"}</button></div>
<div id="saves">${Ji&&A.winner<0?'<button id="save">Сохранить</button>':""}<button hidden id="manual"></button><button hidden id="auto"></button></div>`,K("help").onclick=Kb,D0(A,oe,Cr,$o,(o,s)=>{A=o,We=A.blocks,ra=A.revision,_f(),hf(),K("cards").replaceChildren(),zt=void 0,rf(s.fog),go=-1,Gs=0,oe=s.selected,Cr=lf(s.groups),$o=Tl(s.reports),Ji=!0,cn=Pt=et=!1,Ye=0,K("group").className="",Tt.set(s.x,0,s.z),gn(s.yaw-_i,s.zoom/$t),ic(),zl=A.time+15,eu()});for(let[o,s]of[["side",A.armies[A.player]],["mode",$b(A)],["level",A.level],["quality",Ls]])K(o).selectedIndex=s;const t=K("mapSelect");t.value=A.worldId;const e=K("mode"),n=K("lesson");n.value=jb(A);const i=K("brief").textContent;function r(){const o=e.selectedIndex===4;if(t.disabled=o,o&&(t.value="crossing"),ME(),n.hidden=!o,K("level").hidden=o,n.parentElement.hidden=!o,K("level").parentElement.hidden=o,A.winner>=0)return;K("theatre").textContent="РУБЕЖ 1944",Ji||(K("menuTitle").textContent=en[t.value].name);const s={recovery:"Пополните неполный отряд и отремонтируйте танк у связанного склада. Пополнение стоит 19 резервов, ремонт — 12 топлива. До конца урока враг удерживает свой берег.",infantry:"Освойте стрельбу с колена и перебежки к стене. Когда будете готовы, отправьте отряд к мосту.",armor:"Освойте разворот лобовой брони, задний ход и прицельный выстрел. До конца урока враг удерживает свой берег.",supply:"Закажите стрелков, дождитесь подкрепления и захватите связанный мост. До окончания урока враг удерживает свой берег.",transport:"Посадите пехоту в подготовленный БТР, перевезите к метке и высадите после остановки. До конца урока враг удерживает свой берег."};K("brief").textContent=o?s[n.value]:e.selectedIndex===5?"Удерживайте переправы и склад. В бою участвуют "+ot(K("side").selectedIndex===2?2:0,"destroyer").name+" и Тигр I.":e.selectedIndex===3?"Уничтожьте все вражеские подразделения. Счётчик врага показывает видимые отряды. Знак «?» отмечает последнюю позицию на 9 секунд.":e.selectedIndex===2?"Захватите переправы и удерживайте свой склад. Перевес по связанным флагам снимает очки противника. Заказывайте войска в штабе.":i;const a=Yb(K("side").selectedIndex,e.selectedIndex,en[t.value].allies);a&&(K("brief").textContent+=" "+a);const l=K("mapBrief");if(l.hidden=t.value==="crossing",t.value!=="crossing"){t.value==="valley"&&(K("brief").textContent=K("brief").textContent.replace("Займите круг у моста.","Займите круг у центрального брода."));const c=en[t.value];l.textContent=c.description??(c.id==="valley"?"144 × 144 м · Два моста, центральный брод и шесть деревень.":"192 × 192 м · Три направления наступления и восемь деревень."),en[t.value].links&&[2,5].includes(e.selectedIndex)&&(K("brief").textContent="Захватывайте арсеналы и топливо. Соединяйте сектора со штабом для получения ресурсов и удерживайте передовые позиции, чтобы снимать очки противника."),en[t.value].river||(K("brief").textContent=K("brief").textContent.replaceAll("переправы","узлы дорог").replaceAll("моста","перекрёстка").replaceAll("мосту","перекрёстку").replaceAll("Мост","Узел"))}[2,5].includes(e.selectedIndex)&&(K("brief").textContent+=" Стройте базу инженерами: казармы → поддержка → танковый парк. У зданий отдельные очереди.")}K("side").onchange=K("level").onchange=r,e.onchange=n.onchange=t.onchange=r,r(),K("mute").onclick=()=>{Ri=!Ri,Ri||Eh(),lp({quality:Ls,muted:Ri}),K("mute").textContent=Ri?"Без звука":"Звук вкл."},K("quality").onchange=()=>{Ls=K("quality").selectedIndex,lp({quality:Ls,muted:Ri}),ac()},K("new").onclick=()=>{hf(),We=yh(e.selectedIndex===4?"crossing":t.value),Ye=0,_f(),ra=0,A=E0(We,K("side").selectedIndex,K("level").selectedIndex,e.selectedIndex,n.value,{baseBuilding:!0}),zl=15,K("cards").replaceChildren(),zt=void 0,rf(),go=-1,Gs=0,oe=[A.player*2],Cr=lf(),$o=Tl(),Ji=!0,cn=!1,Ye=0,Pt=et=!1,K("group").className="",og(A.player),eu()},K("resume")&&(K("resume").onclick=eu)}let Wn=innerWidth,qn=innerHeight;function ac(){Wn=innerWidth,qn=innerHeight;const t=Ls;x0(iS(t,innerWidth,innerHeight,devicePixelRatio),t),ia=!0}function og(t){Tt.set(0,0,(t?-1:1)*(Xe(We).hub-4)),gn(.27+Math.PI*t-_i,46/$t),ic()}function ME(){Ji||(We=yh(K("mode").selectedIndex===4?"crossing":K("mapSelect").value),A=E0(We,K("side").selectedIndex,K("level").selectedIndex,K("mode").selectedIndex,K("lesson").value,{baseBuilding:!0}),ra=A.revision,_f(),oe=[A.player*2],$o=Tl(),rf(),go=-1,al=0,K("cards").replaceChildren(),og(A.player),ia=!0)}function eu(){sc||(cl=0,ul=performance.now(),Nl=performance.now(),Ri||yS(),sl.hidden=!0,ze=!1)}function sg(t){Ke=-1,Ze=-1,Dt=!1,A.armorCourse?.step===0&&t.id===A.armorCourse.unit&&(A.armorCourse.step=1),A.supplyCourse?.step===3&&t.id===A.supplyCourse.unit&&(A.supplyCourse.step=4),A.recoveryCourse?.step===0&&t.id===A.recoveryCourse.infantry&&(A.recoveryCourse.step=1),A.recoveryCourse?.step===4&&t.id===A.recoveryCourse.armor&&(A.recoveryCourse.step=5),A.transportCourse?.step===0&&t.id===A.transportCourse.infantry&&(A.transportCourse.step=1),A.tutorial===0&&!A.armorCourse&&!A.supplyCourse&&!A.transportCourse&&!A.recoveryCourse&&(A.tutorial=1,A.trainee=t.id),Pt=et=!1,cn?oe.includes(t.id)&&oe.length>1?oe=oe.filter(e=>e!=t.id):oe.includes(t.id)||oe.push(t.id):oe=[t.id]}const yE=new G;function Qt(t,e=0){let n=yE.set(t.x,Ie(t.x,t.z)+e,t.z).project(tn);return F((n.x+1)*Wn/2,(1-n.y)*qn/2)}let pi=[],zt,Pp=0,go=-1,al=0,Ip;function ag(){const t=A.side(A.player);A.time>=go&&(Cb(t,We,A.revision)&&(Pp++,er.needsUpdate=!0),go=A.time+.3);const e=A.contacts(A.player),n=eS($o,e,t,We,A.time);pi=[...t,...e],oe=[...new Set(oe.map(M=>A.squads[M].carrier??M))].filter(M=>k(A.squads[M]).length),!oe.length&&t.length&&(oe=[t[0].id],Pt=et=!1);for(const[M,b]of Dp.entries()){const w=R0(A,Cr[M]);if(b.hidden=!cn&&!w.length,b.hidden)continue;const R=(cn?w.length?"↻ ":"+ ":"")+(M+1);b.textContent!==R&&(b.textContent=R),b.title=(cn?"Назначить группу ":"Выбрать группу ")+(M+1),b.classList.toggle("active",w.length===oe.length&&w.every(S=>oe.includes(S)))}(A.time>=al||Ip!==We||A.time<al-.1)&&(kS(We,pi,A.player,A.supply,A.annihilation,A.shells,n,oe,A.revision,Pp),al=A.time+.1,Ip=We);const i=A.armies.map(M=>M===1?"ГЕР":pl[M]);A.annihilation?Dn(K("score"),"<span>"+i[A.player]+"　"+t.length+"</span><small>ОТРЯДЫ</small><span>"+i[1-A.player]+"　видно "+e.length+"</span>"):A.supply||Dn(K("score"),`<span>${i[A.player]}　${Math.ceil(A.score[A.player])}</span><small>${Xe(We).river?"МОСТ":"УЗЕЛ"}　${A.zone==0?"◇":i[A.zone>0?0:1]+" "+Math.round(Math.abs(A.zone)*100)+"%"}</small><span>${Math.ceil(A.score[1-A.player])}　${i[1-A.player]}</span>`);const r=pi.filter(M=>M.team!==A.player).flatMap(k);for(let M of t){let b="s"+M.id;if(!K(b)){let I=document.createElement("button");I.id=b,K("cards").append(I),I.onclick=()=>{if(!ze){if(oe.includes(M.id)&&!cn){let U=Y(M);Tt.set(U.x,0,U.z),gn()}sg(M)}}}let w=K(b),R=M.vehicle?[]:k(M).map(I=>Km(I,M.team,r,We)),S=R.filter(Boolean).length,E=R.filter(I=>I>=.5).length;w.classList.toggle("active",oe.includes(M.id));const L=String(oe.includes(M.id));if(w.getAttribute("aria-pressed")!==L&&w.setAttribute("aria-pressed",L),M.vehicle){const I=M.vehicle,U=[I.tracks?"Ходовая":"",I.engine?"Мотор":"",I.gun?"Орудие":""].filter(Boolean);w.title=U.length?"Повреждения: "+U.join(", ")+". Требуется ремонт.":"",Dn(w,Ds(M)+(I.passenger!=null?" + "+Ds(A.squads[I.passenger]):"")+(M.marchContact?" · Бой":"")+" · "+Math.ceil(M.men[0].hp)+"%"+(I.repair?" · Ремонт":I.traffic?" · Уступает":"")+'<i style="background:linear-gradient(90deg,#91caa2 '+M.men[0].hp+'%,#454b47 0)"></i>'+(U.length?'<small class="spirit faults">'+U.join(" · ")+"</small>":""));continue}Dn(w,Ds(M)+(M.marchContact?" · Бой":"")+"　"+k(M).length+"/"+M.men.length+"　"+(M.house!=null?M.inside?"В доме":"К дому":M.boarding!=null?"Посадка":M.atGun?I2(A,M):M.engineer?Dm(A,M):M.mortar?F2(A,M):M.stress>.5?"Подавлен":M.mg?k(M).length<2?"Один":M.retrieval&&M.setup<dh?"Подбор":M.beltTime>0?"Лента "+Math.ceil(M.beltTime):qf(M)?"Готов":M.setup>0?"Установка":"Перенос":M.bounding?"Рывок":M.morale<.38?"Дух низок":S?E?"Тяж. "+E+(S>E?" + "+(S-E):""):"Лёгк. "+S:k(M).some(I=>I.fatigue>.6)?"Усталость":"Стрелки")+'<i style="background:linear-gradient(90deg,#91caa2 '+k(M).reduce((I,U)=>I+U.hp,0)/M.men.length+'%,#454b47 0)"></i><small class="spirit">Дух '+Math.round(M.morale*100)+"%　Опыт "+M.xp+(rs(M)?" · "+["","I","II"][rs(M)]:"")+"</small>")}for(let M of[...K("cards").children])t.some(b=>"s"+b.id==M.id)||M.remove();Jb(K("cards"),oe);const o=oe.length===1?A.squads[oe[0]]:void 0;(ze||!o?.engineer||o.id!==Nt||cn||et||Dt||Ke>=0||Ze>=0)&&(Nt=-1),jt&&(ze||jt.game!==A||o?.id!==jt.unit||cn||et||Dt||Ke>=0||Ze>=0||Nt>=0)&&(jt=void 0),K("baseBuild").hidden=!A.base||!o?.engineer,K("engineerTools").hidden=!o?.engineer,_h(A,o,ze),Yt&&(ze||Yt.game!==A||o?.id!==Yt.unit)&&(Yt=void 0),Hb(A,Qt),K("maneuvers").classList.toggle("engineer",!!o?.engineer),K("bags").hidden=!o?.engineer||o.boarding!=null||o.house!=null||o.engineer.job?.kind==="repair",K("fieldRepair").hidden=!o?.engineer||o.boarding!=null||o.house!=null||o.engineer.job?.kind==="sandbags",K("bags").textContent=o?.engineer?.job?.kind==="sandbags"?"Отменить мешки":Nt>=0&&tr==="sandbags"?"Отмена":"Мешки · 20 Р",K("fieldRepair").textContent=o?.engineer?.job?.kind==="repair"?"Прервать ремонт":Nt>=0&&tr==="repair"?"Отмена":"Ремонт техники",K("bags").title="Мешки с песком: 20 резервов, до 6 м, 6 укреплений за бой. При отмене резервы возвращаются.",K("fieldRepair").title="Только инженеры чинят технику: два бойца до 6 м, 12 топлива за начало. Вне снабжения тоже можно; Стоп прекращает ремонт.",K("bags").classList.toggle("active",o?.engineer?.job?.kind==="sandbags"||Nt>=0&&tr==="sandbags"),K("fieldRepair").classList.toggle("active",o?.engineer?.job?.kind==="repair"||Nt>=0&&tr==="repair");const s=K("turn");s.classList.toggle("hull",!!o?.vehicle),s.hidden=!o?.vehicle&&(!o?.mg&&!o?.atGun||k(o).length<2||o.boarding!=null||o.house!=null&&!o.inside),(s.hidden||o?.id!==Ke)&&(Ke=-1),s.hidden||(s.textContent=Ke>=0?"Отмена":o?.vehicle?"Корпус":"Сектор"),s.classList.toggle("active",Ke>=0||o?.vehicle?.facing!=null),rS(s.hidden?void 0:o,We,A.revision,Wn,qn);const a=K("antiTank");if(a.hidden=!o||!Vm(A,o),(a.hidden||o?.id!==Ze)&&(Ze=-1),!a.hidden&&o){const M=hh[_e(o)],b=Math.ceil((o.nextAntiTank??0)-A.time),w=Ze>=0?"Отмена":b>0?`ПТ · ${b} с`:"ПТ";a.textContent!==w&&(a.textContent=w),a.title=M+(A.supply?` · ${fh} боеп.`:""),a.setAttribute("aria-label",Ze>=0?"Отменить противотанковый приказ":a.title)}a.classList.toggle("active",Ze>=0);const l=K("stance"),c=K("house");c.hidden=!o||!!o.mortar||!!o.atGun||!!o.engineer?.job||!!o.vehicle||o.boarding!=null||!o.inside&&o.house==null&&!Sm(A,o),!c.hidden&&o&&(c.textContent=o.inside?"Выйти":o.house!=null?"Отмена":"Занять дом"),l.hidden=o?.house!=null||!o||!!o.vehicle||!!o.mortar||!!o.atGun||!!o.engineer?.job||o.boarding!=null,!l.hidden&&o&&(l.textContent=["Поза · авто","С колена","Лёжа "+k(o).filter(M=>M.pose>1.8).length+"/"+k(o).length][o.stance],l.classList.toggle("active",o.stance>0));const h=K("bounds");h.hidden=l.hidden||!o||k(o).length<2,!h.hidden&&o&&(h.textContent=o.bounding?"Вместе":o.byRush?"Отменить":"Перебежки",h.classList.toggle("active",o.byRush||o.bounding));const f=o?.vehicle?.kind==="carrier"||o&&!o.mortar&&!o.atGun&&!o.vehicle&&t.some(M=>M.vehicle?.kind==="carrier"&&M.vehicle.passenger==null);K("bomb").hidden=o?.house!=null||!o?.vehicle&&!o?.mortar&&!f||!!o?.vehicle&&o.vehicle.kind!=="carrier"&&ns(_e(o),o.vehicle.kind);const d=o?.mortar?"Навесной огонь":f?o?.vehicle?.passenger!=null?"Высадить":o?.boarding!=null?"Отмена":"Посадка":"По цели";K("bomb").textContent!==d&&(K("bomb").textContent=d),K("bomb").classList.toggle("ride",!!f&&!o?.vehicle),K("bomb").classList.toggle("active",et||!!o?.vehicle?.aim||!!o?.mortar?.aim),K("bomb").title=o?.mortar?`${Bt.minimum}–${Bt.range} м · ${Bt.ammo} боеп. за мину · только видимая область`:"",K("repair").hidden=!0,K("reverse").hidden=!o?.vehicle;const p=K("repair"),g=!!o?.vehicle?.repair;if(p.classList.toggle("active",g),o?.vehicle){const M=A.supply&&!g?Jl(A,A.player,"repair",o):"",b=A.supply?xn.repair.fuel+" топлива":"Без затрат",w=g?"ремонт":M==="Нужна база или связанный сектор"?"К базе":M==="Ремонт не требуется"?"Не нужен":M==="Не хватает топлива"?"Нет топлива":M?"Недоступен":b,R=g?"Прервать ремонт"+(A.supply?". Топливо не возвращается":""):"Ремонт · "+b+". "+(M||"Машина остановится до завершения ремонта");Dn(p,(g?"Прервать":"Ремонт")+"<small>"+w+"</small>"),p.title=R,p.setAttribute("aria-label",R),p.dataset.unavailable=String(!!M)}if(K("reverse").classList.toggle("active",Pt&&!!o?.vehicle),K("hint").hidden=!!A.supply||ze||A.time>5||qn<450||!!o?.vehicle,K("hint").textContent="Касание — приказ · Удерживайте для проверки укрытия",cS(Wn,qn),A.tutorial>=0&&!ze){Va(F(Wn/2,80),Wn*.8,64);const M=K("lessonTarget");M.hidden||Va(F(parseFloat(M.style.left),parseFloat(M.style.top)),155,60)}if(Dp.some(M=>!M.hidden)){const M=K("squadsBar").getBoundingClientRect();Va(F(M.x+M.width/2,M.y+M.height/2),M.width,M.height)}if(A.shells.some(M=>M.kind==="barrage"))for(const M of["score","pause","openHQ","actions","maneuvers","cards","mini"]){const b=K(M).getBoundingClientRect();b.width&&b.height&&Va(F(b.x+b.width/2,b.y+b.height/2),b.width,b.height)}for(const M of[0,1]){const b=A.shells.find(w=>w.kind==="barrage"&&w.team===M);if(b){const w=Qt(b.from,.6);mS(M,F(w.x,w.z-32))}}for(const M of pi)if(M.vehicle){const b=Y(M);uS(Qt(b,1.2),Math.min(160,qn*3.1/$t))}const x=oe.length===1?A.squads[oe[0]]:void 0,v=x?.team===A.player?P0(x)?.pending:void 0,u=v&&Qt(v.goal),m=u&&u.x>=65&&u.x<=Wn-65&&u.z>=65&&u.z<=qn-80,_=Ze>=0?A.squads[Ze]:void 0,y=_&&!tc(A,_);Dn(K("tags"),(pa.size?[...pi].sort((M,b)=>+!!b.vehicle-+!!M.vehicle):pi).map(M=>{const b=dS(M.id,Qt(Y(M),M.inside?6.5:M.vehicle?3.3:2.25),!!M.vehicle);if(!b)return"";const w=y&&M.vehicle&&Wm(A,_,M);return`<div class="tag ${M.team!=A.player?"enemy":oe.includes(M.id)?"sel":""}${w?" antiTankTarget":""}" style="left:${b.x}px;top:${b.z+13}px">${Ds(M)}　${M.vehicle?Math.ceil(M.men[0].hp)+"%":k(M).length}</div>`}).join("")+n.map(M=>{const b=Qt(M,1.5);if(b.x<16||b.x>Wn-16||b.z<64||b.z>qn-58)return"";const w=Math.min(1,(C0-A.time+M.time)/3);return`<div class="memory ${M.vehicle?"armoured":""}" aria-label="Последняя позиция" style="left:${Math.round(b.x)}px;top:${Math.round(b.z)}px;opacity:${w.toFixed(1)}"><b>?</b></div>`}).join("")+(v&&m?`<div class="tag pendingOrder" style="left:${u.x}px;top:${u.z}px">${v.caption}</div>`:zt&&!v?'<div class="tag" style="left:'+Qt(zt).x+"px;top:"+Qt(zt).z+'px">⌖</div>':""))}let kl,un;function Ih(t){return oe.length===t.length&&t.every((e,n)=>A.squads[oe[n]]===e)}function bE(){const t=K("slotsPreview");if(!un||ze||!Ih(un.squads)||Dt||Ke>=0){un=void 0,Dn(t,"");return}const e=pi.filter(o=>o.team!==A.player).flatMap(k);t.classList.toggle("multiple",un.squads.length>1);const n=Jm(un.squads,un.p,We,e,A.squads);if(Dn(t,n?.map(({dest:o,quality:s,squad:a})=>{const l=Qt(o,.15);return`<i data-unit="${a}" class="${s>=.5?"hard":s?"light":"open"}" style="left:${Math.round(l.x)}px;top:${Math.round(l.z)}px"></i>`}).join("")??""),!n)return"Здесь нельзя построиться";const i=n.filter(o=>o.quality>=.5).length,r=n.filter(o=>o.quality>0&&o.quality<.5).length;return(e.length?"От врага":"С фронта")+" · Тяж. "+i+" · Лёгк. "+r+" · Открыто "+(n.length-i-r)}let Pt=!1,et=!1,ht="",Ye=0;function lg(t){Yt=void 0;const e=A.squads[oe[0]];if(!(ze||oe.length!==1||!e?.engineer)){if(e.engineer.job){fo(A,e),Nt=-1;return}if(Nt===e.id&&tr===t){Nt=-1;return}Dt=et=Pt=!1,Ke=Ze=-1,un=void 0,ug={},tr=t,Nt=e.id,Ye=0}}K("bags").onclick=()=>lg("sandbags");K("fieldRepair").onclick=()=>lg("repair");K("turn").onclick=()=>{ze||(Ze=-1,Dt=et=Pt=!1,Ke=Ke<0?oe[0]:-1,Ye=0)};function SE(){Ke=-1,Ze=-1,Dt=!0,et=Pt=!1}K("antiTank").onclick=()=>{const t=oe.length===1?A.squads[oe[0]]:void 0;if(ze||!t)return;if(Ze===t.id){Ze=-1;return}Ke=-1,Dt=et=Pt=!1,un=void 0;const e=tc(A,t);if(e){ht=e,Ye=A.time+2.5;return}Ze=t.id,Ye=0};K("bomb").onclick=()=>{Ke=-1,Ze=-1,Dt=!1;const t=A.squads[oe[0]];if(!(!t||ze)){if(t.mortar){et=!et,Pt=!1;return}if(!(t.vehicle?.kind==="scout"&&ns(_e(t),"scout"))){if(!t.vehicle||t.vehicle.kind==="carrier"){et=Pt=!1;const e=A.side(A.player).sort((i,r)=>T(Y(i),Y(t))-T(Y(r),Y(t))),n=t.vehicle?t:e.find(i=>i.vehicle?.kind==="carrier"&&i.vehicle.passenger==null);if(!n)return;if(t.boarding!=null){t.boarding=void 0;for(const i of k(t))i.route=[];ht="Посадка отменена"}else if(n.vehicle.passenger!=null){const i=n.vehicle.passenger;ht=ph(A,n),ht||(oe=[i],ht="Отряд высажен")}else{const i=t.vehicle?e.find(r=>!r.vehicle&&!r.atGun&&r.boarding==null&&r.house==null):t;ht=i?$m(A,n,i)||"К машине · "+Ds(i):"Нет свободного отряда"}Ye=A.time+2.5;return}et=!et,Pt=!1}}};K("repair").onclick=()=>{Ke=-1,Ze=-1,Dt=!1;const t=A.squads[oe[0]];if(!(ze||!t?.vehicle)){if(et=!1,A.supply&&!t.vehicle.repair){const e=rn(A,A.player,"repair",t);e&&(ht=e,Ye=A.time+2);return}t.marchContact=void 0,Dr(t),t.vehicle.facing=void 0,t.vehicle.coverMove=void 0,t.vehicle.aim=void 0,t.vehicle.repair=!t.vehicle.repair,t.men[0].route=[],Pt=et=!1}};K("reverse").onclick=()=>{Ke=-1,Ze=-1,Dt=!1,et=!1,Pt=!Pt};function Mf(t,e,n=!1){const i=n?pi.filter(r=>r.team!==A.player&&r.vehicle):pi;return i.find(r=>{let o=bh.get(r.id);return o&&Math.abs(o.x-t)<(r.vehicle?43:25)&&Math.abs(o.z-e)<17})??i.find(r=>[Qt(Y(r),r.vehicle?3.6:2.6),...k(r).map(o=>Qt(o,1))].some(o=>T(F(t,e),o)<22))}function EE(t){Yt=void 0;const e=oe.length===1?A.squads[oe[0]]:void 0,n=e?.engineer&&!e.engineer.job&&!e.engineer.work&&e.engineer.building==null?e:A.side(A.player).find(s=>s.engineer&&!s.engineer.job&&!s.engineer.work&&s.engineer.building==null);if(!n){ht="Нужны свободные инженеры. Их можно заказать в штабе.",Ye=A.time+4,document.getElementById("why").textContent=ht;return}oe=[n.id],jt={kind:t,unit:n.id,game:A},Nt=-1,Ke=-1,Ze=-1,Dt=et=Pt=cn=!1,K("hq").hidden=!0;const i=ch(A,A.player,t)??Y(n);Tt.set(i.x,0,i.z),gn(0,38/$t),ic(),ht="Площадка сбоку у базы · до 26 м · Удерживайте для контура · Стоп — отмена.",Ye=A.time+3600;const r=jt,o=[Tt.x,Tt.z,_i,$t].join();requestAnimationFrame(()=>{ze||jt!==r||Ci||[Tt.x,Tt.z,_i,$t].join()!==o||(ag(),K("hint").hidden=!1,K("hint").classList.add("direction"),K("hint").textContent=ht,Ub(i,si[t],Qt))})}K("baseBuild").onclick=()=>Mh(A,"barracks");Gb(t=>{const e=oe.length===1?A.squads[oe[0]]:void 0;if(ze||!e?.engineer)return;let n;t==="sweeper"||t==="flamer"?n=l0(A,e,t):t==="detonate"?n=xb(A,A.player):(Yt={game:A,unit:e.id,action:t},jt=void 0,Nt=-1,Ke=Ze=-1,Dt=et=Pt=cn=!1,ht=t in Sn?"Удерживайте для выбора по контуру · Касание — приказ · Стоп — отмена.":"Укажите цель на карте. Стоп — отмена.",Ye=A.time+3600),n!=null&&(ht=n||"Выполнено",Ye=A.time+4),K("engineerPanel").hidden=!0},()=>K("stop").click());K("engineerTools").onclick=()=>{Ye=0,Yt=void 0,jt=void 0,Nt=-1,Ke=Ze=-1,Dt=et=Pt=cn=!1,K("engineerPanel").hidden=!K("engineerPanel").hidden,_h(A,oe.length===1?A.squads[oe[0]]:void 0,ze)};function cg(t,e){if(!ze&&Yt){const s=A.squads[Yt.unit],a=Yt.action,l=qt(t,e);let c="";if(a in Sn)c=vb(A,s,a,l);else if(["smoke","volley","aid"].includes(a)){const h=A.squads.filter(f=>k(f).length).sort((f,d)=>T(Y(f),l)-T(Y(d),l))[0];c=_b(A,s,a,l,h&&T(Y(h),l)<5?h.id:void 0)}else if(a==="disarm"){const h=A.fieldEngineering?.devices.filter(f=>f.active&&f.revealed&1<<A.player).sort((f,d)=>T(f,l)-T(d,l))[0];c=h&&T(h,l)<4?Fs(A,s,"disarm",h.id):"Укажите обнаруженную мину"}else if(a==="salvage"||a==="recrew"){const h=A.squads.filter(f=>!k(f).length).sort((f,d)=>T(f.men[0],l)-T(d.men[0],l))[0];c=h&&T(h.men[0],l)<6?Fs(A,s,a,h.id):"Укажите брошенный объект"}else{const h=We.map((f,d)=>({b:f,i:d})).filter(f=>f.b.hp>0).sort((f,d)=>T(f.b,l)-T(d.b,l))[0];c=!h||T(h.b,l)>6?"Укажите здание или ограду":a.startsWith("upgrade:")?Sb(A,A.player,h.i,a.slice(8)):Fs(A,s,a,h.i)}ht=c||"Инженеры выполняют приказ",Ye=A.time+5,c||(Yt=void 0);return}if(!ze&&jt){const s=qt(t,e),a=Om(A,A.squads[jt.unit],jt.kind,s);ht=a||"Стройка началась. Стоп — приостановить; продолжение и отмена — в здании.",a||(jt=void 0),Ye=A.time+(a?20:4);return}if(un){const{squads:s,p:a}=un;!ze&&Ih(s)&&Jm(s,a,We,[],A.squads)&&(ip(s,a,We,A.squads),zt=a,Ye=0);return}if(ze)return;if(Nt>=0){const s=A.squads[Nt];if(Nt=-1,tr==="sandbags")ht=Im(A,s,qt(t,e))||"Мешки: работа началась";else{const a=Mf(t,e);ht=a?rh(A,s,A.squads[a.id]):"Выберите свою повреждённую машину"}Ye=A.time+3;return}if(Ke>=0){const s=A.squads[Ke];if(Ke=-1,Ze=-1,s.vehicle){S2(s,qt(t,e))?(Wc(A,s.id,"hull",qt(t,e)),zt=void 0,ht="Разворот корпуса"):ht="Укажите точку дальше от машины",Ye=A.time+1.5;return}if(s.atGun?$f(s,qt(t,e)):ml(s,qt(t,e))){s.marchContact=void 0,bn(s);for(const a of k(s))a.route=[];s.goal=Y(s),s.target=-1,zt=void 0}else ht=s.inside?"Выберите направление перед окном":"Укажите точку дальше от расчёта",Ye=A.time+2;return}if(Dt){const s=qt(t,e);Ke=-1,Ze=-1,Dt=!1,ht=rn(A,A.player,"barrage",void 0,F(s.x,s.z))||"Батарея открывает огонь",Ye=A.time+2;return}if(et&&oe.length===1&&(A.squads[oe[0]].vehicle||A.squads[oe[0]].mortar)){const s=A.squads[oe[0]];if(et=!1,s.mortar){ht=Ku(A,s,qt(t,e))||"Миномёт: огонь по области · Стоп для прекращения",zt=s.mortar.aim,Ye=A.time+3;return}y2(s,qt(t,e),We)?(zt=s.vehicle.aim,Wc(A,s.id,"fire",qt(t,e))):(ht="Цель вне допустимой дальности",Ye=A.time+2);return}const n=Mf(t,e,Ze>=0);if(Ze>=0){const s=A.squads[Ze],a=n&&A.squads[n.id],l=qm(A,s,a);l||(Ze=-1),ht=l||`${hh[_e(s)]} · ${a?.vehicle?.engine?"двигатель повреждён":"машина поражена"}`,Ye=A.time+2.5;return}if(n?.team===A.player){sg(n);return}let i=qt(t,e);if(Math.max(Math.abs(i.x),Math.abs(i.z))>Xe(We).bound)return;if(!n&&A.base&&!cn){const s=A.base.facilities.find(a=>a.team===A.player&&$n(A,a)&&Mi(i,We[a.block],1.2));if(s){Mh(A,s.kind);return}}if(!n&&oe.length===1){const s=A.squads[oe[0]],a=We.find(l=>l.kind==="house"&&l.hp>0&&Mi(i,l));if(a&&!s.vehicle&&s.house==null){ht=Zf(A,s,a)||"К боковому входу",zt=s.goal,Ye=A.time+2;return}}const r=oe.map(s=>A.squads[s]);if(!n&&A.tutorial<0&&r.length>1&&r.some(s=>s.vehicle)){zt=F(i.x,i.z);const s=A0(r,zt,We,A.squads);Pt=et=!1,s?(ht="Машинам тесно. Выберите другую точку",Ye=A.time+2.5):Ye=0;return}if(!n&&A.tutorial<0&&mh(r)){zt=F(i.x,i.z),ip(r,zt,We,A.squads),Pt=et=!1,Ye=0;return}const o=A.tutorial<0?ha(r,A.squads):[];for(let[s,a]of oe.entries()){let l=A.squads[a];if(n){if(l.atGun){ht=P2(A,l,A.squads[n.id])||"ПТ-пушка: приоритетная цель",Ye=A.time+2;continue}if(fo(A,l),l.mortar){ht=Ku(A,l,Y(n))||"Миномёт: огонь по области",Ye=A.time+2;continue}if(l.marchContact=void 0,l.vehicle&&(Dr(l),l.vehicle.repair=!1,l.vehicle.facing=void 0,l.vehicle.coverMove=void 0,l.vehicle.aim=void 0),bn(l),l.target=n.id,l.mg&&!n.vehicle&&k(l).length>=2){const c=Ur(l),h=k(n).find(f=>T(c,f)<Zl.range&&st(c,f,We));if(h&&ml(l,h)){k(l).forEach(f=>f.route=[]),l.goal=Y(l);continue}}T(Y(l),Y(n))<(l.vehicle?ot(_e(l),l.vehicle.kind).range-.5:n.vehicle?8:16)?k(l).forEach(c=>c.route=[]):(ct(l,Y(n),We,!1,o),l.target=n.id)}else{if(A.tutorial<=1&&A.tutorial>=0&&!A.armorCourse&&!A.supplyCourse&&!A.transportCourse&&!A.recoveryCourse){const c=A.player?-1:1;l.byRush&&T(i,F(-6*c,6*c))<3.8?(A.tutorial=1,A.lesson=2,A.trainee=l.id):A.tutorial=2}Ye=0,zt=F(i.x,i.z),ct(l,F(i.x+3*s,i.z),We,l.byRush,o),l.vehicle&&(l.vehicle.reverse=Pt,Pt&&Wc(A,l.id,"reverse",i))}}Pt=et=!1}let Sr,tu=!1,Ci,ug={};function ll(){if(ze||oe.length!==1)return;const t=A.squads[oe[0]];if(t?.engineer){if(jt?.game===A&&jt.unit===t.id)return{s:t,token:jt,kind:{base:jt.kind}};if(Yt?.game===A&&Yt.unit===t.id&&Yt.action in Sn)return{s:t,token:Yt,kind:{field:Yt.action}};if(Nt===t.id&&tr==="sandbags")return{s:t,token:ug,kind:{sandbags:!0}}}}let No,nu=-1/0,Lp;function wE(){const t=ll();return(!t||t.token!==Ci?.token)&&(Sr=void 0),!Sr||!t?No=void 0:(!No||Lp!==t.token||No.x!==Sr.x||No.z!==Sr.z||A.time-nu>=.25||A.time<nu)&&(No=zb(A,t.s,t.kind,Sr),nu=A.time,Lp=t.token),kb(No,Qt)}_E((t,e)=>{Ci&&ll()?.token!==Ci.token||cg(t,e)},(t,e)=>{const n=ll();if(Ci&&n?.token!==Ci.token)return!1;if(n){Ci=n;const r=qt(t,e);return Sr=F(r.x,r.z),tu}if(un){if(ze||!Ih(un.squads)||Dt||Nt>=0||jt||Yt||Ze>=0||Ke>=0)return!1;const r=qt(t,e);return un.p=F(r.x,r.z),!0}if(ze||oe.length!==1||!A.squads[oe[0]]?.vehicle&&!A.squads[oe[0]]?.mortar&&!A.squads[oe[0]]?.atGun||!et&&Ke!==oe[0])return!1;const i=qt(t,e);return kl=F(i.x,i.z),!0},()=>{Sr=void 0,tu=!1,Ci=void 0,kl=void 0,un=void 0},(t,e)=>{const n=ll();if(Ci&&n?.token!==Ci.token)return!1;if(n){tu=!0;const o=qt(t,e);return Sr=F(o.x,o.z),!0}const i=oe.map(o=>A.squads[o]);if(ze||A.tutorial>=0||Dt||Nt>=0||jt||Yt||Ze>=0||Ke>=0||!mh(i)||Mf(t,e))return!1;const r=qt(t,e);return We.some(o=>o.hp>0&&o.kind==="house"&&Mi(r,o))?!1:(un={squads:i,p:F(r.x,r.z)},!0)});K("house").onclick=()=>{Nt=-1,Ke=-1,Ze=-1;const t=A.squads[oe[0]];if(ze||!t||t.vehicle||oe.length!==1)return;if(t.house!=null){os(t,We);return}const e=Sm(A,t);e&&(ht=Zf(A,t,e)||"К боковому входу",Ye=A.time+2,zt=t.goal)};K("bounds").onclick=()=>{const t=A.squads[oe[0]];if(!(ze||!t||t.vehicle||oe.length!==1)){if(Ke=-1,Ze=-1,Dt=!1,t.bounding){bn(t);return}t.byRush=!t.byRush,t.marchContact&&(t.marchContact.rush=t.byRush,t.marchContact.bounds=t.byRush),t.byRush||(Ye=0),t.byRush&&A.tutorial<0&&(ht="Укажите цель перебежек",Ye=A.time+2)}};K("stance").onclick=()=>{Nt=-1,Ke=-1,Ze=-1;const t=A.squads[oe[0]];ze||!t||t.vehicle||oe.length!==1||(t.stance=(t.stance+1)%3)};function fg(t,e){if(ze||A.winner>=0)return;const n=R0(A,e?oe:Cr[t]);if(n.length){if(e)Cr[t]=n,ht="Группа "+(t+1)+" сохранена",Ye=A.time+2;else{if(n.length===oe.length&&n.every(i=>oe.includes(i))){const i=n.map(r=>Y(A.squads[r]));Tt.set(i.reduce((r,o)=>r+o.x,0)/n.length,0,i.reduce((r,o)=>r+o.z,0)/n.length),gn()}oe=n,Ye=0}Ke=-1,Ze=-1,Dt=Pt=et=cn=!1,K("group").classList.remove("active")}}const Dp=Cr.map((t,e)=>{const n=document.createElement("button");return n.id="squadKey"+(e+1),n.hidden=!0,n.onclick=()=>fg(e,cn),K("squadsBar").append(n),n});addEventListener("keydown",t=>{ze||t.repeat||t.altKey||t.metaKey||t.shiftKey||!/^[123]$/.test(t.key)||(t.preventDefault(),fg(Number(t.key)-1,t.ctrlKey))});K("group").onclick=()=>{Ke=-1,Ze=-1,Dt=!1,ze||(cn=!cn,Pt=et=!1,ht="Выберите отряды и номер · ↻ заменить",Ye=cn?A.time+4:0,K("group").classList.toggle("active",cn))};K("stop").onclick=()=>{if(Yt){Yt=void 0,Ye=0;return}if(jt){jt=void 0,Ye=0;return}if(un){un=void 0;return}if(Dt||et||Ke>=0||Ze>=0||Nt>=0){Nt=-1,et=!1,Ke=-1,Ze=-1,Dt=!1;return}if(!ze)for(let t of oe){zt=void 0,A.squads[t].inside||os(A.squads[t],We),A.squads[t].retrieval&&yi(A.squads[t]),wm(A.squads[t]),fo(A,A.squads[t]),A.squads[t].atGun&&(A.squads[t].atGun.setup=0),A.squads[t].marchContact=void 0,bn(A.squads[t]),A.squads[t].boarding=void 0,A.squads[t].target=-1,et=Pt=!1;const e=A.squads[t].vehicle;e&&(Dr(A.squads[t]),e.facing=void 0,e.coverMove=void 0,e.aim=void 0,e.repair=!1),k(A.squads[t]).forEach(n=>n.route=[])}};K("back").onclick=()=>{if(ze)return;Ke=-1,Ze=-1,Dt=et=Pt=!1,un=void 0,Ye=0;const t=oe.map(n=>A.squads[n]),e=(A.player?-1:1)*(Xe(We).base-5);if(A.tutorial<0&&t.length>1&&t.some(n=>n.vehicle)){zt=F(0,e),A0(t,zt,We,A.squads,!0)&&(ht="Часть техники ждёт свободного места",Ye=A.time+2.5);return}for(const n of t)ct(n,F(n.id%2*4,e),We),n.forceMarch=!0};K("pause").onclick=()=>{ze||ma()};function Lh(){ze||(Th([],!0,[],[],A.time),Ph(),ma())}document.addEventListener("visibilitychange",()=>{document.hidden&&Lh()});document.addEventListener("freeze",Lh);window.addEventListener("pagehide",Lh);St.domElement.addEventListener("webglcontextlost",t=>{t.preventDefault(),sc=!0,ze||(Ph(),ma()),Th([],!0,[],[],A.time)});St.domElement.addEventListener("webglcontextrestored",()=>{sc=!1,da(),er.needsUpdate=!0,go=-1,ac()});onresize=ac;ac();ma();Ri||Eh();let Nl=performance.now(),Gs=0,cl=0,ul=Nl,iu;function wi(t){const e=t?K(t):void 0;e!==iu&&(iu?.classList.remove("lessonFocus"),e?.classList.add("lessonFocus"),iu=e,t?.startsWith("buy-")&&e?.scrollIntoView({block:"center"}))}function TE(){const t=K("lessonTarget");t.hidden=!0;const e=K("hint");if(e.classList.toggle("practice",A.tutorial>=0),K("hqLesson").hidden=!0,(ze||!A.supplyCourse&&!A.transportCourse&&!A.recoveryCourse)&&wi(),ze||A.tutorial<0)return;e.hidden=!1;const n=A.squads[oe[0]],i=A.player?-1:1,r=A.recoveryCourse;if(r){const l=r,c=A.squads[l.infantry],h=A.squads[l.armor],f=K("hq");if(l.step<9&&(!c.men.some(g=>g.hp>0)||!k(h).length)){wi(),e.textContent="Учебное подразделение потеряно. Начните новый урок через паузу.";return}const d=l.step<=3?c:h,p=oe.length===1&&n?.id===d.id;if(e.textContent=["1 / 6　Выберите выделенный неполный отряд","2 / 6　Нажмите «К складу», чтобы подвести стрелков","2 / 6　Дождитесь прибытия стрелков к складу","3 / 6　Откройте штаб. «Пополнение +1» стоит 19 резервов.","4 / 6　Выберите выделенную карточку повреждённого танка","4 / 6　Нажмите «К складу», чтобы подвести танк","4 / 6　Дождитесь прибытия и остановки танка","5 / 6　Откройте штаб → «Назначить инженеров». Цена: 12 топлива.","5 / 6　Дождитесь ремонта · "+Math.ceil(h.men[0].hp)+"%","6 / 6　Урок пройден. Отряд пополнен, танк исправен. Удерживайте связь со складом."][l.step],l.step===4&&(f.hidden=!0),l.step===0||l.step===4||l.step<9&&!p){f.hidden=!0,wi("s"+d.id),l.step>0&&l.step!==4&&(e.textContent=d===c?"Выберите выделенный неполный отряд":"Выберите выделенную карточку танка");return}if(wi(l.step===3?f.hidden?"openHQ":"buy-replace":l.step===7?"buy-repair":void 0),l.step===3&&!f.hidden&&(K("hqLesson").hidden=!1,K("hqLesson").textContent=e.textContent,e.hidden=!0),(l.step===1||l.step===5)&&f.hidden){const g=_l(A,l.step===1?"infantry":"armor"),x=Qt(g,.6);t.hidden=!1,t.classList.remove("wallTarget"),t.textContent="К складу",t.style.left=Math.max(70,Math.min(Wn-90,x.x))+"px",t.style.top=Math.max(119,Math.min(qn-184,x.z))+"px",t.onclick=()=>{ze||oe.length!==1||oe[0]!==d.id||(ct(d,g,We),zt=g,Tt.set(g.x,0,g.z+4*i),gn())}}return}const o=A.transportCourse;if(o){const l=A.squads[o.infantry],c=A.squads[o.carrier];if(!l.men.some(d=>d.hp>0)||!k(c).length){wi(),e.textContent="Учебный отряд или БТР потерян. Начните новый урок через паузу.";return}if(o.step<6&&c.vehicle.passenger!=null&&c.vehicle.passenger!==l.id){const d=oe.length===1&&n?.id===c.id;wi(d?"bomb":"s"+c.id),e.textContent=d?"Высадите другой отряд, чтобы освободить учебный БТР":"Выберите учебный БТР. В нём другой отряд.";return}const h=o.step<=2?l:c,f=oe.length===1&&n?.id===h.id;if(wi(o.step===0||!f&&o.step<6?"s"+h.id:o.step===1||o.step===5?"bomb":void 0),e.textContent=["1 / 5　Выберите выделенную карточку стрелков","2 / 5　Нажмите «Посадка». Отряд подойдёт к БТР.","2 / 5　Дождитесь посадки. «Отмена» прерывает её.","3 / 5　Нажмите метку «Позиция» для перевозки","3 / 5　Дождитесь прибытия и остановки БТР","4 / 5　Нажмите «Высадить»","5 / 5　Урок пройден. Пехота высажена. Продолжайте бой за мост."][o.step],o.step>0&&o.step<6&&!f){e.textContent=h===c?"Выберите выделенную карточку БТР":"Выберите выделенную карточку стрелков";return}if(o.step===3&&f){const d=Xm(A),p=Qt(d);t.hidden=!1,t.classList.remove("wallTarget"),t.textContent="Позиция",t.style.left=Math.max(70,Math.min(Wn-90,p.x))+"px",t.style.top=Math.max(119,Math.min(qn-184,p.z))+"px",t.onclick=()=>{ze||oe.length!==1||oe[0]!==c.id||(ct(c,d,We),zt=d,Tt.set(d.x,0,d.z+4*i),gn())}}return}const s=A.supplyCourse;if(s){const l=s,c=K("hq");if(l.step===0&&!c.hidden&&(l.step=1),wi(l.step===0||l.step===1&&c.hidden?"openHQ":l.step===1?"buy-infantry":l.step===3?"s"+l.unit:void 0),e.textContent=["1 / 6　Откройте выделенный «Штаб»","2 / 6　Закажите «Стрелки» за 115 резервов","3 / 6　Дождитесь производства. Резервы уже списаны.","4 / 6　Выберите выделенную карточку подкрепления","5 / 6　Нажмите «Мост», чтобы отправить подкрепление","5 / 6　Войдите в круг и дождитесь захвата моста","6 / 6　Мост связан со складом. Наблюдайте за очками врага.","6 / 6　Урок пройден. Связанные флаги дают доход и снимают очки. Удерживайте склад."][l.step],!c.hidden&&l.step<=2){const h=K("hqLesson");h.hidden=!1,h.textContent=e.textContent,e.hidden=!0}if(l.step===1&&c.hidden&&(e.textContent="2 / 6　Откройте штаб и закажите «Стрелки»"),l.step===3&&(c.hidden=!0),l.step>=3&&l.step<7&&!k(A.squads[l.unit]).length){wi(),e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";return}if(l.step>=4&&l.step<=5){const h=A.squads[l.unit];if(!h||!k(h).length)e.textContent="Подкрепление потеряно. Начните новый урок через паузу.";else if(oe.length!==1||n?.id!==l.unit)wi("s"+l.unit),e.textContent="Выберите карточку учебного подкрепления";else if(c.hidden){const f=A.supply.nodes[3],d=Qt(f,.6);t.hidden=!1,t.classList.remove("wallTarget"),t.textContent="Мост",t.style.left=Math.max(70,Math.min(Wn-90,d.x))+"px",t.style.top=Math.max(119,Math.min(qn-184,d.z))+"px",t.onclick=()=>{ze||oe.length!==1||oe[0]!==l.unit||(ct(h,f,We),zt=f,Tt.set(f.x,0,f.z+4*i),gn())}}}return}const a=A.armorCourse;if(a&&a.step<7){if(A.squads[a.unit].men[0].hp<=0){e.textContent="Учебный танк потерян. Начните новый урок через паузу.";return}if(a.step===0||oe.length!==1||n?.id!==a.unit){e.textContent="1 / 5　Выберите карточку танка";return}e.textContent=["","2 / 5　Нажмите «Корпус», затем метку «Направление»","2 / 5　Дождитесь разворота лобовой брони","3 / 5　Нажмите «Назад», затем метку «Позиция»","3 / 5　Танк отходит, сохраняя лоб к угрозе","4 / 5　Нажмите «По цели», затем метку «Мишень»","4 / 5　Дождитесь поворота башни и выстрела"][a.step];const c=a.step===1&&Ke===a.unit?"hull":a.step===3&&Pt?"reverse":a.step===5&&et?"fire":void 0;if(c){const h=Ns(A,c),f=Qt(h);t.hidden=!1,t.classList.remove("wallTarget"),t.textContent=c==="hull"?"Направление":c==="reverse"?"Позиция":"Мишень",t.style.left=Math.max(70,Math.min(Wn-90,f.x))+"px",t.style.top=Math.max(119,Math.min(qn-184,f.z))+"px",t.onclick=()=>{if(ze||oe.length!==1||oe[0]!==a.unit)return;const d=Qt(h);cg(d.x,d.z)}}return}if(a?.step===7){e.textContent="5 / 5　Урок пройден. Подведите пехоту и танк к мосту.";return}if(A.tutorial===1&&n){if(n.house!=null)e.textContent="Выйдите из дома, чтобы продолжить";else if(oe.length!==1||k(n).length<2)e.textContent="Выберите один полный отряд";else{const l=F(-6*i,6*i);n.id!==A.trainee&&(A.trainee=n.id,A.lesson=0),A.lesson===0&&n.stance===1&&(A.lesson=1),A.lesson===2&&T(Y(n),l)<2.7&&!n.bounding&&(A.lesson=3);const c=A.lesson===3?4:A.lesson===2?3:n.byRush?2:A.lesson?1:0;if(e.textContent=["2 / 6　Нажмите «Поза · авто», чтобы встать на колено","3 / 6　Нажмите «Перебежки»","4 / 6　Нажмите метку «Стена»","4 / 6　Одна группа бежит, вторая прикрывает","5 / 6　За стеной есть защита. Нажмите «Мост»"][c],A.lesson===2&&!n.bounding&&T(Y(n),l)>=2.7&&(A.lesson=1),c===2||c===4){const h=c===2?l:F(0,0),f=Qt(h,.6);t.hidden=!1,t.classList.toggle("wallTarget",c===2),t.textContent=c===2?"Стена":"Мост",t.style.left=Math.max(50,Math.min(Wn-76,f.x+(c===2?84:0)))+"px",t.style.top=Math.max(119,Math.min(qn-184,f.z))+"px",t.onclick=()=>{ze||(ct(n,h,We,c===2),zt=h,c===2?A.lesson=2:A.tutorial=2,Tt.set(h.x,0,h.z+4*i),gn())}}}return}e.textContent=A.tutorial===0?"1 / 6　Выберите карточку стрелков":A.tutorial===2?"6 / 6　Войдите в круг у моста":"Удерживайте мост. Подведите второй отряд."}const Kr=new URLSearchParams(location.search).has("profile"),yf=[];Kr&&Object.assign(window,{frameCosts:yf});let Up=!0,zp=!1;function bf(t){if(sc||ze&&!ia&&!zp&&!Lb()){requestAnimationFrame(bf);return}const e=Kr?performance.now():0;for(ia=!1,ze||(Gs+=Math.max(0,Math.min(.5,(t-Nl)/1e3))),Nl=t;Gs>=.05;)A.step(),Gs-=.05;!ze&&A.time>=zl&&(zl=A.time+15,Ph()),A.winner>=0&&!ze&&ma(),zt&&!oe.some(p=>A.squads[p].vehicle?.aim||A.squads[p].mortar?.aim||A.squads[p].vehicle?.traffic||A.squads[p].marchContact||k(A.squads[p]).some(g=>g.route.length))&&(zt=void 0);const n=Kr?performance.now():0;let i=-1;A.revision!==ra&&(da(xf(We)),ra=A.revision,Kr&&(i=performance.now()-n),go=-1),AS(A.craters),ag(),DS(A,oe,Qt,ze),TE();const r=tS(!ze&&oe.length===1&&(et||Ke===oe[0])?A.squads[oe[0]]:void 0,et,kl,We,Qt,A),o=bE(),s=wE();K("hint").classList.toggle("direction",Ke>=0||Ze>=0||Nt>=0||!!jt||!!Yt||et||!!o),!ze&&Nt>=0?(K("hint").hidden=!1,K("hint").textContent=tr==="sandbags"?"Мешки · до 6 м · 20 резервов · Удерживайте для контура · Стоп — отмена":"Коснитесь своей повреждённой машины · до 6 м · 12 топлива"):!ze&&Ke>=0?(K("hint").hidden=!1,K("hint").textContent=A.squads[Ke].vehicle?"Укажите направление лобовой брони":A.squads[Ke].atGun?`Сектор ПТ-пушки · 90° / ${zr[_e(A.squads[Ke])].range} м`:"Коснитесь карты для поворота · 90° / 23 м"):!ze&&Ze>=0?(K("hint").hidden=!1,K("hint").textContent=A.time<Ye?ht:`${hh[_e(A.squads[Ze])]} · выберите машину в пределах ${Gm} м`):!ze&&(Dt||et||A.time<Ye)&&(K("hint").hidden=!1,K("hint").textContent=Dt?"Укажите видимую точку · Стоп для отмены":et?A.squads[oe[0]]?.mortar?`Видимая область · ${Bt.minimum}–${Bt.range} м · ${Bt.ammo} боеп. за мину`:"Ведите прицел · 3–"+ot(A.squads[oe[0]]?.army??A.armies[A.player],A.squads[oe[0]]?.vehicle?.kind).range+" м":ht),s&&(K("hint").hidden=!1,K("hint").textContent=s),r&&(K("hint").textContent=r),o&&(K("hint").hidden=!1,K("hint").textContent=o);const a=Kr?performance.now():0,l=A.side(A.player),c=A.squads.filter(p=>p.vehicle&&!k(p).length&&(p.team===A.player||fn(p.men[0],l,We))),h=c.length?[...pi,...c]:pi;vE(h,oe),Th(A.shots.filter(p=>fn(p.from,l,We)),Ri||ze,A.shells.filter(p=>p.kind==="barrage"||fn(p.from,l,We)),h,A.time);const f=Kr?performance.now():0,d=Db();zp=d,Up&&(Up=!1,window.dispatchEvent(new Event("game-ready"))),Kr&&!ze&&yf.length<1e3&&yf.push([n-e,a-n,f-a,performance.now()-f,i,A.time,t,Number(d),Number(of)]),cl++,t-ul>=1500&&(K("fps").textContent=(cl*1e3/(t-ul)).toFixed(1)+" кадр/с",cl=0,ul=t),requestAnimationFrame(bf)}requestAnimationFrame(bf);(location.protocol==="https:"||location.hostname==="localhost")&&"serviceWorker"in navigator&&!document.querySelector('script[src*="@vite/client"]')&&navigator.serviceWorker.register("./sw.js").catch(t=>console.warn("Автономная загрузка",t));
