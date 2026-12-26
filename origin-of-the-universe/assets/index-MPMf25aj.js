(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var si=1e3,nd=1001,gm=1002,_m=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,j=1033,ee=33776,M=33777,N=33778,te=33779,ne=35840,P=35841,F=35842,re=35843,I=36196,ie=37492,L=37496,ae=37488,oe=37489,se=37490,ce=37491,le=37808,ue=37809,de=37810,fe=37811,pe=37812,me=37813,he=37814,ge=37815,_e=37816,et=37817,tt=37818,nt=37819,rt=37820,it=37821,at=36492,ot=36494,st=36495,ct=36283,lt=36284,ut=36285,dt=36286,ft=2300,pt=2301,mt=2302,ht=2303,R=2400,gt=2401,_t=2402,en=3200,tn=`srgb`,z=`srgb-linear`,nn=`linear`,B=`srgb`,V=7680,rn=35044,an=2e3;function on(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var sn={};function cn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ln(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=ln(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=ln(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function un(...e){let t=e.join(` `);t in sn||(sn[t]=!0,H(...e))}var dn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},fn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),mn=Math.PI/180,hn=180/Math.PI;function gn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pn[e&255]+pn[e>>8&255]+pn[e>>16&255]+pn[e>>24&255]+`-`+pn[t&255]+pn[t>>8&255]+`-`+pn[t>>16&15|64]+pn[t>>24&255]+`-`+pn[n&63|128]+pn[n>>8&255]+`-`+pn[n>>16&255]+pn[n>>24&255]+pn[r&255]+pn[r>>8&255]+pn[r>>16&255]+pn[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function _n(e,t,n){return(1-n)*e+n*t}function er(e){return 2**Math.floor(Math.log2(e))}function tr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function nr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function rr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=tr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ir=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},K=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(or.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(or.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ar.copy(this).projectOnVector(e),this.sub(ar)}reflect(e){return this.sub(ar.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ar=new K,or=new ir,q=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return un(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(sr.makeScale(e,t)),this}rotate(e){return un(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(sr.makeRotation(-e)),this}translate(e,t){return un(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(sr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sr=new q,cr=new q().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),lr=new q().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),ur=function(){let e={enabled:!0,workingColorSpace:z,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=dr(e.r),e.g=dr(e.g),e.b=dr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=fr(e.r),e.g=fr(e.g),e.b=fr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?nn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[z]:{primaries:t,whitePoint:r,transfer:nn,toXYZ:cr,fromXYZ:lr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:t,whitePoint:r,transfer:B,toXYZ:cr,fromXYZ:lr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),e}();function dr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function fr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var pr,mr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{pr===void 0&&(pr=on(`canvas`)),pr.width=e.width,pr.height=e.height;let t=pr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=pr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=on(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=dr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(dr(t[e]/255)*255):t[e]=dr(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},hr=0,gr=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=gn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(_r(r[t].image)):e.push(_r(r[t]))}else e=_r(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function _r(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?mr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var ei=0,ti=new K,ni=class e extends fn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=nd,i=nd,a=o,s=c,u=w,d=l,f=e.DEFAULT_ANISOTROPY,p=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ei++}),this.uuid=gn(),this.name=``,this.source=new gr(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=s,this.anisotropy=f,this.format=u,this.internalFormat=null,this.type=d,this.offset=new G(0,0),this.repeat=new G(1,1),this.center=new G(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new q,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=p,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ti).x}get height(){return this.source.getSize(ti).y}get depth(){return this.source.getSize(ti).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x-=Math.floor(e.x);break;case nd:e.x=e.x<0?0:1;break;case gm:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y-=Math.floor(e.y);break;case nd:e.y=e.y<0?0:1;break;case gm:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ni.DEFAULT_IMAGE=null,ni.DEFAULT_MAPPING=300,ni.DEFAULT_ANISOTROPY=1;var ri=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=W(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ii=class extends fn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ri(0,0,e,t),this.scissorTest=!1,this.viewport=new ri(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ni({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new gr(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},ai=class extends ii{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oi=class extends ni{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_m,this.minFilter=_m,this.wrapR=nd,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},e=class extends ni{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=_m,this.minFilter=_m,this.wrapR=nd,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},ci=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/li.setFromMatrixColumn(e,0).length(),i=1/li.setFromMatrixColumn(e,1).length(),a=1/li.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(di,e,fi)}lookAt(e,t,n){let r=this.elements;return hi.subVectors(e,t),hi.lengthSq()===0&&(hi.z=1),hi.normalize(),pi.crossVectors(n,hi),pi.lengthSq()===0&&(Math.abs(n.z)===1?hi.x+=1e-4:hi.z+=1e-4,hi.normalize(),pi.crossVectors(n,hi)),pi.normalize(),mi.crossVectors(hi,pi),r[0]=pi.x,r[4]=mi.x,r[8]=hi.x,r[1]=pi.y,r[5]=mi.y,r[9]=hi.y,r[2]=pi.z,r[6]=mi.z,r[10]=hi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],N=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*N,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*N,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*N,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*N,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=li.set(r[0],r[1],r[2]).length(),o=li.set(r[4],r[5],r[6]).length(),s=li.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ui.copy(this);let c=1/a,l=1/o,u=1/s;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=l,ui.elements[5]*=l,ui.elements[6]*=l,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,t.setFromRotationMatrix(ui),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=an,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=an,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},li=new K,ui=new ci,di=new K(0,0,0),fi=new K(1,1,1),pi=new K,mi=new K,hi=new K,gi=new ci,_i=new ir,ea=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return gi.makeRotationFromQuaternion(e),this.setFromRotationMatrix(gi,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return _i.setFromEuler(this),this.setFromQuaternion(_i,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ea.DEFAULT_ORDER=`XYZ`;var ta=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},na=0,ra=new K,ia=new ir,aa=new ci,oa=new K,sa=new K,ca=new K,la=new ir,ua=new K(1,0,0),da=new K(0,1,0),fa=new K(0,0,1),pa={type:`added`},ma={type:`removed`},ha={type:`childadded`,child:null},ga={type:`childremoved`,child:null},_a=!0,eo=!0,to=class e extends fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:na++}),this.uuid=gn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new K,n=new ea,r=new ir,i=new K(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ci},normalMatrix:{value:new q}}),this.matrix=new ci,this.matrixWorld=new ci,this.matrixAutoUpdate=_a,this.matrixWorldAutoUpdate=eo,this.matrixWorldNeedsUpdate=!1,this.layers=new ta,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.multiply(ia),this}rotateOnWorldAxis(e,t){return ia.setFromAxisAngle(e,t),this.quaternion.premultiply(ia),this}rotateX(e){return this.rotateOnAxis(ua,e)}rotateY(e){return this.rotateOnAxis(da,e)}rotateZ(e){return this.rotateOnAxis(fa,e)}translateOnAxis(e,t){return ra.copy(e).applyQuaternion(this.quaternion),this.position.add(ra.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ua,e)}translateY(e){return this.translateOnAxis(da,e)}translateZ(e){return this.translateOnAxis(fa,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(aa.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oa.copy(e):oa.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),sa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?aa.lookAt(sa,oa,this.up):aa.lookAt(oa,sa,this.up),this.quaternion.setFromRotationMatrix(aa),r&&(aa.extractRotation(r.matrixWorld),ia.setFromRotationMatrix(aa),this.quaternion.premultiply(ia.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?U(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pa),ha.child=e,this.dispatchEvent(ha),ha.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ma),ga.child=e,this.dispatchEvent(ga),ga.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),aa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),aa.multiply(e.parent.matrixWorld)),e.applyMatrix4(aa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pa),ha.child=e,this.dispatchEvent(ha),ha.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,e,ca),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(sa,la,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return un(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_a}static set DEFAULT_MATRIX_AUTO_UPDATE(e){un(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),_a=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return un(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),eo}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){un(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),eo=e}};to.DEFAULT_UP=new K(0,1,0);var no=class extends to{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ro={type:`move`},io=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new no,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new no,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new K,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new K),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new no,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new K,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new K,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ro)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new no;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ao={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},oo={h:0,s:0,l:0},so={h:0,s:0,l:0};function co(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var J=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ur.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ur.workingColorSpace){return this.r=e,this.g=t,this.b=n,ur.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ur.workingColorSpace){if(e=function(e,t){return(e%t+t)%t}(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=co(i,r,e+1/3),this.g=co(i,r,e),this.b=co(i,r,e-1/3)}return ur.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let n=ao[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}copyLinearToSRGB(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return ur.workingToColorSpace(lo.copy(this),e),Math.round(W(lo.r*255,0,255))*65536+Math.round(W(lo.g*255,0,255))*256+Math.round(W(lo.b*255,0,255))}getHexString(e=tn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ur.workingColorSpace){ur.workingToColorSpace(lo.copy(this),t);let n=lo.r,r=lo.g,i=lo.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=ur.workingColorSpace){return ur.workingToColorSpace(lo.copy(this),t),e.r=lo.r,e.g=lo.g,e.b=lo.b,e}getStyle(e=tn){ur.workingToColorSpace(lo.copy(this),e);let t=lo.r,n=lo.g,r=lo.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(oo),this.setHSL(oo.h+e,oo.s+t,oo.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oo),e.getHSL(so),oo.s===0&&(oo.h=so.h),so.s===0&&(so.h=oo.h);let n=_n(oo.h,so.h,t),r=_n(oo.s,so.s,t),i=_n(oo.l,so.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},lo=new J;J.NAMES=ao;var uo=class extends to{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ea,this.environmentIntensity=1,this.environmentRotation=new ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fo=new K,po=new K,mo=new K,ho=new K,go=new K,_o=new K,es=new K,ts=new K,ns=new K,rs=new K,is=new ri,as=new ri,os=new ri,ss=class e{constructor(e=new K,t=new K,n=new K){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fo.subVectors(e,t),r.cross(fo);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){fo.subVectors(r,t),po.subVectors(n,t),mo.subVectors(e,t);let a=fo.dot(fo),o=fo.dot(po),s=fo.dot(mo),c=po.dot(po),l=po.dot(mo),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ho)!==null&&ho.x>=0&&ho.y>=0&&ho.x+ho.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ho)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ho.x),s.addScaledVector(a,ho.y),s.addScaledVector(o,ho.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return is.setScalar(0),as.setScalar(0),os.setScalar(0),is.fromBufferAttribute(e,t),as.fromBufferAttribute(e,n),os.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(is,i.x),a.addScaledVector(as,i.y),a.addScaledVector(os,i.z),a}static isFrontFacing(e,t,n,r){return fo.subVectors(n,t),po.subVectors(e,t),fo.cross(po).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fo.subVectors(this.c,this.b),po.subVectors(this.a,this.b),fo.cross(po).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;go.subVectors(r,n),_o.subVectors(i,n),ts.subVectors(e,n);let s=go.dot(ts),c=_o.dot(ts);if(s<=0&&c<=0)return t.copy(n);ns.subVectors(e,r);let l=go.dot(ns),u=_o.dot(ns);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(go,a);rs.subVectors(e,i);let f=go.dot(rs),p=_o.dot(rs);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_o,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return es.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(es,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(go,a).addScaledVector(_o,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},cs=class{constructor(e=new K(1/0,1/0,1/0),t=new K(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(us.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(us.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=us.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,us):us.fromBufferAttribute(r,t),us.applyMatrix4(e.matrixWorld),this.expandByPoint(us);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ds.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ds.copy(e.boundingBox)),ds.applyMatrix4(e.matrixWorld),this.union(ds)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,us),us.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(ec),tc.subVectors(this.max,ec),fs.subVectors(e.a,ec),ps.subVectors(e.b,ec),ms.subVectors(e.c,ec),!ac(ic,fs,ps,ms,tc)))return!1;hs.subVectors(ps,fs),gs.subVectors(ms,ps),_s.subVectors(fs,ms);let t=[0,-hs.z,hs.y,0,-gs.z,gs.y,0,-_s.z,_s.y,hs.z,0,-hs.x,gs.z,0,-gs.x,_s.z,0,-_s.x,-hs.y,hs.x,0,-gs.y,gs.x,0,-_s.y,_s.x,0];return ac(t,fs,ps,ms,tc)?(nc.crossVectors(hs,gs),t=[nc.x,nc.y,nc.z],ac(t,fs,ps,ms,tc)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,us).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(us).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(ls[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ls[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ls[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ls[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ls[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ls[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ls[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ls[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ls)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ls=[new K,new K,new K,new K,new K,new K,new K,new K],us=new K,ds=new cs,fs=new K,ps=new K,ms=new K,hs=new K,gs=new K,_s=new K,ec=new K,tc=new K,nc=new K,rc=new K,ic=[1,0,0,0,1,0,0,0,1];function ac(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){rc.fromArray(e,a);let o=i.x*Math.abs(rc.x)+i.y*Math.abs(rc.y)+i.z*Math.abs(rc.z),s=t.dot(rc),c=n.dot(rc),l=r.dot(rc);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var oc=new K,sc=new G,cc=0,lc=class extends fn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cc++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=rn,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:tr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sc.fromBufferAttribute(this,t),sc.applyMatrix3(e),this.setXY(t,sc.x,sc.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix3(e),this.setXYZ(t,oc.x,oc.y,oc.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)oc.fromBufferAttribute(this,t),oc.applyMatrix4(e),this.setXYZ(t,oc.x,oc.y,oc.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)oc.fromBufferAttribute(this,t),oc.applyNormalMatrix(e),this.setXYZ(t,oc.x,oc.y,oc.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)oc.fromBufferAttribute(this,t),oc.transformDirection(e),this.setXYZ(t,oc.x,oc.y,oc.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?nr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?rr(e,this.array):Math.round(e*t)}},uc=class extends lc{constructor(e,t,n){super(new Uint16Array(e),t,n)}},dc=class extends lc{constructor(e,t,n){super(new Uint32Array(e),t,n)}},Y=class extends lc{constructor(e,t,n){super(new Float32Array(e),t,n)}},fc=new cs,pc=new K,mc=new K,hc=class{constructor(e=new K,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fc.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pc.subVectors(e,this.center);let t=pc.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(pc,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pc.copy(e.center).add(mc)),this.expandByPoint(pc.copy(e.center).sub(mc)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gc=0,_c=new ci,el=new to,tl=new K,nl=new cs,rl=new cs,il=new K,al=new K,ol=new K,sl=class e extends fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gc++}),this.uuid=gn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?dc:uc)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new q().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _c.makeRotationFromQuaternion(e),this.applyMatrix4(_c),this}rotateX(e){return _c.makeRotationX(e),this.applyMatrix4(_c),this}rotateY(e){return _c.makeRotationY(e),this.applyMatrix4(_c),this}rotateZ(e){return _c.makeRotationZ(e),this.applyMatrix4(_c),this}translate(e,t,n){return _c.makeTranslation(e,t,n),this.applyMatrix4(_c),this}scale(e,t,n){return _c.makeScale(e,t,n),this.applyMatrix4(_c),this}lookAt(e){return el.lookAt(e),el.updateMatrix(),this.applyMatrix4(el.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(tl).negate(),this.translate(tl.x,tl.y,tl.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new Y(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new cs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new K(-1/0,-1/0,-1/0),new K(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];nl.setFromBufferAttribute(n),this.morphTargetsRelative?(al.addVectors(this.boundingBox.min,nl.min),ol.addVectors(this.boundingBox.max,nl.max),this.boundingBox.expandByPoint(al),this.boundingBox.expandByPoint(ol)):(this.boundingBox.expandByPoint(nl.min),this.boundingBox.expandByPoint(nl.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hc);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new K,1/0);else if(e){let n=this.boundingSphere.center;if(nl.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];rl.setFromBufferAttribute(n),this.morphTargetsRelative?(al.addVectors(nl.min,rl.min),ol.addVectors(nl.max,rl.max),nl.expandByPoint(al),nl.expandByPoint(ol)):(nl.expandByPoint(rl.min),nl.expandByPoint(rl.max))}nl.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)il.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(il));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)il.fromBufferAttribute(a,t),o&&(tl.fromBufferAttribute(e,t),il.add(tl)),r=Math.max(r,n.distanceToSquared(il))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new lc(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new K,s[e]=new K;let l=new K,u=new K,d=new K,f=new G,p=new G,m=new G,h=new K,g=new K;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new K,b=new K,x=new K,S=new K;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new lc(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new K,i=new K,a=new K,o=new K,s=new K,c=new K,l=new K,u=new K;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)il.fromBufferAttribute(e,t),il.normalize(),e.setXYZ(t,il.x,il.y,il.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new lc(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},cl=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=rn,this.updateRanges=[],this.version=0,this.uuid=gn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ll(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ll(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ll(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=gn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ul=new K,dl=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:tr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ul.fromBufferAttribute(this,t),ul.applyMatrix4(e),this.setXYZ(t,ul.x,ul.y,ul.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ul.fromBufferAttribute(this,t),ul.applyNormalMatrix(e),this.setXYZ(t,ul.x,ul.y,ul.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ul.fromBufferAttribute(this,t),ul.transformDirection(e),this.setXYZ(t,ul.x,ul.y,ul.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){cn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new lc(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){cn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?nr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?rr(e,this.data.array):Math.round(e*t)}},fl=new K,pl=new K,ml=new q,hl=class{constructor(e=new K(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=fl.subVectors(n,t).cross(pl.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(fl),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ml.getNormalMatrix(e),r=this.coplanarPoint(fl).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},gl=0,_l=class extends fn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:gl++}),this.uuid=gn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new J(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=V,this.stencilZFail=V,this.stencilZPass=V,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new J().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new hl().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new G().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new G().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},eu=class extends _l{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},tu,nu=new K,ru=new K,iu=new K,au=new G,ou=new G,su=new ci,cu=new K,lu=new K,uu=new K,du=new G,fu=new G,pu=new G,mu=class extends to{constructor(e=new eu){if(super(),this.isSprite=!0,this.type=`Sprite`,tu===void 0){tu=new sl;let e=new cl(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);tu.setIndex([0,1,2,0,2,3]),tu.setAttribute(`position`,new dl(e,3,0,!1)),tu.setAttribute(`uv`,new dl(e,2,3,!1))}this.geometry=tu,this.material=e,this.center=new G(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&U(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),ru.setFromMatrixScale(this.matrixWorld),su.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),iu.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ru.multiplyScalar(-iu.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;hu(cu.set(-.5,-.5,0),iu,a,ru,r,i),hu(lu.set(.5,-.5,0),iu,a,ru,r,i),hu(uu.set(.5,.5,0),iu,a,ru,r,i),du.set(0,0),fu.set(1,0),pu.set(1,1);let o=e.ray.intersectTriangle(cu,lu,uu,!1,nu);if(o===null&&(hu(lu.set(-.5,.5,0),iu,a,ru,r,i),fu.set(0,1),(o=e.ray.intersectTriangle(cu,uu,lu,!1,nu))===null))return;let s=e.ray.origin.distanceTo(nu);s<e.near||s>e.far||t.push({distance:s,point:nu.clone(),uv:ss.getInterpolation(nu,cu,lu,uu,du,fu,pu,new G),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function hu(e,t,n,r,i,a){au.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ou.copy(au):(ou.x=a*au.x-i*au.y,ou.y=i*au.x+a*au.y),e.copy(t),e.x+=ou.x,e.y+=ou.y,e.applyMatrix4(su)}var gu=new K,_u=new K,ed=new K,td=new K,t=class{constructor(e=new K,t=new K(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,gu)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=gu.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(gu.copy(this.origin).addScaledVector(this.direction,t),gu.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){_u.copy(e).add(t).multiplyScalar(.5),ed.copy(t).sub(e).normalize(),td.copy(this.origin).sub(_u);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ed),o=td.dot(this.direction),s=-td.dot(ed),c=td.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(_u).addScaledVector(ed,d),f}intersectSphere(e,t){if(e.radius<0)return null;gu.subVectors(e.center,this.origin);let n=gu.dot(this.direction),r=gu.dot(gu)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,gu)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let N=S/w,te=C/w,ne=1/w,P=T-N*D,F=E-te*D,re=O-N*A,I=k-te*A,ie=j-N*M,L=ee-te*M,ae=ie*I-L*re,oe=P*L-F*ie,se=re*F-I*P;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=ne*(ae*D+oe*A+se*M);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},rd=class extends _l{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},id=new ci,ad=new t,od=new hc,sd=new K,cd=new K,ld=new K,ud=new K,dd=new K,fd=new K,pd=new K,md=new G,hd=new G,gd=new G,_d=new ri,ef=new ri,tf=new K,nf=new K,X=class extends to{constructor(e=new sl,t=new rd){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){ef.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(_d.fromBufferAttribute(a[e],t),o?ef.addScaledVector(_d,r):ef.addScaledVector(_d.sub(n),r))}n.add(ef)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),od.copy(n.boundingSphere),od.applyMatrix4(i),ad.copy(e.ray).recast(e.near),od.containsPoint(ad.origin)===!1&&(ad.intersectSphere(od,sd)===null||ad.origin.distanceToSquared(sd)>(e.far-e.near)**2)||(id.copy(i).invert(),ad.copy(e.ray).applyMatrix4(id),(n.boundingBox===null||ad.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ad)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=rf(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=rf(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=rf(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=rf(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function rf(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,cd),e.getVertexAttribute(`position`,c,ld),e.getVertexAttribute(`position`,l,ud);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;nf.copy(s),nf.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(nf);return c<n.near||c>n.far?null:{distance:c,point:nf.clone(),object:e}}(e,t,n,r,cd,ld,ud,tf);if(u){let t=new K;ss.getBarycoord(tf,cd,ld,ud,t),i&&(e.getVertexAttribute(`uv`,s,md),e.getVertexAttribute(`uv`,c,hd),e.getVertexAttribute(`uv`,l,gd),u.uv=new G().addScaledVector(md,t.x).addScaledVector(hd,t.y).addScaledVector(gd,t.z)),a&&(e.getVertexAttribute(`uv1`,s,md),e.getVertexAttribute(`uv1`,c,hd),e.getVertexAttribute(`uv1`,l,gd),u.uv1=new G().addScaledVector(md,t.x).addScaledVector(hd,t.y).addScaledVector(gd,t.z)),o&&(e.getVertexAttribute(`normal`,s,dd),e.getVertexAttribute(`normal`,c,fd),e.getVertexAttribute(`normal`,l,pd),u.normal=new K().addScaledVector(dd,t.x).addScaledVector(fd,t.y).addScaledVector(pd,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new K,materialIndex:0};ss.getNormal(cd,ld,ud,n.normal),u.face=n,u.barycoord=t}return u}var af=class extends ni{constructor(e=null,t=1,n=1,r,i,a,o,s,c=_m,l=_m,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},of=class extends lc{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},sf=new ci,cf=new ci,lf=[],uf=new cs,df=new ci,ff=new X,pf=new hc,mf=class extends X{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new of(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,df)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new cs),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sf),uf.copy(e.boundingBox).applyMatrix4(sf),this.boundingBox.union(uf)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hc),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,sf),pf.copy(e.boundingSphere).applyMatrix4(sf),this.boundingSphere.union(pf)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ff.geometry=this.geometry,ff.material=this.material,ff.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pf.copy(this.boundingSphere),pf.applyMatrix4(n),e.ray.intersectsSphere(pf)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,sf),cf.multiplyMatrices(n,sf),ff.matrixWorld=cf,ff.raycast(e,lf);for(let e=0,n=lf.length;e<n;e++){let n=lf[e];n.instanceId=i,n.object=this,t.push(n)}lf.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new of(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new af(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},hf=new hc,gf=new G(.5,.5),_f=new K,ep=class{constructor(e=new hl,t=new hl,n=new hl,r=new hl,i=new hl,a=new hl){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=an,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),hf.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),hf.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(hf)}intersectsSprite(e){return hf.center.set(0,0,0),hf.radius=.7071067811865476+gf.distanceTo(e.center),hf.applyMatrix4(e.matrixWorld),this.intersectsSphere(hf)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(_f.x=r.normal.x>0?e.max.x:e.min.x,_f.y=r.normal.y>0?e.max.y:e.min.y,_f.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(_f)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},tp=new ci,np=class e{constructor(){this.coordinateSystem=an,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];tp.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new ep),n[e].setFromProjectionMatrix(tp,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new ep),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},rp=class extends _l{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new J(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ip=new K,ap=new K,op=new ci,sp=new t,cp=new hc,lp=new K,up=new K,dp=class extends to{constructor(e=new sl,t=new rp){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ip.fromBufferAttribute(t,e-1),ap.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ip.distanceTo(ap);e.setAttribute(`lineDistance`,new Y(n,1))}else H(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),cp.copy(n.boundingSphere),cp.applyMatrix4(r),cp.radius+=i,e.ray.intersectsSphere(cp)===!1)return;op.copy(r).invert(),sp.copy(e.ray).applyMatrix4(op);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=fp(this,e,sp,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=fp(this,e,sp,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=fp(this,e,sp,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=fp(this,e,sp,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function fp(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ip.fromBufferAttribute(s,i),ap.fromBufferAttribute(s,a),n.distanceSqToSegment(ip,ap,lp,up)>r)return;lp.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(lp);if(!(c<t.near||c>t.far))return{distance:c,point:up.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var pp=new K,mp=new K,hp=class extends dp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)pp.fromBufferAttribute(t,e),mp.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+pp.distanceTo(mp);e.setAttribute(`lineDistance`,new Y(n,1))}else H(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},gp=class extends _l{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new J(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_p=new ci,em=new t,tm=new hc,nm=new K,rm=class extends to{constructor(e=new sl,t=new gp){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),tm.copy(n.boundingSphere),tm.applyMatrix4(r),tm.radius+=i,e.ray.intersectsSphere(tm)===!1)return;_p.copy(r).invert(),em.copy(e.ray).applyMatrix4(_p);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);nm.fromBufferAttribute(l,n),im(nm,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)nm.fromBufferAttribute(l,a),im(nm,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function im(e,t,n,r,i,a,o){let s=em.distanceSqToPoint(e);if(s<n){let n=new K;em.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var am=class extends ni{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},om=class extends ni{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},sm=class extends ni{constructor(e,t,n=m,r,i,a,o=_m,s=_m,c,l=T,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new gr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},cm=class extends sm{constructor(e,t=m,n=301,r,i,a=_m,o=_m,s,c=T){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},lm=class extends ni{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},um=class e extends sl{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new K;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},dm=class e extends sl{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new K,l=new G;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new Y(a,3)),this.setAttribute(`normal`,new Y(o,3)),this.setAttribute(`uv`,new Y(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},fm=class e extends sl{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new K,_=new K,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new Y(u,3)),this.setAttribute(`normal`,new Y(d,3)),this.setAttribute(`uv`,new Y(f,2));function _(n){let i=p,a=new G,m=new K,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pm=class e extends sl{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];(function(e){let n=new K,r=new K,i=new K;for(let a=0;a<t.length;a+=3)c(t[a+0],n),c(t[a+1],r),c(t[a+2],i),o(n,r,i,e)})(r),function(e){let t=new K;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}(n),function(){let e=new K;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=u(e)/2/Math.PI+.5,r=d(e)/Math.PI+.5;a.push(n,1-r)}(function(){let e=new K,t=new K,n=new K,r=new K,o=new G,s=new G,c=new G;for(let d=0,f=0;d<i.length;d+=9,f+=6){e.set(i[d+0],i[d+1],i[d+2]),t.set(i[d+3],i[d+4],i[d+5]),n.set(i[d+6],i[d+7],i[d+8]),o.set(a[f+0],a[f+1]),s.set(a[f+2],a[f+3]),c.set(a[f+4],a[f+5]),r.copy(e).add(t).add(n).divideScalar(3);let p=u(r);l(o,f+0,e,p),l(s,f+2,t,p),l(c,f+4,n,p)}})(),function(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}()}(),this.setAttribute(`position`,new Y(i,3)),this.setAttribute(`normal`,new Y(i.slice(),3)),this.setAttribute(`uv`,new Y(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(s(a[e][n+1]),s(a[e+1][n]),s(a[e][n])):(s(a[e][n+1]),s(a[e+1][n+1]),s(a[e+1][n]))}}function s(e){i.push(e.x,e.y,e.z)}function c(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function l(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function u(e){return Math.atan2(e.z,-e.x)}function d(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},mm=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new G:new K);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new K,r=[],i=[],a=[],o=new K,s=new ci;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new K)}i[0]=new K,a[0]=new K;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(W(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(W(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},hm=class extends mm{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new G){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},n=class extends hm{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function r(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var eh=new K,th=new K,nh=new r,rh=new r,ih=new r,ah=class extends mm{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new K){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(th.subVectors(n[0],n[1]).add(n[0]),s=th);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(eh.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=eh),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),nh.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),rh.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),ih.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(nh.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),rh.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),ih.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(nh.calc(o),rh.calc(o),ih.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function oh(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function sh(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function ch(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var lh=class extends mm{constructor(e=new G,t=new G,n=new G,r=new G){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ch(e,n.x,r.x,i.x,a.x),ch(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},uh=class extends mm{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(ch(e,n.x,r.x,i.x,a.x),ch(e,n.y,r.y,i.y,a.y),ch(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},dh=class extends mm{constructor(e=new G,t=new G){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new G){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new G){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fh=class extends mm{constructor(e=new K,t=new K){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new K){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ph=class extends mm{constructor(e=new G,t=new G,n=new G){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new G){let n=this.v0,r=this.v1,i=this.v2;return t.set(sh(e,n.x,r.x,i.x),sh(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},mh=class extends mm{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=this.v0,r=this.v1,i=this.v2;return t.set(sh(e,n.x,r.x,i.x),sh(e,n.y,r.y,i.y),sh(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},hh=class extends mm{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new G){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(oh(a,o.x,s.x,c.x,l.x),oh(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new G().fromArray(n))}return this}},gh=Object.freeze({__proto__:null,ArcCurve:n,CatmullRomCurve3:ah,CubicBezierCurve:lh,CubicBezierCurve3:uh,EllipseCurve:hm,LineCurve:dh,LineCurve3:fh,QuadraticBezierCurve:ph,QuadraticBezierCurve3:mh,SplineCurve:hh}),_h=class extends mm{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new gh[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new gh[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},eg=class extends _h{constructor(e){super(),this.type=`Path`,this.currentPoint=new G,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new dh(this.currentPoint.clone(),new G(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ph(this.currentPoint.clone(),new G(e,t),new G(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new lh(this.currentPoint.clone(),new G(e,t),new G(n,r),new G(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new hh([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new hm(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},tg=class extends eg{constructor(e){super(e),this.uuid=gn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new eg().fromJSON(n))}return this}};function ng(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=rg(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=rg(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(mg(o))}i.sort(ug);for(let e=0;e<i.length;e++)n=dg(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ag(a,o,n,s,c,l,0),o}function rg(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=s_(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=s_(i/r|0,e[i],e[i+1],a);return a&&t_(a,a.next)&&(c_(a),a=a.next),a}function ig(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(t_(n,n.next)||e_(n.prev,n,n.next)===0)){if(c_(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ag(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=pg(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?sg(e,r,i,a):og(e))t.push(c.i,e.i,l.i),c_(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=cg(ig(e),t),ag(e,t,n,r,i,a,2)):o===2&&lg(e,t,n,r,i,a):ag(ig(e),t,n,r,i,a,1);break}}}function og(e){let t=e.prev,n=e.next;if(e_(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&gg(r,o,i,s,a,c,p.x,p.y)&&e_(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function sg(e,t,n,r){let i=e.prev,a=e.next;if(e_(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=pg(f,p,t,n,r),_=pg(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&gg(o,l,s,u,c,d,v.x,v.y)&&e_(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&gg(o,l,s,u,c,d,y.x,y.y)&&e_(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&gg(o,l,s,u,c,d,v.x,v.y)&&e_(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&gg(o,l,s,u,c,d,y.x,y.y)&&e_(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function cg(e,t){let n=e;do{let r=n.prev,i=n.next.next;!t_(r,i)&&n_(r,n,n.next,i)&&a_(r,i)&&a_(i,r)&&(t.push(r.i,n.i,i.i),c_(n),c_(n.next),n=e=i),n=n.next}while(n!==e);return ig(n)}function lg(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&_g(o,e)){let s=o_(o,e);o=ig(o,o.next),s=ig(s,s.next),ag(o,t,n,r,i,a,0),ag(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function ug(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function dg(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(t_(e,n))return n;do{if(t_(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&hg(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);a_(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&fg(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=o_(n,e);return ig(r,r.next),ig(n,n.next)}function fg(e,t){return e_(e.prev,e,t.prev)<0&&e_(t.next,e,e.next)<0}function pg(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function mg(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function hg(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function gg(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&hg(e,t,n,r,i,a,o,s)}function _g(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&n_(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(a_(e,t)&&a_(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(e_(e.prev,e,t.prev)||e_(e,t.prev,t))||t_(e,t)&&e_(e.prev,e,e.next)>0&&e_(t.prev,t,t.next)>0)}function e_(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function t_(e,t){return e.x===t.x&&e.y===t.y}function n_(e,t,n,r){let i=i_(e_(e,t,n)),a=i_(e_(e,t,r)),o=i_(e_(n,r,e)),s=i_(e_(n,r,t));return!!(i!==a&&o!==s||i===0&&r_(e,n,t)||a===0&&r_(e,r,t)||o===0&&r_(n,e,r)||s===0&&r_(n,t,r))}function r_(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function i_(e){return e>0?1:e<0?-1:0}function a_(e,t){return e_(e.prev,e,e.next)<0?e_(e,t,e.next)>=0&&e_(e,e.prev,t)>=0:e_(e,t,e.prev)<0||e_(e,e.next,t)<0}function o_(e,t){let n=l_(e.i,e.x,e.y),r=l_(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function s_(e,t,n,r){let i=l_(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function c_(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function l_(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var u_=class{static triangulate(e,t,n=2){return ng(e,t,n)}},d_=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];f_(e),p_(n,e);let a=e.length;t.forEach(f_);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,p_(n,t[e]);let o=u_.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function f_(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function p_(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var m_=class e extends sl{constructor(e=new tg([new G(.5,.5),new G(-.5,.5),new G(-.5,-.5),new G(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new Y(r,3)),this.setAttribute(`uv`,new Y(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?h_:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new K,b=new K,x=new K}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;d_.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];d_.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||U(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new G(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new G(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,N=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),N=N.concat(M)}let te;if(p===0)te=d_.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);re(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);re(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=d_.triangulateShape(e,t)}let ne=te.length,P=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],N[e],P):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),re(x.x,x.y,x.z)):re(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],N[t],P):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),re(x.x,x.y,x.z)):re(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);re(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?re(i.x,i.y+g[s-1].y,g[s-1].x+n):re(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];I(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];I(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];I(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];I(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;F(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];F(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function F(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function re(e,t,n){a.push(e),a.push(t),a.push(n)}function I(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function ie(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ae(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new gh[i.type]().fromJSON(i)),new e(r,t.options)}},h_={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new G(a,o),new G(s,c),new G(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new G(o,1-c),new G(l,1-d),new G(f,1-m),new G(h,1-_)]:[new G(s,1-c),new G(u,1-d),new G(p,1-m),new G(g,1-_)]}},g_=class e extends pm{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},__=class e extends sl{constructor(e=[new G(0,-.5),new G(.5,0),new G(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=W(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new K,d=new G,f=new K,p=new K,m=new K,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new Y(a,3)),this.setAttribute(`uv`,new Y(o,2)),this.setAttribute(`normal`,new Y(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},e1=class e extends sl{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},t1=class e extends sl{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new K,p=new G;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r+n+1,a=r+n+2,s=r+1;o.push(r,i,s),o.push(i,a,s)}}this.setIndex(o),this.setAttribute(`position`,new Y(s,3)),this.setAttribute(`normal`,new Y(c,3)),this.setAttribute(`uv`,new Y(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},n1=class e extends sl{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new K,d=new K,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new Y(p,3)),this.setAttribute(`normal`,new Y(m,3)),this.setAttribute(`uv`,new Y(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},r1=class e extends sl{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new K,f=new K,p=new K;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new Y(c,3)),this.setAttribute(`normal`,new Y(l,3)),this.setAttribute(`uv`,new Y(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function i1(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(o1(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(o1(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function a1(e){let t={};for(let n=0;n<e.length;n++){let r=i1(e[n]);for(let e in r)t[e]=r[e]}return t}function o1(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function s1(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ur.workingColorSpace}var c1={clone:i1,merge:a1},l1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,u1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,d1=class extends _l{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=l1,this.fragmentShader=u1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=i1(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new J().setHex(r.value);break;case`v2`:this.uniforms[n].value=new G().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ri().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new ci().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},f1=class extends d1{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},p1=class extends _l{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new J(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},m1=class extends _l{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new J(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new J(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new G(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ea,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},h1=class extends _l{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=en,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},g1=class extends _l{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function _1(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function e0(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var t0=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},n0=class extends t0{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:R,endingEnd:R}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case gt:i=e,o=2*t-n;break;case _t:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case gt:a=e,s=2*n-t;break;case _t:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},r0=class extends t0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},i0=class extends t0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},a0=class extends t0{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=c0(n,t,g,y,r);i[p]=o0(x,o,_,b,m)}return i}};function o0(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function s0(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function c0(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=o0(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=s0(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var l0=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=_1(t,this.TimeBufferType),this.values=_1(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:_1(e.times,Array),values:_1(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),e0(e.settings)&&(n.settings={inTangents:_1(e.settings.inTangents,Array),outTangents:_1(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new i0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new r0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new n0(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new a0(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ft:t=this.InterpolantFactoryMethodDiscrete;break;case pt:t=this.InterpolantFactoryMethodLinear;break;case mt:t=this.InterpolantFactoryMethodSmooth;break;case ht:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ft;case this.InterpolantFactoryMethodLinear:return pt;case this.InterpolantFactoryMethodSmooth:return mt;case this.InterpolantFactoryMethodBezier:return ht}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;e0(this.settings)&&(u0(this.settings.inTangents,e),u0(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;e0(this.settings)&&(d0(this.settings.inTangents,e),d0(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===mt,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,e0(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function u0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function d0(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}l0.prototype.ValueTypeName=``,l0.prototype.TimeBufferType=Float32Array,l0.prototype.ValueBufferType=Float32Array,l0.prototype.DefaultInterpolation=pt;var f0=class extends l0{constructor(e,t,n){super(e,t,n)}};f0.prototype.ValueTypeName=`bool`,f0.prototype.ValueBufferType=Array,f0.prototype.DefaultInterpolation=ft,f0.prototype.InterpolantFactoryMethodLinear=void 0,f0.prototype.InterpolantFactoryMethodSmooth=void 0;var p0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}};p0.prototype.ValueTypeName=`color`;var m0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}};m0.prototype.ValueTypeName=`number`;var h0=class extends t0{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ir.slerpFlat(i,0,a,c-o,a,c,s);return i}},g0=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new h0(this.times,this.values,this.getValueSize(),e)}};g0.prototype.ValueTypeName=`quaternion`,g0.prototype.InterpolantFactoryMethodSmooth=void 0;var _0=class extends l0{constructor(e,t,n){super(e,t,n)}};_0.prototype.ValueTypeName=`string`,_0.prototype.ValueBufferType=Array,_0.prototype.DefaultInterpolation=ft,_0.prototype.InterpolantFactoryMethodLinear=void 0,_0.prototype.InterpolantFactoryMethodSmooth=void 0;var ev=class extends l0{constructor(e,t,n,r){super(e,t,n,r)}};ev.prototype.ValueTypeName=`vector`;var tv={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(nv(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!nv(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function nv(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var rv=class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},iv=new rv,av=class{constructor(e){this.manager=e===void 0?iv:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};av.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var ov=new WeakMap,sv=class extends av{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=tv.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=ov.get(a);e===void 0&&(e=[],ov.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=on(`img`);function s(){l(),t&&t(this);let n=ov.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}ov.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),tv.remove(`image:${e}`);let n=ov.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}ov.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),tv.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},cv=class extends av{constructor(e){super(e)}load(e,t,n,r){let i=new ni,a=new sv(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},lv=class extends to{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new J(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},uv=class extends lv{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(to.DEFAULT_UP),this.updateMatrix(),this.groundColor=new J(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},dv=new ci,fv=new K,pv=new K,mv=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new G(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new ci,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ep,this._frameExtents=new G(1,1),this._viewportCount=1,this._viewports=[new ri(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;fv.setFromMatrixPosition(e.matrixWorld),t.position.copy(fv),pv.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(pv),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){dv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(dv,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(dv)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},hv=new K,gv=new ir,_v=new K,ey=class extends to{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new ci,this.projectionMatrix=new ci,this.projectionMatrixInverse=new ci,this.coordinateSystem=an,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(hv,gv,_v),_v.x===1&&_v.y===1&&_v.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hv,gv,_v.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(hv,gv,_v),_v.x===1&&_v.y===1&&_v.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(hv,gv,_v.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},ty=new K,ny=new G,ry=new G,iy=class extends ey{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=hn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return hn*2*Math.atan(Math.tan(mn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){ty.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ty.x,ty.y).multiplyScalar(-e/ty.z),ty.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ty.x,ty.y).multiplyScalar(-e/ty.z)}getViewSize(e,t){return this.getViewBounds(e,ny,ry),t.subVectors(ry,ny)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ay=class extends mv{constructor(){super(new iy(90,1,.5,500)),this.isPointLightShadow=!0}},oy=class extends lv{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ay}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},sy=class extends ey{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},cy=class extends mv{constructor(){super(new sy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ly=class extends lv{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(to.DEFAULT_UP),this.updateMatrix(),this.target=new to,this.shadow=new cy}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},uy=class extends sl{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},dy=-90,fy=1,py=class extends to{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new iy(dy,fy,e,t);r.layers=this.layers,this.add(r);let i=new iy(dy,fy,e,t);i.layers=this.layers,this.add(i);let a=new iy(dy,fy,e,t);a.layers=this.layers,this.add(a);let o=new iy(dy,fy,e,t);o.layers=this.layers,this.add(o);let s=new iy(dy,fy,e,t);s.layers=this.layers,this.add(s);let c=new iy(dy,fy,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},my=class extends iy{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hy=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=gy.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function gy(){this._document.hidden===!1&&this.reset()}var _y=RegExp(`[\\[\\]\\.:\\/]`,`g`),e2=`[^\\[\\]\\.:\\/]`,t2=`((?:WC+[\\/:])*)`.replace(`WC`,e2),n2=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,e2),r2=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,e2),i2=RegExp(`^`+t2+`([^\\[\\]:\\/]+)?`+n2+r2+`$`),a2=[`material`,`materials`,`bones`,`map`],o2=[`__proto__`,`constructor`,`prototype`],s2=class{constructor(e,t,n){let r=n||c2.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},c2=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(_y,``)}static parseTrackName(e){let t=i2.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);a2.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(o2.includes(r)||o2.includes(n.objectIndex)||o2.includes(i)||o2.includes(a)){U(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){U(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function l2(e,t,n,r){let i=function(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case S:return e*t;case D:case O:return e*t/i.components*i.byteLength;case k:case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:case j:return e*t*4/i.components*i.byteLength;case ee:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case N:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case P:case re:return Math.max(e,16)*Math.max(t,8)/4;case ne:case F:return Math.max(e,8)*Math.max(t,8)/2;case I:case ie:case ae:case oe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case L:case se:case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ue:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case de:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case fe:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case me:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _e:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case rt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case it:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case at:case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ut:case dt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}c2.Composite=s2,c2.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},c2.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},c2.prototype.GetterByBindingType=[c2.prototype._getValue_direct,c2.prototype._getValue_array,c2.prototype._getValue_arrayElement,c2.prototype._getValue_toArray],c2.prototype.SetterByBindingTypeAndVersioning=[[c2.prototype._setValue_direct,c2.prototype._setValue_direct_setNeedsUpdate,c2.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[c2.prototype._setValue_array,c2.prototype._setValue_array_setNeedsUpdate,c2.prototype._setValue_array_setMatrixWorldNeedsUpdate],[c2.prototype._setValue_arrayElement,c2.prototype._setValue_arrayElement_setNeedsUpdate,c2.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[c2.prototype._setValue_fromArray,c2.prototype._setValue_fromArray_setNeedsUpdate,c2.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function u2(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function d2(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Z={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},f2=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new am(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new um(5,5,5),i=new d1({name:`CubemapFromEquirect`,uniforms:i1(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new X(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new py(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},p2=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new py(1,10,null),this._boxMesh=new X(new um(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=_2(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=g2(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_2(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=g2(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function m2(e,t,n){return new f2(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:z,depthBuffer:n})}function h2(e,t,n){return new d1({name:e,uniforms:t,vertexShader:Z.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function g2(e){return h2(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function _2(e){return h2(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var e4=256,t4=256,n4=512,r4=class{constructor(e){this._cubeMapGenerator=new p2(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(er(6/i),16),e4),s=Math.min(2*a,t4),c=2/s,l=2/a,u=Math.max(Math.sqrt(Math.max(i*i-l*l/3-c*c/6,0)),.25*l);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=m2(a,!1,!1),n.texture.minFilter=o);let d=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=h2(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`));let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(u*u),f.level.value=Math.log2(d.width/s),f.sourceSize.value=s,f.radius.value=a>16?Math.ceil(4*u/c):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(er(n),t4),n4);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=m2(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},Q={common:{diffuse:{value:new J(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new G(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new J(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new J(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new J(0xffffff)},opacity:{value:1},center:{value:new G(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},i4={basic:{uniforms:a1([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.fog]),vertexShader:Z.meshbasic_vert,fragmentShader:Z.meshbasic_frag},lambert:{uniforms:a1([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new J(0)},envMapIntensity:{value:1}}]),vertexShader:Z.meshlambert_vert,fragmentShader:Z.meshlambert_frag},phong:{uniforms:a1([Q.common,Q.specularmap,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,Q.lights,{emissive:{value:new J(0)},specular:{value:new J(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Z.meshphong_vert,fragmentShader:Z.meshphong_frag},standard:{uniforms:a1([Q.common,Q.envmap,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.roughnessmap,Q.metalnessmap,Q.fog,Q.lights,{emissive:{value:new J(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag},toon:{uniforms:a1([Q.common,Q.aomap,Q.lightmap,Q.emissivemap,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.gradientmap,Q.fog,Q.lights,{emissive:{value:new J(0)}}]),vertexShader:Z.meshtoon_vert,fragmentShader:Z.meshtoon_frag},matcap:{uniforms:a1([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,Q.fog,{matcap:{value:null}}]),vertexShader:Z.meshmatcap_vert,fragmentShader:Z.meshmatcap_frag},points:{uniforms:a1([Q.points,Q.fog]),vertexShader:Z.points_vert,fragmentShader:Z.points_frag},dashed:{uniforms:a1([Q.common,Q.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Z.linedashed_vert,fragmentShader:Z.linedashed_frag},depth:{uniforms:a1([Q.common,Q.displacementmap]),vertexShader:Z.depth_vert,fragmentShader:Z.depth_frag},normal:{uniforms:a1([Q.common,Q.bumpmap,Q.normalmap,Q.displacementmap,{opacity:{value:1}}]),vertexShader:Z.meshnormal_vert,fragmentShader:Z.meshnormal_frag},sprite:{uniforms:a1([Q.sprite,Q.fog]),vertexShader:Z.sprite_vert,fragmentShader:Z.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Z.background_vert,fragmentShader:Z.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Z.backgroundCube_vert,fragmentShader:Z.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Z.cube_vert,fragmentShader:Z.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Z.equirect_vert,fragmentShader:Z.equirect_frag},distance:{uniforms:a1([Q.common,Q.displacementmap,{referencePosition:{value:new K},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Z.distance_vert,fragmentShader:Z.distance_frag},shadow:{uniforms:a1([Q.lights,Q.fog,{color:{value:new J(0)},opacity:{value:1}}]),vertexShader:Z.shadow_vert,fragmentShader:Z.shadow_frag}};i4.physical={uniforms:a1([i4.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new G(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new J(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new G},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new J(0)},specularColor:{value:new J(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new G},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Z.meshphysical_vert,fragmentShader:Z.meshphysical_frag};var a4={r:0,b:0,g:0},o4=new ci,s4=new q;s4.set(-1,0,0,0,1,0,0,0,1);function c4(e,t,n,r,i,a){let o=new J(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new r4(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(a4,s1(e)),n.buffers.color.setClear(a4.r,a4.g,a4.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new X(new um(1,1,1),new d1({name:`BackgroundCubeMaterial`,uniforms:i1(i4.backgroundCube.uniforms),vertexShader:i4.backgroundCube.vertexShader,fragmentShader:i4.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(o4.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(s4),l.material.toneMapped=ur.getTransfer(i.colorSpace)!==B,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new X(new e1(2,2),new d1({name:`BackgroundMaterial`,uniforms:i1(i4.background.uniforms),vertexShader:i4.background.vertexShader,fragmentShader:i4.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=ur.getTransfer(i.colorSpace)!==B,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function l4(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function u4(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function d4(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function f4(e){let t=this,n=null,r=0,i=!1,a=!1,o=new hl,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var p4=256,m4=3,h4=20,g4=256,_4=16,e3=3,t3=new K,n3=new J,r3=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new p2(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=t3}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(n3));let h=new py(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(p4,er(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?p4:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=m2(e,!1,!1),n=Math.log2(e)-m4;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=m2(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=h2(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${g4}u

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
	`),this._integrationMaterial=h2(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_4}},`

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
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_4);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-e3)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(g4*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=h2(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${h4}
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
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function i3(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new r3(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new r3(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new f2(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function a3(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&un(`WebGLRenderer: `+e+` extension not supported.`),t}}}function o3(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?dc:uc)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function s3(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function c3(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function l3(e,t,n){let r=new WeakMap,i=new ri;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new oi(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}d={count:u,texture:_,size:new G(p,m)},r.set(o,d),o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function u3(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var d3={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function f3(e,t,n,r,i,a){let o=new ai(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new sl;u.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new Y([0,2,0,0,2,0],2));let d=new f1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new X(u,d),p=new sy(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1,C=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new ai(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new ai(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new sm(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e){e.toneMapping=v,_=!0;let t=performance.now(),n=(t-C)/1e3;C=t;let r=o,i=s;for(let t=0;t<x.length;t++){let a=x[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},ur.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=d3[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var p3=new ni,m3=new sm(1,1),h3=new cm(1),g3=new oi,_3=new e,e6=new am,t6=[],n6=[],r6=new Float32Array(16),i6=new Float32Array(9),a6=new Float32Array(4);function o6(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=t6[i];if(a===void 0&&(a=new Float32Array(i),t6[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function s6(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function c6(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function l6(e,t){let n=n6[t];n===void 0&&(n=new Int32Array(t),n6[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function u6(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function d6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(s6(n,t))return;e.uniform2fv(this.addr,t),c6(n,t)}}function f6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(s6(n,t))return;e.uniform3fv(this.addr,t),c6(n,t)}}function p6(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(s6(n,t))return;e.uniform4fv(this.addr,t),c6(n,t)}}function m6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(s6(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),c6(n,t)}else{if(s6(n,r))return;a6.set(r),e.uniformMatrix2fv(this.addr,!1,a6),c6(n,r)}}function h6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(s6(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),c6(n,t)}else{if(s6(n,r))return;i6.set(r),e.uniformMatrix3fv(this.addr,!1,i6),c6(n,r)}}function g6(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(s6(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),c6(n,t)}else{if(s6(n,r))return;r6.set(r),e.uniformMatrix4fv(this.addr,!1,r6),c6(n,r)}}function _6(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function eb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(s6(n,t))return;e.uniform2iv(this.addr,t),c6(n,t)}}function tb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(s6(n,t))return;e.uniform3iv(this.addr,t),c6(n,t)}}function nb(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(s6(n,t))return;e.uniform4iv(this.addr,t),c6(n,t)}}function rb(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ib(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(s6(n,t))return;e.uniform2uiv(this.addr,t),c6(n,t)}}function ab(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(s6(n,t))return;e.uniform3uiv(this.addr,t),c6(n,t)}}function ob(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(s6(n,t))return;e.uniform4uiv(this.addr,t),c6(n,t)}}function sb(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function cb(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?sb(m3):p3,n.setTexture2D(t||a,i)}function lb(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||_3,i)}function ub(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?sb(h3):e6,n.setTextureCube(t||a,i)}function db(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||g3,i)}function fb(e,t){e.uniform1fv(this.addr,t)}function pb(e,t){let n=o6(t,this.size,2);e.uniform2fv(this.addr,n)}function mb(e,t){let n=o6(t,this.size,3);e.uniform3fv(this.addr,n)}function hb(e,t){let n=o6(t,this.size,4);e.uniform4fv(this.addr,n)}function gb(e,t){let n=o6(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _b(e,t){let n=o6(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function e8(e,t){let n=o6(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function t8(e,t){e.uniform1iv(this.addr,t)}function n8(e,t){e.uniform2iv(this.addr,t)}function r8(e,t){e.uniform3iv(this.addr,t)}function i8(e,t){e.uniform4iv(this.addr,t)}function a8(e,t){e.uniform1uiv(this.addr,t)}function o8(e,t){e.uniform2uiv(this.addr,t)}function s8(e,t){e.uniform3uiv(this.addr,t)}function c8(e,t){e.uniform4uiv(this.addr,t)}function l8(e,t,n){let r=this.cache,i=t.length,a=l6(n,i),o;s6(r,a)||(e.uniform1iv(this.addr,a),c6(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?sb(m3):p3;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function u8(e,t,n){let r=this.cache,i=t.length,a=l6(n,i);s6(r,a)||(e.uniform1iv(this.addr,a),c6(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||_3,a[e])}function d8(e,t,n){let r=this.cache,i=t.length,a=l6(n,i),o;s6(r,a)||(e.uniform1iv(this.addr,a),c6(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?sb(h3):e6;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function f8(e,t,n){let r=this.cache,i=t.length,a=l6(n,i);s6(r,a)||(e.uniform1iv(this.addr,a),c6(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||g3,a[e])}var p8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return u6;case 35664:return d6;case 35665:return f6;case 35666:return p6;case 35674:return m6;case 35675:return h6;case 35676:return g6;case 5124:case 35670:return _6;case 35667:case 35671:return eb;case 35668:case 35672:return tb;case 35669:case 35673:return nb;case 5125:return rb;case 36294:return ib;case 36295:return ab;case 36296:return ob;case 35678:case 36198:case 36298:case 36306:case 35682:return cb;case 35679:case 36299:case 36307:return lb;case 35680:case 36300:case 36308:case 36293:return ub;case 36289:case 36303:case 36311:case 36292:return db}}(t.type)}},m8=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return fb;case 35664:return pb;case 35665:return mb;case 35666:return hb;case 35674:return gb;case 35675:return _b;case 35676:return e8;case 5124:case 35670:return t8;case 35667:case 35671:return n8;case 35668:case 35672:return r8;case 35669:case 35673:return i8;case 5125:return a8;case 36294:return o8;case 36295:return s8;case 36296:return c8;case 35678:case 36198:case 36298:case 36306:case 35682:return l8;case 35679:case 36299:case 36307:return u8;case 35680:case 36300:case 36308:case 36293:return d8;case 36289:case 36303:case 36311:case 36292:return f8}}(t.type)}},h8=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},g8=/(\w+)(\])?(\[|\.)?/g;function _8(e,t){e.seq.push(t),e.map[t.id]=t}function ex(e,t,n){let r=e.name,i=r.length;for(g8.lastIndex=0;;){let a=g8.exec(r),o=g8.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_8(n,l===void 0?new p8(s,e,t):new m8(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new h8(s),_8(n,e)),n=e}}}var tx=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);ex(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function nx(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var rx=37297,ix=0,ax=new q;function ox(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var sx={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},cx=new K;function lx(e){return e!==``}function ux(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function dx(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var fx=/^[ \t]*#include +<([\w\d./]+)>/gm;function px(e){return e.replace(fx,mx)}function mx(e,t){let n=Z[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return px(n)}var hx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gx(e){return e.replace(hx,_x)}function _x(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function e5(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var t5={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},n5={302:`ENVMAP_MODE_REFRACTION`},r5={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function i5(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return t5[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:n5[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:r5[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(lx).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(lx).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(lx).join(`
`)).length>0&&(g+=`
`)):(h=[e5(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(lx).join(`
`),g=[e5(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Z.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=sx[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Z.colorspace_pars_fragment,function(e,t){let n=function(e){ur._getMatrix(ax,ur.workingColorSpace,e);let t=`mat3( ${ax.elements.map(e=>e.toFixed(4))} )`;switch(ur.getTransfer(e)){case nn:return[t,`LinearTransferOETF`];case B:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(ur.getLuminanceCoefficients(cx),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${cx.x.toFixed(4)}, ${cx.y.toFixed(4)}, ${cx.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(lx).join(`
`)),o=px(o),o=ux(o,n),o=dx(o,n),s=px(s),s=ux(s,n),s=dx(s,n),o=gx(o),s=gx(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=nx(i,i.VERTEX_SHADER,v),x=nx(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=ox(i,b,`vertex`),n=ox(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new tx(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,rx)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ix++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var a5=0,o5=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new s5(e),t.set(e,n)),n}},s5=class{constructor(e){this.id=a5++,this.code=e,this.usedTimes=0}};function c5(e,t,n,r,i,a){let o=new ta,s=new o5,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=i4[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),M=m.isInstancedMesh===!0,N=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,P=!!x,F=P&&x.isPMREMTexture===!0,re=!!i.aoMap,I=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,et=ue&&!!i.clearcoatMap,tt=ue&&!!i.clearcoatNormalMap,nt=ue&&!!i.clearcoatRoughnessMap,rt=de&&!!i.diffuseRoughnessMap,it=me&&!!i.iridescenceMap,at=me&&!!i.iridescenceThicknessMap,ot=he&&!!i.sheenColorMap,st=he&&!!i.sheenRoughnessMap,ct=!!i.specularMap,lt=!!i.specularColorMap,ut=!!i.specularIntensityMap,dt=ge&&!!i.transmissionMap,ft=ge&&!!i.thicknessMap,pt=!!i.gradientMap,mt=!!i.alphaMap,ht=i.alphaTest>0,R=!!i.alphaHash,gt=!!i.extensions,_t=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(_t=e.toneMapping);let en=F?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,tn={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:N,batchingColor:N&&m._colorsTexture!==null,instancing:M,instancingColor:M&&m.instanceColor!==null,instancingMorph:M&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:ur.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:P,envMapMode:P&&x.mapping,envMapPMREM:F,envMapMaxLod:F?en.length-1:null,envMapSize:F?en[0].width:null,aoMap:re,lightMap:I,bumpMap:ie,normalMap:L,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:et,clearcoatNormalMap:tt,clearcoatRoughnessMap:nt,diffuseRoughness:de,diffuseRoughnessMap:rt,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:it,iridescenceThicknessMap:at,sheen:he,sheenColorMap:ot,sheenRoughnessMap:st,specularMap:ct,specularColorMap:lt,specularIntensityMap:ut,transmission:ge,transmissionMap:dt,thicknessMap:ft,gradientMap:pt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:mt,alphaTest:ht,alphaHash:R,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:I&&p(i.lightMap.channel),bumpMapUv:ie&&p(i.bumpMap.channel),normalMapUv:L&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:et&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:tt&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:nt&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:at&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:ot&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:st&&p(i.sheenRoughnessMap.channel),specularMapUv:ct&&p(i.specularMap.channel),specularColorMapUv:lt&&p(i.specularColorMap.channel),specularIntensityMapUv:ut&&p(i.specularIntensityMap.channel),transmissionMapUv:dt&&p(i.transmissionMap.channel),thicknessMapUv:ft&&p(i.thicknessMap.channel),alphaMapUv:mt&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(L||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||mt),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:_t,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&ur.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&ur.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:gt&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(gt&&i.extensions.multiDraw===!0||N)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return tn.vertexUv1s=c.has(1),tn.vertexUv2s=c.has(2),tn.vertexUv3s=c.has(3),c.clear(),tn},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=i4[t];n=c1.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new i5(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function l5(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function u5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function d5(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function f5(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||u5),r.length>1&&r.sort(t||d5),i.length>1&&i.sort(t||d5)}}}function p5(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new f5,e.set(t,[i])):n>=r.length?(i=new f5,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function m5(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new K,color:new J};break;case`SpotLight`:n={position:new K,direction:new K,color:new J,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new K,color:new J,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new K,skyColor:new J,groundColor:new J};break;case`RectAreaLight`:n={color:new J,position:new K,halfWidth:new K,halfHeight:new K}}return e[t.id]=n,n}}}var h5=0;function g5(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function _5(e){let t=new m5,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new G,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new K,a=new ci,o=new ci;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(g5);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=Q.LTC_FLOAT_1,r.rectAreaLTC2=Q.LTC_FLOAT_2):(r.rectAreaLTC1=Q.LTC_HALF_1,r.rectAreaLTC2=Q.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=h5++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function e7(e){let t=new _5(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function t7(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new e7(e),t.set(n,[a])):r>=i.length?(a=new e7(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var n7=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,r7=`uniform sampler2D shadow_pass;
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
}`,i7=[new K(1,0,0),new K(-1,0,0),new K(0,1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1)],a7=[new K(0,-1,0),new K(0,-1,0),new K(0,0,1),new K(0,0,-1),new K(0,-1,0),new K(0,-1,0)],o7=new ci,s7=new K,c7=new K;function l7(e,t,n){let r=new ep,i=new G,a=new G,s=new ri,c=new h1,l=new g1,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new d1({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new G},radius:{value:4}},vertexShader:n7,fragmentShader:r7}),_=p.clone();_.defines.HORIZONTAL_PASS=1;let v=new sl;v.setAttribute(`position`,new lc(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new X(v,p),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(t,n,c){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let _=x!==this.type;_&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){H(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;i.copy(f.mapSize);let v=f.getFrameExtents();i.multiply(v),a.copy(f.mapSize),(i.x>d||i.y>d)&&(i.x>d&&(a.x=Math.floor(d/v.x),i.x=a.x*v.x,f.mapSize.x=a.x),i.y>d&&(a.y=Math.floor(d/v.y),i.y=a.y*v.y,f.mapSize.y=a.y));let y=e.state.buffers.depth.getReversed();if(f.camera._reversedDepth=y,f.map===null||_===!0){if(f.map!==null&&(f.map.depthTexture!==null&&(f.map.depthTexture.dispose(),f.map.depthTexture=null),f.map.dispose()),this.type===3){if(u.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}f.map=new ai(i.x,i.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),f.map.texture.name=u.name+`.shadowMap`,f.map.depthTexture=new sm(i.x,i.y,h),f.map.depthTexture.name=u.name+`.shadowMapDepth`,f.map.depthTexture.format=T,f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=_m,f.map.depthTexture.magFilter=_m}else u.isPointLight?(f.map=new f2(i.x),f.map.depthTexture=new cm(i.x,m)):(f.map=new ai(i.x,i.y),f.map.depthTexture=new sm(i.x,i.y,m)),f.map.depthTexture.name=u.name+`.shadowMap`,f.map.depthTexture.format=T,this.type===1?(f.map.depthTexture.compareFunction=y?518:515,f.map.depthTexture.minFilter=o,f.map.depthTexture.magFilter=o):(f.map.depthTexture.compareFunction=null,f.map.depthTexture.minFilter=_m,f.map.depthTexture.magFilter=_m);f.camera.updateProjectionMatrix()}f.map.isWebGLCubeRenderTarget!==!0&&(f.map.width!==i.x||f.map.height!==i.y)&&f.map.setSize(i.x,i.y);let b=f.map.isWebGLCubeRenderTarget?6:f.getViewportCount();u.isPointLight!==!0&&f.updateMatrices(u,c);let x=f.camera.layers.mask&0xfffffffe?f.camera.layers:c.layers;for(let t=0;t<b;t++){let i=f.getCamera(t);if(u.isPointLight){let e=f.camera,n=f.matrix,r=u.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),s7.setFromMatrixPosition(u.matrixWorld),e.position.copy(s7),c7.copy(e.position),c7.add(i7[t]),e.up.copy(a7[t]),e.lookAt(c7),e.updateMatrixWorld(),n.makeTranslation(-s7.x,-s7.y,-s7.z),o7.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),f._frustum.setFromProjectionMatrix(o7,e.coordinateSystem,e.reversedDepth)}if(f.map.isWebGLCubeRenderTarget)e.setRenderTarget(f.map,t),e.clear();else{t===0&&(e.setRenderTarget(f.map),e.clear());let n=f.getViewport(t);s.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),p.viewport(s)}r=f.getFrustum(t),w(n,c,i,u,x,this.type)}f.isPointLightShadow!==!0&&this.type===3&&S(f,c),f.needsUpdate=!1}x=this.type,b.needsUpdate=!1,e.setRenderTarget(l,u,f)};function S(n,r){let a=t.update(y);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,_.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,_.needsUpdate=!0),n.mapPass===null?n.mapPass=new ai(i.x,i.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),p.uniforms.shadow_pass.value=n.map.depthTexture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,p,y,null),_.uniforms.shadow_pass.value=n.mapPass.texture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,_,y,null)}function C(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,E)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=C(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=C(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)w(l[e],i,a,o,s,c)}function E(e){e.target.removeEventListener(`dispose`,E);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function u7(e,t){let n=new function(){let t=!1,n=new ri,r=null,i=new ri(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=dn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,ee=e.getParameter(e.VERSION);ee.indexOf(`WebGL`)===-1?ee.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(ee)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(ee)[1]),A=j>=1);let M=null,N={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),P=new ri().fromArray(te),F=new ri().fromArray(ne);function re(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let I={};I[e.TEXTURE_2D]=re(e.TEXTURE_2D,e.TEXTURE_2D,1),I[e.TEXTURE_CUBE_MAP]=re(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),I[e.TEXTURE_2D_ARRAY]=re(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),I[e.TEXTURE_3D]=re(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ie(e.CULL_FACE),se(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?L(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:L,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),M!==t&&(e.activeTexture(t),M=t)},bindTexture:function(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+k-1:M);let i=N[r];i===void 0&&(i={type:void 0,texture:void 0},N[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||I[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=N[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){P.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),P.copy(t))},viewport:function(t){F.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),F.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},M=null,N={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new J(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,P.set(0,0,e.canvas.width,e.canvas.height),F.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function d7(e,t,n,r,l,u,d){let f=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,p=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),m=new G,h=new WeakMap,g=new Set,_,v=new WeakMap,y=new Set,b=new FinalizationRegistry(e=>y.delete(e)),x=!1;try{x=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function S(e,t){return x?new OffscreenCanvas(e,t):on(`canvas`)}function C(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);_===void 0&&(_=S(n,a));let o=t?S(n,a):_;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function w(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function T(t){e.generateMipmap(t)}function D(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function O(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?nn:ur.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function k(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function A(e,t){return w(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function j(e){let t=new WeakRef(e);r.get(e).__ref=t,y.add(t),b.register(e,t,t)}function ee(e){let t=r.get(e).__ref;t!==void 0&&(y.delete(t),b.unregister(t))}function M(e){te(e.target)}function N(e){ne(e.target)}function te(e){e.removeEventListener(`dispose`,M),ee(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=v.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&v.delete(n)}r.remove(e)}(e),e.isVideoTexture&&h.delete(e),e.isHTMLTexture&&g.delete(e)}function ne(t){t.removeEventListener(`dispose`,N),ee(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&te(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),d.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=v.get(i);delete a[n.__cacheKey],d.memory.textures--}let F=0;function re(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=d.render.frame;h.get(e)!==t&&(h.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{le(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function I(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?function(t,i,a){if(i.image.length!==6)return;let o=se(t,i),s=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+a);let c=r.get(s);if(s.version!==c.__version||o===!0){n.activeTexture(e.TEXTURE0+a);let t=ur.getPrimaries(ur.workingColorSpace),r=i.colorSpace===``?null:ur.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=C(i.image[e],!0,l.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=_e(i,m[e]);let h=m[0],g=u.convert(i.format,i.colorSpace),_=u.convert(i.type),v=O(i.internalFormat,g,_,i.normalized,i.colorSpace),y=i.isVideoTexture!==!0,b=c.__version===void 0||o===!0,x=s.dataReady,S=A(i,h),D;if(oe(e.TEXTURE_CUBE_MAP,i),i.isDepthTexture){if(v=k(i.format===E,i.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let a=D[r];i.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(D=i.mipmaps,y&&b){D.length>0&&S++;let t=et(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}w(i)&&i.mipmapsAutoUpdate===!0&&T(e.TEXTURE_CUBE_MAP),c.__version=s.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let ie={[si]:e.REPEAT,[nd]:e.CLAMP_TO_EDGE,[gm]:e.MIRRORED_REPEAT},L={[_m]:e.NEAREST,[i]:e.NEAREST_MIPMAP_NEAREST,[a]:e.NEAREST_MIPMAP_LINEAR,[o]:e.LINEAR,[s]:e.LINEAR_MIPMAP_NEAREST,[c]:e.LINEAR_MIPMAP_LINEAR},ae={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function oe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&un(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=_m,s=s!==1003&&s!==1006&&a.mipmaps.length>0?i:_m),e.texParameteri(n,e.TEXTURE_WRAP_S,ie[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,ie[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,ie[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,L[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,L[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ae[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let i=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,i.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,l.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function se(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M),j(n));let i=n.source,a=v.get(i);a===void 0&&(a={},v.set(i,a));let o=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},d.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ce(e,t,n){return Math.floor(Math.floor(e/n)/t)}function le(t,i,a){let o=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(o=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(o=e.TEXTURE_3D);let s=se(t,i),c=i.source;n.bindTexture(o,t.__webglTexture,e.TEXTURE0+a);let d=r.get(c);if(c.version!==d.__version||s===!0){if(n.activeTexture(e.TEXTURE0+a),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=ur.getPrimaries(ur.workingColorSpace),r=i.colorSpace===``?null:ur.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let r=C(i.image,!1,l.maxTextureSize);r=_e(i,r);let f=u.convert(i.format,i.colorSpace),p=u.convert(i.type),m=O(i.internalFormat,f,p,i.normalized,i.colorSpace,i.isVideoTexture);oe(o,i);let h,_=i.mipmaps,v=i.isVideoTexture!==!0,y=d.__version===void 0||s===!0,b=c.dataReady,x=A(i,r);if(i.isDepthTexture)m=k(i.format===E,i.type),y&&(v?n.texStorage2D(e.TEXTURE_2D,1,m,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,null));else if(i.isDataTexture){if(_.length>0){v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data);i.generateMipmaps=!1}else v?(y&&n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height),b&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ce(n.start,r.width,4),c=ce(t.start,r.width,4);n.start<=i+1&&a===c&&ce(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(i,r,f,p)):n.texImage2D(e.TEXTURE_2D,0,m,r.width,r.height,0,f,p,r.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){v&&y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,_[0].width,_[0].height,r.depth);for(let t=0,a=_.length;t<a;t++)if(h=_[t],i.format!==1023){if(f!==null){if(v){if(b){if(i.layerUpdates.size>0){let r=l2(h.width,h.height,i.format,i.type);for(let a of i.layerUpdates){let i=h.data.subarray(a*r/h.data.BYTES_PER_ELEMENT,(a+1)*r/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,a,h.width,h.height,1,f,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,h.width,h.height,r.depth,f,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,m,h.width,h.height,r.depth,0,f,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{v&&y&&n.texStorage2D(e.TEXTURE_2D,x,m,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)h=_[t],i.format===1023?v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,f,p,h.data):f===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,f,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(v){if(y&&n.texStorage3D(e.TEXTURE_2D_ARRAY,x,m,r.width,r.height,r.depth),b){if(i.layerUpdates.size>0){let t=l2(r.width,r.height,i.format,i.type);for(let a of i.layerUpdates){let i=r.data.subarray(a*t/r.data.BYTES_PER_ELEMENT,(a+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,r.width,r.height,1,f,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,r.width,r.height,r.depth,0,f,p,r.data)}else if(i.isData3DTexture)v?(y&&n.texStorage3D(e.TEXTURE_3D,x,m,r.width,r.height,r.depth),b&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,f,p,r.data)):n.texImage3D(e.TEXTURE_3D,0,m,r.width,r.height,r.depth,0,f,p,r.data);else if(i.isFramebufferTexture){if(y){if(v)n.texStorage2D(e.TEXTURE_2D,x,m,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<x;r++)n.texImage2D(e.TEXTURE_2D,r,m,t,i,0,f,p,null),t>>=1,i>>=1}}}else if(i.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let a=e.canvas,o;if(a.getAttribute(`content`)!==`drawable`&&a.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==a){a.appendChild(r),g.add(i),a.onpaint=e=>{let t=e.changedElements;for(let e of g)t.includes(e.image)&&(e.needsUpdate=!0)},a.requestPaint();return}try{o=a.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;a.requestPaint();return}let s=Math.ceil(o.width),c=Math.ceil(o.height);if(s===0||c===0)return;(y||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=et(_[0]);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)h=_[t],v?b&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,f,p,h):n.texImage2D(e.TEXTURE_2D,t,m,f,p,h);i.generateMipmaps=!1}else if(v){if(y){let t=et(r);n.texStorage2D(e.TEXTURE_2D,x,m,t.width,t.height)}b&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,f,p,r)}else n.texImage2D(e.TEXTURE_2D,0,m,f,p,r);w(i)&&i.mipmapsAutoUpdate===!0&&T(o),d.__version=c.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ue(t,i,a,o,s,c){let l=u.convert(a.format,a.colorSpace),d=u.convert(a.type),p=O(a.internalFormat,l,d,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>c),r=Math.max(1,i.height>>c);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?n.texImage3D(s,c,p,t,r,i.depth,0,l,d,null):n.texImage2D(s,c,p,t,r,0,l,d,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,o,s,h.__webglTexture,0,he(i)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,o,s,h.__webglTexture,c),n.bindFramebuffer(e.FRAMEBUFFER,null)}function de(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=k(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ge(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=u.convert(a.format,a.colorSpace),s=u.convert(a.type),c=O(a.internalFormat,o,s,a.normalized,a.colorSpace);ge(n)?f.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,he(n),c,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,he(n),c,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,c,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function fe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let c=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&c.width===i.width&&c.height===i.height||(c.width=i.width,c.height=i.height,i.depthTexture.needsUpdate=!0),o?I(i.depthTexture,0):re(i.depthTexture,0);let l=s.__webglTexture,u=he(i),d=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else if(i.depthTexture.format===1027)ge(i)?f.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,d,l,0,u):e.framebufferTexture2D(e.FRAMEBUFFER,p,d,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function pe(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)fe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?fe(i.__webglFramebuffer[0],t,0):fe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),de(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),de(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let me=[];function he(e){return Math.min(l.maxSamples,e.samples)}function ge(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function _e(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(ur.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(m.width=e.naturalWidth||e.width,m.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(m.width=e.displayWidth,m.height=e.displayHeight):(m.width=e.width,m.height=e.height),m}this.allocateTextureUnit=function(){let e=F;return e>=l.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+l.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=re,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?le(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=I,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ue(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&pe(t)},this.setupRenderTarget=function(t){let i=t.texture,a=r.get(t),o=r.get(i);t.addEventListener(`dispose`,N),j(t);let s=t.textures,c=t.isWebGLCubeRenderTarget===!0,l=s.length>1;if(l||(o.__webglTexture===void 0&&(o.__webglTexture=e.createTexture()),o.__version=i.version,d.memory.textures++),c){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(l)for(let t=0,n=s.length;t<n;t++){let n=r.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),d.memory.textures++)}if(t.samples>0&&ge(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let r=s[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=u.convert(r.format,r.colorSpace),o=u.convert(r.type),c=O(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),l=he(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,l,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),de(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(c){n.bindTexture(e.TEXTURE_CUBE_MAP,o.__webglTexture),oe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ue(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);w(i)?T(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(l){for(let i=0,o=s.length;i<o;i++){let o=s[i],c=r.get(o),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(l,c.__webglTexture),oe(l,o),ue(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,l,0),w(o)&&T(l)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,o.__webglTexture),oe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ue(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ue(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);w(i)?T(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&pe(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(w(a)&&a.mipmapsAutoUpdate===!0){let t=D(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),T(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(ge(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=r.get(t),u=i.length>1;if(u)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),p===!0&&(me.length=0,me.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&me.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,me))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&p){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=ue,this.useMultisampledRTT=ge,this.dispose=function(){for(let e of y){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ne(t):te(t))}y.clear(),g.clear()}}function f7(e,t){return{convert:function(n,r=``){let i,a=ur.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var p7=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,m7=`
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

}`,h7=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new lm(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new d1({vertexShader:p7,fragmentShader:m7,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new X(new e1(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},g7=class extends fn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new h7,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new G,k=null,A=null,j=new iy;j.viewport=new ri;let ee=new iy;ee.viewport=new ri;let M=[j,ee],N=new my,te=null,ne=null;function P(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function F(){r.removeEventListener(`select`,P),r.removeEventListener(`selectstart`,P),r.removeEventListener(`selectend`,P),r.removeEventListener(`squeeze`,P),r.removeEventListener(`squeezestart`,P),r.removeEventListener(`squeezeend`,P),r.removeEventListener(`end`,F),r.removeEventListener(`inputsourceschange`,re);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}te=null,ne=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function I(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new io,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new io,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new io,C[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if((r=u)!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,P),r.addEventListener(`selectstart`,P),r.addEventListener(`selectend`,P),r.addEventListener(`squeeze`,P),r.addEventListener(`squeezestart`,P),r.addEventListener(`squeezeend`,P),r.addEventListener(`end`,F),r.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new ai(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new sm(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new ai(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),N.near=ee.near=j.near=t,N.far=ee.far=j.far=n,(te!==N.near||ne!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),te=N.near,ne=N.far),N.layers.mask=e.layers.mask|6,j.layers.mask=N.layers.mask&-5,ee.layers.mask=N.layers.mask&-3;let i=e.parent,a=N.cameras;I(N,i);for(let e=0;e<a.length;e++)I(a[e],i);N.projectionMatrix.copy(j.projectionMatrix),N.projectionMatrixInverse.copy(j.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=hn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,N,i)},this.getCamera=function(){return N},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(N)},this.getCameraTexture=function(e){return v[e]};let ie=null,L=new u2;L.setAnimationLoop(function(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==N.cameras.length&&(N.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=M[n];o===void 0&&(o=new iy,o.layers.enable(n),o.viewport=new ri,M[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(N.matrix.copy(o.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),i===!0&&N.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new lm,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ie&&ie(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}),this.setAnimationLoop=function(e){ie=e},this.dispose=function(){}}},_7=new ci,e9=new q;e9.set(-1,0,0,0,1,0,0,0,1);function t9(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(_7.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(e9),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,s1(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function n9(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var r9=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),i9=null,a9=class{constructor(e={}){let{canvas:t=function(){let e=on(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:s=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:p=`default`,failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:b=!1,outputBufferType:x=l}=e;this.isWebGLRenderer=!0;let S;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);S=n.getContextAttributes().alpha}else S=a;let C=x,w=new Set([j,A,O]),T=new Set([l,m,f,y,_,v]),E=new Uint32Array(4),D=new Int32Array(4),ee={textures:[],min:[],max:[],resolution:[],intensity:[]},M=null,N=null,te=[],ne=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,re=!1,I=null,ie=null,L=null,ae=null;this._outputColorSpace=tn;let oe=0,se=0,ce=null,le=-1,ue=null,de=new ri,fe=new ri,pe=null,me=new J(0),he=0,ge=t.width,_e=t.height,et=1,tt=null,nt=null,rt=new ri(0,0,ge,_e),it=new ri(0,0,ge,_e),at=!1,ot=new ep,st=new np,ct=!1,lt=!1,ut=new ci,dt=new K,ft=new ri,pt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function ht(){return ce===null?et:1}let R=n;function gt(e,n){return t.getContext(e,n)}let _t,en,z,nn,B,V,rn,sn,ln,un,dn,fn,pn,mn,hn,gn,W,_n,er,tr,nr,rr,G;try{let e={alpha:!0,depth:r,stencil:i,antialias:s,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:p,failIfMajorPerformanceCaveat:h};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,or,!1),t.addEventListener(`webglcontextrestored`,q,!1),t.addEventListener(`webglcontextcreationerror`,sr,!1),R===null){let t=`webgl2`;if((R=gt(t,e))===null)throw gt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}ir()}catch(e){throw t.removeEventListener(`webglcontextlost`,or,!1),t.removeEventListener(`webglcontextrestored`,q,!1),t.removeEventListener(`webglcontextcreationerror`,sr,!1),U(`WebGLRenderer: `+e.message),e}function ir(){_t=new a3(R),_t.init(),nr=new f7(R,_t),en=new d4(R,_t,e,nr),z=new u7(R,_t),en.reversedDepthBuffer&&b&&z.buffers.depth.setReversed(!0),ie=R.createFramebuffer(),L=R.createFramebuffer(),ae=R.createFramebuffer(),nn=new c3(R),B=new l5,V=new d7(R,_t,z,B,en,nr,nn),rn=new i3(F),sn=new d2(R),rr=new l4(R,sn),ln=new o3(R,sn,nn,rr),un=new u3(R,ln,sn,rr,nn),_n=new l3(R,en,V),hn=new f4(B),dn=new c5(F,rn,_t,en,rr,hn),fn=new t9(F,B),pn=new p5,mn=new t7(_t),W=new c4(F,rn,z,un,S,u),gn=new l7(F,un,en),G=new n9(R,nn,en,z),er=new u4(R,_t,nn),tr=new s3(R,_t,nn),nn.programs=dn.programs,F.capabilities=en,F.extensions=_t,F.properties=B,F.renderLists=pn,F.shadowMap=gn,F.state=z,F.info=nn}C!==1009&&(P=new f3(C,t.width,t.height,s,r,i));let ar=new g7(F,R);function or(e){e.preventDefault(),cn(`WebGLRenderer: Context Lost.`),re=!0}function q(){cn(`WebGLRenderer: Context Restored.`),re=!1;let e=nn.autoReset,t=gn.enabled,n=gn.autoUpdate,r=gn.needsUpdate,i=gn.type;ir(),nn.autoReset=e,gn.enabled=t,gn.autoUpdate=n,gn.needsUpdate=r,gn.type=i}function sr(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function cr(e){let t=e.target;t.removeEventListener(`dispose`,cr),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){dn.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&dn.releaseShaderCache(e)})(e),B.remove(e)}(t)}function lr(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),ct===!0&&hn.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,ii(e,t,r),e.side=0,e.needsUpdate=!0,ii(e,t,r),e.side=2):ii(e,t,r)}this.xr=ar,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=_t.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(e){e!==void 0&&e!==et&&(et=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){ar.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*et),t.height=Math.floor(n*et),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*et,_e*et).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,et=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(C===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(rt)},this.setViewport=function(e,t,n,r){e.isVector4?rt.set(e.x,e.y,e.z,e.w):rt.set(e,t,n,r),z.viewport(de.copy(rt).multiplyScalar(ht()).round())},this.getScissor=function(e){return e.copy(it)},this.setScissor=function(e,t,n,r){e.isVector4?it.set(e.x,e.y,e.z,e.w):it.set(e,t,n,r),z.scissor(fe.copy(it).multiplyScalar(ht()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(e){z.setScissorTest(at=e)},this.setOpaqueSort=function(e){tt=e},this.setTransparentSort=function(e){nt=e},this.getClearColor=function(e){return e.copy(W.getClearColor())},this.setClearColor=function(){W.setClearColor(...arguments)},this.getClearAlpha=function(){return W.getClearAlpha()},this.setClearAlpha=function(){W.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ce!==null){let t=ce.texture.format;e=w.has(t)}if(e){let e=ce.texture.type,t=T.has(e),n=W.getClearColor(),r=W.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(E[0]=i,E[1]=a,E[2]=o,E[3]=r,R.clearBufferuiv(R.COLOR,0,E)):(D[0]=i,D[1]=a,D[2]=o,D[3]=r,R.clearBufferiv(R.COLOR,0,D))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,or,!1),t.removeEventListener(`webglcontextrestored`,q,!1),t.removeEventListener(`webglcontextcreationerror`,sr,!1),P!==null&&P.dispose(),W.dispose(),pn.dispose(),mn.dispose(),V.dispose(),B.dispose(),rn.dispose(),un.dispose(),ln.dispose(),rr.dispose(),G.dispose(),dn.dispose(),ar.dispose(),ar.removeEventListener(`sessionstart`,fr),ar.removeEventListener(`sessionend`,pr),mr.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=pt);let s=i.isMesh&&i.matrixWorld.determinantAffine()<0,c=function(e,t,n,r,i){t.isScene!==!0&&(t=pt),V.resetTextureUnits();let a=t.fog,s=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,c=ce===null?F.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:ur.workingColorSpace,l=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,u=rn.get(r.envMap||s,l),d=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(_=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=B.get(r),x=N.state.lights;if(ct===!0&&(lt===!0||e!==ue)){let t=e===ue&&r.id===le;hn.setState(r,e,t)}let S=!1,C=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version||i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===u?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==hn.numPlanes||b.numIntersection!==hn.numIntersection)?S=!0:b.vertexAlphas===d&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.morphTargetsCount===y&&b.numLightProbeGrids===ni(N.state.lightProbeGridArray)?(b.outputColorSpace!==c||b.toneMapping!==_)&&(C=!0):S=!0:S=!0:(S=!0,b.__version=r.version);let w=b.currentProgram;(S===!0||C===!0)&&(w=C===!0?function(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=ii(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,c,_):ii(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,w,b));let T=!1,E=!1,D=!1,O=w.getUniforms(),A=b.uniforms;if(z.useProgram(w.program)&&(D=E=T=!0),r.id!==le&&(le=r.id,E=!0),T||ue!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(R,`projectionMatrix`,e.projectionMatrix),O.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(R,dt.setFromMatrixPosition(e.matrixWorld)),en.logarithmicDepthBuffer&&O.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,D=E=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&O.setValue(R,`sunShadowMap`,x.state.sunShadowMap,V),x.state.directionalShadowMap.length>0&&O.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,V),x.state.spotShadowMap.length>0&&O.setValue(R,`spotShadowMap`,x.state.spotShadowMap,V),x.state.pointShadowMap.length>0&&O.setValue(R,`pointShadowMap`,x.state.pointShadowMap,V)),i.isSkinnedMesh){O.setOptional(R,i,`bindMatrix`),O.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(O.setOptional(R,i,`batchingTexture`),O.setValue(R,`batchingTexture`,i._matricesTexture,V),O.setOptional(R,i,`batchingIdTexture`),O.setValue(R,`batchingIdTexture`,i._indirectTexture,V),O.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&_n.update(i,n,w),(E||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,O.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(i9===null&&(i9=new af(r9,16,16,k,g),i9.name=`DFG_LUT`,i9.minFilter=o,i9.magFilter=o,i9.wrapS=nd,i9.wrapT=nd,i9.generateMipmaps=!1,i9.needsUpdate=!0),i9)),E){if(O.setValue(R,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,D),a&&r.fog===!0&&fn.refreshFogUniforms(A,a),fn.refreshMaterialUniforms(A,r,et,_e,N.state.transmissionRenderTarget[e.id]),b.needsLights&&b.numLightProbeGrids>0){let e=ee,t=0;for(let n of N.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;A.probesSH.value=e.textures,A.probesMin.value=e.min,A.probesMax.value=e.max,A.probesResolution.value=e.resolution,A.probesIntensity.value=e.intensity}tx.upload(R,oi(b),A,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(tx.upload(R,oi(b),A,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(R,`center`,i.center),O.setValue(R,`modelViewMatrix`,i.modelViewMatrix),O.setValue(R,`normalMatrix`,i.normalMatrix),O.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];G.update(n,w),G.bind(n,w)}}return w}(e,t,n,r,i);z.setMaterial(r,s);let l=n.index,u=1;if(r.wireframe===!0){if((l=ln.getWireframeAttribute(n))===void 0)return;u=2}let d=n.drawRange,f=n.attributes.position,p=d.start*u,m=(d.start+d.count)*u;a!==null&&(p=Math.max(p,a.start*u),m=Math.min(m,(a.start+a.count)*u)),l===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,l.count));let h=m-p;if(h<0||h===1/0)return;rr.setup(i,r,c,n,l);let _,v=er;if(l!==null&&(_=sn.get(l),(v=tr).setIndex(_)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*ht()),v.setMode(R.LINES)):v.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*ht()),i.isLineSegments?v.setMode(R.LINES):i.isLineLoop?v.setMode(R.LINE_LOOP):v.setMode(R.LINE_STRIP)}else i.isPoints?v.setMode(R.POINTS):i.isSprite&&v.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(_t.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=l?sn.get(l).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),N=mn.get(n),N.init(t),ne.push(N),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(N.pushLight(e),e.castShadow&&N.pushShadow(e))}),N.setupLights(),I!==null&&I.updateLights(N.state.lightsArray),lt=this.localClippingEnabled,(ct=hn.init(this.clippingPlanes,lt))===!0&&hn.setGlobalState(this.clippingPlanes,t),I!==null&&gn.render(N.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lr(o,n,t,e),r.add(o)}else lr(i,n,t,e),r.add(i)}}),N=ne.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}_t.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let dr=null;function fr(){mr.stop()}function pr(){mr.start()}let mr=new u2;function hr(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)N.pushLight(e),e.castShadow&&N.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?st:ot;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&ft.setFromMatrixPosition(e.matrixWorld).applyMatrix4(ut);let i=un.update(e),a=e.material;a.visible&&M.push(e,i,a,n,ft.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?st:ot;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=un.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),ft.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),ft.copy(e.boundingSphere.center)),ft.applyMatrix4(e.matrixWorld).applyMatrix4(ut)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&M.push(e,i,c,n,ft.z,s,t)}}else a.visible&&M.push(e,i,a,n,ft.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)hr(i[e],t,n,r)}function gr(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;N.setupLightsView(n),ct===!0&&hn.setGlobalState(F.clippingPlanes,n),r&&z.viewport(de.copy(r)),i.length>0&&ei(i,t,n),a.length>0&&ei(a,t,n),o.length>0&&ei(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function _r(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(N.state.transmissionRenderTarget[r.id]===void 0){let e=_t.has(`EXT_color_buffer_half_float`)||_t.has(`EXT_color_buffer_float`);N.state.transmissionRenderTarget[r.id]=new ai(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,en.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ur.workingColorSpace})}let a=N.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),u=F.getActiveCubeFace(),d=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(me),(he=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),mt&&W.render(n);let f=F.toneMapping;F.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),N.setupLightsView(r),ct===!0&&hn.setGlobalState(F.clippingPlanes,r),ei(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),_t.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,ti(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}F.setRenderTarget(s,u,d),F.setClearColor(me,he),p!==void 0&&(r.viewport=p),F.toneMapping=f}function ei(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&ti(o,t,n,s,l,c)}}function ti(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function ni(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function ii(e,t,n){t.isScene!==!0&&(t=pt);let r=B.get(e),i=N.state.lights,a=N.state.shadowsArray,o=i.state.version,s=dn.getParameters(e,i.state,a,t,n,N.state.lightProbeGridArray),c=dn.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=rn.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,cr),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return si(e,s),d}else s.uniforms=dn.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=dn.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=hn.uniform),si(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=ni(N.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function oi(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=tx.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function si(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function li(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=en.textureFormatReadable(e.format),t.__typeReadable=en.textureTypeReadable(e.type)),t}mr.setAnimationLoop(function(e){dr&&dr(e)}),typeof self<`u`&&mr.setContext(self),this.setAnimationLoop=function(e){dr=e,ar.setAnimationLoop(e),e===null?mr.stop():mr.start()},ar.addEventListener(`sessionstart`,fr),ar.addEventListener(`sessionend`,pr),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;I!==null&&I.renderStart(e,t);let n=ar.enabled===!0&&ar.isPresenting===!0,r=P!==null&&(ce===null||n)&&P.begin(F,ce);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ar.enabled===!0&&ar.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(ar.cameraAutoUpdate===!0&&ar.updateCamera(t),t=ar.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,ce),N=mn.get(e,ne.length),N.init(t),N.state.textureUnits=V.getTextureUnits(),ne.push(N),ut.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?st.setFromArrayCamera(t):ot.setFromProjectionMatrix(ut,an,t.reversedDepth),lt=this.localClippingEnabled,ct=hn.init(this.clippingPlanes,lt),M=pn.get(e,te.length),M.init(),te.push(M),this.info.render.frame++,ar.enabled===!0&&ar.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&hr(e,t,-1/0,F.sortObjects)}hr(e,t,0,F.sortObjects),M.finish(),I!==null&&I.updateLights(N.state.lightsArray),F.sortObjects===!0&&M.sort(tt,nt),(mt=ar.enabled===!1||ar.isPresenting===!1||ar.hasDepthSensing()===!1)&&W.addToRenderList(M,e),this.info.autoReset===!0&&this.info.reset(),ct===!0&&hn.beginShadows();let i=N.state.shadowsArray;if(gn.render(i,e,t),ct===!0&&hn.endShadows(),(r&&P.hasRenderPass())===!1){let n=M.opaque,r=M.transmissive;if(N.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_r(n,r,e,i[t]);mt&&W.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gr(M,e,n,n.viewport)}}else r.length>0&&_r(n,r,e,t),mt&&W.render(e),gr(M,e,t)}ce!==null&&se===0&&(V.updateMultisampleRenderTarget(ce),V.updateRenderTargetMipmap(ce)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),rr.resetDefaultState(),le=-1,ue=null,ne.pop(),ne.length>0?(N=ne[ne.length-1],V.setTextureUnits(N.state.textureUnits),ct===!0&&hn.setGlobalState(F.clippingPlanes,N.state.camera)):N=null,te.pop(),M=te.length>0?te[te.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return oe},this.getActiveMipmapLevel=function(){return se},this.getRenderTarget=function(){return ce},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ce=e,oe=t,se=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,z.viewport(de),z.scissor(fe),z.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(rt).multiplyScalar(et).round(),fe.copy(it).multiplyScalar(et).round(),pe=at;if(n!==0&&(r=ie),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(de),z.scissor(fe),z.setScissorTest(pe),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=li(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,nr.convert(c),nr.convert(l),a)}finally{z.bindFramebuffer(R.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=z.getBoundFramebuffer(R.READ_FRAMEBUFFER);z.bindFramebuffer(R.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let f=li(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,nr.convert(u),nr.convert(d),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),z.bindFramebuffer(R.READ_FRAMEBUFFER,o);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,p),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(p),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),z.activeTexture(R.TEXTURE0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nr.convert(t.format),_=nr.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,L),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,ae);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){oe=0,se=0,ce=null,z.reset(),rr.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return an}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ur._getDrawingBufferColorSpace(e),t.unpackColorSpace=ur._getUnpackColorSpace()}},o9=JSON.parse(`[0.27,-48.81,5.71,0.91,0.33,-50.34,5.53,1.61,0.4,-77.07,4.78,1.25,0.4,61.22,5.58,0.41,0.46,-3.03,5.13,-0.13,0.49,-6.01,4.37,1.63,0.54,27.08,5.8,0.69,0.58,-29.72,5.04,-0.15,0.62,8.49,5.7,0.32,0.65,66.1,5.87,1.07,0.94,-17.34,4.55,-0.05,1.06,62.29,5.9,0.27,1.08,-16.53,5.78,1.08,1.13,-10.51,4.99,1.62,1.17,-71.44,5.59,-0.1,1.17,67.17,5.68,1.05,1.28,61.31,5.8,-0.07,1.33,-5.71,4.61,1.03,1.42,13.4,5.55,0.9,1.57,58.44,5.98,0.69,1.58,-49.08,5.7,0.52,1.61,64.2,5.57,-0.02,1.95,-22.51,5.93,0.14,2.01,-33.53,5.67,1.12,2.07,-8.82,5.99,1.03,2.1,29.09,2.07,-0.04,2.26,18.21,5.57,1.04,2.29,59.15,2.28,0.38,2.34,-27.99,5.42,0.41,2.35,-45.75,3.88,1.01,2.51,11.15,5.54,-0.06,2.51,-82.22,5.29,1.05,2.58,-5.25,5.84,0.97,2.58,46.07,5.01,0.41,2.68,-12.58,5.84,1.0,2.82,-15.47,4.89,0.49,2.89,-27.8,5.41,1.35,2.93,-35.13,5.24,0.46,3.04,-17.94,5.29,1.48,3.31,15.18,2.83,-0.19,3.33,-84.99,5.78,1.71,3.38,41.04,5.71,0.33,3.43,-26.02,5.94,1.55,3.62,-7.78,5.13,1.6,3.65,20.21,4.79,1.57,3.66,-18.93,4.44,1.64,3.73,-9.57,5.77,-0.08,4.04,-31.45,5.66,1.35,4.24,61.53,5.74,0.9,4.27,38.68,4.61,0.06,4.29,47.95,5.86,-0.08,4.58,36.79,4.51,0.05,4.66,31.52,5.88,-0.01,4.86,-8.82,3.56,1.21,5.02,-64.87,4.23,0.58,5.1,30.94,5.89,-0.1,5.15,8.19,5.38,1.34,5.16,-69.62,5.5,-0.05,5.19,32.91,5.79,1.59,5.28,37.97,5.16,0.44,5.37,-77.43,5.96,1.4,5.38,-28.98,5.18,1.01,5.44,-20.06,5.61,1.58,6.07,52.02,5.58,-0.11,6.2,61.83,5.38,0.01,6.28,53.05,5.72,-0.06,6.35,1.94,5.77,0.85,6.44,-77.25,2.82,0.62,6.55,-43.68,3.93,0.17,6.57,-42.31,2.4,1.08,6.81,-25.55,5.99,1.02,6.98,-33.01,4.86,1.63,7.01,17.89,5.01,1.58,7.06,44.39,5.18,0.04,7.11,-39.91,5.42,1.56,7.51,-3.96,5.72,1.54,7.53,29.75,5.2,0.27,7.58,59.98,5.94,-0.0,7.59,-23.79,5.17,0.13,7.61,-48.21,5.67,0.37,7.85,-48.8,4.76,0.02,7.86,33.58,5.88,1.13,7.89,-62.96,4.36,-0.06,7.89,-62.97,4.53,0.15,7.92,52.84,5.59,1.16,7.94,54.52,4.74,-0.1,8.1,6.96,5.69,-0.01,8.15,20.29,5.38,1.07,8.18,-63.03,5.07,0.04,8.25,62.93,4.17,0.13,8.29,54.9,5.93,1.04,8.42,-29.56,5.55,1.26,8.62,-52.37,5.57,0.47,8.81,-3.59,5.2,0.57,8.89,-0.51,5.94,0.44,8.92,-48.0,5.51,0.46,9.03,54.17,5.08,-0.1,9.11,60.33,5.78,0.29,9.19,44.49,5.14,1.59,9.2,15.23,5.89,-0.15,9.22,33.72,4.34,-0.12,9.24,53.9,3.69,-0.2,9.34,-24.77,5.57,0.71,9.34,35.4,5.45,0.89,9.64,29.31,4.34,0.87,9.79,49.35,5.45,1.64,9.83,30.86,3.27,1.27,9.84,21.25,5.88,0.85,9.97,-44.8,6,1.14,9.98,21.44,5.36,1.16,10.11,-59.45,5.89,0.56,10.13,56.54,2.24,1.17,10.18,-4.35,5.9,1.09,10.28,39.46,5.3,0.89,10.33,-46.09,4.59,0.95,10.44,-56.5,5.72,0.13,10.51,66.15,5.83,1.04,10.52,50.51,4.8,-0.1,10.62,-65.47,5.38,0.52,10.67,-60.26,5.99,1.32,10.84,-57.46,4.36,0.02,10.87,47.02,4.95,0.17,10.9,-17.99,2.04,1.02,11.05,-10.61,4.77,1.0,11.05,-38.42,5.9,1.14,11.11,47.86,5.66,-0.11,11.18,48.28,4.48,-0.07,11.19,-22.01,5.22,0.35,11.24,-42.68,5.94,0.3,11.32,55.22,5.41,0.02,11.41,74.99,5.64,0.08,11.44,-47.55,5.8,0.64,11.55,-22.52,5.49,0.98,11.64,15.48,5.36,1.56,11.76,11.97,5.51,0.99,11.83,24.27,4.08,1.1,11.85,6.74,5.98,0.94,11.93,-18.06,5.7,1.3,11.94,74.85,5.42,-0.07,12.0,-21.72,5.57,-0.06,12.04,72.67,5.86,1.01,12.07,7.3,5.92,1.1,12.1,5.28,5.74,0.89,12.15,-74.92,5.09,1.34,12.17,7.59,4.44,1.5,12.21,50.97,4.9,-0.09,12.24,16.94,5.07,0.5,12.28,57.82,3.46,0.59,12.31,-24.14,5.9,0.94,12.36,-13.56,5.59,1.32,12.45,41.08,4.53,-0.14,12.47,27.71,5.55,0.4,12.53,-10.64,5.17,0.51,12.67,-50.99,5.24,0.36,12.68,64.25,5.35,0.53,13.17,-24.01,5.47,1.27,13.25,-1.14,4.78,1.55,13.27,61.12,4.8,0.54,13.41,-62.87,5.73,1.57,13.65,19.19,5.8,-0.02,13.72,83.71,5.59,0.1,13.74,23.63,5.46,1.01,13.75,58.97,4.83,1.22,13.75,-69.53,5.45,1.09,13.93,-7.35,5.88,1.52,14.01,-11.27,5.35,1.5,14.17,59.18,4.62,0.96,14.18,60.72,2.15,-0.05,14.19,38.5,3.86,0.13,14.2,60.36,5.56,-0.05,14.3,23.42,4.4,0.94,14.46,28.99,5.44,1.08,14.56,33.95,5.99,1.0,14.63,66.35,5.97,-0.01,14.65,-29.36,4.3,-0.15,14.68,-11.38,5.62,0.95,15.01,44.71,5.69,-0.01,15.33,-38.92,5.59,1.19,15.61,-31.55,5.5,0.08,15.7,31.8,5.5,-0.04,15.71,-46.4,5.39,0.9,15.73,41.35,5.95,0.16,15.74,7.89,4.27,0.95,15.76,-4.84,5.4,1.11,15.9,61.07,5.92,0.51,16.01,52.5,5.99,1.45,16.08,61.58,5.83,0.57,16.27,14.95,5.64,0.42,16.42,21.47,5.33,0.0,16.42,21.47,5.55,-0.05,16.52,-9.84,5.58,0.01,16.52,-46.72,3.32,0.89,16.83,-61.78,5.36,0.88,16.94,-9.79,5.71,0.45,16.95,-41.49,5.21,0.16,16.99,20.74,5.56,0.12,17.0,43.94,5.04,0.11,17.07,54.92,5.17,0.7,17.09,5.65,5.51,0.33,17.1,-55.25,3.94,-0.12,17.14,58.26,5.77,-0.02,17.15,-10.18,3.46,1.16,17.19,86.26,4.24,1.21,17.38,47.24,4.26,0.01,17.43,35.62,2.07,1.58,17.45,19.66,5.57,0.7,17.58,42.08,5.67,0.6,17.58,25.46,5.81,1.47,17.64,2.45,5.97,1.49,17.66,68.78,5.32,-0.01,17.78,55.15,4.34,0.17,17.78,31.42,5.15,0.26,17.79,37.72,5.8,-0.1,17.86,64.2,5.56,-0.05,17.86,21.03,4.66,1.02,17.92,30.09,4.51,1.09,17.92,65.02,5.57,-0.07,17.93,-2.25,5.93,1.4,18.07,79.67,5.6,0.01,18.19,-37.86,5.95,0.28,18.43,7.58,5.21,0.32,18.44,24.58,4.67,1.05,18.53,16.13,5.97,-0.08,18.6,-7.92,5.14,0.45,18.7,-0.97,5.7,0.43,18.8,-45.53,4.97,0.57,18.94,-68.88,4.25,0.48,19.05,71.74,5.87,2.04,19.15,-2.5,5.42,0.89,19.45,3.61,5.13,0.07,19.87,27.26,4.74,0.03,19.95,-0.51,5.87,0.64,20.02,58.23,4.95,0.68,20.28,28.74,5.23,1.4,20.59,45.53,4.87,1.08,20.85,20.47,5.97,1.68,20.88,-30.95,5.84,1.61,20.92,37.71,5.6,0.28,21.01,-8.18,3.6,1.06,21.09,-6.91,5.92,0.41,21.17,-41.49,5.42,1.03,21.27,-64.37,5.92,1.56,21.41,-14.6,4.9,1.23,21.45,60.24,2.66,0.16,21.48,68.13,4.72,1.05,21.56,19.17,5.35,0.4,21.58,43.46,5.98,0.52,21.67,19.24,5.5,1.11,21.71,-13.06,5.51,0.32,21.91,45.41,4.83,0.42,22.09,-43.32,3.41,1.54,22.4,-21.63,5.11,0.03,22.53,47.01,5.27,1.0,22.55,6.14,4.84,1.37,22.6,-26.21,5.92,1.33,22.81,70.26,5.82,0.49,22.81,-49.07,3.93,0.97,22.87,15.35,3.62,0.97,22.93,-30.28,5.79,1.07,23.23,-36.87,5.49,1.02,23.36,58.33,5.69,1.44,23.43,-7.03,5.75,0.64,23.48,59.23,4.68,0.99,23.57,37.24,5.9,-0.07,23.66,-15.68,5.62,0.07,23.7,18.46,5.9,1.54,23.98,17.43,5.95,0.26,24.0,-15.4,5.41,1.23,24.04,-29.91,5.69,0.34,24.2,41.41,4.1,0.54,24.27,12.14,5.54,0.35,24.37,-84.77,5.66,0.94,24.43,-57.24,0.45,-0.16,24.48,-82.97,5.88,0.62,24.5,48.63,3.59,1.27,24.53,57.98,5.55,1.39,24.61,-36.53,5.94,1.04,24.63,73.04,5.28,0.97,24.72,-21.28,5.58,0.35,24.84,44.39,5.01,0.88,24.92,16.41,5.98,1.12,24.95,-56.2,5.76,0.88,25.15,40.58,4.96,-0.07,25.17,43.3,5.63,0.21,25.36,5.49,4.45,1.35,25.41,30.05,5.97,1.01,25.44,-11.32,5.75,0.44,25.45,42.61,4.96,0.62,25.45,-60.79,5.7,1.26,25.51,-36.83,5.7,-0.01,25.51,35.25,5.63,-0.06,25.54,-32.33,5.25,1.04,25.59,68.04,5.57,-0.05,25.62,-53.74,5.52,0.55,25.62,20.27,5.24,0.84,25.68,-3.69,4.98,1.38,25.73,70.62,5.18,-0.02,25.83,60.55,5.78,-0.01,25.92,50.69,4.01,-0.1,26.02,-15.94,3.49,0.73,26.35,9.16,4.26,0.94,26.41,-25.05,5.29,0.4,26.5,-5.73,5.37,1.52,26.52,-50.82,5.49,1.61,26.53,-53.52,5.04,0.03,26.94,63.85,5.63,0.8,27.05,16.96,5.86,-0.04,27.11,3.69,5.91,0.97,27.16,37.95,5.94,0.97,27.17,32.69,5.78,0.57,27.4,-10.69,4.66,0.33,27.54,22.28,5.83,0.74,27.72,11.04,5.92,0.3,27.73,-50.21,5.94,0.15,27.74,51.93,5.96,0.42,27.87,-10.34,3.74,1.14,28.0,55.15,5.53,-0.17,28.04,50.79,5.7,-0.07,28.22,-16.93,5.78,0.26,28.27,29.58,3.42,0.49,28.32,40.73,5.42,1.31,28.38,19.29,3.88,-0.05,28.39,3.19,4.61,0.93,28.41,-46.3,4.39,1.6,28.59,-42.5,5.12,-0.06,28.6,63.67,3.35,-0.15,28.66,20.81,2.64,0.17,28.73,-67.65,4.68,0.93,28.96,23.58,5.76,1.19,28.98,37.28,5.89,1.6,28.99,-51.61,3.69,0.84,29.0,68.69,4.97,-0.08,29.04,37.25,5.69,1.06,29.17,-22.53,4.92,1.43,29.29,-47.39,4.82,0.86,29.34,17.82,5.09,0.92,29.43,27.8,5.84,1.58,29.48,23.6,4.79,0.29,29.64,49.2,5.7,1.0,29.69,-61.57,2.86,0.29,29.9,21.06,5.89,1.03,29.91,64.62,5.29,0.0,29.91,-42.03,5.57,1.05,29.94,-20.82,5.43,1.64,30.0,-21.08,3.99,1.55,30.04,3.1,5.89,0.61,30.11,-8.52,5.43,1.39,30.31,-30.0,5.34,0.88,30.43,-44.71,5.15,1.47,30.49,70.91,4.49,0.16,30.51,2.76,3.82,0.02,30.58,54.49,4.99,-0.07,30.65,13.48,5.97,1.58,30.72,64.9,6,0.03,30.74,33.28,5.5,0.03,30.74,-15.31,5.87,0.97,30.75,64.39,5.59,0.33,30.8,0.13,5.42,0.15,30.86,72.42,3.95,-0.0,30.91,25.94,5.64,0.54,30.92,-4.1,5.61,1.59,30.95,-0.34,5.96,0.85,30.97,42.33,2.1,1.37,31.12,-29.3,4.68,-0.16,31.28,77.28,5.27,0.34,31.38,76.12,5.22,0.95,31.64,22.65,5.03,0.12,31.79,23.46,2.01,1.15,32.12,37.86,4.78,0.12,32.17,58.42,5.66,0.59,32.29,-43.52,5.84,1.2,32.36,25.94,4.98,0.34,32.39,34.99,3,0.14,32.66,19.5,5.68,1.64,32.84,8.57,5.64,0.57,32.84,-10.05,6,0.42,32.9,-1.83,5.94,0.97,33.09,30.3,4.94,0.77,33.16,24.17,5.96,1.37,33.2,-2.39,5.65,0.55,33.2,21.21,5.23,0.46,33.23,-30.72,5.27,-0.01,33.25,8.85,4.36,0.88,33.25,-21.0,5.86,1.01,33.26,15.28,5.72,1.55,33.31,44.23,4.84,1.48,33.4,51.07,5.31,0.93,33.56,-67.84,5.57,1.56,33.63,-41.17,5.91,0.96,33.87,-67.75,5.67,1.31,33.93,25.04,5.57,0.52,33.94,25.78,5.79,0.44,33.98,33.36,5.25,-0.0,34.13,-51.51,3.56,-0.12,34.25,-6.42,5.51,0.96,34.26,34.22,4.84,0.61,34.33,33.85,4.03,0.02,34.5,57.9,5.75,1.18,34.51,1.76,5.6,0.59,34.52,57.52,5.99,1.04,34.53,19.9,5.58,0.01,34.74,28.64,5.29,0.04,34.82,47.38,5.31,0.01,34.98,-55.94,5.81,1.57,35.24,50.15,5.57,-0.09,35.44,-68.66,4.08,0.03,35.49,0.4,5.29,1.65,35.51,-10.78,5.43,0.36,35.52,-17.66,5.89,1.23,35.55,-0.88,5.42,0.34,35.59,55.85,5.16,0.37,35.64,-23.82,5.19,0.61,35.71,41.4,5.81,0.29,35.72,-73.65,5.99,1.09,35.73,-51.09,5.9,0.21,36.1,50.01,5.19,0.98,36.2,10.61,5.48,-0.1,36.22,-60.31,5.36,0.4,36.41,50.28,4.73,1.53,36.49,-12.29,4.88,-0.03,36.5,-15.34,5.88,0.12,36.65,-20.04,5.89,1.25,36.75,-47.7,4.24,-0.14,36.87,31.8,5.55,1.11,37.01,-33.81,5.13,0.09,37.04,8.46,4.3,-0.05,37.04,29.67,5.29,0.31,37.2,29.93,5.89,0.59,37.27,67.4,4.46,0.15,37.63,25.23,5.88,0.41,37.69,0.26,6,0.17,37.88,2.27,5.27,1.27,37.92,-79.11,5.27,0.98,37.95,89.26,1.97,0.64,38.02,-15.24,4.74,0.45,38.03,36.15,5.15,1.47,38.04,-1.03,5.36,1.0,38.22,34.54,5.84,1.08,38.23,15.03,6,0.57,38.28,-34.65,5.91,1.06,38.46,-28.23,4.96,-0.05,38.68,-7.86,5.74,1.39,38.91,37.31,5.72,1.39,38.95,34.69,5.38,1.65,38.97,5.59,4.87,0.88,39.0,-7.83,5.53,1.61,39.02,6.89,5.79,0.92,39.04,-30.05,5.74,1.02,39.15,7.73,5.81,1.04,39.16,12.45,5.64,0.52,39.24,38.73,5.91,0.5,39.24,-34.58,5.78,0.65,39.35,-52.54,5.3,0.29,39.4,65.75,5.8,1.56,39.42,-3.4,5.65,1.02,39.51,72.82,5.17,0.9,39.58,-30.19,5.84,0.48,39.7,21.96,5.45,0.17,39.87,0.33,4.08,-0.21,39.89,-11.87,4.83,0.45,39.9,-68.27,4.12,-0.06,39.95,-42.89,4.74,0.06,40.05,-9.45,5.79,0.52,40.17,-54.55,5.21,0.41,40.17,-39.86,4.11,1.01,40.17,27.06,5.3,0.08,40.31,-0.7,5.72,0.51,40.39,-14.55,5.98,0.43,40.53,-38.38,5.99,0.92,40.56,40.19,4.91,0.58,40.59,20.01,5.74,-0.02,40.64,-50.8,5.4,0.56,40.75,53.53,5.85,1.12,40.76,55.11,5.76,-0.11,40.83,3.24,3.47,0.09,40.86,27.71,4.65,-0.12,41.02,44.3,5.43,0.9,41.03,-13.86,4.24,-0.12,41.05,49.23,4.1,0.51,41.14,15.31,5.78,-0.02,41.21,67.82,5.95,0.14,41.24,10.11,4.27,0.31,41.24,12.45,5.17,0.23,41.28,-18.57,4.47,0.48,41.36,-63.7,5.73,0.93,41.39,-67.62,4.83,0.06,41.95,81.45,5.8,1.3,41.98,29.25,4.52,1.11,42.13,18.28,5.83,1.22,42.19,25.19,5.89,-0.03,42.26,-62.81,5.25,0.1,42.27,-32.41,4.45,0.98,42.32,17.46,5.26,-0.07,42.48,-27.94,5.39,0.01,42.5,27.26,3.61,-0.1,42.56,-35.84,5.92,0.9,42.62,-75.07,4.76,1.34,42.65,38.32,4.22,0.34,42.67,-35.68,5.48,1.26,42.67,55.9,3.77,1.69,42.76,-21.0,4.76,0.91,42.87,15.08,5.52,-0.1,42.88,35.06,4.56,1.55,42.92,46.84,5.86,0.9,42.99,68.89,5.94,0.7,43.39,-38.44,5.93,0.44,43.4,-22.38,5.93,1.04,43.43,38.34,5.34,0.42,43.56,52.76,3.93,0.76,43.95,18.33,5.76,1.45,43.99,61.52,5.59,0.45,44.06,8.38,5.97,0.48,44.11,-8.9,3.89,1.09,44.11,18.02,5.58,0.47,44.16,-3.71,5.16,0.08,44.32,31.93,5.1,-0.01,44.35,-23.86,5.44,0.24,44.52,20.67,5.8,0.41,44.52,-23.61,5.82,1.33,44.57,-40.3,2.88,0.13,44.68,-2.78,5.22,0.01,44.69,39.66,4.68,0.07,44.7,-64.07,4.98,0.13,44.77,35.18,4.94,1.24,44.8,21.34,4.63,0.05,44.9,-25.27,5.69,0.43,44.92,41.03,5.89,1.45,44.92,-2.46,5.56,-0.07,44.93,8.91,4.71,-0.11,44.96,47.22,5.47,0.87,45.18,10.87,5.93,1.59,45.22,52.35,5.24,-0.05,45.29,-7.66,5.75,1.04,45.41,-28.09,5.88,0.79,45.48,26.46,5.91,0.14,45.48,-9.96,5.84,1.09,45.56,-71.9,5.51,-0.12,45.57,4.09,2.54,1.63,45.59,4.35,5.62,-0.11,45.6,-23.62,4.08,0.16,45.68,-7.69,5.32,0.94,45.73,-46.98,5.81,1.3,45.9,-59.74,5.12,0.35,46.07,-7.6,5.26,0.19,46.2,53.51,2.91,0.72,46.29,38.84,3.32,1.53,46.36,25.26,5.45,-0.03,46.38,56.71,4.77,1.02,46.53,79.42,5.49,1.57,46.6,13.19,5.64,1.09,46.64,-6.09,5.23,1.57,46.83,64.06,5.89,-0.02,46.88,-78.99,5.67,0.3,47.04,40.96,2.09,-0.0,47.27,49.61,4.05,0.59,47.37,44.86,3.79,0.98,47.4,29.08,5.74,0.12,47.66,11.87,5.97,-0.06,47.82,39.61,4.61,1.11,47.91,19.73,4.35,1.03,47.93,81.47,5.92,0.15,47.98,74.39,4.85,0.04,48.02,-28.99,3.8,0.54,48.06,27.26,5.78,-0.11,48.11,-44.42,5.92,0.44,48.11,6.66,5.55,1.01,48.14,-57.32,5.71,2.42,48.19,-1.2,5.07,0.57,48.35,48.18,5.93,0.97,48.73,21.04,4.87,-0.01,48.84,30.56,5.61,0.01,48.95,57.14,5.79,0.64,48.96,-8.82,4.8,0.23,48.99,-77.39,5.51,0.44,49.05,50.94,5.04,1.11,49.15,32.18,5.98,0.99,49.36,-47.75,5.84,1.23,49.44,-62.58,5.53,0.64,49.44,39.28,5.97,0.06,49.45,44.02,5.49,-0.06,49.51,-28.8,5.93,0.34,49.55,-62.51,5.24,0.6,49.59,-22.51,4.86,0.9,49.59,-0.93,5.62,1.05,49.66,50.22,5.16,-0.07,49.67,-18.56,5.72,0.38,49.68,34.22,4.85,1.49,49.78,50.09,5.05,-0.07,49.84,3.37,4.84,0.68,49.88,-21.76,3.7,1.61,49.9,-24.12,5.63,1.66,49.98,-43.07,4.26,0.71,49.98,27.07,5.91,0.86,50.0,65.65,4.74,-0.11,50.08,77.73,5.44,0.21,50.08,29.05,4.47,1.55,50.28,3.68,5.7,0.96,50.31,21.15,5.27,-0.07,50.35,-23.64,5.5,0.89,50.36,43.33,4.96,0.05,50.47,49.07,5.94,0.47,50.55,27.61,5.55,1.1,50.69,20.74,5.1,1.23,50.8,49.21,5.32,-0.08,51.08,24.72,5.5,1.19,51.08,49.86,1.79,0.48,51.12,33.54,5.78,-0.0,51.17,64.59,5.13,2.04,51.2,9.03,3.61,0.89,51.4,-69.34,5.96,0.41,51.59,-27.32,5.93,0.93,51.79,9.73,3.73,-0.08,51.89,-35.68,5.71,1.28,52.0,-11.29,5.74,1.1,52.01,49.06,4.99,-0.09,52.09,33.81,5.72,0.05,52.22,49.85,5.58,-0.05,52.27,59.94,4.21,0.42,52.34,49.51,4.67,-0.1,52.34,-62.94,4.71,0.41,52.4,-12.67,5.57,0.17,52.48,58.88,4.55,0.49,52.48,-42.63,5.76,0.2,52.5,-78.35,5.68,0.93,52.5,55.45,5.09,0.02,52.6,11.34,5.14,-0.04,52.64,48.0,4.36,1.37,52.65,-47.38,5.98,0.12,52.65,48.1,5.82,-0.03,52.65,-5.08,4.74,-0.09,52.69,6.19,5.93,0.95,52.72,-66.49,5.81,-0.06,52.72,12.94,4.14,1.11,53.04,48.02,5.47,-0.1,53.08,84.91,5.62,0.89,53.11,46.06,5.3,0.4,53.15,-50.38,5.67,1.1,53.15,9.37,5.76,-0.07,53.17,35.46,5.91,-0.08,53.23,-9.46,3.72,0.88,53.4,39.9,5.79,0.14,53.41,54.97,5.98,0.11,53.45,-21.63,4.26,-0.11,53.61,24.46,5.95,0.12,53.99,-11.19,5.56,0.92,54.07,-17.47,5.24,-0.12,54.12,48.19,4.32,-0.06,54.2,0.59,5.82,0.89,54.22,0.4,4.29,0.57,54.27,-40.27,4.57,1.02,54.62,-7.39,5.86,0.98,54.75,-5.63,5.97,0.92,54.96,3.06,5.55,0.93,55.16,-5.21,5.53,-0.14,55.28,37.58,5.55,-0.06,55.54,63.22,5.06,1.65,55.56,-31.94,4.99,-0.16,55.58,19.7,5.68,-0.02,55.59,33.97,4.97,-0.05,55.68,59.97,5.74,1.74,55.71,-37.31,4.59,1.19,55.73,47.79,3.01,-0.12,55.81,-9.76,3.52,0.92,55.89,-10.49,5.59,0.22,56.05,-64.81,3.84,1.13,56.08,32.29,3.84,0.02,56.13,-1.16,5.24,-0.09,56.13,36.46,5.6,0.06,56.2,24.29,5.45,-0.03,56.22,24.11,3.72,-0.1,56.24,-0.3,5.56,1.41,56.29,24.84,5.66,-0.06,56.3,42.58,3.77,0.42,56.3,24.47,4.3,-0.11,56.32,-47.36,5.72,0.96,56.42,6.05,5.34,-0.1,56.46,24.37,3.87,-0.06,56.48,24.55,5.76,-0.04,56.5,45.68,5.66,-0.08,56.5,67.2,5.79,0.35,56.51,63.34,4.78,0.75,56.54,-12.1,4.43,1.6,56.54,6.8,5.91,0.99,56.58,23.95,4.14,-0.05,56.61,-29.34,5.91,0.11,56.71,-23.25,4.22,0.43,56.81,-74.24,3.26,1.59,56.87,24.11,2.85,-0.09,56.92,-23.87,5.24,0.07,56.98,-30.17,5.52,0.97,57.07,11.14,5.08,-0.12,57.09,23.42,5.44,-0.07,57.15,-37.62,4.3,-0.04,57.15,-20.9,5.81,1.6,57.16,0.23,5.91,1.22,57.28,43.96,5.95,0.28,57.29,24.05,3.62,-0.07,57.3,24.14,5.05,-0.08,57.31,70.87,5.4,0.1,57.36,-36.2,4.17,0.93,57.38,65.53,4.39,1.87,57.39,33.09,5.14,0.06,57.4,63.3,5.82,0.19,57.52,44.97,5.65,0.78,57.58,25.58,5.24,0.23,57.59,71.33,4.59,0.06,57.97,34.36,5.78,-0.04,58.0,6.53,5.66,0.05,58.17,-5.36,5.48,-0.09,58.29,17.33,5.97,0.35,58.39,-46.89,5.93,1.22,58.41,48.65,5.76,1.04,58.41,-34.73,5.11,-0.13,58.43,-24.61,4.64,-0.14,58.43,57.98,5.8,0.18,58.53,31.88,2.84,0.27,58.57,-2.95,4.46,0.67,58.6,-40.36,5.7,0.6,58.82,-12.1,5.99,0.32,58.99,47.87,5.39,-0.07,59.12,35.08,5.49,-0.06,59.15,50.7,5.28,0.42,59.22,22.48,5.62,0.34,59.28,61.11,4.99,1.44,59.36,63.07,4.95,-0.07,59.46,40.01,2.9,-0.2,59.51,-13.51,2.97,1.59,59.69,-61.4,4.56,1.59,59.72,-5.47,5.85,1.0,59.74,35.79,3.98,0.02,59.88,-12.57,5.61,1.48,59.98,-24.02,4.62,-0.12,60.17,-30.49,5.93,0.04,60.17,12.49,3.41,-0.1,60.2,18.19,5.89,0.32,60.22,-62.16,4.48,1.5,60.33,-61.08,4.97,1.39,60.38,-1.55,5.28,-0.13,60.44,10.0,5.67,0.01,60.65,-0.27,5.38,0.52,60.79,5.99,3.91,0.03,60.94,5.44,5.32,-0.08,60.99,8.2,5.45,0.37,61.04,2.83,5.36,0.51,61.09,24.11,5.46,0.81,61.09,-12.79,5.62,1.06,61.11,59.16,5,0.49,61.17,22.08,4.36,1.06,61.33,22.01,5.9,0.62,61.41,-27.65,5.59,0.32,61.51,68.68,5.88,1.54,61.65,50.35,4.25,-0.01,61.65,27.6,5.18,-0.12,61.75,29.0,5.21,0.36,62.0,17.34,5.89,1.5,62.15,38.04,5.52,0.52,62.17,47.71,3.96,-0.03,62.26,13.4,5.94,0.05,62.29,19.61,5.51,1.08,62.32,-16.39,5.45,-0.15,62.51,86.63,5.84,0.39,62.51,80.7,5.1,0.59,62.59,-6.92,5.44,0.94,62.7,-8.82,5.7,1.06,62.71,26.48,5.39,0.35,62.71,-41.99,4.93,0.33,62.75,33.59,5.75,1.41,62.83,5.52,5.71,0.36,62.9,-20.36,5.8,0.17,62.97,-6.84,4.04,0.33,63.39,7.72,5.29,0.37,63.48,9.26,4.84,0.8,63.5,-42.29,3.85,1.08,63.6,-10.26,4.87,1.16,63.61,-62.47,3.33,0.92,63.65,10.01,5.22,-0.09,63.7,-62.19,5.45,1.11,63.72,40.48,4.67,1.01,63.72,48.41,4.12,0.94,63.82,-7.65,4.43,0.82,63.88,8.89,4.27,-0.05,64.01,-51.49,4.26,0.31,64.12,-59.3,4.44,1.08,64.18,53.61,5.2,0.05,64.22,61.85,5.69,-0.12,64.28,57.86,5.72,1.11,64.32,20.58,4.93,0.26,64.33,-6.47,5.95,1.08,64.42,-63.26,5.88,-0.06,64.47,-33.8,3.55,-0.11,64.5,-80.21,5.67,0.84,64.56,50.3,4.6,0.04,64.57,-20.72,6,1.6,64.6,21.58,5.64,0.28,64.81,50.05,5.46,0.23,64.82,-44.27,5.33,1.07,64.86,21.14,5.5,-0.07,64.9,21.77,5.34,-0.11,64.95,15.63,3.65,0.98,64.99,14.04,5.58,0.28,65.05,50.92,5.55,-0.03,65.06,41.81,5.95,0.96,65.09,27.35,4.97,1.15,65.1,34.57,4.93,0.95,65.15,15.1,5.26,0.23,65.16,-20.64,5.38,-0.03,65.17,65.14,5.26,0.82,65.17,6.13,5.76,0.91,65.18,-7.59,5.85,-0.12,65.24,-81.58,5.78,0.36,65.36,-0.1,5.86,1.32,65.39,46.5,4.8,-0.02,65.45,60.74,5.4,1.5,65.47,56.51,5.91,0.11,65.47,-63.39,5.24,0.95,65.51,14.08,5.72,0.32,65.59,20.82,5.91,1.66,65.65,25.63,5.38,-0.04,65.73,17.54,3.77,0.98,65.77,-24.89,5.81,1.51,65.85,16.78,5.64,0.31,65.88,20.98,6,0.03,65.92,-3.75,5.17,0.07,65.97,9.46,5.1,0.07,66.01,-34.02,3.97,1.47,66.02,17.44,4.8,0.15,66.12,34.13,5.73,-0.05,66.16,33.96,5.77,0.4,66.24,19.04,5.97,0.38,66.27,-61.24,5.94,1.53,66.34,22.29,4.21,0.14,66.35,22.2,5.27,0.25,66.37,17.93,4.3,0.05,66.53,31.44,5.29,0.99,66.58,22.81,4.28,0.26,66.59,15.62,4.48,0.26,66.65,14.71,4.69,0.98,66.76,80.82,5.42,1.18,66.82,23.0,5.53,-0.1,66.87,11.21,5.87,0.05,66.94,-62.52,5.74,1.0,67.0,21.62,5.72,0.27,67.06,83.81,5.51,-0.11,67.1,14.74,5.9,0.33,67.11,16.36,4.96,1.14,67.13,1.38,5.53,-0.1,67.14,15.96,3.84,0.95,67.15,19.18,3.53,1.01,67.16,-19.46,5.95,1.22,67.17,15.87,3.4,0.18,67.21,13.05,5.02,0.21,67.28,-13.05,5.61,-0.2,67.5,83.34,5.47,0.85,67.54,15.64,5.58,0.32,67.64,16.19,4.78,0.17,67.66,13.72,5.4,0.26,67.66,15.69,5.47,0.26,67.67,-35.65,5.95,1.0,67.71,-44.95,5.07,-0.19,67.97,-0.04,4.91,1.32,68.01,53.91,5.78,0.12,68.16,-3.21,5.76,-0.12,68.38,72.53,5.94,0.31,68.38,-29.77,4.49,0.97,68.39,-62.82,5.79,1.03,68.46,14.84,4.65,0.26,68.48,-6.74,5.71,-0.13,68.5,-55.05,3.3,-0.08,68.53,5.57,5.67,0.06,68.55,-8.23,5.2,1.71,68.55,-8.97,5.24,1.47,68.66,28.96,5.88,-0.05,68.89,-30.56,3.81,0.96,68.91,10.16,4.25,0.18,68.98,16.51,0.87,1.54,69.08,-3.35,3.93,-0.21,69.1,64.26,5.91,-0.01,69.17,41.26,4.25,1.17,69.19,-62.08,5.59,1.5,69.31,1.0,5.32,-0.11,69.4,-2.47,5.22,0.28,69.54,16.03,5.78,0.31,69.54,12.51,4.27,0.12,69.55,-14.3,3.86,1.08,69.57,20.68,5.85,-0.02,69.72,-12.12,4.99,0.07,69.78,7.87,5.38,0.26,69.79,15.8,5.08,0.14,69.82,15.92,4.67,0.15,69.83,-14.36,5.46,1.05,69.98,53.08,5.07,1.08,69.99,53.47,5.36,0.33,70.01,12.2,5.45,-0.12,70.03,-24.48,5.56,0.93,70.11,-19.67,4.32,1.6,70.14,-41.86,4.44,0.34,70.33,28.61,5.73,0.02,70.35,48.3,5.66,0.0,70.46,38.28,5.97,0.59,70.51,-37.14,5.04,0.39,70.56,22.96,4.27,-0.11,70.69,-50.48,5.3,0.98,70.73,43.37,5.3,0.03,70.77,-70.93,5.53,-0.11,70.79,-30.77,5.66,1.39,70.84,49.97,5.86,0.01,70.89,-8.79,5.98,0.65,71.02,-8.5,5.78,-0.08,71.03,-18.67,5.53,0.03,71.09,-59.73,5.28,0.21,71.11,11.15,5.39,0.25,71.27,-21.28,5.72,1.48,71.38,-3.25,4.01,-0.15,71.51,11.71,5.35,0.2,71.57,18.73,5.99,1.22,71.69,40.31,5.99,0.93,71.9,-16.93,5.49,0.63,72.0,56.76,5.29,0.25,72.14,-16.33,5.76,0.54,72.15,-5.67,5.77,0.63,72.21,75.94,5.96,0.28,72.3,31.44,5.57,1.13,72.33,32.59,5.84,0.25,72.46,6.96,3.19,0.48,72.48,37.49,4.89,1.45,72.55,-16.22,5.03,0.99,72.65,8.9,4.35,0.01,72.73,-53.46,5.58,0.34,72.79,48.74,5.64,1.01,72.8,5.61,3.68,-0.16,72.84,18.84,5.08,0.21,72.87,-34.91,5.82,0.1,73.02,63.51,5.47,1.56,73.13,14.25,4.71,1.77,73.16,36.7,4.79,1.41,73.2,27.9,5.97,0.37,73.2,42.59,5.68,0.12,73.22,-5.45,4.36,0.26,73.34,2.51,5.33,1.63,73.51,66.34,4.26,-0.01,73.56,2.44,3.71,-0.18,73.7,11.43,5.18,0.12,73.7,7.78,5.33,1.21,73.71,0.47,5.98,-0.12,73.72,10.15,4.64,0.09,73.76,55.26,5.52,0.01,73.78,-16.74,5.71,0.95,73.8,-74.94,5.47,1.52,73.83,-16.42,5.71,0.87,73.96,15.04,5.79,-0.09,74.03,52.87,5.75,0.1,74.09,13.51,4.06,1.16,74.1,-5.17,5.5,-0.12,74.25,33.17,2.69,1.49,74.32,53.75,4.43,-0.02,74.34,17.15,5.51,1.3,74.45,23.95,5.79,1.11,74.54,25.05,5.79,0.02,74.64,1.71,4.47,1.37,74.71,-82.47,5.84,0.93,74.76,-16.38,5.65,0.45,74.81,37.89,4.93,0.04,74.96,-10.26,5.39,0.8,74.98,-12.54,4.78,0.27,75.08,39.39,5.95,0.41,75.09,81.19,5.09,1.3,75.36,-20.05,4.91,-0.05,75.36,-7.17,4.8,-0.16,75.46,0.72,5.91,1.27,75.49,43.82,3.03,0.54,75.54,-26.27,5.01,1.06,75.59,-31.77,5.92,1.17,75.62,41.08,3.69,1.15,75.68,-71.31,5.3,1.0,75.69,-22.8,5.74,1.19,75.69,-4.21,5.86,1.21,75.7,-49.15,5.37,0.42,75.77,21.59,4.62,0.15,75.85,60.44,4.03,0.92,75.97,-24.39,5.61,0.09,76.1,-35.48,4.55,1.18,76.14,15.4,4.65,-0.06,76.24,-49.58,5.05,1.48,76.32,-26.15,5.71,1.17,76.37,-22.37,3.19,1.46,76.38,-57.47,4.71,0.53,76.54,58.97,5.22,-0.08,76.62,61.17,6,1.38,76.63,41.23,3.18,-0.15,76.67,51.6,4.98,0.34,76.69,-4.66,5.12,-0.06,76.85,-12.49,5.97,0.61,76.86,18.65,4.91,0.66,76.89,-63.4,5.19,1.65,76.95,20.42,5.28,0.12,76.96,-5.09,2.78,0.16,76.97,8.5,5.33,0.34,76.98,21.7,5.84,0.17,77.03,24.27,5.5,0.03,77.08,-8.67,5.8,-0.06,77.18,-4.46,5.11,0.46,77.29,-8.75,4.25,-0.19,77.33,9.83,5.43,0.25,77.42,15.6,4.81,0.31,77.44,28.03,5.93,0.31,77.68,46.96,5.67,0.45,77.83,-2.49,5.89,0.46,77.85,-11.85,5.6,1.35,77.92,16.05,5.18,1.52,77.94,1.04,5.88,0.66,78.07,-11.87,4.45,-0.1,78.09,73.95,5.44,-0.11,78.2,-6.06,5.9,0.96,78.23,-16.21,3.29,-0.11,78.31,-12.94,4.36,-0.09,78.32,2.86,4.46,1.17,78.36,38.48,4.82,0.19,78.44,-67.19,4.81,1.27,78.62,-35.98,5.75,1.01,78.63,-8.2,0.18,-0.03,78.68,5.16,5.5,1.37,78.85,32.69,5.01,0.22,78.85,-26.94,5.06,-0.07,79.02,11.34,5.52,-0.01,79.08,34.31,5.99,0.2,79.17,46.0,0.08,0.8,79.37,-34.9,4.81,0.99,79.4,-6.84,3.59,-0.12,79.42,-13.52,5.48,0.93,79.54,33.37,4.54,1.25,79.56,73.27,5.81,-0.02,79.57,42.79,5.55,1.49,79.71,-18.13,5.96,0.57,79.75,33.75,5.38,-0.17,79.79,40.1,4.69,0.63,79.8,2.6,5.34,0.41,79.82,22.1,4.96,0.94,79.84,-50.61,5.44,0.52,79.85,-27.37,5.98,-0.02,79.89,-13.18,4.29,-0.23,80.0,-12.32,5.29,-0.1,80.0,33.96,5.05,0.29,80.06,41.09,5.46,0.12,80.09,62.65,5.64,1.73,80.11,-21.24,4.7,-0.05,80.3,29.57,5.66,0.06,80.38,-0.42,5.68,-0.12,80.43,8.43,5.78,-0.11,80.44,-0.38,4.72,-0.17,80.44,-24.77,5.06,0.66,80.45,41.8,5.22,-0.13,80.64,79.23,5.08,0.51,80.71,3.54,4.99,-0.1,80.71,41.03,5.54,0.13,80.83,-8.42,5.99,-0.04,80.85,-39.68,5.73,1.63,80.87,57.54,5.24,-0.01,80.88,-13.93,5.25,-0.22,80.93,-0.16,5.69,-0.21,80.99,-7.81,4.13,0.94,81.11,17.38,5,0.54,81.12,-16.98,5.64,-0.0,81.12,-2.4,3.35,-0.24,81.12,-0.89,5.07,0.96,81.16,31.14,5.94,0.03,81.16,37.39,5.02,1.45,81.19,1.85,4.89,-0.2,81.26,-10.33,5.6,1.54,81.28,6.35,1.64,-0.22,81.5,-19.7,5.78,0.44,81.57,28.61,1.65,-0.13,81.58,-58.91,5.14,0.99,81.7,34.39,5.92,0.14,81.71,3.1,4.59,-0.2,81.77,-40.94,5.86,0.24,81.78,30.21,5.69,0.17,81.79,17.96,5.4,-0.09,81.91,21.94,4.88,-0.14,81.91,34.48,5.08,1.4,81.94,15.87,5.52,0.01,82.01,17.24,5.77,1.63,82.06,-20.76,2.81,0.81,82.06,-37.23,5.56,0.03,82.32,25.15,5.47,-0.04,82.35,-3.45,5.8,1.15,82.43,-1.09,4.71,1.59,82.48,1.79,5.77,-0.19,82.54,-47.08,5.46,0.61,82.54,63.07,5.43,1.7,82.61,15.36,5.93,0.1,82.7,5.95,4.2,-0.14,82.7,41.46,5.99,1.11,82.78,-20.86,5.53,0.01,82.8,-35.47,3.86,1.13,82.81,3.29,5.46,-0.18,82.9,-45.93,5.86,1.35,82.97,-76.34,5.18,1.13,82.98,-7.3,4.62,-0.26,83.0,-0.3,2.25,-0.17,83.05,18.59,4.32,2.06,83.06,17.06,5.5,-0.0,83.17,-1.59,5.34,-0.19,83.18,32.19,4.71,0.28,83.18,-17.82,2.58,0.21,83.21,-38.51,5.45,1.22,83.25,-64.23,5.34,1.04,83.28,-35.14,5.75,1.08,83.38,-1.16,5.36,-0.17,83.38,18.54,5.67,-0.02,83.41,-62.49,3.76,0.64,83.48,14.31,5.6,-0.12,83.52,-1.47,5.92,1.53,83.57,3.77,5.32,0.05,83.69,-73.74,5.79,1.72,83.71,9.49,4.39,-0.16,83.75,-6.01,5.67,-0.23,83.76,-6.0,4.78,-0.25,83.78,9.93,3.39,-0.16,83.81,10.24,5.6,0.15,83.81,-33.08,5.76,1.12,83.82,-5.39,4.98,0.6,83.82,-5.39,5.13,0.02,83.85,-5.42,4.98,-0.1,83.85,-4.84,4.58,-0.18,83.86,-5.91,2.75,-0.21,83.86,24.04,5.37,-0.09,83.91,-4.86,5.24,0.27,84.05,-1.2,1.69,-0.18,84.15,54.43,5.74,1.67,84.15,-6.06,5.71,-0.21,84.23,9.29,4.09,0.95,84.27,17.04,5.53,0.24,84.27,11.04,5.97,1.59,84.29,-80.47,5.65,0.6,84.29,26.92,5.83,-0.07,84.41,21.14,2.97,-0.15,84.44,-28.69,5.28,0.49,84.5,7.54,5.87,-0.06,84.66,-6.57,5.96,-0.22,84.66,30.49,5.4,0.45,84.68,-40.71,5.81,-0.08,84.69,-2.6,3.77,-0.19,84.72,-7.21,4.77,0.14,84.8,4.12,4.5,-0.1,84.83,29.22,5.98,0.14,84.88,-3.56,5.99,0.29,84.91,-34.07,2.65,-0.12,84.93,25.9,5.18,-0.15,84.96,-32.63,5.44,0.91,85.19,-1.94,1.74,-0.2,85.21,-1.13,4.95,-0.2,85.27,0.34,5.93,0.31,85.32,16.53,4.84,-0.12,85.56,-22.37,5.88,0.08,85.56,-34.67,5.29,-0.03,85.61,65.7,5.62,1.25,85.62,1.47,4.9,1.14,85.72,-6.8,5.97,0.45,85.84,-18.56,5.73,-0.01,86.12,-22.45,3.59,0.48,86.19,-65.74,4.34,0.22,86.48,49.83,5.46,0.03,86.5,-32.31,5.18,-0.27,86.61,-46.6,5.31,1.04,86.63,56.12,5.93,0.16,86.65,1.17,5.95,0.77,86.69,15.82,6,-0.06,86.72,9.52,5.78,0.89,86.74,-14.82,3.55,0.1,86.8,14.49,5.72,0.08,86.82,-51.07,3.85,0.17,86.86,17.73,5.47,0.3,86.93,13.9,5.28,-0.16,86.94,-9.67,2.07,-0.17,87.0,6.45,5.26,0.23,87.15,-4.09,5.97,0.64,87.25,24.57,4.88,1.02,87.29,39.18,4.51,0.95,87.39,12.65,4.89,-0.07,87.4,-14.48,5.49,0.87,87.46,-56.17,4.5,1.07,87.47,-22.97,5.87,0.06,87.47,-66.9,5.1,-0.13,87.51,9.87,5.79,0.88,87.55,4.42,5.96,1.36,87.57,-79.36,5.46,-0.08,87.62,14.31,5.54,1.01,87.63,2.02,5.97,0.95,87.72,-52.11,5.16,0.96,87.74,-35.77,3.12,1.15,87.74,27.97,5.6,0.98,87.76,37.31,4.72,1.62,87.83,-20.88,3.76,0.98,87.84,-7.52,5.36,-0.2,87.87,39.15,3.97,1.13,88.03,-9.04,5.95,0.1,88.08,-57.16,5.93,0.66,88.09,14.17,5.6,-0.05,88.1,19.87,5.96,0.55,88.11,1.86,4.76,1.38,88.14,-37.63,5.62,1.05,88.28,-33.8,4.88,-0.15,88.33,27.61,4.56,-0.01,88.53,-63.09,4.65,1.02,88.6,20.28,4.39,0.59,88.68,-11.77,5.62,1.52,88.68,0.97,5.99,1.33,88.71,-52.64,5.29,0.29,88.71,55.71,4.96,0.05,88.72,-39.96,5.55,1.51,88.74,19.75,5.92,-0.14,88.74,59.89,5.2,0.01,88.75,31.7,5.9,0.14,88.79,7.41,0.45,1.5,88.87,-37.12,4.97,1.1,88.88,-4.62,5.87,1.17,89.06,-22.84,5.95,1.11,89.09,-31.38,5.52,0.38,89.1,-14.17,3.71,0.34,89.12,9.51,5.97,-0.04,89.21,11.52,5.89,1.11,89.38,-35.28,4.36,-0.17,89.5,25.95,4.81,-0.09,89.6,1.84,5.89,0.22,89.66,-44.03,5.81,1.06,89.71,0.55,5.21,0.01,89.72,12.81,5.7,0.87,89.77,-9.56,5.04,0.19,89.79,-42.82,3.96,1.15,89.84,49.92,5.9,1.19,89.88,54.28,3.72,1.01,89.88,44.95,1.9,0.08,89.93,37.21,2.65,-0.08,89.98,45.94,4.3,1.7,90.01,-3.07,4.53,1.2,90.2,-51.22,5.65,0.21,90.24,47.9,5.71,-0.01,90.32,-33.91,5.54,1.58,90.43,48.96,5.98,1.44,90.46,-10.6,4.92,-0.13,90.6,9.65,4.12,0.17,90.81,-26.28,5.03,1.33,90.86,19.69,5.14,-0.1,90.98,20.14,4.64,0.24,91.03,23.26,4.16,0.83,91.06,-6.71,5.19,-0.07,91.08,-32.17,5.65,-0.19,91.17,-45.08,5.93,0.49,91.24,5.42,5.67,1.05,91.24,4.16,5.63,1.04,91.25,-16.48,4.92,0.2,91.26,42.98,5.9,0.36,91.36,-10.24,5.88,0.37,91.36,-35.51,5.8,0.03,91.52,-29.76,5.79,0.04,91.54,-66.04,5.72,-0.02,91.54,-14.94,4.67,0.05,91.63,-23.11,5.46,0.06,91.65,38.48,5.35,0.25,91.66,-4.19,5.37,-0.12,91.74,-21.81,5.74,1.58,91.76,-62.15,5.04,1.26,91.77,-34.31,5.82,-0.14,91.88,-37.25,5,-0.1,91.89,14.77,4.42,-0.16,91.92,-19.17,5.28,1.66,91.97,-42.15,5.5,0.01,92.18,-68.84,5.06,-0.07,92.24,-22.43,5.49,-0.01,92.24,2.5,5.7,0.07,92.39,22.19,5.93,1.63,92.39,-14.58,5.56,1.15,92.43,23.11,5.75,0.19,92.45,-22.77,5.71,0.45,92.5,58.94,5.35,1.1,92.54,-40.35,5.54,1.67,92.56,-74.75,5.08,0.71,92.57,-54.97,4.72,-0.23,92.64,-27.15,5.72,1.07,92.81,-65.59,5.01,1.6,92.88,24.42,5.83,1.11,92.9,48.71,5.78,0.1,92.97,-6.55,5.06,-0.2,92.98,14.21,4.45,-0.18,93.01,19.79,5.76,-0.07,93.01,16.13,4.95,-0.15,93.08,32.69,5.78,1.65,93.21,65.72,5.36,1.34,93.48,-3.74,5.83,0.91,93.62,17.91,5.86,0.25,93.65,-4.57,5.83,-0.15,93.71,19.16,5.2,0.43,93.71,-6.27,3.99,1.32,93.72,22.51,3.31,1.6,93.79,13.85,5.91,-0.23,93.78,-20.27,5.88,1.32,93.82,-18.48,5.99,1.06,93.84,29.5,4.32,1.02,93.85,16.14,5.34,-0.1,93.87,-4.91,5.99,0.1,93.89,-0.51,5.62,0.51,93.92,60.0,5.37,1.34,93.94,-13.72,5,-0.08,93.94,12.55,5.44,0.01,94.03,-16.62,5.97,-0.17,94.11,12.27,5.04,0.43,94.14,-35.14,4.37,0.98,94.15,-39.26,6,0.16,94.26,-37.74,5.54,1.13,94.28,9.94,5.39,0.11,94.29,-37.25,5.88,0.14,94.32,5.1,5.7,0.61,94.42,-16.82,5.15,1.29,94.48,61.52,5.01,1.84,94.56,-19.97,5.51,-0.16,94.71,-9.39,5.36,1.24,94.71,69.32,4.76,0.03,94.75,-20.93,5.79,-0.15,94.91,59.01,4.44,0.03,94.92,-34.4,5.76,-0.08,94.93,-7.82,5.27,-0.18,95.0,-2.94,4.91,1.61,95.02,14.65,5.67,1.58,95.08,-30.06,3.02,-0.16,95.15,-34.14,5.55,-0.18,95.35,-11.77,5.48,0.0,95.44,53.45,5.34,0.45,95.53,-33.44,3.85,0.86,95.65,12.57,6,0.32,95.66,-69.98,5.56,1.51,95.67,-17.96,1.98,-0.24,95.73,-56.37,5.6,0.24,95.74,22.51,2.87,1.62,95.94,4.59,4.39,0.21,95.98,-25.58,5.61,1.56,95.99,-52.7,-0.62,0.16,96.0,-36.71,5.62,1.03,96.04,-11.53,5.21,1.23,96.06,-60.28,5.78,-0.0,96.22,49.29,4.92,1.91,96.32,-0.95,5.88,0.56,96.37,-69.69,5.37,0.97,96.43,-48.18,5.76,-0.06,96.61,56.29,5.53,0.24,96.66,-1.51,5.87,0.07,96.7,58.42,5.21,1.54,96.77,-58.0,5.82,1.28,96.81,0.3,5.19,1.19,96.81,-0.28,5.55,1.38,96.84,2.91,5.55,1.03,96.99,-4.76,5.06,-0.17,97.04,-32.58,4.47,-0.17,97.14,30.49,5.75,0.78,97.16,-17.47,5.76,1.12,97.16,-32.37,5.74,-0.16,97.2,-7.03,3.76,-0.11,97.24,20.21,4.13,-0.12,97.37,-56.85,5.2,1.09,97.45,-50.24,5.28,0.37,97.51,46.69,5.88,1.45,97.55,-10.08,5.92,1.37,97.69,-27.77,5.92,-0.16,97.7,58.16,5.86,0.93,97.8,-35.26,5.82,0.81,97.83,-51.83,5.58,0.53,97.85,-12.39,5.16,1.26,97.95,11.54,5.22,0.18,97.96,-8.16,5.43,1.37,97.96,-23.42,4.34,-0.24,97.99,-58.75,5.69,-0.06,98.08,4.86,5.88,1.0,98.09,-37.7,5.25,0.98,98.1,-5.87,5.6,0.26,98.11,32.45,5.82,0.19,98.16,-32.03,5.73,-0.18,98.23,7.33,4.47,0.02,98.4,14.16,5.57,1.1,98.41,-1.22,5.09,-0.13,98.46,-36.23,5.42,1.42,98.65,-32.72,5.62,-0.09,98.74,-52.98,4.35,-0.02,98.76,-22.96,4.54,-0.04,98.8,28.02,5.26,-0.01,98.82,0.89,5.78,0.0,98.82,9.99,5.93,1.51,98.85,-36.78,5.59,-0.13,99.1,-18.66,5.71,0.85,99.14,38.45,5.4,2.77,99.15,-5.21,5.52,-0.08,99.17,-19.26,3.95,1.04,99.19,-13.32,5.95,1.56,99.31,-36.99,5.72,-0.11,99.41,56.86,5.87,0.01,99.42,61.48,5.94,0.9,99.43,16.4,1.93,0.0,99.44,-43.2,3.17,-0.1,99.45,-32.34,5.25,1.18,99.47,-18.24,4.42,1.14,99.6,28.98,5.76,-0.0,99.66,-48.22,5.05,1.0,99.66,39.39,5.7,1.37,99.7,39.9,5.34,-0.07,99.82,-14.15,4.82,1.46,99.83,42.49,4.8,1.24,99.93,-30.47,5.7,1.13,99.95,12.98,5.99,0.06,100.01,-80.81,5.61,0.21,100.12,78.0,5.75,1.49,100.13,71.75,5.88,1.22,100.24,9.9,4.66,-0.23,100.27,0.5,5.79,-0.09,100.48,-9.17,5.21,1.52,100.6,17.65,5.2,0.06,100.77,44.52,5.04,1.48,100.91,3.93,5.88,-0.05,100.98,25.13,3.06,1.38,101.0,13.23,4.49,1.17,101.12,-31.07,5.23,-0.13,101.19,28.97,5.42,1.45,101.29,-16.72,-1.44,0.01,101.32,12.9,3.35,0.44,101.35,-31.79,5.92,0.49,101.38,-30.95,5.62,-0.14,101.47,-52.41,5.81,1.55,101.5,-14.8,5.3,0.07,101.56,59.44,4.86,0.08,101.56,79.56,5.44,0.53,101.64,8.59,5.92,-0.17,101.66,-10.11,5.66,-0.05,101.68,43.58,5.24,0.57,101.71,57.17,5.34,0.96,101.71,-14.43,5.28,-0.02,101.72,-51.27,5.39,1.33,101.83,-55.54,5.6,1.55,101.83,8.04,4.77,1.4,101.84,-37.93,5.27,-0.08,101.91,-9.0,5.08,1.79,101.91,48.79,5.22,1.13,101.97,2.41,4.48,1.1,102.05,-61.94,3.24,0.23,102.05,55.7,5.54,0.6,102.08,-1.32,5.75,0.29,102.24,-15.14,5.39,-0.1,102.32,-2.27,5.75,-0.1,102.42,32.61,5.72,1.3,102.46,16.2,5.87,-0.14,102.46,-32.51,3.5,-0.12,102.46,-53.62,4.41,0.9,102.48,-46.61,5.14,0.46,102.48,-50.61,2.94,1.21,102.59,-17.08,5.77,1.44,102.6,-31.71,5.74,0.09,102.61,13.41,5.68,1.33,102.69,41.78,4.99,1.26,102.71,-0.54,5.78,0.4,102.72,-34.37,4.99,1.38,102.74,67.57,5.14,-0.15,102.86,-70.96,5.41,-0.11,102.89,21.76,5.28,-0.02,102.93,-36.23,5.94,0.18,103.0,23.6,5.68,1.47,103.2,33.96,3.6,0.1,103.21,8.38,5.75,0.27,103.27,59.45,5.34,0.68,103.33,-19.03,5.65,0.28,103.39,-20.22,4.82,-0.21,103.43,68.89,5.11,-0.11,103.53,-24.18,3.89,1.74,103.55,-12.04,4.08,1.42,103.6,-1.13,5.44,0.17,103.66,13.18,4.73,0.32,103.76,-20.4,5.8,0.05,103.83,25.38,5.74,0.57,103.91,-20.14,4.66,0.37,103.95,-22.94,5.29,-0.16,104.03,-14.04,5,1.18,104.03,-17.05,4.36,-0.06,104.07,-48.72,4.94,1.67,104.11,9.96,5.9,-0.09,104.13,46.27,5.85,-0.08,104.14,-79.42,5.45,0.04,104.23,46.71,5.88,1.09,104.25,33.68,5.91,0.88,104.32,58.42,4.35,0.85,104.39,-24.63,5.45,0.39,104.4,45.09,4.9,0.03,104.6,-34.11,5.07,-0.15,104.65,-25.41,5.59,-0.16,104.66,-28.97,1.5,-0.21,104.74,3.6,5.96,1.06,104.96,-67.92,5.18,1.4,105.02,76.98,4.55,1.36,105.07,16.08,5.73,1.64,105.1,-8.41,5.95,-0.07,105.21,-51.4,5.14,1.65,105.27,-25.22,5.64,-0.17,105.34,70.81,5.69,1.34,105.43,-27.93,3.49,1.73,105.48,-5.72,5.22,1.69,105.57,15.34,5.78,1.14,105.6,24.22,5.2,0.95,105.61,17.76,5.96,1.52,105.64,16.67,5.86,1.66,105.73,-4.24,4.99,-0.2,105.76,-23.83,3.02,-0.08,105.81,-59.18,5.5,-0.12,105.82,9.14,5.96,0.13,105.88,29.34,5.93,0.59,105.91,10.95,5.14,1.39,105.94,-15.63,4.11,-0.11,105.97,-49.58,4.92,0.14,105.99,-43.61,5.56,0.62,106.01,-42.34,5.2,0.2,106.02,-5.32,5.63,1.29,106.03,20.57,4.01,0.9,106.08,-56.75,5.14,-0.03,106.33,22.64,6,-0.03,106.41,9.19,5.78,1.51,106.55,34.47,5.55,0.91,106.67,-11.29,5.41,0.03,106.78,-40.89,5.8,-0.16,106.81,-51.97,5.96,1.0,106.84,34.01,5.94,1.51,106.84,-23.84,5.75,-0.12,106.96,7.47,5.74,1.18,107.09,15.93,5.47,1.02,107.1,-26.39,1.83,0.67,107.18,-70.5,5.68,0.44,107.19,-70.5,3.78,1.01,107.21,-39.66,4.83,-0.18,107.39,-16.23,6,0.04,107.43,-25.23,5.69,-0.16,107.56,-4.24,4.91,1.02,107.58,-27.49,5.46,1.0,107.7,-48.93,5.12,1.25,107.78,30.25,4.41,1.26,107.85,26.86,5.75,0.13,107.85,-0.3,5.44,0.31,107.91,39.32,4.91,1.45,107.92,-20.88,5.84,-0.04,107.97,-0.49,4.15,-0.01,108.05,-25.94,5.91,-0.17,108.07,-40.5,5.3,0.07,108.11,-36.54,5.94,-0.14,108.11,24.13,5.85,0.4,108.14,-46.76,4.49,0.32,108.28,-11.25,5.77,1.51,108.31,-45.18,4.87,-0.0,108.34,16.16,5.07,1.65,108.35,51.43,5.46,1.64,108.35,-22.67,5.99,1.48,108.38,-44.64,4.42,1.33,108.55,-3.9,5.8,1.58,108.56,-26.35,4.42,-0.17,108.56,-9.95,5.9,1.53,108.58,3.11,5.36,1.19,108.64,12.12,5.71,1.01,108.66,-48.27,4.75,-0.09,108.67,24.89,5.84,1.55,108.69,-46.85,5.72,-0.11,108.7,-26.77,4.01,-0.15,108.71,-27.04,5.58,1.22,108.74,-41.43,5.95,-0.15,108.84,-30.69,5.36,-0.15,108.84,-52.5,5.96,1.1,108.91,7.98,5.78,1.54,108.93,-10.58,5.95,1.17,108.96,47.24,5.54,0.58,108.98,59.64,5.2,1.08,108.99,27.9,5.75,1.6,109.06,-15.59,5.46,0.08,109.06,-46.77,5.64,1.44,109.13,-38.32,5.81,-0.13,109.15,-27.88,4.66,1.59,109.15,-23.32,4.83,1.6,109.21,-36.59,5.03,-0.16,109.21,-67.96,3.97,0.76,109.29,-37.1,2.71,1.62,109.39,52.13,5.93,1.26,109.51,40.88,5.87,0.18,109.52,-43.99,5.86,-0.12,109.52,16.54,3.58,0.11,109.58,-36.73,4.65,-0.1,109.63,49.46,5,0.09,109.64,-39.21,5.24,0.03,109.66,-36.74,5.11,-0.17,109.67,-24.56,4.88,-0.16,109.68,-24.95,4.37,-0.13,109.71,-26.59,5.29,0.96,109.84,2.74,5.9,1.07,109.87,-16.4,5.7,0.35,109.95,7.14,5.91,0.54,110.03,21.98,3.5,0.37,110.09,-52.31,5.5,0.48,110.16,-52.09,5.38,-0.07,110.23,-26.96,6,-0.17,110.24,-14.36,5.59,0.97,110.27,-25.89,5.87,1.6,110.32,45.23,5.74,0.34,110.49,20.44,5.09,1.53,110.51,36.76,5.12,1.08,110.51,0.18,5.99,-0.07,110.56,-19.02,4.94,-0.04,110.61,-5.98,5.83,0.35,110.72,55.28,5.8,-0.08,110.75,-31.92,5.4,-0.16,110.87,25.05,5.04,0.9,110.87,-27.83,5.37,1.54,110.88,-32.2,5.41,-0.17,111.02,-29.3,2.45,-0.08,111.04,40.67,5.23,1.25,111.14,27.64,5.77,0.37,111.17,-16.2,5.18,-0.04,111.18,-31.81,5.35,1.07,111.24,51.89,5.8,1.61,111.24,11.67,5.37,0.1,111.28,-13.75,5.79,0.43,111.36,-25.22,5.79,-0.1,111.41,-79.09,5.54,1.28,111.41,9.28,4.99,0.99,111.43,27.8,3.78,1.02,111.46,-5.78,5.98,0.9,111.59,-51.02,5.09,1.04,111.68,-34.14,5.9,-0.15,111.68,49.21,4.61,-0.0,111.73,20.26,5.94,0.34,111.75,-23.09,5.65,-0.13,111.78,-17.86,5.6,0.31,111.79,8.29,2.89,-0.1,111.93,-22.86,5.98,-0.09,111.93,21.45,5.2,0.46,111.97,-11.56,5.79,0.58,112.0,-29.16,5.55,-0.05,112.01,6.94,5.22,0.22,112.04,8.93,4.33,1.43,112.21,-31.85,5.95,-0.16,112.21,48.18,5.7,-0.09,112.27,-31.46,5.78,-0.18,112.27,-38.81,5.41,-0.15,112.28,31.78,4.16,0.32,112.31,-43.3,3.25,1.51,112.33,-1.91,5.6,1.49,112.34,28.12,5.07,0.12,112.34,-10.33,5.75,1.62,112.36,-7.55,5.86,0.49,112.45,12.01,4.55,1.28,112.45,27.92,5.01,1.12,112.46,-23.02,4.85,0.24,112.48,49.67,5.35,0.47,112.5,-52.65,5.87,1.01,112.63,-54.4,5.95,1.58,112.68,-30.96,4.65,0.9,112.72,68.47,5.63,1.1,112.77,82.41,4.92,1.63,112.95,17.09,5.45,1.13,113.02,-8.88,5.9,0.54,113.02,1.91,5.24,0.23,113.29,-24.71,5.84,0.16,113.3,3.29,5.59,0.32,113.33,-19.41,5.64,1.12,113.4,15.83,5.27,0.06,113.45,-14.52,4.82,1.36,113.46,-36.34,5.42,-0.08,113.51,-22.3,4.44,0.52,113.57,3.37,5.83,-0.02,113.58,-23.47,5.06,0.47,113.64,-27.01,5.78,1.04,113.65,31.89,1.58,0.03,113.79,30.96,5.34,1.01,113.85,-28.37,4.65,-0.11,113.92,-52.53,4.93,1.37,113.98,26.9,4.06,1.54,114.02,-14.49,5.66,-0.07,114.13,46.18,5.66,1.56,114.14,5.86,5.89,0.6,114.17,-19.7,5.69,-0.17,114.18,-48.83,5.69,-0.04,114.2,55.76,5.93,1.12,114.32,-4.11,5.14,0.44,114.34,-34.97,4.53,-0.08,114.47,48.77,5.93,0.22,114.58,-25.36,4.69,-0.1,114.58,-48.6,5.68,0.68,114.64,35.05,5.58,0.92,114.68,-36.5,5.78,-0.15,114.71,-26.8,3.8,-0.16,114.79,34.58,4.89,0.41,114.83,5.22,0.4,0.43,114.86,-38.31,4.84,-0.19,114.87,17.67,5.04,1.62,114.93,-38.14,5.73,-0.12,114.95,-38.26,5.76,-0.07,114.99,-37.58,5.99,-0.04,115.06,-19.66,5.92,1.16,115.06,38.34,5.77,1.65,115.1,-15.26,4.98,1.54,115.13,87.02,5.05,1.6,115.24,23.02,5.93,1.56,115.3,48.13,5.58,1.01,115.31,-9.55,3.94,1.02,115.32,-38.53,5.41,-0.13,115.4,3.62,5.95,-0.03,115.46,-72.61,3.93,1.03,115.47,13.48,5.79,1.67,115.51,14.21,5.55,1.64,115.7,-26.35,5.64,0.99,115.74,-45.17,5.04,0.77,115.75,58.71,4.93,0.1,115.8,-36.05,5.6,-0.13,115.83,28.88,4.23,1.12,115.88,-28.41,4.63,1.63,115.92,-40.93,5.12,1.1,115.95,-28.95,3.94,0.16,116.02,50.43,5.31,-0.0,116.03,25.78,5.3,1.53,116.04,-36.06,5.8,0.32,116.11,24.4,3.57,0.93,116.14,-24.67,5.62,-0.19,116.14,-37.94,5.89,-0.12,116.31,-37.97,3.62,1.71,116.33,28.03,1.16,0.99,116.4,-34.17,5.36,0.59,116.49,-14.56,5.03,0.34,116.51,-6.77,5.49,1.38,116.53,18.51,4.89,1.43,116.54,-37.93,5.87,-0.11,116.57,10.77,5.25,0.02,116.66,37.52,5.15,1.59,116.67,65.46,5.93,1.18,116.8,-22.52,5.9,-0.18,116.85,-38.51,5.07,-0.11,116.88,33.42,5.14,1.64,116.88,-46.61,5.22,-0.15,116.99,-12.19,5.48,0.48,117.02,-25.94,4.4,-0.07,117.08,-47.08,4.69,1.04,117.26,-24.91,5.32,0.75,117.28,-56.41,5.57,1.12,117.3,-46.86,5.82,-0.14,117.3,-60.28,5.78,0.43,117.31,-46.37,4.1,-0.16,117.31,-35.24,5.94,-0.05,117.32,-24.86,3.34,1.22,117.4,-33.29,5.61,1.62,117.42,-66.2,5.78,-0.04,117.42,-17.23,5.17,1.28,117.54,-9.18,5.6,1.45,117.6,-50.51,5.89,1.09,117.92,1.77,5.12,-0.12,117.93,-21.17,5.62,0.96,117.94,-13.9,5.16,0.6,118.05,-40.58,3.71,1.01,118.07,-34.71,5.01,0.47,118.08,-14.85,5.69,0.37,118.12,-54.37,5.7,-0.15,118.16,-38.86,4.49,-0.19,118.2,-5.43,5.76,0.41,118.26,-36.36,5.44,1.16,118.27,-49.61,4.63,-0.23,118.33,-48.1,4.22,-0.13,118.37,26.77,4.97,0.1,118.55,-35.88,5.48,-0.17,118.68,47.56,5.47,1.46,118.72,-57.3,5.62,1.3,118.88,8.86,5.86,0.37,118.92,19.88,5.38,-0.04,119.08,-60.53,5.74,1.55,119.19,-52.98,3.46,-0.18,119.21,-22.88,4.2,0.72,119.24,-43.5,5.36,-0.17,119.25,15.79,5.8,1.28,119.33,-44.11,5.08,-0.17,119.42,-30.33,4.76,0.15,119.45,-60.3,5.59,0.57,119.47,-45.58,5.14,1.26,119.56,-49.24,4.47,-0.18,119.59,2.22,5.3,0.93,119.71,-60.82,5.77,-0.08,119.76,-45.22,5.98,-0.14,119.77,-23.31,5.09,1.11,119.87,-39.3,5.22,0.4,119.91,-60.59,5.19,1.76,119.93,-3.68,4.93,1.21,119.97,-18.4,4.61,0.09,120.05,73.92,5.37,1.42,120.08,-63.57,4.81,-0.17,120.2,17.31,5.6,1.32,120.21,-54.15,5.87,-0.13,120.23,25.39,5.87,1.02,120.31,-1.39,4.69,1.48,120.31,4.88,5.65,0.01,120.34,59.05,5.78,0.42,120.38,16.46,5.99,-0.02,120.41,-37.28,5.9,0.15,120.57,2.33,4.39,1.25,120.69,-41.31,5.52,-0.15,120.77,-32.46,5.83,1.23,120.88,27.79,4.94,1.13,120.9,-40.0,2.21,-0.27,121.07,-32.67,5.25,1.88,121.18,-50.59,5.96,1.21,121.2,79.48,5.39,-0.04,121.27,-53.11,5.52,1.35,121.27,13.12,5.14,0.02,121.58,22.64,5.96,1.65,121.67,-45.27,5.04,1.49,121.83,-20.55,5.33,0.1,121.89,-24.3,2.83,0.46,121.94,21.58,5.3,0.64,121.98,-68.62,4.35,-0.11,122.11,51.51,4.78,0.05,122.15,-2.98,4.36,0.97,122.25,-61.3,4.74,0.44,122.26,-19.25,4.4,-0.16,122.29,-48.68,5.66,-0.1,122.37,-16.25,5.66,-0.15,122.38,-47.34,1.75,-0.14,122.39,-56.09,5.66,0.2,122.4,-44.12,5.2,-0.17,122.43,-47.94,5.23,-0.2,122.52,58.25,5.91,1.36,122.61,25.51,5.73,0.82,122.67,-13.8,5.53,0.49,122.8,-48.46,5.83,-0.15,122.82,-12.93,4.72,0.94,122.84,-39.62,4.44,1.59,122.86,-42.99,4.73,0.16,122.89,-7.77,5.36,0.89,123.0,-46.64,5.77,0.63,123.05,17.65,4.67,0.53,123.13,-46.26,6,-0.11,123.2,68.47,5.34,1.04,123.29,29.66,5.62,-0.07,123.33,-15.79,4.99,1.07,123.37,-35.9,4.78,-0.11,123.39,-50.2,5.52,1.65,123.4,-46.99,5.14,-0.14,123.46,56.45,5.88,1.02,123.49,-36.32,5.09,-0.18,123.51,-40.35,4.42,1.17,123.56,-35.49,5.77,1.02,123.6,-45.83,5.86,-0.18,123.82,-62.92,5.16,0.09,124.13,9.19,3.53,1.48,124.46,59.57,5.63,0.18,124.57,-35.45,5.59,1.25,124.58,-65.61,5.06,1.13,124.6,-12.63,5.95,0.75,124.63,-76.92,4.05,0.41,124.64,-36.66,4.44,0.22,124.82,62.51,5.73,0.89,124.88,75.76,5.55,0.9,124.95,-71.51,5.33,-0.06,125.0,-71.51,5.63,-0.1,125.02,27.22,5.13,0.49,125.09,20.75,5.8,1.14,125.11,57.74,5.89,0.42,125.13,24.02,5.92,-0.04,125.16,-77.48,4.34,1.16,125.17,72.41,6,1.54,125.3,-57.97,5.96,-0.09,125.34,-36.48,5.18,-0.19,125.34,-20.08,5.58,0.77,125.35,-33.05,4.83,1.42,125.48,-17.59,5.71,1.05,125.52,-73.4,5.28,0.01,125.63,-59.51,1.86,1.2,125.63,-48.49,4.79,-0.15,125.71,-26.35,5.88,0.38,125.71,43.19,4.25,1.55,125.73,-7.54,5.92,1.64,125.73,-52.12,5.89,0.02,125.84,18.33,5.94,0.17,125.95,53.22,5.52,0.12,126.08,-80.91,5.67,1.02,126.15,-3.75,5.61,0.48,126.23,-23.15,5.67,0.07,126.24,-42.77,5.97,-0.16,126.27,-24.05,5.32,1.48,126.38,-51.73,5.18,-0.16,126.4,2.1,5.74,1.53,126.42,-3.91,3.91,-0.01,126.43,-66.14,3.77,1.13,126.47,-64.6,5.95,0.97,126.47,-42.15,5.45,-0.14,126.48,7.56,5.13,0.93,126.48,-14.93,5.96,0.17,126.61,-3.99,5.6,0.22,126.62,27.89,5.58,1.42,126.67,-12.53,5.52,1.17,126.68,12.65,5.56,1.61,126.82,-70.09,5.51,-0.02,126.9,-53.09,5.08,0.26,127.0,-35.11,5.75,-0.15,127.16,14.21,5.94,0.2,127.27,-47.93,5.33,-0.14,127.28,-44.16,5.82,-0.16,127.36,-44.72,5.03,-0.17,127.44,-46.33,5.98,-0.13,127.44,67.3,5.89,0.97,127.57,60.72,3.35,0.86,127.62,-32.16,5.61,1.51,127.88,24.08,5.71,0.33,127.88,-19.58,5.42,-0.06,127.9,18.09,5.33,1.57,128.02,-53.21,5.68,0.58,128.18,20.44,5.33,1.25,128.23,38.02,5.88,1.11,128.41,-38.85,5.92,-0.11,128.43,4.76,5.89,1.07,128.51,-2.15,5.8,0.01,128.65,65.15,5.47,0.21,128.68,-49.94,5.01,1.3,128.68,36.42,5.76,0.05,128.81,-58.22,5.27,-0.13,128.83,-58.01,4.84,0.98,128.87,-7.98,5.72,-0.0,128.87,-26.84,5.95,0.39,128.96,6.62,5.91,0.53,128.97,-50.97,5.79,-0.13,129.27,9.66,5.92,0.08,129.33,-62.85,5.45,1.01,129.41,-42.99,4.11,0.11,129.41,5.7,4.14,0.0,129.47,-26.25,5.24,-0.03,129.58,32.8,5.96,1.11,129.59,53.4,5.66,0.96,129.69,3.34,4.45,1.22,129.77,-70.39,5.19,0.01,129.78,-22.66,5.05,0.72,129.8,65.02,5.63,0.62,129.82,52.71,5.91,1.17,129.85,-53.44,5.45,-0.13,129.93,-29.56,4.86,0.9,129.99,-53.05,5.18,-0.15,130.01,-12.48,4.98,1.42,130.03,-35.31,3.97,0.94,130.05,64.33,4.59,1.18,130.07,-53.02,5.56,-0.12,130.07,-52.92,3.6,-0.17,130.08,-40.26,5.2,-0.03,130.15,-45.19,5.67,1.66,130.15,-59.76,4.31,-0.12,130.16,-46.65,3.77,0.67,130.25,45.83,5.35,0.99,130.27,-48.92,5.9,-0.19,130.3,-47.32,4.74,0.14,130.33,-78.96,5.46,-0.1,130.43,-15.94,4.87,1.06,130.49,-45.41,5.2,0.17,130.57,-48.1,5.48,-0.17,130.58,-53.1,5.49,-0.13,130.61,-53.11,4.83,-0.17,130.8,12.68,5.62,0.43,130.81,3.4,4.3,-0.19,130.82,21.47,4.66,0.01,130.9,-33.19,3.68,-0.18,130.92,-49.82,5.15,-0.2,130.92,-7.23,4.63,0.84,131.1,-42.65,4.05,0.87,131.17,18.15,3.94,1.08,131.18,-54.71,1.93,0.04,131.19,10.08,5.63,-0.07,131.22,-37.15,5.74,-0.14,131.48,-79.5,5.79,1.59,131.51,-46.04,3.87,0.01,131.51,-2.05,5.7,1.1,131.59,-13.55,4.32,0.9,131.63,-45.91,5.43,0.24,131.67,28.76,4.03,1.01,131.68,-56.77,4.5,-0.17,131.69,6.42,3.38,0.69,131.73,12.11,5.89,0.12,131.81,-1.9,5.28,0.06,131.83,-46.16,5.71,0.55,132.11,5.84,4.35,-0.04,132.34,-3.44,5.3,-0.08,132.41,-40.32,5.47,0.07,132.45,-45.31,4.94,0.04,132.46,-32.78,5.19,0.88,132.51,-29.46,5.86,0.95,132.59,-42.09,6,-0.11,132.63,-27.71,4.02,1.27,132.64,-46.53,5.09,-0.2,132.65,-66.79,5.34,0.42,132.89,-7.18,5.55,0.15,132.9,-57.63,5.59,-0.1,132.99,43.73,5.15,0.97,133.04,42.0,5.98,1.25,133.05,45.31,5.96,1.23,133.14,32.47,5.67,0.22,133.15,28.33,5.96,0.87,133.16,-48.36,5.92,-0.15,133.2,-38.72,5.79,1.51,133.34,61.96,5.72,0.3,133.45,-60.35,5.78,-0.09,133.46,-47.52,5.31,0.28,133.56,30.58,5.4,1.05,133.76,-60.64,3.84,-0.1,133.8,-54.97,5.7,0.48,133.8,-18.24,5.75,1.33,133.85,5.95,3.11,0.98,133.88,-27.68,4.87,0.14,133.92,27.93,5.23,1.0,133.98,11.63,5.44,1.46,134.08,-52.72,4.68,-0.12,134.13,40.2,5.9,0.38,134.14,-16.71,5.95,1.54,134.16,64.6,5.57,0.88,134.17,-85.66,5.43,0.31,134.21,45.63,5.72,1.12,134.24,32.91,5.44,0.18,134.24,-59.23,4.93,-0.18,134.31,15.32,5.22,0.15,134.4,15.58,5.68,0.21,134.48,-48.57,5.88,1.06,134.62,11.86,4.26,0.14,134.68,-16.13,5.8,0.52,134.72,-47.23,5.17,0.27,134.8,48.04,3.12,0.22,134.85,-59.08,5.17,0.42,134.89,32.42,5.23,0.91,135.02,-41.25,4.45,0.65,135.16,41.78,3.96,0.46,135.19,-60.96,5.8,1.21,135.29,-68.68,5.89,1.63,135.34,-41.86,5.56,-0.14,135.35,32.25,5.89,0.09,135.44,-52.19,5.23,-0.12,135.49,-0.48,5.64,1.16,135.61,-66.4,4,0.14,135.64,67.63,4.74,1.54,135.68,24.45,5.45,-0.04,135.69,7.3,5.85,1.1,135.91,47.16,3.57,0.01,136.0,54.28,5.74,0.03,136.04,-47.1,3.75,1.17,136.29,-72.6,4.47,0.61,136.35,48.53,5.48,0.47,136.41,-70.54,4.66,-0.15,136.49,5.09,4.99,1.19,136.63,38.45,4.56,1.04,136.94,10.67,5.23,-0.09,137.0,-43.43,2.23,1.67,137.0,29.65,5.42,0.89,137.01,-25.86,4.62,1.59,137.1,66.87,5.15,1.51,137.18,-8.59,5.6,-0.06,137.2,26.63,5.95,0.65,137.21,33.88,5.95,0.58,137.22,51.6,4.46,0.29,137.27,-18.33,5.73,0.0,137.3,-12.36,5.76,0.94,137.34,22.05,5.16,0.97,137.4,-8.79,5.47,1.0,137.49,-30.37,5.59,0.18,137.6,67.13,4.8,0.49,137.73,63.51,4.67,0.38,137.74,-58.97,3.43,-0.19,137.77,-44.87,4.99,0.22,137.82,-62.32,3.96,-0.18,137.89,-46.58,5.78,-0.22,137.99,-19.75,5.72,0.98,138.13,-43.61,5.56,-0.11,138.23,-59.41,5.54,0.85,138.3,-69.72,1.67,0.07,138.39,-47.34,5.92,-0.05,138.45,43.22,5.3,-0.13,138.53,-44.15,5.85,-0.11,138.57,-55.57,5.26,0.98,138.59,61.42,5.18,0.6,138.59,2.31,3.89,-0.06,138.6,-43.23,5.24,-0.14,138.74,-37.6,5.85,0.83,138.81,14.94,5.36,1.32,138.81,34.63,5.98,0.84,138.9,-38.57,4.92,1.08,138.94,-37.41,4.63,0.47,138.96,56.74,5.28,1.57,138.97,72.95,5.93,0.18,139.05,54.02,4.8,0.2,139.05,-57.54,4.34,1.6,139.1,-44.27,5.12,1.64,139.17,-8.74,5.49,-0.08,139.17,-6.35,5.24,1.17,139.24,-39.4,5.31,1.17,139.27,-59.28,2.21,0.19,139.28,-14.57,5.83,1.05,139.32,-68.69,5.38,0.41,139.35,-74.89,5.28,0.02,139.36,-74.73,5.86,-0.02,139.38,46.82,5.96,0.06,139.52,-51.05,5.26,-0.06,139.61,35.36,5.94,0.18,139.68,-51.56,5.83,0.47,139.71,36.8,3.82,0.07,139.89,-15.83,5.79,1.28,139.94,-11.97,4.77,0.93,140.12,-9.56,4.8,0.91,140.24,-62.4,4.79,0.93,140.26,34.39,3.14,1.55,140.37,-25.97,4.71,1.63,140.43,56.7,5.79,1.51,140.46,-55.51,5.61,0.19,140.46,-42.19,5.56,1.64,140.53,-55.01,2.47,-0.14,140.6,-46.05,5.74,0.9,140.8,-28.83,4.71,0.89,141.02,-61.65,5.99,1.06,141.04,-80.79,5.34,0.45,141.16,26.18,4.47,1.22,141.35,-5.12,5.6,1.52,141.36,-61.95,5.77,0.14,141.57,-53.38,5.09,-0.1,141.78,-71.6,5.46,1.08,141.83,-22.34,4.72,1.15,141.9,-8.66,1.99,1.44,141.94,-6.07,5.38,0.64,142.11,9.06,5.4,0.6,142.12,8.19,5.72,1.04,142.13,-66.7,5.9,0.01,142.17,45.6,5.4,0.99,142.2,-62.27,5.91,1.1,142.29,-2.77,4.59,0.41,142.3,-20.75,5.66,1.59,142.31,-35.95,4.51,1.41,142.48,-26.59,5.49,1.34,142.52,-51.52,5.45,-0.08,142.59,-15.58,5.86,1.19,142.6,-58.36,5.88,1.68,142.68,-40.47,3.6,0.37,142.68,33.66,5.87,1.03,142.69,-31.89,5.75,0.07,142.81,-57.03,3.16,1.54,142.88,63.06,3.65,0.36,142.88,-31.87,5.91,0.26,142.88,35.1,5.39,1.54,142.89,-35.71,5.86,1.29,142.9,-73.08,5.46,1.56,142.93,22.97,4.32,1.54,142.99,11.3,4.99,1.05,142.99,9.72,5.07,1.36,143.0,-1.18,4.54,0.11,143.08,-40.65,5.35,0.9,143.09,-19.4,5.74,0.14,143.21,51.68,3.17,0.47,143.23,-13.52,5.95,1.5,143.3,-21.12,5.02,1.02,143.36,-22.86,5.92,0.02,143.44,-49.01,5.12,-0.11,143.47,-80.94,5.07,-0.14,143.54,-51.26,5.01,-0.18,143.56,36.4,4.54,0.91,143.61,-59.23,4.08,-0.01,143.62,69.83,4.54,0.78,143.64,-5.91,5.56,1.16,143.71,52.05,4.47,0.03,143.72,72.21,5.77,0.53,143.77,39.62,4.81,0.99,143.91,35.81,5.4,0.77,144.18,31.16,5.57,1.59,144.21,-49.35,4.34,0.17,144.25,-25.3,5.68,1.12,144.26,16.44,5.73,1.22,144.27,81.33,4.28,1.49,144.29,-32.18,5.62,1.02,144.3,-53.67,5.44,0.14,144.3,6.84,5,1.05,144.37,-36.1,5.96,1.12,144.51,-43.19,5.51,0.98,144.59,40.24,5.28,0.22,144.61,4.65,4.68,1.31,144.84,-61.33,4.51,-0.07,144.87,67.27,5.96,1.53,144.96,-1.14,3.9,1.31,145.08,-14.33,5.07,-0.15,145.18,-57.98,5.3,0.2,145.26,-57.26,5.8,1.08,145.29,9.89,3.52,0.52,145.32,-23.59,4.76,-0.12,145.4,31.28,5.9,1.58,145.45,-55.21,5.99,-0.12,145.5,39.76,5.61,0.95,145.56,-23.92,4.93,0.53,145.56,69.24,5.72,1.13,145.74,72.25,5.15,1.03,145.89,29.97,5.64,0.11,145.93,-53.89,5.56,-0.04,145.93,14.02,5.36,1.61,146.05,-27.77,4.78,0.52,146.31,-62.51,3.69,1.01,146.46,23.77,2.97,0.81,146.54,6.71,5.8,1.64,146.59,-76.78,5.43,0.9,146.6,11.81,5.67,1.49,146.6,1.79,5.65,0.34,146.63,-44.76,5.58,-0.18,146.63,57.13,5.09,1.59,146.78,-65.07,2.92,0.27,147.15,46.02,5.08,0.62,147.37,-37.19,5.95,1.25,147.49,-45.73,5.09,-0.1,147.67,-46.93,5.72,1.08,147.73,-62.75,5.56,1.32,147.75,59.04,3.78,0.29,147.8,-59.43,5.79,1.35,147.83,-46.19,5.62,1.17,147.87,-14.85,4.11,0.92,147.92,-46.55,4.58,1.17,147.97,24.4,5.29,0.23,148.03,54.06,4.55,0.04,148.13,-8.11,5.07,0.04,148.19,26.01,3.88,1.22,148.43,5.96,5.9,1.66,148.46,-51.15,5.95,-0.15,148.55,-25.93,4.87,1.2,148.57,-45.28,5.72,-0.11,148.71,-50.24,5.71,0.01,148.72,-19.01,4.94,1.56,148.93,49.82,5.27,0.09,149.11,8.93,5.85,1.13,149.15,-33.42,5.83,1.2,149.22,-54.57,3.52,-0.07,149.31,57.42,5.97,0.9,149.42,41.06,5.11,0.48,149.56,12.44,5.26,-0.04,149.59,72.88,5.86,1.16,149.72,-35.89,5.23,0.3,149.9,29.65,5.75,1.06,149.97,56.81,5.5,1.49,150.05,8.04,4.68,1.59,150.18,-82.21,5.53,0.04,150.25,31.92,5.37,0.68,150.5,-60.42,5.93,0.26,150.7,21.95,5.68,-0.18,151.09,-24.29,5.7,0.3,151.15,53.89,5.71,0.51,151.28,-13.06,4.6,-0.09,151.55,-47.37,5.06,0.88,151.79,-17.14,5.59,1.49,151.83,16.76,3.48,-0.03,151.86,35.24,4.49,0.19,151.98,10.0,4.39,1.45,151.98,-0.37,4.48,-0.03,152.09,11.97,1.36,-0.09,152.18,-65.82,5.26,0.97,152.23,-51.81,4.85,-0.12,152.38,-68.68,5.8,0.01,152.52,-12.82,5.3,0.37,152.53,-8.41,5.91,0.03,152.65,-12.35,3.61,1.01,152.66,-41.72,5.98,1.24,152.73,-8.42,5.64,1.3,152.8,37.4,5.86,1.28,152.94,-58.06,5.7,-0.12,153.2,4.61,5.77,1.18,153.35,-51.23,5.27,0.26,153.37,-51.76,5.78,0.14,153.38,-66.37,5.15,0.22,153.43,-70.04,3.29,-0.07,153.44,-40.35,5.91,1.2,153.68,-42.12,3.85,0.05,153.88,-43.11,5.59,1.52,154.06,29.31,5.49,0.02,154.13,23.5,5.95,0.66,154.17,13.73,5.42,1.65,154.17,23.42,3.43,0.31,154.17,25.37,5.84,1.21,154.27,-61.33,3.39,1.54,154.27,42.91,3.45,0.03,154.31,23.11,5.81,0.5,154.41,-8.07,5.25,0.34,154.51,65.11,5.74,0.16,154.53,-28.99,5.52,0.28,154.62,-41.67,5.97,-0.06,154.66,-56.11,5.8,0.48,154.77,-64.68,5.66,0.04,154.86,48.4,6,1.02,154.9,-55.03,4.59,1.6,154.93,19.47,4.78,0.45,154.99,19.84,2.01,1.13,155.07,-47.7,5.66,1.67,155.23,-56.04,4.5,-0.1,155.26,68.75,5.88,0.24,155.54,41.23,5.73,0.53,155.58,-41.65,4.82,1.09,155.58,41.5,3.06,1.6,155.74,-66.9,4.97,-0.13,155.78,33.91,5.89,0.15,155.86,-4.07,5.93,-0.05,155.87,-38.01,5.34,0.25,156.03,65.57,4.94,-0.05,156.04,33.72,5.52,1.19,156.1,-74.03,3.99,0.37,156.25,-58.58,5.93,0.32,156.31,8.78,5.61,1.63,156.43,-7.06,5.6,1.53,156.48,33.8,4.72,0.26,156.52,-16.84,3.83,1.46,156.7,-54.88,5.58,1.56,156.79,-31.07,4.28,1.43,156.85,-57.64,4.65,0.47,156.86,-65.7,6,0.09,156.87,41.6,6,0.17,156.97,-58.74,3.81,0.32,156.97,36.71,4.2,0.91,157.22,-64.17,5.27,1.86,157.37,-2.74,5.19,-0.05,157.37,-29.66,5.58,1.42,157.4,-30.61,5.57,-0.04,157.42,84.25,5.52,0.24,157.53,38.93,5.79,0.09,157.57,-0.64,5.08,-0.14,157.58,-71.99,4.72,0.04,157.66,55.98,4.82,0.54,157.75,-13.59,5.59,-0.03,157.76,-73.22,4.94,1.68,157.77,82.56,5.25,0.4,157.84,-53.72,4.89,0.5,157.96,32.38,5.9,0.11,157.99,-45.07,5.76,-0.19,158.01,-61.69,3.3,-0.09,158.05,14.14,5.43,1.7,158.14,-44.62,5.91,0.92,158.2,-58.67,5.98,0.29,158.2,9.31,3.84,-0.15,158.24,-47.0,5.02,1.04,158.31,40.43,4.72,0.22,158.38,34.99,5.57,0.03,158.5,-23.75,5.08,1.6,158.7,6.95,5.07,0.92,158.76,8.65,5.67,0.06,158.77,75.71,4.86,0.96,158.79,57.08,5.16,0.35,158.8,-39.56,5.5,3.02,158.87,-78.61,4.11,1.58,158.9,-57.56,4.45,1.6,159.09,-59.56,5.08,1.17,159.13,-12.23,5.71,0.53,159.31,-27.41,4.87,1.63,159.33,-48.23,3.84,0.3,159.36,-58.73,5.47,0.5,159.39,-13.38,4.89,2.8,159.51,-57.26,5.89,-0.13,159.65,-16.88,4.91,0.92,159.68,31.98,4.68,0.82,159.69,-59.18,4.69,1.56,159.75,-58.82,5.96,1.69,159.77,53.67,5.55,1.27,159.78,37.91,5.84,0.59,159.83,-55.6,4.29,1.02,160.05,-65.1,5.51,-0.16,160.45,68.44,5.74,1.31,160.46,-79.78,5.97,-0.07,160.49,65.72,5.12,1.21,160.56,-64.47,4.76,-0.14,160.67,-59.22,5.36,0.21,160.68,-32.72,5.63,0.01,160.74,-64.39,2.74,-0.22,160.76,26.33,5.51,0.16,160.77,69.08,5.01,1.41,160.84,4.75,5.77,1.17,160.85,23.19,5.08,0.04,160.88,-60.57,4.58,1.7,160.89,46.2,5.18,0.32,160.93,57.2,5.79,-0.04,160.96,-64.25,5.74,0.01,161.03,-63.96,4.8,-0.13,161.27,67.41,5.95,2.38,161.32,-80.47,5.46,0.96,161.45,-80.54,4.45,-0.19,161.47,30.68,5.36,-0.05,161.57,-64.51,5.33,-0.1,161.6,18.89,5.5,1.13,161.61,14.19,5.49,0.91,161.62,-64.26,5.23,-0.08,161.69,-49.42,2.69,0.9,161.71,-64.38,4.87,-0.15,161.72,-17.3,5.44,0.11,161.74,-56.76,5.14,-0.08,162.02,-59.92,5.98,0.27,162.06,-31.69,5.87,0.03,162.17,-1.96,5.92,1.61,162.31,10.55,5.32,0.04,162.35,-59.32,5.85,0.01,162.41,-16.19,3.11,1.23,162.43,-9.85,5.85,1.07,162.49,-34.06,5.61,0.04,162.58,-8.9,5.8,0.16,162.77,-3.09,5.95,1.48,162.8,56.58,5.66,1.13,162.85,59.32,5.57,1.16,163.13,-57.24,5.26,0.13,163.33,34.21,3.79,1.04,163.37,-20.14,5.23,0.48,163.37,-58.85,3.78,0.94,163.38,69.85,5.91,1.01,163.39,54.59,5.12,1.35,163.43,-70.72,5.99,-0.02,163.43,-2.13,5.45,0.97,163.49,43.19,4.66,-0.04,163.57,-13.76,5.65,0.83,163.62,-61.83,5.95,1.74,163.74,34.03,5.73,1.03,163.82,-60.52,5.93,1.06,163.9,24.75,4.3,0.02,163.93,0.74,5.91,0.42,163.93,33.51,5.02,1.1,164.01,6.19,5.91,1.26,164.18,-37.14,4.6,1.01,164.28,-50.77,5.9,0.17,164.81,-33.74,5.7,0.37,164.87,40.43,5.03,0.62,164.88,-16.35,5.88,1.6,164.89,36.09,5.99,1.59,164.94,-18.3,4.08,1.08,165.0,-43.81,5.81,-0.06,165.04,-42.23,4.37,0.12,165.05,-14.08,5.86,1.5,165.06,45.53,5.47,1.47,165.14,3.62,4.84,1.14,165.19,6.1,4.98,0.17,165.21,39.21,5.06,0.26,165.46,-2.48,4.73,1.59,165.46,56.38,2.34,0.03,165.58,20.18,4.42,0.05,165.81,-11.3,5.51,0.94,165.9,-0.0,5.95,1.22,165.93,61.75,1.81,1.06,166.13,-47.68,5.67,0.26,166.23,-35.8,5.43,0.02,166.25,7.34,4.62,0.33,166.33,-27.29,4.92,0.37,166.49,-27.29,5.69,-0.07,166.64,-62.42,4.62,0.99,166.71,-70.88,5.58,-0.07,166.73,1.96,5.52,0.95,166.82,-42.64,5.15,0.03,167.14,-61.95,5.11,0.2,167.15,-58.98,3.93,1.23,167.18,-28.08,5.43,0.07,167.2,24.66,5.7,0.08,167.33,36.31,5.71,1.4,167.41,43.21,5.89,1.56,167.42,44.5,3,1.14,167.47,-32.37,5.79,0.03,167.91,-22.83,4.46,0.03,168.14,-49.1,5.37,0.17,168.15,-60.32,4.59,0.54,168.19,-64.17,5.22,-0.08,168.31,-44.37,5.77,1.66,168.38,-59.62,5.74,-0.11,168.41,-53.23,5.75,1.31,168.44,-0.07,5.4,-0.02,168.51,8.06,5.79,1.13,168.53,20.52,2.56,0.13,168.56,15.43,3.33,-0.0,168.8,23.1,4.56,1.66,168.97,13.31,5.31,1.19,169.17,-3.65,4.45,0.21,169.17,49.48,5.88,1.1,169.32,2.01,5.18,1.51,169.55,31.53,3.79,0.61,169.62,33.09,3.49,1.4,169.73,1.65,5.9,1.04,169.78,38.19,4.76,0.11,169.82,-64.58,5.99,0.47,169.84,-14.78,3.56,1.11,170.25,-54.49,3.9,-0.16,170.28,6.03,4.05,-0.06,170.71,43.48,4.99,1.0,170.78,-56.78,5.82,-0.0,170.8,-36.16,5,1.46,170.84,-64.95,5.09,-0.06,170.84,-18.78,5.08,0.44,170.98,10.53,4,0.42,171.01,1.41,5.39,0.94,171.05,-72.26,5.55,0.02,171.15,-10.86,4.81,1.56,171.22,-17.68,4.06,0.22,171.25,11.43,5.8,1.38,171.37,-36.06,5.21,0.98,171.39,-37.75,5.87,1.5,171.4,16.46,5.58,0.39,171.43,-63.97,5.18,0.49,171.49,55.85,5.73,0.99,171.65,-61.12,5.22,-0.08,171.7,-53.16,5.8,0.52,171.79,-12.36,5.93,0.49,171.98,2.86,4.95,1.0,172.15,-42.67,5.14,-0.03,172.27,39.34,5.3,0.02,172.27,61.78,5.83,0.38,172.41,-24.46,5.77,0.07,172.42,15.41,5.74,1.37,172.58,-3.0,4.77,1.53,172.62,18.41,5.54,1.06,172.63,43.17,5.94,0.52,172.85,69.33,3.82,1.61,172.94,-59.44,5.07,1.03,172.95,-59.52,5.12,0.43,173.07,-29.26,4.93,0.54,173.08,-66.96,5.89,1.14,173.09,61.08,5.46,0.52,173.2,-7.83,5.94,1.38,173.2,-40.44,5.64,1.58,173.23,-31.09,5.13,1.58,173.25,-31.86,3.54,0.95,173.41,-40.59,5.39,0.12,173.59,3.06,5.76,0.48,173.62,-32.83,5.96,0.81,173.68,16.8,5.95,-0.16,173.69,-54.26,4.62,-0.08,173.74,-49.14,5.5,1.04,173.77,54.79,5.63,1.03,173.81,-47.37,5.64,1.68,173.95,-63.02,3.11,-0.04,173.98,-47.64,5.26,0.26,174.01,69.32,5.19,0.97,174.07,27.78,5.8,0.25,174.09,-61.05,5.84,-0.1,174.15,-33.57,5.71,1.02,174.17,-9.8,4.7,-0.07,174.24,-0.82,4.3,0.98,174.25,-61.28,5.14,1.1,174.32,-75.9,5.64,0.36,174.39,-47.75,5.46,1.23,174.45,-67.62,5.94,1.01,174.53,-61.83,5.15,-0.04,174.59,43.63,5.56,0.35,174.62,8.13,5.24,1.5,174.67,-13.2,5.48,0.52,174.87,-65.4,5.01,0.8,175.05,-34.74,4.7,-0.07,175.18,-53.97,5.95,1.67,175.2,21.35,5.26,0.98,175.22,-62.09,4.93,1.11,175.26,34.2,5.31,0.72,175.33,-43.1,5.54,0.04,175.39,31.75,5.73,0.44,175.43,-32.5,5.2,1.48,175.62,66.74,5.32,1.27,175.86,-37.19,5.98,1.45,175.88,-62.49,5,0.78,176.19,-18.35,4.71,0.96,176.32,8.26,4.84,0.17,176.4,-66.73,3.63,0.16,176.43,-45.69,5.28,-0.12,176.46,6.53,4.04,1.5,176.51,47.78,3.69,1.18,176.63,-61.18,4.11,0.9,176.63,-40.5,4.89,0.66,176.73,55.63,5.27,1.28,176.83,-57.7,5.42,1.66,176.98,8.25,5.31,0.04,177.0,20.22,4.5,0.55,177.06,-66.81,4.75,1.52,177.16,14.28,5.9,0.3,177.19,-26.75,5.1,1.59,177.26,14.57,2.14,0.09,177.42,-63.79,4.3,-0.15,177.42,34.93,5.73,0.47,177.49,-70.23,4.98,1.36,177.61,-62.65,5.68,0.23,177.67,1.76,3.59,0.52,177.76,-5.33,5.62,1.06,177.79,-45.17,4.47,1.28,177.92,-30.83,5.85,0.55,177.96,-65.21,4.89,-0.12,178.04,-56.99,5.56,0.07,178.23,-33.91,4.29,-0.1,178.46,53.69,2.41,0.04,178.68,-25.71,5.26,0.88,178.75,-63.28,5.89,0.21,178.76,8.44,5.58,0.94,178.92,-28.48,5.93,1.5,178.92,15.65,5.53,0.12,178.99,56.6,5.83,1.1,179.0,-17.15,5.17,-0.02,179.42,-62.45,5.59,-0.15,179.56,-56.32,5.44,-0.06,179.7,-64.34,5.59,0.17,179.82,33.17,5.95,1.15,179.91,-78.22,4.88,-0.05,179.99,3.66,5.36,-0.0,-179.81,-10.45,5.54,0.76,-179.79,-19.66,5.28,-0.19,-179.78,6.61,4.65,0.12,-179.59,36.04,5.59,1.02,-179.47,43.05,5.22,0.28,-179.34,-69.19,5.89,-0.08,-179.24,-63.31,4.32,0.28,-179.09,-42.43,5.15,0.42,-178.93,21.46,5.89,0.25,-178.92,-63.17,4.72,-0.08,-178.84,-68.33,5.34,-0.01,-178.81,-76.52,5.04,1.49,-178.76,-60.97,5.95,1.69,-178.7,8.73,4.12,0.97,-178.69,76.91,5.78,1.03,-178.4,-65.71,5.95,0.61,-178.28,-64.61,4.14,0.35,-178.04,-75.37,5.17,1.28,-177.98,-50.66,4.46,-0.16,-177.94,-48.69,5.34,-0.01,-177.91,-50.72,2.58,-0.13,-177.9,-24.73,4.02,0.33,-177.78,-44.33,5.75,0.24,-177.77,-41.23,5.51,-0.1,-177.58,1.9,5.95,1.12,-177.49,5.81,5.72,0.35,-177.47,-22.62,3.02,1.33,-177.25,81.71,6,1.62,-177.23,-23.6,5.45,0.06,-177.09,-52.37,3.97,-0.16,-177.04,25.87,5.66,1.4,-176.96,20.54,5.6,0.96,-176.95,77.62,5.14,0.36,-176.91,-62.95,5.91,0.25,-176.65,-38.93,5.77,-0.14,-176.64,10.26,5.85,0.26,-176.49,-45.72,5.31,1.4,-176.25,-20.84,5.82,1.05,-176.21,70.2,5.72,1.18,-176.21,-58.75,2.79,-0.19,-176.14,57.03,3.32,0.08,-176.05,-17.54,2.58,-0.11,-176.0,14.9,5.09,0.07,-175.97,40.66,5.69,1.59,-175.91,23.95,4.93,0.96,-175.87,33.06,4.99,1.14,-175.63,53.19,5.8,1.33,-175.62,28.94,5.71,0.16,-175.61,-67.96,4.06,1.6,-175.41,-79.31,4.24,-0.12,-175.39,-64.0,4.06,-0.17,-175.33,-0.79,5.9,0.17,-175.29,75.16,5.47,0.05,-175.25,-55.14,5.01,1.6,-175.05,48.98,5.28,1.62,-175.02,-0.67,3.89,0.03,-174.96,-22.18,5.94,0.82,-174.92,26.62,5.52,1.09,-174.91,3.31,4.97,1.17,-174.86,-22.22,5.2,-0.09,-174.82,17.79,4.72,1.01,-174.79,57.86,5.54,1.45,-174.77,-13.57,5.14,1.05,-174.66,-60.4,3.59,1.39,-174.51,-56.37,5.91,1.53,-174.47,-67.52,5.15,0.2,-174.45,-68.31,5.73,1.04,-174.37,25.85,4.78,0.52,-174.29,-57.68,5.38,-0.1,-174.16,-24.84,5.66,1.15,-174.1,-35.41,5.32,-0.07,-174.06,-38.91,5.79,-0.06,-173.99,51.56,4.76,0.88,-173.92,26.1,5.17,0.08,-173.74,56.78,5.82,1.62,-173.7,-11.61,5.95,0.04,-173.66,-35.19,5.71,-0.07,-173.54,39.02,5.01,0.95,-173.4,27.27,4.92,0.28,-173.37,-51.45,4.82,-0.14,-173.35,-63.1,0.77,-0.24,-173.28,-32.83,5.56,0.01,-173.27,28.27,4.35,1.13,-173.25,26.83,4.98,0.09,-173.13,-58.99,5.38,1.54,-173.1,55.71,5.68,1.58,-172.99,-50.23,3.91,-0.19,-172.91,-39.04,5.45,-0.07,-172.77,25.91,5.29,-0.06,-172.64,24.11,5.47,0.45,-172.57,20.9,5.68,0.09,-172.53,-16.52,2.94,-0.01,-172.52,-56.52,5.78,1.57,-172.51,58.41,5.37,0.2,-172.51,-41.74,6,1.51,-172.47,69.2,5.01,1.62,-172.43,-23.7,5.63,1.67,-172.25,24.57,5.47,0.06,-172.21,-57.11,1.59,1.6,-172.08,-59.42,5.49,0.62,-172.02,-63.51,5.96,0.26,-171.98,-16.2,4.3,0.39,-171.96,-73.0,5.88,1.08,-171.88,-72.13,3.84,-0.16,-171.85,-13.86,5.74,0.38,-171.63,69.79,3.85,-0.12,-171.61,-12.83,5.58,0.86,-171.59,33.25,5.42,1.01,-171.56,41.36,4.24,0.59,-171.56,-9.45,5.48,-0.04,-171.4,-23.4,2.65,0.89,-171.32,-44.67,5.76,0.68,-171.32,70.02,4.95,1.31,-171.29,22.63,4.8,0.01,-171.22,18.38,5.03,1.15,-171.22,21.88,5.86,1.24,-171.06,-41.02,5.12,0.22,-171.0,-39.87,5.78,0.0,-170.8,-5.83,5.88,0.07,-170.76,17.09,5.7,1.44,-170.7,-69.14,2.69,-0.18,-170.57,-27.14,5.41,0.33,-170.57,-48.54,3.85,0.05,-170.41,1.85,5.68,1.59,-170.31,-18.25,6,0.31,-170.24,-30.42,5.86,1.21,-170.22,21.06,5.49,0.98,-170.19,-8.0,4.66,1.24,-170.03,-39.99,4.63,-0.08,-169.68,-13.01,5.17,0.43,-169.65,-46.15,5.84,1.48,-169.62,-48.96,2.2,-0.02,-169.58,-1.45,2.74,0.37,-169.53,10.24,4.88,0.08,-169.51,-59.69,4.91,-0.04,-169.51,6.81,5.57,0.0,-169.35,-48.81,4.66,1.07,-169.29,-63.06,5.27,0.2,-169.21,-56.18,5.99,-0.07,-169.09,-1.58,5.91,0.85,-169.0,-28.32,5.46,1.35,-168.75,39.28,5.95,0.56,-168.72,45.44,5.42,2.99,-168.6,7.67,5.22,0.32,-168.59,-60.98,4.69,1.05,-168.43,-68.11,3.04,-0.18,-168.41,9.54,5.65,0.99,-168.41,-56.49,4.62,-0.15,-168.34,16.58,5.12,1.35,-168.31,-33.32,5.87,1.33,-168.17,62.78,5.88,0.21,-168.11,66.79,5.43,1.57,-168.07,-59.69,1.25,-0.24,-167.89,-27.6,5.65,0.95,-167.84,60.32,5.83,0.47,-167.77,14.12,5.71,0.02,-167.72,83.42,5.92,0.01,-167.69,83.41,5.38,0.03,-167.68,27.55,5.76,0.05,-167.56,-71.99,5.55,1.15,-167.46,37.52,5.87,0.17,-167.33,-34.0,4.9,-0.03,-167.26,-52.79,5.7,0.13,-167.18,-60.33,5.71,0.34,-167.08,27.54,4.93,0.68,-167.01,-39.68,5.99,-0.1,-166.73,-54.95,5.91,1.31,-166.72,-48.94,4.33,1.34,-166.68,21.24,4.89,0.9,-166.66,-60.33,5.75,0.29,-166.64,-40.18,4.25,0.22,-166.55,-60.38,5.89,0.2,-166.49,55.96,1.76,-0.02,-166.42,-11.65,6,0.07,-166.41,-9.54,4.77,1.59,-166.35,-57.18,4.03,-0.18,-166.35,-57.17,5.08,-0.09,-166.34,-59.15,4.62,-0.15,-166.26,47.2,5.75,1.45,-166.25,-85.12,5.45,0.99,-166.26,-44.15,5.89,0.63,-166.17,-42.92,5.46,1.67,-166.13,65.44,5.23,0.3,-166.1,3.4,3.39,1.57,-166.01,-56.84,5.34,0.01,-166.0,38.31,5.61,0.34,-165.99,38.32,2.89,-0.12,-165.93,54.1,5.84,0.2,-165.87,-72.19,5.93,1.11,-165.73,-51.2,5.17,-0.07,-165.3,75.47,6,1.03,-165.27,17.41,4.76,1.57,-165.09,-3.81,5.79,0.2,-165.02,66.6,5.37,1.28,-164.93,30.79,4.88,1.17,-164.85,-3.37,5.99,1.12,-164.82,56.37,4.93,0.37,-164.71,17.12,5.97,0.97,-164.46,10.96,2.85,0.93,-164.43,-71.55,3.61,1.19,-164.23,-71.48,5.93,0.0,-164.11,-49.53,4.83,0.03,-164.06,-20.58,5.58,0.55,-163.56,35.8,5.2,-0.06,-163.53,45.27,5.64,1.14,-163.43,-48.46,4.71,-0.15,-163.41,21.15,6,0.39,-163.41,22.62,5.53,1.46,-163.35,-41.59,5.59,1.05,-163.27,-35.86,5.63,0.05,-163.27,-49.91,4.27,-0.18,-163.21,27.62,4.8,1.48,-163.15,-59.86,5.98,0.43,-163.09,-53.46,5.7,-0.06,-163.03,-10.74,5.15,1.14,-162.97,-65.31,5.44,-0.03,-162.86,-8.98,5.57,1.18,-162.74,-23.12,4.94,1.05,-162.7,10.02,5.79,1.02,-162.56,-10.33,5.95,1.49,-162.55,16.85,5.91,1.45,-162.51,-5.54,4.38,-0.01,-162.5,17.53,4.32,0.46,-162.49,38.5,5.91,0.29,-162.21,-42.23,5.78,0.52,-162.15,-43.37,5.24,1.05,-162.04,-69.94,5.92,0.41,-162.03,27.88,4.23,0.57,-161.99,-16.2,5.04,0.46,-161.99,-37.8,4.85,0.69,-161.93,-59.92,4.58,-0.07,-161.86,11.56,5.76,1.5,-161.8,-66.23,5.91,0.05,-161.65,-50.7,5.9,-0.01,-161.57,40.15,4.94,1.06,-161.45,-19.93,5.31,0.86,-161.45,-58.68,5.91,1.08,-161.44,-59.1,4.9,0.49,-161.43,-78.45,5.84,1.04,-161.37,11.33,5.64,1.51,-161.32,-48.96,5.84,1.06,-161.19,-67.89,4.79,-0.08,-161.12,40.86,5.77,0.2,-161.01,-19.94,5.21,1.01,-160.81,9.42,5.19,0.58,-160.78,-31.51,5.1,0.96,-160.7,-66.78,4.86,1.48,-160.69,-43.98,5.82,0.19,-160.68,13.68,5.33,1.3,-160.61,40.57,4.72,0.31,-160.6,5.47,4.78,1.64,-160.44,49.68,5.14,-0.05,-160.4,-18.31,4.74,0.71,-160.38,34.1,5.81,1.37,-160.27,-23.17,2.99,0.92,-159.92,40.15,5.6,1.2,-159.85,-36.71,2.75,0.07,-159.84,-52.75,5.47,-0.12,-159.8,-55.8,6,0.24,-159.76,-46.88,5.76,1.11,-159.58,2.09,5.69,0.04,-159.46,5.15,5.89,0.11,-159.43,-52.18,5.81,0.07,-159.34,-60.99,4.52,-0.14,-159.25,-17.74,5.36,0.99,-159.17,-4.92,5.88,1.43,-159.02,54.93,2.23,0.06,-159.0,-64.54,4.52,0.82,-158.86,-5.16,5.76,0.41,-158.72,23.85,5.75,0.09,-158.72,-74.89,5.04,1.11,-158.7,-11.16,0.98,-0.23,-158.69,54.99,3.99,0.17,-158.69,-64.49,5.32,0.41,-158.54,-70.63,5.65,-0.02,-158.47,-39.76,5.11,1.18,-158.47,72.39,5.82,1.65,-158.45,-1.19,5.97,0.18,-158.43,46.03,5.88,0.98,-158.32,-12.71,5.27,1.48,-158.27,-41.5,5.69,1.48,-158.26,78.64,5.74,0.77,-158.14,-15.97,4.76,1.1,-157.89,13.78,4.97,0.71,-157.89,59.95,5.4,-0.01,-157.7,10.82,5.65,1.05,-157.64,-51.17,5.04,0.06,-157.24,-39.41,3.9,1.19,-157.01,-6.26,4.68,1.61,-156.85,-28.69,5.69,0.04,-156.78,-15.36,5.52,1.23,-156.76,-10.16,5.21,0.96,-156.47,55.35,5.6,-0.01,-156.47,3.66,4.92,0.03,-156.39,49.02,4.68,0.13,-156.33,-13.21,5.92,0.02,-156.33,-0.6,3.38,0.11,-156.3,37.18,4.91,0.4,-156.12,-5.4,5.7,0.95,-155.8,-26.5,5.73,0.22,-155.75,24.61,5.72,1.59,-155.72,-44.14,5.96,0.94,-155.7,71.24,5.5,1.22,-155.7,-61.69,5.63,0.49,-155.65,-46.43,5.91,-0.11,-155.63,36.29,4.82,0.24,-155.32,-29.56,5.81,0.43,-155.3,-57.62,6,1.14,-155.12,52.92,5.46,0.11,-155.11,10.75,5.57,0.35,-155.05,-40.05,5.61,1.3,-155.03,-53.47,2.29,-0.17,-155.0,-49.95,5.74,1.5,-154.96,-64.58,5.79,0.4,-154.83,19.96,5.73,0.02,-154.82,54.68,4.63,1.63,-154.77,-85.79,5.56,0.18,-154.74,22.5,5.63,1.01,-154.63,64.82,5.85,0.07,-154.6,-8.7,5.03,1.62,-154.56,-54.56,4.99,-0.06,-154.5,-58.79,5.38,-0.03,-154.4,82.75,5.92,0.99,-154.34,78.06,5.91,1.0,-154.32,34.99,5.98,0.86,-154.27,-41.4,5.96,1.02,-154.27,-56.77,6,-0.1,-154.23,3.54,5.35,1.09,-154.08,-42.07,5.96,-0.07,-153.88,-16.18,5.55,0.81,-153.6,-26.12,5.81,0.02,-153.58,-33.04,4.23,0.39,-153.52,-12.43,5.5,0.9,-153.44,41.09,5.88,0.21,-153.42,38.5,5.92,0.95,-153.35,54.43,5.68,-0.04,-153.34,-51.43,4.64,0.95,-153.32,25.7,5.97,0.52,-153.27,-36.25,5.15,-0.01,-153.25,38.54,5.51,1.04,-153.18,17.46,4.5,0.51,-153.14,-17.86,5.41,1.62,-153.13,-50.25,5.92,0.28,-153.11,49.31,1.85,-0.1,-153.09,-50.32,5.46,1.35,-152.84,31.19,5.61,1.03,-152.64,-34.45,4.19,1.52,-152.63,15.8,4.05,1.52,-152.62,-41.69,3.41,-0.23,-152.6,-42.47,3.47,-0.17,-152.57,21.26,4.92,1.43,-152.56,61.49,5.97,0.97,-152.53,-18.13,4.96,1.06,-152.4,5.5,6,0.9,-152.21,34.66,5.89,1.64,-152.14,64.72,4.58,1.57,-152.05,-46.9,5.77,-0.15,-152.05,-69.4,5.73,1.7,-152.05,34.44,4.76,1.61,-152.04,-32.99,4.32,-0.15,-151.98,-52.81,5.26,-0.08,-151.71,28.65,5.91,0.2,-151.7,-31.93,4.75,-0.11,-151.7,17.93,5.71,0.84,-151.61,-35.66,5.53,0.44,-151.57,-53.37,5.87,0.01,-151.54,53.73,5.7,-0.03,-151.51,-47.13,5.83,-0.05,-151.33,18.4,2.68,0.58,-151.32,-1.5,5.16,1.09,-151.3,-67.65,5.74,1.49,-151.2,-52.16,5.66,-0.07,-151.12,-47.29,2.55,-0.18,-151.09,-82.67,5.95,1.41,-150.92,-46.59,5.82,1.14,-150.88,1.05,5.9,0.22,-150.86,-54.7,6,0.78,-150.86,27.49,5.02,1.44,-150.59,-63.69,4.71,1.07,-150.43,-42.1,3.83,-0.22,-150.37,-24.97,5.2,-0.09,-150.34,21.7,5.76,-0.0,-150.33,-44.8,3.87,-0.21,-150.18,-50.37,5.92,0.96,-150.0,-25.01,5.77,0.48,-149.78,-66.27,5.96,0.35,-149.66,8.89,5.98,0.09,-149.59,1.54,4.23,0.12,-149.57,-45.6,4.34,0.6,-149.41,-27.43,5.47,1.33,-149.14,-56.21,5.93,1.21,-149.04,-60.37,0.61,-0.23,-148.9,64.38,3.67,-0.05,-148.67,-76.8,5.69,1.24,-148.49,-41.18,4.36,-0.2,-148.41,-26.68,3.25,1.09,-148.33,-36.37,2.06,1.01,-148.32,-9.31,5.46,0.35,-148.02,43.85,5.13,1.49,-147.93,49.46,5.26,1.64,-147.79,77.55,4.8,1.37,-147.6,-51.5,5.96,-0.05,-147.52,-53.44,4.74,0.94,-147.4,25.09,4.82,0.54,-147.29,-16.3,4.93,1.68,-146.98,69.43,5.18,1.59,-146.93,2.41,4.99,-0.12,-146.81,-27.26,5.07,1.13,-146.78,-10.27,4.18,1.32,-146.68,-53.67,5.53,1.44,-146.63,51.79,4.53,0.23,-146.58,-0.85,5.89,0.49,-146.48,12.96,5.53,0.54,-146.32,-41.84,5.61,0.93,-146.29,10.1,5.29,1.01,-146.26,-57.09,5.03,-0.07,-146.15,-18.2,5.53,0.0,-146.08,19.18,-0.05,1.24,-146.0,-6.0,4.07,0.51,-145.96,51.37,4.75,0.24,-145.9,46.09,4.18,0.09,-145.84,-66.59,5.72,-0.1,-145.63,15.26,5.84,1.68,-145.5,35.51,4.8,1.06,-145.44,-81.01,4.89,0.24,-145.34,-18.72,5.86,0.01,-145.25,-25.82,5.87,0.52,-145.22,-13.37,4.52,0.13,-145.18,13.0,5.41,0.39,-145.15,-37.0,5.93,0.08,-145.15,-46.06,3.55,-0.18,-145.11,-2.27,5.14,1.02,-145.06,16.31,4.84,1.23,-145.04,-61.27,5.22,0.28,-144.96,-43.06,5.55,0.91,-144.92,-56.39,4.3,0.08,-144.86,-37.89,4.05,-0.03,-144.82,-45.19,4.78,0.31,-144.42,-34.79,5.57,-0.09,-144.4,-80.11,5.06,-0.11,-144.35,-58.46,4.76,0.8,-144.24,-39.51,4.41,-0.18,-144.23,-27.75,4.78,1.3,-144.16,8.45,4.86,0.01,-144.05,-53.18,5.99,1.1,-144.0,8.24,5.94,0.07,-143.95,5.82,5.1,0.12,-143.8,-24.81,5.34,0.96,-143.72,-68.2,5.56,0.43,-143.7,51.85,4.04,0.5,-143.47,-45.22,4.56,-0.15,-143.45,-45.38,4.33,0.43,-143.39,19.23,5.4,0.23,-143.27,-83.67,4.31,1.3,-143.22,-65.82,5.87,1.5,-143.2,-46.13,5.83,0.31,-143.12,75.7,4.25,1.43,-142.96,-29.49,4.97,-0.07,-142.95,-2.23,4.81,0.69,-142.84,49.84,5.58,0.86,-142.83,-6.9,5.42,1.49,-142.54,0.83,5.96,0.16,-142.46,-45.32,5.51,-0.09,-142.41,-49.52,5.38,0.06,-142.2,-38.87,5.99,1.06,-142.18,-67.72,5.84,1.01,-142.04,30.37,3.57,1.3,-141.98,38.31,3.04,0.19,-141.92,26.68,6,0.23,-141.87,55.4,5.74,1.53,-141.86,22.26,5.91,0.39,-141.85,-50.46,4.44,-0.18,-141.63,-52.68,5.86,1.08,-141.62,-55.0,5.86,0.48,-141.33,49.37,5.74,1.56,-141.33,29.75,4.47,0.36,-141.12,-42.16,2.33,-0.16,-141.12,-41.52,5.88,-0.09,-140.92,-46.25,5.55,1.49,-140.82,-40.21,5.74,-0.11,-140.67,-46.13,5.39,0.93,-140.53,-49.43,4.05,-0.15,-140.45,43.64,5.74,1.48,-140.44,18.3,5.9,1.1,-140.44,54.02,5.83,0.01,-140.29,44.4,5.39,0.03,-140.1,-60.84,1.35,0.9,-140.1,-60.83,-0.01,0.71,-139.82,13.53,5.93,0.24,-139.82,16.42,4.49,-0.0,-139.74,-36.13,5.67,-0.08,-139.71,13.73,3.78,0.04,-139.59,8.16,4.86,0.99,-139.57,11.66,5.55,0.94,-139.52,-47.39,2.3,-0.15,-139.51,-37.79,4.01,-0.16,-139.37,-64.98,3.18,0.26,-139.23,-5.66,3.87,0.39,-139.19,-25.0,5.7,0.01,-139.14,26.53,4.8,1.67,-139.09,-35.17,4.06,1.36,-139.06,40.46,5.72,1.4,-138.75,-35.19,4.92,0.01,-138.75,27.07,2.35,0.97,-138.69,16.96,4.6,0.97,-138.68,-62.88,5.36,0.31,-138.62,0.72,5.68,-0.02,-138.5,-25.44,5.15,0.32,-138.48,15.13,5.78,1.33,-138.47,-23.15,5.8,0.98,-138.44,1.89,3.73,-0.01,-138.38,-47.44,5.74,0.07,-138.24,-52.38,5.22,0.98,-138.23,-38.29,5.9,1.34,-138.16,-25.62,5.61,-0.04,-138.06,-26.09,5.23,0.94,-138.03,-79.04,3.83,1.43,-138.01,-26.65,5.76,-0.01,-137.84,-36.63,5.89,1.37,-137.81,-66.59,5.91,-0.11,-137.67,46.12,5.76,0.48,-137.67,-24.25,5.68,1.27,-137.67,-14.15,5.32,0.07,-137.58,48.72,5.68,0.5,-137.51,28.62,5.8,0.05,-137.43,23.91,5.86,0.58,-137.43,-27.96,4.42,1.37,-137.41,82.51,5.63,0.67,-137.38,37.27,5.47,1.03,-137.33,-16.0,5.15,0.4,-137.32,74.16,2.07,1.47,-137.28,-16.04,2.75,0.15,-137.25,-2.3,4.93,0.99,-137.15,19.1,4.54,0.72,-137.14,59.29,5.48,1.37,-137.09,-43.58,4.32,-0.15,-136.85,-63.81,5.91,0.66,-136.79,-37.8,5.02,-0.15,-136.69,-73.19,5.59,0.82,-136.65,19.15,6,0.84,-136.42,-24.64,5.27,1.34,-136.4,-11.9,5.78,0.98,-136.34,-33.3,5.85,1.43,-136.11,-60.11,5.18,1.16,-136.06,-33.86,5.32,0.05,-135.94,14.45,5.9,-0.03,-135.93,-52.81,5.38,0.14,-135.9,49.63,5.63,0.53,-135.87,-47.88,5.62,-0.04,-135.82,-62.78,5.08,-0.02,-135.81,-11.41,5.48,1.49,-135.7,-4.35,4.47,0.32,-135.7,16.39,5.72,0.95,-135.63,-21.42,5.72,1.02,-135.61,-0.17,5.51,1.13,-135.6,65.93,4.63,1.59,-135.53,-76.66,5.37,1.44,-135.37,-43.13,2.68,-0.18,-135.34,-27.66,5.65,0.26,-135.28,-11.14,5.88,1.27,-135.21,-42.1,3.13,-0.21,-135.15,4.57,5.91,1.61,-135.1,39.27,5.64,0.34,-134.95,-77.16,5.92,1.05,-134.76,-8.52,4.91,0.0,-134.7,-38.06,5.88,1.25,-134.67,-2.75,5.52,1.69,-134.64,60.2,5.91,0.11,-134.55,-0.14,5.71,1.51,-134.54,-83.23,5.65,0.96,-134.51,40.39,3.49,0.96,-134.47,-28.06,5.83,0.16,-134.47,25.01,4.8,1.51,-134.27,2.09,4.39,1.03,-134.25,-32.64,5.45,-0.13,-134.22,35.21,5.52,1.02,-134.05,47.65,4.83,0.65,-133.98,-25.28,3.25,1.67,-133.89,26.95,4.52,1.24,-133.8,-83.04,5.65,1.27,-133.8,-64.03,5.16,0.94,-133.72,-47.05,3.91,-0.14,-133.67,-41.07,5.13,1.01,-133.64,48.15,5.59,-0.01,-133.43,54.56,5.24,0.96,-133.36,-30.92,5.97,-0.08,-133.34,-16.26,5.19,1.59,-133.17,24.87,4.93,0.43,-133.14,-49.09,5.77,0.92,-132.95,-40.58,5.75,-0.11,-132.9,26.3,5.67,1.24,-132.85,25.11,5.82,1.23,-132.84,-42.87,5.85,-0.12,-132.79,-45.28,4.07,-0.16,-132.63,-67.08,5.76,0.68,-132.47,-38.79,5.98,0.87,-132.42,-26.33,5.75,1.04,-132.21,-84.79,5.88,-0.03,-132.18,-55.35,5.45,1.12,-132.02,-48.74,3.88,-0.03,-132.01,-48.74,5.7,0.14,-131.98,18.98,5.9,1.41,-131.94,-19.79,4.54,-0.07,-131.93,-52.1,3.41,0.92,-131.79,-44.5,4.83,-0.18,-131.53,-26.19,5.84,1.14,-131.47,31.79,5.98,1.55,-131.42,-70.08,5.75,3.27,-131.38,29.16,5.28,0.06,-131.34,-31.52,4.91,0.37,-131.34,67.35,5.15,0.55,-131.2,4.94,5.32,1.09,-131.12,33.31,3.46,0.96,-131.05,0.37,5.62,0.18,-131.03,-48.07,5.96,0.21,-130.98,-41.49,5.15,0.56,-130.9,-22.4,5.52,1.36,-130.85,-60.9,5.74,-0.06,-130.76,-60.96,5.04,-0.08,-130.75,-9.38,2.61,-0.07,-130.73,71.82,5.02,1.37,-130.62,-58.8,4.07,0.09,-130.59,-63.61,4.85,1.26,-130.54,-30.15,4.35,1.1,-130.4,20.57,5.68,0.97,-130.39,-0.46,5.88,1.51,-130.37,-47.88,4.27,-0.09,-130.3,-60.5,5.43,-0.09,-130.27,-68.68,2.87,0.01,-130.27,-40.79,5.59,-0.1,-130.17,1.77,5.04,0.54,-129.98,51.96,5.65,0.12,-129.96,29.62,5.51,1.01,-129.82,71.83,3,0.06,-129.74,0.72,5.35,1.19,-129.72,-5.82,5.54,1.05,-129.66,-40.65,3.22,-0.23,-129.55,-36.26,3.57,1.53,-129.55,32.93,5.38,-0.05,-129.55,-48.32,5.65,0.64,-129.47,-47.93,4.99,0.52,-129.34,62.05,5.99,-0.03,-129.34,39.58,5.56,1.63,-129.34,63.34,5.72,1.31,-129.33,-44.69,3.37,-0.19,-129.21,-36.86,4.54,-0.15,-129.21,-60.66,5.65,0.49,-129.2,30.29,4.99,0.58,-129.16,-59.32,4.48,0.17,-129.03,-12.37,5.72,1.04,-128.95,-10.32,4.92,0.45,-128.88,37.38,4.31,0.31,-128.81,-39.71,5.36,-0.09,-128.77,58.97,3.29,1.17,-128.67,-38.73,4.6,0.0,-128.55,15.43,5.16,1.65,-128.44,-68.31,5.89,1.0,-128.43,34.34,5.46,1.41,-128.17,-36.77,5.46,-0.15,-128.11,-64.53,5.71,1.65,-128.04,29.11,3.66,0.32,-128.04,60.67,5.9,1.44,-127.94,-16.72,5.64,1.54,-127.84,1.84,5.15,0.24,-127.65,-46.73,5.26,1.73,-127.33,-16.61,5.82,1.06,-127.27,40.83,5.04,1.59,-127.27,64.21,5.74,0.98,-127.15,77.35,5,1.54,-127.12,-73.39,5.4,-0.15,-127.05,40.9,4.98,0.09,-126.85,-19.67,5.5,0.2,-126.77,-16.85,5.53,-0.15,-126.77,31.36,4.14,-0.13,-126.76,-1.19,5.5,1.09,-126.49,-40.07,5.82,1.7,-126.46,-10.06,4.61,1.0,-126.39,-9.18,5.16,-0.09,-126.34,-28.05,5.13,1.31,-126.33,26.71,2.22,0.03,-126.3,10.54,3.8,0.27,-126.21,-41.17,2.8,-0.22,-126.19,39.01,5.14,1.65,-126.18,53.92,5.97,1.18,-126.12,-14.79,3.91,1.01,-126.03,-44.96,4.55,-0.17,-126.01,54.63,5.77,0.05,-125.95,-44.4,5.44,1.5,-125.88,16.12,5.93,0.35,-125.88,10.01,5.26,0.93,-125.82,-66.32,4.11,1.16,-125.74,-28.14,3.6,1.36,-125.62,54.51,5.85,1.1,-125.59,69.28,5.65,1.37,-125.55,-23.14,5.79,1.07,-125.54,40.35,5.25,0.89,-125.49,-42.57,4.34,1.41,-125.43,46.8,5.76,0.35,-125.43,-21.02,5.82,1.08,-125.36,50.42,5.84,0.85,-125.34,-29.78,3.66,-0.18,-125.29,-52.37,5.43,0.01,-125.27,-19.3,5.36,0.88,-125.16,36.64,4.64,-0.1,-125.06,-34.41,4.66,0.96,-125.01,-59.91,5.95,0.51,-124.93,-23.82,4.97,1.3,-124.91,-73.45,5.64,-0.04,-124.75,16.02,6,0.91,-124.7,-44.66,4.64,0.41,-124.61,19.67,4.51,0.06,-124.55,12.85,5.34,0.03,-124.52,-76.08,5.95,-0.03,-124.52,18.46,5.8,0.21,-124.51,-19.68,4.75,1.57,-124.34,-37.42,5.23,0.99,-124.33,-34.71,4.75,-0.15,-124.31,26.3,3.81,0.02,-124.29,52.36,5.48,-0.04,-124.18,-84.47,5.57,0.12,-124.0,32.52,5.57,1.08,-123.99,2.52,5.86,0.68,-123.99,77.79,4.29,0.04,-123.98,-15.67,5.41,0.24,-123.93,6.43,2.63,1.17,-123.91,-41.82,5.93,-0.01,-123.65,5.45,5.57,0.04,-123.48,-1.8,5.39,-0.04,-123.45,15.42,3.65,0.07,-123.39,7.35,4.42,0.6,-123.36,55.47,5.94,1.4,-123.33,62.6,5.19,0.06,-123.32,-34.68,5.61,-0.12,-123.18,14.12,5.71,0.09,-123.09,55.38,5.85,0.25,-123.03,-65.44,5.54,0.23,-122.94,13.79,5.98,1.27,-122.86,28.16,5.89,0.61,-122.82,18.14,4.09,1.62,-122.76,-3.82,5.53,0.12,-122.6,26.07,4.59,0.79,-122.59,-3.43,3.54,-0.04,-122.51,-48.91,5.86,0.07,-122.47,-53.21,5.78,-0.08,-122.43,2.2,5.21,1.02,-122.3,4.48,3.71,0.15,-122.26,-33.63,3.97,-0.04,-122.26,-25.75,4.63,-0.07,-122.22,-55.06,5.74,0.02,-122.19,35.66,4.79,1.0,-122.19,-3.09,5.09,0.14,-122.18,20.98,4.74,1.53,-122.12,-47.06,6,1.15,-121.93,55.83,5.81,0.97,-121.83,42.45,4.6,0.56,-121.67,-20.17,5.04,-0.01,-121.6,-25.33,4.59,-0.07,-121.54,-16.73,4.13,1.0,-121.53,-24.53,5.38,-0.01,-121.52,-23.98,5.41,-0.03,-121.36,20.31,5.45,1.59,-121.34,43.14,5.35,1.65,-121.34,-25.24,5.87,-0.07,-121.25,-19.38,5.95,-0.01,-121.21,-63.43,2.83,0.32,-121.13,-68.6,5.11,1.11,-121.12,-26.27,5.63,0.14,-121.12,42.57,5.73,-0.1,-121.12,-60.18,5.78,0.35,-121.05,37.95,5.43,0.35,-120.98,-60.48,5.76,0.09,-120.89,15.66,3.85,0.48,-120.78,-29.21,3.87,-0.2,-120.78,-33.97,5.14,0.13,-120.77,-33.96,5.59,0.07,-120.69,14.41,5.54,1.14,-120.66,-36.19,5.78,1.09,-120.6,26.88,4.14,1.23,-120.58,-20.98,5.84,0.01,-120.55,54.75,4.96,0.27,-120.45,-14.28,4.95,-0.08,-120.35,-24.83,5.43,-0.09,-120.29,-26.11,2.89,-0.18,-120.26,36.64,5.61,1.53,-120.26,-65.04,5.74,-0.07,-120.12,-41.74,4.99,0.99,-119.97,-38.4,3.42,-0.21,-119.92,-16.53,5.47,0.52,-119.92,-22.62,2.29,-0.12,-119.8,-8.41,5.53,0.04,-119.79,4.43,5.82,1.0,-119.74,33.3,5.39,0.61,-119.69,17.82,5.1,0.99,-119.64,29.85,4.98,-0.05,-119.53,58.57,4.01,0.53,-119.48,52.92,5.93,1.5,-119.43,22.8,4.82,0.07,-119.3,46.04,4.72,-0.09,-119.2,-49.23,4.65,0.9,-119.17,36.63,5.79,0.59,-119.16,-25.87,4.96,1.23,-119.15,-38.6,4.9,-0.15,-119.12,76.79,5.73,0.05,-119.12,-57.78,4.63,0.25,-119.11,-32.0,6,0.47,-118.91,-11.37,4.16,0.46,-118.85,-37.86,5.91,0.41,-118.64,-19.81,2.56,-0.07,-118.64,-19.8,4.9,-0.02,-118.52,-72.4,5.7,1.17,-118.47,-23.61,5.9,-0.07,-118.42,67.81,5.44,-0.02,-118.38,-45.17,4.73,0.23,-118.35,-36.8,4.22,-0.18,-118.3,-20.67,3.93,-0.05,-118.18,-36.76,5.72,0.3,-118.15,-20.87,4.31,0.83,-118.1,-12.75,5.75,0.02,-118.09,9.89,5.63,0.2,-117.98,17.05,5,0.93,-117.97,-26.33,5.35,1.64,-117.88,8.53,5.69,1.57,-117.82,-23.69,5.86,0.02,-117.81,44.93,4.23,-0.04,-117.76,36.49,4.73,1.01,-117.75,3.45,5.93,1.47,-117.7,6.38,5.93,0.99,-117.67,-57.93,5.57,-0.02,-117.54,-3.47,5.39,1.45,-117.53,-33.55,5.5,-0.07,-117.29,75.88,5.48,-0.09,-117.24,-29.42,5.09,1.13,-117.18,-41.12,5.86,0.27,-117.09,23.49,5.74,1.52,-117.05,42.37,5.89,1.46,-117.05,36.43,5.62,1.35,-117.0,-19.46,4,0.08,-117,-10.06,4.93,0.09,-116.97,-8.55,5.43,0.12,-116.93,-28.42,5.67,0.01,-116.92,-27.93,4.58,-0.17,-116.69,5.02,5.46,1.47,-116.66,-55.54,5.78,0.36,-116.63,-54.63,4.95,1.02,-116.54,-11.84,5.24,1.39,-116.41,-3.69,2.73,1.58,-116.41,-33.01,5.91,1.02,-116.33,33.86,5.23,0.6,-116.19,-47.37,5.13,-0.11,-116.14,-63.69,3.86,1.1,-116.13,18.81,5.72,1.13,-116.09,-8.37,5.49,0.65,-116.04,-57.91,5.61,0.14,-115.82,-53.81,5.45,1.7,-115.81,29.15,5.8,0.06,-115.75,-50.07,4.97,0.79,-115.73,-67.94,5.95,0.16,-115.69,59.76,5.37,1.55,-115.62,75.76,4.95,0.39,-115.43,-28.61,4.8,0.01,-115.42,-4.69,3.23,0.97,-115.25,-14.87,5.97,1.48,-115.2,49.04,5.93,1.37,-115.18,-42.67,5.44,0.1,-115.11,-30.91,5.53,0.47,-115.06,46.31,3.91,-0.15,-115.04,-50.16,4.01,1.08,-115.02,39.71,5.48,0.41,-114.91,-78.7,4.68,1.68,-114.89,-55.14,5.76,0.97,-114.89,-78.67,5.27,1.41,-114.84,-24.17,4.55,0.76,-114.7,-25.59,2.9,0.3,-114.55,69.11,5.26,1.11,-114.52,19.15,3.74,0.3,-114.48,1.03,4.82,0.34,-114.48,30.89,4.86,0.97,-114.41,33.8,5.2,1.63,-114.38,-49.57,5.32,-0.05,-114.38,-43.91,5.89,1.12,-114.38,33.7,5.4,1.52,-114.05,61.7,5.67,0.96,-114.0,61.51,2.73,0.91,-113.99,-39.19,5.37,0.62,-113.97,-20.04,4.48,1.0,-113.95,6.95,5.83,0.02,-113.89,55.21,5.75,0.0,-113.87,-37.57,5.42,-0.1,-113.83,-29.7,5.4,0.62,-113.65,37.39,5.53,0.17,-113.65,14.03,4.57,0.0,-113.6,-23.45,4.57,0.23,-113.57,78.96,5.55,0.25,-113.24,-18.46,4.22,0.22,-113.2,-47.55,4.46,-0.07,-113.07,-7.6,5.24,1.72,-113.05,-8.37,4.62,0.18,-113.01,-64.06,5.28,0.38,-113.0,68.77,4.94,-0.05,-112.94,-37.18,5.79,1.1,-112.94,-58.6,5.67,0.01,-112.88,-70.08,4.9,0.56,-112.86,0.67,5.41,1.46,-112.84,41.88,4.83,1.29,-112.65,-26.43,1.06,1.86,-112.57,-46.24,5.35,0.49,-112.55,-14.55,5.66,0.82,-112.45,-25.12,4.79,-0.12,-112.44,21.49,2.78,0.95,-112.36,20.48,5.24,1.27,-112.29,-61.63,5.19,1.24,-112.27,1.98,3.82,0.02,-112.22,-16.61,4.29,0.92,-112.19,22.2,5.76,1.6,-112.15,-34.7,4.24,-0.17,-112.08,-41.82,5.31,0.3,-112.05,45.6,5.61,0.12,-111.97,-21.47,4.45,0.13,-111.89,60.82,5.92,0.04,-111.85,5.52,5.63,-0.04,-111.85,11.49,4.84,1.5,-111.64,-78.9,3.86,0.92,-111.48,-44.05,4.86,0.04,-111.47,42.44,4.2,-0.01,-111.42,-70.99,5.5,1.24,-111.06,-65.5,5.5,0.95,-111.03,-28.22,2.82,-0.21,-110.95,46.61,5.83,1.04,-110.95,52.9,5.53,-0.06,-110.94,52.92,5.07,-0.03,-110.91,-2.32,5.77,0.83,-110.91,-35.26,4.18,1.53,-110.91,-42.86,5.46,0.34,-110.71,-10.57,2.54,0.04,-110.5,56.02,5.28,1.05,-110.39,-43.4,5.83,-0.05,-110.31,48.93,4.86,1.56,-110.23,-37.22,5.93,-0.04,-109.84,4.22,5.77,-0.0,-109.77,64.59,4.84,1.21,-109.68,31.6,2.81,0.65,-109.66,-48.76,5.57,0.17,-109.65,-68.3,5.89,-0.08,-109.61,-17.74,4.91,1.09,-109.6,26.92,5.92,0.4,-109.58,-49.65,5.62,-0.04,-109.57,1.18,5.74,0.34,-109.56,-33.15,5.84,0.65,-109.53,-19.92,5.55,0.44,-109.28,38.92,3.48,0.92,-109.23,-77.52,4.23,1.06,-109.22,77.51,5.99,0.43,-108.83,-53.15,5.96,1.23,-108.82,-40.84,5.64,-0.09,-108.75,-28.51,5.99,0.1,-108.68,56.78,4.84,0.38,-108.66,15.75,5.6,1.64,-108.54,8.58,5.15,1.53,-108.51,82.04,4.21,0.9,-108.41,-58.5,5.74,-0.1,-108.33,-67.11,5.1,-0.08,-108.3,-39.38,5.48,0.97,-108.17,-58.34,5.55,-0.1,-108.17,42.24,5.86,1.5,-108.06,5.25,5.22,-0.0,-107.83,-69.03,1.91,1.45,-107.69,45.98,4.82,0.09,-107.61,13.26,5.91,0.01,-107.55,-59.04,3.77,1.56,-107.54,-10.78,4.64,0.48,-107.46,-34.29,2.29,1.14,-107.42,7.25,5.48,0.11,-107.34,29.81,5.73,1.63,-107.15,1.22,5.51,0.06,-107.11,-41.23,5.23,0.05,-107.06,24.66,5.03,1.25,-107.03,-38.05,3,-0.2,-106.92,-38.02,3.56,-0.21,-106.76,31.7,5.34,0.32,-106.68,47.42,5.99,1.32,-106.64,-20.42,5.86,0.69,-106.57,-43.05,5.95,1.64,-106.5,-42.36,4.7,0.44,-106.5,-57.91,5.91,1.59,-106.5,10.17,4.39,-0.09,-106.49,-41.81,5.46,0.18,-106.39,-42.48,5.84,0.63,-106.35,-42.36,3.62,1.39,-106.35,-6.15,5.23,1.1,-106.27,20.96,5.39,0.97,-106.26,-41.15,5.78,0.13,-106.16,18.43,5.35,1.41,-106.15,-63.27,5.99,0.06,-105.99,65.13,4.88,0.48,-105.88,-52.28,5.94,-0.07,-105.8,-23.15,5.57,-0.02,-105.7,-33.26,5.48,1.61,-105.58,9.38,3.19,1.16,-105.43,-50.64,5.53,0.02,-105.34,-55.99,3.12,1.55,-105.11,-69.27,5.79,-0.1,-105.1,-53.16,4.06,1.45,-105.01,-25.09,5.88,1.61,-104.97,-54.6,5.64,0.19,-104.96,-24.99,5.74,0.41,-104.93,30.93,3.92,-0.02,-104.89,-48.65,5.98,0.88,-104.85,-35.93,5.95,1.16,-104.76,22.63,5.69,1.33,-104.73,-4.22,4.82,1.48,-104.6,33.57,5.27,0.03,-104.53,-32.14,5.03,-0.1,-104.42,25.51,5.76,1.02,-104.22,14.09,4.97,1.6,-104.21,-53.24,5.27,0.5,-104.09,13.61,5.91,0.01,-104.04,-38.15,5.91,0.41,-103.9,-57.71,5.73,-0.1,-103.79,-34.12,4.83,0.26,-103.68,0.7,6,0.58,-103.67,54.47,4.91,0.47,-103.66,12.74,4.89,0.12,-103.62,-0.89,5.63,0.1,-103.42,22.08,5.56,1.3,-103.42,-37.23,5.98,0.08,-102.99,35.94,5.41,0.31,-102.94,-17.61,5.98,1.01,-102.8,65.71,3.17,-0.12,-102.8,-30.4,5.93,0.28,-102.61,40.78,5.07,1.27,-102.55,-10.52,5.43,0.47,-102.41,-15.72,2.43,0.06,-102.32,-44.56,5.06,0.87,-102.09,-48.87,5.94,1.79,-101.96,-43.24,3.32,0.44,-101.93,-39.51,5.66,0.04,-101.88,10.59,5.32,1.59,-101.86,62.87,5.54,0.22,-101.76,-32.44,5.95,0.07,-101.68,-67.2,5.87,1.07,-101.34,14.39,2.78,1.16,-101.24,24.84,3.12,0.08,-101.24,36.81,3.16,1.44,-101.17,-33.55,5.6,-0.06,-101.17,-14.58,5.98,1.1,-101.16,-26.6,4.33,0.85,-101.1,-38.59,5.95,0.58,-101.08,23.74,5.99,1.33,-100.87,1.21,5.89,0.02,-100.85,-0.45,4.72,1.12,-100.73,-32.66,5.53,0.51,-100.67,33.1,4.8,-0.17,-100.58,37.29,4.64,0.04,-100.5,-24.29,5.14,1.05,-100.48,17.32,6,0.01,-100.4,38.81,5.97,1.01,-100.35,10.86,5.03,1.54,-100.3,-44.13,5.76,-0.05,-100.3,28.82,5.68,0.98,-100.26,-34.99,5.91,1.08,-100.23,-46.64,5.47,0.76,-100.2,-59.69,5.93,1.39,-100.1,80.14,5.74,1.5,-99.96,25.54,5.36,0.06,-99.92,18.06,5.01,1.65,-99.91,46.24,5.51,1.59,-99.84,32.47,5.38,0.62,-99.79,-12.85,4.32,0.04,-99.77,24.5,5.13,0.0,-99.75,-21.11,4.39,0.39,-99.57,39.97,5.55,0.67,-99.56,53.42,5.69,1.46,-99.5,-67.77,4.76,1.19,-99.5,-25.0,3.27,-0.19,-99.48,-70.12,5.39,-0.04,-99.27,-37.22,5.91,1.07,-99.27,-58.01,5.86,1.07,-99.22,-56.53,5.76,0.99,-99.18,-47.47,5.21,-0.1,-99.16,-28.14,5.3,1.55,-99.08,37.15,4.15,-0.01,-99.01,8.85,5.77,1.25,-99.0,-62.86,5.69,-0.15,-98.97,22.96,5.7,0.23,-98.95,-44.16,5.1,-0.05,-98.92,-60.67,5.76,-0.07,-98.87,16.3,5.75,0.07,-98.82,-21.44,5.82,0.94,-98.67,-55.53,2.84,1.48,-98.65,-56.38,3.31,-0.15,-98.58,60.05,5.65,0.02,-98.5,-50.63,5.19,1.05,-98.41,-24.18,4.16,0.28,-98.37,4.14,4.34,1.48,-98.34,-5.09,4.53,0.39,-98.32,48.26,5.83,0.12,-98.31,34.7,5.94,-0.02,-98.3,20.08,5.52,-0.12,-98.28,-45.84,5.28,-0.06,-98.2,-50.63,5.9,0.06,-98.16,-29.87,4.28,0.4,-98.09,-29.72,5.98,0.01,-98.01,-52.3,5.72,1.17,-97.84,-55.17,5.93,1.11,-97.79,0.33,5.41,0.24,-97.77,-36.78,5.98,1.11,-97.4,-1.06,5.31,0.71,-97.39,52.3,2.79,0.95,-97.32,26.11,4.41,1.43,-97.31,-37.3,2.7,-0.18,-97.3,86.97,5.78,0.24,-97.27,31.16,5.63,0.96,-97.23,-60.68,3.6,-0.1,-97.16,2.72,5.57,0.84,-97.15,-56.92,5.99,-0.04,-97.15,-23.96,4.78,0.02,-97.14,-80.86,5.83,1.62,-97.04,28.41,5.66,-0.0,-97.04,-49.88,2.84,-0.14,-97.01,68.14,5.07,1.08,-96.96,55.18,4.89,0.25,-96.95,86.59,4.35,0.02,-96.93,55.17,4.86,0.28,-96.72,41.24,5.72,1.09,-96.72,-41.17,5.84,0.04,-96.65,19.26,5.65,0.51,-96.63,-5.74,5.61,0.19,-96.6,-37.1,1.62,-0.23,-96.59,16.32,5.68,1.0,-96.35,9.59,5.8,0.04,-96.32,-32.58,5.69,0.04,-96.31,-11.24,5.54,0.01,-96.27,12.56,2.08,0.15,-96.25,61.87,5.23,0.6,-96.08,-46.51,4.56,-0.02,-95.86,-38.64,4.26,1.07,-95.84,48.59,5.35,1.14,-95.76,68.76,4.77,0.43,-95.71,72.46,5.87,1.02,-95.67,-43.0,1.86,0.41,-95.64,-50.06,5.89,1.11,-95.62,24.31,5.76,0.11,-95.6,-15.4,3.54,0.26,-95.6,-15.57,5.94,0.36,-95.54,-8.12,4.58,0.13,-95.48,-54.5,5.25,0.2,-95.46,-10.93,5.74,1.23,-95.13,46.01,3.82,-0.18,-94.9,-49.42,4.76,0.41,-94.68,-46.92,5.78,-0.0,-94.66,51.82,6,1.07,-94.65,-12.88,4.24,0.09,-94.62,6.31,5.97,1.27,-94.52,72.15,4.57,0.43,-94.51,72.16,5.81,0.53,-94.51,15.95,5.54,0.39,-94.38,24.56,5.56,1.44,-94.38,-39.03,2.39,-0.17,-94.29,-36.95,5.53,1.55,-94.16,24.33,5.73,0.68,-94.14,-21.68,4.86,0.47,-94.13,4.57,2.76,1.17,-94.0,53.8,5.75,0.02,-93.96,-51.83,5.12,0.69,-93.83,-42.73,5.87,0.16,-93.77,-57.55,5.97,0.91,-93.57,-64.72,3.61,1.16,-93.39,27.72,3.42,0.75,-93.22,17.7,5.61,0.04,-93.11,-27.83,4.53,0.6,-93.1,-40.13,2.99,0.51,-93.1,-14.73,5.93,0.01,-93.03,2.71,3.75,0.04,-92.9,20.57,5.69,0.94,-92.8,25.62,5.09,1.14,-92.73,50.78,5.02,0.04,-92.71,-31.7,4.79,-0.03,-92.64,76.96,5.02,0.52,-92.54,-37.04,3.19,1.19,-92.45,-40.09,4.78,0.26,-92.4,29.32,5.51,1.07,-92.38,-53.61,5.68,-0.1,-92.11,-40.77,5.94,1.57,-92.1,-60.16,5.78,1.01,-91.94,-34.8,5.88,-0.11,-91.92,-34.42,5.84,1.13,-91.85,1.3,5.91,1.57,-91.69,6.1,5.77,0.42,-91.67,40.01,5.17,1.17,-91.65,-34.9,5.58,1.1,-91.62,56.87,3.73,1.18,-91.52,-34.75,6,-0.06,-91.2,72.01,5.43,0.34,-91.14,26.05,5.47,0.34,-91.04,22.46,5.62,1.25,-90.94,37.25,3.86,1.35,-90.92,0.67,5.82,0.06,-90.92,-15.81,5.93,0.02,-90.85,51.49,2.24,1.52,-90.83,-28.07,5.76,0.21,-90.8,-44.34,4.85,1.18,-90.8,-4.08,5.44,1.16,-90.73,0.07,5.95,0.11,-90.56,29.25,3.7,0.94,-90.55,-41.72,4.88,1.62,-90.37,30.19,4.41,0.38,-90.34,-28.76,5.99,-0.08,-90.27,-36.86,5.74,0.92,-90.24,-9.77,3.32,0.99,-90.23,-30.25,5,1.65,-90.1,-4.82,5.86,1.56,-90.05,-23.82,4.74,-0.03,-90.02,45.5,5.69,1.56,-89.99,16.75,4.67,1.25,-89.96,80.0,5.74,0.52,-89.93,4.37,4.79,-0.1,-89.88,-3.69,4.62,0.39,-89.84,2.93,3.93,0.03,-89.62,21.6,4.26,0.41,-89.56,1.31,4.42,0.05,-89.52,-22.78,5.72,-0.03,-89.4,20.83,5.25,-0.1,-89.29,-24.28,5.37,0.49,-89.23,-8.18,4.77,0.41,-89.03,-24.36,5.89,0.03,-88.79,-35.9,5.98,1.16,-88.74,-29.58,4.66,0.77,-88.64,2.5,4.03,0.86,-88.55,-30.42,2.98,0.98,-88.54,32.23,5.72,1.18,-88.49,22.22,4.96,1.66,-88.47,-8.32,5.84,0.18,-88.44,-4.75,5.74,0.97,-88.4,-36.02,5.94,0.61,-88.34,-50.09,3.65,-0.1,-88.29,-43.43,4.92,0.26,-88.24,30.56,5.05,0.53,-88.17,8.73,4.64,0.95,-88.16,9.56,3.71,0.16,-88.13,43.46,5,0.91,-88.11,28.76,3.84,-0.02,-88.05,-17.15,5.52,1.13,-88.04,26.1,5.79,0.13,-88.04,26.1,5.83,0.16,-87.99,36.4,5.49,1.16,-87.98,-28.46,4.55,0.94,-87.85,-63.67,4.33,0.23,-87.81,20.81,4.37,-0.16,-87.78,20.05,5.1,0.18,-87.61,3.99,5.71,0.36,-87.52,3.12,5.67,0.49,-87.5,36.47,5.57,0.92,-87.48,-30.73,5.53,0.98,-87.39,-62.0,5.47,0.59,-87.37,54.29,5.97,0.94,-87.33,3.32,5.5,1.2,-87.23,-41.36,5.86,0.29,-87.19,-45.95,4.52,1.01,-87.18,-75.89,5.86,1.25,-87.07,-23.7,4.96,1.05,-87.06,33.45,5.98,0.04,-87.02,31.41,4.96,1.64,-86.86,-73.67,5.86,0.46,-86.7,-41.34,5.47,-0.15,-86.56,-21.06,3.84,0.2,-86.53,64.4,4.99,0.44,-86.43,-21.71,5.49,1.53,-86.2,-20.73,5.29,0.01,-86.2,-20.39,5.96,-0.02,-86.18,68.76,5.96,1.05,-86.09,42.16,5.56,-0.11,-86.08,-63.06,5.58,0.94,-86.03,-44.21,5.45,0.96,-85.78,-3.01,5.99,0.89,-85.72,-56.02,5.36,-0.05,-85.7,-17.37,5.81,1.57,-85.59,-36.76,3.1,1.58,-85.49,-27.04,4.66,1.63,-85.21,7.26,5.41,1.08,-85.21,24.45,5.3,1.51,-85.03,36.06,4.33,1.16,-84.96,-15.83,5.39,1.47,-84.93,21.96,4.92,1.59,-84.81,71.34,4.22,-0.09,-84.78,3.38,4.85,0.91,-84.76,29.86,5.61,0.23,-84.75,-29.83,2.72,1.38,-84.75,28.87,5.12,0.21,-84.74,72.73,3.55,0.49,-84.67,-2.9,3.23,0.94,-84.65,-18.86,5.76,0.67,-84.61,49.12,5.02,1.62,-84.46,23.29,5.41,1.63,-84.42,-38.66,5.09,1.5,-84.35,12.03,5.99,0.06,-84.3,17.83,5.25,1.25,-84.28,-36.67,5.33,-0.12,-84.2,-12.01,5.71,0.01,-84.19,-61.49,4.35,1.46,-84.13,-36.24,5.52,1.01,-84.1,-75.04,5.47,0.04,-84.09,-8.93,4.66,0.93,-84.08,21.77,3.85,1.17,-84.02,58.8,4.98,0.08,-83.96,-34.38,1.79,-0.03,-83.94,39.51,5.11,0.05,-83.92,-44.11,5.24,-0.16,-83.74,-30.76,5.58,1.14,-83.66,-20.54,4.81,1.31,-83.59,8.03,5.64,0.88,-83.51,29.83,5.81,0.07,-83.5,65.56,4.82,1.18,-83.27,-48.12,5.44,0.85,-83.26,-45.97,3.49,-0.18,-83.2,0.2,5.2,0.49,-83.04,-29.82,5.9,0.52,-83.01,-25.42,2.82,1.02,-83.01,6.19,5.71,-0.03,-82.89,-39.0,5.63,0.14,-82.79,-49.07,4.1,0.99,-82.7,-14.57,4.67,0.08,-82.67,-80.23,5.95,1.17,-82.6,23.87,5.87,-0.1,-82.58,-1.99,5.38,0.96,-82.56,77.55,5.65,1.19,-82.52,-47.22,5.69,1.26,-82.51,-57.52,5.74,0.99,-82.45,-18.73,5.63,1.06,-82.23,16.93,5.76,0.05,-82.23,-32.99,5.37,0.18,-82.16,-62.28,4.63,-0.12,-82.14,-10.8,5.77,0.38,-82.14,-18.4,5.12,0.02,-82.06,-45.91,4.92,-0.1,-82.02,-43.51,5.71,1.32,-82.01,-1.0,5.93,0.17,-81.99,-45.76,5.07,-0.13,-81.91,-39.7,5.16,0.08,-81.86,57.05,4.77,0.61,-81.82,-14.87,5.47,2.0,-81.81,23.62,5.88,1.49,-81.79,30.55,5.47,-0.08,-81.77,-73.97,5.88,0.99,-81.65,-38.73,5.67,-0.06,-81.62,-42.31,4.62,0.99,-81.59,-14.85,5.74,0.04,-81.53,-24.03,5.49,1.79,-81.51,52.35,5.38,1.09,-81.51,-33.02,5.28,-0.12,-81.24,-10.98,5.12,0.93,-81.2,-8.24,3.85,1.32,-81.2,18.2,5.79,0.01,-81.12,23.61,5.62,1.01,-80.88,9.12,5.38,0.39,-80.84,33.47,5.41,-0.1,-80.84,6.67,5.43,0.39,-80.77,38.78,0.03,-0.0,-80.61,62.53,5.74,-0.04,-80.6,-0.31,5.76,0.07,-80.52,-21.4,5.93,0.19,-80.37,-23.5,5.78,-0.02,-80.28,-21.05,5.85,0.67,-80.19,-47.91,5.84,0.23,-80.1,-43.19,5.42,1.65,-80.03,52.2,6,-0.07,-80.0,-7.79,5.82,1.54,-79.43,-9.05,4.7,0.36,-79.34,55.54,5.03,-0.07,-79.24,-71.43,4.01,1.13,-79.12,-8.28,4.88,1.11,-79.09,-64.55,5.76,0.97,-79.05,-38.32,5.11,0.07,-79.03,31.93,5.68,0.36,-78.92,-35.64,4.86,-0.17,-78.92,39.67,4.67,0.17,-78.91,39.61,4.59,0.18,-78.81,37.61,4.34,0.19,-78.8,37.59,5.73,0.28,-78.79,-25.01,5.82,0.03,-78.79,2.06,5.02,-0.06,-78.76,-39.69,5.4,0.85,-78.64,-64.87,4.78,0.2,-78.63,5.5,5.82,0.04,-78.59,-26.99,3.17,-0.11,-78.58,20.55,4.19,0.48,-78.56,74.09,5.25,0.95,-78.48,26.66,4.83,1.2,-78.41,-22.39,5.37,1.59,-78.41,75.43,5.37,0.05,-78.38,-0.96,5.89,0.13,-78.32,52.99,5.91,-0.1,-78.32,-10.12,5.69,0.58,-78.24,18.18,4.34,0.15,-78.21,-4.75,4.22,1.09,-78.13,-5.71,5.38,1.28,-78.06,-40.41,5.2,0.78,-77.84,-65.08,5.71,0.27,-77.79,-43.68,5.46,0.13,-77.78,19.33,5.89,0.02,-77.64,-45.81,5.8,0.89,-77.6,-43.43,5.6,-0.08,-77.58,-20.32,5.22,1.4,-77.58,-5.91,5.99,1.57,-77.56,32.81,5.93,-0.15,-77.53,32.55,5.22,0.1,-77.48,33.36,3.52,0.0,-77.26,-9.77,5.82,0.59,-77.2,59.39,4.63,1.19,-77.1,52.98,5.51,0.84,-76.95,-62.19,4.22,-0.15,-76.93,21.43,5.43,-0.07,-76.89,-46.6,5.51,1.64,-76.83,-52.11,5.18,0.96,-76.69,50.71,4.92,0.9,-76.57,36.97,5.58,-0.14,-76.5,-21.36,5.68,1.21,-76.46,-22.74,4.86,1.41,-76.44,27.91,5.64,1.36,-76.4,71.3,4.82,1.15,-76.37,36.9,4.22,1.57,-76.32,-15.6,5.08,0.14,-76.31,22.65,4.57,0.78,-76.3,48.86,5.84,0.45,-76.3,-87.61,5.29,1.3,-76.28,41.6,5.46,1.03,-76.28,33.97,5.99,0.92,-76.22,-22.67,5,1.35,-76.18,-26.3,2.05,-0.13,-76.17,43.95,4.08,1.4,-76.14,6.62,5.58,1.04,-76.12,-16.38,5.56,0.45,-76.0,-23.17,5.91,-0.02,-75.97,18.11,5.69,1.09,-75.95,4.2,4.62,0.16,-75.94,4.2,4.98,0.2,-75.93,-42.71,5.35,1.0,-75.89,65.26,5.62,0.94,-75.83,-37.34,5.36,-0.15,-75.81,57.81,5.67,1.16,-75.76,-67.23,4.4,0.53,-75.74,32.9,5.2,0.59,-75.73,-5.85,4.83,1.06,-75.68,2.54,5.56,0.0,-75.66,-20.66,5.02,0.14,-75.57,-21.11,3.52,1.15,-75.49,38.27,5.89,-0.09,-75.44,17.36,5.33,0.73,-75.38,-52.94,4.85,-0.05,-75.35,-60.2,5.14,1.35,-75.32,-37.11,4.83,0.4,-75.3,13.91,5.91,0.25,-75.26,32.69,3.25,-0.05,-75.23,13.62,5.27,0.57,-75.15,-12.84,5.51,-0.04,-75.09,15.07,4.02,1.08,-75.06,26.23,5.26,1.23,-75.0,32.15,4.94,1.47,-74.99,-66.65,5.98,0.98,-74.94,50.53,5.39,-0.18,-74.82,55.66,5.51,0.86,-74.68,26.29,5.69,-0.09,-74.64,46.93,5,0.19,-74.58,-5.74,4.02,1.08,-74.38,-24.85,5.63,1.23,-74.35,-29.88,2.6,0.06,-74.27,-3.7,5.4,-0.01,-74.23,-19.25,5.96,1.16,-74.22,-42.1,4.74,-0.03,-74.18,-38.25,5.73,0.33,-74.13,-68.76,5.89,0.55,-74.12,1.82,5.82,0.18,-74.01,-51.02,5.93,1.24,-73.9,-31.05,5.49,0.03,-73.83,-21.74,3.76,1.01,-73.77,53.4,5.4,-0.01,-73.76,-4.03,5.4,1.12,-73.76,31.74,5.63,1.55,-73.65,13.86,2.99,0.01,-73.58,-15.66,5.93,-0.01,-73.44,-4.88,3.43,-0.1,-73.42,-52.34,5.17,0.53,-73.4,-37.06,4.23,0.52,-73.34,28.63,5.53,0.3,-73.34,24.25,5.78,0.1,-73.28,-16.23,6,-0.03,-73.27,-48.3,5.95,-0.02,-73.27,-27.67,3.32,1.17,-73.26,11.07,5.07,-0.06,-73.17,36.1,5.25,-0.11,-73.14,32.5,5.2,0.37,-72.93,-19.29,5.56,-0.09,-72.91,-40.5,4.57,1.07,-72.89,52.43,5.88,1.09,-72.75,6.07,5.23,0.35,-72.71,76.56,5.11,0.31,-72.63,-37.9,4.11,0.04,-72.56,-21.02,2.88,0.38,-72.53,-68.42,5.31,0.9,-72.51,-41.89,5.86,-0.08,-72.49,-39.34,4.1,1.16,-72.08,56.86,5.13,1.01,-72.06,31.28,5.93,-0.06,-71.98,49.86,5.85,0.67,-71.86,67.66,3.07,0.99,-71.83,-7.94,5.35,0.09,-71.69,-25.91,5.79,1.39,-71.69,-12.28,5.51,1.44,-71.57,2.29,5.14,-0.07,-71.56,39.15,4.43,-0.15,-71.52,57.71,5,1.16,-71.34,-45.19,5.91,0.9,-71.18,21.23,5.65,0.12,-71.17,15.08,5.58,1.07,-71.15,30.53,5.88,1.67,-71.11,-25.26,4.86,0.57,-71.11,73.36,4.45,1.26,-70.95,21.39,4.76,-0.06,-70.91,-45.47,5.38,1.35,-70.91,38.13,4.35,1.26,-70.89,14.54,5.65,-0.02,-70.87,4.83,5.59,0.1,-70.72,53.37,3.8,0.95,-70.7,-66.66,5.52,0.17,-70.59,-18.95,4.88,1.01,-70.57,23.03,5.46,0.02,-70.55,11.6,5.28,0.2,-70.36,1.09,5.1,1.14,-70.09,12.37,5.53,0.27,-70.08,-35.42,5.59,-0.12,-69.93,57.65,5.91,1.63,-69.86,-5.42,4.98,0.94,-69.85,-0.89,5.46,-0.04,-69.84,-22.4,5.59,0.28,-69.83,65.71,4.6,0.03,-69.58,-17.85,3.92,0.23,-69.57,-15.96,4.52,0.08,-69.54,-18.31,5.84,1.06,-69.41,-0.25,5.81,1.09,-69.34,-44.46,3.96,-0.09,-69.29,26.26,5.22,-0.12,-69.29,-54.42,5.03,0.02,-69.2,-44.8,4.27,0.35,-69.03,-40.62,3.96,-0.1,-69.01,43.39,5.85,0.92,-68.97,29.62,4.99,-0.12,-68.76,11.94,5.17,0.76,-68.73,-29.31,5.91,1.28,-68.68,-24.51,5.02,0.23,-68.66,-13.9,5.72,1.37,-68.63,19.8,5.14,1.0,-68.63,3.11,3.36,0.32,-68.63,-23.96,5.45,1.44,-68.46,36.32,5.17,-0.12,-68.45,-15.05,5.71,0.01,-68.44,20.1,5.6,-0.01,-68.42,-21.78,5.57,1.23,-68.4,13.02,5.76,0.46,-68.38,19.89,5.84,1.56,-68.37,0.34,4.64,0.58,-68.26,-29.74,5.66,-0.01,-68.14,52.32,5.73,-0.0,-68.05,-54.33,5.7,1.41,-67.91,2.93,5.84,-0.0,-67.82,24.66,4.44,1.5,-67.76,24.77,5.82,1.02,-67.75,1.95,5.79,0.09,-67.66,14.6,5.57,1.05,-67.65,-43.45,5.7,0.21,-67.57,51.73,3.76,0.15,-67.53,-26.99,5.46,1.12,-67.33,-2.79,5.03,1.77,-67.32,27.96,3.05,1.09,-67.31,27.97,5.12,-0.1,-67.2,-68.43,5.98,1.64,-67.17,50.31,5.55,1.27,-67.16,26.62,5.89,0.92,-67.06,34.45,4.74,-0.15,-66.91,69.66,4.67,0.79,-66.78,-53.19,5.76,0.3,-66.66,-45.27,5.59,-0.02,-66.58,49.26,6,1.54,-66.48,7.38,4.45,1.18,-66.46,-40.03,5.89,0.1,-66.42,51.24,5.71,0.47,-66.35,19.77,5,-0.09,-66.33,42.41,5.34,0.06,-66.29,29.46,5.39,0.58,-66.22,-10.56,5.12,1.12,-66.2,-48.1,4.88,1.1,-65.99,-24.72,5.64,0.18,-65.89,50.22,4.49,0.4,-65.84,44.69,5.17,0.93,-65.82,-24.88,4.59,-0.07,-65.82,-1.29,4.36,-0.08,-65.78,11.27,5.98,0.88,-65.78,-7.03,4.93,-0.05,-65.74,-18.23,5.66,1.24,-65.68,16.46,5.67,1.01,-65.61,-14.3,5.46,0.5,-65.55,-4.65,5.45,0.43,-65.33,54.97,5.89,0.48,-65.2,5.4,5.18,-0.0,-65.16,30.15,4.68,0.97,-65.14,42.82,5.41,-0.06,-64.98,18.01,4.39,0.78,-64.97,-23.43,5.97,1.04,-64.82,-0.62,5.64,0.12,-64.82,-16.29,5.3,1.11,-64.79,45.52,5.06,0.43,-64.74,17.48,4.39,1.04,-64.73,13.82,5.98,-0.08,-64.55,50.53,5.99,0.64,-64.37,-16.12,5.06,0.32,-64.36,11.83,5.28,0.57,-64.31,32.43,5.93,0.12,-64.11,-15.47,5.49,0.46,-64.07,25.77,5.5,0.94,-64.06,41.77,5.86,1.6,-63.93,37.35,4.89,0.95,-63.92,69.34,5.9,0.07,-63.76,45.13,2.86,-0.0,-63.58,7.61,5.89,0.18,-63.49,-31.91,5.51,0.02,-63.44,10.61,2.72,1.51,-63.41,-19.76,4.87,1.06,-63.39,33.73,5,0.48,-63.15,18.53,3.68,1.31,-63.13,38.41,5.83,-0.09,-63.05,25.38,6,0.99,-62.99,-56.36,5.33,0.2,-62.96,70.27,3.84,0.89,-62.82,11.82,5.75,0.55,-62.76,19.14,5.01,0.1,-62.74,-10.87,6,1.23,-62.64,-72.5,5.39,0.23,-62.44,-47.56,5.91,1.68,-62.36,38.72,5.18,1.67,-62.34,40.6,5.68,-0.06,-62.34,52.99,5.03,1.29,-62.31,-59.19,5.41,0.08,-62.3,8.87,0.76,0.22,-62.31,-10.76,5.38,0.4,-62.24,10.42,5.12,0.56,-62.23,22.61,4.9,-0.15,-62.04,-39.87,5.32,-0.04,-62.0,47.03,5.6,-0.08,-61.99,24.99,5.54,0.68,-61.97,47.93,5.91,-0.17,-61.95,-19.05,5.88,0.98,-61.88,1.01,3.87,0.63,-61.84,-54.97,5.76,0.92,-61.68,57.52,5.14,-0.12,-61.67,-3.11,5.63,0.23,-61.63,24.08,4.57,-0.05,-61.47,-8.57,5.76,1.66,-61.44,8.46,4.71,1.02,-61.37,24.32,5.56,-0.02,-61.34,-8.23,5.7,-0.08,-61.31,0.27,5.6,0.1,-61.3,37.0,5.79,0.77,-61.18,-41.87,4.12,1.06,-61.17,6.41,3.71,0.85,-61.09,52.44,4.91,0.12,-61.04,-26.3,4.7,0.75,-61.03,38.49,4.95,-0.09,-61.02,58.85,4.98,1.58,-60.99,16.63,5.71,0.9,-60.94,11.42,5.28,0.01,-60.92,35.08,3.89,1.02,-60.76,-27.17,4.54,1.46,-60.72,-58.9,5.24,0.01,-60.69,40.37,5.46,-0.09,-60.56,16.79,5.54,-0.05,-60.51,-15.49,5.01,0.06,-60.34,30.98,5.51,-0.06,-60.33,-69.16,5.74,0.22,-60.31,19.49,3.51,1.57,-60.26,-26.2,4.84,0.88,-60.21,23.1,5.68,0.34,-60.16,45.77,5.92,0.18,-60.07,-35.28,4.37,-0.15,-60.05,-9.96,5.87,0.6,-60.04,-34.7,5.3,0.17,-60.02,37.04,5.15,-0.13,-59.99,17.52,5.33,1.58,-59.93,-37.7,5.95,0.99,-59.92,-33.7,5.65,0.5,-59.9,-66.95,5.75,1.03,-59.85,-72.91,3.97,-0.03,-59.8,-45.11,5.8,0.29,-59.75,8.56,5.9,1.53,-59.72,27.75,4.66,0.18,-59.66,50.1,5.06,1.12,-59.63,64.82,5.22,1.6,-59.56,-59.38,4.95,1.36,-59.56,24.8,5.88,-0.13,-59.53,-66.94,5.32,1.22,-59.51,-13.64,5.69,0.08,-59.49,24.94,5.23,0.37,-59.34,-27.71,4.43,1.64,-59.3,67.87,4.51,1.31,-59.18,18.5,5.99,1.42,-59.12,16.03,5.73,-0.1,-59.11,-37.94,4.77,1.42,-59.09,29.9,5.73,0.75,-58.97,17.07,5.8,0.6,-58.97,7.28,5.51,1.06,-58.92,-32.06,4.99,1.21,-58.9,-0.71,5.67,1.3,-58.85,32.22,5.62,0.76,-58.71,19.99,5.09,1.06,-58.61,62.0,5.4,1.19,-58.44,53.17,5.81,0.45,-58.41,35.97,5.38,0.85,-58.28,23.61,5.08,-0.16,-58.15,-52.88,4.93,1.59,-57.99,-0.68,5.97,1.02,-57.82,-66.18,3.55,0.75,-57.78,77.71,4.38,-0.05,-57.64,36.84,4.93,-0.14,-57.36,26.9,5.51,0.09,-57.2,-36.1,5.32,0.87,-57.17,-0.82,3.24,-0.07,-57.1,62.08,5.7,0.53,-57.05,26.81,5.51,1.4,-57.0,26.48,5.91,-0.11,-56.89,-12.62,5.84,0.48,-56.69,-1.01,5.44,1.43,-56.67,46.82,4.8,0.1,-56.65,56.57,4.28,0.11,-56.63,60.64,5.81,1.48,-56.59,46.74,3.8,1.27,-56.44,28.69,5.19,0.19,-56.43,15.2,4.94,0.07,-56.42,-52.45,5.65,1.5,-56.37,36.81,4.93,0.15,-56.18,25.59,4.79,-0.18,-56.18,-27.03,5.73,0.88,-56.15,33.73,5.7,0.93,-56.13,47.71,3.96,1.45,-56.12,23.51,5.18,1.02,-56.06,27.81,4.5,1.26,-56.0,45.58,5.87,0.45,-55.8,24.67,5.3,0.95,-55.77,40.37,5.27,1.65,-55.62,66.85,5.91,0.6,-55.59,-12.51,4.3,0.93,-55.55,38.03,4.77,0.38,-55.49,-21.81,5.86,1.0,-55.49,-12.54,3.58,0.88,-55.47,40.73,5.83,0.07,-55.4,55.4,5.76,0.12,-55.38,37.0,5.58,0.06,-55.34,34.98,5.14,0.66,-55.15,-19.12,5.28,1.39,-55.1,62.26,5.71,-0.04,-55.0,13.55,5.96,0.3,-54.97,68.88,5.59,1.47,-54.91,17.79,5.82,1.5,-54.83,-12.76,4.77,-0.05,-54.75,-14.78,3.05,0.79,-54.7,63.98,5.69,1.56,-54.49,24.45,5.5,-0.09,-54.48,45.8,5.58,1.08,-54.44,40.26,2.23,0.67,-54.39,-42.05,5.6,0.0,-54.31,41.03,5.95,1.63,-54.21,5.34,5.3,0.98,-54.07,37.48,5.87,-0.17,-54.03,32.19,4.43,1.33,-54.03,-42.42,5.64,0.2,-53.64,-28.66,5.86,1.1,-53.59,-56.74,1.94,-0.12,-53.58,21.41,5.68,0.92,-53.24,49.38,5.73,0.34,-53.17,-18.21,5.08,-0.05,-53.11,38.44,5.63,0.07,-52.94,81.42,5.38,1.01,-52.78,-17.81,4.77,0.39,-52.66,36.45,5.9,0.41,-52.65,30.37,4.01,0.4,-52.64,81.09,5.96,0.94,-52.64,56.07,5.89,-0.05,-52.6,62.99,4.21,0.2,-52.59,-2.89,4.91,1.16,-52.53,-18.58,5.94,0.06,-52.49,48.95,4.94,-0.09,-52.17,49.22,5.44,1.57,-52.12,74.95,5.18,0.1,-51.9,-9.85,5.66,0.69,-51.7,11.3,4.03,-0.12,-51.68,-80.96,5.76,1.12,-51.52,35.25,4.61,1.59,-51.52,46.69,5.78,-0.14,-51.52,-44.52,5.12,1.0,-51.51,13.03,5.39,0.09,-51.17,14.67,4.64,0.12,-51.1,-60.58,4.75,0.29,-50.82,-2.55,4.91,1.61,-50.73,26.46,5.59,-0.05,-50.61,14.6,3.64,0.42,-50.61,-47.29,3.11,1.0,-50.6,-61.53,4.86,0.45,-50.55,11.38,5.42,0.05,-50.42,-81.29,5.89,1.69,-50.42,-1.11,4.31,0.95,-50.37,21.2,4.81,-0.03,-50.37,24.12,5.06,-0.13,-50.35,23.68,5.91,0.95,-50.32,13.32,5.69,1.51,-50.25,30.33,5.68,1.09,-50.23,15.84,5.99,-0.14,-50.22,10.09,5.07,0.7,-50.18,-14.95,5.24,-0.13,-50.15,0.49,5.15,1.06,-50.09,15.91,3.77,-0.06,-49.99,-60.55,5.11,0.54,-49.99,-18.14,5.15,1.65,-49.99,43.46,5.97,1.19,-49.92,-33.43,5.47,1.12,-49.86,-16.12,5.79,1.0,-49.74,32.31,5.53,0.87,-49.65,-31.6,5.75,1.55,-49.64,45.28,1.25,0.09,-49.51,41.72,5.68,-0.11,-49.51,-66.76,5.14,-0.06,-49.49,-76.18,5.99,0.45,-49.45,50.34,5.41,-0.11,-49.35,82.53,5.75,0.0,-49.2,66.66,5.59,0.22,-49.14,15.07,4.43,0.3,-48.99,-51.92,4.51,0.28,-48.91,56.49,5.91,1.64,-48.78,25.27,4.92,1.18,-48.76,-66.2,3.42,0.16,-48.68,61.84,3.41,0.91,-48.66,57.58,4.52,0.54,-48.58,30.72,4.22,1.05,-48.48,-25.27,4.13,0.43,-48.46,-21.51,5.91,0.07,-48.45,33.97,2.48,1.02,-48.42,-39.2,5.48,-0.08,-48.34,16.12,5.15,0.49,-48.34,16.12,4.27,1.04,-48.21,34.37,4.93,1.29,-48.15,36.49,4.53,-0.08,-48.11,80.55,5.36,1.14,-48.08,-9.5,3.78,0.0,-48.07,-5.03,4.43,1.64,-48.05,6.01,5.57,-0.01,-48.04,47.83,5.6,1.47,-47.88,-43.99,5.11,0.36,-47.77,46.11,4.81,0.57,-47.68,-25.78,5.86,-0.07,-47.67,-68.78,5.41,1.12,-47.63,-46.23,4.9,1.49,-47.51,-33.78,4.89,1.0,-47.48,44.06,5.06,0.2,-47.33,-12.54,5.87,1.07,-47.25,-37.91,5.52,1.38,-47.14,-5.63,5.99,0.46,-47.13,28.25,5.66,0.62,-47.12,-51.61,5.06,1.12,-47.09,-62.43,5.67,0.2,-47.04,-26.92,4.12,1.63,-46.97,27.1,4.56,0.83,-46.96,-5.51,5.55,-0.08,-46.84,-8.98,4.73,0.33,-46.69,44.39,4.8,-0.13,-46.67,45.18,5.48,1.09,-46.58,-39.81,5.34,1.32,-46.53,33.44,5.47,1.52,-46.36,28.06,5.03,1.48,-46.32,75.93,5.99,0.95,-46.3,-17.92,5.78,1.12,-46.3,-58.45,3.67,1.25,-46.1,13.72,5.19,1.12,-46.09,12.57,5.54,0.13,-46.04,47.42,5.68,0.41,-45.89,50.73,5.83,0.34,-45.89,49.2,5.92,1.05,-45.86,44.92,5.96,0.02,-45.8,-26.3,5.7,0.51,-45.77,-9.7,5.49,1.47,-45.71,41.17,3.94,0.03,-45.58,-16.03,5.89,0.18,-45.43,22.33,5.3,1.42,-45.42,44.47,5.55,0.97,-45.39,10.84,5.51,0.93,-45.37,50.46,5.59,-0.14,-45.33,-14.48,5.95,0.24,-45.23,4.29,5.3,0.46,-45.23,4.29,5.24,0.46,-45.14,59.44,5.54,1.41,-45.04,47.52,4.74,-0.08,-44.98,7.52,5.98,0.28,-44.91,-51.27,5.76,0.48,-44.88,19.33,5.69,1.59,-44.7,46.16,5.38,-0.21,-44.68,-32.26,4.67,0.89,-44.46,56.67,5.83,-0.06,-44.39,-38.53,5.93,1.11,-44.26,-38.63,5.32,0.42,-44.05,53.29,5.93,1.0,-43.98,-5.82,5.53,0.68,-43.9,-19.86,4.82,0.17,-43.86,5.5,5.63,1.65,-43.82,-77.02,5.13,0.49,-43.77,43.93,3.72,1.61,-43.69,-54.73,5.17,1.2,-43.64,5.96,5.94,0.54,-43.63,78.13,5.91,-0.07,-43.51,-17.23,4.08,-0.01,-43.5,-30.13,5.69,1.05,-43.4,71.43,5.88,0.39,-43.4,-32.34,5.2,1.1,-43.39,-41.39,5.55,1.35,-43.37,31.18,5.77,0.55,-43.35,47.65,4.56,1.57,-43.28,38.75,5.2,1.07,-43.22,-25.01,4.49,1.6,-42.86,-63.93,5.75,1.18,-42.86,-21.19,5.3,0.0,-42.84,30.21,5.6,-0.05,-42.8,-88.96,5.45,0.28,-42.66,-73.17,5.67,0.59,-42.6,-11.37,4.5,0.93,-42.44,53.56,5.75,-0.11,-42.41,10.13,4.7,0.26,-42.05,59.99,5.64,0.11,-41.94,-40.27,5.83,0.45,-41.77,30.23,3.21,0.99,-41.74,-39.42,5.25,0.46,-41.68,-27.62,5.41,1.43,-41.67,-36.42,5.97,0.97,-41.66,-70.13,5.06,1.58,-41.38,10.01,4.47,0.53,-41.3,38.05,3.74,0.39,-41.09,-20.65,5.17,1.16,-41.07,77.01,5.92,1.53,-41.06,-15.17,5.31,1.64,-41.06,-53.26,5.73,0.19,-41.04,5.25,3.92,0.55,-40.69,55.8,6,1.45,-40.65,39.39,4.22,0.1,-40.52,34.9,4.41,-0.1,-40.52,-32.17,4.71,0.07,-40.51,-17.99,5.4,-0.12,-40.45,-4.52,5.83,-0.13,-40.39,43.95,5.04,-0.06,-40.36,62.59,2.45,0.26,-40.28,11.2,5.97,1.61,-40.18,58.62,5.51,1.11,-40.16,64.87,5.19,-0.04,-40.16,38.24,5.89,0.51,-40.13,49.51,5.75,-0.12,-40.03,-53.45,4.39,0.19,-39.81,-40.81,4.8,0.03,-39.73,23.86,5.58,1.06,-39.73,-4.56,5.87,0.91,-39.73,7.35,5.81,1.66,-39.5,49.39,5.68,1.1,-39.48,19.8,4.08,1.11,-39.44,-16.83,4.28,0.89,-39.28,6.81,5.16,0.06,-39.27,-9.32,5.99,1.52,-39.25,-22.67,5.63,1.64,-39.0,24.27,5.7,0.31,-38.96,-20.85,5.38,1.18,-38.95,-12.88,5.48,0.3,-38.9,-41.01,5.76,-0.04,-38.86,26.17,5.67,0.32,-38.79,80.52,5.97,0.95,-38.7,-9.75,5.71,0.21,-38.68,-3.56,5.48,1.45,-38.67,46.71,5.59,0.34,-38.55,36.67,5.93,0.03,-38.4,-37.83,5.64,1.19,-38.39,-65.37,4.21,0.49,-38.33,-22.41,3.77,1.0,-38.28,48.84,5.29,0.11,-38.24,-42.55,5.5,0.39,-38.19,-21.2,5.78,1.44,-38.16,37.12,5.3,-0.14,-38.08,27.61,5.39,0.05,-38.06,66.81,5.42,-0.1,-37.97,32.23,5.75,0.33,-37.84,70.56,3.23,-0.2,-37.82,-21.81,4.5,0.89,-37.81,-69.51,5.47,1.55,-37.75,22.18,5.84,1.37,-37.64,46.54,5.22,0.96,-37.51,23.64,4.52,1.62,-37.25,60.46,5.53,0.1,-37.11,-5.57,2.9,0.83,-36.98,-41.18,5.29,1.11,-36.94,-33.94,5.97,0.05,-36.76,49.98,5.77,-0.04,-36.65,-44.85,5.57,1.04,-36.5,45.59,3.98,0.89,-36.31,38.53,4.87,1.08,-36.29,-20.08,5.7,0.42,-36.18,-3.98,5.79,1.11,-35.99,45.37,5.96,1.34,-35.95,-26.17,5.73,0.23,-35.76,40.41,5.04,0.2,-35.73,-19.47,4.51,-0.18,-35.56,-7.85,4.68,0.17,-35.56,19.32,5.46,0.32,-35.52,62.08,4.76,0.25,-35.37,5.77,5.66,0.27,-35.26,57.49,5.74,0.2,-35.24,20.27,5.77,0.31,-35.11,2.24,5.1,1.03,-34.98,-16.66,3.69,0.32,-34.95,43.27,5.09,1.6,-34.63,-77.39,3.73,1.01,-34.61,-14.05,5.16,0.67,-34.52,71.31,4.55,1.11,-34.5,-23.26,5.24,0.99,-34.5,35.51,5.98,2.5,-34.48,51.19,4.69,-0.12,-34.46,1.29,5.66,1.45,-34.44,5.68,5.3,1.65,-34.4,41.08,5.73,0.06,-34.34,-18.87,4.72,0.87,-34.23,72.32,5.18,1.06,-34.23,-14.4,5.88,0.26,-34.22,41.16,5.51,1.61,-34.14,38.28,5.69,-0.01,-34.12,58.78,4.23,2.24,-34.0,-14.75,5.96,0.22,-33.96,28.74,4.49,0.51,-33.95,9.88,2.38,1.52,-33.87,17.35,4.34,1.16,-33.87,14.77,5.96,0.59,-33.84,25.64,4.14,0.42,-33.78,62.46,5.94,0.31,-33.76,-33.03,4.35,-0.05,-33.75,-9.08,5.1,1.11,-33.64,61.12,4.25,0.47,-33.48,22.95,5.29,1.38,-33.43,-9.28,6,1.63,-33.37,-11.37,5.57,-0.0,-33.3,49.31,4.23,-0.12,-33.24,-16.13,2.85,0.18,-33.19,2.69,5.63,0.01,-33.14,60.69,5.53,1.57,-33.07,-30.9,5.02,0.04,-32.93,-47.3,5.57,0.6,-32.54,30.17,5.07,0.01,-32.5,-64.71,5.62,1.02,-32.46,17.29,5.34,0.39,-32.3,-69.63,5.52,1.38,-32.27,-82.72,5.27,0.76,-32.11,19.83,5.78,-0.1,-32.0,55.8,5.7,-0.08,-31.88,28.79,5.52,0.43,-31.73,25.93,5.09,-0.15,-31.68,-13.55,5.08,0.38,-31.59,19.67,5.69,0.01,-31.52,-37.36,3,-0.08,-31.46,-4.28,5.71,1.19,-31.28,56.61,5.74,0.66,-31.2,-61.89,5.92,0.39,-31.12,65.32,5.84,-0.04,-30.91,-37.25,5.45,0.08,-30.84,63.63,5.11,1.55,-30.77,12.08,5.54,0.05,-30.52,-54.99,4.4,0.3,-30.28,62.7,5.96,1.64,-30.19,73.18,5.04,0.44,-30.18,-38.4,5.5,1.0,-29.97,6.72,6,-0.11,-29.79,-28.45,5.43,-0.1,-29.73,0.6,5.6,1.28,-29.73,13.12,5.61,0.34,-29.71,8.26,5.65,1.44,-29.54,52.88,5.79,-0.11,-29.48,58.0,5.55,0.02,-29.26,44.65,5.57,-0.03,-29.23,-76.12,5.94,0.4,-29.18,-6.52,5.55,0.96,-29.16,-56.79,4.69,1.06,-29.17,-2.16,4.74,-0.1,-29.17,11.39,5.83,-0.05,-29.05,64.63,4.26,0.38,-29.03,63.12,5.26,1.56,-28.85,-26.82,5.97,-0.17,-28.8,-0.91,5.29,0.23,-28.75,62.79,5.27,1.41,-28.71,62.28,5.07,0.24,-28.7,26.67,5.75,1.25,-28.61,28.96,5.69,-0.05,-28.58,5.06,4.86,1.44,-28.55,-0.32,2.95,0.97,-28.54,-59.64,5.62,1.47,-28.49,45.01,5.09,1.57,-28.47,-39.54,4.47,1.35,-28.39,-13.87,4.29,-0.07,-28.25,25.35,3.77,0.43,-28.13,19.48,5.74,0.33,-28.04,21.7,5.79,-0.08,-27.94,-46.96,1.73,-0.07,-27.9,-32.99,4.5,0.05,-27.89,-34.04,4.99,1.5,-27.75,-18.52,5.8,-0.15,-27.69,33.17,5.58,0.98,-27.55,72.34,4.79,0.92,-27.52,-34.02,5.37,0.24,-27.5,33.18,4.28,0.47,-27.46,-32.55,4.94,0.49,-27.45,6.2,3.52,0.09,-27.36,-4.27,5.98,0.98,-27.34,11.62,5.78,1.62,-27.34,-11.56,5.43,-0.12,-27.34,70.13,5.52,0.39,-27.29,58.2,3.39,1.56,-27.21,50.82,5.38,0.15,-27.12,59.41,5.05,0.19,-27.05,56.84,5.24,0.53,-27.04,16.04,5.93,0.95,-26.99,60.76,5.37,1.18,-26.97,24.95,5.97,1.5,-26.91,63.29,5.76,1.65,-26.8,34.6,5.34,1.13,-26.71,86.11,5.27,-0.03,-26.59,28.61,5.87,1.17,-26.56,-25.18,5.58,0.5,-26.54,45.44,5.53,0.02,-26.53,39.71,4.5,1.39,-26.42,-21.07,5.33,0.81,-26.42,-27.77,5.45,-0.12,-26.32,42.95,5.72,0.01,-26.24,57.04,4.18,0.28,-26.1,-41.35,4.79,0.79,-26.01,37.75,4.14,1.45,-25.89,57.22,5.88,0.95,-25.89,-41.63,5.11,0.93,-25.8,-12.83,5.34,1.13,-25.79,-7.78,4.17,0.98,-25.78,-9.04,5.8,1.16,-25.72,-5.39,5.75,0.88,-25.54,-77.51,5.49,0.31,-25.45,62.8,5.75,1.26,-25.43,-53.63,5.36,0.61,-25.37,-60.26,2.87,1.39,-25.25,-13.3,5.96,1.07,-24.99,-80.44,5.09,1.28,-24.95,-7.82,5.35,-0.05,-24.89,5.79,5.37,-0.04,-24.74,46.54,4.55,-0.1,-24.67,28.33,4.78,-0.01,-24.62,12.21,4.82,-0.13,-24.6,-21.6,5.12,1.06,-24.59,-1.39,3.86,-0.06,-24.22,-45.93,5.62,0.37,-24.12,-24.76,5.53,0.98,-24.12,-7.19,5.92,1.0,-24.11,52.23,4.42,1.01,-23.97,-4.84,5.79,-0.03,-23.89,-13.53,5.76,0.97,-23.87,49.48,4.55,0.09,-23.85,-72.26,5.28,0.66,-23.77,-57.8,5.31,0.67,-23.71,-70.43,5.78,0.4,-23.68,1.38,4.8,-0.17,-23.5,70.77,5.47,1.22,-23.36,-16.74,5.55,0.62,-23.34,4.39,5.76,0.52,-23.32,78.79,5.83,0.17,-23.23,65.13,5.52,0.3,-23.17,-64.97,4.51,-0.03,-23.06,31.84,6,1.44,-23.04,4.7,4.78,1.04,-22.84,-67.49,5.56,0.21,-22.84,-39.13,5.47,0.96,-22.79,-0.02,3.65,0.41,-22.72,9.13,5.6,1.58,-22.71,58.42,4.07,0.78,-22.71,26.76,5.79,1.25,-22.68,-43.5,3.97,1.02,-22.62,47.71,4.34,1.68,-22.56,-43.75,4.12,1.57,-22.56,-27.11,5.95,0.36,-22.53,78.82,5.45,0.09,-22.51,4.43,5.51,0.39,-22.49,32.57,5.64,-0.03,-22.38,43.12,4.52,-0.09,-22.34,-10.68,4.82,-0.05,-22.18,50.28,3.76,0.03,-22.12,-32.35,4.29,0.01,-22.09,-85.97,5.76,1.02,-21.93,76.23,5.7,0.02,-21.89,39.78,5.88,0.17,-21.75,-61.98,4.91,1.61,-21.58,56.62,5.72,0.97,-21.49,-1.57,5.88,0.98,-21.33,-20.71,5.21,0.45,-21.16,-0.12,4.04,-0.08,-21.1,-23.99,5.97,0.98,-21.06,73.64,5.08,0.4,-21.03,39.63,5.73,-0.16,-20.85,-31.66,5.82,1.07,-20.75,-40.59,5.85,0.06,-20.7,75.37,5.8,1.59,-20.66,51.55,4.64,0.25,-20.56,-4.23,5.04,1.14,-20.34,56.8,5.11,1.54,-20.34,63.58,5.19,0.08,-20.29,-33.08,5.66,0.04,-20.28,19.52,5.84,0.92,-20.18,39.05,4.89,-0.21,-19.92,53.85,5.94,0.95,-19.91,-30.66,5.88,1.3,-19.87,44.28,4.5,1.32,-19.84,-27.04,4.18,-0.1,-19.8,-57.42,5.98,1.45,-19.78,14.55,5.72,0.72,-19.63,10.83,3.41,-0.09,-19.63,40.23,5.25,-0.14,-19.6,41.55,5.93,1.0,-19.56,29.31,4.8,-0.01,-19.51,14.52,5.92,1.11,-19.35,-47.21,5.99,0.58,-19.33,-46.88,2.07,1.61,-19.25,30.22,2.93,0.85,-19.13,-41.41,4.84,1.03,-19.1,-18.83,4.68,1.36,-18.98,39.47,5.93,1.49,-18.98,41.82,5.11,0.96,-18.59,-53.5,4.84,1.18,-18.58,-46.55,5.52,1.3,-18.49,-81.38,4.13,0.21,-18.46,44.55,5.84,0.36,-18.37,23.57,3.97,1.07,-18.33,12.17,4.2,0.5,-18.13,83.15,4.77,1.26,-18.11,-19.61,5.24,0.94,-18.07,-14.06,5.68,-0.02,-17.95,37.42,5.82,1.02,-17.86,-51.32,3.49,0.08,-17.6,-13.59,4.05,1.57,-17.58,66.2,3.5,1.05,-17.56,55.9,5.43,1.17,-17.5,24.6,3.51,0.93,-17.41,41.95,5.91,0.06,-17.4,-80.12,5.32,-0.13,-17.24,-39.16,5.43,1.44,-17.24,85.37,5.89,1.34,-17.16,-29.54,5.99,0.91,-17.16,61.7,5.61,0.78,-16.99,43.31,4.95,1.56,-16.9,9.84,5.16,0.49,-16.87,-32.88,4.46,-0.04,-16.85,-7.58,3.73,1.63,-16.74,16.84,5.86,1.13,-16.63,-11.62,5.8,-0.08,-16.58,44.75,5.79,0.28,-16.47,40.38,5.82,1.14,-16.4,84.35,4.7,1.42,-16.34,-15.82,3.27,0.07,-16.31,-16.27,5.53,1.11,-16.24,37.08,5.91,0.4,-16.2,-4.99,5.72,0.88,-16.19,8.82,4.91,-0.0,-16.06,36.35,5.73,-0.05,-16.01,-32.54,4.2,0.95,-15.9,41.6,5.6,-0.15,-15.89,49.73,4.99,1.78,-15.8,-47.97,5.72,0.23,-15.73,48.68,5.34,-0.1,-15.63,20.77,5.45,0.67,-15.59,-29.62,1.17,0.14,-15.2,11.73,5.76,0.29,-15.14,0.96,5.43,0.98,-15.1,-29.46,5.51,0.27,-14.98,56.95,5.1,1.01,-14.98,-25.16,5.66,1.25,-14.82,3.01,5.85,1.34,-14.78,-52.75,4.11,0.96,-14.72,-50.95,5.68,1.41,-14.67,-28.85,5.55,1.35,-14.62,-4.71,5.94,0.99,-14.52,42.33,3.62,-0.1,-14.35,42.76,5.09,0.09,-14.32,-20.87,5.97,0.95,-14.13,-34.75,5.12,0.3,-14.11,67.21,5.25,1.25,-14.06,28.08,2.44,1.66,-14.03,3.82,4.48,-0.12,-14.0,-41.48,5.79,1.07,-13.95,50.05,4.64,1.06,-13.83,-53.96,5.37,1.45,-13.81,15.21,2.49,-0.0,-13.78,-68.82,5.53,0.4,-13.71,-7.69,5.44,0.31,-13.35,59.42,4.84,-0.06,-13.33,-23.74,4.48,0.89,-13.28,-43.52,4.28,0.42,-13.28,-38.89,5.62,0.01,-13.25,9.41,4.54,1.56,-13.22,25.47,4.76,1.28,-13.19,-50.69,5.81,0.49,-13.13,21.13,5.97,0.26,-13.09,46.39,5.3,1.41,-13.06,49.3,5.68,0.45,-13.03,75.39,4.41,0.8,-12.91,-28.82,5.6,0.88,-12.83,2.13,5.42,0.91,-12.64,-21.17,3.68,1.2,-12.62,8.68,5.05,1.48,-12.57,59.33,5.68,0.32,-12.56,-28.09,5.88,1.31,-12.52,-22.46,4.71,0.67,-12.51,-42.86,5.83,0.47,-12.49,9.82,5.39,-0.07,-12.46,-40.59,5.9,1.56,-12.41,-45.25,3.88,1.0,-12.39,43.54,5.91,0.45,-12.32,17.59,5.68,1.33,-12.07,8.72,5.15,0.14,-11.86,49.41,4.53,0.3,-11.68,57.17,5.57,1.0,-11.64,11.06,5.85,1.0,-11.42,-6.05,4.22,1.54,-11.35,74.23,5.89,-0.01,-11.26,-41.11,5.77,1.16,-11.11,-3.5,5.56,0.06,-11.09,70.89,5.55,0.26,-11.03,-9.09,4.24,1.11,-10.83,-44.49,5.92,1.05,-10.82,53.21,5.58,0.56,-10.79,-7.73,4.93,1.61,-10.76,-62.0,5.64,0.52,-10.71,3.28,3.7,0.92,-10.64,-58.24,3.99,0.41,-10.56,49.02,4.82,1.67,-10.52,-9.18,4.41,-0.14,-10.46,-40.82,5.54,0.45,-10.4,41.77,5.98,0.21,-10.34,68.11,4.75,0.84,-10.29,-32.53,4.41,1.11,-10.26,-9.61,4.99,-0.02,-10.22,-13.45,5.19,0.9,-10.22,-13.46,5.2,0.79,-10.15,-5.12,5.56,0.39,-10.15,-18.08,5.96,1.53,-10.13,48.63,5.44,1.01,-10.03,42.08,5.81,1.51,-9.91,5.38,5.05,1.2,-9.84,23.74,4.58,0.18,-9.79,30.41,5.58,1.5,-9.78,38.18,5.77,0.47,-9.69,-26.99,5.65,0.82,-9.52,31.81,5.35,-0.1,-9.36,60.13,5.56,1.68,-9.34,-15.04,5.19,0.2,-9.26,-20.1,3.96,1.08,-9.23,12.31,5.09,1.31,-8.94,-51.89,5.75,1.61,-8.79,62.28,4.96,1.68,-8.79,32.38,5.56,-0.07,-8.67,-56.85,5.6,1.06,-8.66,23.4,4.42,0.62,-8.49,-20.64,4.38,1.46,-8.35,-52.72,5.53,0.41,-8.27,1.26,4.95,0.04,-8.25,87.31,5.56,0.25,-8.22,42.91,5.75,-0.01,-8.19,-58.48,5.63,0.98,-8.18,70.36,5.6,0.16,-8.08,25.17,5.99,-0.07,-8.01,6.38,4.27,1.06,-7.98,-87.48,5.5,1.28,-7.75,-63.11,5.66,-0.14,-7.71,12.76,4.54,0.94,-7.49,58.55,4.89,-0.12,-7.18,39.24,5.22,1.03,-6.76,-37.82,4.38,-0.1,-6.68,-20.91,4.7,0.02,-6.67,-77.39,5.82,0.68,-6.63,22.5,5.33,1.48,-6.51,31.33,4.97,1.38,-6.46,-1.25,5.91,0.3,-6.34,40.24,5.55,0.1,-6.34,33.5,5.63,1.04,-6.29,-15.25,5.95,1.35,-6.25,71.64,5.86,1.68,-6.23,-42.62,4.69,0.08,-5.9,2.1,5.68,0.45,-5.62,44.43,5.81,-0.06,-5.61,46.46,3.81,0.98,-5.59,-13.06,5.66,1.02,-5.54,-45.49,4.74,0.08,-5.51,18.4,5.49,0.01,-5.47,43.27,4.29,-0.08,-5.4,-76.87,5.99,0.91,-5.22,50.47,5.35,-0.06,-5.21,75.29,5.95,0.12,-5.16,77.63,3.21,1.03,-5.16,74.0,5.98,0.89,-5.05,-14.22,4.97,0.26,-5.02,9.68,5.99,0.21,-5.01,5.63,4.13,0.51,-4.9,44.33,4.15,-0.07,-4.84,-32.07,5.3,0.96,-4.71,-11.68,5.89,0.98,-4.61,-18.03,5.36,1.58,-4.56,-17.82,4.82,0.82,-4.51,7.25,5.89,0.1,-4.49,1.78,4.49,0.2,-4.38,-15.45,5.27,1.34,-4.32,-14.54,4.49,-0.03,-4.16,10.33,5.09,1.69,-4.0,29.36,4.93,0.94,-3.95,-64.4,5.73,1.39,-3.95,-18.28,5.24,-0.08,-3.83,-78.79,5.74,1.11,-3.5,-18.68,5.28,0.3,-3.49,46.42,4.97,1.09,-3.4,3.49,4.95,2.51,-3.35,66.78,5.95,-0.05,-3.24,57.45,5.55,1.63,-3.24,58.65,4.88,1.12,-3.18,-11.91,5.74,1.07,-3.18,-50.23,5.18,-0.16,-3.02,67.81,5.05,0.01,-3.01,-2.76,5.49,0.94,-2.79,62.21,5.43,0.67,-2.77,-28.13,4.59,0.0,-2.64,1.08,5.77,0.17,-2.59,28.84,5.95,0.19,-2.58,36.43,5.86,0.81,-2.44,-9.97,5.93,1.13,-2.36,-14.4,5.7,1.49,-2.16,9.31,5.77,1.66,-2.16,-18.91,5.17,-0.12,-2.01,2.93,5.59,1.53,-1.97,-82.02,5.1,0.93,-1.88,19.12,5.06,1.59,-1.88,-14.25,5.85,1.25,-1.85,10.95,5.3,0.19,-1.79,-9.0,5.76,1.17,-1.77,-3.16,5.93,1.07,-1.4,57.5,4.51,1.19,-1.31,0.11,5.78,1.47,-0.71,55.71,5.57,0.48,-0.67,-62.96,5.95,0.1,-0.61,-82.17,5.72,1.05,-0.6,-64.3,5,0.06,-0.56,25.14,4.63,1.58,-0.33,-3.56,4.88,0.93,-0.27,-52.75,5.13,1.12,-0.25,55.75,4.88,-0.07,-0.17,6.86,4.03,0.42,-0.13,-29.49,5.59,1.6,-0.13,33.72,5.81,0.54,-0.02,-65.58,4.49,-0.07]`),s9={gold:new J(`#dc9d35`),deepgold:new J(`#c98f35`),lapis:new J(`#1d459c`),silver:new J(`#c7d0dd`),white:new J(`#fff4dc`)},c9=Math.min(innerWidth,innerHeight)<600||/iPad|iPhone|Android/.test(navigator.userAgent),$=(e=>()=>{e|=0,e=e+0x6d2b79f5|0;let t=Math.imul(e^e>>>15,1|e);return(((t=t+Math.imul(t^t>>>7,61|t)^t)^t>>>14)>>>0)/4294967296})(7),l9=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),u9=(e,t,n)=>{let r=l9((n-e)/(t-e));return r*r*(3-2*r)},d9=(e,t,n)=>e+(t-e)*n,f9={uPx:{value:1},uT:{value:0}},p9=`
float h31(vec3 p){p=fract(p*vec3(.1031,.1030,.0973));p+=dot(p,p.yxz+33.33);return fract((p.x+p.y)*p.z);}
float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 return mix(mix(mix(h31(i),h31(i+vec3(1,0,0)),f.x),mix(h31(i+vec3(0,1,0)),h31(i+vec3(1,1,0)),f.x),f.y),
 mix(mix(h31(i+vec3(0,0,1)),h31(i+vec3(1,0,1)),f.x),mix(h31(i+vec3(0,1,1)),h31(i+vec3(1,1,1)),f.x),f.y),f.z);}
float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+7.1;a*=.5;}return s;}`;function m9(e,t,n,r={},i=`float a=exp(-d*d*7.)*smoothstep(1.,.6,d);`){let a=new sl;for(let e in t)a.setAttribute(e,new lc(t[e][0],t[e][1]));t.position||a.setAttribute(`position`,new lc(new Float32Array(e*3),3));let o=Object.keys(t).filter(e=>e!==`position`).map(e=>`attribute ${[``,`float`,`vec2`,`vec3`,`vec4`][t[e][1]]} ${e};`).join(`
`),s=Object.keys(r).map(e=>`uniform ${r[e].value?.isColor||r[e].value?.isVector3?`vec3`:`float`} ${e};`).join(`
`),c=new rm(a,new d1({uniforms:{...r,uPx:f9.uPx,uT:f9.uT},transparent:!0,depthWrite:!1,blending:2,vertexShader:`uniform float uPx,uT;${s}${o}varying vec3 vColor;varying float vA;${p9}
void main(){vec3 pos=position;float size=1.;vColor=vec3(1.);vA=1.;${n}
vec4 mv=modelViewMatrix*vec4(pos,1.);gl_Position=projectionMatrix*mv;float s=size*uPx/max(.05,-mv.z);vA*=min(1.,s*s/2.2);gl_PointSize=clamp(s,1.5,220.);}`,fragmentShader:`varying vec3 vColor;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;${i}gl_FragColor=vec4(vColor*a*vA,1.);}`}));return c.frustumCulled=!1,c}var h9;function g9(e,t,n=1){if(!h9){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);for(let e=0;e<=10;e++){let t=e/10;n.addColorStop(t,`rgba(255,255,255,${(1-t)**3})`)}t.fillStyle=n,t.fillRect(0,0,128,128),h9=new om(e)}let r=new mu(new eu({map:h9,color:new J(e).multiplyScalar(n),blending:2,depthWrite:!1,transparent:!0}));return r.scale.setScalar(t),r}var _9=(e=s9.gold,t=.3)=>new p1({color:e,metalness:1,roughness:t,envMapIntensity:1.25}),eS=(e,t,n=.5,r=160)=>{let i=[];for(let t=0;t<=r;t++)i.push(new K(Math.cos(t/r*6.28319)*e,0,Math.sin(t/r*6.28319)*e));return new dp(new sl().setFromPoints(i),new rp({color:t,transparent:!0,opacity:n,depthWrite:!1}))};function tS(e){let t=l9((e+.3)/2),n=new J;return t<.35?n.setRGB(d9(.62,1,t/.35),d9(.76,.98,t/.35),1):n.setRGB(1,d9(.98,.62,(t-.35)/.65),d9(1,.32,(t-.35)/.65))}var nS=o9,rS=(e,t,n=1)=>{let r=e*Math.PI/180,i=t*Math.PI/180;return new K(Math.cos(i)*Math.cos(r)*n,Math.sin(i)*n,-Math.cos(i)*Math.sin(r)*n)};function iS(e=60,t=1){let n=nS.length/4,r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n);for(let o=0;o<n;o++){let[n,s,c,l]=nS.slice(o*4,o*4+4);rS(n,s,e).toArray(r,o*3);let u=2.512**(-(c-2)*.55);tS(l).multiplyScalar(l9(.35+u*.8,0,2.6)*t).toArray(i,o*3),a[o]=e*.0052*l9(.55+u*.75,.5,2.4)}return m9(n,{position:[r,3],aC:[i,3],aS:[a,1]},`size=aS*(.9+.1*sin(uT*1.7+position.x*9.));vColor=aC;`)}var aS={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},oS=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},sS=new sy(-1,1,1,-1,0,1),cS=new class extends sl{constructor(){super(),this.setAttribute(`position`,new Y([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new Y([0,2,0,0,2,0],2))}},lS=class{constructor(e){this._mesh=new X(cS,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,sS)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},uS=class extends oS{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof d1?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=c1.clone(e.uniforms),this.material=new d1({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new lS(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}},dS=class extends oS{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state,a,o;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0),this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},fS=class extends oS{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},pS=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new G);this._width=n.width,this._height=n.height,t=new ai(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:g}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new uS(aS),this.copyPass.material.blending=0,this.timer=new hy}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}dS!==void 0&&(r instanceof dS?n=!0:r instanceof fS&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new G);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},mS=class extends oS{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new J}render(e,t,n){let r=e.autoClear,i,a;e.autoClear=!1,this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},hS={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new J(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},gS=class e extends oS{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new G(256,256):new G(e.x,e.y),this.clearColor=new J(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ai(i,a,{type:g,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ai(i,a,{type:g,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ai(i,a,{type:g,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=hS;this.highPassUniforms=c1.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new d1({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new G(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=c1.clone(aS.uniforms),this.blendMaterial=new d1({uniforms:this.copyUniforms,vertexShader:aS.vertexShader,fragmentShader:aS.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new J,this._oldClearAlpha=1,this._basic=new rd,this._fsQuad=new lS(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.materialHighPassFilter.dispose(),this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new G(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?t.setRenderTarget(null):t.setRenderTarget(r),this._fsQuad.render(t),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new d1({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new G(.5,.5)},direction:{value:new G(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new d1({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};gS.BlurDirectionX=new G(1,0),gS.BlurDirectionY=new G(0,1);var _S=class extends uo{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new um;e.deleteAttribute(`uv`);let t=new p1({side:1}),n=new p1,r=new oy(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new X(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new mf(e,n,6),o=new to;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new X(e,eC(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new X(e,eC(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new X(e,eC(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new X(e,eC(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new X(e,eC(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new X(e,eC(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function eC(e){return new m1({color:0,emissive:0xffffff,emissiveIntensity:e})}function tC(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new sl;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=nC(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=nC(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function nC(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?h:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new lc(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var rC=K;function iC(){let e=new g_(1,0).attributes.position,t=[],n=[],r=e=>{let n=t.findIndex(t=>t.distanceTo(e)<.001);return n<0&&(t.push(e.clone()),n=t.length-1),n};for(let t=0;t<e.count;t+=3)n.push([0,1,2].map(n=>r(new rC().fromBufferAttribute(e,t+n))));let i=(e,n)=>t[e].clone().lerp(t[n],1/3),a=[];for(let[e,t,r]of n)a.push([i(e,t),i(t,e),i(t,r),i(r,t),i(r,e),i(e,r)]);return t.forEach((e,t)=>{let r=new Set;n.forEach(e=>e.includes(t)&&e.forEach(e=>e!==t&&r.add(e)));let o=e.clone().normalize(),s=new rC(.3,.9,.2).cross(o).normalize(),c=o.clone().cross(s);a.push([...r].map(e=>i(t,e)).sort((e,t)=>Math.atan2(e.dot(c),e.dot(s))-Math.atan2(t.dot(c),t.dot(s))))}),a}function aC(e,t,n,r,i,a=6){let o=[],s=[],c=new rC().subVectors(t,e).normalize();for(let l=0;l<=a;l++){let u=e.clone().lerp(t,l/a).normalize(),d=c.clone().cross(u).normalize().multiplyScalar(r/2);for(let[e,t]of[[1,n+i],[-1,n+i],[-1,n-i],[1,n-i]])o.push(...u.clone().multiplyScalar(t).addScaledVector(d,e).toArray());if(l<a)for(let e=0;e<4;e++){let t=l*4+e,n=l*4+(e+1)%4;s.push(t,n,t+4,n,n+4,t+4)}}let l=new sl;l.setAttribute(`position`,new Y(o,3)),l.setIndex(s);let u=l.toNonIndexed();return u.computeVertexNormals(),u}function oC(e,t){let n=e.reduce((e,t)=>e.add(t),new rC).divideScalar(e.length),r=[],i=e=>e.clone().normalize().multiplyScalar(t).toArray();e.forEach((t,a)=>{let o=e[(a+1)%e.length];for(let e=0;e<3;e++){let a=n.clone().lerp(t,e/3),s=n.clone().lerp(o,e/3),c=n.clone().lerp(t,(e+1)/3),l=n.clone().lerp(o,(e+1)/3);r.push(...i(a),...i(c),...i(l),...i(a),...i(l),...i(s))}});let a=new sl;return a.setAttribute(`position`,new Y(r,3)),a.computeVertexNormals(),a}function sC(e=1.5){let t=new no,n=_9(s9.gold,.27),r=new p1({color:`#1f4fb5`,metalness:.55,roughness:.36,side:2,envMapIntensity:1.1}),i=new d1({uniforms:{uA:{value:.075},uT:f9.uT},transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`attribute float k;varying float vK;varying vec3 vP;void main(){vK=k;vP=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float uA,uT;varying float vK;varying vec3 vP;${p9}void main(){float a=pow(clamp(1.-vK,0.,1.),2.4)*uA*(.55+.9*vn(vP*2.2+uT*.25));gl_FragColor=vec4(vec3(1.,.72,.34)*a,1.);}`}),a=Math.tan(56*Math.PI/180),o=[];for(let s of iC()){let c=s.length,l=s.reduce((e,t)=>e.add(t),new rC).divideScalar(c),u=l.clone().normalize(),d=s.map((e,t)=>e.clone().lerp(s[(t+1)%c],.5)),f=1/(Math.cos(Math.PI/c)+Math.sin(Math.PI/c)*a),p=d[0].distanceTo(l),m=s.map((e,t)=>{let n=s[(t+1)%c];return l.clone().addScaledVector(n.clone().sub(l).normalize(),p*f)}),h=[],g=e=>l.clone().lerp(e,.985);s.forEach((t,n)=>h.push(aC(g(t),g(s[(n+1)%c]),e,.03,.034)));for(let t=0;t<c;t++)h.push(aC(g(d[t]),m[t],e,.034,.028)),h.push(aC(m[t],g(d[(t+1)%c]),e,.034,.028)),h.push(aC(m[t],m[(t+2)%c],e,.02,.02));let _=s.map((t,n)=>oC([g(d[n]),g(s[(n+1)%c]),g(d[(n+1)%c]),m[n]],e-.012)),v=new no;v.add(new X(tC(h),n),new X(tC(_),r));let y=[];for(let e=0;e<c;e++)y.push(d[e],m[e]);let b=[],x=[];y.forEach((t,n)=>{let r=y[(n+1)%y.length],i=t.clone().normalize(),a=r.clone().normalize(),o=[[i,e],[a,e],[a,e*1.75],[i,e],[a,e*1.75],[i,e*1.75]];for(let[t,n]of o)b.push(...t.clone().multiplyScalar(n).toArray()),x.push(+(n>e))});let S=new sl;S.setAttribute(`position`,new Y(b,3)),S.setAttribute(`k`,new Y(x,1));let C=new X(S,i);v.add(C),v.userData={dir:u,spin:new rC($()-.5,$()-.5,$()-.5).normalize(),rate:.6+$()*1.6,delay:(1-u.y)*.16+$()*.12},o.push(v),t.add(v)}let s=new X(new n1(e*.55,48,32),new d1({uniforms:{uT:f9.uT,uA:{value:1}},vertexShader:`varying vec3 vP,vN,vV;void main(){vP=position;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float uT,uA;varying vec3 vP,vN,vV;${p9}void main(){float f=fbm(vP*3.+vec3(0,uT*.15,uT*.1));float r=dot(normalize(vN),normalize(vV));vec3 c=mix(vec3(1.,.36,.08),vec3(1.,.86,.55),smoothstep(.3,.75,f));gl_FragColor=vec4(c*(.35+.9*r*r)*uA*.95,1.);}`})),c=g9(`#ff9d38`,e*4.2,.2);t.add(s,c);let l=new oy(`#ffb860`,7,0,1.6);return t.add(l),{group:t,open:e=>{for(let t of o){let n=t.userData,r=l9((e-n.delay)/.72),i=r*r*(3-2*r);t.position.copy(n.dir).multiplyScalar(i*3.1+r*r*1.6),t.quaternion.setFromAxisAngle(n.spin,i*n.rate),t.children[2].visible=r<.55,t.visible=r<.999,t.scale.setScalar(1-r*.25)}i.uniforms.uA.value=.075*(1-e),s.scale.setScalar(1-u9(.05,.7,e)*.93),s.material.uniforms.uA.value=1+e*1.6},halo:c,light:l,core:s}}var cC=e=>{let t=new ly(`#cfe0ff`,1.6);t.position.set(-3,4,5),e.add(t)};function lC(e=!1){let t=new uo,n=new no;t.add(n),cC(t);let r=sC();return n.add(r.group),{scene:t,pivot:n,env:.42,cam:e?[0,.5,5.2]:[0,.35,6.3],bloom:.22,update({t,p:n}){r.group.rotation.set(.18,t*.11,.08),e&&(r.group.rotation.y+=n*.8),r.light.intensity=7+Math.sin(t*1.3)}}}function uC(){let e=new uo,t=new no;e.add(t),cC(e);let n=sC();t.add(n.group);let r=c9?9e3:18e3,i=new Float32Array(r*3),a=new Float32Array(r);for(let e=0;e<r;e++){let t=$()*2-1,n=$()*6.2832,r=Math.sqrt(1-t*t);i.set([r*Math.cos(n),t,r*Math.sin(n)],e*3),a[e]=$()}let o={uO:{value:0}};t.add(m9(r,{aD:[i,3],aS:[a,1]},`float o=max(0.,uO-aS*.18);float r=pow(aS,.6)*o*7.+.05;vec3 q=aD*r;q+=(vec3(vn(aD*3.+uT*.1),vn(aD*3.+9.+uT*.1),vn(aD*3.+19.))-.5)*r*.55;pos=q;size=.03+.035*fract(aS*57.);
   vec3 hot=vec3(1.,.93,.8),mid=vec3(1.,.62,.22),cool=vec3(.35,.55,1.);float k=r/6.;vColor=mix(mix(hot,mid,smoothstep(0.,.35,k)),cool,smoothstep(.35,.95,k))*.5;vA=smoothstep(.04,.2,o);`,o));let s=0;return{scene:e,pivot:t,env:.42,cam:[0,.4,7.6],bloom:.3,update({t:e,p:t,dt:r}){let i=u9(.2,.85,t);s+=(i-s)*Math.min(1,r*3),n.group.rotation.set(.18,e*.09,.08),n.open(s),o.uO.value=s,n.halo.material.opacity=1-s*.5}}}var dC=JSON.parse(`[[[31.0,42.3],[17.4,35.6],[9.8,30.9],[2.1,29.1]],[[14.3,23.4],[11.8,24.3],[9.6,29.3],[9.8,30.9],[9.2,33.7],[-5.5,43.3],[-14.5,42.3]],[[-5.5,43.3],[-4.9,44.3],[-5.6,46.5]],[[17.4,35.6],[14.2,38.5],[12.5,41.1],[17.4,47.2],[24.5,48.6]],[[-4.9,44.3],[-3.5,46.4]],[[142.3,-36.0],[156.8,-31.1],[164.2,-37.1]],[[-138.0,-79.0],[-114.9,-78.7],[-109.2,-77.5],[-111.6,-78.9]],[[-48.1,-9.5],[-46.8,-9.0],[-37.1,-5.6],[-28.6,-0.3],[-24.6,-1.4],[-22.8,-0.0],[-21.2,-0.1],[-16.8,-7.6],[-10.5,-9.2],[-12.6,-21.2]],[[-37.1,-5.6],[-28.4,-13.9]],[[-28.6,-0.3],[-25.8,-7.8]],[[-22.8,-0.0],[-23.7,1.4]],[[-9.3,-20.1],[-10.5,-9.2],[-4.6,-17.8]],[[-63.4,10.6],[-62.3,8.9],[-61.2,6.4],[-57.2,-0.8],[-61.9,1.0],[-68.6,3.1],[-73.6,13.9],[-62.3,8.9],[-68.6,3.1],[-73.4,-4.9]],[[-98.7,-56.4],[-97.2,-60.7],[-107.6,-59.0],[-105.3,-56.0],[-105.1,-53.2],[-97.0,-49.9],[-98.7,-55.5]],[[42.5,27.3],[31.8,23.5],[28.7,20.8],[28.4,19.3]],[[89.9,44.9],[79.2,46.0],[76.6,41.2],[74.2,33.2],[81.6,28.6],[89.9,37.2],[89.9,44.9],[89.9,54.3],[79.2,46.0],[75.5,43.8],[75.6,41.1]],[[-153.2,17.5],[-151.3,18.4],[-146.1,19.2],[-142.0,30.4],[-142.0,38.3],[-134.5,40.4],[-131.1,33.3],[-138.8,27.1],[-146.1,19.2],[-139.7,13.7]],[[-142.0,38.3],[-145.9,46.1],[-146.6,51.8],[-143.7,51.9],[-145.9,46.1]],[[67.7,-45.0],[70.1,-41.9],[70.5,-37.1],[76.1,-35.5]],[[74.3,53.8],[75.9,60.4],[73.5,66.3],[57.6,71.3],[57.4,65.5],[52.3,59.9]],[[73.5,66.3],[94.7,69.3],[105.0,77.0]],[[134.6,11.9],[131.2,18.2],[130.8,21.5],[131.7,28.8]],[[131.2,18.2],[124.1,9.2]],[[-166.0,38.3],[-171.6,41.4]],[[95.7,-18.0],[101.3,-16.7],[105.8,-23.8],[107.1,-26.4],[105.4,-27.9],[104.7,-29.0],[95.1,-30.1]],[[111.0,-29.3],[107.1,-26.4]],[[101.3,-16.7],[104.0,-17.1],[105.9,-15.6],[103.5,-12.0],[104.0,-17.1]],[[114.8,5.2],[111.8,8.3]],[[-55.6,-12.5],[-54.7,-14.8],[-52.8,-17.8],[-48.5,-25.3],[-47.0,-26.9],[-38.3,-22.4],[-33.2,-16.1],[-35.0,-16.7],[-39.4,-16.8],[-43.5,-17.2],[-55.6,-12.5]],[[99.4,-43.2],[96.0,-52.7],[138.3,-69.7],[153.4,-70.0],[160.7,-64.4],[158.0,-61.7],[154.3,-61.3],[139.3,-59.3],[125.6,-59.5],[119.2,-53.0],[122.4,-47.3],[131.2,-54.7],[139.3,-59.3]],[[160.7,-64.4],[166.6,-62.4],[167.1,-61.9],[168.2,-60.3],[167.1,-59.0],[163.4,-58.9],[158.0,-61.7]],[[28.6,63.7],[21.5,60.2],[14.2,60.7],[10.1,56.5],[2.3,59.1]],[[170.3,-54.5],[-177.9,-50.7],[-173.0,-50.2],[-169.6,-49.0],[-155.0,-53.5],[-151.1,-47.3],[-152.6,-42.5],[-152.6,-41.7],[-148.3,-36.4],[-141.1,-42.2],[-135.2,-42.1]],[[-152.6,-41.7],[-159.9,-36.7]],[[-140.1,-60.8],[-155.0,-53.5],[-149.0,-60.4]],[[-173.0,-50.2],[-177.1,-52.4],[172.9,-59.4]],[[-52.6,63.0],[-48.7,61.8],[-40.4,62.6],[-34.1,58.8],[-26.2,57.0],[-27.3,58.2],[-22.7,58.4],[-17.6,66.2],[-5.2,77.6],[-37.8,70.6],[-40.4,62.6]],[[-37.8,70.6],[-17.6,66.2]],[[40.8,3.2],[39.0,5.6],[37.0,8.5],[41.2,10.1],[44.9,8.9],[45.6,4.1],[40.8,3.2],[39.9,0.3],[34.8,-3.0],[27.9,-10.3],[26.0,-15.9],[10.9,-18.0],[4.9,-8.8],[17.1,-10.2],[21.0,-8.2],[27.9,-10.3]],[[124.6,-76.9],[158.9,-78.6],[161.3,-80.5],[-175.4,-79.3],[179.9,-78.2],[158.9,-78.6]],[[-130.6,-58.8],[-139.4,-65.0],[-129.2,-59.3]],[[95.5,-33.4],[87.7,-35.8],[84.9,-34.1],[82.8,-35.5]],[[87.7,-35.8],[89.8,-42.8]],[[-162.5,17.5],[-162.0,27.9],[-173.3,28.3]],[[-75.3,-37.1],[-73.4,-37.1],[-72.6,-37.9],[-72.5,-39.3],[-72.9,-40.5],[-74.2,-42.1],[-77.6,-43.4],[-81.6,-42.3]],[[-126.8,31.4],[-128.0,29.1],[-126.3,26.7],[-124.3,26.3],[-122.6,26.1],[-120.6,26.9],[-119.6,29.9]],[[-177.9,-24.7],[-177.5,-22.6],[-176.0,-17.5],[-172.5,-16.5],[-171.4,-23.4],[-177.5,-22.6]],[[174.2,-9.8],[171.2,-10.9],[169.8,-14.8],[164.9,-18.3],[167.9,-22.8],[170.8,-18.8],[171.2,-17.7],[176.2,-18.4],[179.0,-17.2]],[[169.8,-14.8],[171.2,-17.7]],[[-168.1,-59.7],[-176.2,-58.7]],[[-173.4,-63.1],[-172.2,-57.1]],[[-41.8,30.2],[-48.4,34.0],[-54.4,40.3],[-63.8,45.1],[-67.6,51.7],[-70.7,53.4]],[[-49.6,45.3],[-54.4,40.3],[-60.9,35.1],[-67.3,28.0]],[[-51.7,11.3],[-50.6,14.6],[-50.1,15.9],[-48.3,16.1],[-49.1,15.1],[-50.6,14.6]],[[64.0,-51.5],[68.5,-55.0],[83.4,-62.5],[86.2,-65.7],[88.5,-63.1],[83.4,-62.5],[76.4,-57.5],[68.5,-55.0]],[[-91.6,56.9],[-90.8,51.5],[-97.4,52.3],[-96.9,55.2],[-91.6,56.9],[-71.9,67.7],[-84.8,71.3],[-102.8,65.7],[-114.0,61.5],[-119.5,58.6],[-128.8,59.0],[-148.9,64.4],[-171.6,69.8],[172.9,69.3]],[[-84.8,71.3],[-84.7,72.7]],[[-71.9,67.7],[-63.0,70.3]],[[-41.0,5.2],[-41.4,10.0],[-42.4,10.1]],[[77.0,-5.1],[71.4,-3.3],[69.1,-3.4],[63.0,-6.8],[59.5,-13.5],[56.5,-12.1],[55.8,-9.8],[53.2,-9.5],[44.1,-8.9],[41.0,-13.9],[41.3,-18.6],[45.6,-23.6],[49.9,-21.8],[53.4,-21.6],[56.7,-23.2],[68.9,-30.6],[66.0,-34.0],[64.5,-33.8],[57.4,-36.2],[54.3,-40.3],[50.0,-43.1],[44.6,-40.3],[40.2,-39.9],[36.7,-47.7],[34.1,-51.5],[29.0,-51.6],[24.4,-57.2]],[[48.0,-29.0],[42.3,-32.4],[31.1,-29.3]],[[93.7,22.5],[95.7,22.5],[101.0,25.1],[107.8,30.2],[113.6,31.9],[116.3,28.0],[114.0,26.9],[110.0,22.0],[106.0,20.6],[99.4,16.4],[101.3,12.9]],[[110.0,22.0],[109.5,16.5]],[[-14.8,-52.8],[-17.9,-51.3],[-19.3,-46.9],[-22.6,-43.7],[-27.9,-47.0],[-19.3,-46.9]],[[-22.7,-43.5],[-26.1,-41.3],[-28.5,-39.5],[-31.5,-37.4]],[[-114.5,19.2],[-112.4,21.5],[-109.7,31.6],[-109.3,38.9],[-111.5,42.4],[-115.1,46.3],[-117.8,44.9],[-121.8,42.5]],[[-109.7,31.6],[-104.9,30.9]],[[-109.3,38.9],[-101.2,36.8]],[[-90.9,37.3],[-99.1,37.1],[-101.2,36.8],[-104.9,30.9],[-101.2,24.8],[-93.4,27.7],[-90.6,29.2],[-88.1,28.8]],[[-101.3,14.4],[-112.4,21.5]],[[63.5,-42.3],[40.6,-50.8],[39.4,-52.5],[40.2,-54.5],[45.9,-59.7],[44.7,-64.1]],[[131.7,6.4],[132.1,5.8],[130.8,3.4],[129.7,3.3],[129.4,5.7],[131.7,6.4],[133.8,5.9],[138.6,2.3],[145.0,-1.1],[141.9,-8.7],[147.9,-14.8],[152.6,-12.4],[156.5,-16.8],[162.4,-16.2],[173.3,-31.9],[178.2,-33.9],[-160.3,-23.2],[-148.4,-26.7],[-137.4,-28.0]],[[6.4,-77.3],[56.8,-74.2],[39.9,-68.3],[35.4,-68.7],[28.7,-67.6],[29.7,-61.6]],[[-50.6,-47.3],[-49.0,-51.9],[-46.3,-58.5],[-30.5,-55.0],[-40.0,-53.4],[-50.6,-47.3]],[[-24.1,52.2],[-22.2,50.3],[-22.6,47.7],[-24.7,46.5],[-22.4,43.1],[-19.9,44.3],[-22.6,47.7],[-23.9,49.5],[-24.1,52.2]],[[-22.4,43.1],[-26.5,39.7],[-26.0,37.7]],[[152.1,12.0],[151.8,16.8],[155.0,19.8],[168.5,20.5],[177.3,14.6],[168.6,15.4],[152.1,12.0]],[[155.0,19.8],[154.2,23.4],[148.2,26.0],[146.5,23.8]],[[151.9,35.2],[156.5,33.8],[163.3,34.2],[157.0,36.7],[151.9,35.2],[143.6,36.4]],[[91.5,-14.9],[89.1,-14.2],[86.7,-14.8],[83.2,-17.8],[78.2,-16.2],[76.4,-22.4],[82.1,-20.8],[86.1,-22.4],[87.8,-20.9]],[[78.3,-12.9],[78.2,-16.2],[79.9,-13.2]],[[-134.0,-25.3],[-137.3,-16.0],[-130.7,-9.4],[-126.1,-14.8],[-125.7,-28.1],[-125.3,-29.8]],[[-137.3,-16.0],[-126.1,-14.8]],[[-122.3,-33.6],[-125.1,-34.4],[-129.5,-36.3],[-129.7,-40.6],[-135.4,-43.1],[-139.5,-47.4],[-131.9,-52.1],[-130.4,-47.9],[-129.3,-44.7],[-126.2,-41.2],[-120.0,-38.4],[-118.4,-36.8]],[[-129.7,-40.6],[-126.2,-41.2]],[[94.9,59.0],[104.3,58.4],[111.7,49.2],[125.7,43.2],[135.2,41.8],[139.7,36.8],[140.3,34.4]],[[-78.8,37.6],[-78.9,39.6],[-80.8,38.8],[-78.8,37.6],[-76.4,36.9],[-75.3,32.7],[-77.5,33.4],[-78.8,37.6]],[[92.6,-74.8],[83.0,-76.3],[73.8,-74.9],[75.7,-71.3]],[[-47.5,-33.8],[-47.9,-44.0],[-39.8,-40.8],[-40.5,-32.2],[-44.7,-32.3],[-47.5,-33.8]],[[115.3,-9.6],[122.1,-3.0],[108.0,-0.5],[97.2,-7.0],[93.7,-6.3]],[[108.0,-0.5],[102.0,2.4],[95.9,4.6],[98.2,7.3],[100.2,9.9]],[[176.4,-66.7],[-175.6,-68.0],[-170.7,-69.1],[-168.4,-68.1],[-164.4,-71.5],[-171.9,-72.1],[-170.7,-69.1]],[[-118.4,-45.2],[-113.2,-47.6],[-115.0,-50.2],[-119.2,-49.2],[-118.4,-45.2]],[[-143.3,-83.7],[-18.5,-81.4],[-34.6,-77.4],[-143.3,-83.7]],[[-90.2,-9.8],[-93.0,2.7],[-94.1,4.6],[-96.3,12.6],[-105.6,9.4],[-112.3,2.0],[-116.4,-3.7],[-115.4,-4.7],[-110.7,-10.6],[-102.4,-15.7]],[[-105.6,9.4],[-110.7,-10.6],[-112.2,-16.6],[-113.2,-18.5],[-114.0,-20.0],[-113.6,-23.4]],[[-94.1,4.6],[-102.4,-15.7],[-99.5,-25.0],[-98.2,-29.9]],[[91.9,14.8],[88.6,20.3],[91.0,20.1],[93.0,14.2],[90.6,9.6],[88.8,7.4],[81.3,6.3],[73.7,10.2]],[[74.6,1.7],[73.6,2.4],[72.8,5.6],[72.5,7.0],[72.7,8.9],[73.7,10.2],[74.1,13.5],[76.1,15.4],[77.4,15.6]],[[78.6,-8.2],[81.1,-2.4],[83.0,-0.3],[81.3,6.3],[83.8,9.9],[88.8,7.4],[85.2,-1.9],[86.9,-9.7]],[[85.2,-1.9],[84.1,-1.2],[83.0,-0.3]],[[-53.6,-56.7],[-48.8,-66.2],[-57.8,-66.2],[-76.9,-62.2],[-84.2,-61.5],[-87.9,-63.7],[-93.6,-64.7],[-79.2,-71.4],[-59.9,-72.9],[-48.8,-66.2],[-38.4,-65.4]],[[-27.5,33.2],[-19.2,30.2],[-14.1,28.1],[2.1,29.1],[3.3,15.2],[-13.8,15.2],[-18.3,12.2],[-19.6,10.8],[-27.5,6.2],[-34.0,9.9]],[[-13.8,15.2],[-14.1,28.1],[-17.5,24.6],[-18.4,23.6],[-28.2,25.3],[-33.8,25.6]],[[56.1,32.3],[58.5,31.9],[59.7,35.8],[59.5,40.0],[56.3,42.6],[55.7,47.8],[54.1,48.2],[51.1,49.9],[46.2,53.5],[42.7,55.9],[43.6,52.8],[47.3,49.6],[47.4,44.9],[47.0,41.0],[47.8,39.6],[46.3,38.8],[44.7,39.7],[44.9,41.0],[47.0,41.0]],[[61.6,50.4],[63.7,48.4],[62.2,47.7],[55.7,47.8]],[[47.3,49.6],[41.0,49.2],[25.9,50.7]],[[6.6,-42.3],[16.5,-46.7],[22.1,-43.3],[22.8,-49.1],[17.1,-55.2],[16.5,-46.7],[2.4,-45.7],[6.6,-42.3]],[[102.0,-61.9],[87.5,-56.2],[86.8,-51.1]],[[18.4,24.6],[17.9,30.1],[19.9,27.3],[18.4,24.6],[17.9,21.0],[22.9,15.3],[26.3,9.2],[30.5,2.8],[28.4,3.2],[25.4,5.5],[22.5,6.1],[18.4,7.6],[15.7,7.9],[12.2,7.6],[-0.2,6.9],[-5.0,5.6],[-8.0,6.4],[-9.9,5.4],[-10.7,3.3],[-8.3,1.3],[-4.5,1.8],[-3.4,3.5],[-5.0,5.6]],[[-10.7,3.3],[-14.0,3.8]],[[-19.8,-27.0],[-15.6,-29.6],[-16.0,-32.5],[-16.9,-32.9],[-22.1,-32.3],[-27.9,-33.0],[-33.8,-33.0],[-33.1,-30.9],[-27.9,-33.0],[-19.8,-27.0]],[[99.4,-43.2],[109.3,-37.1],[113.8,-28.4],[114.7,-26.8],[117.3,-24.9],[119.2,-22.9],[121.9,-24.3],[120.9,-40.0],[122.4,-47.3]],[[117.3,-24.9],[117.0,-25.9],[116.0,-29.0],[113.8,-28.4]],[[120.9,-40.0],[130.0,-35.3],[130.9,-33.2],[132.6,-27.7]],[[63.6,-62.5],[64.1,-59.3],[59.7,-61.4],[56.0,-64.8],[63.6,-62.5]],[[-65.0,18.0],[-63.2,18.5],[-60.3,19.5]],[[-64.7,17.5],[-63.2,18.5]],[[-85.6,-36.8],[-84.0,-34.4],[-84.8,-29.8],[-83.0,-25.4],[-86.6,-21.1]],[[-69.3,-44.5],[-69.0,-40.6],[-74.3,-29.9],[-78.6,-27.0],[-83.0,-25.4]],[[-61.2,-41.9],[-60.1,-35.3],[-61.0,-26.3],[-65.8,-24.9],[-68.7,-24.5],[-71.1,-25.3],[-76.2,-26.3],[-78.6,-27.0],[-84.8,-29.8],[-88.5,-30.4],[-84.0,-34.4],[-74.3,-29.9],[-73.3,-27.7],[-76.2,-26.3],[-73.8,-21.7],[-72.6,-21.0],[-70.6,-19.0],[-69.6,-17.8],[-69.6,-16.0]],[[-73.8,-21.7],[-75.6,-21.1],[-76.5,-22.7],[-76.2,-26.3]],[[-120.3,-26.1],[-119.9,-22.6],[-118.6,-19.8]],[[-119.9,-22.6],[-114.7,-25.6],[-112.6,-26.4],[-111.0,-28.2],[-107.5,-34.3],[-107.0,-38.0],[-106.4,-42.4],[-102.0,-43.2],[-95.7,-43.0],[-93.1,-40.1],[-94.4,-39.0],[-96.6,-37.1]],[[14.7,-29.4],[-2.8,-28.1],[-10.3,-32.5],[-6.8,-37.8]],[[-81.2,-8.2],[-78.2,-4.7],[-79.4,-9.1],[-82.7,-14.6],[-81.2,-8.2]],[[-123.5,15.4],[-124.6,19.7],[-122.8,18.1],[-120.9,15.7],[-123.5,15.4],[-126.3,10.5],[-123.9,6.4],[-122.3,4.5],[-116.4,-3.7]],[[-102.4,-15.7],[-95.6,-15.4],[-90.2,-9.8],[-89.2,-8.2],[-84.7,-2.9],[-75.9,4.2]],[[152.0,-0.4],[148.1,-8.1],[157.4,-2.7],[157.6,-0.6]],[[84.4,21.1],[69.0,16.5],[67.2,15.9],[64.9,15.6],[65.7,17.5],[67.2,19.2],[81.6,28.6]],[[64.9,15.6],[60.2,12.5],[51.8,9.7],[60.8,6.0]],[[51.8,9.7],[51.2,9.0],[54.2,0.4]],[[-87.2,-46.0],[-83.3,-46.0],[-82.8,-49.1]],[[28.3,29.6],[32.4,35.0],[34.3,33.8],[28.3,29.6]],[[-107.8,-69.0],[-121.2,-63.4],[-130.3,-68.7],[-107.8,-69.0]],[[-25.4,-60.3],[-10.6,-58.2],[7.9,-63.0],[5.0,-64.9],[-0.0,-65.6],[-23.2,-65.0],[-25.4,-60.3]],[[-176.1,57.0],[165.9,61.8],[165.5,56.4],[178.5,53.7],[-176.1,57.0],[-166.5,56.0],[-159.0,54.9],[-153.1,49.3]],[[178.5,53.7],[176.5,47.8],[169.6,33.1],[169.5,31.5]],[[176.5,47.8],[167.4,44.5],[155.6,41.5]],[[167.4,44.5],[154.3,42.9]],[[165.9,61.8],[142.9,63.1],[127.6,60.7],[147.7,59.0],[165.5,56.4]],[[165.5,56.4],[148.0,54.1],[143.2,51.7],[134.8,48.0]],[[135.9,47.2],[143.2,51.7]],[[-124.0,77.8],[-115.6,75.8],[-129.8,71.8],[-137.3,74.2],[-124.0,77.8],[-108.5,82.0],[-96.9,86.6],[38.0,89.3]],[[131.2,-54.7],[140.5,-55.0],[149.2,-54.6],[161.7,-49.4],[153.7,-42.1],[142.7,-40.5],[137.0,-43.4],[122.4,-47.3]],[[176.5,6.5],[177.7,1.8],[-175.0,-0.7],[-169.6,-1.4],[-162.5,-5.5],[-158.7,-11.2],[-146.0,-6.0],[-139.2,-5.7]],[[-164.5,11.0],[-166.1,3.4],[-169.6,-1.4]],[[-162.5,-5.5],[-156.3,-0.6],[-149.6,1.5],[-138.4,1.9]],[[135.6,-66.4],[126.4,-66.1],[122.0,-68.6],[109.2,-68.0],[107.2,-70.5],[122.0,-68.6],[135.6,-66.4]],[[-70.9,21.4],[-67.8,24.7],[-61.6,24.1],[-59.7,27.8],[-56.1,27.8]]]`),fC=()=>{let e=new uo,t=new no;return e.add(t),{scene:e,pivot:t}},pC=()=>({...fC(),cam:[0,0,6],bloom:0,blank:!0,update(){}});function mC(){let{scene:e,pivot:t}=fC(),n=c9?7e3:12e3,r=document.createElement(`canvas`);r.width=640,r.height=512;let i=r.getContext(`2d`,{willReadFrequently:!0});i.fillStyle=`#fff`,i.font=`330px "Amiri Quran"`,i.textAlign=`center`,i.textBaseline=`middle`,i.direction=`rtl`,i.fillText(`كُن`,320,235);let a=i.getImageData(0,0,640,512).data,o=[],s=1e9,c=0,l=1e9,u=0;for(let e=0;e<512;e+=1)for(let t=0;t<640;t+=1)a[(e*640+t)*4+3]>128&&(o.push([t,e]),s=Math.min(s,t),c=Math.max(c,t),l=Math.min(l,e),u=Math.max(u,e));let d=new Float32Array(n*3),f=new Float32Array(n*3),p=new Float32Array(n),m=3.7/Math.max(c-s,u-l,1);for(let e=0;e<n;e++){let t=o.length?o[Math.floor($()*o.length)]:[320,256];d.set([(t[0]+$()-(s+c)/2)*m,-(t[1]+$()-(l+u)/2)*m,($()-.5)*.22],e*3);let n=$()*2-1,r=$()*6.283,i=Math.sqrt(1-n*n),a=4+$()*5;f.set([i*Math.cos(r)*a,n*a,i*Math.sin(r)*a],e*3),p[e]=$()}let h={uG:{value:0},uC:{value:0}};t.add(m9(n,{aW:[d,3],aD:[f,3],aS:[p,1]},`float g=smoothstep(aS*.45,aS*.45+.55,uG);vec3 w=aW+(vec3(vn(aW*3.+uT*.35),vn(aW*3.+31.+uT*.35),vn(aW*3.+77.))-.5)*.07;float an=(1.-g)*2.4;vec3 far=aD;far.xz=mat2(cos(an),-sin(an),sin(an),cos(an))*far.xz;
   pos=mix(far,w,g)*(1.-smoothstep(aS*.3,1.,uC));size=.026+.024*aS;vColor=mix(vec3(.45,.6,1.),vec3(1.,.7,.3),g)*.5;vA=smoothstep(.0,.35,g)*(1.-.75*uC);`,h));let g=g9(`#ffe2ad`,1,1.6);t.add(g);let _=0;return{scene:e,pivot:t,cam:[0,0,6.6],bloom:.3,swing:.35,enter(){_=0},update({p:e,dt:t,t:n}){_+=t*.42,h.uG.value=l9(_),h.uC.value=u9(.74,.97,e),g.material.opacity=u9(.8,.97,e),g.scale.setScalar(.5+.6*u9(.8,1,e)+Math.sin(n*5)*.04)}}}function hC(e){let t=new uy,n=new e1(1,1);t.index=n.index,t.attributes.position=n.attributes.position,t.attributes.uv=n.attributes.uv;let r=new Float32Array(e*3),i=new Float32Array(e*4),a=new Float32Array(e*4),o=new ea,s=new ir;for(let t=0;t<e;t++){let e=$()*2-1,n=$()*6.283,c=Math.sqrt(1-e*e),l=t?Math.cbrt($())*3.4:0;r.set([c*Math.cos(n)*l,e*l,c*Math.sin(n)*l],t*3),s.setFromEuler(o.set($()*6,$()*6,$()*6)),i.set([s.x,s.y,s.z,s.w],t*4),a.set([t?.2+$()*.22:.5,$(),+($()<.3),$()*6],t*4)}t.setAttribute(`aO`,new of(r,3)),t.setAttribute(`aQ`,new of(i,4)),t.setAttribute(`aM`,new of(a,4)),t.instanceCount=e;let c={uS:{value:1},uH:{value:0},uT:f9.uT},l=new X(t,new d1({uniforms:c,transparent:!0,depthWrite:!1,side:2,blending:2,vertexShader:`attribute vec3 aO;attribute vec4 aQ,aM;uniform float uS,uT;varying vec2 vU;varying vec4 vM;varying float vF;vec3 rot(vec3 v,vec4 q){return v+2.*cross(q.xyz,cross(q.xyz,v)+q.w*v);}
void main(){vU=uv*2.-1.;vM=aM;float an=uT*.12+aM.w;vec3 l=position*aM.x*mix(.35,1.,smoothstep(.02,.35,uS));l.xy=mat2(cos(an),sin(an),-sin(an),cos(an))*l.xy;vec3 w=aO*uS+rot(l,aQ);vec4 mv=modelViewMatrix*vec4(w,1.);vF=smoothstep(13.,3.,-mv.z);gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float uH;varying vec2 vU;varying vec4 vM;varying float vF;void main(){float r=length(vU);if(r>1.)discard;float th=atan(vU.y,vU.x);float arm=pow(.5+.5*cos(2.*th-log(r+.05)*5.),2.);float disc=exp(-r*3.6)*(.35+arm*1.4),core=exp(-r*r*46.)*1.5;float el=exp(-r*5.)*1.3;
float b=mix(disc+core,el,vM.z)*smoothstep(1.,.6,r);vec3 c=mix(mix(vec3(.5,.68,1.),vec3(1.,.78,.5),vM.y),vec3(1.,.82,.58),vM.z);c=mix(c,vec3(1.,.86,.62),core*.5);c=mix(c,vec3(1.,.5,.16)*1.8,uH);gl_FragColor=vec4(c*b*(.35+.85*vF),1.);}`}));return l.frustumCulled=!1,{mesh:l,u:c}}function gC(){let e=[],t=1.15;for(let n=-3;n<=3;n++)for(let r=-3;r<=3;r++)for(let i of[0,1,2])for(let a=-3;a<3;a++){let o=[0,0,0],s=[0,0,0];o[i]=a*t,s[i]=(a+1)*t,o[(i+1)%3]=s[(i+1)%3]=n*t,o[(i+2)%3]=s[(i+2)%3]=r*t,e.push(...o,...s)}let n=new sl;return n.setAttribute(`position`,new Y(e,3)),new hp(n,new rp({color:`#6f8fd0`,transparent:!0,opacity:.06,depthWrite:!1,blending:2}))}function _C(){let{scene:e,pivot:t}=fC(),n=hC(c9?420:760),r=gC();t.add(n.mesh,r);let i=.3;return{scene:e,pivot:t,cam:[0,.8,8.6],bloom:.2,update({p:e,t:a,dt:o}){i+=(d9(.3,1.5,u9(.08,.95,e))-i)*Math.min(1,o*3),n.u.uS.value=i,r.scale.setScalar(i),t.userData.spin=a*.03}}}var ew=(()=>{let e=[],t=0,n=1e-6;t=14.51*n*n/(2*Math.sqrt(92e-6));for(let r=1;r<=3e3;r++){let i=1e-6*1e6**(r/3e3),a=(i+n)/2;t+=14.51*(i-n)/(a*Math.sqrt(.315/a**3+92e-6/a**4+.6849080000000001)),e.push([t,i]),n=i}return e})(),tw=ew.at(-1)[0],nw=e=>{let t=0,n=ew.length-1;for(;n-t>1;){let r=t+n>>1;ew[r][0]<e?t=r:n=r}let[r,i]=ew[t],[a,o]=ew[n];return i+(o-i)*l9((e-r)/(a-r))};function rw(){let{scene:e,pivot:t}=fC(),n=hC(c9?420:760),r=gC(),i=g9(`#ffb35c`,1,1.5),a=g9(`#fff1d6`,1,1.6);t.add(n.mesh,r,i,a);let o={u:1},s=1,c=e=>document.getElementById(e),l=()=>{let e=38e-5+(tw-38e-5)*o.u**3,t=nw(e),n=2.725/t-273.15,r=1/t;o.a=t,c(`uA`).textContent=e>=1?e.toFixed(1)+` billion`:e>=.001?Math.round(e*1e3).toLocaleString(`en`)+` million`:`380,000`,c(`uD`).textContent=r<1.005?`as today`:r<10?r.toFixed(1)+`× closer`:Math.round(r).toLocaleString(`en`)+`× closer`,c(`uT`).textContent=(n<0?`−`:``)+(Math.abs(n)>1e3?Math.round(Math.abs(n)/100)*100:Math.round(Math.abs(n))).toLocaleString(`en`)+` °C`},u=c(`age`);return u.addEventListener(`input`,()=>{o.u=u.value/1e3,l()}),l(),{scene:e,pivot:t,cam:[0,.8,8.6],bloom:.25,update({t:e,dt:c}){s+=(o.a**.42-s)*Math.min(1,c*6);let l=s*1.12;n.u.uS.value=l,r.scale.setScalar(l);let u=1-u9(.06,.5,s);n.u.uH.value=u,i.material.opacity=u,i.scale.setScalar(1.2+5*u),a.material.opacity=u*u,a.scale.setScalar(.6+1.6*u),t.userData.spin=e*.03}}}function iw(){let{scene:e,pivot:t}=fC(),n=document.createElement(`canvas`);n.width=n.height=256;let r=n.getContext(`2d`),i=r.createImageData(256,256),a=Array.from({length:5},(e,t)=>{let n=4<<t;return{n,v:Float32Array.from({length:n*n},$)}}),o=(e,t,n)=>{let r=e.n,i=Math.floor(t),a=Math.floor(n),o=t-i,s=n-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=(t,n)=>e.v[n%r*r+t%r];return d9(d9(u(i,a),u(i+1,a),c),d9(u(i,a+1),u(i+1,a+1),c),l)};for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=0;a.forEach((r,i)=>n+=o(r,t/256*r.n,e/256*r.n)*.5**(i+1));let r=Math.hypot(t/256-.5,e/256-.5)*2,s=l9((n-.3)*2.1)*u9(1,.15,r);i.data.set([255,255,255,s*255],(e*256+t)*4)}r.putImageData(i,0,0);let s=new om(n),c=[],l=c9?50:72;for(let e=0;e<l;e++){let e=Math.cbrt($())*2.9,n=$()*2-1,r=$()*6.283,i=Math.sqrt(1-n*n),a=1-e/3.1,o=new mu(new eu({map:s,transparent:!0,depthWrite:!1,rotation:$()*6,color:new J().lerpColors(new J(`#5a77b8`),new J(`#f0a050`),l9(a*1.35)),opacity:.3}));o.position.set(i*Math.cos(r)*e,n*e*.8,i*Math.sin(r)*e),o.userData={b:o.position.clone(),k:.1+$()*.25,o:.22+$()*.24},o.scale.setScalar(1.5+$()*1.9),c.push(o),t.add(o)}let u=g9(`#ff9a3c`,4.6,.5);u.renderOrder=-1,t.add(u);let d=c9?2500:5e3,f=new Float32Array(d*3),p=new Float32Array(d);for(let e=0;e<d;e++){let t=$()*2-1,n=$()*6.283,r=Math.sqrt(1-t*t);f.set([r*Math.cos(n),t,r*Math.sin(n)],e*3),p[e]=$()}let m={uC:{value:0}};t.add(m9(d,{aD:[f,3],aS:[p,1]},`float f=fract(aS+uT*.06);pos=aD*(.4+f*7.);size=.022+.03*fract(aS*31.);vColor=mix(vec3(1.,.72,.36),vec3(1.,.94,.84),f);vA=uC*smoothstep(0.,.1,f)*(1.-f);`,m));let h=0;return{scene:e,pivot:t,cam:[0,0,7],bloom:.3,update({t:e,p:t,dt:n}){h+=(u9(.5,.92,t)-h)*Math.min(1,n*3),m.uC.value=h;for(let t of c){let r=t.userData,i=1+h*.9+Math.sin(e*r.k)*.03;t.position.copy(r.b).multiplyScalar(i),t.material.rotation+=n*r.k*.16,t.material.opacity=r.o*(1-h*.86)}u.material.opacity=.9-h*.4}}}function aw(){let{scene:e,pivot:t}=fC(),n=c9?24e3:42e3,r=new Float32Array(n*4),i=new Float32Array(n*3),a=iS(60,.9);e.add(a);let o=()=>($()+$()+$()+$()-2)*.7;for(let e=0;e<n;e++){let t=$()<.2,n=t?Math.abs(o())*.75:.25+$()**.62*3.25,a=Math.floor($()*4)*Math.PI/2,s=$()<.72,c=t?$()*6.283:s?a+Math.log(n+.25)*2.35+o()*.42/(.5+n*.3):$()*6.283;r.set([n,c,t?o()*.42*Math.exp(-n):o()*.085,$()],e*4);let l=new J;t?l.set(`#ffcf8a`):$()<.035&&s?l.set(`#ff6d8f`):l.lerpColors(new J(`#ffd9a0`),new J(s?`#8fb4ff`:`#b9b4c9`),l9(n/2.1)),l.multiplyScalar(t?.42:s?.62:.32).toArray(i,e*3)}let s={uB:{value:0}},c=m9(n,{aA:[r,4],aC:[i,3]},`float w=.16/(.35+aA.x);float th=aA.y+uT*w;pos=vec3(cos(th)*aA.x,aA.z,sin(th)*aA.x);float born=smoothstep(aA.w*.7,aA.w*.7+.3,uB);size=(.012+.022*fract(aA.w*91.)*fract(aA.w*91.))*(1.+.6*(1.-born));vColor=aC;vA=born;`,s);t.add(c);let l=g9(`#ffd79a`,1.9,.55);t.add(l);let u=0;return{scene:e,pivot:t,cam:[0,2.9,6.6],bloom:.38,enter(){u=0},update({dt:e,t}){u=Math.min(1,u+e*.5),s.uB.value=u,l.material.opacity=u,a.rotation.y=t*.004}}}var ow=[[`Mercury`,1,.07,`#a79b8e`,`#6f665d`,0],[`Venus`,1.35,.115,`#e8cf98`,`#c79a55`,.1],[`Earth`,1.75,.12,`#3f78c9`,`#7fae6a`,.3],[`Mars`,2.12,.09,`#c9683c`,`#8a3f27`,.1],[`Jupiter`,2.75,.27,`#e2c39c`,`#a9764c`,1],[`Saturn`,3.45,.225,`#ecd7a5`,`#c2a066`,1],[`Uranus`,4.05,.16,`#a6dfe3`,`#86c6d2`,.6],[`Neptune`,4.55,.155,`#4a72dc`,`#2f4fb0`,.6]],sw=e=>{let t=new no;return t.add(new X(new n1(e,48,32),new d1({uniforms:{uT:f9.uT},vertexShader:`varying vec3 vP,vN,vV;void main(){vP=position;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalMatrix*normal;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform float uT;varying vec3 vP,vN,vV;${p9}void main(){vec3 d=normalize(vP);float f=fbm(d*4.5+uT*.06),g=fbm(d*13.-uT*.1);float r=max(0.,dot(normalize(vN),normalize(vV)));vec3 c=mix(vec3(1.,.42,.07),vec3(1.,.88,.5),smoothstep(.28,.72,f*.65+g*.35));gl_FragColor=vec4(c*(.75+1.0*r),1.);}`})),g9(`#ffad42`,e*6.4,.6)),t};function cw(e,t,n){return new d1({uniforms:{uL:{value:new K},uA:{value:new J(e)},uB:{value:new J(t)},uK:{value:n}},vertexShader:`varying vec3 vP,vN,vW;void main(){vP=normalize(position);vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,fragmentShader:`uniform vec3 uL,uA,uB;uniform float uK;varying vec3 vP,vN,vW;${p9}void main(){float rock=smoothstep(.38,.62,fbm(vP*4.+3.));float w=vP.y*9.+fbm(vP*vec3(2.,7.,2.))*2.2;float bands=.5+.5*sin(w*1.7);vec3 c=mix(uA,uB,mix(rock,bands,step(.45,uK)));float d=dot(normalize(vN),normalize(uL-vW));vec3 v=normalize(cameraPosition-vW);float rim=pow(1.-max(0.,dot(normalize(vN),v)),3.);gl_FragColor=vec4(c*c*(smoothstep(-.12,.85,d)*1.55+.05)+uA*rim*.16*smoothstep(-.3,.6,d),1.);}`})}function lw(e){return new X(new t1(e*1.35,e*2.35,96,1),new d1({side:2,transparent:!0,depthWrite:!1,uniforms:{a:{value:e*1.35},b:{value:e*2.35}},vertexShader:`varying vec2 vP;void main(){vP=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float a,b;varying vec2 vP;void main(){float k=(length(vP)-a)/(b-a);float s=.55+.45*sin(k*46.)*sin(k*17.+1.);s*=1.-smoothstep(.62,.64,k)*(1.-smoothstep(.69,.71,k));gl_FragColor=vec4(vec3(.86,.74,.52)*(.5+.5*s),s*.8*smoothstep(0.,.08,k)*smoothstep(1.,.93,k));}`}))}function uw(){let{scene:e,pivot:t}=fC(),n=iS(60,.55),r=new no,i=[];e.add(n),t.add(r),r.rotation.x=.1,r.add(sw(.46));let a=[];for(let[e,t,n,o,s,c]of ow){let l=new no,u=new X(new n1(n,40,28),cw(o,s,c));if(u.rotation.z=.3,l.add(u),e===`Saturn`){let e=lw(n);e.rotation.x=1.15,l.add(e)}r.add(l,eS(t,`#e3b860`,.24)),a.push({h:l,m:u,d:t,w:.5*t**-1.5,a:$()*6.283}),i.push([l,e,n])}return{scene:e,pivot:t,labels:i,cam:[0,4.5,9.2],bloom:.35,update({t:e,dt:t}){for(let n of a){let r=n.a+e*n.w;n.h.position.set(Math.cos(r)*n.d,0,-Math.sin(r)*n.d),n.m.rotation.y+=t*.5}}}}function dw(){let{scene:e,pivot:t}=fC(),n=1024,r=document.createElement(`canvas`);r.width=2048,r.height=n;let i=r.getContext(`2d`);i.fillStyle=`#122c63`,i.fillRect(0,0,2048,n);let a=e=>(e+360)%360/360*1888+80,o=e=>n/2-e/90*(n/2-74);i.strokeStyle=`rgba(227,184,96,.9)`,i.lineWidth=5,i.strokeRect(34,34,1980,956),i.lineWidth=2,i.strokeRect(50,50,1948,924),i.strokeStyle=`rgba(199,208,221,.2)`,i.lineWidth=1.4;for(let e=-60;e<=60;e+=30)i.beginPath(),i.moveTo(80,o(e)),i.lineTo(1968,o(e)),i.stroke();for(let e=0;e<360;e+=30)i.beginPath(),i.moveTo(a(e),o(-90)),i.lineTo(a(e),o(90)),i.stroke();i.strokeStyle=`rgba(227,184,96,.62)`,i.lineWidth=2.2;for(let e of dC)i.beginPath(),e.forEach(([t,n],r)=>{let s=a(t),c=r?a(e[r-1][0]):s;r&&Math.abs(s-c)<1024?i.lineTo(s,o(n)):i.moveTo(s,o(n))}),i.stroke();for(let e=0;e<nS.length;e+=4){let t=nS[e+2];t>5.2||(i.fillStyle=t<2.5?`#ffe6b0`:`#e3b860`,i.beginPath(),i.arc(a(nS[e]),o(nS[e+1]),Math.max(1.1,6.6-t*1.15),0,7),i.fill())}let s=new om(r);s.colorSpace=tn,s.anisotropy=8;let c={m:{value:s},uR:{value:.1},L:{value:6.4}},l=new X(new e1(6.4,3.2,400,1),new d1({uniforms:c,side:2,vertexShader:`uniform float uR,L;varying vec2 vU;varying vec3 vN,vV;void main(){vU=uv;float s=uv.x*L,e=L*(1.-uR);vec3 q=vec3(s,position.y,0.);vec3 n=vec3(0,0,1);if(s>e){float R0=.11+.2*sqrt(uR);float len=s-e,k=.012;float th=(R0-sqrt(max(.0004,R0*R0-2.*k*len)))/k;float r=max(.05,R0-k*th);q.x=e+sin(th)*r;q.z=R0-cos(th)*r;n=vec3(-sin(th),0.,cos(th));}
q.z+=sin(q.x*1.1)*.05*(1.-uR);q.x-=L*.5;vec4 mv=modelViewMatrix*vec4(q,1.);vN=normalMatrix*n;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`,fragmentShader:`uniform sampler2D m;varying vec2 vU;varying vec3 vN,vV;void main(){vec3 n=normalize(vN);float f=dot(n,normalize(vV));vec3 c=texture2D(m,vU).rgb;if(f<0.){c=mix(vec3(.5,.36,.17),vec3(.62,.47,.24),fract(vU.y*40.)*.15+.4);f=-f;}gl_FragColor=vec4(c*(.4+.95*f),1.);}`}));l.frustumCulled=!1,t.add(l);let u=()=>{let e=new no,t=_9(s9.gold,.28),n=new X(new fm(.055,.055,3.7,24),t);e.add(n);for(let n of[1,-1]){let r=new X(new n1(.115,24,16),t);r.position.y=n*1.9000000000000001,e.add(r)}return e},d=u(),f=u();t.add(d,f);let p=new ly(`#fff`,2);p.position.set(2,3,5),e.add(p),t.rotation.x=-.12;let m=.06;return{scene:e,pivot:t,env:.6,cam:[0,.4,9],look:[0,0,0],bloom:.15,swing:.3,base:[-.12,-.32],update({p:e,dt:n}){m+=(d9(.06,.94,u9(.15,.92,e))-m)*Math.min(1,n*3),c.uR.value=m,t.position.x=m*6.4*.32,d.position.x=-3.2,f.position.set(6.4*(1-m)-3.2,0,.11+.2*Math.sqrt(m)),f.rotation.y=-m*30}}}function fw(){let{scene:e,pivot:t}=fC(),n=nS.length/4,r=[],i=[],a=[],o=(e,t,n,o)=>{r.push(...rS(e,t,30).toArray()),i.push(o.r,o.g,o.b),a.push(n)},s=new J;for(let e=0;e<n;e++){let[t,n,r,i]=nS.slice(e*4,e*4+4);if(n<-25||r>5.6)continue;let a=l9((i+.3)/2);s.setRGB(d9(.6,1,l9(a*2.4)),d9(.75,.72,a),d9(1,.35,a)).multiplyScalar(l9(1.15-r*.16,.16,1.1));for(let e=0;e<20;e++)o(t+e*3,n,e/20,s),o(t+(e+1)*3,n,(e+1)/20,s)}let c=new sl;c.setAttribute(`position`,new Y(r,3)),c.setAttribute(`aC`,new Y(i,3)),c.setAttribute(`k`,new Y(a,1));let l={uL:{value:0}},u=new hp(c,new d1({uniforms:l,transparent:!0,depthWrite:!1,blending:2,vertexShader:`attribute vec3 aC;attribute float k;uniform float uL;varying vec3 c;void main(){c=aC*step(k,uL+.001)*(1.-.75*k)*1.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`varying vec3 c;void main(){gl_FragColor=vec4(c,1.);}`}));u.frustumCulled=!1;let d=iS(30,1.1),f=new no;f.add(u,d);let p=new no;p.rotation.x=-1.15,p.add(f),t.add(p);let m=0;return{scene:e,pivot:t,cam:[0,0,.01],look:[0,.5,-5],bloom:.35,fov:62,swing:.3,enter(){m=0},update({t:e,dt:t}){m=Math.min(1,m+t*.16),l.uL.value=m,f.rotation.y=-e*.012}}}var pw=new K;function mw(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;pw.copy(t),pw[r]=0,pw.normalize();let l=.5*o/(o+s),u=1-pw.angleTo(e)/c;return Math.sign(pw[n])===1?u*l:s/(o+s)+l+l*(1-u)}var hw=class e extends um{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new K,c=new K,l=new K(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new K,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=mw(m,c,`z`,`y`,i,n),f[a+1]=1-mw(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-mw(m,c,`z`,`y`,i,n),f[a+1]=1-mw(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-mw(m,c,`x`,`z`,i,e),f[a+1]=mw(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-mw(m,c,`x`,`z`,i,e),f[a+1]=1-mw(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-mw(m,c,`x`,`y`,i,e),f[a+1]=1-mw(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=mw(m,c,`x`,`y`,i,e),f[a+1]=1-mw(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},gw=()=>{let e=new uo,t=new no;return e.add(t),{scene:e,pivot:t}},_w=e=>document.getElementById(e),eT=e=>e<1e6?Math.floor(e).toLocaleString(`en`):e<1e9?(e/1e6).toFixed(1)+` m`:(e/1e9).toFixed(1)+` bn`;function tT(){let{scene:e,pivot:t}=gw(),n=[],r=.9;for(let e=0;e<74;e++){let e=.62+r*.185;n.push([Math.cos(r)*e,-Math.sin(r)*e,r]),r+=.235/e}n.reverse();let i=new hw(.34,.62,.085,2,.02);i.translate(0,.31,0);let a=[];for(let e of[1,-1])for(let t of[0,Math.PI/4])for(let n=0;n<4;n++){let r=new um(.165,.014,.008);r.translate(0,.082,0),r.rotateZ(t+n*Math.PI/2),r.translate(0,.3844,e*.085/2),a.push(r.toNonIndexed())}let o=tC(a),s=new mf(i,new p1({color:`#2450ad`,metalness:.35,roughness:.3,envMapIntensity:1.2}),74),c=new mf(o,_9(s9.gold,.25),74);s.castShadow=!0,s.receiveShadow=!0;let l=new no;l.add(s,c),l.position.y=-.5,t.add(l);let u=new X(new dm(4.4,64),new p1({color:`#0a1a40`,roughness:.55,metalness:.3,envMapIntensity:.35,transparent:!0}));u.material.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec2 vQ;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vQ=position.xy;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec2 vQ;`).replace(`#include <opaque_fragment>`,`#include <opaque_fragment>
gl_FragColor.a=smoothstep(3.6,1.2,length(vQ));`)},u.rotation.x=-Math.PI/2,u.receiveShadow=!0,l.add(u);let d=new X(new n1(.13,32,24),_9(s9.gold,.15));d.castShadow=!0,l.add(d);let f=new ly(`#ffe7c2`,3.2);f.position.set(-3,6,2.5),f.castShadow=!0,f.shadow.mapSize.set(1024,1024),Object.assign(f.shadow.camera,{left:-4,right:4,top:4,bottom:-4,far:14}),f.shadow.radius=4,f.shadow.bias=-8e-4,e.add(f,new uv(`#9db8ff`,`#0b1b40`,.7));let p=new ci,m=new ir,h=new ir,g=new ea,_=new K(1,1,1),v=new K,y=new K(1,0,0),b=n.map((e,t)=>{let r=n[Math.min(t+1,73)],i=n[Math.max(t-1,0)];return Math.atan2(r[0]-i[0],r[1]-i[1])}),x=1,S,C=e=>{for(let t=0;t<74;t++){let r=Math.max(0,e-t*.062),i=Math.min(t===73?1.5:1.17,5.5*r*r+1.1*r)*x;m.setFromEuler(g.set(0,b[t],0)),h.setFromAxisAngle(y,i),m.multiply(h),v.set(n[t][0],0,n[t][1]),p.compose(v,m,_),s.setMatrixAt(t,p),c.setMatrixAt(t,p)}s.instanceMatrix.needsUpdate=c.instanceMatrix.needsUpdate=!0},w=new K(Math.sin(b[0]),0,Math.cos(b[0])),T=e=>d.position.set(n[0][0]-w.x*d9(1.25,.17,e),.13,n[0][1]-w.z*d9(1.25,.17,e));T(0),C(0);let E=`rest`,D=0;return{scene:e,pivot:t,shadows:!0,env:.5,cam:[0,4,5.7],look:[-.3,-.4,.1],bloom:.12,swing:.5,act:{push(e){S=e,E===`rest`?(E=`roll`,D=0,e.textContent=`Watch it travel`,e.disabled=!0):E===`down`&&(E=`up`,D=0,e.disabled=!0)}},update({dt:e,t:n}){if(t.userData.spin=Math.sin(n*.12)*.25,D+=e,E===`roll`){let t=l9(D/.7);T(t*t),d.rotation.x+=e*8,t>=1&&(E=`fall`,D=0)}else E===`fall`?(C(D),D>5.388&&(E=`down`,S.textContent=`Stand them up again`,S.disabled=!1)):E===`up`&&(x=1-u9(0,1,D),C(99),T(x),D>1&&(x=1,C(0),E=`rest`,S.textContent=`Push the first one`,S.disabled=!1))}}}function nT(){let{scene:e,pivot:t}=gw(),n=iS(70,.8);e.add(n);let r={uG:{value:0},uX:{value:0},uC:{value:new J}},i=new X(new n1(60,48,32),new d1({side:1,depthWrite:!1,transparent:!0,blending:2,uniforms:r,vertexShader:`varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`uniform float uG,uX;uniform vec3 uC;varying vec3 p;void main(){float h=max(0.,p.y+.04);float a=exp(-h*5.5)*(.35+.65*exp(-pow((p.x-uX)*1.7,2.)))*uG;gl_FragColor=vec4(mix(uC,vec3(.25,.4,.85),smoothstep(0.,.45,h))*a,1.);}`}));e.add(i);let a=(t,n,r,i,a)=>{let o=new e1(46,13,220,40);o.rotateX(-Math.PI/2);let s=o.attributes.position;for(let e=0;e<s.count;e++){let t=s.getX(e),r=s.getZ(e),i=Math.sin(t*.33+a+r*.16)*.6+Math.sin(t*.81+a*2.1-r*.3)*.24,o=1-Math.abs(Math.sin(t*.24+a*1.3+r*.2));s.setY(e,(i+o*o*1.3)*n)}o.computeVertexNormals();let c=new X(o,new p1({color:i,roughness:.95}));c.position.set(0,r,t),e.add(c)};a(-.6,.55,-1.75,`#2d4a86`,1),a(-13,.95,-1.75,`#24407c`,4.4);let o=new no;o.add(g9(`#dfe8ff`,1.1,.7),g9(`#fffaf0`,.3,3));for(let e of[0,1]){let t=g9(`#e8efff`,1,1.1);t.scale.set(e?.05:1.9,e?1.9:.05,1),o.add(t)}let s=new no,c=cw(`#e9e6da`,`#a9a899`,0);c.uniforms.uL.value.set(-30,18,26),s.add(new X(new n1(.62,48,32),c),g9(`#b9c9ef`,4,.35));let l=[o,s,sw(.95)];l.forEach(t=>e.add(t));let u=new ly(`#fff`,1);e.add(u,new uv(`#7f9be0`,`#0b1b40`,.55));let d=[`#1c3270`,`#33508f`,`#ff9a45`],f=[`#a9bff5`,`#c5d3f5`,`#ffbf7d`],p=[.35,1.1,3.4],m=[.75,.85,1.15],h=1.5;return{scene:e,pivot:t,fixed:!0,cam:[0,.1,7],look:[0,.75,0],bloom:.35,fov:46,update({dt:e}){h+=e;let t=Math.floor(h/9)%3,i=h%9/9,a=d9(-.32,Math.PI+.32,i),o=Math.cos(a)*-3.9,s=Math.sin(a)*3.5-1.15;l.forEach((e,n)=>{e.visible=n===t}),l[t].position.set(o,s,-8.25);let c=u9(-1.6,.6,s);r.uG.value=c*m[t],r.uX.value=o/11,r.uC.value.set(d[t]),u.position.set(o,Math.max(.4,s+1.2),1),u.color.set(f[t]),u.intensity=p[t]*c,n.material.opacity=1,n.visible=t<2||c<.5}}}function rT(){let{scene:e,pivot:t}=gw(),n=iS(60,.35);e.add(n);let r=new no;r.rotation.set(.12,0,.1),t.add(r);let i=_9(s9.gold,.3),a=(e,t,n)=>{let r=new tg;r.absarc(0,0,e+n,0,6.2832);let a=new eg;a.absarc(0,0,e-n,0,6.2832,!0),r.holes.push(a);let o=new m_(r,{depth:.02,bevelEnabled:!1,curveSegments:120});o.rotateX(-Math.PI/2);let s=new no;s.add(new X(o,i));let c=[];for(let r=0;r<t;r++){let i=new um(.012,.012,r%5?.07:.15);i.translate(0,.015,e+n+(r%5?.05:.09)),i.rotateY(r/t*6.2832),c.push(i)}return s.add(new X(tC(c),i)),s};r.add(a(1.25,60,.025),a(2.15,72,.025),a(3.05,90,.025));let o=new X(new n1(.34,48,32),cw(`#5b8fd0`,`#9db98a`,.3));r.add(o);let s=sw(.2),c=new X(new n1(.2,40,28),cw(`#e2c39c`,`#a9764c`,1)),l=new no,u=new X(new n1(.18,40,28),cw(`#ecd7a5`,`#c2a066`,1)),d=lw(.18);d.rotation.x=1.2,l.add(u,d),r.add(s,c,l);let f=new oy(`#ffd9a0`,9,0,1.4);s.add(f),e.add(new ly(`#cfdcff`,.7));let p=0,m=!1,h=0,g=(e,t,n)=>e.position.set(Math.cos(n)*t,.02,-Math.sin(n)*t),_=new K,v=(e,t)=>{let n=_w(e);n.textContent!==t&&(n.textContent=t)};return{scene:e,pivot:t,env:.5,labels:[[o,`Earth`,.34],[s,`Sun`,.25],[c,`Jupiter`,.2],[l,`Saturn`,.3]],cam:[0,5.3,7.5],bloom:.3,enter(){m||(p=0,h=0)},act:{endless(e){(m=!m)||(p=0,h=0),e.textContent=m?`Count from a first year again`:`Suppose it never started`}},update({dt:e}){h+=e;let t=m?6:.22*Math.min(4e3,1.24**h);(p+=e*t)*6.2832;let n=Math.min(1,1.1/Math.max(t,.001));s.userData.a=(s.userData.a||0)+e*t*n*6.2832,g(s,1.25,s.userData.a),g(c,2.15,s.userData.a/12+1),g(l,3.05,s.userData.a/30+2.4),o.rotation.y+=e*.3,s.getWorldPosition(_);for(let e of[o,c,u])e.material.uniforms.uL.value.copy(_);v(`cY`,m?`∞`:eT(p)),v(`cS`,m?`∞`:eT(p)),v(`cJ`,m?`∞`:eT(p/12)),v(`cK`,m?`∞`:eT(p/30))}}}function iT(){let{scene:e,pivot:t}=gw(),n=[[0,0],[.2,0],[.21,.03],[.12,.1],[.12,.14],[.27,.24],[.36,.37],[.37,.47],[.31,.58],[.19,.66],[.175,.7],[.23,.84],[.31,1],[.3,1],[.22,.84],[.165,.7]].map(e=>new G(e[0],e[1])),r=new hh(n.slice(4,13)).getPoints(48),i=new __([...n.slice(0,5),...r,...n.slice(13)],48);i.translate(0,-1,0);let a=document.createElement(`canvas`);a.width=1024,a.height=512;let o=a.getContext(`2d`);o.fillStyle=`#e9c98a`,o.fillRect(0,0,1024,512);let s=(e,t)=>{o.fillStyle=`#1b47a6`,o.fillRect(0,e,1024,t),o.fillStyle=`#c98f35`,o.fillRect(0,e-5,1024,5),o.fillRect(0,e+t,1024,5)},c=(e,t,n,r)=>{o.fillStyle=r;for(let r of[0,Math.PI/4])o.save(),o.translate(e,t),o.rotate(r),o.fillRect(-n*.7,-n*.7,n*1.4,n*1.4),o.restore()};s(150,96),s(340,74),s(40,30);for(let e=0;e<12;e++)c(e*85.33+42,198,36,`#ffe3a6`),c(e*85.33+42,198,18,`#1b47a6`),c(e*85.33,198,11,`#ffe3a6`),c(e*85.33,377,25,`#ffe3a6`),c(e*85.33+42,377,12,`#ffe3a6`);let l=new om(a);l.colorSpace=tn,l.anisotropy=4;let u=new p1({map:l,emissiveMap:l,emissive:`#ffb257`,emissiveIntensity:.5,roughness:.22,metalness:.1,side:2,envMapIntensity:.8}),d=_9(s9.gold,.25),f=[],p=new r1(.042,.011,8,18);p.scale(.72,1.25,1);for(let e=0;e<9;e++){let n=new no,r=new X(i,u),a=[];for(let e=0;e<3;e++){let t=e*2.094;for(let e=0;e<8;e++){let n=e/7.4,r=p.clone();r.rotateY(e%2?1.57:0),r.rotateZ(.42),r.rotateY(-t);let i=d9(.31,0,n);r.translate(Math.cos(t)*i,d9(-.08,.42,n),Math.sin(t)*i),a.push(r)}}for(let e=0;e<5;e++){let t=p.clone();e%2&&t.rotateY(1.57),t.translate(0,.46+e*.068,0),a.push(t)}n.add(r,new X(tC(a),d));let o=g9(`#ff9c38`,2.2,.3);o.position.y=-.55,n.add(o),n.position.y=(4.5-e)*1.72+1.6,n.userData={y:n.position.y,v:0,r:($()-.5)*1.6,s:$()*6,gl:o},t.add(n),f.push(n)}e.add(new uv(`#a9c0ff`,`#1a2c5e`,.8));let m=`up`,h=0,g;return t.rotation.z=0,{scene:e,pivot:t,env:.55,cam:[0,-.2,6.6],look:[0,.25,0],bloom:.35,act:{cut(e){g=e,m===`up`?(m=`fall`,h=0,e.disabled=!0,e.textContent=`Nothing holds now`):m===`gone`&&(m=`rise`,h=0,e.disabled=!0)}},update({t:e,dt:t}){h+=t;for(let t of f){let n=t.userData;if(t.position.x=m===`up`?Math.sin(e*.8+n.s)*.012:t.position.x,m===`fall`&&(t.position.y=n.y-4.6*h*h,t.rotation.z=n.r*h*.5),m===`rise`){let e=u9(0,1.5,h);t.position.y=d9(n.y+14,n.y,e),t.rotation.z=0}}m===`fall`&&h>2.1&&(m=`gone`,g.disabled=!1,g.textContent=`Hang them again`),m===`rise`&&h>1.5&&(m=`up`,g.disabled=!1,g.textContent=`Take away the support`),u.emissiveIntensity=.46+Math.sin(e*2.1)*.06}}}function aT(){let{scene:e,pivot:t}=gw(),n=c9?230:340,r=new uy,i=new n1(1,28,20);r.index=i.index;for(let e of[`position`,`normal`])r.setAttribute(e,i.attributes[e]);let a=new Float32Array(n*4),o=new Float32Array(n*3),s=new Float32Array(n),c=[],l=new J;for(let e=0;e<n;e++){let t=1-2*(e+.5)/n,r=e*2.39996,i=Math.sqrt(1-t*t),s=2.25+.55*Math.sin(e*12.9),u=new K(i*Math.cos(r),t,i*Math.sin(r)).multiplyScalar(s);c.push(u),a.set([u.x,u.y,u.z,.055+$()*.1],e*4),l.setHSL([.09,.6,.55,.03,.12,.62,.4][e%7]+$()*.04,.14+$()*.16,.48).toArray(o,e*3)}let u=new of(s,1);r.setAttribute(`aO`,new of(a,4)),r.setAttribute(`aH`,new of(o,3)),r.setAttribute(`aOn`,u),r.instanceCount=n;let d=new X(r,new d1({uniforms:{uT:f9.uT},vertexShader:`attribute vec4 aO;attribute vec3 aH;attribute float aOn;varying vec3 vN,vV,vC,vP;varying float vO;void main(){vO=aOn;vC=aH;vP=normal+aO.xyz;vec4 mv=modelViewMatrix*vec4(position*aO.w*(1.+aOn*2.1)+aO.xyz*(1.+aOn*.16),1.);vN=normalMatrix*normal;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`,fragmentShader:`varying vec3 vN,vV,vC,vP;varying float vO;${p9}void main(){vec3 n=normalize(vN);float r=max(0.,dot(n,normalize(vV))),d=max(0.,dot(n,normalize(vec3(-.5,.7,.6))));float b=fbm(vP*2.6);vec3 g=vC*vC*(.1+.32*d)*(.6+.8*b)+vC*pow(1.-r,2.5)*.3;vec3 l=mix(vec3(.08,.32,.85),vec3(1.,.82,.45),smoothstep(.42,.6,b))*(.45+.95*d)+vec3(.5,.7,1.)*pow(1.-r,2.)*.8;gl_FragColor=vec4(mix(g,l,vO),1.);}`}));d.frustumCulled=!1,t.add(d);let f=g9(`#ffd58a`,1.7,.8),p=g9(`#ffe9c0`,.7,1.8);t.add(f,p),p.visible=!1;let m=61,h=-1,g=1;s[m]=1;let _=e=>f.position.copy(c[e]).multiplyScalar(1.16);_(m);let v=new K,y=new K,b=()=>{let e=new K(0,.1,1).applyQuaternion(t.getWorldQuaternion(new ir).invert()),n=c.map((t,n)=>[n,t.clone().normalize().dot(e)]).filter(e=>e[1]>.72&&e[0]!==m);return n[Math.floor(Math.random()*n.length)][0]};return{scene:e,pivot:t,cam:[0,0,9.4],bloom:.3,act:{choose(){g<1||(h=b(),g=0)}},update({t:e,dt:n}){if(t.userData.spin=e*.05,g<1){g=Math.min(1,g+n*1.1),s[m]=1-u9(0,.3,g),s[h]=u9(.7,1,g),v.copy(c[m]).multiplyScalar(1.25),y.copy(c[h]).multiplyScalar(1.25);let e=u9(.05,.9,g);p.visible=g<.97,p.position.lerpVectors(v,y,e).normalize().multiplyScalar(d9(v.length(),y.length(),e)+Math.sin(e*3.14)*.5),f.material.opacity=Math.max(s[m],s[h]),_(g<.5?m:h),g>=1&&(s[m]=0,m=h),u.needsUpdate=!0}}}}var oT=document.documentElement,sT=document.getElementById(`stage`),cT=document.getElementById(`gl`),lT=document.getElementById(`labels`),uT=[...document.querySelectorAll(`[data-scene]`)],dT=matchMedia(`(prefers-reduced-motion: reduce)`).matches,fT=document.getElementById(`rail`);for(let e of uT)if(e.dataset.nav){let t=document.createElement(`a`);t.href=`#`+e.id,t.innerHTML=`<svg viewBox="-12 -12 24 24" aria-hidden="true"><rect x="-6" y="-6" width="12" height="12"/><rect x="-6" y="-6" width="12" height="12" transform="rotate(45)"/></svg><span>${e.dataset.nav}</span>`,fT.append(t),e._link=t}var pT,mT,hT=(e,t)=>{e.textContent=t,e.classList.toggle(`on`,t===`Stop`),e._l??=e.getAttribute(`aria-label`),e.setAttribute(`aria-label`,t===`Listen`?e._l:t)};document.addEventListener(`click`,e=>{let t=e.target.closest(`.listen`);if(!t)return;if(pT&&(pT.pause(),pT=null,mT&&hT(mT,`Listen`),mT===t)){mT=null;return}let n=t.dataset.audio.split(`,`);mT=t,hT(t,`Stop`);let r=pT=new Audio,i=0,a=()=>{pT===r&&(hT(t,`Recitation did not load`),pT=mT=null,setTimeout(()=>hT(t,`Listen`),3500))},o=()=>{pT===r&&(i>=n.length?(hT(t,`Listen`),pT=mT=null):(r.src=`https://everyayah.com/data/Alafasy_128kbps/${n[i++]}.mp3`,r.play().catch(e=>{e.name!==`AbortError`&&a()})))};r.onended=o,r.onerror=a,o()});var gT;try{gT=new a9({canvas:cT,antialias:!1,powerPreference:`high-performance`})}catch{oT.classList.add(`no3d`)}gT&&function(){gT.toneMapping=0,gT.shadowMap.enabled=!0,gT.shadowMap.type=1;let e=Math.min(devicePixelRatio,1.5),t=new iy(42,1,.01,200),n=new r3(gT).fromScene(new _S,.04).texture,r=new pS(gT,new ai(4,4,{type:g,samples:c9||devicePixelRatio>1.2?2:4})),i=new mS(new uo,t),a=new gS(new G(4,4),.4,.6,.8),o=a.setSize.bind(a);a.setSize=(e,t)=>o(Math.ceil(e/2),Math.ceil(t/2));let s=new uS(new d1({uniforms:{tDiffuse:{value:null},uF:{value:0},uC:{value:new G(.5,.5)},uR:{value:1},uE:{value:0},uX:{value:0}},vertexShader:`varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}`,fragmentShader:`uniform sampler2D tDiffuse;uniform float uF,uR,uE,uX;uniform vec2 uC;varying vec2 v;
float n(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
void main(){vec3 c=texture2D(tDiffuse,v).rgb*.92*mix(.07,1.,smoothstep(uX-.05,uX+.13,v.x));c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);c=pow(clamp(c,0.,1.),vec3(1./2.2))*uF;
float edge=uX<0.?smoothstep(0.,.16,v.y):1.;c*=edge;vec2 q=(v-uC)*vec2(uR,1.);vec3 ink=vec3(.043,.106,.251);vec3 bg=ink+vec3(.024,.052,.105)*exp(-dot(q,q)*3.2)*uE*edge;gl_FragColor=vec4(bg+c*(1.-bg)+(n(gl_FragCoord.xy)-.5)/160.,1.);}`}));r.addPass(i),r.addPass(a),r.addPass(s);let c=new cv(new rv),l=(e,t)=>{let n=c.load(`./`+e);return t&&(n.colorSpace=tn),n.anisotropy=8,n},u={lantern:()=>lC(),lantern2:()=>lC(!0),empty:pC,be:mC,parted:uC,expand:_C,smoke:iw,galaxy:aw,orbits:uw,earth:()=>function(e){let{scene:t,pivot:n}=fC(),r=iS(60,.7);t.add(r);let i=new K(-.75,.32,.62).normalize(),a=`varying vec2 vU;varying vec3 vN,vW,vO;void main(){vU=uv;vO=normalize(position);vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,o={d:{value:e(`tex/earth.jpg`,!0)},n:{value:e(`tex/night.jpg`,!0)},w:{value:e(`tex/water.jpg`)},s:{value:i},uT:f9.uT},s=new X(new n1(1.75,96,64),new d1({uniforms:o,vertexShader:a,fragmentShader:`uniform sampler2D d,n,w;uniform vec3 s;varying vec2 vU;varying vec3 vN,vW,vO;void main(){vec3 N=normalize(vN),v=normalize(cameraPosition-vW);float l=dot(N,s);vec3 day=texture2D(d,vU).rgb;float sea=texture2D(w,vU).r;float sp=pow(max(0.,dot(N,normalize(s+v))),42.)*sea;vec3 c=day*(smoothstep(-.12,.7,l)*1.75+.015)+sp*vec3(1.,.88,.66)*.75;c+=texture2D(n,vU).rgb*vec3(1.,.75,.4)*1.1*smoothstep(.06,-.2,l);float f=pow(1.-max(0.,dot(N,v)),2.6);c+=vec3(.22,.5,1.)*f*smoothstep(-.25,.6,l)*.95;gl_FragColor=vec4(c,1.);}`})),c=new X(new n1(1.775,96,64),new d1({uniforms:o,vertexShader:a,transparent:!0,depthWrite:!1,fragmentShader:`uniform vec3 s;uniform float uT;varying vec3 vN,vO;${p9}void main(){vec3 q=vO*vec3(2.1,3.4,2.1);q+=(fbm(q*1.2+4.)-.5)*1.7;float c=smoothstep(.5,.78,fbm(q*1.5+uT*.006));float l=dot(normalize(vN),s);gl_FragColor=vec4(vec3(1.)*(smoothstep(-.12,.6,l)*1.15+.01),c*.82);}`})),l=new X(new n1(1.98,64,48),new d1({uniforms:o,vertexShader:a,transparent:!0,depthWrite:!1,side:1,blending:2,fragmentShader:`uniform vec3 s;varying vec3 vN,vW;void main(){vec3 v=normalize(cameraPosition-vW);float f=pow(max(0.,-dot(normalize(vN),v)),4.2)*3.2;gl_FragColor=vec4(vec3(.25,.55,1.)*f*smoothstep(-.35,.55,dot(normalize(vN),s)),1.);}`})),u=new no;return u.rotation.z=-.36,u.add(s,c),n.add(u,l),{scene:t,pivot:n,cam:[0,0,6.2],bloom:.25,update({t:e}){s.rotation.y=e*.055+3.6,c.rotation.y=e*.068+1}}}(l),scroll:dw,dominoes:tT,horizon:nT,ghazali:rT,rewind:rw,lamps:iT,worlds:aT,trails:fw},d={},f=e=>{if(!d[e]){let t=d[e]=u[e]();t.env&&(t.scene.environment=n,t.scene.environmentIntensity=t.env)}return d[e]},p=0,m=0,h=!1,_=null,v=``,y=`lantern`,b=uT[0],x=0,S=0,C=0,w=0,T=0,E=0,D={v:0,g:0},O={v:0,g:0};function k(){h=matchMedia(`(max-width: 860px) and (orientation: portrait)`).matches,p=sT.clientWidth,m=sT.clientHeight,p&&m&&(gT.setPixelRatio(e),gT.setSize(p,m,!1),r.setPixelRatio(e),r.setSize(p,m),t.aspect=p/m,function(){let e=p*.055+Math.min(560,p*.44),n=h?0:-((e+p-40)/2-p/2);t.setViewOffset(p,m,n,0,p,m),s.material.uniforms.uC.value.set(.5-n/p,h?.55:.5),s.material.uniforms.uR.value=p/m,s.material.uniforms.uX.value=h?-1:e/p,t.updateProjectionMatrix()}(),f9.uPx.value=m*e/(2*Math.tan(t.fov*Math.PI/360)))}function A(){let e=innerHeight*(h?.72:.55),t=uT[0];for(let n of uT)n.getBoundingClientRect().top<=e&&(t=n);let n=t.getBoundingClientRect();x=l9((e-n.top)/n.height),t===b&&b._on||(uT.forEach(e=>{e._on=!1,e._link?.removeAttribute(`aria-current`)}),t._on=!0,t._link?.setAttribute(`aria-current`,`step`),b=t),y=b.dataset.scene,oT.classList.toggle(`reading`,y===`none`)}new ResizeObserver(k).observe(sT),addEventListener(`scroll`,A,{passive:!0});function j(e){_=f(e),v=e,i.scene=_.scene,a.strength=_.bloom,a.enabled=_.bloom>0,_.enter?.(),D.g=D.v=O.g=O.v=0,t.fov=_.fov||42,k(),lT.replaceChildren(...(_.labels||[]).map(e=>{let t=document.createElement(`span`);return t.textContent=e[1],e.el=t,t}))}let ee=new K,M=new K;function N(n){if(C+=n*(dT?.35:1),f9.uT.value=C,y===`none`)return!1;y===v?S=Math.min(1,S+n*2):((S=Math.max(0,S-n*4.5))<=0||!_)&&j(y);let i=_.cam,a=h?Math.max(1,.92/Math.min(1,t.aspect*.98)):Math.max(1,1.02/Math.min(1.02,t.aspect*.62));if(D.v+=(D.g-D.v)*Math.min(1,n*7),O.v+=(O.g-O.v)*Math.min(1,n*7),_.update({t:C,dt:n,p:x}),!_.fixed){let e=_.base||[0,0];_.pivot.rotation.y=e[1]+D.v+(_.pivot.userData.spin||0),_.pivot.rotation.x=e[0]+O.v}M.set(..._.look||[0,0,0]),ee.set(...i),!_.fixed&&_.cam[2]>1&&ee.sub(M).multiplyScalar(a).add(M),t.position.copy(ee),t.lookAt(M),s.material.uniforms.uF.value=S*S*(3-2*S);let o=s.material.uniforms.uE;o.value+=(+!_.blank-o.value)*Math.min(1,n*3),r.render(n);for(let n of _.labels||[]){n[0].getWorldPosition(ee);let r=n[2]*f9.uPx.value/e/ee.distanceTo(t.position);ee.project(t),n.el.style.transform=`translate(${(ee.x*.5+.5)*p}px,${(-ee.y*.5+.5)*m+r+4}px) translate(-50%,0)`,n.el.style.opacity=+(S>.8)}return!0}function te(t){let n=(t-w)/1e3;if(w=t,!document.hidden&&N(Math.min(.05,n))&&n<.5&&(E++,T=T*.94+n*.06,E>45&&T>.025)){if(E=0,e>.8)e=Math.max(.8,e*.78),k();else if(a.strength){a.enabled=!1;for(let e in u)d[e]&&(d[e].bloom=0)}}}let ne=null,P,F;cT.addEventListener(`pointerdown`,e=>{ne=e.pointerId,P=e.clientX,F=e.clientY,cT.setPointerCapture(ne),oT.classList.add(`drag`)}),cT.addEventListener(`pointermove`,e=>{if(e.pointerId!==ne)return;let t=_?.swing||1e9;D.g=l9(D.g+(e.clientX-P)*.007,-t*2,t*2),O.g=l9(O.g+(e.clientY-F)*.005,-.55,.55),P=e.clientX,F=e.clientY});for(let e of[`pointerup`,`pointercancel`])cT.addEventListener(e,()=>{ne=null,oT.classList.remove(`drag`)});document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-act]`);t&&f(t.closest(`[data-scene]`).dataset.scene).act?.[t.dataset.act]?.(t)}),document.fonts.load(`330px "Amiri Quran"`,`كن`).catch(()=>{}).finally(()=>{k(),A(),location.search.includes(`still`)||gT.setAnimationLoop(te);let e=Object.keys(u).filter(e=>e!==`lantern`),n=window.requestIdleCallback||(e=>setTimeout(e,200)),r=()=>{let i=e.shift();i&&(f(i),gT.compileAsync(d[i].scene,t).finally(()=>n(r)))};location.search.includes(`still`)||setTimeout(r,1500)}),window.__shot=async(e,n,i,a)=>{y=e,e!==v&&j(e),_.update({t:C,dt:0,p:n}),await new Promise(e=>{let n=0,r=()=>{n++,e()};gT.compileAsync(_.scene,t).then(r,r)}),a&&_.act[a](document.querySelector(`[data-act="${a}"]`)),x=n,S=1;let o=Math.round(i/.05),s=r.render;r.render=()=>{};for(let e=0;e<o;e++)S=1,N(.05);r.render=s,S=1,N(0)},window.__ready=()=>({curKey:v,W:p,H:m,info:gT.info.render})}();