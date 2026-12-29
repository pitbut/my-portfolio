/*! three.js (MIT) © three.js authors */
(()=>{var md=0,fh=1,gd=2;var ph=1,Qo=2,li=3,vi=0,pn=1,Bn=2,Si=0,Mi=1,rn=2,mh=3,gh=4,_d=5,Hi=100,xd=101,yd=102,vd=103,Md=104,bd=200,Sd=201,wd=202,Ed=203,bo=204,So=205,Td=206,Ad=207,Rd=208,Cd=209,Id=210,Pd=211,Ld=212,Dd=213,Ud=214,jo=0,tl=1,el=2,ls=3,nl=4,il=5,sl=6,rl=7,_h=0,Nd=1,Fd=2,wi=0,Od=1,Bd=2,zd=3,al=4,Hd=5,kd=6,Vd=7,eh="attached",Gd="detached",xh=300,gs=301,_s=302,ol=303,ll=304,Ta=306,Zs=1e3,zi=1001,wo=1002,gn=1003,Wd=1004;var Aa=1005;var Tn=1006,cl=1007;var ci=1008;var Yn=1009,yh=1010,vh=1011,pr=1012,hl=1013,Wi=1014,zn=1015,mr=1016,ul=1017,dl=1018,gr=1020,Mh=35902,bh=35899,Sh=1021,wh=1022,In=1023,$s=1026,_r=1027,fl=1028,pl=1029,Eh=1030,ml=1031;var gl=1033,Ra=33776,Ca=33777,Ia=33778,Pa=33779,_l=35840,xl=35841,yl=35842,vl=35843,Ml=36196,bl=37492,Sl=37496,wl=37808,El=37809,Tl=37810,Al=37811,Rl=37812,Cl=37813,Il=37814,Pl=37815,Ll=37816,Dl=37817,Ul=37818,Nl=37819,Fl=37820,Ol=37821,Bl=36492,zl=36494,Hl=36495,kl=36283,Vl=36284,Gl=36285,Wl=36286;var Yr=2300,Eo=2301,Mo=2302,nh=2400,ih=2401,sh=2402;var Xd=3200,qd=3201;var Th=0,Yd=1,Ei="",We="srgb",cs="srgb-linear",Zr="linear",me="srgb";var as=7680;var rh=519,Zd=512,$d=513,Jd=514,Ah=515,Kd=516,Qd=517,jd=518,tf=519,To=35044,Rh=35048;var Ch="300 es",Wn=2e3,$r=2001;var bi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},en=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wc=Math.PI/180,Ao=180/Math.PI;function ei(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(en[i&255]+en[i>>8&255]+en[i>>16&255]+en[i>>24&255]+"-"+en[t&255]+en[t>>8&255]+"-"+en[t>>16&15|64]+en[t>>24&255]+"-"+en[e&63|128]+en[e>>8&255]+"-"+en[e>>16&255]+en[e>>24&255]+en[n&255]+en[n>>8&255]+en[n>>16&255]+en[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Sp(i,t){return(i%t+t)%t}function Ec(i,t,e){return(1-e)*i+e*t}function ti(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var it=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xe=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=_;return}if(u!==_||l!==d||c!==f||h!==g){let m=1-o,p=l*d+c*f+h*g+u*_,M=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let A=Math.sqrt(v),T=Math.atan2(A,p*M);m=Math.sin(m*T)/A,o=Math.sin(o*T)/A}let x=o*M;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+_*x,m===1-o){let A=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=A,c*=A,h*=A,u*=A}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Du.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Du.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Tc.copy(this).projectOnVector(t),this.sub(Tc)}reflect(t){return this.sub(Tc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Tc=new R,Du=new Xe,Qt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],d=n[2],f=n[5],g=n[8],_=s[0],m=s[3],p=s[6],M=s[1],v=s[4],x=s[7],A=s[2],T=s[5],I=s[8];return r[0]=a*_+o*M+l*A,r[3]=a*m+o*v+l*T,r[6]=a*p+o*x+l*I,r[1]=c*_+h*M+u*A,r[4]=c*m+h*v+u*T,r[7]=c*p+h*x+u*I,r[2]=d*_+f*M+g*A,r[5]=d*m+f*v+g*T,r[8]=d*p+f*x+g*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*n)*_,t[2]=(o*n-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(n*l-c*e)*_,t[8]=(a*e-n*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ac.makeScale(t,e)),this}rotate(t){return this.premultiply(Ac.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ac.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ac=new Qt;function Ih(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Jr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ef(){let i=Jr("canvas");return i.style.display="block",i}var Uu={};function Js(i){i in Uu||(Uu[i]=!0,console.warn(i))}function nf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var Nu=new Qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Fu=new Qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wp(){let i={enabled:!0,workingColorSpace:cs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===me&&(s.r=yi(s.r),s.g=yi(s.g),s.b=yi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===me&&(s.r=Ys(s.r),s.g=Ys(s.g),s.b=Ys(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ei?Zr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[cs]:{primaries:t,whitePoint:n,transfer:Zr,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:We},outputColorSpaceConfig:{drawingBufferColorSpace:We}},[We]:{primaries:t,whitePoint:n,transfer:me,toXYZ:Nu,fromXYZ:Fu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:We}}}),i}var he=wp();function yi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ys(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Is,Ro=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Is===void 0&&(Is=Jr("canvas")),Is.width=t.width,Is.height=t.height;let s=Is.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Is}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Jr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=yi(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(yi(e[n]/255)*255):e[n]=yi(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ep=0,Ks=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=ei(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rc(s[a].image)):r.push(Rc(s[a]))}else r=Rc(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Rc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Ro.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Tp=0,Cc=new R,fn=class i extends bi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=zi,s=zi,r=Tn,a=ci,o=In,l=Yn,c=i.DEFAULT_ANISOTROPY,h=Ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Tp++}),this.uuid=ei(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Cc).x}get height(){return this.source.getSize(Cc).y}get depth(){return this.source.getSize(Cc).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==xh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Zs:t.x=t.x-Math.floor(t.x);break;case zi:t.x=t.x<0?0:1;break;case wo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Zs:t.y=t.y-Math.floor(t.y);break;case zi:t.y=t.y<0?0:1;break;case wo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=xh;fn.DEFAULT_ANISOTROPY=1;var de=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(c+1)/2,x=(f+1)/2,A=(p+1)/2,T=(h+d)/4,I=(u+_)/4,P=(g+m)/4;return v>x&&v>A?v<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(v),s=T/n,r=I/n):x>A?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=T/s,r=P/s):A<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(A),n=I/r,s=P/r),this.set(n,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-_)/M,this.z=(d-h)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends bi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new fn(s);this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Tn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ks(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ni=class extends Co{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Kr=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Io=class extends fn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=gn,this.minFilter=gn,this.wrapR=zi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xn=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(kn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(kn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=kn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,kn):kn.fromBufferAttribute(r,a),kn.applyMatrix4(t.matrixWorld),this.expandByPoint(kn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),qa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),qa.copy(n.boundingBox)),qa.applyMatrix4(t.matrixWorld),this.union(qa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,kn),kn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ur),Ya.subVectors(this.max,Ur),Ps.subVectors(t.a,Ur),Ls.subVectors(t.b,Ur),Ds.subVectors(t.c,Ur),Di.subVectors(Ls,Ps),Ui.subVectors(Ds,Ls),ns.subVectors(Ps,Ds);let e=[0,-Di.z,Di.y,0,-Ui.z,Ui.y,0,-ns.z,ns.y,Di.z,0,-Di.x,Ui.z,0,-Ui.x,ns.z,0,-ns.x,-Di.y,Di.x,0,-Ui.y,Ui.x,0,-ns.y,ns.x,0];return!Ic(e,Ps,Ls,Ds,Ya)||(e=[1,0,0,0,1,0,0,0,1],!Ic(e,Ps,Ls,Ds,Ya))?!1:(Za.crossVectors(Di,Ui),e=[Za.x,Za.y,Za.z],Ic(e,Ps,Ls,Ds,Ya))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,kn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(kn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},fi=[new R,new R,new R,new R,new R,new R,new R,new R],kn=new R,qa=new Xn,Ps=new R,Ls=new R,Ds=new R,Di=new R,Ui=new R,ns=new R,Ur=new R,Ya=new R,Za=new R,is=new R;function Ic(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){is.fromArray(i,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),l=t.dot(is),c=e.dot(is),h=n.dot(is);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ap=new Xn,Nr=new R,Pc=new R,qn=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Ap.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Nr.subVectors(t,this.center);let e=Nr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Nr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pc.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Nr.copy(t.center).add(Pc)),this.expandByPoint(Nr.copy(t.center).sub(Pc))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},pi=new R,Lc=new R,$a=new R,Ni=new R,Dc=new R,Ja=new R,Uc=new R,Qs=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Lc.copy(t).add(e).multiplyScalar(.5),$a.copy(e).sub(t).normalize(),Ni.copy(this.origin).sub(Lc);let r=t.distanceTo(e)*.5,a=-this.direction.dot($a),o=Ni.dot(this.direction),l=-Ni.dot($a),c=Ni.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Lc).addScaledVector($a,d),f}intersectSphere(t,e){pi.subVectors(t.center,this.origin);let n=pi.dot(this.direction),s=pi.dot(pi)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,n,s,r){Dc.subVectors(e,t),Ja.subVectors(n,t),Uc.crossVectors(Dc,Ja);let a=this.direction.dot(Uc),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ni.subVectors(this.origin,t);let l=o*this.direction.dot(Ja.crossVectors(Ni,Ja));if(l<0)return null;let c=o*this.direction.dot(Dc.cross(Ni));if(c<0||l+c>a)return null;let h=-o*Ni.dot(Uc);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Bt=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m)}set(t,e,n,s,r,a,o,l,c,h,u,d,f,g,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),a=1/Us.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Rp,t,Cp)}lookAt(t,e,n){let s=this.elements;return wn.subVectors(t,e),wn.lengthSq()===0&&(wn.z=1),wn.normalize(),Fi.crossVectors(n,wn),Fi.lengthSq()===0&&(Math.abs(n.z)===1?wn.x+=1e-4:wn.z+=1e-4,wn.normalize(),Fi.crossVectors(n,wn)),Fi.normalize(),Ka.crossVectors(wn,Fi),s[0]=Fi.x,s[4]=Ka.x,s[8]=wn.x,s[1]=Fi.y,s[5]=Ka.y,s[9]=wn.y,s[2]=Fi.z,s[6]=Ka.z,s[10]=wn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],d=n[9],f=n[13],g=n[2],_=n[6],m=n[10],p=n[14],M=n[3],v=n[7],x=n[11],A=n[15],T=s[0],I=s[4],P=s[8],w=s[12],b=s[1],L=s[5],O=s[9],H=s[13],W=s[2],q=s[6],G=s[10],nt=s[14],V=s[3],dt=s[7],yt=s[11],St=s[15];return r[0]=a*T+o*b+l*W+c*V,r[4]=a*I+o*L+l*q+c*dt,r[8]=a*P+o*O+l*G+c*yt,r[12]=a*w+o*H+l*nt+c*St,r[1]=h*T+u*b+d*W+f*V,r[5]=h*I+u*L+d*q+f*dt,r[9]=h*P+u*O+d*G+f*yt,r[13]=h*w+u*H+d*nt+f*St,r[2]=g*T+_*b+m*W+p*V,r[6]=g*I+_*L+m*q+p*dt,r[10]=g*P+_*O+m*G+p*yt,r[14]=g*w+_*H+m*nt+p*St,r[3]=M*T+v*b+x*W+A*V,r[7]=M*I+v*L+x*q+A*dt,r[11]=M*P+v*O+x*G+A*yt,r[15]=M*w+v*H+x*nt+A*St,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*d+n*c*d+s*o*f-n*l*f)+_*(+e*l*f-e*c*d+r*a*d-s*a*f+s*c*h-r*l*h)+m*(+e*c*u-e*o*f-r*a*u+n*a*f+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*d+s*a*u-n*a*d+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],m=t[14],p=t[15],M=u*m*c-_*d*c+_*l*f-o*m*f-u*l*p+o*d*p,v=g*d*c-h*m*c-g*l*f+a*m*f+h*l*p-a*d*p,x=h*_*c-g*u*c+g*o*f-a*_*f-h*o*p+a*u*p,A=g*u*l-h*_*l-g*o*d+a*_*d+h*o*m-a*u*m,T=e*M+n*v+s*x+r*A;if(T===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/T;return t[0]=M*I,t[1]=(_*d*r-u*m*r-_*s*f+n*m*f+u*s*p-n*d*p)*I,t[2]=(o*m*r-_*l*r+_*s*c-n*m*c-o*s*p+n*l*p)*I,t[3]=(u*l*r-o*d*r-u*s*c+n*d*c+o*s*f-n*l*f)*I,t[4]=v*I,t[5]=(h*m*r-g*d*r+g*s*f-e*m*f-h*s*p+e*d*p)*I,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*I,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*f+e*l*f)*I,t[8]=x*I,t[9]=(g*u*r-h*_*r-g*n*f+e*_*f+h*n*p-e*u*p)*I,t[10]=(a*_*r-g*o*r+g*n*c-e*_*c-a*n*p+e*o*p)*I,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*f-e*o*f)*I,t[12]=A*I,t[13]=(h*_*s-g*u*s+g*n*d-e*_*d-h*n*m+e*u*m)*I,t[14]=(g*o*s-a*_*s-g*n*l+e*_*l+a*n*m-e*o*m)*I,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*d+e*o*d)*I,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,m=a*u,p=o*u,M=l*c,v=l*h,x=l*u,A=n.x,T=n.y,I=n.z;return s[0]=(1-(_+p))*A,s[1]=(f+x)*A,s[2]=(g-v)*A,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(d+p))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(g+v)*I,s[9]=(m-M)*I,s[10]=(1-(d+_))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Us.set(s[0],s[1],s[2]).length(),a=Us.set(s[4],s[5],s[6]).length(),o=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Vn.copy(this);let c=1/r,h=1/a,u=1/o;return Vn.elements[0]*=c,Vn.elements[1]*=c,Vn.elements[2]*=c,Vn.elements[4]*=h,Vn.elements[5]*=h,Vn.elements[6]*=h,Vn.elements[8]*=u,Vn.elements[9]*=u,Vn.elements[10]*=u,e.setFromRotationMatrix(Vn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),f=(n+s)/(n-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===Wn)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===$r)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn,l=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),f=-(n+s)/(n-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===Wn)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===$r)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Us=new R,Vn=new Bt,Rp=new R(0,0,0),Cp=new R(1,1,1),Fi=new R,Ka=new R,wn=new R,Ou=new Bt,Bu=new Xe,qe=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ou.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ou,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Bu.setFromEuler(this),this.setFromQuaternion(Bu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qe.DEFAULT_ORDER="XYZ";var Qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Ip=0,zu=new R,Ns=new Xe,mi=new Bt,Qa=new R,Fr=new R,Pp=new R,Lp=new Xe,Hu=new R(1,0,0),ku=new R(0,1,0),Vu=new R(0,0,1),Gu={type:"added"},Dp={type:"removed"},Fs={type:"childadded",child:null},Nc={type:"childremoved",child:null},ze=class i extends bi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new R,e=new qe,n=new Xe,s=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Bt},normalMatrix:{value:new Qt}}),this.matrix=new Bt,this.matrixWorld=new Bt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(Hu,t)}rotateY(t){return this.rotateOnAxis(ku,t)}rotateZ(t){return this.rotateOnAxis(Vu,t)}translateOnAxis(t,e){return zu.copy(t).applyQuaternion(this.quaternion),this.position.add(zu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Hu,t)}translateY(t){return this.translateOnAxis(ku,t)}translateZ(t){return this.translateOnAxis(Vu,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Qa.copy(t):Qa.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(Fr,Qa,this.up):mi.lookAt(Qa,Fr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(mi),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Dp),Nc.child=t,this.dispatchEvent(Nc),Nc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gu),Fs.child=t,this.dispatchEvent(Fs),Fs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,t,Pp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fr,Lp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};ze.DEFAULT_UP=new R(0,1,0);ze.DEFAULT_MATRIX_AUTO_UPDATE=!0;ze.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gn=new R,gi=new R,Fc=new R,_i=new R,Os=new R,Bs=new R,Wu=new R,Oc=new R,Bc=new R,zc=new R,Hc=new de,kc=new de,Vc=new de,xi=class i{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Gn.subVectors(t,e),s.cross(Gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Gn.subVectors(s,e),gi.subVectors(n,e),Fc.subVectors(t,e);let a=Gn.dot(Gn),o=Gn.dot(gi),l=Gn.dot(Fc),c=gi.dot(gi),h=gi.dot(Fc),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,_i)===null?!1:_i.x>=0&&_i.y>=0&&_i.x+_i.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,_i)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,_i.x),l.addScaledVector(a,_i.y),l.addScaledVector(o,_i.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Hc.setScalar(0),kc.setScalar(0),Vc.setScalar(0),Hc.fromBufferAttribute(t,e),kc.fromBufferAttribute(t,n),Vc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Hc,r.x),a.addScaledVector(kc,r.y),a.addScaledVector(Vc,r.z),a}static isFrontFacing(t,e,n,s){return Gn.subVectors(n,e),gi.subVectors(t,e),Gn.cross(gi).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Gn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Gn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,n),Bs.subVectors(r,n),Oc.subVectors(t,n);let l=Os.dot(Oc),c=Bs.dot(Oc);if(l<=0&&c<=0)return e.copy(n);Bc.subVectors(t,s);let h=Os.dot(Bc),u=Bs.dot(Bc);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Os,a);zc.subVectors(t,r);let f=Os.dot(zc),g=Bs.dot(zc);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Bs,o);let m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return Wu.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Wu,o);let p=1/(m+_+d);return a=_*p,o=d*p,e.copy(n).addScaledVector(Os,a).addScaledVector(Bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},sf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},ja={h:0,s:0,l:0};function Gc(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var zt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=We){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,he.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=he.workingColorSpace){return this.r=t,this.g=e,this.b=n,he.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=he.workingColorSpace){if(t=Sp(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Gc(a,r,t+1/3),this.g=Gc(a,r,t),this.b=Gc(a,r,t-1/3)}return he.colorSpaceToWorking(this,s),this}setStyle(t,e=We){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=We){let n=sf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=yi(t.r),this.g=yi(t.g),this.b=yi(t.b),this}copyLinearToSRGB(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=We){return he.workingToColorSpace(nn.copy(this),t),Math.round(ne(nn.r*255,0,255))*65536+Math.round(ne(nn.g*255,0,255))*256+Math.round(ne(nn.b*255,0,255))}getHexString(t=We){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=he.workingColorSpace){he.workingToColorSpace(nn.copy(this),e);let n=nn.r,s=nn.g,r=nn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=he.workingColorSpace){return he.workingToColorSpace(nn.copy(this),e),t.r=nn.r,t.g=nn.g,t.b=nn.b,t}getStyle(t=We){he.workingToColorSpace(nn.copy(this),t);let e=nn.r,n=nn.g,s=nn.b;return t!==We?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(ja);let n=Ec(Oi.h,ja.h,e),s=Ec(Oi.s,ja.s,e),r=Ec(Oi.l,ja.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},nn=new zt;zt.NAMES=sf;var Up=0,ii=class extends bi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Up++}),this.uuid=ei(),this.name="",this.type="Material",this.blending=Mi,this.side=vi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bo,this.blendDst=So,this.blendEquation=Hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new zt(0,0,0),this.blendAlpha=0,this.depthFunc=ls,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=as,this.stencilZFail=as,this.stencilZPass=as,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==vi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==bo&&(n.blendSrc=this.blendSrc),this.blendDst!==So&&(n.blendDst=this.blendDst),this.blendEquation!==Hi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ls&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==as&&(n.stencilFail=this.stencilFail),this.stencilZFail!==as&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==as&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Je=class extends ii{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new zt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.combine=_h,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Fe=new R,to=new it,Np=0,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Np++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=To,this.updateRanges=[],this.gpuType=zn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)to.fromBufferAttribute(this,e),to.applyMatrix3(t),this.setXY(e,to.x,to.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix3(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyMatrix4(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.applyNormalMatrix(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Fe.fromBufferAttribute(this,e),Fe.transformDirection(t),this.setXYZ(e,Fe.x,Fe.y,Fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==To&&(t.usage=this.usage),t}};var jr=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ta=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var le=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fp=0,Fn=new Bt,Wc=new ze,zs=new R,En=new Xn,Or=new Xn,Ge=new R,we=class i extends bi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fp++}),this.uuid=ei(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ih(t)?ta:jr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Fn.makeRotationFromQuaternion(t),this.applyMatrix4(Fn),this}rotateX(t){return Fn.makeRotationX(t),this.applyMatrix4(Fn),this}rotateY(t){return Fn.makeRotationY(t),this.applyMatrix4(Fn),this}rotateZ(t){return Fn.makeRotationZ(t),this.applyMatrix4(Fn),this}translate(t,e,n){return Fn.makeTranslation(t,e,n),this.applyMatrix4(Fn),this}scale(t,e,n){return Fn.makeScale(t,e,n),this.applyMatrix4(Fn),this}lookAt(t){return Wc.lookAt(t),Wc.updateMatrix(),this.applyMatrix4(Wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(zs).negate(),this.translate(zs.x,zs.y,zs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new le(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];En.setFromBufferAttribute(r),this.morphTargetsRelative?(Ge.addVectors(this.boundingBox.min,En.min),this.boundingBox.expandByPoint(Ge),Ge.addVectors(this.boundingBox.max,En.max),this.boundingBox.expandByPoint(Ge)):(this.boundingBox.expandByPoint(En.min),this.boundingBox.expandByPoint(En.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(En.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Or.setFromBufferAttribute(o),this.morphTargetsRelative?(Ge.addVectors(En.min,Or.min),En.expandByPoint(Ge),Ge.addVectors(En.max,Or.max),En.expandByPoint(Ge)):(En.expandByPoint(Or.min),En.expandByPoint(Or.max))}En.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ge.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ge));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ge.fromBufferAttribute(o,c),l&&(zs.fromBufferAttribute(t,c),Ge.add(zs)),s=Math.max(s,n.distanceToSquared(Ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<n.count;P++)o[P]=new R,l[P]=new R;let c=new R,h=new R,u=new R,d=new it,f=new it,g=new it,_=new R,m=new R;function p(P,w,b){c.fromBufferAttribute(n,P),h.fromBufferAttribute(n,w),u.fromBufferAttribute(n,b),d.fromBufferAttribute(r,P),f.fromBufferAttribute(r,w),g.fromBufferAttribute(r,b),h.sub(c),u.sub(c),f.sub(d),g.sub(d);let L=1/(f.x*g.y-g.x*f.y);isFinite(L)&&(_.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(L),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(_),o[w].add(_),o[b].add(_),l[P].add(m),l[w].add(m),l[b].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,w=M.length;P<w;++P){let b=M[P],L=b.start,O=b.count;for(let H=L,W=L+O;H<W;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}let v=new R,x=new R,A=new R,T=new R;function I(P){A.fromBufferAttribute(s,P),T.copy(A);let w=o[P];v.copy(w),v.sub(A.multiplyScalar(A.dot(w))).normalize(),x.crossVectors(T,w);let L=x.dot(l[P])<0?-1:1;a.setXYZW(P,v.x,v.y,v.z,L)}for(let P=0,w=M.length;P<w;++P){let b=M[P],L=b.start,O=b.count;for(let H=L,W=L+O;H<W;H+=3)I(t.getX(H+0)),I(t.getX(H+1)),I(t.getX(H+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new R,r=new R,a=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ge.fromBufferAttribute(t,e),Ge.normalize(),t.setXYZ(e,Ge.x,Ge.y,Ge.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Ae(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xu=new Bt,ss=new Qs,eo=new qn,qu=new R,no=new R,io=new R,so=new R,Xc=new R,ro=new R,Yu=new R,ao=new R,ae=class extends ze{constructor(t=new we,e=new Je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ro.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Xc.fromBufferAttribute(u,t),a?ro.addScaledVector(Xc,h):ro.addScaledVector(Xc.sub(e),h))}e.add(ro)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),eo.copy(n.boundingSphere),eo.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(eo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(eo,qu)===null||ss.origin.distanceToSquared(qu)>(t.far-t.near)**2))&&(Xu.copy(r).invert(),ss.copy(t.ray).applyMatrix4(Xu),!(n.boundingBox!==null&&ss.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,A=v;x<A;x+=3){let T=o.getX(x),I=o.getX(x+1),P=o.getX(x+2);s=oo(this,p,t,n,c,h,u,T,I,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=o.getX(m),v=o.getX(m+1),x=o.getX(m+2);s=oo(this,a,t,n,c,h,u,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let m=d[g],p=a[m.materialIndex],M=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,A=v;x<A;x+=3){let T=x,I=x+1,P=x+2;s=oo(this,p,t,n,c,h,u,T,I,P),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=g,p=_;m<p;m+=3){let M=m,v=m+1,x=m+2;s=oo(this,a,t,n,c,h,u,M,v,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Op(i,t,e,n,s,r,a,o){let l;if(t.side===pn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===vi,o),l===null)return null;ao.copy(o),ao.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(ao);return c<e.near||c>e.far?null:{distance:c,point:ao.clone(),object:i}}function oo(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,no),i.getVertexPosition(l,io),i.getVertexPosition(c,so);let h=Op(i,t,e,n,no,io,so,Yu);if(h){let u=new R;xi.getBarycoord(Yu,no,io,so,u),s&&(h.uv=xi.getInterpolatedAttribute(s,o,l,c,u,new it)),r&&(h.uv1=xi.getInterpolatedAttribute(r,o,l,c,u,new it)),a&&(h.normal=xi.getInterpolatedAttribute(a,o,l,c,u,new R),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new R,materialIndex:0};xi.getNormal(no,io,so,d.normal),h.face=d,h.barycoord=u}return h}var An=class i extends we{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new le(c,3)),this.setAttribute("normal",new le(h,3)),this.setAttribute("uv",new le(u,2));function g(_,m,p,M,v,x,A,T,I,P,w){let b=x/I,L=A/P,O=x/2,H=A/2,W=T/2,q=I+1,G=P+1,nt=0,V=0,dt=new R;for(let yt=0;yt<G;yt++){let St=yt*L-H;for(let Kt=0;Kt<q;Kt++){let oe=Kt*b-O;dt[_]=oe*M,dt[m]=St*v,dt[p]=W,c.push(dt.x,dt.y,dt.z),dt[_]=0,dt[m]=0,dt[p]=T>0?1:-1,h.push(dt.x,dt.y,dt.z),u.push(Kt/I),u.push(1-yt/P),nt+=1}}for(let yt=0;yt<P;yt++)for(let St=0;St<I;St++){let Kt=d+St+q*yt,oe=d+St+q*(yt+1),pe=d+(St+1)+q*(yt+1),ce=d+(St+1)+q*yt;l.push(Kt,oe,ce),l.push(oe,pe,ce),V+=6}o.addGroup(f,V,w),f+=V,d+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function an(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function Bp(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Ph(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:he.workingColorSpace}var rf={clone:xs,merge:an},zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_n=class extends ii{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=zp,this.fragmentShader=Hp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=Bp(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ea=class extends ze{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Bt,this.projectionMatrix=new Bt,this.projectionMatrixInverse=new Bt,this.coordinateSystem=Wn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new R,Zu=new it,$u=new it,$e=class extends ea{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ao*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ao*2*Math.atan(Math.tan(wc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,Zu,$u),e.subVectors($u,Zu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wc*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Hs=-90,ks=1,Po=class extends ze{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new $e(Hs,ks,t,e);s.layers=this.layers,this.add(s);let r=new $e(Hs,ks,t,e);r.layers=this.layers,this.add(r);let a=new $e(Hs,ks,t,e);a.layers=this.layers,this.add(a);let o=new $e(Hs,ks,t,e);o.layers=this.layers,this.add(o);let l=new $e(Hs,ks,t,e);l.layers=this.layers,this.add(l);let c=new $e(Hs,ks,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===$r)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},na=class extends fn{constructor(t=[],e=gs,n,s,r,a,o,l,c,h){super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Lo=class extends ni{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new na(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new _n({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:pn,blending:Si});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===ci&&(e.minFilter=Tn),new Po(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},sn=class extends ze{constructor(){super(),this.isGroup=!0,this.type="Group"}},kp={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,n),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(kp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new sn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},ia=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new zt(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var tr=class extends ze{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qe,this.environmentIntensity=1,this.environmentRotation=new qe,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},sa=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=To,this.updateRanges=[],this.version=0,this.uuid=ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new R,er=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=ti(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ti(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ae(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ki=class extends ii{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Vs,Br=new R,Gs=new R,Ws=new R,Xs=new it,zr=new it,af=new Bt,lo=new R,Hr=new R,co=new R,Ju=new it,qc=new it,Ku=new it,hs=class extends ze{constructor(t=new ki){if(super(),this.isSprite=!0,this.type="Sprite",Vs===void 0){Vs=new we;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new sa(e,5);Vs.setIndex([0,1,2,0,2,3]),Vs.setAttribute("position",new er(n,3,0,!1)),Vs.setAttribute("uv",new er(n,2,3,!1))}this.geometry=Vs,this.material=t,this.center=new it(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Gs.setFromMatrixScale(this.matrixWorld),af.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ws.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Gs.multiplyScalar(-Ws.z);let n=this.material.rotation,s,r;n!==0&&(r=Math.cos(n),s=Math.sin(n));let a=this.center;ho(lo.set(-.5,-.5,0),Ws,a,Gs,s,r),ho(Hr.set(.5,-.5,0),Ws,a,Gs,s,r),ho(co.set(.5,.5,0),Ws,a,Gs,s,r),Ju.set(0,0),qc.set(1,0),Ku.set(1,1);let o=t.ray.intersectTriangle(lo,Hr,co,!1,Br);if(o===null&&(ho(Hr.set(-.5,.5,0),Ws,a,Gs,s,r),qc.set(0,1),o=t.ray.intersectTriangle(lo,co,Hr,!1,Br),o===null))return;let l=t.ray.origin.distanceTo(Br);l<t.near||l>t.far||e.push({distance:l,point:Br.clone(),uv:xi.getInterpolation(Br,lo,Hr,co,Ju,qc,Ku,new it),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ho(i,t,e,n,s,r){Xs.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(zr.x=r*Xs.x-s*Xs.y,zr.y=s*Xs.x+r*Xs.y):zr.copy(Xs),i.copy(t),i.x+=zr.x,i.y+=zr.y,i.applyMatrix4(af)}var Qu=new R,ju=new de,td=new de,Vp=new R,ed=new Bt,uo=new R,Yc=new qn,nd=new Bt,Zc=new Qs,ra=class extends ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=eh,this.bindMatrix=new Bt,this.bindMatrixInverse=new Bt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let t=this.geometry;this.boundingBox===null&&(this.boundingBox=new Xn),this.boundingBox.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,uo),this.boundingBox.expandByPoint(uo)}computeBoundingSphere(){let t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new qn),this.boundingSphere.makeEmpty();let e=t.getAttribute("position");for(let n=0;n<e.count;n++)this.getVertexPosition(n,uo),this.boundingSphere.expandByPoint(uo)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){let n=this.material,s=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yc.copy(this.boundingSphere),Yc.applyMatrix4(s),t.ray.intersectsSphere(Yc)!==!1&&(nd.copy(s).invert(),Zc.copy(t.ray).applyMatrix4(nd),!(this.boundingBox!==null&&Zc.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,Zc)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let t=new de,e=this.geometry.attributes.skinWeight;for(let n=0,s=e.count;n<s;n++){t.fromBufferAttribute(e,n);let r=1/t.manhattanLength();r!==1/0?t.multiplyScalar(r):t.set(1,0,0,0),e.setXYZW(n,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===eh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Gd?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){let n=this.skeleton,s=this.geometry;ju.fromBufferAttribute(s.attributes.skinIndex,t),td.fromBufferAttribute(s.attributes.skinWeight,t),Qu.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let r=0;r<4;r++){let a=td.getComponent(r);if(a!==0){let o=ju.getComponent(r);ed.multiplyMatrices(n.bones[o].matrixWorld,n.boneInverses[o]),e.addScaledVector(Vp.copy(Qu).applyMatrix4(ed),a)}}return e.applyMatrix4(this.bindMatrixInverse)}},nr=class extends ze{constructor(){super(),this.isBone=!0,this.type="Bone"}},us=class extends fn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=gn,h=gn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},id=new Bt,Gp=new Bt,aa=class i{constructor(t=[],e=[]){this.uuid=ei(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,s=this.bones.length;n<s;n++)this.boneInverses.push(new Bt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){let n=new Bt;this.bones[t]&&n.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&n.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){let n=this.bones[t];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let t=this.bones,e=this.boneInverses,n=this.boneMatrices,s=this.boneTexture;for(let r=0,a=t.length;r<a;r++){let o=t[r]?t[r].matrixWorld:Gp;id.multiplyMatrices(o,e[r]),id.toArray(n,r*16)}s!==null&&(s.needsUpdate=!0)}clone(){return new i(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4);e.set(this.boneMatrices);let n=new us(e,t,t,In,zn);return n.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=n,this}getBoneByName(t){for(let e=0,n=this.bones.length;e<n;e++){let s=this.bones[e];if(s.name===t)return s}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let n=0,s=t.bones.length;n<s;n++){let r=t.bones[n],a=e[r];a===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),a=new nr),this.bones.push(a),this.boneInverses.push(new Bt().fromArray(t.boneInverses[n]))}return this.init(),this}toJSON(){let t={metadata:{version:4.7,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;let e=this.bones,n=this.boneInverses;for(let s=0,r=e.length;s<r;s++){let a=e[s];t.bones.push(a.uuid);let o=n[s];t.boneInverses.push(o.toArray())}return t}},ir=class extends Ae{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},qs=new Bt,sd=new Bt,fo=[],rd=new Xn,Wp=new Bt,kr=new ae,Vr=new qn,si=class extends ae{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ir(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<n;s++)this.setMatrixAt(s,Wp)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Xn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),rd.copy(t.boundingBox).applyMatrix4(qs),this.boundingBox.union(rd)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,qs),Vr.copy(t.boundingSphere).applyMatrix4(qs),this.boundingSphere.union(Vr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=s[a+o]}raycast(t,e){let n=this.matrixWorld,s=this.count;if(kr.geometry=this.geometry,kr.material=this.material,kr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vr.copy(this.boundingSphere),Vr.applyMatrix4(n),t.ray.intersectsSphere(Vr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qs),sd.multiplyMatrices(n,qs),kr.matrixWorld=sd,kr.raycast(t,fo);for(let a=0,o=fo.length;a<o;a++){let l=fo[a];l.instanceId=r,l.object=this,e.push(l)}fo.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new ir(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,s=n.length+1;this.morphTexture===null&&(this.morphTexture=new us(new Float32Array(s*this.count),s,this.count,fl,zn));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<n.length;c++)a+=n[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},$c=new R,Xp=new R,qp=new Qt,jn=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=$c.subVectors(n,e).cross(Xp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta($c),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||qp.getNormalMatrix(t),s=this.coplanarPoint($c).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new qn,Yp=new it(.5,.5),po=new R,sr=class{constructor(t=new jn,e=new jn,n=new jn,s=new jn,r=new jn,a=new jn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],m=r[10],p=r[11],M=r[12],v=r[13],x=r[14],A=r[15];if(s[0].setComponents(c-a,f-h,p-g,A-M).normalize(),s[1].setComponents(c+a,f+h,p+g,A+M).normalize(),s[2].setComponents(c+o,f+u,p+_,A+v).normalize(),s[3].setComponents(c-o,f-u,p-_,A-v).normalize(),n)s[4].setComponents(l,d,m,x).normalize(),s[5].setComponents(c-l,f-d,p-m,A-x).normalize();else if(s[4].setComponents(c-l,f-d,p-m,A-x).normalize(),e===Wn)s[5].setComponents(c+l,f+d,p+m,A+x).normalize();else if(e===$r)s[5].setComponents(l,d,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){rs.center.set(0,0,0);let e=Yp.distanceTo(t.center);return rs.radius=.7071067811865476+e,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(po.x=s.normal.x>0?t.max.x:t.min.x,po.y=s.normal.y>0?t.max.y:t.min.y,po.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(po)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var rr=class extends ii{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new zt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},ad=new Bt,ah=new Qs,mo=new qn,go=new R,ds=class extends ze{constructor(t=new we,e=new rr){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),mo.copy(n.boundingSphere),mo.applyMatrix4(s),mo.radius+=r,t.ray.intersectsSphere(mo)===!1)return;ad.copy(s).invert(),ah.copy(t.ray).applyMatrix4(ad);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=d,_=f;g<_;g++){let m=c.getX(g);go.fromBufferAttribute(u,m),od(go,m,l,s,t,e,this)}}else{let d=Math.max(0,a.start),f=Math.min(u.count,a.start+a.count);for(let g=d,_=f;g<_;g++)go.fromBufferAttribute(u,g),od(go,g,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function od(i,t,e,n,s,r,a){let o=ah.distanceSqToPoint(i);if(o<e){let l=new R;ah.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ri=class extends fn{constructor(t,e,n,s,r,a,o,l,c){super(t,e,n,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},oa=class extends fn{constructor(t,e,n=Wi,s,r,a,o=gn,l=gn,c,h=$s,u=1){if(h!==$s&&h!==_r)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ks(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},la=class extends fn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var He=class i extends we{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],m=n/2,p=0;M(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(h),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function M(){let x=new R,A=new R,T=0,I=(e-t)/n;for(let P=0;P<=r;P++){let w=[],b=P/r,L=b*(e-t)+t;for(let O=0;O<=s;O++){let H=O/s,W=H*l+o,q=Math.sin(W),G=Math.cos(W);A.x=L*q,A.y=-b*n+m,A.z=L*G,u.push(A.x,A.y,A.z),x.set(q,I,G).normalize(),d.push(x.x,x.y,x.z),f.push(H,1-b),w.push(g++)}_.push(w)}for(let P=0;P<s;P++)for(let w=0;w<r;w++){let b=_[w][P],L=_[w+1][P],O=_[w+1][P+1],H=_[w][P+1];(t>0||w!==0)&&(h.push(b,L,H),T+=3),(e>0||w!==r-1)&&(h.push(L,O,H),T+=3)}c.addGroup(p,T,0),p+=T}function v(x){let A=g,T=new it,I=new R,P=0,w=x===!0?t:e,b=x===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*b,0),d.push(0,b,0),f.push(.5,.5),g++;let L=g;for(let O=0;O<=s;O++){let W=O/s*l+o,q=Math.cos(W),G=Math.sin(W);I.x=w*G,I.y=m*b,I.z=w*q,u.push(I.x,I.y,I.z),d.push(0,b,0),T.x=q*.5+.5,T.y=G*.5*b+.5,f.push(T.x,T.y),g++}for(let O=0;O<s;O++){let H=A+O,W=L+O;x===!0?h.push(W,W+1,H):h.push(W+1,W,H),P+=3}c.addGroup(p,P,x===!0?1:2),p+=P}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},fs=class i extends He{constructor(t=1,e=1,n=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new i(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Do=class i extends we{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new le(r,3)),this.setAttribute("normal",new le(r.slice(),3)),this.setAttribute("uv",new le(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){let v=new R,x=new R,A=new R;for(let T=0;T<e.length;T+=3)f(e[T+0],v),f(e[T+1],x),f(e[T+2],A),l(v,x,A,M)}function l(M,v,x,A){let T=A+1,I=[];for(let P=0;P<=T;P++){I[P]=[];let w=M.clone().lerp(x,P/T),b=v.clone().lerp(x,P/T),L=T-P;for(let O=0;O<=L;O++)O===0&&P===T?I[P][O]=w:I[P][O]=w.clone().lerp(b,O/L)}for(let P=0;P<T;P++)for(let w=0;w<2*(T-P)-1;w++){let b=Math.floor(w/2);w%2===0?(d(I[P][b+1]),d(I[P+1][b]),d(I[P][b])):(d(I[P][b+1]),d(I[P+1][b+1]),d(I[P+1][b]))}}function c(M){let v=new R;for(let x=0;x<r.length;x+=3)v.x=r[x+0],v.y=r[x+1],v.z=r[x+2],v.normalize().multiplyScalar(M),r[x+0]=v.x,r[x+1]=v.y,r[x+2]=v.z}function h(){let M=new R;for(let v=0;v<r.length;v+=3){M.x=r[v+0],M.y=r[v+1],M.z=r[v+2];let x=m(M)/2/Math.PI+.5,A=p(M)/Math.PI+.5;a.push(x,1-A)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){let v=a[M+0],x=a[M+2],A=a[M+4],T=Math.max(v,x,A),I=Math.min(v,x,A);T>.9&&I<.1&&(v<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),A<.2&&(a[M+4]+=1))}}function d(M){r.push(M.x,M.y,M.z)}function f(M,v){let x=M*3;v.x=t[x+0],v.y=t[x+1],v.z=t[x+2]}function g(){let M=new R,v=new R,x=new R,A=new R,T=new it,I=new it,P=new it;for(let w=0,b=0;w<r.length;w+=9,b+=6){M.set(r[w+0],r[w+1],r[w+2]),v.set(r[w+3],r[w+4],r[w+5]),x.set(r[w+6],r[w+7],r[w+8]),T.set(a[b+0],a[b+1]),I.set(a[b+2],a[b+3]),P.set(a[b+4],a[b+5]),A.copy(M).add(v).add(x).divideScalar(3);let L=m(A);_(T,b+0,M,L),_(I,b+2,v,L),_(P,b+4,x,L)}}function _(M,v,x,A){A<0&&M.x===1&&(a[v]=M.x-1),x.x===0&&x.z===0&&(a[v]=A/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Rn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(s),e.push(r),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),s=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=n[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===a)return s/(r-1);let h=n[s],d=n[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new it:new R);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new R,s=[],r=[],a=[],o=new R,l=new Bt;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new R)}r[0]=new R,a[0]=new R;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(s[0],n).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ne(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ne(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ar=class extends Rn{constructor(t=0,e=0,n=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){let n=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Uo=class extends ar{constructor(t,e,n,s,r,a){super(t,e,n,n,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Lh(){let i=0,t=0,e=0,n=0;function s(r,a,o,l){i=r,t=o,e=-3*r+3*a-2*o-l,n=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return i+t*r+e*a+n*o}}}var _o=new R,Jc=new Lh,Kc=new Lh,Qc=new Lh,or=class extends Rn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){let n=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(_o.subVectors(s[0],s[1]).add(s[0]),c=_o);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(_o.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=_o),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),m<1e-4&&(m=_),Jc.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,m),Kc.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,m),Qc.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,m)}else this.curveType==="catmullrom"&&(Jc.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),Kc.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),Qc.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return n.set(Jc.calc(l),Kc.calc(l),Qc.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ld(i,t,e,n,s){let r=(n-t)*.5,a=(s-e)*.5,o=i*i,l=i*o;return(2*e-2*n+r+a)*l+(-3*e+3*n-2*r-a)*o+r*i+e}function Zp(i,t){let e=1-i;return e*e*t}function $p(i,t){return 2*(1-i)*i*t}function Jp(i,t){return i*i*t}function Xr(i,t,e,n){return Zp(i,t)+$p(i,e)+Jp(i,n)}function Kp(i,t){let e=1-i;return e*e*e*t}function Qp(i,t){let e=1-i;return 3*e*e*i*t}function jp(i,t){return 3*(1-i)*i*i*t}function tm(i,t){return i*i*i*t}function qr(i,t,e,n,s){return Kp(i,t)+Qp(i,e)+jp(i,n)+tm(i,s)}var ca=class extends Rn{constructor(t=new it,e=new it,n=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(t,s.x,r.x,a.x,o.x),qr(t,s.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},No=class extends Rn{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(qr(t,s.x,r.x,a.x,o.x),qr(t,s.y,r.y,a.y,o.y),qr(t,s.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ha=class extends Rn{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends Rn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ua=class extends Rn{constructor(t=new it,e=new it,n=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new it){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(t,s.x,r.x,a.x),Xr(t,s.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},da=class extends Rn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,s=this.v0,r=this.v1,a=this.v2;return n.set(Xr(t,s.x,r.x,a.x),Xr(t,s.y,r.y,a.y),Xr(t,s.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fa=class extends Rn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let n=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return n.set(ld(o,l.x,c.x,h.x,u.x),ld(o,l.y,c.y,h.y,u.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},Oo=Object.freeze({__proto__:null,ArcCurve:Uo,CatmullRomCurve3:or,CubicBezierCurve:ca,CubicBezierCurve3:No,EllipseCurve:ar,LineCurve:ha,LineCurve3:Fo,QuadraticBezierCurve:ua,QuadraticBezierCurve3:da,SplineCurve:fa}),Bo=class extends Rn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Oo[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=n){let a=s[r]-n,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,s=this.curves.length;n<s;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let s=t.curves[e];this.curves.push(new Oo[s.type]().fromJSON(s))}return this}},pa=class extends Bo{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new ha(this.currentPoint.clone(),new it(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,s){let r=new ua(this.currentPoint.clone(),new it(t,e),new it(n,s));return this.curves.push(r),this.currentPoint.set(n,s),this}bezierCurveTo(t,e,n,s,r,a){let o=new ca(this.currentPoint.clone(),new it(t,e),new it(n,s),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new fa(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,n,s,r,a),this}absarc(t,e,n,s,r,a){return this.absellipse(t,e,n,n,s,r,a),this}ellipse(t,e,n,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,n,s,r,a,o,l),this}absellipse(t,e,n,s,r,a,o,l){let c=new ar(t,e,n,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},lr=class extends pa{constructor(t){super(t),this.uuid=ei(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,s=this.holes.length;n<s;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let s=t.holes[e];this.holes.push(new pa().fromJSON(s))}return this}};function em(i,t,e=2){let n=t&&t.length,s=n?t[0]*e:i.length,r=of(i,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(n&&(r=am(i,t,r,e)),i.length>80*e){o=1/0,l=1/0;let h=-1/0,u=-1/0;for(let d=e;d<s;d+=e){let f=i[d],g=i[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ma(r,a,e,o,l,c,0),a}function of(i,t,e,n,s){let r;if(s===_m(i,t,e,n)>0)for(let a=t;a<e;a+=n)r=cd(a/n|0,i[a],i[a+1],r);else for(let a=e-n;a>=t;a-=n)r=cd(a/n|0,i[a],i[a+1],r);return r&&cr(r,r.next)&&(_a(r),r=r.next),r}function ps(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(cr(e,e.next)||Ie(e.prev,e,e.next)===0)){if(_a(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function ma(i,t,e,n,s,r,a){if(!i)return;!a&&r&&um(i,n,s,r);let o=i;for(;i.prev!==i.next;){let l=i.prev,c=i.next;if(r?im(i,n,s,r):nm(i)){t.push(l.i,i.i,c.i),_a(i),i=c.next,o=c.next;continue}if(i=c,i===o){a?a===1?(i=sm(ps(i),t),ma(i,t,e,n,s,r,2)):a===2&&rm(i,t,e,n,s,r):ma(ps(i),t,e,n,s,r,1);break}}}function nm(i){let t=i.prev,e=i,n=i.next;if(Ie(t,e,n)>=0)return!1;let s=t.x,r=e.x,a=n.x,o=t.y,l=e.y,c=n.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=n.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Wr(s,o,r,l,a,c,g.x,g.y)&&Ie(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function im(i,t,e,n){let s=i.prev,r=i,a=i.next;if(Ie(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),m=Math.max(h,u,d),p=oh(f,g,t,e,n),M=oh(_,m,t,e,n),v=i.prevZ,x=i.nextZ;for(;v&&v.z>=p&&x&&x.z<=M;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Wr(o,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Wr(o,h,l,u,c,d,x.x,x.y)&&Ie(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=m&&v!==s&&v!==a&&Wr(o,h,l,u,c,d,v.x,v.y)&&Ie(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=_&&x.y>=g&&x.y<=m&&x!==s&&x!==a&&Wr(o,h,l,u,c,d,x.x,x.y)&&Ie(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function sm(i,t){let e=i;do{let n=e.prev,s=e.next.next;!cr(n,s)&&cf(n,e,e.next,s)&&ga(n,s)&&ga(s,n)&&(t.push(n.i,e.i,s.i),_a(e),_a(e.next),e=i=s),e=e.next}while(e!==i);return ps(e)}function rm(i,t,e,n,s,r){let a=i;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&pm(a,o)){let l=hf(a,o);a=ps(a,a.next),l=ps(l,l.next),ma(a,t,e,n,s,r,0),ma(l,t,e,n,s,r,0);return}o=o.next}a=a.next}while(a!==i)}function am(i,t,e,n){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*n,l=r<a-1?t[r+1]*n:i.length,c=of(i,o,l,n,!1);c===c.next&&(c.steiner=!0),s.push(fm(c))}s.sort(om);for(let r=0;r<s.length;r++)e=lm(s[r],e);return e}function om(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=n-s}return e}function lm(i,t){let e=cm(i,t);if(!e)return t;let n=hf(e,i);return ps(n,n.next),ps(e,e.next)}function cm(i,t){let e=t,n=i.x,s=i.y,r=-1/0,a;if(cr(i,e))return e;do{if(cr(i,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=n&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===n))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(n>=e.x&&e.x>=l&&n!==e.x&&lf(s<c?n:r,s,l,c,s<c?r:n,s,e.x,e.y)){let u=Math.abs(s-e.y)/(n-e.x);ga(e,i)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&hm(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function hm(i,t){return Ie(i.prev,i,t.prev)<0&&Ie(t.next,i,i.next)<0}function um(i,t,e,n){let s=i;do s.z===0&&(s.z=oh(s.x,s.y,t,e,n)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==i);s.prevZ.nextZ=null,s.prevZ=null,dm(s)}function dm(i){let t,e=1;do{let n=i,s;i=null;let r=null;for(t=0;n;){t++;let a=n,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||n.z<=a.z)?(s=n,n=n.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:i=s,s.prevZ=r,r=s;n=a}r.nextZ=null,e*=2}while(t>1);return i}function oh(i,t,e,n,s){return i=(i-e)*s|0,t=(t-n)*s|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function fm(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function lf(i,t,e,n,s,r,a,o){return(s-a)*(t-o)>=(i-a)*(r-o)&&(i-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(n-o)}function Wr(i,t,e,n,s,r,a,o){return!(i===a&&t===o)&&lf(i,t,e,n,s,r,a,o)}function pm(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!mm(i,t)&&(ga(i,t)&&ga(t,i)&&gm(i,t)&&(Ie(i.prev,i,t.prev)||Ie(i,t.prev,t))||cr(i,t)&&Ie(i.prev,i,i.next)>0&&Ie(t.prev,t,t.next)>0)}function Ie(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function cr(i,t){return i.x===t.x&&i.y===t.y}function cf(i,t,e,n){let s=yo(Ie(i,t,e)),r=yo(Ie(i,t,n)),a=yo(Ie(e,n,i)),o=yo(Ie(e,n,t));return!!(s!==r&&a!==o||s===0&&xo(i,e,t)||r===0&&xo(i,n,t)||a===0&&xo(e,i,n)||o===0&&xo(e,t,n))}function xo(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function yo(i){return i>0?1:i<0?-1:0}function mm(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&cf(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function ga(i,t){return Ie(i.prev,i,i.next)<0?Ie(i,t,i.next)>=0&&Ie(i,i.prev,t)>=0:Ie(i,t,i.prev)<0||Ie(i,i.next,t)<0}function gm(i,t){let e=i,n=!1,s=(i.x+t.x)/2,r=(i.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function hf(i,t){let e=lh(i.i,i.x,i.y),n=lh(t.i,t.x,t.y),s=i.next,r=t.prev;return i.next=t,t.prev=i,e.next=s,s.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function cd(i,t,e,n){let s=lh(i,t,e);return n?(s.next=n.next,s.prev=n,n.next.prev=s,n.next=s):(s.prev=s,s.next=s),s}function _a(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function lh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function _m(i,t,e,n){let s=0;for(let r=t,a=e-n;r<e;r+=n)s+=(i[a]-i[r])*(i[r+1]+i[a+1]),a=r;return s}var ch=class{static triangulate(t,e,n=2){return em(t,e,n)}},os=class i{static area(t){let e=t.length,n=0;for(let s=e-1,r=0;r<e;s=r++)n+=t[s].x*t[r].y-t[r].x*t[s].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],s=[],r=[];hd(t),ud(n,t);let a=t.length;e.forEach(hd);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,ud(n,e[l]);let o=ch.triangulate(n,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function hd(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function ud(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var xa=class i extends we{constructor(t=new lr([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new le(s,3)),this.setAttribute("uv",new le(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:xm,v,x=!1,A,T,I,P;p&&(v=p.getSpacedPoints(h),x=!0,d=!1,A=p.computeFrenetFrames(h,!1),T=new R,I=new R,P=new R),d||(m=0,f=0,g=0,_=0);let w=o.extractPoints(c),b=w.shape,L=w.holes;if(!os.isClockWise(b)){b=b.reverse();for(let tt=0,J=L.length;tt<J;tt++){let $=L[tt];os.isClockWise($)&&(L[tt]=$.reverse())}}function H(tt){let $=10000000000000001e-36,Z=tt[0];for(let ht=1;ht<=tt.length;ht++){let st=ht%tt.length,ut=tt[st],Zt=ut.x-Z.x,Xt=ut.y-Z.y,E=Zt*Zt+Xt*Xt,y=Math.max(Math.abs(ut.x),Math.abs(ut.y),Math.abs(Z.x),Math.abs(Z.y)),F=$*y*y;if(E<=F){tt.splice(st,1),ht--;continue}Z=ut}}H(b),L.forEach(H);let W=L.length,q=b;for(let tt=0;tt<W;tt++){let J=L[tt];b=b.concat(J)}function G(tt,J,$){return J||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(J,$)}let nt=b.length;function V(tt,J,$){let Z,ht,st,ut=tt.x-J.x,Zt=tt.y-J.y,Xt=$.x-tt.x,E=$.y-tt.y,y=ut*ut+Zt*Zt,F=ut*E-Zt*Xt;if(Math.abs(F)>Number.EPSILON){let k=Math.sqrt(y),j=Math.sqrt(Xt*Xt+E*E),X=J.x-Zt/k,Pt=J.y+ut/k,ct=$.x-E/j,Rt=$.y+Xt/j,Ct=((ct-X)*E-(Rt-Pt)*Xt)/(ut*E-Zt*Xt);Z=X+ut*Ct-tt.x,ht=Pt+Zt*Ct-tt.y;let rt=Z*Z+ht*ht;if(rt<=2)return new it(Z,ht);st=Math.sqrt(rt/2)}else{let k=!1;ut>Number.EPSILON?Xt>Number.EPSILON&&(k=!0):ut<-Number.EPSILON?Xt<-Number.EPSILON&&(k=!0):Math.sign(Zt)===Math.sign(E)&&(k=!0),k?(Z=-Zt,ht=ut,st=Math.sqrt(y)):(Z=ut,ht=Zt,st=Math.sqrt(y/2))}return new it(Z/st,ht/st)}let dt=[];for(let tt=0,J=q.length,$=J-1,Z=tt+1;tt<J;tt++,$++,Z++)$===J&&($=0),Z===J&&(Z=0),dt[tt]=V(q[tt],q[$],q[Z]);let yt=[],St,Kt=dt.concat();for(let tt=0,J=W;tt<J;tt++){let $=L[tt];St=[];for(let Z=0,ht=$.length,st=ht-1,ut=Z+1;Z<ht;Z++,st++,ut++)st===ht&&(st=0),ut===ht&&(ut=0),St[Z]=V($[Z],$[st],$[ut]);yt.push(St),Kt=Kt.concat(St)}let oe;if(m===0)oe=os.triangulateShape(q,L);else{let tt=[],J=[];for(let $=0;$<m;$++){let Z=$/m,ht=f*Math.cos(Z*Math.PI/2),st=g*Math.sin(Z*Math.PI/2)+_;for(let ut=0,Zt=q.length;ut<Zt;ut++){let Xt=G(q[ut],dt[ut],st);Nt(Xt.x,Xt.y,-ht),Z===0&&tt.push(Xt)}for(let ut=0,Zt=W;ut<Zt;ut++){let Xt=L[ut];St=yt[ut];let E=[];for(let y=0,F=Xt.length;y<F;y++){let k=G(Xt[y],St[y],st);Nt(k.x,k.y,-ht),Z===0&&E.push(k)}Z===0&&J.push(E)}}oe=os.triangulateShape(tt,J)}let pe=oe.length,ce=g+_;for(let tt=0;tt<nt;tt++){let J=d?G(b[tt],Kt[tt],ce):b[tt];x?(I.copy(A.normals[0]).multiplyScalar(J.x),T.copy(A.binormals[0]).multiplyScalar(J.y),P.copy(v[0]).add(I).add(T),Nt(P.x,P.y,P.z)):Nt(J.x,J.y,0)}for(let tt=1;tt<=h;tt++)for(let J=0;J<nt;J++){let $=d?G(b[J],Kt[J],ce):b[J];x?(I.copy(A.normals[tt]).multiplyScalar($.x),T.copy(A.binormals[tt]).multiplyScalar($.y),P.copy(v[tt]).add(I).add(T),Nt(P.x,P.y,P.z)):Nt($.x,$.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){let J=tt/m,$=f*Math.cos(J*Math.PI/2),Z=g*Math.sin(J*Math.PI/2)+_;for(let ht=0,st=q.length;ht<st;ht++){let ut=G(q[ht],dt[ht],Z);Nt(ut.x,ut.y,u+$)}for(let ht=0,st=L.length;ht<st;ht++){let ut=L[ht];St=yt[ht];for(let Zt=0,Xt=ut.length;Zt<Xt;Zt++){let E=G(ut[Zt],St[Zt],Z);x?Nt(E.x,E.y+v[h-1].y,v[h-1].x+$):Nt(E.x,E.y,u+$)}}}Y(),et();function Y(){let tt=s.length/3;if(d){let J=0,$=nt*J;for(let Z=0;Z<pe;Z++){let ht=oe[Z];At(ht[2]+$,ht[1]+$,ht[0]+$)}J=h+m*2,$=nt*J;for(let Z=0;Z<pe;Z++){let ht=oe[Z];At(ht[0]+$,ht[1]+$,ht[2]+$)}}else{for(let J=0;J<pe;J++){let $=oe[J];At($[2],$[1],$[0])}for(let J=0;J<pe;J++){let $=oe[J];At($[0]+nt*h,$[1]+nt*h,$[2]+nt*h)}}n.addGroup(tt,s.length/3-tt,0)}function et(){let tt=s.length/3,J=0;Mt(q,J),J+=q.length;for(let $=0,Z=L.length;$<Z;$++){let ht=L[$];Mt(ht,J),J+=ht.length}n.addGroup(tt,s.length/3-tt,1)}function Mt(tt,J){let $=tt.length;for(;--$>=0;){let Z=$,ht=$-1;ht<0&&(ht=tt.length-1);for(let st=0,ut=h+m*2;st<ut;st++){let Zt=nt*st,Xt=nt*(st+1),E=J+Z+Zt,y=J+ht+Zt,F=J+ht+Xt,k=J+Z+Xt;se(E,y,F,k)}}}function Nt(tt,J,$){l.push(tt),l.push(J),l.push($)}function At(tt,J,$){be(tt),be(J),be($);let Z=s.length/3,ht=M.generateTopUV(n,s,Z-3,Z-2,Z-1);C(ht[0]),C(ht[1]),C(ht[2])}function se(tt,J,$,Z){be(tt),be(J),be(Z),be(J),be($),be(Z);let ht=s.length/3,st=M.generateSideWallUV(n,s,ht-6,ht-3,ht-2,ht-1);C(st[0]),C(st[1]),C(st[3]),C(st[1]),C(st[2]),C(st[3])}function be(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function C(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return ym(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Oo[s.type]().fromJSON(s)),new i(n,t.options)}},xm={generateTopUV:function(i,t,e,n,s){let r=t[e*3],a=t[e*3+1],o=t[n*3],l=t[n*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,a),new it(o,l),new it(c,h)]},generateSideWallUV:function(i,t,e,n,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[n*3],h=t[n*3+1],u=t[n*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new it(a,1-l),new it(c,1-u),new it(d,1-g),new it(_,1-p)]:[new it(o,1-l),new it(h,1-u),new it(f,1-g),new it(m,1-p)]}};function ym(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,s=i.length;n<s;n++){let r=i[n];e.shapes.push(r.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ya=class i extends Do{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}},va=class i extends we{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=ne(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new R,d=new it,f=new R,g=new R,_=new R,m=0,p=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:m=t[M+1].x-t[M].x,p=t[M+1].y-t[M].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let M=0;M<=e;M++){let v=n+M*h*s,x=Math.sin(v),A=Math.cos(v);for(let T=0;T<=t.length-1;T++){u.x=t[T].x*x,u.y=t[T].y,u.z=t[T].x*A,a.push(u.x,u.y,u.z),d.x=M/e,d.y=T/(t.length-1),o.push(d.x,d.y);let I=l[3*T+0]*x,P=l[3*T+1],w=l[3*T+0]*A;c.push(I,P,w)}}for(let M=0;M<e;M++)for(let v=0;v<t.length-1;v++){let x=v+M*t.length,A=x,T=x+t.length,I=x+t.length+1,P=x+1;r.push(A,T,P),r.push(I,P,T)}this.setIndex(r),this.setAttribute("position",new le(a,3)),this.setAttribute("uv",new le(o,2)),this.setAttribute("normal",new le(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var On=class i extends we{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],m=[];for(let p=0;p<h;p++){let M=p*d-a;for(let v=0;v<c;v++){let x=v*u-r;g.push(x,-M,0),_.push(0,0,1),m.push(v/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){let v=M+c*p,x=M+c*(p+1),A=M+1+c*(p+1),T=M+1+c*p;f.push(v,x,T),f.push(x,A,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},hr=class i extends we{constructor(t=.5,e=1,n=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:r,thetaLength:a},n=Math.max(3,n),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new R,g=new it;for(let _=0;_<=s;_++){for(let m=0;m<=n;m++){let p=r+m/n*a;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let m=_*(n+1);for(let p=0;p<n;p++){let M=p+m,v=M,x=M+n+1,A=M+n+2,T=M+1;o.push(v,x,T),o.push(x,A,T)}}this.setIndex(o),this.setAttribute("position",new le(l,3)),this.setAttribute("normal",new le(c,3)),this.setAttribute("uv",new le(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ai=class i extends we{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new R,d=new R,f=[],g=[],_=[],m=[];for(let p=0;p<=n;p++){let M=[],v=p/n,x=0;p===0&&a===0?x=.5/e:p===n&&l===Math.PI&&(x=-.5/e);for(let A=0;A<=e;A++){let T=A/e;u.x=-t*Math.cos(s+T*r)*Math.sin(a+v*o),u.y=t*Math.cos(a+v*o),u.z=t*Math.sin(s+T*r)*Math.sin(a+v*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),m.push(T+x,1-v),M.push(c++)}h.push(M)}for(let p=0;p<n;p++)for(let M=0;M<e;M++){let v=h[p][M+1],x=h[p][M],A=h[p+1][M],T=h[p+1][M+1];(p!==0||a>0)&&f.push(v,x,T),(p!==n-1||l<Math.PI)&&f.push(x,A,T)}this.setIndex(f),this.setAttribute("position",new le(g,3)),this.setAttribute("normal",new le(_,3)),this.setAttribute("uv",new le(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ma=class i extends we{constructor(t=1,e=.4,n=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:r},n=Math.floor(n),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new R,u=new R,d=new R;for(let f=0;f<=n;f++)for(let g=0;g<=s;g++){let _=g/s*r,m=f/n*Math.PI*2;u.x=(t+e*Math.cos(m))*Math.cos(_),u.y=(t+e*Math.cos(m))*Math.sin(_),u.z=e*Math.sin(m),o.push(u.x,u.y,u.z),h.x=t*Math.cos(_),h.y=t*Math.sin(_),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(g/s),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=s;g++){let _=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,M=(s+1)*f+g;a.push(_,m,M),a.push(m,p,M)}this.setIndex(a),this.setAttribute("position",new le(o,3)),this.setAttribute("normal",new le(l,3)),this.setAttribute("uv",new le(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ba=class i extends we{constructor(t=new da(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new R,l=new R,c=new it,h=new R,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new le(u,3)),this.setAttribute("normal",new le(d,3)),this.setAttribute("uv",new le(f,2));function _(){for(let v=0;v<e;v++)m(v);m(r===!1?e:0),M(),p()}function m(v){h=t.getPointAt(v/e,h);let x=a.normals[v],A=a.binormals[v];for(let T=0;T<=s;T++){let I=T/s*Math.PI*2,P=Math.sin(I),w=-Math.cos(I);l.x=w*x.x+P*A.x,l.y=w*x.y+P*A.y,l.z=w*x.z+P*A.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+n*l.x,o.y=h.y+n*l.y,o.z=h.z+n*l.z,u.push(o.x,o.y,o.z)}}function p(){for(let v=1;v<=e;v++)for(let x=1;x<=s;x++){let A=(s+1)*(v-1)+(x-1),T=(s+1)*v+(x-1),I=(s+1)*v+x,P=(s+1)*(v-1)+x;g.push(A,T,P),g.push(T,I,P)}}function M(){for(let v=0;v<=e;v++)for(let x=0;x<=s;x++)c.x=v/e,c.y=x/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Oo[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var oi=class extends ii{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new zt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new zt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qe,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var zo=class extends ii{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Xd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ho=class extends ii{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vo(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ko=class extends ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=t,o=2*e-n;break;case sh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ih:a=t,l=2*n-e;break;case sh:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),_=g*g,m=_*g,p=-d*m+2*d*_-d*g,M=(1+d)*m+(-1.5-2*d)*_+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*_+.5*g,x=f*m-f*_;for(let A=0;A!==o;++A)r[A]=p*a[h+A]+M*a[c+A]+v*a[l+A]+x*a[u+A];return r}},Vo=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Go=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Cn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vo(e,this.TimeBufferType),this.values=vo(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vo(t.times,Array),values:vo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Yr:e=this.InterpolantFactoryMethodDiscrete;break;case Eo:e=this.InterpolantFactoryMethodLinear;break;case Mo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yr;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return Mo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&vm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Mo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Cn.prototype.ValueTypeName="";Cn.prototype.TimeBufferType=Float32Array;Cn.prototype.ValueBufferType=Float32Array;Cn.prototype.DefaultInterpolation=Eo;var Vi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Vi.prototype.ValueTypeName="bool";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=Yr;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Wo.prototype.ValueTypeName="color";var Xo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Xo.prototype.ValueTypeName="number";var qo=class extends ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Xe.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sa=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};Sa.prototype.ValueTypeName="quaternion";Sa.prototype.InterpolantFactoryMethodSmooth=void 0;var Gi=class extends Cn{constructor(t,e,n){super(t,e,n)}};Gi.prototype.ValueTypeName="string";Gi.prototype.ValueBufferType=Array;Gi.prototype.DefaultInterpolation=Yr;Gi.prototype.InterpolantFactoryMethodLinear=void 0;Gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends Cn{constructor(t,e,n,s){super(t,e,n,s)}};Yo.prototype.ValueTypeName="vector";var Zo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},uf=new Zo,$o=class{constructor(t){this.manager=t!==void 0?t:uf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};$o.DEFAULT_MATERIAL_NAME="__DEFAULT";var ur=class extends ze{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new zt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},wa=class extends ur{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.groundColor=new zt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},jc=new Bt,dd=new R,fd=new R,Jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Yn,this.map=null,this.mapPass=null,this.matrix=new Bt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new sr,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;dd.setFromMatrixPosition(t.matrixWorld),e.position.copy(dd),fd.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(fd),e.updateMatrixWorld(),jc.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jc,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(jc)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var pd=new Bt,Gr=new R,th=new R,hh=class extends Jo{constructor(){super(new $e(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new it(4,2),this._viewportCount=6,this._viewports=[new de(2,1,1,1),new de(0,1,1,1),new de(3,1,1,1),new de(1,1,1,1),new de(3,0,1,1),new de(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,s=this.matrix,r=t.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Gr.setFromMatrixPosition(t.matrixWorld),n.position.copy(Gr),th.copy(n.position),th.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(th),n.updateMatrixWorld(),s.makeTranslation(-Gr.x,-Gr.y,-Gr.z),pd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(pd,n.coordinateSystem,n.reversedDepth)}},dr=class extends ur{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new hh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ea=class extends ea{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},uh=class extends Jo{constructor(){super(new Ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fr=class extends ur{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ze.DEFAULT_UP),this.updateMatrix(),this.target=new ze,this.shadow=new uh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ko=class extends $e{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var Dh="\\[\\]\\.:\\/",Mm=new RegExp("["+Dh+"]","g"),Uh="[^"+Dh+"]",bm="[^"+Dh.replace("\\.","")+"]",Sm=/((?:WC+[\/:])*)/.source.replace("WC",Uh),wm=/(WCOD+)?/.source.replace("WCOD",bm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Uh),Tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Uh),Am=new RegExp("^"+Sm+wm+Em+Tm+"$"),Rm=["material","materials","bones","map"],dh=class{constructor(t,e,n){let s=n||Te.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Te=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Mm,"")}static parseTrackName(t){let e=Am.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Rm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Te.Composite=dh;Te.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Te.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Te.prototype.GetterByBindingType=[Te.prototype._getValue_direct,Te.prototype._getValue_array,Te.prototype._getValue_arrayElement,Te.prototype._getValue_toArray];Te.prototype.SetterByBindingTypeAndVersioning=[[Te.prototype._setValue_direct,Te.prototype._setValue_direct_setNeedsUpdate,Te.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_array,Te.prototype._setValue_array_setNeedsUpdate,Te.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_arrayElement,Te.prototype._setValue_arrayElement_setNeedsUpdate,Te.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Te.prototype._setValue_fromArray,Te.prototype._setValue_fromArray_setNeedsUpdate,Te.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Jy=new Float32Array(1);function Nh(i,t,e,n){let s=Cm(n);switch(e){case Sh:return i*t;case fl:return i*t/s.components*s.byteLength;case pl:return i*t/s.components*s.byteLength;case Eh:return i*t*2/s.components*s.byteLength;case ml:return i*t*2/s.components*s.byteLength;case wh:return i*t*3/s.components*s.byteLength;case In:return i*t*4/s.components*s.byteLength;case gl:return i*t*4/s.components*s.byteLength;case Ra:case Ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ia:case Pa:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case xl:case vl:return Math.max(i,16)*Math.max(t,8)/4;case _l:case yl:return Math.max(i,8)*Math.max(t,8)/2;case Ml:case bl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case El:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Tl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Al:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Rl:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Il:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Pl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ll:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Nl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ol:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Bl:case zl:case Hl:return Math.ceil(i/4)*Math.ceil(t/4)*16;case kl:case Vl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Gl:case Wl:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Cm(i){switch(i){case Yn:case yh:return{byteLength:1,components:1};case pr:case vh:case mr:return{byteLength:2,components:1};case ul:case dl:return{byteLength:2,components:4};case Wi:case hl:case zn:return{byteLength:4,components:1};case Mh:case bh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Nf(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Um(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=i.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=i.SHORT;else if(c instanceof Uint32Array)f=i.UNSIGNED_INT;else if(c instanceof Int32Array)f=i.INT;else if(c instanceof Int8Array)f=i.BYTE;else if(c instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],_=u[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++d,u[d]=_)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let _=u[f];i.bufferSubData(c,_.start*h.BYTES_PER_ELEMENT,h,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Nm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Om=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,zm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Hm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Wm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Xm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,qm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ym=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zm=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,t0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,e0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,n0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,i0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,s0=`#define PI 3.141592653589793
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
} // validated`,r0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,a0=`vec3 transformedNormal = objectNormal;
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
#endif`,o0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,l0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,c0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,h0=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,u0="gl_FragColor = linearToOutputTexel( gl_FragColor );",d0=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,f0=`#ifdef USE_ENVMAP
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
#endif`,p0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,m0=`#ifdef USE_ENVMAP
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
#endif`,g0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_0=`#ifdef USE_ENVMAP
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
#endif`,x0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,y0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,v0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,M0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,b0=`#ifdef USE_GRADIENTMAP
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
}`,S0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,w0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,E0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,T0=`uniform bool receiveShadow;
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
#endif`,A0=`#ifdef USE_ENVMAP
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
#endif`,R0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,C0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,I0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,P0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,L0=`PhysicalMaterial material;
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
#endif`,D0=`struct PhysicalMaterial {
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
}`,U0=`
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
#endif`,N0=`#if defined( RE_IndirectDiffuse )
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
#endif`,F0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,O0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,B0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,z0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,H0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,k0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,V0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,G0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,W0=`#if defined( USE_POINTS_UV )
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
#endif`,X0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,q0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Y0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Z0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,J0=`#ifdef USE_MORPHTARGETS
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
#endif`,K0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Q0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,j0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ng=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ig=`#ifdef USE_NORMALMAP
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
#endif`,sg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ag=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,og=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,lg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,cg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,pg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,mg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_g=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yg=`float getShadowMask() {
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
}`,vg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Mg=`#ifdef USE_SKINNING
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
#endif`,bg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sg=`#ifdef USE_SKINNING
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
#endif`,wg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ag=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Rg=`#ifdef USE_TRANSMISSION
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
#endif`,Cg=`#ifdef USE_TRANSMISSION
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
#endif`,Ig=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Pg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ug=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ng=`uniform sampler2D t2D;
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
}`,Fg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Og=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hg=`#include <common>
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
}`,kg=`#if DEPTH_PACKING == 3200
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
}`,Vg=`#define DISTANCE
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
}`,Gg=`#define DISTANCE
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Xg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`uniform float scale;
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
}`,Yg=`uniform vec3 diffuse;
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
}`,Zg=`#include <common>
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
}`,$g=`uniform vec3 diffuse;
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
}`,Jg=`#define LAMBERT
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
}`,Kg=`#define LAMBERT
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
}`,Qg=`#define MATCAP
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
}`,jg=`#define MATCAP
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
}`,t_=`#define NORMAL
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
}`,e_=`#define NORMAL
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
}`,n_=`#define PHONG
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
}`,i_=`#define PHONG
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
}`,s_=`#define STANDARD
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
}`,r_=`#define STANDARD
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
}`,a_=`#define TOON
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
}`,o_=`#define TOON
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
}`,l_=`uniform float size;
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#include <common>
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
}`,u_=`uniform vec3 color;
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
}`,d_=`uniform float rotation;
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
}`,f_=`uniform vec3 diffuse;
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
}`,ee={alphahash_fragment:Nm,alphahash_pars_fragment:Fm,alphamap_fragment:Om,alphamap_pars_fragment:Bm,alphatest_fragment:zm,alphatest_pars_fragment:Hm,aomap_fragment:km,aomap_pars_fragment:Vm,batching_pars_vertex:Gm,batching_vertex:Wm,begin_vertex:Xm,beginnormal_vertex:qm,bsdfs:Ym,iridescence_fragment:Zm,bumpmap_pars_fragment:$m,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:Qm,clipping_planes_vertex:jm,color_fragment:t0,color_pars_fragment:e0,color_pars_vertex:n0,color_vertex:i0,common:s0,cube_uv_reflection_fragment:r0,defaultnormal_vertex:a0,displacementmap_pars_vertex:o0,displacementmap_vertex:l0,emissivemap_fragment:c0,emissivemap_pars_fragment:h0,colorspace_fragment:u0,colorspace_pars_fragment:d0,envmap_fragment:f0,envmap_common_pars_fragment:p0,envmap_pars_fragment:m0,envmap_pars_vertex:g0,envmap_physical_pars_fragment:A0,envmap_vertex:_0,fog_vertex:x0,fog_pars_vertex:y0,fog_fragment:v0,fog_pars_fragment:M0,gradientmap_pars_fragment:b0,lightmap_pars_fragment:S0,lights_lambert_fragment:w0,lights_lambert_pars_fragment:E0,lights_pars_begin:T0,lights_toon_fragment:R0,lights_toon_pars_fragment:C0,lights_phong_fragment:I0,lights_phong_pars_fragment:P0,lights_physical_fragment:L0,lights_physical_pars_fragment:D0,lights_fragment_begin:U0,lights_fragment_maps:N0,lights_fragment_end:F0,logdepthbuf_fragment:O0,logdepthbuf_pars_fragment:B0,logdepthbuf_pars_vertex:z0,logdepthbuf_vertex:H0,map_fragment:k0,map_pars_fragment:V0,map_particle_fragment:G0,map_particle_pars_fragment:W0,metalnessmap_fragment:X0,metalnessmap_pars_fragment:q0,morphinstance_vertex:Y0,morphcolor_vertex:Z0,morphnormal_vertex:$0,morphtarget_pars_vertex:J0,morphtarget_vertex:K0,normal_fragment_begin:Q0,normal_fragment_maps:j0,normal_pars_fragment:tg,normal_pars_vertex:eg,normal_vertex:ng,normalmap_pars_fragment:ig,clearcoat_normal_fragment_begin:sg,clearcoat_normal_fragment_maps:rg,clearcoat_pars_fragment:ag,iridescence_pars_fragment:og,opaque_fragment:lg,packing:cg,premultiplied_alpha_fragment:hg,project_vertex:ug,dithering_fragment:dg,dithering_pars_fragment:fg,roughnessmap_fragment:pg,roughnessmap_pars_fragment:mg,shadowmap_pars_fragment:gg,shadowmap_pars_vertex:_g,shadowmap_vertex:xg,shadowmask_pars_fragment:yg,skinbase_vertex:vg,skinning_pars_vertex:Mg,skinning_vertex:bg,skinnormal_vertex:Sg,specularmap_fragment:wg,specularmap_pars_fragment:Eg,tonemapping_fragment:Tg,tonemapping_pars_fragment:Ag,transmission_fragment:Rg,transmission_pars_fragment:Cg,uv_pars_fragment:Ig,uv_pars_vertex:Pg,uv_vertex:Lg,worldpos_vertex:Dg,background_vert:Ug,background_frag:Ng,backgroundCube_vert:Fg,backgroundCube_frag:Og,cube_vert:Bg,cube_frag:zg,depth_vert:Hg,depth_frag:kg,distanceRGBA_vert:Vg,distanceRGBA_frag:Gg,equirect_vert:Wg,equirect_frag:Xg,linedashed_vert:qg,linedashed_frag:Yg,meshbasic_vert:Zg,meshbasic_frag:$g,meshlambert_vert:Jg,meshlambert_frag:Kg,meshmatcap_vert:Qg,meshmatcap_frag:jg,meshnormal_vert:t_,meshnormal_frag:e_,meshphong_vert:n_,meshphong_frag:i_,meshphysical_vert:s_,meshphysical_frag:r_,meshtoon_vert:a_,meshtoon_frag:o_,points_vert:l_,points_frag:c_,shadow_vert:h_,shadow_frag:u_,sprite_vert:d_,sprite_frag:f_},mt={common:{diffuse:{value:new zt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Qt}},envmap:{envMap:{value:null},envMapRotation:{value:new Qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Qt},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new zt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new zt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0},uvTransform:{value:new Qt}},sprite:{diffuse:{value:new zt(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Qt},alphaMap:{value:null},alphaMapTransform:{value:new Qt},alphaTest:{value:0}}},hi={basic:{uniforms:an([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:ee.meshbasic_vert,fragmentShader:ee.meshbasic_frag},lambert:{uniforms:an([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ee.meshlambert_vert,fragmentShader:ee.meshlambert_frag},phong:{uniforms:an([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new zt(0)},specular:{value:new zt(1118481)},shininess:{value:30}}]),vertexShader:ee.meshphong_vert,fragmentShader:ee.meshphong_frag},standard:{uniforms:an([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new zt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag},toon:{uniforms:an([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new zt(0)}}]),vertexShader:ee.meshtoon_vert,fragmentShader:ee.meshtoon_frag},matcap:{uniforms:an([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:ee.meshmatcap_vert,fragmentShader:ee.meshmatcap_frag},points:{uniforms:an([mt.points,mt.fog]),vertexShader:ee.points_vert,fragmentShader:ee.points_frag},dashed:{uniforms:an([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ee.linedashed_vert,fragmentShader:ee.linedashed_frag},depth:{uniforms:an([mt.common,mt.displacementmap]),vertexShader:ee.depth_vert,fragmentShader:ee.depth_frag},normal:{uniforms:an([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:ee.meshnormal_vert,fragmentShader:ee.meshnormal_frag},sprite:{uniforms:an([mt.sprite,mt.fog]),vertexShader:ee.sprite_vert,fragmentShader:ee.sprite_frag},background:{uniforms:{uvTransform:{value:new Qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ee.background_vert,fragmentShader:ee.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Qt}},vertexShader:ee.backgroundCube_vert,fragmentShader:ee.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ee.cube_vert,fragmentShader:ee.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ee.equirect_vert,fragmentShader:ee.equirect_frag},distanceRGBA:{uniforms:an([mt.common,mt.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ee.distanceRGBA_vert,fragmentShader:ee.distanceRGBA_frag},shadow:{uniforms:an([mt.lights,mt.fog,{color:{value:new zt(0)},opacity:{value:1}}]),vertexShader:ee.shadow_vert,fragmentShader:ee.shadow_frag}};hi.physical={uniforms:an([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Qt},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Qt},sheen:{value:0},sheenColor:{value:new zt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Qt},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Qt},attenuationDistance:{value:0},attenuationColor:{value:new zt(0)},specularColor:{value:new zt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Qt},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Qt}}]),vertexShader:ee.meshphysical_vert,fragmentShader:ee.meshphysical_frag};var Xl={r:0,b:0,g:0},ys=new qe,p_=new Bt;function m_(i,t,e,n,s,r,a){let o=new zt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function g(v){let x=v.isScene===!0?v.background:null;return x&&x.isTexture&&(x=(v.backgroundBlurriness>0?e:t).get(x)),x}function _(v){let x=!1,A=g(v);A===null?p(o,l):A&&A.isColor&&(p(A,1),x=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?n.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(v,x){let A=g(x);A&&(A.isCubeTexture||A.mapping===Ta)?(h===void 0&&(h=new ae(new An(1,1,1),new _n({name:"BackgroundCubeMaterial",uniforms:xs(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:pn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ys.copy(x.backgroundRotation),ys.x*=-1,ys.y*=-1,ys.z*=-1,A.isCubeTexture&&A.isRenderTargetTexture===!1&&(ys.y*=-1,ys.z*=-1),h.material.uniforms.envMap.value=A,h.material.uniforms.flipEnvMap.value=A.isCubeTexture&&A.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(p_.makeRotationFromEuler(ys)),h.material.toneMapped=he.getTransfer(A.colorSpace)!==me,(u!==A||d!==A.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):A&&A.isTexture&&(c===void 0&&(c=new ae(new On(2,2),new _n({name:"BackgroundMaterial",uniforms:xs(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:vi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=A,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=he.getTransfer(A.colorSpace)!==me,A.matrixAutoUpdate===!0&&A.updateMatrix(),c.material.uniforms.uvTransform.value.copy(A.matrix),(u!==A||d!==A.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=A,d=A.version,f=i.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function p(v,x){v.getRGB(Xl,Ph(i)),n.buffers.color.setClear(Xl.r,Xl.g,Xl.b,x,a)}function M(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(v,x=1){o.set(v),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(v){l=v,p(o,l)},render:_,addToRenderList:m,dispose:M}}function g_(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(b,L,O,H,W){let q=!1,G=u(H,O,L);r!==G&&(r=G,c(r.object)),q=f(b,H,O,W),q&&g(b,H,O,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,x(b,L,O,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function h(b){return i.deleteVertexArray(b)}function u(b,L,O){let H=O.wireframe===!0,W=n[b.id];W===void 0&&(W={},n[b.id]=W);let q=W[L.id];q===void 0&&(q={},W[L.id]=q);let G=q[H];return G===void 0&&(G=d(l()),q[H]=G),G}function d(b){let L=[],O=[],H=[];for(let W=0;W<e;W++)L[W]=0,O[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:O,attributeDivisors:H,object:b,attributes:{},index:null}}function f(b,L,O,H){let W=r.attributes,q=L.attributes,G=0,nt=O.getAttributes();for(let V in nt)if(nt[V].location>=0){let yt=W[V],St=q[V];if(St===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(St=b.instanceColor)),yt===void 0||yt.attribute!==St||St&&yt.data!==St.data)return!0;G++}return r.attributesNum!==G||r.index!==H}function g(b,L,O,H){let W={},q=L.attributes,G=0,nt=O.getAttributes();for(let V in nt)if(nt[V].location>=0){let yt=q[V];yt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(yt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(yt=b.instanceColor));let St={};St.attribute=yt,yt&&yt.data&&(St.data=yt.data),W[V]=St,G++}r.attributes=W,r.attributesNum=G,r.index=H}function _(){let b=r.newAttributes;for(let L=0,O=b.length;L<O;L++)b[L]=0}function m(b){p(b,0)}function p(b,L){let O=r.newAttributes,H=r.enabledAttributes,W=r.attributeDivisors;O[b]=1,H[b]===0&&(i.enableVertexAttribArray(b),H[b]=1),W[b]!==L&&(i.vertexAttribDivisor(b,L),W[b]=L)}function M(){let b=r.newAttributes,L=r.enabledAttributes;for(let O=0,H=L.length;O<H;O++)L[O]!==b[O]&&(i.disableVertexAttribArray(O),L[O]=0)}function v(b,L,O,H,W,q,G){G===!0?i.vertexAttribIPointer(b,L,O,W,q):i.vertexAttribPointer(b,L,O,H,W,q)}function x(b,L,O,H){_();let W=H.attributes,q=O.getAttributes(),G=L.defaultAttributeValues;for(let nt in q){let V=q[nt];if(V.location>=0){let dt=W[nt];if(dt===void 0&&(nt==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),nt==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor)),dt!==void 0){let yt=dt.normalized,St=dt.itemSize,Kt=t.get(dt);if(Kt===void 0)continue;let oe=Kt.buffer,pe=Kt.type,ce=Kt.bytesPerElement,Y=pe===i.INT||pe===i.UNSIGNED_INT||dt.gpuType===hl;if(dt.isInterleavedBufferAttribute){let et=dt.data,Mt=et.stride,Nt=dt.offset;if(et.isInstancedInterleavedBuffer){for(let At=0;At<V.locationSize;At++)p(V.location+At,et.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let At=0;At<V.locationSize;At++)m(V.location+At);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let At=0;At<V.locationSize;At++)v(V.location+At,St/V.locationSize,pe,yt,Mt*ce,(Nt+St/V.locationSize*At)*ce,Y)}else{if(dt.isInstancedBufferAttribute){for(let et=0;et<V.locationSize;et++)p(V.location+et,dt.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let et=0;et<V.locationSize;et++)m(V.location+et);i.bindBuffer(i.ARRAY_BUFFER,oe);for(let et=0;et<V.locationSize;et++)v(V.location+et,St/V.locationSize,pe,yt,St*ce,St/V.locationSize*et*ce,Y)}}else if(G!==void 0){let yt=G[nt];if(yt!==void 0)switch(yt.length){case 2:i.vertexAttrib2fv(V.location,yt);break;case 3:i.vertexAttrib3fv(V.location,yt);break;case 4:i.vertexAttrib4fv(V.location,yt);break;default:i.vertexAttrib1fv(V.location,yt)}}}}M()}function A(){P();for(let b in n){let L=n[b];for(let O in L){let H=L[O];for(let W in H)h(H[W].object),delete H[W];delete L[O]}delete n[b]}}function T(b){if(n[b.id]===void 0)return;let L=n[b.id];for(let O in L){let H=L[O];for(let W in H)h(H[W].object),delete H[W];delete L[O]}delete n[b.id]}function I(b){for(let L in n){let O=n[L];if(O[b.id]===void 0)continue;let H=O[b.id];for(let W in H)h(H[W].object),delete H[W];delete O[b.id]}}function P(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:w,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfProgram:I,initAttributes:_,enableAttribute:m,disableUnusedAttributes:M}}function __(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,n,1)}function l(c,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)a(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let g=0;for(let _=0;_<u;_++)g+=h[_]*d[_];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function x_(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(I){return!(I!==In&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(I){let P=I===mr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(I!==Yn&&n.convert(I)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&I!==zn&&!P)}function l(I){if(I==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),v=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=g>0,T=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:A,maxSamples:T}}function y_(i){let t=this,e=null,n=0,s=!1,r=!1,a=new jn,o=new Qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let M=r?0:n,v=M*4,x=p.clippingState||null;l.value=x,x=h(g,d,v,f);for(let A=0;A!==v;++A)x[A]=e[A];p.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,m=null;if(_!==0){if(m=l.value,g!==!0||m===null){let p=f+_*4,M=d.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,x=f;v!==_;++v,x+=4)a.copy(u[v]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function v_(i){let t=new WeakMap;function e(a,o){return o===ol?a.mapping=gs:o===ll&&(a.mapping=_s),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ol||o===ll)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Lo(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var yr=4,df=[.125,.215,.35,.446,.526,.582],bs=20,Fh=new Ea,ff=new zt,Oh=null,Bh=0,zh=0,Hh=!1,Ms=(1+Math.sqrt(5))/2,xr=1/Ms,pf=[new R(-Ms,xr,0),new R(Ms,xr,0),new R(-xr,0,Ms),new R(xr,0,Ms),new R(0,Ms,-xr),new R(0,Ms,xr),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],M_=new R,Mr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=M_}=r;Oh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,s,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_f(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oh,Bh,zh),this._renderer.xr.enabled=Hh,t.scissorTest=!1,ql(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===gs||t.mapping===_s?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oh=this._renderer.getRenderTarget(),Bh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:mr,format:In,colorSpace:cs,depthBuffer:!1},s=mf(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mf(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b_(r)),this._blurMaterial=S_(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Fh)}_sceneToCubeUV(t,e,n,s,r){let l=new $e(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(ff),u.toneMapping=wi,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let _=new Je({name:"PMREM.Background",side:pn,depthWrite:!1,depthTest:!1}),m=new ae(new An,_),p=!1,M=t.background;M?M.isColor&&(_.color.copy(M),t.background=null,p=!0):(_.color.copy(ff),p=!0);for(let v=0;v<6;v++){let x=v%3;x===0?(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x+h[v],r.y,r.z)):x===1?(l.up.set(0,0,c[v]),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y+h[v],r.z)):(l.up.set(0,c[v],0),l.position.set(r.x,r.y,r.z),l.lookAt(r.x,r.y,r.z+h[v]));let A=this._cubeSize;ql(s,x*A,v>2?A:0,A,A),u.setRenderTarget(s),p&&u.render(m,l),u.render(t,l)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=M}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===gs||t.mapping===_s;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_f()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gf());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;ql(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Fh)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=pf[(s-r-1)%pf.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ae(this._lodPlanes[s],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*bs-1),_=r/g,m=isFinite(r)?1+Math.floor(h*_):bs;m>bs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bs}`);let p=[],M=0;for(let I=0;I<bs;++I){let P=I/_,w=Math.exp(-P*P/2);p.push(w),I===0?M+=w:I<m&&(M+=2*w)}for(let I=0;I<p.length;I++)p[I]=p[I]/M;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let x=this._sizeLods[s],A=3*x*(s>v-yr?s-v+yr:0),T=4*(this._cubeSize-x);ql(e,A,T,3*x,2*x),l.setRenderTarget(e),l.render(u,Fh)}};function b_(i){let t=[],e=[],n=[],s=i,r=i-yr+1+df.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-yr?l=df[a-i+yr-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,_=3,m=2,p=1,M=new Float32Array(_*g*f),v=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let T=0;T<f;T++){let I=T%3*2/3-1,P=T>2?0:-1,w=[I,P,0,I+2/3,P,0,I+2/3,P+1,0,I,P,0,I+2/3,P+1,0,I,P+1,0];M.set(w,_*g*T),v.set(d,m*g*T);let b=[T,T,T,T,T,T];x.set(b,p*g*T)}let A=new we;A.setAttribute("position",new Ae(M,_)),A.setAttribute("uv",new Ae(v,m)),A.setAttribute("faceIndex",new Ae(x,p)),t.push(A),s>yr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mf(i,t,e){let n=new ni(i,t,e);return n.texture.mapping=Ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ql(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function S_(i,t,e){let n=new Float32Array(bs),s=new R(0,1,0);return new _n({name:"SphericalGaussianBlur",defines:{n:bs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function gf(){return new _n({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Jh(),fragmentShader:`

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
		`,blending:Si,depthTest:!1,depthWrite:!1})}function _f(){return new _n({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Jh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Si,depthTest:!1,depthWrite:!1})}function Jh(){return`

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
	`}function w_(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===ol||l===ll,h=l===gs||l===_s;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Mr(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return c&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Mr(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function E_(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Js("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function T_(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let f in d)t.update(d[f],i.ARRAY_BUFFER)}function c(u){let d=[],f=u.index,g=u.attributes.position,_=0;if(f!==null){let M=f.array;_=f.version;for(let v=0,x=M.length;v<x;v+=3){let A=M[v+0],T=M[v+1],I=M[v+2];d.push(A,T,T,I,I,A)}}else if(g!==void 0){let M=g.array;_=g.version;for(let v=0,x=M.length/3-1;v<x;v+=3){let A=v+0,T=v+1,I=v+2;d.push(A,T,T,I,I,A)}}else return;let m=new(Ih(d)?ta:jr)(d,1);m.version=_;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function A_(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function c(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,_){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/a,f[p],_[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,_,0,g);let p=0;for(let M=0;M<g;M++)p+=f[M]*_[M];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function R_(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function C_(i,t,e){let n=new WeakMap,s=new de;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let w=function(){I.dispose(),n.delete(o),o.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[],v=0;f===!0&&(v=1),g===!0&&(v=2),_===!0&&(v=3);let x=o.attributes.position.count*v,A=1;x>t.maxTextureSize&&(A=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let T=new Float32Array(x*A*4*u),I=new Kr(T,x,A,u);I.type=zn,I.needsUpdate=!0;let P=v*4;for(let b=0;b<u;b++){let L=m[b],O=p[b],H=M[b],W=x*A*4*b;for(let q=0;q<L.count;q++){let G=q*P;f===!0&&(s.fromBufferAttribute(L,q),T[W+G+0]=s.x,T[W+G+1]=s.y,T[W+G+2]=s.z,T[W+G+3]=0),g===!0&&(s.fromBufferAttribute(O,q),T[W+G+4]=s.x,T[W+G+5]=s.y,T[W+G+6]=s.z,T[W+G+7]=0),_===!0&&(s.fromBufferAttribute(H,q),T[W+G+8]=s.x,T[W+G+9]=s.y,T[W+G+10]=s.z,T[W+G+11]=H.itemSize===4?s.w:1)}}d={count:u,texture:I,size:new it(x,A)},n.set(o,d),o.addEventListener("dispose",w)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function I_(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ff=new fn,xf=new oa(1,1),Of=new Kr,Bf=new Io,zf=new na,yf=[],vf=[],Mf=new Float32Array(16),bf=new Float32Array(9),Sf=new Float32Array(4);function br(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=yf[s];if(r===void 0&&(r=new Float32Array(s),yf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ve(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function $l(i,t){let e=vf[t];e===void 0&&(e=new Int32Array(t),vf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function P_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function L_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),Ve(e,t)}}function D_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),Ve(e,t)}}function U_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),Ve(e,t)}}function N_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Sf.set(n),i.uniformMatrix2fv(this.addr,!1,Sf),Ve(e,n)}}function F_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;bf.set(n),i.uniformMatrix3fv(this.addr,!1,bf),Ve(e,n)}}function O_(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ve(e,t)}else{if(ke(e,n))return;Mf.set(n),i.uniformMatrix4fv(this.addr,!1,Mf),Ve(e,n)}}function B_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function z_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),Ve(e,t)}}function H_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),Ve(e,t)}}function k_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),Ve(e,t)}}function V_(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function G_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),Ve(e,t)}}function W_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),Ve(e,t)}}function X_(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),Ve(e,t)}}function q_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xf.compareFunction=Ah,r=xf):r=Ff,e.setTexture2D(t||r,s)}function Y_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bf,s)}function Z_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||zf,s)}function $_(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Of,s)}function J_(i){switch(i){case 5126:return P_;case 35664:return L_;case 35665:return D_;case 35666:return U_;case 35674:return N_;case 35675:return F_;case 35676:return O_;case 5124:case 35670:return B_;case 35667:case 35671:return z_;case 35668:case 35672:return H_;case 35669:case 35673:return k_;case 5125:return V_;case 36294:return G_;case 36295:return W_;case 36296:return X_;case 35678:case 36198:case 36298:case 36306:case 35682:return q_;case 35679:case 36299:case 36307:return Y_;case 35680:case 36300:case 36308:case 36293:return Z_;case 36289:case 36303:case 36311:case 36292:return $_}}function K_(i,t){i.uniform1fv(this.addr,t)}function Q_(i,t){let e=br(t,this.size,2);i.uniform2fv(this.addr,e)}function j_(i,t){let e=br(t,this.size,3);i.uniform3fv(this.addr,e)}function tx(i,t){let e=br(t,this.size,4);i.uniform4fv(this.addr,e)}function ex(i,t){let e=br(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function nx(i,t){let e=br(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function ix(i,t){let e=br(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function sx(i,t){i.uniform1iv(this.addr,t)}function rx(i,t){i.uniform2iv(this.addr,t)}function ax(i,t){i.uniform3iv(this.addr,t)}function ox(i,t){i.uniform4iv(this.addr,t)}function lx(i,t){i.uniform1uiv(this.addr,t)}function cx(i,t){i.uniform2uiv(this.addr,t)}function hx(i,t){i.uniform3uiv(this.addr,t)}function ux(i,t){i.uniform4uiv(this.addr,t)}function dx(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Ff,r[a])}function fx(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Bf,r[a])}function px(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||zf,r[a])}function mx(i,t,e){let n=this.cache,s=t.length,r=$l(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),Ve(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Of,r[a])}function gx(i){switch(i){case 5126:return K_;case 35664:return Q_;case 35665:return j_;case 35666:return tx;case 35674:return ex;case 35675:return nx;case 35676:return ix;case 5124:case 35670:return sx;case 35667:case 35671:return rx;case 35668:case 35672:return ax;case 35669:case 35673:return ox;case 5125:return lx;case 36294:return cx;case 36295:return hx;case 36296:return ux;case 35678:case 36198:case 36298:case 36306:case 35682:return dx;case 35679:case 36299:case 36307:return fx;case 35680:case 36300:case 36308:case 36293:return px;case 36289:case 36303:case 36311:case 36292:return mx}}var Vh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=J_(e.type)}},Gh=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=gx(e.type)}},Wh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},kh=/(\w+)(\])?(\[|\.)?/g;function wf(i,t){i.seq.push(t),i.map[t.id]=t}function _x(i,t,e){let n=i.name,s=n.length;for(kh.lastIndex=0;;){let r=kh.exec(n),a=kh.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){wf(e,c===void 0?new Vh(o,i,t):new Gh(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Wh(o),wf(e,u)),e=u}}}var vr=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);_x(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ef(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var xx=37297,yx=0;function vx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Tf=new Qt;function Mx(i){he._getMatrix(Tf,he.workingColorSpace,i);let t=`mat3( ${Tf.elements.map(e=>e.toFixed(4))} )`;switch(he.getTransfer(i)){case Zr:return[t,"LinearTransferOETF"];case me:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Af(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+vx(i.getShaderSource(t),o)}else return r}function bx(i,t){let e=Mx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Sx(i,t){let e;switch(t){case Od:e="Linear";break;case Bd:e="Reinhard";break;case zd:e="Cineon";break;case al:e="ACESFilmic";break;case kd:e="AgX";break;case Vd:e="Neutral";break;case Hd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Yl=new R;function wx(){he.getLuminanceCoefficients(Yl);let i=Yl.x.toFixed(4),t=Yl.y.toFixed(4),e=Yl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ex(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(La).join(`
`)}function Tx(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Ax(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function La(i){return i!==""}function Rf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cf(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xh(i){return i.replace(Rx,Ix)}var Cx=new Map;function Ix(i,t){let e=ee[t];if(e===void 0){let n=Cx.get(t);if(n!==void 0)e=ee[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Xh(e)}var Px=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function If(i){return i.replace(Px,Lx)}function Lx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Pf(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Dx(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===ph?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qo?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===li&&(t="SHADOWMAP_TYPE_VSM"),t}function Ux(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case gs:case _s:t="ENVMAP_TYPE_CUBE";break;case Ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Nx(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_s&&(t="ENVMAP_MODE_REFRACTION"),t}function Fx(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case _h:t="ENVMAP_BLENDING_MULTIPLY";break;case Nd:t="ENVMAP_BLENDING_MIX";break;case Fd:t="ENVMAP_BLENDING_ADD";break}return t}function Ox(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Bx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Dx(e),c=Ux(e),h=Nx(e),u=Fx(e),d=Ox(e),f=Ex(e),g=Tx(r),_=s.createProgram(),m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(La).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(La).join(`
`),p.length>0&&(p+=`
`)):(m=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(La).join(`
`),p=[Pf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==wi?"#define TONE_MAPPING":"",e.toneMapping!==wi?ee.tonemapping_pars_fragment:"",e.toneMapping!==wi?Sx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ee.colorspace_pars_fragment,bx("linearToOutputTexel",e.outputColorSpace),wx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(La).join(`
`)),a=Xh(a),a=Rf(a,e),a=Cf(a,e),o=Xh(o),o=Rf(o,e),o=Cf(o,e),a=If(a),o=If(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Ch?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ch?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let v=M+m+a,x=M+p+o,A=Ef(s,s.VERTEX_SHADER,v),T=Ef(s,s.FRAGMENT_SHADER,x);s.attachShader(_,A),s.attachShader(_,T),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function I(L){if(i.debug.checkShaderErrors){let O=s.getProgramInfoLog(_)||"",H=s.getShaderInfoLog(A)||"",W=s.getShaderInfoLog(T)||"",q=O.trim(),G=H.trim(),nt=W.trim(),V=!0,dt=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,A,T);else{let yt=Af(s,A,"vertex"),St=Af(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+q+`
`+yt+`
`+St)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(G===""||nt==="")&&(dt=!1);dt&&(L.diagnostics={runnable:V,programLog:q,vertexShader:{log:G,prefix:m},fragmentShader:{log:nt,prefix:p}})}s.deleteShader(A),s.deleteShader(T),P=new vr(s,_),w=Ax(s,_)}let P;this.getUniforms=function(){return P===void 0&&I(this),P};let w;this.getAttributes=function(){return w===void 0&&I(this),w};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,xx)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=yx++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=A,this.fragmentShader=T,this}var zx=0,qh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Yh(t),e.set(t,n)),n}},Yh=class{constructor(t){this.id=zx++,this.code=t,this.usedTimes=0}};function Hx(i,t,e,n,s,r,a){let o=new Qr,l=new qh,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,L,O,H){let W=O.fog,q=H.geometry,G=w.isMeshStandardMaterial?O.environment:null,nt=(w.isMeshStandardMaterial?e:t).get(w.envMap||G),V=nt&&nt.mapping===Ta?nt.image.height:null,dt=g[w.type];w.precision!==null&&(f=s.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));let yt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,St=yt!==void 0?yt.length:0,Kt=0;q.morphAttributes.position!==void 0&&(Kt=1),q.morphAttributes.normal!==void 0&&(Kt=2),q.morphAttributes.color!==void 0&&(Kt=3);let oe,pe,ce,Y;if(dt){let fe=hi[dt];oe=fe.vertexShader,pe=fe.fragmentShader}else oe=w.vertexShader,pe=w.fragmentShader,l.update(w),ce=l.getVertexShaderID(w),Y=l.getFragmentShaderID(w);let et=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Nt=H.isInstancedMesh===!0,At=H.isBatchedMesh===!0,se=!!w.map,be=!!w.matcap,C=!!nt,tt=!!w.aoMap,J=!!w.lightMap,$=!!w.bumpMap,Z=!!w.normalMap,ht=!!w.displacementMap,st=!!w.emissiveMap,ut=!!w.metalnessMap,Zt=!!w.roughnessMap,Xt=w.anisotropy>0,E=w.clearcoat>0,y=w.dispersion>0,F=w.iridescence>0,k=w.sheen>0,j=w.transmission>0,X=Xt&&!!w.anisotropyMap,Pt=E&&!!w.clearcoatMap,ct=E&&!!w.clearcoatNormalMap,Rt=E&&!!w.clearcoatRoughnessMap,Ct=F&&!!w.iridescenceMap,rt=F&&!!w.iridescenceThicknessMap,xt=k&&!!w.sheenColorMap,Vt=k&&!!w.sheenRoughnessMap,Dt=!!w.specularMap,gt=!!w.specularColorMap,te=!!w.specularIntensityMap,D=j&&!!w.transmissionMap,lt=j&&!!w.thicknessMap,ft=!!w.gradientMap,wt=!!w.alphaMap,at=w.alphaTest>0,K=!!w.alphaHash,It=!!w.extensions,$t=wi;w.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&($t=i.toneMapping);let Se={shaderID:dt,shaderType:w.type,shaderName:w.name,vertexShader:oe,fragmentShader:pe,defines:w.defines,customVertexShaderID:ce,customFragmentShaderID:Y,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:At,batchingColor:At&&H._colorsTexture!==null,instancing:Nt,instancingColor:Nt&&H.instanceColor!==null,instancingMorph:Nt&&H.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:et===null?i.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:cs,alphaToCoverage:!!w.alphaToCoverage,map:se,matcap:be,envMap:C,envMapMode:C&&nt.mapping,envMapCubeUVHeight:V,aoMap:tt,lightMap:J,bumpMap:$,normalMap:Z,displacementMap:d&&ht,emissiveMap:st,normalMapObjectSpace:Z&&w.normalMapType===Yd,normalMapTangentSpace:Z&&w.normalMapType===Th,metalnessMap:ut,roughnessMap:Zt,anisotropy:Xt,anisotropyMap:X,clearcoat:E,clearcoatMap:Pt,clearcoatNormalMap:ct,clearcoatRoughnessMap:Rt,dispersion:y,iridescence:F,iridescenceMap:Ct,iridescenceThicknessMap:rt,sheen:k,sheenColorMap:xt,sheenRoughnessMap:Vt,specularMap:Dt,specularColorMap:gt,specularIntensityMap:te,transmission:j,transmissionMap:D,thicknessMap:lt,gradientMap:ft,opaque:w.transparent===!1&&w.blending===Mi&&w.alphaToCoverage===!1,alphaMap:wt,alphaTest:at,alphaHash:K,combine:w.combine,mapUv:se&&_(w.map.channel),aoMapUv:tt&&_(w.aoMap.channel),lightMapUv:J&&_(w.lightMap.channel),bumpMapUv:$&&_(w.bumpMap.channel),normalMapUv:Z&&_(w.normalMap.channel),displacementMapUv:ht&&_(w.displacementMap.channel),emissiveMapUv:st&&_(w.emissiveMap.channel),metalnessMapUv:ut&&_(w.metalnessMap.channel),roughnessMapUv:Zt&&_(w.roughnessMap.channel),anisotropyMapUv:X&&_(w.anisotropyMap.channel),clearcoatMapUv:Pt&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:ct&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:rt&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&_(w.sheenRoughnessMap.channel),specularMapUv:Dt&&_(w.specularMap.channel),specularColorMapUv:gt&&_(w.specularColorMap.channel),specularIntensityMapUv:te&&_(w.specularIntensityMap.channel),transmissionMapUv:D&&_(w.transmissionMap.channel),thicknessMapUv:lt&&_(w.thicknessMap.channel),alphaMapUv:wt&&_(w.alphaMap.channel),vertexTangents:!!q.attributes.tangent&&(Z||Xt),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!q.attributes.uv&&(se||wt),fog:!!W,useFog:w.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:Mt,skinning:H.isSkinnedMesh===!0,morphTargets:q.morphAttributes.position!==void 0,morphNormals:q.morphAttributes.normal!==void 0,morphColors:q.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Kt,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&L.length>0,shadowMapType:i.shadowMap.type,toneMapping:$t,decodeVideoTexture:se&&w.map.isVideoTexture===!0&&he.getTransfer(w.map.colorSpace)===me,decodeVideoTextureEmissive:st&&w.emissiveMap.isVideoTexture===!0&&he.getTransfer(w.emissiveMap.colorSpace)===me,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Bn,flipSided:w.side===pn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:It&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(It&&w.extensions.multiDraw===!0||At)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Se.vertexUv1s=c.has(1),Se.vertexUv2s=c.has(2),Se.vertexUv3s=c.has(3),c.clear(),Se}function p(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let L in w.defines)b.push(L),b.push(w.defines[L]);return w.isRawShaderMaterial===!1&&(M(b,w),v(b,w),b.push(i.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function M(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function v(w,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),b.gradientMap&&o.enable(22),w.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){let b=g[w.type],L;if(b){let O=hi[b];L=rf.clone(O.uniforms)}else L=w.uniforms;return L}function A(w,b){let L;for(let O=0,H=h.length;O<H;O++){let W=h[O];if(W.cacheKey===b){L=W,++L.usedTimes;break}}return L===void 0&&(L=new Bx(i,b,w,r),h.push(L)),L}function T(w){if(--w.usedTimes===0){let b=h.indexOf(w);h[b]=h[h.length-1],h.pop(),w.destroy()}}function I(w){l.remove(w)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:A,releaseProgram:T,releaseShaderCache:I,programs:h,dispose:P}}function kx(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Vx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lf(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Df(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,_,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:_,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=_,p.group=m),t++,p}function o(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,_,m){let p=a(u,d,f,g,_,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Vx),n.length>1&&n.sort(d||Lf),s.length>1&&s.sort(d||Lf)}function h(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Gx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Df,i.set(n,[a])):s>=r.length?(a=new Df,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Wx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new zt};break;case"SpotLight":e={position:new R,direction:new R,color:new zt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new zt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new zt,groundColor:new zt};break;case"RectAreaLight":e={color:new zt,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Xx(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var qx=0;function Yx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Zx(i){let t=new Wx,e=Xx(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);let s=new R,r=new Bt,a=new Bt;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let f=0,g=0,_=0,m=0,p=0,M=0,v=0,x=0,A=0,T=0,I=0;c.sort(Yx);for(let w=0,b=c.length;w<b;w++){let L=c[w],O=L.color,H=L.intensity,W=L.distance,q=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=O.r*H,u+=O.g*H,d+=O.b*H;else if(L.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(L.sh.coefficients[G],H);I++}else if(L.isDirectionalLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let nt=L.shadow,V=e.get(L);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.directionalShadow[f]=V,n.directionalShadowMap[f]=q,n.directionalShadowMatrix[f]=L.shadow.matrix,M++}n.directional[f]=G,f++}else if(L.isSpotLight){let G=t.get(L);G.position.setFromMatrixPosition(L.matrixWorld),G.color.copy(O).multiplyScalar(H),G.distance=W,G.coneCos=Math.cos(L.angle),G.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),G.decay=L.decay,n.spot[_]=G;let nt=L.shadow;if(L.map&&(n.spotLightMap[A]=L.map,A++,nt.updateMatrices(L),L.castShadow&&T++),n.spotLightMatrix[_]=nt.matrix,L.castShadow){let V=e.get(L);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=q,x++}_++}else if(L.isRectAreaLight){let G=t.get(L);G.color.copy(O).multiplyScalar(H),G.halfWidth.set(L.width*.5,0,0),G.halfHeight.set(0,L.height*.5,0),n.rectArea[m]=G,m++}else if(L.isPointLight){let G=t.get(L);if(G.color.copy(L.color).multiplyScalar(L.intensity),G.distance=L.distance,G.decay=L.decay,L.castShadow){let nt=L.shadow,V=e.get(L);V.shadowIntensity=nt.intensity,V.shadowBias=nt.bias,V.shadowNormalBias=nt.normalBias,V.shadowRadius=nt.radius,V.shadowMapSize=nt.mapSize,V.shadowCameraNear=nt.camera.near,V.shadowCameraFar=nt.camera.far,n.pointShadow[g]=V,n.pointShadowMap[g]=q,n.pointShadowMatrix[g]=L.shadow.matrix,v++}n.point[g]=G,g++}else if(L.isHemisphereLight){let G=t.get(L);G.skyColor.copy(L.color).multiplyScalar(H),G.groundColor.copy(L.groundColor).multiplyScalar(H),n.hemi[p]=G,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=mt.LTC_FLOAT_1,n.rectAreaLTC2=mt.LTC_FLOAT_2):(n.rectAreaLTC1=mt.LTC_HALF_1,n.rectAreaLTC2=mt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let P=n.hash;(P.directionalLength!==f||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==v||P.numSpotShadows!==x||P.numSpotMaps!==A||P.numLightProbes!==I)&&(n.directional.length=f,n.spot.length=_,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+A-T,n.spotLightMap.length=A,n.numSpotLightShadowsWithMaps=T,n.numLightProbes=I,P.directionalLength=f,P.pointLength=g,P.spotLength=_,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=v,P.numSpotShadows=x,P.numSpotMaps=A,P.numLightProbes=I,n.version=qx++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){let v=c[p];if(v.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(v.isSpotLight){let x=n.spot[f];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),f++}else if(v.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(v.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(m),d++}else if(v.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(m),_++}}}return{setup:o,setupView:l,state:n}}function Uf(i){let t=new Zx(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function $x(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Uf(i),t.set(s,[o])):r>=a.length?(o=new Uf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`;function Qx(i,t,e){let n=new sr,s=new it,r=new it,a=new de,o=new zo({depthPacking:qd}),l=new Ho,c={},h=e.maxTextureSize,u={[vi]:pn,[pn]:vi,[Bn]:Bn},d=new _n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Jx,fragmentShader:Kx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new we;g.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ph;let p=this.type;this.render=function(T,I,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;let w=i.getRenderTarget(),b=i.getActiveCubeFace(),L=i.getActiveMipmapLevel(),O=i.state;O.setBlending(Si),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let H=p!==li&&this.type===li,W=p===li&&this.type!==li;for(let q=0,G=T.length;q<G;q++){let nt=T[q],V=nt.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let dt=V.getFrameExtents();if(s.multiply(dt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/dt.x),s.x=r.x*dt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/dt.y),s.y=r.y*dt.y,V.mapSize.y=r.y)),V.map===null||H===!0||W===!0){let St=this.type!==li?{minFilter:gn,magFilter:gn}:{};V.map!==null&&V.map.dispose(),V.map=new ni(s.x,s.y,St),V.map.texture.name=nt.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();let yt=V.getViewportCount();for(let St=0;St<yt;St++){let Kt=V.getViewport(St);a.set(r.x*Kt.x,r.y*Kt.y,r.x*Kt.z,r.y*Kt.w),O.viewport(a),V.updateMatrices(nt,St),n=V.getFrustum(),x(I,P,V.camera,nt,this.type)}V.isPointLightShadow!==!0&&this.type===li&&M(V,P),V.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(w,b,L)};function M(T,I){let P=t.update(_);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null&&(T.mapPass=new ni(s.x,s.y)),d.uniforms.shadow_pass.value=T.map.texture,d.uniforms.resolution.value=T.mapSize,d.uniforms.radius.value=T.radius,i.setRenderTarget(T.mapPass),i.clear(),i.renderBufferDirect(I,null,P,d,_,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value=T.mapSize,f.uniforms.radius.value=T.radius,i.setRenderTarget(T.map),i.clear(),i.renderBufferDirect(I,null,P,f,_,null)}function v(T,I,P,w){let b=null,L=P.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(L!==void 0)b=L;else if(b=P.isPointLight===!0?l:o,i.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0||I.alphaToCoverage===!0){let O=b.uuid,H=I.uuid,W=c[O];W===void 0&&(W={},c[O]=W);let q=W[H];q===void 0&&(q=b.clone(),W[H]=q,I.addEventListener("dispose",A)),b=q}if(b.visible=I.visible,b.wireframe=I.wireframe,w===li?b.side=I.shadowSide!==null?I.shadowSide:I.side:b.side=I.shadowSide!==null?I.shadowSide:u[I.side],b.alphaMap=I.alphaMap,b.alphaTest=I.alphaToCoverage===!0?.5:I.alphaTest,b.map=I.map,b.clipShadows=I.clipShadows,b.clippingPlanes=I.clippingPlanes,b.clipIntersection=I.clipIntersection,b.displacementMap=I.displacementMap,b.displacementScale=I.displacementScale,b.displacementBias=I.displacementBias,b.wireframeLinewidth=I.wireframeLinewidth,b.linewidth=I.linewidth,P.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let O=i.properties.get(b);O.light=P}return b}function x(T,I,P,w,b){if(T.visible===!1)return;if(T.layers.test(I.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&b===li)&&(!T.frustumCulled||n.intersectsObject(T))){T.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,T.matrixWorld);let H=t.update(T),W=T.material;if(Array.isArray(W)){let q=H.groups;for(let G=0,nt=q.length;G<nt;G++){let V=q[G],dt=W[V.materialIndex];if(dt&&dt.visible){let yt=v(T,dt,w,b);T.onBeforeShadow(i,T,I,P,H,yt,V),i.renderBufferDirect(P,null,H,yt,T,V),T.onAfterShadow(i,T,I,P,H,yt,V)}}}else if(W.visible){let q=v(T,W,w,b);T.onBeforeShadow(i,T,I,P,H,q,null),i.renderBufferDirect(P,null,H,q,T,null),T.onAfterShadow(i,T,I,P,H,q,null)}}let O=T.children;for(let H=0,W=O.length;H<W;H++)x(O[H],I,P,w,b)}function A(T){T.target.removeEventListener("dispose",A);for(let P in c){let w=c[P],b=T.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var jx={[jo]:tl,[el]:sl,[nl]:rl,[ls]:il,[tl]:jo,[sl]:el,[rl]:nl,[il]:ls};function ty(i,t){function e(){let D=!1,lt=new de,ft=null,wt=new de(0,0,0,0);return{setMask:function(at){ft!==at&&!D&&(i.colorMask(at,at,at,at),ft=at)},setLocked:function(at){D=at},setClear:function(at,K,It,$t,Se){Se===!0&&(at*=$t,K*=$t,It*=$t),lt.set(at,K,It,$t),wt.equals(lt)===!1&&(i.clearColor(at,K,It,$t),wt.copy(lt))},reset:function(){D=!1,ft=null,wt.set(-1,0,0,0)}}}function n(){let D=!1,lt=!1,ft=null,wt=null,at=null;return{setReversed:function(K){if(lt!==K){let It=t.get("EXT_clip_control");K?It.clipControlEXT(It.LOWER_LEFT_EXT,It.ZERO_TO_ONE_EXT):It.clipControlEXT(It.LOWER_LEFT_EXT,It.NEGATIVE_ONE_TO_ONE_EXT),lt=K;let $t=at;at=null,this.setClear($t)}},getReversed:function(){return lt},setTest:function(K){K?et(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(K){ft!==K&&!D&&(i.depthMask(K),ft=K)},setFunc:function(K){if(lt&&(K=jx[K]),wt!==K){switch(K){case jo:i.depthFunc(i.NEVER);break;case tl:i.depthFunc(i.ALWAYS);break;case el:i.depthFunc(i.LESS);break;case ls:i.depthFunc(i.LEQUAL);break;case nl:i.depthFunc(i.EQUAL);break;case il:i.depthFunc(i.GEQUAL);break;case sl:i.depthFunc(i.GREATER);break;case rl:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}wt=K}},setLocked:function(K){D=K},setClear:function(K){at!==K&&(lt&&(K=1-K),i.clearDepth(K),at=K)},reset:function(){D=!1,ft=null,wt=null,at=null,lt=!1}}}function s(){let D=!1,lt=null,ft=null,wt=null,at=null,K=null,It=null,$t=null,Se=null;return{setTest:function(fe){D||(fe?et(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(fe){lt!==fe&&!D&&(i.stencilMask(fe),lt=fe)},setFunc:function(fe,di,Qn){(ft!==fe||wt!==di||at!==Qn)&&(i.stencilFunc(fe,di,Qn),ft=fe,wt=di,at=Qn)},setOp:function(fe,di,Qn){(K!==fe||It!==di||$t!==Qn)&&(i.stencilOp(fe,di,Qn),K=fe,It=di,$t=Qn)},setLocked:function(fe){D=fe},setClear:function(fe){Se!==fe&&(i.clearStencil(fe),Se=fe)},reset:function(){D=!1,lt=null,ft=null,wt=null,at=null,K=null,It=null,$t=null,Se=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,v=null,x=null,A=null,T=null,I=new zt(0,0,0),P=0,w=!1,b=null,L=null,O=null,H=null,W=null,q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,nt=0,V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=nt>=1):V.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=nt>=2);let dt=null,yt={},St=i.getParameter(i.SCISSOR_BOX),Kt=i.getParameter(i.VIEWPORT),oe=new de().fromArray(St),pe=new de().fromArray(Kt);function ce(D,lt,ft,wt){let at=new Uint8Array(4),K=i.createTexture();i.bindTexture(D,K),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let It=0;It<ft;It++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(lt,0,i.RGBA,1,1,wt,0,i.RGBA,i.UNSIGNED_BYTE,at):i.texImage2D(lt+It,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,at);return K}let Y={};Y[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Y[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Y[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),et(i.DEPTH_TEST),a.setFunc(ls),$(!1),Z(fh),et(i.CULL_FACE),tt(Si);function et(D){h[D]!==!0&&(i.enable(D),h[D]=!0)}function Mt(D){h[D]!==!1&&(i.disable(D),h[D]=!1)}function Nt(D,lt){return u[D]!==lt?(i.bindFramebuffer(D,lt),u[D]=lt,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=lt),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=lt),!0):!1}function At(D,lt){let ft=f,wt=!1;if(D){ft=d.get(lt),ft===void 0&&(ft=[],d.set(lt,ft));let at=D.textures;if(ft.length!==at.length||ft[0]!==i.COLOR_ATTACHMENT0){for(let K=0,It=at.length;K<It;K++)ft[K]=i.COLOR_ATTACHMENT0+K;ft.length=at.length,wt=!0}}else ft[0]!==i.BACK&&(ft[0]=i.BACK,wt=!0);wt&&i.drawBuffers(ft)}function se(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let be={[Hi]:i.FUNC_ADD,[xd]:i.FUNC_SUBTRACT,[yd]:i.FUNC_REVERSE_SUBTRACT};be[vd]=i.MIN,be[Md]=i.MAX;let C={[bd]:i.ZERO,[Sd]:i.ONE,[wd]:i.SRC_COLOR,[bo]:i.SRC_ALPHA,[Id]:i.SRC_ALPHA_SATURATE,[Rd]:i.DST_COLOR,[Td]:i.DST_ALPHA,[Ed]:i.ONE_MINUS_SRC_COLOR,[So]:i.ONE_MINUS_SRC_ALPHA,[Cd]:i.ONE_MINUS_DST_COLOR,[Ad]:i.ONE_MINUS_DST_ALPHA,[Pd]:i.CONSTANT_COLOR,[Ld]:i.ONE_MINUS_CONSTANT_COLOR,[Dd]:i.CONSTANT_ALPHA,[Ud]:i.ONE_MINUS_CONSTANT_ALPHA};function tt(D,lt,ft,wt,at,K,It,$t,Se,fe){if(D===Si){_===!0&&(Mt(i.BLEND),_=!1);return}if(_===!1&&(et(i.BLEND),_=!0),D!==_d){if(D!==m||fe!==w){if((p!==Hi||x!==Hi)&&(i.blendEquation(i.FUNC_ADD),p=Hi,x=Hi),fe)switch(D){case Mi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rn:i.blendFunc(i.ONE,i.ONE);break;case mh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case gh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Mi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case rn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case mh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,v=null,A=null,T=null,I.set(0,0,0),P=0,m=D,w=fe}return}at=at||lt,K=K||ft,It=It||wt,(lt!==p||at!==x)&&(i.blendEquationSeparate(be[lt],be[at]),p=lt,x=at),(ft!==M||wt!==v||K!==A||It!==T)&&(i.blendFuncSeparate(C[ft],C[wt],C[K],C[It]),M=ft,v=wt,A=K,T=It),($t.equals(I)===!1||Se!==P)&&(i.blendColor($t.r,$t.g,$t.b,Se),I.copy($t),P=Se),m=D,w=!1}function J(D,lt){D.side===Bn?Mt(i.CULL_FACE):et(i.CULL_FACE);let ft=D.side===pn;lt&&(ft=!ft),$(ft),D.blending===Mi&&D.transparent===!1?tt(Si):tt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let wt=D.stencilWrite;o.setTest(wt),wt&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),st(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function $(D){b!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),b=D)}function Z(D){D!==md?(et(i.CULL_FACE),D!==L&&(D===fh?i.cullFace(i.BACK):D===gd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),L=D}function ht(D){D!==O&&(G&&i.lineWidth(D),O=D)}function st(D,lt,ft){D?(et(i.POLYGON_OFFSET_FILL),(H!==lt||W!==ft)&&(i.polygonOffset(lt,ft),H=lt,W=ft)):Mt(i.POLYGON_OFFSET_FILL)}function ut(D){D?et(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function Zt(D){D===void 0&&(D=i.TEXTURE0+q-1),dt!==D&&(i.activeTexture(D),dt=D)}function Xt(D,lt,ft){ft===void 0&&(dt===null?ft=i.TEXTURE0+q-1:ft=dt);let wt=yt[ft];wt===void 0&&(wt={type:void 0,texture:void 0},yt[ft]=wt),(wt.type!==D||wt.texture!==lt)&&(dt!==ft&&(i.activeTexture(ft),dt=ft),i.bindTexture(D,lt||Y[D]),wt.type=D,wt.texture=lt)}function E(){let D=yt[dt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function y(){try{i.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function F(){try{i.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{i.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{i.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function X(){try{i.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{i.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ct(){try{i.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Rt(){try{i.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ct(){try{i.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function rt(){try{i.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function xt(D){oe.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),oe.copy(D))}function Vt(D){pe.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),pe.copy(D))}function Dt(D,lt){let ft=c.get(lt);ft===void 0&&(ft=new WeakMap,c.set(lt,ft));let wt=ft.get(D);wt===void 0&&(wt=i.getUniformBlockIndex(lt,D.name),ft.set(D,wt))}function gt(D,lt){let wt=c.get(lt).get(D);l.get(lt)!==wt&&(i.uniformBlockBinding(lt,wt,D.__bindingPointIndex),l.set(lt,wt))}function te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},dt=null,yt={},u={},d=new WeakMap,f=[],g=null,_=!1,m=null,p=null,M=null,v=null,x=null,A=null,T=null,I=new zt(0,0,0),P=0,w=!1,b=null,L=null,O=null,H=null,W=null,oe.set(0,0,i.canvas.width,i.canvas.height),pe.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:et,disable:Mt,bindFramebuffer:Nt,drawBuffers:At,useProgram:se,setBlending:tt,setMaterial:J,setFlipSided:$,setCullFace:Z,setLineWidth:ht,setPolygonOffset:st,setScissorTest:ut,activeTexture:Zt,bindTexture:Xt,unbindTexture:E,compressedTexImage2D:y,compressedTexImage3D:F,texImage2D:Ct,texImage3D:rt,updateUBOMapping:Dt,uniformBlockBinding:gt,texStorage2D:ct,texStorage3D:Rt,texSubImage2D:k,texSubImage3D:j,compressedTexSubImage2D:X,compressedTexSubImage3D:Pt,scissor:xt,viewport:Vt,reset:te}}function ey(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(E,y){return f?new OffscreenCanvas(E,y):Jr("canvas")}function _(E,y,F){let k=1,j=Xt(E);if((j.width>F||j.height>F)&&(k=F/Math.max(j.width,j.height)),k<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let X=Math.floor(k*j.width),Pt=Math.floor(k*j.height);u===void 0&&(u=g(X,Pt));let ct=y?g(X,Pt):u;return ct.width=X,ct.height=Pt,ct.getContext("2d").drawImage(E,0,0,X,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+X+"x"+Pt+")."),ct}else return"data"in E&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function m(E){return E.generateMipmaps}function p(E){i.generateMipmap(E)}function M(E){return E.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?i.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function v(E,y,F,k,j=!1){if(E!==null){if(i[E]!==void 0)return i[E];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let X=y;if(y===i.RED&&(F===i.FLOAT&&(X=i.R32F),F===i.HALF_FLOAT&&(X=i.R16F),F===i.UNSIGNED_BYTE&&(X=i.R8)),y===i.RED_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.R8UI),F===i.UNSIGNED_SHORT&&(X=i.R16UI),F===i.UNSIGNED_INT&&(X=i.R32UI),F===i.BYTE&&(X=i.R8I),F===i.SHORT&&(X=i.R16I),F===i.INT&&(X=i.R32I)),y===i.RG&&(F===i.FLOAT&&(X=i.RG32F),F===i.HALF_FLOAT&&(X=i.RG16F),F===i.UNSIGNED_BYTE&&(X=i.RG8)),y===i.RG_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RG8UI),F===i.UNSIGNED_SHORT&&(X=i.RG16UI),F===i.UNSIGNED_INT&&(X=i.RG32UI),F===i.BYTE&&(X=i.RG8I),F===i.SHORT&&(X=i.RG16I),F===i.INT&&(X=i.RG32I)),y===i.RGB_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGB8UI),F===i.UNSIGNED_SHORT&&(X=i.RGB16UI),F===i.UNSIGNED_INT&&(X=i.RGB32UI),F===i.BYTE&&(X=i.RGB8I),F===i.SHORT&&(X=i.RGB16I),F===i.INT&&(X=i.RGB32I)),y===i.RGBA_INTEGER&&(F===i.UNSIGNED_BYTE&&(X=i.RGBA8UI),F===i.UNSIGNED_SHORT&&(X=i.RGBA16UI),F===i.UNSIGNED_INT&&(X=i.RGBA32UI),F===i.BYTE&&(X=i.RGBA8I),F===i.SHORT&&(X=i.RGBA16I),F===i.INT&&(X=i.RGBA32I)),y===i.RGB&&(F===i.UNSIGNED_INT_5_9_9_9_REV&&(X=i.RGB9_E5),F===i.UNSIGNED_INT_10F_11F_11F_REV&&(X=i.R11F_G11F_B10F)),y===i.RGBA){let Pt=j?Zr:he.getTransfer(k);F===i.FLOAT&&(X=i.RGBA32F),F===i.HALF_FLOAT&&(X=i.RGBA16F),F===i.UNSIGNED_BYTE&&(X=Pt===me?i.SRGB8_ALPHA8:i.RGBA8),F===i.UNSIGNED_SHORT_4_4_4_4&&(X=i.RGBA4),F===i.UNSIGNED_SHORT_5_5_5_1&&(X=i.RGB5_A1)}return(X===i.R16F||X===i.R32F||X===i.RG16F||X===i.RG32F||X===i.RGBA16F||X===i.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(E,y){let F;return E?y===null||y===Wi||y===gr?F=i.DEPTH24_STENCIL8:y===zn?F=i.DEPTH32F_STENCIL8:y===pr&&(F=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Wi||y===gr?F=i.DEPTH_COMPONENT24:y===zn?F=i.DEPTH_COMPONENT32F:y===pr&&(F=i.DEPTH_COMPONENT16),F}function A(E,y){return m(E)===!0||E.isFramebufferTexture&&E.minFilter!==gn&&E.minFilter!==Tn?Math.log2(Math.max(y.width,y.height))+1:E.mipmaps!==void 0&&E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?y.mipmaps.length:1}function T(E){let y=E.target;y.removeEventListener("dispose",T),P(y),y.isVideoTexture&&h.delete(y)}function I(E){let y=E.target;y.removeEventListener("dispose",I),b(y)}function P(E){let y=n.get(E);if(y.__webglInit===void 0)return;let F=E.source,k=d.get(F);if(k){let j=k[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&w(E),Object.keys(k).length===0&&d.delete(F)}n.remove(E)}function w(E){let y=n.get(E);i.deleteTexture(y.__webglTexture);let F=E.source,k=d.get(F);delete k[y.__cacheKey],a.memory.textures--}function b(E){let y=n.get(E);if(E.depthTexture&&(E.depthTexture.dispose(),n.remove(E.depthTexture)),E.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(y.__webglFramebuffer[k]))for(let j=0;j<y.__webglFramebuffer[k].length;j++)i.deleteFramebuffer(y.__webglFramebuffer[k][j]);else i.deleteFramebuffer(y.__webglFramebuffer[k]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[k])}else{if(Array.isArray(y.__webglFramebuffer))for(let k=0;k<y.__webglFramebuffer.length;k++)i.deleteFramebuffer(y.__webglFramebuffer[k]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let k=0;k<y.__webglColorRenderbuffer.length;k++)y.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[k]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let F=E.textures;for(let k=0,j=F.length;k<j;k++){let X=n.get(F[k]);X.__webglTexture&&(i.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(F[k])}n.remove(E)}let L=0;function O(){L=0}function H(){let E=L;return E>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+E+" texture units while this GPU supports only "+s.maxTextures),L+=1,E}function W(E){let y=[];return y.push(E.wrapS),y.push(E.wrapT),y.push(E.wrapR||0),y.push(E.magFilter),y.push(E.minFilter),y.push(E.anisotropy),y.push(E.internalFormat),y.push(E.format),y.push(E.type),y.push(E.generateMipmaps),y.push(E.premultiplyAlpha),y.push(E.flipY),y.push(E.unpackAlignment),y.push(E.colorSpace),y.join()}function q(E,y){let F=n.get(E);if(E.isVideoTexture&&ut(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&F.__version!==E.version){let k=E.image;if(k===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(k.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(F,E,y);return}}else E.isExternalTexture&&(F.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,F.__webglTexture,i.TEXTURE0+y)}function G(E,y){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Y(F,E,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,F.__webglTexture,i.TEXTURE0+y)}function nt(E,y){let F=n.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&F.__version!==E.version){Y(F,E,y);return}e.bindTexture(i.TEXTURE_3D,F.__webglTexture,i.TEXTURE0+y)}function V(E,y){let F=n.get(E);if(E.version>0&&F.__version!==E.version){et(F,E,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture,i.TEXTURE0+y)}let dt={[Zs]:i.REPEAT,[zi]:i.CLAMP_TO_EDGE,[wo]:i.MIRRORED_REPEAT},yt={[gn]:i.NEAREST,[Wd]:i.NEAREST_MIPMAP_NEAREST,[Aa]:i.NEAREST_MIPMAP_LINEAR,[Tn]:i.LINEAR,[cl]:i.LINEAR_MIPMAP_NEAREST,[ci]:i.LINEAR_MIPMAP_LINEAR},St={[Zd]:i.NEVER,[tf]:i.ALWAYS,[$d]:i.LESS,[Ah]:i.LEQUAL,[Jd]:i.EQUAL,[jd]:i.GEQUAL,[Kd]:i.GREATER,[Qd]:i.NOTEQUAL};function Kt(E,y){if(y.type===zn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Tn||y.magFilter===cl||y.magFilter===Aa||y.magFilter===ci||y.minFilter===Tn||y.minFilter===cl||y.minFilter===Aa||y.minFilter===ci)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(E,i.TEXTURE_WRAP_S,dt[y.wrapS]),i.texParameteri(E,i.TEXTURE_WRAP_T,dt[y.wrapT]),(E===i.TEXTURE_3D||E===i.TEXTURE_2D_ARRAY)&&i.texParameteri(E,i.TEXTURE_WRAP_R,dt[y.wrapR]),i.texParameteri(E,i.TEXTURE_MAG_FILTER,yt[y.magFilter]),i.texParameteri(E,i.TEXTURE_MIN_FILTER,yt[y.minFilter]),y.compareFunction&&(i.texParameteri(E,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(E,i.TEXTURE_COMPARE_FUNC,St[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===gn||y.minFilter!==Aa&&y.minFilter!==ci||y.type===zn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");i.texParameterf(E,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function oe(E,y){let F=!1;E.__webglInit===void 0&&(E.__webglInit=!0,y.addEventListener("dispose",T));let k=y.source,j=d.get(k);j===void 0&&(j={},d.set(k,j));let X=W(y);if(X!==E.__cacheKey){j[X]===void 0&&(j[X]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,F=!0),j[X].usedTimes++;let Pt=j[E.__cacheKey];Pt!==void 0&&(j[E.__cacheKey].usedTimes--,Pt.usedTimes===0&&w(y)),E.__cacheKey=X,E.__webglTexture=j[X].texture}return F}function pe(E,y,F){return Math.floor(Math.floor(E/F)/y)}function ce(E,y,F,k){let X=E.updateRanges;if(X.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,F,k,y.data);else{X.sort((rt,xt)=>rt.start-xt.start);let Pt=0;for(let rt=1;rt<X.length;rt++){let xt=X[Pt],Vt=X[rt],Dt=xt.start+xt.count,gt=pe(Vt.start,y.width,4),te=pe(xt.start,y.width,4);Vt.start<=Dt+1&&gt===te&&pe(Vt.start+Vt.count-1,y.width,4)===gt?xt.count=Math.max(xt.count,Vt.start+Vt.count-xt.start):(++Pt,X[Pt]=Vt)}X.length=Pt+1;let ct=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),Ct=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let rt=0,xt=X.length;rt<xt;rt++){let Vt=X[rt],Dt=Math.floor(Vt.start/4),gt=Math.ceil(Vt.count/4),te=Dt%y.width,D=Math.floor(Dt/y.width),lt=gt,ft=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,te),i.pixelStorei(i.UNPACK_SKIP_ROWS,D),e.texSubImage2D(i.TEXTURE_2D,0,te,D,lt,ft,F,k,y.data)}E.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,ct),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Ct)}}function Y(E,y,F){let k=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(k=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(k=i.TEXTURE_3D);let j=oe(E,y),X=y.source;e.bindTexture(k,E.__webglTexture,i.TEXTURE0+F);let Pt=n.get(X);if(X.version!==Pt.__version||j===!0){e.activeTexture(i.TEXTURE0+F);let ct=he.getPrimaries(he.workingColorSpace),Rt=y.colorSpace===Ei?null:he.getPrimaries(y.colorSpace),Ct=y.colorSpace===Ei||ct===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct);let rt=_(y.image,!1,s.maxTextureSize);rt=Zt(y,rt);let xt=r.convert(y.format,y.colorSpace),Vt=r.convert(y.type),Dt=v(y.internalFormat,xt,Vt,y.colorSpace,y.isVideoTexture);Kt(k,y);let gt,te=y.mipmaps,D=y.isVideoTexture!==!0,lt=Pt.__version===void 0||j===!0,ft=X.dataReady,wt=A(y,rt);if(y.isDepthTexture)Dt=x(y.format===_r,y.type),lt&&(D?e.texStorage2D(i.TEXTURE_2D,1,Dt,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Dt,rt.width,rt.height,0,xt,Vt,null));else if(y.isDataTexture)if(te.length>0){D&&lt&&e.texStorage2D(i.TEXTURE_2D,wt,Dt,te[0].width,te[0].height);for(let at=0,K=te.length;at<K;at++)gt=te[at],D?ft&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,gt.width,gt.height,xt,Vt,gt.data):e.texImage2D(i.TEXTURE_2D,at,Dt,gt.width,gt.height,0,xt,Vt,gt.data);y.generateMipmaps=!1}else D?(lt&&e.texStorage2D(i.TEXTURE_2D,wt,Dt,rt.width,rt.height),ft&&ce(y,rt,xt,Vt)):e.texImage2D(i.TEXTURE_2D,0,Dt,rt.width,rt.height,0,xt,Vt,rt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){D&&lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Dt,te[0].width,te[0].height,rt.depth);for(let at=0,K=te.length;at<K;at++)if(gt=te[at],y.format!==In)if(xt!==null)if(D){if(ft)if(y.layerUpdates.size>0){let It=Nh(gt.width,gt.height,y.format,y.type);for(let $t of y.layerUpdates){let Se=gt.data.subarray($t*It/gt.data.BYTES_PER_ELEMENT,($t+1)*It/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,$t,gt.width,gt.height,1,xt,Se)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,gt.width,gt.height,rt.depth,xt,gt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,at,Dt,gt.width,gt.height,rt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ft&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,at,0,0,0,gt.width,gt.height,rt.depth,xt,Vt,gt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,at,Dt,gt.width,gt.height,rt.depth,0,xt,Vt,gt.data)}else{D&&lt&&e.texStorage2D(i.TEXTURE_2D,wt,Dt,te[0].width,te[0].height);for(let at=0,K=te.length;at<K;at++)gt=te[at],y.format!==In?xt!==null?D?ft&&e.compressedTexSubImage2D(i.TEXTURE_2D,at,0,0,gt.width,gt.height,xt,gt.data):e.compressedTexImage2D(i.TEXTURE_2D,at,Dt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ft&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,gt.width,gt.height,xt,Vt,gt.data):e.texImage2D(i.TEXTURE_2D,at,Dt,gt.width,gt.height,0,xt,Vt,gt.data)}else if(y.isDataArrayTexture)if(D){if(lt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,wt,Dt,rt.width,rt.height,rt.depth),ft)if(y.layerUpdates.size>0){let at=Nh(rt.width,rt.height,y.format,y.type);for(let K of y.layerUpdates){let It=rt.data.subarray(K*at/rt.data.BYTES_PER_ELEMENT,(K+1)*at/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,rt.width,rt.height,1,xt,Vt,It)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,xt,Vt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Dt,rt.width,rt.height,rt.depth,0,xt,Vt,rt.data);else if(y.isData3DTexture)D?(lt&&e.texStorage3D(i.TEXTURE_3D,wt,Dt,rt.width,rt.height,rt.depth),ft&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,xt,Vt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Dt,rt.width,rt.height,rt.depth,0,xt,Vt,rt.data);else if(y.isFramebufferTexture){if(lt)if(D)e.texStorage2D(i.TEXTURE_2D,wt,Dt,rt.width,rt.height);else{let at=rt.width,K=rt.height;for(let It=0;It<wt;It++)e.texImage2D(i.TEXTURE_2D,It,Dt,at,K,0,xt,Vt,null),at>>=1,K>>=1}}else if(te.length>0){if(D&&lt){let at=Xt(te[0]);e.texStorage2D(i.TEXTURE_2D,wt,Dt,at.width,at.height)}for(let at=0,K=te.length;at<K;at++)gt=te[at],D?ft&&e.texSubImage2D(i.TEXTURE_2D,at,0,0,xt,Vt,gt):e.texImage2D(i.TEXTURE_2D,at,Dt,xt,Vt,gt);y.generateMipmaps=!1}else if(D){if(lt){let at=Xt(rt);e.texStorage2D(i.TEXTURE_2D,wt,Dt,at.width,at.height)}ft&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Vt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Dt,xt,Vt,rt);m(y)&&p(k),Pt.__version=X.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function et(E,y,F){if(y.image.length!==6)return;let k=oe(E,y),j=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,E.__webglTexture,i.TEXTURE0+F);let X=n.get(j);if(j.version!==X.__version||k===!0){e.activeTexture(i.TEXTURE0+F);let Pt=he.getPrimaries(he.workingColorSpace),ct=y.colorSpace===Ei?null:he.getPrimaries(y.colorSpace),Rt=y.colorSpace===Ei||Pt===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let Ct=y.isCompressedTexture||y.image[0].isCompressedTexture,rt=y.image[0]&&y.image[0].isDataTexture,xt=[];for(let K=0;K<6;K++)!Ct&&!rt?xt[K]=_(y.image[K],!0,s.maxCubemapSize):xt[K]=rt?y.image[K].image:y.image[K],xt[K]=Zt(y,xt[K]);let Vt=xt[0],Dt=r.convert(y.format,y.colorSpace),gt=r.convert(y.type),te=v(y.internalFormat,Dt,gt,y.colorSpace),D=y.isVideoTexture!==!0,lt=X.__version===void 0||k===!0,ft=j.dataReady,wt=A(y,Vt);Kt(i.TEXTURE_CUBE_MAP,y);let at;if(Ct){D&&lt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,te,Vt.width,Vt.height);for(let K=0;K<6;K++){at=xt[K].mipmaps;for(let It=0;It<at.length;It++){let $t=at[It];y.format!==In?Dt!==null?D?ft&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,It,0,0,$t.width,$t.height,Dt,$t.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,It,te,$t.width,$t.height,0,$t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,It,0,0,$t.width,$t.height,Dt,gt,$t.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,It,te,$t.width,$t.height,0,Dt,gt,$t.data)}}}else{if(at=y.mipmaps,D&&lt){at.length>0&&wt++;let K=Xt(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,wt,te,K.width,K.height)}for(let K=0;K<6;K++)if(rt){D?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,xt[K].width,xt[K].height,Dt,gt,xt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,te,xt[K].width,xt[K].height,0,Dt,gt,xt[K].data);for(let It=0;It<at.length;It++){let Se=at[It].image[K].image;D?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,It+1,0,0,Se.width,Se.height,Dt,gt,Se.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,It+1,te,Se.width,Se.height,0,Dt,gt,Se.data)}}else{D?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Dt,gt,xt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,te,Dt,gt,xt[K]);for(let It=0;It<at.length;It++){let $t=at[It];D?ft&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,It+1,0,0,Dt,gt,$t.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,It+1,te,Dt,gt,$t.image[K])}}}m(y)&&p(i.TEXTURE_CUBE_MAP),X.__version=j.version,y.onUpdate&&y.onUpdate(y)}E.__version=y.version}function Mt(E,y,F,k,j,X){let Pt=r.convert(F.format,F.colorSpace),ct=r.convert(F.type),Rt=v(F.internalFormat,Pt,ct,F.colorSpace),Ct=n.get(y),rt=n.get(F);if(rt.__renderTarget=y,!Ct.__hasExternalTextures){let xt=Math.max(1,y.width>>X),Vt=Math.max(1,y.height>>X);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,X,Rt,xt,Vt,y.depth,0,Pt,ct,null):e.texImage2D(j,X,Rt,xt,Vt,0,Pt,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,E),st(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,k,j,rt.__webglTexture,0,ht(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,k,j,rt.__webglTexture,X),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Nt(E,y,F){if(i.bindRenderbuffer(i.RENDERBUFFER,E),y.depthBuffer){let k=y.depthTexture,j=k&&k.isDepthTexture?k.type:null,X=x(y.stencilBuffer,j),Pt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=ht(y);st(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,X,y.width,y.height):F?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,X,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,X,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,E)}else{let k=y.textures;for(let j=0;j<k.length;j++){let X=k[j],Pt=r.convert(X.format,X.colorSpace),ct=r.convert(X.type),Rt=v(X.internalFormat,Pt,ct,X.colorSpace),Ct=ht(y);F&&st(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Ct,Rt,y.width,y.height):st(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Ct,Rt,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function At(E,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,E),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let k=n.get(y.depthTexture);k.__renderTarget=y,(!k.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q(y.depthTexture,0);let j=k.__webglTexture,X=ht(y);if(y.depthTexture.format===$s)st(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(y.depthTexture.format===_r)st(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,X):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function se(E){let y=n.get(E),F=E.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==E.depthTexture){let k=E.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),k){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,k.removeEventListener("dispose",j)};k.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=k}if(E.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");let k=E.texture.mipmaps;k&&k.length>0?At(y.__webglFramebuffer[0],E):At(y.__webglFramebuffer,E)}else if(F){y.__webglDepthbuffer=[];for(let k=0;k<6;k++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[k]),y.__webglDepthbuffer[k]===void 0)y.__webglDepthbuffer[k]=i.createRenderbuffer(),Nt(y.__webglDepthbuffer[k],E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[k];i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}}else{let k=E.texture.mipmaps;if(k&&k.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),Nt(y.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,X),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,X)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function be(E,y,F){let k=n.get(E);y!==void 0&&Mt(k.__webglFramebuffer,E,E.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),F!==void 0&&se(E)}function C(E){let y=E.texture,F=n.get(E),k=n.get(y);E.addEventListener("dispose",I);let j=E.textures,X=E.isWebGLCubeRenderTarget===!0,Pt=j.length>1;if(Pt||(k.__webglTexture===void 0&&(k.__webglTexture=i.createTexture()),k.__version=y.version,a.memory.textures++),X){F.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[ct]=[];for(let Rt=0;Rt<y.mipmaps.length;Rt++)F.__webglFramebuffer[ct][Rt]=i.createFramebuffer()}else F.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let ct=0;ct<y.mipmaps.length;ct++)F.__webglFramebuffer[ct]=i.createFramebuffer()}else F.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let ct=0,Rt=j.length;ct<Rt;ct++){let Ct=n.get(j[ct]);Ct.__webglTexture===void 0&&(Ct.__webglTexture=i.createTexture(),a.memory.textures++)}if(E.samples>0&&st(E)===!1){F.__webglMultisampledFramebuffer=i.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ct=0;ct<j.length;ct++){let Rt=j[ct];F.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,F.__webglColorRenderbuffer[ct]);let Ct=r.convert(Rt.format,Rt.colorSpace),rt=r.convert(Rt.type),xt=v(Rt.internalFormat,Ct,rt,Rt.colorSpace,E.isXRRenderTarget===!0),Vt=ht(E);i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,xt,E.width,E.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,F.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),E.depthBuffer&&(F.__webglDepthRenderbuffer=i.createRenderbuffer(),Nt(F.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(X){e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,y);for(let ct=0;ct<6;ct++)if(y.mipmaps&&y.mipmaps.length>0)for(let Rt=0;Rt<y.mipmaps.length;Rt++)Mt(F.__webglFramebuffer[ct][Rt],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,Rt);else Mt(F.__webglFramebuffer[ct],E,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(y)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ct=0,Rt=j.length;ct<Rt;ct++){let Ct=j[ct],rt=n.get(Ct),xt=i.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(xt=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,rt.__webglTexture),Kt(xt,Ct),Mt(F.__webglFramebuffer,E,Ct,i.COLOR_ATTACHMENT0+ct,xt,0),m(Ct)&&p(xt)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(ct=E.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,k.__webglTexture),Kt(ct,y),y.mipmaps&&y.mipmaps.length>0)for(let Rt=0;Rt<y.mipmaps.length;Rt++)Mt(F.__webglFramebuffer[Rt],E,y,i.COLOR_ATTACHMENT0,ct,Rt);else Mt(F.__webglFramebuffer,E,y,i.COLOR_ATTACHMENT0,ct,0);m(y)&&p(ct),e.unbindTexture()}E.depthBuffer&&se(E)}function tt(E){let y=E.textures;for(let F=0,k=y.length;F<k;F++){let j=y[F];if(m(j)){let X=M(E),Pt=n.get(j).__webglTexture;e.bindTexture(X,Pt),p(X),e.unbindTexture()}}}let J=[],$=[];function Z(E){if(E.samples>0){if(st(E)===!1){let y=E.textures,F=E.width,k=E.height,j=i.COLOR_BUFFER_BIT,X=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(E),ct=y.length>1;if(ct)for(let Ct=0;Ct<y.length;Ct++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer);let Rt=E.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Ct=0;Ct<y.length;Ct++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ct]);let rt=n.get(y[Ct]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,rt,0)}i.blitFramebuffer(0,0,F,k,0,0,F,k,j,i.NEAREST),l===!0&&(J.length=0,$.length=0,J.push(i.COLOR_ATTACHMENT0+Ct),E.depthBuffer&&E.resolveDepthBuffer===!1&&(J.push(X),$.push(X),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,$)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,J))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let Ct=0;Ct<y.length;Ct++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[Ct]);let rt=n.get(y[Ct]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Ct,i.TEXTURE_2D,rt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.resolveDepthBuffer===!1&&l){let y=E.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function ht(E){return Math.min(s.maxSamples,E.samples)}function st(E){let y=n.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ut(E){let y=a.render.frame;h.get(E)!==y&&(h.set(E,y),E.update())}function Zt(E,y){let F=E.colorSpace,k=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||F!==cs&&F!==Ei&&(he.getTransfer(F)===me?(k!==In||j!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function Xt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=O,this.setTexture2D=q,this.setTexture2DArray=G,this.setTexture3D=nt,this.setTextureCube=V,this.rebindTextures=be,this.setupRenderTarget=C,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=se,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=st}function ny(i,t){function e(n,s=Ei){let r,a=he.getTransfer(s);if(n===Yn)return i.UNSIGNED_BYTE;if(n===ul)return i.UNSIGNED_SHORT_4_4_4_4;if(n===dl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===yh)return i.BYTE;if(n===vh)return i.SHORT;if(n===pr)return i.UNSIGNED_SHORT;if(n===hl)return i.INT;if(n===Wi)return i.UNSIGNED_INT;if(n===zn)return i.FLOAT;if(n===mr)return i.HALF_FLOAT;if(n===Sh)return i.ALPHA;if(n===wh)return i.RGB;if(n===In)return i.RGBA;if(n===$s)return i.DEPTH_COMPONENT;if(n===_r)return i.DEPTH_STENCIL;if(n===fl)return i.RED;if(n===pl)return i.RED_INTEGER;if(n===Eh)return i.RG;if(n===ml)return i.RG_INTEGER;if(n===gl)return i.RGBA_INTEGER;if(n===Ra||n===Ca||n===Ia||n===Pa)if(a===me)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ra)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ra)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ca)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ia)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Pa)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===_l||n===xl||n===yl||n===vl)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===_l)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===xl)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vl)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ml||n===bl||n===Sl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ml||n===bl)return a===me?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Sl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===wl||n===El||n===Tl||n===Al||n===Rl||n===Cl||n===Il||n===Pl||n===Ll||n===Dl||n===Ul||n===Nl||n===Fl||n===Ol)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===wl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===El)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Tl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Al)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Rl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Cl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Il)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Pl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ll)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ul)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Nl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fl)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Ol)return a===me?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Bl||n===zl||n===Hl)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Bl)return a===me?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Hl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===kl||n===Vl||n===Gl||n===Wl)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kl)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Vl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Gl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===gr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var iy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,sy=`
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

}`,Zh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new la(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new _n({vertexShader:iy,fragmentShader:sy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new On(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},$h=class extends bi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",m=new Zh,p={},M=e.getContextAttributes(),v=null,x=null,A=[],T=[],I=new it,P=null,w=new $e;w.viewport=new de;let b=new $e;b.viewport=new de;let L=[w,b],O=new Ko,H=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let et=A[Y];return et===void 0&&(et=new js,A[Y]=et),et.getTargetRaySpace()},this.getControllerGrip=function(Y){let et=A[Y];return et===void 0&&(et=new js,A[Y]=et),et.getGripSpace()},this.getHand=function(Y){let et=A[Y];return et===void 0&&(et=new js,A[Y]=et),et.getHandSpace()};function q(Y){let et=T.indexOf(Y.inputSource);if(et===-1)return;let Mt=A[et];Mt!==void 0&&(Mt.update(Y.inputSource,Y.frame,c||a),Mt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){s.removeEventListener("select",q),s.removeEventListener("selectstart",q),s.removeEventListener("selectend",q),s.removeEventListener("squeeze",q),s.removeEventListener("squeezestart",q),s.removeEventListener("squeezeend",q),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",nt);for(let Y=0;Y<A.length;Y++){let et=T[Y];et!==null&&(T[Y]=null,A[Y].disconnect(et))}H=null,W=null,m.reset();for(let Y in p)delete p[Y];t.setRenderTarget(v),f=null,d=null,u=null,s=null,x=null,ce.stop(),n.isPresenting=!1,t.setPixelRatio(P),t.setSize(I.width,I.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(v=t.getRenderTarget(),s.addEventListener("select",q),s.addEventListener("selectstart",q),s.addEventListener("selectend",q),s.addEventListener("squeeze",q),s.addEventListener("squeezestart",q),s.addEventListener("squeezeend",q),s.addEventListener("end",G),s.addEventListener("inputsourceschange",nt),M.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(I),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Mt=null,Nt=null,At=null;M.depth&&(At=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Mt=M.stencil?_r:$s,Nt=M.stencil?gr:Wi);let se={colorFormat:e.RGBA8,depthFormat:At,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(se),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new ni(d.textureWidth,d.textureHeight,{format:In,type:Yn,depthTexture:new oa(d.textureWidth,d.textureHeight,Nt,void 0,void 0,void 0,void 0,void 0,void 0,Mt),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let Mt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Mt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new ni(f.framebufferWidth,f.framebufferHeight,{format:In,type:Yn,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ce.setContext(s),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function nt(Y){for(let et=0;et<Y.removed.length;et++){let Mt=Y.removed[et],Nt=T.indexOf(Mt);Nt>=0&&(T[Nt]=null,A[Nt].disconnect(Mt))}for(let et=0;et<Y.added.length;et++){let Mt=Y.added[et],Nt=T.indexOf(Mt);if(Nt===-1){for(let se=0;se<A.length;se++)if(se>=T.length){T.push(Mt),Nt=se;break}else if(T[se]===null){T[se]=Mt,Nt=se;break}if(Nt===-1)break}let At=A[Nt];At&&At.connect(Mt)}}let V=new R,dt=new R;function yt(Y,et,Mt){V.setFromMatrixPosition(et.matrixWorld),dt.setFromMatrixPosition(Mt.matrixWorld);let Nt=V.distanceTo(dt),At=et.projectionMatrix.elements,se=Mt.projectionMatrix.elements,be=At[14]/(At[10]-1),C=At[14]/(At[10]+1),tt=(At[9]+1)/At[5],J=(At[9]-1)/At[5],$=(At[8]-1)/At[0],Z=(se[8]+1)/se[0],ht=be*$,st=be*Z,ut=Nt/(-$+Z),Zt=ut*-$;if(et.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Zt),Y.translateZ(ut),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),At[10]===-1)Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Xt=be+ut,E=C+ut,y=ht-Zt,F=st+(Nt-Zt),k=tt*C/E*Xt,j=J*C/E*Xt;Y.projectionMatrix.makePerspective(y,F,k,j,Xt,E),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function St(Y,et){et===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(et.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let et=Y.near,Mt=Y.far;m.texture!==null&&(m.depthNear>0&&(et=m.depthNear),m.depthFar>0&&(Mt=m.depthFar)),O.near=b.near=w.near=et,O.far=b.far=w.far=Mt,(H!==O.near||W!==O.far)&&(s.updateRenderState({depthNear:O.near,depthFar:O.far}),H=O.near,W=O.far),O.layers.mask=Y.layers.mask|6,w.layers.mask=O.layers.mask&3,b.layers.mask=O.layers.mask&5;let Nt=Y.parent,At=O.cameras;St(O,Nt);for(let se=0;se<At.length;se++)St(At[se],Nt);At.length===2?yt(O,w,b):O.projectionMatrix.copy(w.projectionMatrix),Kt(Y,O,Nt)};function Kt(Y,et,Mt){Mt===null?Y.matrix.copy(et.matrixWorld):(Y.matrix.copy(Mt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(et.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(et.projectionMatrix),Y.projectionMatrixInverse.copy(et.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ao*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(O)},this.getCameraTexture=function(Y){return p[Y]};let oe=null;function pe(Y,et){if(h=et.getViewerPose(c||a),g=et,h!==null){let Mt=h.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let Nt=!1;Mt.length!==O.cameras.length&&(O.cameras.length=0,Nt=!0);for(let C=0;C<Mt.length;C++){let tt=Mt[C],J=null;if(f!==null)J=f.getViewport(tt);else{let Z=u.getViewSubImage(d,tt);J=Z.viewport,C===0&&(t.setRenderTargetTextures(x,Z.colorTexture,Z.depthStencilTexture),t.setRenderTarget(x))}let $=L[C];$===void 0&&($=new $e,$.layers.enable(C),$.viewport=new de,L[C]=$),$.matrix.fromArray(tt.transform.matrix),$.matrix.decompose($.position,$.quaternion,$.scale),$.projectionMatrix.fromArray(tt.projectionMatrix),$.projectionMatrixInverse.copy($.projectionMatrix).invert(),$.viewport.set(J.x,J.y,J.width,J.height),C===0&&(O.matrix.copy($.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),Nt===!0&&O.cameras.push($)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=n.getBinding();let C=u.getDepthInformation(Mt[0]);C&&C.isValid&&C.texture&&m.init(C,s.renderState)}if(At&&At.includes("camera-access")&&_){t.state.unbindTexture(),u=n.getBinding();for(let C=0;C<Mt.length;C++){let tt=Mt[C].camera;if(tt){let J=p[tt];J||(J=new la,p[tt]=J);let $=u.getCameraImage(tt);J.sourceTexture=$}}}}for(let Mt=0;Mt<A.length;Mt++){let Nt=T[Mt],At=A[Mt];Nt!==null&&At!==void 0&&At.update(Nt,et,c||a)}oe&&oe(Y,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let ce=new Nf;ce.setAnimationLoop(pe),this.setAnimationLoop=function(Y){oe=Y},this.dispose=function(){}}},vs=new qe,ry=new Bt;function ay(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Ph(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,v,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===pn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===pn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let M=t.get(p),v=M.envMap,x=M.envMapRotation;v&&(m.envMap.value=v,vs.copy(x),vs.x*=-1,vs.y*=-1,vs.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(vs.y*=-1,vs.z*=-1),m.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(vs)),m.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=v*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===pn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function oy(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,v){let x=v.program;n.uniformBlockBinding(M,x)}function c(M,v){let x=s[M.id];x===void 0&&(g(M),x=h(M),s[M.id]=x,M.addEventListener("dispose",m));let A=v.program;n.updateUBOMapping(M,A);let T=t.render.frame;r[M.id]!==T&&(d(M),r[M.id]=T)}function h(M){let v=u();M.__bindingPointIndex=v;let x=i.createBuffer(),A=M.__size,T=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,A,T),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,v,x),x}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let v=s[M.id],x=M.uniforms,A=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,v);for(let T=0,I=x.length;T<I;T++){let P=Array.isArray(x[T])?x[T]:[x[T]];for(let w=0,b=P.length;w<b;w++){let L=P[w];if(f(L,T,w,A)===!0){let O=L.__offset,H=Array.isArray(L.value)?L.value:[L.value],W=0;for(let q=0;q<H.length;q++){let G=H[q],nt=_(G);typeof G=="number"||typeof G=="boolean"?(L.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,O+W,L.__data)):G.isMatrix3?(L.__data[0]=G.elements[0],L.__data[1]=G.elements[1],L.__data[2]=G.elements[2],L.__data[3]=0,L.__data[4]=G.elements[3],L.__data[5]=G.elements[4],L.__data[6]=G.elements[5],L.__data[7]=0,L.__data[8]=G.elements[6],L.__data[9]=G.elements[7],L.__data[10]=G.elements[8],L.__data[11]=0):(G.toArray(L.__data,W),W+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,O,L.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(M,v,x,A){let T=M.value,I=v+"_"+x;if(A[I]===void 0)return typeof T=="number"||typeof T=="boolean"?A[I]=T:A[I]=T.clone(),!0;{let P=A[I];if(typeof T=="number"||typeof T=="boolean"){if(P!==T)return A[I]=T,!0}else if(P.equals(T)===!1)return P.copy(T),!0}return!1}function g(M){let v=M.uniforms,x=0,A=16;for(let I=0,P=v.length;I<P;I++){let w=Array.isArray(v[I])?v[I]:[v[I]];for(let b=0,L=w.length;b<L;b++){let O=w[b],H=Array.isArray(O.value)?O.value:[O.value];for(let W=0,q=H.length;W<q;W++){let G=H[W],nt=_(G),V=x%A,dt=V%nt.boundary,yt=V+dt;x+=dt,yt!==0&&A-yt<nt.storage&&(x+=A-yt),O.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=x,x+=nt.storage}}}let T=x%A;return T>0&&(x+=A-T),M.__size=x,M.__cache={},this}function _(M){let v={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(v.boundary=4,v.storage=4):M.isVector2?(v.boundary=8,v.storage=8):M.isVector3||M.isColor?(v.boundary=16,v.storage=12):M.isVector4?(v.boundary=16,v.storage=16):M.isMatrix3?(v.boundary=48,v.storage=48):M.isMatrix4?(v.boundary=64,v.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),v}function m(M){let v=M.target;v.removeEventListener("dispose",m);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[v.id]),delete s[v.id],delete r[v.id]}function p(){for(let M in s)i.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Zl=class{constructor(t={}){let{canvas:e=ef(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),_=new Int32Array(4),m=null,p=null,M=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=wi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,A=!1;this._outputColorSpace=We;let T=0,I=0,P=null,w=-1,b=null,L=new de,O=new de,H=null,W=new zt(0),q=0,G=e.width,nt=e.height,V=1,dt=null,yt=null,St=new de(0,0,G,nt),Kt=new de(0,0,G,nt),oe=!1,pe=new sr,ce=!1,Y=!1,et=new Bt,Mt=new R,Nt=new de,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},se=!1;function be(){return P===null?V:1}let C=n;function tt(S,U){return e.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ft,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",at,!1),C===null){let U="webgl2";if(C=tt(U,S),C===null)throw tt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let J,$,Z,ht,st,ut,Zt,Xt,E,y,F,k,j,X,Pt,ct,Rt,Ct,rt,xt,Vt,Dt,gt,te;function D(){J=new E_(C),J.init(),Dt=new ny(C,J),$=new x_(C,J,t,Dt),Z=new ty(C,J),$.reversedDepthBuffer&&d&&Z.buffers.depth.setReversed(!0),ht=new R_(C),st=new kx,ut=new ey(C,J,Z,st,$,Dt,ht),Zt=new v_(x),Xt=new w_(x),E=new Um(C),gt=new g_(C,E),y=new T_(C,E,ht,gt),F=new I_(C,y,E,ht),rt=new C_(C,$,ut),ct=new y_(st),k=new Hx(x,Zt,Xt,J,$,gt,ct),j=new ay(x,st),X=new Gx,Pt=new $x(J),Ct=new m_(x,Zt,Xt,Z,F,f,l),Rt=new Qx(x,F,$),te=new oy(C,ht,$,Z),xt=new __(C,J,ht),Vt=new A_(C,J,ht),ht.programs=k.programs,x.capabilities=$,x.extensions=J,x.properties=st,x.renderLists=X,x.shadowMap=Rt,x.state=Z,x.info=ht}D();let lt=new $h(x,C);this.xr=lt,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){let S=J.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=J.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(S){S!==void 0&&(V=S,this.setSize(G,nt,!1))},this.getSize=function(S){return S.set(G,nt)},this.setSize=function(S,U,B=!0){if(lt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=S,nt=U,e.width=Math.floor(S*V),e.height=Math.floor(U*V),B===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(G*V,nt*V).floor()},this.setDrawingBufferSize=function(S,U,B){G=S,nt=U,V=B,e.width=Math.floor(S*B),e.height=Math.floor(U*B),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(L)},this.getViewport=function(S){return S.copy(St)},this.setViewport=function(S,U,B,z){S.isVector4?St.set(S.x,S.y,S.z,S.w):St.set(S,U,B,z),Z.viewport(L.copy(St).multiplyScalar(V).round())},this.getScissor=function(S){return S.copy(Kt)},this.setScissor=function(S,U,B,z){S.isVector4?Kt.set(S.x,S.y,S.z,S.w):Kt.set(S,U,B,z),Z.scissor(O.copy(Kt).multiplyScalar(V).round())},this.getScissorTest=function(){return oe},this.setScissorTest=function(S){Z.setScissorTest(oe=S)},this.setOpaqueSort=function(S){dt=S},this.setTransparentSort=function(S){yt=S},this.getClearColor=function(S){return S.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(S=!0,U=!0,B=!0){let z=0;if(S){let N=!1;if(P!==null){let ot=P.texture.format;N=ot===gl||ot===ml||ot===pl}if(N){let ot=P.texture.type,_t=ot===Yn||ot===Wi||ot===pr||ot===gr||ot===ul||ot===dl,Tt=Ct.getClearColor(),vt=Ct.getClearAlpha(),kt=Tt.r,Wt=Tt.g,Ft=Tt.b;_t?(g[0]=kt,g[1]=Wt,g[2]=Ft,g[3]=vt,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=kt,_[1]=Wt,_[2]=Ft,_[3]=vt,C.clearBufferiv(C.COLOR,0,_))}else z|=C.COLOR_BUFFER_BIT}U&&(z|=C.DEPTH_BUFFER_BIT),B&&(z|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ft,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),Ct.dispose(),X.dispose(),Pt.dispose(),st.dispose(),Zt.dispose(),Xt.dispose(),F.dispose(),gt.dispose(),te.dispose(),k.dispose(),lt.dispose(),lt.removeEventListener("sessionstart",Qn),lt.removeEventListener("sessionend",Au),ts.stop()};function ft(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),A=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),A=!1;let S=ht.autoReset,U=Rt.enabled,B=Rt.autoUpdate,z=Rt.needsUpdate,N=Rt.type;D(),ht.autoReset=S,Rt.enabled=U,Rt.autoUpdate=B,Rt.needsUpdate=z,Rt.type=N}function at(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function K(S){let U=S.target;U.removeEventListener("dispose",K),It(U)}function It(S){$t(S),st.remove(S)}function $t(S){let U=st.get(S).programs;U!==void 0&&(U.forEach(function(B){k.releaseProgram(B)}),S.isShaderMaterial&&k.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,B,z,N,ot){U===null&&(U=At);let _t=N.isMesh&&N.matrixWorld.determinant()<0,Tt=_p(S,U,B,z,N);Z.setMaterial(z,_t);let vt=B.index,kt=1;if(z.wireframe===!0){if(vt=y.getWireframeAttribute(B),vt===void 0)return;kt=2}let Wt=B.drawRange,Ft=B.attributes.position,re=Wt.start*kt,xe=(Wt.start+Wt.count)*kt;ot!==null&&(re=Math.max(re,ot.start*kt),xe=Math.min(xe,(ot.start+ot.count)*kt)),vt!==null?(re=Math.max(re,0),xe=Math.min(xe,vt.count)):Ft!=null&&(re=Math.max(re,0),xe=Math.min(xe,Ft.count));let Le=xe-re;if(Le<0||Le===1/0)return;gt.setup(N,z,Tt,B,vt);let Ee,Me=xt;if(vt!==null&&(Ee=E.get(vt),Me=Vt,Me.setIndex(Ee)),N.isMesh)z.wireframe===!0?(Z.setLineWidth(z.wireframeLinewidth*be()),Me.setMode(C.LINES)):Me.setMode(C.TRIANGLES);else if(N.isLine){let Ot=z.linewidth;Ot===void 0&&(Ot=1),Z.setLineWidth(Ot*be()),N.isLineSegments?Me.setMode(C.LINES):N.isLineLoop?Me.setMode(C.LINE_LOOP):Me.setMode(C.LINE_STRIP)}else N.isPoints?Me.setMode(C.POINTS):N.isSprite&&Me.setMode(C.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Me.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))Me.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let Ot=N._multiDrawStarts,Re=N._multiDrawCounts,ue=N._multiDrawCount,bn=vt?E.get(vt).bytesPerElement:1,Cs=st.get(z).currentProgram.getUniforms();for(let Sn=0;Sn<ue;Sn++)Cs.setValue(C,"_gl_DrawID",Sn),Me.render(Ot[Sn]/bn,Re[Sn])}else if(N.isInstancedMesh)Me.renderInstances(re,Le,N.count);else if(B.isInstancedBufferGeometry){let Ot=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,Re=Math.min(B.instanceCount,Ot);Me.renderInstances(re,Le,Re)}else Me.render(re,Le)};function Se(S,U,B){S.transparent===!0&&S.side===Bn&&S.forceSinglePass===!1?(S.side=pn,S.needsUpdate=!0,Xa(S,U,B),S.side=vi,S.needsUpdate=!0,Xa(S,U,B),S.side=Bn):Xa(S,U,B)}this.compile=function(S,U,B=null){B===null&&(B=S),p=Pt.get(B),p.init(U),v.push(p),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),S!==B&&S.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(p.pushLight(N),N.castShadow&&p.pushShadow(N))}),p.setupLights();let z=new Set;return S.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let ot=N.material;if(ot)if(Array.isArray(ot))for(let _t=0;_t<ot.length;_t++){let Tt=ot[_t];Se(Tt,B,N),z.add(Tt)}else Se(ot,B,N),z.add(ot)}),p=v.pop(),z},this.compileAsync=function(S,U,B=null){let z=this.compile(S,U,B);return new Promise(N=>{function ot(){if(z.forEach(function(_t){st.get(_t).currentProgram.isReady()&&z.delete(_t)}),z.size===0){N(S);return}setTimeout(ot,10)}J.get("KHR_parallel_shader_compile")!==null?ot():setTimeout(ot,10)})};let fe=null;function di(S){fe&&fe(S)}function Qn(){ts.stop()}function Au(){ts.start()}let ts=new Nf;ts.setAnimationLoop(di),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(S){fe=S,lt.setAnimationLoop(S),S===null?ts.stop():ts.start()},lt.addEventListener("sessionstart",Qn),lt.addEventListener("sessionend",Au),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),lt.enabled===!0&&lt.isPresenting===!0&&(lt.cameraAutoUpdate===!0&&lt.updateCamera(U),U=lt.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,U,P),p=Pt.get(S,v.length),p.init(U),v.push(p),et.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),pe.setFromProjectionMatrix(et,Wn,U.reversedDepth),Y=this.localClippingEnabled,ce=ct.init(this.clippingPlanes,Y),m=X.get(S,M.length),m.init(),M.push(m),lt.enabled===!0&&lt.isPresenting===!0){let ot=x.xr.getDepthSensingMesh();ot!==null&&bc(ot,U,-1/0,x.sortObjects)}bc(S,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(dt,yt),se=lt.enabled===!1||lt.isPresenting===!1||lt.hasDepthSensing()===!1,se&&Ct.addToRenderList(m,S),this.info.render.frame++,ce===!0&&ct.beginShadows();let B=p.state.shadowsArray;Rt.render(B,S,U),ce===!0&&ct.endShadows(),this.info.autoReset===!0&&this.info.reset();let z=m.opaque,N=m.transmissive;if(p.setupLights(),U.isArrayCamera){let ot=U.cameras;if(N.length>0)for(let _t=0,Tt=ot.length;_t<Tt;_t++){let vt=ot[_t];Cu(z,N,S,vt)}se&&Ct.render(S);for(let _t=0,Tt=ot.length;_t<Tt;_t++){let vt=ot[_t];Ru(m,S,vt,vt.viewport)}}else N.length>0&&Cu(z,N,S,U),se&&Ct.render(S),Ru(m,S,U);P!==null&&I===0&&(ut.updateMultisampleRenderTarget(P),ut.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(x,S,U),gt.resetDefaultState(),w=-1,b=null,v.pop(),v.length>0?(p=v[v.length-1],ce===!0&&ct.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function bc(S,U,B,z){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)B=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)p.pushLight(S),S.castShadow&&p.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||pe.intersectsSprite(S)){z&&Nt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(et);let _t=F.update(S),Tt=S.material;Tt.visible&&m.push(S,_t,Tt,B,Nt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||pe.intersectsObject(S))){let _t=F.update(S),Tt=S.material;if(z&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Nt.copy(S.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Nt.copy(_t.boundingSphere.center)),Nt.applyMatrix4(S.matrixWorld).applyMatrix4(et)),Array.isArray(Tt)){let vt=_t.groups;for(let kt=0,Wt=vt.length;kt<Wt;kt++){let Ft=vt[kt],re=Tt[Ft.materialIndex];re&&re.visible&&m.push(S,_t,re,B,Nt.z,Ft)}}else Tt.visible&&m.push(S,_t,Tt,B,Nt.z,null)}}let ot=S.children;for(let _t=0,Tt=ot.length;_t<Tt;_t++)bc(ot[_t],U,B,z)}function Ru(S,U,B,z){let N=S.opaque,ot=S.transmissive,_t=S.transparent;p.setupLightsView(B),ce===!0&&ct.setGlobalState(x.clippingPlanes,B),z&&Z.viewport(L.copy(z)),N.length>0&&Wa(N,U,B),ot.length>0&&Wa(ot,U,B),_t.length>0&&Wa(_t,U,B),Z.buffers.depth.setTest(!0),Z.buffers.depth.setMask(!0),Z.buffers.color.setMask(!0),Z.setPolygonOffset(!1)}function Cu(S,U,B,z){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new ni(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?mr:Yn,minFilter:ci,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:he.workingColorSpace}));let ot=p.state.transmissionRenderTarget[z.id],_t=z.viewport||L;ot.setSize(_t.z*x.transmissionResolutionScale,_t.w*x.transmissionResolutionScale);let Tt=x.getRenderTarget(),vt=x.getActiveCubeFace(),kt=x.getActiveMipmapLevel();x.setRenderTarget(ot),x.getClearColor(W),q=x.getClearAlpha(),q<1&&x.setClearColor(16777215,.5),x.clear(),se&&Ct.render(B);let Wt=x.toneMapping;x.toneMapping=wi;let Ft=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),ce===!0&&ct.setGlobalState(x.clippingPlanes,z),Wa(S,B,z),ut.updateMultisampleRenderTarget(ot),ut.updateRenderTargetMipmap(ot),J.has("WEBGL_multisampled_render_to_texture")===!1){let re=!1;for(let xe=0,Le=U.length;xe<Le;xe++){let Ee=U[xe],Me=Ee.object,Ot=Ee.geometry,Re=Ee.material,ue=Ee.group;if(Re.side===Bn&&Me.layers.test(z.layers)){let bn=Re.side;Re.side=pn,Re.needsUpdate=!0,Iu(Me,B,z,Ot,Re,ue),Re.side=bn,Re.needsUpdate=!0,re=!0}}re===!0&&(ut.updateMultisampleRenderTarget(ot),ut.updateRenderTargetMipmap(ot))}x.setRenderTarget(Tt,vt,kt),x.setClearColor(W,q),Ft!==void 0&&(z.viewport=Ft),x.toneMapping=Wt}function Wa(S,U,B){let z=U.isScene===!0?U.overrideMaterial:null;for(let N=0,ot=S.length;N<ot;N++){let _t=S[N],Tt=_t.object,vt=_t.geometry,kt=_t.group,Wt=_t.material;Wt.allowOverride===!0&&z!==null&&(Wt=z),Tt.layers.test(B.layers)&&Iu(Tt,U,B,vt,Wt,kt)}}function Iu(S,U,B,z,N,ot){S.onBeforeRender(x,U,B,z,N,ot),S.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),N.onBeforeRender(x,U,B,z,S,ot),N.transparent===!0&&N.side===Bn&&N.forceSinglePass===!1?(N.side=pn,N.needsUpdate=!0,x.renderBufferDirect(B,U,z,N,S,ot),N.side=vi,N.needsUpdate=!0,x.renderBufferDirect(B,U,z,N,S,ot),N.side=Bn):x.renderBufferDirect(B,U,z,N,S,ot),S.onAfterRender(x,U,B,z,N,ot)}function Xa(S,U,B){U.isScene!==!0&&(U=At);let z=st.get(S),N=p.state.lights,ot=p.state.shadowsArray,_t=N.state.version,Tt=k.getParameters(S,N.state,ot,U,B),vt=k.getProgramCacheKey(Tt),kt=z.programs;z.environment=S.isMeshStandardMaterial?U.environment:null,z.fog=U.fog,z.envMap=(S.isMeshStandardMaterial?Xt:Zt).get(S.envMap||z.environment),z.envMapRotation=z.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,kt===void 0&&(S.addEventListener("dispose",K),kt=new Map,z.programs=kt);let Wt=kt.get(vt);if(Wt!==void 0){if(z.currentProgram===Wt&&z.lightsStateVersion===_t)return Lu(S,Tt),Wt}else Tt.uniforms=k.getUniforms(S),S.onBeforeCompile(Tt,x),Wt=k.acquireProgram(Tt,vt),kt.set(vt,Wt),z.uniforms=Tt.uniforms;let Ft=z.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Ft.clippingPlanes=ct.uniform),Lu(S,Tt),z.needsLights=yp(S),z.lightsStateVersion=_t,z.needsLights&&(Ft.ambientLightColor.value=N.state.ambient,Ft.lightProbe.value=N.state.probe,Ft.directionalLights.value=N.state.directional,Ft.directionalLightShadows.value=N.state.directionalShadow,Ft.spotLights.value=N.state.spot,Ft.spotLightShadows.value=N.state.spotShadow,Ft.rectAreaLights.value=N.state.rectArea,Ft.ltc_1.value=N.state.rectAreaLTC1,Ft.ltc_2.value=N.state.rectAreaLTC2,Ft.pointLights.value=N.state.point,Ft.pointLightShadows.value=N.state.pointShadow,Ft.hemisphereLights.value=N.state.hemi,Ft.directionalShadowMap.value=N.state.directionalShadowMap,Ft.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Ft.spotShadowMap.value=N.state.spotShadowMap,Ft.spotLightMatrix.value=N.state.spotLightMatrix,Ft.spotLightMap.value=N.state.spotLightMap,Ft.pointShadowMap.value=N.state.pointShadowMap,Ft.pointShadowMatrix.value=N.state.pointShadowMatrix),z.currentProgram=Wt,z.uniformsList=null,Wt}function Pu(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=vr.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function Lu(S,U){let B=st.get(S);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function _p(S,U,B,z,N){U.isScene!==!0&&(U=At),ut.resetTextureUnits();let ot=U.fog,_t=z.isMeshStandardMaterial?U.environment:null,Tt=P===null?x.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:cs,vt=(z.isMeshStandardMaterial?Xt:Zt).get(z.envMap||_t),kt=z.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Wt=!!B.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ft=!!B.morphAttributes.position,re=!!B.morphAttributes.normal,xe=!!B.morphAttributes.color,Le=wi;z.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Le=x.toneMapping);let Ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Me=Ee!==void 0?Ee.length:0,Ot=st.get(z),Re=p.state.lights;if(ce===!0&&(Y===!0||S!==b)){let un=S===b&&z.id===w;ct.setState(z,S,un)}let ue=!1;z.version===Ot.__version?(Ot.needsLights&&Ot.lightsStateVersion!==Re.state.version||Ot.outputColorSpace!==Tt||N.isBatchedMesh&&Ot.batching===!1||!N.isBatchedMesh&&Ot.batching===!0||N.isBatchedMesh&&Ot.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&Ot.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&Ot.instancing===!1||!N.isInstancedMesh&&Ot.instancing===!0||N.isSkinnedMesh&&Ot.skinning===!1||!N.isSkinnedMesh&&Ot.skinning===!0||N.isInstancedMesh&&Ot.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&Ot.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&Ot.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&Ot.instancingMorph===!1&&N.morphTexture!==null||Ot.envMap!==vt||z.fog===!0&&Ot.fog!==ot||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==ct.numPlanes||Ot.numIntersection!==ct.numIntersection)||Ot.vertexAlphas!==kt||Ot.vertexTangents!==Wt||Ot.morphTargets!==Ft||Ot.morphNormals!==re||Ot.morphColors!==xe||Ot.toneMapping!==Le||Ot.morphTargetsCount!==Me)&&(ue=!0):(ue=!0,Ot.__version=z.version);let bn=Ot.currentProgram;ue===!0&&(bn=Xa(z,U,N));let Cs=!1,Sn=!1,Dr=!1,Ce=bn.getUniforms(),Un=Ot.uniforms;if(Z.useProgram(bn.program)&&(Cs=!0,Sn=!0,Dr=!0),z.id!==w&&(w=z.id,Sn=!0),Cs||b!==S){Z.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),Ce.setValue(C,"projectionMatrix",S.projectionMatrix),Ce.setValue(C,"viewMatrix",S.matrixWorldInverse);let mn=Ce.map.cameraPosition;mn!==void 0&&mn.setValue(C,Mt.setFromMatrixPosition(S.matrixWorld)),$.logarithmicDepthBuffer&&Ce.setValue(C,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Ce.setValue(C,"isOrthographic",S.isOrthographicCamera===!0),b!==S&&(b=S,Sn=!0,Dr=!0)}if(N.isSkinnedMesh){Ce.setOptional(C,N,"bindMatrix"),Ce.setOptional(C,N,"bindMatrixInverse");let un=N.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),Ce.setValue(C,"boneTexture",un.boneTexture,ut))}N.isBatchedMesh&&(Ce.setOptional(C,N,"batchingTexture"),Ce.setValue(C,"batchingTexture",N._matricesTexture,ut),Ce.setOptional(C,N,"batchingIdTexture"),Ce.setValue(C,"batchingIdTexture",N._indirectTexture,ut),Ce.setOptional(C,N,"batchingColorTexture"),N._colorsTexture!==null&&Ce.setValue(C,"batchingColorTexture",N._colorsTexture,ut));let Nn=B.morphAttributes;if((Nn.position!==void 0||Nn.normal!==void 0||Nn.color!==void 0)&&rt.update(N,B,bn),(Sn||Ot.receiveShadow!==N.receiveShadow)&&(Ot.receiveShadow=N.receiveShadow,Ce.setValue(C,"receiveShadow",N.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(Un.envMap.value=vt,Un.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&U.environment!==null&&(Un.envMapIntensity.value=U.environmentIntensity),Sn&&(Ce.setValue(C,"toneMappingExposure",x.toneMappingExposure),Ot.needsLights&&xp(Un,Dr),ot&&z.fog===!0&&j.refreshFogUniforms(Un,ot),j.refreshMaterialUniforms(Un,z,V,nt,p.state.transmissionRenderTarget[S.id]),vr.upload(C,Pu(Ot),Un,ut)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(vr.upload(C,Pu(Ot),Un,ut),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Ce.setValue(C,"center",N.center),Ce.setValue(C,"modelViewMatrix",N.modelViewMatrix),Ce.setValue(C,"normalMatrix",N.normalMatrix),Ce.setValue(C,"modelMatrix",N.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){let un=z.uniformsGroups;for(let mn=0,Sc=un.length;mn<Sc;mn++){let es=un[mn];te.update(es,bn),te.bind(es,bn)}}return bn}function xp(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function yp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,U,B){let z=st.get(S);z.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),st.get(S.texture).__webglTexture=U,st.get(S.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:B,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,U){let B=st.get(S);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0};let vp=C.createFramebuffer();this.setRenderTarget=function(S,U=0,B=0){P=S,T=U,I=B;let z=!0,N=null,ot=!1,_t=!1;if(S){let vt=st.get(S);if(vt.__useDefaultFramebuffer!==void 0)Z.bindFramebuffer(C.FRAMEBUFFER,null),z=!1;else if(vt.__webglFramebuffer===void 0)ut.setupRenderTarget(S);else if(vt.__hasExternalTextures)ut.rebindTextures(S,st.get(S.texture).__webglTexture,st.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Ft=S.depthTexture;if(vt.__boundDepthTexture!==Ft){if(Ft!==null&&st.has(Ft)&&(S.width!==Ft.image.width||S.height!==Ft.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");ut.setupDepthRenderbuffer(S)}}let kt=S.texture;(kt.isData3DTexture||kt.isDataArrayTexture||kt.isCompressedArrayTexture)&&(_t=!0);let Wt=st.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Wt[U])?N=Wt[U][B]:N=Wt[U],ot=!0):S.samples>0&&ut.useMultisampledRTT(S)===!1?N=st.get(S).__webglMultisampledFramebuffer:Array.isArray(Wt)?N=Wt[B]:N=Wt,L.copy(S.viewport),O.copy(S.scissor),H=S.scissorTest}else L.copy(St).multiplyScalar(V).floor(),O.copy(Kt).multiplyScalar(V).floor(),H=oe;if(B!==0&&(N=vp),Z.bindFramebuffer(C.FRAMEBUFFER,N)&&z&&Z.drawBuffers(S,N),Z.viewport(L),Z.scissor(O),Z.setScissorTest(H),ot){let vt=st.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,vt.__webglTexture,B)}else if(_t){let vt=U;for(let kt=0;kt<S.textures.length;kt++){let Wt=st.get(S.textures[kt]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+kt,Wt.__webglTexture,B,vt)}}else if(S!==null&&B!==0){let vt=st.get(S.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,vt.__webglTexture,B)}w=-1},this.readRenderTargetPixels=function(S,U,B,z,N,ot,_t,Tt=0){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let vt=st.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(vt=vt[_t]),vt){Z.bindFramebuffer(C.FRAMEBUFFER,vt);try{let kt=S.textures[Tt],Wt=kt.format,Ft=kt.type;if(!$.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!$.textureTypeReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-z&&B>=0&&B<=S.height-N&&(S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Tt),C.readPixels(U,B,z,N,Dt.convert(Wt),Dt.convert(Ft),ot))}finally{let kt=P!==null?st.get(P).__webglFramebuffer:null;Z.bindFramebuffer(C.FRAMEBUFFER,kt)}}},this.readRenderTargetPixelsAsync=async function(S,U,B,z,N,ot,_t,Tt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let vt=st.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&_t!==void 0&&(vt=vt[_t]),vt)if(U>=0&&U<=S.width-z&&B>=0&&B<=S.height-N){Z.bindFramebuffer(C.FRAMEBUFFER,vt);let kt=S.textures[Tt],Wt=kt.format,Ft=kt.type;if(!$.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!$.textureTypeReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let re=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,re),C.bufferData(C.PIXEL_PACK_BUFFER,ot.byteLength,C.STREAM_READ),S.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Tt),C.readPixels(U,B,z,N,Dt.convert(Wt),Dt.convert(Ft),0);let xe=P!==null?st.get(P).__webglFramebuffer:null;Z.bindFramebuffer(C.FRAMEBUFFER,xe);let Le=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await nf(C,Le,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,re),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ot),C.deleteBuffer(re),C.deleteSync(Le),ot}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,U=null,B=0){let z=Math.pow(2,-B),N=Math.floor(S.image.width*z),ot=Math.floor(S.image.height*z),_t=U!==null?U.x:0,Tt=U!==null?U.y:0;ut.setTexture2D(S,0),C.copyTexSubImage2D(C.TEXTURE_2D,B,0,0,_t,Tt,N,ot),Z.unbindTexture()};let Mp=C.createFramebuffer(),bp=C.createFramebuffer();this.copyTextureToTexture=function(S,U,B=null,z=null,N=0,ot=null){ot===null&&(N!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ot=N,N=0):ot=0);let _t,Tt,vt,kt,Wt,Ft,re,xe,Le,Ee=S.isCompressedTexture?S.mipmaps[ot]:S.image;if(B!==null)_t=B.max.x-B.min.x,Tt=B.max.y-B.min.y,vt=B.isBox3?B.max.z-B.min.z:1,kt=B.min.x,Wt=B.min.y,Ft=B.isBox3?B.min.z:0;else{let Nn=Math.pow(2,-N);_t=Math.floor(Ee.width*Nn),Tt=Math.floor(Ee.height*Nn),S.isDataArrayTexture?vt=Ee.depth:S.isData3DTexture?vt=Math.floor(Ee.depth*Nn):vt=1,kt=0,Wt=0,Ft=0}z!==null?(re=z.x,xe=z.y,Le=z.z):(re=0,xe=0,Le=0);let Me=Dt.convert(U.format),Ot=Dt.convert(U.type),Re;U.isData3DTexture?(ut.setTexture3D(U,0),Re=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(ut.setTexture2DArray(U,0),Re=C.TEXTURE_2D_ARRAY):(ut.setTexture2D(U,0),Re=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);let ue=C.getParameter(C.UNPACK_ROW_LENGTH),bn=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Cs=C.getParameter(C.UNPACK_SKIP_PIXELS),Sn=C.getParameter(C.UNPACK_SKIP_ROWS),Dr=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,Ee.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Ee.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,kt),C.pixelStorei(C.UNPACK_SKIP_ROWS,Wt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ft);let Ce=S.isDataArrayTexture||S.isData3DTexture,Un=U.isDataArrayTexture||U.isData3DTexture;if(S.isDepthTexture){let Nn=st.get(S),un=st.get(U),mn=st.get(Nn.__renderTarget),Sc=st.get(un.__renderTarget);Z.bindFramebuffer(C.READ_FRAMEBUFFER,mn.__webglFramebuffer),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,Sc.__webglFramebuffer);for(let es=0;es<vt;es++)Ce&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,st.get(S).__webglTexture,N,Ft+es),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,st.get(U).__webglTexture,ot,Le+es)),C.blitFramebuffer(kt,Wt,_t,Tt,re,xe,_t,Tt,C.DEPTH_BUFFER_BIT,C.NEAREST);Z.bindFramebuffer(C.READ_FRAMEBUFFER,null),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(N!==0||S.isRenderTargetTexture||st.has(S)){let Nn=st.get(S),un=st.get(U);Z.bindFramebuffer(C.READ_FRAMEBUFFER,Mp),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,bp);for(let mn=0;mn<vt;mn++)Ce?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Nn.__webglTexture,N,Ft+mn):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Nn.__webglTexture,N),Un?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,un.__webglTexture,ot,Le+mn):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,un.__webglTexture,ot),N!==0?C.blitFramebuffer(kt,Wt,_t,Tt,re,xe,_t,Tt,C.COLOR_BUFFER_BIT,C.NEAREST):Un?C.copyTexSubImage3D(Re,ot,re,xe,Le+mn,kt,Wt,_t,Tt):C.copyTexSubImage2D(Re,ot,re,xe,kt,Wt,_t,Tt);Z.bindFramebuffer(C.READ_FRAMEBUFFER,null),Z.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else Un?S.isDataTexture||S.isData3DTexture?C.texSubImage3D(Re,ot,re,xe,Le,_t,Tt,vt,Me,Ot,Ee.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(Re,ot,re,xe,Le,_t,Tt,vt,Me,Ee.data):C.texSubImage3D(Re,ot,re,xe,Le,_t,Tt,vt,Me,Ot,Ee):S.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ot,re,xe,_t,Tt,Me,Ot,Ee.data):S.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ot,re,xe,Ee.width,Ee.height,Me,Ee.data):C.texSubImage2D(C.TEXTURE_2D,ot,re,xe,_t,Tt,Me,Ot,Ee);C.pixelStorei(C.UNPACK_ROW_LENGTH,ue),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,bn),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Cs),C.pixelStorei(C.UNPACK_SKIP_ROWS,Sn),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Dr),ot===0&&U.generateMipmaps&&C.generateMipmap(Re),Z.unbindTexture()},this.initRenderTarget=function(S){st.get(S).__webglFramebuffer===void 0&&ut.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ut.setTextureCube(S,0):S.isData3DTexture?ut.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ut.setTexture2DArray(S,0):ut.setTexture2D(S,0),Z.unbindTexture()},this.resetState=function(){T=0,I=0,P=null,Z.reset(),gt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=he._getDrawingBufferColorSpace(t),e.unpackColorSpace=he._getUnpackColorSpace()}};var ec="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",Kh=" pnbrqk",qi={2:[31,33,14,18,-31,-33,-14,-18],3:[15,17,-15,-17],4:[1,-1,16,-16]};qi[5]=qi[6]=[...qi[3],...qi[4]];var au=i=>"abcdefgh"[i&7]+((i>>4)+1),ly=i=>i.charCodeAt(0)-97+(i.charCodeAt(1)-49)*16,Pn=i=>i&127,Ke=i=>i>>7&127,Zn=i=>i>>14&7,ui=i=>i>>17,Xi=(i,t,e=0,n=0)=>i|t<<7|e<<14|n<<17,Ss=20261,ou=()=>(Ss^=Ss<<13,Ss^=Ss>>>17,Ss^=Ss<<5,Ss>>>0),Sr=i=>Array.from({length:i},ou),cy=Sr(2048),hy=Sr(2048),Qh=Sr(16),jh=Sr(16),Jl=Sr(128),Kl=Sr(128),tu=ou(),eu=ou(),Yi=new Uint8Array(128).fill(15);Yi[0]=13;Yi[4]=12;Yi[7]=14;Yi[112]=7;Yi[116]=3;Yi[119]=11;var Ai=class{constructor(t=ec){this.load(t)}load(t){let[e,n,s,r,a,o]=t.trim().split(/\s+/);this.b=new Uint8Array(128),this.kings=[-1,-1];let l=7,c=0;for(let h of e)if(h==="/")l--,c=0;else if(h>"0"&&h<"9")c+=+h;else{let u=h.toLowerCase(),d=Kh.indexOf(u),f=h===u?1:0,g=l*16+c++;this.b[g]=d|f<<3,d===6&&(this.kings[f]=g)}this.t=n==="b"?1:0,this.c=[...s||"-"].reduce((h,u)=>h|({K:1,Q:2,k:4,q:8}[u]||0),0),this.ep=!r||r==="-"?-1:ly(r),this.half=+a||0,this.full=+o||1,this.h1=this.h2=0;for(let h=0;h<128;h++)!(h&136)&&this.b[h]&&this.x(this.b[h],h);this.t&&(this.h1^=tu,this.h2^=eu),this.h1^=Qh[this.c],this.h2^=jh[this.c],this.ep>=0&&(this.h1^=Jl[this.ep],this.h2^=Kl[this.ep]),this.st=[],this.reps=[this.key()]}fen(){let t="";for(let n=7;n>=0;n--){let s=0;for(let r=0;r<8;r++){let a=this.b[n*16+r];if(!a){s++;continue}s&&(t+=s,s=0),t+=a&8?Kh[a&7]:Kh[a&7].toUpperCase()}s&&(t+=s),n&&(t+="/")}let e=(this.c&1?"K":"")+(this.c&2?"Q":"")+(this.c&4?"k":"")+(this.c&8?"q":"");return`${t} ${this.t?"b":"w"} ${e||"-"} ${this.ep<0?"-":au(this.ep)} ${this.half} ${this.full}`}x(t,e){this.h1^=cy[t*128+e],this.h2^=hy[t*128+e]}key(){return(this.h1>>>0)*2097152+(this.h2>>>0&2097151)}attacked(t,e){let n=this.b,s=e<<3,r=e?16:-16,a=t+r-1;if(!(a&136)&&n[a]===(1|s)||(a=t+r+1,!(a&136)&&n[a]===(1|s)))return!0;for(let o of qi[2])if(a=t+o,!(a&136)&&n[a]===(2|s))return!0;for(let o=0;o<8;o++){let l=qi[6][o],c=o<4?3:4;if(a=t+l,!(a&136)){if(n[a]===(6|s))return!0;for(;!(a&136);a+=l){let h=n[a];if(h){if(h===(c|s)||h===(5|s))return!0;break}}}}return!1}inCheck(t=this.t){return this.attacked(this.kings[t],t^1)}gen(t=!1){let e=[],n=this.b,s=this.t,r=s<<3;for(let a=0;a<120;a++){if(a&136){a+=7;continue}let o=n[a];if(!o||(o&8)!==r)continue;let l=o&7;if(l===1){let h=s?-16:16,u=s?0:7,d=s?6:1,f=(_,m)=>{if(_>>4===u)for(let p of t?[5]:[5,2,4,3])e.push(Xi(a,_,p));else e.push(Xi(a,_,0,m))},g=a+h;!n[g]&&(!t||g>>4===u)&&(f(g,0),a>>4===d&&!n[g+h]&&!t&&e.push(Xi(a,g+h,0,4)));for(let _ of[h-1,h+1])g=a+_,!(g&136)&&(n[g]&&(n[g]&8)!==r?f(g,0):g===this.ep&&e.push(Xi(a,g,0,1)));continue}let c=l===3||l===4||l===5;for(let h of qi[l])for(let u=a+h;!(u&136);u+=h){let d=n[u];if(d){(d&8)!==r&&e.push(Xi(a,u));break}if(t||e.push(Xi(a,u)),!c)break}if(l===6&&!t){let h=s?this.c>>2:this.c&3;h&&!this.attacked(a,s^1)&&(h&1&&!n[a+1]&&!n[a+2]&&!this.attacked(a+1,s^1)&&e.push(Xi(a,a+2,0,2)),h&2&&!n[a-1]&&!n[a-2]&&!n[a-3]&&!this.attacked(a-1,s^1)&&e.push(Xi(a,a-2,0,2)))}}return e}make(t){let e=this.b,n=Pn(t),s=Ke(t),r=ui(t),a=this.t,o=e[n],l=r===1?s+(a?16:-16):s,c=e[l];this.st.push([t,c,this.c,this.ep,this.half,this.h1,this.h2]),c&&(this.x(c,l),e[l]=0),this.x(o,n),e[n]=0;let h=Zn(t)?Zn(t)|a<<3:o;if(e[s]=h,this.x(h,s),(o&7)===6&&(this.kings[a]=s,r===2)){let[u,d]=s>n?[s+1,s-1]:[s-2,s+1],f=e[u];e[u]=0,e[d]=f,this.x(f,u),this.x(f,d)}if(this.h1^=Qh[this.c],this.h2^=jh[this.c],this.c&=Yi[n]&Yi[s],this.h1^=Qh[this.c],this.h2^=jh[this.c],this.ep>=0&&(this.h1^=Jl[this.ep],this.h2^=Kl[this.ep]),this.ep=-1,r===4){let u=1|(a^1)<<3;(!(s-1&136)&&e[s-1]===u||!(s+1&136)&&e[s+1]===u)&&(this.ep=n+s>>1,this.h1^=Jl[this.ep],this.h2^=Kl[this.ep])}return this.half=c||(o&7)===1?0:this.half+1,a&&this.full++,this.t^=1,this.h1^=tu,this.h2^=eu,this.reps.push(this.key()),this.attacked(this.kings[a],a^1)?(this.undo(),!1):!0}undo(){let[t,e,n,s,r,a,o]=this.st.pop(),l=this.b;this.reps.pop(),this.t^=1;let c=this.t,h=Pn(t),u=Ke(t),d=ui(t);if(l[h]=Zn(t)?1|c<<3:l[u],l[u]=0,e&&(l[d===1?u+(c?16:-16):u]=e),(l[h]&7)===6&&(this.kings[c]=h,d===2)){let[f,g]=u>h?[u+1,u-1]:[u-2,u+1];l[f]=l[g],l[g]=0}this.c=n,this.ep=s,this.half=r,this.h1=a,this.h2=o,c&&this.full--}makeNull(){this.st.push([0,0,this.c,this.ep,this.half,this.h1,this.h2]),this.ep>=0&&(this.h1^=Jl[this.ep],this.h2^=Kl[this.ep],this.ep=-1),this.t^=1,this.h1^=tu,this.h2^=eu,this.reps.push(this.key())}undoNull(){let t=this.st.pop();this.reps.pop(),this.t^=1,this.ep=t[3],this.half=t[4],this.h1=t[5],this.h2=t[6]}legal(){return this.gen().filter(t=>this.make(t)&&(this.undo(),!0))}repeats(){let t=this.key(),e=0;for(let n=this.reps.length-1,s=Math.max(0,n-this.half);n>=s;n--)this.reps[n]===t&&e++;return e}bare(){let t=[];for(let e=0;e<120;e++){if(e&136)continue;let n=this.b[e]&7;if(n===1||n===4||n===5)return!1;(n===2||n===3)&&t.push([n,e+(e>>4)&1])}return t.length<2||t.every(e=>e[0]===3&&e[1]===t[0][1])}result(){return this.legal().length?this.bare()?"material":this.half>=100?"fifty":this.repeats()>=3?"repeat":null:this.inCheck()?"mate":"stalemate"}};var jl=[0,100,320,330,500,950,0],uy=[0,0,1,1,2,4,0],dy=(i,t)=>3.5-Math.max(Math.abs(i-3.5),Math.abs(t-3.5)),nu=[],iu=[];for(let i=0;i<7;i++){nu[i]=new Int16Array(128),iu[i]=new Int16Array(128);for(let t=0;t<8;t++)for(let e=0;e<8;e++){let n=dy(e,t),s=t*16+e,r=3.5-Math.abs(e-3.5),a=0,o=0;i===1&&(a=[0,0,2,8,16,28,45,0][t]+(r>=3?[0,-18,6,20,24,20,10,0][t]:0)+(r<2&&t===1?6:0)-(r===2&&t===2?4:0),o=[0,0,6,16,34,62,100,0][t]),i===2&&(a=n*14-32+(t===0?-8:0),o=n*12-28),i===3&&(a=n*7-8+(t===0?-10:0)+(t===1&&(e===1||e===6)?12:0),o=n*6-8),i===4&&(a=(t===6?18:0)+(t===0&&r>=3?8:0),o=t===6?12:0),i===5&&(a=n*3-4,o=n*10-14),i===6&&(a=t===0?e===6||e===2?32:e===7||e===1?24:e===4?4:0:-20*t-10,o=n*16-26),nu[i][s]=a,iu[i][s]=o}}var Ti=[new Int8Array(10),new Int8Array(10)],Ua=[new Int8Array(10),new Int8Array(10)];function Hf(i){let t=i.b,e=0,n=0,s=0,r=[0,0];Ti[0].fill(0),Ti[1].fill(0),Ua[0].fill(-1),Ua[1].fill(-1);for(let o=0;o<120;o++){if(o&136){o+=7;continue}let l=t[o];if(!l)continue;let c=l&7,h=l>>3,u=h?o^112:o,d=h?-1:1;if(e+=d*(jl[c]+nu[c][u]),n+=d*(jl[c]+iu[c][u]),s+=uy[c],c===1){let f=(o&7)+1,g=u>>4;Ti[h][f]++,g>Ua[h][f]&&(Ua[h][f]=g)}else if(c===3)r[h]++;else if(c===6&&s>=0){let f=h?-16:16,g=0;for(let _ of[f-1,f,f+1])!(o+_&136)&&t[o+_]===(1|h<<3)&&(g+=11);e+=d*g}if(c===3||c===4||c===2){let f=0;for(let g of qi[c])for(let _=o+g;!(_&136)&&(f++,!(t[_]||c===2));_+=g);e+=d*f*(c===4?2:4),n+=d*f*(c===2?2:4)}}for(let o=0;o<2;o++){let l=o?-1:1;r[o]>1&&(e+=l*30,n+=l*45);for(let c=1;c<9;c++){let h=Ti[o][c];if(h&&(h>1&&(e-=l*12*(h-1),n-=l*22*(h-1)),!Ti[o][c-1]&&!Ti[o][c+1]&&(e-=l*12,n-=l*14),!Ti[o^1][c]&&!Ti[o^1][c-1]&&!Ti[o^1][c+1])){let u=Ua[o][c];e+=l*u*5,n+=l*u*u*4}}}s=Math.min(24,s);let a=(e*s+n*(24-s))/24|0;return(i.t?-a:a)+8}var xn=3e4,ws=1<<18,su=new Float64Array(ws),tc=new Int32Array(ws),kf=new Int16Array(ws),Vf=new Int8Array(ws),Ql=new Uint8Array(ws),Na=class extends Error{},ru=class{constructor(t,e){this.p=t,this.end=Date.now()+e,this.n=0,this.hist=new Int32Array(2048),this.kill=Array.from({length:64},()=>[0,0])}tick(){if(!(++this.n&1023)&&Date.now()>this.end)throw new Na}order(t,e,n){let s=this.p.b,r=this.kill[Math.min(n,63)],a=t.map(o=>{if(o===e)return 1e9;let l=s[Ke(o)]&7,c=s[Pn(o)];return l||ui(o)===1?1e6+(jl[l]||100)*10-(c&7):Zn(o)?9e5+Zn(o):o===r[0]?8e5:o===r[1]?7e5:this.hist[c*128+Ke(o)]});return t.map((o,l)=>l).sort((o,l)=>a[l]-a[o]).map(o=>t[o])}qs(t,e,n){this.tick();let s=this.p,r=n<40&&s.inCheck(),a=-xn+n;if(!r){if(a=Hf(s),a>=e)return a;a>t&&(t=a)}let o=a;for(let l of this.order(s.gen(!r),0,63)){if(!r&&!Zn(l)&&o+(jl[s.b[Ke(l)]&7]||100)+180<t||!s.make(l))continue;let c=-this.qs(-e,-t,n+1);if(s.undo(),c>a&&(a=c,c>t&&(t=c),c>=e))break}return a}go(t,e,n,s,r){let a=this.p,o=a.inCheck();if(o&&t++,s&&(a.half>=100||a.repeats()>1))return 0;if(t<=0)return this.qs(e,n,s);this.tick();let l=a.key(),c=a.h1>>>0&ws-1,h=0;if(su[c]===l&&(h=tc[c],s&&Vf[c]>=t)){let _=kf[c];if(_>xn-200?_-=s:_<200-xn&&(_+=s),Ql[c]===0||Ql[c]===1&&_>=n||Ql[c]===2&&_<=e)return _}if(r&&!o&&t>=3&&s&&n<xn-200&&Hf(a)>=n&&this.big()){a.makeNull();let _=-this.go(t-3,-n,-n+1,s+1,!1);if(a.undoNull(),_>=n)return n}let u=e,d=-xn*2,f=0,g=0;for(let _ of this.order(a.gen(),h,s)){let m=!a.b[Ke(_)]&&!Zn(_)&&ui(_)!==1,p=a.b[Pn(_)];if(!a.make(_))continue;let M;if(g++,g===1)M=-this.go(t-1,-n,-e,s+1,!0);else{let v=m&&!o&&t>=3&&g>4?g>12&&t>4?2:1:0;M=-this.go(t-1-v,-e-1,-e,s+1,!0),M>e&&(v||M<n)&&(M=-this.go(t-1,-n,-e,s+1,!0))}if(a.undo(),M>d&&(d=M,f=_,M>e&&(e=M),M>=n)){if(m){let v=this.kill[Math.min(s,63)];v[0]!==_&&(v[1]=v[0],v[0]=_),this.hist[p*128+Ke(_)]+=t*t}break}}return g?(su[c]=l,tc[c]=f,Vf[c]=t,Ql[c]=d>=n?1:d>u?0:2,kf[c]=d>xn-200?d+s:d<200-xn?d-s:d,d):o?s-xn:0}big(){let t=this.p.t<<3;for(let e=0;e<120;e++){if(e&136){e+=7;continue}let n=this.p.b[e];if(n&&(n&8)===t&&(n&7)>1&&(n&7)<6)return!0}return!1}},fy=[{d:1,ms:200,noise:160,slip:.22},{d:2,ms:400,noise:70,slip:.06},{d:3,ms:700,noise:25,slip:0},{d:5,ms:1500,noise:6,slip:0},{d:30,ms:3e3,noise:0,slip:0}];function Gf(i,t=[],e=2,n=Math.random){let s=new Ai(i);for(let h of t)s.make(h);let r=fy[e],a=s.legal();if(!a.length)return 0;if(n()<r.slip)return a[n()*a.length|0];let o=new ru(s,r.ms),l=s.st.length;if(r.noise){let h=0,u=-1e9;try{for(let d of o.order(a,0,0)){s.make(d);let f=-o.go(r.d-1,-xn,xn,1,!0);s.undo(),f+=Math.abs(f)>xn-200?0:(n()-.5)*2*r.noise,f>u&&(u=f,h=d)}}catch(d){if(!(d instanceof Na))throw d;for(;s.st.length>l;)s.st.at(-1)[0]?s.undo():s.undoNull()}return h||a[0]}let c=a[0];try{for(let h=1;h<=r.d;h++){let u=o.go(h,-xn,xn,0,!1),d=s.h1>>>0&ws-1;if(su[d]===s.key()&&a.includes(tc[d])&&(c=tc[d]),Math.abs(u)>xn-200)break}}catch(h){if(!(h instanceof Na))throw h}return c}function Xf(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),s=new Set(Object.keys(i[0].morphAttributes)),r={},a={},o=i[0].morphTargetsRelative,l=new we,c=0;for(let h=0;h<i.length;++h){let u=i[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in u.attributes){if(!n.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(u.attributes[f]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in u.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(u.morphAttributes[f])}if(t){let f;if(e)f=u.index.count;else if(u.attributes.position!==void 0)f=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,u=[];for(let d=0;d<i.length;++d){let f=i[d].index;for(let g=0;g<f.count;++g)u.push(f.getX(g)+h);h+=i[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=Wf(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][d]);let g=Wf(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}return l}function Wf(i){let t,e,n,s=-1,r=0;for(let c=0;c<i.length;++c){let h=i[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new Ae(a,e,n),l=0;for(let c=0;c<i.length;++c){let h=i[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,f=h.count;d<f;d++)for(let g=0;g<e;g++){let _=h.getComponent(d,g);o.setComponent(d+u,g,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var{PI:bt}=Math,wr=R,Lt=0,Q=1,Jt=2,Ut=3,Hn=4,Et=(i,t,e,n=12)=>new He(i,t,e,n),ve=(i,t,e)=>new An(i,t,e),qt=(i,t=14)=>new ai(i,t,Math.ceil(t*.7)),Ue=(i,t,e=12)=>new fs(i,t,e),ln=(i,t,e=bt*2,n=18)=>new Ma(i,t,6,n,e),Ln=(i,t=16)=>new va((i[0][1]>i[i.length-1][1]?[...i].reverse():i).map(e=>new it(...e)),t),Fa=(i,t=bt/2,e=16)=>new ai(i,e,8,0,bt*2,0,t),on=(i,t)=>{let e=new lr(i.map(s=>new it(...s))),n=new xa(e,{depth:t,bevelEnabled:!1,curveSegments:4});return n.translate(0,0,-t/2),n},Es=(i,t,e=14,n=8)=>new ba(new or(i.map(s=>new wr(...s))),e,t,n),cu=class{constructor(){this.bones={},this.order=[],this.parts=[],this.rest={},this.bone("root",null,[0,0,0])}bone(t,e,n,s=[0,0,0]){let r=new nr;return r.name=t,r.position.set(...n),e&&this.bones[e].add(r),this.bones[t]=r,this.order.push(t),this.rest[t]=s,t}add(t,e,n=Lt,s=[0,0,0],r=[0,0,0],a=[1,1,1]){typeof a=="number"&&(a=[a,a,a]);let o=new Bt().compose(new wr(...s),new Xe().setFromEuler(new qe(...r)),new wr(...a));return this.parts.push({bone:t,geo:(e.index?e.toNonIndexed():e).applyMatrix4(o),mat:n}),this}finish(t){this.bones.root.updateMatrixWorld(!0);let e=this.parts.map(r=>{let a=r.geo,o=a.attributes.position.count,l=this.order.indexOf(r.bone);a.applyMatrix4(this.bones[r.bone].matrixWorld);let c=new we;c.setAttribute("position",a.attributes.position),c.setAttribute("normal",a.attributes.normal),c.setAttribute("mat",new Ae(new Float32Array(o).fill(r.mat),1)),c.setAttribute("org",a.attributes.position.clone()),r.geo=c;let h=c.clone(),u=new Uint16Array(o*4),d=new Float32Array(o*4);for(let f=0;f<o;f++)u[f*4]=l,d[f*4]=1;return h.setAttribute("skinIndex",new Ae(u,4)),h.setAttribute("skinWeight",new Ae(d,4)),h}),n=Xf(e),s=this.parts.map(r=>{r.geo.computeBoundingBox();let a=r.geo.boundingBox.getCenter(new wr),o=r.geo.boundingBox.getSize(new wr);return r.geo.translate(-a.x,-a.y,-a.z),{bone:r.bone,geo:r.geo,center:a,size:o.length()}});return n.computeBoundingBox(),{geo:n,pieces:s,order:this.order,proto:this.bones,rest:this.rest,height:n.boundingBox.max.y,...t}}},Qe=[bt/2,0,0],qf={axe(i,t,e){i.add(t,Et(.013*e,.015*e,.62*e,8),Ut,[0,0,.14*e],Qe),i.add(t,on([[0,-.05],[.06,-.035],[.17,-.12],[.2,0],[.17,.1],[.06,.04],[0,.05]].map(n=>n.map(s=>s*e)),.022*e),Q,[0,.01*e,.38*e],[bt/2,-bt/2,0]),i.add(t,qt(.022*e,8),Q,[0,0,.46*e])},sword(i,t,e,n=.5){i.add(t,on([[-.026,0],[.026,0],[.02,n*.86],[0,n],[-.02,n*.86]].map(s=>s.map(r=>r*e)),.013*e),Q,[0,0,.06*e],Qe),i.add(t,ve(.17*e,.028*e,.028*e),Ut,[0,0,.055*e]),i.add(t,Et(.014*e,.014*e,.1*e,8),Ut,[0,0,0],Qe),i.add(t,qt(.024*e,8),Q,[0,0,-.06*e])},sabre(i,t,e){i.add(t,on([[-.02,0],[.022,0],[.045,.16],[.035,.3],[-.045,.48],[-.01,.3],[-.003,.15]].map(n=>n.map(s=>s*e)),.013*e),Q,[0,0,.05*e],[bt/2,-bt/2,0]),i.add(t,Et(.04*e,.04*e,.016*e,10),Q,[0,0,.045*e],Qe),i.add(t,Et(.014*e,.014*e,.1*e,8),Ut,[0,0,0],Qe)},spear(i,t,e){i.add(t,Et(.012*e,.012*e,1*e,8),Ut,[0,0,.12*e],Qe),i.add(t,Ue(.036*e,.17*e,4),Q,[0,0,.7*e],Qe),i.add(t,Et(.02*e,.02*e,.05*e,8),Q,[0,0,.6*e],Qe)},halberd(i,t,e){i.add(t,Et(.013*e,.013*e,.98*e,8),Ut,[0,0,.14*e],Qe),i.add(t,Ue(.024*e,.2*e,4),Q,[0,0,.72*e],Qe),i.add(t,on([[0,-.06],[.12,-.12],[.15,0],[.12,.1],[0,.05],[-.11,0]].map(n=>n.map(s=>s*e)),.018*e),Q,[0,0,.55*e],[bt/2,-bt/2,0])},mace(i,t,e){i.add(t,Et(.015*e,.017*e,.42*e,8),Ut,[0,0,.12*e],Qe),i.add(t,qt(.075*e,10),Q,[0,0,.37*e]);for(let n=0;n<6;n++){let s=n*bt/3;i.add(t,Ue(.02*e,.055*e,5),Q,[Math.cos(s)*.085*e,Math.sin(s)*.085*e,.37*e],[0,0,s-bt/2])}i.add(t,Ue(.022*e,.06*e,5),Q,[0,0,.46*e],Qe)},lance(i,t,e){i.add(t,Et(.012*e,.026*e,1.25*e,8),Ut,[0,0,.3*e],Qe),i.add(t,Ue(.032*e,.2*e,5),Q,[0,0,1*e],Qe),i.add(t,on([[0,0],[.2,.05],[0,.12]].map(n=>n.map(s=>s*e)),.008*e),Jt,[0,0,.75*e],Qe)},staff(i,t,e,n={}){if(i.add(t,Es([[0,0,-.5],[.012,0,-.1],[-.012,0,.25],[0,0,.5]].map(s=>s.map(r=>r*e)),.017*e,12,7),Ut),n.top==="cross")i.add(t,ln(.07*e,.012*e,bt*1.6),Q,[0,0,.57*e],[bt/2,0,0]),i.add(t,qt(.034*e,10),Hn,[0,0,.57*e]);else if(n.top==="bolt")i.add(t,on([[0,.16],[-.05,.03],[-.005,.03],[-.03,-.1],[.055,.06],[.008,.06],[.04,.16]].map(s=>s.map(r=>r*e)),.02*e),Hn,[0,0,.55*e],Qe);else{for(let s=0;s<3;s++)i.add(t,Es([[0,0,.45],[Math.cos(s*2.1)*.07,Math.sin(s*2.1)*.07,.53],[Math.cos(s*2.1)*.04,Math.sin(s*2.1)*.04,.64]].map(r=>r.map(a=>a*e)),.011*e,6,5),Ut);i.add(t,qt(.04*e,10),Hn,[0,0,.55*e])}},club(i,t,e){i.add(t,Ln([[0,-.1],[.03,-.1],[.03,.05],[.055,.3],[.095,.5],[.085,.62],[0,.66]].map(n=>n.map(s=>s*e)),9),Ut,[0,0,0],Qe);for(let n=0;n<7;n++){let s=n*2.4,r=.32+n*.042;i.add(t,Ue(.016*e,.06*e,5),Q,[Math.cos(s)*.085*e,Math.sin(s)*.085*e,r*e],[0,0,s-bt/2])}},bow(i,t,e){i.add(t,ln(.24*e,.012*e,bt,16),Ut,[0,-.05*e,0],[0,bt/2,0]),i.add(t,Et(.003*e,.003*e,.48*e,4),Q,[0,-.05*e,0],[bt/2,0,0])}},De=[bt/2,0,0],py={drop(i,t,e,n){let s=on([[0,-.3],[.09,-.12],[.13,.06],[.1,.16],[0,.19],[-.1,.16],[-.13,.06],[-.09,-.12]].map(r=>r.map(a=>a*e)),.024*e);i.add(t,s,Jt,[0,n,0],De),i.add(t,qt(.04*e,10),Q,[0,n-.012*e,-.04*e]),i.add(t,ve(.02*e,.03*e,.42*e),Q,[0,n-.004*e,.04*e])},round(i,t,e,n){i.add(t,Fa(.3*e,.6,20),Q,[0,n+.22*e,0],[bt,0,0]),i.add(t,ln(.168*e,.016*e,bt*2,22),Ut,[0,n-.028*e,0],De),i.add(t,Fa(.12*e,.8,12),Jt,[0,n+.03*e,0],[bt,0,0],[1,1.2,1])},dhal(i,t,e,n){i.add(t,Fa(.19*e,.8,18),Jt,[0,n+.11*e,0],[bt,0,0]);for(let s=0;s<4;s++)i.add(t,qt(.018*e,8),Q,[Math.cos(s*bt/2+.8)*.06*e,n-.06*e,Math.sin(s*bt/2+.8)*.06*e]);i.add(t,ln(.135*e,.01*e),Q,[0,n-.02*e,0],De)},heater(i,t,e,n){let s=on([[0,-.22],[.1,-.08],[.13,.14],[-.13,.14],[-.1,-.08]].map(r=>r.map(a=>a*e)),.026*e);i.add(t,s,Jt,[0,n,0],De),i.add(t,ve(.035*e,.034*e,.3*e),Q,[0,n,.02*e]),i.add(t,ve(.21*e,.034*e,.035*e),Q,[0,n,-.05*e])}},my={shelom(i,t){i.add("head",Ln([[.088,0],[.092,.03],[.078,.09],[.035,.15],[.012,.2],[.005,.27],[0,.28]].map(e=>e.map(n=>n*t))),Q,[0,.1*t,0]),i.add("head",ln(.09*t,.01*t),Ut,[0,.108*t,0],De),i.add("head",ve(.018*t,.07*t,.014*t),Q,[0,.085*t,.09*t]),i.add("head",Et(.088*t,.115*t,.11*t,14,1),Ut,[0,.03*t,-.015*t])},corinth(i,t,e=!0){i.add("head",Ln([[.082,-.07],[.09,.02],[.098,.06],[.082,.13],[.04,.17],[0,.18]].map(n=>n.map(s=>s*t))),Q,[0,.04*t,0]),i.add("head",ve(.022*t,.12*t,.03*t),Ut,[0,.045*t,.085*t]),i.add("head",ve(.11*t,.02*t,.03*t),Ut,[0,.085*t,.082*t]),e&&i.add("head",on([[-.13,.02],[-.16,.12],[-.09,.23],[.03,.26],[.11,.19],[.09,.13],[0,.17],[-.08,.11]].map(n=>n.map(s=>s*t)),.03*t),Jt,[0,.06*t,0],[0,-bt/2,0])},turban(i,t,e){for(let n=0;n<4;n++)i.add("head",ln((.075-n*.012)*t,.034*t,bt*2,16),Jt,[0,(.115+n*.03)*t,0],[bt/2+(n%2?.16:-.16),0,0]);i.add("head",qt(.024*t,10),Q,[0,.15*t,.1*t]),e&&i.add("head",on([[0,0],[.03,.07],[0,.17],[-.03,.07]].map(n=>n.map(s=>s*t)),.01*t),Q,[0,.16*t,.095*t])},bucket(i,t){i.add("head",Et(.083*t,.09*t,.19*t,14),Q,[0,.07*t,0]),i.add("head",Fa(.083*t,bt/2,14),Q,[0,.165*t,0],[0,0,0],[1,.4,1]),i.add("head",ve(.13*t,.014*t,.02*t),Ut,[0,.1*t,.082*t]),i.add("head",ve(.016*t,.17*t,.02*t),Ut,[0,.06*t,.088*t])},kettle(i,t){i.add("head",Ln([[.15,0],[.085,.035],[.08,.08],[.04,.125],[0,.135]].map(e=>e.map(n=>n*t))),Q,[0,.1*t,0]),i.add("head",Et(.08*t,.11*t,.1*t,12),Ut,[0,.02*t,-.012*t])},hood(i,t){i.add("head",Ln([[.13,-.09],[.1,0],[.105,.08],[.07,.16],[.02,.22],[0,.23]].map(e=>e.map(n=>n*t))),Jt,[0,.02*t,-.03*t])},mitre(i,t){for(let e of[-1,1])i.add("head",on([[-.085,0],[.085,0],[.1,.12],[0,.28],[-.1,.12]].map(n=>n.map(s=>s*t)),.03*t),Jt,[0,.11*t,e*.042*t],[e*.12,0,0]);i.add("head",Et(.09*t,.09*t,.035*t,14),Q,[0,.125*t,0]),i.add("head",ve(.025*t,.2*t,.012*t),Q,[0,.22*t,.078*t],[.12,0,0])},laurel(i,t){i.add("head",qt(.092*t,12),Ut,[0,.1*t,-.012*t],[0,0,0],[1,.85,1]);for(let e=0;e<12;e++){let n=-1.2+e*.22-bt/2+1.2-1.2+(e>5?3:0);i.add("head",qt(.022*t,6),Q,[Math.cos(n)*.095*t,.125*t,Math.sin(n)*.095*t],[0,-n,.6],[.5,1.4,.8])}},crown(i,t,e=8,n=.1){e===!0&&(e=8),i.add("head",Et(.096*t,.086*t,.05*t,18),Q,[0,.13*t,0]);for(let s=0;s<e;s++){let r=s/e*bt*2;i.add("head",Ue(.034*t,n*t,4),Q,[Math.sin(r)*.09*t,(.15+n/2)*t,Math.cos(r)*.09*t]),i.add("head",qt(.013*t,6),Q,[Math.sin(r)*.09*t,(.155+n)*t,Math.cos(r)*.09*t])}},kokoshnik(i,t){i.add("head",on([[-.14,0],[.14,0],[.17,.09],[.1,.19],[0,.27],[-.1,.19],[-.17,.09]].map(e=>e.map(n=>n*t)),.026*t),Q,[0,.08*t,0],[-.12,0,0]);for(let e=-2;e<3;e++)i.add("head",qt(.017*t,7),Hn,[e*.05*t,(.2-Math.abs(e)*.03)*t,.022*t]);i.add("head",Ln([[.12,-.24],[.1,-.05],[.09,.08],[0,.12]].map(e=>e.map(n=>n*t))),Jt,[0,.04*t,-.045*t])},shapka(i,t){i.add("head",ln(.085*t,.032*t),Ut,[0,.12*t,0],De),i.add("head",Ln([[.085,0],[.08,.06],[.04,.13],[0,.16]].map(e=>e.map(n=>n*t))),Q,[0,.13*t,0]),i.add("head",qt(.024*t,8),Hn,[0,.3*t,0]),i.add("head",Ue(.014*t,.06*t,6),Q,[0,.34*t,0])}};function Oe(i,t){let e=t.s||1,n=t.w||1,s=t.y??.47*e,r=t.fem,a=.07*e*Math.min(n,1.3),o=.135*e*n*(r?.88:1);i.bone("hips",t.parent||"root",[0,s,t.z||0]),i.bone("spine","hips",[0,.05*e,0]),i.bone("head","spine",[0,.3*e,.005*e]),i.bone("armR","spine",[-o,.235*e,0],[-.3,0,-.18]),i.bone("foreR","armR",[0,-.15*e,0],[-1.2,0,0]),i.bone("wpn","foreR",[0,-.155*e,0],[-.05,0,0]),i.bone("armL","spine",[o,.235*e,0],[-.4,0,.22]),i.bone("foreL","armL",[0,-.15*e,0],[-1.1,0,-.25]),i.bone("wpnL","foreL",[0,-.155*e,0]);let l=h=>h.map(u=>u*e);if(t.robe?i.add("hips",Ln([[0,.06],[.105*n,.05],[.13*n,-.1],[.17*n,-.3],[.21*n,-.455],[0,-.46]].map(l),18),Jt,[0,0,0],[0,0,0],[1,1,.85]):i.add("hips",Ln([[0,.06],[.1*n,.05],[.112*n,0],[.135*n,-.13],[0,-.12]].map(l),14),t.skirt??Ut,[0,0,0],[0,0,0],[1,1,.8]),i.add("spine",Ln((r?[[0,-.02],[.088,0],[.078,.06],[.108,.16],[.112,.22],[.05,.275],[0,.28]]:[[0,-.02],[.105,0],[.112,.08],[.135,.17],[.125,.235],[.055,.285],[0,.29]]).map(h=>[h[0]*e*n,h[1]*e]),16),t.torso??Lt,[0,0,0],[0,0,0],[1,1,.72]),i.add("spine",Et(.115*e*n*(r?.8:1),.12*e*n*(r?.8:1),.035*e,16),t.belt??Q,[0,0,0],[0,0,0],[1,1,.78]),t.mail)for(let h=0;h<4;h++)i.add("spine",ln((.118+(h===2?.012:h*.005))*e*n,.009*e,bt*2,16),Ut,[0,(.05+h*.05)*e,0],De,[1,.74,1]);if(t.plate){i.add("spine",qt(.13*e,16),Q,[0,.155*e,.012*e],[0,0,0],[n*.98,.78,.8*n]),i.add("spine",ve(.016*e,.15*e,.02*e),Q,[0,.155*e,.112*e*n]);for(let h=0;h<2;h++)i.add("spine",ln((.118-h*.004)*e*n,.012*e,bt*2,16),Q,[0,(.045-h*.022+.02)*e,0],De,[1,.76,1])}if(r)for(let h of[-1,1])i.add("spine",qt(.05*e,10),t.plate?Q:Lt,[h*.045*e,.155*e,.065*e]);if(t.sun&&i.add("spine",Et(.055*e,.055*e,.02*e,14),Q,[0,.155*e,.1*e*n],De),t.collar&&i.add("spine",ln(.085*e,.028*e),t.collar===!0?Q:t.collar,[0,.268*e,0],De,[1,.85,1]),t.cape&&(i.bone("cape","spine",[0,.25*e,-.075*e*n],[.1,0,0]),i.add("cape",on([[-.12,0],[.12,0],[.19,-.35],[.22,-.66],[.07,-.7],[-.07,-.67],[-.22,-.7],[-.19,-.35]].map(h=>[h[0]*e*n,h[1]*e*(t.cape===!0?1:t.cape)]),.024*e),Jt,[0,0,-.02*e])),i.add("head",Et(.042*e,.05*e,.07*e,10),Lt,[0,-.02*e,0]),i.add("head",qt(.082*e,16),Lt,[0,.07*e,0],[0,0,0],[.92,1.1,1]),i.add("head",Ue(.017*e,.045*e,5),Lt,[0,.062*e,.085*e],[.25,0,0]),i.add("head",ve(.09*e,.016*e,.025*e),Lt,[0,.094*e,.07*e]),t.cyclops){i.add("head",qt(.034*e,12),Hn,[0,.085*e,.072*e]),i.add("head",ln(.036*e,.011*e),Ut,[0,.085*e,.078*e]);for(let h of[-1,1])i.add("head",Ue(.014*e,.05*e,5),Q,[h*.035*e,.035*e,.08*e]);i.add("head",Ue(.026*e,.1*e,7),Q,[0,.165*e,.05*e],[.5,0,0])}else for(let h of[-1,1])i.add("head",qt(.0125*e,6),Hn,[h*.031*e,.077*e,.074*e]);if(t.beard&&i.add("head",Ln([[0,-.17*t.beard],[.03,-.11*t.beard],[.06,-.02],[.062,.02],[0,.03]].map(l),9),t.beardMat??Ut,[0,.03*e,.04*e],[-.12,0,0],[1,1,.7]),t.mustache)for(let h of[-1,1])i.add("head",qt(.024*e,7),Ut,[h*.026*e,.035*e,.08*e],[0,0,h*-.4],[1.3,.45,.6]);if(t.hair&&(i.add("head",qt(.093*e,12),Ut,[0,.09*e,-.022*e]),i.add("head",Es([[0,.08,-.09],[0,-.03,-.13],[0,-.2,-.1],[0,-.3,-.12]].map(l),.036*e,8,7),Ut)),t.hat)for(let h of[].concat(t.hat))my[h](i,e,t.hatArg);for(let[h,u,d]of[["armR","foreR",-1],["armL","foreL",1]]){let f=e*(r?.8:1)*n;i.add(h,qt(.06*f,10),t.shoulder??Q,[0,0,0],[0,0,0],[1.1,.95,1.05]),i.add(h,Et(.047*f,.04*f,.15*e,9),t.arm??Lt,[0,-.075*e,0]),i.add(u,qt(.036*f,8),Lt),i.add(u,Et(.044*f,.033*f,.14*e,9),t.bracer??Lt,[0,-.07*e,0]),t.sleeve&&i.add(u,Ue(.062*f,.15*e,9),Jt,[0,-.05*e,0]),i.add(u,qt(.04*f,8),Lt,[0,-.155*e,0])}let c=t.ride;for(let[h,u,d]of[["legR","shinR",-1],["legL","shinL",1]]){if(i.bone(h,"hips",[d*a,-.02*e,0],c?[-1,0,d*.75]:[0,0,d*.04]),i.bone(u,h,[0,-.22*e,0],c?[1.25,0,0]:[0,0,0]),t.robe){i.add(u,ve(.06*e,.03*e,.12*e),Ut,[0,-.21*e,.05*e]);continue}let f=e*(r?.85:1)*Math.min(n,1.35);i.add(h,Et(.066*f,.05*f,.22*e,10),t.leg??Lt,[0,-.11*e,0]),i.add(u,qt(.052*f,8),t.greave??Lt),i.add(u,Et(.053*f,.038*f,.2*e,10),t.greave??Lt,[0,-.1*e,0]),i.add(u,ve(.08*f,.046*e,.145*e),Ut,[0,-.208*e,.025*e])}t.weapon&&qf[t.weapon](i,"wpn",e*(t.ws||1),t.wa),t.weaponL&&qf[t.weaponL](i,"wpnL",e*(t.ws||1),t.wa),t.shield&&py[t.shield](i,"foreL",e*(t.shs||1),-.185*e)}function hu(i,t={}){let e=t.s||1,n=a=>a.map(o=>o*e),s=t.parent||"root",r=t.q||"";if(i.bone(r+"body",s,[0,.56*e,t.z||0]),i.add(r+"body",qt(.165*e,16),Lt,[0,0,0],[0,0,0],[.95,1,1.75]),i.add(r+"body",qt(.165*e,14),Lt,n([0,.015,.17]),[0,0,0],[.95,1.08,.95]),i.add(r+"body",qt(.17*e,14),Lt,n([0,.02,-.18]),[0,0,0],[1,1.05,.95]),t.cloth&&(i.add(r+"body",Et(.176*e,.2*e,.46*e,18,1),Jt,n([0,-.02,-0]),De,[1,1,1]),i.add(r+"body",Et(.18*e,.204*e,.04*e,18),Q,n([0,-.02,.21]),De),i.add(r+"body",Et(.2*e,.203*e,.04*e,18),Q,n([0,-.02,-.22]),De)),!t.centaur){i.bone(r+"neck",r+"body",n([0,.07,.24]),[.55,0,0]),i.add(r+"neck",Et(.062*e,.115*e,.34*e,12),Lt,n([0,.14,0]),[0,0,0],[.8,1,1.15]);for(let a=0;a<6;a++)i.add(r+"neck",ve(.028*e,.075*e,.075*e),Ut,n([0,.06+a*.055,-.095+a*.009]),[.35,0,0]);i.bone(r+"hd",r+"neck",n([0,.3,.01]),[.55,0,0]),i.add(r+"hd",qt(.08*e,12),Lt,n([0,.015,.02]),[0,0,0],[.8,1,1.1]),i.add(r+"hd",Et(.042*e,.068*e,.2*e,10),Lt,n([0,-.03,.13]),[bt/2+.25,0,0],[.85,1,1]),i.add(r+"hd",qt(.046*e,10),Lt,n([0,-.055,.225]),[0,0,0],[.9,.9,1]);for(let a of[-1,1])i.add(r+"hd",Ue(.022*e,.085*e,5),Lt,n([a*.038,.105,-.01]),[-.15,0,a*-.2]),i.add(r+"hd",qt(.014*e,6),Hn,n([a*.061,.025,.06]));t.armor?(i.add(r+"hd",on([[-.04,.1],[.04,.1],[.035,-.08],[0,-.12],[-.035,-.08]].map(n),.02*e),Q,n([0,.035,.13]),[-1.2,0,0]),t.horn&&i.add(r+"hd",Ue(.017*e,.12*e,6),Q,n([0,.1,.1]),[.7,0,0])):i.add(r+"hd",ln(.062*e,.008*e),Q,n([0,-.02,.12]),[.2,0,0])}i.bone(r+"tail",r+"body",n([0,.1,-.33]),[.35,0,0]),i.add(r+"tail",Es([[0,0,0],[0,-.03,-.07],[0,-.2,-.1],[0,-.38,-.06]].map(n),.038*e,10,7),Ut),i.add(r+"tail",Ue(.045*e,.16*e,7),Ut,n([0,-.4,-.055]),[bt,0,0]);for(let[a,o,l]of[["fr",-1,.2],["fl",1,.2],["br",-1,-.22],["bl",1,-.22]]){let c=l<0;i.bone(r+a,r+"body",n([o*.085,-.06,l]),[c?.12:0,0,0]),i.bone(r+a+"s",r+a,n([0,-.24,0]),[c?-.12:0,0,0]),i.add(r+a,Et(.07*e,.042*e,.27*e,10),Lt,n([0,-.11,0]),[0,0,0],[.85,1,c?1.35:1.1]),i.add(r+a,qt(.042*e,8),Lt,n([0,-.24,0])),i.add(r+a+"s",Et(.036*e,.028*e,.2*e,8),Lt,n([0,-.1,0])),i.add(r+a+"s",Et(.034*e,.052*e,.065*e,9),Ut,n([0,-.225,.008])),i.add(r+a+"s",Et(.044*e,.044*e,.02*e,9),Q,n([0,-.185,0]))}}function uu(i,t,e={}){hu(i,e);let n=e.s||1;i.add("body",Ln([[0,0],[.1,0],[.115,.03],[.08,.045],[0,.03]].map(s=>s.map(r=>r*n)),12),Ut,[0,.15*n,-.02*n],[0,0,0],[1,1,1.2]),Oe(i,{parent:"body",y:.22*n,z:-.02*n,s:.74,ride:!0,...t})}function gy(i){i.bone("body","root",[0,.6,-.04]),i.add("body",qt(.27,18),Lt,[0,0,0],[0,0,0],[.92,.98,1.3]),i.add("body",Et(.274,.3,.36,20,1),Jt,[0,-.01,-.04],De,[.95,1,1]);for(let t of[.13,-.21])i.add("body",Et(.288,.292,.03,20),Q,[0,-.01,t],De,[.96,1,1]);i.bone("hd","body",[0,.1,.32]),i.add("hd",qt(.18,16),Lt,[0,.03,.04],[0,0,0],[.9,1.05,.95]),i.add("hd",Fa(.12,1.2),Q,[0,.13,.07],[.35,0,0],[1,.9,1]);for(let t of[-1,1])i.bone(t<0?"earR":"earL","hd",[t*.13,.07,-.02],[0,t*-.35,0]),i.add(t<0?"earR":"earL",qt(.15,12),Lt,[t*.1,-.04,0],[0,0,t*.15],[.85,1.15,.16]),i.add("hd",Es([[t*.08,-.08,.12],[t*.11,-.17,.22],[t*.1,-.14,.33],[t*.08,-.05,.4]],.021,10,7),Q),i.add("hd",qt(.016,6),Hn,[t*.115,.05,.15]);i.bone("tr1","hd",[0,-.02,.19],[.12,0,0]),i.bone("tr2","tr1",[0,-.17,.02],[-.1,0,0]),i.bone("tr3","tr2",[0,-.16,0],[-.5,0,0]),i.add("tr1",Et(.068,.055,.19,10),Lt,[0,-.08,0]),i.add("tr2",qt(.055,8),Lt),i.add("tr2",Et(.054,.042,.17,10),Lt,[0,-.08,0]),i.add("tr3",qt(.042,8),Lt),i.add("tr3",Et(.041,.03,.14,10),Lt,[0,-.07,0]),i.add("tr1",ln(.062,.009),Q,[0,-.1,0],De);for(let[t,e,n]of[["fr",-1,.2],["fl",1,.2],["br",-1,-.2],["bl",1,-.2]])i.bone(t,"body",[e*.14,-.14,n]),i.bone(t+"s",t,[0,-.2,0]),i.add(t,Et(.1,.085,.24,12),Lt,[0,-.1,0]),i.add(t+"s",Et(.083,.092,.25,12),Lt,[0,-.12,0]),i.add(t+"s",Et(.09,.09,.03,12),Q,[0,-.13,0]);i.add("body",ve(.36,.07,.34),Ut,[0,.29,-.1]);for(let t of[-1,1])for(let e of[-1,1])i.add("body",Et(.014,.014,.34,6),Q,[t*.16,.48,-.1+e*.15]);i.add("body",Ue(.3,.16,4),Jt,[0,.72,-.1],[0,bt/4,0]),i.add("body",qt(.028,8),Q,[0,.82,-.1]);for(let t of[-1,1])i.add("body",ve(.36,.06,.015),Q,[0,.36,-.1+t*.165]);Oe(i,{parent:"body",y:.36,z:-.1,s:.5,ride:!0,torso:Jt,hat:"turban",mustache:1,weapon:"spear",arm:Lt})}function _y(i){i.bone("body","root",[0,.06,0]);let t=new ai(.5,20,10,0,bt*2,bt/2,bt/2);i.add("body",t,Ut,[0,.36,0],[0,0,0],[.52,.7,.92]);for(let n=0;n<3;n++)i.add("body",ln(.5,.017,bt*2,28),n?Lt:Q,[0,.36-n*.09,0],De,[.53*(1-n*n*.035),.93*(1-n*n*.035),1]);i.add("body",Et(.46,.4,.05,20),Lt,[0,.33,0],[0,0,0],[.52,1,.92]);for(let n of[-1,1])for(let s=-1;s<2;s++)i.add("body",Et(.085,.085,.025,14),Jt,[n*.265*(1-Math.abs(s)*.12),.33,s*.2],[0,s*.25*n,bt/2]),i.add("body",qt(.025,8),Q,[n*.285*(1-Math.abs(s)*.12),.33,s*.2]);i.bone("hd","body",[0,.34,.42]),i.add("hd",Es([[0,-.12,-.04],[0,.05,.06],[0,.25,.07],[0,.36,0]],.05,12,9),Lt),i.add("hd",qt(.07,10),Lt,[0,.4,.03],[0,0,0],[.85,.9,1.2]),i.add("hd",Et(.03,.055,.16,8),Lt,[0,.38,.13],[bt/2+.15,0,0]),i.add("hd",Et(.022,.035,.11,8),Ut,[0,.325,.1],[bt/2+.5,0,0]);for(let n of[-1,1])i.add("hd",Ue(.018,.13,6),Q,[n*.04,.48,-.02],[-.6,0,n*-.25]),i.add("hd",qt(.016,6),Hn,[n*.05,.42,.08]);for(let n=0;n<5;n++)i.add("hd",Ue(.028,.07,4),Q,[0,.1+n*.06,0+n*.004],[-1.2,0,0]);i.bone("tail","body",[0,.34,-.42]),i.add("tail",Es([[0,-.12,.04],[0,.06,-.05],[0,.24,-.05],[0,.32,.05],[0,.25,.09]],.035,14,8),Lt),i.bone("mast","body",[0,.34,-.03]),i.add("mast",Et(.018,.025,.82,8),Ut,[0,.4,0]),i.add("mast",Et(.012,.012,.52,6),Ut,[0,.72,.02],[0,0,bt/2]);let e=new He(.42,.42,.5,14,3,!0,-.62,1.24);i.add("mast",e,Jt,[0,.47,-.32],[0,0,0],[1,.96,1]),i.add("mast",e.clone().scale(-1,1,1),Jt,[0,.47,-.33]),i.add("mast",Et(.06,.06,.012,16),Q,[0,.5,.1],De),i.add("mast",qt(.028,8),Q,[0,.82,0]);for(let[n,s,r]of[[1,-.1,.2],[2,.1,.17],[3,-.08,-.2],[4,.1,-.22]]){let a="w"+n,o="wa"+n;i.bone(a,"body",[s,.36,r]),i.bone(o,a,[-.05,.13,0],[-2.3,0,-.2]),i.add(a,Et(.042,.055,.16,10),Lt,[0,.07,0]),i.add(a,qt(.042,10),Lt,[0,.19,0]),i.add(a,Ue(.043,.1,10),Q,[0,.24,0]),i.add(a,Et(.02,.017,.1,7),Lt,[.055,.09,.02],[-.7,0,.3]),i.add(o,Et(.02,.016,.12,7),Lt,[0,-.06,0]),i.add(o,Et(.007,.007,.2,6),Ut,[0,-.13,.03],[bt/2,0,0]),i.add(o,on([[0,-.03],[.06,-.045],[.06,.045],[0,.03]],.012),Q,[0,-.13,.12],[bt/2,-bt/2,0])}}function xy(i){i.bone("body","root",[0,.1,0]),i.add("body",ve(.62,.06,.66),Ut,[0,.04,0]),i.add("body",Et(.36,.44,.78,4,1),Lt,[0,.45,0],[0,bt/4,0]);for(let t=0;t<4;t++)i.add("body",Et(.375+(3-t)*.017,.38+(3-t)*.017,.025,4),Ut,[0,.16+t*.19,0],[0,bt/4,0]);for(let t of[-1,1])for(let e of[-1,1])i.add("body",ve(.045,.82,.045),Ut,[t*.28,.46,e*.28],[e*-.06,0,t*.06]);i.add("body",Et(.44,.38,.07,4),Ut,[0,.87,0],[0,bt/4,0]);for(let t=-1;t<2;t++)for(let[e,n]of[[t*.22,.27],[t*.22,-.27],[.27,t*.22],[-.27,t*.22]])Math.abs(e)!==Math.abs(n)&&i.add("body",ve(.12,.12,.075),Lt,[e,.96,n],[0,Math.abs(e)>Math.abs(n)?bt/2:0,0]);for(let t of[-1,1])i.add("body",ve(.045,.1,.02),Hn,[t*.13,.69,.275]),i.add("body",ve(.02,.12,.05),Hn,[t*.29,.5,0]);i.bone("gate","body",[0,.5,.29],[0,0,0]),i.add("gate",ve(.27,.3,.035),Jt,[0,-.15+.3,0]);for(let t of[.06,.24])i.add("gate",ve(.28,.025,.045),Q,[0,t,0]);i.bone("ram","body",[0,.26,.12]),i.add("ram",Et(.055,.055,.5,12),Ut,[0,0,.12],De),i.add("ram",Ue(.075,.15,8),Q,[0,0,.44],De),i.add("ram",Et(.078,.078,.07,12),Q,[0,0,.33],De);for(let[t,e,n]of[["wh1",-1,1],["wh2",1,1],["wh3",-1,-1],["wh4",1,-1]])i.bone(t,"body",[e*.33,.02,n*.22]),i.add(t,Et(.12,.12,.06,14),Ut,[0,0,0],[0,0,bt/2]),i.add(t,Et(.04,.04,.08,8),Q,[0,0,0],[0,0,bt/2]),i.add(t,ve(.07,.2,.03),Q),i.add(t,ve(.07,.03,.2),Q);i.bone("mast","body",[0,.9,0]),i.add("mast",Et(.012,.015,.4,6),Ut,[0,.2,0]),i.add("mast",on([[0,0],[.24,.02],[.17,.08],[.24,.14],[0,.16]],.014),Jt,[0,.22,0],[0,-bt/2,0]),i.add("mast",qt(.022,7),Q,[0,.41,0])}function yy(i){i.bone("car","root",[0,.24,-.2]),i.add("car",ve(.36,.04,.32),Ut,[0,.02,0]);let t=new He(.22,.2,.25,16,1,!0,-bt/2,bt);i.add("car",t,Jt,[0,.16,0]),i.add("car",t.clone().scale(-1,1,1),Jt,[0,.16,-.004]),i.add("car",ln(.22,.017,bt,14),Q,[0,.29,0],[bt/2,0,0]);for(let e of[-1,1])i.add("car",Et(.012,.012,.55,6),Ut,[e*.13,.02,.36],De);i.add("car",Et(.01,.01,.68,6),Q,[.14,.36,-.12]),i.add("car",Ln([[0,.1],[.03,.08],[.16,0],[.15,-.02],[0,-0]],16),Jt,[0,.74,-.08]),i.add("car",Et(.01,.01,.3,6),Q,[.07,.7,-.1],[0,0,1.35]),i.add("car",qt(.02,7),Q,[0,.85,-.08]);for(let[e,n]of[["wh1",-1],["wh2",1]]){i.bone(e,"car",[n*.23,-.04,0]),i.add(e,ln(.17,.022,bt*2,22),Ut,[0,0,0],[0,bt/2,0]),i.add(e,Et(.035,.035,.08,10),Q,[0,0,0],[0,0,bt/2]);for(let s=0;s<4;s++)i.add(e,ve(.02,.33,.02),Q,[0,0,0],[s*bt/4,0,0]);i.add(e,Ue(.025,.1,6),Q,[n*.07,0,0],[0,0,-n*bt/2])}hu(i,{s:.7,z:.24,cloth:!0}),Oe(i,{parent:"car",y:.27,s:.56,z:.02,torso:Jt,hat:"turban",mustache:1,weaponL:"bow",weapon:"sabre",collar:!0})}var vy={P:i=>Oe(i,{s:.98,mail:1,hat:"shelom",beard:.7,weapon:"axe",shield:"drop",torso:Lt}),N:i=>uu(i,{mail:1,hat:"shelom",beard:1,weapon:"mace",shield:"drop",w:1.12,cape:.7,ws:1.15},{cloth:!0}),B:i=>Oe(i,{s:1.24,robe:1,torso:Jt,belt:Ut,hat:"hood",beard:1.7,beardMat:Lt,weapon:"staff",sleeve:1,shoulder:Jt,collar:Ut}),R:_y,Q:i=>Oe(i,{s:1.36,fem:1,robe:1,torso:Jt,hat:"kokoshnik",hair:1,collar:!0,sun:1,sleeve:1,shoulder:Jt,weapon:"staff",cape:.9}),K:i=>Oe(i,{s:1.44,w:1.12,mail:1,sun:1,hat:"shapka",beard:1.1,cape:!0,collar:Ut,weapon:"sword",wa:.62,leg:Ut})},My={P:i=>Oe(i,{s:.98,torso:Q,skirt:Jt,hat:"corinth",weapon:"spear",shield:"round",greave:Q}),N:i=>{hu(i,{centaur:!0}),Oe(i,{parent:"body",y:.1,z:.25,s:.86,w:1.1,ride:!1,beard:.9,hat:"laurel",weapon:"spear",shield:"round",shoulder:Lt,noLegs:!0,bracer:Q})},B:i=>Oe(i,{s:1.24,robe:1,torso:Jt,belt:Q,hat:"laurel",beard:1.3,beardMat:Lt,weapon:"staff",wa:{top:"bolt"},shoulder:Lt,collar:!0}),R:i=>Oe(i,{s:1.28,w:1.5,cyclops:1,skirt:Jt,weapon:"club",shoulder:Lt,ws:.95,bracer:Ut}),Q:i=>Oe(i,{s:1.36,fem:1,plate:1,torso:Q,skirt:Jt,hair:1,hat:"corinth",weapon:"spear",shield:"round",cape:.85,greave:Q,shs:.85}),K:i=>Oe(i,{s:1.44,w:1.14,plate:1,torso:Q,skirt:Jt,hat:["corinth","crown"],hatArg:!0,beard:.8,cape:!0,weapon:"sword",shield:"round",greave:Q})},by={P:i=>Oe(i,{s:.98,torso:Lt,skirt:Jt,hat:"turban",mustache:1,weapon:"sabre",shield:"dhal",sun:1,shoulder:Lt,bracer:Q}),N:i=>uu(i,{torso:Jt,hat:"turban",hatArg:1,mustache:1,weapon:"lance",shield:"dhal",collar:!0,ws:1},{cloth:!0,armor:!0}),B:gy,R:yy,Q:i=>Oe(i,{s:1.36,fem:1,torso:Lt,skirt:Jt,hair:1,hat:"crown",hatArg:6,sun:1,collar:!0,weapon:"sabre",weaponL:"sabre",cape:.85,bracer:Q,greave:Q,ws:1.15}),K:i=>Oe(i,{s:1.44,w:1.14,torso:Jt,hat:"turban",hatArg:1,beard:.8,mustache:1,cape:!0,collar:!0,sun:1,weapon:"sabre",shield:"dhal",ws:1.3})},Sy={P:i=>Oe(i,{s:.98,plate:1,hat:"kettle",weapon:"halberd",torso:Jt}),N:i=>uu(i,{plate:1,hat:"bucket",weapon:"sword",wa:.62,shield:"heater",cape:.7,torso:Q,leg:Q,bracer:Q,w:1.08},{cloth:!0,armor:!0,horn:!0}),B:i=>Oe(i,{s:1.24,robe:1,torso:Jt,belt:Q,hat:"mitre",beard:.8,beardMat:Lt,weapon:"staff",wa:{top:"cross"},sleeve:1,collar:!0,shoulder:Jt}),R:xy,Q:i=>Oe(i,{s:1.36,fem:1,robe:1,plate:1,torso:Q,hair:1,hat:"crown",cape:!0,weapon:"sword",wa:.6,bracer:Q}),K:i=>Oe(i,{s:1.44,w:1.14,plate:1,torso:Q,hat:"crown",beard:1,cape:!0,collar:Jt,weapon:"sword",wa:.74,leg:Q,greave:Q,bracer:Q})},Zi={rus:{name:"\u0420\u0443\u0441\u044C",set:vy,cloth:["#a3544a","#6e2524"],who:["\u0434\u0440\u0443\u0436\u0438\u043D\u043D\u0438\u043A","\u0431\u043E\u0433\u0430\u0442\u044B\u0440\u044C","\u0432\u043E\u043B\u0445\u0432","\u043B\u0430\u0434\u044C\u044F","\u0446\u0430\u0440\u0438\u0446\u0430","\u043A\u043D\u044F\u0437\u044C"]},greece:{name:"\u0413\u0440\u0435\u0446\u0438\u044F",set:My,cloth:["#5f80a3","#2a4a72"],who:["\u0433\u043E\u043F\u043B\u0438\u0442","\u043A\u0435\u043D\u0442\u0430\u0432\u0440","\u0436\u0440\u0435\u0446","\u0446\u0438\u043A\u043B\u043E\u043F","\u0430\u043C\u0430\u0437\u043E\u043D\u043A\u0430","\u0446\u0430\u0440\u044C"]},india:{name:"\u0418\u043D\u0434\u0438\u044F",set:by,cloth:["#c58a4e","#8c4f22"],who:["\u0432\u043E\u0438\u043D \u0441 \u0441\u0430\u0431\u043B\u0435\u0439","\u0432\u0441\u0430\u0434\u043D\u0438\u043A","\u0431\u043E\u0435\u0432\u043E\u0439 \u0441\u043B\u043E\u043D","\u043A\u043E\u043B\u0435\u0441\u043D\u0438\u0446\u0430","\u0440\u0430\u043D\u0438","\u0440\u0430\u0434\u0436\u0430"]},europe:{name:"\u0415\u0432\u0440\u043E\u043F\u0430",set:Sy,cloth:["#7c6a9c","#46356e"],who:["\u0430\u043B\u0435\u0431\u0430\u0440\u0434\u0438\u0441\u0442","\u0440\u044B\u0446\u0430\u0440\u044C","\u0435\u043F\u0438\u0441\u043A\u043E\u043F","\u043E\u0441\u0430\u0434\u043D\u0430\u044F \u0431\u0430\u0448\u043D\u044F","\u043A\u043E\u0440\u043E\u043B\u0435\u0432\u0430","\u043A\u043E\u0440\u043E\u043B\u044C"]}},lu={};function wy(i,t){var e;return lu[e=i+t]??(lu[e]=(()=>{let n=new cu;Zi[i].set[t](n),i==="greece"&&t==="N"&&(n.parts=n.parts.filter(r=>!/^(leg|shin)/.test(r.bone)));let s=r=>!!n.bones[r];return n.finish({kind:s("gate")?"tower":s("wa1")?"boat":s("tr1")?"elephant":s("car")?"chariot":s("body")?"rider":"human"})})())}function Ey(){let t=new Uint8Array(262144),e=7,n=()=>(e=e*16807%2147483647)/2147483647,s=d=>{let f=Float32Array.from({length:d*d},n);return(g,_)=>{let m=g*d/256,p=_*d/256,M=m|0,v=p|0,x=m-M,A=p-v,T=x*x*(3-2*x),I=A*A*(3-2*A),P=(w,b)=>f[b%d*d+w%d];return(P(M,v)*(1-T)+P(M+1,v)*T)*(1-I)+(P(M,v+1)*(1-T)+P(M+1,v+1)*T)*I}},r=[4,8,16,32,64].map(s),a=s(128),o=6,l=Array.from({length:o*o},()=>[n(),n()]),c=s(24),h=s(24);for(let d=0;d<256;d++)for(let f=0;f<256;f++){let g=0,_=.5;for(let I of r)g+=I(f,d)*_,_*=.5;let m=f*o/256+(c(f,d)-.5)*.5,p=d*o/256+(h(f,d)-.5)*.5,M=Math.floor(m),v=Math.floor(p),x=9,A=9;for(let I=-1;I<2;I++)for(let P=-1;P<2;P++){let w=l[(v+I+o)%o*o+(M+P+o)%o],b=Math.hypot(M+P+w[0]-m,v+I+w[1]-p);b<x?(A=x,x=b):b<A&&(A=b)}let T=(d*256+f)*4;t[T]=g*255,t[T+1]=Math.min(1,(A-x)*2.2)*255,t[T+2]=a(f,d)*255,t[T+3]=255}let u=new us(t,256,256);return u.wrapS=u.wrapT=Zs,u.minFilter=ci,u.magFilter=Tn,u.generateMipmaps=!0,u.anisotropy=4,u.needsUpdate=!0,u}var Yf,du=()=>Yf??(Yf=Ey()),Ty={pars:`uniform sampler2D tN; uniform vec3 pal[5]; uniform float uDmg,uFrost,uRage,uGlow; varying float vMat; varying vec3 vOrg; varying vec3 vON; float gH=0.; float gCr=0.;
vec3 tri(vec3 p, vec3 w){ return texture2D(tN,p.yz).rgb*w.x+texture2D(tN,p.xz).rgb*w.y+texture2D(tN,p.xy).rgb*w.z; }`};function fu(i,t){let e=i?["#4a4e59","#a8713f",Zi[t].cloth[1],"#22242b","#ff5a1e"]:["#d8ccb2","#cfa650",Zi[t].cloth[0],"#8d7e66","#8fe3ff"],n={tN:{value:du()},pal:{value:e.map(r=>new zt(r))},uDmg:{value:0},uFrost:{value:0},uRage:{value:0},uGlow:{value:.5}},s=new oi({roughness:.8,metalness:0});return s.userData.u=n,s.side=Bn,s.onBeforeCompile=r=>{Object.assign(r.uniforms,n),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
attribute float mat; attribute vec3 org; varying float vMat; varying vec3 vOrg; varying vec3 vON;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vMat=mat; vOrg=org; vON=normal;`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
`+Ty.pars).replace("#include <color_fragment>",`
int mi=int(vMat+.5); vec3 w=pow(abs(normalize(vON)),vec3(4.)); w/=w.x+w.y+w.z; vec3 n1=tri(vOrg*1.7,w), n2=tri(vOrg*5.1+.37,w);
vec3 base= mi==0?pal[0]:mi==1?pal[1]:mi==2?pal[2]:mi==3?pal[3]:pal[4]*.5;
float isM=mi==1?1.:0.; float wear=smoothstep(.35,.7,n1.r); base*=mix(.68,1.18,wear)*mix(.88,1.1,n2.b);
base=mix(base, base*.45, (1.-smoothstep(0.,.5,vOrg.y))*.45*n1.b+.0);
float cg=w.x>w.y&&w.x>w.z?texture2D(tN,vOrg.yz*2.1).g:w.y>w.z?texture2D(tN,vOrg.xz*2.1).g:texture2D(tN,vOrg.xy*2.1).g; float dz=n2.r*.45+n1.r*.8; float crk=(1.-smoothstep(.03,.12,cg))*smoothstep(.0,.14,dz-(1.02-uDmg)); gCr=crk;
base=mix(base,base*.1,gCr*.92); gH=n1.r*.5+n2.r*.35+n2.b*.12-gCr*.22;
base=mix(base,mix(vec3(.42,.72,.95),vec3(.9,.97,1.),n2.r),uFrost*.85);
diffuseColor.rgb=base;`).replace("#include <roughnessmap_fragment>","float roughnessFactor=mix(mix(.92,.72,wear),mix(.6,.32,wear),isM); roughnessFactor=mix(roughnessFactor,.18,uFrost);").replace("#include <metalnessmap_fragment>","float metalnessFactor=isM*.85*(1.-uFrost)*(1.-gCr);").replace("#include <normal_fragment_maps>","{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1)*faceDirection; vec3 g=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2)*mix(.011,.004,isM); normal=normalize(abs(dt)*normal-g); }").replace("#include <emissivemap_fragment>","if(mi==4) totalEmissiveRadiance+=pal[4]*uGlow*2.2; totalEmissiveRadiance+=vec3(1.,.16,.03)*uRage*(gCr*2.5+pow(1.-abs(dot(normalize(vViewPosition),normal)),3.)*1.1); totalEmissiveRadiance+=vec3(.1,.3,.5)*uFrost*.35;")},s.customProgramCacheKey=()=>"stone",s}var Ay=new qe,nc=class{constructor(t,e,n){this.army=t,this.type=e,this.side=n,this.bp=wy(t,e),this.kind=this.bp.kind,this.mat=fu(n,t),this.u=this.mat.userData.u,this.dmg=0;let s=this.bp.proto.root.clone(!0),r=[];this.b={},s.traverse(a=>{this.b[a.name]=a});for(let a of this.bp.order)r.push(this.b[a]);this.mesh=new ra(this.bp.geo,this.mat),this.mesh.castShadow=this.mesh.receiveShadow=!0,this.mesh.frustumCulled=!1,this.mesh.add(s),s.updateMatrixWorld(!0),this.mesh.bind(new aa(r),new Bt),this.g=new sn,this.g.add(this.mesh),this.g.rotation.y=n?0:bt,this.scale=1,this.height=this.bp.height,this.base={};for(let a of this.bp.order)this.base[a]=this.b[a].position.clone();this.pose("idle")}quat(t,e){return new Xe().setFromEuler(Ay.set(e[0],e[1],e[2]))}pose(){for(let t of this.bp.order)this.b[t].quaternion.copy(this.quat(t,this.bp.rest[t])),this.b[t].position.copy(this.base[t]),this.b[t].scale.setScalar(1)}has(t){return!!this.b[t]}world(t,e=[0,0,0]){return this.g.updateMatrixWorld(!0),new wr(...e).applyMatrix4((this.b[t]||this.b.root).matrixWorld)}dispose(){this.g.removeFromParent(),this.mat.dispose(),this.mesh.skeleton.dispose()}};var{PI:yn}=Math,ic=R;function Ba(i="rgba(255,255,255,1)",t="rgba(255,255,255,0)"){let e=document.createElement("canvas");e.width=e.height=64;let n=e.getContext("2d"),s=n.createRadialGradient(32,32,0,32,32,32);return s.addColorStop(0,i),s.addColorStop(1,t),n.fillStyle=s,n.fillRect(0,0,64,64),new ri(e)}function Oa(i,t={}){let e=new oi({color:i,roughness:t.rough??.92,metalness:0});return e.onBeforeCompile=n=>{n.uniforms.tN={value:du()},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vWN;`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 wq=vec4(transformed,1.); vec3 wn=objectNormal;
#ifdef USE_INSTANCING
wq=instanceMatrix*wq; wn=mat3(instanceMatrix)*wn;
#endif
vW=(modelMatrix*wq).xyz; vWN=mat3(modelMatrix)*wn;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vW; varying vec3 vWN; uniform sampler2D tN; float gH=0.;`).replace("#include <color_fragment>",`#include <color_fragment>
vec3 w=pow(abs(normalize(vWN)),vec3(4.)); w/=w.x+w.y+w.z; float k=${(t.k??.5).toFixed(2)};
#define TT(p) (texture2D(tN,(p).yz)*w.x+texture2D(tN,(p).xz)*w.y+texture2D(tN,(p).xy)*w.z)
vec4 a=TT(vW*k), b=TT(vW*k*3.7+.3); float cr=(1.-smoothstep(0.,.09,a.g))*smoothstep(.45,.6,b.r);
${t.brick?"vec2 q=(w.x>.5?vW.zy:vW.xy)*vec2(1.1,2.2); q.x+=step(1.,mod(q.y,2.))*.5; vec2 f=abs(fract(q)-.5); float j=smoothstep(.44,.49,max(f.x*1.02,f.y*.98)); float id=fract(sin(dot(floor(q),vec2(12.99,78.2)))*43758.5); diffuseColor.rgb*=mix(.75,1.15,id)*(1.-j*.6); gH-=j*.7;":""}
diffuseColor.rgb*=mix(.62,1.22,a.r*.55+b.r*.45)*(1.-cr*.55); gH+=a.r*.6+b.r*.4+b.b*.1-cr*.4;`).replace("#include <normal_fragment_maps>",`{ vec3 sx=dFdx(-vViewPosition), sy=dFdy(-vViewPosition); vec3 r1=cross(sy,normal), r2=cross(normal,sx); float dt=dot(sx,r1)*faceDirection; vec3 g=sign(dt)*(dFdx(gH)*r1+dFdy(gH)*r2)*${(t.bump??.03).toFixed(3)}; normal=normalize(abs(dt)*normal-g); }`)},e.customProgramCacheKey=()=>"wall"+JSON.stringify(t),e}var sc=class{constructor(t){let e=this.r=new Zl({canvas:t,antialias:!0,powerPreference:"high-performance"});e.shadowMap.enabled=!0,e.shadowMap.type=Qo,e.shadowMap.autoUpdate=!1,e.toneMapping=al,e.toneMappingExposure=.98;let n=this.s=new tr;n.background=new zt("#0d0f16"),n.fog=new ia("#141826",.016),this.cam=new $e(38,1,.1,80),this.t=0,this.red=0,this.redTo=0,this.shake=0,this.dirty=!0,this.dpr=Math.min(devicePixelRatio||1,2),this.o={th:0,ph:1,r:12,x:0,z:0,lift:0},this.view={...this.o},this.cine=null,this.mix=0,this.look=new ic,this.pos=new ic,this.lights(),this.hall(),this.board(),this.resize()}lights(){let t=this.s;this.hemi=new wa("#a9bce6","#54402f",1.45),t.add(this.hemi);let e=this.sun=new fr("#ffe2ba",3.6);e.position.set(-6,10,5),e.castShadow=!0,e.shadow.mapSize.set(2048,2048),Object.assign(e.shadow.camera,{left:-6.2,right:6.2,top:6.2,bottom:-6.2,near:2,far:24}),e.shadow.bias=-6e-4,e.shadow.normalBias=.02,t.add(e);let n=new fr("#7fa4ff",1.8);n.position.set(7,6,-8),t.add(n),this.torch=[[-3.7,1.5,-7],[3.7,1.5,-7],[-3.7,1.5,7],[3.7,1.5,7]].map((o,l)=>{let c=new dr("#ff8c3a",40,15,1.7);return c.position.set(...o),t.add(c),{l:c,p:o}}),this.flash=new dr("#fff",0,9,1.6),t.add(this.flash);let s=new tr;s.background=new zt("#1a2030");let r=(o,l,c,h,u,d)=>{let f=new ae(new On(u,d),new Je({color:new zt(o).multiplyScalar(5),side:2}));f.position.set(l,c,h),f.lookAt(0,0,0),s.add(f)};r("#ffb066",-6,2,3,3,4),r("#8fb2ff",6,4,-4,4,4),r("#ffd9a0",0,8,1,5,5),r("#ff8a40",6,1,4,2,3);let a=new Mr(this.r);t.environment=a.fromScene(s,.05).texture,t.environmentIntensity=.75,a.dispose()}hall(){let t=this.s,e=Oa("#6d655c",{brick:!0,k:.22,bump:.06}),n=Oa("#57504a",{k:.35,bump:.04}),s=new ae(new On(60,60),Oa("#4b4540",{k:.16,rough:.7,bump:.03}));s.rotation.x=-yn/2,s.position.y=-1.3,s.receiveShadow=!0,t.add(s);let r=13;for(let p=0;p<4;p++){let M=new ae(new On(r*2,14),e);M.position.set([0,r,0,-r][p],5.6,[-r,0,r,0][p]),M.rotation.y=[0,-yn/2,yn,yn/2][p],t.add(M)}this.cols=[],this.colHid="";let a=this.colP=[];for(let p of[-1,1])for(let M of[-8.6,-2.9,2.9,8.6])a.push([p*9.4,M]),a.push([M,p*9.4]);let o=(p,M)=>{let v=new si(p,n,a.length);a.forEach(([x,A],T)=>v.setMatrixAt(T,new Bt().setPosition(x,M,A))),v.frustumCulled=!1,t.add(v),this.cols.push([v,M])};o(new He(.62,.72,9,14),3.4),o(new An(2,.7,2),-.95),o(new He(.95,.8,.45,14),-.4),o(new He(1.15,.66,.9,14),8.2);let l=document.createElement("canvas");l.width=128,l.height=256;let c=l.getContext("2d");c.fillStyle="#000",c.fillRect(0,0,128,256),c.fillStyle="#34507f",c.beginPath(),c.moveTo(16,250),c.lineTo(16,90),c.quadraticCurveTo(22,30,64,8),c.quadraticCurveTo(106,30,112,90),c.lineTo(112,250),c.fill(),c.strokeStyle="#05070c",c.lineWidth=6;for(let p of[40,64,88])c.beginPath(),c.moveTo(p,0),c.lineTo(p,256),c.stroke();for(let p=60;p<256;p+=46)c.beginPath(),c.moveTo(0,p),c.lineTo(128,p),c.stroke();let h=new ri(l);h.colorSpace=We;let u=new Je({map:h,blending:rn,transparent:!0,fog:!1,depthWrite:!1});for(let[p,M,v]of[[-5.7,-12.9,0],[0,-12.9,0],[5.7,-12.9,0],[-12.9,0,yn/2],[12.9,0,-yn/2],[0,12.9,yn],[-5.7,12.9,yn],[5.7,12.9,yn]]){let x=new ae(new On(2.6,5.4),u);x.position.set(p,5.2,M),x.rotation.y=v,t.add(x)}let d=Ba("rgba(255,236,190,1)","rgba(255,90,10,0)"),f=Ba("rgba(255,150,60,.55)","rgba(255,90,20,0)");this.fl=[];for(let{p}of this.torch){let M=new ae(new He(.36,.14,.4,10),n);M.position.set(p[0],p[1]-.35,p[2]),t.add(M);let v=new ae(new He(.09,.22,2.3,8),n);v.position.set(p[0],p[1]-1.65,p[2]),t.add(v),(this.stands??(this.stands=[])).push([p,M,v]);for(let x=0;x<4;x++){let A=new hs(new ki({map:x?d:f,blending:rn,depthWrite:!1,fog:!1}));A.userData={p,i:x,k:Math.random()*9},t.add(A),this.fl.push(A)}}let g=160,_=new Float32Array(g*3);for(let p=0;p<g;p++)_[p*3]=(Math.random()-.5)*16,_[p*3+1]=Math.random()*6,_[p*3+2]=(Math.random()-.5)*16;let m=new we;m.setAttribute("position",new Ae(_,3)),this.motes=new ds(m,new rr({map:Ba(),size:.045,color:"#ffd9a8",transparent:!0,opacity:.5,depthWrite:!1,blending:rn})),t.add(this.motes)}board(){let t=this.s,e=new Bt,n=Oa("#5a5048",{k:.5,bump:.03});for(let[d,f,g]of[[9.5,.34,-.23],[10.3,.4,-.6],[11.4,.5,-1.05]]){let _=new ae(new An(d,f,d),n);_.position.y=g,_.receiveShadow=!0,_.castShadow=g>-.5,t.add(_)}for(let d of[0,1]){let f=new si(new An(.985,.12,.985),Oa(d?"#b9a684":"#43362e",{k:.43,rough:.55,bump:.015}),32),g=0;for(let _=0;_<8;_++)for(let m=0;m<8;m++)(_+m)%2===d&&f.setMatrixAt(g++,e.makeTranslation(m-3.5,-.06,3.5-_));f.receiveShadow=!0,t.add(f)}let s=new oi({color:"#b8893f",metalness:.85,roughness:.4});for(let d=0;d<4;d++){let f=new ae(new An(8.2,.1,.08),s);f.position.set([0,4.06,0,-4.06][d],-.04,[-4.06,0,4.06,0][d]),f.rotation.y=d*yn/2,t.add(f)}let r=document.createElement("canvas");r.width=r.height=1024;let a=r.getContext("2d");a.font="600 34px Georgia, serif",a.textAlign="center",a.textBaseline="middle",a.fillStyle="#d9b26a";let o=1024/9.5;for(let d=0;d<8;d++)for(let f of[-1,1])a.save(),a.translate(512+(d-3.5)*o,512+f*4.4*o),f<0&&a.rotate(yn),a.fillText("ABCDEFGH"[d],0,0),a.restore(),a.save(),a.translate(512+f*4.4*o,512+(3.5-d)*o),f<0&&a.rotate(yn),a.fillText(String(d+1),0,0),a.restore();let l=new ri(r);l.colorSpace=We,l.anisotropy=4;let c=new ae(new On(9.5,9.5),new Je({map:l,transparent:!0,depthWrite:!1,opacity:.8}));c.rotation.x=-yn/2,c.position.y=-.055,t.add(c);let h=(d,f,g)=>{let _=document.createElement("canvas");_.width=_.height=128,d(_.getContext("2d"));let m=new si(new On(.98,.98).rotateX(-yn/2),new Je({map:new ri(_),color:f,transparent:!0,opacity:g,depthWrite:!1,blending:rn,polygonOffset:!0,polygonOffsetFactor:-2}),32);return m.count=0,m.frustumCulled=!1,m.position.y=.008,t.add(m),m},u=d=>{let f=d.createRadialGradient(64,64,20,64,64,90);f.addColorStop(0,"rgba(255,255,255,.12)"),f.addColorStop(1,"rgba(255,255,255,.75)"),d.fillStyle=f,d.fillRect(0,0,128,128),d.strokeStyle="#fff",d.lineWidth=7,d.strokeRect(5,5,118,118)};this.hl={sel:h(u,"#ffd070",.8),last:h(u,"#5fa8ff",.32),hit:h(u,"#ff3b1f",.95),check:h(u,"#ff1010",1),move:h(d=>{d.fillStyle="rgba(255,255,255,.95)",d.beginPath(),d.arc(64,64,17,0,7),d.fill(),d.strokeStyle="rgba(255,255,255,.45)",d.lineWidth=5,d.beginPath(),d.arc(64,64,30,0,7),d.stroke()},"#ffd070",.95)}}mark(t,e){let n=this.hl[t],s=new Bt;n.count=e.length,e.forEach((r,a)=>n.setMatrixAt(a,s.makeTranslation((r&7)-3.5,0,3.5-(r>>4)))),n.instanceMatrix.needsUpdate=!0}resize(){let t=innerWidth,e=innerHeight;this.r.setPixelRatio(this.dpr),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.fit=Math.max(1,1.03/(t/e))}cinema(t,e,n=3){this.cine={pos:t,look:e,k:n}}free(){this.cine=null}update(t){this.t+=t;let e=this.t,n=this.o,s=this.view,r=1-Math.exp(-t*7);for(let m in s)s[m]+=(n[m]-s[m])*r;let a=s.r*this.fit,o=new ic(s.x+Math.sin(s.th)*Math.cos(s.ph)*a,Math.sin(s.ph)*a,s.z+Math.cos(s.th)*Math.cos(s.ph)*a),l=new ic(s.x,.2,s.z);if(this.cine){let m=this.cine;this.mix||(this.pos.copy(o),this.look.copy(l)),this.mix=1;let p=1-Math.exp(-t*m.k);this.pos.lerp(m.pos,p),this.look.lerp(m.look,p)}else if(this.mix>0){let m=1-Math.exp(-t*4.5);this.pos.lerp(o,m),this.look.lerp(l,m),this.pos.distanceTo(o)<.03&&(this.mix=0)}if(this.mix||(this.pos.copy(o),this.look.copy(l)),this.cam.position.copy(this.pos),this.shake>.001){let m=this.shake*.16;this.cam.position.x+=Math.sin(e*71)*m,this.cam.position.y+=Math.sin(e*87+1)*m,this.shake*=Math.exp(-t*6)}this.cam.lookAt(this.look);let c=s.lift*(this.cine?0:1);c>.002?this.cam.setViewOffset(innerWidth,innerHeight,0,c*innerHeight,innerWidth,innerHeight):this.cam.view&&this.cam.clearViewOffset();let h=this.pos.x,u=this.pos.z,d=Math.hypot(h,u)||1,f=(m,p)=>d>5&&(m*h+p*u)/d>4.5,g=this.colP.map(([m,p])=>f(m,p)?1:0).join("");if(g!==this.colHid){this.colHid=g;for(let[m,p]of this.cols)this.colP.forEach(([M,v],x)=>m.setMatrixAt(x,new Bt().makeScale(+!+g[x],+!+g[x],+!+g[x]).setPosition(M,p,v))),m.instanceMatrix.needsUpdate=!0}for(let[m,p,M]of this.stands)p.visible=M.visible=!f(m[0],m[2]);this.red+=(this.redTo-this.red)*(1-Math.exp(-t*3)),this.torch.forEach((m,p)=>{m.l&&(m.l.intensity=30*(.85+.15*Math.sin(e*11+p*4)*Math.sin(e*7.3+p))*(1+this.red*.8),m.l.color.setRGB(1,.3-this.red*.2,.06-this.red*.05))}),this.hemi.color.setRGB(.32+this.red*.3,.4-this.red*.2,.62-this.red*.4);for(let m of this.fl){let{p,i:M,k:v}=m.userData;if(m.visible=!f(p[0],p[2]),!M){m.position.set(p[0],p[1]+.1,p[2]),m.scale.setScalar(3+Math.sin(e*9+v)*.2);continue}let x=(e*1.3+v+M/3)%1;m.position.set(p[0]+Math.sin(e*5+v)*.09*x+(M-2)*.1,p[1]+.05+x*.75,p[2]),m.scale.set(.85*(1-x)+.1,1.2*(1-x)+.15,1),m.material.color.setRGB(1,.75-x*.4-this.red*.4,.4-x*.3-this.red*.1),m.material.opacity=1-x}let _=this.motes.geometry.attributes.position;for(let m=0;m<_.count;m++){let p=_.getY(m)+t*.06;p>6&&(p=0),_.setY(m,p),_.setX(m,_.getX(m)+Math.sin(e*.4+m)*t*.05)}_.needsUpdate=!0,this.flash.intensity*=Math.exp(-t*9),this.flash.intensity<.05&&(this.flash.intensity=0)}render(){this.dirty&&(this.r.shadowMap.needsUpdate=!0),this.dirty=!1,this.r.render(this.s,this.cam)}};var ge,rc,pu,Er,Tr={on:!0};function ac(){if(!ge){try{ge=new(window.AudioContext||window.webkitAudioContext)}catch{return}rc=ge.createDynamicsCompressor();let i=ge.createGain();i.gain.value=.9,rc.connect(i).connect(ge.destination),pu=ge.createBuffer(1,ge.sampleRate*2,ge.sampleRate);let t=pu.getChannelData(0);for(let e=0;e<t.length;e++)t[e]=Math.random()*2-1;Ry()}ge.state==="suspended"&&ge.resume()}function mu(i){ge&&(i?ge.suspend():Tr.on&&ge.resume())}function Zf(i){Tr.on=i,Er&&Er.gain.setTargetAtTime(i?.05:0,ge.currentTime,.3)}var $f=(i,t,e,n,s)=>{i.gain.setValueAtTime(1e-4,t),i.gain.linearRampToValueAtTime(n,t+e),i.gain.exponentialRampToValueAtTime(1e-4,t+e+s)};function je(i,t,e,n,s,r,a=1,o=.003){let l=ge.createBufferSource(),c=ge.createBiquadFilter(),h=ge.createGain();l.buffer=pu,l.loop=!0,c.type=n,c.Q.value=a,c.frequency.setValueAtTime(s,i),c.frequency.exponentialRampToValueAtTime(r,i+e),$f(h,i,o,t,e),l.connect(c).connect(h).connect(rc),l.start(i,Math.random()),l.stop(i+o+e+.05)}function Be(i,t,e,n,s,r=s,a=.003){let o=ge.createOscillator(),l=ge.createGain();o.type=n,o.frequency.setValueAtTime(s,i),o.frequency.exponentialRampToValueAtTime(r,i+e),$f(l,i,a,t,e),o.connect(l).connect(rc),o.start(i),o.stop(i+a+e+.05)}function Ry(){Er=ge.createGain(),Er.gain.value=Tr.on?.05:0,Er.connect(ge.destination);let i=ge.createBiquadFilter();i.type="lowpass",i.frequency.value=240,i.connect(Er);for(let[t,e]of[[55,.5],[82.4,.3],[110.3,.2],[130.8,.12]]){let n=ge.createOscillator(),s=ge.createGain(),r=ge.createOscillator(),a=ge.createGain();n.type="sawtooth",n.frequency.value=t,s.gain.value=e,r.frequency.value=.05+Math.random()*.08,a.gain.value=e*.6,r.connect(a).connect(s.gain),n.connect(s).connect(i),n.start(),r.start()}}var $i=(i,t)=>i+Math.random()*(t-i),Cy={step:i=>{je(i,.35,.14,"lowpass",420,90),Be(i,.4,.13,"sine",$i(75,95),42)},drag:i=>{je(i,.16,.5,"bandpass",300,180,1.2,.08)},hoof:i=>{je(i,.3,.06,"bandpass",1300,700,2),Be(i,.3,.08,"sine",170,70)},swing:i=>je(i,.3,.22,"bandpass",500,1900,1.4,.07),clang:i=>{for(let t of[523,1187,1723,2741,3890])Be(i,.09,$i(.25,.6),"triangle",t*$i(.94,1.06));je(i,.35,.05,"highpass",2500,2500)},thud:i=>{Be(i,.8,.28,"sine",120,34),je(i,.5,.16,"lowpass",900,120)},crack:i=>{for(let t=0;t<5;t++)je(i+t*$i(.012,.04),.35,.05,"bandpass",$i(900,3e3),500,2)},crash:i=>{Be(i,.9,.5,"sine",100,28),je(i,.8,.55,"lowpass",2600,120);for(let t=0;t<14;t++)je(i+.05+Math.random()**2*1.1,$i(.08,.3),.06,"bandpass",$i(500,2600),350,2.5)},roll:i=>{for(let t=0;t<6;t++)Be(i+t*.13,.25/(1+t*.4),.07,"sine",190,90),je(i+t*.13,.15/(1+t*.4),.04,"bandpass",900,500,2)},thunder:i=>{je(i,1,.12,"highpass",1800,700),je(i+.03,.9,1.5,"lowpass",1300,60),Be(i,.7,.9,"sawtooth",90,26)},magic:i=>{[392,523,659,988].forEach((t,e)=>Be(i+e*.07,.12,.7,"sine",t,t*1.02,.05)),je(i,.1,.8,"bandpass",1500,5e3,5,.2)},ice:i=>{for(let t=0;t<9;t++)Be(i+t*.035,.08,.4,"sine",$i(1800,4800));je(i,.18,.5,"highpass",3e3,7e3,1,.1)},roar:i=>{Be(i,.4,.8,"sawtooth",130,62,.1),je(i,.5,.8,"bandpass",420,210,2.5,.1)},trumpet:i=>{Be(i,.25,.7,"sawtooth",330,620,.08),Be(i,.16,.7,"square",335,600,.08)},neigh:i=>{for(let t=0;t<9;t++)Be(i+t*.06,.13,.07,"sawtooth",900-t*45+t%2*160,720-t*40,.01)},heart:i=>{Be(i,.9,.16,"sine",64,40),Be(i+.23,.65,.18,"sine",56,36)},arrow:i=>{je(i,.3,.2,"highpass",1500,5e3,1,.01),Be(i,.12,.1,"triangle",300,140)},select:i=>{Be(i,.14,.16,"sine",220,330),je(i,.1,.15,"bandpass",600,300,2)},win:i=>[196,247,294,392,494].forEach((t,e)=>{Be(i+e*.14,.2,1.4,"triangle",t,t,.03),Be(i+e*.14,.08,1.2,"sawtooth",t/2,t/2,.05)}),lose:i=>[294,277,233,196,147].forEach((t,e)=>Be(i+e*.26,.2,1,"triangle",t,t*.99,.04))};function pt(i,t=0){ge&&Tr.on&&ge.state==="running"&&Cy[i](ge.currentTime+t+.005)}var{PI:Ji}=Math,Ye=R,Ht=(i,t)=>i+Math.random()*(t-i),Jf=(i,t)=>{let e=Math.max(Math.abs(i),Math.abs(t));return e<4.75?e<4.05?0:-.06:e<5.15?-.4:e<5.7?-.8:-1.3},oc=class{constructor(t,e,n){this.n=e,this.i=0,this.p=Array.from({length:e},()=>({life:0}));let s=this.g=new we;for(let[r,a]of[["position",3],["col",4],["size",1]])s.setAttribute(r,new Ae(new Float32Array(e*a),a).setUsage(Rh));this.m=new ds(s,new _n({transparent:!0,depthWrite:!1,blending:n?rn:Mi,uniforms:{t:{value:Ba()},h:{value:800}},vertexShader:"attribute vec4 col; attribute float size; uniform float h; varying vec4 c; void main(){ c=col; vec4 p=modelViewMatrix*vec4(position,1.); gl_PointSize=size*h/-p.z; gl_Position=projectionMatrix*p; }",fragmentShader:"uniform sampler2D t; varying vec4 c; void main(){ gl_FragColor=vec4(c.rgb,c.a*texture2D(t,gl_PointCoord).a); }"})),this.m.frustumCulled=!1,this.m.visible=!1,t.add(this.m),this.c=new zt}emit(t){let e=this.p[this.i=(this.i+1)%this.n];Object.assign(e,{grav:0,drag:1,grow:0,a:1},t),e.max=e.life,this.c.set(t.color),e.r=this.c.r,e.gg=this.c.g,e.b=this.c.b}update(t){let e=this.g.attributes.position.array,n=this.g.attributes.col.array,s=this.g.attributes.size.array,r=!1;if(this.p.forEach((a,o)=>{if(a.life<=0){s[o]=0,n[o*4+3]=0;return}r=!0,a.life-=t;let l=Math.exp(-t*a.drag);a.v.multiplyScalar(l),a.v.y-=a.grav*t,a.x.addScaledVector(a.v,t),a.grav&&a.x.y<.02&&(a.x.y=.02,a.v.y*=-.4);let c=Math.max(0,a.life/a.max);e[o*3]=a.x.x,e[o*3+1]=a.x.y,e[o*3+2]=a.x.z,n[o*4]=a.r,n[o*4+1]=a.gg,n[o*4+2]=a.b,n[o*4+3]=a.a*Math.min(1,c*1.6),s[o]=a.size*(1+a.grow*(1-c))}),this.m.visible=r,r)for(let a in this.g.attributes)this.g.attributes[a].needsUpdate=!0;return r}},lc=class{constructor(t){this.st=t;let e=this.s=t.s;this.dustC=new oc(e,260,!1),this.sparkC=new oc(e,420,!0),this.bodies=[],this.tmp=[];let n=new ya(1,0),s=n.attributes.position;for(let a=0;a<s.count;a++){let o=.75+.35*Math.abs(Math.sin(s.getX(a)*9+s.getY(a)*5+s.getZ(a)*7));s.setXYZ(a,s.getX(a)*o,s.getY(a)*o*.8,s.getZ(a)*o)}n.computeVertexNormals(),this.N=150,this.chunk=new si(n,new oi({roughness:.9,flatShading:!0}),this.N),this.chunk.castShadow=!0,this.chunk.receiveShadow=!0,this.chunk.frustumCulled=!1,this.ci=0,this.cs=Array.from({length:this.N},()=>null),this.M=260,this.rub=new si(n,this.chunk.material,this.M),this.rub.count=0,this.rub.castShadow=!0,this.rub.receiveShadow=!0,this.rub.frustumCulled=!1,this.ri=0;let r=new zt("#fff");for(let a=0;a<this.N;a++)this.chunk.setColorAt(a,r);for(let a=0;a<this.M;a++)this.rub.setColorAt(a,r);e.add(this.chunk,this.rub),this.hideChunks()}hideChunks(){let t=new Bt().makeScale(0,0,0);for(let e=0;e<this.N;e++)this.chunk.setMatrixAt(e,t);this.chunk.instanceMatrix.needsUpdate=!0}reset(){this.cs.fill(null),this.hideChunks(),this.rub.count=0,this.ri=0;for(let t of this.bodies)this.s.remove(t.m);this.bodies=[];for(let t of this.tmp)this.s.remove(t.o);this.tmp=[]}dust(t,e=8,n=.5,s="#9a8f80"){for(let r=0;r<e;r++){let a=Ht(0,7);this.dustC.emit({x:new Ye(t.x+Math.cos(a)*.1,Math.max(.05,t.y)+Ht(0,.1),t.z+Math.sin(a)*.1),v:new Ye(Math.cos(a)*n*Ht(.5,1.6),Ht(.1,.7)*n,Math.sin(a)*n*Ht(.5,1.6)),life:Ht(.6,1.5),size:Ht(.18,.42),grow:1.8,drag:2.4,a:.28,color:s})}}sparks(t,e=24,n="#ffc466",s=2.4){for(let r=0;r<e;r++)this.sparkC.emit({x:t.clone(),v:new Ye(Ht(-1,1),Ht(-.2,1.2),Ht(-1,1)).normalize().multiplyScalar(s*Ht(.3,1.2)),life:Ht(.2,.7),size:Ht(.03,.075),grav:6,color:n});this.sparkC.emit({x:t.clone(),v:new Ye,life:.14,size:.9,color:n}),this.flash(t,n,14)}glow(t,e,n,s=.6,r=.16,a={}){this.sparkC.emit({x:t.clone(),v:e,life:s,size:r,color:n,drag:1.5,a:.8,...a})}flash(t,e,n=30){let s=this.st.flash;s.position.copy(t),s.position.y+=.3,s.color.set(e),s.intensity=Math.max(s.intensity,n)}chunks(t,e,n,s=2.2,r=new Ye){for(let a=0;a<e;a++){let o=Ht(.018,.06),l=this.ci=(this.ci+1)%this.N;this.cs[l]={s:o,p:new Ye(t.x+Ht(-.15,.15),t.y+Ht(-.2,.3),t.z+Ht(-.15,.15)),v:new Ye(Ht(-1,1),Ht(.2,1.6),Ht(-1,1)).multiplyScalar(s).addScaledVector(r,s*Ht(.2,1)),q:new Xe,w:new Ye(Ht(-9,9),Ht(-9,9),Ht(-9,9)),life:Ht(1.6,2.8)},this.chunk.setColorAt(l,new zt(n[a%n.length]).multiplyScalar(Ht(.7,1.1)))}this.chunk.instanceColor.needsUpdate=!0}rubble(t,e){let n=(e?1:-1)*Ht(4.9,5.05),s=Ht(-3.6,3.6);for(let r=0;r<9;r++){let a=this.ri++%this.M,o=Ht(.03,.11)*(r?1:1.5),l=n+Ht(-.16,.16),c=s+Ht(-.4,.4);this.rub.setMatrixAt(a,new Bt().compose(new Ye(l,Jf(l,c)+o*.5,c),new Xe().setFromEuler(new qe(Ht(0,6),Ht(0,6),0)),new Ye(o,o,o))),this.rub.setColorAt(a,new zt(t[r%t.length]).multiplyScalar(Ht(.6,1))),this.rub.count=Math.min(this.M,this.ri)}this.rub.instanceMatrix.needsUpdate=this.rub.instanceColor.needsUpdate=!0}stone(t){let e=fu(t.side,t.army),n=e.userData.u;for(let s of["uDmg","uFrost","uRage"])n[s].value=t.u[s].value;return n.uDmg.value=Math.max(.7,n.uDmg.value),n.uGlow.value=.1,e}body(t,e,n,s={}){this.s.add(t),this.bodies.push({m:t,v:e,w:n,r:.05,life:Ht(1.9,2.8),...s})}sever(t,e,n,s=new Ye(Ht(-8,8),Ht(-4,4),Ht(-8,8))){let r=new Set;t.b[e].traverse(c=>r.add(c.name)),t.g.updateMatrixWorld(!0);let a=new sn,o=t.world(e,[0,.07*t.height,0]),l=this.stone(t);a.position.copy(o);for(let c of t.bp.pieces)if(r.has(c.bone)){let h=this.piece(t,c,l);h.position.sub(o),a.add(h)}return t.cut=new Set([...t.cut||[],...r]),t.b[e].scale.setScalar(1e-4),this.body(a,n,s,{r:.1*t.height,life:3.2,roll:!0,mat:l}),a}piece(t,e,n){let s=new ae(e.geo,n),r=t.bp.order.indexOf(e.bone);return new Bt().multiplyMatrices(t.b[e.bone].matrixWorld,t.mesh.skeleton.boneInverses[r]).multiply(new Bt().makeTranslation(e.center)).decompose(s.position,s.quaternion,s.scale),s.castShadow=!0,s}shatter(t,e=new Ye,n=1,s){t.g.updateMatrixWorld(!0);let r=this.stone(t),a=s||t.world("root",[0,t.height*.5,0]),o=this.colors(t);for(let l of t.bp.pieces){if(t.cut?.has(l.bone))continue;let c=this.piece(t,l,r),h=c.position.clone().sub(a),u=1/(.4+h.length());h.normalize().multiplyScalar(Ht(.5,1.6)*u*n),h.addScaledVector(e,n*Ht(.7,2.2)),h.y+=Ht(.2,1.5)*n,this.body(c,h,new Ye(Ht(-7,7),Ht(-7,7),Ht(-7,7)).multiplyScalar(n),{r:Math.min(.09,l.size*.2),mat:r})}this.chunks(a,46,o,1.7*n,e),this.dust(a,18,1.1*n),this.dust(t.g.position.clone().setY(.1),10,1.2),this.rubble(o,t.side),t.g.visible=!1,this.st.shake=Math.max(this.st.shake,.7*n),pt("crash")}colors(t){let e=t.u.pal.value;return[e[0],e[0],e[3],e[0],e[2]].map(n=>"#"+n.getHexString())}temp(t,e,n){return this.s.add(t),this.tmp.push({o:t,life:e,t:0,fn:n}),t}ring(t,e="#ffd9a0",n=2.2,s=.6){let r=new ae(new hr(.82,1,48).rotateX(-Ji/2),new Je({color:e,transparent:!0,blending:rn,depthWrite:!1,side:2}));r.position.copy(t).setY(.03),this.temp(r,s,a=>{r.scale.setScalar(.1+n*(1-(1-a)**3)),r.material.opacity=(1-a)*.8})}arc(t,e="#fff1cf",n={}){let s=new ae(new hr(n.v?.64:n.r0??.5,n.v?.7:n.r1??.78,40,1,-1.1,n.a??2.2),new Je({color:e,transparent:!0,blending:rn,depthWrite:!1,side:2}));s.position.copy(t.world("root",[0,(n.y??.62)*t.height,.15])),s.rotation.order="YXZ",s.rotation.set(n.v?0:-Ji/2,t.g.rotation.y+(n.v?-Ji/2:0),n.v?.2:-Ji/2),this.temp(s,.28,r=>{s.material.opacity=(1-r)*.32,s.scale.setScalar(.85+r*.35)})}bolt(t,e,n="#bfe3ff",s=.28){let r=new sn,a=(l,c,h,u)=>{let d=[l],f=9;for(let g=1;g<f;g++)d.push(l.clone().lerp(c,g/f).add(new Ye(Ht(-1,1),Ht(-.3,.3),Ht(-1,1)).multiplyScalar(.16)));d.push(c);for(let g=0;g<f;g++){let _=d[g+1].clone().sub(d[g]),m=new ae(new He(h,h,_.length(),5),o);m.position.copy(d[g]).addScaledVector(_,.5),m.quaternion.setFromUnitVectors(new Ye(0,1,0),_.normalize()),r.add(m),u&&Math.random()<.35&&a(d[g],d[g].clone().add(new Ye(Ht(-.8,.8),Ht(-1,-.2),Ht(-.8,.8))),h*.5,0)}},o=new Je({color:n,transparent:!0,blending:rn,depthWrite:!1,fog:!1});a(t,e,.022,1),this.temp(r,s,l=>{o.opacity=Math.random()<.3?.25:1-l*.6}),this.flash(e,n,90)}beam(t,e,n,s=.7,r=.07){let a=e.clone().sub(t),o=new Je({color:n,transparent:!0,blending:rn,depthWrite:!1,fog:!1}),l=new sn;for(let c of[1,.45]){let h=new ae(new He(r*c,r*c,a.length(),10,1,!0),o);l.add(h)}l.position.copy(t).addScaledVector(a,.5),l.quaternion.setFromUnitVectors(new Ye(0,1,0),a.normalize()),this.temp(l,s,c=>{o.opacity=Math.sin(Math.min(1,c*5)*Ji/2)*(1-c**4)*(.55+Math.random()*.2)})}dome(t,e="#8fd8ff",n=1,s=.75){let r=new _n({transparent:!0,depthWrite:!1,blending:rn,side:2,uniforms:{c:{value:new zt(e)},a:{value:1},t:{value:0}},vertexShader:"varying vec3 n,v,p; void main(){ p=position; vec4 m=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*normal); v=normalize(-m.xyz); gl_Position=projectionMatrix*m; }",fragmentShader:"uniform vec3 c; uniform float a,t; varying vec3 n,v,p; void main(){ float f=pow(1.-abs(dot(n,v)),2.); float h=smoothstep(.9,1.,sin(p.y*34.+t*9.)*.5+.5)*.25; gl_FragColor=vec4(c,(f+h+.07)*a); }"}),a=new ae(new ai(s,28,18),r);return a.position.copy(t),this.temp(a,n,o=>{r.uniforms.t.value=o*n,r.uniforms.a.value=Math.min(1,o*8)*(o>.85?(1-o)/.15:1),a.scale.setScalar(o<.12?o/.12:1)}),a}arrow(t,e,n=.22,s="#ffcf80"){let r=new ae(new He(.009,.009,.4,5).rotateX(Ji/2),new Je({color:s}));r.position.copy(t),r.lookAt(e),this.temp(r,n,a=>r.position.lerpVectors(t,e,a))}bear(){let t=new Je({color:"#7fd0ff",transparent:!0,opacity:0,blending:rn,depthWrite:!1}),e=new sn,n=(o,l,c=[1,1,1],h=[0,0,0],u=e)=>{let d=new ae(o,t);return d.position.set(...l),d.scale.set(...c),d.rotation.set(...h),u.add(d),d},s=o=>new ai(o,14,10);n(s(.34),[0,.62,0],[1,1.35,.9]),n(s(.3),[0,.3,-.05],[1.1,.9,1]);let r=new sn;r.position.set(0,1.16,.1),e.add(r),n(s(.2),[0,0,0],[1,.95,1],[0,0,0],r),n(s(.1),[0,-.05,.19],[.9,.8,1.3],[0,0,0],r);for(let o of[-1,1])n(s(.065),[o*.14,.16,-.02],[1,1,.5],[0,0,0],r);let a=[-1,1].map(o=>{let l=new sn;l.position.set(o*.3,.9,.08),e.add(l),n(new He(.11,.09,.5,10),[0,-.22,0],[1,1,1],[0,0,0],l),n(s(.11),[0,-.48,.02],[1,.8,1.1],[0,0,0],l);for(let c=-1;c<2;c++)n(new fs(.02,.13,5),[c*.05,-.58,.07],[1,1,1],[Ji-.3,0,0],l);return n(s(.13),[o*-.12,-.78,-.05],[1,1.1,1.3]),l});return{g:e,mat:t,arms:a,h:r}}update(t){let e=this.dustC.update(t)|this.sparkC.update(t),n=this.st.r.domElement.height/(2*Math.tan(this.st.cam.fov*Ji/360));this.dustC.m.material.uniforms.h.value=this.sparkC.m.material.uniforms.h.value=n;let s=new Xe,r=new Bt,a=(l,c)=>{l.v.y-=9*t,l.p.addScaledVector(l.v,t);let h=l.w.length();h>.01&&(s.setFromAxisAngle(l.w.clone().divideScalar(h),h*t),l.q.premultiply(s));let u=Jf(l.p.x,l.p.z)+c;if(l.p.y<u){l.p.y=u,l.v.y<-1.2&&l.roll&&pt("roll"),l.v.y*=-.32,Math.abs(l.v.y)<.35&&(l.v.y=0);let d=l.roll?.86:.62;l.v.x*=d,l.v.z*=d,l.w.multiplyScalar(l.roll?.9:.6),l.roll&&(l.w.x=l.v.z/c,l.w.z=-l.v.x/c)}};this.bodies=this.bodies.filter(l=>(l.p??(l.p=l.m.position),l.q??(l.q=l.m.quaternion),a(l,l.r),l.life-=t,l.life<.5&&(l.s??(l.s=l.m.scale.clone()),l.m.scale.copy(l.s).multiplyScalar(Math.max(.001,l.life/.5))),l.life>0?e=!0:(this.s.remove(l.m),!1)));let o=!1;return this.cs.forEach((l,c)=>{if(!l)return;o=!0,a(l,l.s*.6),l.life-=t,l.life<=0&&(this.cs[c]=null);let h=l.life<=0?0:l.s*Math.min(1,l.life*2.5);this.chunk.setMatrixAt(c,r.compose(l.p,l.q,new Ye(h,h,h)))}),o&&(this.chunk.instanceMatrix.needsUpdate=e=!0),this.tmp=this.tmp.filter(l=>{l.t+=t;let c=Math.min(1,l.t/l.life);return l.fn(c,t),c<1?e=!0:(this.s.remove(l.o),l.o.traverse(h=>{h.geometry?.dispose(),h.material?.dispose()}),!1)}),!!e}};var{PI:cn}=Math,Pe=R,Kf=new qe,Iy=new Pe(0,1,0),Py={lin:i=>i,in:i=>i*i*i,out:i=>1-(1-i)**3,io:i=>i<.5?4*i**3:1-(-2*i+2)**3/2,back:i=>1+2.7*(i-1)**3+1.7*(i-1)**2},Ly=i=>Math.atan2(Math.sin(i),Math.cos(i)),Ri={legL:[-.55,0,.04],shinL:[.35,0,0],legR:[.45,0,-.04],shinR:[.15,0,0]},_e={windChop:{armR:[-2.8,0,-.25],foreR:[-.9,0,0],wpn:[-.2,0,0],spine:[-.18,-.4,0],armL:[-.7,0,.5],...Ri},hitChop:{armR:[-.95,0,.12],foreR:[-.1,0,0],wpn:[1.15,0,0],spine:[.42,.35,0],head:[-.2,-.2,0],...Ri,"@root":[0,-.03,.12]},windSide:{armR:[-1.4,0,-1.35],foreR:[-.7,0,0],wpn:[.9,0,0],spine:[0,-.85,0],head:[0,.6,0],armL:[-.6,0,.6],...Ri},hitSide:{armR:[-1.5,0,.75],foreR:[-.1,0,0],wpn:[1.45,0,0],spine:[.12,.85,0],head:[0,-.6,0],...Ri,"@root":[0,-.02,.1]},windThrust:{armR:[.6,0,-.25],foreR:[-2,0,0],wpn:[1.45,0,0],spine:[0,-.55,0],head:[0,.4,0],armL:[-1.1,0,.2],...Ri},hitThrust:{armR:[-1.45,0,.1],foreR:[-.08,0,0],wpn:[1.52,0,0],spine:[.25,.5,0],head:[-.1,-.4,0],...Ri,"@root":[0,-.04,.26]},shield:{armL:[-1.45,0,-.25],foreL:[-.35,0,-.1],spine:[.12,-.25,0],head:[.12,.1,0],armR:[-.2,0,-.5],legL:[-.4,0,.1],shinL:[.6,0,0],legR:[.25,0,-.15],shinR:[.45,0,0],"@root":[0,-.05,-.05]},parry:{armR:[-1.75,0,.35],foreR:[-.75,0,.3],wpn:[.2,0,.9],spine:[-.08,.15,0],armL:[-1.2,0,.1],foreL:[-1.2,0,0],legL:[-.35,0,.1],shinL:[.5,0,0],legR:[.25,0,-.12],shinR:[.4,0,0],"@root":[0,-.04,-.06]},cast:{armR:[-2.5,0,-.2],foreR:[-.35,0,0],wpn:[.6,0,0],armL:[-2.2,0,.5],foreL:[-.4,0,0],spine:[-.18,0,0],head:[-.3,0,0]},aim:{armR:[-1.4,0,0],foreR:[-.15,0,0],wpn:[.95,0,0],armL:[-1.5,0,.35],foreL:[-.2,0,0],spine:[.15,.1,0],head:[0,0,0]},slam:{armR:[-.7,0,-.1],foreR:[-.9,0,0],wpn:[0,0,0],spine:[.2,0,0],armL:[-.4,0,.5]},kneel:{legR:[.35,0,0],shinR:[1.35,0,0],legL:[-1.45,0,.1],shinL:[1.5,0,0],spine:[.3,0,0],head:[.5,0,0],armR:[-.1,0,-.15],foreR:[-.3,0,0],armL:[-.2,0,.2],foreL:[-.4,0,0]},bash:{armL:[-1.5,0,-.1],foreL:[-.05,0,0],spine:[.25,-.5,0],head:[0,.4,0],...Ri,"@root":[0,-.03,.3]}},vn={rear:{body:[-.75,0,0],"@body":[0,.16,-.1],fr:[-1.1,0,0],frs:[1.5,0,0],fl:[-.7,0,0],fls:[1.2,0,0],br:[.75,0,0],brs:[0,0,0],bl:[.75,0,0],bls:[0,0,0],neck:[.75,0,0],hd:[.75,0,0],tail:[.9,0,0]},strike:{body:[-.35,0,0],"@body":[0,.05,.14],fr:[-1.35,0,0],frs:[.25,0,0],fl:[-.5,0,0],fls:[1.2,0,0],br:[.35,0,0],bl:[.35,0,0]},strike2:{body:[-.38,0,0],"@body":[0,.06,.16],fl:[-1.35,0,0],fls:[.25,0,0],fr:[-.5,0,0],frs:[1.2,0,0],br:[.35,0,0],bl:[.35,0,0]},leap:{body:[-.25,0,0],fr:[-1,0,0],frs:[1.3,0,0],fl:[-1,0,0],fls:[1.3,0,0],br:[.8,0,0],brs:[.2,0,0],bl:[.8,0,0],bls:[.2,0,0],tail:[1.1,0,0]},kick:{body:[.45,0,0],"@body":[0,.02,-.18],br:[1.5,0,0],brs:[.05,0,0],bl:[1.4,0,0],bls:[.05,0,0],fr:[-.45,0,0],fl:[-.45,0,0]},coil:{body:[.2,0,0],br:[-.5,0,0],brs:[1.2,0,0],bl:[-.5,0,0],bls:[1.2,0,0],fr:[-.2,0,0],fl:[-.2,0,0]}},hc=class{constructor(t,e){this.st=t,this.fx=e,this.tw=[],this.rate=1,this.slow=1,this.skipping=!1,this.figs=[],this.onTitle=()=>{}}tween(t,e,n="io"){return new Promise(s=>this.tw.push({t:0,d:Math.max(.001,t),fn:e,e:Py[n],r:s}))}wait(t){return this.tween(t,()=>{})}get busy(){return this.tw.length>0}update(t){let e=this.skipping?40:this.rate*this.slow,n=this.tw;this.tw=[];for(let s of n){s.t+=t*e;let r=Math.min(1,s.t/s.d);s.fn(s.e(r),r),r<1?this.tw.push(s):s.r()}n.length&&(this.st.dirty=!0)}cancel(){this.tw=[]}to(t,e,n=.3,s="io"){let r=[],a=[];for(let o in e){let l=o[0]==="@",c=t.b[l?o.slice(1):o];c&&(l?a.push([c,c.position.clone(),new Pe(...e[o]).add(t.base[c.name])]):r.push([c,c.quaternion.clone(),new Xe().setFromEuler(Kf.set(...e[o]))]))}return this.tween(n,o=>{for(let[l,c,h]of r)l.quaternion.slerpQuaternions(c,h,Math.min(1.1,o));for(let[l,c,h]of a)l.position.lerpVectors(c,h,o)},s)}idle(t,e=.4){let n={...t.bp.rest};for(let s of t.bp.order)n["@"+s]=[0,0,0];return this.to(t,n,e)}turn(t,e,n=.3){let s=t.g.rotation.y,r=Ly(e-s);return Math.abs(r)<.02?Promise.resolve():this.tween(n*Math.min(1,.35+Math.abs(r)/cn),a=>{t.g.rotation.y=s+r*a})}face(t,e,n){return this.turn(t,Math.atan2(e.x-t.g.position.x,e.z-t.g.position.z),n)}home(t){return t.side?0:cn}slide(t,e,n,s="io",r=0){let a=t.g.position.clone();return this.tween(n,(o,l)=>{t.g.position.lerpVectors(a,e,o),t.g.position.y=r*Math.sin(l*cn)},s)}async walk(t,e,n=1){let s=t.g.position.clone(),r=s.distanceTo(e);if(r<.02)return;let a={elephant:.8,tower:.8,boat:1}[t.kind]||(t.type==="R"?.8:1.15),o=Math.max(.35,Math.min(1.9,r/(2.1*a)+.15))/n,l=Math.max(1,Math.round(r*(t.kind==="elephant"?1.1:1.35)))*cn*2,c=-1,h=t.bp.rest,u=(f,g,_=0,m=0)=>{let p=t.b[f];p&&p.quaternion.setFromEuler(Kf.set((h[f]?.[0]||0)+g,(h[f]?.[1]||0)+_,(h[f]?.[2]||0)+m))},d=f=>{if(f===c)return;c=f;let g=t.g.position.clone();this.fx.dust(g,t.kind==="elephant"||t.type==="R"?4:2,.35),!this.skipping&&(pt(t.kind==="rider"||t.kind==="chariot"?"hoof":t.kind==="tower"||t.kind==="boat"?"drag":"step"),t.height>1.3&&(this.st.shake=Math.max(this.st.shake,.1)))};await this.tween(o,f=>{t.g.position.lerpVectors(s,e,f);let g=f*l,_=Math.sin(g),m=Math.cos(g),p=Math.min(1,f*8,(1-f)*8);if(d(Math.floor(g/(t.kind==="human"?cn:cn/2)+.5)),t.kind==="human")u("legR",_*.55*p),u("shinR",Math.max(0,-m)*.8*p),u("legL",-_*.55*p),u("shinL",Math.max(0,m)*.8*p),u("armR",-_*.18*p),u("armL",_*.2*p),u("spine",.06*p,_*.1*p),u("cape",.25*p+_*.06),t.b.root.position.y=Math.abs(m)*.035*p;else if(t.kind==="boat"){u("body",Math.sin(g*.5)*.09*p,0,Math.sin(g*.35)*.09*p);for(let M=1;M<5;M++)u("wa"+M,Math.sin(g+M)*.3*p)}else if(t.kind==="tower"){for(let M=1;M<5;M++)u("wh"+M,f*r*8);u("body",0,0,_*.02*p)}else{let M=t.kind==="elephant"?.38:.6;for(let[v,x]of[["fr",0],["bl",.4],["fl",cn],["br",cn+.4]])u(v,Math.sin(g+x)*M*p),u(v+"s",Math.max(0,-Math.cos(g+x))*M*1.4*p);t.b.body.position.y=t.base.body.y+Math.abs(_)*.03*p,u("body",_*.03*p),u("neck",-_*.07*p),u("tr1",_*.15*p),u("hd",_*.05*p),u("wh1",f*r*6),u("wh2",f*r*6),u("earL",0,_*.3*p),u("earR",0,-_*.3*p)}},"io"),await this.idle(t,.14/n)}async leap(t,e){await this.to(t,vn.coil,.16),pt("swing"),this.fx.dust(t.g.position.clone(),6,.6),this.to(t,vn.leap,.2),await this.slide(t,e,.5,"lin",1.25),pt("hoof"),pt("thud"),this.fx.dust(e.clone(),10,.8),this.st.shake=Math.max(this.st.shake,.22),await this.idle(t,.18)}async move(t,e){let n=e.clone();t.type==="N"?(await this.face(t,n,.2),await this.leap(t,n)):(await this.face(t,n,.28),await this.walk(t,n)),await this.turn(t,this.home(t),.28)}hurt(t,e){t.dmg=Math.min(.85,t.dmg+e);let n=t.u.uDmg,s=n.value;return this.tween(.15,r=>{n.value=s+(t.dmg-s)*r})}mid(t,e=.6){return t.world("root",[0,t.height*e,0])}between(t,e,n=.6){return this.mid(t,n).lerp(this.mid(e,n),.55)}push(t,e,n,s=.2){return this.slide(t,t.g.position.clone().addScaledVector(e,n),s,"out")}tilt(t,e,n=0,s=.2,r="out"){return this.to(t,{root:[e,0,n]},s,r)}async defend(t,e){let n=t.kind==="human"||t.kind==="rider";return(t.type==="B"||t.type==="Q"&&t.army==="rus")&&t.kind==="human"?(pt("magic"),this.fx.dome(this.mid(t,.5),t.side?"#ff9a5a":"#8fd8ff",1.1,t.height*.62),this.to(t,_e.cast,.22)):(t.kind==="rider"&&this.to(t,{...vn.rear,body:[-.3,0,0],"@body":[0,.04,-.05]},.25),n?this.to(t,t.bp.order.length&&t.has("foreL")&&Dy(t)?t.kind==="rider"?{armL:_e.shield.armL,foreL:_e.shield.foreL,spine:[.05,-.3,0]}:_e.shield:t.kind==="rider"?{armR:_e.parry.armR,foreR:_e.parry.foreR,wpn:_e.parry.wpn}:_e.parry,.2,"out"):t.kind==="elephant"?(pt("trumpet"),this.to(t,{hd:[-.35,0,0],tr1:[-1.4,0,0],tr2:[-.6,0,0],tr3:[-.7,0,0],fr:[-.5,0,0],frs:[.7,0,0],body:[-.12,0,0],earL:[0,.7,0],earR:[0,-.7,0]},.3)):t.kind==="boat"?this.to(t,{body:[-.22,0,0],hd:[-.25,0,0],wa1:[-2.9,0,0],wa2:[-2.9,0,0],wa3:[-2.9,0,0],wa4:[-2.9,0,0]},.25):t.kind==="chariot"?this.to(t,{...vn.rear,body:[-.4,0,0],"@body":[0,.06,0],armL:[-1.5,0,0],foreL:[-.2,0,0]},.25):this.to(t,{gate:[.35,0,0],body:[-.06,0,0]},.25))}async clash(t,e,n,s=.16,r=.22){let a=this.between(t,e);pt("clang"),this.fx.sparks(a,28),this.fx.chunks(a,7,this.fx.colors(e),1.3,n),this.st.shake=Math.max(this.st.shake,.35),this.hurt(e,r),this.tilt(e,-.14,0,.12).then(()=>this.tilt(e,0,0,.3)),await this.push(e,n,s,.18)}async wind(t,e,n=.34){return uc(t)?this.to(t,Qf(t,_e["wind"+e]),n):this.to(t,Ny[t.kind],n)}async hit(t,e,n=.13){return pt("swing"),uc(t)?(this.fx.arc(t,t.side?"#ffb27a":"#fff1cf",{v:e!=="Side",y:t.kind==="rider"?.75:.6,r0:.4,r1:.72}),this.to(t,Qf(t,_e["hit"+e]),n,"in")):this.to(t,Fy[t.kind],n,"in")}async counter(t,e,n){let s=Uy(t)?"Thrust":"Chop",r=n.clone().negate();this.defend(e,t),await this.wind(t,s,.28),await this.hit(t,s,.13);let a=this.between(t,e);pt("clang"),this.fx.sparks(a,20),this.fx.chunks(a,4,this.fx.colors(e),1,r),this.hurt(e,.12),this.st.shake=Math.max(this.st.shake,.22),await this.push(e,r,.07,.16),this.idle(t,.35),await this.wait(.12)}async slowmo(t=.3,e=.28){this.slow=t,await this.wait(e*t),this.slow=1}async decap(t,e,n=1){let s=t.has("head")?"head":t.has("hd")?"hd":null,r=new Pe(-e.z,0,e.x);if(pt("crack"),pt("clang"),this.fx.sparks(this.mid(t,.85),30),!s)return this.fx.shatter(t,e,1.2);this.fx.sever(t,s,r.multiplyScalar(-1.5*n).addScaledVector(e,.8*n).setY(2.4),new Pe(9,3,7)),this.fx.chunks(this.mid(t,.85),14,this.fx.colors(t),1.3),this.st.shake=.5,this.hurt(t,.5),await this.slowmo(.28,.45),t.kind==="human"?(this.to(t,_e.kneel,.5,"in"),await this.to(t,{"@root":[0,-.2*t.height,0]},.5,"in"),pt("thud")):await this.tilt(t,-.12,.1,.4,"in"),await this.wait(.12),this.fx.shatter(t,e,.6)}async duel(t,e,n={}){let s=e.g.position.clone(),r=t.g.position.clone(),a=s.clone().sub(r).setY(0).normalize(),o=tp(t,e),l=s.clone().addScaledVector(a,-o);this.dir=a;let c=this.camera(s.clone().addScaledVector(a,-o*.5),a,t,e),h=[];for(let d of this.figs)if(d!==t&&d!==e&&d.g.visible){let f=d.g.position.clone().sub(l);f.y=0,f.length()<.72&&(f.lengthSq()<.001?f.set(-a.z,0,a.x):f.normalize(),h.push([d,d.g.position.clone()]),this.slide(d,d.g.position.clone().addScaledVector(f,.3),.4))}if(t.u.uGlow.value=e.u.uGlow.value=1.3,n.revenge){let d=t.u.uRage;this.onTitle("\u041C\u0435\u0441\u0442\u044C!"),pt("roar"),this.tween(.6,f=>{d.value=f}),t.u.uDmg.value=Math.max(.5,t.u.uDmg.value)}this.face(e,l,.45),await this.face(t,l,.22),t.type==="N"?await this.leap(t,l):await this.walk(t,l,1.25),await this.face(t,s,.15),await this.wait(.1),this.pw=n.revenge?1.45:1,await Oy[t.army+t.type].call(this,t,e,a),e.g.visible&&this.fx.shatter(e,a,this.pw),await this.slowmo(.4,.3),await this.wait(n.short?.15:.5),this.idle(t,.35),await this.wait(.2),this.fx.fireOff&&this.fx.fireOff(),this.st.free();for(let d of c)d.mesh.visible=!0;let u=t.u.uRage.value;u&&(this.tween(.8,d=>{t.u.uRage.value=u*(1-d)}),t.u.uDmg.value=t.dmg),await this.face(t,s,.15),await this.walk(t,s,1.2),await this.turn(t,this.home(t),.3),t.u.uGlow.value=.5,await Promise.all(h.map(([d,f])=>this.slide(d,f,.3)))}camera(t,e,n,s){let r=this.st.cam.aspect,a=r<.8,o=a?.62:.25,l=Math.tan(this.st.cam.fov*cn/360),c=Math.max(n.height,s.height),h=Math.max((c*.5+.75)/l,(tp(n,s)*.5*Math.cos(o)+.72)/(l*r)),u;for(let d of[-1,1])for(let f of[o,-o]){let g=e.clone().applyAxisAngle(Iy,d*(cn/2+f)),_=t.clone().addScaledVector(g,h*.9).setY(h*.25+.45),m=[];for(let M of this.figs){if(M===n||M===s||!M.g.visible)continue;let v=M.g.position.clone().sub(t).setY(0),x=v.dot(g);x>.1&&v.addScaledVector(g,-x).length()<.45+x*.28&&m.push(M)}let p=m.length+(Math.max(Math.abs(_.x),Math.abs(_.z))>8.4?4:0)+(f<0?.3:0);(!u||p<u.sc)&&(u={sc:p,pos:_,hid:m})}if(this.st.cinema(u.pos,t.clone().setY(c*.5),3.4),this.st.cinematic!==!1)for(let d of u.hid)d.mesh.visible=!1;return u.hid}async promote(t,e){pt("crack"),this.hurt(t,.8),this.tween(.7,s=>{t.u.uRage.value=s});for(let s=0;s<3;s++)await this.wait(.22),pt("crack"),this.fx.sparks(this.mid(t,.3+s*.2),14),this.st.shake=.25;this.fx.flash(this.mid(t),"#ffe0a0",120),this.fx.shatter(t,new Pe,.7),this.fx.ring(t.g.position,"#ffd070",2.4,.8),pt("magic");let n=e();return n.g.scale.setScalar(.2),await this.tween(.55,s=>n.g.scale.setScalar(.2+.8*s),"back"),await this.wait(.2),n}async alarm(t){if(pt("heart"),pt("heart",.8),!t)return;let e=t.g.rotation.y;await this.to(t,{head:[0,.8,0],spine:[0,.25,0]},.22),await this.to(t,{head:[0,-.8,0],spine:[0,-.25,0]},.32),t.g.rotation.y=e,await this.idle(t,.25)}async mate(t,e){let n=t.g.position;this.st.cinema(new Pe(n.x*.6+(n.x>0?-2:2),2.4,n.z+(t.side?5.2:-5.2)),new Pe(n.x,.7,n.z),2),await this.turn(t,this.home(t),.3),await this.wait(.7),await this.to(t,{armR:[-1.2,0,-.4],foreR:[-.2,0,0],spine:[.1,0,0]},.5),this.fx.sever(t,"wpn",new Pe(.3,.4,t.side?.8:-.8),new Pe(5,1,2)),pt("clang",.35),await this.wait(.4);for(let s of e)if(s!==t&&s.g.visible){let r=.1+Math.random()*.5;this.wait(r).then(()=>this.bow(s))}this.to(t,{"@root":[0,-.2*t.height,0]},.8),await this.to(t,_e.kneel,.8),pt("thud"),this.fx.dust(n.clone(),12,.7),await this.wait(1.3),this.st.free()}bow(t){return pt("step"),t.kind==="human"?(this.to(t,{"@root":[0,-.2*t.height,0]},.5),this.to(t,_e.kneel,.5)):t.kind==="tower"?this.to(t,{gate:[-1.3,0,0],mast:[0,0,1.2]},.6):t.kind==="boat"?this.to(t,{body:[.14,0,.12],mast:[.5,0,.2],hd:[.7,0,0]},.6):this.to(t,{body:[.16,0,0],"@body":[0,-.1,0],fr:[-.9,0,0],frs:[1.7,0,0],fl:[-.5,0,0],fls:[1.2,0,0],neck:[1.1,0,0],hd:[.8,0,0],head:[.5,0,0],tr1:[.3,0,0]},.6)}},uc=i=>i.kind==="human"||i.kind==="rider",Dy=i=>["rusP","rusN","greeceP","greeceN","greeceQ","greeceK","indiaP","indiaN","indiaK","europeN"].includes(i.army+i.type),Uy=i=>["greeceP","greeceN","greeceQ","indiaN"].includes(i.army+i.type)||i.type==="B",Qf=(i,t)=>{if(i.kind!=="rider")return t;let{armR:e,foreR:n,wpn:s,spine:r,head:a,armL:o}=t,l={armR:e,foreR:n,wpn:s,spine:r,head:a};o&&(l.armL=o);for(let c in l)l[c]||delete l[c];return l},jf={rider:.22,elephant:.3,boat:.24,chariot:.3,tower:.16,human:0},tp=(i,t)=>.86+jf[i.kind]+jf[t.kind]*.75+(i.army==="greece"&&i.type==="R"?.1:0),Ny={elephant:{hd:[-.4,0,0],tr1:[-1.7,0,0],tr2:[-.8,0,0],tr3:[-.6,0,0],body:[-.1,0,0]},boat:{body:[-.2,0,0],"@body":[0,.05,-.22],hd:[-.35,0,0]},tower:{"@ram":[0,0,-.22],body:[-.05,0,0]},chariot:{...vn.rear,body:[-.5,0,0]}},Fy={elephant:{hd:[.35,0,0],tr1:[-.6,0,0],tr2:[.2,0,0],tr3:[0,0,0],body:[.08,0,0],"@body":[0,0,.14]},boat:{body:[.16,0,0],"@body":[0,0,.24],hd:[.35,0,0],wa1:[-.9,0,0],wa2:[-.9,0,0]},tower:{"@ram":[0,0,.3],body:[.05,0,0]},chariot:{body:[.1,0,0],"@body":[0,0,.12],fr:[-1,0,0],fl:[-1,0,0],frs:[.2,0,0],fls:[.2,0,0]}};async function tn(i,t,e,n,s=!0){let r=this.defend(e,t);await this.wind(t,i),await r,await this.hit(t,i),await this.clash(t,e,n),this.idle(t,.3),s&&(await this.wait(.18),await this.counter(e,t,n),this.idle(t,.25),await this.wait(.12))}async function gu(i,t,e){pt("neigh"),this.defend(t,i),await this.to(i,vn.rear,.4),await this.wait(.08);for(let n of["strike","strike2"])await this.to(i,vn[n],.13,"in"),pt("thud"),await this.clash(i,t,e,.06,.22),n==="strike"&&await this.to(i,vn.rear,.2);this.idle(i,.3),await this.wait(.15)}var Oy={async rusP(i,t,e){await tn.call(this,"Chop",i,t,e),await this.wind(i,"Side",.25),this.defend(t,i),await this.hit(i,"Side"),await this.clash(i,t,e,.05),await this.wind(i,"Chop",.38),this.fx.arc(i,"#ffe2a8",{v:1}),await this.hit(i,"Chop",.1),this.fx.shatter(t,e.clone().setY(-.2),this.pw)},async rusN(i,t,e){await gu.call(this,i,t,e),await this.counter(t,i,e),await this.wind(i,"Side",.35),await this.hit(i,"Side",.11),await this.decap(t,e,1.8*this.pw)},async rusB(i,t,e){await tn.call(this,"Thrust",i,t,e),this.to(i,_e.cast,.4),pt("magic");let n=this.fx.bear(),s=i.g.position.clone(),r=new Pe(-e.z,0,e.x).multiplyScalar(.45);n.g.position.copy(s).addScaledVector(e,.1).add(r),n.g.rotation.y=Math.atan2(e.x,e.z),this.fx.temp(n.g,60,()=>{Math.random()<.5&&this.fx.glow(n.g.position.clone().add(new Pe(Math.random()*.6-.3,Math.random()*1.2,Math.random()*.6-.3)),new Pe(0,.4,0),"#7fd0ff",.5,.1)});let a=this.fx.tmp.at(-1);await this.tween(.6,c=>{n.g.scale.setScalar(.3+c*.85),n.mat.opacity=c*.34}),pt("roar"),this.defend(t,i),await this.tween(.35,c=>{n.arms.forEach((h,u)=>{h.rotation.x=-2.5*c,h.rotation.z=(u?.4:-.4)*c}),n.h.rotation.x=-.4*c});let o=n.g.position.clone(),l=t.g.position.clone().addScaledVector(e,-.45);await this.tween(.22,c=>{n.g.position.lerpVectors(o,l,c)},"in"),await this.tween(.12,c=>{n.arms.forEach(h=>{h.rotation.x=-2.5+2.1*c})},"in"),pt("thud"),this.fx.sparks(this.mid(t),40,"#9fe0ff"),this.fx.shatter(t,e,1.2*this.pw),await this.tween(.6,c=>{n.mat.opacity=.34*(1-c)}),a.life=.001},async rusR(i,t,e){await tn.call(this,"Chop",i,t,e),await this.to(i,{hd:[-.5,0,0],body:[-.1,0,0]},.3),pt("roar"),this.defend(t,i),this.to(i,{hd:[.45,0,0]},.3),await this.tween(.75,()=>{for(let n=0;n<4;n++){let s=i.world("hd",[0,.34,.2]);this.fx.glow(s,e.clone().multiplyScalar(2.2+Math.random()).add(new Pe(Math.random()-.5,Math.random()*.5-.3,Math.random()-.5).multiplyScalar(.9)),["#ff5a14","#ffa030","#ffd870"][n%3],.5,.2,{grow:1})}this.fx.flash(this.mid(t),"#ff7a30",18),t.u.uRage.value=Math.min(1,t.u.uRage.value+.03)},"lin"),this.hurt(t,.4),await this.push(i,e.clone().negate(),.35,.35),await this.slide(i,i.g.position.clone().addScaledVector(e,.62),.16,"in"),pt("thud"),this.fx.shatter(t,e,1.5*this.pw)},async rusQ(i,t,e){await tn.call(this,"Thrust",i,t,e),await this.to(i,_e.cast,.35),pt("ice"),this.defend(t,i);let n=this.mid(t,.5);this.to(i,_e.aim,.25),this.tween(.9,()=>{let s=i.world("wpn",[0,0,.7]);for(let r=0;r<3;r++)this.fx.glow(s,n.clone().sub(s).multiplyScalar(1.7).add(new Pe(Math.random()-.5,Math.random()-.5,Math.random()-.5)),"#bfeaff",.55,.1)},"lin"),await this.tween(1,s=>{t.u.uFrost.value=s}),this.fx.dust(t.g.position.clone(),10,.6,"#cfeeff"),await this.wait(.25),await this.to(i,{armR:[-1.8,0,-.1],foreR:[-1,0,0]},.25),await this.to(i,_e.slam,.12,"in"),pt("ice"),pt("crack"),this.fx.ring(i.g.position,"#9fe6ff",2.2),this.fx.sparks(n,50,"#d8f4ff",3),this.fx.shatter(t,e,.9*this.pw)},async rusK(i,t,e){await cc.call(this,i,t,e,"#ffcf80")},async greeceP(i,t,e){await tn.call(this,"Thrust",i,t,e),await this.to(i,{armL:[.2,0,.3],foreL:[-1.6,0,0],spine:[0,.5,0]},.22),this.defend(t,i),await this.to(i,_e.bash,.12,"in"),await this.clash(i,t,e,.14),await this.wind(i,"Thrust",.3),await this.hit(i,"Thrust",.1),pt("crack"),this.fx.sparks(this.mid(t,.6),20),await this.slowmo(.3,.3),await this.tilt(t,-.35,0,.2),this.fx.shatter(t,e,1.1*this.pw)},async greeceN(i,t,e){pt("neigh"),await tn.call(this,"Thrust",i,t,e),await this.turn(i,i.g.rotation.y+cn,.35),this.defend(t,i),await this.to(i,vn.coil,.28),await this.to(i,vn.kick,.11,"in"),pt("thud"),pt("crack"),this.fx.sparks(this.mid(t,.5),34),this.hurt(t,.5),this.st.shake=.8;let n=t.g.position.clone();this.tilt(t,-1.2,0,.5,"out"),await this.slide(t,n.addScaledVector(e,1.15),.42,"lin",.7),this.fx.shatter(t,e,1.3*this.pw),this.idle(i,.3),await this.wait(.3),await this.turn(i,i.g.rotation.y+cn,.35)},async greeceB(i,t,e){await tn.call(this,"Thrust",i,t,e),this.to(i,_e.cast,.5);let n=this.st.sun.intensity;this.fx.fireOff=()=>{this.st.sun.intensity=n,this.fx.fireOff=null},await this.tween(.5,s=>{this.st.sun.intensity=n*(1-.7*s)}),this.defend(t,i),await this.wait(.2);for(let s=0;s<3;s++){pt("thunder");let r=this.mid(t,s<2?.8:.5);this.fx.bolt(r.clone().add(new Pe(Math.random()*2-1,7,Math.random()*2-1)),r,"#cfe8ff",s<2?.22:.45),this.fx.sparks(r,24,"#cfe8ff",3),this.st.shake=.6,this.hurt(t,.25),this.tilt(t,s%2?.1:-.12,.08,.1),await this.wait(s<2?.3:.08)}this.fx.shatter(t,new Pe,1.35*this.pw),await this.wait(.3)},async greeceR(i,t,e){pt("roar"),await tn.call(this,"Side",i,t,e),this.defend(t,i),await this.to(i,{armR:[-3,0,-.1],foreR:[-.5,0,0],wpn:[-.4,0,0],armL:[-2.9,0,.1],foreL:[-.5,0,0],spine:[-.35,0,0],...Ri},.55),pt("swing"),await this.to(i,{armR:[-.75,0,.2],foreR:[0,0,0],wpn:[1.5,0,0],armL:[-.8,0,-.2],foreL:[0,0,0],spine:[.6,0,0],"@root":[0,-.06,.1]},.12,"in"),pt("thud"),this.st.shake=1.3,this.fx.ring(t.g.position,"#ffd9a0",2.8),await this.tween(.07,n=>{t.g.scale.set(1+n*.3,1-n*.65,1+n*.3)},"lin"),this.fx.shatter(t,new Pe,1.2*this.pw,t.g.position.clone().setY(.1))},async greeceQ(i,t,e){await tn.call(this,"Thrust",i,t,e),await this.push(i,e.clone().negate(),.45,.3),this.defend(t,i),await this.to(i,_e.windThrust,.25),pt("swing");let n=t.g.position.clone().addScaledVector(e,-.5);this.wait(.32).then(()=>this.to(i,{..._e.hitThrust,armR:[-.8,0,.1],root:[.25,0,0]},.12,"in")),await this.slide(i,n,.5,"lin",1.35),pt("crack"),pt("thud"),this.fx.ring(t.g.position,"#9fc8ff",2.4),this.fx.sparks(this.mid(t,.8),40),await this.slowmo(.25,.35),this.fx.shatter(t,e.clone().setY(-.3),1.2*this.pw),await this.push(i,e.clone().negate(),.3,.2)},async greeceK(i,t,e){await this.to(i,_e.bash,.16,"in"),await this.clash(i,t,e,.06),await cc.call(this,i,t,e,"#9fc8ff")},async indiaP(i,t,e){await tn.call(this,"Side",i,t,e),this.defend(t,i),await this.to(i,_e.windSide,.2);let n=i.g.rotation.y;for(let s=0;s<2;s++)this.to(i,_e.hitSide,.15),pt("swing"),this.fx.arc(i,"#ffe0a0",{r0:.35,r1:.8,a:5}),await this.tween(.32,r=>{i.g.rotation.y=n+cn*2*r},"lin"),s||await this.clash(i,t,e,.03);await this.decap(t,e,this.pw)},async indiaN(i,t,e){await gu.call(this,i,t,e),await this.counter(t,i,e),await this.to(i,vn.coil,.2),await this.push(i,e.clone().negate(),.75,.4),pt("neigh"),this.defend(t,i),this.to(i,{armR:[-.5,0,-.15],foreR:[-.95,0,0],wpn:[1.5,0,0],spine:[.4,.2,0],...vn.leap,body:[0,0,0]},.3),await this.wait(.2),await this.slide(i,i.g.position.clone().addScaledVector(e,.95),.2,"in"),pt("crack"),pt("thud"),this.fx.sparks(this.mid(t,.6),40),this.hurt(t,.5),await this.slowmo(.25,.3),this.tilt(t,-.6,0,.3),await this.slide(t,t.g.position.clone().addScaledVector(e,.7),.28,"out",.35),this.fx.shatter(t,e,1.4*this.pw)},async indiaB(i,t,e){await tn.call(this,"Chop",i,t,e),pt("trumpet"),this.defend(t,i),await this.to(i,{tr1:[-.9,0,0],tr2:[-.3,0,0],tr3:[-1.2,0,0],hd:[.2,0,0]},.3),pt("thud");let n=t.g.position.clone(),s=i.g.position.clone().addScaledVector(e,.8).setY(1.25);this.to(i,{tr1:[-2.2,0,0],tr2:[-.35,0,0],tr3:[-1.3,0,0],hd:[-.45,0,0],body:[-.16,0,0]},.65),uc(t)&&this.to(t,{armR:[-2.6,0,-.8],armL:[-2.4,0,.9],legR:[-.7,0,0],legL:[.5,0,0],shinL:[.8,0,0]},.4),this.tilt(t,.5,.5,.6),await this.tween(.65,r=>{t.g.position.lerpVectors(n,s,r)});for(let r=0;r<2;r++)await this.to(i,{hd:[-.45,.4,0]},.13),await this.to(i,{hd:[-.45,-.4,0]},.13);this.to(i,{hd:[.45,0,0],tr1:[-.3,0,0],tr2:[0,0,0],tr3:[0,0,0],body:[.1,0,0]},.16,"in"),await this.tween(.17,r=>{t.g.position.lerpVectors(s,n,r)},"in"),pt("thud"),this.st.shake=1.4,this.fx.ring(n,"#ffcf90",2.8),this.fx.shatter(t,new Pe,1.35*this.pw,n.clone()),await this.wait(.2),await this.to(i,{fr:[-1,0,0],frs:[1,0,0],body:[-.12,0,0]},.3),await this.idle(i,.14),pt("thud"),this.st.shake=.6},async indiaR(i,t,e){this.defend(t,i),await this.to(i,{armL:[-1.5,0,0],foreL:[0,0,0],armR:[-1.3,0,.3],foreR:[-1.5,0,0],spine:[0,.4,0]},.3);for(let s=0;s<3;s++){let r=i.world("wpnL"),a=this.mid(t,.45+s*.15);pt("arrow"),this.fx.arrow(r,a),await this.wait(.2),pt("clang"),this.fx.sparks(a,16),this.hurt(t,.12),this.tilt(t,-.08,s%2?.06:-.06,.08),await this.wait(.12)}await this.counter(t,i,e),await this.to(i,{...vn.rear,body:[-.5,0,0]},.3),pt("neigh"),await this.push(i,e.clone().negate(),.5,.35),this.to(i,{...vn.leap,body:[0,0,0]},.15),this.defend(t,i);let n=i.g.position.clone();pt("hoof"),await this.tween(.26,s=>{i.g.position.copy(n).addScaledVector(e,1*s),i.b.wh1.rotation.x=i.b.wh2.rotation.x=s*9},"in"),this.fx.shatter(t,e,1.5*this.pw)},async indiaQ(i,t,e){await tn.call(this,"Chop",i,t,e),this.defend(t,i),await this.to(i,{armR:[-1.5,0,-1.4],foreR:[0,0,0],wpn:[1.5,0,0],armL:[-1.5,0,1.4],foreL:[0,0,0],wpnL:[1.5,0,0],spine:[0,0,0]},.3);let n=i.g.rotation.y,s=i.g.position.clone(),r=0;await this.tween(1.05,a=>{i.g.rotation.y=n+cn*8*a,i.g.position.copy(s).addScaledVector(e,.14*Math.sin(a*cn));let o=Math.floor(a*6);o>r&&(r=o,pt("swing"),pt("clang"),this.fx.arc(i,"#ffdf9a",{r0:.3,r1:.85,a:6,y:.5+o%3*.12}),this.fx.sparks(this.mid(t,.4+o%3*.2),14),this.fx.chunks(this.mid(t),6,this.fx.colors(t),1.4),this.hurt(t,.12))},"lin"),await this.to(i,_e.kneel,.2),await this.wait(.25),pt("crack"),await this.decap(t,e,this.pw)},async indiaK(i,t,e){await cc.call(this,i,t,e,"#ffb060")},async europeP(i,t,e){await tn.call(this,"Chop",i,t,e),this.to(i,{spine:[.55,.3,0],"@root":[0,-.08,0]},.25),await this.wind(i,"Side",.3),this.to(i,{spine:[.5,.8,0]},.13),await this.hit(i,"Side",.13),pt("crack"),this.fx.sparks(this.mid(t,.2),20),this.hurt(t,.3),await this.tilt(t,-1.25,0,.35,"in"),pt("thud"),this.fx.dust(t.g.position.clone(),10,.7),await this.wind(i,"Chop",.4),await this.hit(i,"Chop",.1),this.fx.shatter(t,new Pe,1.1*this.pw)},async europeN(i,t,e){await gu.call(this,i,t,e),await this.counter(t,i,e),await this.wind(i,"Chop",.28),this.defend(t,i),await this.hit(i,"Chop"),await this.clash(i,t,e,.03),await this.wind(i,"Side",.35),await this.hit(i,"Side",.1),await this.decap(t,e,this.pw)},async europeB(i,t,e){await tn.call(this,"Thrust",i,t,e),await this.to(i,_e.cast,.35),pt("magic"),this.defend(t,i),await this.wait(.2),await this.to(i,_e.aim,.2);let n=t.g.position.clone();this.fx.beam(i.world("wpn",[0,0,.7]),this.mid(t,.55),"#ffe9a8",1.3,.06),pt("magic"),this.tween(1.2,(s,r)=>{t.u.uRage.value=r,this.fx.flash(this.mid(t),"#ffe0a0",22),Math.random()<.6&&this.fx.glow(this.mid(t,Math.random()),new Pe(Math.random()-.5,.9,Math.random()-.5),"#ffe6a0",.6,.12)},"lin"),this.hurt(t,.7),uc(t)&&this.to(t,{armR:[-.4,0,-1.3],armL:[-.4,0,1.3],head:[-.5,0,0],spine:[-.3,0,0]},.7),await this.tween(1.2,s=>{t.g.position.y=n.y+s*.6,t.g.rotation.y+=.02}),this.fx.flash(this.mid(t),"#fff3c8",160),this.fx.ring(n,"#ffe9a8",2.6),pt("thunder"),this.fx.shatter(t,new Pe,1.5*this.pw)},async europeR(i,t,e){await tn.call(this,"Chop",i,t,e);for(let n=0;n<3;n++)this.defend(t,i),await this.to(i,{"@ram":[0,0,-.26],body:[-.06,0,0]},.32-n*.05),pt("drag"),await this.to(i,{"@ram":[0,0,.4],body:[.07,0,0],"@body":[0,0,.08]},.1,"in"),pt("thud"),n<2&&await this.clash(i,t,e,.04,.2);this.fx.sparks(this.mid(t,.4),30),this.fx.shatter(t,e,1.6*this.pw)},async europeQ(i,t,e){await tn.call(this,"Side",i,t,e),await this.push(i,e.clone().negate(),.35,.3),this.defend(t,i),await this.to(i,{..._e.windSide,spine:[.35,-.9,0],"@root":[0,-.06,0]},.35),await this.wait(.15),pt("swing");let n=i.g.position.clone(),s=new Pe(-e.z,0,e.x);this.to(i,_e.hitSide,.14,"in"),this.fx.arc(t,"#e8d8ff",{r0:.2,r1:.9,a:6}),await this.tween(.17,a=>{i.g.position.copy(n).addScaledVector(e,1.95*a).addScaledVector(s,Math.sin(a*cn)*.35)},"lin"),pt("clang"),await this.wait(.4),pt("crack"),this.hurt(t,.8),await this.wait(.18),(t.has("spine")||!1)&&t.kind==="human"&&(this.fx.sever(t,"spine",s.clone().multiplyScalar(.7).setY(.7),new Pe(1,0,3)),await this.slowmo(.35,.5)),this.fx.shatter(t,s,.8*this.pw)},async europeK(i,t,e){await cc.call(this,i,t,e,"#e0c8ff")}};async function cc(i,t,e,n){await tn.call(this,"Side",i,t,e),this.defend(t,i),await this.to(i,{armR:[-3,0,.1],foreR:[-.6,0,0],wpn:[-.5,0,0],armL:[-2.6,0,.3],foreL:[-.6,0,0],spine:[-.3,0,0],...Ri},.5),this.fx.flash(this.mid(i,1),n,25),await this.wait(.12),await this.hit(i,"Chop",.1),pt("thud"),pt("thunder"),this.fx.ring(t.g.position,n,3.2,.8),this.fx.ring(t.g.position,"#fff",1.8,.5),this.st.shake=1.2,this.fx.shatter(t,e,1.5*this.pw)}var Ne=i=>document.getElementById(i),ap=R,yc=" PNBRQK",Vy=["","\u041F\u0435\u0448\u043A\u0430","\u041A\u043E\u043D\u044C","\u0421\u043B\u043E\u043D","\u041B\u0430\u0434\u044C\u044F","\u0424\u0435\u0440\u0437\u044C","\u041A\u043E\u0440\u043E\u043B\u044C"],op={P:"M24 8a7 7 0 0 1 4 12.7c5 3 6 8 6.500 13.300H38v6H10v-6h3.500C14 28.700 15 23.700 20 20.700A7 7 0 0 1 24 8z",R:"M10 8h6v5h5V8h6v5h5V8h6v11l-4 3v12h4v6H10v-6h4V22l-4-3z",N:"M14 40v-6c0-6 8-9 9-15l-6 4-5 4-4-4 4-9 8-6 1-4 4 4c9 1 14 10 14 20v12z",B:"M24 5a3 3 0 0 1 2 5c5 4 8 8 8 13 0 4-2 7-5 9h-10c-3-2-5-5-5-9 0-5 3-9 8-13a3 3 0 0 1 2-5zM12 34h24v6H12z",Q:"M8 14l8 8 3-13 5 12 5-12 3 13 8-8-4 20H12zM12 36h24v5H12z",K:"M22 5h4v4h4v4h-4v4c8-3 14 1 14 7 0 4-3 7-5 10H13c-2-3-5-6-5-10 0-6 6-10 14-7v-4h-4V9h4zM12 36h24v5H12z"},lp=(i,t="")=>`<svg viewBox="0 0 48 48" class="${t}" aria-hidden="true"><path d="${op[i]}"/></svg>`,vu=window.AndroidGame,cp="stone-chess-1",Gy=()=>{try{return JSON.parse(localStorage.getItem(cp))||{}}catch{return{}}},hp=Gy(),ie=Object.assign({me:"rus",foe:"europe",mode:"ai",level:1,color:0,battles:"full",sound:!0,icons:!1,turn:!0},hp.cfg),ka=hp.game||null,vc=()=>{try{localStorage.setItem(cp,JSON.stringify({cfg:ie,game:ka}))}catch{}},Gt=new sc(Ne("c")),Jn=new lc(Gt),jt=new hc(Gt,Jn),$n=i=>new ap((i&7)-3.5,0,3.5-(i>>4)),Yt=new Ai,Ze=new Map,Pi=0,Ii=-1,Qi=[],ji=!1,hn=null,Dn=!1,Mn=0,As=[[],[]],Ir=!1,Cr=!1,Rr=null,Su=i=>i===Mn?ie.me:ie.foe,_u={};function Wy(i,t){var e;return _u[e=i+t]??(_u[e]=(()=>{let n=document.createElement("canvas");n.width=n.height=96;let s=n.getContext("2d");s.beginPath(),s.arc(48,48,44,0,7),s.fillStyle=t?"rgba(24,26,34,.92)":"rgba(240,228,203,.95)",s.fill(),s.lineWidth=4,s.strokeStyle=t?"#d07a3c":"#7a5a2a",s.stroke(),s.translate(14,14),s.scale(1.42,1.42),s.fillStyle=t?"#f0a767":"#33261a",s.fill(new Path2D(op[i]));let r=new ri(n);return r.colorSpace=We,r})())}function wu(i,t){let e=yc[t&7],n=t>>3,s=new nc(Su(n),e,n);s.g.position.copy($n(i)),s.code=t;let r=new hs(new ki({map:Wy(e,n),depthTest:!1,fog:!1,toneMapped:!1}));return r.scale.setScalar(.5),r.position.y=s.height+.3,r.renderOrder=9,s.icon=r,r.visible=ie.icons||Cr,s.g.add(r),Gt.s.add(s.g),Ze.set(i,s),jt.figs.push(s),s}function Xy(){for(let i of jt.figs)i.icon.material.dispose(),i.dispose();jt.figs=[],Ze.clear()}function Va(){Xy();for(let i=0;i<120;i++)!(i&136)&&Yt.b[i]&&wu(i,Yt.b[i]);Gt.dirty=!0}var Mu=()=>{for(let i of jt.figs)i.icon.visible=ie.icons||Cr};function Mc(){Pi++,jt.cancel(),jt.skipping=!1,jt.slow=1,jt.rate=1,Jn.fireOff?.(),Jn.reset(),Gt.free(),Gt.redTo=0,ji=Ir=!1,Ne("skip").hidden=!0,Ne("title").className=""}function Rs(){Gt.o.th=ie.mode==="duo"?ie.turn&&Yt.t?Math.PI:0:Mn?Math.PI:0;let i=Gt.view.th,t=Gt.o.th-i;Gt.view.th=Gt.o.th-Math.atan2(Math.sin(t),Math.cos(t)),Object.assign(Gt.o,Cr?{ph:1.5,r:12.6}:{ph:1,r:12},{x:0,z:0,lift:0})}var Ts,ep=0,Ar={};try{Ts=new Worker(URL.createObjectURL(new Blob(['(()=>{var tt="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",D=" pnbrqk",w={2:[31,33,14,18,-31,-33,-14,-18],3:[15,17,-15,-17],4:[1,-1,16,-16]};w[5]=w[6]=[...w[3],...w[4]];var st=u=>"abcdefgh"[u&7]+((u>>4)+1),it=u=>u.charCodeAt(0)-97+(u.charCodeAt(1)-49)*16,E=u=>u&127,K=u=>u>>7&127,M=u=>u>>14&7,Z=u=>u>>17,m=(u,t,i=0,h=0)=>u|t<<7|i<<14|h<<17,N=20261,J=()=>(N^=N<<13,N^=N>>>17,N^=N<<5,N>>>0),q=u=>Array.from({length:u},J),et=q(2048),ht=q(2048),F=q(16),U=q(16),Q=q(128),C=q(128),S=J(),V=J(),A=new Uint8Array(128).fill(15);A[0]=13;A[4]=12;A[7]=14;A[112]=7;A[116]=3;A[119]=11;var G=class{constructor(t=tt){this.load(t)}load(t){let[i,h,e,l,s,n]=t.trim().split(/\\s+/);this.b=new Uint8Array(128),this.kings=[-1,-1];let f=7,o=0;for(let r of i)if(r==="/")f--,o=0;else if(r>"0"&&r<"9")o+=+r;else{let c=r.toLowerCase(),a=D.indexOf(c),b=r===c?1:0,p=f*16+o++;this.b[p]=a|b<<3,a===6&&(this.kings[b]=p)}this.t=h==="b"?1:0,this.c=[...e||"-"].reduce((r,c)=>r|({K:1,Q:2,k:4,q:8}[c]||0),0),this.ep=!l||l==="-"?-1:it(l),this.half=+s||0,this.full=+n||1,this.h1=this.h2=0;for(let r=0;r<128;r++)!(r&136)&&this.b[r]&&this.x(this.b[r],r);this.t&&(this.h1^=S,this.h2^=V),this.h1^=F[this.c],this.h2^=U[this.c],this.ep>=0&&(this.h1^=Q[this.ep],this.h2^=C[this.ep]),this.st=[],this.reps=[this.key()]}fen(){let t="";for(let h=7;h>=0;h--){let e=0;for(let l=0;l<8;l++){let s=this.b[h*16+l];if(!s){e++;continue}e&&(t+=e,e=0),t+=s&8?D[s&7]:D[s&7].toUpperCase()}e&&(t+=e),h&&(t+="/")}let i=(this.c&1?"K":"")+(this.c&2?"Q":"")+(this.c&4?"k":"")+(this.c&8?"q":"");return`${t} ${this.t?"b":"w"} ${i||"-"} ${this.ep<0?"-":st(this.ep)} ${this.half} ${this.full}`}x(t,i){this.h1^=et[t*128+i],this.h2^=ht[t*128+i]}key(){return(this.h1>>>0)*2097152+(this.h2>>>0&2097151)}attacked(t,i){let h=this.b,e=i<<3,l=i?16:-16,s=t+l-1;if(!(s&136)&&h[s]===(1|e)||(s=t+l+1,!(s&136)&&h[s]===(1|e)))return!0;for(let n of w[2])if(s=t+n,!(s&136)&&h[s]===(2|e))return!0;for(let n=0;n<8;n++){let f=w[6][n],o=n<4?3:4;if(s=t+f,!(s&136)){if(h[s]===(6|e))return!0;for(;!(s&136);s+=f){let r=h[s];if(r){if(r===(o|e)||r===(5|e))return!0;break}}}}return!1}inCheck(t=this.t){return this.attacked(this.kings[t],t^1)}gen(t=!1){let i=[],h=this.b,e=this.t,l=e<<3;for(let s=0;s<120;s++){if(s&136){s+=7;continue}let n=h[s];if(!n||(n&8)!==l)continue;let f=n&7;if(f===1){let r=e?-16:16,c=e?0:7,a=e?6:1,b=(k,B)=>{if(k>>4===c)for(let $ of t?[5]:[5,2,4,3])i.push(m(s,k,$));else i.push(m(s,k,0,B))},p=s+r;!h[p]&&(!t||p>>4===c)&&(b(p,0),s>>4===a&&!h[p+r]&&!t&&i.push(m(s,p+r,0,4)));for(let k of[r-1,r+1])p=s+k,!(p&136)&&(h[p]&&(h[p]&8)!==l?b(p,0):p===this.ep&&i.push(m(s,p,0,1)));continue}let o=f===3||f===4||f===5;for(let r of w[f])for(let c=s+r;!(c&136);c+=r){let a=h[c];if(a){(a&8)!==l&&i.push(m(s,c));break}if(t||i.push(m(s,c)),!o)break}if(f===6&&!t){let r=e?this.c>>2:this.c&3;r&&!this.attacked(s,e^1)&&(r&1&&!h[s+1]&&!h[s+2]&&!this.attacked(s+1,e^1)&&i.push(m(s,s+2,0,2)),r&2&&!h[s-1]&&!h[s-2]&&!h[s-3]&&!this.attacked(s-1,e^1)&&i.push(m(s,s-2,0,2)))}}return i}make(t){let i=this.b,h=E(t),e=K(t),l=Z(t),s=this.t,n=i[h],f=l===1?e+(s?16:-16):e,o=i[f];this.st.push([t,o,this.c,this.ep,this.half,this.h1,this.h2]),o&&(this.x(o,f),i[f]=0),this.x(n,h),i[h]=0;let r=M(t)?M(t)|s<<3:n;if(i[e]=r,this.x(r,e),(n&7)===6&&(this.kings[s]=e,l===2)){let[c,a]=e>h?[e+1,e-1]:[e-2,e+1],b=i[c];i[c]=0,i[a]=b,this.x(b,c),this.x(b,a)}if(this.h1^=F[this.c],this.h2^=U[this.c],this.c&=A[h]&A[e],this.h1^=F[this.c],this.h2^=U[this.c],this.ep>=0&&(this.h1^=Q[this.ep],this.h2^=C[this.ep]),this.ep=-1,l===4){let c=1|(s^1)<<3;(!(e-1&136)&&i[e-1]===c||!(e+1&136)&&i[e+1]===c)&&(this.ep=h+e>>1,this.h1^=Q[this.ep],this.h2^=C[this.ep])}return this.half=o||(n&7)===1?0:this.half+1,s&&this.full++,this.t^=1,this.h1^=S,this.h2^=V,this.reps.push(this.key()),this.attacked(this.kings[s],s^1)?(this.undo(),!1):!0}undo(){let[t,i,h,e,l,s,n]=this.st.pop(),f=this.b;this.reps.pop(),this.t^=1;let o=this.t,r=E(t),c=K(t),a=Z(t);if(f[r]=M(t)?1|o<<3:f[c],f[c]=0,i&&(f[a===1?c+(o?16:-16):c]=i),(f[r]&7)===6&&(this.kings[o]=r,a===2)){let[b,p]=c>r?[c+1,c-1]:[c-2,c+1];f[b]=f[p],f[p]=0}this.c=h,this.ep=e,this.half=l,this.h1=s,this.h2=n,o&&this.full--}makeNull(){this.st.push([0,0,this.c,this.ep,this.half,this.h1,this.h2]),this.ep>=0&&(this.h1^=Q[this.ep],this.h2^=C[this.ep],this.ep=-1),this.t^=1,this.h1^=S,this.h2^=V,this.reps.push(this.key())}undoNull(){let t=this.st.pop();this.reps.pop(),this.t^=1,this.ep=t[3],this.half=t[4],this.h1=t[5],this.h2=t[6]}legal(){return this.gen().filter(t=>this.make(t)&&(this.undo(),!0))}repeats(){let t=this.key(),i=0;for(let h=this.reps.length-1,e=Math.max(0,h-this.half);h>=e;h--)this.reps[h]===t&&i++;return i}bare(){let t=[];for(let i=0;i<120;i++){if(i&136)continue;let h=this.b[i]&7;if(h===1||h===4||h===5)return!1;(h===2||h===3)&&t.push([h,i+(i>>4)&1])}return t.length<2||t.every(i=>i[0]===3&&i[1]===t[0][1])}result(){return this.legal().length?this.bare()?"material":this.half>=100?"fifty":this.repeats()>=3?"repeat":null:this.inCheck()?"mate":"stalemate"}};var T=[0,100,320,330,500,950,0],nt=[0,0,1,1,2,4,0],rt=(u,t)=>3.5-Math.max(Math.abs(u-3.5),Math.abs(t-3.5)),H=[],O=[];for(let u=0;u<7;u++){H[u]=new Int16Array(128),O[u]=new Int16Array(128);for(let t=0;t<8;t++)for(let i=0;i<8;i++){let h=rt(i,t),e=t*16+i,l=3.5-Math.abs(i-3.5),s=0,n=0;u===1&&(s=[0,0,2,8,16,28,45,0][t]+(l>=3?[0,-18,6,20,24,20,10,0][t]:0)+(l<2&&t===1?6:0)-(l===2&&t===2?4:0),n=[0,0,6,16,34,62,100,0][t]),u===2&&(s=h*14-32+(t===0?-8:0),n=h*12-28),u===3&&(s=h*7-8+(t===0?-10:0)+(t===1&&(i===1||i===6)?12:0),n=h*6-8),u===4&&(s=(t===6?18:0)+(t===0&&l>=3?8:0),n=t===6?12:0),u===5&&(s=h*3-4,n=h*10-14),u===6&&(s=t===0?i===6||i===2?32:i===7||i===1?24:i===4?4:0:-20*t-10,n=h*16-26),H[u][e]=s,O[u][e]=n}}var g=[new Int8Array(10),new Int8Array(10)],v=[new Int8Array(10),new Int8Array(10)];function W(u){let t=u.b,i=0,h=0,e=0,l=[0,0];g[0].fill(0),g[1].fill(0),v[0].fill(-1),v[1].fill(-1);for(let n=0;n<120;n++){if(n&136){n+=7;continue}let f=t[n];if(!f)continue;let o=f&7,r=f>>3,c=r?n^112:n,a=r?-1:1;if(i+=a*(T[o]+H[o][c]),h+=a*(T[o]+O[o][c]),e+=nt[o],o===1){let b=(n&7)+1,p=c>>4;g[r][b]++,p>v[r][b]&&(v[r][b]=p)}else if(o===3)l[r]++;else if(o===6&&e>=0){let b=r?-16:16,p=0;for(let k of[b-1,b,b+1])!(n+k&136)&&t[n+k]===(1|r<<3)&&(p+=11);i+=a*p}if(o===3||o===4||o===2){let b=0;for(let p of w[o])for(let k=n+p;!(k&136)&&(b++,!(t[k]||o===2));k+=p);i+=a*b*(o===4?2:4),h+=a*b*(o===2?2:4)}}for(let n=0;n<2;n++){let f=n?-1:1;l[n]>1&&(i+=f*30,h+=f*45);for(let o=1;o<9;o++){let r=g[n][o];if(r&&(r>1&&(i-=f*12*(r-1),h-=f*22*(r-1)),!g[n][o-1]&&!g[n][o+1]&&(i-=f*12,h-=f*14),!g[n^1][o]&&!g[n^1][o-1]&&!g[n^1][o+1])){let c=v[n][o];i+=f*c*5,h+=f*c*c*4}}}e=Math.min(24,e);let s=(i*e+h*(24-e))/24|0;return(u.t?-s:s)+8}var d=3e4,R=1<<18,_=new Float64Array(R),L=new Int32Array(R),X=new Int16Array(R),Y=new Int8Array(R),I=new Uint8Array(R),y=class extends Error{},j=class{constructor(t,i){this.p=t,this.end=Date.now()+i,this.n=0,this.hist=new Int32Array(2048),this.kill=Array.from({length:64},()=>[0,0])}tick(){if(!(++this.n&1023)&&Date.now()>this.end)throw new y}order(t,i,h){let e=this.p.b,l=this.kill[Math.min(h,63)],s=t.map(n=>{if(n===i)return 1e9;let f=e[K(n)]&7,o=e[E(n)];return f||Z(n)===1?1e6+(T[f]||100)*10-(o&7):M(n)?9e5+M(n):n===l[0]?8e5:n===l[1]?7e5:this.hist[o*128+K(n)]});return t.map((n,f)=>f).sort((n,f)=>s[f]-s[n]).map(n=>t[n])}qs(t,i,h){this.tick();let e=this.p,l=h<40&&e.inCheck(),s=-d+h;if(!l){if(s=W(e),s>=i)return s;s>t&&(t=s)}let n=s;for(let f of this.order(e.gen(!l),0,63)){if(!l&&!M(f)&&n+(T[e.b[K(f)]&7]||100)+180<t||!e.make(f))continue;let o=-this.qs(-i,-t,h+1);if(e.undo(),o>s&&(s=o,o>t&&(t=o),o>=i))break}return s}go(t,i,h,e,l){let s=this.p,n=s.inCheck();if(n&&t++,e&&(s.half>=100||s.repeats()>1))return 0;if(t<=0)return this.qs(i,h,e);this.tick();let f=s.key(),o=s.h1>>>0&R-1,r=0;if(_[o]===f&&(r=L[o],e&&Y[o]>=t)){let k=X[o];if(k>d-200?k-=e:k<200-d&&(k+=e),I[o]===0||I[o]===1&&k>=h||I[o]===2&&k<=i)return k}if(l&&!n&&t>=3&&e&&h<d-200&&W(s)>=h&&this.big()){s.makeNull();let k=-this.go(t-3,-h,-h+1,e+1,!1);if(s.undoNull(),k>=h)return h}let c=i,a=-d*2,b=0,p=0;for(let k of this.order(s.gen(),r,e)){let B=!s.b[K(k)]&&!M(k)&&Z(k)!==1,$=s.b[E(k)];if(!s.make(k))continue;let x;if(p++,p===1)x=-this.go(t-1,-h,-i,e+1,!0);else{let P=B&&!n&&t>=3&&p>4?p>12&&t>4?2:1:0;x=-this.go(t-1-P,-i-1,-i,e+1,!0),x>i&&(P||x<h)&&(x=-this.go(t-1,-h,-i,e+1,!0))}if(s.undo(),x>a&&(a=x,b=k,x>i&&(i=x),x>=h)){if(B){let P=this.kill[Math.min(e,63)];P[0]!==k&&(P[1]=P[0],P[0]=k),this.hist[$*128+K(k)]+=t*t}break}}return p?(_[o]=f,L[o]=b,Y[o]=t,I[o]=a>=h?1:a>c?0:2,X[o]=a>d-200?a+e:a<200-d?a-e:a,a):n?e-d:0}big(){let t=this.p.t<<3;for(let i=0;i<120;i++){if(i&136){i+=7;continue}let h=this.p.b[i];if(h&&(h&8)===t&&(h&7)>1&&(h&7)<6)return!0}return!1}},ot=[{d:1,ms:200,noise:160,slip:.22},{d:2,ms:400,noise:70,slip:.06},{d:3,ms:700,noise:25,slip:0},{d:5,ms:1500,noise:6,slip:0},{d:30,ms:3e3,noise:0,slip:0}];function z(u,t=[],i=2,h=Math.random){let e=new G(u);for(let r of t)e.make(r);let l=ot[i],s=e.legal();if(!s.length)return 0;if(h()<l.slip)return s[h()*s.length|0];let n=new j(e,l.ms),f=e.st.length;if(l.noise){let r=0,c=-1e9;try{for(let a of n.order(s,0,0)){e.make(a);let b=-n.go(l.d-1,-d,d,1,!0);e.undo(),b+=Math.abs(b)>d-200?0:(h()-.5)*2*l.noise,b>c&&(c=b,r=a)}}catch(a){if(!(a instanceof y))throw a;for(;e.st.length>f;)e.st.at(-1)[0]?e.undo():e.undoNull()}return r||s[0]}let o=s[0];try{for(let r=1;r<=l.d;r++){let c=n.go(r,-d,d,0,!1),a=e.h1>>>0&R-1;if(_[a]===e.key()&&s.includes(L[a])&&(o=L[a]),Math.abs(c)>d-200)break}}catch(r){if(!(r instanceof y))throw r}return o}onmessage=u=>{let{id:t,fen:i,history:h,level:e}=u.data;postMessage({id:t,move:z(i,h,e)})};})();\n'],{type:"text/javascript"}))),Ts.onmessage=i=>{Ar[i.data.id]?.(i.data.move),delete Ar[i.data.id]},Ts.onerror=()=>{Ts=null;for(let i in Ar)Ar[i](null);Ar={}}}catch{Ts=null}var Eu=()=>Yt.st.map(i=>i[0]);async function up(){let i=Eu(),t=ie.level,e=null;return Ts&&(e=await new Promise(n=>{Ar[++ep]=n,Ts.postMessage({id:ep,fen:ec,history:i,level:t})})),e==null&&(await new Promise(n=>setTimeout(n,30)),e=Gf(ec,i,Math.min(t,3))),e}var Ga=()=>{let i=Yt.st.at(-1);Gt.mark("last",i?[Pn(i[0]),Ke(i[0])]:[]),Gt.mark("check",Dn&&!hn&&Yt.inCheck()?[Yt.kings[Yt.t]]:[])};function Lr(i){Ii>=0&&Ze.get(Ii)&&(Ze.get(Ii).u.uGlow.value=.5),Ii=i;let t=i<0?[]:Qi.filter(n=>Pn(n)===i),e=n=>Yt.b[Ke(n)]||ui(n)===1;if(Gt.mark("sel",i<0?[]:[i]),Gt.mark("move",[...new Set(t.filter(n=>!e(n)).map(Ke))]),Gt.mark("hit",[...new Set(t.filter(e).map(Ke))]),i>=0){let n=Ze.get(i);n.u.uGlow.value=1.6,pt("select"),(n.kind==="human"||n.kind==="rider")&&jt.to(n,{head:[-.12,0,0],spine:[-.05,0,0]},.15).then(()=>jt.idle(n,.3))}}async function mc(i){let t=Pi,e=Yt.t,n=Ze.get(Pn(i)),s=Ke(i),r=ui(i)===1?s+(e?16:-16):s,a=Ze.get(r),o=()=>t!==Pi,l=null;ji=!0,Lr(-1),Gt.mark("check",[]),Gt.redTo=0;let c=Rr;if(Yt.make(i),Ze.delete(Pn(i)),a&&Ze.delete(r),Ze.set(s,n),hn=Yt.result(),dp(),bu(),Dn&&!hn&&ie.mode==="ai"&&Yt.t!==Mn&&(l=up()),a){As[e].push(a.type);let h=c===a;if(Rr=n,n.icon.visible=a.icon.visible=!1,ie.battles==="off"){let u=$n(r).sub(n.g.position).setY(0).normalize();if(await jt.face(n,$n(r),.15),o()||(await jt.slide(n,$n(r).addScaledVector(u,-.5),.25,"in",n.type==="N"?.8:0),o())||(Jn.shatter(a,u,1),await jt.slide(n,$n(s),.2),o()))return;await jt.turn(n,jt.home(n),.2)}else{if(Ir=!0,Ne("skip").hidden=!1,document.body.classList.add("duel"),jt.rate=ie.battles==="short"?1.9:1,gc(`${np(n)} \u043F\u0440\u043E\u0442\u0438\u0432: ${np(a)}`,"names"),await jt.duel(n,a,{revenge:h,short:ie.battles==="short"}),o())return;Ir=!1,jt.skipping=!1,jt.rate=1,Ne("skip").hidden=!0,document.body.classList.remove("duel"),r!==s&&await jt.walk(n,$n(s))}if(o())return;jt.figs=jt.figs.filter(u=>u!==a),a.icon.material.dispose(),a.dispose()}else if(Rr=null,ui(i)===2){let[h,u]=s>Pn(i)?[s+1,s-1]:[s-2,s+1],d=Ze.get(h);Ze.delete(h),Ze.set(u,d),await Promise.all([jt.move(n,$n(s)),jt.wait(.35).then(()=>jt.slide(d,$n(u),.8,"io",(n.army==="rus",0)))])}else await jt.move(n,$n(s));if(!o()){if(Zn(i)){let h=await jt.promote(n,()=>wu(s,Zn(i)|e<<3));if(o())return;jt.figs=jt.figs.filter(u=>u!==n),n.icon.material.dispose(),n.dispose(),Rr=a?h:null}if(Mu(),Ga(),bu(),hn)return qy(t);Yt.inCheck()&&(Gt.redTo=1,gc("\u0428\u0430\u0445!","big"),await jt.alarm(Ze.get(Yt.kings[Yt.t])),o())||(ie.mode==="duo"&&Rs(),ji=!1,Tu(l))}}var np=i=>Zi[i.army].who["PNBRQK".indexOf(i.type)].replace(/^./,t=>t.toUpperCase());async function Tu(i){if(Qi=Yt.legal(),bu(),ie.mode!=="ai"||Yt.t===Mn||!Dn)return;let t=Pi;ji=!0;let e=await(i||up());t===Pi&&mc(Qi.includes(e)?e:Qi[0])}async function qy(i){ji=!0;let t=Yt.t^1;if(ka=null,vc(),hn==="mate"){if(gc("\u041C\u0430\u0442!","big"),await jt.mate(Ze.get(Yt.kings[Yt.t]),jt.figs.filter(n=>n.side===Yt.t)),i!==Pi)return;pt(ie.mode==="duo"||t===Mn?"win":"lose")}let e={stalemate:"\u041F\u0430\u0442: \u0443 \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430 \u043D\u0435\u0442 \u0445\u043E\u0434\u043E\u0432",repeat:"\u041F\u043E\u0437\u0438\u0446\u0438\u044F \u043F\u043E\u0432\u0442\u043E\u0440\u0438\u043B\u0430\u0441\u044C \u0442\u0440\u0438\u0436\u0434\u044B",fifty:"50 \u0445\u043E\u0434\u043E\u0432 \u0431\u0435\u0437 \u0432\u0437\u044F\u0442\u0438\u0439 \u0438 \u0445\u043E\u0434\u043E\u0432 \u043F\u0435\u0448\u043A\u0430\u043C\u0438",material:"\u041D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442 \u0444\u0438\u0433\u0443\u0440 \u0434\u043B\u044F \u043C\u0430\u0442\u0430"}[hn];Ne("eh").textContent=hn!=="mate"?"\u041D\u0438\u0447\u044C\u044F":ie.mode==="duo"?t?"\u041F\u043E\u0431\u0435\u0434\u0438\u043B\u0438 \u0447\u0451\u0440\u043D\u044B\u0435":"\u041F\u043E\u0431\u0435\u0434\u0438\u043B\u0438 \u0431\u0435\u043B\u044B\u0435":t===Mn?"\u041F\u043E\u0431\u0435\u0434\u0430!":"\u041F\u043E\u0440\u0430\u0436\u0435\u043D\u0438\u0435",Ne("et").textContent=e||`${Zi[Su(t)].name} \u043F\u043E\u0431\u0435\u0436\u0434\u0430\u0435\u0442 \u043D\u0430 ${Math.ceil(Yt.st.length/2)}-\u043C \u0445\u043E\u0434\u0443`,Kn("end")}var ip;function gc(i,t=""){let e=Ne("title");e.textContent=i,e.className="",e.offsetWidth,e.className="on "+t,clearTimeout(ip),ip=setTimeout(()=>{e.className=""},2100)}jt.onTitle=i=>gc(i,"big rage");function dp(){ka=hn?null:{m:Eu(),me:ie.me,foe:ie.foe,mode:ie.mode,level:ie.level,my:Mn},vc()}function fc(i){Mc(),ac(),i?(Object.assign(ie,{me:i.me,foe:i.foe,mode:i.mode,level:i.level}),Mn=i.my):Mn=ie.mode==="duo"?0:ie.color===2?Math.random()*2|0:ie.color,Yt=new Ai,As=[[],[]],Rr=null,hn=null;for(let t of i?.m||[]){let e=ui(t)===1?1:Yt.b[Ke(t)]&7;if(e&&As[Yt.t].push(yc[e]),!Yt.make(t))break}Dn=!0,Va(),Ga(),Lr(-1),Rs(),Kn(null),vc(),pt("thud"),Yt.inCheck()&&(Gt.redTo=1),Tu()}function sp(){if(!Dn||!Yt.st.length||ie.mode==="ai"&&Yt.st.length<2&&Yt.t!==Mn)return;let i=ie.mode==="ai"&&Yt.t===Mn?2:1;if(Yt.st.length<i)return;Mc();let t=Eu().slice(0,-i);Yt=new Ai,As=[[],[]];for(let e of t){let n=ui(e)===1?1:Yt.b[Ke(e)]&7;n&&As[Yt.t].push(yc[n]),Yt.make(e)}hn=null,Rr=null,Va(),Ga(),Lr(-1),Rs(),Kn(null),dp(),Tu()}function _c(){Mc(),Dn=!1,hn=null,Lr(-1),Yt=new Ai,Mn=0,Va(),Ga(),Rs();let i=innerWidth<innerHeight;Object.assign(Gt.o,i?{ph:.42,r:9.2/Gt.fit,lift:.25,th:.35}:{r:13,x:2.6,ph:.7}),Kn("menu"),fp()}var Yy=["menu","end","promo","opts"],Li=null;function Kn(i){Li=i;for(let t of Yy)Ne(t).hidden=t!==i;Ne("hud").hidden=!Dn,document.body.classList.remove("duel"),vu?.banner?.(i==="menu")}function bu(){let i={P:1,N:3,B:3,R:5,Q:9},t="QRBNP",e=[0,1].map(s=>As[s].reduce((r,a)=>r+i[a],0)),n=ie.mode==="duo"&&ie.turn?Yt.t:Mn;for(let[s,r]of[["rowT",n^1],["rowB",n]]){let a=Dn&&!hn&&Yt.t===r;Ne(s).className="row"+(a?" on":""),Ne(s).innerHTML=`<i class="s${r}"></i><b>${Zi[Su(r)].name}</b><span>${a?ie.mode==="ai"&&r!==Mn?"\u043E\u0431\u0434\u0443\u043C\u044B\u0432\u0430\u0435\u0442 \u0445\u043E\u0434":"\u0432\u0430\u0448 \u0445\u043E\u0434":""}</span><em class="s${r^1}">${[...As[r]].sort((o,l)=>t.indexOf(o)-t.indexOf(l)).map(o=>lp(o)).join("")}${e[r]>e[r^1]?"+"+(e[r]-e[r^1]):""}</em>`}}var Ci=(i,t,e)=>{Ne(i).innerHTML=e.map(([n,s])=>`<button type="button" data-k="${t}" data-v="${n}" aria-pressed="${ie[t]===n}">${s}</button>`).join("")};function fp(){let i=Object.entries(Zi).map(([t,e])=>[t,`<i style="background:${e.cloth[0]}"></i>${e.name}`]);Ci("mMe","me",i),Ci("mFoe","foe",i),Ci("mMode","mode",[["ai","\u0421 \u043A\u043E\u043C\u043F\u044C\u044E\u0442\u0435\u0440\u043E\u043C"],["duo","\u0412\u0434\u0432\u043E\u0451\u043C"]]),Ci("mLevel","level",[[0,"\u041D\u043E\u0432\u0438\u0447\u043E\u043A"],[1,"\u041B\u044E\u0431\u0438\u0442\u0435\u043B\u044C"],[2,"\u0418\u0433\u0440\u043E\u043A"],[3,"\u041C\u0430\u0441\u0442\u0435\u0440"],[4,"\u0413\u0440\u043E\u0441\u0441\u043C\u0435\u0439\u0441\u0442\u0435\u0440"]]),Ci("mColor","color",[[0,"\u0411\u0435\u043B\u044B\u043C\u0438"],[1,"\u0427\u0451\u0440\u043D\u044B\u043C\u0438"],[2,"\u0421\u043B\u0443\u0447\u0430\u0439\u043D\u043E"]]),Ne("aiOnly").hidden=ie.mode!=="ai",Ne("cont").hidden=!ka,Ne("meL").textContent=ie.mode==="ai"?"\u0412\u0430\u0448\u0430 \u0430\u0440\u043C\u0438\u044F":"\u0411\u0435\u043B\u044B\u0435",Ne("foeL").textContent=ie.mode==="ai"?"\u0410\u0440\u043C\u0438\u044F \u0441\u043E\u043F\u0435\u0440\u043D\u0438\u043A\u0430":"\u0427\u0451\u0440\u043D\u044B\u0435"}function xu(){Ci("oBat","battles",[["full","\u041F\u043E\u043B\u043D\u044B\u0435"],["short","\u0411\u044B\u0441\u0442\u0440\u044B\u0435"],["off","\u0411\u0435\u0437 \u0431\u043E\u0451\u0432"]]);let i=[[!0,"\u0414\u0430"],[!1,"\u041D\u0435\u0442"]];Ci("oSnd","sound",i),Ci("oIco","icons",i),Ci("oTurn","turn",i)}document.addEventListener("click",i=>{let t=i.target.closest("button");if(t){if(ac(),t.dataset.k){let e=t.dataset.k,n=t.dataset.v;n=n==="true"?!0:n==="false"?!1:e==="level"||e==="color"?+n:n,ie[e]=n,vc(),pt("select"),Li==="menu"?(fp(),(e==="me"||e==="foe")&&(Va(),pt("thud"),Jn.dust(new ap(0,.1,e==="me"?3:-3),14,2.5))):xu(),e==="sound"&&Zf(n),e==="icons"&&Mu(),e==="turn"&&Dn&&Rs();return}if(t.dataset.p)return xc?.(+t.dataset.p);({go:()=>fc(),cont:()=>fc(ka),again:()=>{vu?.pause?.(),fc()},home:()=>{vu?.pause?.(),_c()},bMenu:()=>_c(),bUndo:sp,uEnd:sp,bView:()=>{Cr=!Cr,t.setAttribute("aria-pressed",Cr),Rs(),Mu()},bOpts:()=>{xu(),Kn(Li==="opts"?null:"opts")},oOpen:()=>{xu(),Kn("opts")},oClose:()=>Kn(Dn?hn?"end":null:"menu"),skip:()=>{jt.skipping=!0}})[t.id]?.()}});var xc=null;async function Zy(i){if(i.length===1)return mc(i[0]);Ne("pList").innerHTML=[5,2,4,3].map(n=>`<button type="button" data-p="${n}">${lp(yc[n])}${Vy[n]}</button>`).join(""),Kn("promo");let t=Pi,e=await new Promise(n=>{xc=n});xc=null,t===Pi&&(Kn(null),mc(i.find(n=>Zn(n)===e)))}var Ki=new Map,Ha=0,za=0;function $y(i,t){let e=(o,l)=>{let c=$n(o).setY(l).project(Gt.cam);return[(c.x+1)/2*innerWidth,(1-c.y)/2*innerHeight]},n=new Set(Qi.map(Pn)),s=new Set(Ii<0?[]:Qi.filter(o=>Pn(o)===Ii).map(Ke)),r=-1,a=1e9;for(let o of new Set([...s,...Ze.keys()])){let l=Ze.get(o);if(!(l&&l.side===Yt.t)&&!s.has(o))continue;let h=e(o,l?l.height*.3:0),u=Math.abs(e(o+((o&7)<7?1:-1),0)[0]-e(o,0)[0])||40,d=Math.abs(e(o+(o<112?16:-16),0)[1]-e(o,0)[1])||40,f=Math.hypot((i-h[0])/Math.max(u,24),(t-h[1])/Math.max(d,24))*(s.has(o)?.85:n.has(o)?1:1.4);f<a&&(a=f,r=o)}return a<.95?r:-1}function pp(i,t){if(Ir){jt.skipping=!0;return}if(!Dn||ji||hn||Li)return;let e=$y(i,t),n=Ii<0?[]:Qi.filter(s=>Pn(s)===Ii&&Ke(s)===e);if(n.length)return Zy(n);Lr(e===Ii?-1:e)}var Pr=Ne("c");Pr.addEventListener("pointerdown",i=>{ac(),Ki.set(i.pointerId,[i.clientX,i.clientY]),Pr.setPointerCapture?.(i.pointerId),Ki.size===1?Ha=0:Ha=99,za=0});Pr.addEventListener("pointermove",i=>{let t=Ki.get(i.pointerId);if(!t)return;let e=i.clientX-t[0],n=i.clientY-t[1];if(Ha+=Math.abs(e)+Math.abs(n),Ki.size===1&&Ha>9&&!Li){let s=Gt.o;s.th-=e*.006,s.ph=Math.min(1.5,Math.max(.28,s.ph+n*.005))}if(t[0]=i.clientX,t[1]=i.clientY,Ki.size===2){let[s,r]=[...Ki.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);za&&(Gt.o.r=Math.min(17,Math.max(5,Gt.o.r*za/a))),za=a}});var mp=i=>{Ki.delete(i.pointerId)&&Ha<=9&&i.type==="pointerup"&&pp(i.clientX,i.clientY),za=0};Pr.addEventListener("pointerup",mp);Pr.addEventListener("pointercancel",mp);Pr.addEventListener("wheel",i=>{i.preventDefault(),Gt.o.r=Math.min(17,Math.max(5,Gt.o.r*(1+i.deltaY*.001)))},{passive:!1});addEventListener("resize",()=>Gt.resize());document.addEventListener("visibilitychange",()=>{mu(document.hidden),pc=performance.now()});window.onBack=()=>{if(Ir)jt.skipping=!0;else if(Li==="opts")Ne("oClose").click();else if(Li==="promo")Pi++,xc?.(0),Kn(null),ji=!1,Lr(-1);else if(Dn)_c();else return!1;return!0};window.onPauseGame=i=>mu(i);var pc=performance.now(),dc=0,yu=0;function gp(i){if(requestAnimationFrame(gp),document.hidden)return;let t=jt.busy||Li==="menu"||Gt.cine||Gt.mix||Ki.size||Jn.on||Math.abs(Gt.o.th-Gt.view.th)>.002;if(!t&&i-pc<30)return;let e=(i-pc)/1e3,n=Math.min(.05,e);pc=i,Li==="menu"&&(Gt.o.th+=n*.12),jt.update(n),Jn.on=Jn.update(n*(jt.skipping?1:jt.slow)),Jn.on&&(Gt.dirty=!0),Gt.update(n),Gt.render(),t&&++yu>20&&(dc=dc*.95+e*.05,dc>.034&&Gt.dpr>.9&&yu>90&&(Gt.dpr=Math.max(.85,Gt.dpr*.85),Gt.resize(),yu=20,dc=.02))}Tr.on=ie.sound;_c();Gt.view={...Gt.o};{let i=jt.figs[0],t=new ae(i.bp.pieces[0].geo,Jn.stone(i));t.scale.setScalar(.001),Gt.s.add(t),Gt.render(),Gt.s.remove(t)}Ne("load").remove();requestAnimationFrame(gp);window.__g={get pos(){return Yt},get busy(){return ji},get dueling(){return Ir},get over(){return hn},get map(){return Ze},stage:Gt,fx:Jn,dir:jt,cfg:ie,start:fc,exec:mc,tap:pp,at:$n,sq:au,legalMoves:()=>Yt.legal(),setPos(i){Mc(),Yt=new Ai(i),hn=null,Dn=!0,Va(),Ga(),Kn(null),Qi=Yt.legal(),Rs()},spawn:wu,armies:(i,t)=>{ie.me=i,ie.foe=t}};})();
