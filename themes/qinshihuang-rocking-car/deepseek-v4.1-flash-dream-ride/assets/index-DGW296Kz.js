(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1008,u=1009,d=1010,f=1011,p=1012,m=1013,h=1014,g=1015,_=1016,v=1017,y=1018,b=1020,x=35902,S=35899,C=1021,w=1022,T=1023,E=1026,D=1027,ee=1028,te=1029,O=1030,ne=1031,re=1033,k=33776,A=33777,j=33778,M=33779,ie=35840,ae=35841,oe=35842,se=35843,ce=36196,le=37492,ue=37496,de=37808,fe=37809,pe=37810,me=37811,he=37812,ge=37813,_e=37814,ve=37815,ye=37816,be=37817,xe=37818,Se=37819,Ce=37820,we=37821,Te=36492,Ee=36494,De=36495,N=36283,Oe=36284,ke=36285,Ae=36286,P=2300,je=2301,F=2302,Me=2400,Ne=2401,Pe=2402,Fe=3200,Ie=3201,Le=`srgb`,Re=`srgb-linear`,ze=`linear`,Be=`srgb`,Ve=7680,He=35044,Ue=2e3;function We(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Ge(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Ke(){let e=Ge(`canvas`);return e.style.display=`block`,e}var qe={};function Je(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Ye(...e){let t=`THREE.`+e.shift();console.warn(t,...e)}function Xe(...e){let t=`THREE.`+e.shift();console.error(t,...e)}function Ze(...e){let t=e.join(` `);t in qe||(qe[t]=!0,Ye(...e))}function Qe(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var $e=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},et=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),tt=Math.PI/180,nt=180/Math.PI;function rt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(et[e&255]+et[e>>8&255]+et[e>>16&255]+et[e>>24&255]+`-`+et[t&255]+et[t>>8&255]+`-`+et[t>>16&15|64]+et[t>>24&255]+`-`+et[n&63|128]+et[n>>8&255]+`-`+et[n>>16&255]+et[n>>24&255]+et[r&255]+et[r>>8&255]+et[r>>16&255]+et[r>>24&255]).toLowerCase()}function I(e,t,n){return Math.max(t,Math.min(n,e))}function it(e,t){return(e%t+t)%t}function at(e,t,n){return(1-n)*e+n*t}function ot(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`Invalid component type.`)}}function st(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`Invalid component type.`)}}var L=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ct=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(o<=0)e[t+0]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u;else if(o>=1)e[t+0]=d,e[t+1]=f,e[t+2]=p,e[t+3]=m;else{if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:Ye(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(I(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){if(t<=0)return this;if(t>=1)return this.copy(e);let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class e{constructor(t=0,n=0,r=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=r}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(ut.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(ut.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return lt.copy(this).projectOnVector(e),this.sub(lt)}reflect(e){return this.sub(lt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(I(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lt=new R,ut=new ct,dt=class e{constructor(t,n,r,i,a,o,s,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(ft.makeScale(e,t)),this}rotate(e){return this.premultiply(ft.makeRotation(-e)),this}translate(e,t){return this.premultiply(ft.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},ft=new dt,pt=new dt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),mt=new dt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ht(){let e={enabled:!0,workingColorSpace:Re,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=_t(e.r),e.g=_t(e.g),e.b=_t(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=vt(e.r),e.g=vt(e.g),e.b=vt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ze:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return Ze(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return Ze(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Re]:{primaries:t,whitePoint:r,transfer:ze,toXYZ:pt,fromXYZ:mt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Le},outputColorSpaceConfig:{drawingBufferColorSpace:Le}},[Le]:{primaries:t,whitePoint:r,transfer:Be,toXYZ:pt,fromXYZ:mt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Le}}}),e}var gt=ht();function _t(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function vt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var yt,bt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{yt===void 0&&(yt=Ge(`canvas`)),yt.width=e.width,yt.height=e.height;let t=yt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=yt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ge(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=_t(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(_t(t[e]/255)*255):t[e]=_t(t[e]);return{data:t,width:e.width,height:e.height}}return Ye(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},xt=0,St=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xt++}),this.uuid=rt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Ct(r[t].image)):e.push(Ct(r[t]))}else e=Ct(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Ct(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?bt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(Ye(`Texture: Unable to serialize Texture.`),{})}var wt=0,Tt=new R,Et=class r extends $e{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,l=c,d=T,f=u,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wt++}),this.uuid=rt(),this.name=``,this.source=new St(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=l,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new L(0,0),this.repeat=new L(1,1),this.center=new L(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new dt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Tt).x}get height(){return this.source.getSize(Tt).y}get depth(){return this.source.getSize(Tt).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Ye(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Et.DEFAULT_IMAGE=null,Et.DEFAULT_MAPPING=300,Et.DEFAULT_ANISOTROPY=1;var Dt=class e{constructor(t=0,n=0,r=0,i=1){e.prototype.isVector4=!0,this.x=t,this.y=n,this.z=r,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=I(this.x,e.x,t.x),this.y=I(this.y,e.y,t.y),this.z=I(this.z,e.z,t.z),this.w=I(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=I(this.x,e,t),this.y=I(this.y,e,t),this.z=I(this.z,e,t),this.w=I(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(I(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ot=class extends $e{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Dt(0,0,e,t),this.scissorTest=!1,this.viewport=new Dt(0,0,e,t);let r=new Et({width:e,height:t,depth:n.depth});this.textures=[];let i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new St(n)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:`dispose`})}},kt=class extends Ot{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},At=class extends Et{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},jt=class extends kt{constructor(e=1,t=1,n=1,r={}){super(e,t,r),this.isWebGLArrayRenderTarget=!0,this.depth=n,this.texture=new At(null,e,t,n),this._setTextureOptions(r),this.texture.isRenderTargetTexture=!0}},Mt=class extends Et{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Nt=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ft.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ft.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ft.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,Ft):Ft.fromBufferAttribute(r,t),Ft.applyMatrix4(e.matrixWorld),this.expandByPoint(Ft);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),It.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),It.copy(e.boundingBox)),It.applyMatrix4(e.matrixWorld),this.union(It)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ft),Ft.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ut),Wt.subVectors(this.max,Ut),Lt.subVectors(e.a,Ut),Rt.subVectors(e.b,Ut),zt.subVectors(e.c,Ut),Bt.subVectors(Rt,Lt),Vt.subVectors(zt,Rt),Ht.subVectors(Lt,zt);let t=[0,-Bt.z,Bt.y,0,-Vt.z,Vt.y,0,-Ht.z,Ht.y,Bt.z,0,-Bt.x,Vt.z,0,-Vt.x,Ht.z,0,-Ht.x,-Bt.y,Bt.x,0,-Vt.y,Vt.x,0,-Ht.y,Ht.x,0];return!qt(t,Lt,Rt,zt,Wt)||(t=[1,0,0,0,1,0,0,0,1],!qt(t,Lt,Rt,zt,Wt))?!1:(Gt.crossVectors(Bt,Vt),t=[Gt.x,Gt.y,Gt.z],qt(t,Lt,Rt,zt,Wt))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ft).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ft).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Pt[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pt[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pt[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pt[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pt[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pt[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pt[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pt[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pt)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pt=[new R,new R,new R,new R,new R,new R,new R,new R],Ft=new R,It=new Nt,Lt=new R,Rt=new R,zt=new R,Bt=new R,Vt=new R,Ht=new R,Ut=new R,Wt=new R,Gt=new R,Kt=new R;function qt(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){Kt.fromArray(e,a);let o=i.x*Math.abs(Kt.x)+i.y*Math.abs(Kt.y)+i.z*Math.abs(Kt.z),s=t.dot(Kt),c=n.dot(Kt),l=r.dot(Kt);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Jt=new Nt,Yt=new R,Xt=new R,Zt=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Jt.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Yt.subVectors(e,this.center);let t=Yt.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(Yt,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Xt.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Yt.copy(e.center).add(Xt)),this.expandByPoint(Yt.copy(e.center).sub(Xt))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Qt=new R,$t=new R,en=new R,tn=new R,nn=new R,rn=new R,an=new R,on=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Qt)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Qt.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Qt.copy(this.origin).addScaledVector(this.direction,t),Qt.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){$t.copy(e).add(t).multiplyScalar(.5),en.copy(t).sub(e).normalize(),tn.copy(this.origin).sub($t);let i=e.distanceTo(t)*.5,a=-this.direction.dot(en),o=tn.dot(this.direction),s=-tn.dot(en),c=tn.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy($t).addScaledVector(en,d),f}intersectSphere(e,t){Qt.subVectors(e.center,this.origin);let n=Qt.dot(this.direction),r=Qt.dot(Qt)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Qt)!==null}intersectTriangle(e,t,n,r,i){nn.subVectors(t,e),rn.subVectors(n,e),an.crossVectors(nn,rn);let a=this.direction.dot(an),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;tn.subVectors(this.origin,e);let s=o*this.direction.dot(rn.crossVectors(tn,rn));if(s<0)return null;let c=o*this.direction.dot(nn.cross(tn));if(c<0||s+c>a)return null;let l=-o*tn.dot(an);return l<0?null:this.at(l/a,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},sn=class e{constructor(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,r,i,a,o,s,c,l,u,d,f,p,m,h,g)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/cn.setFromMatrixColumn(e,0).length(),i=1/cn.setFromMatrixColumn(e,1).length(),a=1/cn.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(un,e,dn)}lookAt(e,t,n){let r=this.elements;return mn.subVectors(e,t),mn.lengthSq()===0&&(mn.z=1),mn.normalize(),fn.crossVectors(n,mn),fn.lengthSq()===0&&(Math.abs(n.z)===1?mn.x+=1e-4:mn.z+=1e-4,mn.normalize(),fn.crossVectors(n,mn)),fn.normalize(),pn.crossVectors(mn,fn),r[0]=fn.x,r[4]=pn.x,r[8]=mn.x,r[1]=fn.y,r[5]=pn.y,r[9]=mn.y,r[2]=fn.z,r[6]=pn.z,r[10]=mn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],ee=r[13],te=r[2],O=r[6],ne=r[10],re=r[14],k=r[3],A=r[7],j=r[11],M=r[15];return i[0]=a*x+o*T+s*te+c*k,i[4]=a*S+o*E+s*O+c*A,i[8]=a*C+o*D+s*ne+c*j,i[12]=a*w+o*ee+s*re+c*M,i[1]=l*x+u*T+d*te+f*k,i[5]=l*S+u*E+d*O+f*A,i[9]=l*C+u*D+d*ne+f*j,i[13]=l*w+u*ee+d*re+f*M,i[2]=p*x+m*T+h*te+g*k,i[6]=p*S+m*E+h*O+g*A,i[10]=p*C+m*D+h*ne+g*j,i[14]=p*w+m*ee+h*re+g*M,i[3]=_*x+v*T+y*te+b*k,i[7]=_*S+v*E+y*O+b*A,i[11]=_*C+v*D+y*ne+b*j,i[15]=_*w+v*ee+y*re+b*M,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15];return p*(+i*s*u-r*c*u-i*o*d+n*c*d+r*o*f-n*s*f)+m*(+t*s*f-t*c*d+i*a*d-r*a*f+r*c*l-i*s*l)+h*(+t*c*u-t*o*f-i*a*u+n*a*f+i*o*l-n*c*l)+g*(-r*o*l-t*s*u+t*o*d+r*a*u-n*a*d+n*s*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=u*h*c-m*d*c+m*s*f-o*h*f-u*s*g+o*d*g,v=p*d*c-l*h*c-p*s*f+a*h*f+l*s*g-a*d*g,y=l*m*c-p*u*c+p*o*f-a*m*f-l*o*g+a*u*g,b=p*u*s-l*m*s-p*o*d+a*m*d+l*o*h-a*u*h,x=t*_+n*v+r*y+i*b;if(x===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/x;return e[0]=_*S,e[1]=(m*d*i-u*h*i-m*r*f+n*h*f+u*r*g-n*d*g)*S,e[2]=(o*h*i-m*s*i+m*r*c-n*h*c-o*r*g+n*s*g)*S,e[3]=(u*s*i-o*d*i-u*r*c+n*d*c+o*r*f-n*s*f)*S,e[4]=v*S,e[5]=(l*h*i-p*d*i+p*r*f-t*h*f-l*r*g+t*d*g)*S,e[6]=(p*s*i-a*h*i-p*r*c+t*h*c+a*r*g-t*s*g)*S,e[7]=(a*d*i-l*s*i+l*r*c-t*d*c-a*r*f+t*s*f)*S,e[8]=y*S,e[9]=(p*u*i-l*m*i-p*n*f+t*m*f+l*n*g-t*u*g)*S,e[10]=(a*m*i-p*o*i+p*n*c-t*m*c-a*n*g+t*o*g)*S,e[11]=(l*o*i-a*u*i-l*n*c+t*u*c+a*n*f-t*o*f)*S,e[12]=b*S,e[13]=(l*m*r-p*u*r+p*n*d-t*m*d-l*n*h+t*u*h)*S,e[14]=(p*o*r-a*m*r-p*n*s+t*m*s+a*n*h-t*o*h)*S,e[15]=(a*u*r-l*o*r+l*n*s-t*u*s-a*n*d+t*o*d)*S,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,i=cn.set(r[0],r[1],r[2]).length(),a=cn.set(r[4],r[5],r[6]).length(),o=cn.set(r[8],r[9],r[10]).length();this.determinant()<0&&(i=-i),e.x=r[12],e.y=r[13],e.z=r[14],ln.copy(this);let s=1/i,c=1/a,l=1/o;return ln.elements[0]*=s,ln.elements[1]*=s,ln.elements[2]*=s,ln.elements[4]*=c,ln.elements[5]*=c,ln.elements[6]*=c,ln.elements[8]*=l,ln.elements[9]*=l,ln.elements[10]*=l,t.setFromRotationMatrix(ln),n.x=i,n.y=a,n.z=o,this}makePerspective(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ue,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},cn=new R,ln=new sn,un=new R(0,0,0),dn=new R(1,1,1),fn=new R,pn=new R,mn=new R,hn=new sn,gn=new ct,_n=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(I(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-I(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(I(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-I(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(I(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-I(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:Ye(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return hn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(hn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return gn.setFromEuler(this),this.setFromQuaternion(gn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};_n.DEFAULT_ORDER=`XYZ`;var vn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},yn=0,bn=new R,xn=new ct,Sn=new sn,Cn=new R,wn=new R,Tn=new R,En=new ct,Dn=new R(1,0,0),On=new R(0,1,0),kn=new R(0,0,1),An={type:`added`},jn={type:`removed`},Mn={type:`childadded`,child:null},Nn={type:`childremoved`,child:null},Pn=class e extends $e{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yn++}),this.uuid=rt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new R,n=new _n,r=new ct,i=new R(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new sn},normalMatrix:{value:new dt}}),this.matrix=new sn,this.matrixWorld=new sn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new vn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xn.setFromAxisAngle(e,t),this.quaternion.multiply(xn),this}rotateOnWorldAxis(e,t){return xn.setFromAxisAngle(e,t),this.quaternion.premultiply(xn),this}rotateX(e){return this.rotateOnAxis(Dn,e)}rotateY(e){return this.rotateOnAxis(On,e)}rotateZ(e){return this.rotateOnAxis(kn,e)}translateOnAxis(e,t){return bn.copy(e).applyQuaternion(this.quaternion),this.position.add(bn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dn,e)}translateY(e){return this.translateOnAxis(On,e)}translateZ(e){return this.translateOnAxis(kn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Sn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Cn.copy(e):Cn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),wn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Sn.lookAt(wn,Cn,this.up):Sn.lookAt(Cn,wn,this.up),this.quaternion.setFromRotationMatrix(Sn),r&&(Sn.extractRotation(r.matrixWorld),xn.setFromRotationMatrix(Sn),this.quaternion.premultiply(xn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(Xe(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(An),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null):Xe(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(jn),Nn.child=e,this.dispatchEvent(Nn),Nn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Sn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Sn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Sn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(An),Mn.child=e,this.dispatchEvent(Mn),Mn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wn,e,Tn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(wn,En,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let e=this.children;for(let t=0,n=e.length;t<n;t++)e[t].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==``&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}};Pn.DEFAULT_UP=new R(0,1,0),Pn.DEFAULT_MATRIX_AUTO_UPDATE=!0,Pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new R,In=new R,Ln=new R,Rn=new R,zn=new R,Bn=new R,Vn=new R,Hn=new R,Un=new R,Wn=new R,Gn=new Dt,Kn=new Dt,qn=new Dt,Jn=class e{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Fn.subVectors(e,t),r.cross(Fn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Fn.subVectors(r,t),In.subVectors(n,t),Ln.subVectors(e,t);let a=Fn.dot(Fn),o=Fn.dot(In),s=Fn.dot(Ln),c=In.dot(In),l=In.dot(Ln),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Rn)!==null&&Rn.x>=0&&Rn.y>=0&&Rn.x+Rn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Rn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Rn.x),s.addScaledVector(a,Rn.y),s.addScaledVector(o,Rn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Gn.setScalar(0),Kn.setScalar(0),qn.setScalar(0),Gn.fromBufferAttribute(e,t),Kn.fromBufferAttribute(e,n),qn.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Gn,i.x),a.addScaledVector(Kn,i.y),a.addScaledVector(qn,i.z),a}static isFrontFacing(e,t,n,r){return Fn.subVectors(n,t),In.subVectors(e,t),Fn.cross(In).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),In.subVectors(this.a,this.b),Fn.cross(In).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;zn.subVectors(r,n),Bn.subVectors(i,n),Hn.subVectors(e,n);let s=zn.dot(Hn),c=Bn.dot(Hn);if(s<=0&&c<=0)return t.copy(n);Un.subVectors(e,r);let l=zn.dot(Un),u=Bn.dot(Un);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(zn,a);Wn.subVectors(e,i);let f=zn.dot(Wn),p=Bn.dot(Wn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(Bn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Vn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Vn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(zn,a).addScaledVector(Bn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Xn={h:0,s:0,l:0},Zn={h:0,s:0,l:0};function Qn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var z=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Le){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,gt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,gt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=gt.workingColorSpace){if(e=it(e,1),t=I(t,0,1),n=I(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Qn(i,r,e+1/3),this.g=Qn(i,r,e),this.b=Qn(i,r,e-1/3)}return gt.colorSpaceToWorking(this,r),this}setStyle(e,t=Le){function n(t){t!==void 0&&parseFloat(t)<1&&Ye(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:Ye(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);Ye(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Le){let n=Yn[e.toLowerCase()];return n===void 0?Ye(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=_t(e.r),this.g=_t(e.g),this.b=_t(e.b),this}copyLinearToSRGB(e){return this.r=vt(e.r),this.g=vt(e.g),this.b=vt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Le){return gt.workingToColorSpace($n.copy(this),e),Math.round(I($n.r*255,0,255))*65536+Math.round(I($n.g*255,0,255))*256+Math.round(I($n.b*255,0,255))}getHexString(e=Le){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=gt.workingColorSpace){gt.workingToColorSpace($n.copy(this),t);let n=$n.r,r=$n.g,i=$n.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=gt.workingColorSpace){return gt.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=Le){gt.workingToColorSpace($n.copy(this),e);let t=$n.r,n=$n.g,r=$n.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Zn);let n=at(Xn.h,Zn.h,t),r=at(Xn.s,Zn.s,t),i=at(Xn.l,Zn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new z;z.NAMES=Yn;var er=0,tr=class extends $e{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:er++}),this.uuid=rt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new z(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ve,this.stencilZFail=Ve,this.stencilZPass=Ve,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?Ye(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,this.name!==``&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(n.blending=this.blending),this.side!==0&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==204&&(n.blendSrc=this.blendSrc),this.blendDst!==205&&(n.blendDst=this.blendDst),this.blendEquation!==100&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(n.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==`round`&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==`round`&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},nr=class extends tr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new z(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},rr=ir();function ir(){let e=new ArrayBuffer(4),t=new Float32Array(e),n=new Uint32Array(e),r=new Uint32Array(512),i=new Uint32Array(512);for(let e=0;e<256;++e){let t=e-127;t<-27?(r[e]=0,r[e|256]=32768,i[e]=24,i[e|256]=24):t<-14?(r[e]=1024>>-t-14,r[e|256]=1024>>-t-14|32768,i[e]=-t-1,i[e|256]=-t-1):t<=15?(r[e]=t+15<<10,r[e|256]=t+15<<10|32768,i[e]=13,i[e|256]=13):t<128?(r[e]=31744,r[e|256]=64512,i[e]=24,i[e|256]=24):(r[e]=31744,r[e|256]=64512,i[e]=13,i[e|256]=13)}let a=new Uint32Array(2048),o=new Uint32Array(64),s=new Uint32Array(64);for(let e=1;e<1024;++e){let t=e<<13,n=0;for(;!(t&8388608);)t<<=1,n-=8388608;t&=-8388609,n+=947912704,a[e]=t|n}for(let e=1024;e<2048;++e)a[e]=939524096+(e-1024<<13);for(let e=1;e<31;++e)o[e]=e<<23;o[31]=0x47800000,o[32]=0x80000000;for(let e=33;e<63;++e)o[e]=0x80000000+(e-32<<23);o[63]=0xc7800000;for(let e=1;e<64;++e)e!==32&&(s[e]=1024);return{floatView:t,uint32View:n,baseTable:r,shiftTable:i,mantissaTable:a,exponentTable:o,offsetTable:s}}function ar(e){Math.abs(e)>65504&&Ye(`DataUtils.toHalfFloat(): Value out of range.`),e=I(e,-65504,65504),rr.floatView[0]=e;let t=rr.uint32View[0],n=t>>23&511;return rr.baseTable[n]+((t&8388607)>>rr.shiftTable[n])}function or(e){let t=e>>10;return rr.uint32View[0]=rr.mantissaTable[rr.offsetTable[t]+(e&1023)]+rr.exponentTable[t],rr.floatView[0]}var sr=class{static toHalfFloat(e){return ar(e)}static fromHalfFloat(e){return or(e)}},cr=new R,lr=new L,ur=0,dr=class{constructor(e,t,n=!1){if(Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:ur++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=He,this.updateRanges=[],this.gpuType=g,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)lr.fromBufferAttribute(this,t),lr.applyMatrix3(e),this.setXY(t,lr.x,lr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix3(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyMatrix4(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.applyNormalMatrix(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)cr.fromBufferAttribute(this,t),cr.transformDirection(e),this.setXYZ(t,cr.x,cr.y,cr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ot(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=st(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ot(t,this.array)),t}setX(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ot(t,this.array)),t}setY(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ot(t,this.array)),t}setZ(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ot(t,this.array)),t}setW(e,t){return this.normalized&&(t=st(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=st(t,this.array),n=st(n,this.array),r=st(r,this.array),i=st(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==``&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}},fr=class extends dr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},pr=class extends dr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},mr=class extends dr{constructor(e,t,n){super(new Float32Array(e),t,n)}},hr=0,gr=new sn,_r=new Pn,vr=new R,yr=new Nt,br=new Nt,xr=new R,Sr=class e extends $e{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hr++}),this.uuid=rt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(We(e)?pr:fr)(e,1):e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new dt().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return gr.makeRotationFromQuaternion(e),this.applyMatrix4(gr),this}rotateX(e){return gr.makeRotationX(e),this.applyMatrix4(gr),this}rotateY(e){return gr.makeRotationY(e),this.applyMatrix4(gr),this}rotateZ(e){return gr.makeRotationZ(e),this.applyMatrix4(gr),this}translate(e,t,n){return gr.makeTranslation(e,t,n),this.applyMatrix4(gr),this}scale(e,t,n){return gr.makeScale(e,t,n),this.applyMatrix4(gr),this}lookAt(e){return _r.lookAt(e),_r.updateMatrix(),this.applyMatrix4(_r.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vr).negate(),this.translate(vr.x,vr.y,vr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new mr(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&Ye(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Xe(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];yr.setFromBufferAttribute(n),this.morphTargetsRelative?(xr.addVectors(this.boundingBox.min,yr.min),this.boundingBox.expandByPoint(xr),xr.addVectors(this.boundingBox.max,yr.max),this.boundingBox.expandByPoint(xr)):(this.boundingBox.expandByPoint(yr.min),this.boundingBox.expandByPoint(yr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)Xe(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new R,1/0);else if(e){let n=this.boundingSphere.center;if(yr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];br.setFromBufferAttribute(n),this.morphTargetsRelative?(xr.addVectors(yr.min,br.min),yr.expandByPoint(xr),xr.addVectors(yr.max,br.max),yr.expandByPoint(xr)):(yr.expandByPoint(br.min),yr.expandByPoint(br.max))}yr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)xr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(xr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)xr.fromBufferAttribute(a,t),o&&(vr.fromBufferAttribute(e,t),xr.add(vr)),r=Math.max(r,n.distanceToSquared(xr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Xe(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv;this.hasAttribute(`tangent`)===!1&&this.setAttribute(`tangent`,new dr(new Float32Array(4*n.count),4));let a=this.getAttribute(`tangent`),o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new R,s[e]=new R;let c=new R,l=new R,u=new R,d=new L,f=new L,p=new L,m=new R,h=new R;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new R,y=new R,b=new R,x=new R;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0)n=new dr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new R,i=new R,a=new R,o=new R,s=new R,c=new R,l=new R,u=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)xr.fromBufferAttribute(e,t),xr.normalize(),e.setXYZ(t,xr.x,xr.y,xr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new dr(a,r,i)}if(this.index===null)return Ye(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.type,this.name!==``&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:`dispose`})}},Cr=new sn,wr=new on,Tr=new Zt,Er=new R,Dr=new R,Or=new R,kr=new R,Ar=new R,jr=new R,Mr=new R,Nr=new R,Pr=class extends Pn{constructor(e=new Sr,t=new nr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){jr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ar.fromBufferAttribute(s,e),a?jr.addScaledVector(Ar,r):jr.addScaledVector(Ar.sub(t),r))}t.add(jr)}return t}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tr.copy(n.boundingSphere),Tr.applyMatrix4(i),wr.copy(e.ray).recast(e.near),Tr.containsPoint(wr.origin)===!1&&(wr.intersectSphere(Tr,Er)===null||wr.origin.distanceToSquared(Er)>(e.far-e.near)**2)||(Cr.copy(i).invert(),wr.copy(e.ray).applyMatrix4(Cr),(n.boundingBox===null||wr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,wr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ir(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ir(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ir(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ir(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Fr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Nr.copy(s),Nr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Nr);return l<n.near||l>n.far?null:{distance:l,point:Nr.clone(),object:e}}function Ir(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Dr),e.getVertexPosition(c,Or),e.getVertexPosition(l,kr);let u=Fr(e,t,n,r,Dr,Or,kr,Mr);if(u){let e=new R;Jn.getBarycoord(Mr,Dr,Or,kr,e),i&&(u.uv=Jn.getInterpolatedAttribute(i,s,c,l,e,new L)),a&&(u.uv1=Jn.getInterpolatedAttribute(a,s,c,l,e,new L)),o&&(u.normal=Jn.getInterpolatedAttribute(o,s,c,l,e,new R),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new R,materialIndex:0};Jn.getNormal(Dr,Or,kr,t.normal),u.face=t,u.barycoord=e}return u}var Lr=class e extends Sr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new mr(c,3)),this.setAttribute(`normal`,new mr(l,3)),this.setAttribute(`uv`,new mr(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new R;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Rr(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(Ye(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone():Array.isArray(i)?t[n][r]=i.slice():t[n][r]=i}}return t}function zr(e){let t={};for(let n=0;n<e.length;n++){let r=Rr(e[n]);for(let e in r)t[e]=r[e]}return t}function Br(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Vr(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:gt.workingColorSpace}var Hr={clone:Rr,merge:zr},Ur=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Wr=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Gr=class extends tr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ur,this.fragmentShader=Wr,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Rr(e.uniforms),this.uniformsGroups=Br(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Kr=class extends Pn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new sn,this.projectionMatrix=new sn,this.projectionMatrixInverse=new sn,this.coordinateSystem=Ue,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},qr=new R,Jr=new L,Yr=new L,Xr=class extends Kr{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=nt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return nt*2*Math.atan(Math.tan(tt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){qr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qr.x,qr.y).multiplyScalar(-e/qr.z),qr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(qr.x,qr.y).multiplyScalar(-e/qr.z)}getViewSize(e,t){return this.getViewBounds(e,Jr,Yr),t.subVectors(Yr,Jr)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Zr=-90,Qr=1,$r=class extends Pn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Xr(Zr,Qr,e,t);r.layers=this.layers,this.add(r);let i=new Xr(Zr,Qr,e,t);i.layers=this.layers,this.add(i);let a=new Xr(Zr,Qr,e,t);a.layers=this.layers,this.add(a);let o=new Xr(Zr,Qr,e,t);o.layers=this.layers,this.add(o);let s=new Xr(Zr,Qr,e,t);s.layers=this.layers,this.add(s);let c=new Xr(Zr,Qr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,i),e.setRenderTarget(n,1,r),e.render(t,a),e.setRenderTarget(n,2,r),e.render(t,o),e.setRenderTarget(n,3,r),e.render(t,s),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ei=class extends Et{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ti=class extends kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ei(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Lr(5,5,5),i=new Gr({name:`CubemapFromEquirect`,uniforms:Rr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Pr(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new $r(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ni=class extends Pn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ri={type:`move`},ii=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ni,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ni,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ni,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ri)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ni;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},ai=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new z(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},oi=class extends Pn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _n,this.environmentIntensity=1,this.environmentRotation=new _n,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},si=class extends Et{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ci=new R,li=new R,ui=new dt,di=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ci.subVectors(n,t).cross(li.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(ci),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let i=-(e.start.dot(this.normal)+this.constant)/r;return i<0||i>1?null:t.copy(e.start).addScaledVector(n,i)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ui.getNormalMatrix(e),r=this.coplanarPoint(ci).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fi=new Zt,pi=new L(.5,.5),mi=new R,hi=class{constructor(e=new di,t=new di,n=new di,r=new di,i=new di,a=new di){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ue,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fi)}intersectsSprite(e){return fi.center.set(0,0,0),fi.radius=.7071067811865476+pi.distanceTo(e.center),fi.applyMatrix4(e.matrixWorld),this.intersectsSphere(fi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(mi.x=r.normal.x>0?e.max.x:e.min.x,mi.y=r.normal.y>0?e.max.y:e.min.y,mi.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(mi)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},gi=class extends tr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new z(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},_i=new sn,vi=new on,yi=new Zt,bi=new R,xi=class extends Pn{constructor(e=new Sr,t=new gi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),yi.copy(n.boundingSphere),yi.applyMatrix4(r),yi.radius+=i,e.ray.intersectsSphere(yi)===!1)return;_i.copy(r).invert(),vi.copy(e.ray).applyMatrix4(_i);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);bi.fromBufferAttribute(l,n),Si(bi,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)bi.fromBufferAttribute(l,a),Si(bi,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Si(e,t,n,r,i,a,o){let s=vi.distanceSqToPoint(e);if(s<n){let n=new R;vi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ci=class extends Et{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},wi=class extends Et{constructor(e,t,n=h,i,a,o,s=r,c=r,l,u=E,d=1){if(u!==1026&&u!==1027)throw Error(`DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new St(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ti=class extends Et{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ei=class e extends Sr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new R,l=new L;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new mr(a,3)),this.setAttribute(`normal`,new mr(o,3)),this.setAttribute(`uv`,new mr(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},B=class e extends Sr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new mr(u,3)),this.setAttribute(`normal`,new mr(d,3)),this.setAttribute(`uv`,new mr(f,2));function _(){let a=new R,_=new R,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new L,m=new R,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Di=class e extends B{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Ye(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new L:new R);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new R,r=[],i=[],a=[],o=new R,s=new sn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new R)}i[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(I(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(I(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},ki=class extends Oi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new L){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ai=class extends ki{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ji(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Mi=new R,Ni=new ji,Pi=new ji,Fi=new ji,Ii=class extends Oi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new R){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Mi.subVectors(r[0],r[1]).add(r[0]),c=Mi);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Mi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Mi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ni.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Pi.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Fi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ni.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Pi.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Fi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ni.calc(s),Pi.calc(s),Fi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Li(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Ri(e,t){let n=1-e;return n*n*t}function zi(e,t){return 2*(1-e)*e*t}function Bi(e,t){return e*e*t}function Vi(e,t,n,r){return Ri(e,t)+zi(e,n)+Bi(e,r)}function Hi(e,t){let n=1-e;return n*n*n*t}function Ui(e,t){let n=1-e;return 3*n*n*e*t}function Wi(e,t){return 3*(1-e)*e*e*t}function Gi(e,t){return e*e*e*t}function Ki(e,t,n,r,i){return Hi(e,t)+Ui(e,n)+Wi(e,r)+Gi(e,i)}var qi=class extends Oi{constructor(e=new L,t=new L,n=new L,r=new L){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ki(e,r.x,i.x,a.x,o.x),Ki(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ji=class extends Oi{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ki(e,r.x,i.x,a.x,o.x),Ki(e,r.y,i.y,a.y,o.y),Ki(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Yi=class extends Oi{constructor(e=new L,t=new L){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new L){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new L){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xi=class extends Oi{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Zi=class extends Oi{constructor(e=new L,t=new L,n=new L){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new L){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Vi(e,r.x,i.x,a.x),Vi(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qi=class extends Oi{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Vi(e,r.x,i.x,a.x),Vi(e,r.y,i.y,a.y),Vi(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$i=class extends Oi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new L){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Li(o,s.x,c.x,l.x,u.x),Li(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new L().fromArray(n))}return this}},ea=Object.freeze({__proto__:null,ArcCurve:Ai,CatmullRomCurve3:Ii,CubicBezierCurve:qi,CubicBezierCurve3:Ji,EllipseCurve:ki,LineCurve:Yi,LineCurve3:Xi,QuadraticBezierCurve:Zi,QuadraticBezierCurve3:Qi,SplineCurve:$i}),ta=class extends Oi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ea[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ea[n.type]().fromJSON(n))}return this}},na=class extends ta{constructor(e){super(),this.type=`Path`,this.currentPoint=new L,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Yi(this.currentPoint.clone(),new L(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Zi(this.currentPoint.clone(),new L(e,t),new L(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new qi(this.currentPoint.clone(),new L(e,t),new L(n,r),new L(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new $i([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ki(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},ra=class extends na{constructor(e){super(e),this.uuid=rt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new na().fromJSON(n))}return this}};function ia(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=aa(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=fa(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return sa(a,o,n,s,c,l,0),o}function aa(e,t,n,r,i){let a;if(i===Ia(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Na(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Na(i/r|0,e[i],e[i+1],a);return a&&Ta(a,a.next)&&(Pa(a),a=a.next),a}function oa(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Ta(n,n.next)||wa(n.prev,n,n.next)===0)){if(Pa(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function sa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&_a(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?la(e,r,i,a):ca(e))t.push(c.i,e.i,l.i),Pa(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=ua(oa(e),t),sa(e,t,n,r,i,a,2)):o===2&&da(e,t,n,r,i,a):sa(oa(e),t,n,r,i,a,1);break}}}function ca(e){let t=e.prev,n=e,r=e.next;if(wa(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Sa(i,s,a,c,o,l,m.x,m.y)&&wa(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function la(e,t,n,r){let i=e.prev,a=e,o=e.next;if(wa(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=ya(p,m,t,n,r),v=ya(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Sa(s,u,c,d,l,f,y.x,y.y)&&wa(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Sa(s,u,c,d,l,f,b.x,b.y)&&wa(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Sa(s,u,c,d,l,f,y.x,y.y)&&wa(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Sa(s,u,c,d,l,f,b.x,b.y)&&wa(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function ua(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Ta(r,i)&&Ea(r,n,n.next,i)&&Aa(r,i)&&Aa(i,r)&&(t.push(r.i,n.i,i.i),Pa(n),Pa(n.next),n=e=i),n=n.next}while(n!==e);return oa(n)}function da(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Ca(o,e)){let s=Ma(o,e);o=oa(o,o.next),s=oa(s,s.next),sa(o,t,n,r,i,a,0),sa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function fa(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=aa(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ba(o))}i.sort(pa);for(let e=0;e<i.length;e++)n=ma(i[e],n);return n}function pa(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function ma(e,t){let n=ha(e,t);if(!n)return t;let r=Ma(n,e);return oa(r,r.next),oa(n,n.next)}function ha(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Ta(e,n))return n;do{if(Ta(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&xa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Aa(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&ga(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function ga(e,t){return wa(e.prev,e,t.prev)<0&&wa(t.next,e,e.next)<0}function _a(e,t,n,r){let i=e;do i.z===0&&(i.z=ya(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,va(i)}function va(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function ya(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ba(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function xa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Sa(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&xa(e,t,n,r,i,a,o,s)}function Ca(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!ka(e,t)&&(Aa(e,t)&&Aa(t,e)&&ja(e,t)&&(wa(e.prev,e,t.prev)||wa(e,t.prev,t))||Ta(e,t)&&wa(e.prev,e,e.next)>0&&wa(t.prev,t,t.next)>0)}function wa(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Ta(e,t){return e.x===t.x&&e.y===t.y}function Ea(e,t,n,r){let i=Oa(wa(e,t,n)),a=Oa(wa(e,t,r)),o=Oa(wa(n,r,e)),s=Oa(wa(n,r,t));return!!(i!==a&&o!==s||i===0&&Da(e,n,t)||a===0&&Da(e,r,t)||o===0&&Da(n,e,r)||s===0&&Da(n,t,r))}function Da(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Oa(e){return e>0?1:e<0?-1:0}function ka(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ea(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Aa(e,t){return wa(e.prev,e,e.next)<0?wa(e,t,e.next)>=0&&wa(e,e.prev,t)>=0:wa(e,t,e.prev)<0||wa(e,e.next,t)<0}function ja(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ma(e,t){let n=Fa(e.i,e.x,e.y),r=Fa(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Na(e,t,n,r){let i=Fa(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Pa(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Fa(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ia(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var La=class{static triangulate(e,t,n=2){return ia(e,t,n)}},Ra=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];za(e),Ba(n,e);let a=e.length;t.forEach(za);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Ba(n,t[e]);let o=La.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function za(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Ba(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Va=class e extends Sr{constructor(e=new ra([new L(.5,.5),new L(-.5,.5),new L(-.5,-.5),new L(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new mr(r,3)),this.setAttribute(`uv`,new mr(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Ha:t.UVGenerator,g,_=!1,v,y,b,x;m&&(g=m.getSpacedPoints(s),_=!0,l=!1,v=m.computeFrenetFrames(s,!1),y=new R,b=new R,x=new R),l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Ra.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Ra.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function ee(e,t,n){return t||Xe(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let te=C.length;function O(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new L(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new L(r/a,i/a)}let ne=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),ne[e]=O(D[e],D[n],D[r]);let re=[],k,A=ne.concat();for(let e=0,t=E;e<t;e++){let t=w[e];k=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),k[e]=O(t[e],t[r],t[i]);re.push(k),A=A.concat(k)}let j;if(p===0)j=Ra.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=ee(D[t],ne[t],a);ce(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];k=re[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=ee(n[e],k[e],a);ce(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}j=Ra.triangulateShape(e,t)}let M=j.length,ie=d+f;for(let e=0;e<te;e++){let t=l?ee(C[e],A[e],ie):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ce(x.x,x.y,x.z)):ce(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<te;t++){let n=l?ee(C[t],A[t],ie):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ce(x.x,x.y,x.z)):ce(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=ee(D[e],ne[e],r);ce(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];k=re[e];for(let e=0,i=t.length;e<i;e++){let i=ee(t[e],k[e],r);_?ce(i.x,i.y+g[s-1].y,g[s-1].x+n):ce(i.x,i.y,c+n)}}}ae(),oe();function ae(){let e=r.length/3;if(l){let e=0,t=te*e;for(let e=0;e<M;e++){let n=j[e];le(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=te*e;for(let e=0;e<M;e++){let n=j[e];le(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<M;e++){let t=j[e];le(t[2],t[1],t[0])}for(let e=0;e<M;e++){let t=j[e];le(t[0]+te*s,t[1]+te*s,t[2]+te*s)}}n.addGroup(e,r.length/3-e,0)}function oe(){let e=r.length/3,t=0;se(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];se(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function se(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=te*e,a=te*(e+1);ue(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ce(e,t,n){a.push(e),a.push(t),a.push(n)}function le(e,t,i){de(e),de(t),de(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);fe(o[0]),fe(o[1]),fe(o[2])}function ue(e,t,i,a){de(e),de(t),de(a),de(t),de(i),de(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);fe(s[0]),fe(s[1]),fe(s[3]),fe(s[1]),fe(s[2]),fe(s[3])}function de(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function fe(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Ua(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ea[i.type]().fromJSON(i)),new e(r,t.options)}},Ha={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new L(a,o),new L(s,c),new L(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new L(o,1-c),new L(l,1-d),new L(f,1-m),new L(h,1-_)]:[new L(s,1-c),new L(u,1-d),new L(p,1-m),new L(g,1-_)]}};function Ua(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Wa=class e extends Sr{constructor(e=[new L(0,-.5),new L(.5,0),new L(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=I(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new R,d=new L,f=new R,p=new R,m=new R,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new mr(a,3)),this.setAttribute(`uv`,new mr(o,2)),this.setAttribute(`normal`,new mr(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Ga=class e extends Sr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new mr(p,3)),this.setAttribute(`normal`,new mr(m,3)),this.setAttribute(`uv`,new mr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ka=class e extends Sr{constructor(e=new ra([new L(0,.5),new L(-.5,-.5),new L(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new mr(r,3)),this.setAttribute(`normal`,new mr(i,3)),this.setAttribute(`uv`,new mr(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Ra.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Ra.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Ra.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return qa(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function qa(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Ja=class e extends Sr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new R,d=new R,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=0;f===0&&a===0?v=.5/t:f===n&&s===Math.PI&&(v=-.5/t);for(let n=0;n<=t;n++){let s=n/t;u.x=-e*Math.cos(r+s*i)*Math.sin(a+_*o),u.y=e*Math.cos(a+_*o),u.z=e*Math.sin(r+s*i)*Math.sin(a+_*o),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(s+v,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new mr(p,3)),this.setAttribute(`normal`,new mr(m,3)),this.setAttribute(`uv`,new mr(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Ya=class e extends Sr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i},n=Math.floor(n),r=Math.floor(r);let a=[],o=[],s=[],c=[],l=new R,u=new R,d=new R;for(let a=0;a<=n;a++)for(let f=0;f<=r;f++){let p=f/r*i,m=a/n*Math.PI*2;u.x=(e+t*Math.cos(m))*Math.cos(p),u.y=(e+t*Math.cos(m))*Math.sin(p),u.z=t*Math.sin(m),o.push(u.x,u.y,u.z),l.x=e*Math.cos(p),l.y=e*Math.sin(p),d.subVectors(u,l).normalize(),s.push(d.x,d.y,d.z),c.push(f/r),c.push(a/n)}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,o=(r+1)*(e-1)+t,s=(r+1)*e+t;a.push(n,i,s),a.push(i,o,s)}this.setIndex(a),this.setAttribute(`position`,new mr(o,3)),this.setAttribute(`normal`,new mr(s,3)),this.setAttribute(`uv`,new mr(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}},Xa=class extends Gr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Za=class extends tr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new z(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new z(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _n,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qa=class extends Za{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new L(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return I(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new z(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new z(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new z(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},$a=class extends tr{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type=`MeshNormalMaterial`,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new L(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}},eo=class extends tr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=Fe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},to=class extends tr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function no(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function ro(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var io=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`call to abstract method`)}intervalChanged_(){}},ao=class extends io{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Me,endingEnd:Me}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ne:i=e,o=2*t-n;break;case Pe:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ne:a=e,s=2*n-t;break;case Pe:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},oo=class extends io{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},so=class extends io{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},co=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=no(t,this.TimeBufferType),this.values=no(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:no(e.times,Array),values:no(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new so(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ao(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case P:t=this.InterpolantFactoryMethodDiscrete;break;case je:t=this.InterpolantFactoryMethodLinear;break;case F:t=this.InterpolantFactoryMethodSmooth}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return Ye(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return P;case this.InterpolantFactoryMethodLinear:return je;case this.InterpolantFactoryMethodSmooth:return F}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(Xe(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(Xe(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){Xe(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){Xe(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ro(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){Xe(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===F,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,n}};co.prototype.ValueTypeName=``,co.prototype.TimeBufferType=Float32Array,co.prototype.ValueBufferType=Float32Array,co.prototype.DefaultInterpolation=je;var lo=class extends co{constructor(e,t,n){super(e,t,n)}};lo.prototype.ValueTypeName=`bool`,lo.prototype.ValueBufferType=Array,lo.prototype.DefaultInterpolation=P,lo.prototype.InterpolantFactoryMethodLinear=void 0,lo.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends co{constructor(e,t,n,r){super(e,t,n,r)}};uo.prototype.ValueTypeName=`color`;var fo=class extends co{constructor(e,t,n,r){super(e,t,n,r)}};fo.prototype.ValueTypeName=`number`;var po=class extends io{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)ct.slerpFlat(i,0,a,c-o,a,c,s);return i}},mo=class extends co{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new po(this.times,this.values,this.getValueSize(),e)}};mo.prototype.ValueTypeName=`quaternion`,mo.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends co{constructor(e,t,n){super(e,t,n)}};ho.prototype.ValueTypeName=`string`,ho.prototype.ValueBufferType=Array,ho.prototype.DefaultInterpolation=P,ho.prototype.InterpolantFactoryMethodLinear=void 0,ho.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends co{constructor(e,t,n,r){super(e,t,n,r)}};go.prototype.ValueTypeName=`vector`;var _o=class extends Pn{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new z(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},vo=new sn,yo=new R,bo=new R,xo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new L(512,512),this.mapType=u,this.map=null,this.mapPass=null,this.matrix=new sn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new hi,this._frameExtents=new L(1,1),this._viewportCount=1,this._viewports=[new Dt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;yo.setFromMatrixPosition(e.matrixWorld),t.position.copy(yo),bo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(bo),t.updateMatrixWorld(),vo.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(vo,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(vo)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},So=class extends xo{constructor(){super(new Xr(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=nt*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},Co=class extends _o{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(Pn.DEFAULT_UP),this.updateMatrix(),this.target=new Pn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new So}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wo=new sn,To=new R,Eo=new R,Do=class extends xo{constructor(){super(new Xr(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new L(4,2),this._viewportCount=6,this._viewports=[new Dt(2,1,1,1),new Dt(0,1,1,1),new Dt(3,1,1,1),new Dt(1,1,1,1),new Dt(3,0,1,1),new Dt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,i=e.distance||n.far;i!==n.far&&(n.far=i,n.updateProjectionMatrix()),To.setFromMatrixPosition(e.matrixWorld),n.position.copy(To),Eo.copy(n.position),Eo.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Eo),n.updateMatrixWorld(),r.makeTranslation(-To.x,-To.y,-To.z),wo.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wo,n.coordinateSystem,n.reversedDepth)}},Oo=class extends _o{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Do}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},ko=class extends Kr{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Ao=class extends Xr{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},jo=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=performance.now();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}},Mo=`\\[\\]\\.:\\/`,No=RegExp(`[\\[\\]\\.:\\/]`,`g`),Po=`[^\\[\\]\\.:\\/]`,Fo=`[^`+Mo.replace(`\\.`,``)+`]`,Io=`((?:WC+[\\/:])*)`.replace(`WC`,Po),Lo=`(WCOD+)?`.replace(`WCOD`,Fo),Ro=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Po),zo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Po),Bo=RegExp(`^`+Io+Lo+Ro+zo+`$`),Vo=[`material`,`materials`,`bones`,`map`],Ho=class{constructor(e,t,n){let r=n||Uo.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Uo=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(No,``)}static parseTrackName(e){let t=Bo.exec(e);if(t===null)throw Error(`PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Vo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ye(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){Xe(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){Xe(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){Xe(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){Xe(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){Xe(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){Xe(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){Xe(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){Xe(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){Xe(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){Xe(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Uo.Composite=Ho,Uo.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Uo.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Uo.prototype.GetterByBindingType=[Uo.prototype._getValue_direct,Uo.prototype._getValue_array,Uo.prototype._getValue_arrayElement,Uo.prototype._getValue_toArray],Uo.prototype.SetterByBindingTypeAndVersioning=[[Uo.prototype._setValue_direct,Uo.prototype._setValue_direct_setNeedsUpdate,Uo.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Uo.prototype._setValue_array,Uo.prototype._setValue_array_setNeedsUpdate,Uo.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Uo.prototype._setValue_arrayElement,Uo.prototype._setValue_arrayElement_setNeedsUpdate,Uo.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Uo.prototype._setValue_fromArray,Uo.prototype._setValue_fromArray_setNeedsUpdate,Uo.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wo=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=I(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(I(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}},Go=new R,Ko=new R,qo=new R,Jo=new R,Yo=new R,Xo=new R,Zo=new R,Qo=class{constructor(e=new R,t=new R){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Go.subVectors(e,this.start),Ko.subVectors(this.end,this.start);let n=Ko.dot(Ko),r=Ko.dot(Go)/n;return t&&(r=I(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=Xo,n=Zo){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;qo.subVectors(c,o),Jo.subVectors(l,s),Yo.subVectors(o,s);let u=qo.dot(qo),d=Jo.dot(Jo),f=Jo.dot(Yo);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.sub(n),t.dot(t);if(u<=r)i=0,a=f/d,a=I(a,0,1);else{let e=qo.dot(Yo);if(d<=r)a=0,i=I(-e/u,0,1);else{let t=qo.dot(Jo),n=u*d-t*t;i=n===0?0:I((t*f-e*d)/n,0,1),a=(t*i+f)/d,a<0?(a=0,i=I(-e/u,0,1)):a>1&&(a=1,i=I((t-e)/u,0,1))}}return t.copy(o).add(qo.multiplyScalar(i)),n.copy(s).add(Jo.multiplyScalar(a)),t.sub(n),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function $o(e,t,n,r){let i=es(r);switch(n){case C:return e*t;case ee:case te:return e*t/i.components*i.byteLength;case O:case ne:return e*t*2/i.components*i.byteLength;case w:return e*t*3/i.components*i.byteLength;case T:case re:return e*t*4/i.components*i.byteLength;case k:case A:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case j:case M:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ae:case se:return Math.max(e,16)*Math.max(t,8)/4;case ie:case oe:return Math.max(e,8)*Math.max(t,8)/2;case ce:case le:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ue:case de:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case me:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case he:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ge:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case ye:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case be:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Ce:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case we:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Te:case Ee:case De:return Math.ceil(e/4)*Math.ceil(t/4)*16;case N:case Oe:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ke:case Ae:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function es(e){switch(e){case u:case d:return{byteLength:1,components:1};case p:case f:case _:return{byteLength:2,components:1};case v:case y:return{byteLength:2,components:4};case h:case m:case g:return{byteLength:4,components:1};case x:case S:return{byteLength:4,components:3}}throw Error(`Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`181`}})),typeof window<`u`&&(window.__THREE__?Ye(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`181`);function ts(){let e=null,t=!1,n=null,r=null;function i(t,a){n(t,a),r=e.requestAnimationFrame(i)}return{start:function(){t!==!0&&n!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function ns(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var rs={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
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
#endif`,color_fragment:`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR_ALPHA )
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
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
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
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
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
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
		return vec3( texture2D( gradientMap, coord ).r );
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
#endif`,lights_toon_fragment:`ToonMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 uv = vec2( roughness, dotNV );
	return texture2D( dfgLUT, uv ).rg;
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
vec3 BRDF_GGX_Multiscatter( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 singleScatter = BRDF_GGX( lightDir, viewDir, normal, material );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 dfgV = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNV * dotNV), 0.0, dotNV), material.roughness );
	vec2 dfgL = DFGApprox( vec3(0.0, 0.0, 1.0), vec3(sqrt(1.0 - dotNL * dotNL), 0.0, dotNL), material.roughness );
	vec3 FssEss_V = material.specularColor * dfgV.x + material.specularF90 * dfgV.y;
	vec3 FssEss_L = material.specularColor * dfgL.x + material.specularF90 * dfgL.y;
	float Ess_V = dfgV.x + dfgV.y;
	float Ess_L = dfgL.x + dfgL.y;
	float Ems_V = 1.0 - Ess_V;
	float Ems_L = 1.0 - Ess_L;
	vec3 Favg = material.specularColor + ( 1.0 - material.specularColor ) * 0.047619;
	vec3 Fms = FssEss_V * FssEss_L * Favg / ( 1.0 - Ems_V * Ems_L * Favg * Favg + EPSILON );
	float compensationFactor = Ems_V * Ems_L;
	vec3 multiScatter = Fms * compensationFactor;
	return singleScatter + multiScatter;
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
	reflectedLight.directSpecular += irradiance * BRDF_GGX_Multiscatter( directLight.direction, geometryViewDir, geometryNormal, material );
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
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
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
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
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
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
}`,distanceRGBA_vert:`#define DISTANCE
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
}`,distanceRGBA_frag:`#define DISTANCE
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
}`},V={common:{diffuse:{value:new z(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new dt}},envmap:{envMap:{value:null},envMapRotation:{value:new dt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new dt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new dt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new dt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new dt},normalScale:{value:new L(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new dt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new dt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new dt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new dt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new z(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new z(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0},uvTransform:{value:new dt}},sprite:{diffuse:{value:new z(0xffffff)},opacity:{value:1},center:{value:new L(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new dt},alphaMap:{value:null},alphaMapTransform:{value:new dt},alphaTest:{value:0}}},is={basic:{uniforms:zr([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.fog]),vertexShader:rs.meshbasic_vert,fragmentShader:rs.meshbasic_frag},lambert:{uniforms:zr([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new z(0)}}]),vertexShader:rs.meshlambert_vert,fragmentShader:rs.meshlambert_frag},phong:{uniforms:zr([V.common,V.specularmap,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.fog,V.lights,{emissive:{value:new z(0)},specular:{value:new z(1118481)},shininess:{value:30}}]),vertexShader:rs.meshphong_vert,fragmentShader:rs.meshphong_frag},standard:{uniforms:zr([V.common,V.envmap,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.roughnessmap,V.metalnessmap,V.fog,V.lights,{emissive:{value:new z(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rs.meshphysical_vert,fragmentShader:rs.meshphysical_frag},toon:{uniforms:zr([V.common,V.aomap,V.lightmap,V.emissivemap,V.bumpmap,V.normalmap,V.displacementmap,V.gradientmap,V.fog,V.lights,{emissive:{value:new z(0)}}]),vertexShader:rs.meshtoon_vert,fragmentShader:rs.meshtoon_frag},matcap:{uniforms:zr([V.common,V.bumpmap,V.normalmap,V.displacementmap,V.fog,{matcap:{value:null}}]),vertexShader:rs.meshmatcap_vert,fragmentShader:rs.meshmatcap_frag},points:{uniforms:zr([V.points,V.fog]),vertexShader:rs.points_vert,fragmentShader:rs.points_frag},dashed:{uniforms:zr([V.common,V.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rs.linedashed_vert,fragmentShader:rs.linedashed_frag},depth:{uniforms:zr([V.common,V.displacementmap]),vertexShader:rs.depth_vert,fragmentShader:rs.depth_frag},normal:{uniforms:zr([V.common,V.bumpmap,V.normalmap,V.displacementmap,{opacity:{value:1}}]),vertexShader:rs.meshnormal_vert,fragmentShader:rs.meshnormal_frag},sprite:{uniforms:zr([V.sprite,V.fog]),vertexShader:rs.sprite_vert,fragmentShader:rs.sprite_frag},background:{uniforms:{uvTransform:{value:new dt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rs.background_vert,fragmentShader:rs.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new dt}},vertexShader:rs.backgroundCube_vert,fragmentShader:rs.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rs.cube_vert,fragmentShader:rs.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rs.equirect_vert,fragmentShader:rs.equirect_frag},distanceRGBA:{uniforms:zr([V.common,V.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rs.distanceRGBA_vert,fragmentShader:rs.distanceRGBA_frag},shadow:{uniforms:zr([V.lights,V.fog,{color:{value:new z(0)},opacity:{value:1}}]),vertexShader:rs.shadow_vert,fragmentShader:rs.shadow_frag}};is.physical={uniforms:zr([is.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new dt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new dt},clearcoatNormalScale:{value:new L(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new dt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new dt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new dt},sheen:{value:0},sheenColor:{value:new z(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new dt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new dt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new dt},transmissionSamplerSize:{value:new L},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new dt},attenuationDistance:{value:0},attenuationColor:{value:new z(0)},specularColor:{value:new z(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new dt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new dt},anisotropyVector:{value:new L},anisotropyMap:{value:null},anisotropyMapTransform:{value:new dt}}]),vertexShader:rs.meshphysical_vert,fragmentShader:rs.meshphysical_frag};var as={r:0,b:0,g:0},os=new _n,ss=new sn;function cs(e,t,n,r,i,a,o){let s=new z(0),c=a===!0?0:1,l,u,d=null,f=0,p=null;function m(e){let r=e.isScene===!0?e.background:null;return r&&r.isTexture&&(r=(e.backgroundBlurriness>0?n:t).get(r)),r}function h(t){let n=!1,i=m(t);i===null?_(s,c):i&&i.isColor&&(_(i,1),n=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?r.buffers.color.setClear(0,0,0,1,o):a===`alpha-blend`&&r.buffers.color.setClear(0,0,0,0,o),(e.autoClear||n)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function g(t,n){let r=m(n);r&&(r.isCubeTexture||r.mapping===306)?(u===void 0&&(u=new Pr(new Lr(1,1,1),new Gr({name:`BackgroundCubeMaterial`,uniforms:Rr(is.backgroundCube.uniforms),vertexShader:is.backgroundCube.vertexShader,fragmentShader:is.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute(`normal`),u.geometry.deleteAttribute(`uv`),u.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),os.copy(n.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,r.isCubeTexture&&r.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),u.material.uniforms.envMap.value=r,u.material.uniforms.flipEnvMap.value=r.isCubeTexture&&r.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(ss.makeRotationFromEuler(os)),u.material.toneMapped=gt.getTransfer(r.colorSpace)!==Be,(d!==r||f!==r.version||p!==e.toneMapping)&&(u.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),u.layers.enableAll(),t.unshift(u,u.geometry,u.material,0,0,null)):r&&r.isTexture&&(l===void 0&&(l=new Pr(new Ga(2,2),new Gr({name:`BackgroundMaterial`,uniforms:Rr(is.background.uniforms),vertexShader:is.background.vertexShader,fragmentShader:is.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=r,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.toneMapped=gt.getTransfer(r.colorSpace)!==Be,r.matrixAutoUpdate===!0&&r.updateMatrix(),l.material.uniforms.uvTransform.value.copy(r.matrix),(d!==r||f!==r.version||p!==e.toneMapping)&&(l.material.needsUpdate=!0,d=r,f=r.version,p=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null))}function _(t,n){t.getRGB(as,Vr(e)),r.buffers.color.setClear(as.r,as.g,as.b,n,o)}function v(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(e,t=1){s.set(e),c=t,_(s,c)},getClearAlpha:function(){return c},setClearAlpha:function(e){c=e,_(s,c)},render:h,addToRenderList:g,dispose:v}}function ls(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n){let i=n.wireframe===!0,a=r[e.id];a===void 0&&(a={},r[e.id]=a);let o=a[t.id];o===void 0&&(o={},a[t.id]=o);let s=o[i];return s===void 0&&(s=f(c()),o[i]=s),s}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,p=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){w();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n)u(n[e].object),delete n[e];delete t[e]}delete r[e.id]}function C(e){for(let t in r){let n=r[t];if(n[e.id]===void 0)continue;let i=n[e.id];for(let e in i)u(i[e].object),delete i[e];delete n[e.id]}}function w(){T(),o=!0,a!==i&&(a=i,l(a.object))}function T(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:w,resetDefaultState:T,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function us(e,t,n){let r;function i(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=i,this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)},this.renderMultiDrawInstances=function(e,a,o,s){if(o===0)return;let c=t.get(`WEBGL_multi_draw`);if(c===null)for(let t=0;t<e.length;t++)i(e[t],a[t],s[t]);else{c.multiDrawArraysInstancedWEBGL(r,e,0,a,0,s,0,o);let t=0;for(let e=0;e<o;e++)t+=a[e]*s[e];n.update(t,r,1)}}}function ds(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE)&&n!==1015&&!i)}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Ye(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.logarithmicDepthBuffer===!0,f=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=m>0,S=e.getParameter(e.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:d,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,vertexTextures:x,maxSamples:S}}function fs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new di,s=new dt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}function ps(e){let t=new WeakMap;function n(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function r(r){if(r&&r.isTexture){let a=r.mapping;if(a===303||a===304){if(t.has(r))return n(t.get(r).texture,r.mapping);{let a=r.image;if(a&&a.height>0){let o=new ti(a.height);return o.fromEquirectangularTexture(e,r),t.set(r,o),r.addEventListener(`dispose`,i),n(o.texture,r.mapping)}return null}}}return r}function i(e){let n=e.target;n.removeEventListener(`dispose`,i);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function a(){t=new WeakMap}return{get:r,dispose:a}}var ms=4,hs=[.125,.215,.35,.446,.526,.582],gs=20,_s=256,vs=new ko,ys=new z,bs=null,xs=0,Ss=0,Cs=!1,ws=new R,Ts=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._sigmas=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=ws}=i;bs=this._renderer.getRenderTarget(),xs=this._renderer.getActiveCubeFace(),Ss=this._renderer.getActiveMipmapLevel(),Cs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ms(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=js(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(bs,xs,Ss),this._renderer.xr.enabled=Cs,e.scissorTest=!1,Os(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),bs=this._renderer.getRenderTarget(),xs=this._renderer.getActiveCubeFace(),Ss=this._renderer.getActiveMipmapLevel(),Cs=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:o,minFilter:o,generateMipmaps:!1,type:_,format:T,colorSpace:Re,depthBuffer:!1},r=Ds(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ds(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods,sigmas:this._sigmas}=Es(r)),this._blurMaterial=As(r,e,t),this._ggxMaterial=ks(r,e,t)}return r}_compileMaterial(e){let t=new Pr(new Sr,e);this._renderer.compile(t,vs)}_sceneToCubeUV(e,t,n,r,i){let a=new Xr(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(ys),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Pr(new Lr,new nr({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(ys),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;Os(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ms()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=js());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;Os(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,vs)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(.05+c*.95),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-ms?n-d+ms:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,Os(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,vs),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,Os(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,vs)}_blur(e,t,n,r,i){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,r,`latitudinal`,i),this._halfBlur(a,e,n,n,r,`longitudinal`,i)}_halfBlur(e,t,n,r,i,a,o){let s=this._renderer,c=this._blurMaterial;a!==`latitudinal`&&a!==`longitudinal`&&Xe(`blur direction must be either latitudinal or longitudinal!`);let l=this._lodMeshes[r];l.material=c;let u=c.uniforms,d=this._sizeLods[n]-1,f=isFinite(i)?Math.PI/(2*d):2*Math.PI/39,p=i/f,m=isFinite(i)?1+Math.floor(3*p):gs;m>gs&&Ye(`sigmaRadians, ${i}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gs}`);let h=[],g=0;for(let e=0;e<gs;++e){let t=e/p,n=Math.exp(-t*t/2);h.push(n),e===0?g+=n:e<m&&(g+=2*n)}for(let e=0;e<h.length;e++)h[e]=h[e]/g;u.envMap.value=e.texture,u.samples.value=m,u.weights.value=h,u.latitudinal.value=a===`latitudinal`,o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=f,u.mipInt.value=_-n;let v=this._sizeLods[r];Os(t,3*v*(r>_-ms?r-_+ms:0),4*(this._cubeSize-v),3*v,2*v),s.setRenderTarget(t),s.render(l,vs)}};function Es(e){let t=[],n=[],r=[],i=e,a=e-ms+1+hs.length;for(let o=0;o<a;o++){let a=2**i;t.push(a);let s=1/a;o>e-ms?s=hs[o-e+ms-1]:o===0&&(s=0),n.push(s);let c=1/(a-2),l=-c,u=1+c,d=[l,l,u,l,u,u,l,l,u,u,l,u],f=new Float32Array(108),p=new Float32Array(72),m=new Float32Array(36);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];f.set(r,18*e),p.set(d,12*e);let i=[e,e,e,e,e,e];m.set(i,6*e)}let h=new Sr;h.setAttribute(`position`,new dr(f,3)),h.setAttribute(`uv`,new dr(p,2)),h.setAttribute(`faceIndex`,new dr(m,1)),r.push(new Pr(h,null)),i>ms&&i--}return{lodMeshes:r,sizeLods:t,sigmas:n}}function Ds(e,t,n){let r=new kt(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function Os(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function ks(e,t,n){return new Gr({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:Ns(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 3.2: Transform view direction to hemisphere configuration
				vec3 Vh = normalize(vec3(alpha * V.x, alpha * V.y, V.z));

				// Section 4.1: Orthonormal basis
				float lensq = Vh.x * Vh.x + Vh.y * Vh.y;
				vec3 T1 = lensq > 0.0 ? vec3(-Vh.y, Vh.x, 0.0) / sqrt(lensq) : vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(Vh, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + Vh.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * Vh;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function As(e,t,n){let r=new Float32Array(gs),i=new R(0,1,0);return new Gr({name:`SphericalGaussianBlur`,defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Ns(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function js(){return new Gr({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:Ns(),fragmentShader:`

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
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ms(){return new Gr({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ns(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function Ns(){return`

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
	`}function Ps(e){let t=new WeakMap,n=null;function r(r){if(r&&r.isTexture){let o=r.mapping,s=o===303||o===304,c=o===301||o===302;if(s||c){let o=t.get(r),l=o===void 0?0:o.texture.pmremVersion;if(r.isRenderTargetTexture&&r.pmremVersion!==l)return n===null&&(n=new Ts(e)),o=s?n.fromEquirectangular(r,o):n.fromCubemap(r,o),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),o.texture;if(o!==void 0)return o.texture;{let l=r.image;return s&&l&&l.height>0||c&&l&&i(l)?(n===null&&(n=new Ts(e)),o=s?n.fromEquirectangular(r):n.fromCubemap(r),o.texture.pmremVersion=r.pmremVersion,t.set(r,o),r.addEventListener(`dispose`,a),o.texture):null}}}return r}function i(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:o}}function Fs(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Ze(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Is(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t}function c(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function l(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else if(i!==void 0){let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}else return;let s=new(We(n)?pr:fr)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}function u(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)}return{get:s,update:c,getWireframeAttribute:u}}function Ls(e,t,n){let r,i,a;function o(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))}this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=o,this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)},this.renderMultiDrawInstances=function(e,s,c,l){if(c===0)return;let u=t.get(`WEBGL_multi_draw`);if(u===null)for(let t=0;t<e.length;t++)o(e[t]/a,s[t],l[t]);else{u.multiDrawElementsInstancedWEBGL(r,s,0,i,e,0,l,0,c);let t=0;for(let e=0;e<c;e++)t+=s[e]*l[e];n.update(t,r,1)}}}function Rs(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Xe(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function zs(e,t,n){let r=new WeakMap,i=new Dt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),_=new At(h,p,m,u);_.type=g,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new L(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Bs(e,t,n,r){let i=new WeakMap;function a(a){let o=r.render.frame,c=a.geometry,l=t.get(a,c);if(i.get(l)!==o&&(t.update(l),i.set(l,o)),a.isInstancedMesh&&(a.hasEventListener(`dispose`,s)===!1&&a.addEventListener(`dispose`,s),i.get(a)!==o&&(n.update(a.instanceMatrix,e.ARRAY_BUFFER),a.instanceColor!==null&&n.update(a.instanceColor,e.ARRAY_BUFFER),i.set(a,o))),a.isSkinnedMesh){let e=a.skeleton;i.get(e)!==o&&(e.update(),i.set(e,o))}return l}function o(){i=new WeakMap}function s(e){let t=e.target;t.removeEventListener(`dispose`,s),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:a,dispose:o}}var Vs=new Et,Hs=new wi(1,1),Us=new At,Ws=new Mt,Gs=new ei,Ks=[],qs=[],Js=new Float32Array(16),Ys=new Float32Array(9),Xs=new Float32Array(4);function Zs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Ks[i];if(a===void 0&&(a=new Float32Array(i),Ks[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Qs(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function $s(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function ec(e,t){let n=qs[t];n===void 0&&(n=new Int32Array(t),qs[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function tc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qs(n,t))return;e.uniform2fv(this.addr,t),$s(n,t)}}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Qs(n,t))return;e.uniform3fv(this.addr,t),$s(n,t)}}function ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qs(n,t))return;e.uniform4fv(this.addr,t),$s(n,t)}}function ac(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Qs(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),$s(n,t)}else{if(Qs(n,r))return;Xs.set(r),e.uniformMatrix2fv(this.addr,!1,Xs),$s(n,r)}}function oc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Qs(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),$s(n,t)}else{if(Qs(n,r))return;Ys.set(r),e.uniformMatrix3fv(this.addr,!1,Ys),$s(n,r)}}function sc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Qs(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),$s(n,t)}else{if(Qs(n,r))return;Js.set(r),e.uniformMatrix4fv(this.addr,!1,Js),$s(n,r)}}function cc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function lc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qs(n,t))return;e.uniform2iv(this.addr,t),$s(n,t)}}function uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qs(n,t))return;e.uniform3iv(this.addr,t),$s(n,t)}}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qs(n,t))return;e.uniform4iv(this.addr,t),$s(n,t)}}function fc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function pc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Qs(n,t))return;e.uniform2uiv(this.addr,t),$s(n,t)}}function mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Qs(n,t))return;e.uniform3uiv(this.addr,t),$s(n,t)}}function hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Qs(n,t))return;e.uniform4uiv(this.addr,t),$s(n,t)}}function gc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;this.type===e.SAMPLER_2D_SHADOW?(Hs.compareFunction=515,a=Hs):a=Vs,n.setTexture2D(t||a,i)}function _c(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Ws,i)}function vc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||Gs,i)}function yc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Us,i)}function bc(e){switch(e){case 5126:return tc;case 35664:return nc;case 35665:return rc;case 35666:return ic;case 35674:return ac;case 35675:return oc;case 35676:return sc;case 5124:case 35670:return cc;case 35667:case 35671:return lc;case 35668:case 35672:return uc;case 35669:case 35673:return dc;case 5125:return fc;case 36294:return pc;case 36295:return mc;case 36296:return hc;case 35678:case 36198:case 36298:case 36306:case 35682:return gc;case 35679:case 36299:case 36307:return _c;case 35680:case 36300:case 36308:case 36293:return vc;case 36289:case 36303:case 36311:case 36292:return yc}}function xc(e,t){e.uniform1fv(this.addr,t)}function Sc(e,t){let n=Zs(t,this.size,2);e.uniform2fv(this.addr,n)}function Cc(e,t){let n=Zs(t,this.size,3);e.uniform3fv(this.addr,n)}function wc(e,t){let n=Zs(t,this.size,4);e.uniform4fv(this.addr,n)}function Tc(e,t){let n=Zs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Ec(e,t){let n=Zs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function Dc(e,t){let n=Zs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Oc(e,t){e.uniform1iv(this.addr,t)}function kc(e,t){e.uniform2iv(this.addr,t)}function Ac(e,t){e.uniform3iv(this.addr,t)}function jc(e,t){e.uniform4iv(this.addr,t)}function Mc(e,t){e.uniform1uiv(this.addr,t)}function Nc(e,t){e.uniform2uiv(this.addr,t)}function Pc(e,t){e.uniform3uiv(this.addr,t)}function Fc(e,t){e.uniform4uiv(this.addr,t)}function Ic(e,t,n){let r=this.cache,i=t.length,a=ec(n,i);Qs(r,a)||(e.uniform1iv(this.addr,a),$s(r,a));for(let e=0;e!==i;++e)n.setTexture2D(t[e]||Vs,a[e])}function Lc(e,t,n){let r=this.cache,i=t.length,a=ec(n,i);Qs(r,a)||(e.uniform1iv(this.addr,a),$s(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Ws,a[e])}function Rc(e,t,n){let r=this.cache,i=t.length,a=ec(n,i);Qs(r,a)||(e.uniform1iv(this.addr,a),$s(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||Gs,a[e])}function zc(e,t,n){let r=this.cache,i=t.length,a=ec(n,i);Qs(r,a)||(e.uniform1iv(this.addr,a),$s(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Us,a[e])}function Bc(e){switch(e){case 5126:return xc;case 35664:return Sc;case 35665:return Cc;case 35666:return wc;case 35674:return Tc;case 35675:return Ec;case 35676:return Dc;case 5124:case 35670:return Oc;case 35667:case 35671:return kc;case 35668:case 35672:return Ac;case 35669:case 35673:return jc;case 5125:return Mc;case 36294:return Nc;case 36295:return Pc;case 36296:return Fc;case 35678:case 36198:case 36298:case 36306:case 35682:return Ic;case 35679:case 36299:case 36307:return Lc;case 35680:case 36300:case 36308:case 36293:return Rc;case 36289:case 36303:case 36311:case 36292:return zc}}var Vc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=bc(t.type)}},Hc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Bc(t.type)}},Uc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Wc=/(\w+)(\])?(\[|\.)?/g;function Gc(e,t){e.seq.push(t),e.map[t.id]=t}function Kc(e,t,n){let r=e.name,i=r.length;for(Wc.lastIndex=0;;){let a=Wc.exec(r),o=Wc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Gc(n,l===void 0?new Vc(s,e,t):new Hc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Uc(s),Gc(n,e)),n=e}}}var qc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Kc(n,e.getUniformLocation(t,n.name),this)}}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Jc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Yc=37297,Xc=0;function Zc(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Qc=new dt;function $c(e){gt._getMatrix(Qc,gt.workingColorSpace,e);let t=`mat3( ${Qc.elements.map(e=>e.toFixed(4))} )`;switch(gt.getTransfer(e)){case ze:return[t,`LinearTransferOETF`];case Be:return[t,`sRGBTransferOETF`];default:return Ye(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function el(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Zc(e.getShaderSource(t),r)}return i}function tl(e,t){let n=$c(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}function nl(e,t){let n;switch(t){case 1:n=`Linear`;break;case 2:n=`Reinhard`;break;case 3:n=`Cineon`;break;case 4:n=`ACESFilmic`;break;case 6:n=`AgX`;break;case 7:n=`Neutral`;break;case 5:n=`Custom`;break;default:Ye(`WebGLProgram: Unsupported toneMapping:`,t),n=`Linear`}return`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var rl=new R;function il(){return gt.getLuminanceCoefficients(rl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${rl.x.toFixed(4)}, ${rl.y.toFixed(4)}, ${rl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function al(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(cl).join(`
`)}function ol(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function sl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function cl(e){return e!==``}function ll(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ul(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dl=/^[ \t]*#include +<([\w\d./]+)>/gm;function fl(e){return e.replace(dl,ml)}var pl=new Map;function ml(e,t){let n=rs[t];if(n===void 0){let e=pl.get(t);if(e!==void 0)n=rs[e],Ye(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`Can not resolve #include <`+t+`>`)}return fl(n)}var hl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function gl(e){return e.replace(hl,_l)}function _l(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function vl(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}function yl(e){let t=`SHADOWMAP_TYPE_BASIC`;return e.shadowMapType===1?t=`SHADOWMAP_TYPE_PCF`:e.shadowMapType===2?t=`SHADOWMAP_TYPE_PCF_SOFT`:e.shadowMapType===3&&(t=`SHADOWMAP_TYPE_VSM`),t}function bl(e){let t=`ENVMAP_TYPE_CUBE`;if(e.envMap)switch(e.envMapMode){case 301:case 302:t=`ENVMAP_TYPE_CUBE`;break;case 306:t=`ENVMAP_TYPE_CUBE_UV`}return t}function xl(e){let t=`ENVMAP_MODE_REFLECTION`;if(e.envMap)switch(e.envMapMode){case 302:t=`ENVMAP_MODE_REFRACTION`}return t}function Sl(e){let t=`ENVMAP_BLENDING_NONE`;if(e.envMap)switch(e.combine){case 0:t=`ENVMAP_BLENDING_MULTIPLY`;break;case 1:t=`ENVMAP_BLENDING_MIX`;break;case 2:t=`ENVMAP_BLENDING_ADD`}return t}function Cl(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}function wl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=yl(n),l=bl(n),u=xl(n),d=Sl(n),f=Cl(n),p=al(n),m=ol(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(cl).join(`
`),g.length>0&&(g+=`
`),_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(cl).join(`
`),_.length>0&&(_+=`
`)):(g=[vl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(cl).join(`
`),_=[vl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor||n.batchingColor?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:rs.tonemapping_pars_fragment,n.toneMapping===0?``:nl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,rs.colorspace_pars_fragment,tl(`linearToOutputTexel`,n.outputColorSpace),il(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(cl).join(`
`)),o=fl(o),o=ll(o,n),o=ul(o,n),s=fl(s),s=ll(s,n),s=ul(s,n),o=gl(o),s=gl(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=Jc(i,i.VERTEX_SHADER,y),S=Jc(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.morphTargets===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=el(i,x,`vertex`),n=el(i,S,`fragment`);Xe(`THREE.WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Ye(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new qc(i,h),T=sl(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,Yc)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Xc++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var Tl=0,El=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),i=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(i)===!1&&(a.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Dl(e),t.set(e,n)),n}},Dl=class{constructor(e){this.id=Tl++,this.code=e,this.usedTimes=0}};function Ol(e,t,n,r,i,a,o){let s=new vn,c=new El,l=new Set,u=[],d=i.logarithmicDepthBuffer,f=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distanceRGBA`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function h(e){return l.add(e),e===0?`uv`:`uv${e}`}function g(a,s,u,g,_){let v=g.fog,y=_.geometry,b=a.isMeshStandardMaterial?g.environment:null,x=(a.isMeshStandardMaterial?n:t).get(a.envMap||b),S=x&&x.mapping===306?x.image.height:null,C=m[a.type];a.precision!==null&&(p=i.getMaxPrecision(a.precision),p!==a.precision&&Ye(`WebGLProgram.getParameters:`,a.precision,`not supported, using`,p,`instead.`));let w=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,T=w===void 0?0:w.length,E=0;y.morphAttributes.position!==void 0&&(E=1),y.morphAttributes.normal!==void 0&&(E=2),y.morphAttributes.color!==void 0&&(E=3);let D,ee,te,O;if(C){let e=is[C];D=e.vertexShader,ee=e.fragmentShader}else D=a.vertexShader,ee=a.fragmentShader,c.update(a),te=c.getVertexShaderID(a),O=c.getFragmentShaderID(a);let ne=e.getRenderTarget(),re=e.state.buffers.depth.getReversed(),k=_.isInstancedMesh===!0,A=_.isBatchedMesh===!0,j=!!a.map,M=!!a.matcap,ie=!!x,ae=!!a.aoMap,oe=!!a.lightMap,se=!!a.bumpMap,ce=!!a.normalMap,le=!!a.displacementMap,ue=!!a.emissiveMap,de=!!a.metalnessMap,fe=!!a.roughnessMap,pe=a.anisotropy>0,me=a.clearcoat>0,he=a.dispersion>0,ge=a.iridescence>0,_e=a.sheen>0,ve=a.transmission>0,ye=pe&&!!a.anisotropyMap,be=me&&!!a.clearcoatMap,xe=me&&!!a.clearcoatNormalMap,Se=me&&!!a.clearcoatRoughnessMap,Ce=ge&&!!a.iridescenceMap,we=ge&&!!a.iridescenceThicknessMap,Te=_e&&!!a.sheenColorMap,Ee=_e&&!!a.sheenRoughnessMap,De=!!a.specularMap,N=!!a.specularColorMap,Oe=!!a.specularIntensityMap,ke=ve&&!!a.transmissionMap,Ae=ve&&!!a.thicknessMap,P=!!a.gradientMap,je=!!a.alphaMap,F=a.alphaTest>0,Me=!!a.alphaHash,Ne=!!a.extensions,Pe=0;a.toneMapped&&(ne===null||ne.isXRRenderTarget===!0)&&(Pe=e.toneMapping);let Fe={shaderID:C,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:ee,defines:a.defines,customVertexShaderID:te,customFragmentShaderID:O,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:p,batching:A,batchingColor:A&&_._colorsTexture!==null,instancing:k,instancingColor:k&&_.instanceColor!==null,instancingMorph:k&&_.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ne===null?e.outputColorSpace:ne.isXRRenderTarget===!0?ne.texture.colorSpace:Re,alphaToCoverage:!!a.alphaToCoverage,map:j,matcap:M,envMap:ie,envMapMode:ie&&x.mapping,envMapCubeUVHeight:S,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:f&&le,emissiveMap:ue,normalMapObjectSpace:ce&&a.normalMapType===1,normalMapTangentSpace:ce&&a.normalMapType===0,metalnessMap:de,roughnessMap:fe,anisotropy:pe,anisotropyMap:ye,clearcoat:me,clearcoatMap:be,clearcoatNormalMap:xe,clearcoatRoughnessMap:Se,dispersion:he,iridescence:ge,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:_e,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:N,specularIntensityMap:Oe,transmission:ve,transmissionMap:ke,thicknessMap:Ae,gradientMap:P,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:je,alphaTest:F,alphaHash:Me,combine:a.combine,mapUv:j&&h(a.map.channel),aoMapUv:ae&&h(a.aoMap.channel),lightMapUv:oe&&h(a.lightMap.channel),bumpMapUv:se&&h(a.bumpMap.channel),normalMapUv:ce&&h(a.normalMap.channel),displacementMapUv:le&&h(a.displacementMap.channel),emissiveMapUv:ue&&h(a.emissiveMap.channel),metalnessMapUv:de&&h(a.metalnessMap.channel),roughnessMapUv:fe&&h(a.roughnessMap.channel),anisotropyMapUv:ye&&h(a.anisotropyMap.channel),clearcoatMapUv:be&&h(a.clearcoatMap.channel),clearcoatNormalMapUv:xe&&h(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Se&&h(a.clearcoatRoughnessMap.channel),iridescenceMapUv:Ce&&h(a.iridescenceMap.channel),iridescenceThicknessMapUv:we&&h(a.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&h(a.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&h(a.sheenRoughnessMap.channel),specularMapUv:De&&h(a.specularMap.channel),specularColorMapUv:N&&h(a.specularColorMap.channel),specularIntensityMapUv:Oe&&h(a.specularIntensityMap.channel),transmissionMapUv:ke&&h(a.transmissionMap.channel),thicknessMapUv:Ae&&h(a.thicknessMap.channel),alphaMapUv:je&&h(a.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(ce||pe),vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:_.isPoints===!0&&!!y.attributes.uv&&(j||je),fog:!!v,useFog:a.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:a.flatShading===!0&&a.wireframe===!1,sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:re,skinning:_.isSkinnedMesh===!0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Pe,decodeVideoTexture:j&&a.map.isVideoTexture===!0&&gt.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ue&&a.emissiveMap.isVideoTexture===!0&&gt.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:Ne&&a.extensions.clipCullDistance===!0&&r.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ne&&a.extensions.multiDraw===!0||A)&&r.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:r.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Fe.vertexUv1s=l.has(1),Fe.vertexUv2s=l.has(2),Fe.vertexUv3s=l.has(3),l.clear(),Fe}function _(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(v(n,t),y(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function v(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapCubeUVHeight),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.morphAttributeCount),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function y(e,t){s.disableAll(),t.supportsVertexTextures&&s.enable(0),t.instancing&&s.enable(1),t.instancingColor&&s.enable(2),t.instancingMorph&&s.enable(3),t.matcap&&s.enable(4),t.envMap&&s.enable(5),t.normalMapObjectSpace&&s.enable(6),t.normalMapTangentSpace&&s.enable(7),t.clearcoat&&s.enable(8),t.iridescence&&s.enable(9),t.alphaTest&&s.enable(10),t.vertexColors&&s.enable(11),t.vertexAlphas&&s.enable(12),t.vertexUv1s&&s.enable(13),t.vertexUv2s&&s.enable(14),t.vertexUv3s&&s.enable(15),t.vertexTangents&&s.enable(16),t.anisotropy&&s.enable(17),t.alphaHash&&s.enable(18),t.batching&&s.enable(19),t.dispersion&&s.enable(20),t.batchingColor&&s.enable(21),t.gradientMap&&s.enable(22),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),e.push(s.mask)}function b(e){let t=m[e.type],n;if(t){let e=is[t];n=Hr.clone(e.uniforms)}else n=e.uniforms;return n}function x(t,n){let r;for(let e=0,t=u.length;e<t;e++){let t=u[e];if(t.cacheKey===n){r=t,++r.usedTimes;break}}return r===void 0&&(r=new wl(e,n,t,a),u.push(r)),r}function S(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),e.destroy()}}function C(e){c.remove(e)}function w(){c.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:b,acquireProgram:x,releaseProgram:S,releaseShaderCache:C,programs:u,dispose:w}}function kl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Al(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.z===t.z?e.id-t.id:e.z-t.z:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function jl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ml(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(n,r,i,a,o,s){let c=e[t];return c===void 0?(c={id:n.id,object:n,geometry:r,material:i,groupOrder:a,renderOrder:n.renderOrder,z:o,group:s},e[t]=c):(c.id=n.id,c.object=n,c.geometry=r,c.material=i,c.groupOrder=a,c.renderOrder=n.renderOrder,c.z=o,c.group=s),t++,c}function s(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.push(u):a.transparent===!0?i.push(u):n.push(u)}function c(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function l(e,t){n.length>1&&n.sort(e||Al),r.length>1&&r.sort(t||jl),i.length>1&&i.sort(t||jl)}function u(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:s,unshift:c,finish:u,sort:l}}function Nl(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ml,e.set(t,[i])):n>=r.length?(i=new Ml,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Pl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:n={direction:new R,color:new z};break;case`SpotLight`:n={position:new R,direction:new R,color:new z,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new R,color:new z,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new R,skyColor:new z,groundColor:new z};break;case`RectAreaLight`:n={color:new z,position:new R,halfWidth:new R,halfHeight:new R}}return e[t.id]=n,n}}}function Fl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new L,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Il=0;function Ll(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Rl(e){let t=new Pl,n=Fl(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new R);let i=new R,a=new sn,o=new sn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0;i.sort(Ll);for(let e=0,y=i.length;e<y;e++){let y=i[e],b=y.color,x=y.intensity,S=y.distance,C=y.shadow&&y.shadow.map?y.shadow.map.texture:null;if(y.isAmbientLight)a+=b.r*x,o+=b.g*x,s+=b.b*x;else if(y.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(y.sh.coefficients[e],x);v++}else if(y.isDirectionalLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[c]=t,r.directionalShadowMap[c]=C,r.directionalShadowMatrix[c]=y.shadow.matrix,p++}r.directional[c]=e,c++}else if(y.isSpotLight){let e=t.get(y);e.position.setFromMatrixPosition(y.matrixWorld),e.color.copy(b).multiplyScalar(x),e.distance=S,e.coneCos=Math.cos(y.angle),e.penumbraCos=Math.cos(y.angle*(1-y.penumbra)),e.decay=y.decay,r.spot[u]=e;let i=y.shadow;if(y.map&&(r.spotLightMap[g]=y.map,g++,i.updateMatrices(y),y.castShadow&&_++),r.spotLightMatrix[u]=i.matrix,y.castShadow){let e=n.get(y);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[u]=e,r.spotShadowMap[u]=C,h++}u++}else if(y.isRectAreaLight){let e=t.get(y);e.color.copy(b).multiplyScalar(x),e.halfWidth.set(y.width*.5,0,0),e.halfHeight.set(0,y.height*.5,0),r.rectArea[d]=e,d++}else if(y.isPointLight){let e=t.get(y);if(e.color.copy(y.color).multiplyScalar(y.intensity),e.distance=y.distance,e.decay=y.decay,y.castShadow){let e=y.shadow,t=n.get(y);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[l]=t,r.pointShadowMap[l]=C,r.pointShadowMatrix[l]=y.shadow.matrix,m++}r.point[l]=e,l++}else if(y.isHemisphereLight){let e=t.get(y);e.skyColor.copy(y.color).multiplyScalar(x),e.groundColor.copy(y.groundColor).multiplyScalar(x),r.hemi[f]=e,f++}}d>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=V.LTC_FLOAT_1,r.rectAreaLTC2=V.LTC_FLOAT_2):(r.rectAreaLTC1=V.LTC_HALF_1,r.rectAreaLTC2=V.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let y=r.hash;(y.directionalLength!==c||y.pointLength!==l||y.spotLength!==u||y.rectAreaLength!==d||y.hemiLength!==f||y.numDirectionalShadows!==p||y.numPointShadows!==m||y.numSpotShadows!==h||y.numSpotMaps!==g||y.numLightProbes!==v)&&(r.directional.length=c,r.spot.length=u,r.rectArea.length=d,r.point.length=l,r.hemi.length=f,r.directionalShadow.length=p,r.directionalShadowMap.length=p,r.pointShadow.length=m,r.pointShadowMap.length=m,r.spotShadow.length=h,r.spotShadowMap.length=h,r.directionalShadowMatrix.length=p,r.pointShadowMatrix.length=m,r.spotLightMatrix.length=h+g-_,r.spotLightMap.length=g,r.numSpotLightShadowsWithMaps=_,r.numLightProbes=v,y.directionalLength=c,y.pointLength=l,y.spotLength=u,y.rectAreaLength=d,y.hemiLength=f,y.numDirectionalShadows=p,y.numPointShadows=m,y.numSpotShadows=h,y.numSpotMaps=g,y.numLightProbes=v,r.version=Il++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=t.matrixWorldInverse;for(let t=0,f=e.length;t<f;t++){let f=e[t];if(f.isDirectionalLight){let e=r.directional[n];e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),n++}else if(f.isSpotLight){let e=r.spot[c];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),e.direction.setFromMatrixPosition(f.matrixWorld),i.setFromMatrixPosition(f.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(d),c++}else if(f.isRectAreaLight){let e=r.rectArea[l];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),o.identity(),a.copy(f.matrixWorld),a.premultiply(d),o.extractRotation(a),e.halfWidth.set(f.width*.5,0,0),e.halfHeight.set(0,f.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),l++}else if(f.isPointLight){let e=r.point[s];e.position.setFromMatrixPosition(f.matrixWorld),e.position.applyMatrix4(d),s++}else if(f.isHemisphereLight){let e=r.hemi[u];e.direction.setFromMatrixPosition(f.matrixWorld),e.direction.transformDirection(d),u++}}}return{setup:s,setupView:c,state:r}}function zl(e){let t=new Rl(e),n=[],r=[];function i(e){l.camera=e,n.length=0,r.length=0}function a(e){n.push(e)}function o(e){r.push(e)}function s(){t.setup(n)}function c(e){t.setupView(n,e)}let l={lightsArray:n,shadowsArray:r,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:s,setupLightsView:c,pushLight:a,pushShadow:o}}function Bl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new zl(e),t.set(n,[a])):r>=i.length?(a=new zl(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Vl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hl=`uniform sampler2D shadow_pass;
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
}`;function Ul(e,t,n){let i=new hi,a=new L,o=new L,s=new Dt,c=new eo({depthPacking:Ie}),l=new to,u={},d=n.maxTextureSize,f={0:1,1:0,2:2},p=new Gr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new L},radius:{value:4}},vertexShader:Vl,fragmentShader:Hl}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let h=new Sr;h.setAttribute(`position`,new dr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Pr(h,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let v=this.type;this.render=function(t,n,c){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||t.length===0)return;let l=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.state;p.setBlending(0),p.buffers.depth.getReversed()===!0?p.buffers.color.setClear(0,0,0,0):p.buffers.color.setClear(1,1,1,1),p.buffers.depth.setTest(!0),p.setScissorTest(!1);let m=v!==3&&this.type===3,h=v===3&&this.type!==3;for(let l=0,u=t.length;l<u;l++){let u=t[l],f=u.shadow;if(f===void 0){Ye(`WebGLShadowMap:`,u,`has no shadow.`);continue}if(f.autoUpdate===!1&&f.needsUpdate===!1)continue;a.copy(f.mapSize);let g=f.getFrameExtents();if(a.multiply(g),o.copy(f.mapSize),(a.x>d||a.y>d)&&(a.x>d&&(o.x=Math.floor(d/g.x),a.x=o.x*g.x,f.mapSize.x=o.x),a.y>d&&(o.y=Math.floor(d/g.y),a.y=o.y*g.y,f.mapSize.y=o.y)),f.map===null||m===!0||h===!0){let e=this.type===3?{}:{minFilter:r,magFilter:r};f.map!==null&&f.map.dispose(),f.map=new kt(a.x,a.y,e),f.map.texture.name=u.name+`.shadowMap`,f.camera.updateProjectionMatrix()}e.setRenderTarget(f.map),e.clear();let _=f.getViewportCount();for(let e=0;e<_;e++){let t=f.getViewport(e);s.set(o.x*t.x,o.y*t.y,o.x*t.z,o.y*t.w),p.viewport(s),f.updateMatrices(u,e),i=f.getFrustum(),x(n,c,f.camera,u,this.type)}f.isPointLightShadow!==!0&&this.type===3&&y(f,c),f.needsUpdate=!1}v=this.type,_.needsUpdate=!1,e.setRenderTarget(l,u,f)};function y(n,r){let i=t.update(g);p.defines.VSM_SAMPLES!==n.blurSamples&&(p.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null&&(n.mapPass=new kt(a.x,a.y)),p.uniforms.shadow_pass.value=n.map.texture,p.uniforms.resolution.value=n.mapSize,p.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,p,g,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value=n.mapSize,m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,m,g,null)}function b(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?l:c,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=u[e];r===void 0&&(r={},u[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,S)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?f[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function x(n,r,a,o,s){if(n.visible===!1)return;if(n.layers.test(r.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||i.intersectsObject(n))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),c=n.material;if(Array.isArray(c)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=b(n,d,o,s);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(c.visible){let t=b(n,c,o,s);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)x(c[e],r,a,o,s)}function S(e){e.target.removeEventListener(`dispose`,S);for(let t in u){let n=u[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}var Wl={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function Gl(e,t){function n(){let t=!1,n=new Dt,r=null,i=new Dt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Wl[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(r&&(t=1-t),e.clearDepth(t),o=t)},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c=new WeakMap,l=new WeakMap,u={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new z(0,0,0),w=0,T=!1,E=null,D=null,ee=null,te=null,O=null,ne=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),re=!1,k=0,A=e.getParameter(e.VERSION);A.indexOf(`WebGL`)===-1?A.indexOf(`OpenGL ES`)!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(A)[1]),re=k>=2):(k=parseFloat(/^WebGL (\d)/.exec(A)[1]),re=k>=1);let j=null,M={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Dt().fromArray(ie),se=new Dt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return d[t]!==n&&(e.bindFramebuffer(t,n),d[t]=n,t===e.DRAW_FRAMEBUFFER&&(d[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(d[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=p,i=!1;if(t){r=f.get(n),r===void 0&&(r=[],f.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return m!==t&&(e.useProgram(t),m=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)h===!0&&(de(e.BLEND),h=!1);else if(h===!1&&(ue(e.BLEND),h=!0),t!==5){if(t!==g||u!==T){if((_!==100||b!==100)&&(e.blendEquation(e.FUNC_ADD),_=100,b=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Xe(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Xe(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Xe(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Xe(`WebGLState: Invalid blending: `,t)}v=null,y=null,x=null,S=null,C.set(0,0,0),w=0,g=t,T=u}}else a||=n,o||=r,s||=i,(n!==_||a!==b)&&(e.blendEquationSeparate(he[n],he[a]),_=n,b=a),(r!==v||i!==y||o!==x||s!==S)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),v=r,y=i,x=o,S=s),(c.equals(C)===!1||l!==w)&&(e.blendColor(c.r,c.g,c.b,l),C.copy(c),w=l),g=t,T=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){E!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),E=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==D&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),D=t}function xe(t){t!==ee&&(re&&e.lineWidth(t),ee=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(te!==n||O!==r)&&(e.polygonOffset(n,r),te=n,O=r)):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+ne-1),j!==t&&(e.activeTexture(t),j=t)}function Te(t,n,r){r===void 0&&(r=j===null?e.TEXTURE0+ne-1:j);let i=M[r];i===void 0&&(i={type:void 0,texture:void 0},M[r]=i),(i.type!==t||i.texture!==n)&&(j!==r&&(e.activeTexture(r),j=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Ee(){let t=M[j];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){e(`WebGLState:`,e)}}function N(){try{e.compressedTexImage3D(...arguments)}catch(e){e(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){e(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){e(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){e(`WebGLState:`,e)}}function P(){try{e.compressedTexSubImage3D(...arguments)}catch(e){e(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){e(`WebGLState:`,e)}}function F(){try{e.texStorage3D(...arguments)}catch(e){e(`WebGLState:`,e)}}function Me(){try{e.texImage2D(...arguments)}catch(e){e(`WebGLState:`,e)}}function Ne(){try{e.texImage3D(...arguments)}catch(e){e(`WebGLState:`,e)}}function Pe(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function Fe(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function Ie(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))}function Le(t,n){let r=l.get(n).get(t);c.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),c.set(n,r))}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),u={},j=null,M={},d={},f=new WeakMap,p=[],m=null,h=!1,g=null,_=null,v=null,y=null,b=null,x=null,S=null,C=new z(0,0,0),w=0,T=!1,E=null,D=null,ee=null,te=null,O=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:N,texImage2D:Me,texImage3D:Ne,updateUBOMapping:Ie,uniformBlockBinding:Le,texStorage2D:je,texStorage3D:F,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:P,scissor:Pe,viewport:Fe,reset:Re}}function Kl(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new L,y=new WeakMap,b,x=new WeakMap,S=!1;try{S=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function C(e,t){return S?new OffscreenCanvas(e,t):Ge(`canvas`)}function w(e,t,n){let r=1,i=Ee(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);b===void 0&&(b=C(n,a));let o=t?C(n,a):b;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Ye(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Ye(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function T(e){return e.generateMipmaps}function E(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function te(e,t,n,r,i=!1){if(e!==null){if(l[e]!==void 0)return l[e];Ye(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let a=t;if(t===l.RED&&(n===l.FLOAT&&(a=l.R32F),n===l.HALF_FLOAT&&(a=l.R16F),n===l.UNSIGNED_BYTE&&(a=l.R8)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.R8UI),n===l.UNSIGNED_SHORT&&(a=l.R16UI),n===l.UNSIGNED_INT&&(a=l.R32UI),n===l.BYTE&&(a=l.R8I),n===l.SHORT&&(a=l.R16I),n===l.INT&&(a=l.R32I)),t===l.RG&&(n===l.FLOAT&&(a=l.RG32F),n===l.HALF_FLOAT&&(a=l.RG16F),n===l.UNSIGNED_BYTE&&(a=l.RG8)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.RG8UI),n===l.UNSIGNED_SHORT&&(a=l.RG16UI),n===l.UNSIGNED_INT&&(a=l.RG32UI),n===l.BYTE&&(a=l.RG8I),n===l.SHORT&&(a=l.RG16I),n===l.INT&&(a=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.RGB8UI),n===l.UNSIGNED_SHORT&&(a=l.RGB16UI),n===l.UNSIGNED_INT&&(a=l.RGB32UI),n===l.BYTE&&(a=l.RGB8I),n===l.SHORT&&(a=l.RGB16I),n===l.INT&&(a=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(a=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(a=l.RGBA16UI),n===l.UNSIGNED_INT&&(a=l.RGBA32UI),n===l.BYTE&&(a=l.RGBA8I),n===l.SHORT&&(a=l.RGBA16I),n===l.INT&&(a=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_INT_5_9_9_9_REV&&(a=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(a=l.R11F_G11F_B10F)),t===l.RGBA){let e=i?ze:gt.getTransfer(r);n===l.FLOAT&&(a=l.RGBA32F),n===l.HALF_FLOAT&&(a=l.RGBA16F),n===l.UNSIGNED_BYTE&&(a=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT_4_4_4_4&&(a=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(a=l.RGB5_A1)}return(a===l.R16F||a===l.R32F||a===l.RG16F||a===l.RG32F||a===l.RGBA16F||a===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),a}function O(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,Ye(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function ne(e,t){return T(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function re(e){let t=e.target;t.removeEventListener(`dispose`,re),A(t),t.isVideoTexture&&y.delete(t)}function k(e){let t=e.target;t.removeEventListener(`dispose`,k),M(t)}function A(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=x.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&j(e),Object.keys(r).length===0&&x.delete(n)}f.remove(e)}function j(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=x.get(n);delete r[t.__cacheKey],h.memory.textures--}function M(e){let t=f.get(e);if(e.depthTexture&&(e.depthTexture.dispose(),f.remove(e.depthTexture)),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let n=e.textures;for(let e=0,t=n.length;e<t;e++){let t=f.get(n[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(n[e])}f.remove(e)}let ie=0;function ae(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function oe(e,t){let n=f.get(e);if(e.isVideoTexture&&we(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)Ye(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)Ye(`WebGLRenderer: Texture marked for update but image is incomplete`);else{me(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}let se={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},ce={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},le={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function ue(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&Ye(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,se[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,se[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,se[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,ce[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,ce[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,le[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function de(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re));let r=t.source,i=x.get(r);i===void 0&&(i={},x.set(r,i));let a=ae(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&j(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function fe(e,t,n){return Math.floor(Math.floor(e/n)/t)}function pe(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=fe(r.start,t.width,4),c=fe(n.start,t.width,4);r.start<=o+1&&s===c&&fe(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=l.getParameter(l.UNPACK_ROW_LENGTH),s=l.getParameter(l.UNPACK_SKIP_PIXELS),c=l.getParameter(l.UNPACK_SKIP_ROWS);l.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;l.pixelStorei(l.UNPACK_SKIP_PIXELS,c),l.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),l.pixelStorei(l.UNPACK_ROW_LENGTH,o),l.pixelStorei(l.UNPACK_SKIP_PIXELS,s),l.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function me(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=de(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){d.activeTexture(l.TEXTURE0+n);let e=gt.getPrimaries(gt.workingColorSpace),s=t.colorSpace===``?null:gt.getPrimaries(t.colorSpace),c=t.colorSpace===``||e===s?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,c);let u=w(t.image,!1,p.maxTextureSize);u=Te(t,u);let f=m.convert(t.format,t.colorSpace),h=m.convert(t.type),g=te(t.internalFormat,f,h,t.colorSpace,t.isVideoTexture);ue(r,t);let _,v=t.mipmaps,y=t.isVideoTexture!==!0,b=o.__version===void 0||i===!0,x=a.dataReady,S=ne(t,u);if(t.isDepthTexture)g=O(t.format===D,t.type),b&&(y?d.texStorage2D(l.TEXTURE_2D,1,g,u.width,u.height):d.texImage2D(l.TEXTURE_2D,0,g,u.width,u.height,0,f,h,null));else if(t.isDataTexture){if(v.length>0){y&&b&&d.texStorage2D(l.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let e=0,t=v.length;e<t;e++)_=v[e],y?x&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,_.width,_.height,f,h,_.data):d.texImage2D(l.TEXTURE_2D,e,g,_.width,_.height,0,f,h,_.data);t.generateMipmaps=!1}else y?(b&&d.texStorage2D(l.TEXTURE_2D,S,g,u.width,u.height),x&&pe(t,u,f,h)):d.texImage2D(l.TEXTURE_2D,0,g,u.width,u.height,0,f,h,u.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){y&&b&&d.texStorage3D(l.TEXTURE_2D_ARRAY,S,g,v[0].width,v[0].height,u.depth);for(let e=0,n=v.length;e<n;e++)if(_=v[e],t.format!==1023){if(f!==null){if(y){if(x){if(t.layerUpdates.size>0){let n=$o(_.width,_.height,t.format,t.type);for(let r of t.layerUpdates){let t=_.data.subarray(r*n/_.data.BYTES_PER_ELEMENT,(r+1)*n/_.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,r,_.width,_.height,1,f,t)}t.clearLayerUpdates()}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,_.width,_.height,u.depth,f,_.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,e,g,_.width,_.height,u.depth,0,_.data,0,0)}else Ye(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else y?x&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,e,0,0,0,_.width,_.height,u.depth,f,h,_.data):d.texImage3D(l.TEXTURE_2D_ARRAY,e,g,_.width,_.height,u.depth,0,f,h,_.data)}else{y&&b&&d.texStorage2D(l.TEXTURE_2D,S,g,v[0].width,v[0].height);for(let e=0,n=v.length;e<n;e++)_=v[e],t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,_.width,_.height,f,h,_.data):d.texImage2D(l.TEXTURE_2D,e,g,_.width,_.height,0,f,h,_.data):f===null?Ye(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,_.width,_.height,f,_.data):d.compressedTexImage2D(l.TEXTURE_2D,e,g,_.width,_.height,0,_.data)}}else if(t.isDataArrayTexture){if(y){if(b&&d.texStorage3D(l.TEXTURE_2D_ARRAY,S,g,u.width,u.height,u.depth),x){if(t.layerUpdates.size>0){let e=$o(u.width,u.height,t.format,t.type);for(let n of t.layerUpdates){let t=u.data.subarray(n*e/u.data.BYTES_PER_ELEMENT,(n+1)*e/u.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,n,u.width,u.height,1,f,h,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,g,u.width,u.height,u.depth,0,f,h,u.data)}else if(t.isData3DTexture)y?(b&&d.texStorage3D(l.TEXTURE_3D,S,g,u.width,u.height,u.depth),x&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,u.width,u.height,u.depth,f,h,u.data)):d.texImage3D(l.TEXTURE_3D,0,g,u.width,u.height,u.depth,0,f,h,u.data);else if(t.isFramebufferTexture){if(b){if(y)d.texStorage2D(l.TEXTURE_2D,S,g,u.width,u.height);else{let e=u.width,t=u.height;for(let n=0;n<S;n++)d.texImage2D(l.TEXTURE_2D,n,g,e,t,0,f,h,null),e>>=1,t>>=1}}}else if(v.length>0){if(y&&b){let e=Ee(v[0]);d.texStorage2D(l.TEXTURE_2D,S,g,e.width,e.height)}for(let e=0,t=v.length;e<t;e++)_=v[e],y?x&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f,h,_):d.texImage2D(l.TEXTURE_2D,e,g,f,h,_);t.generateMipmaps=!1}else if(y){if(b){let e=Ee(u);d.texStorage2D(l.TEXTURE_2D,S,g,e.width,e.height)}x&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,f,h,u)}else d.texImage2D(l.TEXTURE_2D,0,g,f,h,u);T(t)&&E(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function he(e,t,n){if(t.image.length!==6)return;let r=de(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=gt.getPrimaries(gt.workingColorSpace),o=t.colorSpace===``?null:gt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;l.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),l.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),l.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),l.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=w(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Te(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=te(t.internalFormat,g,_,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=ne(t,h);ue(l.TEXTURE_CUBE_MAP,t);let C;if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?Ye(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=Ee(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}T(t)&&E(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ge(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=te(n.internalFormat,o,s,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),Ce(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Se(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function _e(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=O(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,s=Se(t);Ce(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,s,a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,s,a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=te(i.internalFormat,a,o,i.colorSpace),c=Se(t);n&&Ce(t)===!1?l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,t.width,t.height):Ce(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,c,s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function ve(e,t){if(t&&t.isWebGLCubeRenderTarget)throw Error(`Depth Texture with cube render targets is not supported`);if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`renderTarget.depthTexture must be an instance of THREE.DepthTexture`);let n=f.get(t.depthTexture);n.__renderTarget=t,n.__webglTexture&&t.depthTexture.image.width===t.width&&t.depthTexture.image.height===t.height||(t.depthTexture.image.width=t.width,t.depthTexture.image.height=t.height,t.depthTexture.needsUpdate=!0),oe(t.depthTexture,0);let r=n.__webglTexture,i=Se(t);if(t.depthTexture.format===1026)Ce(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,r,0,i):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_ATTACHMENT,l.TEXTURE_2D,r,0);else if(t.depthTexture.format===1027)Ce(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,r,0,i):l.framebufferTexture2D(l.FRAMEBUFFER,l.DEPTH_STENCIL_ATTACHMENT,l.TEXTURE_2D,r,0);else throw Error(`Unknown depthTexture format`)}function ye(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)throw Error(`target.depthTexture not supported in Cube render targets`);let r=e.texture.mipmaps;r&&r.length>0?ve(t.__webglFramebuffer[0],e):ve(t.__webglFramebuffer,e)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),_e(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else{let n=e.texture.mipmaps;if(n&&n.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),_e(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}}d.bindFramebuffer(l.FRAMEBUFFER,null)}let be=[],xe=[];function Se(e){return Math.min(p.maxSamples,e.samples)}function Ce(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function we(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Te(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(gt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Ye(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Xe(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ee(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=function(){let e=ie;return e>=p.maxTextures&&Ye(`WebGLTextures: Trying to use `+e+` texture units while this GPU supports only `+p.maxTextures),ie+=1,e},this.resetTextureUnits=function(){ie=0},this.setTexture2D=oe,this.setTexture2DArray=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?me(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))},this.setTexture3D=function(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?me(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)},this.setTextureCube=function(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?he(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)},this.rebindTextures=function(e,t,n){let r=f.get(e);t!==void 0&&ge(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&ye(e)},this.setupRenderTarget=function(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,k);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps&&t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&Ce(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=te(r.internalFormat,a,o,r.colorSpace,e.isXRRenderTarget===!0),c=Se(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),_e(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),ue(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps&&t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)ge(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else ge(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);T(t)&&E(l.TEXTURE_CUBE_MAP),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),ue(o,r),ge(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),T(r)&&E(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),ue(i,t),t.mipmaps&&t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)ge(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else ge(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);T(t)&&E(i),d.unbindTexture()}e.depthBuffer&&ye(e)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(T(r)){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),E(t),d.unbindTexture()}}},this.updateMultisampleRenderTarget=function(e){if(e.samples>0){if(Ce(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer);let c=e.texture.mipmaps;c&&c.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(be.length=0,xe.length=0,be.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.resolveDepthBuffer===!1&&(be.push(a),xe.push(a),l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,xe)),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,be))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.resolveDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}},this.setupDepthRenderbuffer=ye,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=Ce}function ql(e,t){function n(n,r=``){let i,a=gt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Jl=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Yl=`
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

}`,Xl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ti(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Gr({vertexShader:Jl,fragmentShader:Yl,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Pr(new Ga(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Zl=class extends $e{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Xl,v={},y=t.getContextAttributes(),x=null,S=null,C=[],w=[],ee=new L,te=null,O=new Xr;O.viewport=new Dt;let ne=new Xr;ne.viewport=new Dt;let re=[O,ne],k=new Ao,A=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new ii,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new ii,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new ii,C[e]=t),t.getHandSpace()};function M(e){let t=w.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,M),r.removeEventListener(`selectstart`,M),r.removeEventListener(`selectend`,M),r.removeEventListener(`squeeze`,M),r.removeEventListener(`squeezestart`,M),r.removeEventListener(`squeezeend`,M),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=w[e];t!==null&&(w[e]=null,C[e].disconnect(t))}A=null,j=null,_.reset();for(let e in v)delete v[e];e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,pe.stop(),n.isPresenting=!1,e.setPixelRatio(te),e.setSize(ee.width,ee.height,!1),n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&Ye(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&Ye(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,M),r.addEventListener(`selectstart`,M),r.addEventListener(`selectend`,M),r.addEventListener(`squeeze`,M),r.addEventListener(`squeezestart`,M),r.addEventListener(`squeezeend`,M),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),y.xrCompatible!==!0&&await t.makeXRCompatible(),te=e.getPixelRatio(),e.getSize(ee),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;y.depth&&(o=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=y.stencil?D:E,a=y.stencil?b:h);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new kt(f.textureWidth,f.textureHeight,{format:T,type:u,depthTexture:new wi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new kt(p.framebufferWidth,p.framebufferHeight,{format:T,type:u,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),pe.setContext(r),pe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=w.indexOf(n);r>=0&&(w[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=w.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=w.length){w.push(n),r=e;break}else if(w[e]===null){w[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}let oe=new R,se=new R;function ce(e,t,n){oe.setFromMatrixPosition(t.matrixWorld),se.setFromMatrixPosition(n.matrixWorld);let r=oe.distanceTo(se),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}function le(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),k.near=ne.near=O.near=t,k.far=ne.far=O.far=n,(A!==k.near||j!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,j=k.far),k.layers.mask=e.layers.mask|6,O.layers.mask=k.layers.mask&3,ne.layers.mask=k.layers.mask&5;let i=e.parent,a=k.cameras;le(k,i);for(let e=0;e<a.length;e++)le(a[e],i);a.length===2?ce(k,O,ne):k.projectionMatrix.copy(O.projectionMatrix),ue(e,k,i)};function ue(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=nt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(k)},this.getCameraTexture=function(e){return v[e]};let de=null;function fe(t,i){if(l=i.getViewerPose(c||a),m=i,l!==null){let t=l.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=re[n];o===void 0&&(o=new Xr,o.layers.enable(n),o.viewport=new Dt,re[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new Ti,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=w[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}de&&de(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),m=null}let pe=new ts;pe.setAnimationLoop(fe),this.setAnimationLoop=function(e){de=e},this.dispose=function(){}}},Ql=new _n,$l=new sn;function eu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Vr(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isMeshBasicMaterial||t.isMeshLambertMaterial?a(e,t):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,Ql.copy(o),Ql.x*=-1,Ql.y*=-1,Ql.z*=-1,a.isCubeTexture&&a.isRenderTargetTexture===!1&&(Ql.y*=-1,Ql.z*=-1),e.envMapRotation.value.setFromMatrix4($l.makeRotationFromEuler(Ql)),e.flipEnvMap.value=a.isCubeTexture&&a.isRenderTargetTexture===!1?-1:1,e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function tu(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(e,t){let n=t.program;r.uniformBlockBinding(e,n)}function l(e,n){let o=i[e.id];o===void 0&&(m(e),o=u(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let c=t.render.frame;a[e.id]!==c&&(f(e),a[e.id]=c)}function u(t){let n=d();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}function d(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return Xe(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}function f(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let t=0,n=r.length;t<n;t++){let n=Array.isArray(r[t])?r[t]:[r[t]];for(let r=0,i=n.length;r<i;r++){let i=n[r];if(p(i,t,r,a)===!0){let t=i.__offset,n=Array.isArray(i.value)?i.value:[i.value],r=0;for(let a=0;a<n.length;a++){let o=n[a],s=h(o);typeof o==`number`||typeof o==`boolean`?(i.__data[0]=o,e.bufferSubData(e.UNIFORM_BUFFER,t+r,i.__data)):o.isMatrix3?(i.__data[0]=o.elements[0],i.__data[1]=o.elements[1],i.__data[2]=o.elements[2],i.__data[3]=0,i.__data[4]=o.elements[3],i.__data[5]=o.elements[4],i.__data[6]=o.elements[5],i.__data[7]=0,i.__data[8]=o.elements[6],i.__data[9]=o.elements[7],i.__data[10]=o.elements[8],i.__data[11]=0):(o.toArray(i.__data,r),r+=s.storage/Float32Array.BYTES_PER_ELEMENT)}e.bufferSubData(e.UNIFORM_BUFFER,t,i.__data)}}}e.bindBuffer(e.UNIFORM_BUFFER,null)}function p(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(e.equals(i)===!1)return e.copy(i),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=h(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?Ye(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):Ye(`WebGLRenderer: Unsupported uniform value type.`,e),t}function g(t){let n=t.target;n.removeEventListener(`dispose`,g);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}return{bind:c,update:l,dispose:_}}var nu=new Uint16Array([11481,15204,11534,15171,11808,15015,12385,14843,12894,14716,13396,14600,13693,14483,13976,14366,14237,14171,14405,13961,14511,13770,14605,13598,14687,13444,14760,13305,14822,13066,14876,12857,14923,12675,14963,12517,14997,12379,15025,12230,15049,12023,15070,11843,15086,11687,15100,11551,15111,11433,15120,11330,15127,11217,15132,11060,15135,10922,15138,10801,15139,10695,15139,10600,13012,14923,13020,14917,13064,14886,13176,14800,13349,14666,13513,14526,13724,14398,13960,14230,14200,14020,14383,13827,14488,13651,14583,13491,14667,13348,14740,13132,14803,12908,14856,12713,14901,12542,14938,12394,14968,12241,14992,12017,15010,11822,15024,11654,15034,11507,15041,11380,15044,11269,15044,11081,15042,10913,15037,10764,15031,10635,15023,10520,15014,10419,15003,10330,13657,14676,13658,14673,13670,14660,13698,14622,13750,14547,13834,14442,13956,14317,14112,14093,14291,13889,14407,13704,14499,13538,14586,13389,14664,13201,14733,12966,14792,12758,14842,12577,14882,12418,14915,12272,14940,12033,14959,11826,14972,11646,14980,11490,14983,11355,14983,11212,14979,11008,14971,10830,14961,10675,14950,10540,14936,10420,14923,10315,14909,10204,14894,10041,14089,14460,14090,14459,14096,14452,14112,14431,14141,14388,14186,14305,14252,14130,14341,13941,14399,13756,14467,13585,14539,13430,14610,13272,14677,13026,14737,12808,14790,12617,14833,12449,14869,12303,14896,12065,14916,11845,14929,11655,14937,11490,14939,11347,14936,11184,14930,10970,14921,10783,14912,10621,14900,10480,14885,10356,14867,10247,14848,10062,14827,9894,14805,9745,14400,14208,14400,14206,14402,14198,14406,14174,14415,14122,14427,14035,14444,13913,14469,13767,14504,13613,14548,13463,14598,13324,14651,13082,14704,12858,14752,12658,14795,12483,14831,12330,14860,12106,14881,11875,14895,11675,14903,11501,14905,11351,14903,11178,14900,10953,14892,10757,14880,10589,14865,10442,14847,10313,14827,10162,14805,9965,14782,9792,14757,9642,14731,9507,14562,13883,14562,13883,14563,13877,14566,13862,14570,13830,14576,13773,14584,13689,14595,13582,14613,13461,14637,13336,14668,13120,14704,12897,14741,12695,14776,12516,14808,12358,14835,12150,14856,11910,14870,11701,14878,11519,14882,11361,14884,11187,14880,10951,14871,10748,14858,10572,14842,10418,14823,10286,14801,10099,14777,9897,14751,9722,14725,9567,14696,9430,14666,9309,14702,13604,14702,13604,14702,13600,14703,13591,14705,13570,14707,13533,14709,13477,14712,13400,14718,13305,14727,13106,14743,12907,14762,12716,14784,12539,14807,12380,14827,12190,14844,11943,14855,11727,14863,11539,14870,11376,14871,11204,14868,10960,14858,10748,14845,10565,14829,10406,14809,10269,14786,10058,14761,9852,14734,9671,14705,9512,14674,9374,14641,9253,14608,9076,14821,13366,14821,13365,14821,13364,14821,13358,14821,13344,14821,13320,14819,13252,14817,13145,14815,13011,14814,12858,14817,12698,14823,12539,14832,12389,14841,12214,14850,11968,14856,11750,14861,11558,14866,11390,14867,11226,14862,10972,14853,10754,14840,10565,14823,10401,14803,10259,14780,10032,14754,9820,14725,9635,14694,9473,14661,9333,14627,9203,14593,8988,14557,8798,14923,13014,14922,13014,14922,13012,14922,13004,14920,12987,14919,12957,14915,12907,14909,12834,14902,12738,14894,12623,14888,12498,14883,12370,14880,12203,14878,11970,14875,11759,14873,11569,14874,11401,14872,11243,14865,10986,14855,10762,14842,10568,14825,10401,14804,10255,14781,10017,14754,9799,14725,9611,14692,9445,14658,9301,14623,9139,14587,8920,14548,8729,14509,8562,15008,12672,15008,12672,15008,12671,15007,12667,15005,12656,15001,12637,14997,12605,14989,12556,14978,12490,14966,12407,14953,12313,14940,12136,14927,11934,14914,11742,14903,11563,14896,11401,14889,11247,14879,10992,14866,10767,14851,10570,14833,10400,14812,10252,14789,10007,14761,9784,14731,9592,14698,9424,14663,9279,14627,9088,14588,8868,14548,8676,14508,8508,14467,8360,15080,12386,15080,12386,15079,12385,15078,12383,15076,12378,15072,12367,15066,12347,15057,12315,15045,12253,15030,12138,15012,11998,14993,11845,14972,11685,14951,11530,14935,11383,14920,11228,14904,10981,14887,10762,14870,10567,14850,10397,14827,10248,14803,9997,14774,9771,14743,9578,14710,9407,14674,9259,14637,9048,14596,8826,14555,8632,14514,8464,14471,8317,14427,8182,15139,12008,15139,12008,15138,12008,15137,12007,15135,12003,15130,11990,15124,11969,15115,11929,15102,11872,15086,11794,15064,11693,15041,11581,15013,11459,14987,11336,14966,11170,14944,10944,14921,10738,14898,10552,14875,10387,14850,10239,14824,9983,14794,9758,14762,9563,14728,9392,14692,9244,14653,9014,14611,8791,14569,8597,14526,8427,14481,8281,14436,8110,14391,7885,15188,11617,15188,11617,15187,11617,15186,11618,15183,11617,15179,11612,15173,11601,15163,11581,15150,11546,15133,11495,15110,11427,15083,11346,15051,11246,15024,11057,14996,10868,14967,10687,14938,10517,14911,10362,14882,10206,14853,9956,14821,9737,14787,9543,14752,9375,14715,9228,14675,8980,14632,8760,14589,8565,14544,8395,14498,8248,14451,8049,14404,7824,14357,7630,15228,11298,15228,11298,15227,11299,15226,11301,15223,11303,15219,11302,15213,11299,15204,11290,15191,11271,15174,11217,15150,11129,15119,11015,15087,10886,15057,10744,15024,10599,14990,10455,14957,10318,14924,10143,14891,9911,14856,9701,14820,9516,14782,9352,14744,9200,14703,8946,14659,8725,14615,8533,14568,8366,14521,8220,14472,7992,14423,7770,14374,7578,14315,7408,15260,10819,15260,10819,15259,10822,15258,10826,15256,10832,15251,10836,15246,10841,15237,10838,15225,10821,15207,10788,15183,10734,15151,10660,15120,10571,15087,10469,15049,10359,15012,10249,14974,10041,14937,9837,14900,9647,14860,9475,14820,9320,14779,9147,14736,8902,14691,8688,14646,8499,14598,8335,14549,8189,14499,7940,14448,7720,14397,7529,14347,7363,14256,7218,15285,10410,15285,10411,15285,10413,15284,10418,15282,10425,15278,10434,15272,10442,15264,10449,15252,10445,15235,10433,15210,10403,15179,10358,15149,10301,15113,10218,15073,10059,15033,9894,14991,9726,14951,9565,14909,9413,14865,9273,14822,9073,14777,8845,14730,8641,14682,8459,14633,8300,14583,8129,14531,7883,14479,7670,14426,7482,14373,7321,14305,7176,14201,6939,15305,9939,15305,9940,15305,9945,15304,9955,15302,9967,15298,9989,15293,10010,15286,10033,15274,10044,15258,10045,15233,10022,15205,9975,15174,9903,15136,9808,15095,9697,15053,9578,15009,9451,14965,9327,14918,9198,14871,8973,14825,8766,14775,8579,14725,8408,14675,8259,14622,8058,14569,7821,14515,7615,14460,7435,14405,7276,14350,7108,14256,6866,14149,6653,15321,9444,15321,9445,15321,9448,15320,9458,15317,9470,15314,9490,15310,9515,15302,9540,15292,9562,15276,9579,15251,9577,15226,9559,15195,9519,15156,9463,15116,9389,15071,9304,15025,9208,14978,9023,14927,8838,14878,8661,14827,8496,14774,8344,14722,8206,14667,7973,14612,7749,14556,7555,14499,7382,14443,7229,14385,7025,14322,6791,14210,6588,14100,6409,15333,8920,15333,8921,15332,8927,15332,8943,15329,8965,15326,9002,15322,9048,15316,9106,15307,9162,15291,9204,15267,9221,15244,9221,15212,9196,15175,9134,15133,9043,15088,8930,15040,8801,14990,8665,14938,8526,14886,8391,14830,8261,14775,8087,14719,7866,14661,7664,14603,7482,14544,7322,14485,7178,14426,6936,14367,6713,14281,6517,14166,6348,14054,6198,15341,8360,15341,8361,15341,8366,15341,8379,15339,8399,15336,8431,15332,8473,15326,8527,15318,8585,15302,8632,15281,8670,15258,8690,15227,8690,15191,8664,15149,8612,15104,8543,15055,8456,15001,8360,14948,8259,14892,8122,14834,7923,14776,7734,14716,7558,14656,7397,14595,7250,14534,7070,14472,6835,14410,6628,14350,6443,14243,6283,14125,6135,14010,5889,15348,7715,15348,7717,15348,7725,15347,7745,15345,7780,15343,7836,15339,7905,15334,8e3,15326,8103,15310,8193,15293,8239,15270,8270,15240,8287,15204,8283,15163,8260,15118,8223,15067,8143,15014,8014,14958,7873,14899,7723,14839,7573,14778,7430,14715,7293,14652,7164,14588,6931,14524,6720,14460,6531,14396,6362,14330,6210,14207,6015,14086,5781,13969,5576,15352,7114,15352,7116,15352,7128,15352,7159,15350,7195,15348,7237,15345,7299,15340,7374,15332,7457,15317,7544,15301,7633,15280,7703,15251,7754,15216,7775,15176,7767,15131,7733,15079,7670,15026,7588,14967,7492,14906,7387,14844,7278,14779,7171,14714,6965,14648,6770,14581,6587,14515,6420,14448,6269,14382,6123,14299,5881,14172,5665,14049,5477,13929,5310,15355,6329,15355,6330,15355,6339,15355,6362,15353,6410,15351,6472,15349,6572,15344,6688,15337,6835,15323,6985,15309,7142,15287,7220,15260,7277,15226,7310,15188,7326,15142,7318,15090,7285,15036,7239,14976,7177,14914,7045,14849,6892,14782,6736,14714,6581,14645,6433,14576,6293,14506,6164,14438,5946,14369,5733,14270,5540,14140,5369,14014,5216,13892,5043,15357,5483,15357,5484,15357,5496,15357,5528,15356,5597,15354,5692,15351,5835,15347,6011,15339,6195,15328,6317,15314,6446,15293,6566,15268,6668,15235,6746,15197,6796,15152,6811,15101,6790,15046,6748,14985,6673,14921,6583,14854,6479,14785,6371,14714,6259,14643,6149,14571,5946,14499,5750,14428,5567,14358,5401,14242,5250,14109,5111,13980,4870,13856,4657,15359,4555,15359,4557,15358,4573,15358,4633,15357,4715,15355,4841,15353,5061,15349,5216,15342,5391,15331,5577,15318,5770,15299,5967,15274,6150,15243,6223,15206,6280,15161,6310,15111,6317,15055,6300,14994,6262,14928,6208,14860,6141,14788,5994,14715,5838,14641,5684,14566,5529,14492,5384,14418,5247,14346,5121,14216,4892,14079,4682,13948,4496,13822,4330,15359,3498,15359,3501,15359,3520,15359,3598,15358,3719,15356,3860,15355,4137,15351,4305,15344,4563,15334,4809,15321,5116,15303,5273,15280,5418,15250,5547,15214,5653,15170,5722,15120,5761,15064,5763,15002,5733,14935,5673,14865,5597,14792,5504,14716,5400,14640,5294,14563,5185,14486,5041,14410,4841,14335,4655,14191,4482,14051,4325,13918,4183,13790,4012,15360,2282,15360,2285,15360,2306,15360,2401,15359,2547,15357,2748,15355,3103,15352,3349,15345,3675,15336,4020,15324,4272,15307,4496,15285,4716,15255,4908,15220,5086,15178,5170,15128,5214,15072,5234,15010,5231,14943,5206,14871,5166,14796,5102,14718,4971,14639,4833,14559,4687,14480,4541,14402,4401,14315,4268,14167,4142,14025,3958,13888,3747,13759,3556,15360,923,15360,925,15360,946,15360,1052,15359,1214,15357,1494,15356,1892,15352,2274,15346,2663,15338,3099,15326,3393,15309,3679,15288,3980,15260,4183,15226,4325,15185,4437,15136,4517,15080,4570,15018,4591,14950,4581,14877,4545,14800,4485,14720,4411,14638,4325,14556,4231,14475,4136,14395,3988,14297,3803,14145,3628,13999,3465,13861,3314,13729,3177,15360,263,15360,264,15360,272,15360,325,15359,407,15358,548,15356,780,15352,1144,15347,1580,15339,2099,15328,2425,15312,2795,15292,3133,15264,3329,15232,3517,15191,3689,15143,3819,15088,3923,15025,3978,14956,3999,14882,3979,14804,3931,14722,3855,14639,3756,14554,3645,14470,3529,14388,3409,14279,3289,14124,3173,13975,3055,13834,2848,13701,2658,15360,49,15360,49,15360,52,15360,75,15359,111,15358,201,15356,283,15353,519,15348,726,15340,1045,15329,1415,15314,1795,15295,2173,15269,2410,15237,2649,15197,2866,15150,3054,15095,3140,15032,3196,14963,3228,14888,3236,14808,3224,14725,3191,14639,3146,14553,3088,14466,2976,14382,2836,14262,2692,14103,2549,13952,2409,13808,2278,13674,2154,15360,4,15360,4,15360,4,15360,13,15359,33,15358,59,15357,112,15353,199,15348,302,15341,456,15331,628,15316,827,15297,1082,15272,1332,15241,1601,15202,1851,15156,2069,15101,2172,15039,2256,14970,2314,14894,2348,14813,2358,14728,2344,14640,2311,14551,2263,14463,2203,14376,2133,14247,2059,14084,1915,13930,1761,13784,1609,13648,1464,15360,0,15360,0,15360,0,15360,3,15359,18,15358,26,15357,53,15354,80,15348,97,15341,165,15332,238,15318,326,15299,427,15275,529,15245,654,15207,771,15161,885,15108,994,15046,1089,14976,1170,14900,1229,14817,1266,14731,1284,14641,1282,14550,1260,14460,1223,14370,1174,14232,1116,14066,1050,13909,981,13761,910,13623,839]),ru=null;function iu(){return ru===null&&(ru=new si(nu,32,32,O,_),ru.minFilter=o,ru.magFilter=o,ru.wrapS=t,ru.wrapT=t,ru.generateMipmaps=!1,ru.needsUpdate=!0),ru}var au=class{constructor(e={}){let{canvas:t=Ke(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:l=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let g;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=n.getContextAttributes().alpha}else g=a;let x=new Set([re,ne,te]),S=new Set([u,h,p,b,v,y]),C=new Uint32Array(4),w=new Int32Array(4),T=null,E=null,D=[],ee=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1;this._outputColorSpace=Le;let A=0,j=0,M=null,ie=-1,ae=null,oe=new Dt,se=new Dt,ce=null,le=new z(0),ue=0,de=t.width,fe=t.height,pe=1,me=null,he=null,ge=new Dt(0,0,de,fe),_e=new Dt(0,0,de,fe),ve=!1,ye=new hi,be=!1,xe=!1,Se=new sn,Ce=new R,we=new Dt,Te={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ee=!1;function De(){return M===null?pe:1}let N=n;function Oe(e,n){return t.getContext(e,n)}try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r181`),t.addEventListener(`webglcontextlost`,st,!1),t.addEventListener(`webglcontextrestored`,L,!1),t.addEventListener(`webglcontextcreationerror`,ct,!1),N===null){let t=`webgl2`;if(N=Oe(t,e),N===null)throw Oe(t)?Error(`Error creating WebGL context with your selected attributes.`):Error(`Error creating WebGL context.`)}}catch(e){throw e(`WebGLRenderer: `+e.message),e}let ke,Ae,P,je,F,Me,Ne,Pe,Fe,Ie,ze,Be,Ve,He,We,Ge,qe,$e,et,tt,nt,rt,I,it;function at(){ke=new Fs(N),ke.init(),rt=new ql(N,ke),Ae=new ds(N,ke,e,rt),P=new Gl(N,ke),Ae.reversedDepthBuffer&&m&&P.buffers.depth.setReversed(!0),je=new Rs(N),F=new kl,Me=new Kl(N,ke,P,F,Ae,rt,je),Ne=new ps(O),Pe=new Ps(O),Fe=new ns(N),I=new ls(N,Fe),Ie=new Is(N,Fe,je,I),ze=new Bs(N,Ie,Fe,je),et=new zs(N,Ae,Me),Ge=new fs(F),Be=new Ol(O,Ne,Pe,ke,Ae,I,Ge),Ve=new eu(O,F),He=new Nl,We=new Bl(ke),$e=new cs(O,Ne,Pe,P,ze,g,s),qe=new Ul(O,ze,Ae),it=new tu(N,je,Ae,P),tt=new us(N,ke,je),nt=new Ls(N,ke,je),je.programs=Be.programs,O.capabilities=Ae,O.extensions=ke,O.properties=F,O.renderLists=He,O.shadowMap=qe,O.state=P,O.info=je}at();let ot=new Zl(O,N);this.xr=ot,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ke.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&(pe=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,n,r=!0){ot.isPresenting?Ye(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=n,t.width=Math.floor(e*pe),t.height=Math.floor(n*pe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(de*pe,fe*pe).floor()},this.setDrawingBufferSize=function(e,n,r){de=e,fe=n,pe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),P.viewport(oe.copy(ge).multiplyScalar(pe).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),P.scissor(se.copy(_e).multiplyScalar(pe).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){P.setScissorTest(ve=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy($e.getClearColor())},this.setClearColor=function(){$e.setClearColor(...arguments)},this.getClearAlpha=function(){return $e.getClearAlpha()},this.setClearAlpha=function(){$e.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=x.has(t)}if(e){let e=M.texture.type,t=S.has(e),n=$e.getClearColor(),r=$e.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(C[0]=i,C[1]=a,C[2]=o,C[3]=r,N.clearBufferuiv(N.COLOR,0,C)):(w[0]=i,w[1]=a,w[2]=o,w[3]=r,N.clearBufferiv(N.COLOR,0,w))}else r|=N.COLOR_BUFFER_BIT}t&&(r|=N.DEPTH_BUFFER_BIT),n&&(r|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),N.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener(`webglcontextlost`,st,!1),t.removeEventListener(`webglcontextrestored`,L,!1),t.removeEventListener(`webglcontextcreationerror`,ct,!1),$e.dispose(),He.dispose(),We.dispose(),F.dispose(),Ne.dispose(),Pe.dispose(),ze.dispose(),I.dispose(),it.dispose(),Be.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,ht),ot.removeEventListener(`sessionend`,_t),vt.stop()};function st(e){e.preventDefault(),Je(`WebGLRenderer: Context Lost.`),k=!0}function L(){Je(`WebGLRenderer: Context Restored.`),k=!1;let e=je.autoReset,t=qe.enabled,n=qe.autoUpdate,r=qe.needsUpdate,i=qe.type;at(),je.autoReset=e,qe.enabled=t,qe.autoUpdate=n,qe.needsUpdate=r,qe.type=i}function ct(e){Xe(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function lt(e){let t=e.target;t.removeEventListener(`dispose`,lt),ut(t)}function ut(e){dt(e),F.remove(e)}function dt(e){let t=F.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Te);let o=i.isMesh&&i.matrixWorld.determinant()<0,s=Ot(e,t,n,r,i);P.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ie.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;I.setup(i,r,s,n,c);let h,g=tt;if(c!==null&&(h=Fe.get(c),g=nt,g.setIndex(h)),i.isMesh)r.wireframe===!0?(P.setLineWidth(r.wireframeLinewidth*De()),g.setMode(N.LINES)):g.setMode(N.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),P.setLineWidth(e*De()),i.isLineSegments?g.setMode(N.LINES):i.isLineLoop?g.setMode(N.LINE_LOOP):g.setMode(N.LINE_STRIP)}else i.isPoints?g.setMode(N.POINTS):i.isSprite&&g.setMode(N.TRIANGLES);if(i.isBatchedMesh){if(i._multiDrawInstances!==null)Ze(`WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection.`),g.renderMultiDrawInstances(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount,i._multiDrawInstances);else if(ke.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Fe.get(c).bytesPerElement:1,o=F.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(N,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ft(e,t,n){e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,n),e.side=0,e.needsUpdate=!0,wt(e,t,n),e.side=2):wt(e,t,n)}this.compile=function(e,t,n=null){n===null&&(n=e),E=We.get(n),E.init(t),ee.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights();let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let t=e.material;if(t){if(Array.isArray(t))for(let i=0;i<t.length;i++){let a=t[i];ft(a,n,e),r.add(a)}else ft(t,n,e),r.add(t)}}),E=ee.pop(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){F.get(e).currentProgram.isReady()&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ke.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let pt=null;function mt(e){pt&&pt(e)}function ht(){vt.stop()}function _t(){vt.start()}let vt=new ts;vt.setAnimationLoop(mt),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){pt=e,ot.setAnimationLoop(e),e===null?vt.stop():vt.start()},ot.addEventListener(`sessionstart`,ht),ot.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Xe(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,M),E=We.get(e,ee.length),E.init(t),ee.push(E),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),ye.setFromProjectionMatrix(Se,Ue,t.reversedDepth),xe=this.localClippingEnabled,be=Ge.init(this.clippingPlanes,xe),T=He.get(e,D.length),T.init(),D.push(T),ot.enabled===!0&&ot.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,O.sortObjects)}yt(e,t,0,O.sortObjects),T.finish(),O.sortObjects===!0&&T.sort(me,he),Ee=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Ee&&$e.addToRenderList(T,e),this.info.render.frame++,be===!0&&Ge.beginShadows();let n=E.state.shadowsArray;qe.render(n,e,t),be===!0&&Ge.endShadows(),this.info.autoReset===!0&&this.info.reset();let r=T.opaque,i=T.transmissive;if(E.setupLights(),t.isArrayCamera){let n=t.cameras;if(i.length>0)for(let t=0,a=n.length;t<a;t++)xt(r,i,e,n[t]);Ee&&$e.render(e);for(let t=0,r=n.length;t<r;t++){let r=n[t];bt(T,e,r,r.viewport)}}else i.length>0&&xt(r,i,e,t),Ee&&$e.render(e),bt(T,e,t);M!==null&&j===0&&(Me.updateMultisampleRenderTarget(M),Me.updateRenderTargetMipmap(M)),e.isScene===!0&&e.onAfterRender(O,e,t),I.resetDefaultState(),ie=-1,ae=null,ee.pop(),ee.length>0?(E=ee[ee.length-1],be===!0&&Ge.setGlobalState(O.clippingPlanes,E.state.camera)):E=null,D.pop(),T=D.length>0?D[D.length-1]:null};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||ye.intersectsSprite(e)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let t=ze.update(e),i=e.material;i.visible&&T.push(e,t,i,n,we.z,null)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||ye.intersectsObject(e))){let t=ze.update(e),i=e.material;if(r&&(e.boundingSphere===void 0?(t.boundingSphere===null&&t.computeBoundingSphere(),we.copy(t.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(i)){let r=t.groups;for(let a=0,o=r.length;a<o;a++){let o=r[a],s=i[o.materialIndex];s&&s.visible&&T.push(e,t,s,n,we.z,o)}}else i.visible&&T.push(e,t,i,n,we.z,null)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),be===!0&&Ge.setGlobalState(O.clippingPlanes,n),r&&P.viewport(oe.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),P.buffers.depth.setTest(!0),P.buffers.depth.setMask(!0),P.buffers.color.setMask(!0),P.setPolygonOffset(!1)}function xt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;E.state.transmissionRenderTarget[r.id]===void 0&&(E.state.transmissionRenderTarget[r.id]=new kt(1,1,{generateMipmaps:!0,type:ke.has(`EXT_color_buffer_half_float`)||ke.has(`EXT_color_buffer_float`)?_:u,minFilter:c,samples:4,stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:gt.workingColorSpace}));let a=E.state.transmissionRenderTarget[r.id],o=r.viewport||oe;a.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),l=O.getActiveCubeFace(),d=O.getActiveMipmapLevel();O.setRenderTarget(a),O.getClearColor(le),ue=O.getClearAlpha(),ue<1&&O.setClearColor(0xffffff,.5),O.clear(),Ee&&$e.render(n);let f=O.toneMapping;O.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),be===!0&&Ge.setGlobalState(O.clippingPlanes,r),St(e,n,r),Me.updateMultisampleRenderTarget(a),Me.updateRenderTargetMipmap(a),ke.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Me.updateMultisampleRenderTarget(a),Me.updateRenderTargetMipmap(a))}O.setRenderTarget(s,l,d),O.setClearColor(le,ue),p!==void 0&&(r.viewport=p),O.toneMapping=f}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function wt(e,t,n){t.isScene!==!0&&(t=Te);let r=F.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial?t.environment:null,r.fog=t.fog,r.envMap=(e.isMeshStandardMaterial?Pe:Ne).get(e.envMap||r.environment),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,lt),l=new Map,r.programs=l);let u=l.get(c);if(u!==void 0){if(r.currentProgram===u&&r.lightsStateVersion===o)return Et(e,s),u}else s.uniforms=Be.getUniforms(e),e.onBeforeCompile(s,O),u=Be.acquireProgram(s,c),l.set(c,u),r.uniforms=s.uniforms;let d=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(d.clippingPlanes=Ge.uniform),Et(e,s),r.needsLights=jt(e),r.lightsStateVersion=o,r.needsLights&&(d.ambientLightColor.value=i.state.ambient,d.lightProbe.value=i.state.probe,d.directionalLights.value=i.state.directional,d.directionalLightShadows.value=i.state.directionalShadow,d.spotLights.value=i.state.spot,d.spotLightShadows.value=i.state.spotShadow,d.rectAreaLights.value=i.state.rectArea,d.ltc_1.value=i.state.rectAreaLTC1,d.ltc_2.value=i.state.rectAreaLTC2,d.pointLights.value=i.state.point,d.pointLightShadows.value=i.state.pointShadow,d.hemisphereLights.value=i.state.hemi,d.directionalShadowMap.value=i.state.directionalShadowMap,d.directionalShadowMatrix.value=i.state.directionalShadowMatrix,d.spotShadowMap.value=i.state.spotShadowMap,d.spotLightMatrix.value=i.state.spotLightMatrix,d.spotLightMap.value=i.state.spotLightMap,d.pointShadowMap.value=i.state.pointShadowMap,d.pointShadowMatrix.value=i.state.pointShadowMatrix),r.currentProgram=u,r.uniformsList=null,u}function Tt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=qc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=F.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Ot(e,t,n,r,i){t.isScene!==!0&&(t=Te),Me.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial?t.environment:null,s=M===null?O.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Re,c=(r.isMeshStandardMaterial?Pe:Ne).get(r.envMap||o),l=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,u=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),d=!!n.morphAttributes.position,f=!!n.morphAttributes.normal,p=!!n.morphAttributes.color,m=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(m=O.toneMapping);let h=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,g=h===void 0?0:h.length,_=F.get(r),v=E.state.lights;if(be===!0&&(xe===!0||e!==ae)){let t=e===ae&&r.id===ie;Ge.setState(r,e,t)}let y=!1;r.version===_.__version?_.needsLights&&_.lightsStateVersion!==v.state.version?y=!0:_.outputColorSpace===s?i.isBatchedMesh&&_.batching===!1||!i.isBatchedMesh&&_.batching===!0||i.isBatchedMesh&&_.batchingColor===!0&&i.colorTexture===null||i.isBatchedMesh&&_.batchingColor===!1&&i.colorTexture!==null||i.isInstancedMesh&&_.instancing===!1||!i.isInstancedMesh&&_.instancing===!0||i.isSkinnedMesh&&_.skinning===!1||!i.isSkinnedMesh&&_.skinning===!0||i.isInstancedMesh&&_.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&_.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&_.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&_.instancingMorph===!1&&i.morphTexture!==null?y=!0:_.envMap===c?r.fog===!0&&_.fog!==a||_.numClippingPlanes!==void 0&&(_.numClippingPlanes!==Ge.numPlanes||_.numIntersection!==Ge.numIntersection)?y=!0:_.vertexAlphas===l&&_.vertexTangents===u&&_.morphTargets===d&&_.morphNormals===f&&_.morphColors===p&&_.toneMapping===m?_.morphTargetsCount!==g&&(y=!0):y=!0:y=!0:y=!0:(y=!0,_.__version=r.version);let b=_.currentProgram;y===!0&&(b=wt(r,t,i));let x=!1,S=!1,C=!1,w=b.getUniforms(),T=_.uniforms;if(P.useProgram(b.program)&&(x=!0,S=!0,C=!0),r.id!==ie&&(ie=r.id,S=!0),x||ae!==e){P.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),w.setValue(N,`projectionMatrix`,e.projectionMatrix),w.setValue(N,`viewMatrix`,e.matrixWorldInverse);let t=w.map.cameraPosition;t!==void 0&&t.setValue(N,Ce.setFromMatrixPosition(e.matrixWorld)),Ae.logarithmicDepthBuffer&&w.setValue(N,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&w.setValue(N,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,S=!0,C=!0)}if(i.isSkinnedMesh){w.setOptional(N,i,`bindMatrix`),w.setOptional(N,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),w.setValue(N,`boneTexture`,e.boneTexture,Me))}i.isBatchedMesh&&(w.setOptional(N,i,`batchingTexture`),w.setValue(N,`batchingTexture`,i._matricesTexture,Me),w.setOptional(N,i,`batchingIdTexture`),w.setValue(N,`batchingIdTexture`,i._indirectTexture,Me),w.setOptional(N,i,`batchingColorTexture`),i._colorsTexture!==null&&w.setValue(N,`batchingColorTexture`,i._colorsTexture,Me));let D=n.morphAttributes;if((D.position!==void 0||D.normal!==void 0||D.color!==void 0)&&et.update(i,n,b),(S||_.receiveShadow!==i.receiveShadow)&&(_.receiveShadow=i.receiveShadow,w.setValue(N,`receiveShadow`,i.receiveShadow)),r.isMeshGouraudMaterial&&r.envMap!==null&&(T.envMap.value=c,T.flipEnvMap.value=c.isCubeTexture&&c.isRenderTargetTexture===!1?-1:1),r.isMeshStandardMaterial&&r.envMap===null&&t.environment!==null&&(T.envMapIntensity.value=t.environmentIntensity),T.dfgLUT!==void 0&&(T.dfgLUT.value=iu()),S&&(w.setValue(N,`toneMappingExposure`,O.toneMappingExposure),_.needsLights&&At(T,C),a&&r.fog===!0&&Ve.refreshFogUniforms(T,a),Ve.refreshMaterialUniforms(T,r,pe,fe,E.state.transmissionRenderTarget[e.id]),qc.upload(N,Tt(_),T,Me)),r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(qc.upload(N,Tt(_),T,Me),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&w.setValue(N,`center`,i.center),w.setValue(N,`modelViewMatrix`,i.modelViewMatrix),w.setValue(N,`normalMatrix`,i.normalMatrix),w.setValue(N,`modelMatrix`,i.matrixWorld),r.isShaderMaterial||r.isRawShaderMaterial){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];it.update(n,b),it.bind(n,b)}}return b}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function jt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=F.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),F.get(e.texture).__webglTexture=t,F.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=F.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0};let Mt=N.createFramebuffer();this.setRenderTarget=function(e,t=0,n=0){M=e,A=t,j=n;let r=!0,i=null,a=!1,o=!1;if(e){let s=F.get(e);if(s.__useDefaultFramebuffer!==void 0)P.bindFramebuffer(N.FRAMEBUFFER,null),r=!1;else if(s.__webglFramebuffer===void 0)Me.setupRenderTarget(e);else if(s.__hasExternalTextures)Me.rebindTextures(e,F.get(e.texture).__webglTexture,F.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(s.__boundDepthTexture!==t){if(t!==null&&F.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.`);Me.setupDepthRenderbuffer(e)}}let c=e.texture;(c.isData3DTexture||c.isDataArrayTexture||c.isCompressedArrayTexture)&&(o=!0);let l=F.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(i=Array.isArray(l[t])?l[t][n]:l[t],a=!0):i=e.samples>0&&Me.useMultisampledRTT(e)===!1?F.get(e).__webglMultisampledFramebuffer:Array.isArray(l)?l[n]:l,oe.copy(e.viewport),se.copy(e.scissor),ce=e.scissorTest}else oe.copy(ge).multiplyScalar(pe).floor(),se.copy(_e).multiplyScalar(pe).floor(),ce=ve;if(n!==0&&(i=Mt),P.bindFramebuffer(N.FRAMEBUFFER,i)&&r&&P.drawBuffers(e,i),P.viewport(oe),P.scissor(se),P.setScissorTest(ce),a){let r=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(o){let r=t;for(let t=0;t<e.textures.length;t++){let i=F.get(e.textures[t]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=F.get(e.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,t.__webglTexture,n)}ie=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Xe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){P.bindFramebuffer(N.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;if(!Ae.textureFormatReadable(c)){Xe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(!Ae.textureTypeReadable(l)){Xe(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&(e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),N.readPixels(t,n,r,i,rt.convert(c),rt.convert(l),a))}finally{let e=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=F.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){P.bindFramebuffer(N.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;if(!Ae.textureFormatReadable(l))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(!Ae.textureTypeReadable(u))throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let d=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.bufferData(N.PIXEL_PACK_BUFFER,a.byteLength,N.STREAM_READ),e.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+s),N.readPixels(t,n,r,i,rt.convert(l),rt.convert(u),0);let f=M===null?null:F.get(M).__webglFramebuffer;P.bindFramebuffer(N.FRAMEBUFFER,f);let p=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Qe(N,p,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,d),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,a),N.deleteBuffer(d),N.deleteSync(p),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Me.setTexture2D(e,0),N.copyTexSubImage2D(N.TEXTURE_2D,n,0,0,o,s,i,a),P.unbindTexture()};let Nt=N.createFramebuffer(),Pt=N.createFramebuffer();this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=null){a===null&&(i===0?a=0:(Ze(`WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels.`),a=i,i=0));let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=rt.convert(t.format),_=rt.convert(t.type),v;t.isData3DTexture?(Me.setTexture3D(t,0),v=N.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Me.setTexture2DArray(t,0),v=N.TEXTURE_2D_ARRAY):(Me.setTexture2D(t,0),v=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,t.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,t.unpackAlignment);let y=N.getParameter(N.UNPACK_ROW_LENGTH),b=N.getParameter(N.UNPACK_IMAGE_HEIGHT),x=N.getParameter(N.UNPACK_SKIP_PIXELS),S=N.getParameter(N.UNPACK_SKIP_ROWS),C=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,h.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,h.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,l),N.pixelStorei(N.UNPACK_SKIP_ROWS,u),N.pixelStorei(N.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=F.get(e),r=F.get(t),h=F.get(n.__renderTarget),g=F.get(r.__renderTarget);P.bindFramebuffer(N.READ_FRAMEBUFFER,h.__webglFramebuffer),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(e).__webglTexture,i,d+n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,F.get(t).__webglTexture,a,m+n)),N.blitFramebuffer(l,u,o,s,f,p,o,s,N.DEPTH_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||F.has(e)){let n=F.get(e),r=F.get(t);P.bindFramebuffer(N.READ_FRAMEBUFFER,Nt),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,Pt);for(let e=0;e<c;e++)w?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,n.__webglTexture,i),T?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,r.__webglTexture,a),i===0?T?N.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):N.copyTexSubImage2D(v,a,f,p,l,u,o,s):N.blitFramebuffer(l,u,o,s,f,p,o,s,N.COLOR_BUFFER_BIT,N.NEAREST);P.bindFramebuffer(N.READ_FRAMEBUFFER,null),P.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?N.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):N.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):N.texSubImage2D(N.TEXTURE_2D,a,f,p,o,s,g,_,h);N.pixelStorei(N.UNPACK_ROW_LENGTH,y),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,b),N.pixelStorei(N.UNPACK_SKIP_PIXELS,x),N.pixelStorei(N.UNPACK_SKIP_ROWS,S),N.pixelStorei(N.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&N.generateMipmap(v),P.unbindTexture()},this.initRenderTarget=function(e){F.get(e).__webglFramebuffer===void 0&&Me.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Me.setTextureCube(e,0):e.isData3DTexture?Me.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Me.setTexture2DArray(e,0):Me.setTexture2D(e,0),P.unbindTexture()},this.resetState=function(){A=0,j=0,M=null,P.reset(),I.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ue}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=gt._getDrawingBufferColorSpace(e),t.unpackColorSpace=gt._getUnpackColorSpace()}},H=Math.PI*2;function U(e){let t=e>>>0||0x9e3779b9;return function(){t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function W(e,t,n){return t+(n-t)*e()}function ou(e,t){return t[Math.floor(e()*t.length)%t.length]}function su(e,t,n){return Math.min(n,Math.max(t,e))}function cu(e,t,n){return e+(t-e)*n}function lu(e,t,n){let r=su((n-e)/(t-e),0,1);return r*r*(3-2*r)}function uu(e,t,n=0){let r=Math.imul(e|0,374761393)^Math.imul(t|0,668265263)^Math.imul(n|0,0x55dec49b);return r=Math.imul(r^r>>>13,0x4bf19f61),r^=r>>>16,(r>>>0)/4294967296}var du=e=>e*e*e*(e*(e*6-15)+10);function fu(e,t){let n=Math.floor(e),r=Math.floor(t),i=e-n,a=t-r,o=du(i),s=du(a),c=uu(n,r,0),l=uu(n+1,r,0),u=uu(n,r+1,0),d=uu(n+1,r+1,0);return cu(cu(c,l,o),cu(u,d,o),s)}function pu(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=e-r,s=t-i,c=n-a,l=du(o),u=du(s),d=du(c),f=uu(r,i,a),p=uu(r+1,i,a),m=uu(r,i+1,a),h=uu(r+1,i+1,a),g=uu(r,i,a+1),_=uu(r+1,i,a+1),v=uu(r,i+1,a+1),y=uu(r+1,i+1,a+1),b=cu(f,p,l),x=cu(m,h,l),S=cu(g,_,l),C=cu(v,y,l);return cu(cu(b,x,u),cu(S,C,u),d)}function mu(e,t,n,r=3,i=2.03,a=.5){let o=1,s=0,c=0,l=e,u=t,d=n;for(let e=0;e<r;e++)s+=o*(pu(l,u,d)*2-1),c+=o,o*=a,l*=i,u*=i,d*=i;return s/c}function hu(e,t,n=3,r=2.03,i=.5){let a=1,o=0,s=0,c=e,l=t;for(let e=0;e<n;e++)o+=a*(fu(c,l)*2-1),s+=a,a*=i,c*=r,l*=r;return o/s}var gu=`"Songti SC", "STSong", "Noto Serif CJK SC", "Source Han Serif SC", "SimSun", serif`,_u=`"Kaiti SC", "STKaiti", "Songti SC", "STSong", "KaiTi", "SimSun", serif`,vu=`"Yuanti SC", "Hiragino Maru Gothic ProN", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`,yu=`"PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", "Noto Sans CJK SC", sans-serif`;function G(e,t=e){let n=document.createElement(`canvas`);n.width=Math.max(1,Math.round(e)),n.height=Math.max(1,Math.round(t));let r=n.getContext(`2d`);return r.imageSmoothingEnabled=!0,r.imageSmoothingQuality=`high`,{canvas:n,ctx:r}}function K(n,r={}){let{srgb:i=!0,wrap:a=!0,repeat:s=[1,1],anisotropy:l=8,name:u=``,offset:d=[0,0],center:f=[.5,.5],rotation:p=0}=r,m=new Ci(n);return m.colorSpace=i?Le:``,m.wrapS=a?e:t,m.wrapT=a?e:t,m.repeat.set(s[0],s[1]),m.offset.set(d[0],d[1]),m.center.set(f[0],f[1]),m.rotation=p,m.anisotropy=l,m.minFilter=c,m.magFilter=o,m.generateMipmaps=!0,m.needsUpdate=!0,u&&(m.name=u),m}var bu={ink:`#0a0807`,lacquer:`#5c0d0b`,lacquerDeep:`#240706`,cinnabar:`#b5261e`,vermilion:`#d3402a`,gold:`#d8b05b`,goldBright:`#f5e3a6`,goldDark:`#7c5a22`,jade:`#4f9c82`,jadeDark:`#1e5348`,bronze:`#6d5a33`,patina:`#3f7a68`,paper:`#e8dbc0`,cyan:`#42d7e8`,rose:`#ff4f86`,lemon:`#ffe55a`,leaf:`#77e56b`};function xu(e,t,n,r,i,a=1){let o=e.createLinearGradient(t,n,r,i);return o.addColorStop(0,`rgba(255,243,200,${a})`),o.addColorStop(.22,`rgba(222,181,92,${a})`),o.addColorStop(.48,`rgba(142,102,38,${a})`),o.addColorStop(.66,`rgba(246,219,148,${a})`),o.addColorStop(.84,`rgba(190,143,57,${a})`),o.addColorStop(1,`rgba(255,239,190,${a})`),o}function Su(e,t,n,r,i,a=`rgba(0,0,0,0)`){let o=e.createRadialGradient(t,n,0,t,n,r);o.addColorStop(0,i),o.addColorStop(.55,i.replace(/[\d.]+\)$/,`0.5)`)),o.addColorStop(1,a),e.fillStyle=o,e.beginPath(),e.arc(t,n,r,0,H),e.fill()}function Cu(e,t,n,r,i,a){let o=Math.min(a,Math.abs(r)/2,Math.abs(i)/2);e.beginPath(),e.moveTo(t+o,n),e.lineTo(t+r-o,n),e.quadraticCurveTo(t+r,n,t+r,n+o),e.lineTo(t+r,n+i-o),e.quadraticCurveTo(t+r,n+i,t+r-o,n+i),e.lineTo(t+o,n+i),e.quadraticCurveTo(t,n+i,t,n+i-o),e.lineTo(t,n+o),e.quadraticCurveTo(t,n,t+o,n),e.closePath()}function wu(e,t,n,r,i={}){let{color:a=bu.gold,lineWidth:o=2.2,rotation:s=0,flip:c=1,alpha:l=1}=i;e.save(),e.translate(t,n),e.rotate(s),e.scale(c*r,r),e.globalAlpha*=l,e.strokeStyle=a,e.lineWidth=o/Math.max(.001,r),e.lineCap=`round`,e.lineJoin=`round`,e.beginPath(),e.moveTo(-.46,.14),e.bezierCurveTo(-.86,-.05,-.7,-.5,-.32,-.36),e.bezierCurveTo(-.2,-.72,.25,-.7,.28,-.32),e.bezierCurveTo(.62,-.52,.92,-.1,.58,.12),e.bezierCurveTo(.36,.24,.12,.05,0,-.08),e.bezierCurveTo(-.12,.08,-.3,.25,-.46,.14),e.stroke(),e.beginPath(),e.moveTo(-.56,-.1),e.bezierCurveTo(-.72,-.28,-.46,-.44,-.32,-.3),e.bezierCurveTo(-.24,-.22,-.3,-.08,-.4,-.1),e.stroke(),e.beginPath(),e.moveTo(.04,-.4),e.bezierCurveTo(.28,-.56,.42,-.32,.3,-.22),e.bezierCurveTo(.2,-.14,.1,-.22,.16,-.32),e.bezierCurveTo(.2,-.4,.38,-.36,.36,-.28),e.stroke(),e.beginPath(),e.moveTo(.42,0),e.bezierCurveTo(.68,-.2,.8,.04,.58,.08),e.bezierCurveTo(.48,.1,.42,0,.5,-.04),e.stroke(),e.beginPath(),e.moveTo(-.46,.14),e.bezierCurveTo(-.66,.34,-.98,.3,-.9,.56),e.bezierCurveTo(-.86,.72,-.62,.68,-.6,.52),e.bezierCurveTo(-.58,.4,-.72,.4,-.74,.48),e.stroke(),e.beginPath(),e.moveTo(.58,.12),e.bezierCurveTo(.78,.3,.98,.2,.96,.44),e.bezierCurveTo(.94,.62,.72,.56,.74,.42),e.stroke(),e.restore()}function Tu(e,t,n,r,i,a={}){let{color:o=bu.gold,lineWidth:s=Math.max(1,i*.06),unit:c=i*.9,alpha:l=1}=a;e.save(),e.globalAlpha*=l,e.strokeStyle=o,e.lineWidth=s,e.lineJoin=`miter`,e.lineCap=`square`,e.beginPath();let u=Math.max(1,Math.round(r/c)),d=r/u,f=i,p=s*.5;for(let r=0;r<u;r++){let i=t+r*d+p+d*.1,a=n+p+f*.08,o=d*.8,s=f-p*2-f*.16;e.moveTo(i,a+s),e.lineTo(i,a),e.lineTo(i+o,a),e.lineTo(i+o,a+s),e.lineTo(i+o*.24,a+s),e.lineTo(i+o*.24,a+s*.26),e.lineTo(i+o*.76,a+s*.26),e.lineTo(i+o*.76,a+s*.72),e.lineTo(i+o*.5,a+s*.72),e.lineTo(i+o*.5,a+s*.48),e.lineTo(i+o*.62,a+s*.48)}e.stroke(),e.restore()}function Eu(e,t,n,r,i,a={}){let{color:o=bu.gold,bg:s=null,orientation:c=`horizontal`,lineWidth:l=Math.max(1.2,i*.035),alpha:u=1}=a;if(e.save(),s&&(e.fillStyle=s,e.fillRect(t,n,r,i)),e.globalAlpha*=u,e.strokeStyle=o,e.fillStyle=o,e.lineCap=`round`,c===`horizontal`){e.lineWidth=l,e.beginPath(),e.moveTo(t,n+l),e.lineTo(t+r,n+l),e.moveTo(t,n+i-l),e.lineTo(t+r,n+i-l),e.stroke();let a=n+i*.5,s=i*1.35,c=Math.max(1,Math.round(r/s)),u=r/c;for(let n=0;n<c;n++)wu(e,t+(n+.5)*u,a,u*.42,{color:o,lineWidth:l*.85,rotation:0,alpha:.9});for(let n=0;n<=c;n++)e.beginPath(),e.arc(t+n*u,a,l*.9,0,H),e.fill()}else e.save(),e.translate(t+r,n),e.rotate(Math.PI/2),Eu(e,0,0,i,r,{...a,orientation:`horizontal`,bg:null}),e.restore();e.restore()}function Du(e,t,n,r,i={}){let{color:a=bu.goldBright,lineWidth:o=r*.022,fillBody:s=!0,background:c=null,alpha:l=1,flip:u=1}=i,d=r;if(e.save(),e.translate(t,n),e.scale(u,1),e.globalAlpha*=l,c){let t=e.createRadialGradient(0,0,d*.05,0,0,d*1.05);t.addColorStop(0,c[0]),t.addColorStop(.7,c[1]),t.addColorStop(1,c[2]||c[1]),e.fillStyle=t,e.beginPath(),e.arc(0,0,d,0,H),e.fill()}let f=xu(e,-d,-d,d,d,l);e.strokeStyle=f,e.fillStyle=f,e.lineWidth=o*1.6,e.beginPath(),e.arc(0,0,d*.955,0,H),e.stroke(),e.lineWidth=o,e.beginPath(),e.arc(0,0,d*.89,0,H),e.stroke();for(let t=0;t<48;t++){let n=t/48*H;e.beginPath(),e.arc(Math.cos(n)*d*.922,Math.sin(n)*d*.922,d*.011,0,H),e.fill()}e.lineCap=`round`,e.lineJoin=`round`;for(let t=0;t<8;t++){let n=t/8*H+.3;wu(e,Math.cos(n)*d*.68,Math.sin(n)*d*.68,d*.26,{color:f,lineWidth:o*.7,rotation:n+Math.PI*.5,alpha:.55})}let p=[];for(let e=0;e<=80;e++){let t=e/80,n=-Math.PI*1.35+t*Math.PI*2.55,r=d*(.16+.42*Math.sin(t*Math.PI)+.05*Math.sin(t*9));p.push([Math.cos(n)*r,Math.sin(n)*r*.86+d*.03*Math.sin(t*7)])}for(let t=0;t<3;t++)for(let n=0;n<p.length-1;n++){let r=n/(p.length-1),i=d*(.03+.065*Math.sin(Math.PI*su(r*1.05,0,1))),[a,s]=p[n],[c,l]=p[n+1];if(t===0)e.strokeStyle=`rgba(28,14,5,0.75)`,e.lineWidth=i+o*2,e.beginPath(),e.moveTo(a,s),e.lineTo(c,l),e.stroke(),e.strokeStyle=f,e.lineWidth=i,e.beginPath(),e.moveTo(a,s),e.lineTo(c,l),e.stroke();else if(t===1){e.strokeStyle=`rgba(70,40,12,0.55)`,e.lineWidth=Math.max(1.2,o*.6);let t=-(l-s),n=c-a,r=Math.hypot(t,n)||1;for(let o=0;o<2;o++){let c=a+t/r*i*(o?.35:-.35),l=s+n/r*i*(o?.35:-.35);e.beginPath(),e.arc(c,l,i*.46,0,Math.PI),e.stroke()}}else{e.strokeStyle=`rgba(255,247,214,0.55)`,e.lineWidth=Math.max(1,o*.5);let t=-(l-s),n=c-a,r=Math.hypot(t,n)||1;e.beginPath(),e.moveTo(a-t/r*i*.32,s-n/r*i*.32),e.lineTo(c-t/r*i*.32,l-n/r*i*.32),e.stroke()}}e.strokeStyle=f;for(let t=4;t<p.length-8;t+=5){let n=t/(p.length-1),[r,i]=p[t],a=r/(Math.hypot(r,i)||1),s=i/(Math.hypot(r,i)||1),c=d*(.055+.02*Math.sin(n*13));e.lineWidth=o*.8,e.beginPath(),e.moveTo(r+a*d*.03,i+s*d*.03),e.lineTo(r+a*c,i+s*c),e.lineTo(r+a*d*.03-s*d*.035,i+s*d*.03+a*d*.035),e.stroke()}let[m,h]=p[p.length-1];e.save(),e.translate(m,h),e.rotate(-.35);let g=d*.25;e.beginPath(),e.moveTo(-g*.85,-g*.25),e.bezierCurveTo(-g*.5,-g*.85,g*.45,-g*.8,g*.9,-g*.25),e.bezierCurveTo(g*1.2,g*.08,g*1.1,g*.35,g*.72,g*.4),e.bezierCurveTo(g*.25,g*.5,-g*.25,g*.75,-g*.88,g*.42),e.bezierCurveTo(-g*1.25,g*.1,-g*1.05,-g*.05,-g*.85,-g*.25),e.closePath(),e.fillStyle=f,e.fill(),e.strokeStyle=`rgba(34,17,6,0.9)`,e.lineWidth=o*.9,e.beginPath(),e.moveTo(g*.62,g*.05),e.bezierCurveTo(g*.95,g*.02,g*1.12,g*.2,g*1.35,g*.08),e.stroke(),e.beginPath(),e.moveTo(g*.52,g*.28),e.bezierCurveTo(g*.82,g*.36,g*1.05,g*.36,g*1.25,g*.26),e.stroke(),e.fillStyle=`rgba(20,10,4,0.95)`,e.beginPath(),e.ellipse(g*.32,-g*.24,g*.2,g*.12,-.2,0,H),e.fill(),e.fillStyle=`rgba(255,247,220,0.9)`,e.beginPath(),e.arc(g*.37,-g*.28,g*.045,0,H),e.fill(),e.strokeStyle=f,e.lineWidth=o*1.1,e.beginPath(),e.moveTo(-g*.15,-g*.66),e.bezierCurveTo(-g*.55,-g*1.4,-g*1.25,-g*1.2,-g*1.42,-g*.72),e.stroke(),e.beginPath(),e.moveTo(-g*.48,-g*.52),e.bezierCurveTo(-g*.9,-g*1.12,-g*1.45,-g*.98,-g*1.62,-g*.6),e.stroke(),e.lineWidth=o*.7,e.beginPath(),e.moveTo(g*1.05,g*0),e.bezierCurveTo(g*1.55,-g*.35,g*1.65,g*.5,g*2,g*.18),e.stroke(),e.beginPath(),e.moveTo(g*.9,g*.42),e.bezierCurveTo(g*1.3,g*.75,g*1.65,g*.55,g*1.82,g*.85),e.stroke(),e.lineWidth=o*.8;for(let t=0;t<5;t++){let n=t/5;e.beginPath(),e.moveTo(-g*(.65+n*.2),-g*(.5-n*.2)),e.bezierCurveTo(-g*(1.3+n*.2),-g*(.3-n*.12),-g*1.5,g*(.1+n*.15),-g*(1.05+n*.15),g*(.3+n*.1)),e.stroke()}e.restore();let _=[[d*.42,d*.12,.9],[-d*.2,d*.45,2.4],[-d*.5,-d*.18,3.7],[d*.05,-d*.46,5.1]];for(let[t,n,r]of _){e.save(),e.translate(t,n),e.rotate(r),e.strokeStyle=f,e.lineWidth=d*.045,e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(d*.08,-d*.1,d*.18,-d*.04,d*.24,-d*.12),e.stroke(),e.lineWidth=d*.025;for(let t=-1;t<=1;t++)e.beginPath(),e.moveTo(d*.22,-d*.1),e.bezierCurveTo(d*.3,-d*.14+t*d*.04,d*.34,-d*.12+t*d*.08,d*.4,-d*.1+t*d*.1),e.stroke();e.restore()}e.save(),e.translate(d*.5,d*.52),e.fillStyle=`rgba(255,233,165,0.95)`;for(let t=0;t<8;t++){let n=t/8*H;e.beginPath(),e.ellipse(Math.cos(n)*d*.07,Math.sin(n)*d*.07,d*.035,d*.06,n,0,H),e.fill()}e.beginPath(),e.arc(0,0,d*.075,0,H),e.fill(),e.fillStyle=`rgba(255,255,240,0.9)`,e.beginPath(),e.arc(-d*.02,-d*.025,d*.025,0,H),e.fill(),e.restore(),e.restore()}function Ou(e,t,n,r,i,a={}){let{bg:o=`#a51f18`,fg:s=`#f5e8cf`,font:c=gu,rotation:l=0,alpha:u=1,wear:d=!0,seed:f=7}=a,p=U(f);e.save(),e.translate(t+r/2,n+r/2),e.rotate(l),e.globalAlpha*=u,e.fillStyle=o,Cu(e,-r/2,-r/2,r,r,r*.055),e.fill(),e.globalCompositeOperation=`destination-out`;for(let t=0;t<70;t++){let t=Math.floor(p()*4),n=W(p,-r/2,r/2),i=(t%2==0?-1:1)*r*W(p,.47,.51),a=t<2?n:i,o=t<2?i:n;e.beginPath(),e.arc(a,o,W(p,r*.005,r*.022),0,H),e.fill()}e.globalCompositeOperation=`source-over`,e.fillStyle=s,e.textAlign=`center`,e.textBaseline=`middle`;let m=Array.from(i);if(m.length===1)e.font=`900 ${r*.7}px ${c}`,e.fillText(m[0],0,r*.015);else if(m.length===2)e.font=`900 ${r*.47}px ${c}`,e.fillText(m[0],0,-r*.22),e.fillText(m[1],0,r*.23);else{let t=Math.ceil(m.length/2);e.font=`900 ${.78/t*r}px ${c}`,m.forEach((n,i)=>{let a=i<t?0:1,o=i<t?i:i-t;e.fillText(n,(a-.5)*r*.38,(o-(t-1)/2)*r*.4)})}e.restore()}function ku(e,t,n,r={}){let{seed:i=3,density:a=.5,scale:o=2.2,alpha:s=.75,tint:c=[210,228,226]}=r,l=U(i);e.clearRect(0,0,t,n);for(let r=0;r<26*a;r++){let r=l()*t,i=n*W(l,.25,.8),a=W(l,t*.08,t*.3),o=e.createRadialGradient(r,i,0,r,i,a);o.addColorStop(0,`rgba(${c[0]},${c[1]},${c[2]},${s*W(l,.16,.4)})`),o.addColorStop(.55,`rgba(${c[0]},${c[1]},${c[2]},${s*.1})`),o.addColorStop(1,`rgba(${c[0]},${c[1]},${c[2]},0)`),e.fillStyle=o,e.fillRect(r-a,i-a,a*2,a*2)}}function Au(e,t,n,r={}){let{seed:i=1,scuffs:a=80,chunks:o=10,alpha:s=.5,edgeErase:c=.45}=r,l=U(i);e.save();for(let r=0;r<a;r++){let r=l()*t,i=l()*n,a=W(l,4,Math.max(10,t*.07)),o=e.createRadialGradient(r,i,0,r,i,a),c=ou(l,[42,64,82,28]);o.addColorStop(0,`rgba(${c},${c-8},${c-12},${s*W(l,.1,.35)})`),o.addColorStop(1,`rgba(${c},${c},${c},0)`),e.fillStyle=o,e.fillRect(r-a,i-a,a*2,a*2)}e.lineCap=`round`;for(let r=0;r<a*.7;r++){let r=l()*t,i=l()*n,a=W(l,t*.02,t*.16),o=W(l,-.5,.5)+(l()>.7?Math.PI/2:0);e.strokeStyle=l()>.5?`rgba(255,255,245,${W(l,.12,.34)})`:`rgba(25,20,16,${W(l,.15,.4)})`,e.lineWidth=W(l,.6,2.2),e.beginPath(),e.moveTo(r,i),e.quadraticCurveTo(r+Math.cos(o)*a*.5+W(l,-4,4),i+Math.sin(o)*a*.5+W(l,-4,4),r+Math.cos(o)*a,i+Math.sin(o)*a),e.stroke()}e.globalCompositeOperation=`destination-out`;for(let r=0;r<o;r++){let r=l()*t,i=l()*n;if(l()<.75){let e=Math.floor(l()*4);e===0?(r=l()*t,i=W(l,0,n*.08)):e===1?(r=l()*t,i=n-W(l,0,n*.08)):e===2?(r=W(l,0,t*.06),i=l()*n):(r=t-W(l,0,t*.06),i=l()*n)}e.beginPath();let a=7+Math.floor(l()*6),o=W(l,t*.012,t*.05)*c;for(let t=0;t<a;t++){let n=t/a*H,s=o*W(l,.35,1.35),c=r+Math.cos(n)*s,u=i+Math.sin(n)*s;t===0?e.moveTo(c,u):e.lineTo(c,u)}e.closePath(),e.fillStyle=`rgba(0,0,0,1)`,e.fill()}e.restore()}function ju(e,t,n,r,i,a={}){let{fill:o=`#e23d30`,fill2:s=`#b8181a`,stroke:c=`#fff6df`,outline:l=`#2f2f46`,font:u=vu,weight:d=900,shadow:f=!0,strokeWidth:p=i*.22,outlineWidth:m=i*.3,align:h=`center`,rotate:g=0}=a;e.save(),e.translate(n,r),e.rotate(g),e.textAlign=h,e.textBaseline=`middle`,e.font=`${d} ${i}px ${u}`,e.lineJoin=`round`,f&&(e.fillStyle=`rgba(10,8,18,0.35)`,e.fillText(t,i*.06,i*.1)),e.strokeStyle=l,e.lineWidth=m,e.strokeText(t,0,0),e.strokeStyle=c,e.lineWidth=p,e.strokeText(t,0,0);let _=e.createLinearGradient(0,-i*.55,0,i*.55);_.addColorStop(0,`#fff06a`),_.addColorStop(.35,o),_.addColorStop(1,s),e.fillStyle=_,e.fillText(t,0,0),e.globalAlpha*=.4,e.strokeStyle=`#fffdf2`,e.lineWidth=i*.045,e.beginPath(),e.ellipse(0,-i*.26,e.measureText(t).width*.32,i*.1,0,Math.PI*1.08,Math.PI*1.92),e.stroke(),e.restore()}function Mu(e,t,n,r,i=.06,a=4){let o=U(r);e.save();for(let r=0;r<n;r+=a)e.fillStyle=`rgba(255,245,225,${i*W(o,.3,.9)})`,e.fillRect(0,r,t,1),e.fillStyle=`rgba(0,0,0,${i*W(o,.4,1.3)})`,e.fillRect(0,r+a/2,t,1);for(let r=0;r<t;r+=a*2)e.fillStyle=`rgba(0,0,0,${i*W(o,.1,.45)})`,e.fillRect(r,0,1,n);e.restore()}function Nu(e,t,n,r,i,a,o){for(let s=0;s<i;s++){let i=r()*t,s=r()*n,c=W(r,40,t*.55),l=W(r,-.9,.9)+(r()>.8?Math.PI/2:0);e.strokeStyle=r()>.5?a:o,e.lineWidth=W(r,.5,2.2),e.beginPath(),e.moveTo(i,s),e.bezierCurveTo(i+Math.cos(l)*c*.33+W(r,-18,18),s+Math.sin(l)*c*.33+W(r,-18,18),i+Math.cos(l)*c*.66+W(r,-24,24),s+Math.sin(l)*c*.66+W(r,-24,24),i+Math.cos(l)*c,s+Math.sin(l)*c),e.stroke()}}function Pu(e){let t=2048,{canvas:n,ctx:r}=G(t,t),i=U(987146);r.fillStyle=`#07090a`,r.fillRect(0,0,t,t);for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=t*512,a=e*512,o=W(i,-12,10),s=r.createLinearGradient(n,a,n+512,a+512);s.addColorStop(0,`rgb(${15+o+W(i,-4,4)},${17+o},${19+o})`),s.addColorStop(.48,`rgb(${9+o},${11+o},${13+o})`),s.addColorStop(1,`rgb(${5+o},${7+o},${9+o})`),r.fillStyle=s,r.fillRect(n+5,a+5,502,502);for(let e=0;e<12;e++){let e=n+i()*512,t=a+i()*512,o=W(i,30.72,143.36),s=i()>.5?[60,72,74]:[22,26,30],c=r.createRadialGradient(e,t,0,e,t,o);c.addColorStop(0,`rgba(${s[0]},${s[1]},${s[2]},${W(i,.06,.17)})`),c.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=c,r.fillRect(e-o,t-o,o*2,o*2)}if(Nu(r,512,512,i,6,`rgba(180,190,184,${W(i,.05,.14)})`,`rgba(0,0,0,0.22)`),(t+e)%2==0){r.save(),r.translate(n,a),r.strokeStyle=xu(r,0,0,512,512,.55),r.lineWidth=2.2;let e=38.4;r.strokeRect(e,e,512-e*2,512-e*2),r.strokeStyle=xu(r,0,0,512,512,.26),r.lineWidth=1.2,r.strokeRect(e*1.55,e*1.55,512-e*3.1,512-e*3.1),r.strokeStyle=xu(r,0,0,512,512,.5),r.lineWidth=4;let t=61.44;for(let[n,i,a,o]of[[e,e,1,1],[473.6,e,-1,1],[e,473.6,1,-1],[473.6,473.6,-1,-1]])r.beginPath(),r.moveTo(n+a*t,i),r.lineTo(n,i),r.lineTo(n,i+o*t),r.moveTo(n+a*t*.6,i+o*t*.18),r.lineTo(n+a*t*.18,i+o*t*.18),r.lineTo(n+a*t*.18,i+o*t*.6),r.stroke();wu(r,256,256,153.6,{color:xu(r,n,a,n+512,a+512,.24),lineWidth:2}),r.restore()}}r.save();for(let e=0;e<=4;e++){let n=e*512;r.strokeStyle=`rgba(0,0,0,0.95)`,r.lineWidth=8,r.beginPath(),r.moveTo(n,0),r.lineTo(n,t),r.moveTo(0,n),r.lineTo(t,n),r.stroke(),r.strokeStyle=`rgba(95,105,104,0.18)`,r.lineWidth=1.4,r.beginPath(),r.moveTo(n+6,0),r.lineTo(n+6,t),r.moveTo(0,n+6),r.lineTo(t,n+6),r.stroke()}r.restore(),r.save();for(let e=0;e<6;e++){let e=i()*t,n=i()*t;r.strokeStyle=`rgba(0,0,0,0.55)`,r.lineWidth=W(i,1,2.5),r.beginPath(),r.moveTo(e,n);for(let t=0;t<8;t++)e+=W(i,-50,50),n+=W(i,20,70),r.lineTo(e,n);r.stroke()}r.restore();for(let e=0;e<28;e++)Su(r,i()*t,i()*t,W(i,80,300),`rgba(86,74,54,${W(i,.03,.09)})`);let a=K(n,{srgb:!0,wrap:!0,repeat:[2.6,2.8],anisotropy:e,name:`floorMap`}),{canvas:o,ctx:s}=G(512,512);s.fillStyle=`#787878`,s.fillRect(0,0,512,512);let c=U(20750);for(let e=0;e<34;e++){let e=c()*512,t=c()*512,n=W(c,40,170),r=Math.round(W(c,40,190));Su(s,e,t,n,`rgba(${r},${r},${r},0.55)`,`rgba(120,120,120,0)`)}let l=K(o,{srgb:!1,wrap:!0,anisotropy:e,name:`floorRoughness`}),{canvas:u,ctx:d}=G(512,512);d.fillStyle=`#bdbdbd`,d.fillRect(0,0,512,512);let f=U(41466);for(let e=0;e<26;e++){let e=f()*512,t=f()*512,n=W(f,30,150),r=d.createRadialGradient(e,t,0,e,t,n),i=Math.round(W(f,62,160));r.addColorStop(0,`rgba(${i},${i},${i},0.85)`),r.addColorStop(1,`rgba(210,210,210,0)`),d.fillStyle=r,d.fillRect(e-n,t-n,n*2,n*2)}return{map:a,roughnessMap:l,alphaMap:K(u,{srgb:!1,wrap:!0,anisotropy:e,name:`floorAlpha`})}}function Fu(e){let t=2048,{canvas:n,ctx:r}=G(768,t),i=U(828647),a=r.createLinearGradient(0,0,768,0);a.addColorStop(0,`#5b0b0a`),a.addColorStop(.25,`#7e1712`),a.addColorStop(.5,`#8c1c15`),a.addColorStop(.75,`#7c1511`),a.addColorStop(1,`#560a09`),r.fillStyle=a,r.fillRect(0,0,768,t),Mu(r,768,t,51790,.055,5);for(let e=0;e<70;e++)Su(r,i()*768,i()*t,W(i,20,120),i()>.5?`rgba(38,4,4,${W(i,.08,.2)})`:`rgba(186,62,36,${W(i,.04,.09)})`);for(let e of[0,1]){let n=e===0?16:644;r.fillStyle=`#160b08`,r.fillRect(n,0,108,t),r.strokeStyle=xu(r,n,0,n+108,t,.9),r.lineWidth=4,r.strokeRect(n+8,12,92,2024),r.lineWidth=1.5,r.strokeRect(n+20,28,78,1992);for(let e=90;e<1988;e+=138)wu(r,n+54,e,44,{color:xu(r,n,e-40,n+108,e+40,.9),lineWidth:2.1,rotation:Math.PI/2}),r.fillStyle=`rgba(216,176,91,0.8)`,r.beginPath(),r.arc(n+54,e+69,3.4,0,H),r.fill()}r.save(),r.strokeStyle=`rgba(214,168,82,0.17)`,r.lineWidth=1.4;for(let e=-164;e<2212;e+=221.4)for(let t=80;t<688;t+=164){let n=Math.round(e/221.4)%2?82:0;r.beginPath(),r.moveTo(t+n,e),r.lineTo(t+n+82,e+91.84),r.lineTo(t+n,e+183.68),r.lineTo(t+n-82,e+91.84),r.closePath(),r.stroke()}r.restore();for(let e=256;e<1888;e+=512){r.save(),r.translate(384,e),r.strokeStyle=xu(r,-120,-120,120,120,.62),r.lineWidth=2.5,r.beginPath(),r.arc(0,0,122,0,H),r.stroke(),r.lineWidth=1.2,r.beginPath(),r.arc(0,0,106,0,H),r.stroke(),wu(r,0,0,84,{color:xu(r,-90,-90,90,90,.55),lineWidth:2.4,rotation:e/512%2?Math.PI:0});for(let e=0;e<12;e++){let t=e/12*H;r.beginPath(),r.arc(Math.cos(t)*114,Math.sin(t)*114,3,0,H),r.fillStyle=`rgba(224,184,102,0.55)`,r.fill()}r.restore()}let o=r.createLinearGradient(0,0,768,0);o.addColorStop(0,`rgba(0,0,0,0)`),o.addColorStop(.5,`rgba(34,14,8,0.18)`),o.addColorStop(1,`rgba(0,0,0,0)`),r.fillStyle=o,r.fillRect(0,0,768,t);for(let e=0;e<90;e++)Su(r,i()*768,i()*t,W(i,12,70),`rgba(30,10,6,${W(i,.04,.16)})`);r.fillStyle=`rgba(0,0,0,0.2)`,r.fillRect(0,0,768,24),r.fillRect(0,2024,768,24);let s=K(n,{srgb:!0,wrap:!0,repeat:[1,2],anisotropy:e,name:`carpetMap`}),{canvas:c,ctx:l}=G(256,512);return l.fillStyle=`#d0d0d0`,l.fillRect(0,0,256,512),Mu(l,256,512,119,.2,4),{map:s,roughnessMap:K(c,{srgb:!1,wrap:!0,anisotropy:e,name:`carpetRough`})}}function Iu(e,t){let{canvas:n,ctx:r}=G(512,512),i=U(e===`red`?6849:6850),a=e===`red`?[`#64100d`,`#3b0706`,`#4b0a08`]:[`#17100c`,`#080605`,`#0e0907`],o=r.createLinearGradient(0,0,512,512);o.addColorStop(0,a[0]),o.addColorStop(.45,a[1]),o.addColorStop(1,a[2]),r.fillStyle=o,r.fillRect(0,0,512,512);for(let t=0;t<90;t++){let n=t/90*512;r.strokeStyle=e===`red`?`rgba(${W(i,20,70)},4,3,${W(i,.12,.4)})`:`rgba(${W(i,40,80)},${W(i,20,35)},10,${W(i,.12,.36)})`,r.lineWidth=W(i,.6,2.2),r.beginPath();for(let e=0;e<=512;e+=24){let i=n+Math.sin(e*.018+t*.7)*8+Math.sin(e*.05+t)*2.2;e===0?r.moveTo(e,i):r.lineTo(e,i)}r.stroke()}r.save(),r.strokeStyle=e===`red`?`rgba(16,3,2,0.45)`:`rgba(110,72,36,0.25)`;for(let e=0;e<80;e++){let e=i()*512,t=i()*512;r.lineWidth=W(i,.4,1.1),r.beginPath(),r.moveTo(e,t);for(let n=0;n<3;n++)e+=W(i,-22,22),t+=W(i,-22,22),r.lineTo(e,t);r.stroke()}r.restore();for(let t=0;t<14;t++)Su(r,i()*512,i()*512,W(i,30,130),e===`red`?`rgba(196,84,46,${W(i,.03,.09)})`:`rgba(150,104,55,${W(i,.03,.08)})`);let s=r.createRadialGradient(256,256,76.8,256,256,368.64);return s.addColorStop(0,`rgba(0,0,0,0)`),s.addColorStop(1,`rgba(0,0,0,0.25)`),r.fillStyle=s,r.fillRect(0,0,512,512),{map:K(n,{srgb:!0,wrap:!0,repeat:[2,2],anisotropy:t,name:`${e}Lacquer`})}}function Lu(e){let{canvas:t,ctx:n}=G(512,512),r=U(22286);n.fillStyle=`#2b2b29`,n.fillRect(0,0,512,512);for(let e=0;e<70;e++)Su(n,r()*512,r()*512,W(r,20,120),`rgba(${W(r,20,90)},${W(r,20,90)},${W(r,20,86)},${W(r,.05,.18)})`);for(let e=0;e<2400;e++){let e=Math.round(W(r,40,150));n.fillStyle=`rgba(${e},${e},${e-4},${W(r,.15,.5)})`,n.fillRect(r()*512,r()*512,W(r,.6,2.2),W(r,.6,2.2))}Nu(n,512,512,r,10,`rgba(180,176,160,0.12)`,`rgba(0,0,0,0.3)`),n.strokeStyle=`rgba(12,12,10,0.35)`;for(let e=0;e<50;e++){let e=r()*512,t=r()*512;n.lineWidth=W(r,.6,1.5),n.beginPath(),n.moveTo(e,t),n.lineTo(e+W(r,8,30),t+W(r,-3,3)),n.stroke()}return{map:K(t,{srgb:!0,wrap:!0,repeat:[2,2],anisotropy:e,name:`stoneMap`})}}function Ru(e){let{canvas:t,ctx:n}=G(256,256);n.fillStyle=`#808080`,n.fillRect(0,0,256,256);for(let e=0;e<256;e+=4)n.fillStyle=e%8==0?`rgba(255,255,255,0.5)`:`rgba(0,0,0,0.38)`,n.fillRect(0,e,256,2);for(let e=0;e<256;e+=8)n.fillStyle=`rgba(0,0,0,0.22)`,n.fillRect(e,0,1.5,256);return K(t,{srgb:!1,wrap:!0,anisotropy:e,name:`weaveBump`})}function zu(e,t){let n=1024,{canvas:r,ctx:i}=G(n,n),a=U(e===`black`?45484:2029),o=e===`black`,s=o?`#0c0b0c`:`#741410`,c=o?`#141011`:`#8f1c14`,l=o?`#c49c54`:`#e6ba6c`,u=o?`#7f1b16`:`#270a08`,d=i.createLinearGradient(0,0,n,n);d.addColorStop(0,c),d.addColorStop(.4,s),d.addColorStop(.7,c),d.addColorStop(1,s),i.fillStyle=d,i.fillRect(0,0,n,n),Mu(i,n,n,30635,o?.1:.07,4);for(let e=0;e<4;e++)for(let t=0;t<4;t++){let n=(t+e%2*.5)*256,r=e*256,a=(t+e)%2?Math.PI:0;i.save(),i.strokeStyle=`${l}44`,i.lineWidth=2,i.beginPath(),i.moveTo(n,r-115.2),i.lineTo(n+107.52,r),i.lineTo(n,r+115.2),i.lineTo(n-107.52,r),i.closePath(),i.stroke(),i.restore(),wu(i,n,r,87.04,{color:l,lineWidth:3,rotation:a+.12,alpha:.58}),wu(i,n+128,r+64,48.64,{color:u,lineWidth:2.4,rotation:a+Math.PI*.7,alpha:.8}),wu(i,n-115.2,r-61.44,40.96,{color:l,lineWidth:2,rotation:a+Math.PI*1.2,alpha:.36});for(let[e,t]of[[128,0],[-128,0],[0,128],[0,-128]])i.beginPath(),i.arc(n+e,r+t,3.2,0,H),i.fillStyle=`${l}88`,i.fill()}for(let e=0;e<18;e++)Su(i,a()*n,a()*n,W(a,50,220),o?`rgba(120,84,40,${W(a,.02,.06)})`:`rgba(250,160,76,${W(a,.02,.06)})`);return{map:K(r,{srgb:!0,wrap:!0,repeat:[1,1],anisotropy:t,name:`${e}Brocade`})}}function Bu(e){let t=1024,{canvas:n,ctx:r}=G(t,256),i=r.createLinearGradient(0,0,0,256);i.addColorStop(0,`#1d0d0a`),i.addColorStop(.5,`#0c0706`),i.addColorStop(1,`#1b0b08`),r.fillStyle=i,r.fillRect(0,0,t,256),r.fillStyle=xu(r,0,0,t,0,.85),r.fillRect(0,10,t,5),r.fillRect(0,241,t,5),r.fillStyle=`rgba(165,38,26,0.85)`,r.fillRect(0,22,t,8),r.fillRect(0,226,t,8),r.fillStyle=`rgba(78,13,10,0.9)`,r.fillRect(0,38,t,180);for(let e=0;e<t;e+=256)r.fillStyle=`rgba(17,8,6,0.92)`,r.fillRect(e+8,50,240,156),Tu(r,e+22,62,212,34,{color:`rgba(220,178,92,0.88)`,lineWidth:2.4,unit:42}),Eu(r,e+20,158,216,36,{color:`rgba(220,178,92,0.88)`,lineWidth:1.8}),wu(r,e+128,126,54,{color:xu(r,e,70,e+250,190,.9),lineWidth:2.6,rotation:0,flip:e/256%2?-1:1}),r.beginPath(),r.arc(e+128,126,7,0,H),r.fillStyle=`#3a8a73`,r.fill(),r.beginPath(),r.arc(e+128,126,3,0,H),r.fillStyle=`#9bd5c0`,r.fill();return{map:K(n,{srgb:!0,wrap:!0,repeat:[1,1],anisotropy:e,name:`beamPaint`})}}function Vu(e){let t=1024,{canvas:n,ctx:r}=G(t,t),i=U(14865);r.fillStyle=`#150e0b`,r.fillRect(0,0,t,t);for(let e=0;e<2;e++)for(let t=0;t<2;t++){let n=t*512,a=e*512,o=(t+e)%2==0,s=r.createLinearGradient(n,a,n+512,a+512);o?(s.addColorStop(0,`#3a0b09`),s.addColorStop(.5,`#220706`),s.addColorStop(1,`#140605`)):(s.addColorStop(0,`#13100e`),s.addColorStop(.5,`#0a0807`),s.addColorStop(1,`#15100d`)),r.fillStyle=s,r.fillRect(n,a,512,512),r.strokeStyle=`rgba(196,152,76,0.58)`,r.lineWidth=3,r.strokeRect(n+28,a+28,456,456),r.strokeStyle=`rgba(196,152,76,0.28)`,r.lineWidth=1.5,r.strokeRect(n+42,a+42,428,428),r.save(),r.strokeStyle=`rgba(210,166,84,0.65)`,r.lineWidth=3;for(let[e,t]of[[1,1],[-1,1],[1,-1],[-1,-1]]){r.beginPath();let i=n+256+e*205,o=a+256+t*205;r.moveTo(i-e*36,o),r.lineTo(i,o),r.lineTo(i,o-t*36),r.moveTo(i-e*22,o-t*14),r.lineTo(i-e*14,o-t*14),r.lineTo(i-e*14,o-t*22),r.stroke()}if(r.restore(),(t+e)%2==0)Du(r,n+256,a+256,160,{color:`rgba(208,170,92,0.72)`,lineWidth:2.1,alpha:.72,flip:o?1:-1});else{let e=xu(r,n+80,a+80,n+430,a+430,.72);r.save(),r.strokeStyle=e,r.lineWidth=3,r.beginPath(),r.arc(n+256,a+256,148,0,H),r.stroke(),r.lineWidth=1.4,r.beginPath(),r.arc(n+256,a+256,134,0,H),r.stroke(),r.restore();for(let e=0;e<6;e++){let t=e/6*H+.3;wu(r,n+256+Math.cos(t)*90,a+256+Math.sin(t)*90,56,{color:`rgba(206,164,84,0.68)`,lineWidth:2.2,rotation:t+Math.PI/2})}wu(r,n+256,a+256,80,{color:xu(r,n+170,a+170,n+340,a+340,.8),lineWidth:3})}for(let e=0;e<6;e++)Su(r,n+i()*512,a+i()*512,W(i,50,170),`rgba(0,0,0,${W(i,.08,.22)})`)}r.fillStyle=`rgba(8,5,4,0.95)`,r.fillRect(0,0,18,t),r.fillRect(1006,0,18,t),r.fillRect(0,0,t,18),r.fillRect(0,1006,t,18);for(let e of[512])r.fillStyle=`rgba(8,5,4,0.9)`,r.fillRect(e-9,0,18,t),r.fillRect(0,e-9,t,18),r.fillStyle=xu(r,0,0,t,0,.7),r.fillRect(e-14,0,4,t),r.fillRect(e+10,0,4,t);return{map:K(n,{srgb:!0,wrap:!0,repeat:[1,1],anisotropy:e,name:`wallPattern`})}}function Hu(e){let{canvas:t,ctx:n}=G(512,512),r=n.createLinearGradient(0,0,512,512);return r.addColorStop(0,`#4b0c0a`),r.addColorStop(.5,`#2b0706`),r.addColorStop(1,`#3d0a08`),n.fillStyle=r,n.fillRect(0,0,512,512),n.strokeStyle=`rgba(0,0,0,0.6)`,n.lineWidth=18,n.strokeRect(34,34,444,444),n.strokeStyle=xu(n,0,0,512,512,.9),n.lineWidth=5,n.strokeRect(26,26,460,460),n.lineWidth=2,n.strokeRect(52,52,408,408),Tu(n,72,72,368,28,{color:`rgba(226,186,105,0.8)`,lineWidth:2,unit:31}),Tu(n,72,412,368,28,{color:`rgba(226,186,105,0.8)`,lineWidth:2,unit:31}),Du(n,256,256,162,{color:xu(n,80,80,430,430,.95),lineWidth:2.5}),{map:K(t,{srgb:!0,wrap:!0,anisotropy:e,name:`reliefPanel`})}}function Uu(e){let t=U(46094),{canvas:n,ctx:r}=G(512,512),{canvas:i,ctx:a}=G(512,512),{canvas:o,ctx:s}=G(512,512);r.fillStyle=`#4d3b26`,r.fillRect(0,0,512,512),a.fillStyle=`#8c8c8c`,a.fillRect(0,0,512,512),s.fillStyle=`#e6e6e6`,s.fillRect(0,0,512,512);for(let e=0;e<260;e++){let e=t()*512,n=t()*512,i=W(t,20,160),a=W(t,-.25,.25);r.strokeStyle=t()>.5?`rgba(210,172,96,${W(t,.08,.26)})`:`rgba(18,12,6,${W(t,.12,.36)})`,r.lineWidth=W(t,.5,1.6),r.beginPath(),r.moveTo(e,n),r.lineTo(e+Math.cos(a)*i,n+Math.sin(a)*i),r.stroke()}for(let e=0;e<46;e++){let e=t()*512,n=t()*512,i=W(t,18,88),o=[`52,110,92`,`70,134,112`,`40,86,80`,`104,130,96`],c=o[Math.floor(t()*o.length)],l=W(t,.18,.52);for(let[t,o,u]of[[r,i,l],[a,i,.65],[s,i,.72]]){let i=t.createRadialGradient(e,n,0,e,n,o);t===r?(i.addColorStop(0,`rgba(${c},${u})`),i.addColorStop(.65,`rgba(${c},${u*.55})`),i.addColorStop(1,`rgba(${c},0)`)):t===a?(i.addColorStop(0,`rgba(214,214,214,${u})`),i.addColorStop(1,`rgba(140,140,140,0)`)):(i.addColorStop(0,`rgba(40,40,40,${u})`),i.addColorStop(1,`rgba(230,230,230,0)`)),t.fillStyle=i,t.fillRect(e-o,n-o,o*2,o*2)}}for(let e=0;e<380;e++){let e=t()*512,n=t()*512,i=W(t,.6,3.4);r.fillStyle=`rgba(14,10,5,${W(t,.25,.7)})`,r.beginPath(),r.arc(e,n,i,0,H),r.fill(),a.fillStyle=`rgba(240,240,240,0.5)`,a.beginPath(),a.arc(e,n,i,0,H),a.fill()}for(let e=0;e<20;e++)Su(r,t()*512,t()*512,W(t,12,60),`rgba(232,190,102,${W(t,.1,.28)})`);return{map:K(n,{srgb:!0,wrap:!0,repeat:[1,1],anisotropy:e,name:`bronzeMap`}),roughnessMap:K(i,{srgb:!1,wrap:!0,anisotropy:e,name:`bronzeRough`}),metalnessMap:K(o,{srgb:!1,wrap:!0,anisotropy:e,name:`bronzeMetal`})}}function Wu(e){let t=U(517194),{canvas:n,ctx:r}=G(512,512),{canvas:i,ctx:a}=G(256,256);r.fillStyle=`#8c6044`,r.fillRect(0,0,512,512);for(let e=0;e<60;e++)Su(r,t()*512,t()*512,W(t,20,110),t()>.5?`rgba(192,150,112,${W(t,.08,.22)})`:`rgba(70,42,26,${W(t,.08,.24)})`);for(let e=0;e<40;e++)Su(r,t()*512,t()*512,W(t,8,50),`rgba(214,196,164,${W(t,.08,.2)})`);for(let e=0;e<24;e++){let e=t()*512,n=t()*512;r.strokeStyle=`rgba(44,26,14,0.45)`,r.lineWidth=W(t,.5,1.4),r.beginPath(),r.moveTo(e,n);for(let i=0;i<5;i++)e+=W(t,-26,26),n+=W(t,-26,26),r.lineTo(e,n);r.stroke()}for(let e=0;e<900;e++){let e=Math.round(W(t,50,170));r.fillStyle=`rgba(${e},${Math.round(e*.75)},${Math.round(e*.55)},${W(t,.15,.4)})`,r.fillRect(t()*512,t()*512,W(t,.6,1.8),W(t,.6,1.8))}let o=a.createImageData(256,256);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=su(128+hu(t*.045,e*.045,3)*80+(fu(t*.4,e*.4)-.5)*40,0,255),r=(e*256+t)*4;o.data[r]=o.data[r+1]=o.data[r+2]=n,o.data[r+3]=255}return a.putImageData(o,0,0),{map:K(n,{srgb:!0,wrap:!0,repeat:[2,2],anisotropy:e,name:`terracottaMap`}),bumpMap:K(i,{srgb:!1,wrap:!0,anisotropy:e,name:`terracottaBump`})}}function Gu(e){let t=U(23578),{canvas:n,ctx:r}=G(512,512),{canvas:i,ctx:a}=G(512,512);r.fillStyle=`#f1ece8`,r.fillRect(0,0,512,512);for(let e=0;e<50;e++)Su(r,t()*512,t()*512,W(t,18,80),t()>.5?`rgba(214,174,154,${W(t,.08,.16)})`:`rgba(252,246,238,${W(t,.1,.22)})`);for(let e=0;e<7e3;e++){let e=t()*512,n=t()*512;r.fillStyle=`rgba(140,108,88,${W(t,.04,.14)})`,r.fillRect(e,n,W(t,.6,1.6),W(t,.6,1.6))}for(let e=0;e<50;e++){let e=t()*512,n=t()*512,i=W(t,10,46);r.strokeStyle=`rgba(146,104,82,${W(t,.08,.2)})`,r.lineWidth=W(t,.4,1.1),r.beginPath(),r.moveTo(e,n),r.quadraticCurveTo(e+i*.5,n+W(t,-4,4),e+i,n+W(t,-2,2)),r.stroke()}let o=a.createImageData(512,512);for(let e=0;e<512;e++)for(let t=0;t<512;t++){let n=su(90+(fu(t*.12,e*.12)*.55+fu(t*.45,e*.45)*.3+fu(t*1.4,e*1.4)*.15)*140,0,255),r=(e*512+t)*4;o.data[r]=o.data[r+1]=o.data[r+2]=n,o.data[r+3]=255}return a.putImageData(o,0,0),{map:K(n,{srgb:!0,wrap:!0,repeat:[2,2],anisotropy:e,name:`skinMap`}),bumpMap:K(i,{srgb:!1,wrap:!0,anisotropy:e,name:`skinBump`})}}function Ku(e){let t=U(18962),{canvas:n,ctx:r}=G(512,512);r.fillStyle=`#121010`,r.fillRect(0,0,512,512);for(let e=0;e<420;e++){let e=t()*512;r.strokeStyle=t()>.55?`rgba(98,76,62,${W(t,.1,.35)})`:`rgba(0,0,0,${W(t,.18,.5)})`,r.lineWidth=W(t,.5,2.4),r.beginPath();let n=W(t,-10,10);r.moveTo(e,-10),r.bezierCurveTo(e+n,153.6,e-n,332.8,e+n*.4,522),r.stroke()}for(let e=0;e<8;e++)Su(r,t()*512,t()*512,W(t,30,100),`rgba(104,112,126,${W(t,.04,.1)})`);return{map:K(n,{srgb:!0,wrap:!0,repeat:[2,2],anisotropy:e,name:`hairMap`})}}function qu(e){let{canvas:t,ctx:n}=G(512,512);n.fillStyle=`#1b0f08`,n.fillRect(0,0,512,512);let r=n.createRadialGradient(256,256,143.36,256,256,256);r.addColorStop(0,`rgba(30,15,8,0)`),r.addColorStop(.72,`rgba(56,27,10,0.35)`),r.addColorStop(1,`rgba(10,5,3,1)`),n.fillStyle=r,n.beginPath(),n.arc(256,256,256,0,H),n.fill(),r=n.createRadialGradient(256,256,92.16,256,256,245.76),r.addColorStop(0,`#7a441c`),r.addColorStop(.45,`#b17a3c`),r.addColorStop(.75,`#8f5a26`),r.addColorStop(.93,`#3a1d0d`),r.addColorStop(1,`#150a05`),n.fillStyle=r,n.beginPath(),n.arc(256,256,240.64,0,H),n.fill();let i=U(6677);for(let e=0;e<380;e++){let e=i()*H,t=512*W(i,.19,.25),r=512*W(i,.3,.46);n.strokeStyle=i()>.5?`rgba(244,198,112,${W(i,.12,.45)})`:`rgba(52,24,8,${W(i,.15,.5)})`,n.lineWidth=W(i,.6,2.2),n.beginPath(),n.moveTo(256+Math.cos(e)*t,256+Math.sin(e)*t),n.quadraticCurveTo(256+Math.cos(e+.08)*((t+r)/2),256+Math.sin(e+.08)*((t+r)/2),256+Math.cos(e)*r,256+Math.sin(e)*r),n.stroke()}r=n.createRadialGradient(245.76,240.64,10.24,256,256,128),r.addColorStop(0,`#050302`),r.addColorStop(.82,`#050302`),r.addColorStop(.94,`rgba(8,4,2,0.92)`),r.addColorStop(1,`rgba(20,8,2,0)`),n.fillStyle=r,n.beginPath(),n.arc(256,256,133.12,0,H),n.fill(),n.fillStyle=`rgba(255,250,236,0.78)`,n.beginPath(),n.ellipse(194.56,184.32,38.4,23.04,-.6,0,H),n.fill(),n.fillStyle=`rgba(255,236,200,0.35)`,n.beginPath(),n.ellipse(322.56,337.92,17.92,10.24,-.5,0,H),n.fill();let a=K(t,{srgb:!0,wrap:!1,anisotropy:e,name:`iris`}),{canvas:o,ctx:s}=G(512,512);s.fillStyle=`#efe9dc`,s.fillRect(0,0,512,512);for(let e=0;e<26;e++){let e=i()*H,t=190+i()*60;s.strokeStyle=`rgba(182,72,60,${W(i,.08,.28)})`,s.lineWidth=W(i,.5,1.5),s.beginPath();let n=256+Math.cos(e)*t,r=256+Math.sin(e)*t;s.moveTo(n,r);for(let t=0;t<4;t++)n+=Math.cos(e+W(i,-.6,.6))*W(i,8,24),r+=Math.sin(e+W(i,-.6,.6))*W(i,8,24),s.lineTo(n,r);s.stroke()}return{iris:a,sclera:K(o,{srgb:!0,wrap:!0,anisotropy:e,name:`sclera`})}}function Ju(e){let t=1024,{canvas:n,ctx:r}=G(t,t),i=U(12288);r.clearRect(0,0,t,t),r.save(),r.beginPath(),r.arc(512,512,t*.47,0,H),r.clip();let a=r.createRadialGradient(430.08,409.6,t*.04,512,512,t*.48);a.addColorStop(0,`#fffdf0`),a.addColorStop(.35,`#f9edc8`),a.addColorStop(.7,`#e9d3a0`),a.addColorStop(.92,`#cda871`),a.addColorStop(1,`#a47c4d`),r.fillStyle=a,r.fillRect(0,0,t,t);for(let[e,n,i,a,o]of[[.38,.36,.16,.1,.28],[.56,.28,.11,.08,.22],[.35,.57,.12,.13,.22],[.62,.56,.15,.1,.25],[.47,.68,.09,.06,.18],[.67,.4,.07,.1,.18],[.26,.46,.06,.04,.16]]){let s=e*t,c=n*t,l=r.createRadialGradient(s,c,0,s,c,Math.max(i,a)*t);l.addColorStop(0,`rgba(108,112,112,${o})`),l.addColorStop(.55,`rgba(144,138,122,${o*.55})`),l.addColorStop(1,`rgba(180,160,120,0)`),r.fillStyle=l,r.save(),r.translate(s,c),r.scale(i,a),r.beginPath(),r.arc(0,0,t,0,H),r.fill(),r.restore()}for(let e=0;e<180;e++){let e=i()*H,n=i()**.65*t*.45,a=512+Math.cos(e)*n,o=512+Math.sin(e)*n,s=W(i,3,22),c=r.createRadialGradient(a-s*.2,o-s*.2,0,a,o,s);c.addColorStop(0,`rgba(255,250,228,${W(i,.06,.2)})`),c.addColorStop(.6,`rgba(128,110,84,${W(i,.04,.16)})`),c.addColorStop(1,`rgba(160,130,90,0)`),r.fillStyle=c,r.beginPath(),r.arc(a,o,s,0,H),r.fill()}for(let e=0;e<26;e++){let e=i()*H,n=Math.sqrt(i())*t*.43,a=512+Math.cos(e)*n,o=512+Math.sin(e)*n,s=W(i,6,20);r.strokeStyle=`rgba(255,246,218,${W(i,.15,.35)})`,r.lineWidth=W(i,1,2.5),r.beginPath(),r.arc(a,o,s,W(i,0,H),W(i,.8,2.6)+Math.PI),r.stroke(),r.fillStyle=`rgba(120,100,72,${W(i,.08,.2)})`,r.beginPath(),r.arc(a+s*.15,o+s*.15,s*.75,0,H),r.fill()}let o=r.createRadialGradient(512,512,t*.36,512,512,t*.47);return o.addColorStop(0,`rgba(255,235,180,0)`),o.addColorStop(.78,`rgba(255,224,150,0.22)`),o.addColorStop(1,`rgba(255,198,112,0.55)`),r.fillStyle=o,r.fillRect(0,0,t,t),r.restore(),K(n,{srgb:!0,wrap:!1,anisotropy:e,name:`moonMap`})}function Yu(e){let{canvas:t,ctx:n}=G(512,512),r=n.createRadialGradient(256,256,51.2,256,256,256);return r.addColorStop(0,`rgba(255,242,200,0.85)`),r.addColorStop(.22,`rgba(255,228,170,0.45)`),r.addColorStop(.5,`rgba(226,222,190,0.18)`),r.addColorStop(.78,`rgba(130,196,190,0.07)`),r.addColorStop(1,`rgba(60,120,120,0)`),n.fillStyle=r,n.fillRect(0,0,512,512),K(t,{srgb:!0,wrap:!1,anisotropy:e,name:`moonGlow`})}function Xu(e){let t=2048,n=1024,{canvas:r,ctx:i}=G(t,n),a=U(1473),o=i.createLinearGradient(0,0,0,n);o.addColorStop(0,`#050c10`),o.addColorStop(.35,`#0b2025`),o.addColorStop(.6,`#16383a`),o.addColorStop(.78,`#2e3f3a`),o.addColorStop(.9,`#3b3530`),o.addColorStop(1,`#0d0e0e`),i.fillStyle=o,i.fillRect(0,0,t,n);for(let e=0;e<500;e++){let e=a()*t,r=a()*n*.55;i.fillStyle=`rgba(226,236,220,${W(a,.1,.7)*(1-r/(n*.65))})`,i.fillRect(e,r,W(a,.8,2),W(a,.8,2))}for(let e=0;e<34;e++){let e=a()*t,r=W(a,n*.38,n*.8),o=W(a,200,760),s=W(a,24,110),c=i.createRadialGradient(e,r,0,e,r,o*.5);c.addColorStop(0,`rgba(84,126,124,${W(a,.05,.16)})`),c.addColorStop(1,`rgba(40,70,72,0)`),i.save(),i.translate(e,r),i.scale(1,s/o),i.fillStyle=c,i.beginPath(),i.arc(0,0,o*.5,0,H),i.fill(),i.restore()}i.fillStyle=`rgba(7,18,20,0.92)`,i.beginPath(),i.moveTo(0,n);let s=0,c=n*.72;for(;s<t;){let e=W(a,60,220),t=n*W(a,.54,.76);i.quadraticCurveTo(s+e*.5,t,s+e,c+W(a,-30,30)),s+=e,c=su(c+W(a,-42,42),n*.64,n*.84)}i.lineTo(t,n),i.closePath(),i.fill();let l=i.createLinearGradient(0,n*.68,0,n);return l.addColorStop(0,`rgba(146,174,162,0)`),l.addColorStop(.45,`rgba(146,174,162,0.22)`),l.addColorStop(1,`rgba(30,50,52,0.7)`),i.fillStyle=l,i.fillRect(0,n*.68,t,n*.32),{map:K(r,{srgb:!0,wrap:!1,anisotropy:e,name:`skyMap`})}}function Zu(e){let{canvas:t,ctx:n}=G(512,512);return ku(n,512,512,{seed:9,density:.7,alpha:.9}),K(t,{srgb:!0,wrap:!0,anisotropy:e,name:`mistTile`})}function Qu(e){let{canvas:t,ctx:n}=G(128,128),r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,`rgba(255,244,214,1)`),r.addColorStop(.25,`rgba(255,232,186,0.75)`),r.addColorStop(.6,`rgba(255,216,160,0.22)`),r.addColorStop(1,`rgba(255,210,150,0)`),n.fillStyle=r,n.fillRect(0,0,128,128);let i=K(t,{srgb:!0,wrap:!1,anisotropy:e,name:`dustSprite`}),{canvas:a,ctx:o}=G(256,256),s=U(21262);for(let e=0;e<24;e++){let e=128+W(s,-34,34),t=128+W(s,-34,34),n=W(s,20,64),r=o.createRadialGradient(e,t,0,e,t,n);r.addColorStop(0,`rgba(216,222,208,${W(s,.1,.26)})`),r.addColorStop(1,`rgba(216,222,208,0)`),o.fillStyle=r,o.fillRect(e-n,t-n,n*2,n*2)}return{dust:i,smoke:K(a,{srgb:!0,wrap:!1,anisotropy:e,name:`smokeSprite`})}}function $u(e){let t=1024,{canvas:n,ctx:r}=G(t,512),i=U(3607),a=r.createLinearGradient(0,0,0,512);a.addColorStop(0,`#0b1114`),a.addColorStop(.42,`#1a100c`),a.addColorStop(.65,`#28120d`),a.addColorStop(.82,`#120a08`),a.addColorStop(1,`#060505`),r.fillStyle=a,r.fillRect(0,0,t,512);let o=204.8,s=r.createRadialGradient(512,o,0,512,o,240);s.addColorStop(0,`rgba(255,244,208,0.95)`),s.addColorStop(.16,`rgba(250,224,164,0.72)`),s.addColorStop(.46,`rgba(150,196,186,0.28)`),s.addColorStop(1,`rgba(36,72,78,0)`),r.fillStyle=s,r.fillRect(252,-55.19999999999999,520,520);for(let[e,n,i,a]of[[.16,.44,100,.8],[.3,.5,65,.55],[.72,.42,110,.8],[.86,.52,70,.55],[.06,.56,80,.45],[.95,.6,90,.45],[.4,.36,45,.4],[.62,.34,45,.4]]){let o=e*t,s=n*512,c=r.createRadialGradient(o,s,0,o,s,i);c.addColorStop(0,`rgba(255,196,112,${a})`),c.addColorStop(.25,`rgba(236,120,52,${a*.55})`),c.addColorStop(1,`rgba(120,36,16,0)`),r.fillStyle=c,r.fillRect(o-i,s-i,i*2,i*2)}for(let[e,n,i,a,o]of[[.12,.32,26,130,.4],[.88,.3,24,140,.4],[.38,.3,15,100,.25],[.64,.3,15,100,.25]]){let s=e*t,c=n*512,l=r.createLinearGradient(s,c,s,c+a);l.addColorStop(0,`rgba(130,200,196,0)`),l.addColorStop(.4,`rgba(130,200,196,${o})`),l.addColorStop(1,`rgba(130,200,196,0)`),r.fillStyle=l,r.fillRect(s-i/2,c,i,a)}for(let e=0;e<40;e++){let e=i()*t,n=512*W(i,.55,.92),a=W(i,2,10);r.fillStyle=i()>.5?`rgba(255,214,150,${W(i,.2,.6)})`:`rgba(130,220,214,${W(i,.12,.45)})`,r.beginPath(),r.arc(e,n,a,0,H),r.fill()}for(let[e,n,i]of[[.5,.4,180],[.16,.44,90],[.72,.42,90]]){let a=r.createRadialGradient(e*t,n*512,0,e*t,n*512,i);a.addColorStop(0,`rgba(255,255,244,0.75)`),a.addColorStop(1,`rgba(255,255,244,0)`),r.fillStyle=a,r.fillRect(e*t-i,n*512-i,i*2,i*2)}return K(n,{srgb:!0,wrap:!0,repeat:[1,1],anisotropy:e,name:`envEquirect`})}function ed(e){let t=(t,n,r,i,a,o=`#d8b05b`)=>{let s=1280,{canvas:c,ctx:l}=G(384,s),u=U(r),d=l.createLinearGradient(0,0,0,s);d.addColorStop(0,i),d.addColorStop(.5,a),d.addColorStop(1,i),l.fillStyle=d,l.fillRect(0,0,384,s),Mu(l,384,s,r^119,.08,4);for(let e=0;e<7;e++){let t=(e+.5)*(384/7),n=l.createLinearGradient(t-28,0,t+28,0);n.addColorStop(0,`rgba(0,0,0,0)`),n.addColorStop(.5,e%2?`rgba(0,0,0,0.22)`:`rgba(255,235,200,0.07)`),n.addColorStop(1,`rgba(0,0,0,0)`),l.fillStyle=n,l.fillRect(t-28,0,56,s)}l.strokeStyle=o,l.lineWidth=5,l.strokeRect(24,24,336,1232),l.lineWidth=1.8,l.strokeRect(40,40,304,1200),Tu(l,60,48,264,24,{color:o,lineWidth:1.8,unit:30}),Tu(l,60,1208,264,24,{color:o,lineWidth:1.8,unit:30}),wu(l,192,150,86,{color:o,lineWidth:3,alpha:.9});let f=Array.from(t);l.textAlign=`center`,l.textBaseline=`middle`;let p=Math.min(240,840/Math.max(f.length,1)),m=250+p/2;f.forEach((e,t)=>{let n=m+t*p;l.font=`900 ${p*.82}px ${_u}`,l.fillStyle=`rgba(0,0,0,0.6)`,l.fillText(e,196,n+5);let r=l.createLinearGradient(0,n-p*.45,0,n+p*.45);r.addColorStop(0,`#fff3c4`),r.addColorStop(.4,o),r.addColorStop(1,`#8e6726`),l.fillStyle=r,l.fillText(e,192,n)}),Ou(l,148,1084,88,n,{bg:`#8e1a14`,fg:`#f6e8ce`,font:gu,seed:r+3});for(let e=0;e<8;e++)Su(l,u()*384,u()*s,W(u,20,90),`rgba(0,0,0,${W(u,.06,.2)})`);return K(c,{srgb:!0,wrap:!1,anisotropy:e,name:`banner-${n}`})};return{edict:t(`受命于天`,`秦`,3793,`#2a0706`,`#130505`,`#d9b25e`),longevity:t(`既寿永昌`,`始皇`,3794,`#240808`,`#100404`,`#d9b25e`),qin:t(`大秦`,`秦`,3795,`#1c0d0a`,`#0c0706`,`#cfaa5c`)}}function td(e){let t=1024,{canvas:n,ctx:r}=G(t,t);Du(r,t/2,t/2,472,{color:`#f2d795`,lineWidth:7,alpha:1});let i=K(n,{srgb:!0,wrap:!1,anisotropy:e,name:`dragonRoundel`}),{canvas:a,ctx:o}=G(1024,1024),s=`#e5bf78`;o.save(),o.strokeStyle=s,o.lineWidth=7,o.beginPath(),o.arc(512,512,486,0,H),o.stroke(),o.lineWidth=2.5,o.beginPath(),o.arc(512,512,454,0,H),o.stroke(),o.beginPath(),o.arc(512,512,368,0,H),o.stroke(),o.beginPath(),o.arc(512,512,352,0,H),o.stroke(),o.translate(512,512),o.textAlign=`center`,o.textBaseline=`middle`;let c=Array.from(`受命于天·既寿永昌·始皇御座·大秦梦核·`),l=H/c.length;for(let e=0;e<c.length;e++){let t=-Math.PI/2+e*l;o.save(),o.rotate(t+Math.PI/2),o.translate(0,-410),o.rotate(Math.PI),o.font=`700 44px ${gu}`,o.fillStyle=e%8==0?`#b93a2a`:`#e2bd75`,o.fillText(c[e],0,0),o.restore()}for(let e=0;e<12;e++){let t=e/12*H+.2;o.save(),o.translate(Math.cos(t)*310,Math.sin(t)*310),o.rotate(t+Math.PI/2),wu(o,0,0,56,{color:s,lineWidth:2.8,alpha:.8}),o.restore()}return o.restore(),Du(o,512,512,246,{color:`#e5bf78`,lineWidth:4,alpha:.95}),{dragon:i,medallion:K(a,{srgb:!0,wrap:!1,anisotropy:e,name:`sealMedallion`})}}function nd(e,t={}){let n=Math.min(8,e.capabilities.getMaxAnisotropy?.()??4),r=performance.now(),i=Pu(n),a=Fu(n),o=Iu(`red`,n),s=Iu(`black`,n),c=Lu(n),l=Ru(n),u=zu(`black`,n),d=zu(`red`,n),f=Bu(n),p=Vu(n),m=Hu(n),h=Uu(n),g=Wu(n),_=Gu(n),v=Ku(n),y=qu(n),b=Ju(n),x=Yu(n),S=Xu(n),C=Zu(n),w=Qu(n),T=$u(n),E=ed(n),D=td(n);return t.elapsed=performance.now()-r,{floor:i,carpet:a,redLacquer:o,blackLacquer:s,stone:c,weaveBump:l,blackBrocade:u,redBrocade:d,beamPaint:f,wallPattern:p,reliefPanel:m,bronze:h,terracotta:g,skin:_,hair:v,eyes:y,moon:b,moonGlow:x,sky:S,mist:C,sprites:w,env:T,banners:E,roundels:D}}var rd={wool:{base:`#e9e2d2`,accent:`#b9ac94`,seed:4097,size:1024,grime:.48,yellowing:.44,scratches:64,chips:9},face:{base:`#f1d2b6`,accent:`#e3b39b`,seed:4098,size:512,grime:.4,yellowing:.28,scratches:34,chips:5},blue:{base:`#2c5dae`,accent:`#e4e1d5`,seed:4099,size:512,grime:.42,yellowing:.2,scratches:36,chips:8},pink:{base:`#e65486`,accent:`#f3e6d7`,seed:4100,size:512,grime:.44,yellowing:.22,scratches:42,chips:8},red:{base:`#c12b31`,accent:`#efd9c0`,seed:4101,size:512,grime:.4,yellowing:.18,scratches:36,chips:7},yellow:{base:`#e6c23b`,accent:`#406cae`,seed:4102,size:512,grime:.48,yellowing:.36,scratches:44,chips:9},green:{base:`#54a55d`,accent:`#efe2c1`,seed:4103,size:512,grime:.42,yellowing:.22,scratches:30,chips:6},cream:{base:`#dcd3be`,accent:`#3c6db0`,seed:4104,size:1024,grime:.66,yellowing:.42,scratches:100,chips:18},darkBlue:{base:`#20395f`,accent:`#dfd7c3`,seed:4105,size:512,grime:.5,yellowing:.18,scratches:36,chips:9},rubber:{base:`#3d3c3b`,accent:null,seed:4106,size:256,grime:.5,yellowing:.12,scratches:26,chips:0},horn:{base:`#d8bd8d`,accent:`#f1e2bc`,seed:4107,size:512,grime:.48,yellowing:.35,scratches:24,chips:5},goldPlastic:{base:`#b6933f`,accent:`#5a4a2c`,seed:4108,size:256,grime:.42,yellowing:.2,scratches:20,chips:6}};function id(e,t){let{canvas:n,ctx:r}=G(256,256),i=r.createImageData(256,256);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=su(70+(fu(t*.09,e*.09)*.42+fu(t*.3,e*.3)*.3+hu(t*.015,e*.04,3)*.28)*155,0,255),r=(e*256+t)*4;i.data[r]=i.data[r+1]=i.data[r+2]=n,i.data[r+3]=255}r.putImageData(i,0,0);let a=U(e);for(let e=0;e<t;e++){let e=a()*256,t=a()*256,n=W(a,10,74),i=W(a,-.6,.6);r.strokeStyle=a()>.5?`rgba(245,245,245,0.65)`:`rgba(20,20,20,0.55)`,r.lineWidth=W(a,.6,2),r.beginPath(),r.moveTo(e,t),r.quadraticCurveTo(e+Math.cos(i)*n*.5+W(a,-6,6),t+Math.sin(i)*n*.5+W(a,-6,6),e+Math.cos(i)*n,t+Math.sin(i)*n),r.stroke()}return n}function ad(e,t=8){let{base:n,accent:r,seed:i=1,size:a=512,grime:o=.45,yellowing:s=.3,scratches:c=40,chips:l=8,name:u=`plastic`}=e,d=U(i),{canvas:f,ctx:p}=G(a,a),{canvas:m,ctx:h}=G(Math.min(a,512),Math.min(a,512)),g=Math.min(a,512);p.fillStyle=n,p.fillRect(0,0,a,a),h.fillStyle=`#969696`,h.fillRect(0,0,g,g);for(let e=0;e<26;e++){let e=d()*a,t=W(d,6,46),n=p.createLinearGradient(e-t,0,e+t,0);n.addColorStop(0,`rgba(255,255,255,0)`),n.addColorStop(.5,`rgba(255,250,236,${W(d,.02,.07)})`),n.addColorStop(1,`rgba(255,255,255,0)`),p.fillStyle=n,p.fillRect(e-t,0,t*2,a)}for(let e=0;e<26;e++){let e=d()*a,t=d()*a,n=W(d,a*.05,a*.24);Su(p,e,t,n,`rgba(214,182,108,${s*W(d,.1,.32)})`),Su(h,e/a*g,t/a*g,n/a*g,`rgba(190,190,190,${s*.35})`)}for(let e=0;e<12;e++)Su(p,d()*a,d()*a,W(d,a*.04,a*.15),`rgba(255,252,238,${W(d,.05,.14)})`);if(r&&l>0){let e=U(i^2335);for(let t=0;t<l;t++){let t=e()*a,n=e()*a,i=W(e,a*.012,a*.05);p.save(),p.fillStyle=r,p.beginPath();let o=6+Math.floor(e()*6);for(let r=0;r<o;r++){let a=r/o*H,s=i*W(e,.4,1.3),c=t+Math.cos(a)*s,l=n+Math.sin(a)*s*.75;r===0?p.moveTo(c,l):p.lineTo(c,l)}p.closePath(),p.globalAlpha=.88,p.fill(),p.strokeStyle=`rgba(28,22,18,0.5)`,p.lineWidth=1.6,p.stroke(),p.globalAlpha=.5,p.fillStyle=`rgba(244,238,224,0.55)`,p.beginPath(),p.ellipse(t-i*.15,n-i*.15,i*.45,i*.28,.4,0,H),p.fill(),p.restore(),Su(h,t/a*g,n/a*g,i/a*g*2,`rgba(230,230,230,0.7)`)}}let _=U(i^18289);for(let e=0;e<46;e++)Su(p,_()*a,_()*a,W(_,a*.03,a*.2),`rgba(58,44,30,${o*W(_,.06,.24)})`);for(let e=0;e<26;e++){let e=_()*a,t=_()*a*.55,n=W(_,a*.08,a*.4),r=W(_,2,9),i=p.createLinearGradient(0,t,0,t+n);i.addColorStop(0,`rgba(48,34,20,${o*W(_,.12,.36)})`),i.addColorStop(.6,`rgba(64,48,32,${o*.16})`),i.addColorStop(1,`rgba(64,48,32,0)`),p.fillStyle=i,p.beginPath(),p.moveTo(e,t),p.quadraticCurveTo(e+r,t+n*.5,e+r*.3,t+n),p.lineTo(e-r*.3,t+n),p.quadraticCurveTo(e-r*.5,t+n*.5,e,t),p.fill()}let v=p.createLinearGradient(0,a*.72,0,a);v.addColorStop(0,`rgba(42,30,18,0)`),v.addColorStop(1,`rgba(42,30,18,${.28*o})`),p.fillStyle=v,p.fillRect(0,a*.72,a,a*.28);for(let e=0;e<650*o;e++){let e=_()*a,t=_()*a,n=W(_,.5,2.2);p.fillStyle=`rgba(38,28,18,${W(_,.15,.5)})`,p.beginPath(),p.arc(e,t,n,0,H),p.fill()}for(let e=0;e<c;e++){let e=d()*a,t=d()*a,n=W(d,a*.015,a*.14),r=W(d,-.7,.7)+(d()>.82?Math.PI/2:0),i=d()>.8;p.lineCap=`round`,p.strokeStyle=i?`rgba(40,30,22,${W(d,.4,.75)})`:d()>.5?`rgba(255,250,236,${W(d,.15,.4)})`:`rgba(36,28,20,${W(d,.15,.4)})`,p.lineWidth=i?W(d,1.2,2.8):W(d,.5,1.6),p.beginPath(),p.moveTo(e,t),p.quadraticCurveTo(e+Math.cos(r)*n*.5+W(d,-8,8),t+Math.sin(r)*n*.5+W(d,-8,8),e+Math.cos(r)*n,t+Math.sin(r)*n),p.stroke(),i&&(p.strokeStyle=`rgba(255,250,240,${W(d,.2,.5)})`,p.lineWidth=.7,p.beginPath(),p.moveTo(e+1,t+1.4),p.lineTo(e+Math.cos(r)*n+1,t+Math.sin(r)*n+1.4),p.stroke()),h.strokeStyle=i?`rgba(235,235,235,0.75)`:`rgba(225,225,225,0.5)`,h.lineWidth=W(d,.8,2.6),h.beginPath(),h.moveTo(e/a*g,t/a*g),h.lineTo((e+Math.cos(r)*n)/a*g,(t+Math.sin(r)*n)/a*g),h.stroke()}for(let e=0;e<Math.round(c*.35);e++){let e=d()*a,t=d()*a,n=W(d,a*.03,a*.1),r=W(d,-.5,.5);p.strokeStyle=`rgba(120,116,108,${W(d,.1,.26)})`,p.lineWidth=W(d,4,14),p.beginPath(),p.moveTo(e,t),p.lineTo(e+Math.cos(r)*n,t+Math.sin(r)*n),p.stroke()}for(let e=0;e<16;e++)Su(p,d()*a,d()*a,W(d,a*.01,a*.05),`rgba(26,20,14,${W(d,.1,.26)})`);return{map:K(f,{srgb:!0,wrap:!0,anisotropy:t,name:`${u}Map`}),roughnessMap:K(m,{srgb:!1,wrap:!0,anisotropy:t,name:`${u}Rough`}),bumpMap:K(id(i^48879,Math.min(60,c)),{srgb:!1,wrap:!0,anisotropy:t,name:`${u}Bump`})}}function od(e=8){let t={};for(let[n,r]of Object.entries(rd))t[n]=ad(r,e);return t}function sd(e,t,n={}){return Au(e.getContext(`2d`),e.width,e.height,{seed:t,scuffs:n.scuffs??60,chunks:n.chunks??9,alpha:n.alpha??.5,edgeErase:n.edgeErase??.55}),e}function cd(e,t,n,r,i={}){let{wear:a=0,seed:o=5,faded:s=!1}=i,c=U(o);e.save(),e.fillStyle=s?`#e8e0cf`:`#fffaf0`,e.strokeStyle=`#2d3b57`,e.lineWidth=r*.07;for(let i=0;i<12;i++){let a=i/12*H,o=r*.95;e.beginPath(),e.arc(t+Math.cos(a)*o*.92,n+Math.sin(a)*o*.82,r*.38,0,H),e.fill(),e.stroke()}e.beginPath(),e.arc(t,n,r*.92,0,H),e.fill(),e.stroke(),e.fillStyle=s?`#edd0b2`:`#f6d8bb`,e.beginPath(),e.ellipse(t,n+r*.12,r*.68,r*.74,0,0,H),e.fill(),e.stroke(),e.strokeStyle=`#b78e52`,e.lineWidth=r*.12,e.lineCap=`round`,e.beginPath(),e.arc(t-r*.5,n-r*.55,r*.25,.4,3.4),e.stroke(),e.beginPath(),e.arc(t+r*.5,n-r*.55,r*.25,-.3,2.7),e.stroke();for(let i of[-1,1])e.fillStyle=`#fffdf8`,e.beginPath(),e.ellipse(t+i*r*.25,n-r*.02,r*.17,r*.22,0,0,H),e.fill(),e.strokeStyle=`#2e2a2a`,e.lineWidth=r*.055,e.stroke(),e.fillStyle=`#2b1a12`,e.beginPath(),e.ellipse(t+i*r*.23,n+r*0,r*.085,r*.13,0,0,H),e.fill(),e.fillStyle=`#ffffff`,e.beginPath(),e.arc(t+i*r*.2-r*.025,n-r*.05,r*.032,0,H),e.fill();if(e.strokeStyle=`#3a2a22`,e.lineWidth=r*.06,e.beginPath(),e.arc(t,n+r*.26,r*.24,.25,Math.PI-.25),e.stroke(),e.fillStyle=`#8a4c36`,e.beginPath(),e.ellipse(t,n+r*.18,r*.07,r*.045,0,0,H),e.fill(),e.fillStyle=`rgba(236,116,118,0.45)`,e.beginPath(),e.ellipse(t-r*.45,n+r*.28,r*.12,r*.075,0,0,H),e.fill(),e.beginPath(),e.ellipse(t+r*.45,n+r*.28,r*.12,r*.075,0,0,H),e.fill(),e.strokeStyle=`#2d66b8`,e.lineWidth=r*.13,e.beginPath(),e.arc(t,n+r*.74,r*.4,.15,Math.PI-.15),e.stroke(),e.fillStyle=`#e5b73e`,e.strokeStyle=`#7a5a20`,e.lineWidth=r*.045,e.beginPath(),e.arc(t,n+r*.9,r*.13,0,H),e.fill(),e.stroke(),e.restore(),a>0)for(let i=0;i<a;i++){let i=t+W(c,-r,r),a=n+W(c,-r,r);e.strokeStyle=c()>.5?`rgba(255,255,245,0.35)`:`rgba(30,24,18,0.32)`,e.lineWidth=W(c,.6,1.8),e.beginPath(),e.moveTo(i,a),e.lineTo(i+W(c,-r*.4,r*.4),a+W(c,-r*.25,r*.25)),e.stroke()}}function ld(e){let t=1024,{canvas:n,ctx:r}=G(t,512);r.save();let i=U(4192);[`#e94a44`,`#f19a3a`,`#f4d44c`,`#60b86b`,`#4b86cf`,`#8b66b3`].forEach((e,n)=>{r.strokeStyle=e,r.globalAlpha=.82,r.lineWidth=22,r.beginPath(),r.arc(t*.76,399.36,300-n*22,Math.PI*1.05,Math.PI*1.95),r.stroke()}),r.globalAlpha=1;let a=(e,t,n,i=`#fff7e6`)=>{r.fillStyle=i,r.strokeStyle=`#3c5d8b`,r.lineWidth=n*.1;for(let[i,a,o]of[[-.8,.15,.55],[-.2,-.25,.66],[.5,.05,.58],[.95,.3,.4]])r.beginPath(),r.arc(e+i*n,t+a*n,o*n,0,H),r.fill(),r.stroke();r.fillRect(e-n*.85,t+n*.25,n*1.85,n*.45)};a(140,140,80),a(900,360,66,`#e9f4ff`);for(let e=0;e<9;e++){let e=W(i,60,964),t=W(i,50,452),n=W(i,12,28);r.save(),r.translate(e,t),r.rotate(W(i,-.4,.4)),r.fillStyle=`#ffe45c`,r.strokeStyle=`#c48a22`,r.lineWidth=3,r.beginPath();for(let e=0;e<10;e++){let t=e%2==0?n:n*.45,i=e/10*H-Math.PI/2;e===0?r.moveTo(Math.cos(i)*t,Math.sin(i)*t):r.lineTo(Math.cos(i)*t,Math.sin(i)*t)}r.closePath(),r.fill(),r.stroke(),r.restore()}return r.save(),r.translate(186,306),cd(r,0,0,148,{wear:34,seed:12}),r.restore(),ju(r,`喜羊羊`,610,236,190,{fill:`#e53c31`,fill2:`#b91518`,stroke:`#fff4d8`,outline:`#34507e`,strokeWidth:34,outlineWidth:48}),r.save(),r.font=`900 58px ${vu}`,r.textAlign=`center`,r.textBaseline=`middle`,r.lineJoin=`round`,r.strokeStyle=`#31517f`,r.lineWidth=14,r.strokeText(`儿童摇摇车`,610,380),r.fillStyle=`#fff1b8`,r.fillText(`儿童摇摇车`,610,380),r.font=`800 26px ${yu}`,r.fillStyle=`rgba(53,81,126,0.85)`,r.fillText(`HAPPY LAMB RIDE · 1元`,610,430),r.restore(),r.globalCompositeOperation=`destination-out`,r.beginPath(),r.moveTo(t,0),r.lineTo(874,0),r.quadraticCurveTo(906,26,944,20),r.quadraticCurveTo(988,64,t,92),r.closePath(),r.fill(),r.globalCompositeOperation=`source-over`,r.restore(),K(sd(n,4193,{scuffs:120,chunks:16,alpha:.6,edgeErase:.7}),{srgb:!0,wrap:!1,anisotropy:e,name:`logoBoard`})}function ud(e){let{canvas:t,ctx:n}=G(512,320),r=n.createLinearGradient(0,0,0,320);r.addColorStop(0,`#fff6dc`),r.addColorStop(.55,`#ffe19c`),r.addColorStop(1,`#e9b75d`),n.fillStyle=r,Cu(n,12,12,488,296,54),n.fill(),n.strokeStyle=`#a76824`,n.lineWidth=12,n.stroke(),n.strokeStyle=`rgba(255,255,255,0.5)`,n.lineWidth=4,Cu(n,26,26,460,268,42),n.stroke();let i=n.createRadialGradient(90,140,4,106,160,66);return i.addColorStop(0,`#fff19a`),i.addColorStop(.5,`#f2c841`),i.addColorStop(1,`#b7841e`),n.fillStyle=i,n.beginPath(),n.arc(106,160,66,0,H),n.fill(),n.strokeStyle=`#7a561a`,n.lineWidth=8,n.stroke(),n.strokeStyle=`rgba(255,244,190,0.8)`,n.lineWidth=4,n.beginPath(),n.arc(106,160,51,0,H),n.stroke(),n.fillStyle=`#7a561a`,n.font=`900 68px ${yu}`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`1`,106,164),ju(n,`投币一元`,322,142,108,{fill:`#e4382d`,fill2:`#b21417`,stroke:`#fff7e2`,outline:`#3e5a8c`,strokeWidth:22,outlineWidth:30}),n.fillStyle=`#3d5e90`,n.font=`800 36px ${yu}`,n.textAlign=`center`,n.fillText(`投币后请坐稳 · 开始摇摇`,306,246),n.fillStyle=`#fff8e8`,n.strokeStyle=`#3d5e90`,n.lineWidth=7,n.font=`900 30px ${vu}`,n.strokeText(`喜羊羊 · 伴你快乐童年`,290,286),n.fillText(`喜羊羊 · 伴你快乐童年`,290,286),K(sd(t,4194,{scuffs:80,chunks:12,alpha:.55}),{srgb:!0,wrap:!1,anisotropy:e,name:`coinHeader`})}function dd(e){let{canvas:t,ctx:n}=G(512,256);n.save(),n.fillStyle=`#f4edd9`,Cu(n,18,18,476,220,12),n.fill(),n.strokeStyle=`#2b2a28`,n.lineWidth=6,n.stroke(),n.fillStyle=`#f1c631`,n.strokeStyle=`#25221c`,n.lineWidth=6,n.beginPath(),n.moveTo(96,84),n.lineTo(158,190),n.lineTo(34,190),n.closePath(),n.fill(),n.stroke(),n.fillStyle=`#25221c`,n.font=`900 70px ${yu}`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(`!`,96,150),n.textAlign=`left`,n.fillStyle=`#b6201c`,n.font=`900 54px ${yu}`,n.fillText(`温馨提示`,188,80),n.fillStyle=`#26231f`,n.font=`700 34px ${yu}`,n.fillText(`请勿攀爬　投币后坐稳`,188,136),n.font=`600 26px ${yu}`,n.fillStyle=`rgba(38,35,31,0.85)`,n.fillText(`三岁以下儿童须由成人陪同`,188,182);let r=(e,t,r)=>{n.save(),n.translate(e,t),n.rotate(r),n.fillStyle=`rgba(227,210,170,0.78)`,n.fillRect(-56,-17,112,34),n.strokeStyle=`rgba(168,146,104,0.4)`,n.lineWidth=2,n.beginPath(),n.moveTo(-52,-8),n.lineTo(52,-8),n.moveTo(-52,8),n.lineTo(52,8),n.stroke(),n.restore()};return r(40,30,-.5),r(470,34,.45),n.restore(),K(sd(t,4195,{scuffs:70,chunks:6,alpha:.55,edgeErase:.4}),{srgb:!0,wrap:!1,anisotropy:e,name:`warningSticker`})}function fd(e){let{canvas:t,ctx:n}=G(256,256),r=U(4196),i=n.createRadialGradient(108,104,10,128,128,118);i.addColorStop(0,`#f2f1e8`),i.addColorStop(.55,`#a9b0ad`),i.addColorStop(.8,`#5e6664`),i.addColorStop(1,`#2f3434`),n.fillStyle=i,n.beginPath(),n.arc(128,128,118,0,H),n.fill();let a=n.createRadialGradient(102,96,6,128,128,92);a.addColorStop(0,`#ff8a6f`),a.addColorStop(.35,`#e63b2f`),a.addColorStop(.85,`#9d1717`),a.addColorStop(1,`#5d0c0c`),n.fillStyle=a,n.beginPath(),n.arc(128,128,92,0,H),n.fill(),n.strokeStyle=`rgba(70,8,8,0.85)`,n.lineWidth=6,n.stroke(),n.fillStyle=`#fff3ce`,n.textAlign=`center`,n.textBaseline=`middle`,n.font=`900 64px ${vu}`,n.fillText(`开始`,128,124),n.font=`700 22px ${yu}`,n.fillText(`START`,128,178);for(let e=0;e<22;e++){n.strokeStyle=`rgba(255,240,220,${W(r,.12,.32)})`,n.lineWidth=W(r,.6,2),n.beginPath();let e=128+W(r,-90,90),t=128+W(r,-90,90);n.moveTo(e,t),n.lineTo(e+W(r,-26,30),t+W(r,-14,14)),n.stroke()}return Su(n,174,176,38,`rgba(25,18,12,0.32)`),K(t,{srgb:!0,wrap:!1,anisotropy:e,name:`startButton`})}function pd(e){let t={};{let{canvas:n,ctx:r}=G(512,320);[`#de3d37`,`#ef8d33`,`#f0cb3d`,`#5aad61`,`#4479c4`,`#7c5aa9`].forEach((e,t)=>{r.strokeStyle=e,r.lineWidth=24,r.globalAlpha=.9,r.beginPath(),r.arc(256,278,186-t*24,Math.PI,H),r.stroke()}),r.globalAlpha=1,r.fillStyle=`#fff8e8`,r.strokeStyle=`#35527e`,r.lineWidth=7;for(let e of[100,412])for(let[t,n,i]of[[0,0,48],[42,-18,56],[84,8,42],[36,38,48],[-30,34,34]])r.beginPath(),r.arc(e+t,250+n,i,0,H),r.fill(),r.stroke();let i=U(1793);for(let e=0;e<5;e++){let e=W(i,60,452),t=W(i,40,160);r.fillStyle=`#ffe45c`,r.strokeStyle=`#b88320`,r.lineWidth=2.5,r.beginPath(),r.arc(e,t,W(i,8,16),0,H),r.fill(),r.stroke()}t.rainbow=K(sd(n,28690,{scuffs:45,chunks:8,alpha:.5}),{srgb:!0,wrap:!1,anisotropy:e,name:`rainbowDecal`})}{let{canvas:n,ctx:r}=G(256,256);r.save(),r.translate(128,128),r.rotate(.12),r.beginPath();for(let e=0;e<10;e++){let t=e%2==0?104:46,n=e/10*H-Math.PI/2;e===0?r.moveTo(Math.cos(n)*t,Math.sin(n)*t):r.lineTo(Math.cos(n)*t,Math.sin(n)*t)}r.closePath();let i=r.createRadialGradient(-20,-26,4,0,0,110);i.addColorStop(0,`#fff8a8`),i.addColorStop(.5,`#ffd83f`),i.addColorStop(1,`#c18a1e`),r.fillStyle=i,r.fill(),r.strokeStyle=`#8b5c16`,r.lineWidth=8,r.lineJoin=`round`,r.stroke(),r.strokeStyle=`rgba(255,250,210,0.7)`,r.lineWidth=3,r.beginPath(),r.arc(0,0,66,0,H),r.stroke(),r.restore(),t.star=K(sd(n,28706,{scuffs:26,chunks:5,alpha:.45}),{srgb:!0,wrap:!1,anisotropy:e,name:`starDecal`})}{let{canvas:n,ctx:r}=G(384,224);r.fillStyle=`#eef7ff`,r.strokeStyle=`#42628f`,r.lineWidth=9,r.beginPath();let i=[[90,134,54],[144,100,66],[202,108,56],[252,134,46],[156,146,62]];for(let[e,t,n]of i)r.moveTo(e+n,t),r.arc(e,t,n,0,H);r.fill(),r.stroke(),r.fillStyle=`#eef7ff`;for(let[e,t,n]of i)r.beginPath(),r.arc(e,t,n,0,H),r.fill();r.fillRect(80,130,200,60),r.strokeStyle=`#42628f`,r.lineWidth=8,r.beginPath(),r.moveTo(42,184),r.quadraticCurveTo(188,204,340,180),r.stroke(),t.cloud=K(sd(n,28722,{scuffs:30,chunks:5,alpha:.45}),{srgb:!0,wrap:!1,anisotropy:e,name:`cloudDecal`})}{let{canvas:n,ctx:r}=G(384,384),i=r.createRadialGradient(192,192,10,192,192,180);i.addColorStop(0,`#fff8e4`),i.addColorStop(.72,`#bde3f1`),i.addColorStop(1,`#6da9c5`),r.fillStyle=i,r.beginPath(),r.arc(192,192,172,0,H),r.fill(),r.strokeStyle=`#335b82`,r.lineWidth=12,r.stroke(),r.strokeStyle=`rgba(255,255,255,0.65)`,r.lineWidth=4,r.beginPath(),r.arc(192,192,152,0,H),r.stroke(),cd(r,192,184,104,{wear:30,seed:77}),r.fillStyle=`#e0382d`,r.font=`900 42px ${vu}`,r.textAlign=`center`,r.textBaseline=`middle`,r.strokeStyle=`#fff6df`,r.lineWidth=9,r.strokeText(`喜羊羊`,192,330),r.fillText(`喜羊羊`,192,330),t.badge=K(sd(n,28738,{scuffs:38,chunks:6,alpha:.48}),{srgb:!0,wrap:!1,anisotropy:e,name:`sheepBadge`})}{let{canvas:n,ctx:r}=G(512,128),i=U(28754);r.fillStyle=`rgba(224,206,164,0.86)`,r.fillRect(16,22,480,84),r.fillStyle=`rgba(190,170,128,0.5)`;for(let e=0;e<7;e++){let e=W(i,30,482);r.fillRect(e,22,W(i,2,10),84)}r.strokeStyle=`rgba(118,99,68,0.35)`,r.lineWidth=2,r.strokeRect(16,22,480,84),t.tape=K(sd(n,28755,{scuffs:60,chunks:6,alpha:.55,edgeErase:.8}),{srgb:!0,wrap:!1,anisotropy:e,name:`tapeDecal`})}{let{canvas:n,ctx:r}=G(512,160);r.fillStyle=`#c8c3b4`,Cu(r,8,8,496,144,14),r.fill(),r.strokeStyle=`#4b4a44`,r.lineWidth=5,r.stroke(),r.fillStyle=`#3c3a35`,r.textAlign=`center`,r.textBaseline=`middle`,r.font=`800 38px ${yu}`,r.fillText(`咸阳宫玩具厂`,256,55),r.font=`600 28px ${yu}`,r.fillText(`喜羊羊投币摇摇车 · 检验合格 001`,256,105);for(let e of[34,478])r.fillStyle=`#6a665a`,r.beginPath(),r.arc(e,80,9,0,H),r.fill();t.plate=K(sd(n,28770,{scuffs:40,chunks:4,alpha:.5,edgeErase:.35}),{srgb:!0,wrap:!1,anisotropy:e,name:`brandPlate`})}return t}function md(e=8){return{logoBoard:ld(e),coinHeader:ud(e),warning:dd(e),startButton:fd(e),...pd(e)}}function hd(e,t,n){let r=e,i=t,a=e=>new Qa(e),o=e=>new Za(e),s=o({color:0xe2b25a,metalness:1,roughness:.27,envMapIntensity:1.35}),c=o({color:0xffd47a,metalness:1,roughness:.2,envMapIntensity:1.6}),l=o({color:0xb98f43,metalness:.95,roughness:.44,envMapIntensity:1.15}),u=o({color:9071153,metalness:.9,roughness:.5,envMapIntensity:1}),d=a({map:r.redLacquer.map,color:0xffffff,roughness:.28,metalness:.05,clearcoat:.8,clearcoatRoughness:.2,envMapIntensity:1,sheen:.18,sheenColor:new z(0xb63a24),sheenRoughness:.6}),f=a({map:r.blackLacquer.map,color:0xffffff,roughness:.26,metalness:.08,clearcoat:.85,clearcoatRoughness:.2,envMapIntensity:1.15}),p=o({map:r.stone.map,color:0xb8b6b0,roughness:.82,metalness:.02,envMapIntensity:.7}),m=o({map:r.stone.map,color:0xd0c2aa,roughness:.76,metalness:.02,envMapIntensity:.75}),h=o({map:r.bronze.map,roughnessMap:r.bronze.roughnessMap,metalnessMap:r.bronze.metalnessMap,color:0xffffff,roughness:1,metalness:1,envMapIntensity:1.25}),g=o({map:r.bronze.map,color:0xffe0a0,roughness:.22,metalness:1,envMapIntensity:1.5}),_=o({map:r.terracotta.map,bumpMap:r.terracotta.bumpMap,bumpScale:.025,color:0xf2e2d0,roughness:.9,metalness:0,envMapIntensity:.55}),v=(e,t={})=>a({map:e,bumpMap:r.weaveBump,bumpScale:.012,roughness:.56,metalness:.02,sheen:.36,sheenRoughness:.48,sheenColor:new z(0xa88a5d),clearcoat:.08,clearcoatRoughness:.5,envMapIntensity:.85,...t}),y=v(r.blackBrocade.map),b=v(r.redBrocade.map,{sheen:.34,sheenColor:new z(0xd9a885),envMapIntensity:.8}),x=v(r.redBrocade.map,{color:0x9d8d8d,roughness:.62,envMapIntensity:.65}),S=a({color:0xe9dfc8,roughness:.55,metalness:0,sheen:.7,sheenColor:new z(0xffefd4),sheenRoughness:.5,clearcoat:.05,envMapIntensity:.75}),C=a({map:r.redBrocade.map,color:0xffffff,roughness:.52,sheen:.75,sheenColor:new z(0xf3b67a),sheenRoughness:.45,metalness:0,envMapIntensity:.8}),w=a({map:r.blackBrocade.map,color:0xb8b0a8,roughness:.6,sheen:.5,sheenColor:new z(9136965),sheenRoughness:.55,envMapIntensity:.7}),T=a({map:r.skin.map,bumpMap:r.skin.bumpMap,bumpScale:.008,color:0xd1a184,roughness:.5,metalness:0,clearcoat:.12,clearcoatRoughness:.55,sheen:.22,sheenColor:new z(0xffc6a6),sheenRoughness:.6,envMapIntensity:.65}),E=T.clone();E.vertexColors=!0;let D=a({map:r.hair.map,color:2630173,roughness:.4,metalness:0,clearcoat:.35,clearcoatRoughness:.32,sheen:.3,sheenColor:new z(7101258),sheenRoughness:.5,envMapIntensity:.85}),ee=D.clone();ee.color.set(5327941);let te=D.clone();te.color.set(2366486),te.roughness=.52;let O=a({map:r.eyes.sclera,color:0xffffff,roughness:.1,clearcoat:1,clearcoatRoughness:.03,metalness:0,envMapIntensity:1}),ne=a({map:r.eyes.iris,color:0xffffff,roughness:.06,clearcoat:1,clearcoatRoughness:.02,metalness:0,emissive:2758152,emissiveIntensity:.35,envMapIntensity:1,transparent:!0,alphaTest:.01}),re=o({color:0xffffff,roughness:.05,metalness:0,emissive:0xfff8e8,emissiveIntensity:1.2}),k=o({color:656901,roughness:.25,metalness:0}),A=a({color:5086336,roughness:.14,metalness:0,clearcoat:1,clearcoatRoughness:.05,sheen:.35,sheenColor:new z(0xcfeee0),sheenRoughness:.35,emissive:929831,emissiveIntensity:.35,envMapIntensity:1.25,ior:1.66}),j=A.clone();j.color.set(0xd5d7bf),j.emissive.set(3026725);let M=a({color:0x9b1b17,roughness:.16,clearcoat:1,clearcoatRoughness:.08,metalness:0,envMapIntensity:1.15}),ie=a({color:0xf2e9d4,roughness:.15,clearcoat:1,clearcoatRoughness:.06,metalness:0,sheen:.6,sheenColor:new z(0xfff8e6),envMapIntensity:1.2}),ae=o({color:0xc9a04d,metalness:.75,roughness:.45,envMapIntensity:1.1}),oe=a({color:8591379,roughness:.62,sheen:.55,sheenColor:new z(0xe9a26f),sheenRoughness:.5,metalness:0}),se=a({color:1971473,roughness:.48,clearcoat:.25,clearcoatRoughness:.45,metalness:0,sheen:.25,sheenColor:new z(8016184),sheenRoughness:.4}),ce=se.clone();ce.color.set(5969682);let le=(e,t={})=>a({map:e.map,roughnessMap:e.roughnessMap,bumpMap:e.bumpMap,bumpScale:.008,color:0xffffff,roughness:1,metalness:0,clearcoat:.55,clearcoatRoughness:.36,envMapIntensity:.9,...t});return{gold:s,brightGold:c,antiqueGold:l,darkGold:u,redLacquer:d,blackLacquer:f,stoneDark:p,stoneWarm:m,bronze:h,bronzePolished:g,terracotta:_,blackBrocade:y,redBrocade:b,redBrocadeDark:x,silkWhite:S,redSilk:C,darkSilk:w,skin:T,skinHead:E,hair:D,hairGrey:ee,browHair:te,eyeWhite:O,eyeIris:ne,eyeHighlight:re,eyeDark:k,jade:A,jadeWhite:j,agate:M,pearl:ie,threadGold:ae,threadRed:oe,leather:se,leatherRed:ce,plastic:{wool:le(i.wool,{clearcoat:.45,clearcoatRoughness:.42,roughness:1.04}),face:le(i.face,{clearcoat:.6,clearcoatRoughness:.3}),blue:le(i.blue,{clearcoat:.7,clearcoatRoughness:.28}),pink:le(i.pink,{clearcoat:.68,clearcoatRoughness:.3}),red:le(i.red,{clearcoat:.68,clearcoatRoughness:.3}),yellow:le(i.yellow,{clearcoat:.62,clearcoatRoughness:.34}),green:le(i.green,{clearcoat:.66,clearcoatRoughness:.3}),cream:le(i.cream,{clearcoat:.45,clearcoatRoughness:.5,roughness:1.1}),darkBlue:le(i.darkBlue,{clearcoat:.64,clearcoatRoughness:.34}),rubber:le(i.rubber,{clearcoat:.12,clearcoatRoughness:.7,roughness:1.15}),horn:le(i.horn,{clearcoat:.5,clearcoatRoughness:.4}),goldPlastic:le(i.goldPlastic,{metalness:.75,roughness:.75,clearcoat:.3,clearcoatRoughness:.4})},chromeWorn:o({color:0xa9a59a,metalness:.92,roughness:.36,bumpMap:i.rubber.bumpMap,bumpScale:.015,envMapIntensity:1.3}),rust:o({color:8076832,metalness:.25,roughness:.86,envMapIntensity:.5}),whiteEnamel:a({color:2827811,roughness:.45,clearcoat:.4,clearcoatRoughness:.35}),_stickers:n,_textures:r}}function gd(n,r,i){let a=i.env;a.mapping=303,a.colorSpace=Le,a.needsUpdate=!0;let s=(()=>{let n=a.image,r=n.width,i=n.height,s=document.createElement(`canvas`);s.width=r,s.height=i;let c=s.getContext(`2d`,{willReadFrequently:!0});c.drawImage(n,0,0);let l=c.getImageData(0,0,r,i).data,u=new Float32Array(r*i*4),d=e=>{let t=e/255;return t<=.04045?t/12.92:((t+.055)/1.055)**2.4},f=1.35;for(let e=0;e<i;e++){let t=i-1-e;for(let n=0;n<r;n++){let i=(t*r+n)*4,a=(e*r+n)*4;u[a]=d(l[i])*f,u[a+1]=d(l[i+1])*f,u[a+2]=d(l[i+2])*f,u[a+3]=1}}let p=new si(u,r,i,T,g);return p.name=`dreamEnvEquirectData`,p.mapping=303,p.colorSpace=Re,p.minFilter=o,p.magFilter=o,p.wrapS=e,p.wrapT=t,p.generateMipmaps=!1,p.flipY=!1,p.needsUpdate=!0,p})(),c=new Ts(n);c.compileEquirectangularShader();let l=c.fromEquirectangular(a),u=l.texture;return u.name=`dreamEnvPMREM`,r.environment=u,r.environmentIntensity=.58,r.background=new z(263943),c.dispose(),{equirect:a,envData:s,envMap:u,envRT:l}}var _d={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},vd=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},yd=new ko(-1,1,1,-1,0,1),bd=new class extends Sr{constructor(){super(),this.setAttribute(`position`,new mr([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new mr([0,2,0,0,2,0],2))}},xd=class{constructor(e){this._mesh=new Pr(bd,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,yd)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},Sd=class extends vd{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Gr?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Hr.clone(e.uniforms),this.material=new Gr({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new xd(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Cd=class extends vd{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},wd=class extends vd{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Td=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new L);this._width=n.width,this._height=n.height,t=new kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Sd(_d),this.copyPass.material.blending=0,this.clock=new jo}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Cd!==void 0&&(r instanceof Cd?n=!0:r instanceof wd&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new L);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Ed=class extends vd{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new z}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Dd={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,DEPTH_SWIZZLING:`x`,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new L},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new sn},cameraProjectionMatrixInverse:{value:new sn},cameraWorldMatrix:{value:new sn},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new R(-1,-1,-1)},sceneBoxMax:{value:new R(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).DEPTH_SWIZZLING;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).DEPTH_SWIZZLING;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);
			if (depth >= 1.0) {
				discard;
				return;
			}
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				vec3 viewDir = normalize(-viewPos.xyz);
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Od={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},kd={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function Ad(t=5){let n=Math.floor(t)%2==0?Math.floor(t)+1:Math.floor(t),r=jd(n),i=r.length,a=new Uint8Array(i*4);for(let e=0;e<i;++e){let t=r[e],n=2*Math.PI*t/i,o=new R(Math.cos(n),Math.sin(n),0).normalize();a[e*4]=(o.x*.5+.5)*255,a[e*4+1]=(o.y*.5+.5)*255,a[e*4+2]=127,a[e*4+3]=255}let o=new si(a,n,n);return o.wrapS=e,o.wrapT=e,o.needsUpdate=!0,o}function jd(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var Md={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:Nd(16,2,1),NORMAL_VECTOR_TYPE:1,DEPTH_VALUE_SOURCE:0},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new L},cameraProjectionMatrixInverse:{value:new sn},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition(const in vec2 screenPosition, const in float depth) {
			vec4 clipSpacePosition = vec4(vec3(screenPosition, depth) * 2.0 - 1.0, 1.0);
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
		#if DEPTH_VALUE_SOURCE == 1
			return textureLod(tDepth, uv.xy, 0.0).a;
		#else
			return textureLod(tDepth, uv.xy, 0.0).r;
		#endif
		}

		float fetchDepth(const ivec2 uv) {
			#if DEPTH_VALUE_SOURCE == 1
				return texelFetch(tDepth, uv.xy, 0).a;
			#else
				return texelFetch(tDepth, uv.xy, 0).r;
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Nd(e,t,n){let r=Pd(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function Pd(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new R(Math.cos(a),Math.sin(a),o))}return r}var Fd=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let ee=.5-y*y-b*b;return ee<0?i=0:(ee*=ee,i=ee*ee*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,ee=g-S+2*d,te=_-C+2*d,O=v-w+2*d,ne=g-1+3*d,re=_-1+3*d,k=v-1+3*d,A=c&255,j=l&255,M=u&255,ie=this.perm[A+this.perm[j+this.perm[M]]]%12,ae=this.perm[A+y+this.perm[j+b+this.perm[M+x]]]%12,oe=this.perm[A+S+this.perm[j+C+this.perm[M+w]]]%12,se=this.perm[A+1+this.perm[j+1+this.perm[M+1]]]%12,ce=.6-g*g-_*_-v*v;ce<0?r=0:(ce*=ce,r=ce*ce*this._dot3(this.grad3[ie],g,_,v));let le=.6-T*T-E*E-D*D;le<0?i=0:(le*=le,i=le*le*this._dot3(this.grad3[ae],T,E,D));let ue=.6-ee*ee-te*te-O*O;ue<0?a=0:(ue*=ue,a=ue*ue*this._dot3(this.grad3[oe],ee,te,O));let de=.6-ne*ne-re*re-k*k;return de<0?o=0:(de*=de,o=de*de*this._dot3(this.grad3[se],ne,re,k)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,ee=w>T?32:0,te=w>E?16:0,O=T>E?8:0,ne=w>D?4:0,re=T>D?2:0,k=+(E>D),A=ee+te+O+ne+re+k,j=+(a[A][0]>=3),M=+(a[A][1]>=3),ie=+(a[A][2]>=3),ae=+(a[A][3]>=3),oe=+(a[A][0]>=2),se=+(a[A][1]>=2),ce=+(a[A][2]>=2),le=+(a[A][3]>=2),ue=+(a[A][0]>=1),de=+(a[A][1]>=1),fe=+(a[A][2]>=1),pe=+(a[A][3]>=1),me=w-j+c,he=T-M+c,ge=E-ie+c,_e=D-ae+c,ve=w-oe+2*c,ye=T-se+2*c,be=E-ce+2*c,xe=D-le+2*c,Se=w-ue+3*c,Ce=T-de+3*c,we=E-fe+3*c,Te=D-pe+3*c,Ee=w-1+4*c,De=T-1+4*c,N=E-1+4*c,Oe=D-1+4*c,ke=h&255,Ae=g&255,P=_&255,je=v&255,F=o[ke+o[Ae+o[P+o[je]]]]%32,Me=o[ke+j+o[Ae+M+o[P+ie+o[je+ae]]]]%32,Ne=o[ke+oe+o[Ae+se+o[P+ce+o[je+le]]]]%32,Pe=o[ke+ue+o[Ae+de+o[P+fe+o[je+pe]]]]%32,Fe=o[ke+1+o[Ae+1+o[P+1+o[je+1]]]]%32,Ie=.6-w*w-T*T-E*E-D*D;Ie<0?l=0:(Ie*=Ie,l=Ie*Ie*this._dot4(i[F],w,T,E,D));let Le=.6-me*me-he*he-ge*ge-_e*_e;Le<0?u=0:(Le*=Le,u=Le*Le*this._dot4(i[Me],me,he,ge,_e));let Re=.6-ve*ve-ye*ye-be*be-xe*xe;Re<0?d=0:(Re*=Re,d=Re*Re*this._dot4(i[Ne],ve,ye,be,xe));let ze=.6-Se*Se-Ce*Ce-we*we-Te*Te;ze<0?f=0:(ze*=ze,f=ze*ze*this._dot4(i[Pe],Se,Ce,we,Te));let Be=.6-Ee*Ee-De*De-N*N-Oe*Oe;return Be<0?p=0:(Be*=Be,p=Be*Be*this._dot4(i[Fe],Ee,De,N,Oe)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},Id=class t extends vd{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Ad(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new kt(this.width,this.height,{type:_}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Gr({defines:Object.assign({},Dd.defines),uniforms:Hr.clone(Dd.uniforms),vertexShader:Dd.vertexShader,fragmentShader:Dd.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new $a,this.normalMaterial.blending=0,this.pdMaterial=new Gr({defines:Object.assign({},Md.defines),uniforms:Hr.clone(Md.uniforms),vertexShader:Md.vertexShader,fragmentShader:Md.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Gr({defines:Object.assign({},Od.defines),uniforms:Hr.clone(Od.uniforms),vertexShader:Od.vertexShader,fragmentShader:Od.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Gr({uniforms:Hr.clone(_d.uniforms),vertexShader:_d.vertexShader,fragmentShader:_d.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new Gr({uniforms:Hr.clone(kd.uniforms),vertexShader:kd.vertexShader,fragmentShader:kd.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new xd(null),this._originalClearColor=new z,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){e===void 0?(this.depthTexture=new wi,this.depthTexture.format=D,this.depthTexture.type=b,this.normalRenderTarget=new kt(this.width,this.height,{minFilter:r,magFilter:r,type:_,depthTexture:this.depthTexture}),this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0):(this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1);let n=+!!this.normalTexture,i=this.depthTexture===this.normalTexture?`w`:`x`;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.defines.DEPTH_SWIZZLING=i,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.defines.DEPTH_SWIZZLING=i,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.normalRenderTarget.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Nd(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,0xffffff,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,0xffffff,1),this.output){case t.OUTPUT.Off:break;case t.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n);break;case t.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(t=64){let n=new Fd,r=t*t*4,i=new Uint8Array(r);for(let e=0;e<t;e++)for(let r=0;r<t;r++){let a=e,o=r;i[(e*t+r)*4]=(n.noise(a,o)*.5+.5)*255,i[(e*t+r)*4+1]=(n.noise(a+t,o)*.5+.5)*255,i[(e*t+r)*4+2]=(n.noise(a,o+t)*.5+.5)*255,i[(e*t+r)*4+3]=(n.noise(a+t,o+t)*.5+.5)*255}let a=new si(i,t,t,T,u);return a.wrapS=e,a.wrapT=e,a.needsUpdate=!0,a}};Id.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Ld={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new z(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},Rd=class e extends vd{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new L(256,256):new L(e.x,e.y),this.clearColor=new z(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new kt(i,a,{type:_}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new kt(i,a,{type:_});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new kt(i,a,{type:_});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Ld;this.highPassUniforms=Hr.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Gr({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new L(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Hr.clone(_d.uniforms),this.blendMaterial=new Gr({uniforms:this.copyUniforms,vertexShader:_d.vertexShader,fragmentShader:_d.fragmentShader,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new z,this._oldClearAlpha=1,this._basic=new nr,this._fsQuad=new xd(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new L(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);return new Gr({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new L(.5,.5)},direction:{value:new L(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;
					}
					gl_FragColor = vec4( diffuseSum, 1.0 );
				}`})}_getCompositeMaterial(e){return new Gr({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};Rd.BlurDirectionX=new L(1,0),Rd.BlurDirectionY=new L(0,1);var zd={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},Bd=class extends vd{constructor(){super(),this.uniforms=Hr.clone(zd.uniforms),this.material=new Xa({name:zd.name,uniforms:this.uniforms,vertexShader:zd.vertexShader,fragmentShader:zd.fragmentShader}),this._fsQuad=new xd(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},gt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Vd={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new L(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},Hd=class extends Sd{constructor(){super(Vd)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}},Ud={name:`DreamGradeShader`,uniforms:{tDiffuse:{value:null},uTime:{value:0},uResolution:{value:new L(1920,1080)},uAberration:{value:.0014},uGrain:{value:.05},uVignette:{value:.7},uSaturation:{value:1.13},uContrast:{value:1.055},uScan:{value:.022},uJitter:{value:1},uWarmth:{value:1}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform vec2 uResolution;
    uniform float uAberration;
    uniform float uGrain;
    uniform float uVignette;
    uniform float uSaturation;
    uniform float uContrast;
    uniform float uScan;
    uniform float uJitter;
    uniform float uWarmth;
    varying vec2 vUv;

    float hash12(vec2 p) {
      vec3 p3 = fract(vec3(p.xyx) * 0.1031);
      p3 += dot(p3, p3.yzx + 33.33);
      return fract((p3.x + p3.y) * p3.z);
    }
    float lum(vec3 c) {
      return dot(c, vec3(0.2126, 0.7152, 0.0722));
    }

    void main() {
      vec2 uv = vUv;
      // Barely perceptible horizontal tape jitter.
      float jitter = sin(uv.y * 380.0 + uTime * 1.1) * 0.00022
                   + sin(uv.y * 47.0 - uTime * 0.43 + 1.7) * 0.00042;
      uv.x += jitter * uJitter;
      // Slow gate-weave breathing.
      uv.y += sin(uTime * 0.37) * 0.00018 * uJitter;

      vec2 dir = uv - 0.5;
      float r2 = dot(dir, dir);
      float ca = uAberration * (0.35 + r2 * 3.2);
      vec3 col;
      col.r = texture2D(tDiffuse, uv + dir * ca).r;
      col.g = texture2D(tDiffuse, uv).g;
      col.b = texture2D(tDiffuse, uv - dir * ca).b;

      // Faded, slightly crossed-processed colours: plum/teal shadows, warm highs.
      float l = lum(col);
      vec3 shadowTint = vec3(0.88, 0.985, 1.075);
      vec3 highTint = vec3(1.0 + 0.06 * uWarmth, 1.0, 1.0 - 0.09 * uWarmth);
      col = mix(col * shadowTint, col * highTint, smoothstep(0.06, 0.78, l));
      col = mix(vec3(l), col, uSaturation);
      col = (col - 0.5) * uContrast + 0.5;

      // Gentle highlight bloom/halation that survives the tone-mapper.
      float soft = 0.0;
      soft += texture2D(tDiffuse, uv + vec2(0.0032, 0.0)).g;
      soft += texture2D(tDiffuse, uv - vec2(0.0032, 0.0)).g;
      soft += texture2D(tDiffuse, uv + vec2(0.0, 0.0032)).g;
      soft += texture2D(tDiffuse, uv - vec2(0.0, 0.0032)).g;
      soft *= 0.25;
      col += max(soft - 0.72, 0.0) * vec3(1.0, 0.72, 0.48) * 0.28;

      col = max(col, vec3(0.0));
      // Soft oval vignette.
      float vig = smoothstep(1.02, 0.22, length(dir * vec2(0.94, 1.08)));
      col *= mix(1.0, vig, uVignette);

      // Film grain, a little stronger in the mids and shadows.
      vec2 gcoord = gl_FragCoord.xy;
      float n = hash12(gcoord + vec2(uTime * 61.7, uTime * 37.3));
      float n2 = hash12(gcoord.yx * 1.13 + vec2(uTime * 17.1, 9.2));
      float grain = (n - 0.5) * 0.7 + (n2 - 0.5) * 0.3;
      float lumaAfter = lum(col);
      col += grain * uGrain * (0.45 + 0.55 * (1.0 - lumaAfter));

      // Very light CRT/scanline texture.
      float scan = 0.5 + 0.5 * sin(gl_FragCoord.y * 1.55 + uTime * 1.5);
      col *= 1.0 - uScan * scan * 0.5;

      // Dusty dream exposure breathing.
      col *= 1.0 + sin(uTime * 0.73) * 0.006;

      gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
    }
  `};function Wd(e){let t=e._overrideVisibility.bind(e);e._overrideVisibility=function(){t();let n=e._visibilityCache;e.scene.traverse(e=>{if(e.visible){if(e.isReflector)e.visible=!1,n.push(e);else if(e.isMesh&&e.material){let t=e.material.transparent===!0;(e.userData.noAO||t&&e.name!==`polishedPalaceFloor`)&&(e.visible=!1,n.push(e))}else e.userData&&e.userData.noAO&&!e.isPoints&&(e.visible=!1,n.push(e))}})}}function Gd({renderer:e,scene:t,camera:n,width:r,height:i,pixelRatio:a=1,quality:o=`high`}){let s=Math.round(r*a),c=Math.round(i*a),l=new kt(s,c,{type:_,depthBuffer:!0,samples:o===`low`?0:4,colorSpace:Re});l.texture.name=`composerMSAA`;let u=new Td(e,l);u.setPixelRatio(1),u.setSize(s,c);let d=new Ed(t,n);u.addPass(d);let f=new Id(t,n,s,c);f.output=Id.OUTPUT.Default,f.blendIntensity=.82,f.updateGtaoMaterial({radius:.32,distanceExponent:1.15,thickness:1.2,distanceFallOff:1,scale:1.15,samples:o===`low`?8:16,screenSpaceRadius:!1}),f.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:5,radiusExponent:1,rings:o===`low`?1:2,samples:o===`low`?8:16}),Wd(f),u.addPass(f);let p=new Rd(new L(s,c),o===`low`?.22:.3,.66,.9);p.threshold=.9,u.addPass(p);let m=new Bd;u.addPass(m);let h=new Sd(Ud);h.material.uniforms.uResolution.value.set(s,c),u.addPass(h);let g=new Hd;u.addPass(g);let v={width:r,height:i,pixelRatio:a,pw:s,ph:c,quality:o};function y(t,r,i){v.width=t,v.height=r,v.pixelRatio=i,v.pw=Math.round(t*i),v.ph=Math.round(r*i),u.setPixelRatio(1),u.setSize(v.pw,v.ph),h.material.uniforms.uResolution.value.set(v.pw,v.ph),d.camera=n,f.camera=n,p.resolution.set(v.pw,v.ph),e.setViewport(0,0,v.pw,v.ph)}function b(e,t){h.material.uniforms.uTime.value=t,u.render(e)}return{composer:u,renderPass:d,gtao:f,bloom:p,output:m,grade:h,fxaa:g,render:b,resize:y,state:v}}var Kd=class e extends Pr{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this.camera=new Xr;let r=this,i=n.color===void 0?new z(8355711):new z(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new di,d=new R,f=new R,p=new R,m=new sn,h=new R(0,0,-1),g=new Dt,v=new R,y=new R,b=new Dt,x=new sn,S=this.camera,C=new kt(a,o,{samples:l,type:_}),w=new Gr({name:c.name===void 0?`unspecified`:c.name,uniforms:Hr.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});w.uniforms.tDiffuse.value=C.texture,w.uniforms.color.value=i,w.uniforms.textureMatrix.value=x,this.material=w,this.onBeforeRender=function(e,t,n){if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),v.subVectors(f,p),v.dot(d)>0&&this.forceUpdate===!1)return;v.reflect(d).negate(),v.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),y.subVectors(f,h),y.reflect(d).negate(),y.add(f),S.position.copy(v),S.up.set(0,1,0),S.up.applyMatrix4(m),S.up.reflect(d),S.lookAt(y),S.far=n.far,S.updateMatrixWorld(),S.projectionMatrix.copy(n.projectionMatrix),x.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),x.multiply(S.projectionMatrix),x.multiply(S.matrixWorldInverse),x.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(S.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let i=S.projectionMatrix;b.x=(Math.sign(g.x)+i.elements[8])/i.elements[0],b.y=(Math.sign(g.y)+i.elements[9])/i.elements[5],b.z=-1,b.w=(1+i.elements[10])/i.elements[14],g.multiplyScalar(2/g.dot(b)),i.elements[2]=g.x,i.elements[6]=g.y,i.elements[10]=g.z+1-s,i.elements[14]=g.w,r.visible=!1;let a=e.getRenderTarget(),o=e.xr.enabled,c=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(C),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,S),e.xr.enabled=o,e.shadowMap.autoUpdate=c,e.setRenderTarget(a);let l=n.viewport;l!==void 0&&e.state.viewport(l),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return C},this.dispose=function(){C.dispose(),r.material.dispose()}}};Kd.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function qd(e,t){let{time:n,topY:r=0,bottomY:i=-1,ampX:a=.03,ampZ:o=.04,frequency:s=2.2,speed:c=1.15,phase:l=0,key:u=`cloth`}=t,d=e.onBeforeCompile;return e.onBeforeCompile=function(e,t){typeof d==`function`&&d.call(this,e,t),e.uniforms.uClothTime=n,e.uniforms.uClothTopY={value:r},e.uniforms.uClothBottomY={value:i},e.uniforms.uClothAmpX={value:a},e.uniforms.uClothAmpZ={value:o},e.uniforms.uClothFreq={value:s},e.uniforms.uClothSpeed={value:c},e.uniforms.uClothPhase={value:l},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        uniform float uClothTime;
        uniform float uClothTopY;
        uniform float uClothBottomY;
        uniform float uClothAmpX;
        uniform float uClothAmpZ;
        uniform float uClothFreq;
        uniform float uClothSpeed;
        uniform float uClothPhase;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          float w = clamp((uClothTopY - position.y) / max(0.0001, uClothTopY - uClothBottomY), 0.0, 1.0);
          w = pow(w, 1.55);
          float waves = sin(uClothTime * uClothSpeed + position.y * uClothFreq + position.x * 2.1 + position.z * 1.7 + uClothPhase);
          float waves2 = cos(uClothTime * uClothSpeed * 0.71 + position.y * uClothFreq * 1.7 - position.x * 1.3 + uClothPhase * 1.7);
          transformed.x += (waves * 0.55 + waves2 * 0.35) * uClothAmpX * w;
          transformed.z += (waves * 0.72 + waves2 * 0.55) * uClothAmpZ * w;
        }`)},e.customProgramCacheKey=()=>`cloth|${u}|${r}|${i}|${a}|${o}|${s}|${c}|${l}`,e.needsUpdate=!0,e}var Jd=new R;function Yd(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;Jd.copy(t),Jd[r]=0,Jd.normalize();let l=.5*o/(o+s),u=1-Jd.angleTo(e)/c;return Math.sign(Jd[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Xd=class e extends Lr{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new R,c=new R,l=new R(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new R,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Yd(m,c,`z`,`y`,i,n),f[a+1]=1-Yd(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Yd(m,c,`z`,`y`,i,n),f[a+1]=1-Yd(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Yd(m,c,`x`,`z`,i,e),f[a+1]=Yd(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Yd(m,c,`x`,`z`,i,e),f[a+1]=1-Yd(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Yd(m,c,`x`,`y`,i,e),f[a+1]=1-Yd(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Yd(m,c,`x`,`y`,i,e),f[a+1]=1-Yd(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Zd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Sr,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Qd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Qd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}return c}function Qd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new dr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new sn;var $d=new ct,ef=new _n,tf=new R,nf=new R;function rf(e,t=[`position`,`normal`,`uv`]){let n=e.index?e.toNonIndexed():e.clone();if(n.getAttribute(`normal`)||n.computeVertexNormals(),t.includes(`uv`)&&!n.getAttribute(`uv`)){let e=n.getAttribute(`position`).count;n.setAttribute(`uv`,new dr(new Float32Array(e*2),2))}for(let e of Object.keys(n.attributes))t.includes(e)||n.deleteAttribute(e);return n.morphAttributes={},n}function q(e,t){let n=e.filter(Boolean).map(e=>rf(e,t));if(!n.length)return null;let r=Zd(n,!1);if(!r)throw Error(`mergeGeos: incompatible geometries`);return r}function af({pos:e=[0,0,0],rot:t=[0,0,0],quat:n=null,scale:r=[1,1,1]}={}){return ef.set(t[0]||0,t[1]||0,t[2]||0,`XYZ`),n?$d.copy(n):$d.setFromEuler(ef),tf.set(e[0],e[1],e[2]),typeof r==`number`?nf.set(r,r,r):nf.set(r[0],r[1],r[2]),new sn().compose(tf,$d,nf)}function J(e,t={}){let n=e.clone();return n.applyMatrix4(af(t)),n}function Y(e,t,n,r=.04,i=4){return new Xd(e,t,n,i,Math.min(r,Math.min(e,t,n)*.49))}function X(e=1,t=24,n=16,r={}){return new Ja(e,t,n,r.phiStart??0,r.phiLength??Math.PI*2,r.thetaStart??0,r.thetaLength??Math.PI)}function of(e,t,n=12,r=48,i=Math.PI*2){return new Ya(e,t,n,r,i)}function sf(e,t,n,{doubleSided:r=!0}={}){let i=[],a=[],o=[];for(let r=0;r<=e;r++){let o=r/e;for(let e=0;e<=t;e++){let r=e/t,s=n(o,r);Array.isArray(s)?i.push(s[0],s[1],s[2]):i.push(s.x,s.y,s.z),a.push(o,1-r)}}for(let n=0;n<e;n++)for(let e=0;e<t;e++){let r=n*(t+1)+e,i=r+(t+1),a=i+1,s=r+1;o.push(r,i,s,i,a,s)}let s=new Sr;return s.setAttribute(`position`,new mr(i,3)),s.setAttribute(`uv`,new mr(a,2)),s.setIndex(o),s.computeVertexNormals(),s}function cf(e,t={}){let{radius:n=.01,radiusFn:r=null,radialSegments:i=6,tubularSegments:a=24,binormalScale:o=1,normalScale:s=1,closed:c=!1,caps:l=!0,curveType:u=`centripetal`}=t,d=e instanceof Oi?e:new Ii(e.map(e=>e.isVector3?e:new R(e[0],e[1],e[2])),c,u),f=d.computeFrenetFrames(a,c),p=[],m=[],h=[];a+1;let g=i+1;for(let e=0;e<=a;e++){let t=e/a,c=d.getPointAt(Math.min(1,Math.max(0,t))),l=f.normals[e],u=f.binormals[e],h=Math.max(1e-5,r?r(t):n);for(let e=0;e<=i;e++){let n=e/i*Math.PI*2,r=Math.cos(n),a=Math.sin(n)*h*s,d=r*h*o;p.push(c.x+u.x*d+l.x*a,c.y+u.y*d+l.y*a,c.z+u.z*d+l.z*a),m.push(e/i,t)}}for(let e=0;e<a;e++)for(let t=0;t<i;t++){let n=e*g+t,r=(e+1)*g+t,i=r+1,a=n+1;h.push(n,r,a,r,i,a)}let _=new Sr;if(_.setAttribute(`position`,new mr(p,3)),_.setAttribute(`uv`,new mr(m,2)),_.setIndex(h),_.computeVertexNormals(),l&&!c){let e=_.getAttribute(`position`),t=[],n=d.getPointAt(0),r=d.getPointAt(1),o=e.count;t.push(n.x,n.y,n.z);let s=o+1;t.push(r.x,r.y,r.z);let c=Array.from(e.array),l=Array.from(_.getAttribute(`uv`).array);_.setAttribute(`position`,new mr([...c,...t],3)),_.setAttribute(`uv`,new mr([...l,.5,0,.5,1],2));for(let e=0;e<i;e++){let t=e,n=e+1;h.push(o,n,t);let r=a*g+e,i=r+1;h.push(s,r,i)}}return l&&!c&&(_.setIndex(h),_.computeVertexNormals()),_}function lf(e,t={}){let{width:n=.04,thickness:r=.008,normalHint:i=[0,0,1],tubularSegments:a=36,widthSegments:o=2,closed:s=!1}=t,c=e instanceof Oi?e:new Ii(e.map(e=>e.isVector3?e:new R(e[0],e[1],e[2])),s,`centripetal`),l=s?a:a+1,u=o+1,d=u*2,f=[],p=[],m=[],h=new R,g=new R,_=new R,v=new R,y=new R;for(let e=0;e<l;e++){let t=e/a;if(c.getPointAt(Math.min(1,Math.max(0,t)),h),c.getTangentAt(Math.min(1,Math.max(0,t)),g).normalize(),typeof i==`function`){let e=i(h,t);_.set(e[0],e[1],e[2])}else _.set(i[0],i[1],i[2]);v.copy(_).addScaledVector(g,-_.dot(g)),v.lengthSq()<1e-8&&(v.set(g.y,-g.x,.1),v.addScaledVector(g,-v.dot(g))),v.normalize(),y.crossVectors(g,v).normalize();for(let e=0;e<u;e++){let i=(e/o-.5)*n;for(let n=0;n<2;n++){let a=(n===0?.5:-.5)*r;f.push(h.x+y.x*i+v.x*a,h.y+y.y*i+v.y*a,h.z+y.z*i+v.z*a),p.push(e/o,t)}}}let b=(e,t)=>e%l*d+t*2,x=(e,t)=>b(e,t)+1,S=(e,t,n,r)=>m.push(e,t,r,t,n,r),C=s?l:l-1;for(let e=0;e<C;e++){for(let t=0;t<o;t++)S(b(e,t),b(e+1,t),b(e+1,t+1),b(e,t+1)),S(x(e,t),x(e,t+1),x(e+1,t+1),x(e+1,t));S(b(e,0),x(e,0),x(e+1,0),b(e+1,0)),S(b(e,o),b(e+1,o),x(e+1,o),x(e,o))}if(!s)for(let e=0;e<o;e++)S(b(0,e),b(0,e+1),x(0,e+1),x(0,e)),S(b(C,e),x(C,e),x(C,e+1),b(C,e+1));let w=new Sr;return w.setAttribute(`position`,new mr(f,3)),w.setAttribute(`uv`,new mr(p,2)),w.setIndex(m),w.computeVertexNormals(),w}function Z(e,t,{pos:n,rot:r,scale:i,cast:a=!0,receive:o=!0,name:s=``}={}){let c=new Pr(e,t);return n&&c.position.set(n[0],n[1],n[2]),r&&c.rotation.set(r[0],r[1],r[2]),i&&(typeof i==`number`?c.scale.setScalar(i):c.scale.set(i[0],i[1],i[2])),c.castShadow=a,c.receiveShadow=o,s&&(c.name=s),c}function uf(e=``,t=[]){let n=new ni;return n.name=e,t.forEach(e=>n.add(e)),n}function df(e){let t=e.terracotta,n=t.clone();n.color.set(0xbca896),n.name=`terracottaShade`;let r=[],i=[],a=[];for(let e of[-1,1])r.push(J(Y(.19,.11,.36,.045,3),{pos:[e*.17,.06,.06]})),r.push(J(X(.105,14,10),{pos:[e*.17,.09,.23],scale:[.85,.72,1.05]})),r.push(J(X(.135,16,12),{pos:[e*.17,.34,0],scale:[.9,1.65,.92]}),J(X(.15,16,12),{pos:[e*.185,.64,.01],scale:[.92,1.2,.94]})),a.push(J(Y(.2,.13,.06,.03,2),{pos:[e*.18,.62,.14]}));r.push(J(new B(.265,.36,.66,28,3,!0),{pos:[0,.78,0],scale:[1.02,1,.78]})),r.push(J(new B(.36,.36,.035,28),{pos:[0,.46,0],scale:[1.02,1,.78]}),J(new B(.265,.265,.035,28),{pos:[0,1.1,0],scale:[1.02,1,.78]}));for(let e=0;e<12;e++){let t=e/12*Math.PI*2+.13,n=.335;r.push(J(Y(.06,.54,.045,.022,2),{pos:[Math.cos(t)*n*1.02,.78,Math.sin(t)*n*.78],rot:[0,-t+Math.PI/2,0]}))}a.push(J(Y(.3,.48,.05,.025,3),{pos:[0,.78,.28]}),J(Y(.375,.74,.035,.02,2),{pos:[0,.8,-.275]})),r.push(J(new B(.295,.265,.52,26,2),{pos:[0,1.34,0],scale:[1.02,1,.68]})),r.push(J(X(.3,24,16),{pos:[0,1.54,0],scale:[1.08,.58,.7]}));for(let e=0;e<5;e++)for(let t=-2;t<=2;t++){let n=1.14+e*.093,r=t*.098,a=.206*Math.sqrt(Math.max(.2,1-(r/.36)**2))+.008;i.push(J(Y(.082,.078,.034,.014,2),{pos:[r,n,a],rot:[-.06,t*.14,0]}))}for(let e=0;e<4;e++)for(let t=-2;t<=2;t++){let n=1.17+e*.1,r=t*.095;i.push(J(Y(.08,.078,.034,.014,2),{pos:[r,n,-.197],rot:[.08,-t*.14,0]}))}for(let e of[-1,1])i.push(J(Y(.22,.11,.34,.05,3),{pos:[e*.345,1.56,0],rot:[0,0,e*-.2]}),J(Y(.18,.09,.3,.04,2),{pos:[e*.39,1.45,0],rot:[0,0,e*-.3]}));i.push(J(of(.17,.038,10,28),{pos:[0,1.62,0],rot:[Math.PI/2,0,0],scale:[1.15,1,.85]})),r.push(J(new B(.085,.1,.14,16),{pos:[0,1.67,0]})),i.push(J(new B(.3,.3,.085,26,1,!0),{pos:[0,1.06,0],scale:[1.02,1,.72]}),J(Y(.15,.14,.05,.025,2),{pos:[0,1.05,.225]})),a.push(J(Y(.065,.4,.03,.012,2),{pos:[.22,.83,.21],rot:[.08,.12,.1]}),J(X(.06,12,8),{pos:[.225,.61,.205],scale:[.75,1.3,.75]}));for(let e of[-1,1])r.push(cf([[e*.37,1.52,0],[e*.44,1.33,.07],[e*.43,1.16,.17],[e*.35,1.03,.29]],{radiusFn:e=>.088-e*.015,radialSegments:10,tubularSegments:18})),i.push(J(new B(.062,.076,.2,14,1,!0),{pos:[e*.39,1.1,.235],rot:[.95,0,e*.22]})),r.push(J(X(.065,14,10),{pos:[e*.31,.98,.35],scale:[1,1.2,1.35],rot:[.35,0,e*.15]}));let o=[];r.push(J(X(.165,26,18),{pos:[0,1.86,.005],scale:[.92,1.07,.98]})),o.push(J(X(.13,18,12),{pos:[0,1.79,.035],scale:[.9,.8,.94]}),J(Y(.05,.095,.065,.02,2),{pos:[0,1.855,.16],rot:[.15,0,0]}),J(Y(.19,.035,.04,.015,2),{pos:[0,1.905,.14]}),J(Y(.075,.022,.03,.01,2),{pos:[-.075,1.84,.148],rot:[0,0,.14]}),J(Y(.075,.022,.03,.01,2),{pos:[.075,1.84,.148],rot:[0,0,-.14]}));for(let e of[-1,1])o.push(J(X(.045,12,8),{pos:[e*.152,1.85,.005],scale:[.55,1.3,.75]}));o.push(J(X(.078,16,12),{pos:[.065,2.055,-.02],scale:[1,1.15,1]}),J(of(.06,.018,8,20),{pos:[.04,2.01,-.02],rot:[Math.PI/2,0,.5]}),J(of(.15,.02,8,24,Math.PI),{pos:[0,1.91,.005],rot:[Math.PI/2,0,0],scale:[.95,1,1]})),o.push(J(Y(.085,.02,.024,.009,2),{pos:[-.05,1.805,.152],rot:[0,0,-.35]}),J(Y(.085,.02,.024,.009,2),{pos:[.05,1.805,.152],rot:[0,0,.35]}));let s=uf(`terracottaGuardian`),c=Z(q(r),t,{name:`clayBody`}),l=Z(q(i),n,{name:`clayArmor`}),u=Z(q(a),t,{name:`clayDetails`}),d=Z(q(o),t,{name:`clayHead`});return s.add(c,l,u,d),s}function ff(e,t,n=[]){let r=df(t),i=[];for(let t of n){let n=r.clone(!0);n.position.set(t.pos[0],t.pos[1],t.pos[2]),n.rotation.y=t.rotY??0;let a=t.scale??1;n.scale.setScalar(a),n.traverse(e=>{e.isMesh&&(e.castShadow=!0,e.receiveShadow=!0)}),e.add(n),i.push(n)}return i}var pf=new R(0,.9,-.15),mf=.9,hf={x:0,y:4.25,z:-7.45,r:3.25},gf={width:3.25,steps:6,rise:.15,run:.37,frontZ:4.62,topZ:2.4},_f=9.25,vf=[-5.6,-2.3,1,4.3],yf=4.9;function bf(t,n=[1,1],r=[0,0],i=0){let a=t.clone();return a.wrapS=e,a.wrapT=e,a.repeat.set(n[0],n[1]),a.offset.set(r[0],r[1]),a.rotation=i,a.needsUpdate=!0,a}var xf={name:`DreamMirrorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
    uniform mat4 textureMatrix;
    varying vec4 vUv;
    varying vec2 vLocalUv;
    void main() {
      vLocalUv = uv;
      vUv = textureMatrix * vec4(position, 1.0);
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform vec3 color;
    uniform sampler2D tDiffuse;
    varying vec4 vUv;
    varying vec2 vLocalUv;
    void main() {
      vec2 p = vUv.xy / max(vUv.w, 0.0001);
      // Very subtle stone-floor ripple.
      p += vec2(
        sin(vLocalUv.y * 130.0 + vLocalUv.x * 17.0),
        sin(vLocalUv.x * 110.0 + vLocalUv.y * 13.0)
      ) * 0.00045;
      vec4 base = texture2D(tDiffuse, p);
      gl_FragColor = vec4(base.rgb * color, 1.0);
    }
  `};function Sf(e){let{canvas:t,ctx:n}=G(512,512),r=n.createLinearGradient(0,0,0,512);r.addColorStop(0,`#5d1d0b`),r.addColorStop(.18,`#c04a1c`),r.addColorStop(.5,`#ffb359`),r.addColorStop(.82,`#c54519`),r.addColorStop(1,`#52180a`),n.fillStyle=r,n.fillRect(0,0,512,512);let i=n.createRadialGradient(256,245.76,0,256,245.76,230.4);i.addColorStop(0,`rgba(255,244,200,0.95)`),i.addColorStop(.35,`rgba(255,208,120,0.5)`),i.addColorStop(1,`rgba(255,160,70,0)`),n.fillStyle=i,n.fillRect(0,0,512,512);for(let e=0;e<12;e++){let t=e/12*512,r=n.createLinearGradient(t-10,0,t+10,0);r.addColorStop(0,`rgba(45,14,6,0)`),r.addColorStop(.5,`rgba(45,14,6,0.55)`),r.addColorStop(1,`rgba(45,14,6,0)`),n.fillStyle=r,n.fillRect(t-10,0,20,512)}for(let e=0;e<4;e++){let t=(e+.5)*128;n.strokeStyle=`rgba(70,24,8,0.38)`,n.lineWidth=6,n.beginPath(),n.moveTo(0,t),n.lineTo(512,t),n.stroke()}for(let e=0;e<4;e++)wu(n,(e+.5)*128,184.32,58,{color:`rgba(255,224,150,0.5)`,lineWidth:3}),wu(n,(e+.5)*128,348.16,58,{color:`rgba(255,224,150,0.4)`,lineWidth:3,rotation:Math.PI});let a=U(6663);for(let e=0;e<24;e++){let e=a()*512,t=a()*512,r=W(a,10,60),i=n.createRadialGradient(e,t,0,e,t,r);i.addColorStop(0,`rgba(40,12,5,${W(a,.06,.18)})`),i.addColorStop(1,`rgba(40,12,5,0)`),n.fillStyle=i,n.fillRect(e-r,t-r,r*2,r*2)}return K(t,{srgb:!0,wrap:!0,anisotropy:e,name:`lanternPaper`})}function Cf(e){let{textures:t,materials:n,scene:r,rendererSize:i}=e,a=t,o=uf(`floor`),s=new Kd(new Ga(23,27),{clipBias:.003,textureWidth:Math.max(512,Math.round(i().width*.7)),textureHeight:Math.max(512,Math.round(i().height*.7)),color:9411736,shader:xf,multisample:0});s.rotation.x=-Math.PI/2,s.position.set(0,-.012,1.2),s.name=`floorMirror`,s.userData.noAO=!0,s.userData.noPT=!0,s.renderOrder=-2,o.add(s);let c=new Qa({map:bf(a.floor.map,[2.6,2.8]),roughnessMap:bf(a.floor.roughnessMap,[2.6,2.8]),alphaMap:bf(a.floor.alphaMap,[1.8,1.8]),color:0xffffff,roughness:1,metalness:.22,clearcoat:.75,clearcoatRoughness:.18,transparent:!0,opacity:1,alphaTest:.01,envMapIntensity:.8,depthWrite:!0}),l=new Pr(new Ga(23,27),c);return l.rotation.x=-Math.PI/2,l.position.set(0,.004,1.2),l.receiveShadow=!0,l.name=`polishedPalaceFloor`,l.renderOrder=1,o.add(l),e.scene.add(o),{root:o,reflector:s,floor:l,floorMaterial:c}}function wf(e){let{materials:t,textures:n}=e,r=n,i=t,a=uf(`dais`),o=[],s=[],c=[],l=[],u=new Za({map:bf(r.reliefPanel.map,[1,1]),metalness:.15,roughness:.44,envMapIntensity:.85}),d=new Za({map:bf(r.carpet.map,[1,2]),roughness:.86,metalness:0,bumpMap:r.weaveBump,bumpScale:.008,envMapIntensity:.5}),f=[{w:8.4,d:8.4,zc:-.7,y0:0,y1:.3},{w:7.2,d:7.4,zc:-.75,y0:.3,y1:.6},{w:6,d:6.4,zc:-.8,y0:.6,y1:.9}];for(let e=0;e<f.length;e++){let t=f[e],n=t.y1-t.y0;o.push(J(Y(t.w,n,t.d,.045,3),{pos:[0,t.y0+n/2,t.zc]}));let r=t.zc+t.d/2;s.push(J(new Lr(t.w+.02,.065,.06),{pos:[0,t.y1-.035,r+.005]}),J(new Lr(t.w+.02,.04,.05),{pos:[0,t.y0+.055,r+.005]}),J(new Lr(.06,.07,t.d+.02),{pos:[t.w/2+.005,t.y1-.04,t.zc]}),J(new Lr(.06,.07,t.d+.02),{pos:[-t.w/2-.005,t.y1-.04,t.zc]}));let i=t.w/2-1.8;if(i>.35)for(let a of[-1,1])c.push(J(new Ga(Math.min(1.6,i-.15),n*.7),{pos:[a*(1.85+Math.min(1.6,i-.15)/2+.1),t.y0+n*.5,r+.038+e*.002]})),c.push(J(new Ga(t.d*.36,n*.62),{pos:[a*(t.w/2+.039),t.y0+n*.5,t.zc+a*t.d*.22],rot:[0,a*Math.PI*.5,0]}))}let p=[],m=[],h=[];for(let e=0;e<gf.steps;e++){let t=gf.rise*(e+1),n=gf.topZ+(gf.steps-e)*gf.run,r=n-gf.run/2,i=t;p.push(J(Y(gf.width,i,gf.run,.035,2),{pos:[0,i/2,r]})),m.push(J(new Lr(gf.width+.02,.028,.06),{pos:[0,t-.012,n-.028]})),h.push(J(new Ga(1.78,gf.run),{pos:[0,t+.008,r],rot:[-Math.PI/2,0,0]}),J(new Ga(1.78,i),{pos:[0,i/2+.006,n+.006]}))}o.push(...p),s.push(...m),l.push(...h),l.push(J(new Ga(1.78,.12),{pos:[0,.912,2.35],rot:[-Math.PI/2,0,0]})),l.push(J(new Ga(1.95,5.6),{pos:[0,.012,7.4],rot:[-Math.PI/2,0,0]})),a.add(Z(new B(.055,.055,2.2,16),i.gold,{pos:[0,.045,4.63],rot:[0,0,Math.PI/2],receive:!1}));let g=[],_=[];for(let e of[{x:1.86,z:2.72,y:.6,h:.9},{x:-1.86,z:2.72,y:.6,h:.9}])g.push(J(Y(.36,.16,.36,.04,2),{pos:[e.x,e.y+.08,e.z]}),J(Y(.26,e.h,.26,.035,2),{pos:[e.x,e.y+.16+e.h/2,e.z]}),J(Y(.38,.12,.38,.035,2),{pos:[e.x,e.y+.16+e.h,e.z]})),_.push(J(of(.11,.035,10,26),{pos:[e.x,e.y+.16+e.h+.1,e.z],rot:[Math.PI/2,0,0]}),J(new B(.11,.15,.06,20),{pos:[e.x,e.y+.16+e.h+.03,e.z]}),J(X(.105,18,12),{pos:[e.x,e.y+.16+e.h+.17,e.z],scale:[1,.9,1]}));o.push(...g),s.push(..._),a.add(Z(q(o),i.stoneWarm,{name:`daisStone`})),a.add(Z(q(s),i.gold,{name:`daisGilded`})),a.add(Z(q(c),u,{name:`daisReliefPanels`,cast:!1})),a.add(Z(q(l),d,{name:`crimsonRunner`,cast:!1}));let v=new Za({map:r.roundels.medallion,transparent:!0,depthWrite:!1,roughness:.32,metalness:.65,envMapIntensity:1.2,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,emissive:3811858,emissiveIntensity:.45}),y=Z(new Ei(2.35,96),v,{pos:[0,.917,-.2],rot:[-Math.PI/2,0,0],cast:!1,name:`sealMedallionFloor`});return y.renderOrder=2,a.add(y),a}function Tf(e){let{materials:t}=e,n=t,r=uf(`columnsAndBeams`),i=[],a=[],o=[],s=[],c=[];for(let e of vf)for(let t of[-1,1]){let n=t*yf;a.push(J(Y(1.42,.2,1.42,.05,3),{pos:[n,.1,e]}),J(Y(1.14,.2,1.14,.045,3),{pos:[n,.3,e]}),J(Y(.88,.16,.88,.04,3),{pos:[n,.48,e]})),i.push(J(new B(.3,.35,7.62,36,8),{pos:[n,4.4,e]})),o.push(J(new B(.375,.385,.2,36),{pos:[n,.64,e]}));for(let t of[1.55,4.25,7.45])s.push(J(new B(.355-(t-1.55)*.008,.36-(t-1.55)*.008,.1,36,1,!0),{pos:[n,t,e]}),J(of(.36-(t-1.55)*.008,.028,10,36),{pos:[n,t-.075,e],rot:[Math.PI/2,0,0]}));for(let t=0;t<12;t++){let r=t/12*H;s.push(J(X(.038,10,8),{pos:[n+Math.cos(r)*.35,4.25,e+Math.sin(r)*.35]}))}c.push(J(of(.37,.035,10,36),{pos:[n,.76,e],rot:[Math.PI/2,0,0]})),o.push(J(Y(.92,.18,.92,.035,2),{pos:[n,8.3,e]}),J(Y(.66,.16,.66,.03,2),{pos:[n,8.73,e]})),o.push(J(Y(1.9,.13,.26,.03,2),{pos:[n,8.48,e]}),J(Y(.26,.13,1.9,.03,2),{pos:[n,8.48,e]})),s.push(J(Y(.94,.045,.94,.02,2),{pos:[n,8.4,e]}),J(Y(.42,.1,.42,.025,2),{pos:[n,8.6,e]}),J(X(.08,12,8),{pos:[n+.82,8.54,e]}),J(X(.08,12,8),{pos:[n-.82,8.54,e]}),J(X(.08,12,8),{pos:[n,8.54,e+.82]}),J(X(.08,12,8),{pos:[n,8.54,e-.82]}))}r.add(Z(q(i),n.redLacquer,{name:`lacquerColumns`})),r.add(Z(q(a),n.stoneWarm,{name:`columnPlinths`})),r.add(Z(q(o),n.blackLacquer,{name:`columnCapitals`})),r.add(Z(q(s),n.gold,{name:`columnGilding`})),r.add(Z(q(c),n.bronze,{name:`columnBronzeRings`}));let l=new Qa({map:bf(e.textures.beamPaint.map,[5,1]),roughness:.45,metalness:.2,clearcoat:.35,clearcoatRoughness:.4,envMapIntensity:.8,color:0xd8c8b8}),u=[];for(let e of vf)u.push(J(Y(18.7,.48,.46,.025,2),{pos:[0,8.82,e]}));for(let e of[-4.9,-2.35,2.35,4.9])u.push(J(Y(.38,.28,15.2,.025,2),{pos:[e,9.04,.6]}));r.add(Z(q(u),l,{name:`paintedBeams`}));let d=Z(new Lr(19.6,.16,22),n.blackLacquer,{pos:[0,_f,1.3],receive:!1,name:`ceiling`});r.add(d);let f=[];for(let e of vf)f.push(J(new Lr(18.2,.04,.035),{pos:[0,8.565,e+.24]}),J(new Lr(18.2,.04,.035),{pos:[0,8.565,e-.24]}));return r.add(Z(q(f),n.antiqueGold,{name:`beamTrim`})),r}function Ef(e){let{materials:t,textures:n}=e,r=t,i=n,a=uf(`walls`),o=e.anisotropy,s=19.6,c=9.7,l=new ra;l.moveTo(-9.8,0),l.lineTo(s/2,0),l.lineTo(s/2,c),l.lineTo(-9.8,c),l.closePath();let u=new na;u.absarc(0,hf.y,hf.r,0,Math.PI*2,!0),l.holes.push(u);let d=Z(new Va(l,{depth:.55,bevelEnabled:!1,curveSegments:72}),new Qa({map:bf(i.wallPattern.map,[.215,.215],[.5,.04]),roughness:.48,metalness:.18,clearcoat:.4,clearcoatRoughness:.35,envMapIntensity:.8}),{pos:[0,0,hf.z-.55],name:`moonGateWall`});a.add(d);let f=[],p=[];f.push(J(of(hf.r+.12,.34,18,128),{pos:[0,hf.y,hf.z-.1],scale:[1,1,.7]}),J(new B(hf.r+.34,hf.r+.5,.2,128,1,!0),{pos:[0,hf.y,hf.z-.32],rot:[Math.PI/2,0,0]})),p.push(J(of(hf.r+.02,.095,14,128),{pos:[0,hf.y,hf.z+.1]}),J(of(hf.r+.38,.06,12,128),{pos:[0,hf.y,hf.z+.04]}));for(let e=0;e<24;e++){let t=e/24*H;p.push(J(X(.085,12,10),{pos:[Math.cos(t)*(hf.r+.25),hf.y+Math.sin(t)*(hf.r+.25),hf.z+.1]}),J(X(.13,12,10),{pos:[Math.cos(t+.13)*(hf.r+.63),hf.y+Math.sin(t+.13)*(hf.r+.63),hf.z-.02]}))}a.add(Z(q(f),r.blackLacquer,{name:`moonGateFrame`})),a.add(Z(q(p),r.gold,{name:`moonGateGilding`}));let m=new Za({map:i.roundels.dragon,transparent:!0,alphaTest:.04,roughness:.34,metalness:.8,envMapIntensity:1.15,color:0xf3d18c,emissive:3811344,emissiveIntensity:.35,side:2});for(let e of[-1,1]){let t=Z(new Ga(2.2,2.2),m,{pos:[e*5.55,5.55,hf.z-.01],cast:!1,name:`wallDragonRoundel`});a.add(t);let n=new Za({map:(()=>{let{canvas:t,ctx:n}=G(512,192);return n.fillStyle=`#1a0c09`,Cu(n,6,6,500,180,12),n.fill(),n.strokeStyle=`#cba557`,n.lineWidth=6,n.stroke(),n.fillStyle=`#e6c47e`,n.font=`700 72px ${gu}`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e<0?`受命于天`:`既寿永昌`,256,100),K(t,{srgb:!0,wrap:!1,anisotropy:o,name:`plaque`})})(),roughness:.5,metalness:.2,envMapIntensity:.8});a.add(Z(new Ga(1.55,.58),n,{pos:[e*5.55,4.25,hf.z-.02],cast:!1}))}let h=new Qa({map:bf(i.wallPattern.map,[4.6,2.4]),roughness:.5,metalness:.18,clearcoat:.35,clearcoatRoughness:.4,envMapIntensity:.75}),g=[];for(let e of[-1,1])g.push(J(new Lr(.6,9.7,19.6),{pos:[e*9.65,4.85,1.2]}));a.add(Z(q(g),h,{name:`sideWalls`}));let _=[],v=[],y=[-6.5,-2.9,.7,4.3,7.9];for(let e of[-1,1]){for(let t of y)_.push(J(new B(.27,.31,8,24,4),{pos:[e*9.15,4.75,t]}),J(Y(.72,.3,.72,.04,2),{pos:[e*9.05,.35,t]})),v.push(J(of(.3,.035,10,28),{pos:[e*9.15,1.4,t],rot:[0,0,Math.PI/2]}),J(of(.28,.032,10,28),{pos:[e*9.15,7.4,t],rot:[0,0,Math.PI/2]}));v.push(J(new Lr(.06,.1,18.4),{pos:[e*9.31,1.2,1.2]}),J(new Lr(.06,.07,18.4),{pos:[e*9.31,8.2,1.2]}))}a.add(Z(q(_),r.redLacquer,{name:`sidePilasters`})),a.add(Z(q(v),r.gold,{name:`sidePilasterGilding`}));let b=new nr({map:bf(i.sky.map,[.32,.55],[.08,.28]),color:0xbde6df,toneMapped:!1,fog:!0}),x=r.blackLacquer,S=[-4.6,-1.2,2.2,5.6],C=2.15,w=4.6,T=4.95,E=[],D=[];for(let e of[-1,1])for(let t of S){let n=uf(`latticeWindow`),r=Z(new Ga(C,w),b,{pos:[e*9.295,T,t],rot:[0,e<0?Math.PI/2:-Math.PI/2,0],cast:!1,receive:!1});r.userData.noAO=!0,n.add(r);let i=[];for(let n of[-.53,0,.53])i.push(J(new Lr(.065,w,.06),{pos:[e*9.24,T,t+n]}));for(let n of[-1.05,-.35,.35,1.05])i.push(J(new Lr(.07,.075,C),{pos:[e*9.22,T+n,t]}));i.push(J(new Lr(.12,.16,2.4699999999999998),{pos:[e*9.17,7.33,t]}),J(new Lr(.12,.16,2.4699999999999998),{pos:[e*9.17,T-w/2-.08,t]}),J(new Lr(.12,4.92,.16),{pos:[e*9.17,T,t-C/2-.08]}),J(new Lr(.12,4.92,.16),{pos:[e*9.17,T,t+C/2+.08]}));let o=Z(q(i),x,{name:`windowLattice`});o.userData.noAO=!0,D.push(o),n.add(o),a.add(n),E.push({x:e*9.2,y:T,z:t,side:e})}return{root:a,windowInfo:E,gateWall:d}}function Df(e){let{textures:t,materials:n}=e,r=t,i=uf(`dreamBackdrop`),a=new ni;a.name=`distantDreamscape`;let o=new nr({map:r.sky.map,fog:!1,toneMapped:!0,depthWrite:!1}),s=Z(new Ga(66,33),o,{pos:[0,9.5,-28],cast:!1,receive:!1,name:`dreamSky`});s.userData.noAO=!0,s.userData.noPT=!0,s.renderOrder=-20,a.add(s);let c=new Za({map:r.moon,emissiveMap:r.moon,emissive:0xd9f0e2,emissiveIntensity:1.25,color:2761236,roughness:1,metalness:0,transparent:!0,opacity:1,depthWrite:!1,fog:!1,side:2}),l=Z(new Ga(9.6,9.6),c,{pos:[.15,4.55,-17.5],cast:!1,receive:!1,name:`oversizedMoon`});l.renderOrder=-15,a.add(l);let u=new nr({map:r.moonGlow,transparent:!0,opacity:.3,blending:2,depthWrite:!1,fog:!1,color:0xa9dfd3,toneMapped:!1}),d=Z(new Ga(25,25),u,{pos:[.2,4.75,-17.7],cast:!1,receive:!1,name:`moonHalo`});d.userData.noAO=!0,d.userData.noPT=!0,d.renderOrder=-16,a.add(d);let f=new nr({color:729638,fog:!0}),p=(e,t,n,r,i)=>{let a=new ra;a.moveTo(-20,-2);let o=U(r),s=-20;for(a.lineTo(-20,t);s<20;){let e=W(o,1.8,4.5),r=t+n*W(o,.35,1);a.quadraticCurveTo(s+e*.5,r,s+e,t+n*W(o,.05,.4)),s+=e}a.lineTo(20,-2),a.closePath();let c=Z(new Ka(a,12),i,{pos:[0,0,e],cast:!1,receive:!1});return c.userData.noAO=!0,c.userData.noPT=!0,c},m=uf(`silhouettes`);m.add(p(-23,1.2,3.2,2721,f));let h=new nr({color:530716,fog:!0});m.add(p(-19.5,.7,2.2,2722,h)),uf(`distantPavilion`);let g=new nr({color:861738,fog:!0,transparent:!0,opacity:.94}),_=(e,t,n,r,i=4,a=Math.PI/4)=>J(new B(e,t,n,i,1,!1),{pos:[-1.75,r,-16.7],rot:[0,a,0]}),v=Z(q([J(Y(2.2,.28,1.2,.04,2),{pos:[-1.75,2.2,-16.7]}),J(Y(1,.9,.8,.02,2),{pos:[-1.75,2.8,-16.7]}),_(1.7,.28,.55,3.45),J(Y(.7,.7,.55,.02,2),{pos:[-1.75,4,-16.7]}),_(1.16,.2,.42,4.55),J(new Di(.12,.55,6),{pos:[-1.75,5.02,-16.7]}),J(new B(.05,.06,1.6,6),{pos:[-2.15,3.05,-16.6]}),J(new B(.05,.06,1.6,6),{pos:[-1.35,3.05,-16.6]})]),g,{cast:!1,receive:!1});v.userData.noAO=!0,v.userData.noPT=!0,m.add(v);let y=[];for(let[e,t,n,r]of[[2.7,-16.1,3.9,.9],[3.4,-15.6,3.2,.7],[2.15,-15.2,2.7,.6],[-3.2,-15.8,3.4,.8]])y.push(J(new B(.06,.11,n*.5,6),{pos:[e,1.2+n*.22,t]}),J(new Di(r,n*.44,9),{pos:[e,1.2+n*.42,t]}),J(new Di(r*.76,n*.4,9),{pos:[e,1.2+n*.66,t]}),J(new Di(r*.48,n*.34,9),{pos:[e,1.2+n*.88,t]}));let b=Z(q(y),g,{cast:!1,receive:!1});b.userData.noAO=!0,b.userData.noPT=!0,m.add(b),a.add(m),i.add(a);let x=[],S=[{pos:[0,1.5,-9.2],scale:[18,6.5],opacity:.2,tint:0x9cc4bd,z:-9.2},{pos:[0,2.4,-13.2],scale:[22,8.5],opacity:.24,tint:0xb6d8cf,z:-13.2},{pos:[0,2.9,-15.3],scale:[16,7.2],opacity:.2,tint:0xc1dfd6,z:-15.3},{pos:[0,.55,6.5],scale:[16,3.2],opacity:.13,tint:0x9eb7b0,z:6.5},{pos:[0,.4,1.2],scale:[11,2.6],opacity:.1,tint:0xa7c0b8,z:1.2}];for(let e=0;e<S.length;e++){let t=S[e],n=new nr({map:bf(r.mist,[1.8,1],[e*.23,.1]),transparent:!0,opacity:t.opacity,depthWrite:!1,blending:1,color:t.tint,fog:!1,side:2}),a=Z(new Ga(1,1),n,{pos:t.pos,scale:[t.scale[0],t.scale[1],1],cast:!1,receive:!1,name:`mistVeil`});a.userData.noAO=!0,a.userData.noPT=!0,a.renderOrder=6,i.add(a),x.push({mesh:a,material:n,baseX:t.pos[0],baseOpacity:t.opacity,phase:e*1.7})}return{root:i,moon:l,halo:d,sky:s,mists:x,moonMat:c}}function Of(e){let{materials:t}=e,n=t,r=uf(`bronzeDingPair`),i=[],a=[];for(let e of[-1,1]){let t=uf(`bronzeDing`),o=e*2.44,s=1.55;t.position.set(o,mf,s);let c=[],l=[],u=[];u.push(J(Y(1.05,.12,1.05,.035,2),{pos:[0,.06,0]}),J(Y(.84,.08,.84,.03,2),{pos:[0,.16,0]}));for(let e=0;e<3;e++){let t=e/3*H+Math.PI/2,n=Math.cos(t),r=Math.sin(t);c.push(cf([[n*.23,.5,r*.23],[n*.34,.34,r*.34],[n*.37,.2,r*.37],[n*.42,.2,r*.42]],{radiusFn:e=>.105-e*.04,radialSegments:12,tubularSegments:14}),J(X(.09,14,10),{pos:[n*.24,.48,r*.24],scale:[1,.8,1]}))}let d=[[.18,.28],[.34,.31],[.45,.4],[.5,.54],[.49,.68],[.455,.78],[.5,.82],[.47,.86],[.41,.8],[.42,.72]].map(([e,t])=>new L(e,t));c.push(new Wa(d,44)),l.push(J(of(.475,.035,12,44),{pos:[0,.84,0],rot:[Math.PI/2,0,0]}),J(of(.49,.028,10,44),{pos:[0,.63,0],rot:[Math.PI/2,0,0]}));for(let e=0;e<18;e++){let t=e/18*H;l.push(J(X(.034,10,8),{pos:[Math.cos(t)*.485,.63,Math.sin(t)*.485]}))}for(let e of[-1,1])l.push(J(of(.15,.036,12,24,Math.PI),{pos:[e*.34,.88,0],rot:[0,0,0]}),J(Y(.08,.12,.1,.028,2),{pos:[e*.34,.86,0]}));let f=[],p=[];f.push(J(new B(.42,.39,.04,32),{pos:[0,.755,0]}));let m=U(2304+e);for(let e=0;e<26;e++){let t=m()*H,n=Math.sqrt(m())*.34,r=J(X(W(m,.02,.045),10,8),{pos:[Math.cos(t)*n,.775+W(m,0,.016),Math.sin(t)*n],scale:[1,.55+m()*.2,1]});e%4==0?p.push(r):f.push(r)}let h=new Za({color:1511693,roughness:.95,emissive:4854278,emissiveIntensity:.55,metalness:0}),g=new Za({color:2755846,roughness:.85,emissive:0xff5a1e,emissiveIntensity:1.1,metalness:0});t.add(Z(q(u),n.stoneDark,{name:`dingPlinth`})),t.add(Z(q(c),n.bronze,{name:`dingBronze`})),t.add(Z(q(l),n.antiqueGold,{name:`dingOrnaments`})),t.add(Z(q(f),h,{name:`dingCharcoal`,cast:!1})),t.add(Z(q(p),g,{name:`dingEmbers`,cast:!1})),r.add(t),i.push({position:new R(o,1.9,s),rate:3.2,scale:1}),a.push({position:new R(o,2,s),color:0xff7a33,intensity:2.2,distance:5.5,kind:`embers`})}return{root:r,smokeSources:i,lightCandidates:a}}function kf(e){let{materials:t}=e,n=t,r=uf(`floorBraziers`),i=[],a=[];for(let e of[-1,1]){let t=uf(`brazier`),o=e*2.78,s=4.5;t.position.set(o,0,s);let c=[],l=[];c.push(J(new B(.34,.4,.12,28),{pos:[0,.06,0]}),J(new B(.26,.3,.1,24),{pos:[0,.16,0]}),J(new B(.1,.13,.85,20,3),{pos:[0,.62,0]}),J(X(.16,20,16),{pos:[0,.58,0],scale:[1,1.25,1]}),J(new Wa([[.1,1.04],[.18,1.08],[.32,1.18],[.4,1.34],[.42,1.44],[.47,1.46],[.45,1.5],[.38,1.44],[.35,1.36]].map(([e,t])=>new L(e,t)),32))),l.push(J(of(.13,.03,10,24),{pos:[0,.86,0],rot:[Math.PI/2,0,0]}),J(of(.3,.028,10,28),{pos:[0,.2,0],rot:[Math.PI/2,0,0]}),J(of(.43,.03,10,32),{pos:[0,1.49,0],rot:[Math.PI/2,0,0]}));for(let e=0;e<3;e++){let t=e/3*H+.5;l.push(cf([[Math.cos(t)*.15,.32,Math.sin(t)*.15],[Math.cos(t)*.33,.26,Math.sin(t)*.33],[Math.cos(t)*.45,.08,Math.sin(t)*.45],[Math.cos(t)*.48,.02,Math.sin(t)*.48]],{radius:.045,radialSegments:8,tubularSegments:12}))}t.add(Z(q(c),n.bronze,{name:`brazierBronze`})),t.add(Z(q(l),n.antiqueGold,{name:`brazierGold`}));let u=new Za({color:1511693,emissive:4526342,emissiveIntensity:.5,roughness:.95}),d=new Za({color:2755846,emissive:0xff5a18,emissiveIntensity:1.15,roughness:.85}),f=[],p=[],m=U(1360+e);for(let e=0;e<20;e++){let t=m()*H,n=Math.sqrt(m())*.28,r=J(X(W(m,.018,.036),10,8),{pos:[Math.cos(t)*n,1.45+W(m,0,.014),Math.sin(t)*n],scale:[1,.55,1]});e%4==0?p.push(r):f.push(r)}t.add(Z(q(f),u,{name:`brazierCharcoal`,cast:!1})),t.add(Z(q(p),d,{name:`brazierEmbers`,cast:!1})),r.add(t),i.push({position:new R(o,1.75,s),color:0xff8a3a,intensity:7,distance:7.5,kind:`brazier`}),a.push({position:new R(o,1.7,s),rate:2,scale:.8})}return{root:r,lightCandidates:i,smokeSources:a}}function Af(e){let{materials:t,textures:n,clothTime:r}=e,i=t,a=n,o=uf(`palaceLanterns`),s=[],c=Sf(e.anisotropy),l=new Za({map:c,emissiveMap:c,emissive:0xffb15e,emissiveIntensity:1.75,color:9325091,roughness:.62,metalness:0,side:2}),u=new nr({map:a.moonGlow,color:0xffa65d,transparent:!0,opacity:.36,blending:2,depthWrite:!1,fog:!1,toneMapped:!1}),d=[{x:-3.35,y:4.72,z:-2.25,anchorY:8.6,size:1,light:26},{x:3.35,y:4.72,z:-2.25,anchorY:8.6,size:1,light:26},{x:-3.55,y:6.35,z:1.05,anchorY:8.6,size:.92,light:20},{x:3.55,y:6.35,z:1.05,anchorY:8.6,size:.92,light:20},{x:-7.1,y:4.9,z:4,anchorY:8.6,size:.85,light:0},{x:7.1,y:4.9,z:4,anchorY:8.6,size:.85,light:0}];i.blackLacquer;let f=i.gold,p=i.darkGold,m=i.threadRed;for(let e=0;e<d.length;e++){let t=d[e],n=t.size,r=uf(`hangingLantern`);r.position.set(t.x,t.y,t.z);let i=[];for(let e=0;e<=14;e++){let t=e/14,r=(t-.5)*.84*n,a=Math.sin(t*Math.PI)*.27*n+.085*n;i.push(new L(a,r))}let a=Z(new Wa(i,36),l,{cast:!1,receive:!1,name:`lanternPaperBody`});r.add(a);let c=[];for(let e=0;e<8;e++){let t=e/8*H,r=[];for(let e=0;e<=8;e++){let i=e/8,a=(i-.5)*.84*n,o=Math.sin(i*Math.PI)*.27*n+.085*n;r.push([Math.cos(t)*o,a,Math.sin(t)*o])}c.push(cf(r,{radius:.012*n,radialSegments:5,tubularSegments:18,caps:!1}))}c.push(J(new B(.2*n,.27*n,.09*n,28),{pos:[0,.43*n,0]}),J(new B(.27*n,.19*n,.08*n,28),{pos:[0,-.43*n,0]}),J(of(.23*n,.025*n,8,28),{pos:[0,.48*n,0],rot:[Math.PI/2,0,0]}),J(of(.22*n,.025*n,8,28),{pos:[0,-.47*n,0],rot:[Math.PI/2,0,0]}),J(X(.055*n,12,8),{pos:[0,.56*n,0]}));let h=[];h.push(J(new B(.03*n,.02*n,.14*n,10),{pos:[0,-.6*n,0]}),J(X(.055*n,12,8),{pos:[0,-.52*n,0]}),J(new B(.075*n,.09*n,.06*n,14),{pos:[0,-.7*n,0]}));for(let e=0;e<10;e++){let t=e/10*H;h.push(cf([[Math.cos(t)*.04*n,-.73*n,Math.sin(t)*.04*n],[Math.cos(t)*.07*n,-.9*n,Math.sin(t)*.07*n],[Math.cos(t)*.085*n,-1.1*n,Math.sin(t)*.085*n]],{radiusFn:e=>.018*n*(1-e*.65),radialSegments:5,tubularSegments:8}))}r.add(Z(q(c),f,{name:`lanternFittings`})),r.add(Z(q(h),m,{name:`lanternTassel`}));let g=Math.max(.2,t.anchorY-t.y-.56*n),_=Z(new B(.012,.014,g,6),p,{pos:[0,.56*n+g/2,0],cast:!1,receive:!1});r.add(_);let v=Z(new Ga(2.6*n,2.6*n),u,{pos:[0,0,.05],cast:!1,receive:!1,name:`lanternGlow`});v.userData.noAO=!0,v.userData.noPT=!0,v.renderOrder=7,r.add(v),o.add(r),t.light>0&&s.push({position:new R(t.x,t.y,t.z),color:0xffb066,intensity:t.light,distance:13,kind:`lantern`})}return{root:o,lightCandidates:s}}function jf(e){let{textures:t,materials:n,clothTime:r}=e,i=t,a=n,o=uf(`bannersAndDrapes`),s=[{tex:i.banners.edict,x:-3.88,z:-6.55,rotY:.08,width:1,height:4.5,phase:0},{tex:i.banners.longevity,x:3.88,z:-6.55,rotY:-.08,width:1,height:4.5,phase:1.3}];for(let e of s){let t=e.height/2,n=-e.height/2,i=new Za({map:e.tex,roughness:.63,metalness:.05,side:2,envMapIntensity:.6});qd(i,{time:r,topY:t,bottomY:n,ampX:.02,ampZ:.065,frequency:1.9,speed:1.05,phase:e.phase,key:`banner-${e.phase}`});let s=Z(sf(10,36,(t,n)=>[(t-.5)*e.width,(.5-n)*e.height,Math.sin(t*Math.PI*4+n*1.3)*.035+Math.sin(n*8+t*2)*.015]),i,{name:`edictBanner`,cast:!0,receive:!0});s.position.set(e.x,5.45,e.z),s.rotation.y=e.rotY,o.add(s);let c=[J(new B(.035,.035,e.width+.34,12),{pos:[e.x,5.45+e.height/2+.035,e.z],rot:[0,0,Math.PI/2]}),J(X(.065,14,10),{pos:[e.x-e.width/2-.19,5.45+e.height/2+.035,e.z]}),J(X(.065,14,10),{pos:[e.x+e.width/2+.19,5.45+e.height/2+.035,e.z]})];o.add(Z(q(c),a.antiqueGold,{name:`bannerRod`}));let l=[];for(let t of[-1,1]){let n=e.x+t*(e.width/2-.06)+e.rotY*.3;l.push(cf([[n,5.45-e.height/2+.02,e.z+.02],[n+t*.015,5.45-e.height/2-.16,e.z+.03],[n+t*.025,5.45-e.height/2-.4,e.z+.04]],{radiusFn:e=>.03*(1-e*.55),radialSegments:7,tubularSegments:10}))}o.add(Z(q(l),a.threadRed,{name:`bannerTassels`}))}let c=bf(i.redBrocade.map,[2.2,3.4]);for(let e of[-1,1]){let t=new Qa({map:c,color:0xc9b5a8,roughness:.62,metalness:0,sheen:.65,sheenColor:new z(0xe8a986),sheenRoughness:.5,side:2,envMapIntensity:.65,clearcoat:.05});qd(t,{time:r,topY:3.15,bottomY:-2.95,ampX:.055,ampZ:.075,frequency:1.4,speed:.75,phase:e*1.1,key:`curtain-${e}`});let n=e*5.95,i=Z(sf(36,44,(e,t)=>{let n=(.5-t)*6.1,r=Math.exp(-((t-.58)**2)/.015),i=2.05*(1-.52*r)*(.86+.14*Math.sin(t*Math.PI));return[(e-.5)*i,n,Math.sin(e*Math.PI*11+Math.sin(t*3.2)*.8)*(.075+.06*r)+Math.sin(e*Math.PI*2.2+t*4.5)*.08]}),t,{name:`gateCurtain`,cast:!0,receive:!0});i.position.set(n,5.35,-6.8),o.add(i);let s=cf([[n-.72,4.862,-6.72],[n-.3,4.782,-6.58],[n+.22,4.8020000000000005,-6.6],[n+.7,4.882,-6.74]],{radius:.04,radialSegments:8,tubularSegments:24});o.add(Z(s,a.gold,{name:`curtainTieback`}));let l=cf([[n-.9,2.34,-6.74],[n,2.3099999999999996,-6.66],[n+.9,2.34,-6.74]],{radius:.035,radialSegments:8,tubularSegments:20});o.add(Z(l,a.antiqueGold,{name:`curtainHem`}));let u=[];for(let e of[-.45,.4])u.push(cf([[n+e,4.8020000000000005,-6.6],[n+e+.03,4.522,-6.58],[n+e+.02,4.162,-6.58]],{radiusFn:e=>.028*(1-e*.5),radialSegments:6,tubularSegments:10}));o.add(Z(q(u),a.threadRed,{name:`curtainTassels`}))}let l=new Za({map:i.banners.qin,roughness:.64,side:2,envMapIntensity:.55});qd(l,{time:r,topY:1.75,bottomY:-1.75,ampX:.015,ampZ:.045,frequency:2.1,speed:.9,phase:.7,key:`sideBanner`});for(let e of[-1,1])for(let t of[-3.7,3.4]){let n=Z(sf(8,26,(e,t)=>[(e-.5)*.82,(.5-t)*3.5,Math.sin(e*Math.PI*3+t*1.5)*.03]),l,{name:`qinSideBanner`});n.position.set(e*8.98,6,t),n.rotation.y=e<0?Math.PI/2:-Math.PI/2,o.add(n)}return o}function Mf({scene:e,materials:t,textures:n,clothTime:r,anisotropy:i=8,rendererSize:a}){let o={scene:e,materials:t,textures:n,clothTime:r,anisotropy:i,rendererSize:a},s=uf(`qinPalace`);e.add(s);let c=Cf(o);s.add(c.root);let l=wf(o);s.add(l);let u=Tf(o);s.add(u);let d=Ef(o);s.add(d.root);let f=Df(o);s.add(f.root);let p=Of(o);s.add(p.root);let m=kf(o);s.add(m.root);let h=Af(o);s.add(h.root);let g=jf(o);return s.add(g),{root:s,floor:c,dais:l,columns:u,walls:d,backdrop:f,ding:p,braziers:m,lanterns:h,fabrics:g,warriors:ff(s,t,[{pos:[-2.64,.9,-3.42],rotY:.34,scale:1},{pos:[2.64,.9,-3.42],rotY:-.34,scale:1},{pos:[-6.7,0,-4.5],rotY:.65,scale:1.04},{pos:[6.7,0,-4.5],rotY:-.65,scale:1.04}]),lightCandidates:[...p.lightCandidates,...m.lightCandidates,...h.lightCandidates],smokeSources:[...p.smokeSources,...m.smokeSources],windowInfo:d.windowInfo,stars:{}}}function Nf(e,t,n){e.floor.reflector.getRenderTarget().setSize(Math.max(512,Math.round(t*.7)),Math.max(512,Math.round(n*.7)))}function Pf(e,t){e.floor.reflector.visible=!t;let n=e.floor.floorMaterial;e._floorAlphaMap||=n.alphaMap,n.transparent=!t,n.alphaMap=t?null:e._floorAlphaMap,n.alphaTest=t?0:.01,n.depthWrite=!0,n.needsUpdate=!0,e.root.traverse(e=>{e.userData&&e.userData.noPT&&(e.visible=!t)}),e.visibleInFilm=!t}var Ff=Math.PI*2,If=[[1,.07,.26],[.02,.68,1],[1,.78,.07],[.2,1,.16],[.56,.2,1]],Lf=If.length*4,Rf=(e,t,n)=>Math.min(n,Math.max(t,e)),zf=(e,t,n)=>e+(t-e)*n,Bf=(e,t,n)=>{let r=Rf((n-e)/(t-e),0,1);return r*r*(3-2*r)};function Vf(e,t,n,r){return r>0?zf(e,t,1-Math.exp(-n*r)):e}var Hf=class{constructor(e=0,{stiffness:t=90,damping:n=13,mass:r=1}={}){this.value=e,this.velocity=0,this.target=e,this.stiffness=Math.max(.001,t),this.damping=Math.max(0,n),this.mass=Math.max(.001,r)}reset(e=0){return this.value=e,this.target=e,this.velocity=0,this}step(e,t){let n=Rf(Number.isFinite(t)?t:0,0,.25);if(n<=0)return this.value;this.target=e;let r=Math.max(1,Math.ceil(n/(1/120))),i=n/r,a=this.stiffness,o=this.damping,s=this.mass;for(let t=0;t<r;t++){let t=-a*(this.value-e)-o*this.velocity;this.velocity+=t/s*i,this.value+=this.velocity*i}return this.value}};function Uf(e){let t=e*2.24,n=Math.sin(t)+.22*Math.sin(2*t+.62)+.09*Math.sin(3*t+1.9)+.07*Math.sin(.37*t+.4),r=.086*n+.032*Math.tanh(n*1.25)+.007*n*n*Math.sign(n)+.006*(.5+.5*Math.sin(t+.9))**10,i=(.5+.5*Math.sin(t*.5+.4))**18;return{pitch:r,roll:.022*Math.sin(.5*t+1.2)+.009*Math.sin(1.3*t+.4)+.004*Math.sin(t+2.2),yaw:.016*Math.sin(.5*t+2.6)+.007*Math.sin(1.1*t+.7),lift:.008*Math.sin(2*t+.9)+.016*i,rockers:Math.sin(t),phase:t,kick:i}}function Wf(e){let t=(e%Lf+Lf)%Lf;return Math.floor(t/4)}function Gf(e,t,{bpm:n=132}={}){let r=n/60*e,i=Wf(t),a=(t%4+4)%4,o=(r*2%4+4)%4,s=Math.min(Math.abs(a-o),4-Math.abs(a-o)),c=Math.exp(-s*s*1.7),l=(.5+.5*Math.cos(Ff*r))**2.2,u=i%2==0?1:.84,d=(Math.floor(r*2)+i)%2==0?1:.68,f=Math.floor(r)%8==0&&r%1<.32?.26:0,p=.87+.13*Math.sin(e*31+t*2.17)*Math.sin(e*11.3+t*.7+.5);return Rf((.11+.84*c*u+.36*l*d+f)*p,.05,1.4)}function Kf(e,{bpm:t=132}={}){let n=t/60*e,r=Math.floor(n/2)%If.length,i=(r+1)%If.length,a=Bf(.72,1,n/2%1);return If[r].map((e,t)=>Rf(zf(e,If[i][t],a),0,1))}var qf=new R(0,.14,-.05),Jf=new R(0,1.79,-.22),Yf={y:2.21,z:.365,gripX:.267},Xf=new R(0,1.46,.95),Zf=new R(0,1.28,-.2);function Qf(e){let{canvas:t,ctx:n}=G(128,128),r=n.createRadialGradient(64,64,2,64,64,62);r.addColorStop(0,`rgba(238,104,108,0.95)`),r.addColorStop(.55,`rgba(238,104,108,0.5)`),r.addColorStop(1,`rgba(238,104,108,0)`),n.fillStyle=r,n.fillRect(0,0,128,128),n.globalCompositeOperation=`destination-out`;let i=U(24997);for(let e=0;e<18;e++)n.beginPath(),n.arc(W(i,20,108),W(i,24,104),W(i,1.5,7),0,H),n.fill();return K(t,{srgb:!0,wrap:!1,anisotropy:e,name:`blush`})}function $f(){let{canvas:e,ctx:t}=G(192,96);t.fillStyle=`#100604`,t.fillRect(0,0,192,96),t.fillStyle=`#ff3a20`,t.font=`900 72px "Courier New", monospace`,t.textAlign=`center`,t.textBaseline=`middle`,t.shadowColor=`#ff2a14`,t.shadowBlur=16,t.fillText(`1元`,96,52),t.shadowBlur=0,t.fillStyle=`rgba(0,0,0,0.3)`;for(let e=0;e<96;e+=6)t.fillRect(0,e,192,2);return K(e,{srgb:!0,wrap:!1,anisotropy:4,name:`coinDisplay`})}function ep(e,t={}){return new Za({map:e,transparent:!0,alphaTest:t.alphaTest??.04,roughness:.56,metalness:0,envMapIntensity:.55,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2,...t})}function tp(){let{canvas:e,ctx:t}=G(256,256),n=t.createRadialGradient(128,128,8,128,128,126);n.addColorStop(0,`rgba(0,0,0,0.72)`),n.addColorStop(.5,`rgba(0,0,0,0.36)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.fillRect(0,0,256,256);let r=new nr({map:K(e,{srgb:!0,wrap:!1}),transparent:!0,depthWrite:!1,color:328707,opacity:.68}),i=new Pr(new Ga(2.6,4.1),r);return i.rotation.x=-Math.PI/2,i.position.y=.014,i.renderOrder=1,i.userData.noAO=!0,i.userData.noPT=!0,i.name=`rideContactShadow`,i}function np(){let e=[];for(let t=0;t<5;t++){let n=new Ja(1,18,13),r=n.getAttribute(`position`),i=11.3+t*7.1;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getY(e),a=r.getZ(e),o=1+.16*mu(t*1.25+i,n*1.25+i*.7,a*1.25-i,3,2.1,.55)+.055*Math.sin(t*3.1+n*2.3+a*2.7+i);r.setXYZ(e,t*o,n*o,a*o)}n.computeVertexNormals(),e.push(n)}return e}function rp(e,t,n,r,i){let a=uf(`pleasantGoat`),o=U(24297),s=Zf,c=[.41,.46,.7],l=Xf,u=[.35,.32,.32],d=[],f=[],p=[],m=[],h=[],g=[],_=[],v=Math.PI*(3-Math.sqrt(5));d.push(J(X(1,40,30),{pos:s.toArray(),scale:[c[0]*.92,c[1]*.92,c[2]*.92]}));for(let e=0;e<88;e++){let t=1-e/87*2,n=Math.sqrt(1-t*t),i=e*v+.6,a=Math.cos(i)*n,l=Math.sin(i)*n,u=a*c[0],f=t*c[1],p=l*c[2];if(Math.abs(u)<.35&&p>-.62&&p<.14&&f>.28||p>.4&&Math.abs(u)<.3&&f>-.05||t<-.58)continue;let m=.94+o()*.09,h=W(o,.1,.15)*(t>.3?1.04:.96);d.push(J(r[Math.floor(o()*r.length)],{pos:[s.x+u*m,s.y+f*m,s.z+p*m],rot:[o()*H,o()*H,o()*H],scale:[h*W(o,.85,1.12),h*W(o,.8,1.06),h*W(o,.85,1.12)]}))}for(let[e,t,n,i]of[[-.22,1.38,.42,.14],[.22,1.38,.42,.15],[0,1.44,.5,.14],[-.3,1.62,.02,.14],[.3,1.62,.02,.14],[-.28,1.1,.34,.13],[.28,1.1,.34,.13],[-.3,1.68,-.56,.14],[.3,1.68,-.56,.14],[0,1.72,-.76,.15]])d.push(J(r[Math.floor(o()*r.length)],{pos:[e,t,n],rot:[o()*H,o()*H,o()*H],scale:[i,i*.9,i]}));let y=[],b=[];for(let[e,t]of[[-.29,.19],[.29,.19],[-.29,-.68],[.29,-.68]])b.push(J(r[Math.floor(o()*r.length)],{pos:[e,.87,t],scale:[.15,.15,.15],rot:[o()*2,o()*2,o()*2]}),J(X(1,16,12),{pos:[e,.84,t],scale:[.115,.14,.12],rot:[.1,.2,0]})),y.push(J(Y(.17,.13,.2,.055,4),{pos:[e,.765,t+.01]}),J(Y(.07,.11,.03,.02,2),{pos:[e,.78,t+.115]}));let x=[];for(let e=0;e<=80;e++){let t=e/80,n=t*H*5;x.push([Math.cos(n)*.115,.71+t*.16,-.2+Math.sin(n)*.115])}let S=cf(x,{radius:.014,radialSegments:6,tubularSegments:140}),C=[J(new B(.17,.2,.03,28),{pos:[0,.705,-.2]}),J(new B(.16,.17,.025,28),{pos:[0,.887,-.2]})];a.add(Z(q([...d,...b]),n.wool,{name:`woolBody`})),a.add(Z(q(y),n.darkBlue,{name:`sheepHooves`})),a.add(Z(S,n.chromeWorn,{name:`bellySpring`,cast:!1})),a.add(Z(q(C),n.chromeWorn,{name:`springMounts`}));let w=[];w.push(J(Y(.66,.11,.62,.06,4),{pos:[0,1.72,-.22]}),J(Y(.48,.25,.12,.055,4),{pos:[0,1.84,-.565],rot:[-.1,0,0]}),J(Y(.5,.09,.16,.045,3),{pos:[0,1.75,.085]}));for(let e of[-1,1]){w.push(cf([[e*.3,1.76,-.49],[e*.33,1.75,-.22],[e*.31,1.75,.06]],{radius:.028,radialSegments:7,tubularSegments:16}));for(let[t,n]of[[-.36,1.72],[-.13,1.7]])w.push(J(X(.045,14,10),{pos:[e*.345,n,t],scale:[.4,1,1]}))}let T=J(Y(.61,.035,.57,.03,3),{pos:[0,1.792,-.22]}),E=n.redBrocadeDouble;a.add(Z(q(w),n.pink,{name:`plasticSaddle`})),a.add(Z(T,E,{name:`saddleBlanket`}));for(let e of[-1,1]){let t=sf(10,10,(t,n)=>{let r=cu(-.5,.06,t);return[e*(.3+.07*Math.sin(n*Math.PI*.8)),1.79-n*.24,r]});a.add(Z(t,E,{name:`saddleBlanketSide`}))}let D=[];for(let e of[-1,1]){D.push(cf([[e*.31,1.55,-.5],[e*.34,1.54,-.22],[e*.31,1.55,.06]],{radius:.013,radialSegments:6,tubularSegments:20}));for(let t of[-.47,-.22,.03])D.push(cf([[e*.325,1.54,t],[e*.36,1.48,t+.02],[e*.365,1.41,t+.01]],{radiusFn:e=>.013*(1-e*.55),radialSegments:6,tubularSegments:10}))}a.add(Z(q(D),n.gold,{name:`saddleFringe`}));let ee=new ni;ee.name=`tailPivot`,ee.position.set(0,1.36,-.86);let te=new ni;te.position.set(0,-1.36,.86),ee.add(te),a.add(ee),te.add(Z(q([J(r[0],{pos:[0,1.36,-1],scale:[.15,.14,.16],rot:[.7,.2,0]}),J(r[2],{pos:[.07,1.3,-1.06],scale:[.1,.1,.11],rot:[1.2,.5,.1]}),J(r[4],{pos:[-.06,1.32,-1.05],scale:[.09,.1,.1],rot:[.2,.9,.4]})]),n.wool,{name:`woolTail`}));let O=[J(X(1,28,20),{pos:[0,1.43,.6],scale:[.26,.25,.3],rot:[.25,0,0]}),J(r[1],{pos:[0,1.42,.5],scale:[.22,.21,.22],rot:[.2,.7,0]}),J(r[3],{pos:[.07,1.48,.66],scale:[.16,.155,.18],rot:[.9,.2,.3]}),J(r[4],{pos:[-.07,1.45,.67],scale:[.155,.165,.18],rot:[.3,1.2,.5]})];a.add(Z(q(O),n.wool,{name:`woolNeck`})),a.add(Z(q([J(new Ya(.31,.052,14,44),{pos:[0,1.19,.86],rot:[-.32,0,0],scale:[1,1,.96]}),J(Y(.11,.11,.08,.035,3),{pos:[0,1.22,.54],rot:[.5,0,0]})]),n.blue,{name:`blueCollar`}));let ne=new ni;ne.name=`bellPivot`,ne.position.set(0,1.08,1.03);let re=new ni;re.position.set(0,-1.08,-1.03),ne.add(re),a.add(ne),re.add(Z(q([J(X(.082,24,18),{pos:[0,1,1.03],scale:[1,1.03,1]}),J(new B(.045,.06,.03,20),{pos:[0,1.08,1.03]}),J(of(.05,.012,8,24),{pos:[0,1.088,1.03],rot:[Math.PI/2,0,0]}),J(X(.028,12,8),{pos:[0,.925,1.03]}),J(Y(.155,.022,.05,.011,2),{pos:[0,.98,1.06]})]),n.goldPlastic,{name:`goldBell`})),re.add(Z(J(Y(.014,.05,.012,.006,2),{pos:[0,.947,1.105],rot:[.2,0,0]}),n.darkPlastic,{name:`bellSlit`,cast:!1})),a.add(Z(cf([[.11,1.22,.64],[.16,1.13,.69],[.18,1.04,.77],[.12,.94,.87]],{radiusFn:e=>.03*(1-e*.35),radialSegments:8,tubularSegments:16}),n.blue,{name:`collarRibbon`}));let k=new ni;k.name=`sheepHeadPivot`,k.position.set(0,1.32,.42);let A=new ni;A.position.set(0,-1.32,-.42),k.add(A),a.add(k);let j=(e,t,n)=>[l.x+e,l.y+t,l.z+n];f.push(J(X(1,40,30),{pos:[l.x,l.y,l.z],scale:[.315,.295,.3]}));let M=[];for(let e=0;e<72;e++){let t=1-e/71*2,n=Math.sqrt(1-t*t),i=e*v*1.37+1.3,a=Math.cos(i)*n,s=Math.sin(i)*n,c=(a/.76)**2+((t+.015)/.68)**2;if(s>-.02&&c<1||t<-.68&&s<.35)continue;let d=W(o,.088,.125)*(s>.35?1.04:.95);M.push(J(r[Math.floor(o()*r.length)],{pos:[l.x+a*u[0]*.92,l.y+t*u[1]*.92,l.z+s*u[2]*.92],rot:[o()*H,o()*H,o()*H],scale:[d,d*.92,d]}))}for(let[e,t,n,i]of[[-.17,.285,.13,.105],[0,.345,.12,.12],[.17,.285,.11,.098],[-.075,.255,.2,.078],[.075,.26,.19,.074],[-.26,.16,.11,.085],[.26,.16,.1,.08],[0,-.26,.17,.085]]){let[a,s,c]=j(e,t,n);M.push(J(r[Math.floor(o()*r.length)],{pos:[a,s,c],rot:[o()*H,o()*H,o()*H],scale:[i,i*.92,i]}))}A.add(Z(q(M),n.wool,{name:`woolHead`}));let ie=M.length;A.add(Z(q(f),n.face,{name:`sheepFace`}));let ae={};for(let e of[-1,1]){let t=new ni;t.position.set(l.x+e*.29,l.y+.05,l.z+.02);let r=new ni;r.position.set(-t.position.x,-t.position.y,-t.position.z),t.add(r),A.add(t),r.add(Z(J(X(1,24,16),{pos:[l.x+e*.455,l.y+.115,l.z+.025],scale:[.185,.09,.1],rot:[0,e*.25,e*.42]}),n.wool,{name:`sheepEar`})),r.add(Z(J(X(1,20,14),{pos:[l.x+e*.46,l.y+.125,l.z+.063],scale:[.125,.05,.058],rot:[.1,e*.25,e*.42]}),n.pink,{name:`sheepInnerEar`})),ae[e<0?`left`:`right`]={pivot:t,rig:r}}let oe=[];for(let e of[-1,1]){let t=[j(e*.17,.23,.02),j(e*.23,.34,-.03),j(e*.28,.39,-.13),j(e*.23,.43,-.23),j(e*.13,.41,-.29)];oe.push(cf(t,{radiusFn:e=>.058*(1-e*.55)*(1+.13*Math.sin(e*Math.PI*11)),radialSegments:10,tubularSegments:34}))}A.add(Z(q(oe),n.horn,{name:`sheepHorns`}));for(let e of[-1,1]){let t=l.x+e*.125,n=l.y+.055;_.push(J(X(1,28,18),{pos:[t,n,l.z+.248],scale:[.082,.114,.016],rot:[0,e*.16,0]})),p.push(J(X(1,30,22),{pos:[t,n,l.z+.263],scale:[.071,.101,.03],rot:[0,e*.16,e*.06]})),m.push(J(X(1,26,20),{pos:[t-e*.012,n-.008,l.z+.284],scale:[.044,.066,.019],rot:[0,e*.13,0]})),g.push(J(X(1,20,14),{pos:[t-e*.011,n-.006,l.z+.297],scale:[.026,.044,.012]})),h.push(J(X(.019,14,10),{pos:[t-e*.012-.017,n+.032,l.z+.302],scale:[1,1.2,.55]}),J(X(.009,12,8),{pos:[t-e*.012+.02,n-.02,l.z+.306],scale:[1,1,.6]})),_.push(cf([j(e*.05,.175,.245),j(e*.115,.198,.225),j(e*.18,.185,.185)],{radiusFn:e=>.0115*(.45+.55*Math.sin(Math.PI*su(e,.02,.98))),radialSegments:7,tubularSegments:16})),_.push(cf([j(e*.165,.108,.218),j(e*.19,.116,.195),j(e*.205,.135,.178)],{radius:.006,radialSegments:6,tubularSegments:10}));let a=Z(new Ga(.12,.075),i,{pos:[l.x+e*.202,l.y-.06,l.z+.222],rot:[0,e*.62,0],cast:!1,receive:!1,name:`cheekBlush`});a.renderOrder=2,A.add(a),M.push(J(r[1],{pos:j(e*.31,-.14,.08),scale:[.105,.09,.1],rot:[.4,o()*2,.2]}))}let se=[J(X(1,24,16),{pos:[l.x,l.y-.032,l.z+.292],scale:[.044,.03,.025]})],ce=[];for(let e=0;e<=22;e++){let t=e/22;ce.push([l.x+cu(-.092,.092,t),l.y-.108-.032*Math.sin(Math.PI*t),l.z+.278+.016*Math.sin(Math.PI*t)])}g.push(J(X(1,26,18),{pos:[l.x,l.y-.123,l.z+.268],scale:[.075,.048,.022]}));let le=[cf(ce,{radiusFn:e=>.0105*(.4+.6*Math.sin(Math.PI*su(e,.02,.98))),radialSegments:7,tubularSegments:30})],ue=new Qa({color:0xe0788a,roughness:.38,clearcoat:.5,clearcoatRoughness:.3,envMapIntensity:.8});A.add(Z(X(1,20,14),ue,{pos:[l.x,l.y-.138,l.z+.277],scale:[.045,.026,.014],name:`tongue`,cast:!1}));let de=[];for(let e of[-1,1])de.push(cf([j(e*.092,-.105,.276),j(e*.103,-.1,.258),j(e*.108,-.086,.24)],{radius:.007,radialSegments:6,tubularSegments:10}));A.add(Z(q(se),n.nose,{name:`sheepNose`})),A.add(Z(q(_),n.brow,{name:`eyeRimsAndBrows`})),A.add(Z(q(p),n.eyeWhite,{name:`sheepEyeWhites`,cast:!1})),A.add(Z(q(m),n.eyeIris,{name:`sheepIris`,cast:!1})),A.add(Z(q(g),n.pupil,{name:`sheepPupilsAndMouth`,cast:!1})),A.add(Z(q(h),n.eyeShine,{name:`eyeCatchlights`,cast:!1})),A.add(Z(q([...le,...de]),n.mouthLine,{name:`smileLine`,cast:!1})),A.add(Z(cf([j(-.09,.235,.24),j(-.06,.21,.262),j(-.065,.18,.27),j(-.035,.16,.275)],{radius:.0032,radialSegments:5,tubularSegments:14}),n.crack,{name:`foreheadCrack`,cast:!1}));let fe=M.slice(ie);return fe.length&&A.add(Z(q(fe),n.wool,{name:`woolHeadExtra`})),{sheep:a,headPivot:k,headRig:A,ears:ae,tailPivot:ee,tailRig:te,bellPivot:ne,bellRig:re,headCenter:l.clone()}}function ip(e,t,n,r){let i=[],a=[],o=[],s=[],c=[],l=[];i.push(J(Y(1.74,.42,3.04,.1,5),{pos:[0,.43,-.05]})),s.push(J(Y(1.748,.016,3.048,.008,2),{pos:[0,.36,-.05]})),a.push(J(Y(1.63,.065,2.9,.045,4),{pos:[0,.655,-.05]})),o.push(J(Y(1.53,.055,2.79,.04,4),{pos:[0,.692,-.05]}));for(let e of[-1,1])for(let t of[-1,1])a.push(J(Y(.18,.46,.22,.08,4),{pos:[e*.82,.43,t*1.43-.05]}));for(let e of[-1,1]){let t=[];for(let n=0;n<=20;n++){let r=cu(-1.48,1.48,n/20);t.push([e*.62,.11+.19*(r/1.48)**2,r])}a.push(cf(t,{radius:.5,binormalScale:.16,normalScale:.2,radialSegments:12,tubularSegments:56})),c.push(cf(t.map(([e,t,n])=>[e,t-.098,n]),{radius:.026,radialSegments:8,tubularSegments:48}))}let u=U(23630);for(let e of[-1,1])for(let t=0;t<7;t++){let n=-1.35+t*.45,r=J(new B(.022,.024,.012,10),{pos:[e*.77,.602,n]});u()<.26?l.push(r):c.push(r)}let d=[];d.push(cf([[.61,.255,1.477],[.585,.3,1.477],[.62,.335,1.478],[.6,.37,1.478],[.63,.4,1.478]],{radius:.004,radialSegments:5,tubularSegments:16}),J(X(1,14,10),{pos:[-.74,.3,1.474],scale:[.045,.06,.006]})),e.add(Z(q(i),t.cream,{name:`plasticBase`})),e.add(Z(q(a),t.blue,{name:`bluePlasticParts`})),e.add(Z(q(o),t.yellow,{name:`yellowDeck`})),e.add(Z(q(s),t.rubber,{name:`moldedSeam`})),e.add(Z(q(c),t.chromeWorn,{name:`rockerMetal`})),e.add(Z(q(d),t.crack,{name:`baseCrack`})),l.length&&e.add(Z(q(l),t.rust,{name:`rustedBolts`,cast:!1}));let f=Z(new Ga(1.34,.415),r.logoBoard,{pos:[0,.43,1.477],cast:!1,receive:!1,name:`logoBoardDecal`});f.renderOrder=2,e.add(f);let p=Z(new Ga(.34,.075),r.tape,{pos:[.5,.59,1.48],rot:[0,0,-.34],cast:!1,receive:!1,name:`logoTape`});p.renderOrder=3,e.add(p);for(let[t,n,i,a]of[[-.8,.28,.14,-.2],[.81,.27,.12,.3]]){let o=Z(new Ga(i,i),r.star,{pos:[t,n,1.48],rot:[0,0,a],cast:!1,receive:!1,name:`starDecal`});o.renderOrder=3,e.add(o)}let m=Z(new Ga(.4,.25),r.rainbow,{pos:[-.5,.7215,1.06],rot:[-Math.PI/2,0,0],cast:!1,receive:!1,name:`rainbowSticker`});m.renderOrder=2,e.add(m);let h=Z(new Ga(.38,.19),r.warning,{pos:[-.876,.43,.62],rot:[0,-Math.PI/2,.03],cast:!1,receive:!1,name:`warningSide`});h.renderOrder=2,e.add(h);let g=Z(new Ga(.3,.095),r.plate,{pos:[.876,.35,.5],rot:[0,Math.PI/2,0],cast:!1,receive:!1,name:`brandPlateSide`});g.renderOrder=2,e.add(g);let _=Z(new Ga(.32,.075),r.tape,{pos:[-.42,.6,-1.575],rot:[0,Math.PI,.22],cast:!1,receive:!1,name:`rearTape`});_.renderOrder=2,e.add(_)}function ap(e,t,n,r){let i=[],a=[],o=[],s=[],c=[],l=uf(`coinTower`);l.position.set(.47,.71,1.12),i.push(J(Y(.43,.5,.34,.06,4),{pos:[0,.25,0]})),a.push(J(Y(.47,.055,.38,.035,3),{pos:[0,.505,0]}),J(Y(.46,.04,.37,.03,3),{pos:[0,.02,0]}),J(Y(.19,.17,.035,.035,3),{pos:[0,.2,.175]})),o.push(J(Y(.1,.022,.014,.006,2),{pos:[0,.2,.196]}),...[-.08,-.045,-.01,.025,.06].map(e=>J(Y(.2,.012,.012,.005,2),{pos:[0,.09+e,.176]}))),s.push(J(new Ya(.052,.011,8,24),{pos:[0,.2,.199]}),J(new Ya(.066,.012,8,26),{pos:[0,0,.197]}));let u=new Qa({color:0xc22a26,roughness:.35,clearcoat:.55,clearcoatRoughness:.3,envMapIntensity:.8}),d=Z(new B(.064,.07,.038,26),u,{pos:[0,0,.178],rot:[Math.PI/2,0,0],name:`startButton`});l.add(d),l.add(Z(new Ei(.058,32),r.startButton,{pos:[0,0,.199],cast:!1,receive:!1,name:`startButtonFace`}));let f=Z(new Ga(.36,.225),r.coinHeader,{pos:[0,.33,.172],cast:!1,receive:!1,name:`coinHeader`});f.renderOrder=2,l.add(f);let p=$f(),m=new Za({map:p,emissiveMap:p,emissive:0xff3b22,emissiveIntensity:2.1,color:2360836,roughness:.4,metalness:0}),h=Z(new Ga(.115,.057),m,{pos:[.045,.265,.176],cast:!1,receive:!1,name:`coinDisplay`});l.add(h);let g=Z(new Ga(.2,.2),r.badge,{pos:[.218,.26,.01],rot:[0,Math.PI/2,0],cast:!1,receive:!1,name:`towerBadge`});g.renderOrder=2,l.add(g);let _=Z(new Ga(.24,.12),r.warning,{pos:[-.218,.23,0],rot:[0,-Math.PI/2,0],cast:!1,receive:!1,name:`towerWarning`});_.renderOrder=2,l.add(_);for(let[e,t]of[[-.16,.48],[.16,.48],[-.17,.03],[.17,.03]]){let n=J(new B(.016,.017,.012,8),{pos:[e,t,.172],rot:[Math.PI/2,0,0]});e<0?c.push(n):s.push(n)}return l.add(Z(q(i),t.cream,{name:`towerBody`})),l.add(Z(q(a),t.blue,{name:`towerTrim`})),l.add(Z(q(o),t.rubber,{name:`towerSlots`})),l.add(Z(q(s),t.chromeWorn,{name:`towerChrome`})),c.length&&l.add(Z(q(c),t.rust,{name:`towerRust`})),e.add(l),l}function op(e,t){let n=[],r=[],i=[],a=[],o=[],s=Yf.y,c=Yf.z;n.push(cf([[-.35,s,c],[-.27,s+.01,c],[-.12,s-.005,c+.01],[0,s+.02,c+.015],[.12,s-.005,c+.01],[.27,s+.01,c],[.35,s,c]],{radiusFn:e=>.026*(.9+.16*Math.sin(Math.PI*e)),radialSegments:10,tubularSegments:44}),cf([[0,s+.012,c+.012],[0,s-.1,c-.015],[0,s-.25,c-.09],[0,s-.38,c-.16]],{radiusFn:e=>.03-e*.006,radialSegments:10,tubularSegments:22}),J(Y(.3,.045,.24,.03,3),{pos:[0,s-.405,c-.17]}),...[-1,1].map(e=>cf([[e*.4,1.19,.16],[e*.5,1.17,.18],[e*.57,1.17,.18]],{radius:.022,radialSegments:8,tubularSegments:10}))),r.push(J(new B(.03,.031,.055,12),{pos:[-.38,s,c],rot:[0,0,Math.PI/2]}),J(new B(.026,.03,.035,12),{pos:[0,s-.19,c-.055]}));for(let e of[-1,1]){i.push(J(new B(.037,.04,.17,22,2),{pos:[e*.27,s,c],rot:[0,0,Math.PI/2]}),J(X(.041,18,12),{pos:[e*.355,s,c],scale:[.7,1.05,1.05]}));for(let t=0;t<4;t++)a.push(J(of(.039,.0045,6,22),{pos:[e*(.21+t*.037),s,c],rot:[0,0,Math.PI/2]}));e<0&&a.push(J(of(.041,.008,6,22),{pos:[e*.3,s,c],rot:[0,0,Math.PI/2]})),a.push(J(Y(.15,.045,.22,.03,3),{pos:[e*.555,1.19,.18]}))}o.push(J(X(.056,22,16),{pos:[0,s+.085,c+.01]}),J(new B(.03,.045,.05,16),{pos:[0,s+.135,c+.01]}),J(of(.034,.009,7,18),{pos:[0,s+.16,c+.01],rot:[Math.PI/2,0,0]})),e.add(Z(q(n),t.chromeWorn,{name:`handlebar`})),e.add(Z(q(r),t.rust,{name:`handlebarRust`,cast:!1})),e.add(Z(q(i),t.pink,{name:`handlebarGrips`})),e.add(Z(q(a),t.rubber,{name:`gripRibsAndPegs`})),e.add(Z(q(o),t.goldPlastic,{name:`handlebarOrnament`}))}function sp(e,t,n){let r=Array.from({length:Lf},()=>[]),i=[],a=0,o=0,s=If.map(e=>new z(e[0],e[1],e[2])),c=[];for(let e=0;e<Lf;e++){let t=s[Math.floor(e/4)];c.push(new Za({color:t.clone().multiplyScalar(.28),emissive:t.clone(),emissiveIntensity:.4,roughness:.28,metalness:0,envMapIntensity:.5,name:`ledBank${e}`}))}let l=(e,t,s,c=.032,l=!1)=>{let u=Math.atan2(e,s+.05),d=(Math.floor((u+Math.PI)/H*4)%4+4)%4,f=a%5;a++;let p=J(X(1,12,9),{pos:[e,t,s],scale:[c,c,c*.86]});l||o<4&&n()<.055?(i.push(p),o++):r[f*4+d].push(p)};for(let e=0;e<9;e++)l(cu(-.72,.72,e/8),.595,1.482,.032,e===7);for(let e of[-1,1]){for(let t=0;t<7;t++)l(e*.878,.595,cu(-1.3,1.3,t/6),.03,e>0&&t===5);for(let t=0;t<4;t++)l(e*.878,.26,cu(-.9,.9,t/3),.025)}for(let e=0;e<6;e++)l(cu(-.6,.6,e/5),.595,-1.572,.03);for(let[e,t]of[[-.18,.47],[-.09,.525],[0,.54],[.09,.525],[.18,.47],[-.18,.19],[.18,.19]])l(.47+e,.71+t,1.296,.026);for(let e=0;e<5;e++)l(cu(-.17,.17,e/4),Yf.y+.075,Yf.z-.008,.024);for(let e of[-1,1])for(let t of[-1.15,1.15])l(e*.8,.3,t,.026);let u=[];if(r.forEach((t,n)=>{if(!t.length)return;let r=Z(q(t),c[n],{name:`ledBankMesh${n}`,cast:!1,receive:!1});r.userData.noAO=!0,e.add(r),u.push(r)}),i.length){let t=new Za({color:3815475,roughness:.35,metalness:0,envMapIntensity:.4});e.add(Z(q(i),t,{name:`deadBulbs`,cast:!1}))}let d=[];for(let[t,n]of[{pos:[0,1.45,1.15],intensity:1.75},{pos:[-1.05,1.15,.25],intensity:1.5},{pos:[1.02,1.4,-.25],intensity:1.3}].entries()){let r=new Oo(0xff0000,n.intensity,4.6,2);r.position.set(n.pos[0],n.pos[1],n.pos[2]),r.castShadow=!1,r.name=`toyPractical${t}`,r.userData.baseIntensity=n.intensity,e.add(r),d.push(r)}return{bankMaterials:c,ledMeshes:u,ledLights:d,bulbs:r,colorObjects:s}}function cp({materials:e,clothTime:t,anisotropy:n=8}){let r=e._stickers,i=U(335593),a=np(),o=new nr({map:Qf(n),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),s={wool:e.plastic.wool,face:e.plastic.face,blue:e.plastic.blue,pink:e.plastic.pink,red:e.plastic.red,yellow:e.plastic.yellow,green:e.plastic.green,cream:e.plastic.cream,darkBlue:e.plastic.darkBlue,rubber:e.plastic.rubber,horn:e.plastic.horn,goldPlastic:e.plastic.goldPlastic,chromeWorn:e.chromeWorn,rust:e.rust,gold:e.gold,darkPlastic:new Qa({color:1776152,roughness:.42,clearcoat:.45,clearcoatRoughness:.35}),crack:new Za({color:1380878,roughness:.9,metalness:0}),eyeWhite:new Qa({color:0xfffdf6,roughness:.1,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:.9}),eyeIris:new Qa({color:4860953,roughness:.12,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:.9}),pupil:new Qa({color:1182472,roughness:.12,clearcoat:1,clearcoatRoughness:.03}),eyeShine:new Za({color:0xffffff,roughness:.05,emissive:0xfff9ec,emissiveIntensity:.9}),nose:new Qa({color:4138013,roughness:.28,clearcoat:.85,clearcoatRoughness:.15,envMapIntensity:.8}),mouthLine:new Qa({color:3808536,roughness:.36,clearcoat:.35,clearcoatRoughness:.3}),brow:new Qa({color:4140324,roughness:.45,clearcoat:.25,clearcoatRoughness:.35}),stickers:{logoBoard:ep(r.logoBoard,{}),coinHeader:ep(r.coinHeader,{}),warning:ep(r.warning,{}),startButton:ep(r.startButton,{alphaTest:0}),rainbow:ep(r.rainbow,{}),star:ep(r.star,{}),cloud:ep(r.cloud,{}),badge:ep(r.badge,{}),plate:ep(r.plate,{}),tape:ep(r.tape,{})},redBrocadeDouble:(()=>{let t=e.redBrocade.clone();return t.side=2,t})()},c=uf(`sheepRockingRide`),l=new ni;l.name=`tiltPivot`,l.position.copy(qf),c.add(l);let u=new ni;u.name=`tiltRig`,u.position.copy(qf.clone().negate()),l.add(u),ip(u,s,r,s.stickers);let d=ap(u,s,r,s.stickers);op(u,s);let f=rp(u,e,s,a,o);u.add(f.sheep);let p=sp(u,s,i),m=tp();return m.position.set(0,.014,-.05),c.add(m),{root:c,tiltPivot:l,tiltRig:u,sheep:f,coinTower:d,bankMaterials:p.bankMaterials,ledLights:p.ledLights,ledMeshes:p.ledMeshes,ledCount:p.bulbs.reduce((e,t)=>e+t.length,0),qinMount:Jf.clone(),handlebar:{...Yf},headPivot:f.headPivot,headRig:f.headRig,ears:f.ears,tailPivot:f.tailPivot,bellPivot:f.bellPivot,puffVariants:a,mats:s}}var lp=.105,up=.142,dp=.118,fp=new R(0,.82,.006),pp=new R(0,.7,0),mp=new R(0,.1,0),hp=new R(0,.34,0),gp=.42,_p=.585,vp=[[.03,.19,.165],[.1,.187,.158],[.18,.19,.152],[.26,.2,.15],[.34,.22,.158],[.42,.245,.172],[.5,.268,.18],[.57,.255,.16],[.63,.15,.1]];function yp(e){let t=su(e,vp[0][0],vp[vp.length-1][0]);for(let e=0;e<vp.length-1;e++){let n=vp[e],r=vp[e+1];if(t>=n[0]&&t<=r[0]){let e=lu(n[0],r[0],t);return{w:cu(n[1],r[1],e),d:cu(n[2],r[2],e)}}}let n=vp[vp.length-1];return{w:n[1],d:n[2]}}var bp=(e,t)=>{let{w:n,d:r}=yp(t);return r*Math.sqrt(Math.max(0,1-(e/n)**2))+.006},Q=(e,t,n)=>new R(e,t,n);function xp(e){let t=e.clone();return t.side=2,t}function Sp(e,t,n,r,i,a){return Math.exp(-.5*(((e-n)/i)**2+((t-r)/a)**2))}function Cp(e,t,n,r,i=5,a=10){e.push(cf(t,{radiusFn:e=>cu(n,r,e**.85),radialSegments:i,tubularSegments:a}))}var wp=[[`browL`,-.045,.038,.033,.0125,.0105],[`browR`,.045,.038,.033,.0125,.0105],[`glabella`,0,.034,.011,.018,.004],[`socketL`,-.041,.014,.025,.0135,-.0105],[`socketR`,.041,.014,.025,.0135,-.0105],[`templeL`,-.086,.036,.02,.034,-.003],[`templeR`,.086,.036,.02,.034,-.003],[`cheekL`,-.06,-.012,.025,.022,.006],[`cheekR`,.06,-.012,.025,.022,.006],[`cheekHollowL`,-.063,-.055,.02,.025,-.0025],[`cheekHollowR`,.063,-.055,.02,.025,-.0025],[`noseBridge`,0,.004,.0125,.038,.011],[`noseRadix`,0,.028,.011,.01,.003],[`noseTip`,0,-.039,.017,.015,.015],[`noseWingL`,-.019,-.046,.0092,.009,.0075],[`noseWingR`,.019,-.046,.0092,.009,.0075],[`nostrilL`,-.011,-.0505,.005,.0038,-.006],[`nostrilR`,.011,-.0505,.005,.0038,-.006],[`philtrum`,0,-.062,.006,.01,-.002],[`upperLip`,0,-.076,.029,.0075,.0055],[`mouthLine`,0,-.083,.032,.003,-.0045],[`lowerLip`,0,-.092,.024,.0075,.006],[`chinCrease`,0,-.104,.023,.006,-.002],[`chin`,0,-.122,.03,.022,.008],[`jawL`,-.072,-.078,.024,.025,.003],[`jawR`,.072,-.078,.024,.025,.003]];function Tp(){let e=new Ja(1,208,176),t=e.getAttribute(`position`),n=e.getAttribute(`normal`),r=new Float32Array(t.count);new R;let i=new R;for(let e=0;e<t.count;e++){let a=t.getX(e),o=t.getY(e),s=t.getZ(e);r[e]=s;let c=a*lp,l=o*up,u=s*dp,d=su(-l/up,0,1),f=1-.17*d**1.6-.024*d;c*=f,c*=1+.035*lu(.2,.8,o),u>0&&(u*=.985);let p=lu(.05,.55,s),m=0;for(let e=0;e<wp.length;e++){let t=wp[e];m+=t[5]*Sp(c,l,t[1],t[2],t[3],t[4])}m+=.0014*Math.sin(l*42+c*17),u+=m*p,u+=.009*lu(.35,1,d)*lu(0,.45,s),u<0&&(u*=1.02),t.setXYZ(e,c,l,u),i.set(c/(lp*lp),l/(up*up),u/(dp*dp)).normalize(),n.setXYZ(e,i.x,i.y,i.z)}t.needsUpdate=!0,n.needsUpdate=!0;let a=e.index.array,o=[];for(let e=0;e<a.length;e+=3){let n=!1,r=0,i=0,s=0;for(let n=0;n<3;n++){let o=a[e+n];r+=t.getX(o),i+=t.getY(o),s+=t.getZ(o)}if(r/=3,i/=3,s/=3,s>.03)for(let e of[-1,1]){let t=r-e*.0415,a=i-.014-e*.115*t;if((t/.0172)**2+(a/.0072)**2<1){n=!0;break}}n||o.push(a[e],a[e+1],a[e+2])}e.setIndex(o),e.computeVertexNormals();let s=new z(0xffffff),c={socket:new z(0xd0ad99),browShadow:new z(0xcba491),lips:new z(0xc98c7c),lowerLip:new z(0xd19987),mouthLine:new z(7621181),nostril:new z(6241328),cheek:new z(0xe1a891),forehead:new z(0xfff0e2),jawShade:new z(0xb38a76),ear:new z(0xd6a68e)},l=new Float32Array(t.count*3),u=new z;for(let e=0;e<t.count;e++){let n=t.getX(e),r=t.getY(e),i=lu(.02,.085,t.getZ(e));u.copy(s);let a=Math.max(Sp(n,r,-.041,.014,.031,.017),Sp(n,r,.041,.014,.031,.017));u.lerp(c.socket,su(a*.42*i,0,.6));let o=Math.max(Sp(n,r,-.046,.031,.04,.009),Sp(n,r,.046,.031,.04,.009));u.lerp(c.browShadow,su(o*.36*i,0,.45));let d=Math.max(Sp(n,r,0,-.076,.029,.007),.9*Sp(n,r,0,-.093,.026,.0075));u.lerp(c.lips,su(d*.9*i,0,.88));let f=Sp(n,r,0,-.094,.023,.0065);u.lerp(c.lowerLip,su(f*.45*i,0,.5));let p=Sp(n,r,0,-.083,.035,.0028);u.lerp(c.mouthLine,su(p*1.1*i,0,.92));let m=Math.max(Sp(n,r,-.011,-.0505,.0068,.0046),Sp(n,r,.011,-.0505,.0068,.0046));u.lerp(c.nostril,su(m*1.25*i,0,.9));let h=Math.max(Sp(n,r,-.06,-.02,.03,.025),Sp(n,r,.06,-.02,.03,.025));u.lerp(c.cheek,su(h*.24*i,0,.3));let g=Sp(n,r,0,.07,.055,.04);u.lerp(c.forehead,su(g*.22*i,0,.3));let _=Math.max(Sp(n,r,-.07,-.085,.03,.03),Sp(n,r,.07,-.085,.03,.03));u.lerp(c.jawShade,su(_*.4*i,0,.45));let v=lu(-.055,-.13,r)*i;u.lerp(c.jawShade,su(v*.18,0,.2)),l[e*3]=u.r,l[e*3+1]=u.g,l[e*3+2]=u.b}return e.setAttribute(`color`,new dr(l,3)),e}function Ep(e,t){let n=dp*Math.sqrt(Math.max(.02,1-(e/lp)**2-(t/up)**2));return n+=.0105*Math.exp(-.5*(((Math.abs(e)-.045)/.033)**2+((t-.038)/.0125)**2)),n+=.006*Math.exp(-.5*(((Math.abs(e)-.06)/.025)**2+((t+.012)/.022)**2))}var Dp=.018,Op={x:.0415,y:.014,z:.0905};function kp(e,t,n,r,i,a,o=12){let s=[];for(let c=0;c<=o;c++){let l=cu(i,a,c/o),u=Math.cos(l)*t,d=Math.sin(l)*n+e*r*u,f=Op.z+Math.sqrt(Math.max(4e-6,Dp*Dp-u*u-d*d))+.0012;s.push([e*Op.x+u,Op.y+d,f])}return s}function Ap(e,t){for(let n of[-1,1]){let r=n*Op.x,i=Op.y,a=Op.z,o=Z(X(Dp,36,26),t.eyeWhite,{pos:[r,i,a],cast:!1,receive:!1,name:`sclera`});e.add(o);let s=Q(-n*.055,-.03,1).normalize(),c=Q(r,i,a).addScaledVector(s,Dp*.975),l=Z(new Ei(.0087,36),t.eyeIris,{pos:[c.x,c.y,c.z],cast:!1,receive:!1,name:`iris`});l.lookAt(c.clone().add(s)),e.add(l);let u=c.clone().addScaledVector(s,.0011);u.x-=.0027,u.y+=.0031,e.add(Z(X(.0019,10,8),t.eyeHighlight,{pos:[u.x,u.y,u.z],cast:!1,receive:!1}));let d=c.clone().addScaledVector(s,.001);d.x+=.0028,d.y-=.0027,e.add(Z(X(9e-4,8,6),t.eyeHighlight,{pos:[d.x,d.y,d.z],cast:!1,receive:!1}));let f=kp(n,.0178,.0078,.11,0,H,26),p=kp(n,.0172,.0073,.11,0,Math.PI,14),m=kp(n,.0172,.0073,.11,Math.PI,H,12),h=kp(n,.0178,.0083,.11,.04,Math.PI-.04,16).map(([e,t,n])=>[e,t+6e-4,n+.0018]),g=kp(n,.0198,.0127,.11,.22,Math.PI-.22,14).map(([e,t,n])=>[e,t+.001,n-8e-4]);e.add(Z(q([cf(f,{radius:.0017,radialSegments:7,tubularSegments:44}),cf(p,{radiusFn:e=>.0032*(.45+.55*Math.sin(Math.PI*su(e*1.02,0,1))),radialSegments:8,tubularSegments:20}),cf(m,{radiusFn:e=>.002*(.5+.5*Math.sin(Math.PI*su(e,0,1))),radialSegments:7,tubularSegments:18})]),t.skin,{name:`eyelids`})),e.add(Z(cf(h,{radius:.00115,radialSegments:5,tubularSegments:22}),t.eyeDark,{cast:!1,name:`lashLine`})),e.add(Z(cf(g,{radius:95e-5,radialSegments:5,tubularSegments:18}),t.eyeShadow,{cast:!1,name:`eyelidCrease`}))}}function jp(e,t){let n=U(2848);for(let r of[-1,1]){let i=new Ii([[r*.012,.034,.97],[r*.028,.038,1.04],[r*.046,.044,1],[r*.063,.051,.92],[r*.08,.058,.78]].map(([e,t,n])=>Q(e,t,Ep(e,t)+.0042)),!1,`centripetal`),a=lf(i,{width:.0115,thickness:.0046,normalHint:e=>[e.x/(lp*lp),e.y/(up*up),e.z/(dp*dp)],tubularSegments:22,widthSegments:2});e.add(Z(a,t.browHair,{name:`browBase`}));let o=[],s=[];for(let e=0;e<78;e++){let e=n()**.82*.96+.02,t=i.getPointAt(e),a=i.getTangentAt(e),c=Q(-a.y,a.x,0).normalize(),l=W(n,-.0062,.0062),u=t.clone().addScaledVector(c,l);u.z+=.0028;let d=W(n,.01,.021)*(.55+.55*Math.sin(Math.PI*e)),f=a.clone().multiplyScalar(.7).add(Q(r*W(n,.05,.28),W(n,.3,.85),.02)).normalize(),p=u.clone().addScaledVector(f,d*.55);p.z+=.0025;let m=u.clone().addScaledVector(f,d);m.z+=.0012,Cp(n()<.14?s:o,[u,p,m],.0015,35e-5,4,5)}e.add(Z(q(o),t.browHair,{name:`browHairs`,cast:!1})),s.length&&e.add(Z(q(s),t.hairGrey,{name:`browGreyHairs`,cast:!1}))}}function Mp(e,t){let n=[],r=[];for(let e of[-1,1]){n.push(J(X(1,22,16),{pos:[e*.107,.002,-.006],scale:[.019,.038,.027],rot:[.03,e*.32,e*.14]})),n.push(J(X(1,16,12),{pos:[e*.109,-.029,-.001],scale:[.014,.017,.016],rot:[0,e*.3,e*.2]}));let t=[[e*.112,.034,.001],[e*.121,.024,.008],[e*.125,.004,.01],[e*.12,-.014,.004],[e*.111,-.03,-.004]].map(e=>Q(e[0],e[1],e[2]));n.push(cf(t,{radiusFn:e=>.0052-.0022*e,radialSegments:7,tubularSegments:16})),r.push(J(X(1,16,12),{pos:[e*.1115,.006,.005],scale:[.008,.023,.014],rot:[.02,e*.3,e*.12]}))}e.add(Z(q(n),t.skin,{name:`ears`})),e.add(Z(q(r),t.earInner,{name:`earConcha`,cast:!1}))}function Np(e,t){let n=e=>.52+.415*e-.255*e*e,r=xp(t.hair),i=sf(92,22,(e,t)=>{let r=(e-.5)*H,i=Math.cos(r),a=.025*Math.sin(r*7+.6)+.015*Math.sin(r*13+1.9),o=su(n(i)+a*(1-i)*.5,-.7,.9),s=t*Math.acos(o),c=Math.sin(s),l=Math.cos(s),u=1+.012*Math.sin(r*9+s*4)*(1-t*.5);return[c*Math.sin(r)*.1095*u,l*.147,c*Math.cos(r)*.1225*u]});e.add(Z(i,r,{name:`hairCap`})),e.add(Z(q([J(X(1,24,16),{pos:[0,.143,-.045],scale:[.056,.045,.056]}),J(of(.046,.012,8,24),{pos:[0,.172,-.045],rot:[Math.PI/2,0,0]})]),t.hair,{name:`topknot`}));let a=U(20958);for(let n of[-1,1]){let r=[];for(let e=0;e<6;e++){let t=-.016+e*.007;Cp(r,[[n*(.099-e*.001),.07,.03+t],[n*(.106-e*.001),.045,.034+t],[n*(.108-e*.002),.012,.03+t],[n*(.102-e*.003),-.022-e*.003,.012+t*.6]],.0062-e*4e-4,.0016,6,10)}e.add(Z(q(r),t.hair,{name:`sideburn`,cast:!1}))}let o=[];for(let e=0;e<14;e++){let e=W(a,-.068,.068),t=.092-Math.abs(e)*.15+W(a,-.004,.004),n=Math.sqrt(Math.max(4e-4,1-(e/lp)**2-(t/up)**2))*dp+.006,r=Q(e,t,n),i=Q(e+W(a,-.007,.007),t-W(a,.006,.014),n+.004);Cp(o,[r,i,Q(i.x+W(a,-.004,.004),i.y-W(a,.007,.015),n+.001)],.0013,3e-4,4,6)}e.add(Z(q(o),t.hair,{name:`hairlineWisps`,cast:!1}))}function Pp(e,t){let n=U(14908);for(let r of[-1,1]){let i=[],a=[],o=[],s=[];for(let e=0;e<3;e++){let t=(e-1)*.006,n=e===1?.012:0,a=new Ii([Q(r*(.003+t*.4),-.06,.111),Q(r*(.021+t),-.065,.108),Q(r*(.042+t*1.2),-.077,.098),Q(r*(.058+t*1.4),-.099,.085),Q(r*(.064+t*1.7),-.128-n,.071),Q(r*(.06+t*2),-.158-n,.058)],!1,`centripetal`);s.push(a),i.push(lf(a,{width:e===1?.015:.011,thickness:.007,normalHint:[0,.22,1],tubularSegments:24,widthSegments:2}))}for(let e=0;e<34;e++){let e=s[Math.floor(n()*s.length)%s.length],t=n()**.82*.93+.03,i=e.getPointAt(t),c=e.getTangentAt(t).normalize(),l=Q(-c.y,c.x,.03).normalize(),u=i.clone().addScaledVector(l,W(n,-.0075,.0075));u.z+=W(n,.002,.0045);let d=W(n,.014,.038)*(.55+t*.6),f=u.clone().addScaledVector(c,d*.75).add(Q(r*W(n,.001,.007),-d*.35,W(n,.003,.008))),p=u.clone().lerp(f,.5).add(Q(r*.002,-.001,.004));Cp(n()<.12?o:a,[u,p,f],.0026,5e-4,4,6)}e.add(Z(q(i),t.hair,{name:`moustacheLocks`})),e.add(Z(q(a),t.hair,{name:`moustacheHairs`,cast:!1})),o.length&&e.add(Z(q(o),t.hairGrey,{name:`moustacheGrey`,cast:!1}))}}function Fp(e,t){let n=U(780861),r=new ni;r.name=`beardPivot`,r.position.set(0,-.112,.072),e.add(r);let i=[],a=[],o=[],s=[],c=[],l=[];for(let e=0;e<9;e++){let t=(e/8-.5)*.105+W(n,-.004,.004),r=Math.exp(-(t*t)/(.072*.036)),o=cu(.17,.34,r)*W(n,.9,1.08),s=W(n,-.018,.018),c=(t>=0?1:-1)*W(n,.004,.016),l=lf([Q(t*.72,.006,-.002),Q(t*.95+s*.35,-.055,.036),Q(t*1.05+s*.7,-.13,.076+.02*r),Q(t*.9+s+c*.4,-o*.72,.106+.03*r),Q(t*.6+s*.8+c,-o,.126+.035*r)],{width:cu(.022,.032,r),thickness:.013,normalHint:[0,.18,1],tubularSegments:24,widthSegments:2});n()<.14?a.push(l):i.push(l)}for(let e=0;e<28;e++){let e=W(n,-.062,.062),t=Math.exp(-(e*e)/.0032),r=cu(.16,.32,t)*W(n,.8,1.12),i=W(n,-.022,.022),a=(e>=0?1:-1)*W(n,.002,.02),c=[Q(e*.75,W(n,.002,.012),W(n,-.004,.006)),Q(e+i*.3,-r*.22,.025+W(n,0,.012)),Q(e*1.08+i*.7,-r*.48,.06+.015*t),Q(e*.96+i+a*.4,-r*.75,.089+.02*t),Q(e*.7+i*.8+a,-r,.112+.025*t)];Cp(n()<.17?s:o,c,W(n,.0048,.007),.0014,6,14)}for(let e=0;e<26;e++){let e=W(n,-.07,.07),t=Math.exp(-(e*e)/.0032),r=cu(.14,.3,t)*W(n,.75,1.15),i=W(n,-.03,.03),a=(e>=0?1:-1)*W(n,.005,.025),o=[Q(e,W(n,0,.014),W(n,-.008,.004)),Q(e+i*.4,-r*.3,.02+W(n,0,.018)),Q(e*1.15+i,-r*.65,.068+.02*t),Q(e*.85+i+a,-r,.106+.02*t)];Cp(n()<.22?l:c,o,W(n,.0022,.0038),4e-4,4,12)}return r.add(Z(q([...i,...o]),t.hair,{name:`beardDark`})),r.add(Z(q(c),t.hair,{name:`beardFine`,cast:!1})),(a.length||s.length)&&r.add(Z(q([...a,...s]),t.hairGrey,{name:`beardGrey`})),l.length&&r.add(Z(q(l),t.hairGrey,{name:`beardGreyFine`,cast:!1})),r}function Ip(e,t){let n=[],r=[],i=[],a=[];n.push(J(new B(.081,.103,.078,40,2,!1),{pos:[0,.113,-.004],scale:[1,1,.94]})),a.push(J(new B(.1035,.106,.03,40,1,!0),{pos:[0,.083,-.004],scale:[1,1,.94]})),r.push(J(of(.104,.012,10,48),{pos:[0,.072,-.004],rot:[Math.PI/2,0,0],scale:[1,.94,1]}),J(of(.086,.011,10,48),{pos:[0,.151,-.004],rot:[Math.PI/2,0,0],scale:[1,.94,1]})),n.push(J(Y(.365,.019,.262,.012,3),{pos:[0,.164,.006]})),r.push(J(Y(.373,.007,.031,.008,2),{pos:[0,.175,.145]}),J(Y(.373,.007,.031,.008,2),{pos:[0,.175,-.133]}),J(Y(.03,.007,.262,.008,2),{pos:[.179,.175,.006]}),J(Y(.03,.007,.262,.008,2),{pos:[-.179,.175,.006]}),J(Y(.019,.01,.18,.008,2),{pos:[0,.177,.005]}),J(new B(.036,.036,.011,24),{pos:[0,.18,.09]}),J(X(.022,16,10),{pos:[0,.18,-.07],scale:[1,.6,1]}),J(X(.017,14,10),{pos:[.178,.177,.14]}),J(X(.017,14,10),{pos:[-.178,.177,.14]}),J(X(.017,14,10),{pos:[.178,.177,-.13]}),J(X(.017,14,10),{pos:[-.178,.177,-.13]})),r.push(J(of(.021,.0045,6,18),{pos:[0,.1865,.09],rot:[Math.PI/2,0,0]})),r.push(J(new B(.0085,.0085,.34,14),{pos:[0,.12,-.003],rot:[0,0,Math.PI/2]}),J(of(.025,.008,8,20),{pos:[.06,.12,.013],rot:[0,0,Math.PI/2]}));for(let e of[-1,1])i.push(J(new B(.018,.018,.034,16),{pos:[e*.179,.12,-.003],rot:[0,0,Math.PI/2]}),J(X(.021,14,10),{pos:[e*.2,.12,-.003]}));for(let e of[-1,1]){let t=[Q(e*.165,.158,.075),Q(e*.15,.135,.068),Q(e*.14,.105,.045),Q(e*.137,.085,.02)];a.push(lf(t,{width:.017,thickness:.006,normalHint:[e*.6,.1,.8],tubularSegments:16}))}r.push(J(Y(.055,.035,.018,.008,2),{pos:[0,.075,.102]}),J(X(.012,12,8),{pos:[0,.075,.114]})),i.push(J(X(.007,10,8),{pos:[0,.075,.122]})),e.add(Z(q(n),t.blackLacquer,{name:`crownCap`})),e.add(Z(q(r),t.gold,{name:`crownGold`})),e.add(Z(q(i),t.jadeWhite,{name:`crownJade`})),e.add(Z(q(a),t.redBrocade,{name:`crownRibbons`,cast:!1}));let o=[{mat:t.pearl,radius:.0062},{mat:t.jade,radius:.0065},{mat:t.agate,radius:.0062},{mat:t.gold,radius:.0069}],s=new ni;s.name=`tasselFrontPivot`,s.position.set(0,.15,.133),e.add(s);let c=new ni;c.name=`tasselBackPivot`,c.position.set(0,.15,-.133),e.add(c);let l=(e,n,r,i,a)=>{let s=U(31317+i),c=[],l=[],u=o.map(()=>[]);for(let e=0;e<12;e++){let t=cu(-.154,.154,e/11),n=r*.0115+.012+W(s,-.002,.003);c.push(cf([[t,0,0],[t,-n*.5,-a*.002],[t,-n,0]],{radius:.00115,radialSegments:4,tubularSegments:6,caps:!1})),l.push(J(X(.0042,10,8),{pos:[t,-.004,0]}));for(let n=0;n<r;n++){let r=-(.013+n*.0115),a=(n+e+i)%o.length,c=o[a].radius*W(s,.9,1.08);u[a].push(J(X(1,12,9),{pos:[t+W(s,-6e-4,6e-4),r,W(s,-8e-4,8e-4)],scale:[c,c,c*.95]}))}l.push(J(X(.0038,8,6),{pos:[t,-(.019+r*.0115),0]})),l.push(J(of(.0085,.003,6,14),{pos:[t,.004,0],rot:[Math.PI/2,0,0]}))}e.add(Z(q(c),t.threadGold,{name:`tasselCords`,cast:!1})),e.add(Z(q(l),t.gold,{name:`tasselGold`,cast:!1})),u.forEach((t,n)=>{t.length&&e.add(Z(q(t),o[n].mat,{name:`tasselBeads-${n}`,cast:!1,receive:!1}))})};return l(s,12,7,0,1),l(c,12,10,2,-1),{frontPivot:s,backPivot:c}}function Lp(e,t){let n=xp(t.blackBrocade),r=xp(t.redBrocade),i=sf(72,34,(e,t)=>{let n=cu(.03,.63,t),{w:r,d:i}=yp(n),a=Math.PI+e*H,o=1+.011*Math.sin(a*5+n*13)*Math.sin(Math.PI*t);return[Math.sin(a)*r*o,n,Math.cos(a)*i*o]}),a=J(X(1,28,18),{pos:[.235,.57,-.002],scale:[.105,.068,.098]}),o=J(X(1,28,18),{pos:[-.235,.57,-.002],scale:[.105,.068,.098]});e.add(Z(q([i,a,o]),n,{name:`robeTorso`})),e.add(Z(new B(.056,.068,.16,26,2),t.skin,{pos:[0,.675,0],name:`neck`}));let s=(e,t)=>bp(e,t)+.004,c=[[-.074,.625],[-.05,.598],[-.015,.572],[.022,.594],[.05,.612],[.078,.63]].map(([e,t])=>Q(e,t,s(e,t)));e.add(Z(lf(c,{width:.042,thickness:.012,normalHint:e=>[e.x*.4,.15,1],tubularSegments:30}),t.silkWhite,{name:`innerWhiteCollar`}));let l=(n,i)=>{let a=n.map(([e,t,n=0])=>Q(e,t,bp(e,t)+.007+n));e.add(Z(lf(a,{width:.062,thickness:.012,normalHint:e=>[e.x*.35,.12,1],tubularSegments:34}),t.antiqueGold,{name:`${i}Gold`}));let o=n.map(([e,t,n=0])=>Q(e,t,bp(e,t)+.011+n));e.add(Z(lf(o,{width:.044,thickness:.014,normalHint:e=>[e.x*.35,.12,1],tubularSegments:34}),r,{name:`${i}Red`}))};l([[-.085,.628,0],[-.062,.603,0],[-.028,.558,0],[.004,.512,0],[.032,.478,0]],`underLapel`),l([[.086,.628,.004],[.07,.6,.004],[.032,.545,.004],[-.018,.475,.004],[-.074,.398,.004],[-.118,.34,0]],`overLapel`),e.add(Z(q([J(of(.027,.008,10,24),{pos:[.006,.492,bp(.006,.492)+.03]})]),t.gold,{name:`collarClaspGold`})),e.add(Z(X(.018,18,14),t.jade,{pos:[.006,.492,bp(.006,.492)+.035],name:`collarClaspJade`}));let u=new Za({map:t._textures.roundels.dragon,transparent:!0,alphaTest:.03,roughness:.36,metalness:.72,envMapIntensity:1.15,color:0xf2d08c,emissive:3811344,emissiveIntensity:.35,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),d=Z(new Ga(.235,.235),u,{pos:[0,.425,bp(0,.425)+.012],rot:[-.1,0,0],cast:!1,receive:!1,name:`chestDragonRoundel`});d.renderOrder=3,e.add(d);let f=[],p=[],m=[];for(let e=0;e<48;e++){let t=e/48*H,{w:n,d:r}=yp(.31),i=Math.sin(t)*(n+.004),a=Math.cos(t)*(r+.004);f.push(Q(i,.31,a)),p.push(Q(i*1.004,.356,a*1.004)),m.push(Q(i*1.004,.264,a*1.004))}let h=e=>[e.x,0,e.z];e.add(Z(lf(f,{width:.097,thickness:.016,normalHint:h,closed:!0,tubularSegments:64}),r,{name:`imperialSash`}));for(let n of[p,m])e.add(Z(lf(n,{width:.018,thickness:.019,normalHint:h,closed:!0,tubularSegments:64}),t.gold,{name:`sashGoldEdge`}));e.add(Z(Y(.155,.112,.024,.03,3),t.gold,{pos:[0,.31,yp(.31).d+.016]})),e.add(Z(J(X(1,24,16),{scale:[.065,.047,.018]}),t.jade,{pos:[0,.31,yp(.31).d+.031]})),e.add(Z(q([J(Y(.024,.024,.008,.006,2),{pos:[0,.31,yp(.31).d+.05]}),J(X(.018,14,10),{pos:[0,.31,yp(.31).d+.052],scale:[1,1,.45]})]),t.antiqueGold,{name:`beltPlaqueDetail`}))}function Rp(e){return new Ii([Q(e*.215,.56,-.01),Q(e*.272,.46,.21),Q(e*.27,.43,.545)],!1,`centripetal`)}function zp(e,t){let n=e.getPointAt(t),r=e.getTangentAt(t).normalize(),i=new R().crossVectors(r,Q(0,1,0)).normalize(),a=new R().crossVectors(r,i).normalize();return{p:n,T:r,side:i,down:a,up:a.clone().negate()}}function Bp(e,{inner:t=!1}={}){let n=Rp(e),r=t?8:26,i=t?.8:0,a=[],o=[],s=[],c=t?.86:1;for(let s=0;s<=r;s++){let l=cu(i,1,s/r),{p:u,side:d,down:f,up:p}=zp(n,l),m=(.078+.03*l)*c,h=(.082+.04*l)*c,g=h*(1+.75*l*l)*(t?1.02:1),_=(.012+.048*l*l)*(t?.9:1),v=u.clone().addScaledVector(f,_);for(let t=0;t<=32;t++){let n=t/32*H,i=Math.cos(n),c=Math.sin(n),u=1+.06*Math.sin(n*5+l*4+e)*lu(.15,1,l),f=c>=0?h*c:g*c,_=v.clone().addScaledVector(d,i*m*u).addScaledVector(p,f*u);a.push(_.x,_.y,_.z),o.push(t/32,1-s/r)}}for(let e=0;e<r;e++)for(let t=0;t<32;t++){let n=e*33+t,r=(e+1)*33+t,i=r+1,a=n+1;s.push(n,r,a,r,i,a)}let l=new Sr;return l.setAttribute(`position`,new mr(a,3)),l.setAttribute(`uv`,new mr(o,2)),l.setIndex(s),l.computeVertexNormals(),l}function Vp(e,t,n=1){let{p:r,side:i,down:a,up:o}=zp(Rp(e),t),s=(.078+.03*t)*n,c=(.082+.04*t)*n,l=c*(1+.75*t*t),u=.012+.048*t*t,d=r.clone().addScaledVector(a,u),f=[];for(let e=0;e<36;e++){let t=e/36*H,n=Math.cos(t),r=Math.sin(t),a=r>=0?c*r:l*r;f.push(d.clone().addScaledVector(i,n*s).addScaledVector(o,a).toArray())}return f}function Hp(e,t){let n=e,r=n*.267,i=[],a=[];i.push(J(X(1,28,18),{pos:[r,.454,.56],scale:[.037,.0225,.052],rot:[.2,0,n*.05]}),J(new B(.03,.035,.085,20,2),{pos:[r,.45,.512],rot:[Math.PI/2,0,0]})),[-.0265,-.009,.009,.0265].forEach((e,t)=>{let o=r+e,s=t===1||t===2?.004:0,c=[[o,.449,.588],[o+n*e*.07,.456,.611+s],[o,.44,.635+s],[o,.413,.634+s],[o,.396,.613+s]];Cp(i,c,.0104,.0046,9,16),a.push(J(X(1,12,8),{pos:[o,.397,.619+s],scale:[.0062,.0026,.0082],rot:[-.55,0,0]}))}),Cp(i,[[r-n*.028,.462,.553],[r-n*.043,.452,.573],[r-n*.047,.43,.595],[r-n*.034,.408,.607],[r-n*.02,.403,.6]],.0122,.0065,9,16),a.push(J(X(1,12,8),{pos:[r-n*.022,.403,.605],scale:[.0075,.0027,.0085],rot:[-.3,n*.5,0]}));let o=uf(`emperorHand`);return o.add(Z(q(i),t.skin,{name:`handSkin`})),o.add(Z(q(a),t.nail,{name:`fingernails`,cast:!1})),o}function Up(e,t){let n=xp(t.blackBrocade),r=xp(t.redBrocadeDark);n.sheen=.14,n.sheenRoughness=.7,n.sheenColor.set(5915948),n.roughness=.68,n.envMapIntensity=.5,r.sheen=.18,r.sheenColor.set(7228474),r.roughness=.72,r.envMapIntensity=.4;let i={};for(let a of[-1,1]){let o=Q(a*.215,.56,-.01),s=new ni;s.name=a<0?`sleeveLeft`:`sleeveRight`,s.position.copy(o);let c=new ni;c.position.copy(o.clone().negate()),s.add(c),e.add(s),c.add(Z(Bp(a),n,{name:`wideSleeve`})),c.add(Z(Bp(a,{inner:!0}),r,{name:`sleeveLining`,cast:!1}));let l=cf(Vp(a,1),{radius:.0095,radialSegments:7,tubularSegments:48,closed:!0});c.add(Z(l,t.gold,{name:`sleeveCuff`})),c.add(Hp(a,t)),i[a<0?`left`:`right`]={pivot:s,rig:c,shoulder:o}}return i}function Wp({start:e=.62,length:t=.55,yTop:n=.34,w0:r=.205,w1:i=.45,d0:a=.165,d1:o=.4,phase:s=0,folds:c=.055}){return sf(68,26,(l,u)=>{let d=e+l*(H-2*e),f=u**.9,p=cu(r,i,f),m=cu(a,o,f),h=1+c*u**1.35*Math.sin(d*12+s)+.02*Math.sin(d*5-u*3),g=n-u*t-.018*Math.sin(d*9+s)*u*u;return[Math.sin(d)*p*h,g,Math.cos(d)*m*h]})}function Gp(e,t){let n=xp(t.blackBrocade),r=xp(t.redBrocade),i=new ni;i.name=`skirtPivot`,i.position.copy(hp);let a=new ni;a.position.copy(hp.clone().negate()),i.add(a),e.add(i),a.add(Z(Wp({start:.64,length:.56,w1:.61,d1:.5,phase:0}),n,{name:`robeSkirt`})),a.add(Z(Wp({start:.66,length:.63,w1:.64,d1:.52,phase:.9,folds:.045}),r,{name:`robeUnderSkirt`}));let o=[],s=[],c=[],l=.64;for(let e=0;e<=48;e++){let t=l+e/48*(H-2*l),n=1+.055*Math.sin(t*12)+.02*Math.sin(t*5-3);s.push([Math.sin(t)*.61*n,.34-.56-.018*Math.sin(t*9),Math.cos(t)*.5*n]);let r=1+.0405*Math.sin(t*12+.9)+.02*Math.sin(t*5-3);c.push([Math.sin(t)*.64*r,-.29-.018*Math.sin(t*9+.9),Math.cos(t)*.52*r])}o.push(cf(s,{radius:.014,radialSegments:8,tubularSegments:80}),cf(c,{radius:.01,radialSegments:7,tubularSegments:80}));for(let e of[.644,H-l-.004]){let t=[];for(let n=0;n<=12;n++){let r=n/12,i=cu(.205,.61,r**.9),a=cu(.165,.5,r**.9),o=1+.055*r**1.35*Math.sin(e*12);t.push([Math.sin(e)*i*o,.34-r*.56-.015*r*r,Math.cos(e)*a*o])}o.push(cf(t,{radius:.012,radialSegments:7,tubularSegments:26}))}a.add(Z(q(o),t.antiqueGold,{name:`skirtGildedHem`}));let u=(e,t)=>{let n=1-.32*lu(.86,1,t)**2,r=(.148+.12*t)*n;return[(e-.5)*r,.325-t*.74,.168+t*.3+.034*Math.cos((e-.5)*Math.PI)-.018*Math.sin(t*Math.PI)]},d=sf(12,28,u),f=xp(t.redBrocade);a.add(Z(d,f,{name:`apronBixi`}));let p=[];for(let e of[.01,.99]){let t=[];for(let n=0;n<=14;n++)t.push(u(e,n/14));p.push(cf(t,{radius:.012,radialSegments:7,tubularSegments:28}))}let m=[];for(let e=0;e<=14;e++)m.push(u(e/14,1));p.push(cf(m,{radius:.013,radialSegments:7,tubularSegments:28}));let h=[];for(let e=2;e<=14;e++)h.push(u(.5,e/14));a.add(Z(q(p),t.gold,{name:`apronGildedEdge`}));let g=new Za({map:t._textures.roundels.dragon,transparent:!0,alphaTest:.03,roughness:.36,metalness:.72,envMapIntensity:1.1,color:0xf0cf8c,emissive:3811344,emissiveIntensity:.3,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),_=Z(new Ga(.2,.2),g,{pos:[0,.325-.4588,.402],rot:[-.38,0,0],cast:!1,receive:!1,name:`apronDragonRoundel`});_.renderOrder=3,a.add(_);let v=[],y=U(8017377);v.push(J(X(.03,16,12),{pos:[0,-.42,.5],scale:[1,.7,.85]}),J(new B(.02,.028,.05,16),{pos:[0,-.46,.5]}));let b=[];for(let e=0;e<11;e++){let t=e/11*H,n=.024;Cp(b,[[Math.cos(t)*n,-.48,.5+Math.sin(t)*n*.4],[Math.cos(t)*n*1.3,-.53,.503+Math.sin(t)*n*.5],[Math.cos(t)*n*1.5,-.585-W(y,0,.03),.506+Math.sin(t)*n*.5]],.0055,.002,5,8)}a.add(Z(q(v),t.gold,{name:`apronTasselCap`})),a.add(Z(q(b),t.threadRed,{name:`apronTassel`,cast:!1}));for(let e of[-1,1]){let n=.315,i=e*.078,o=[Q(i,n,bp(i,n)+.018),Q(i+e*.006,.16,.205),Q(i+e*.016,.01,.245),Q(i+e*.02,-.09,.263)];a.add(Z(lf(o,{width:.066,thickness:.01,normalHint:[0,.15,1],tubularSegments:26}),t.gold,{name:`sashEndGold`})),a.add(Z(lf(o.map(e=>Q(e.x,e.y,e.z+.006)),{width:.048,thickness:.01,normalHint:[0,.15,1],tubularSegments:26}),r,{name:`sashEnd`}));let s=o[o.length-1],c=[];c.push(J(new B(.012,.016,.04,12),{pos:[s.x,s.y-.02,s.z+.008]}),J(X(.016,12,8),{pos:[s.x,s.y-.002,s.z+.008]}));let l=[];for(let e=0;e<6;e++){let t=e/6*H;Cp(l,[[s.x+Math.cos(t)*.007,s.y-.035,s.z+.008],[s.x+Math.cos(t)*.012,s.y-.09,s.z+.012],[s.x+Math.cos(t)*.014,s.y-.15,s.z+.014]],.0045,.0016,5,8)}a.add(Z(q(c),t.gold,{name:`sashEndCap`})),a.add(Z(q(l),t.threadRed,{name:`sashEndTassel`,cast:!1}))}return i}function Kp(e,t){let n=new ni;n.name=`jadePendantPivot`,n.position.set(.205,.29,.075),n.rotation.z=-.08,e.add(n);let r=[],i=[],a=[],o=[],s=[],c=U(15070);r.push(J(of(.025,.007,8,20),{pos:[0,0,0],rot:[0,0,.2]}));for(let e of[{x:-.045,len:.26,phase:.3,big:!1},{x:0,len:.34,phase:0,big:!0},{x:.04,len:.23,phase:.6,big:!1}]){let t=[[0,-.02,0],[e.x*.7,-.07,.018],[e.x,-.12,.028],[e.x,-e.len*.75,.032]];i.push(cf(t,{radius:.0042,radialSegments:5,tubularSegments:16,caps:!1}));let n=-.15-e.phase*.03;a.push(J(new Ya(e.big?.04:.03,e.big?.013:.01,10,32),{pos:[e.x,n,.04],rot:[.05,-.35,0]})),r.push(J(of((e.big?.04:.03)+.012,.0038,6,24),{pos:[e.x,n,.043],rot:[.05,-.35,0]}),J(new B(.012,.012,.024,12),{pos:[e.x,n+.058,.037]}),J(new B(.011,.013,.02,12),{pos:[e.x,n-.058,.037]})),a.push(J(new B(.012,.013,.065,14),{pos:[e.x,-e.len*.73,.038]}),J(X(.016,14,10),{pos:[e.x,-e.len*.88,.04],scale:[1,1.2,.85]})),r.push(J(of(.018,.0045,6,20),{pos:[e.x,-e.len*.79,.04],rot:[Math.PI/2,0,0]})),o.push(J(X(.013,12,8),{pos:[e.x*.8,-.075,.03]})),s.push(J(X(.011,12,8),{pos:[e.x*.5,-.1,.024]}),J(X(.009,12,8),{pos:[e.x,-.21,.036]}));let l=-e.len;for(let t=0;t<6;t++){let n=t/6*H;Cp(i,[[e.x+Math.cos(n)*.008,l,.038],[e.x+Math.cos(n)*.014,l-.055,.04],[e.x+Math.cos(n)*.017,l-.13-W(c,0,.03),.041]],.0044,.0016,5,8)}r.push(J(new B(.013,.016,.04,12),{pos:[e.x,l+.022,.038]}))}return a.push(J(new Ya(.026,.01,8,24),{pos:[0,-.04,.028],rot:[.1,0,Math.PI/2]})),n.add(Z(q(r),t.gold,{name:`pendantGold`})),n.add(Z(q(i),t.threadRed,{name:`pendantCords`,cast:!1})),n.add(Z(q(a),t.jade,{name:`pendantJade`})),o.length&&n.add(Z(q(o),t.agate,{name:`pendantAgate`})),s.length&&n.add(Z(q(s),t.pearl,{name:`pendantPearl`})),n}function qp(e,t){let n=new ni;n.name=`swordPivot`,n.position.set(-.21,.3,-.01),n.rotation.set(.42,.12,-.28),e.add(n);let r=[],i=[],a=[],o=[];r.push(J(Y(.055,.84,.026,.022,3),{pos:[0,-.44,0]}),J(X(1,16,10),{pos:[0,-.86,0],scale:[.03,.06,.016]}));for(let e of[-.1,-.3,-.5,-.7,-.82])i.push(J(Y(.066,.026,.036,.012,2),{pos:[0,e,0]}),J(Y(.072,.012,.04,.006,2),{pos:[0,e+.014,0]}));i.push(J(Y(.074,.05,.036,.015,2),{pos:[0,-.01,0]})),i.push(J(Y(.16,.028,.04,.012,3),{pos:[0,.02,0]}),J(X(.026,14,10),{pos:[.082,.02,0],scale:[1,.8,.8]}),J(X(.026,14,10),{pos:[-.082,.02,0],scale:[1,.8,.8]})),a.push(J(new B(.019,.022,.13,16,2),{pos:[0,.1,0]}));for(let e=0;e<7;e++)o.push(J(of(.024,.0065,6,20),{pos:[0,.045+e*.019,0],rot:[Math.PI/2,0,0]}));i.push(J(Y(.06,.03,.035,.012,2),{pos:[0,.175,0]})),a.push(J(X(.032,20,14),{pos:[0,.205,0],scale:[1,1.08,.82]}));for(let e=0;e<8;e++){let t=e/8*H;Cp(o,[[Math.cos(t)*.012,.185,.035+Math.sin(t)*.008],[Math.cos(t)*.022,.12,.05+Math.sin(t)*.012],[Math.cos(t)*.028,.04,.06+Math.sin(t)*.012]],.0055,.0018,5,8)}return i.push(J(X(.022,14,10),{pos:[0,.19,.032]})),n.add(Z(q(r),t.blackLacquer,{name:`scabbard`})),n.add(Z(q(i),t.gold,{name:`swordGold`})),n.add(Z(q(a),t.jade,{name:`swordJade`})),n.add(Z(q(o),t.threadRed,{name:`swordTassel`,cast:!1})),n}function Jp(e,t){let n=uf(`legs`),r=xp(t.redBrocadeDark);for(let e of[-1,1]){let i=cf([[e*.12,.08,0],[e*.26,.055,.13],[e*.36,.03,.21],[e*.45,-.16,.2],[e*.5,-.32,.19]],{radiusFn:e=>cu(.115,.07,e**.9),radialSegments:14,tubularSegments:26});n.add(Z(i,r,{name:`trouserLeg`})),n.add(Z(J(X(.085,18,12),{pos:[e*.37,.03,.215],scale:[.95,.85,.75]}),r,{name:`kneeFold`}));let a=uf(`imperialBoot`);a.position.set(e*.53,-.33,.19),a.rotation.set(-.12,e*.28,e*.03);let o=[],s=[],c=[];o.push(J(new B(.066,.058,.22,22,2),{pos:[0,-.11,0]}),J(X(1,22,16),{pos:[0,-.24,.07],scale:[.064,.056,.12]}),J(X(1,18,12),{pos:[0,-.25,.15],scale:[.052,.042,.075]}),J(X(1,16,10),{pos:[0,-.208,.205],scale:[.036,.033,.05]})),s.push(J(X(1,18,12),{pos:[0,-.2,.22],scale:[.036,.034,.05],rot:[-.4,0,0]}),J(Y(.115,.022,.27,.012,2),{pos:[0,-.289,.075]})),s.push(J(of(.068,.011,8,26),{pos:[0,0,0],rot:[Math.PI/2,0,0]}),J(of(.063,.009,8,24),{pos:[0,-.13,0],rot:[Math.PI/2,0,0]})),c.push(J(new B(.069,.067,.03,22,1,!0),{pos:[0,-.014,0]})),a.add(Z(q(o),t.leather,{name:`bootLeather`})),a.add(Z(q(s),t.gold,{name:`bootGilding`})),a.add(Z(q(c),r,{name:`bootCuff`,cast:!1})),n.add(a)}return e.add(n),n}function Yp(e){let t=e,n=new Qa({color:0xdcb7a1,roughness:.32,clearcoat:.55,clearcoatRoughness:.15,envMapIntensity:.8}),r=t.skin.clone();r.color.set(0xa6755f),r.roughness=.62;let i=t.skin.clone();i.color.set(8149065),i.roughness=.6,t.nail=n,t.earInner=r,t.eyeShadow=i;let a=uf(`qinShiHuang`),o=new ni;o.name=`upperBodyPivot`,o.position.copy(mp),a.add(o);let s=new ni;s.name=`upperBodyRig`,s.position.copy(mp.clone().negate()),o.add(s),Lp(s,t);let c=new ni;c.name=`headPivot`,c.position.copy(pp),s.add(c);let l=new ni;l.name=`faceRoot`,l.position.copy(fp.clone().sub(pp)),c.add(l);let u=new Pr(Tp(),t.skinHead);u.name=`sculptedFace`,u.castShadow=!0,u.receiveShadow=!0,l.add(u),Ap(l,t),jp(l,t),Mp(l,t),Np(l,t),Pp(l,t);let d=Fp(l,t),f=Ip(l,t),p=Up(s,t),m=Gp(s,t),h=Kp(s,t),g=qp(s,t);return Jp(a,t),a.traverse(e=>{e.isMesh&&(e.castShadow=e.castShadow!==!1,e.receiveShadow=e.receiveShadow!==!1)}),{root:a,upperPivot:o,upperRig:s,headPivot:c,faceRoot:l,beardPivot:d,tassels:f,sleeves:p,skirtPivot:m,pendantPivot:h,swordPivot:g,anchors:{head:fp.clone(),chest:new R(0,.43,.19),handLeft:new R(.267,gp,_p),handRight:new R(-.267,gp,_p)}}}var Xp=`
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vWorld;
  void main() {
    vUv = uv;
    vec4 world = modelMatrix * vec4(position, 1.0);
    vWorld = world.xyz;
    vNormal = normalize(mat3(modelMatrix) * normal);
    vViewDir = normalize(cameraPosition - world.xyz);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Zp=`
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uTime;
  uniform float uSeed;
  varying vec2 vUv;
  varying vec3 vNormal;
  varying vec3 vViewDir;
  varying vec3 vWorld;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  void main() {
    // Soft cylindrical falloff: brightest looking through the middle of the volume.
    float facing = abs(dot(normalize(vNormal), normalize(vViewDir)));
    float body = pow(clamp(facing, 0.0, 1.0), 1.45);
    // Fade at both ends, strongest near the source (uv.y = 1).
    float along = smoothstep(0.0, 0.62, vUv.y) * (1.0 - smoothstep(0.9, 1.0, vUv.y));
    // Dust noise drifting slowly through the beam.
    float n = noise(vUv * vec2(6.0, 3.0) + vec2(uSeed * 4.0, uTime * 0.045));
    float dust = 0.72 + 0.28 * n;
    float alpha = uOpacity * body * along * dust;
    gl_FragColor = vec4(uColor * alpha, alpha);
  }
`;function Qp(e,{from:t,to:n,radiusFrom:r,radiusTo:i,color:a=0xd7e7da,opacity:o=.14,seed:s=0,time:c,renderOrder:l=8}){let u=new R(...t),d=new R(...n).clone().sub(u),f=d.length();d.normalize();let p=new Pr(new B(r,i,f,56,24,!0),new Gr({uniforms:{uColor:{value:new z(a)},uOpacity:{value:o},uTime:c,uSeed:{value:s}},vertexShader:Xp,fragmentShader:Zp,transparent:!0,depthWrite:!1,blending:2,side:2,toneMapped:!0}));return p.position.copy(u).addScaledVector(d,f/2),p.quaternion.setFromUnitVectors(new R(0,1,0),d),p.renderOrder=l,p.matrixAutoUpdate=!1,p.updateMatrix(),p.userData.noAO=!0,p.userData.noPT=!0,p.frustumCulled=!1,e.add(p),p}var $p=`
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aSeed;
  attribute float aSize;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float t = uTime;
    p.x += sin(t * 0.11 + aSeed.x * 6.283) * 0.65 + sin(t * 0.31 + aSeed.y * 7.1) * 0.16;
    p.y += sin(t * 0.15 + aSeed.z * 6.283) * 0.32 + mod(t * 0.018 + aSeed.w, 1.0) * 0.2;
    p.z += cos(t * 0.09 + aSeed.w * 6.283) * 0.5;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float twinkle = 0.55 + 0.45 * sin(t * 0.8 + aSeed.x * 29.0);
    gl_PointSize = aSize * uScale / max(0.8, -mv.z) * (0.72 + 0.4 * twinkle);
    vAlpha = 0.35 + 0.55 * twinkle;
  }
`,em=`
  uniform sampler2D uMap;
  uniform vec3 uColor;
  varying float vAlpha;
  void main() {
    vec4 t = texture2D(uMap, gl_PointCoord);
    float a = t.a * vAlpha;
    gl_FragColor = vec4(uColor * t.rgb * a, a);
  }
`,tm=`
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aSeed;
  attribute float aSize;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    float t = uTime;
    p.x += sin(t * 1.7 + aSeed.x * 6.283) * 0.08 * aSeed.y;
    p.y += 0.12 + 0.22 * aSeed.z + 0.07 * sin(t * 2.3 + aSeed.y * 9.0);
    p.z += cos(t * 1.3 + aSeed.x * 5.0) * 0.06;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float flick = 0.7 + 0.3 * sin(t * 8.0 + aSeed.x * 40.0) * sin(t * 3.1 + aSeed.w * 17.0);
    gl_PointSize = aSize * uScale / max(0.8, -mv.z) * (0.8 + 0.3 * flick);
    vAlpha = 0.55 + 0.45 * flick;
  }
`,nm=`
  uniform float uTime;
  uniform float uScale;
  attribute vec4 aSeed;
  attribute float aLifetime;
  attribute float aSize;
  varying float vAlpha;
  void main() {
    float age = fract(uTime / aLifetime + aSeed.x);
    vec3 p = position;
    p.y += age * (1.6 + aSeed.y * 1.4);
    p.x += sin(age * 4.5 + aSeed.z * 6.283) * (0.12 + age * 0.32) + aSeed.w * 0.25;
    p.z += cos(age * 3.7 + aSeed.w * 6.283) * (0.1 + age * 0.22);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    float grow = 0.4 + age * 1.5;
    gl_PointSize = aSize * grow * uScale / max(0.8, -mv.z);
    float fade = sin(age * 3.14159);
    vAlpha = pow(max(fade, 0.0), 1.25) * (1.0 - age * 0.45);
  }
`,rm=`
  uniform sampler2D uMap;
  uniform vec3 uColor;
  uniform float uOpacity;
  varying float vAlpha;
  void main() {
    vec4 t = texture2D(uMap, gl_PointCoord);
    float a = t.a * vAlpha * uOpacity;
    gl_FragColor = vec4(uColor * t.rgb, a);
  }
`;function im(e,t,n=640){let r=U(53335),i=new Float32Array(n*3),a=new Float32Array(n*4),o=new Float32Array(n);for(let e=0;e<n;e++){i[e*3]=W(r,-7.6,7.6),i[e*3+1]=W(r,.35,7.8),i[e*3+2]=W(r,-6.6,7.2);for(let t=0;t<4;t++)a[e*4+t]=r();o[e]=W(r,.03,.085)+(r()>.92?.06:0)}let s=new Sr;s.setAttribute(`position`,new dr(i,3)),s.setAttribute(`aSeed`,new dr(a,4)),s.setAttribute(`aSize`,new dr(o,1));let c=new xi(s,new Gr({uniforms:{uTime:t,uScale:{value:600},uMap:{value:e.sprites.dust},uColor:{value:new z(0xffe7c2)}},vertexShader:$p,fragmentShader:em,transparent:!0,depthWrite:!1,blending:2,toneMapped:!0}));return c.frustumCulled=!1,c.name=`floatingDust`,c.userData.noAO=!0,c.userData.noPT=!0,c.renderOrder=9,c}function am(e,t){let n=U(59838),r=e.length*7,i=new Float32Array(r*3),a=new Float32Array(r*4),o=new Float32Array(r),s=0;for(let t of e)for(let e=0;e<7;e++){i[s*3]=t.x+W(n,-.2,.2),i[s*3+1]=t.y+W(n,-.04,.1),i[s*3+2]=t.z+W(n,-.2,.2);for(let e=0;e<4;e++)a[s*4+e]=n();o[s]=W(n,.1,.28)*(t.scale??1),s++}let c=new Sr;c.setAttribute(`position`,new dr(i,3)),c.setAttribute(`aSeed`,new dr(a,4)),c.setAttribute(`aSize`,new dr(o,1));let l=new Gr({uniforms:{uTime:t,uScale:{value:600},uMap:{value:e.texture}},vertexShader:tm,fragmentShader:em,transparent:!0,depthWrite:!1,blending:2});l.uniforms.uColor={value:new z(0xffb36b)};let u=new xi(c,l);return u.frustumCulled=!1,u.name=`emberGlow`,u.userData.noAO=!0,u.userData.noPT=!0,u.renderOrder=10,u}function om(e,t,n){let r=U(21262),i=e.length*26,a=new Float32Array(i*3),o=new Float32Array(i*4),s=new Float32Array(i),c=new Float32Array(i),l=0;for(let t of e){let e=t.position.x,n=t.position.y,i=t.position.z;for(let u=0;u<26;u++)a[l*3]=e+W(r,-.06,.06),a[l*3+1]=n+W(r,-.05,.1),a[l*3+2]=i+W(r,-.06,.06),o[l*4]=u/26+W(r,-.02,.02),o[l*4+1]=r(),o[l*4+2]=r(),o[l*4+3]=r(),s[l]=W(r,5.5,10.5),c[l]=W(r,.55,1.05)*(t.scale??1),l++}let u=new Sr;u.setAttribute(`position`,new dr(a,3)),u.setAttribute(`aSeed`,new dr(o,4)),u.setAttribute(`aLifetime`,new dr(s,1)),u.setAttribute(`aSize`,new dr(c,1));let d=new xi(u,new Gr({uniforms:{uTime:t,uScale:{value:600},uMap:{value:n},uColor:{value:new z(0xb8c9c1)},uOpacity:{value:.22}},vertexShader:nm,fragmentShader:rm,transparent:!0,depthWrite:!1,blending:1}));return d.frustumCulled=!1,d.name=`incenseSmoke`,d.userData.noAO=!0,d.userData.noPT=!0,d.renderOrder=11,d}function sm({scene:e,textures:t,palace:n,renderer:r,width:i,height:a,dpr:o=1}){let s=uf(`dreamAtmosphere`);e.add(s);let c={value:0},l=[...n.smokeSources||[],{position:new R(0,.88,.1),rate:1.5,scale:.8}];for(let e of[{from:[0,4.2,-7],to:[0,.5,2],rFrom:3.05,rTo:2.15,color:0xd9ead9,opacity:.135,seed:1},{from:[-.8,4.4,-7],to:[-1.9,.7,3.4],rFrom:2,rTo:1.5,color:0xc9e3d5,opacity:.075,seed:2},{from:[.8,4.1,-7],to:[2.2,.5,2.8],rFrom:1.9,rTo:1.4,color:0xd5e0c7,opacity:.07,seed:3},{from:[-8.9,5.2,-3.8],to:[-2.2,.4,-2],rFrom:1.15,rTo:1.85,color:9226694,opacity:.075,seed:4},{from:[8.9,5.2,-.4],to:[2.4,.4,.2],rFrom:1.1,rTo:1.75,color:9226694,opacity:.065,seed:5},{from:[-8.9,5,3.4],to:[-2.4,.5,3.8],rFrom:.95,rTo:1.5,color:8831165,opacity:.045,seed:6}])Qp(s,{...e,time:c});let u=im(t,c,680);s.add(u);let d=[...(n.lightCandidates||[]).filter(e=>e.kind===`embers`||e.kind===`brazier`).map(e=>({x:e.position.x,y:e.position.y-.2,z:e.position.z,scale:e.kind===`brazier`?1:.8}))],f=null;d.length&&(f=am(d,c),f.material.uniforms.uMap.value=t.sprites.dust,s.add(f));let p=null;l.length&&(p=om(l,c,t.sprites.smoke),s.add(p));let m=[];s.traverse(e=>{e.isPoints&&e.material&&e.material.uniforms&&e.material.uniforms.uScale&&m.push(e.material)});function h(e,t,n){for(let e of m)e.uniforms.uScale.value=t*n*.5}h(i,a,o);function g(e,t){c.value=e}function _(e){s.visible=e}return{root:s,update:g,resize:h,setVisible:_,time:c,dust:u,smoke:p,embers:f,pointMaterials:m}}function cm({scene:e,palace:t,textures:n}){let r=uf(`flameCards`);e.add(r);let i=(t.lightCandidates||[]).filter(e=>e.kind===`embers`||e.kind===`brazier`);if(!i.length)return{root:r,update(){},setVisible(){}};let a=i.length*3,o=new Float32Array(a*3),s=new Float32Array(a*3),c=new Float32Array(a),l=U(61859),u=0;for(let e of i){let t=e.kind===`brazier`?1:.72;for(let n=0;n<3;n++)o[u*3]=e.position.x+(n-1)*.11*t,o[u*3+1]=e.position.y+(n===1?.2:.05)*t,o[u*3+2]=e.position.z+(n-1)*.07,s[u*3]=n/3+W(l,-.1,.1),s[u*3+1]=l(),s[u*3+2]=l(),c[u]=(n===1?.62:.4)*t,u++}let d=new Sr;d.setAttribute(`position`,new dr(o,3)),d.setAttribute(`aSeed`,new dr(s,3)),d.setAttribute(`aSize`,new dr(c,1));let f=new Gr({uniforms:{uTime:{value:0},uScale:{value:600},uMap:{value:n.moonGlow}},vertexShader:`
      uniform float uTime;
      uniform float uScale;
      attribute vec3 aSeed;
      attribute float aSize;
      varying float vAlpha;
      void main() {
        float flick = 0.65 + 0.35 * sin(uTime * 9.0 + aSeed.x * 30.0) * sin(uTime * 2.7 + aSeed.y * 13.0);
        vec3 p = position;
        p.y += (0.06 + 0.1 * flick) * aSeed.y;
        p.x += sin(uTime * 3.4 + aSeed.z * 8.0) * 0.025;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        gl_PointSize = aSize * (0.85 + 0.2 * flick) * uScale / max(0.8, -mv.z);
        vAlpha = 0.55 + 0.35 * flick;
      }
    `,fragmentShader:`
      uniform sampler2D uMap;
      varying float vAlpha;
      void main() {
        vec4 t = texture2D(uMap, gl_PointCoord);
        vec3 col = mix(vec3(1.0, 0.22, 0.04), vec3(1.0, 0.86, 0.42), t.a);
        gl_FragColor = vec4(col * t.a * vAlpha, t.a * vAlpha);
      }
    `,transparent:!0,depthWrite:!1,blending:2,toneMapped:!0}),p=new xi(d,f);p.frustumCulled=!1,p.renderOrder=12,p.userData.noAO=!0,p.userData.noPT=!0,p.name=`flameGlow`,r.add(p);let m=f.uniforms.uTime;return{root:r,update(e){m.value=e},resize(e,t,n){f.uniforms.uScale.value=t*n*.5},setVisible(e){r.visible=e}}}var lm={wide:{label:`全景`,position:[0,2.78,6.35],target:[0,2.24,.16],fov:38},throne:{label:`御座`,position:[1.6,3.05,4.7],target:[0,2.35,.05],fov:36},face:{label:`御颜`,position:[.78,3.52,2.15],target:[0,3.36,-.3],fov:27},gate:{label:`月门`,position:[4.65,2.3,5.45],target:[0,2.65,-1.3],fov:40},robe:{label:`侧影`,position:[4.1,3.12,1.7],target:[0,2.52,-.12],fov:35}},um=class{constructor({camera:e,domElement:t,presets:n=lm,initial:r=`wide`,reducedMotion:i=!1,onChange:a=null}){this.camera=e,this.dom=t,this.presets=n,this.reducedMotion=i,this.onChange=a,this.activePreset=r,this.lastPreset=r,this.enabled=!0,this.target=new R,this.theta=0,this.elev=.08,this.radius=8,this.fov=37,this.goal={target:new R,theta:0,elev:.08,radius:8,fov:37},this.pointers=new Map,this.pinchDistance=0,this.dragging=!1,this._userInteracted=!1,this._bind(),this.setPreset(r,!0)}_bind(){let e=this.dom;this._onPointerDown=t=>{if(this.enabled&&(t.pointerType!==`mouse`||t.button===0)){this.pointers.set(t.pointerId,{x:t.clientX,y:t.clientY});try{e.setPointerCapture(t.pointerId)}catch{}if(this.dragging=!0,e.classList.add(`is-dragging`),this._userInteracted=!0,this.pointers.size===2){let[e,t]=[...this.pointers.values()];this.pinchDistance=Math.hypot(e.x-t.x,e.y-t.y)}}},this._onPointerMove=e=>{if(!this.enabled)return;let t=this.pointers.get(e.pointerId);if(!t)return;let n=e.clientX-t.x,r=e.clientY-t.y;if(t.x=e.clientX,t.y=e.clientY,this.pointers.size===1)this.orbit(n,r);else if(this.pointers.size===2){let[e,t]=[...this.pointers.values()],n=Math.hypot(e.x-t.x,e.y-t.y);if(this.pinchDistance>0){let e=n/this.pinchDistance;this.goal.radius=Rf(this.goal.radius/e,1.8,15),this._markUser()}this.pinchDistance=n}},this._onPointerUp=t=>{this.pointers.delete(t.pointerId),this.pointers.size<2&&(this.pinchDistance=0),this.pointers.size===0&&(this.dragging=!1,e.classList.remove(`is-dragging`))},this._onWheel=e=>{this.enabled&&(e.preventDefault(),this.zoom(e.deltaY))},this._onDblClick=()=>{this.enabled&&this.reset()},e.addEventListener(`pointerdown`,this._onPointerDown),e.addEventListener(`pointermove`,this._onPointerMove),e.addEventListener(`pointerup`,this._onPointerUp),e.addEventListener(`pointercancel`,this._onPointerUp),e.addEventListener(`wheel`,this._onWheel,{passive:!1}),e.addEventListener(`dblclick`,this._onDblClick),e.addEventListener(`contextmenu`,e=>e.preventDefault())}_markUser(){this.activePreset!==null&&(this.activePreset=null,this.onChange&&this.onChange(null))}orbit(e,t){this.goal.theta-=e*.0046,this.goal.elev=Rf(this.goal.elev+t*.0036,-.12,1.12),this._markUser()}zoom(e){this.goal.radius=Rf(this.goal.radius*Math.exp(e*85e-5),1.8,15),this._markUser()}setEnabled(e){this.enabled=e,this.dom.classList.toggle(`is-locked`,!e),e||(this.pointers.clear(),this.dragging=!1,this.dom.classList.remove(`is-dragging`))}setPreset(e,t=!1){let n=this.presets[e];if(!n)return;this.activePreset=e,this.lastPreset=e,this.goal.target.fromArray(n.target);let r=new R().fromArray(n.position).sub(this.goal.target);this.goal.radius=r.length(),this.goal.theta=Math.atan2(r.x,r.z),this.goal.elev=Math.asin(Rf(r.y/this.goal.radius,-1,1)),this.goal.fov=n.fov,t&&(this.target.copy(this.goal.target),this.theta=this.goal.theta,this.elev=this.goal.elev,this.radius=this.goal.radius,this.fov=this.goal.fov,this._apply()),this.onChange&&this.onChange(e,n.label)}reset(){this.setPreset(this.lastPreset||`wide`,!1)}snap(){this.target.copy(this.goal.target),this.theta=this.goal.theta,this.elev=this.goal.elev,this.radius=this.goal.radius,this.fov=this.goal.fov,this._apply()}_apply(){let{camera:e}=this,t=Math.cos(this.elev);e.position.set(this.target.x+Math.sin(this.theta)*t*this.radius,this.target.y+Math.sin(this.elev)*this.radius,this.target.z+Math.cos(this.theta)*t*this.radius),e.fov=this.fov,e.updateProjectionMatrix(),e.lookAt(this.target),e.updateMatrixWorld()}update(e,t){1-Math.exp(-4.4*Math.min(e,.08)),this.target.x=Vf(this.target.x,this.goal.target.x,4.4,e),this.target.y=Vf(this.target.y,this.goal.target.y,4.4,e),this.target.z=Vf(this.target.z,this.goal.target.z,4.4,e),this.theta=Vf(this.theta,this.goal.theta,4.4,e),this.elev=Vf(this.elev,this.goal.elev,4.4,e),this.radius=Vf(this.radius,this.goal.radius,3.6,e),this.fov=Vf(this.fov,this.goal.fov,3.6,e);let n=0,r=0,i=0,a=0;this.reducedMotion||(n=Math.sin(t*.07)*.004+Math.sin(t*.23+1.3)*.0012,r=Math.sin(t*.11+.7)*.0022,i=Math.sin(t*.06+2.1)*.055,a=Math.sin(t*.09+.4)*.012);let o=this.theta+n,s=this.elev+r,c=Rf((1.2-(this.camera.aspect||16/9))/.7,0,1),l=(this.radius+i)*(1+.36*c),u=Rf(this.fov+9.5*c,22,62),d=Math.cos(s),f=this.target.x,p=this.target.y+a,m=this.target.z;this.camera.position.set(f+Math.sin(o)*d*l,p+Math.sin(s)*l,m+Math.cos(o)*d*l),this.camera.fov=u,this.camera.updateProjectionMatrix(),this.camera.lookAt(f,p,m),this.camera.updateMatrixWorld()}},dm=3840/132;function fm(e){return 440*2**((e-69)/12)}var pm={F:{root:41,fifth:48,arp:[65,72,77,84,81,77,72,77],voicing:[53,60,65,69]},Dm:{root:38,fifth:45,arp:[62,69,74,77,81,77,74,69],voicing:[50,57,62,65]},Bb:{root:34,fifth:41,arp:[58,65,70,74,77,74,70,65],voicing:[46,53,58,62]},C:{root:36,fifth:43,arp:[60,67,72,76,79,76,72,67],voicing:[48,55,60,64]}},mm=[`F`,`Dm`,`Bb`,`F`,`F`,`Dm`,`Bb`,`C`,`Bb`,`F`,`C`,`F`,`Bb`,`Dm`,`C`,`F`],hm=[[[77,.5],[79,.5],[81,1],[84,.5],[81,.5],[79,1]],[[77,.5],[81,.5],[79,.5],[77,.5],[74,1],[72,1]],[[74,.5],[77,.5],[79,.5],[81,.5],[84,1],[81,.5],[79,.5]],[[77,.5],[79,.5],[81,.5],[79,.5],[77,2]],[[81,.5],[84,.5],[86,1],[84,.5],[81,.5],[79,1]],[[77,.5],[79,.5],[81,.5],[84,.5],[81,.5],[79,.5],[77,.5],[74,.5]],[[72,.5],[74,.5],[77,.5],[79,.5],[81,1],[84,1]],[[81,.5],[79,.5],[77,.5],[74,.5],[72,2]],[[84,.5],[84,.25],[86,.25],[84,.5],[81,.5],[77,1],[79,.5],[81,.5]],[[84,.5],[81,.5],[79,.5],[77,.5],[79,1],[81,1]],[[86,.5],[84,.5],[81,.5],[79,.5],[77,.5],[79,.5],[89,.5],[84,.5]],[[77,.5],[74,.5],[72,.5],[74,.5],[77,2]],[[84,.5],[84,.25],[86,.25],[84,.5],[81,.5],[77,1],[79,.5],[81,.5]],[[81,.5],[84,.5],[86,.5],[84,.5],[81,1],[84,1]],[[86,.5],[84,.5],[81,.5],[79,.5],[77,.5],[81,.5],[84,1]],[[81,.5],[79,.5],[77,1],[72,2]]],gm=[84,86,89,91,93,96];function _m(){if(hm.length!==16||mm.length!==16)throw Error(`score: expected 16 bars`);hm.forEach((e,t)=>{let n=e.reduce((e,[,t])=>e+t,0);if(Math.abs(n-4)>1e-9)throw Error(`score: bar ${t+1} sums to ${n} beats`)})}function vm(){_m();let e=[],t=(t,n,r,i,a)=>{e.push({beat:t,seconds:t*.45454545454545453,duration:n,midi:r,voice:i,velocity:a})};for(let e=0;e<hm.length;e++){let n=e*4,r=pm[mm[e]],i=hm[e],a=0,o=0;for(let[r,s]of i){let i=n+a;t(i,s,r,`piano`,a===0?.88:a%1==0?.8:.72),(o%3==0||s>=1&&r>=77)&&!(e>=12&&o%2==1)&&r+12<=98&&t(i,Math.max(.2,s*1.15),r+12,`bell`,.26),a+=s,o++}for(let i=0;i<8;i++){let a=r.arp[i]+(e%4==3&&i>=6?12:0),o=.2+(i%2==0?.08:0)+(e>=8?.03:0);t(n+i*.5,.42,a,`xylo`,o)}t(n,.86,r.root,`bass`,.6),t(n+1.5,.42,r.root+7,`bass`,.4),t(n+2,.8,r.root+12,`bass`,.5),t(n+3.5,.36,r.fifth,`bass`,.36);for(let e of[1,3])for(let i of r.voicing)t(n+e,.38,i,`organ`,.15);for(let e=0;e<8;e++){let r=e%2==1;t(n+e*.5,.16,84,`shaker`,r?.12:.07)}}for(let e of[7,15]){let n=e*4+3;gm.forEach((e,r)=>{t(n+r*.125,.22,e,`sparkle`,.22+r*.015)})}return e.sort((e,t)=>e.beat-t.beat||e.voice.localeCompare(t.voice)||e.midi-t.midi),{bpm:132,loopBeats:64,bars:16,duration:dm,chords:[...mm],events:e}}var ym=class{constructor(){this.ctx=null,this.graph=null,this.playing=!1,this.interval=null,this.loop=vm(),this.activeSources=new Set,this.loopIndex=0,this.musicTime0=0,this.nextLoopStart=0,this.masterTarget=1.08,this.lastError=null,this._tick=this._tick.bind(this)}get supported(){return typeof window<`u`&&!!(window.AudioContext||window.webkitAudioContext)}get isPlaying(){return this.playing}get beat(){return!this.ctx||!this.playing?null:this.ctx.currentTime-this.musicTime0}async start(e=0){if(!this.supported)throw Error(`Web Audio is not available in this browser`);if(!this.playing)try{if(!this.ctx){let e=window.AudioContext||window.webkitAudioContext;this.ctx=new e({latencyHint:`interactive`})}this.ctx.state===`suspended`&&await this.ctx.resume(),this._buildGraph(),this._buildNoise(),this.playing=!0,this.lastError=null;let t=this.ctx.currentTime,n=(e%dm+dm)%dm;this.musicTime0=t+.08-n;let r=Math.max(0,Math.floor((t+.04-this.musicTime0)/dm));this.loopIndex=r,this.nextLoopStart=this.musicTime0+r*dm;let i=this.graph.master.gain;i.cancelScheduledValues(t),i.setValueAtTime(1e-4,t),i.exponentialRampToValueAtTime(this.masterTarget,t+.35),this._tick(),this.interval=setInterval(this._tick,90)}catch(e){throw this.lastError=e,this.playing=!1,e}}stop(){if(!this.playing&&!this.ctx||(this.playing=!1,this.interval&&=(clearInterval(this.interval),null),!this.ctx))return;let e=this.ctx.currentTime;if(this.graph){let t=this.graph.master.gain;t.cancelScheduledValues(e),t.setValueAtTime(t.value||this.masterTarget,e),t.exponentialRampToValueAtTime(1e-4,e+.16)}for(let t of this.activeSources)try{t.stop(e+.18)}catch{}this.activeSources.clear();let t=this.graph,n=this.ctx;setTimeout(()=>{if(!this.playing){if(t)try{t.master.disconnect(),t.analyser.disconnect()}catch{}this.graph=null,n.state===`running`&&n.suspend().catch(()=>{})}},260)}async toggle(e=0){return this.playing?(this.stop(),!1):(await this.start(e),!0)}getLevel(){if(!this.ctx||!this.graph||!this.playing)return 0;let e=new Uint8Array(this.graph.analyser.fftSize);this.graph.analyser.getByteTimeDomainData(e);let t=0;for(let n=0;n<e.length;n++){let r=(e[n]-128)/128;t+=r*r}return Math.sqrt(t/e.length)}_buildNoise(){let e=this.ctx;if(this.noiseBuffer)return;let t=Math.floor(e.sampleRate*1.2),n=e.createBuffer(1,t,e.sampleRate),r=n.getChannelData(0),i=19088743;for(let e=0;e<t;e++)i=Math.imul(i,1664525)+0x3c6ef35f|0,r[e]=i/0x80000000*.7;this.noiseBuffer=n}_buildGraph(){let e=this.ctx,t=e.createGain();t.gain.value=1e-4,t.connect(e.destination);let n=e.createAnalyser();n.fftSize=256,n.smoothingTimeConstant=.6,t.connect(n);let r=e.createBiquadFilter();r.type=`highpass`,r.frequency.value=130;let i=e.createBiquadFilter();i.type=`lowpass`,i.frequency.value=4200,i.Q.value=.6;let a=e.createBiquadFilter();a.type=`peaking`,a.frequency.value=2400,a.Q.value=.9,a.gain.value=3.5;let o=e.createWaveShaper(),s=1024,c=new Float32Array(s);for(let e=0;e<s;e++){let t=e/1023*2-1;c[e]=Math.tanh(t*1.55)*.92}o.curve=c,o.oversample=`2x`;let l=e.createDynamicsCompressor();l.threshold.value=-18,l.knee.value=18,l.ratio.value=3.2,l.attack.value=.006,l.release.value=.22;let u=e.createGain();u.gain.value=.9,u.connect(r),r.connect(i),i.connect(a),a.connect(o),o.connect(l),l.connect(t);let d=e.createDelay(.35);d.delayTime.value=.105;let f=e.createGain();f.gain.value=.17;let p=e.createGain();p.gain.value=.14;let m=e.createBiquadFilter();m.type=`lowpass`,m.frequency.value=2400,u.connect(d),d.connect(m),m.connect(f),f.connect(d),m.connect(p),p.connect(o);let h=e.createOscillator();h.frequency.value=.72;let g=e.createGain();g.gain.value=.0018,h.connect(g),g.connect(d.delayTime),h.start();let _=e.createBufferSource();this._buildNoise(),_.buffer=this.noiseBuffer,_.loop=!0;let v=e.createBiquadFilter();v.type=`bandpass`,v.frequency.value=3100,v.Q.value=.5;let y=e.createGain();y.gain.value=.0125,_.connect(v),v.connect(y),y.connect(o),_.start();let b=e.createOscillator();b.type=`sine`,b.frequency.value=50;let x=e.createGain();x.gain.value=.012,b.connect(x),x.connect(o),b.start(),this.graph={master:t,analyser:n,bus:u,shaper:o,delay:d,hissSrc:_,hum:b,lfo:h,noiseBuffer:this.noiseBuffer}}_tick(){if(!this.playing||!this.ctx||!this.graph)return;let e=this.ctx,t=e.currentTime+.55,n=0;for(;this.nextLoopStart<t&&n<4;){let r=e.currentTime+.018;for(let e of this.loop.events){let n=this.nextLoopStart+e.seconds;n<r||n>t+.9||this._playEvent(e,n)}this.nextLoopStart+=dm,n++}}_track(e,t=[]){this.activeSources.add(e),e.onended=()=>{this.activeSources.delete(e);for(let e of t)try{e.disconnect()}catch{}}}_playEvent(e,t){if(this.ctx,!this.graph)return;let n=fm(e.midi),r=e.duration*(60/132),i=e.velocity;switch(e.voice){case`piano`:this._toyPiano(t,n,r,i);break;case`bell`:this._bell(t,n,r,i,.44);break;case`sparkle`:this._bell(t+e.beat%1*.01,n,r,i,.75);break;case`xylo`:this._xylo(t,n,r,i);break;case`bass`:this._bass(t,n,r,i);break;case`organ`:this._organ(t,n,r,i);break;case`shaker`:this._shaker(t,i)}}_toyPiano(e,t,n,r){let i=this.ctx,a=this.graph.bus,o=i.createGain(),s=i.createBiquadFilter();s.type=`lowpass`,s.frequency.value=Math.min(6500,1900+t*2.2),s.Q.value=.5,o.connect(s),s.connect(a);let c=e+.09+n*.55+.24;o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.62*r,e+.006),o.gain.exponentialRampToValueAtTime(.22*r,e+Math.min(.2,n*.5)),o.gain.exponentialRampToValueAtTime(1e-4,c);for(let n of[{type:`triangle`,mul:1,gain:.6,detune:0},{type:`sine`,mul:2.004,gain:.18,detune:3},{type:`sine`,mul:4.03,gain:.075,detune:-4},{type:`sine`,mul:7.1,gain:.03,detune:5}]){let r=i.createOscillator();r.type=n.type,r.frequency.value=t*n.mul,r.detune.value=n.detune+(this._wobble?this._wobble():0);let a=i.createGain();a.gain.value=n.gain,r.connect(a),a.connect(o),r.start(e),r.stop(c+.03),this._track(r,[a])}this._click(e,.045*r,3200)}_bell(e,t,n,r,i=.5){let a=this.ctx,o=this.graph.bus,s=a.createGain();s.connect(o);let c=e+Math.max(.4,n*1.6+.35);s.gain.setValueAtTime(1e-4,e),s.gain.exponentialRampToValueAtTime(.3*r,e+.004),s.gain.exponentialRampToValueAtTime(1e-4,c);let l=[[1,.7,1],[2.76,.24*i,.62],[5.4,.1*i,.36],[8.93,.035*i,.25]];for(let[n,r,i]of l){let o=i,c=a.createOscillator();c.type=`sine`,c.frequency.value=t*n;let l=a.createGain();l.gain.value=r;let u=a.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.exponentialRampToValueAtTime(o,e+.004),u.gain.exponentialRampToValueAtTime(1e-4,e+Math.max(.18,1.35*i)),c.connect(l),l.connect(u),u.connect(s),c.start(e),c.stop(e+1.6),this._track(c,[l,u])}}_xylo(e,t,n,r){let i=this.ctx,a=this.graph.bus,o=i.createGain();o.connect(a);let s=e+.34;o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.38*r,e+.003),o.gain.exponentialRampToValueAtTime(1e-4,s);for(let[n,r]of[[1,.75],[2.98,.22],[6.1,.08]]){let a=i.createOscillator();a.type=`sine`,a.frequency.value=t*n;let c=i.createGain();c.gain.value=r,a.connect(c),c.connect(o),a.start(e),a.stop(s+.02),this._track(a,[c])}this._click(e,.04*r,5e3)}_bass(e,t,n,r){let i=this.ctx,a=this.graph.bus,o=i.createGain(),s=i.createBiquadFilter();s.type=`lowpass`,s.frequency.value=420,o.connect(s),s.connect(a);let c=e+.18+Math.min(.55,n*.8);o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.58*r,e+.012),o.gain.exponentialRampToValueAtTime(.26*r,e+.1),o.gain.exponentialRampToValueAtTime(1e-4,c);let l=i.createOscillator();l.type=`triangle`,l.frequency.value=t;let u=i.createOscillator();u.type=`sine`,u.frequency.value=t;let d=i.createGain();d.gain.value=.5,l.connect(o),u.connect(d),d.connect(o),l.start(e),u.start(e),l.stop(c+.02),u.stop(c+.02),this._track(l,[d]),this._track(u)}_organ(e,t,n,r){let i=this.ctx,a=this.graph.bus,o=i.createGain(),s=i.createBiquadFilter();s.type=`lowpass`,s.frequency.value=1500,o.connect(s),s.connect(a);let c=e+.3+Math.min(.2,n);o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(.15*r,e+.025),o.gain.exponentialRampToValueAtTime(1e-4,c);let l=i.createOscillator();l.type=`sawtooth`,l.frequency.value=t;let u=i.createOscillator();u.type=`triangle`,u.frequency.value=t*1.005;let d=i.createGain();d.gain.value=.45,l.connect(o),u.connect(d),d.connect(o),l.start(e),u.start(e),l.stop(c+.02),u.stop(c+.02),this._track(l,[d]),this._track(u)}_shaker(e,t){let n=this.ctx,r=this.graph.bus,i=n.createBufferSource();i.buffer=this.noiseBuffer;let a=n.createBiquadFilter();a.type=`bandpass`,a.frequency.value=6800,a.Q.value=.8;let o=n.createGain();o.gain.setValueAtTime(1e-4,e),o.gain.exponentialRampToValueAtTime(t/.12*.2,e+.008),o.gain.exponentialRampToValueAtTime(1e-4,e+.075),i.connect(a),a.connect(o),o.connect(r),i.start(e,0,.12),i.stop(e+.1),this._track(i,[a,o])}_click(e,t,n){let r=this.ctx,i=this.graph.bus,a=r.createBufferSource();a.buffer=this.noiseBuffer;let o=r.createBiquadFilter();o.type=`highpass`,o.frequency.value=n;let s=r.createGain();s.gain.setValueAtTime(t,e),s.gain.exponentialRampToValueAtTime(1e-4,e+.018),a.connect(o),o.connect(s),s.connect(i),a.start(e,0,.03),a.stop(e+.025),this._track(a,[o,s])}};function bm({onMusic:e,onFilm:t,onPreset:n}){let r=document.getElementById(`app`),i=document.getElementById(`loader`),a=document.getElementById(`loaderFill`),o=document.getElementById(`loaderStatus`),s=document.getElementById(`musicBtn`),c=document.getElementById(`musicState`),l=document.getElementById(`filmBtn`),u=document.getElementById(`filmState`),d=document.getElementById(`filmHud`),f=document.getElementById(`filmTitle`),p=document.getElementById(`filmCount`),m=document.getElementById(`filmProgress`),h=document.getElementById(`filmNote`),g=document.getElementById(`audioToast`),_=document.getElementById(`errorPanel`),v=document.getElementById(`errorText`),y=document.getElementById(`notice`),b=[...document.querySelectorAll(`.shots button`)],x=!1,S=!1,C=!1,w=!1,T=e=>{w=e,g.classList.toggle(`is-hidden`,e)};return g.addEventListener(`click`,()=>{e?.(!0)}),s.addEventListener(`click`,()=>{e?.(!1)}),l.addEventListener(`click`,()=>{C||t?.()}),b.forEach(e=>{e.addEventListener(`click`,()=>n?.(e.dataset.preset))}),{setProgress(e,t){let n=Math.max(0,Math.min(1,e));a&&(a.style.width=`${(n*100).toFixed(1)}%`),t&&o&&(o.textContent=t)},completeLoading(){S||(S=!0,this.setProgress(1,`梦已就位`),i?.classList.add(`is-done`),r.classList.add(`app-ready`))},dismissLoader(){i?.classList.add(`is-done`)},markInteracted(){r.classList.add(`has-interacted`)},setMusicState(e){e===`on`&&(x=!0);let t=e===`on`,n=e===`starting`;s.classList.toggle(`is-on`,t),s.setAttribute(`aria-pressed`,t?`true`:`false`),s.disabled=n,e===`on`?(c.textContent=`奏乐中`,T(!0)):e===`starting`?c.textContent=`启乐…`:e===`off`?c.textContent=x?`已歇`:`未启`:e===`error`?(c.textContent=`乐未起`,S&&T(!1)):c.textContent=`未启`,s.setAttribute(`aria-label`,`御乐：${c.textContent}`)},setFilmState(e,t={}){e===`loading`?(C=!0,l.disabled=!0,l.classList.add(`is-on`),l.setAttribute(`aria-pressed`,`true`),u.textContent=`装配中`,document.body.classList.add(`film-mode`),d.hidden=!1,f.textContent=t.title||`装配光线…`,p.textContent=``,m.style.width=`4%`,h.textContent=t.note||`正在把整座宫殿交给光线，请稍候`):e===`active`?(C=!1,l.disabled=!1,l.classList.add(`is-on`),l.setAttribute(`aria-pressed`,`true`),u.textContent=`出片`,l.setAttribute(`aria-label`,`胶片：出片`),f.textContent=`胶片显影中`,m.style.width=`10%`,h.textContent=`光正在慢慢写完这一帧 · Esc 或「出片」返回`):e===`error`?(C=!1,l.disabled=!1,l.classList.remove(`is-on`),l.setAttribute(`aria-pressed`,`false`),u.textContent=`路径追踪`,l.setAttribute(`aria-label`,`胶片：路径追踪`),document.body.classList.remove(`film-mode`),d.hidden=!0,t.message&&this.showNotice(t.message)):(C=!1,l.disabled=!1,l.classList.remove(`is-on`),l.setAttribute(`aria-pressed`,`false`),u.textContent=`路径追踪`,l.setAttribute(`aria-label`,`胶片：路径追踪`),document.body.classList.remove(`film-mode`),d.hidden=!0)},updateFilm(e,t){p.textContent=`${Math.floor(e)} 样本`,m.style.width=`${Math.min(100,Math.max(0,t*100)).toFixed(1)}%`},setActivePreset(e){b.forEach(t=>{e&&t.dataset.preset===e?t.setAttribute(`aria-current`,`true`):t.removeAttribute(`aria-current`)})},showNotice(e,t=4200){y&&(y.textContent=e,y.hidden=!1,y.classList.remove(`is-visible`),y.offsetWidth,y.classList.add(`is-visible`),clearTimeout(this._noticeTimer),this._noticeTimer=setTimeout(()=>{y.classList.remove(`is-visible`),setTimeout(()=>{y.hidden=!0},400)},t))},showMessage(e){this.showNotice(e)},showError(e){v.textContent=e,_.hidden=!1,i?.classList.add(`is-done`),document.body.classList.add(`has-error`)},get toastHidden(){return w},musicBtn:s,filmBtn:l,app:r}}var xm=`modulepreload`,Sm=function(e,t){return new URL(e,t).href},Cm={},wm={},Tm=function(e){return e.pathname.endsWith(`.css`)},Em=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},Dm=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);function o(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}function s(e){return import.meta.resolve?new URL(import.meta.resolve(e)):new URL(e,import.meta.url)}r=o(t.map(t=>{t=Sm(t,n);let r=s(t),i=Tm(r);return Em(Cm,r.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=i?e.styles:e.all,n=i?wm[r.href]:void 0;if(!n&&t.has(r.href))return;let o=document.createElement(`link`);if(o.rel=i?`stylesheet`:xm,i||(o.as=`script`),o.crossOrigin=``,o.href=r.href,a&&o.setAttribute(`nonce`,a),n&&delete wm[r.href],n?.isConnected?n.replaceWith(o):document.head.appendChild(o),i)return new Promise((e,t)=>{let n=i=>{o.removeEventListener(`load`,n),o.removeEventListener(`error`,n),i.type===`error`?(wm[r.href]=o,t(Error(`Unable to preload CSS for ${r}`))):e(i)};o.addEventListener(`load`,n),o.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},Om=new URLSearchParams(window.location.search),km=Om.get(`quality`)===`low`?`low`:`high`,Am=Om.get(`preset`),jm=Am&&lm[Am]?Am:`wide`,Mm=Om.has(`freeze`),Nm=Number.isFinite(parseFloat(Om.get(`t`)))?parseFloat(Om.get(`t`)):2.35,Pm=()=>new Promise(e=>requestAnimationFrame(()=>setTimeout(e,0))),$={ready:!1,time:Nm,freeze:Mm,freezeTime:Nm,quality:km,wall:0,dpr:1,width:window.innerWidth,height:window.innerHeight,musicTouched:!1,audioStarting:!1,fps:60,frameCount:0,fpsAccum:0,fpsTimer:0,dprScale:1,lowFpsTimer:0},Fm=null,Im=null,Lm=null,Rm=null,zm=null,Bm=null,Vm=null,Hm=null,Um=null,Wm=null,Gm=null,Km=null,qm=null,Jm=null,Ym={value:0},Xm=null,Zm=null,Qm=!1,$m=0,eh={active:!1,loading:!1,pt:null,saved:null,wasPlaying:!1,error:null};function th({scene:e,palace:t,quality:n}){let r=new ni;r.name=`lightingRig`,e.add(r);let i=n===`low`?1024:2048,a=new Co(0xffead8,245,34,.55,.84,2);a.position.set(-4.3,7.7,5.5),a.target.position.set(.1,2.25,.3),a.castShadow=!0,a.shadow.mapSize.set(i,i),a.shadow.camera.near=1.6,a.shadow.camera.far=27,a.shadow.bias=-32e-5,a.shadow.normalBias=.022,a.shadow.radius=4,r.add(a,a.target);let o=new Co(9357554,160,32,.68,.95,2);o.position.set(5.1,4.2,6.2),o.target.position.set(0,2.45,.2),r.add(o,o.target);let s=new Co(0xd2eadc,360,36,.46,.88,2);s.position.set(-1.4,6.8,-6.2),s.target.position.set(0,2.65,0),r.add(s,s.target);let c=new Co(7979470,130,30,.7,1,2);c.position.set(.2,5.8,-4.6),c.target.position.set(0,3.3,-7.3),r.add(c,c.target);let l=new Co(0xffc48f,100,26,.5,1,2);l.position.set(0,4.3,5.8),l.target.position.set(0,.45,2.7),r.add(l,l.target);let u=[],d=(t.lightCandidates||[]).filter(e=>e.kind===`lantern`?Math.abs(e.position.z+2.25)<.2&&Math.abs(e.position.x)>3:e.kind===`brazier`);for(let e of d){let t=e.kind===`lantern`,n=new Oo(e.color,e.intensity*(t?.45:.7),e.distance??12,2);n.position.copy(e.position),n.castShadow=!1,n.name=`practical-${e.kind}`,r.add(n),u.push({light:n,base:e.intensity*(t?.45:.7),phase:u.length*1.73+(t?.4:2.1),amount:t?.055:.16,speed:t?1.9:6.4})}return{rig:r,key:a,fill:o,rim:s,gateWash:c,stepWash:l,warmPoints:u,update(e){for(let t of u){let n=1+t.amount*Math.sin(e*t.speed+t.phase)*(.55+.45*Math.sin(e*t.speed*2.17+t.phase*2));t.light.intensity=t.base*n}}}}function nh(){let e=(e,t,n)=>new Hf(e,{stiffness:t,damping:n});return{upper:e(0,46,8.2),upperRoll:e(0,34,7),head:e(0,62,8),headRoll:e(0,46,7.2),headYaw:e(0,34,6.5),tasselF:e(0,27,3.1),tasselB:e(0,24,3),tasselFZ:e(0,25,3.2),tasselBZ:e(0,23,3),beard:e(0,31,4),beardZ:e(0,26,3.8),sleeveL:e(0,32,5.4),sleeveR:e(0,32,5.4),sleeveLZ:e(0,28,5.2),sleeveRZ:e(0,28,5.2),skirt:e(0,28,5.2),skirtZ:e(0,25,5),pendant:e(0,19,2.5),pendantZ:e(0,17,2.5),sword:e(0,28,4.5),sheepHead:e(0,40,5.6),sheepHeadZ:e(0,32,5),sheepYaw:e(0,28,4.8),earL:e(0,42,3.1),earR:e(0,42,3.1),tail:e(0,24,3),tailX:e(0,22,3.2),bell:e(0,26,2.6),bellZ:e(0,22,2.6)}}var rh=Math.PI*2;function ih(e,t){let n=Uf(t),r=n.phase;Gm.tiltPivot.rotation.set(n.pitch,n.yaw*.75,n.roll),Gm.tiltPivot.position.set(qf.x,qf.y+n.lift+.0035*Math.sin(r*2+.7),qf.z);let i=Zm,a=-n.pitch*.4+.08*Math.sin(r-.86)+.03*n.kick,o=n.roll*.5+.032*Math.sin(r*.5+1.4),s=-n.pitch*.64+.092*Math.sin(r-1.58)+.03*Math.sin(r*2+.35)+.045*n.kick,c=-n.roll*.8+.055*Math.sin(r*.5+2.25)+.02*Math.sin(r*1.7),l=.075*Math.sin(r*.5+.4)+.038*Math.sin(r*1.31+1.1);i.upper.step(a,e),i.upperRoll.step(o,e),i.head.step(s,e),i.headRoll.step(c,e),i.headYaw.step(l,e);let u=n.pitch+i.upper.value+i.head.value,d=n.roll+i.upperRoll.value+i.headRoll.value;i.tasselF.step(-u*.93+.045*Math.sin(r*2-.7)+.02*n.kick,e),i.tasselB.step(-u*.8+.035*Math.sin(r*2-1.1),e),i.tasselFZ.step(-d*.82+.022*Math.sin(r*.5+1),e),i.tasselBZ.step(-d*.7+.018*Math.sin(r*.5+2.2),e),i.beard.step(-u*.52+.05*Math.sin(r*2-1.3)+.02*n.kick,e),i.beardZ.step(-d*.45+.035*Math.sin(r*.6+.5),e),i.sleeveL.step(-i.upper.value*.45+.022*Math.sin(r-.4),e),i.sleeveR.step(-i.upper.value*.45+.022*Math.sin(r-.4+.2),e),i.sleeveLZ.step(i.upperRoll.value*.35+.02*Math.sin(r*.5+.3),e),i.sleeveRZ.step(-i.upperRoll.value*.35+.02*Math.sin(r*.5+.5),e),i.skirt.step(-i.upper.value*.58+.036*Math.sin(r*2-.6),e),i.skirtZ.step(-i.upperRoll.value*.65+.022*Math.sin(r*.5+1),e),i.pendant.step(-u*.9+.095*Math.sin(r*1.35+.6)+.03*n.kick,e),i.pendantZ.step(-d*.55-.08+.06*Math.sin(r*.8+1.6),e),i.sword.step(.032*Math.sin(r*1.1+.5),e),i.sheepHead.step(-n.pitch*.55+.125*Math.sin(r-2)+.035*Math.sin(r*2+.2)+.06*n.kick,e),i.sheepHeadZ.step(n.roll*.38+.052*Math.sin(r*1.4+.8),e),i.sheepYaw.step(.2*Math.sin(r*.5+.6)+.085*Math.sin(r*1.3+1),e),i.earL.step(-.34*Math.sin(r*2-.3)-.16*Math.sin(r)+.07,e),i.earR.step(-.34*Math.sin(r*2-.3)+.16*Math.sin(r)-.07,e),i.tail.step(.56*Math.sin(r*2.1+.5)+.2*Math.sin(r*.7),e),i.tailX.step(.28*Math.sin(r*1.4+.2)-n.pitch*.25,e),i.bell.step(-n.pitch*1.1+.2*Math.sin(r*2-.2)+.015*n.kick,e),i.bellZ.step(-n.roll*.7+.09*Math.sin(r*.8+1.1),e),Km.upperPivot.rotation.set(i.upper.value,0,i.upperRoll.value),Km.headPivot.rotation.set(i.head.value,i.headYaw.value,i.headRoll.value),Km.tassels.frontPivot.rotation.set(i.tasselF.value,0,i.tasselFZ.value),Km.tassels.backPivot.rotation.set(i.tasselB.value,0,i.tasselBZ.value),Km.beardPivot.rotation.set(i.beard.value,0,i.beardZ.value),Km.sleeves.left.pivot.rotation.set(i.sleeveL.value,0,i.sleeveLZ.value),Km.sleeves.right.pivot.rotation.set(i.sleeveR.value,0,i.sleeveRZ.value),Km.skirtPivot.rotation.set(i.skirt.value,0,i.skirtZ.value),Km.pendantPivot.rotation.set(i.pendant.value,0,i.pendantZ.value),Km.swordPivot.rotation.x=.42+i.sword.value*.5,Km.swordPivot.rotation.z=-.28+i.sword.value*.25,Gm.headPivot.rotation.set(i.sheepHead.value,i.sheepYaw.value,i.sheepHeadZ.value),Gm.ears.left.pivot.rotation.set(.06*Math.sin(r*1.5+1),.06+i.earL.value*.28,i.earL.value),Gm.ears.right.pivot.rotation.set(.06*Math.sin(r*1.5+1.2),-.06+i.earR.value*.28,i.earR.value),Gm.tailPivot.rotation.set(i.tailX.value,i.tail.value,0),Gm.bellPivot.rotation.set(i.bell.value,0,i.bellZ.value)}function ah(e){let t=e*132/60,n=(.5+.5*Math.cos(rh*t))**2.2;for(let t=0;t<Gm.bankMaterials.length;t++){let n=Gf(e,t);Gm.bankMaterials[t].emissiveIntensity=.2+n*1.28}for(let t=0;t<Gm.ledLights.length;t++){let r=Kf(e+t*.85),i=Gm.ledLights[t];i.color.setRGB(r[0],r[1],r[2]),i.intensity=i.userData.baseIntensity*(.9+.6*n)*(.86+.18*Math.sin(e*7.3+t*1.7))}}function oh(e,t){if(Ym.value=t,Xm&&Xm.update(t),qm&&qm.update(t,e),Jm&&Jm.update(t),Wm?.backdrop){let{moonMat:e,halo:n,mists:r}=Wm.backdrop;e.emissiveIntensity=1.25+.075*Math.sin(t*.37)+.025*Math.sin(t*1.1),n.material.opacity=.34+.035*Math.sin(t*.49+1);for(let e=0;e<r.length;e++){let n=r[e];n.mesh.position.x=n.baseX+Math.sin(t*.055+n.phase)*1.25,n.mesh.position.y+=0,n.material.opacity=n.baseOpacity*(.82+.18*Math.sin(t*.12+n.phase*1.7))}}Gm?.coinTower&&Gm.coinTower.traverse(e=>{e.isMesh&&e.name===`coinDisplay`&&e.material&&(e.material.emissiveIntensity=1.8+.45*Math.sin(t*2.1))})}function sh(e,t){ih(e,t),ah(t),oh(e,t),zm&&zm.update(e,t)}async function ch(){if(Vm&&!$.audioStarting){$.audioStarting=!0,Bm.setMusicState(`starting`);try{await Vm.start($.time),Bm.setMusicState(`on`),$.musicTouched=!0}catch(e){console.warn(`[御乐]`,e),Bm.setMusicState(`error`)}finally{$.audioStarting=!1}}}function lh(){Vm&&($.musicTouched=!0,Vm.isPlaying?(Vm.stop(),Bm.setMusicState(`off`)):ch())}function uh(e){!zm||eh.active||eh.loading||zm.setPreset(e,!1)}function dh(){eh.loading||(eh.active?gh():mh())}function fh(e,t){t&&(e.visibility.has(t)||e.visibility.set(t,t.visible),t.visible=!1)}function ph(e,t){let n=new t;for(let t of[`roughness`,`metalness`,`emissiveIntensity`,`bumpScale`,`transparent`,`opacity`,`alphaTest`,`side`,`vertexColors`,`depthWrite`,`depthTest`,`polygonOffset`,`polygonOffsetFactor`,`polygonOffsetUnits`,`envMapIntensity`,`flatShading`,`blending`,`name`])e[t]!==void 0&&(n[t]=e[t]);for(let t of[`color`,`emissive`,`normalScale`])e[t]&&e[t].clone&&(n[t]=e[t].clone());for(let t of[`map`,`emissiveMap`,`roughnessMap`,`metalnessMap`,`bumpMap`,`normalMap`,`alphaMap`,`aoMap`])e[t]&&(n[t]=e[t]);return e.color&&!n.color&&(n.color=e.color.clone()),n.needsUpdate=!0,n}async function mh(){if(eh.active||eh.loading)return;eh.loading=!0,eh.error=null,Bm.setFilmState(`loading`,{title:`装配光线…`,note:`正在把整座宫殿交给光线，请稍候`}),zm?.setEnabled(!1),await Pm();let e={environment:Im.environment,environmentIntensity:Im.environmentIntensity,fog:Im.fog,exposure:Fm.toneMappingExposure,moonEmissive:Wm.backdrop.moonMat.emissiveIntensity},t={visibility:new Map,env:e,lights:[],materials:[]},n=null;try{qm&&fh(t,qm.root),Jm&&fh(t,Jm.root),Gm&&Gm.root.traverse(e=>{e.userData&&e.userData.noPT&&fh(t,e)}),Pf(Wm,!0),Im.traverse(e=>{e.visible&&(e.isPoints||e.isLine||e.isLine2||e.isSprite||e.isMesh&&(Array.isArray(e.material)?e.material:[e.material]).some(e=>!e||!(e.isMeshStandardMaterial||e.isMeshPhysicalMaterial)))&&fh(t,e)});let e=Um.terracotta.constructor;Im.traverse(n=>{if(n.isMesh&&n.visible&&n.material){if(Array.isArray(n.material)){let r=!1,i=n.material.map(t=>t&&t.isMeshPhysicalMaterial?(r=!0,ph(t,e)):t);r&&(t.materials.push([n,n.material]),n.material=i)}else n.material.isMeshPhysicalMaterial&&(t.materials.push([n,n.material]),n.material=ph(n.material,e))}}),Im.environment=Um._env?.envData||Hm.env,Im.environmentIntensity=2.35,Im.fog=null,Fm.toneMappingExposure=1.24,Wm.backdrop.moonMat.emissiveIntensity=.34,Im.traverse(e=>{if(!e.isLight)return;t.lights.push([e,e.intensity]);let n=e.isSpotLight?3.1:e.name.startsWith(`toyPractical`)?1.15:2.8;e.intensity*=n});let{WebGLPathTracer:r}=await Dm(async()=>{let{WebGLPathTracer:e}=await import(`./src-DXkzsV9k.js`);return{WebGLPathTracer:e}},[],import.meta.url);n=new r(Fm),n.multipleImportanceSampling=!0,n.bounces=6,n.filterGlossyFactor=.45,n.tiles.set(2,2),n.renderScale=$.quality===`low`?.5:.78,n.renderDelay=80,n.fadeDuration=400,n.minSamples=4,n.textureSize.set(1024,1024),n.dynamicLowRes=!1,Lm.updateProjectionMatrix(),Lm.updateMatrixWorld(),n.setScene(Im,Lm),eh.pt=n,eh.saved=t,eh.active=!0,eh.loading=!1,Bm.setFilmState(`active`),Bm.updateFilm(n.samples||0,.08)}catch(e){if(console.error(`[胶片] 路径追踪装配失败`,e?.stack||e),eh.error=e,eh.loading=!1,eh.active=!1,eh.pt){try{eh.pt.dispose()}catch{}eh.pt=null}hh(t),zm?.setEnabled(!0),Bm.setFilmState(`error`,{message:`胶片未能显影：此设备或浏览器暂时无法运行路径追踪。`})}}function hh(e){if(e){for(let[t,n]of e.visibility)t.visible=n;if(e.visibility.clear(),e.env&&(Im.environment=e.env.environment,Im.environmentIntensity=e.env.environmentIntensity,Im.fog=e.env.fog,Number.isFinite(e.env.exposure)&&(Fm.toneMappingExposure=e.env.exposure),Number.isFinite(e.env.moonEmissive)&&(Wm.backdrop.moonMat.emissiveIntensity=e.env.moonEmissive)),e.lights){for(let[t,n]of e.lights)t.intensity=n;e.lights.length=0}if(e.materials){for(let[t,n]of e.materials)t.material=n;e.materials.length=0}Wm&&Pf(Wm,!1)}}function gh(){if(!eh.loading){if(eh.pt){try{eh.pt.dispose()}catch{}eh.pt=null}eh.active=!1,hh(eh.saved),eh.saved=null,zm?.setEnabled(!0),Bm.setFilmState(`idle`),Lm.updateProjectionMatrix(),$m=performance.now()/1e3}}function _h(){if(eh.active&&eh.pt)try{eh.pt.renderSample();let e=eh.pt.samples||0,t=.08+.92*(1-Math.exp(-e/110));Bm.updateFilm(e,t)}catch(e){console.error(`[胶片] 渲染失败`,e),eh.error=e,gh(),Bm.setFilmState(`error`,{message:`胶片显影中断：路径追踪在此设备上不稳定，已返回实时渲染。`})}}function vh(){let e=$.quality===`low`?1:1.6;return Math.min(window.devicePixelRatio||1,e)}function yh(){if(!Fm)return;$.width=window.innerWidth,$.height=window.innerHeight,$.dpr=vh()*$.dprScale,Fm.setPixelRatio($.dpr),Fm.setSize($.width,$.height),Lm.aspect=$.width/$.height,Lm.updateProjectionMatrix();let e=Math.round($.width*$.dpr),t=Math.round($.height*$.dpr);Rm?.resize($.width,$.height,$.dpr),qm?.resize($.width,$.height,$.dpr),Jm?.resize($.width,$.height,$.dpr),Wm&&Nf(Wm,e,t)}async function bh(){Bm=bm({onMusic:lh,onFilm:dh,onPreset:uh});try{let e=document.getElementById(`scene`),t=window.matchMedia(`(prefers-reduced-motion: reduce)`);Qm=t.matches,t.addEventListener?.(`change`,e=>{Qm=e.matches,zm&&(zm.reducedMotion=Qm)}),$.width=window.innerWidth,$.height=window.innerHeight,$.dpr=vh()*$.dprScale,Fm=new au({canvas:e,antialias:!1,alpha:!1,stencil:!1,powerPreference:`high-performance`}),Fm.setPixelRatio($.dpr),Fm.setSize($.width,$.height),Fm.shadowMap.enabled=!0,Fm.shadowMap.type=2,Fm.toneMapping=4,Fm.toneMappingExposure=.93,Fm.outputColorSpace=Le,Fm.setClearColor(263943,1),e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),Bm.showError(`梦境暂时中断：WebGL 上下文丢失，请刷新页面重新入殿。`)},!1),Im=new oi,Im.background=new z(263943),Lm=new Xr(37,$.width/$.height,.08,95),Lm.position.set(0,2.95,7.9),Bm.setProgress(.04,`研墨 · 铺设秦宫材质`),await Pm();let n=Math.min(8,Fm.capabilities.getMaxAnisotropy());Hm=nd(Fm,{}),await Pm(),Bm.setProgress(.26,`描金 · 调制旧塑料与贴纸`),await Pm();let r=md(n),i=od(n);await Pm(),Bm.setProgress(.4,`合漆 · 布置天光地气`),await Pm(),Um=hd(Hm,i,r);let a=gd(Fm,Im,Hm);Um._env=a,Im.fog=new ai(661273,.0115),await Pm(),Bm.setProgress(.52,`筑基 · 营造咸阳宫殿`),await Pm(),Ym={value:0};let o=new L;Fm.getDrawingBufferSize(o),Wm=Mf({scene:Im,materials:Um,textures:Hm,clothTime:Ym,anisotropy:n,rendererSize:()=>({width:o.width,height:o.height})}),await Pm(),Bm.setProgress(.69,`造像 · 喜羊羊与始皇帝`),await Pm(),Gm=cp({materials:Um,clothTime:Ym,anisotropy:n}),Gm.root.position.copy(pf),Im.add(Gm.root),Km=Yp(Um),Km.root.position.copy(Gm.qinMount),Gm.tiltRig.add(Km.root),await Pm(),Bm.setProgress(.82,`开光 · 点亮彩灯与月色`),await Pm(),Xm=th({scene:Im,palace:Wm,quality:$.quality}),qm=sm({scene:Im,textures:Hm,palace:Wm,renderer:Fm,width:$.width,height:$.height,dpr:$.dpr}),Jm=cm({scene:Im,palace:Wm,textures:Hm}),Jm.resize($.width,$.height,$.dpr),Rm=Gd({renderer:Fm,scene:Im,camera:Lm,width:$.width,height:$.height,pixelRatio:$.dpr,quality:$.quality}),Zm=nh(),zm=new um({camera:Lm,domElement:document.getElementById(`scene`),initial:jm,reducedMotion:Qm,onChange:e=>{Bm.setActivePreset(e)}}),Bm.setActivePreset(jm),Vm=new ym,await Pm(),Bm.setProgress(.93,`入殿 · 梦正在醒来`),await Pm(),$.ready=!0,$.wall=0,sh(1/60,$.time),Rm.render(1/60,$.time),await Pm(),$.ready=!0,document.getElementById(`scene`).addEventListener(`pointerdown`,()=>{Bm.markInteracted(),$.musicTouched||Vm.isPlaying||$.audioStarting||($.musicTouched=!0,ch())}),window.addEventListener(`keydown`,e=>{let t=e.target&&e.target.tagName||``;/INPUT|TEXTAREA|SELECT/.test(t)||(e.key===`Escape`?eh.active&&gh():e.key===`m`||e.key===`M`?lh():e.key===`f`||e.key===`F`?dh():e.key===`r`||e.key===`R`?zm?.reset():[`1`,`2`,`3`,`4`,`5`].includes(e.key)&&uh([`wide`,`throne`,`face`,`gate`,`robe`][Number(e.key)-1]))}),window.addEventListener(`resize`,yh),window.addEventListener(`orientationchange`,()=>setTimeout(yh,220)),Bm.completeLoading(),Bm.setMusicState(`idle`),setTimeout(()=>Bm.setMusicState(`idle`),900),$m=performance.now()/1e3,requestAnimationFrame(xh),$.ready=!0}catch(e){console.error(`[大秦梦核] 启动失败`,e?.stack||e),Bm?.showError(`此间梦境未能展开：${e?.message||`未知错误`}。请刷新页面，或换用支持 WebGL 2 的现代浏览器。`)}}function xh(e){requestAnimationFrame(xh);let t=e/1e3,n=t-$m;$m=t,(!Number.isFinite(n)||n<=0)&&(n=1/60),n=Math.min(n,.05),$.ready&&(eh.loading||(eh.active?_h():($.frameCount++,$.fpsAccum+=n,$.fpsTimer+=n,$.fpsTimer>.75&&($.fps=$.frameCount/$.fpsAccum,$.frameCount=0,$.fpsAccum=0,$.fpsTimer=0,$.freeze||($.fps<34?$.lowFpsTimer+=.75:$.lowFpsTimer=Math.max(0,$.lowFpsTimer-.2),$.lowFpsTimer>2.2&&$.dprScale>.68&&($.lowFpsTimer=0,$.dprScale=Math.max(.68,$.dprScale-.13),yh()))),$.wall+=n,$.freeze?$.time=$.freezeTime:$.time+=n,sh(n,$.time),Rm.render(n,$.time))))}window.__qinDream={get ready(){return $.ready},get state(){return{...$,film:{active:eh.active,loading:eh.loading,error:eh.error?.message||null}}},setPreset(e,t=!0){return!zm||!lm[e]?!1:(zm.setPreset(e,t),!0)},setTime(e){return Number.isFinite(e)&&($.time=e,$.freezeTime=e,$.freeze=!0),$.time},unfreeze(){$.freeze=!1},startAudio:ch,stopAudio(){Vm?.isPlaying&&(Vm.stop(),Bm.setMusicState(`off`))},toggleFilm:dh,enterFilm:mh,exitFilm:gh,getAudioLevel(){return Vm?.getLevel?.()??0},getCamera(){return{position:Lm?.position.toArray()??[],target:zm?.target.toArray()??[],fov:Lm?.fov??0,preset:zm?.activePreset??null}},getMusicState(){return{playing:!!Vm?.isPlaying,ctxState:Vm?.ctx?.state??`none`,level:Vm?.getLevel?.()??0,error:Vm?.lastError?.message??null}},setFreeze(e){$.freeze=!!e},get scene(){return Im},get textures(){return Hm},get materials(){return Um},get lighting(){return Xm},get filmState(){return eh},get renderer(){return Fm},get pipeline(){return Rm},get ride(){return Gm},get qin(){return Km},get palace(){return Wm},get cameraRig(){return zm}},bh();export{on as A,u as B,Xr as C,re as D,T as E,Gr as F,Dt as G,p as H,f as I,jt as K,St as L,te as M,e as N,O,oi as P,Wo as R,r as S,ct as T,L as U,h as V,R as W,l as _,d as a,Pr as b,z as c,sr as d,g as f,o as g,Qo as h,Sr as i,ee as j,ne as k,At as l,m,Nt as n,t as o,_ as p,kt as q,dr as r,jo as s,xd as t,si as u,dt as v,di as w,nr as x,sn as y,Jn as z};